// 画布、可切换的正交与透视镜头，以及按需渲染。两种投影共享焦点、朝向和焦平面的取景高度。
// 静止时不渲染：时间、镜头、选择或尺寸变化时才画一帧；播放时随 requestAnimationFrame 连续绘制。

import { Box3, Color, OrthographicCamera, PerspectiveCamera, Plane, Raycaster, Scene, Vector2, Vector3, WebGLRenderer } from "three";

import type { Bounds } from "./terrain";
import type { ReplayTheme } from "./theme";
import type { VideoSize } from "./video-export";
import { attachStageControls, type StageControls } from "./stage-controls";
import { Ac7PostPipeline, defaultAc7PostTuning, type Ac7PostTuning } from "./ac7-post";

export type Projection = "orthographic" | "perspective";
export type { StageControls } from "./stage-controls";

const DISTANCE = 20000;
export const INITIAL_YAW = -0.36;

/** 透视镜头按视距动态收敛近远裁剪面，提高深度缓冲精度并避免道路与地表 Z-fighting。 */
export function perspectiveClipPlanes(distance: number) {
  return {
    near: Math.max(2, Math.min(distance * 0.01, 80)),
    far: Math.max(DISTANCE * 3, distance * 6 + 40000),
  };
}

export class ReplayStage {
  readonly renderer: WebGLRenderer;
  readonly scene = new Scene();
  private ortho = new OrthographicCamera(-1, 1, 1, -1, 1, DISTANCE * 3);
  private perspective = new PerspectiveCamera(42, 1, 1, DISTANCE * 4);
  private projection: Projection = "perspective";
  private blur = defaultAc7PostTuning.dof.maxBlur / 12;
  private post: Ac7PostPipeline | null = null;
  private postTuning: Ac7PostTuning = {
    bloom: { ...defaultAc7PostTuning.bloom },
    dof: { ...defaultAc7PostTuning.dof },
  };
  get camera() { return this.projection === "perspective" ? this.perspective : this.ortho; }
  /** Orbit distance for this framing, also used as the listener distance in orthographic view. */
  get viewDistance() { return this.span / (2 * Math.tan(this.perspective.fov * Math.PI / 360)); }
  readonly focus = new Vector3();
  yaw = INITIAL_YAW;
  tilt = 0.76;
  /** 画面高度对应的世界长度。 */
  span = 1400;
  minSpan = 120;
  maxSpan = 20000;
  /** 运镜先于投影矩阵更新，保证本帧的地形和屏幕标记使用同一个镜头。 */
  beforeFrame: ((now: number) => void) | null = null;
  /** 每帧渲染前调用，参数为 requestAnimationFrame 的时间戳。 */
  onFrame: ((now: number) => void) | null = null;
  /** 渲染后调用：屏幕标签、统计。 */
  afterFrame: (() => void) | null = null;
  private pending = 0;
  private ambientTimer = 0;
  private readonly resumeFrame = () => { if (!document.hidden) this.invalidate(); };
  private animating = false;
  private observer: ResizeObserver;
  private readonly groundRay = new Raycaster();
  private readonly groundPointer = new Vector2();
  private readonly groundPlane = new Plane(new Vector3(0, 1, 0));
  private captureSize: VideoSize | null = null;
  private readonly displayPixelRatio = Math.min(window.devicePixelRatio, 2);
  readonly pixelRatio = { value: this.displayPixelRatio };
  private lastFrame = 0;
  private frameMs: number[] = [];
  cpuMs = 0;

  constructor(readonly host: HTMLElement, theme: ReplayTheme) {
    this.renderer = new WebGLRenderer({ antialias: true, stencil: true, powerPreference: "high-performance" });
    this.renderer.setClearColor(new Color(theme.background));
    this.renderer.domElement.style.display = "block";
    this.renderer.domElement.style.width = this.renderer.domElement.style.height = "100%";
    this.renderer.domElement.style.touchAction = "none";
    host.append(this.renderer.domElement);
    this.observer = new ResizeObserver(() => this.resize());
    this.observer.observe(host);
    document.addEventListener("visibilitychange", this.resumeFrame);
    this.resize();
  }

  get width() { return this.captureSize?.width ?? (this.host.clientWidth || 1); }
  get height() { return this.captureSize?.height ?? (this.host.clientHeight || 1); }
  get worldPerPixel() { return this.span / this.height; }

  setMapExtent(bounds: Bounds) {
    this.maxSpan = Math.max(20000, 3.2 * Math.max(bounds.xmax - bounds.xmin, bounds.zmax - bounds.zmin));
  }

  /** 独立视图可读取此刻的镜头；焦点使用副本。 */
  viewSnapshot() {
    return { focus: this.focus.clone(), yaw: this.yaw, tilt: this.tilt, span: this.span,
      projection: this.projection, blur: this.blur } as const;
  }

  setTheme(theme: ReplayTheme) {
    this.renderer.setClearColor(new Color(theme.background));
    this.invalidate();
  }

  resize() {
    if (this.captureSize) return;
    this.sizeRenderer(this.displayPixelRatio);
    this.invalidate();
  }

  private sizeRenderer(ratio: number) {
    this.renderer.setDrawingBufferSize(this.width, this.height, ratio);
    this.pixelRatio.value = ratio;
    this.post?.setSize(this.width, this.height, ratio);
  }

  updateCamera() {
    const ratio = this.width / this.height, c = this.camera;
    let distance = DISTANCE;
    if (c instanceof PerspectiveCamera) {
      c.aspect = ratio;
      distance = this.viewDistance;
      const clip = perspectiveClipPlanes(distance);
      c.near = clip.near;
      c.far = clip.far;
    } else {
      c.left = -this.span * ratio / 2; c.right = this.span * ratio / 2;
      c.top = this.span / 2; c.bottom = -this.span / 2;
    }
    const ct = Math.cos(this.tilt), st = Math.sin(this.tilt), sy = Math.sin(this.yaw), cy = Math.cos(this.yaw);
    c.position.set(this.focus.x + sy * ct * distance, this.focus.y + st * distance, this.focus.z + cy * ct * distance);
    // 显式给出上方向：正俯视时 lookAt 也不会退化
    c.up.set(-sy * st, ct, -cy * st);
    c.lookAt(this.focus);
    c.updateProjectionMatrix();
    c.updateMatrixWorld();
  }

  setProjection(projection: Projection) {
    this.projection = projection;
    this.post?.resetHistory();
    this.updateCamera();
    this.invalidate();
  }

  /** 清空后期时域滤波历史（切换对局、大幅跳转时间轴或重置镜头时调用）。 */
  resetPostHistory() {
    this.post?.resetHistory();
  }

  setDepthOfField(strength: number) {
    this.blur = Math.max(0, Math.min(1, strength));
    this.postTuning.dof.enabled = this.blur > 0.005;
    this.postTuning.dof.maxBlur = this.blur * 12;
    this.post?.applyTuning(this.postTuning);
    this.invalidate();
  }

  getPostTuning(): Ac7PostTuning {
    return { bloom: { ...this.postTuning.bloom }, dof: { ...this.postTuning.dof } };
  }

  setPostTuning(update: { bloom?: Partial<Ac7PostTuning["bloom"]>; dof?: Partial<Ac7PostTuning["dof"]> }) {
    if (update.bloom) Object.assign(this.postTuning.bloom, update.bloom);
    if (update.dof) Object.assign(this.postTuning.dof, update.dof);
    this.blur = this.postTuning.dof.enabled ? Math.min(1, this.postTuning.dof.maxBlur / 12) : 0;
    this.post?.applyTuning(this.postTuning);
    this.invalidate();
  }

  /** 请求画一帧。 */
  invalidate() {
    if (this.pending || this.captureSize) return;
    this.pending = requestAnimationFrame(now => this.frame(now));
  }

  /** 暂停时仅为可见的动态底图或闪烁标记限频重绘。 */
  requestAmbientFrame() {
    if (this.animating || this.ambientTimer || this.captureSize || document.hidden) return;
    this.ambientTimer = window.setTimeout(() => {
      this.ambientTimer = 0;
      this.invalidate();
    }, 66);
  }

  /** 播放时连续绘制。 */
  setAnimating(on: boolean) {
    this.animating = on;
    this.lastFrame = 0;
    if (on) this.invalidate();
  }

  private frame(now: number) {
    this.pending = 0;
    if (this.lastFrame) {
      this.frameMs.push(now - this.lastFrame);
      if (this.frameMs.length > 60) this.frameMs.shift();
    }
    this.lastFrame = this.animating ? now : 0;
    const start = performance.now();
    this.beforeFrame?.(now);
    this.updateCamera();
    this.onFrame?.(now);
    this.renderScene();
    this.cpuMs = performance.now() - start;
    this.afterFrame?.();
    if (this.animating) this.invalidate();
  }

  /** 导出按视频时间戳绘制，锁住取景尺寸，避免交互帧插入。 */
  beginCapture(view: VideoSize, output: VideoSize) {
    this.captureSize = view;
    this.post?.resetHistory();
    cancelAnimationFrame(this.pending);
    this.pending = 0;
    // 相机与标记保留逻辑视口，仅提高或降低场景的实际渲染密度。
    this.sizeRenderer(Math.min(output.width / view.width, output.height / view.height));
  }

  endCapture() {
    this.captureSize = null;
    this.post?.resetHistory();
    this.resize();
  }

  renderScene() {
    const usePost = this.postTuning.bloom.enabled || (this.postTuning.dof.enabled && this.postTuning.dof.maxBlur > 0.05);
    if (usePost) {
      if (!this.post) {
        this.post = new Ac7PostPipeline(this.renderer, this.scene, this.camera, this.width, this.height, this.pixelRatio.value);
        this.post.applyTuning(this.postTuning);
      }
      this.post.render(this.camera, this.focus, this.viewDistance);
    } else {
      this.renderer.render(this.scene, this.camera);
    }
  }

  /** 连续绘制时的平均帧间隔（毫秒）。 */
  get frameInterval() {
    return this.frameMs.length ? this.frameMs.reduce((a, b) => a + b, 0) / this.frameMs.length : 0;
  }

  /** 让整张图落在画面内。 */
  fit(bounds: Bounds, y = 0, margin = 1.06) {
    this.fitPoints([new Vector3(bounds.xmin, y, bounds.zmin), new Vector3(bounds.xmax, y, bounds.zmin),
      new Vector3(bounds.xmin, y, bounds.zmax), new Vector3(bounds.xmax, y, bounds.zmax)], margin);
  }

  /** 按当前镜头的横纵轴取景，给倾斜地图上的每个目标区轮廓留出边距。 */
  fitPoints(points: Vector3[], margin = 1.16) {
    if (!points.length) return;
    this.updateCamera();
    const rotation = this.camera.quaternion;
    const inverse = rotation.clone().invert();
    const local = points.map(p => p.clone().applyQuaternion(inverse));
    const center = new Box3().setFromPoints(local).getCenter(new Vector3());
    this.focus.copy(center).applyQuaternion(rotation);
    const ratio = this.width / this.height;
    const slope = this.projection === "perspective" ? Math.tan(this.perspective.fov * Math.PI / 360) : 0;
    this.span = this.minSpan;
    for (const p of local) {
      p.sub(center);
      const half = Math.max(Math.abs(p.x) / ratio, Math.abs(p.y)) * margin + slope * p.z;
      this.span = Math.max(this.span, 2 * half);
    }
    this.maxSpan = Math.max(this.maxSpan, this.span);
    this.post?.resetHistory();
    this.invalidate();
  }

  /** 屏幕点落在 y = focus.y 平面上的世界坐标。 */
  groundAt(x: number, y: number, out = new Vector3()) {
    this.updateCamera();
    let screenY = 1 - y / this.height * 2;
    if (this.projection === "perspective") {
      // Near the horizon the ground intersection goes to infinity. Use the
      // nearest navigable row for drags that start or end in that strip.
      const top = Math.tan(this.tilt - 0.12) / Math.tan(this.perspective.fov * Math.PI / 360);
      screenY = Math.min(screenY, top);
    }
    this.groundRay.setFromCamera(this.groundPointer.set(x / this.width * 2 - 1, screenY), this.camera);
    this.groundPlane.constant = -this.focus.y;
    return this.groundRay.ray.intersectPlane(this.groundPlane, out);
  }

  /** 世界坐标投影到画布像素；在镜头背后或画面外时返回 null。 */
  toScreen(p: Vector3, out = { x: 0, y: 0 }) {
    const v = p.clone().applyMatrix4(this.camera.matrixWorldInverse);
    if (this.camera instanceof PerspectiveCamera && v.z >= -this.camera.near) return null;
    v.applyMatrix4(this.camera.projectionMatrix);
    if (Math.abs(v.z) > 1 || Math.abs(v.x) > 1.1 || Math.abs(v.y) > 1.1) return null;
    out.x = (v.x + 1) * this.width / 2;
    out.y = (1 - v.y) * this.height / 2;
    return out;
  }

  zoomAt(factor: number, x = this.width / 2, y = this.height / 2) {
    const before = this.groundAt(x, y);
    this.span = Math.min(this.maxSpan, Math.max(this.minSpan, this.span * factor));
    const after = this.groundAt(x, y);
    if (before && after) this.focus.add(before.sub(after));
    this.invalidate();
  }

  attachControls(handlers: StageControls = {}) {
    attachStageControls(this, handlers);
  }

  get info() {
    const r = this.renderer.info.render;
    return { calls: r.calls, triangles: r.triangles, lines: r.lines, points: r.points };
  }

  dispose() {
    document.removeEventListener("visibilitychange", this.resumeFrame);
    window.clearTimeout(this.ambientTimer);
    if (this.pending) cancelAnimationFrame(this.pending);
    this.observer.disconnect();
    this.post?.dispose();
    this.renderer.dispose();
    this.renderer.forceContextLoss();
    this.renderer.domElement.remove();
  }
}
