import { MathUtils, Vector3 } from "three";
import { t } from "./i18n";
import { computeGridSpec, type ReplayViewer } from "./replay";
import { createMapSweep } from "./ac7-sweep";
import "./ac7-intro.css";

export const introDuration = 4850;

/** 毫秒与回放时钟无关。先从低机位展开，升起后再推回对局总览。 */
export function introPose(ms: number, atlas: boolean, aspect: number) {
  const age = Math.max(0, (ms - 1080) / 1000);
  const upperAge = Math.max(0, (ms - 1690) / 1000);
  const lift = MathUtils.smoothstep(ms, 1810, 3080);
  const approach = MathUtils.smootherstep(ms, 3070, introDuration);
  const wide = atlas ? 2.08 : .96;
  return {
    lift, approach,
    baseRadius: 1.02 * age + (atlas ? 1.36 : .65) * age ** 3,
    upperRadius: .74 * upperAge + (atlas ? 1.13 : .60) * upperAge ** 3,
    ignition: MathUtils.smoothstep(ms, 1650, 1730) * Math.exp(-Math.max(0, ms - 1730) / 155),
    finish: MathUtils.smoothstep(ms, 3020, 3660),
    span: MathUtils.lerp(.82, wide, lift) * Math.max(1, Math.min(2, .92 / aspect)),
    offset: .32 * (1 - lift),
  };
}

function bootPanel(viewer: ReplayViewer) {
  const scene = viewer.scene!;
  const panel = document.createElement("div");
  panel.className = "intro-readout";
  panel.setAttribute("aria-hidden", "true");
  const groups = [
    ["BA  /  TAC-LINK", "SYS. ONLINE", `ID      #${scene.match}`],
    [`SECTOR  ${scene.mapName || scene.map || "—"}`, `NODES   ${scene.zones.length}`],
    ["GRID", "RELIEF", "SIGNAL", "TRACKS"],
    [`UNITS   ${scene.units.length}`, `X  ${Math.round(viewer.stage.focus.x)}    Z  ${Math.round(viewer.stage.focus.z)}`],
    ["SYNC COMPLETE", "LINK  /  01"],
  ];
  for (const rows of groups) {
    const rail = document.createElement("div");
    rail.className = "intro-rail";
    rail.append(document.createElement("i"));
    for (const row of rows) {
      const line = document.createElement("span");
      line.textContent = row;
      rail.append(line);
    }
    panel.append(rail);
  }
  document.querySelector(".briefing-main")!.append(panel);
  return panel;
}

// 用舞台的同一帧时间驱动界面，避免载入大地图时侧栏先于三维画面播完。
function animateHud(panel: HTMLElement, skip: HTMLElement) {
  // 光柱不贴在地面，独立合成以免远景虚化把线芯抹掉。
  const beam = document.createElement("div");
  beam.className = "intro-beam";
  panel.after(beam);
  const tracks: Animation[] = [];
  function add(el: Element, delay: number, duration: number, frames: Keyframe[], easing = "ease-out") {
    const animation = el.animate(frames, { delay, duration, easing, fill: "both" });
    animation.pause();
    tracks.push(animation);
  }
  const scan = [
    { opacity: 0, clipPath: "inset(0 100% 0 0)" },
    { opacity: 1, clipPath: "inset(0 0% 0 0)" },
  ];
  // 启动轨各自携带一段数据。进度条先走，最后一条带着链路编号完整越过左边界。
  const departures = [2180, 1810, 1340, 1600, 2030];
  panel.querySelectorAll(".intro-rail").forEach((rail, i) => {
    const start = i * 178;
    add(rail.firstElementChild!, start, 320, [
      { transform: "scaleY(0)" }, { transform: "scaleY(1)" },
    ]);
    rail.querySelectorAll("span").forEach((line, j) =>
      add(line, start + 95 + j * 54, 210, scan, "steps(12)"));
    add(rail, departures[i], 530, [
      { transform: "translateX(0)" },
      { transform: "translateX(calc(-22vw - 100%))" },
    ], "cubic-bezier(.52,.02,.78,.54)");
  });

  // 正式竖线与已有的功能控件一一配对，不复制菜单，保留用户的展开和滚动状态。
  const dock = document.querySelector("#left-dock")!;
  dock.classList.add("intro-arrival");
  const sections = [".emblem", ".micro-spec", "#fold-operation", "#visual-options",
    "#fold-controls, #audio-preview, #production-panel, #dock-toast"];
  document.querySelectorAll(".vertical-rail > i").forEach((line, i) => {
    const start = 2490 + i * 164;
    const flight = [
      { transform: "translateX(100vw)" },
      { transform: "translateX(0)" },
    ];
    const easing = "cubic-bezier(.13,.72,.21,1)";
    add(line, start, 845, flight, easing);
    dock.querySelectorAll(sections[i]).forEach(el => {
      add(el, start, 845, flight, easing);
      add(el, start + 50, 450, scan);
    });
  });
  const fade = [{ opacity: 0 }, { opacity: 1 }];
  document.querySelectorAll(".hud, .rv-transport, .rv-footer, .sat-window, .rv-camera-tools, .rv-title, .leaders")
    .forEach(el => add(el, 4020, 680, fade));
  add(document.querySelector("#viewer .rv-labels")!, 4210, 510, fade);
  add(skip, 3830, 240, [{ opacity: 1 }, { opacity: 0 }]);
  add(beam, 1670, 910, [
    { opacity: 0 }, { opacity: 1, offset: .17 }, { opacity: .84, offset: .62 }, { opacity: 0 },
  ]);
  add(document.querySelector(".optical-lights")!, 2150, 2320, [{ opacity: .25 }, { opacity: 1 }]);
  return {
    update(ms: number, offset: number) {
      for (const track of tracks) track.currentTime = ms;
      beam.style.transform = `translateY(${offset * 100}%) scaleY(${MathUtils.clamp((ms - 1670) / 480, 0, 1)})`;
    },
    dispose() {
      for (const track of tracks) track.cancel();
      dock.classList.remove("intro-arrival");
      beam.remove();
    },
  };
}

export function playBriefingIntro(viewer: ReplayViewer, onFinish?: () => void) {
  const surface = viewer.surfaceSnapshot();
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const plate = viewer.lowerPlate;
  if (!surface || !plate || !viewer.scene || motion.matches || document.hidden) return;

  const stage = viewer.stage;
  const end = stage.viewSnapshot();
  const { centerX, centerZ, maxSpan } = computeGridSpec(surface.bounds);
  const center = new Vector3(centerX, surface.height(centerX, centerZ), centerZ);
  const sweep = createMapSweep(center, maxSpan, plate);
  const panel = bootPanel(viewer);
  const skip = document.createElement("button");
  skip.className = "intro-skip";
  skip.textContent = t("跳过开场");
  skip.type = "button";
  document.body.append(skip);
  const hud = animateHud(panel, skip);
  const controls = document.querySelectorAll<HTMLElement>(".briefing-main:not([inert]), .upper.bar:not([inert])");
  const events = new AbortController();
  const { signal } = events;
  const previousFocus = document.activeElement;
  const initialWidth = stage.width, initialHeight = stage.height;

  function finish() {
    if (signal.aborted) return;
    events.abort();
    onFinish?.();
    stage.beforeFrame = null;
    sweep.dispose();
    hud.dispose();
    panel.remove();
    skip.remove();
    controls.forEach(el => { el.inert = false; });
    viewer.setMapOnly(false);
    stage.camera.clearViewOffset();
    stage.focus.copy(end.focus);
    stage.yaw = end.yaw;
    stage.tilt = end.tilt;
    stage.span = end.span;
    if (initialWidth !== stage.width || initialHeight !== stage.height) viewer.frameObjectives();
    stage.resetPostHistory();
    stage.invalidate();
    if (previousFocus instanceof HTMLElement && previousFocus !== document.body) {
      previousFocus.focus({ preventScroll: true });
    }
  }

  controls.forEach(el => { el.inert = true; });
  skip.onclick = finish;
  window.addEventListener("keydown", event => {
    if (event.key === "Escape") finish();
    else if (!["Space", "ArrowLeft", "ArrowRight", "F1"].includes(event.code)) return;
    else if (event.target === skip && event.code === "Space") return;
    event.preventDefault();
    event.stopImmediatePropagation();
  }, { capture: true, signal });
  document.addEventListener("visibilitychange", finish, { signal });
  motion.addEventListener("change", finish, { signal });
  stage.scene.add(sweep.layer);
  viewer.setMapOnly(true);
  let start: number | undefined;
  stage.beforeFrame = now => {
    start ??= now;
    const ms = now - start;
    if (ms >= introDuration) return finish();
    const pose = introPose(ms, viewer.layers.atlas, stage.width / stage.height);
    const { lift, approach, offset } = pose;
    stage.focus.lerpVectors(center, end.focus, approach);
    stage.tilt = MathUtils.lerp(.235 + .33 * lift, end.tilt, approach);
    stage.yaw = MathUtils.lerp(.045 - .098 * lift, end.yaw, approach);
    const wideSpan = pose.span * maxSpan;
    stage.span = wideSpan * (end.span / wideSpan) ** approach;
    stage.camera.setViewOffset(stage.width, stage.height, 0, -offset * stage.height, stage.width, stage.height);
    sweep.update(pose);
    hud.update(ms, offset);
    viewer.setMapOnly(ms < 3830);
    stage.invalidate();
  };
  stage.invalidate();
  return finish;
}
