// BA-Briefing 主入口：《皇牌空战 7》战术简报前端。
// 本地回放压缩包在 Web Worker 里解压整理为 SceneFile，再交给 ReplayViewer 渲染播放。

import { getLocale, onLocaleChange, t, type Message } from "./i18n";
import { bindAttribute, bindText, initLanguage } from "./i18n/dom";
import "./style.css";

import { mountAc7Dossier } from "./ac7-dossier";
import { mountAc7RangeOverlay } from "./ac7-range-overlay";
import { mountAc7Hud } from "./ac7-ui";
import { playBriefingIntro } from "./ac7-intro";
import { importReplay } from "./import";
import { mountLegendEditor } from "./legend-editor";
import { ac7Theme, clock, ReplayViewer, type SceneFile } from "./replay";
import "./ac7-bars.css";
import { teamPalette } from "./replay/player-palette";
import { sampleTrack } from "./replay/scene";
import { componentNames, damageNames, stressNames } from "./replay/unit-status";

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

initLanguage($<HTMLSelectElement>("language"));

const EMPTY = "把游戏的回放文件（ru_fight_<比赛编号>.replay.zip）拖进页面，或在左侧选择。\n文件只在浏览器里解析，不会上传。";

const viewer = new ReplayViewer($("viewer"), {
  maps: `${import.meta.env.BASE_URL}maps/`,
  theme: ac7Theme,
  palette: teamPalette(ac7Theme),
  optionsHost: $("replay-options"),
  projectionHost: $("projection-slot"),
  trailFilePrefix: "BA-Briefing",
  emptyText: EMPTY,
  globalKeys: true,
});

const modelContext = (document as import("./production/session").WebDocument).modelContext;
const production = window.isSecureContext && modelContext?.registerTool
  ? import("./production/session").then(({ mountProduction }) =>
      mountProduction(modelContext, viewer, import.meta.env.BASE_URL + "maps/", $("production-panel")))
      .catch(error => { console.error("WebMCP initialization", error); return undefined; })
  : undefined;
if (production) {
  modelContext?.waitForToolsUntil?.(production);
  window.addEventListener("pagehide", event => {
    if (!event.persisted) void production.then(p => p?.dispose());
  });
}

const previewParams = new URLSearchParams(location.search);
const radarPreview = previewParams.has("radar-preview");
const labelPreview = previewParams.has("unit-labels");
const soundPreview = previewParams.has("audio-preview")
  ? import("./audio-preview").then(module => module.mountAudioPreview(viewer))
  : null;

function updateShowcaseLink() {
  const link = document.querySelector<HTMLAnchorElement>(".showcase")!;
  const params = new URLSearchParams({ showcase: "10007718" });
  if (soundPreview) params.set("audio-preview", "");
  if (new URLSearchParams(location.search).has("lang")) params.set("lang", getLocale());
  link.search = params.toString();
}
updateShowcaseLink();
onLocaleChange(updateShowcaseLink);

// ---------------------------------------------------------------- AC7 配色与 HUD 联动

const { useColors, isRed } = mountLegendEditor(viewer, ac7Theme, sync, $("palette-slot"));
const rangeOverlay = mountAc7RangeOverlay(viewer, $("ac7-range-labels"), isRed);
const dossier = mountAc7Dossier(viewer, () => {
  hud.refresh();
  viewer.stage.invalidate();
});
const hud = mountAc7Hud(viewer, isRed, () => {
  rangeOverlay.refresh();
  dossier.syncStock();
});
onLocaleChange(() => {
  hud.syncLabels();
  dossier.syncLabels();
  rangeOverlay.refresh();
});

$("view-overview").onclick = () => viewer.frameObjectives();
$("unit-close").onclick = () => viewer.select(null);

// ---------------------------------------------------------------- 单位模型图鉴

const modelsButton = $<HTMLButtonElement>("models-open");
let gallery: Promise<import("./unit-gallery").UnitGallery> | null = null;
let galleryOpen = false;
let resumeAfterGallery = false;

function galleryUrl(on: boolean) {
  const params = new URLSearchParams(location.search);
  if (on) params.set("models", ""); else params.delete("models");
  const search = params.toString().replace(/(^|&)models=(?=&|$)/, "$1models");
  history.replaceState(null, "", `${location.pathname}${search ? `?${search}` : ""}${location.hash}`);
}

async function setGallery(on: boolean) {
  if (on === galleryOpen) return;
  galleryOpen = on;
  modelsButton.setAttribute("aria-pressed", String(on));
  document.body.classList.toggle("models-open", on);
  galleryUrl(on);
  if (on) {
    resumeAfterGallery = viewer.isPlaying;
    if (resumeAfterGallery) viewer.setPlaying(false);
    window.scrollTo({ top: 0 });
  } else {
    if (resumeAfterGallery) viewer.setPlaying(true);
    if (document.activeElement?.closest("#unit-gallery")) modelsButton.focus();
    if (!gallery) return;
  }
  try {
    gallery ??= import("./unit-gallery").then(module =>
      module.mountUnitGallery(document.body, ac7Theme, () => void setGallery(false)));
    (await gallery).show(galleryOpen);
  } catch {
    gallery = null;
    if (galleryOpen) void setGallery(false);
    showStatus(() => t("单位模型加载失败，请重试。"), true);
  }
}

modelsButton.onclick = () => void setGallery(!galleryOpen);
window.addEventListener("keydown", e => {
  if (!galleryOpen || mapDialog.open) return;
  if (e.key === "Escape") { e.preventDefault(); void setGallery(false); return; }
  if (e.code === "Space" || e.key === "ArrowLeft" || e.key === "ArrowRight" || e.key === "F1") {
    e.stopPropagation();
    if (e.key === "F1") e.preventDefault();
  }
}, true);

// ---------------------------------------------------------------- 地图预览

const mapDialog = $<HTMLDialogElement>("map-preview");
const mapsButton = $<HTMLButtonElement>("maps-open");
let mapPreviewSession: AbortController | null = null;
let resumeMapReplay: typeof viewer.scene = null;
let deferredShowcase = previewParams.has("map-preview") && !previewParams.has("showcase");

function mapPreviewUrl(slug: string | null) {
  const url = new URL(location.href);
  if (slug === null) url.searchParams.delete("map-preview");
  else url.searchParams.set("map-preview", slug);
  history.replaceState(null, "", url);
}

async function openMapPreview() {
  if (mapPreviewSession) return;
  const session = new AbortController();
  mapPreviewSession = session;
  resumeMapReplay = viewer.isPlaying ? viewer.scene : null;
  if (viewer.isPlaying) viewer.setPlaying(false);
  const preferred = new URLSearchParams(location.search).get("map-preview") || viewer.scene?.map || null;
  const choice = $<HTMLSelectElement>("map-choice");
  choice.disabled = true;
  choice.replaceChildren();
  bindText($("map-status"), () => t("正在打开地图预览…"));
  $("map-retry").hidden = true;
  mapDialog.showModal();
  mapPreviewUrl(preferred ?? "");
  try {
    const { mountMapPreview } = await import("./map-preview");
    if (mapDialog.open && !session.signal.aborted) {
      mountMapPreview(mapDialog, ac7Theme, preferred, session.signal, mapPreviewUrl, viewer.layers.atlas);
    }
  } catch {
    if (!session.signal.aborted) bindText($("map-status"), () => t("地图预览初始化失败，请关闭后重试。"));
  }
}

mapsButton.onclick = () => void openMapPreview();
$("map-close").onclick = () => mapDialog.close();
mapDialog.addEventListener("keydown", e => {
  e.stopPropagation();
  if (e.key === "F1") e.preventDefault();
});
mapDialog.addEventListener("close", () => {
  mapPreviewSession?.abort();
  mapPreviewSession = null;
  mapPreviewUrl(null);
  if (resumeMapReplay && viewer.scene === resumeMapReplay) viewer.setPlaying(true);
  resumeMapReplay = null;
  mapsButton.focus({ preventScroll: true });
  if (deferredShowcase) { deferredShowcase = false; void openShowcase(); }
});

// ---------------------------------------------------------------- 导入

const fileInput = $<HTMLInputElement>("file");
const quickImport = $<HTMLButtonElement>("quick-import");
const trailOpen = $<HTMLButtonElement>("trail-open");
const importStatus = $("import-status");
const dockToast = $("dock-toast");
const foldOperation = $<HTMLDetailsElement>("fold-operation");
let busy = false;
let loadingShowcase = false;
let finishIntro: (() => void) | undefined;

quickImport.onclick = () => { if (!busy) fileInput.click(); };

function showStatus(render: () => string, error = false, transient = false) {
  bindText(importStatus, render);
  importStatus.classList.toggle("error", error);
  importStatus.setAttribute("role", error ? "alert" : "status");
  if (error) foldOperation.open = true;
  if (transient || error) {
    bindText(dockToast, render);
    dockToast.classList.toggle("error", error);
    dockToast.setAttribute("role", error ? "alert" : "status");
    dockToast.hidden = false;
  } else {
    dockToast.hidden = true;
  }
}

const showcaseLabel = () => t("Central Village 展示对局");
const showcaseDownload = new AbortController();

async function openShowcase() {
  const { signal } = showcaseDownload;
  const loading = production?.then(p => p?.begin());
  showStatus(() => t("正在载入 {0}…", showcaseLabel()), false, true);
  try {
    const response = await fetch(`${import.meta.env.BASE_URL}showcase/10007718.json`, { signal });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const scene: SceneFile = await response.json();
    if (!signal.aborted) await open(scene);
  } catch (error) {
    if (!signal.aborted) {
      showStatus(() => t("载入展示对局失败：{0}", (error as Error).message), true);
      const generation = await loading;
      if (generation !== undefined) (await production)?.error(generation, (error as Error).message);
    }
  }
}

async function open(source: File | SceneFile) {
  if (busy) return;
  finishIntro?.();
  const importing = source instanceof File;
  if (importing) {
    if (mapDialog.open) { deferredShowcase = false; resumeMapReplay = null; mapDialog.close(); }
    void setGallery(false);
    showcaseDownload.abort();
    if (loadingShowcase) viewer.clear(EMPTY);
    busy = true;
    $("drop").classList.add("busy");
    fileInput.disabled = true;
    quickImport.disabled = true;
  } else {
    loadingShowcase = true;
  }
  const loading = production?.then(p => p?.begin());
  const fileName = importing ? source.name : null;
  const fileLabel = fileName === null ? showcaseLabel : () => fileName;
  showStatus(() => t("正在载入 {0}…", fileLabel()), false, true);
  try {
    const { scene, ms } = importing ? await importReplay(source) : { scene: source, ms: undefined };
    await viewer.load(scene, null);
    useColors(ac7Theme);
    if (!importing) {
      const preview = await soundPreview;
      if (showcaseDownload.signal.aborted) return;
      if (preview) preview.cueShowcase();
      else if (previewParams.has("supply-preview") && scene.supplies?.length) {
        const blast = previewParams.get("supply-preview") === "explosion" ? scene.supplyExplosions?.[0] : undefined;
        const point = blast ?? scene.supplies.find(p => p.id === 187535);
        if (point) {
          viewer.seek(blast ? blast.t - 1 : 237);
          viewer.setSpeed(1);
          viewer.stage.focus.set(point.x, viewer.surfaceSnapshot()!.height(point.x, point.z), point.z);
          viewer.stage.span = 450;
          viewer.stage.invalidate();
        }
      } else if (labelPreview || radarPreview) {
        const unit = viewer.scene?.byId.get(radarPreview ? 187215 : 187571);
        viewer.seek(radarPreview ? 592 : 1397);
        if (radarPreview) viewer.setSpeed(1);
        viewer.setLayer("unitLabels", true);
        if (unit && sampleTrack(unit.track, viewer.time, viewer.stage.focus)) {
          viewer.stage.span = radarPreview ? 385 : 850;
          viewer.select(unit.id);
        }
      } else if (previewParams.has("terrain-preview") && scene.buildingDestructions?.length) {
        viewer.seek(scene.buildingDestructions[0][0] - 2);
        viewer.setSpeed(1);
        viewer.stage.focus.set(4400, 104, -4355);
        viewer.stage.span = 240;
        viewer.stage.invalidate();
      } else {
        viewer.seek(30 * 60 + 30);
      }
    }
    showMatch(scene, fileLabel, ms);
    const customPreview = soundPreview || labelPreview || radarPreview
      || previewParams.has("supply-preview") || previewParams.has("terrain-preview");
    if (importing || (!customPreview && !galleryOpen && !mapDialog.open)) {
      // 自然结束和跳过后都释放闭包，避免关掉大陆后仍持有海岸纹理。
      finishIntro = playBriefingIntro(viewer, () => { finishIntro = undefined; });
    }
    const generation = await loading;
    if (generation !== undefined && (importing || !showcaseDownload.signal.aborted)) {
      const tools = await production;
      void tools?.ready(generation, scene).catch(error => tools.error(generation, String(error)));
    }
    showStatus(() => t("已载入 {0}", fileLabel()));
    hud.refresh();
  } catch (error) {
    const generation = await loading;
    if (generation !== undefined) (await production)?.error(generation, (error as Error).message);
    if (importing || !showcaseDownload.signal.aborted) showStatus(() => t("{0}：{1}", fileLabel(), (error as Error).message), true);
  } finally {
    if (importing) {
      busy = false;
      $("drop").classList.remove("busy");
      fileInput.disabled = false;
      quickImport.disabled = false;
      fileInput.value = "";
    } else {
      loadingShowcase = false;
    }
  }
}

fileInput.onchange = () => {
  const file = fileInput.files?.[0];
  if (file) void open(file);
};

// 整页拖放导入
const overlay = $("drop-overlay");
let depth = 0;
const hasFiles = (e: DragEvent) => e.dataTransfer?.types.includes("Files") ?? false;
window.addEventListener("dragenter", e => { if (hasFiles(e)) { depth++; overlay.hidden = false; } });
window.addEventListener("dragleave", e => { if (hasFiles(e) && --depth <= 0) { depth = 0; overlay.hidden = true; } });
window.addEventListener("dragover", e => { if (hasFiles(e)) { e.preventDefault(); e.dataTransfer!.dropEffect = "copy"; } });
window.addEventListener("drop", e => {
  if (!hasFiles(e)) return;
  e.preventDefault();
  depth = 0;
  overlay.hidden = true;
  const file = e.dataTransfer?.files[0];
  if (file) void open(file);
});

// ---------------------------------------------------------------- 对局信息

const teamName = (team: string | null) => (team === "alpha" ? "Alpha" : team === "bravo" ? "Bravo" : "—");

function showMatch(scene: SceneFile, fileName: () => string, ms?: number) {
  const rows: [Message, string][] = [
    ["地图", scene.mapName || scene.map || ""],
    ["比赛编号", String(scene.match)],
    ["时长", clock(scene.duration)],
    ["胜方", teamName(scene.winner)],
    ["单位", String(scene.units.length)],
    ["客户端", scene.client || "—"],
  ];
  if (ms !== undefined) rows.push(["解析", `${ms} ms`]);
  const info = $("match-info");
  info.replaceChildren(...rows.flatMap(([k, v]) => {
    const dt = document.createElement("dt"), dd = document.createElement("dd");
    bindText(dt, () => t(k));
    if (v) dd.textContent = v;
    else bindText(dd, () => t("未知"));
    return [dt, dd];
  }));
  bindAttribute(info, "title", fileName);

  $("match-card").hidden = false;
  trailOpen.disabled = false;
  sync();
}

// ---------------------------------------------------------------- 右侧选中单位情报观测窗

function sync() {
  const card = viewer.unitCard(viewer.selected);
  const supply = card ? null : viewer.selectedSupplyText;
  const rightIntel = $("right-intel");
  const hasSelection = !!card || supply !== null;
  rightIntel.hidden = !hasSelection;

  const supplyWrap = $("supply-wrap");
  const weight = $("supply-weight");
  supplyWrap.hidden = supply === null;
  weight.textContent = supply ?? "";
  $("unit-body").hidden = !card;

  if (!hasSelection) {
    dossier.sync();
    hud.refresh();
    return;
  }

  const teamPill = $("unit-team-pill");
  const costEl = $("unit-cost");
  const reticleTag = $("unit-reticle-tag");

  if (!card) {
    teamPill.textContent = "SUPPLY";
    delete teamPill.dataset.tone;
    $("unit-id").textContent = `#${viewer.selected}`;
    costEl.textContent = "";
    reticleTag.textContent = "SUPPLY LOCKED";
    dossier.sync();
    hud.refresh();
    return;
  }

  const sceneUnit = viewer.scene?.byId.get(card.id);
  teamPill.textContent = (card.owner?.label || "CONTACT").toUpperCase();
  teamPill.dataset.tone = isRed(card.owner?.role) ? "red" : "blue";

  $("unit-id").textContent = `#${card.id}`;
  costEl.textContent = sceneUnit?.cost != null ? `${sceneUnit.cost} PTS` : "";
  reticleTag.textContent = sceneUnit?.air ? "AIR LOCKED" : "TGT LOCKED";

  $("unit-name").textContent = card.name;
  const owner = $("unit-owner");
  owner.textContent = `${card.playerName} · ${card.owner?.label ?? ""}`;
  owner.style.color = card.owner?.color ?? "";
  $("unit-kind").textContent = card.kind;
  $("unit-life").textContent = [card.status, card.radar].filter(Boolean).join(" · ");

  const state = card.readings;
  const hpText = state?.health == null ? "—" : `${Number(state.health.toFixed(1))} / ${state.maxHealth ?? "?"}`;
  $("unit-hp").textContent = hpText;
  const hpRatio = state?.health != null && state.maxHealth ? Math.max(0, Math.min(1, state.health / state.maxHealth)) : 0;
  $("unit-hp-bar").style.width = `${(hpRatio * 100).toFixed(1)}%`;

  $("unit-stress").textContent = state?.stressLevel == null
    ? (state?.stressImmune ? t("不受压制") : "—")
    : `${t(stressNames[state.stressLevel])} · ${Math.round(state.stressRatio! * 100)}%`;
  const stressPct = state?.stressRatio != null ? Math.max(0, Math.min(1, state.stressRatio)) * 100 : 0;
  $("unit-stress-bar").style.width = `${stressPct.toFixed(1)}%`;

  const parts = $("unit-components");
  parts.replaceChildren();
  const slots = state?.components;
  if (!slots) parts.textContent = "—";
  else {
    componentNames.forEach((name, i) => {
      const level = slots[i + 1];
      if (level === 0) return;
      const item = document.createElement("span");
      item.dataset.level = String(level);
      item.textContent = `${t(name)} ${t(damageNames[level])}`;
      parts.append(item);
    });
    if (!parts.childElementCount) parts.textContent = t("全部正常");
  }
  dossier.sync();
  hud.refresh();
}

viewer.onChange = sync;
onLocaleChange(sync);

trailOpen.onclick = () => { if (!busy && viewer.scene) void viewer.openTrailMap(); };

if (previewParams.has("map-preview")) void openMapPreview();
else if (previewParams.has("models")) void setGallery(true);
if (!deferredShowcase) void openShowcase();
