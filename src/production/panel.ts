import { t, type Message } from "../i18n";
import { bindAttribute, bindText } from "../i18n/dom";
import type { Recipe } from "./contracts";

export class ProductionPanel {
  private cards = new Map<string, HTMLElement>();
  private urls: string[] = [];
  private body = document.createElement("div");
  constructor(private root: HTMLElement) {
    this.root.append(this.body);
  }

  private download(host: HTMLElement, source: Message, name: string, blob: Blob) {
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    this.urls.push(url);
    link.href = url; link.download = name; bindText(link, () => t(source));
    host.append(link);
  }

  shot(id: string, shot: Recipe) {
    if (this.cards.has(id)) return;
    const card = document.createElement("article"), name = document.createElement("h3");
    name.textContent = shot.name;
    card.append(name);
    this.download(card, "镜头单 JSON", shot.name + ".shot.json", jsonBlob(shot));
    this.cards.set(id, card);
    this.body.prepend(card);
    this.root.hidden = false;
  }

  preview(id: string, frame: number, url: string) {
    const card = this.cards.get(id)!;
    const image = card.querySelector("img") ?? document.createElement("img");
    bindAttribute(image, "alt", () => t("镜头预览 · 第 {0} 帧", frame)); image.src = url;
    card.append(image);
  }

  job(id: string, cancel: () => void) {
    const row = document.createElement("div"), status = document.createElement("span"), button = document.createElement("button");
    row.className = "production-job";
    status.setAttribute("role", "status");
    button.type = "button"; bindText(button, () => t("取消导出")); button.onclick = cancel;
    row.append(status, button);
    this.cards.get(id)!.append(row);
    return {
      progress: (done: number,total: number) => { bindText(status, () => t("导出 {0} / {1} 帧", done, total)); },
      finish: (message: () => string) => { bindText(status, message); button.remove(); },
      files: (name: string, video: Blob, cues: unknown) => {
        this.download(row, "下载 MP4", name + ".mp4", video);
        this.download(row, "剪辑提示点 JSON", name + ".cues.json", jsonBlob(cues));
      },
    };
  }

  clear() {
    this.cards.clear(); this.body.replaceChildren(); this.root.hidden = true;
    this.urls.forEach(url => URL.revokeObjectURL(url)); this.urls = [];
  }
}

const jsonBlob = (value: unknown) => new Blob([JSON.stringify(value, null, 2)], { type: "application/json" });
