import { readFile } from "node:fs/promises";
import { Color, DataTexture, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, PlaneGeometry, Raycaster, ShaderMaterial, Vector3 } from "three";
import { expect, test } from "vitest";

import { coverMap } from "../src/replay/cover";
import { applyBuildingGround } from "../src/replay/building-ground";
import type { MapEntry, MapInfo } from "../src/replay/maps";
import { heightfieldTerrain, loadBuildingTemplates } from "../src/replay/terrain";
import { roadGeometry } from "../src/replay/roads";
import { lightUniforms } from "../src/replay/materials";
import { briefingTheme } from "../src/replay/theme";

const maps = new URL("../public/maps/", import.meta.url);
const read = (file: string) => readFile(new URL(file, maps));

test("local building ground and its height queries meet the neighbouring terrain at the cell edge", () => {
  const geometry = new PlaneGeometry(16, 16, 2, 2).rotateX(-Math.PI/2);
  const detail = new Uint16Array(3 + 81);
  detail.set([2, 8, 0]);
  detail[3 + 4*9 + 4] = 30;
  const height = applyBuildingGround(geometry, { xmin: -8, xmax: 8, zmin: -8, zmax: 8 }, 2, detail.buffer, () => 0);
  const mesh = new Mesh(geometry, new MeshBasicMaterial());
  const ray = new Raycaster();
  for (const [x,z,expected] of [[-4,-4,-3],[-4.5,-4,-1.5],[-4,-3.75,-2.25],[-4.5,-4.5,0],[0,-4,0],[4,4,0]]) {
    ray.set(new Vector3(x,10,z), new Vector3(0,-1,0));
    expect(ray.intersectObject(mesh)[0]?.point.y).toBeCloseTo(expected);
    expect(height(x,z)).toBeCloseTo(expected);
  }
  geometry.dispose();
  mesh.material.dispose();
});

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

test("destruction darkens only the recorded instance and keeps it available for later garrisons", async () => {
  const bytes = await read("central-village/buildings.glb");
  const terrain = heightfieldTerrain(lightUniforms(briefingTheme), briefingTheme, {
    bounds: { xmin: 0, xmax: 9000, zmin: -9000, zmax: 0 }, segments: 2, heightAt: () => 100,
    map: new DataTexture(), templates: await loadBuildingTemplates(Uint8Array.from(bytes).buffer),
  });
  const batches = terrain.root.children.filter((obj): obj is InstancedMesh => obj instanceof InstancedMesh);
  const id = -620688562, time = 245.04;
  terrain.setBuildingDestructions([[time + 10, id], [time, id]]);
  const recorded = batches.flatMap(batch => Array.from(batch.geometry.getAttribute("destroyedAt").array)
    .flatMap((at, index) => Number.isFinite(at) ? [{ at, batch, index }] : []));
  expect(recorded).toHaveLength(1);
  const [{ at, batch, index }] = recorded;
  expect(at).toBe(Math.fround(time));
  const [intact, destroyed] = batch.material as ShaderMaterial[];
  expect(intact.transparent).toBe(false);
  expect(destroyed.transparent).toBe(true);
  expect(destroyed.uniforms.uReplayTime).toBe(intact.uniforms.uReplayTime);
  const placement = new Matrix4();
  batch.getMatrixAt(index, placement);
  const center = batch.geometry.boundingBox!.getCenter(new Vector3()).applyMatrix4(placement);
  const buildingHere = () => terrain.buildingAt(center.x, center.y, center.z);
  const building = buildingHere();
  expect(building).toBeGreaterThanOrEqual(0);

  for (const t of [time - 1, time, time + 20, time - 1]) {
    terrain.sampleBuildings(t);
    expect(intact.uniforms.uReplayTime.value).toBe(t);
    const current = new Matrix4();
    batch.getMatrixAt(index, current);
    expect(current.equals(placement)).toBe(true);
    expect(buildingHere()).toBe(building);
  }
  terrain.sampleBuildings(time + 20);
  terrain.setGarrisons(new Map([[building, new Color(0x3388ff)]]));
  expect(batch.geometry.getAttribute("garrison").getW(index)).toBe(1);
  terrain.setGarrisons(new Map());
  expect(batch.geometry.getAttribute("garrison").getW(index)).toBe(0);
  expect(batch.geometry.getAttribute("destroyedAt").getX(index)).toBe(at);

  terrain.setBuildingDestructions([]);
  expect(batch.geometry.getAttribute("destroyedAt").getX(index)).toBe(Infinity);
  terrain.dispose();
});
