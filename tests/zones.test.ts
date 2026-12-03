// 目标区布局：回放只记录易手，轮廓和这局启用了哪些目标区要按地图的开局布局补上。
// 与 BAX 的 tests/replay-zones.test.mjs 相同。

import { expect, test } from "vitest";

import type { SceneFile } from "../src/replay";
import { matchZones } from "../src/replay/zones";

const square: [number, number][] = [[0, 0], [10, 0], [10, 10], [0, 10]];
const map = {
  objectives: [1, 2, 3, 4, 5, 6].map(uid => ({ uid, name: `Zone ${uid}`, outline: square })),
  layouts: { matchmaking: [1, 2, 3, 4, 5], "1v1": [1, 2, 3], "2v2": [1, 2, 3], "3v3": [1, 2, 3, 4, 5, 6] },
};
const held = (zones: number[]): SceneFile["control"] => zones.map(zone => ({ t: 10, zone, owner: "alpha", players: [7] }));
const uids = (zones: { uid: number }[]) => zones.map(z => z.uid);

test("the ranked layout is used when the replay does not say otherwise", () => {
  expect(uids(matchZones(map, held([1, 4])))).toEqual([1, 2, 3, 4, 5]);
  expect(uids(matchZones(map, []))).toEqual([1, 2, 3, 4, 5]);
});

test("the zone count from the replay picks the layout of that size", () => {
  expect(uids(matchZones(map, held([2]), 3))).toEqual([1, 2, 3]);
  expect(uids(matchZones(map, held([2]), 6))).toEqual([1, 2, 3, 4, 5, 6]);
});

test("captured zones must belong to the chosen layout", () => {
  // 6 号只在 3v3 布局里：个数对不上时取包含它的最小布局
  expect(uids(matchZones(map, held([6]), 5))).toEqual([1, 2, 3, 4, 5, 6]);
  // 没有布局包含全部记录时用排位布局加上记录里出现的
  expect(uids(matchZones({ ...map, layouts: { matchmaking: [1, 2] } }, held([5])))).toEqual([1, 2, 5]);
});

test("outlines come from the map", () => {
  expect(matchZones(map, [], 5)[0]).toEqual({ uid: 1, name: "Zone 1", outline: square });
});
