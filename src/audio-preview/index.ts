import type { ReplayViewer } from "../replay";
import type { Cue } from "../replay/sound-events";

const chapters = [
  { label: "14:28 地面交火", time: 868, focus: [4160, 105, -4440], span: 1650 },
  { label: "00:16 导弹交战", time: 16, focus: [3820, 250, -4100], span: 5250 },
  { label: "08:24 火炮与落点", time: 504, focus: [4020, 102, -4800], span: 2330 },
];
const samples: Record<Cue, string> = {
  rifle: "步枪", machineGun: "机枪", autocannon: "机炮", mainGun: "主炮", artillery: "火炮",
  mortar: "迫击炮 / 榴弹", launch: "导弹发射", ground: "炮弹落地", hit: "命中", airburst: "空爆",
  destroy: "单位击毁", select: "点选", capture: "占领",
};

export function mountAudioPreview(viewer: ReplayViewer) {
  const panel = document.querySelector<HTMLElement>("#audio-preview")!;
  const chaptersHost = document.querySelector<HTMLElement>("#audio-chapters")!;
  const samplesHost = document.querySelector<HTMLElement>("#audio-clips")!;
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
    const ok = await viewer.setSoundEnabled(true);
    if (token !== request) return false;
    note.hidden = ok;
    note.textContent = ok ? "" : "音效载入失败，可再次点击试听。";
    return ok;
  }
  function addButton(host: HTMLElement, label: string, click: () => void) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.onclick = click;
    host.append(button);
    return button;
  }
  for (const chapter of chapters) {
    const button = addButton(chaptersHost, chapter.label, async () => {
      if (!await prepare() || !showcase || viewer.scene !== showcase) return;
      frame(chapter);
      viewer.root.querySelector<HTMLElement>(".rv-scene")?.focus({ preventScroll: true });
      viewer.setPlaying(true);
    });
    button.disabled = true;
    buttons.push(button);
  }
  for (const key of Object.keys(samples) as Cue[]) {
    addButton(samplesHost, samples[key], async () => { if (await prepare()) await viewer.auditionSound(key); });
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
