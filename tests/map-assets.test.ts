import { readFile } from "node:fs/promises";
import { DataTexture, InstancedMesh, Matrix4 } from "three";
import { expect, test } from "vitest";

import { coverMap } from "../src/replay/cover";
import type { MapEntry, MapInfo } from "../src/replay/maps";
import { heightfieldTerrain, loadBuildingTemplates } from "../src/replay/terrain";
import { roadGeometry } from "../src/replay/roads";
import { lightUniforms } from "../src/replay/materials";
import { briefingTheme } from "../src/replay/theme";

const maps = new URL("../public/maps/", import.meta.url);
const read = (file: string) => readFile(new URL(file, maps));

test("each playable map resolves its buildings and the cover grid spans its actual bounds", async () => {
  const entries: MapEntry[] = JSON.parse((await read("index.json")).toString());
  for (const { slug, buildings } of entries) {
    const info: MapInfo = JSON.parse((await read(slug + "/map.json")).toString());
    const { size, sceneToPixel: [a, b, c, d] } = JSON.parse((await read(slug + "/terrain-classes.json")).toString());
    const { xmin, xmax, zmin, zmax } = info.bounds;
    expect([xmin * a + b, zmin * c + d], slug).toEqual([0, 0]);
    expect([xmax * a + b, zmax * c + d], slug).toEqual(size);
    expect(buildings, slug).toBe(true);
    const glb = await read(slug + "/" + (info.terrain ?? info.buildings));
    expect(glb.toString("ascii", 0, 4), slug).toBe("glTF");
    if (!info.buildings) continue;
    const templates = await loadBuildingTemplates(Uint8Array.from(glb).buffer);
    expect(templates.some(t => t.enterable), slug).toBe(true);
    for (const t of templates.filter(t => t.enterable)) {
      t.geometry.computeBoundingBox();
      const box = t.geometry.boundingBox!;
      expect(box.max.x > box.min.x && box.max.y > box.min.y && box.max.z > box.min.z, slug).toBe(true);
    }
  }
});

test("a single three-metre road cell survives at native texture resolution", () => {
  const cover = coverMap(Uint8Array.of(1, 6, 2, 3, 4, 8), 3, 2, [1 / 3, 0, 1 / 3, 2]);
  const { width, height, data } = cover.texture.image;
  expect([width, height]).toEqual([3, 2]);
  expect(Array.from(data!)).toEqual([0, 0x0f00, 0xf000, 0x000f, 0x00f0, 0x0f00]);
  expect(cover.classAt(4.5, -4.5)).toBe(6);
  cover.dispose();
});

test("all road meshes are indexed triangles inside the map and drape over the supplied surface", async () => {
  const entries: MapEntry[] = JSON.parse((await read("index.json")).toString());
  for (const { slug } of entries) {
    const info: MapInfo = JSON.parse((await read(slug + "/map.json")).toString());
    expect(info.roads, slug).toBeTruthy();
    const geo = await roadGeometry(Uint8Array.from(await read(slug + "/" + info.roads)).buffer, info.bounds, () => 80);
    const vertices = geo.getAttribute("position");
    const bounds = info.bounds;
    geo.computeBoundingBox();
    expect(geo.boundingBox!.min.y, slug).toBe(80);
    expect(geo.boundingBox!.max.y, slug).toBe(80);
    expect(geo.boundingBox!.min.x, slug).toBeGreaterThanOrEqual(bounds.xmin);
    expect(geo.boundingBox!.max.z, slug).toBeLessThanOrEqual(bounds.zmax);
    expect(geo.index!.array.every(i => i < vertices.count), slug).toBe(true);
    geo.dispose();
  }
});

test("a recorded building sinks, stops accepting garrisons and returns on rewind", async () => {
  const bytes = await read("central-village/buildings.glb");
  const terrain = heightfieldTerrain(lightUniforms(briefingTheme), briefingTheme, {
    bounds: { xmin: 0, xmax: 9000, zmin: -9000, zmax: 0 }, segments: 2, heightAt: () => 100,
    map: new DataTexture(), templates: await loadBuildingTemplates(Uint8Array.from(bytes).buffer),
  });
  const batches = terrain.root.children.filter((obj): obj is InstancedMesh => obj instanceof InstancedMesh);
  const original = batches.map(b => b.instanceMatrix.array.slice());
  const sample = (t: number) => {
    terrain.sampleBuildings(t);
    return batches.flatMap((batch, b) => {
      const changes: { source: Matrix4; current: Matrix4 }[] = [];
      for (let i = 0; i < batch.count; i++) {
        const current = new Matrix4(), source = new Matrix4().fromArray(original[b], 16 * i);
        batch.getMatrixAt(i, current);
        if (!source.equals(current)) changes.push({ source, current });
      }
      return changes;
    });
  };
  const midFloor = (id: number) => {
    const f = terrain.building(id)!;
    return terrain.buildingAt(f.x, (f.top + f.base) / 2, f.z);
  };
  const garrisonable = Array.from({ length: terrain.buildings }, (_, i) => i).filter(i => midFloor(i) === i);
  const id = -620688562;
  terrain.setBuildingDestructions([[245.04, id]]);
  expect(sample(244)).toHaveLength(0);
  sample(245.04);
  const evicted = garrisonable.filter(i => midFloor(i) !== i);
  expect(evicted).toHaveLength(1);
  const mid = sample(245.64);
  expect(mid).toHaveLength(1);
  expect(mid[0].current.elements[13]).toBeLessThan(mid[0].source.elements[13]);
  expect(mid[0].current.determinant()).toBeGreaterThan(0);
  expect(sample(247)[0].current.determinant()).toBe(0);
  expect(sample(245.64)).toEqual(mid);
  expect(sample(244)).toHaveLength(0);
  expect(midFloor(evicted[0])).toBe(evicted[0]);
  sample(247);
  terrain.setBuildingDestructions([]);
  expect(sample(247)).toHaveLength(0);
  terrain.dispose();
});
