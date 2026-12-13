// 导入回放：用虚构对局检查时钟对齐、轨迹压缩、导弹、开火、搭载、目标区易手，以及坏文件的报错。
// 期望值与 BAX 的 Rust 实现（crates/bax-engine/src/replay_scene/tests.rs）相同。

import { strFromU8, strToU8, unzipSync, zipSync } from "fflate";
import { describe, expect, test } from "vitest";

import { readArchive } from "../src/import/archive";
import { ammunitionStock } from "../src/arsenal/stock";
import type { ResolvedWeapon } from "../src/arsenal/types";
import { unitClass } from "../src/import/scene";
import { Reader, sizedPacket } from "../src/import/wire";
import { archive, MATCH, radarStream } from "./fixture";
import { statusAt } from "../src/replay/unit-status";
import { prepareScene, radarStatusAt, supplyLabelAt } from "../src/replay/scene";

const scene = () => readArchive(archive());

describe("readArchive", () => {
  test("header, players and clock", () => {
    const s = scene();
    expect([s.format, s.match, s.client]).toEqual([1, MATCH, "test-1"]);
    expect([s.map, s.mapName]).toEqual(["Testland", "Testland"]);
    expect(prepareScene(s).startedAt).toBe(1000);
    expect(s.duration).toBe(118);
    expect(s.winner).toBe("bravo");
    expect(s.zoneCount).toBe(5);
    expect(s.players).toEqual([{ id: 11, name: "Ash", team: "alpha" }, { id: 12, name: "Birch", team: "bravo" }]);
    // 出生记录与统计里的出生时间差 2 秒，按 1.5 秒对齐：第 10 秒出生的单位落在 10.5 秒
    expect([s.units[0].id, s.units[0].born]).toEqual([20, 10.5]);
    expect(s.buildingDestructions).toEqual([[57.5, -620688562]]);
    expect(s.deaths).toEqual([[65, 0, 21], [70, 30, 20]]);
  });

  test("radar commands keep the final state per timestamp and survive rewind", () => {
    const files = unzipSync(archive());
    files["stream.bin"] = radarStream();
    const replay = readArchive(zipSync(files));
    expect(replay.hasRadarTelemetry).toBe(true);
    const recorded = replay.units.filter(u => u.radar);
    expect(recorded.map(u => [u.id, u.radar])).toEqual([[30, [91.5, 1, 95.5, 0]]]);
    const state = (time: number) => radarStatusAt(recorded[0], time);
    expect([state(91.499), state(91.5), state(95.5), state(92)]).toEqual(["unknown", "on", "off", "on"]);
    expect(scene().hasRadarTelemetry).toBeUndefined();
    expect(radarStatusAt({ unit: 156 }, 500)).toBe("unknown");
  });

  test("units take names, classes and compacted tracks", () => {
    const s = scene();
    expect(s.units).toHaveLength(3); // 未知类型的实体不进场景
    const [bmp, squad, tank] = s.units;
    expect([bmp.cost, squad.cost, tank.cost]).toEqual([0, 45, null]);
    expect(bmp.thumbnail).toBe("RU_BMP3_EPOKHA-Label.webp");
    expect(bmp.name).toBe("BMP-3M Epokha"); // 按改型选项取名
    expect([bmp.kind, bmp.type, bmp.foot, bmp.death]).toEqual(["ifv", 4, false, 70]);
    // 前 5 秒原地不动：心跳采样只留首尾（10.5、15.5 秒）；之后每秒 20 米
    expect(bmp.track.filter((_, i) => i % 4 === 0).slice(0, 3)).toEqual([10.5, 15.5, 16.5]);
    expect(bmp.track.slice(4, 8)).toEqual([15.5, 100, 10, -200]); // 场景 z 是 −Unity z
    expect([squad.kind, squad.foot, squad.type]).toEqual(["infantry", true, 2]);
    expect([tank.kind, tank.name, tank.track]).toEqual(["tank", "T-72B", [12.5, 2000, 30, -200]]);
  });

  test("custom rooms use the battle phase for stream events and align Unix deaths to it", () => {
    const s = readArchive(archive(MATCH, undefined, 0));
    expect(prepareScene(s).startedAt).toBeUndefined();
    expect(s.units[0].born).toBe(8.5);
    expect(s.units[0].track[0]).toBe(8.5);
    expect(s.shots[0][0]).toBe(51.5);
    expect(s.control[0].t).toBe(58.5);
    expect(s.deaths).toEqual([[63, 0, 21], [68, 30, 20]]);
    expect(s.units[0].death).toBe(68);
  });

  test("the recording date anchors deaths when spawn statistics are missing", () => {
    const files = unzipSync(archive());
    const model = JSON.parse(strFromU8(files["model.json"]));
    model.Date = "1970-01-01T00:16:38Z"; // Unix 998，录像在 3.5 秒处开战
    model.Details.FightStatistic = {};
    files["model.json"] = strToU8(JSON.stringify(model));
    const s = readArchive(zipSync(files));
    expect(s.units[0].born).toBe(8.5);
    expect(s.deaths).toEqual([[64, 0, 21], [69, 30, 20]]);
    files["stream.bin"] = new Uint8Array();
    expect(() => readArchive(zipSync(files))).toThrow(/缺少开战时间/);
  });

  test("ground supply spans follow deployment, confirmed landings, consumption and removal", () => {
    const supplies = scene().supplies!;
    expect(supplies).toEqual([
      { id: 80, x: 106, z: -206, born: 62.5, end: 73.5, active: [[64.5, 66], [72.5, 73.5]],
        weightKg: [[62.5, 500], [64.5, 482], [65, 461], [70.5, 580], [72.5, 400]] },
      { id: 81, x: 480, z: -811, born: 82.5, end: null, active: [], weightKg: [[75.5, 90]] },
    ]);
    expect([62, 62.5, 64.499, 64.5, 70.5, 74, 65].map(t => supplyLabelAt(supplies[0], t)))
      .toEqual([null, "补给 500 kg", "补给 500 kg", "补给 482 kg", "补给 580 kg", null, "补给 461 kg"]);
    expect(supplyLabelAt({ ...supplies[0], weightKg: undefined }, 65)).toBe("补给 — kg");
  });

  test("only confirmed explosive supply removals produce a blast", () => {
    expect(readArchive(archive(MATCH, [20, 30, 0, 0, 0])).supplyExplosions)
      .toEqual([{ t: 73.5, x: 106, z: -206 }]);
    for (const reason of [undefined, [5, 0, 0, 0, 0], [10, 0, 0, 0, 0], [0, 0, 0, 0, 0], [20]]) {
      expect(readArchive(archive(MATCH, reason)).supplyExplosions).toEqual([]);
    }
  });

  test("unit status follows the instance clock through damage, repair and rewind", () => {
    const [vehicle, other] = scene().units;
    const at = (t: number) => statusAt(vehicle.status, false, t);
    expect(at(10).health).toBeUndefined();
    expect(at(45.499)).toMatchObject({ health: 18, stressLevel: 0 });
    expect(at(45.5)).toMatchObject({ health: 11.5, stressLevel: 2, components: [45.5, 0, 1, 0, 2] });
    expect(at(48.5).components).toEqual([48.5, 0, 0, 0, 0]);
    expect(at(49.5)).toMatchObject({ health: 14, stressLevel: 0 });
    expect(at(45.5).components).toEqual([45.5, 0, 1, 0, 2]);
    expect(other.status).toBeUndefined();
    expect(statusAt(undefined, true, 50).stressLevel).toBeNull();
  });

  test("infantry and vehicles use their respective suppression thresholds", () => {
    const track = { ...scene().units[0].status!, stress: [[1, 400], [2, 500], [3, 800]] as [number, number][] };
    expect(statusAt(track, true, 1).stressLevel).toBe(1);
    expect(statusAt(track, false, 1).stressLevel).toBe(0);
    expect(statusAt(track, false, 2).stressLevel).toBe(1);
    expect(statusAt(track, true, 3).stressLevel).toBe(2);
    expect(statusAt({ ...track, maxStress: 0 }, false, 2).stressImmune).toBe(true);
  });

  test("foot units ride the carrier they get out of", () => {
    const s = scene();
    // 第 10.5 秒在 BMP 旁边上车，第 40.5 秒在 BMP 停下的地方出现
    expect(s.units[1].carried).toEqual([[10.5, 40.5, 20]]);
    expect(s.units[0].carried).toEqual([]);
  });

  test("missiles, shots and ammo", () => {
    const s = scene();
    const [m] = s.missiles;
    expect([m.id, m.player, m.ammo, m.source, m.target, m.born, m.end]).toEqual([40, 12, 5, 30, 20, 50.5, 52.5]);
    expect(m.track).toEqual([50.5, 2000, 33, -200, 51.5, 1250, 25, -200]);
    expect(s.shots).toEqual([[53.5, 30, 1, 20], [54.5, 30, 4, 0, 600, 0, -250]]);
    expect(Object.entries(s.ammo).map(([id, a]) => [id, a?.kind])).toEqual([["1", "shell"], ["4", "indirect"], ["5", "missile"]]);
    expect(s.ammo["5"]?.name).toBe("TOW-2A");
  });

  test("ammunition tracks include depletion, replenishment and rewind for both event streams", () => {
    const replay = prepareScene(scene());
    const unit = replay.byId.get(30)!;
    expect(unit.ammunition).toEqual({
      1: [[53.5, 7], [55.5, 9]],
      4: [[54.5, 0], [55.5, 2]],
      5: [[50.5, 3]],
    });
    const weapons = [
      { rounds: [{ id: 1, quantity: 10 }, { id: 4, quantity: 2 }] },
      { rounds: [{ id: 5, quantity: 4 }] },
    ] as ResolvedWeapon[];
    const [mixed, single] = ammunitionStock(replay, unit, weapons);
    expect([10, 53, 53.5, 54.5, 55.5, 54].map(mixed.at)).toEqual([null, 12, 9, 7, 11, 9]);
    expect(single.at(50.5)).toBe(3);
    expect(mixed.estimated).toBe(false);
    const old = ammunitionStock(replay, { ...unit, ammunition: undefined }, weapons);
    expect(old[0].estimated).toBe(true);
    expect([55.5, 53.5, 53].map(old[0].at)).toEqual([10, 11, 12]);
    expect(old[1].at(50.5)).toBe(3);
  });

  test("zone control merges players until the owner changes", () => {
    expect(scene().control).toEqual([
      { t: 60.5, zone: 7, owner: "alpha", players: [11, 12] },
      { t: 90.5, zone: 7, owner: null, players: [12] },
    ]);
  });

  test("the scene survives a JSON round trip unchanged", () => {
    const s = scene();
    expect(JSON.parse(JSON.stringify(s))).toEqual(s);
  });
});

describe("broken files", () => {
  test("a file that is not a zip", () => {
    expect(() => readArchive(strToU8("partial"))).toThrow(/ZIP/);
  });

  test("a zip without a manifest", () => {
    expect(() => readArchive(zipSync({ "notes.txt": strToU8("hello") }))).toThrow(/manifest\.json/);
  });

  test("a newer replay format", () => {
    const zip = zipSync({ "manifest.json": strToU8(JSON.stringify({ formatVersion: 2 })) });
    expect(() => readArchive(zip)).toThrow(/格式 2/);
  });

  test("a manifest that names a missing member", () => {
    const manifest = { formatVersion: 1, replayModelPath: "model.json", metadataPath: "meta.json", playersPath: "players.json", streamPath: "stream.bin" };
    expect(() => readArchive(zipSync({ "manifest.json": strToU8(JSON.stringify(manifest)) }))).toThrow(/缺少/);
  });

  test("truncated fields and packets with a wrong length", () => {
    expect(() => new Reader(Uint8Array.of(0x08)).fields()).toThrow();
    expect(() => sizedPacket(Uint8Array.of(0xd4, 0x00, 5, 0, 1), 2)).toThrow(/长度/);
  });
});

test("unit classes follow CategoryType and Role", () => {
  expect(unitClass(0, 11)).toBe("recon");
  expect(unitClass(2, 11)).toBe("tank");
  expect(unitClass(2, 13)).toBe("ifv");
  expect(unitClass(2, 12)).toBe("transport");
  expect(unitClass(3, 14)).toBe("supply");
  expect(unitClass(3, 16)).toBe("airDefense");
  expect(unitClass(3, 133)).toBe("artillery");
  expect(unitClass(6, 0)).toBe("jet");
  expect(unitClass(null, null)).toBe("other");
});
