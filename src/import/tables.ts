// 精简单位表与弹药表：BAX 的 scripts/import-replay-tables.mjs 由 BA-Units 的游戏数据表生成（见 NOTICE.md）。
// 单位行：[编号, Type, Role, CategoryType, InfantrySlots, 英文名]；弹药行：[编号, 弹种, TrajectoryType, 速度, 杀伤半径, 英文名]。

import type { ProjectileKind } from "../replay";
import data from "./tables.json";

export interface UnitRow { type: number; role: number; category: number; slots: number; name: string }
export interface AmmoRow { kind: ProjectileKind; trajectory: number; speed: number; aoe: number; name: string }

export const tablesVersion: string = data.version;

export const unitTable = new Map<number, UnitRow>(
  (data.units as [number, number, number, number, number, string][]).map(([id, type, role, category, slots, name]) => [id, { type, role, category, slots, name }]),
);

export const ammoTable = new Map<number, AmmoRow>(
  (data.ammo as [number, ProjectileKind, number, number, number, string][]).map(([id, kind, trajectory, speed, aoe, name]) => [id, { kind, trajectory, speed, aoe, name }]),
);
