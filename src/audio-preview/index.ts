import { label, t } from "../i18n";
import { bindText } from "../i18n/dom";
import type { ReplayViewer } from "../replay";
import type { Cue } from "../replay/sound-events";

const chapters = [
  { label: "04:11 航弹落地", time: 251, focus: [4373, 100, -4320], span: 610 },
  { label: "32:47 核爆", time: 1967, focus: [4264, 160, -4267], span: 1200 },
  { label: "04:56 履带行进", time: 296, focus: [5705, 100, -4267], span: 230 },
  { label: "05:00 旋翼掠过", time: 300, focus: [1159, 140, -7060], span: 440 },
];
const otherChapters = [
  { label: "14:28 地面交火", time: 868, focus: [4160, 105, -4440], span: 1650 },
  { label: "00:16 导弹交战", time: 16, focus: [3820, 250, -4100], span: 5250 },
  { label: "08:24 火炮与落点", time: 504, focus: [4020, 102, -4800], span: 2330 },
];
const samples: Record<Cue, string> = {
  bomb: "航弹爆炸", nuclear: "核爆", tracks: "履带", rotor: "旋翼",
  rifle: "步枪", machineGun: "机枪", autocannon: "机炮", mainGun: "主炮", artillery: "火炮",
  mortar: "迫击炮 / 榴弹", launch: "导弹发射", ground: "炮弹落地", hit: "命中", airburst: "空爆",
  destroy: "单位击毁", select: "点选", capture: "占领",
};

export function mountAudioPreview(viewer: ReplayViewer) {
  const panel = document.querySelector<HTMLElement>("#audio-preview")!;
  const chaptersHost = document.querySelector<HTMLElement>("#audio-chapters")!;
  const samplesHost = document.querySelector<HTMLElement>("#audio-clips")!;
  const distance = document.querySelector<HTMLSelectElement>("#audio-distance")!;
  const newSamples = document.querySelector<HTMLElement>("#audio-new-clips")!;
  const otherHost = document.querySelector<HTMLElement>("#audio-other-chapters")!;
  const note = document.querySelector<HTMLElement>("#audio-note")!;
  let showcase: ReplayViewer["scene"] = null, request = 0;
  const buttons: HTMLButtonElement[] = [];
  panel.hidden = false;

  function frame(chapter: typeof chapters[number]) {
    viewer.setPlaying(false);
    viewer.setSpeed(1);
    viewer.seek(chapter.time);
    viewer.setView("wide");
    viewer.stage.focus.set(chapter.focus[0], chapter.focus[1], chapter.focus[2]);
    viewer.stage.span = chapter.span;
    viewer.stage.updateCamera();
    viewer.stage.invalidate();
  }

  async function prepare() {
    const token = ++request;
    viewer.setPlaying(false);
    const ok = await viewer.prepareAudio();
    if (token !== request) return false;
    note.hidden = ok;
    bindText(note, () => ok ? "" : t("音效载入失败，可再次点击试听。"));
    return ok;
  }
  function addButton(host: HTMLElement, source: string, click: () => void) {
    const button = document.createElement("button");
    button.type = "button";
    bindText(button, () => label(source));
    button.onclick = click;
    host.append(button);
    return button;
  }
  for (const chapter of [...chapters, ...otherChapters]) {
    const button = addButton(chapters.includes(chapter) ? chaptersHost : otherHost, chapter.label, async () => {
      if (!await prepare() || !showcase || viewer.scene !== showcase) return;
      frame(chapter);
      viewer.root.querySelector<HTMLElement>(".rv-scene")?.focus({ preventScroll: true });
      viewer.setPlaying(true);
    });
    button.disabled = true;
    buttons.push(button);
  }
  for (const key of Object.keys(samples) as Cue[]) {
    const host = ["bomb", "nuclear", "tracks", "rotor"].includes(key) ? newSamples : samplesHost;
    addButton(host, samples[key], async () => { if (await prepare()) await viewer.auditionSound(key, Number(distance.value)); });
  }
  // The imported match keeps the same sound engine. Only the showcase has these bookmarks.
  const onChange = viewer.onChange;
  viewer.onChange = () => {
    onChange?.();
    for (const button of buttons) button.disabled = !showcase || viewer.scene !== showcase;
  };
  return {
    cueShowcase() {
      showcase = viewer.scene;
      frame(chapters[0]);
      for (const button of buttons) button.disabled = !showcase;
    },
  };
}
