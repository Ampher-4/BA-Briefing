import { Vector3 } from "three";
import type { ReplayStage } from "./stage";
import type { ReplayScene, SceneUnit } from "./scene";
import type { UnitLayer } from "./unit-layer";
import type { PlayerStyle } from "./theme";
import { statusAt, stressNames } from "./unit-status";
import atlasUrl from "./unit-label-assets/units.webp";
import atlasIndex from "./unit-label-assets/units.json";

const icons: Record<number, number[]> = atlasIndex;
const spriteUrls = import.meta.glob<string>("./unit-label-assets/*.png", { eager: true, import: "default", query: "?url&no-inline" });

function iconIndex(unit: SceneUnit) {
  const row = icons[unit.unit];
  if (!row) return -1;
  for (let i = row.length - 2; i >= 1; i -= 2) {
    if (unit.options?.includes(row[i])) return row[i + 1];
  }
  return row[0];
}
const componentSprites = ["LabelIcon_AimShoot", "LabelIcon_AmmoLoad", "LabelIcon_Optics", "LabelIcon_Mobility"];
const names = ["Label_BG", "Label_Border", "Label_HP_Bg", "Label_HP_Outline", "Label_HP_Progress", "Label_StressGlow", ...componentSprites];
const damageColors = ["#859097", "#ffc04d", "#ff5551"];
const stressColors = ["", "#ffd170", "#ff605f"];
export interface LabelRect { left: number; top: number; right: number; bottom: number }
interface Badge extends LabelRect { unit: SceneUnit; x: number; y: number; selected: boolean }

function intersects(a: LabelRect, b: LabelRect) {
  return a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
}

/** 同一套游戏贴图与屏幕锚点用于交互画布、导出预览和成片。 */
export class UnitLabels {
  readonly canvas = document.createElement("canvas");
  private ctx = this.canvas.getContext("2d")!;
  private art = new Map<string, HTMLImageElement>();
  private tints = new Map<string, HTMLCanvasElement>();
  private visible: Badge[] = [];
  private position = new Vector3();
  private started = false;

  constructor(private invalidate: () => void) {
    this.canvas.className = "rv-game-labels";
    this.canvas.hidden = true;
  }

  private load() {
    if (this.started) return;
    this.started = true;
    for (const name of [...names, "units"]) {
      const img = new Image();
      img.onload = () => { this.art.set(name, img); this.invalidate(); };
      img.src = name === "units" ? atlasUrl : spriteUrls[`./unit-label-assets/${name}.png`];
    }
  }

  private sprite(name: string, color?: string) {
    const im = this.art.get(name);
    if (!im || !color) return im;
    const key = name + color;
    let tinted = this.tints.get(key);
    if (!tinted) {
      tinted = document.createElement("canvas");
      tinted.width = im.width;
      tinted.height = im.height;
      const ctx = tinted.getContext("2d")!;
      ctx.drawImage(im, 0, 0);
      ctx.globalCompositeOperation = "source-in";
      ctx.fillStyle = color;
      ctx.fillRect(0, 0, im.width, im.height);
      this.tints.set(key, tinted);
    }
    return tinted;
  }

  hide() {
    this.visible = [];
    this.canvas.hidden = true;
  }

  pick(x: number, y: number) {
    return this.visible.find(b => x >= b.left && x <= b.right && y >= b.top && y <= b.bottom)?.unit.id ?? null;
  }

  show(stage: ReplayStage, units: UnitLayer, scene: ReplayScene, time: number, styles: Map<number, PlayerStyle>, reserved: LabelRect[]) {
    this.load();
    const dpr = stage.pixelRatio.value;
    const w = Math.round(stage.width * dpr), h = Math.round(stage.height * dpr);
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w;
      this.canvas.height = h;
    }
    this.canvas.hidden = false;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.ctx.clearRect(0, 0, stage.width, stage.height);
    this.visible = this.draw(this.ctx, stage, units, scene, time, styles, reserved);
  }

  draw(ctx: CanvasRenderingContext2D, stage: ReplayStage, units: UnitLayer, scene: ReplayScene, time: number, styles: Map<number, PlayerStyle>, reserved: LabelRect[]) {
    const candidates: Badge[] = [];
    ctx.save();
    ctx.shadowBlur = 0;
    ctx.font = '600 11px "Segoe UI", sans-serif';
    for (const anchor of units.anchors()) {
      const unit = scene.byId.get(anchor.id);
      if (!unit || (unit.death !== null && time >= unit.death)) continue;
      const p = stage.toScreen(this.position.set(anchor.x, anchor.y, anchor.z));
      if (!p) continue;
      const x = Math.round(p.x), y = Math.round(p.y) - 8;
      const selected = unit.id === units.selected;
      const half = Math.max(selected ? 48 : 30, Math.min(75, ctx.measureText(unit.name).width / 2 + 3));
      const box = { unit, selected, x, y, left: x - half, right: x + half, top: y - (selected ? 73 : 58), bottom: y };
      if (box.left < 0 || box.right > stage.width || box.top < 0 || box.bottom > stage.height || reserved.some(r => intersects(r, box))) continue;
      candidates.push(box);
    }
    const priority = (b: Badge) => b.selected ? 2 : b.unit.id === units.hovered ? 1 : 0;
    candidates.sort((a, b) => priority(b) - priority(a) || a.unit.id - b.unit.id);
    const shown: Badge[] = [];
    for (const b of candidates) {
      if (shown.some(other => intersects(other, b))) continue;
      shown.push(b);
      this.paint(ctx, b, time, styles.get(b.unit.player)?.color ?? "#ddd");
    }
    ctx.restore();
    return shown;
  }

  private paint(ctx: CanvasRenderingContext2D, badge: Badge, time: number, color: string) {
    const { unit, selected, x, y } = badge;
    const state = statusAt(unit.status, unit.foot, time);
    ctx.save();
    ctx.translate(x, y);
    const draw = (name: string, x: number, y: number, w: number, h: number, tint?: string) => {
      const img = this.sprite(name, tint);
      if (img) ctx.drawImage(img, x, y, w, h);
    };
    draw("Label_BG", -28, -44, 56, 44);
    draw("Label_Border", -28, -44, 56, 44, color);
    const level = state.stressLevel;
    if (level) draw("Label_StressGlow", -27, -38, 54, 24, stressColors[level]);
    const atlas = this.art.get("units"), index = iconIndex(unit);
    if (atlas && index >= 0) {
      ctx.drawImage(atlas, index % 16 * 104, Math.floor(index / 16) * 54, 104, 54, -26, -39, 52, 27);
    }
    if (state.health != null && state.maxHealth) {
      draw("Label_HP_Bg", -25, -43, 50, 4);
      const ratio = Math.min(1, Math.max(0, state.health / state.maxHealth));
      ctx.save();
      ctx.beginPath();
      ctx.rect(-25, -43, 50 * ratio, 4);
      ctx.clip();
      draw("Label_HP_Progress", -25, -43, 50, 4, color);
      ctx.restore();
      draw("Label_HP_Outline", -25, -43, 50, 4, color);
    }
    const slots = state.components;
    if (slots) {
      componentSprites.forEach((name, i) => {
        const damage = slots[i + 1];
        ctx.globalAlpha = damage ? 1 : selected ? 0.8 : 0.42;
        draw(name, [-29, -18, 6, 17][i], i === 0 || i === 3 ? -18 : -13, 12, 12, damageColors[damage]);
      });
      ctx.globalAlpha = 1;
    }
    ctx.textAlign = "center";
    ctx.textBaseline = "bottom";
    ctx.lineJoin = "round";
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#111820";
    const title = (label: string, at: number, tint: string) => {
      ctx.strokeText(label, 0, at, 146);
      ctx.fillStyle = tint;
      ctx.fillText(label, 0, at, 146);
    };
    title(unit.name, -44, "#fff");
    if (selected) {
      const hp = state.health == null ? "血量未知" : `${Math.round(state.health * 10) / 10}/${state.maxHealth ?? "?"} HP`;
      const stress = level !== null ? ` · ${stressNames[level]}` : state.stressImmune ? " · 不受压制" : "";
      title(hp + stress, -58, level ? stressColors[level] : "#dce8ec");
    }
    ctx.restore();
  }
}
