// 手工编码的虚构回放：两名玩家、一辆 BMP-3 载着一队步兵、一辆 T-72B，一枚导弹、两次开火、一个目标区易手。
// 与 BAX 的 crates/bax-engine/src/replay_scene/tests.rs 是同一份对局，两边的期望值应当一致。
// 名字、编号和地图都是虚构的。

import { strToU8, zipSync } from "fflate";

type Xyz = [number, number, number];

class Bytes {
  readonly out: number[] = [];
  varint(v: number) {
    for (;;) {
      const b = v % 128;
      v = Math.floor(v / 128);
      if (v === 0) { this.out.push(b); return this; }
      this.out.push(b | 128);
    }
  }
  raw(b: ArrayLike<number>) { for (let i = 0; i < b.length; i++) this.out.push(b[i]); return this; }
  f32(v: number) { const a = new Uint8Array(4); new DataView(a.buffer).setFloat32(0, v, true); return this.raw(a); }
  int(n: number, v: number) { return this.varint(n * 8).varint(v); }
  bytes(n: number, b: ArrayLike<number>) { return this.varint(n * 8 + 2).varint(b.length).raw(b); }
  float(n: number, v: number) { return this.varint(n * 8 + 5).f32(v); }
  get data() { return Uint8Array.from(this.out); }
}

const zigzag = (v: number) => (v >= 0 ? v * 2 : -v * 2 - 1);

function sized(header: number[], body: Uint8Array) {
  return new Bytes().raw(header).raw([body.length & 255, body.length >> 8]).raw(body).data;
}

function spawn(key: string, net: number, player: number, descriptor: Uint8Array, xyz: Xyz) {
  const b = new Bytes().varint(0).varint(key.length).raw(strToU8(key)).varint(zigzag(net)).varint(zigzag(player)).varint(descriptor.length).raw(descriptor);
  for (const v of xyz) b.f32(v);
  return sized([0xd2, 0x00], b.data);
}

const unit = (id: number, health?: number) => {
  const fields = new Bytes().int(1, id);
  if (health !== undefined) fields.float(6, health);
  return fields.data;
};

function unitValues(entries: [number, number, number][]) {
  const frame = new Bytes().raw([1, 4]).varint(entries.length);
  for (const [id, key, value] of entries) {
    const vars = new Bytes().raw([0xa2, key, 4]).f32(value).data;
    frame.varint(zigzag(id)).varint(vars.length).raw(vars);
  }
  return sized([0xdd, 0], frame.data);
}

function critical(id: number, json: string) {
  const data = strToU8(json);
  const body = new Bytes().varint(data.length).raw(data).raw([0, 0, 0, 0]).data;
  return sized([2, 24], new Bytes().varint(zigzag(id)).varint(0).varint(body.length + 1).raw(body).data);
}

/** 弹药与目标包两层：{3: {1: {3: 弹药, 6: 目标, 5: 目标点}}}。 */
function shotMessage(ammo: number, target: number | null, point: Xyz | null, remaining = 0) {
  const shot = new Bytes().int(3, ammo);
  if (remaining) shot.int(9, remaining);
  if (target !== null) shot.int(6, target);
  if (point) shot.bytes(5, new Bytes().float(1, point[0]).float(2, point[1]).float(3, point[2]).data);
  return new Bytes().bytes(1, shot.data).data;
}

const missile = (ammo: number, source: number, target: number) => new Bytes().bytes(3, shotMessage(ammo, target, null, 3)).int(4, source).data;

function moves(entries: [number, Xyz][]) {
  const b = new Bytes().varint(1).varint(1).varint(entries.length);
  for (const [net, xyz] of entries) {
    b.varint(zigzag(net)).raw([0b111]);
    for (const v of xyz) b.f32(v);
  }
  return sized([214], b.data);
}

const remove = (net: number, reason?: number[]) => {
  const body = new Bytes().int(1, net);
  if (reason) body.bytes(2, reason);
  return sized([0xd4, 0x00], body.data);
};

function fire(shooter: number, ammo: number, target: number | null, point: Xyz | null) {
  const envelope = new Bytes().int(1, 101).bytes(3, shotMessage(ammo, target, point, target === null ? 0 : 7)).data;
  return sized([0x02, 0x64], new Bytes().varint(zigzag(shooter)).varint(7).varint(envelope.length + 1).raw(envelope).data);
}

function capture(zone: number, side: number, player: number, taken: boolean) {
  const update = new Bytes().bytes(1, new Bytes().int(1, zone).int(2, side).data).int(2, taken ? 1 : 0).int(3, player).data;
  return sized([0x00, 0x51], new Bytes().int(1, 3).bytes(2, update).data);
}

export const MATCH = 9000002;
// 开战时刻（Unix 秒）；出生记录比统计里的出生时间晚 2 秒，时钟偏移为 (2000 − 1000 + 2000) / 2 = 1500 毫秒
const START = 1000;
const DELAY = 2000;
const ms = (seconds: number) => seconds * 1000 + DELAY;

export function stream(supplyReason?: number[]) {
  const s = new Bytes();
  const record = (time: number, payload: Uint8Array) => s.bytes(1, new Bytes().int(2, time).bytes(3, payload).data);
  record(0, sized([0, 0x98], Uint8Array.of(0x0a)));
  record(3500, sized([0, 0x98], Uint8Array.of(0x14)));
  // 11 号玩家：BMP-3（可载 7 人）和一队摩托化步兵；12 号玩家：T-72B
  record(ms(10), spawn("Unit", 20, 11, unit(3, 18), [100, 10, 200]));
  record(ms(10), spawn("Unit", 21, 11, unit(60), [103, 10, 200]));
  record(ms(12), spawn("Unit", 30, 12, unit(9), [2000, 30, 200]));
  record(ms(12), spawn("Decal", 99, 12, unit(1), [0, 0, 0]));
  // 步兵原地不动（心跳），BMP 开出 400 米再停下，步兵在 BMP 旁边出现：下车
  for (let t = 11; t <= 40; t++) {
    const bmp = 100 + Math.min(Math.max(t - 15, 0), 20) * 20;
    record(ms(t), moves([[20, [bmp, 10, 200]], [21, t < 40 ? [103, 10, 200] : [bmp + 3, 10, 205]]]));
  }
  // T-72B 发射一枚炮射导弹打 BMP，导弹飞两秒后移除；随后炮击一个地点
  record(ms(45), unitValues([[20, 1, 11.5], [99, 1, 1], [20, 5, 850]]));
  record(ms(45), critical(20, '{"Mobility":2,"Targeting":0,"Loading":1,"Optics":0}'));
  record(ms(48), critical(20, ""));
  record(ms(49), unitValues([[20, 5, 0], [20, 1, 14]]));
  record(ms(50), spawn("Missile", 40, 12, missile(5, 30, 20), [2000, 33, 200]));
  record(ms(51), moves([[40, [1250, 25, 200]]]));
  record(ms(52), remove(40));
  record(ms(53), fire(30, 1, 20, null));
  record(ms(54), fire(30, 4, null, [600, 0, 250]));
  const stock = new Bytes().int(1, 30)
    .bytes(2, new Bytes().int(1, 1).int(2, 9).data)
    .bytes(2, new Bytes().int(1, 4).int(2, 2).data);
  const update = new Bytes().bytes(1, stock.data).data;
  record(ms(55), sized([0xd1, 0], new Bytes().raw([1, 0, 1, 181]).varint(update.length).raw(update).data));
  // 未知射手和未知弹药的开火不进场景
  record(ms(55), fire(77, 1, 20, null));
  record(ms(55), fire(30, 999_999, 20, null));
  // Signed building ID -620688562 as recorded in a ten-byte protobuf int32.
  const building = Uint8Array.of(0x08, 0xce, 0x96, 0x84, 0xd8, 0xfd, 0xff, 0xff, 0xff, 0xff, 0x01);
  record(ms(56), sized([0, 0x53], building)); // Damage alone leaves the shell intact.
  record(ms(57), sized([0, 0x54], building));
  record(ms(59), sized([0, 0x54], building));
  // 目标区 7：Alpha 占领（两名玩家先后到场），之后被清空
  record(ms(60), capture(7, 1, 11, true));
  record(ms(61), capture(7, 1, 12, true));
  record(ms(62), spawn("Supply", 80, 11, new Bytes().float(1, 500).data, [106, 10, 206]));
  record(ms(63), unitValues([[80, 3, 500]]));
  record(ms(64), unitValues([[80, 3, 482]]));
  record(ms(64.5), unitValues([[80, 3, 461]]));
  record(ms(70), unitValues([[80, 3, 580]]));
  record(ms(72), unitValues([[80, 3, 400]]));
  record(ms(73), remove(80, supplyReason));
  const airSupply = new Bytes().float(1, 90).int(7, 1).data;
  record(ms(75), spawn("Supply", 81, 12, airSupply, [440, 200, 804]));
  record(ms(75), spawn("Supply", 82, 12, airSupply, [104, 200, 808]));
  const landed = new Bytes().varint(zigzag(81)).varint(0).varint(33).f32(480).f32(10).f32(811).raw(new Uint8Array(20));
  record(ms(82), sized([2, 5], landed.data));
  record(ms(82), remove(82));
  record(ms(90), capture(7, 4, 12, false));
  return s.data;
}

/** D1 同步帧附加在虚构对局末尾，重复命令和坏包都夹在有效开关之间。 */
export function radarStream() {
  const command = (code: number, flags: number[]) => new Bytes().int(1, code).bytes(2, flags).data;
  const frame = (id: number, commands: Uint8Array[]) => {
    const batch = new Bytes().varint(1).varint(zigzag(id)).varint(commands.length + 1);
    batch.raw([0xff, 1, 2, 1, 0]); // 带扩展属性编号，长度为 1
    for (const cmd of commands) batch.raw([10]).varint(cmd.length).raw(cmd);
    return sized([0xd1, 0], batch.data);
  };
  const data = new Bytes().raw(stream());
  const record = (t: number, payload: Uint8Array) =>
    data.bytes(1, new Bytes().int(2, ms(t)).bytes(3, payload).data);
  record(91, frame(999, [command(22, [1])]));
  record(91, frame(30, [command(21, [1]), command(22, []), Uint8Array.of(0xff, 0xff), command(22, [3])]));
  record(92, frame(30, [command(22, [1])]));
  record(93, frame(30, [command(22, [0]), command(22, [1])]));
  record(94, Uint8Array.of(0xd1, 0, 20, 0, 1));
  record(95, frame(30, [command(22, [2])]));
  return data.data;
}

export function archive(id = MATCH, supplyReason?: number[], startTime = START) {
  const json = (v: unknown) => strToU8(JSON.stringify(v));
  const model = {
    Id: id, ClientVersion: "test-1", Duration: 120, WinnerTeam: 1,
    Details: {
      FightStatistic: {
        StartTime: startTime, TotalObjectiveZonesCount: 5, Data: {
          11: { UnitData: { 20: { SpawnTime: START + 10, Cost: "0" }, 21: { SpawnTime: START + 10 } } },
          12: { UnitData: { 30: { SpawnTime: START + 12 } } },
        },
      },
      UnitInfos: [{ UnitId: 3, Options: [471], Cost: 90 }, { UnitId: 60, Cost: 45 }, { UnitId: 9 }],
      Units: { 20: { ClientId: 11, InfoIndex: 0 }, 21: { ClientId: 11, InfoIndex: 1 }, 30: { ClientId: 12, InfoIndex: 2 } },
      UnitDeaths: [{ Time: START + 70, KillerNetId: 30, VictimNetId: 20 }, { Time: START + 65, VictimNetId: 21 }],
    },
  };
  return zipSync({
    "manifest.json": json({ formatVersion: 1, replayModelPath: "model.json", metadataPath: "meta.json", playersPath: "players.json", streamPath: "stream.bin" }),
    "model.json": json(model),
    "meta.json": json({ mapSceneName: "Testland", mapName: "Testland", matchDurationSeconds: 118.04 }),
    "players.json": json({ players: [{ id: 11, name: "Ash", teamSide: "Alpha" }, { id: 12, name: "Birch", teamSide: "Bravo" }] }),
    "stream.bin": stream(supplyReason),
  });
}
