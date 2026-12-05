import { t } from "../i18n";
import { Vector3 } from "three";
import { ReplayViewer, replayThemes, type SceneFile } from "../replay";
import type { Point3 } from "../replay/scene";
import type { VideoCapture } from "../replay/video-preview";
import { framesOf, ProductionError, recipeSchema, validateShot, type Draft, type Recipe } from "./contracts";
import { ReplayIndex } from "./events";

const xyz = ({ x, y, z }: Point3) => ({ x, y, z });
const vector = (p: Point3) => new Vector3(p.x, p.y, p.z);
type Pose = Recipe["pose"];

export class ShotStudio {
  readonly index: ReplayIndex;
  readonly shots = new Map<string, Recipe>();
  private shotKeys = new Map<string, string>();
  private renderer?: ReplayViewer;
  private loading?: Promise<ReplayViewer>;
  private host?: HTMLElement;
  private disposed = false;

  constructor(private live: ReplayViewer, private file: SceneFile, readonly fingerprint: string, private maps: string) {
    this.index = new ReplayIndex(live.scene!, live.surfaceSnapshot()!.height);
  }

  private async viewer() {
    if (this.disposed) throw new ProductionError("STALE_REPLAY", "回放已更换。");
    if (!this.loading) {
      const host = this.host = document.createElement("div");
      host.className = "production-renderer";
      host.inert = true;
      document.body.append(host);
      const viewer = this.renderer = new ReplayViewer(host, { maps: this.maps });
      this.loading = viewer.load(this.file).then(() => viewer).catch(error => {
        if (!this.disposed) { viewer.dispose(); host.remove(); this.renderer = undefined; this.loading = undefined; }
        throw error;
      });
    }
    const ready = await this.loading;
    if (this.disposed) throw new ProductionError("STALE_REPLAY", "回放已更换。");
    return ready;
  }

  private mustPosition(id: number, time: number) {
    const p = this.index.position(id, time);
    if (p) return p;
    const u = this.index.unit(id);
    throw new ProductionError("NO_POSITION", t("#{0} 在此刻没有位置。可检查 {1}–{2} 秒。", id, u.born, u.end ?? this.file.duration), "camera");
  }

  private setPose(viewer: ReplayViewer, pose: Pose) {
    const s = viewer.stage;
    s.focus.copy(vector(pose.focus));
    s.yaw = pose.yaw; s.tilt = pose.tilt; s.span = pose.span;
    s.setDepthOfField(pose.blur);
    s.setProjection(pose.projection);
  }

  async compose(draft?: Draft, saved?: Recipe) {
    if ((!draft && !saved) || (draft && saved)) throw new ProductionError("INVALID_RANGE", "请提供 draft 或 recipe 其中一项。");
    const input = (draft ?? saved)!;
    validateShot(input, this.file.duration);
    if (saved && saved.fingerprint !== this.fingerprint) throw new ProductionError("STALE_REPLAY", "镜头单来自另一份回放。", "fingerprint");
    const { followId, ...appearance } = this.live.productionAppearance();
    const camera = input.camera;
    const snap = this.live.stage.viewSnapshot();
    let pose: Pose = saved ? structuredClone(saved.pose) : { ...snap, focus: xyz(snap.focus), followId: null, offset: {x:0,y:0,z:0} };
    if (!saved && camera.mode === "current" && followId !== null) {
      const p = this.index.position(followId, this.live.time, true);
      if (p) { pose.followId = followId; pose.offset = xyz(snap.focus.clone().sub(vector(p))); }
    }
    if (camera.mode === "follow_unit") pose.followId = camera.unitId;
    if (pose.followId !== null) {
      const p = this.mustPosition(pose.followId, input.inSec);
      pose.focus = xyz(vector(p).add(vector(pose.offset)));
    }
    const viewer = await this.viewer();
    if (camera.mode === "overview" || camera.mode === "frame_units") {
      const stage = viewer.stage;
      this.setPose(viewer, pose);
      stage.beginCapture(input.output, input.output);
      try {
        if (camera.mode === "overview") stage.fit(viewer.surfaceSnapshot()!.bounds);
        else {
          this.index.checkTime(camera.atSec);
          const points = camera.unitIds.map(id => vector(this.mustPosition(id, camera.atSec)));
          // In a landscape two-shot, put the first subject on the left and the second on the right.
          if (!saved && points.length === 2 && input.output.width >= input.output.height) {
            const delta = points[1].clone().sub(points[0]);
            if (Math.hypot(delta.x, delta.z) > 1) stage.yaw = Math.atan2(-delta.z, delta.x);
          }
          stage.fitPoints(points, 1.4);
        }
        pose = { ...pose, followId: null, focus: xyz(stage.focus), yaw: stage.yaw, span: stage.span };
      } finally { stage.endCapture(); }
    }
    const recipe = recipeSchema.parse({ ...input, version: 1, fingerprint: this.fingerprint, pose,
      appearance: saved?.appearance ?? appearance, layers: { ...this.live.layers, ...input.layers } });
    if (!replayThemes.some(t => t.id === recipe.appearance.themeId)) throw new ProductionError("UNKNOWN_ID", "未知主题。", "appearance.themeId");
    const key = JSON.stringify(recipe);
    const shotId = this.shotKeys.get(key) ?? crypto.randomUUID();
    this.shots.set(shotId, recipe);
    this.shotKeys.set(key, shotId);
    return { shotId, recipe, totalFrames: framesOf(recipe), subjects: this.subjects(recipe) };
  }

  subjects(shot: Recipe) {
    if (shot.camera.mode === "frame_units") return shot.camera.unitIds;
    return shot.pose.followId === null ? [] : [shot.pose.followId];
  }

  shot(id: string) {
    const recipe = this.shots.get(id);
    if (!recipe) throw new ProductionError("UNKNOWN_ID", "未知镜头。", "shotId");
    return recipe;
  }

  async capture(shot: Recipe, signal: AbortSignal) {
    const viewer = await this.viewer();
    signal.throwIfAborted();
    const a = shot.appearance;
    const styles = new Map(a.styles.map(s => [s.id, s]));
    if (a.observer !== null) viewer.setObserver(a.observer);
    const theme = replayThemes.find(t => t.id === a.themeId)!;
    viewer.setTheme({ ...theme, projectile: a.projectile, objective: { ...theme.objective, neutral: a.neutral } },
      { teams: a.teams, stylesFor: () => styles });
    viewer.setLayer("focus", false);
    viewer.select(a.selected);
    for (const [key,on] of Object.entries(shot.layers)) {
      if (key !== "focus") viewer.setLayer(key as keyof typeof shot.layers, on);
    }
    viewer.setCaptureLabels(a.labelOpacity, a.captionSize, a.captionOpacity);
    if (shot.layers.unitLabels) await viewer.prepareCaptureLabels();
    signal.throwIfAborted();
    this.setPose(viewer, shot.pose);
    const capture: VideoCapture = viewer.captureVideo(shot.output, shot.output);
    return {
      draw: (ctx: CanvasRenderingContext2D, time: number) => {
        const id = shot.pose.followId;
        if (id !== null) {
          const p = this.index.position(id, time, true);
          if (p) viewer.stage.focus.copy(vector(p)).add(vector(shot.pose.offset));
          viewer.stage.updateCamera();
        }
        capture.draw(ctx, time, shot.layers.captions, (time - shot.inSec) / shot.speed);
      },
      subjects: () => this.subjects(shot).map(id => {
        const point = capture.subjectPixel?.(id);
        const visible = !!point && point.x >= 0 && point.x < shot.output.width && point.y >= 0 && point.y < shot.output.height;
        return { id, visible, pixel: point ?? null };
      }),
      end: capture.end,
    };
  }

  dispose() {
    this.disposed = true;
    this.renderer?.dispose();
    this.host?.remove();
    this.shots.clear();
    this.shotKeys.clear();
  }
}
