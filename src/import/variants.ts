// 改型名称：按战报给出的选项把基础单位名换成改型名（BMP-3 + 选项 → BMP-3M Epokha）。
// 规则与 BAX 的 crates/bax-engine/src/variants.rs 相同；数据由 scripts/sync-from-bax.mjs 从 BAX 的改型目录精简而来。
// 选项必须属于这个基础单位；未知或版本不匹配时保留基础名称，不补猜默认配置。

import data from "./variants.json";

type UnitRow = [number, string, string | null];
interface OptionRow { id: number; unit: number; mod: number; order: number; replace: number; name: string | null; suffix: string | null; thumbnail: string | null }

const units = new Map((data.units as UnitRow[]).map(([id, name, thumbnail]) => [id, { name, thumbnail }]));
const options = new Map<number, OptionRow>(
  (data.options as [number, number, number, number, number, string | null, string | null, string | null][])
    .map(([id, unit, mod, order, replace, name, suffix, thumbnail]) => [id, { id, unit, mod, order, replace, name, suffix, thumbnail }]),
);

export function unitAppearance(unit: number, optionIds: readonly number[]) {
  let base = units.get(unit);
  if (!base) return null;
  const chosen = optionIds
    .map(id => options.get(id))
    .filter((o): o is OptionRow => o !== undefined && o.unit === unit)
    .sort((a, b) => a.order - b.order || a.mod - b.mod || a.id - b.id)
    .filter((o, i, list) => i === 0 || list[i - 1].id !== o.id);
  for (const o of chosen) base = units.get(o.replace) ?? base;
  let { name, thumbnail } = base;
  for (const o of chosen) {
    if (o.thumbnail) thumbnail = o.thumbnail;
    if (o.name) name = o.name;
    else if (o.suffix !== null) name += o.suffix;
  }
  return { name, thumbnail };
}
