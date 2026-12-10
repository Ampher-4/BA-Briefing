// 《皇牌空战 7》战术简报 HUD 控制器：
// - 左侧交互式 SAT VISUAL OBSERVATION 小地图总览与左轴微遥测头
// - 右侧选中单位情报观测窗（含真实单位剪影光学画布、实时三维坐标与右向左 45° 细折线引线）
// - 统一左侧画面选项分区中的全屏切换、两侧灯效模式与 Bloom/DOF 光学后期调参

import { t } from "./i18n";
import { minimapToWorld, worldToMinimap } from "./replay/ac7-cartography";
import { defaultAc7PostTuning, type Ac7PostTuning } from "./replay/ac7-post";
import { loadCaptionIcons, resolveUnitIcon } from "./replay/kill-feed";
import { sampleTrack, unitPhase } from "./replay/scene";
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

const LIGHTING_HEX: Record<string, number> = {
  blue: 0x2d8cff,
  red: 0xe62c68,
  dual: 0x7c54c8,
};

const samplePos = { x: 0, y: 0, z: 0 };

export function mountAc7Hud(viewer: ReplayViewer, onFrame?: () => void) {
  const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

  const dock = $("left-dock");
  const dockToggle = $<HTMLButtonElement>("dock-toggle");
  const foldAllBtn = $<HTMLButtonElement>("fold-all");
  const barTelemetry = $("bar-telemetry");
  const specSector = $("spec-sector");
  const specMatch = $("spec-match");
  const specContacts = $("spec-contacts");

  const lightingSelect = $<HTMLSelectElement>("lighting-mode");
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

  let lampIntensity = 1.0;
  let currentMinimapUrl: string | null = null;
  let lastWidth = 0;
  let lastHeight = 0;
  let iconAtlas: HTMLImageElement | null = null;
  let reconTintCanvas: HTMLCanvasElement | null = null;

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

  function applyLighting() {
    const id = lightingSelect.value in LIGHTING_HEX ? lightingSelect.value : "blue";
    document.body.dataset.lighting = id;
    viewer.setLampColor(LIGHTING_HEX[id]);
  }
  lightingSelect.onchange = applyLighting;

  function syncPostControls(tuning: Ac7PostTuning) {
    bloomCheck.checked = tuning.bloom.enabled;
    bloomState.textContent = t(tuning.bloom.enabled ? "开" : "关");
    branchBloom.dataset.disabled = String(!tuning.bloom.enabled);

    dofCheck.checked = tuning.dof.enabled;
    dofState.textContent = t(tuning.dof.enabled ? "开" : "关");
    branchDof.dataset.disabled = String(!tuning.dof.enabled);
  }

  function bindRange(id: string, digits: number, onChange: (value: number) => void) {
    const input = $<HTMLInputElement>(id);
    const out = input.nextElementSibling as HTMLOutputElement | null;
    const set = (v: number) => {
      input.value = String(v);
      if (out) out.textContent = v.toFixed(digits);
    };
    input.addEventListener("input", () => {
      const v = input.valueAsNumber;
      if (out) out.textContent = v.toFixed(digits);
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
  const setLampSlider = bindRange("tune-lamp-intensity", 2, v => {
    lampIntensity = v;
    document.documentElement.style.setProperty("--lamp-intensity", String(v));
  });

  function syncAllOpticalControls() {
    const tuning = viewer.stage.getPostTuning();
    setBloomStrength(tuning.bloom.strength);
    setBloomRadius(tuning.bloom.radius);
    setBloomThreshold(tuning.bloom.threshold);
    setDofBlur(tuning.dof.maxBlur);
    setDofRange(tuning.dof.focusRange);
    setDofOffset(tuning.dof.focusOffset);
    setLampSlider(lampIntensity);
    document.documentElement.style.setProperty("--lamp-intensity", String(lampIntensity));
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
    lightingSelect.value = "blue";
    applyLighting();
    lampIntensity = 1.0;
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

  // ---------------------------------------------------------------- 左侧小地图与微遥测更新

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
      barTelemetry.textContent = "SYS // STANDBY";
      specSector.textContent = "STANDBY";
      specMatch.textContent = "—";
      specContacts.textContent = "0 / 0";
      return;
    }

    const mapLabel = (scene.mapName || scene.map || "UNKNOWN").toUpperCase();
    satMapName.textContent = mapLabel;
    opName.textContent = `OPERATION ${mapLabel}`;
    barTelemetry.textContent = `ONLINE // ${mapLabel} #${scene.match}`;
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
        const intelTop = mainRect.top + 72;
        const maxH = Math.max(220, Math.floor(satRect.top - intelTop - 16));
        rightIntel.style.setProperty("--intel-max-h", `${maxH}px`);
        return;
      }
    }
    rightIntel.style.removeProperty("--intel-max-h");
  }

  function refresh() {
    updateRightIntelBounds();
    resizeCanvases();
    renderMinimap();
    renderReconCanvas();
    renderSelectedLeader();
    onFrame?.();
  }

  const ro = new ResizeObserver(refresh);
  ro.observe(mainEl);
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
      syncPostControls(viewer.stage.getPostTuning());
      syncFullscreenLabel();
    },
    dispose() {
      ro.disconnect();
      document.removeEventListener("fullscreenchange", syncFullscreenLabel);
    },
  };
}
