// 改型名称：按战报给出的选项把基础单位名换成改型名（BMP-3 + 选项 → BMP-3M Epokha）。
// 规则与 BAX 的 crates/bax-engine/src/variants.rs 相同；数据由 scripts/sync-from-bax.mjs 从 BAX 的改型目录精简而来。
// 选项必须属于这个基础单位；未知或版本不匹配时保留基础名称，不补猜默认配置。

import data from "./variants.json";

interface OptionRow { id: number; unit: number; mod: number; order: number; replace: number; name: string | null; suffix: string | null }

const units = new Map<number, string>((data.units as [number, string][]));
const options = new Map<number, OptionRow>(
  (data.options as [number, number, number, number, number, string | null, string | null][])
    .map(([id, unit, mod, order, replace, name, suffix]) => [id, { id, unit, mod, order, replace, name, suffix }]),
);

export function variantName(unit: number, optionIds: readonly number[]): string | null {
  let name = units.get(unit);
  if (name === undefined) return null;
  const chosen = optionIds
    .map(id => options.get(id))
    .filter((o): o is OptionRow => o !== undefined && o.unit === unit)
    .sort((a, b) => a.order - b.order || a.mod - b.mod || a.id - b.id)
    .filter((o, i, list) => i === 0 || list[i - 1].id !== o.id);
  for (const o of chosen) name = units.get(o.replace) ?? name;
  for (const o of chosen) {
    if (o.name) name = o.name;
    else if (o.suffix !== null) name += o.suffix;
  }
  return name;
}
