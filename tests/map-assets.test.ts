import { readFile } from "node:fs/promises";
import { expect, test } from "vitest";

import { coverMap } from "../src/replay/cover";
import type { MapEntry, MapInfo } from "../src/replay/maps";
import { loadBuildingTemplates } from "../src/replay/terrain";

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
