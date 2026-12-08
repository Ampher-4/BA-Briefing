// 回放画面的视觉变量：全站唯一采用《皇牌空战 7》战术简报全息主题（ac7Theme）。
// 玩家色按观察者或阵营划分：Alpha 友方冰青蓝系，Bravo 敌方洋红粉红系；目标区采用对应全息高亮色。

import type { ProjectileKind } from "./models";

export interface ReplayTheme {
  id: string;
  label: string;
  /** 画布底色，也是地图边缘渐隐的颜色。 */
  background: string;
  terrain: {
    /** 底图亮度从暗到亮映射到这两色之间。 */
    low: string;
    high: string;
    /** 底图亮度的伽马，越大暗部越多。 */
    gamma: number;
    /** 山体明暗（由三角面法线求得）的强度。 */
    relief: number;
    grid: string;
    gridSpacing: number;
    contour: string;
    contourInterval: number;
    /** 地表分类（有分类图的地图）：林地、道路与跑道、水面、建成区。 */
    forest: string;
    road: string;
    water: string;
    built: string;
    /** 林冠的视差高度（米）：斜视时林地像一层略高于地面的树冠。 */
    canopy: number;
    /** 林冠顶面与侧壁的不透明度：半透明，底图的起伏透得出来。 */
    canopyAlpha: number;
    canopyWallAlpha: number;
  };
  buildings: { side: string; roof: string };
  /** 步兵驻守的建筑：玩家色描边的屏幕宽度与墙面染色比例。 */
  garrison: { outlinePx: number; tint: number };
  objective: { neutral: string; alpha: string; bravo: string };
  players: { self: string; transferred: string; allies: string[]; enemies: string[]; neutral: string };
  unit: {
    /** 全息模型：迎面的填充不透明度、掠射边缘的亮边强度、扫描线深度。 */
    fill: number;
    rim: number;
    scan: number;
    /** 脚下光斑的不透明度。 */
    pad: number;
    /** 完全处在林地里的单位：填充不透明度的基线乘数，以及在它之下缓慢闪烁的幅度。 */
    cover: number;
    coverFlicker: number;
    /** 被击毁、尚未移除的残骸。 */
    wreck: string;
    wreckOpacity: number;
  };
  /** 近期轨迹：按速度分三档的时长（秒），亮芯与柔光的屏幕宽度（像素），亮度增益，单位一端由暗渐亮的长度（模型长边的倍数）。 */
  trail: { groundSeconds: number; airSeconds: number; jetSeconds: number; corePx: number; glowPx: number; gain: number; head: number };
  /** 射弹：弹体统一用 body，弹头或尾焰与尾迹按种类取色。 */
  projectile: { body: string } & Record<ProjectileKind, string>;
  /** 炮弹、航弹、火箭弹的落点圈。 */
  impact: string;
  flash: string;
  pulse: { ring: string; core: string };
  select: { ring: string; hover: string };
  light: { dir: [number, number, number]; ambient: number; diffuse: number; sky: number };
}

/** 《皇牌空战 7》战术简报全息主题（对应 04 实战地图深黑蓝、冰青与洋红粉配色）。 */
export const ac7Theme: ReplayTheme = {
  id: "ac7",
  label: "战术简报",
  background: "#02060e",
  terrain: {
    low: "#040a16",
    high: "#112642",
    gamma: 1.32,
    relief: 0.48,
    grid: "#2c698d",
    gridSpacing: 450,
    contour: "#4588ad",
    contourInterval: 12,
    forest: "#0b3d30",
    road: "#1b3f63",
    water: "#030d20",
    built: "#0c1c31",
    canopy: 11.5,
    canopyAlpha: 0.62,
    canopyWallAlpha: 0.84,
  },
  buildings: { side: "#0d1c2d", roof: "#1f3954" },
  garrison: { outlinePx: 2.2, tint: 0.72 },
  objective: { neutral: "#7fb8d8", alpha: "#4fd2ff", bravo: "#ff4c8e" },
  players: {
    self: "#5ce1ff",
    transferred: "#a5f3fc",
    allies: ["#38bdf8", "#22d3ee", "#60a5fa", "#818cf8", "#34d399"],
    enemies: ["#ff4c8e", "#ff2e6e", "#fb7185", "#e11d74", "#d946ef"],
    neutral: "#dff4ff",
  },
  unit: {
    fill: 0.56,
    rim: 1.08,
    scan: 0.18,
    pad: 0.26,
    cover: 0.86,
    coverFlicker: 0.5,
    wreck: "#8eaec4",
    wreckOpacity: 0.34,
  },
  trail: { groundSeconds: 14, airSeconds: 9, jetSeconds: 4.0, corePx: 1.6, glowPx: 6.5, gain: 1.25, head: 1.6 },
  projectile: {
    body: "#e2f4ff",
    missile: "#9be8ff",
    bomb: "#ff4c8e",
    indirect: "#ffb84d",
    rocket: "#ff6b8b",
    shell: "#e6f7ff",
    bullet: "#7dd3fc",
  },
  impact: "#ff5c98",
  flash: "#bae6fd",
  pulse: { ring: "#ff8dc0", core: "#ff387c" },
  select: { ring: "#8ce2ff", hover: "#dff4ff" },
  light: { dir: [-0.45, 0.82, 0.36], ambient: 0.36, diffuse: 0.62, sky: 0.18 },
};

export const replayThemes = [ac7Theme];

export type PlayerRole = "self" | "ally" | "enemy" | "neutral";
export interface PlayerStyle { role: PlayerRole; color: string; label: string }

export interface RosterPlayer { id: number; team: number | string }

/** 三种身份的称呼。应用里是本机、队友、对手；独立查看器没有“本机”，观察者称为视角。 */
export const playerLabels = { self: "本机", ally: "队友", enemy: "对手" };

/**
 * 按完整名单和稳定的玩家 ID 分配颜色，筛选单位或换时间都不改变某名玩家的颜色。
 * 同队按 ID 排序取色阶；超出色阶数量时循环使用。
 */
export function assignPlayerStyles(theme: ReplayTheme, players: RosterPlayer[], selfId: number | null, labels = playerLabels) {
  const styles = new Map<number, PlayerStyle>();
  const self = players.find(p => p.id === selfId);
  const homeTeam = self?.team ?? players[0]?.team;
  if (self) styles.set(self.id, { role: "self", color: theme.players.self, label: labels.self });
  const sorted = [...players].sort((a, b) => a.id - b.id);
  let ally = 0, enemy = 0;
  for (const p of sorted) {
    if (styles.has(p.id)) continue;
    if (p.team === homeTeam) {
      styles.set(p.id, { role: "ally", color: theme.players.allies[ally++ % theme.players.allies.length], label: labels.ally });
    } else {
      styles.set(p.id, { role: "enemy", color: theme.players.enemies[enemy++ % theme.players.enemies.length], label: labels.enemy });
    }
  }
  return styles;
}
