// 独立回放查看器：右侧栏导入游戏的回放压缩包，在 Web Worker 里整理成场景后交给 ReplayViewer 播放。

import "./style.css";

import { importReplay } from "./import";
import { componentNames, damageNames, stressNames } from "./replay/unit-status";
import { sampleTrack } from "./replay/scene";
import { teamPalette } from "./player-palette";
import { clock, replayThemes, ReplayViewer, type SceneFile } from "./replay";

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

const EMPTY = "把游戏的回放文件（ru_fight_<比赛编号>.replay.zip）拖进页面，或在右侧选择。\n文件只在浏览器里解析，不会上传。";
const THEME_KEY = "ba-replay.theme";

const initialTheme = replayThemes.find(t => t.id === localStorage.getItem(THEME_KEY)) ?? replayThemes[0];
const viewer = new ReplayViewer($("viewer"), {
  maps: `${import.meta.env.BASE_URL}maps/`,
  theme: initialTheme,
  palette: teamPalette(initialTheme),
  optionsHost: $("replay-options"),
  emptyText: EMPTY,
  globalKeys: true,
});

const previewParams = new URLSearchParams(location.search);
const labelPreview = previewParams.has("unit-labels");
const soundPreview = previewParams.has("audio-preview")
  ? import("./audio-preview").then(module => module.mountAudioPreview(viewer))
  : null;
if (soundPreview) document.querySelector<HTMLAnchorElement>(".showcase")!.search = "?showcase=10007718&audio-preview";

// ---------------------------------------------------------------- 主题

const themeSelect = $<HTMLSelectElement>("theme");
for (const t of replayThemes) themeSelect.add(new Option(t.label, t.id));
themeSelect.value = localStorage.getItem(THEME_KEY) ?? replayThemes[0].id;
themeSelect.onchange = () => {
  const theme = replayThemes.find(t => t.id === themeSelect.value);
  if (!theme) return;
  viewer.setTheme(theme);
  viewer.setPalette(teamPalette(theme));
  localStorage.setItem(THEME_KEY, theme.id);
};

// ---------------------------------------------------------------- 导入

const fileInput = $<HTMLInputElement>("file");
const importStatus = $("import-status");
let busy = false;
let loadingShowcase = false;

function showStatus(text: string, error = false) {
  importStatus.textContent = text;
  importStatus.classList.toggle("error", error);
  importStatus.setAttribute("role", error ? "alert" : "status");
}

const showcaseLabel = "Central Village 展示对局";
const showcaseDownload = new AbortController();

async function openShowcase() {
  const { signal } = showcaseDownload;
  showStatus(`正在载入 ${showcaseLabel}…`);
  try {
    const response = await fetch(`${import.meta.env.BASE_URL}showcase/10007718.json`, { signal });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const scene: SceneFile = await response.json();
    if (!signal.aborted) await open(scene);
  } catch (error) {
    if (!signal.aborted) showStatus(`载入展示对局失败：${(error as Error).message}`, true);
  }
}

async function open(source: File | SceneFile) {
  if (busy) return;
  const importing = source instanceof File;
  if (importing) {
    $<HTMLDialogElement>("trail-dialog").close();
    showcaseDownload.abort();
    if (loadingShowcase) viewer.clear(EMPTY);
    busy = true;
    $("drop").classList.add("busy");
    fileInput.disabled = true;
  } else {
    loadingShowcase = true;
  }
  const label = importing ? source.name : showcaseLabel;
  showStatus(`正在载入 ${label}…`);
  try {
    const { scene, ms } = importing ? await importReplay(source) : { scene: source, ms: undefined };
    await viewer.load(scene, null);
    if (!importing) {
      const preview = await soundPreview;
      if (showcaseDownload.signal.aborted) return;
      if (preview) preview.cueShowcase();
      else if (labelPreview) {
        // Central Village 的铠甲在此时有三项实录损伤。
        const unit = viewer.scene?.byId.get(187571);
        viewer.seek(1397);
        viewer.setLayer("unitLabels", true);
        if (unit && sampleTrack(unit.track, viewer.time, viewer.stage.focus)) {
          viewer.stage.span = 850;
          viewer.select(unit.id);
        }
      } else if (previewParams.has("terrain-preview") && scene.buildingDestructions?.length) {
        // Central Village: the first destruction volley hits the apartments beside Foxtrot.
        viewer.seek(scene.buildingDestructions[0][0] - 2);
        viewer.setSpeed(1);
        viewer.stage.focus.set(4400, 104, -4355);
        viewer.stage.span = 240;
        viewer.stage.invalidate();
      } else {
        viewer.seek(30 * 60 + 30);
        viewer.frameObjectives();
      }
    }
    showMatch(scene, label, ms);
    if (!importing && labelPreview && !soundPreview) {
      const panel = document.querySelector<HTMLElement>(".panel")!;
      if (panel.scrollHeight > panel.clientHeight) panel.scrollTop = panel.scrollHeight;
    }
    showStatus(`已载入 ${label}`);
  } catch (error) {
    if (importing || !showcaseDownload.signal.aborted) showStatus(`${label}：${(error as Error).message}`, true);
  } finally {
    if (importing) {
      busy = false;
      $("drop").classList.remove("busy");
      fileInput.disabled = false;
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

// 整页都能拖放；只在拖的是文件时显示提示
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

function showMatch(scene: SceneFile, fileName: string, ms?: number) {
  const rows: [string, string][] = [
    ["地图", scene.mapName || scene.map || "未知"],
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
    dt.textContent = k;
    dd.textContent = v;
    return [dt, dd];
  }));
  info.title = fileName;

  $("match-card").hidden = false;
  sync();
}

// ---------------------------------------------------------------- 选中单位

function sync() {
  const card = viewer.unitCard(viewer.selected);
  $("unit-empty").hidden = !!card;
  $("unit-body").hidden = !card;
  if (!card) return;
  $("unit-name").textContent = card.name;
  const owner = $("unit-owner");
  owner.textContent = `${card.playerName} · ${card.owner?.label ?? ""}`;
  owner.style.color = card.owner?.color ?? "";
  $("unit-kind").textContent = card.kind;
  $("unit-id").textContent = `#${card.id}`;
  $("unit-life").textContent = card.status;
  const state = card.readings;
  $("unit-hp").textContent = state?.health == null ? "—" : `${Number(state.health.toFixed(1))} / ${state.maxHealth ?? "?"}`;
  $("unit-stress").textContent = state?.stressLevel == null ? (state?.stressImmune ? "不受压制" : "—") : `${stressNames[state.stressLevel]} · ${Math.round(state.stressRatio! * 100)}%`;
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
      item.textContent = `${name} ${damageNames[level]}`;
      parts.append(item);
    });
    if (!parts.childElementCount) parts.textContent = "全部正常";
  }
}

viewer.onChange = sync;

$("trail-open").onclick = async () => {
  try {
    const { openTrailExport } = await import("./trail-export");
    if (!busy && viewer.scene) await openTrailExport(viewer, replayThemes.find(t => t.id === themeSelect.value) ?? initialTheme);
  } catch {
    showStatus("轨迹图工具加载失败，请重试。", true);
  }
};

void openShowcase();
