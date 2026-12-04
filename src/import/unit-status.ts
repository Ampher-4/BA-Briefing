import type { ComponentLevels, UnitStatusTrack } from "../replay/unit-status";
import data from "./status-limits.json";
import { Fields, Reader, sizedPacket } from "./wire";

const names = ["Targeting", "Loading", "Optics", "Mobility"] as const;
const limits: Record<string, number[]> = data.units;
const armorOptions: Record<string, number> = data.armorOptions;
const decoder = new TextDecoder();

/** UnitInitData 的字段 17 是重复的 (NetworkCriticalEffectTypes, 等级)。 */
export function initialStatus(fields: Fields, unit: number, options: number[], ms: number): UnitStatusTrack {
  const row = limits[unit];
  const maxHealth = options.reduce<number | null>((hp, id) => armorOptions[id] ?? hp, row?.[0] ?? null);
  const track: UnitStatusTrack = { maxHealth, maxStress: row?.[1] ?? null, health: [], stress: [], components: [] };
  const hasHealth = fields.bytes(6)?.length === 4;
  if (hasHealth) addValue(track.health, ms, fields.f32(6));
  if (hasHealth || fields.bytes(16)?.length === 4) {
    addValue(track.stress, ms, fields.f32(16));
  }
  if (hasHealth || fields.bytes(17)) {
    const levels: ComponentLevels = [0, 0, 0, 0];
    const positions = [2, 3, 0, 1]; // 网络枚举为 Optics, Mobility, Targeting, Loading
    for (const [field, raw] of fields.entries()) {
      if (field !== 17 || !(raw instanceof Uint8Array)) continue;
      const item = Fields.parse(raw), slot = positions[item.int(1) ?? 0], value = item.int(2) ?? 0;
      if (slot !== undefined && validLevel(value)) levels[slot] = value;
    }
    track.components.push([ms, ...levels]);
  }
  return track;
}

function validLevel(value: unknown): value is number {
  return value === 0 || value === 1 || value === 2;
}

function addValue(samples: [number, number][], ms: number, value: number) {
  if (Number.isFinite(value) && samples.at(-1)?.[1] !== value) samples.push([ms, value]);
}

/** GalaxyVarsFrame v1。实体区每项有独立长度，其他目标与非单位实体也会出现在同一帧中。 */
export function readStatusFrame(payload: Uint8Array, ms: number, lookup: (id: number) => UnitStatusTrack | undefined) {
  const frame = sizedPacket(payload, 2);
  if (frame.byte() !== 1) return;
  const flags = frame.byte();
  if (!(flags & 4) || (flags & ~15)) return;
  if (flags & 1) frame.blob();
  if (flags & 2) {
    for (let i = frame.varint(); i > 0; i--) { frame.signed(); frame.blob(); }
  }
  for (let i = frame.varint(); i > 0; i--) {
    const track = lookup(frame.signed());
    const raw = frame.blob();
    if (!track || raw[0] !== 0xa2) continue;
    const values = new Reader(raw);
    values.byte();
    while (values.pos < raw.length) {
      const key = values.byte(), bytes = values.blob();
      if (bytes.length !== 4 || (key !== 1 && key !== 5)) continue;
      addValue(key === 1 ? track.health : track.stress, ms, new DataView(bytes.buffer, bytes.byteOffset, 4).getFloat32(0, true));
    }
  }
}

/** UnitGetCriticalEffect 传递完整四项等级，空字串清除全部损伤。 */
export function readComponentFrame(payload: Uint8Array, ms: number, lookup: (id: number) => UnitStatusTrack | undefined) {
  const packet = sizedPacket(payload, 2), track = lookup(packet.signed());
  if (!track) return;
  packet.varint(); // 组件地址
  const body = new Reader(packet.take(packet.varint() - 1));
  const json = body.blob();
  let levels: ComponentLevels = [0, 0, 0, 0];
  if (json.length) {
    let decoded;
    try { decoded = JSON.parse(decoder.decode(json)); } catch { return; }
    if (!decoded || !names.every(name => validLevel(decoded[name]))) return;
    levels = [decoded.Targeting, decoded.Loading, decoded.Optics, decoded.Mobility];
  }
  const previous = track.components.at(-1);
  if (!previous || levels.some((v, i) => v !== previous[i + 1])) track.components.push([ms, ...levels]);
}

export function alignStatus(track: UnitStatusTrack, seconds: (ms: number) => number) {
  for (const samples of [track.health, track.stress, track.components]) {
    for (const sample of samples) sample[0] = Math.round(seconds(sample[0]) * 1000) / 1000;
  }
  return track.health.length || track.stress.length || track.components.length ? track : undefined;
}
