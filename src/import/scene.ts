// 回放场景：把回放压缩包（格式 1）里的对局模型和数据流整理成回放查看器用的 SceneFile。
// 与 BAX 的 Rust 实现（crates/bax-engine/src/replay_scene.rs）是同一套规则，两边改动时一起改；
// 规则最早来自 BriefingAtlas-Replay 设计预览（见 NOTICE.md）。
// 场景坐标为 (Unity X, Unity Y, −Unity Z)；时间为开战后的秒数，按出生记录逐场对齐回放流与战报的时钟。

import type { SceneFile } from "../replay";
import { unitClass } from "../replay/unit-class";
import { ammoTable, unitTable } from "./tables";
import { unitAppearance } from "./variants";
import { alignStatus, initialStatus, readComponentFrame, readStatusFrame, recordSupplyStock, type SupplyStock } from "./unit-status";
import type { UnitStatusTrack } from "../replay/unit-status";
import { Fields, sizedPacket, transforms, vector, WireError } from "./wire";

// ---------------------------------------------------------------- 压缩包里的 JSON

export interface ReplayModel {
  Id: number;
  Date?: string | null;
  ClientVersion?: string;
  Duration?: number;
  WinnerTeam?: number | null;
  EloLow?: number | null;
  EloHigh?: number | null;
  Summary?: {
    Participants?: {
      Id?: number;
      Name?: string;
      IsBot?: boolean;
      Customization?: { Epaulet?: number | null };
      OldRating?: number | null;
      NewRating?: number | null;
    }[];
  };
  Details: {
    FightStatistic: {
      StartTime?: number | null;
      TotalObjectiveZonesCount?: number | null;
      Data?: Record<string, {
        OldRating?: number | null;
        NewRating?: number | null;
        OldTopPosition?: number | null;
        UnitData?: Record<string, { SpawnTime?: number | null; Cost?: number | string | null }>;
      }>;
    };
    UnitInfos?: { UnitId: number; Options?: number[]; Cost?: number | string | null }[];
    Units?: Record<string, { ClientId?: number | null; InfoIndex?: number | null }>;
    UnitDeaths?: { Time?: number | null; KillerNetId?: number | null; VictimNetId?: number | null }[];
  };
}

export interface ReplayMetadata { mapSceneName?: string | null; mapName?: string; matchDurationSeconds?: number | null }
export interface ReplayRoster { players: { id: number; name?: string; teamSide: string; country?: string; isBot?: boolean }[] }

// ---------------------------------------------------------------- 分类

/** 兵种规则在 src/replay/unit-class.ts，图鉴也用它。 */
export { unitClass };

// ---------------------------------------------------------------- 整理

function recordedCost(raw: number | string | null | undefined) {
  const value = typeof raw === "string" && /^\d+$/.test(raw) ? Number(raw) : raw;
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0 ? value : null;
}

type Xyz = [number, number, number];
interface Sample { t: number; p: Xyz }

interface Entity {
  id: number;
  player: number;
  born: number;
  end: number | null;
  /** 回放毫秒与 Unity 坐标。 */
  track: [number, Xyz][];
  unit?: number;
  cost?: number | null;
  status?: UnitStatusTrack;
  options?: number[];
  radar?: [number, number][];
  ammunition?: Record<number, [number, number][]>;
  missile?: { ammo: number | null; source: number | null; target: number | null };
  stock?: SupplyStock;
  awaitingLanding?: boolean;
}

/** 与 Rust 的 f64::round 相同：.5 远离零取整。 */
const roundTo = (v: number, scale: number) => (Math.sign(v) * Math.round(Math.abs(v) * scale)) / scale;
const r2 = (v: number) => roundTo(v, 100);
const r1 = (v: number) => roundTo(v, 10);

function recordAmmo(entity: Entity | undefined, ms: number, ammo: number | null, remaining: number) {
  if (entity?.unit === undefined || ammo === null || !ammoTable.has(ammo) || !Number.isSafeInteger(remaining)) return;
  const tracks = entity.ammunition ??= {};
  const samples = tracks[ammo] ??= [];
  if (samples.at(-1)?.[0] === ms) samples.pop();
  if (samples.at(-1)?.[1] !== remaining) samples.push([ms, remaining]);
}

// D1 属性 181 是全局补给批次。每条记录自带单位编号，字段 2 会重复出现。
function readAmmoUpdates(blob: Uint8Array, ms: number, entities: Map<number, Entity>) {
  for (const [key, raw] of Fields.parse(blob).entries()) {
    if (key !== 1 || !(raw instanceof Uint8Array)) continue;
    const item = Fields.parse(raw);
    const id = item.int(1);
    if (id === null) continue;
    for (const [field, pair] of item.entries()) {
      if (field !== 2 || !(pair instanceof Uint8Array)) continue;
      const update = Fields.parse(pair);
      recordAmmo(entities.get(id), ms, update.int(1), update.int(2) ?? 0);
    }
  }
}

/** D1 同步批次。未知属性按长度跳过，损坏的批次不影响后续消息。 */
function readSyncFrame(payload: Uint8Array, ms: number, entities: Map<number, Entity>) {
  try {
    const packet = sizedPacket(payload, 2);
    const count = packet.varint();
    for (let i = 0; i < count; i++) {
      const id = packet.signed(), props = packet.varint();
      for (let j = 0; j < props; j++) {
        const prop = packet.byte();
        if (prop === 0xff) packet.take(2);
        const blob = packet.blob();
        if (prop === 181) {
          try { readAmmoUpdates(blob, ms, entities); }
          catch (error) { if (!(error instanceof WireError)) throw error; }
          continue;
        }
        if (prop !== 0x0a || blob.length < 2) continue;
        const entity = entities.get(id);
        if (entity?.unit === undefined) continue;
        let command: Fields;
        try { command = Fields.parse(blob); }
        catch (error) { if (error instanceof WireError) continue; throw error; }
        const flags = command.bytes(2)?.[0];
        if (command.int(1) !== 22 || flags === undefined) continue;
        const active = flags & 1;
        const radar = entity.radar ??= [];
        if (radar.at(-1)?.[0] === ms) radar.pop();
        if (radar.at(-1)?.[1] !== active) radar.push([ms, active]);
      }
    }
  } catch (error) {
    if (!(error instanceof WireError)) throw error;
  }
}

export function buildScene(model: ReplayModel, metadata: ReplayMetadata, roster: ReplayRoster, stream: Uint8Array): SceneFile {
  const details = model.Details;
  const stats = details.FightStatistic;
  const infos = details.UnitInfos ?? [];
  const instances = details.Units ?? {};

  const entities = new Map<number, Entity>();
  let earliestEpochMs = Infinity, latestEpochMs = -Infinity;
  let battlePhaseMs: number | null = null;
  const statusOf = (net: number) => entities.get(net)?.status;
  const shots: { ms: number; shooter: number; ammo: number; target: number | null; point: Xyz | null }[] = [];
  const destroyedBuildings = new Map<number, number>();
  const supplyBlasts: { ms: number; position: Xyz; airborne: boolean }[] = [];
  const captures: { ms: number; zone: number; side: number | null; player: number; taken: boolean }[] = [];

  for (const [field, message] of Fields.parse(stream).entries()) {
    if (field !== 1 || !(message instanceof Uint8Array)) continue;
    const envelope = Fields.parse(message);
    const ms = envelope.int(2) ?? 0;
    const payload = envelope.needBytes(3);
    if (payload.length < 2) continue;
    const [a, b] = payload;
    if (a === 0xd2 && b === 0x00) {
      const packet = sizedPacket(payload, 2);
      const flags = packet.varint();
      const key = new TextDecoder().decode(packet.blob());
      if (key !== "Unit" && key !== "Missile" && key !== "Supply") continue;
      if (flags & 2) packet.varint(); // 预制体编号
      const net = packet.signed(), player = packet.signed();
      const descriptor = Fields.parse(packet.blob());
      const xyz: Xyz = [packet.f32(), packet.f32(), packet.f32()];
      const entity: Entity = { id: net, player, born: ms, end: null, track: [[ms, xyz]] };
      if (key === "Unit") {
        const instance = instances[String(net)];
        if (!instance) throw new WireError("回放里的单位不在对局模型中");
        const info = instance.InfoIndex == null ? undefined : infos[instance.InfoIndex];
        if (!info || info.UnitId === undefined) throw new WireError("回放里的单位缺少型号");
        const unit = info.UnitId;
        if (unit !== descriptor.int(1) || player !== instance.ClientId) throw new WireError("回放里的单位 {0} 与对局模型不符", [net]);
        entity.unit = unit;
        entity.options = info.Options ?? [];
        entity.status = initialStatus(descriptor, unit, entity.options, ms);
        const record = stats.Data?.[String(player)]?.UnitData?.[String(net)];
        entity.cost = recordedCost(record?.Cost) ?? recordedCost(info.Cost);
        const spawn = record?.SpawnTime;
        if (spawn != null && spawn > 0) {
          const epochMs = spawn * 1000 - ms;
          earliestEpochMs = Math.min(earliestEpochMs, epochMs);
          latestEpochMs = Math.max(latestEpochMs, epochMs);
        }
      } else if (key === "Supply") {
        entity.stock = { points: null, weightKg: [], active: [] };
        if (descriptor.bytes(1)?.length === 4) recordSupplyStock(entity.stock, ms, descriptor.f32(1));
        entity.awaitingLanding = !!descriptor.int(7);
      } else {
        const shot = Fields.parse(Fields.parse(descriptor.needBytes(3)).needBytes(1));
        entity.missile = { ammo: shot.int(3), source: descriptor.int(4), target: shot.int(6) };
        const { source, ammo } = entity.missile;
        if (source !== null) recordAmmo(entities.get(source), ms, ammo, shot.int(9) ?? 0);
      }
      // 同一编号再次出生时替换原记录，但保持原来的先后顺序（Map 的 set 不改变已有键的位置）
      entities.set(net, entity);
    } else if (a === 0xd1 && b === 0x00) {
      readSyncFrame(payload, ms, entities);
    } else if (a === 0xdd && b === 0x00) {
      readStatusFrame(payload, ms, id => entities.get(id));
    } else if (a === 2 && b === 5) {
      // SupplyCode.PositionCompensation：空投堆落地后同步完整的位置与朝向。
      const packet = sizedPacket(payload, 2);
      const supply = entities.get(packet.signed());
      if (supply?.awaitingLanding) {
        packet.varint();
        if (packet.varint() === 33 && packet.data.length - packet.pos === 32) {
          supply.born = ms;
          supply.track = [[ms, [packet.f32(), packet.f32(), packet.f32()]]];
          supply.awaitingLanding = false;
        }
      }
    } else if (a === 0x02 && b === 0x18) {
      readComponentFrame(payload, ms, statusOf);
    } else if (a === 214) {
      for (const [net, change] of transforms(payload)) {
        const entity = entities.get(net);
        if (!entity || change.every(v => v === null)) continue;
        const last = entity.track[entity.track.length - 1];
        const xyz = change.map((v, k) => v ?? last[1][k]) as Xyz;
        if (last[0] === ms) last[1] = xyz;
        else entity.track.push([ms, xyz]);
      }
    } else if (a === 0xd4 && b === 0x00) {
      const removal = sizedPacket(payload, 2).fields();
      const entity = entities.get(removal.needInt(1));
      if (entity) {
        // SupplyDestroyReason 在五字节移除负载的首字节。
        const reason = removal.bytes(2);
        if (entity.stock && entity.end === null && reason?.length === 5 && reason[0] === 0x14) {
          const airborne = !!entity.awaitingLanding;
          const position = airborne ? entity.track[entity.track.length - 1][1] : entity.track[0][1];
          supplyBlasts.push({ ms, position, airborne });
        }
        entity.end = ms;
      }
    } else if (a === 0x02 && b === 0x64) {
      const packet = sizedPacket(payload, 2);
      const shooter = packet.signed();
      packet.varint(); // 组件地址
      const body = packet.take(Math.max(0, packet.varint() - 1));
      const envelope = Fields.parse(body);
      if (envelope.int(1) === 101) {
        // WeaponShot
        const shot = Fields.parse(Fields.parse(envelope.needBytes(3)).needBytes(1));
        // WeaponShot 的字段 9 为事件后的库存，耗尽时省略默认值 0。
        recordAmmo(entities.get(shooter), ms, shot.int(3), shot.int(9) ?? 0);
        shots.push({ ms, shooter, ammo: shot.needInt(3), target: shot.int(6), point: vector(shot.bytes(5)) });
      }
    } else if (a === 0x00 && b === 0x98 && payload.length === 5) {
      // 0x0a 是部署阶段；首次 0x14 标记开战。
      if (sizedPacket(payload, 2).byte() === 0x14) battlePhaseMs ??= ms;
    } else if (a === 0x00 && b === 0x54) {
      const id = sizedPacket(payload, 2).fields(1).int(1) ?? 0;
      const previous = destroyedBuildings.get(id);
      if (previous === undefined || ms < previous) destroyedBuildings.set(id, ms);
    } else if (a === 0x00 && b === 0x51) {
      const message = sizedPacket(payload, 2).fields();
      if (message.int(1) === 3) {
        // 目标区归属
        const update = Fields.parse(message.needBytes(2));
        const zone = Fields.parse(update.needBytes(1));
        captures.push({ ms, zone: zone.needInt(1), side: zone.int(2), player: update.needInt(3), taken: !!update.int(2) });
      }
    }
  }

  // SpawnTime 只精确到整秒。用出生记录估计录像第 0 毫秒的 Unix 时间；
  // 没有出生记录的房间可用录像模型自身的 UTC 日期。
  const streamEpochMs = Number.isFinite(earliestEpochMs)
    ? (earliestEpochMs + latestEpochMs + 1000) / 2
    : Date.parse(model.Date ?? "");
  if (!Number.isFinite(streamEpochMs)) throw new WireError("回放里没有可以对齐时钟的出生记录或录像日期");
  const recordedStart = stats.StartTime;
  const hasStart = recordedStart != null && recordedStart > 0;
  const battleStartMs = hasStart ? recordedStart * 1000 - streamEpochMs : battlePhaseMs;
  if (battleStartMs === null) throw new WireError("回放缺少开战时间和开战阶段记录");
  const seconds = (ms: number) => (ms - battleStartMs) / 1000;
  // 自定义房间的 StartTime 为 0，击毁记录仍使用整秒 Unix 时间。
  const start = hasStart ? recordedStart : Math.floor((streamEpochMs + battleStartMs) / 1000);

  const deaths = (details.UnitDeaths ?? [])
    .filter(d => d.Time != null && d.VictimNetId != null)
    .map(d => [d.Time! - start, d.KillerNetId ?? 0, d.VictimNetId!] as [number, number, number])
    .sort((x, y) => x[0] - y[0] || x[1] - y[1] || x[2] - y[2]);
  const deathOf = new Map(deaths.map(([t, , victim]) => [victim, t]));

  const units: (SceneFile["units"][number] & { samples: Sample[]; slots: number })[] = [];
  const missiles: (SceneFile["missiles"][number] & { samples: Sample[] })[] = [];
  const supplies: NonNullable<SceneFile["supplies"]> = [];
  for (const e of entities.values()) {
    const samples = e.track.map(([ms, [x, y, z]]) => ({ t: seconds(ms), p: [x, y, -z] as Xyz }));
    const born = r2(seconds(e.born));
    const end = e.end === null ? null : r2(seconds(e.end));
    if (e.unit !== undefined) {
      const row = unitTable.get(e.unit);
      const variant = unitAppearance(e.unit, e.options ?? []);
      const status = e.status && alignStatus(e.status, seconds);
      if (e.ammunition) {
        for (const samples of Object.values(e.ammunition)) {
          for (const sample of samples) sample[0] = roundTo(seconds(sample[0]), 1000);
          samples.sort((a, b) => a[0] - b[0]);
        }
      }
      units.push({
        id: e.id, player: e.player, unit: e.unit,
        kind: unitClass(row?.category ?? null, row?.role ?? null),
        // 游戏的名称表里有的名字带尾随空格
        name: (variant?.name ?? row?.name ?? "").trim() || `型号 #${e.unit}`,
        thumbnail: variant?.thumbnail ?? null, cost: e.cost ?? null,
        foot: row?.type === 2,
        type: row?.type ?? null, role: row?.role ?? null,
        born, end, death: deathOf.get(e.id) ?? null, track: [], carried: [],
        ...(status && { status }),
        ammunition: e.ammunition ?? {},
        ...(e.radar?.length ? { radar: e.radar.flatMap(([ms, active]) => [roundTo(seconds(ms), 1000), active]) } : {}),
        ...(e.options?.length ? { options: e.options } : {}),
        samples, slots: row?.slots ?? 0,
      });
    } else if (e.stock && !e.awaitingLanding) {
      const [x, , z] = e.track[0][1];
      supplies.push({ id: e.id, x: r1(x), z: r1(-z), born: roundTo(seconds(e.born), 1000), end: e.end === null ? null : roundTo(seconds(e.end), 1000),
        weightKg: e.stock.weightKg.map(([ms, kg]) => [roundTo(seconds(ms), 1000), kg]),
        active: e.stock.active.map(([a, b]) => [roundTo(seconds(a), 1000), roundTo(seconds(b), 1000)]) });
    } else if (e.missile) {
      missiles.push({ id: e.id, player: e.player, ammo: e.missile.ammo ?? 0, source: e.missile.source, target: e.missile.target, born, end, track: [], samples });
    }
  }

  // 搭载：每名玩家能载步兵的非徒步单位
  const carriers = new Map<number, Carrier[]>();
  for (const u of units) {
    if (u.slots > 0 && !u.foot) {
      const list = carriers.get(u.player) ?? [];
      list.push(new Carrier(u.id, u.born, u.death, u.death ?? u.end, u.samples));
      carriers.set(u.player, list);
    }
  }
  for (const u of units) {
    const list = carriers.get(u.player);
    if (u.foot && list) u.carried = carriedIntervals(u.samples, u.death, list);
  }

  const ammo: SceneFile["ammo"] = {};
  const used = [...new Set([...shots.map(s => s.ammo), ...missiles.map(m => m.ammo)])].sort((x, y) => x - y);
  for (const id of used) {
    const row = ammoTable.get(id);
    if (row) ammo[String(id)] = { name: row.name, kind: row.kind, trajectory: row.trajectory, speed: row.speed, aoe: row.aoe };
  }

  const unitIds = new Set(units.map(u => u.id));
  const shotRows = shots
    .filter(s => unitIds.has(s.shooter) && ammo[String(s.ammo)])
    .map(s => {
      const row = [r2(seconds(s.ms)), s.shooter, s.ammo, s.target !== null && unitIds.has(s.target) ? s.target : 0];
      if (s.point) row.push(r1(s.point[0]), r1(s.point[1]), r1(-s.point[2]));
      return row;
    });

  // 目标区归属记录里的阵营编号：1 为 Alpha，4 为 Bravo（地图的 teamUids）
  const sideOf = (side: number | null): "alpha" | "bravo" | null => (side === 1 ? "alpha" : side === 4 ? "bravo" : null);
  const control: SceneFile["control"] = [];
  const latest = new Map<number, SceneFile["control"][number]>();
  for (const c of captures) {
    const owner = c.taken ? sideOf(c.side) : null;
    const previous = latest.get(c.zone);
    if (previous && previous.owner === owner) {
      if (!previous.players.includes(c.player)) previous.players.push(c.player);
      continue;
    }
    const change = { t: r2(seconds(c.ms)), zone: c.zone, owner, players: [c.player] };
    latest.set(c.zone, change);
    control.push(change);
  }

  const finitePos = (v: number | null | undefined): number | undefined =>
    typeof v === "number" && Number.isFinite(v) && v > 0 ? v : undefined;
  const participantById = new Map<number, NonNullable<NonNullable<ReplayModel["Summary"]>["Participants"]>[number]>();
  for (const part of model.Summary?.Participants ?? []) {
    if (typeof part.Id === "number") participantById.set(part.Id, part);
  }

  const players: SceneFile["players"] = [];
  for (const p of roster.players) {
    const team = p.teamSide.toLowerCase();
    if (team !== "alpha" && team !== "bravo") continue;
    const part = participantById.get(p.id);
    const stat = stats.Data?.[String(p.id)];
    const oldRating = finitePos(part?.OldRating) ?? finitePos(stat?.OldRating);
    const newRating = finitePos(part?.NewRating) ?? finitePos(stat?.NewRating);
    const rating = oldRating ?? newRating;
    const elo = rating !== undefined ? Math.round(rating) : undefined;
    const eloDelta = oldRating !== undefined && newRating !== undefined ? Math.round(newRating - oldRating) : undefined;
    const rawLevel = part?.Customization?.Epaulet;
    const level = typeof rawLevel === "number" && Number.isSafeInteger(rawLevel) && rawLevel > 0 ? rawLevel : undefined;
    const rawRank = stat?.OldTopPosition;
    const rank = typeof rawRank === "number" && Number.isSafeInteger(rawRank) && rawRank > 0 ? rawRank : undefined;
    const country = typeof p.country === "string" && p.country.trim() ? p.country.trim() : undefined;
    const isBot = p.isBot || part?.IsBot ? true : undefined;
    players.push({
      id: p.id,
      name: p.name ?? part?.Name ?? "",
      team,
      ...(elo !== undefined ? { elo } : {}),
      ...(eloDelta !== undefined ? { eloDelta } : {}),
      ...(level !== undefined ? { level } : {}),
      ...(rank !== undefined ? { rank } : {}),
      ...(country !== undefined ? { country } : {}),
      ...(isBot ? { isBot } : {}),
    });
  }

  const eloLow = finitePos(model.EloLow);
  const eloHigh = finitePos(model.EloHigh);

  return {
    format: 1,
    match: model.Id,
    client: model.ClientVersion ?? "",
    ...(hasStart ? { startedAt: recordedStart } : {}),
    map: metadata.mapSceneName ?? null,
    mapName: metadata.mapName ?? "",
    duration: r1(metadata.matchDurationSeconds ?? model.Duration ?? 0),
    winner: model.WinnerTeam === 0 ? "alpha" : model.WinnerTeam === 1 ? "bravo" : null,
    ...(eloLow !== undefined ? { eloLow: Math.round(eloLow) } : {}),
    ...(eloHigh !== undefined ? { eloHigh: Math.round(eloHigh) } : {}),
    players,
    supplies,
    supplyExplosions: supplyBlasts.map(({ ms, position: [x, y, z], airborne }) => ({
      t: roundTo(seconds(ms), 1000), x: r1(x), z: r1(-z), ...(airborne ? { airY: r1(y) } : {}),
    })).sort((a, b) => a.t - b.t),
    units: units.map(({ samples, slots: _slots, ...u }) => ({ ...u, track: flatten(compact(samples)) })),
    missiles: missiles.map(({ samples, ...m }) => ({ ...m, track: flatten(compact(samples)) })),
    shots: shotRows,
    buildingDestructions: Array.from(destroyedBuildings, ([id, ms]): [number, number] => [r2(seconds(ms)), id])
      .sort((a, b) => a[0] - b[0]),
    ammo,
    deaths: deaths.map(([t, k, v]) => [r2(t), k, v]),
    control,
    zoneCount: stats.TotalObjectiveZonesCount ?? null,
    ...(units.some(u => u.radar?.length) ? { hasRadarTelemetry: true } : {}),
  };
}

/** 去掉静止段中间的心跳采样，只留每段的两端。瞬移原样保留，由渲染器按速度区分（src/replay/tracks.ts）。 */
function compact(track: Sample[]) {
  const out: Sample[] = [];
  const same = (a: Xyz, b: Xyz) => a[0] === b[0] && a[1] === b[1] && a[2] === b[2];
  track.forEach((s, i) => {
    const prev = out[out.length - 1], next = track[i + 1];
    if (prev && next && same(s.p, prev.p) && same(s.p, next.p)) return;
    out.push(s);
  });
  return out;
}

function flatten(track: Sample[]) {
  return track.flatMap(s => [r2(s.t), r1(s.p[0]), r1(s.p[1]), r1(s.p[2])]);
}

// ---------------------------------------------------------------- 搭载

class Carrier {
  constructor(readonly id: number, readonly born: number, readonly death: number | null, readonly gone: number | null, readonly track: Sample[]) {}

  alive(t0: number, t1: number) {
    return this.born <= t1 && (this.gone === null || this.gone >= t0);
  }

  /** t 时刻的位置（相邻采样线性插值，两端保持）。 */
  at(t: number): Xyz {
    const track = this.track;
    let lo = 0, hi = track.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (track[mid].t <= t) lo = mid + 1; else hi = mid;
    }
    if (lo === 0) return track[0].p;
    if (lo >= track.length) return track[track.length - 1].p;
    const a = track[lo - 1], b = track[lo];
    const k = (t - a.t) / Math.max(1e-6, b.t - a.t);
    return [0, 1, 2].map(j => a.p[j] + (b.p[j] - a.p[j]) * k) as Xyz;
  }

  /** 载具第一次开到上车点附近、之后又开走的时刻；没有开走时为 null。 */
  pickup(here: Xyz, t0: number, t1: number) {
    let near: number | null = null;
    for (let t = t0; t <= t1; t += 1) {
      const d = flatDistance(this.at(t), here);
      if (near === null && d < 25) near = t;
      else if (near !== null && d > 80) return near;
    }
    return null;
  }
}

const flatDistance = (a: Xyz, b: Xyz) => Math.hypot(a[0] - b[0], a[2] - b[2]);
const distance = (a: Xyz, b: Xyz) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

/**
 * 徒步单位在载具里时不再报告位置：停在上车处，下车时出现在载具旁。
 * 一段静止以跳到同一玩家某个载具旁结束，或者和接走它的载具一起被击毁，就算在车上。
 */
function carriedIntervals(samples: Sample[], death: number | null, carriers: Carrier[]) {
  const runs: [number, number][] = [];
  let start = 0;
  for (let i = 1; i <= samples.length; i++) {
    if (i === samples.length || distance(samples[i].p, samples[start].p) > 0.5) {
      runs.push([start, i - 1]);
      start = i;
    }
  }
  const intervals: [number, number, number][] = [];
  for (const [first, last] of runs) {
    const t0 = samples[first].t, here = samples[first].p;
    const next = samples[last + 1];
    if (next && distance(samples[last].p, next.p) > 40) {
      const t1 = next.t;
      let best: { gap: number; carrier: Carrier } | null = null;
      for (const c of carriers) {
        if (!c.alive(t1 - 5, t1)) continue;
        const gap = flatDistance(c.at(t1), next.p);
        if (!best || gap < best.gap || (gap === best.gap && c.id < best.carrier.id)) best = { gap, carrier: c };
      }
      if (!best || best.gap > 40) continue;
      const near = best.carrier.pickup(here, t0, t1);
      intervals.push([r2(near ?? t0), r2(t1), best.carrier.id]);
    } else if (!next && death !== null) {
      for (const c of carriers) {
        if (c.death !== null && Math.abs(c.death - death) <= 3 && c.alive(t0, death)) {
          const near = c.pickup(here, t0, death);
          if (near !== null) {
            intervals.push([r2(near), r2(death), c.id]);
            break;
          }
        }
      }
    }
  }
  const merged: [number, number, number][] = [];
  for (const iv of intervals) {
    const last = merged[merged.length - 1];
    if (last && last[2] === iv[2] && iv[0] - last[1] < 1) last[1] = iv[1];
    else merged.push(iv);
  }
  return merged;
}
