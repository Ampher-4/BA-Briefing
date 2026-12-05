import { t } from "../i18n";
import type { ReplayViewer, SceneFile } from "../replay";
import { toJSONSchema } from "zod";
import { framesOf, inputs, ProductionError, timeOf, type Input, type Recipe, type Tool } from "./contracts";
import { ProductionPanel } from "./panel";
import { ShotStudio } from "./studio";

interface WebContext {
  registerTool(tool: { name: string; description: string; inputSchema: object; annotations: {readOnlyHint: boolean};
    execute: (raw: unknown, options: {signal: AbortSignal}) => Promise<unknown> }, options: {signal: AbortSignal}): Promise<void> | void;
  waitForToolsUntil?(promise: Promise<unknown>): void;
}
export interface WebDocument extends Document { modelContext?: WebContext }
const descriptions: Record<Tool,string> = {
  session: "Read the current replay, selected unit, replayToken and supported clip specifications.",
  find_units: "Find unit instances by model name, team or match time. Page through nextCursor.",
  find_events: "Find recorded combat or objective events by match seconds and unit instance IDs. Estimated projectile arrival is distinct from recorded kills.",
  compose_shot: "Create a reproducible camera shot from exactly one draft or saved recipe. Times are match seconds. Use current, overview, frame_units or follow_unit.",
  preview_frame: "Render a zero-based output frame. Return JPEG data URL and subject pixel positions at the requested output size.",
  export_clip: "Render an MP4 and editing cues from a shot. Reuse requestId when retrying. Poll export_status.",
  export_status: "Read export state, completed frames, output codec and editing cues. Ready files are downloadable on the shot card.",
  cancel_export: "Stop the specified video export. Repeating a cancellation returns its terminal state.",
};
const readonlyTools = new Set<Tool>(["session", "find_units", "find_events", "export_status"]);
const outputSupport = { fps: [30,60], maxLongEdge: 3840, maxShortEdge: 2160, evenDimensions: true, audioTrack: false };
interface Job {
  jobId: string; shotId: string; state: "running" | "cancelled" | "ready" | "failed"; completedFrames: number; totalFrames: number;
  spec: Recipe["output"] & {codec: string | null; audioTrack: false}; fileName?: string; cues?: ReturnType<ShotStudio["index"]["cues"]>;
  error?: { code: string; message: string };
}
function failure(error: unknown) {
  if (error instanceof ProductionError) return { code: error.code, message: error.message, field: error.field };
  if (error instanceof DOMException && error.name === "NotSupportedError") return { code: "UNSUPPORTED_OUTPUT", message: error.message };
  if (error instanceof DOMException && error.name === "AbortError") return { code: "CANCELLED", message: t("操作已取消。") };
  return { code: "RENDER_FAILED", message: error instanceof Error ? error.message : String(error) };
}

function register<K extends Tool>(context: WebContext, name: K, lifetime: AbortSignal, run: (args: Input<K>, signal: AbortSignal) => unknown) {
  const schema = inputs[name];
  return context.registerTool({ name: "briefing_" + name, description: descriptions[name],
    inputSchema: toJSONSchema(schema, { io: "input", target: "draft-07" }), annotations: { readOnlyHint: readonlyTools.has(name) },
    execute: async (raw, {signal}) => {
      try {
        signal.throwIfAborted();
        if (lifetime.aborted) throw new ProductionError("STALE_REPLAY", "回放已更换。");
        const parsed = schema.safeParse(raw);
        if (!parsed.success) {
          const issue = parsed.error.issues[0];
          throw new ProductionError("INVALID_RANGE", issue.message, issue.path.join("."));
        }
        return await run(parsed.data as Input<K>, signal);
      } catch (error) { return { ok: false, error: failure(error) }; }
    },
  }, {signal: lifetime});
}

class ActiveReplay {
  readonly token = crypto.randomUUID();
  readonly life = new AbortController();
  private locked = false;
  private pending?: AbortController;
  private jobs = new Map<string, Job>();
  private requests = new Map<string, Job>();

  constructor(readonly studio: ShotStudio, private panel: ProductionPanel) {}

  async register(context: WebContext) {
    const tool = <K extends Exclude<Tool, "session">>(name: K, run: (a: Input<K>, signal: AbortSignal) => unknown) =>
      register(context, name, this.life.signal, (a, signal) => {
        if (a.replayToken !== this.token) throw new ProductionError("STALE_REPLAY", "请重新读取当前会话。");
        return run(a, signal);
      });
    await Promise.all([
      tool("find_units", a => this.studio.index.findUnits(a)),
      tool("find_events", a => this.studio.index.findEvents(a)),
      tool("compose_shot", (a, signal) => this.exclusive(async () => {
        const shot = await this.studio.compose(a.draft, a.recipe);
        signal.throwIfAborted(); this.life.signal.throwIfAborted();
        this.panel.shot(shot.shotId, shot.recipe);
        return shot;
      })),
      tool("preview_frame", (a, signal) => this.exclusive(() => this.preview(a, AbortSignal.any([signal,this.life.signal])))),
      tool("export_clip", a => this.start(a)),
      tool("export_status", a => this.job(a.jobId)),
      tool("cancel_export", a => this.cancel(a.jobId)),
    ]);
  }

  private async exclusive<T>(run: () => Promise<T>) {
    if (this.locked) throw new ProductionError("BUSY", "制作画布正在使用。");
    this.locked = true;
    try { return await run(); } finally { this.locked = false; }
  }

  private async preview({shotId,frame}: Input<"preview_frame">, signal: AbortSignal) {
    const shot = this.studio.shot(shotId);
    if (frame >= framesOf(shot)) throw new ProductionError("INVALID_RANGE", "帧号超出镜头范围。", "frame");
    const capture = await this.studio.capture(shot, signal);
    try {
      const canvas = document.createElement("canvas");
      canvas.width = shot.output.width; canvas.height = shot.output.height;
      const matchSec = timeOf(shot,frame);
      capture.draw(canvas.getContext("2d")!, matchSec);
      const thumbnail = document.createElement("canvas"), scale = Math.min(1, 720 / Math.max(canvas.width, canvas.height));
      thumbnail.width = Math.max(1,Math.round(canvas.width * scale)); thumbnail.height = Math.max(1,Math.round(canvas.height * scale));
      thumbnail.getContext("2d")!.drawImage(canvas,0,0,thumbnail.width,thumbnail.height);
      const jpeg = thumbnail.toDataURL("image/jpeg",0.9);
      this.panel.preview(shotId, frame, jpeg);
      return { shotId, frame, matchSec, jpeg, subjects: capture.subjects() };
    } finally { capture.end(); }
  }

  private start({shotId, requestId}: Input<"export_clip">) {
    const prior = this.requests.get(requestId);
    if (prior) {
      if (prior.shotId !== shotId) throw new ProductionError("REQUEST_CONFLICT", "请求号已用于另一镜头。");
      return { jobId: prior.jobId };
    }
    const shot = this.studio.shot(shotId);
    if (this.locked) throw new ProductionError("BUSY", "制作画布正在使用。");
    const job: Job = { jobId: crypto.randomUUID(), shotId, state: "running", completedFrames: 0, totalFrames: framesOf(shot),
      spec: { ...shot.output, codec: null, audioTrack: false } };
    this.requests.set(requestId, job); this.jobs.set(job.jobId, job);
    const controller = this.pending = new AbortController();
    this.finished = this.exclusive(() => this.encode(job, shot, controller.signal));
    return { jobId: job.jobId };
  }

  private async encode(job: Job, shot: Recipe, signal: AbortSignal) {
    const row = this.panel.job(job.shotId, () => this.cancel(job.jobId));
    row.progress(0, job.totalFrames);
    try {
      const {encodeClip} = await import("../replay/video-encoder");
      signal.throwIfAborted();
      const capture = await this.studio.capture(shot, signal);
      let blob: Blob;
      try {
        blob = await encodeClip({ start: shot.inSec, end: shot.outSec, speed: shot.speed, size: shot.output,
          fps: shot.output.fps === 60 ? 60 : 30, captions: shot.layers.captions }, signal, capture.draw, fraction => {
          job.completedFrames = Math.round(fraction * job.totalFrames); row.progress(job.completedFrames, job.totalFrames);
        }, codec => { job.spec.codec = codec; });
      } finally { if (!this.life.signal.aborted) capture.end(); }
      signal.throwIfAborted();
      const name = shot.name.replace(/[<>:"/\\|?*]/g, "_") + "-" + shot.output.fps + "fps";
      job.fileName = name + ".mp4"; job.cues = this.studio.index.cues(shot);
      row.files(name, blob, { version: 1, fingerprint: shot.fingerprint, inSec: shot.inSec, speed: shot.speed, fps: shot.output.fps, cues: job.cues });
      job.completedFrames = job.totalFrames; job.state = "ready"; row.finish(() => t("已完成 · {0} 帧", job.totalFrames));
    } catch (error) {
      job.state = signal.aborted ? "cancelled" : "failed";
      if (!signal.aborted) job.error = failure(error);
      row.finish(() => job.error?.message ?? t("已取消"));
    } finally { this.pending = undefined; }
  }

  private job(id: string) {
    const job = this.jobs.get(id);
    if (!job) throw new ProductionError("UNKNOWN_ID", "未知导出任务。", "jobId");
    return job;
  }

  private async cancel(id: string) {
    const job = this.job(id);
    if (job.state === "running") {
      this.pending?.abort();
      await this.finished;
    }
    return job;
  }

  private finished?: Promise<void>;

  dispose() {
    this.life.abort(); this.pending?.abort();
    this.studio.dispose(); this.panel.clear();
  }
}

export function mountProduction(context: WebContext, viewer: ReplayViewer, maps: string, root: HTMLElement) {
  const lifetime = new AbortController(), panel = new ProductionPanel(root);
  let active: ActiveReplay | undefined, version = 0, state = "empty", message = "";
  const registration = Promise.resolve(register(context, "session", lifetime.signal, () => ({
    state, message, showcase: new URL("?showcase=10007718", location.href).href, importInput: "#file",
    ...(active && state === "ready" ? { replayToken: active.token, map: viewer.scene!.mapName, durationSec: viewer.scene!.duration,
      timeSec: viewer.time, selectedId: viewer.selected, output: outputSupport } : {}),
  })));
  context.waitForToolsUntil?.(registration);
  function reset(next: string) { ++version; active?.dispose(); active = undefined; state = next; message = ""; return version; }
  return {
    begin: () => reset("loading"),
    error: (v: number, detail: string) => { if (v === version) { reset("error"); message = detail; } },
    async ready(v: number, file: SceneFile) {
      const data = new TextEncoder().encode(JSON.stringify(file));
      const digest = await crypto.subtle.digest("SHA-256", data);
      if (v !== version) return;
      const fingerprint = Array.from(new Uint8Array(digest), n => n.toString(16).padStart(2,"0")).join("");
      const replay = active = new ActiveReplay(new ShotStudio(viewer,file,fingerprint,maps),panel);
      try {
        await registration;
        if (v !== version) return;
        state = "ready";
        await replay.register(context);
      } catch (error) {
        if (v === version) { reset("error"); message = failure(error).message; }
      }
    },
    dispose() { reset("empty"); lifetime.abort(); },
  };
}
