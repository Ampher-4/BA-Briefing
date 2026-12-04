// 从 BAX 仓库同步回放渲染器、地图资源和单位表。BA-Briefing 的渲染器与 BAX 应用里的是同一份代码，
// 改动先在 BAX 里做、在应用和预览页里验过，再用这个脚本带过来。
//   node scripts/sync-from-bax.mjs [BAX 仓库目录]
import { cp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';

const bax = path.resolve(process.argv[2] ?? '../BAX');
const here = path.resolve(import.meta.dirname, '..');

// 渲染器：src/replay 整个目录。BAX 的兵种类型来自 Rust 生成的绑定，这里换成本仓库的 unit-class.ts
const from = path.join(bax, 'src/replay'), to = path.join(here, 'src/replay');
for (const file of await readdir(to)) if (file !== 'unit-class.ts') await rm(path.join(to, file), { recursive: true });
let count = 0;
for (const file of await readdir(from)) {
  if (!file.endsWith('.ts')) {
    await cp(path.join(from, file), path.join(to, file), { recursive: true });
    count++;
    continue;
  }
  let text = await readFile(path.join(from, file), 'utf8');
  text = text.replaceAll('from "../shared/bindings/UnitClass"', 'from "./unit-class"');
  await writeFile(path.join(to, file), text);
  count++;
}

await cp(path.join(bax, 'src/replay-soundbank'), path.join(here, 'src/replay-soundbank'), { recursive: true });

// 地图资源：BAX 的 tools/replay-maps/pack_maps.py 生成的 public/replay-maps
await rm(path.join(here, 'public/maps'), { recursive: true, force: true });
await cp(path.join(bax, 'public/replay-maps'), path.join(here, 'public/maps'), { recursive: true });
await cp(path.join(bax, 'tools/replay-maps/export_svg.py'), path.join(here, 'scripts/export-map-svg.py'));

// 单位表与弹药表：BAX 的 scripts/import-replay-tables.mjs 由 BA-Units 生成
await cp(path.join(bax, 'crates/bax-engine/src/replay-tables.json'), path.join(here, 'src/import/tables.json'));
await cp(path.join(bax, 'crates/bax-engine/src/replay_scene/status-limits.json'), path.join(here, 'src/import/status-limits.json'));

// 改型目录：BAX 的 scripts/import-unit-variants.mjs 由 BA-Units 生成。保留名称和报幕剪影，去掉配置描述
const variants = JSON.parse(await readFile(path.join(bax, 'crates/bax-engine/src/unit-variants.json'), 'utf8'));
const slim = {
  version: variants.version,
  units: variants.units.map(u => [u.id, u.name, u.thumbnail ?? null]),
  options: variants.options.map(o => [o.id, o.unit, o.mod, o.order, o.replace, o.name ?? null, o.suffix ?? null, o.thumbnail ?? null]),
};
await writeFile(path.join(here, 'src/import/variants.json'), `${JSON.stringify(slim)}\n`);

console.log(`Synced ${count} renderer files, map assets, unit tables and variants from ${bax}.`);
