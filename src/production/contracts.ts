import { label } from "../i18n";
import { z } from "zod";

const number = z.number();
const id = z.int();
const token = z.string().min(1);
const sec = number.nonnegative();
const point = z.strictObject({ x: number, y: number, z: number });
export const kinds = ["fire", "missile_launch", "unit_destroyed", "zone_changed", "building_destroyed"] as const;
export const size = z.strictObject({ width: z.int(), height: z.int(), fps: z.int() });
const current = z.strictObject({ mode: z.literal("current") });
const overview = z.strictObject({ mode: z.literal("overview") });
const group = z.strictObject({ mode: z.literal("frame_units"), unitIds: z.array(id).min(1).max(50), atSec: sec });
const follow = z.strictObject({ mode: z.literal("follow_unit"), unitId: id });
const camera = z.discriminatedUnion("mode", [current, overview, group, follow]);
const pose = z.strictObject({ focus: point, yaw: number, tilt: number, span: number.positive(), blur: number.min(0).max(1),
  projection: z.enum(["perspective", "orthographic"]), followId: id.nullable(), offset: point });
const flag = z.boolean();
const layers = z.strictObject({ pads: flag, supplies: flag, trails: flag, shots: flag, bullets: flag, cover: flag,
  garrison: flag, focus: flag, captions: flag, unitLabels: flag, autoHideLabels: flag, atlas: flag });
const color = z.string().regex(/^#[0-9a-f]{6}$/i);
const style = z.strictObject({ id, color, label: z.string(), role: z.enum(["self", "ally", "enemy", "neutral"]) });
const appearance = z.strictObject({ themeId: z.string(), observer: id.nullable(), selected: id.nullable(),
  teams: z.strictObject({ alpha: color, bravo: color }), styles: z.array(style),
  neutral: color, projectile: z.strictObject({ body: color, missile: color, bomb: color, indirect: color, rocket: color, shell: color, bullet: color }),
  labelOpacity: number.min(0).max(1), captionSize: number.min(0).max(100), captionOpacity: number.min(0).max(100) });
const settings = { name: z.string().trim().min(1).max(160), inSec: sec, outSec: sec, speed: number.positive(), camera, output: size };
const draft = z.strictObject({ ...settings, layers: layers.partial().optional() });
export const recipeSchema = z.strictObject({ ...settings, version: z.literal(1), fingerprint: token,
  layers: layers.extend({ atlas: flag.default(false) }), pose, appearance });
export type Draft = z.infer<typeof draft>;
export type Recipe = z.infer<typeof recipeSchema>;
export type Output = z.infer<typeof size>;
const session = { replayToken: token };
const cursor = z.int().nonnegative().optional();
const shotId = token;
export const inputs = {
  session: z.strictObject({}),
  find_units: z.strictObject({ ...session, name: z.string().optional(), team: z.enum(["alpha", "bravo"]).optional(), atSec: sec.optional(), cursor }),
  find_events: z.strictObject({ ...session, kinds: z.array(z.enum(kinds)).min(1), fromSec: sec.optional(), toSec: sec.optional(),
    actorId: id.optional(), targetId: id.optional(), cursor }),
  compose_shot: z.strictObject({ ...session, draft: draft.optional(), recipe: recipeSchema.optional() }),
  preview_frame: z.strictObject({ ...session, shotId, frame: z.int().nonnegative() }),
  export_clip: z.strictObject({ ...session, shotId, requestId: token }),
  export_status: z.strictObject({ ...session, jobId: token }),
  cancel_export: z.strictObject({ ...session, jobId: token }),
};
export type Tool = keyof typeof inputs;
export type Input<K extends Tool> = z.infer<(typeof inputs)[K]>;
export class ProductionError extends Error {
  constructor(readonly code: string, message: string, readonly field?: string) { super(label(message)); }
}
export const framesOf = (shot: Draft) => Math.max(1, Math.ceil((shot.outSec - shot.inSec) * shot.output.fps / shot.speed - 1e-8));
export const timeOf = (shot: Draft, frame: number) => shot.inSec + frame * shot.speed / shot.output.fps;

export function validateShot(shot: Draft, duration: number) {
  if (shot.inSec >= shot.outSec || shot.outSec > duration) throw new ProductionError("INVALID_RANGE", "片段必须在回放内，且结束时间晚于开始时间。", "outSec");
  const { width, height, fps } = shot.output;
  if (Math.min(width, height) < 2 || Math.min(width, height) > 2160 || Math.max(width, height) > 3840 ||
      width % 2 || height % 2 || ![30, 60].includes(fps)) {
    throw new ProductionError("UNSUPPORTED_OUTPUT", "请选择偶数宽高、最长边不超过 3840、短边不超过 2160，以及 30 或 60 fps。", "output");
  }
  if (!Number.isSafeInteger(framesOf(shot))) throw new ProductionError("INVALID_RANGE", "输出帧数超出范围。", "speed");
}
