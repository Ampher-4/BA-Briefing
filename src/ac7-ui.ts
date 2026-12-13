// 《皇牌空战 7》战术简报 HUD 控制器：
// - 左侧交互式 SAT VISUAL OBSERVATION 小地图总览与左轴微遥测头
// - 右侧选中单位情报观测窗（含真实单位剪影光学画布、实时三维坐标与右向左 45° 细折线引线）
// - 统一左侧画面选项分区中的全屏切换、两侧灯效模式与 Bloom/DOF 光学后期调参

import { t, type Message } from "./i18n";
import { minimapToWorld, worldToMinimap } from "./replay/ac7-cartography";
import { defaultAc7PostTuning, type Ac7PostTuning } from "./replay/ac7-post";
import { loadCaptionIcons, resolveUnitIcon } from "./replay/kill-feed";
import { clock } from "./replay/playback";
import { sampleTrack, unitPhase, type ReplayScene, type ScenePlayer } from "./replay/scene";
import type { ReplayViewer } from "./replay";

export interface ScreenPoint {
  x: number;
  y: number;
}

/**
 * 计算经典 AC7 45° 折线引线顶点。
 * - fromRight = false：从左侧面板右缘水平向右出发 → 45° 斜线 → 水平接入三维目标点；
 * - fromRight = true：从右侧观测窗左缘水平向左出发 → 45° 斜线 → 水平接入三维目标点（对标附件 1）。
 * 当水平空间足够容纳 |dy| 时，中间斜线段严格满足 |dx| === |dy|。
 */
export function compute45LeaderPoints(
  startX: number,
  startY: number,
  endX: number,
  endY: number,
  fromRight = false,
): ScreenPoint[] {
  const dir = fromRight ? -1 : 1;
  const dy = endY - startY;
  const absDy = Math.abs(dy);
  const spanX = (endX - startX) * dir;
  if (spanX <= 12 || absDy < 1) {
    return [{ x: startX, y: startY }, { x: endX, y: endY }];
  }
  const leadOut = Math.min(28, Math.max(10, (spanX - absDy) * 0.45));
  if (spanX >= absDy + 20) {
    const elbowX = startX + dir * leadOut;
    return [
      { x: startX, y: startY },
      { x: elbowX, y: startY },
      { x: elbowX + dir * absDy, y: endY },
      { x: endX, y: endY },
    ];
  }
  const elbowX = startX + dir * Math.min(18, spanX * 0.35);
  return [
    { x: startX, y: startY },
    { x: elbowX, y: startY },
    { x: endX, y: endY },
  ];
}

const LIGHTING_ORDER = ["blue", "red", "dual"] as const;
type LightingMode = (typeof LIGHTING_ORDER)[number];

const LIGHTING_HEX: Record<LightingMode, number> = {
  blue: 0x287ee8,
  red: 0xd42662,
  dual: 0x7c54c8,
};

const LIGHTING_LABEL: Record<LightingMode, Message> = {
  blue: "正常",
  red: "危机时刻",
  dual: "双色",
};

interface LampTuning {
  intensity: number;
  radius: number;
  wash: number;
  core: number;
  streak: number;
  length: number;
  posY: number;
}

const DEFAULT_LAMP_TUNING: LampTuning = {
  intensity: 1.0,
  radius: 1.0,
  wash: 1.0,
  core: 1.0,
  streak: 1.0,
  length: 1.0,
  posY: 72,
};

const samplePos = { x: 0, y: 0, z: 0 };

export function mountAc7Hud(viewer: ReplayViewer, onFrame?: () => void) {
  const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

  const dock = $("left-dock");
  const dockToggle = $<HTMLButtonElement>("dock-toggle");
  const foldAllBtn = $<HTMLButtonElement>("fold-all");
  const upperLinkStatus = $("upper-link-status");
  const upperMatchReadout = $("upper-match-readout");
  const upperUnitReadout = $("upper-unit-readout");
  const upperTargetReadout = $("upper-target-readout");
  const upperSlotMap = $("upper-slot-map");
  const upperSlotMode = $("upper-slot-mode");
  const upperSlotElo = $("upper-slot-elo");
  const upperSlotVer = $("upper-slot-ver");
  const lowerPlayStatus = $("lower-play-status");
  const lowerPhases = $("lower-phases");
  const matchLineup = $("match-lineup");
  const lineupToggle = $<HTMLButtonElement>("lineup-toggle");
  const lineupAlpha = $("lineup-alpha");
  const lineupBravo = $("lineup-bravo");
  const lowerLighting = $<HTMLButtonElement>("lower-lighting");
  const lowerBloom = $<HTMLButtonElement>("lower-bloom");
  const lowerDof = $<HTMLButtonElement>("lower-dof");
  const lowerReset = $<HTMLButtonElement>("lower-reset");
  const specSector = $("spec-sector");
  const specMatch = $("spec-match");
  const specContacts = $("spec-contacts");

  const lightingGroup = $("lighting-mode");
  const lightingButtons = [...lightingGroup.querySelectorAll<HTMLButtonElement>("button[data-mode]")];
  const bloomCheck = $<HTMLInputElement>("tune-bloom-on");
  const bloomState = $("tune-bloom-state");
  const branchBloom = $("branch-bloom");
  const dofCheck = $<HTMLInputElement>("tune-dof-on");
  const dofState = $("tune-dof-state");
  const branchDof = $("branch-dof");
  const fullscreenBtn = $<HTMLButtonElement>("view-fullscreen");

  const satFrame = $("sat-frame");
  const satImg = $<HTMLImageElement>("sat-img");
  const satCanvas = $<HTMLCanvasElement>("sat-canvas");
  const satCamera = $("sat-camera");
  const satMapName = $("sat-map-name");
  const satCoords = $("sat-coords");
  const satSpan = $("sat-span");
  const satTargets = $("sat-targets");
  const satUnits = $("sat-units");
  const opName = $("op-name");

  const leaderCanvas = $<HTMLCanvasElement>("ac7-leaders");
  const callout = $("ac7-callout");
  const rightIntel = $("right-intel");
  const satWindow = $("sat-window");
  const intelFrame = $("intel-frame");
  const reconCanvas = $<HTMLCanvasElement>("unit-recon-canvas");
  const unitCoords = $("unit-coords");
  const mainEl = document.querySelector<HTMLElement>(".briefing-main")!;

  const satCtx = satCanvas.getContext("2d");
  const leaderCtx = leaderCanvas.getContext("2d");
  const reconCtx = reconCanvas.getContext("2d");

  let lightingMode: LightingMode = "blue";
  const lampTuning: LampTuning = { ...DEFAULT_LAMP_TUNING };
  let currentMinimapUrl: string | null = null;
  let lastWidth = 0;
  let lastHeight = 0;
  let iconAtlas: HTMLImageElement | null = null;
  let reconTintCanvas: HTMLCanvasElement | null = null;
  let lastLineupKey = "";
  let lastPhaseScene: ReplayScene | null | undefined = undefined;
  let phaseButtons: { time: number; button: HTMLButtonElement }[] = [];

  void loadCaptionIcons().then(img => {
    iconAtlas = img;
    if (viewer.selected !== null) renderReconCanvas();
  });

  // ---------------------------------------------------------------- 左侧栏折叠与全屏切换

  const dockEntries = () => [...dock.querySelectorAll<HTMLDetailsElement>(":scope > details.ac7-entry")];
  function syncFoldAll() {
    const anyOpen = dockEntries().some(el => !el.hidden && el.open);
    foldAllBtn.hidden = !anyOpen;
  }
  for (const entry of dockEntries()) {
    entry.addEventListener("toggle", () => {
      syncFoldAll();
      viewer.stage.invalidate();
    });
  }
  foldAllBtn.onclick = () => {
    for (const entry of dockEntries()) {
      if (!entry.hidden) entry.open = false;
    }
    syncFoldAll();
    viewer.stage.invalidate();
  };
  syncFoldAll();

  function setDockOpen(open: boolean) {
    dock.dataset.collapsed = String(!open);
    dockToggle.setAttribute("aria-pressed", String(open));
    document.body.classList.toggle("dock-collapsed", !open);
    viewer.stage.invalidate();
  }
  dockToggle.onclick = () => setDockOpen(dock.dataset.collapsed === "true");

  function syncFullscreenLabel() {
    const active = Boolean(document.fullscreenElement);
    fullscreenBtn.textContent = t(active ? "退出全屏" : "全屏显示");
    fullscreenBtn.setAttribute("aria-pressed", String(active));
  }
  fullscreenBtn.onclick = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      /* 某些受限环境无法切换全屏时静默忽略 */
    }
  };
  document.addEventListener("fullscreenchange", syncFullscreenLabel);

  // ---------------------------------------------------------------- 灯光 & 光学后期层级调参

  function syncLowerLightingLabel() {
    const strong = lowerLighting.querySelector("strong");
    if (strong) strong.textContent = t(LIGHTING_LABEL[lightingMode]);
  }

  function applyLighting(nextMode: string = lightingMode) {
    lightingMode = (nextMode in LIGHTING_HEX ? nextMode : "blue") as LightingMode;
    document.body.dataset.lighting = lightingMode;
    for (const btn of lightingButtons) {
      btn.setAttribute("aria-pressed", String(btn.dataset.mode === lightingMode));
    }
    syncLowerLightingLabel();
    viewer.setLampColor(LIGHTING_HEX[lightingMode]);
  }
  for (const btn of lightingButtons) {
    btn.onclick = () => applyLighting(btn.dataset.mode ?? "blue");
  }
  lowerLighting.onclick = () => {
    const idx = LIGHTING_ORDER.indexOf(lightingMode);
    applyLighting(LIGHTING_ORDER[(idx + 1) % LIGHTING_ORDER.length]);
  };

  function applyLampVars() {
    const rootStyle = document.documentElement.style;
    rootStyle.setProperty("--lamp-intensity", String(lampTuning.intensity));
    rootStyle.setProperty("--lamp-bloom-radius", String(lampTuning.radius));
    rootStyle.setProperty("--lamp-wash-gain", String(lampTuning.wash));
    rootStyle.setProperty("--lamp-core-gain", String(lampTuning.core));
    rootStyle.setProperty("--lamp-streak-gain", String(lampTuning.streak));
    rootStyle.setProperty("--lamp-streak-len", String(lampTuning.length));
    rootStyle.setProperty("--lamp-pos-y", `${lampTuning.posY}%`);
  }

  function syncPostControls(tuning: Ac7PostTuning) {
    const onText = t("开");
    const offText = t("关");
    bloomCheck.checked = tuning.bloom.enabled;
    bloomState.textContent = tuning.bloom.enabled ? onText : offText;
    branchBloom.dataset.disabled = String(!tuning.bloom.enabled);
    lowerBloom.setAttribute("aria-pressed", String(tuning.bloom.enabled));
    const lbStrong = lowerBloom.querySelector("strong");
    if (lbStrong) lbStrong.textContent = tuning.bloom.enabled ? onText : offText;

    dofCheck.checked = tuning.dof.enabled;
    dofState.textContent = tuning.dof.enabled ? onText : offText;
    branchDof.dataset.disabled = String(!tuning.dof.enabled);
    lowerDof.setAttribute("aria-pressed", String(tuning.dof.enabled));
    const ldStrong = lowerDof.querySelector("strong");
    if (ldStrong) ldStrong.textContent = tuning.dof.enabled ? onText : offText;
  }

  lowerBloom.onclick = () => {
    const next = !viewer.stage.getPostTuning().bloom.enabled;
    viewer.stage.setPostTuning({ bloom: { enabled: next } });
    syncPostControls(viewer.stage.getPostTuning());
  };
  lowerDof.onclick = () => {
    const next = !viewer.stage.getPostTuning().dof.enabled;
    viewer.stage.setPostTuning({ dof: { enabled: next } });
    syncPostControls(viewer.stage.getPostTuning());
  };
  lowerReset.onclick = () => viewer.frameObjectives();

  function syncLineupToggleState() {
    const narrow = window.innerWidth <= 930;
    const expanded = narrow
      ? matchLineup.dataset.mobileOpen === "true"
      : matchLineup.dataset.expanded !== "false";
    lineupToggle.setAttribute("aria-expanded", String(expanded));
  }
  matchLineup.dataset.expanded = "true";
  matchLineup.dataset.mobileOpen = "false";
  syncLineupToggleState();
  lineupToggle.onclick = () => {
    if (window.innerWidth <= 930) {
      matchLineup.dataset.mobileOpen = String(matchLineup.dataset.mobileOpen !== "true");
    } else {
      matchLineup.dataset.expanded = String(matchLineup.dataset.expanded !== "true");
    }
    syncLineupToggleState();
    updateLeftDockBounds();
  };

  function bindRange(id: string, digits: number, onChange: (value: number) => void, suffix = "") {
    const input = $<HTMLInputElement>(id);
    const out = input.nextElementSibling as HTMLOutputElement | null;
    const format = (v: number) => `${v.toFixed(digits)}${suffix}`;
    const set = (v: number) => {
      input.value = String(v);
      if (out) out.textContent = format(v);
    };
    input.addEventListener("input", () => {
      const v = input.valueAsNumber;
      if (out) out.textContent = format(v);
      onChange(v);
    });
    return set;
  }

  const setBloomStrength = bindRange("tune-bloom-strength", 2, v => viewer.stage.setPostTuning({ bloom: { strength: v } }));
  const setBloomRadius = bindRange("tune-bloom-radius", 2, v => viewer.stage.setPostTuning({ bloom: { radius: v } }));
  const setBloomThreshold = bindRange("tune-bloom-threshold", 2, v => viewer.stage.setPostTuning({ bloom: { threshold: v } }));
  const setDofBlur = bindRange("tune-dof-blur", 1, v => viewer.stage.setPostTuning({ dof: { maxBlur: v } }));
  const setDofRange = bindRange("tune-dof-range", 2, v => viewer.stage.setPostTuning({ dof: { focusRange: v } }));
  const setDofOffset = bindRange("tune-dof-offset", 2, v => viewer.stage.setPostTuning({ dof: { focusOffset: v } }));
  const setLampIntensity = bindRange("tune-lamp-intensity", 2, v => { lampTuning.intensity = v; applyLampVars(); });
  const setLampRadius = bindRange("tune-lamp-radius", 2, v => { lampTuning.radius = v; applyLampVars(); });
  const setLampWash = bindRange("tune-lamp-wash", 2, v => { lampTuning.wash = v; applyLampVars(); });
  const setLampCore = bindRange("tune-lamp-core", 2, v => { lampTuning.core = v; applyLampVars(); });
  const setLampStreak = bindRange("tune-lamp-streak", 2, v => { lampTuning.streak = v; applyLampVars(); });
  const setLampLength = bindRange("tune-lamp-length", 2, v => { lampTuning.length = v; applyLampVars(); });
  const setLampPosY = bindRange("tune-lamp-pos-y", 0, v => { lampTuning.posY = v; applyLampVars(); }, "%");

  function syncAllOpticalControls() {
    const tuning = viewer.stage.getPostTuning();
    setBloomStrength(tuning.bloom.strength);
    setBloomRadius(tuning.bloom.radius);
    setBloomThreshold(tuning.bloom.threshold);
    setDofBlur(tuning.dof.maxBlur);
    setDofRange(tuning.dof.focusRange);
    setDofOffset(tuning.dof.focusOffset);
    setLampIntensity(lampTuning.intensity);
    setLampRadius(lampTuning.radius);
    setLampWash(lampTuning.wash);
    setLampCore(lampTuning.core);
    setLampStreak(lampTuning.streak);
    setLampLength(lampTuning.length);
    setLampPosY(lampTuning.posY);
    applyLampVars();
    syncPostControls(tuning);
  }

  bloomCheck.onchange = () => {
    viewer.stage.setPostTuning({ bloom: { enabled: bloomCheck.checked } });
    syncPostControls(viewer.stage.getPostTuning());
  };
  dofCheck.onchange = () => {
    viewer.stage.setPostTuning({ dof: { enabled: dofCheck.checked } });
    syncPostControls(viewer.stage.getPostTuning());
  };
  $<HTMLButtonElement>("tune-reset").onclick = () => {
    viewer.stage.setPostTuning({
      bloom: { ...defaultAc7PostTuning.bloom },
      dof: { ...defaultAc7PostTuning.dof },
    });
    Object.assign(lampTuning, DEFAULT_LAMP_TUNING);
    applyLighting("blue");
    syncAllOpticalControls();
  };

  // ---------------------------------------------------------------- 小地图交互跳转

  function panFromPointer(e: PointerEvent) {
    const snap = viewer.surfaceSnapshot();
    if (!snap) return;
    const rect = satFrame.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const u = ((e.clientX - rect.left) / rect.width) * 100;
    const v = ((e.clientY - rect.top) / rect.height) * 100;
    const { x, z } = minimapToWorld(u, v, snap.bounds);
    viewer.panTo(x, z);
  }

  let satDragging = false;
  satFrame.addEventListener("pointerdown", e => {
    if (e.button !== 0) return;
    satDragging = true;
    try { satFrame.setPointerCapture(e.pointerId); } catch { /* 合成事件无活跃指针时忽略 */ }
    panFromPointer(e);
  });
  satFrame.addEventListener("pointermove", e => {
    if (!satDragging) return;
    panFromPointer(e);
  });
  const endSatDrag = () => { satDragging = false; };
  satFrame.addEventListener("pointerup", endSatDrag);
  satFrame.addEventListener("pointercancel", endSatDrag);

  // ---------------------------------------------------------------- 画布尺寸同步

  function resizeCanvases() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const mw = Math.max(1, mainEl.clientWidth);
    const mh = Math.max(1, mainEl.clientHeight);
    if (mw !== lastWidth || mh !== lastHeight) {
      lastWidth = mw;
      lastHeight = mh;
      leaderCanvas.width = Math.round(mw * dpr);
      leaderCanvas.height = Math.round(mh * dpr);
      leaderCtx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    const sw = Math.max(1, satFrame.clientWidth);
    const sh = Math.max(1, satFrame.clientHeight);
    const targetSw = Math.round(sw * dpr);
    const targetSh = Math.round(sh * dpr);
    if (satCanvas.width !== targetSw || satCanvas.height !== targetSh) {
      satCanvas.width = targetSw;
      satCanvas.height = targetSh;
      satCtx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    if (!rightIntel.hidden) {
      const rw = Math.max(1, intelFrame.clientWidth);
      const rh = Math.max(1, intelFrame.clientHeight);
      const targetRw = Math.round(rw * dpr);
      const targetRh = Math.round(rh * dpr);
      if (reconCanvas.width !== targetRw || reconCanvas.height !== targetRh) {
        reconCanvas.width = targetRw;
        reconCanvas.height = targetRh;
        reconCtx?.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    }
  }

  // ---------------------------------------------------------------- 上下简报栏遥测、阶段跳转与左下玩家名单

  function renderTeamList(container: HTMLElement, label: string, list: ScenePlayer[]) {
    const head = container.querySelector<HTMLElement>(".lineup-team-head b");
    const avgEl = container.querySelector<HTMLElement>(".team-avg");
    const listEl = container.querySelector<HTMLElement>(".lineup-list");
    if (!head || !avgEl || !listEl) return;

    head.textContent = `${label} / ${String(list.length).padStart(2, "0")}`;
    const elos = list.map(p => p.elo).filter((v): v is number => typeof v === "number");
    avgEl.textContent = elos.length
      ? `AVG ${Math.round(elos.reduce((a, b) => a + b, 0) / elos.length)}`
      : "";

    if (!list.length) {
      const empty = document.createElement("div");
      empty.className = "lineup-empty";
      empty.textContent = "—";
      listEl.replaceChildren(empty);
      return;
    }

    listEl.replaceChildren(
      ...list.map(player => {
        const row = document.createElement("div");
        row.className = "lineup-row";
        const color = viewer.styleOf(player.id)?.color;
        const dot = document.createElement("i");
        dot.className = "lp-dot";
        if (color) dot.style.setProperty("--lp-color", color);

        const name = document.createElement("span");
        name.className = "lp-name";
        const displayName = player.name || `#${player.id}`;
        name.textContent = displayName;

        const elo = document.createElement("span");
        elo.className = "lp-elo";
        elo.dataset.empty = String(player.elo === undefined);
        elo.textContent = player.elo !== undefined ? String(player.elo) : "—";

        const lvl = document.createElement("span");
        lvl.className = "lp-lvl";
        lvl.dataset.empty = String(player.level === undefined);
        lvl.textContent = player.level !== undefined ? `LV.${player.level}` : "LV.—";

        const details = [displayName, label];
        if (player.elo !== undefined) {
          const delta = player.eloDelta ? ` (${player.eloDelta > 0 ? "+" : ""}${player.eloDelta})` : "";
          details.push(`ELO ${player.elo}${delta}`);
        }
        if (player.level !== undefined) details.push(`LV.${player.level}`);
        if (player.rank !== undefined) details.push(`#${player.rank}`);
        if (player.country) details.push(player.country);
        if (player.isBot) details.push("AI");
        row.title = details.join(" · ");

        row.append(dot, name, elo, lvl);
        return row;
      }),
    );
  }

  function syncLineup(scene: ReplayScene | null) {
    const key = scene
      ? `${scene.match}|${scene.players.map(p => `${p.id}:${p.name}:${p.elo ?? ""}:${p.level ?? ""}:${viewer.styleOf(p.id)?.color ?? ""}`).join(",")}`
      : "empty";
    if (key === lastLineupKey) return;
    lastLineupKey = key;
    const alpha = scene ? scene.players.filter(p => p.team === "alpha") : [];
    const bravo = scene ? scene.players.filter(p => p.team === "bravo") : [];
    renderTeamList(lineupAlpha, "ALPHA", alpha);
    renderTeamList(lineupBravo, "BRAVO", bravo);
  }

  function syncPhases(scene: ReplayScene | null) {
    if (scene !== lastPhaseScene) {
      lastPhaseScene = scene;
      phaseButtons = [];
      if (!scene || scene.duration <= 0) {
        lowerPhases.replaceChildren(
          ...["A/N -", "HN -", "ASP -", "P/W -"].map(tag => {
            const span = document.createElement("span");
            span.className = "phase-tag";
            span.textContent = tag;
            return span;
          }),
        );
      } else {
        const d = scene.duration;
        const marks: { time: number; label: string }[] = d >= 1800
          ? [
              { time: 0, label: "PHASE I" },
              { time: 900, label: "PHASE II" },
              { time: 1800, label: "PHASE III" },
            ]
          : [
              { time: 0, label: "PHASE I" },
              { time: Math.round(d / 3), label: "PHASE II" },
              { time: Math.round((d * 2) / 3), label: "PHASE III" },
            ];
        phaseButtons = marks.map(m => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.dataset.time = clock(m.time);
          btn.textContent = m.label;
          btn.onclick = () => viewer.seek(m.time);
          return { time: m.time, button: btn };
        });
        lowerPhases.replaceChildren(...phaseButtons.map(p => p.button));
      }
    }
    if (!scene) {
      lowerPlayStatus.textContent = "REPLAY / IDLE";
      return;
    }
    lowerPlayStatus.textContent = viewer.isPlaying ? "REPLAY / PLAY" : "REPLAY / HOLD";
    const now = viewer.time;
    for (let i = 0; i < phaseButtons.length; i++) {
      const start = phaseButtons[i].time;
      const end = phaseButtons[i + 1]?.time ?? Infinity;
      phaseButtons[i].button.setAttribute("aria-pressed", String(now >= start && now < end));
    }
  }

  function syncUpperHud(scene: ReplayScene | null, aliveUnits: number) {
    if (!scene) {
      upperLinkStatus.textContent = "STS / STANDBY";
      upperMatchReadout.textContent = "ID / —";
      upperUnitReadout.textContent = "UNIT / 00";
      upperTargetReadout.textContent = "TGT / 00";
      upperSlotMap.textContent = "STANDBY";
      upperSlotMode.textContent = "—";
      upperSlotElo.textContent = "—";
      upperSlotVer.textContent = "—";
      return;
    }
    const mapLabel = (scene.mapName || scene.map || "UNKNOWN").toUpperCase();
    const alphaCount = scene.players.filter(p => p.team === "alpha").length;
    const bravoCount = scene.players.filter(p => p.team === "bravo").length;
    const playerElos = scene.players.map(p => p.elo).filter((v): v is number => typeof v === "number");
    const eloMin = scene.eloLow ?? (playerElos.length ? Math.min(...playerElos) : undefined);
    const eloMax = scene.eloHigh ?? (playerElos.length ? Math.max(...playerElos) : undefined);
    const eloText = eloMin !== undefined && eloMax !== undefined
      ? (eloMin === eloMax ? String(eloMin) : `${eloMin}–${eloMax}`)
      : "—";

    upperLinkStatus.textContent = "STS / ONLINE";
    upperMatchReadout.textContent = `ID / #${scene.match}`;
    upperUnitReadout.textContent = `UNIT / ${String(aliveUnits).padStart(2, "0")}`;
    upperTargetReadout.textContent = `TGT / ${String(scene.zones.length).padStart(2, "0")}`;
    upperSlotMap.textContent = mapLabel;
    upperSlotMode.textContent = `${alphaCount}V${bravoCount} · ${clock(scene.duration)}`;
    upperSlotElo.textContent = eloText;
    upperSlotVer.textContent = scene.client || "FMT 1";
  }

  // ---------------------------------------------------------------- 右下小地图与微遥测更新

  function renderMinimap() {
    const scene = viewer.scene;
    const snap = viewer.surfaceSnapshot();
    const w = Math.max(1, satFrame.clientWidth);
    const h = Math.max(1, satFrame.clientHeight);
    satCtx?.clearRect(0, 0, w, h);

    if (!scene || !snap) {
      satImg.hidden = true;
      satCamera.hidden = true;
      satMapName.textContent = "STANDBY";
      satCoords.textContent = "X: — Z: —";
      satSpan.textContent = "SPAN: —";
      satTargets.textContent = "TGT ×0";
      satUnits.textContent = "UNIT ×0";
      opName.textContent = "STANDBY // AWAITING REPLAY";
      specSector.textContent = "STANDBY";
      specMatch.textContent = "—";
      specContacts.textContent = "0 / 0";
      syncUpperHud(null, 0);
      syncPhases(null);
      syncLineup(null);
      return;
    }

    const mapLabel = (scene.mapName || scene.map || "UNKNOWN").toUpperCase();
    satMapName.textContent = mapLabel;
    opName.textContent = `OPERATION ${mapLabel}`;
    specSector.textContent = mapLabel;
    specMatch.textContent = `#${scene.match}`;

    if (snap.minimap !== currentMinimapUrl) {
      currentMinimapUrl = snap.minimap;
      if (snap.minimap) {
        satImg.src = snap.minimap;
        satImg.hidden = false;
      } else {
        satImg.hidden = true;
      }
    }

    const { bounds } = snap;
    const focus = viewer.stage.focus;
    const cam = worldToMinimap(focus.x, focus.z, bounds);
    satCamera.hidden = false;
    satCamera.style.left = `${cam.u.toFixed(2)}%`;
    satCamera.style.top = `${cam.v.toFixed(2)}%`;

    const worldW = Math.max(1, bounds.xmax - bounds.xmin);
    const worldD = Math.max(1, bounds.zmax - bounds.zmin);
    const ratio = viewer.stage.width / Math.max(1, viewer.stage.height);
    const boxH = Math.min(100, Math.max(8, (viewer.stage.span / worldD) * 100));
    const boxW = Math.min(100, Math.max(8, ((viewer.stage.span * ratio) / worldW) * 100));
    satCamera.style.width = `${boxW.toFixed(1)}%`;
    satCamera.style.height = `${boxH.toFixed(1)}%`;

    satCoords.textContent = `X:${Math.round(focus.x)} Z:${Math.round(focus.z)}`;
    satSpan.textContent = `SPAN ${Math.round(viewer.stage.span)}M`;

    let aliveUnits = 0;
    if (satCtx) {
      const time = viewer.time;
      // 1. 目标区中心菱形
      for (const z of scene.zones) {
        if (!z.outline.length) continue;
        const cx = z.outline.reduce((s, p) => s + p[0], 0) / z.outline.length;
        const cz = z.outline.reduce((s, p) => s + p[1], 0) / z.outline.length;
        const pt = worldToMinimap(cx, cz, bounds);
        const px = (pt.u / 100) * w;
        const py = (pt.v / 100) * h;
        satCtx.strokeStyle = "rgba(180, 232, 255, 0.78)";
        satCtx.lineWidth = 1;
        satCtx.beginPath();
        satCtx.moveTo(px, py - 3.5);
        satCtx.lineTo(px + 3.5, py);
        satCtx.lineTo(px, py + 3.5);
        satCtx.lineTo(px - 3.5, py);
        satCtx.closePath();
        satCtx.stroke();
      }

      // 2. 当前时刻在场单位光点
      const selectedId = viewer.selected;
      let selectedPt: { px: number; py: number; color: string } | null = null;
      for (const u of scene.units) {
        const { phase } = unitPhase(u, time);
        if (phase !== "alive") continue;
        if (!sampleTrack(u.track, time, samplePos)) continue;
        aliveUnits++;
        const pt = worldToMinimap(samplePos.x, samplePos.z, bounds);
        const px = (pt.u / 100) * w;
        const py = (pt.v / 100) * h;
        const color = viewer.styleOf(u.player)?.color ?? "#8ce2ff";
        satCtx.fillStyle = color;
        satCtx.fillRect(px - 1.3, py - 1.3, 2.6, 2.6);
        if (u.id === selectedId) selectedPt = { px, py, color };
      }

      if (selectedPt) {
        satCtx.strokeStyle = "#ffffff";
        satCtx.lineWidth = 1.4;
        satCtx.beginPath();
        satCtx.arc(selectedPt.px, selectedPt.py, 5.5, 0, Math.PI * 2);
        satCtx.stroke();
      }
    }

    satTargets.textContent = `TGT ×${scene.zones.length}`;
    satUnits.textContent = `UNIT ×${aliveUnits}`;
    specContacts.textContent = `${aliveUnits} / ${scene.units.length}`;
    syncUpperHud(scene, aliveUnits);
    syncPhases(scene);
    syncLineup(scene);
  }

  // ---------------------------------------------------------------- 右侧选中单位光学剪影观测画布

  function renderReconCanvas() {
    if (!reconCtx || rightIntel.hidden) return;
    const w = Math.max(1, intelFrame.clientWidth);
    const h = Math.max(1, intelFrame.clientHeight);

    reconCtx.clearRect(0, 0, w, h);

    // 1. 深空卫星侦察底板与光学渐变
    const bg = reconCtx.createRadialGradient(w * 0.5, h * 0.52, 8, w * 0.5, h * 0.52, w * 0.72);
    bg.addColorStop(0, "rgba(22, 62, 96, 0.42)");
    bg.addColorStop(0.65, "rgba(6, 18, 34, 0.88)");
    bg.addColorStop(1, "#020812");
    reconCtx.fillStyle = bg;
    reconCtx.fillRect(0, 0, w, h);

    // 2. 精密光学网格与水平扫描纹
    reconCtx.strokeStyle = "rgba(136, 206, 245, 0.11)";
    reconCtx.lineWidth = 1;
    for (let x = 24; x < w; x += 24) {
      reconCtx.beginPath();
      reconCtx.moveTo(x + 0.5, 0);
      reconCtx.lineTo(x + 0.5, h);
      reconCtx.stroke();
    }
    for (let y = 20; y < h; y += 20) {
      reconCtx.beginPath();
      reconCtx.moveTo(0, y + 0.5);
      reconCtx.lineTo(w, y + 0.5);
      reconCtx.stroke();
    }
    reconCtx.fillStyle = "rgba(170, 226, 255, 0.035)";
    for (let y = 0; y < h; y += 3) reconCtx.fillRect(0, y, w, 1);

    // 3. 中心十字准星与四角取景 L 刻度
    const id = viewer.selected;
    const card = viewer.unitCard(id);
    const sceneUnit = id === null ? undefined : viewer.scene?.byId.get(id);
    const isEnemy = card?.owner?.role === "enemy";
    const accent = isEnemy ? "#ff7ab6" : "#96e6ff";
    const accentDim = isEnemy ? "rgba(255, 118, 178, 0.42)" : "rgba(150, 230, 255, 0.42)";

    reconCtx.strokeStyle = "rgba(196, 236, 255, 0.22)";
    reconCtx.beginPath();
    reconCtx.moveTo(0, h * 0.5);
    reconCtx.lineTo(w, h * 0.5);
    reconCtx.moveTo(w * 0.5, 0);
    reconCtx.lineTo(w * 0.5, h);
    reconCtx.stroke();

    // 中心靶环
    reconCtx.strokeStyle = accentDim;
    reconCtx.beginPath();
    reconCtx.arc(w * 0.5, h * 0.5, Math.min(w, h) * 0.34, 0, Math.PI * 2);
    reconCtx.stroke();

    // 4. 真实单位剪影或补给菱形图标
    const iconRect = sceneUnit ? resolveUnitIcon(sceneUnit) : null;
    if (iconAtlas && iconRect) {
      const targetW = Math.min(w * 0.72, 178);
      const targetH = targetW * (iconRect.height / iconRect.width);
      const dx = (w - targetW) * 0.5;
      const dy = (h - targetH) * 0.5;

      // 通过离屏画布将剪影着为高对比单色冰青/洋红全息质感（贴合附件 1）
      reconTintCanvas ??= document.createElement("canvas");
      if (reconTintCanvas.width !== iconRect.width || reconTintCanvas.height !== iconRect.height) {
        reconTintCanvas.width = iconRect.width;
        reconTintCanvas.height = iconRect.height;
      }
      const tctx = reconTintCanvas.getContext("2d");
      if (tctx) {
        tctx.clearRect(0, 0, iconRect.width, iconRect.height);
        tctx.globalCompositeOperation = "source-over";
        tctx.drawImage(
          iconAtlas,
          iconRect.sx,
          iconRect.sy,
          iconRect.width,
          iconRect.height,
          0,
          0,
          iconRect.width,
          iconRect.height,
        );
        tctx.globalCompositeOperation = "source-atop";
        tctx.fillStyle = isEnemy ? "rgba(255, 198, 224, 0.94)" : "rgba(214, 244, 255, 0.94)";
        tctx.fillRect(0, 0, iconRect.width, iconRect.height);
        tctx.globalCompositeOperation = "source-over";

        reconCtx.save();
        reconCtx.shadowColor = isEnemy ? "rgba(255, 76, 148, 0.72)" : "rgba(96, 212, 255, 0.72)";
        reconCtx.shadowBlur = 14;
        reconCtx.drawImage(reconTintCanvas, dx, dy, targetW, targetH);
        reconCtx.restore();
      }
    } else {
      // 补给堆或无图集条目时绘制清晰战术菱形标尺
      const r = Math.min(w, h) * 0.22;
      reconCtx.save();
      reconCtx.strokeStyle = accent;
      reconCtx.lineWidth = 1.6;
      reconCtx.shadowColor = accent;
      reconCtx.shadowBlur = 10;
      reconCtx.beginPath();
      reconCtx.moveTo(w * 0.5, h * 0.5 - r);
      reconCtx.lineTo(w * 0.5 + r * 1.15, h * 0.5);
      reconCtx.lineTo(w * 0.5, h * 0.5 + r);
      reconCtx.lineTo(w * 0.5 - r * 1.15, h * 0.5);
      reconCtx.closePath();
      reconCtx.stroke();
      reconCtx.restore();
    }

    // 5. 四角取景 L 括号
    const pad = 8;
    const arm = 10;
    reconCtx.strokeStyle = accent;
    reconCtx.lineWidth = 1.2;
    const corners: [number, number, number, number][] = [
      [pad, pad, 1, 1],
      [w - pad, pad, -1, 1],
      [pad, h - pad, 1, -1],
      [w - pad, h - pad, -1, -1],
    ];
    for (const [cx, cy, sx, sy] of corners) {
      reconCtx.beginPath();
      reconCtx.moveTo(cx + sx * arm, cy);
      reconCtx.lineTo(cx, cy);
      reconCtx.lineTo(cx, cy + sy * arm);
      reconCtx.stroke();
    }

    // 6. 实时三维坐标 / 高度读数更新
    if (sceneUnit && sampleTrack(sceneUnit.track, viewer.time, samplePos)) {
      const alt = Math.max(0, Math.round(samplePos.y));
      unitCoords.textContent = `X:${Math.round(samplePos.x)} Z:${Math.round(samplePos.z)} ALT:${alt}M`;
    } else if (id !== null && viewer.scene) {
      const supply = viewer.scene.supplies.find(s => s.id === id);
      if (supply) unitCoords.textContent = `X:${Math.round(supply.x)} Z:${Math.round(supply.z)}`;
      else unitCoords.textContent = "X:— Z:—";
    }
  }

  // ---------------------------------------------------------------- 右向左 45° 细折线引线与三维呼出牌

  function renderSelectedLeader() {
    if (!leaderCtx) return;
    const mw = Math.max(1, mainEl.clientWidth);
    const mh = Math.max(1, mainEl.clientHeight);
    leaderCtx.clearRect(0, 0, mw, mh);
    callout.hidden = true;

    const uiHidden = viewer.root.classList.contains("rv-ui-hidden") || viewer.root.classList.contains("rv-trail-mode");
    document.body.classList.toggle("hud-hidden", uiHidden);
    if (uiHidden) return;

    const id = viewer.selected;
    if (id === null || rightIntel.hidden) return;
    const screen = viewer.unitScreenAnchor(id);
    if (!screen) return;

    const card = viewer.unitCard(id);
    const supply = card ? null : viewer.selectedSupplyText;
    if (!card && !supply) return;

    const stageRect = viewer.stage.renderer.domElement.getBoundingClientRect();
    const mainRect = mainEl.getBoundingClientRect();
    const endX = stageRect.left - mainRect.left + screen.x;
    const endY = stageRect.top - mainRect.top + screen.y;
    const inView = endX > 16 && endX < mw - 16 && endY > 56 && endY < mh - 64;
    if (!inView) return;

    const isEnemy = card?.owner?.role === "enemy";
    const color = card ? (card.owner?.color ?? "#8ce2ff") : "#dff4ff";

    // 从右侧观测窗左边缘（取景框中线高度）向左绘制经典 AC7 45° 折线引线
    if (rightIntel.offsetWidth > 0) {
      const intelRect = rightIntel.getBoundingClientRect();
      const frameRect = intelFrame.getBoundingClientRect();
      const startX = intelRect.left - mainRect.left - 2;
      const startY = (frameRect.height > 0 ? (frameRect.top + frameRect.bottom) / 2 : (intelRect.top + intelRect.bottom) / 2) - mainRect.top;
      if (startX - endX > 20) {
        const pts = compute45LeaderPoints(startX, startY, endX, endY, true);
        leaderCtx.beginPath();
        leaderCtx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length; i++) leaderCtx.lineTo(pts[i].x, pts[i].y);
        leaderCtx.strokeStyle = isEnemy ? "rgba(255, 118, 178, 0.76)" : "rgba(154, 232, 255, 0.76)";
        leaderCtx.lineWidth = 1;
        leaderCtx.stroke();

        // 起止光学锚点
        leaderCtx.fillStyle = color;
        leaderCtx.beginPath();
        leaderCtx.arc(startX, startY, 2.2, 0, Math.PI * 2);
        leaderCtx.arc(endX, endY, 2.5, 0, Math.PI * 2);
        leaderCtx.fill();
      }
    }

    // 3D 屏幕投影呼出小牌（位于目标点左上方，避免压住右侧接入的引线）
    callout.className = `projection ${card ? (isEnemy ? "pink" : "blue") : "white"}`;
    callout.textContent = card ? `${card.name}  #${card.id}` : supply!;
    callout.style.transform = `translate(${Math.round(endX)}px, ${Math.round(endY)}px)`;
    callout.hidden = false;
  }

  function updateRightIntelBounds() {
    if (rightIntel.hidden) return;
    const satStyle = window.getComputedStyle(satWindow);
    if (satStyle.display !== "none" && satStyle.visibility !== "hidden") {
      const mainRect = mainEl.getBoundingClientRect();
      const satRect = satWindow.getBoundingClientRect();
      if (satRect.height > 0) {
        const intelOffset = parseFloat(window.getComputedStyle(rightIntel).top) || 84;
        const intelTop = mainRect.top + intelOffset;
        const maxH = Math.max(220, Math.floor(satRect.top - intelTop - 14));
        rightIntel.style.setProperty("--intel-max-h", `${maxH}px`);
        return;
      }
    }
    rightIntel.style.removeProperty("--intel-max-h");
  }

  function updateLeftDockBounds() {
    if (dock.dataset.collapsed === "true" || window.innerWidth <= 930) {
      dock.style.removeProperty("--dock-max-h");
      return;
    }
    const dockRect = dock.getBoundingClientRect();
    const lineupRect = matchLineup.getBoundingClientRect();
    if (lineupRect.height > 0 && dockRect.top > 0) {
      const maxH = Math.max(180, Math.floor(lineupRect.top - dockRect.top - 12));
      dock.style.setProperty("--dock-max-h", `${maxH}px`);
    } else {
      dock.style.removeProperty("--dock-max-h");
    }
  }

  function refresh() {
    syncLineupToggleState();
    updateLeftDockBounds();
    updateRightIntelBounds();
    resizeCanvases();
    renderMinimap();
    renderReconCanvas();
    renderSelectedLeader();
    onFrame?.();
  }

  const ro = new ResizeObserver(refresh);
  ro.observe(mainEl);
  ro.observe(matchLineup);
  ro.observe(satFrame);
  ro.observe(satWindow);
  ro.observe(intelFrame);
  ro.observe(rightIntel);

  viewer.onFrameRender = refresh;
  applyLighting();
  syncAllOpticalControls();
  syncFullscreenLabel();
  refresh();

  return {
    refresh,
    syncLabels() {
      syncLowerLightingLabel();
      syncPostControls(viewer.stage.getPostTuning());
      syncFullscreenLabel();
    },
    dispose() {
      ro.disconnect();
      document.removeEventListener("fullscreenchange", syncFullscreenLabel);
    },
  };
}
