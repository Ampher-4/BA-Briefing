import { t } from "../i18n";
import atlasUrl from "./caption-icons.webp";
import atlas from "./caption-icons.json";
import type { HudStyle } from "./hud-style";
import { clock } from "./playback";
import { lowerBound, type ReplayScene, type SceneUnit } from "./scene";
import type { PlayerStyle, ReplayTheme } from "./theme";

const lifetime = 6;
const headerHeight = 16;
const rowHeight = 20;
const gap = 2;
const monoFont = '"Cascadia Mono", Consolas, "SFMono-Regular", "Microsoft YaHei UI", monospace';
const slots = new Map(atlas.files.map((name, i) => [name, i]));
const baseIcons: Record<string, number> = atlas.base;
let image: Promise<HTMLImageElement | null> | undefined;

export interface UnitIconRect {
  columns: number;
  width: number;
  height: number;
  sx: number;
  sy: number;
}

/** 解析单位在 caption-icons 图集中的裁剪矩形（供击毁报幕与右侧 AC7 单位观测窗复用）。 */
export function resolveUnitIcon(unit: Pick<SceneUnit, "unit" | "thumbnail">): UnitIconRect | null {
  const slot = slots.get(unit.thumbnail ?? "") ?? baseIcons[unit.unit];
  if (slot === undefined) return null;
  const { columns, width, height } = atlas;
  return {
    columns,
    width,
    height,
    sx: (slot % columns) * width,
    sy: Math.floor(slot / columns) * height,
  };
}

export function loadCaptionIcons() {
  return image ??= (async () => {
    const img = new Image();
    img.src = atlasUrl;
    try { await img.decode(); return img; } catch { return null; }
  })();
}

export function activeKills(scene: ReplayScene, time: number, limit: number) {
  const end = lowerBound(scene.deaths, time, d => d[0]);
  let last = end;
  while (last < scene.deaths.length && scene.deaths[last][0] === time) last++;
  const rows = [];
  for (let i = last - 1; i >= 0 && rows.length < limit; i--) {
    const [at, source, target] = scene.deaths[i];
    if (time - at >= lifetime) break;
    const victim = scene.byId.get(target);
    if (victim) rows.push({ at, killer: scene.byId.get(source), victim });
  }
  return rows.reverse();
}

type FeedLayout = { rows: ReturnType<typeof activeKills>; width: number; height: number; scale: number };
function fitted(ctx: CanvasRenderingContext2D, text: string, width: number) {
  if (ctx.measureText(text).width <= width) return text;
  let end = text.length;
  while (end && ctx.measureText(text.slice(0, end) + "…").width > width) end--;
  return end ? text.slice(0, end) + "…" : "";
}

export class KillFeed {
  sizePercent = 50;
  opacityPercent = 100;
  private icons: HTMLImageElement | null = null;
  async ready() { this.icons = await loadCaptionIcons(); }

  layout(scene: ReplayScene, time: number, w: number, h: number): FeedLayout {
    const available = Math.max(1, w - 36);
    const baseWidth = Math.min(396, available);
    // On a narrow viewport, keep enough room for both icons and costs before enlarging the text.
    const scale = Math.min(this.sizePercent / 50, available / Math.min(232, baseWidth));
    const width = Math.min(available, baseWidth * scale);
    const step = (rowHeight + gap) * scale;
    if (!step || !this.opacityPercent) return { rows: [], width, height: 0, scale };
    const capacity = Math.max(1, Math.min(8, Math.floor((h * 0.46 - headerHeight * scale) / step)));
    const rows = activeKills(scene, time, capacity);
    const height = rows.length ? headerHeight * scale + rows.length * step + 2 * scale : 0;
    return { rows, width, height, scale };
  }

  render(canvas: HTMLCanvasElement, layout: FeedLayout, time: number, pixelRatio: number,
         styles: Map<number, PlayerStyle>, theme: ReplayTheme, hud: HudStyle, reduceMotion: boolean) {
    const { rows, scale } = layout;
    // 无边框 AC7 微遥测表风格（对标 themes/ac7briefing 右下 .telemetry-table）：
    // 顶部/底部细冰青横线 + 表头列标 + 悬浮无底框等宽文本行，名称取玩家阵营色
    const font = monoFont;
    if (!rows.length) return;
    const pixelsWide = Math.max(1, Math.round(layout.width * pixelRatio));
    const pixelsHigh = Math.max(1, Math.round(layout.height * pixelRatio));
    if (canvas.width !== pixelsWide) canvas.width = pixelsWide;
    if (canvas.height !== pixelsHigh) canvas.height = pixelsHigh;
    const ctx = canvas.getContext("2d")!;
    ctx.resetTransform();
    ctx.clearRect(0, 0, pixelsWide, pixelsHigh);
    const width = layout.width / scale;
    const logicalHeight = headerHeight + rows.length * (rowHeight + gap) + 2;
    let bottom = logicalHeight - 2;
    ctx.setTransform(pixelsWide / width, 0, 0, pixelsHigh / logicalHeight, 0, 0);

    const stamp = width >= 340 ? 38 : 0;
    const middle = 14;
    const sideWidth = (width - stamp - middle - 4) / 2;
    const right = stamp + sideWidth + middle;
    const iconWidth = width >= 290 ? 28 : 22;
    const iconHeight = iconWidth * atlas.height / atlas.width;

    ctx.save();
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";

    // 表头横线与列标（复刻 .tel-head：上 0.56 亮青线 + 下 0.24 细线）
    ctx.fillStyle = "rgba(196, 234, 255, 0.58)";
    ctx.fillRect(0, 0.5, width, 1);
    ctx.fillStyle = "rgba(196, 234, 255, 0.24)";
    ctx.fillRect(0, headerHeight - 1.5, width, 0.75);

    ctx.shadowColor = "rgba(2, 6, 14, 0.92)";
    ctx.shadowBlur = 4;
    ctx.font = `600 8px ${font}`;
    ctx.fillStyle = "rgba(220, 244, 255, 0.92)";
    const headY = headerHeight / 2;
    if (stamp) ctx.fillText("TIME", 2, headY);
    ctx.fillText("KILLER", stamp + 2, headY);
    ctx.fillText("TARGET", right + 2, headY);
    const ptsHead = "PTS";
    ctx.fillText(ptsHead, width - 5 - ctx.measureText(ptsHead).width, headY);

    const side = (unit: SceneUnit, x: number, y: number) => {
      const centerY = y + rowHeight / 2;
      const slot = slots.get(unit.thumbnail ?? "") ?? baseIcons[unit.unit];
      if (this.icons && slot !== undefined) {
        const { columns, width: sw, height: sh } = atlas;
        ctx.save();
        ctx.globalAlpha *= 0.9;
        ctx.drawImage(this.icons, slot % columns * sw, Math.floor(slot / columns) * sh, sw, sh,
          x + 2, centerY - iconHeight / 2, iconWidth, iconHeight);
        ctx.restore();
      } else {
        ctx.fillStyle = "rgba(196, 230, 250, 0.75)";
        ctx.font = `11px ${font}`;
        ctx.fillText("◇", x + 5, centerY);
      }
      const points = unit.cost != null ? `${unit.cost}P` : "—";
      ctx.font = `500 8.5px ${font}`;
      const pointsX = x + sideWidth - 4 - ctx.measureText(points).width;
      ctx.fillStyle = "rgba(196, 230, 250, 0.78)";
      ctx.fillText(points, pointsX, centerY);
      const nameX = x + iconWidth + 5;
      ctx.font = `600 9.5px ${font}`;
      ctx.fillStyle = styles.get(unit.player)?.color ?? theme.players.neutral;
      ctx.fillText(fitted(ctx, unit.name.toUpperCase(), pointsX - nameX - 4), nameX, centerY);
    };

    for (let i = rows.length - 1; i >= 0; i--) {
      const { at, killer, victim } = rows[i];
      const age = time - at;
      const enter = 1 - (1 - Math.min(1, age / 0.32)) ** 3;
      const leave = Math.min(1, (lifetime - age) / 0.5);
      const continued = !!killer && i > 0 && rows[i - 1].killer?.id === killer.id;
      const top = bottom - rowHeight;
      ctx.save();
      ctx.globalAlpha *= enter * leave;
      ctx.translate(reduceMotion ? 0 : (1 - enter + (1 - leave) ** 2) * 20, 0);

      // 极轻透细底纹与底分隔线（无黑卡片框，兼顾全息通透感与亮背景可读性）
      const start = continued ? right : 0;
      ctx.save();
      ctx.shadowBlur = 0;
      ctx.fillStyle = "rgba(2, 8, 18, 0.28)";
      ctx.fillRect(start, top, width - start, rowHeight);
      ctx.fillStyle = "rgba(154, 214, 246, 0.12)";
      ctx.fillRect(start, top + rowHeight - 0.5, width - start, 0.5);
      ctx.fillStyle = styles.get(victim.player)?.color ?? theme.players.neutral;
      ctx.globalAlpha *= 0.88;
      ctx.fillRect(width - 1.5, top + 3, 1.5, rowHeight - 6);
      ctx.restore();

      ctx.shadowColor = "rgba(2, 6, 14, 0.95)";
      ctx.shadowBlur = 5;
      if (!continued) {
        const baseline = top + rowHeight / 2;
        if (stamp) {
          ctx.font = `500 8.5px ${font}`;
          ctx.fillStyle = "rgba(176, 218, 244, 0.82)";
          ctx.fillText(clock(at), 2, baseline);
        }
        if (killer) side(killer, stamp, top);
        else {
          ctx.fillStyle = hud.soft;
          ctx.font = `500 9px ${font}`;
          ctx.fillText(fitted(ctx, t("击毁者未知"), sideWidth - 8), stamp + 2, baseline);
        }
        ctx.font = `600 11px ${font}`;
        ctx.fillStyle = "rgba(182, 228, 252, 0.72)";
        ctx.fillText("›", right - 9, baseline);
      }
      side(victim, right, top);
      ctx.restore();
      bottom -= (rowHeight + gap) * (reduceMotion ? 1 : enter);
    }

    // 底部收口细青线
    ctx.shadowBlur = 0;
    ctx.fillStyle = "rgba(196, 234, 255, 0.30)";
    ctx.fillRect(0, logicalHeight - 1, width, 0.75);
    ctx.restore();
  }
}
