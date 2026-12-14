// 从 BAX 同步回放渲染器、地图资源和单位表，同时保留网页的触屏操作。
//   node scripts/sync-from-bax.mjs [BAX 仓库目录]
import { execFileSync } from 'node:child_process';
import { cp, mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';

const bax = path.resolve(process.argv[2] ?? '../BAX');
const here = path.resolve(import.meta.dirname, '..');

const from = path.join(bax, 'src/replay'), to = path.join(here, 'src/replay');
const webOnly = new Set([
  'unit-class.ts', 'stage-controls.ts',
  'ac7-atlas.ts', 'ac7-cartography.ts', 'ac7-post.ts', 'baltic-coast.txt',
]);
// Merge files with web-specific controls or localization against their BAX ancestor.
const mergedFiles = [
  'stage.ts', 'viewer.ts', 'viewer.css', 'trail-map.ts', 'trail-map.html', 'trail-map.css',
  'building-ground.ts', 'death-timeline.ts', 'kill-feed.ts', 'maps.ts', 'playback.ts', 'roads.ts',
  'objectives.ts', 'player-palette.ts', 'scene.ts', 'terrain.ts', 'unit-labels.ts', 'video-encoder.ts', 'video-export.ts', 'video-preview.ts',
];
const baseFile = path.join(import.meta.dirname, 'replay-sync-base.txt');
const base = (await readFile(baseFile, 'utf8')).trim();
const git = (...args) => execFileSync('git', args, { cwd: bax, encoding: 'utf8' });
const nextBase = git('rev-parse', 'HEAD').trim();

// Resolve desktop changes before replacing any assets.
// Normalise checkout line endings so a Windows checkout also merges with Git blobs.
const mergedSources = new Map();
const temp = await mkdtemp(path.join(tmpdir(), 'ba-replay-sync-'));
try {
  for (const file of mergedFiles) {
    const ours = (await readFile(path.join(to, file), 'utf8')).replaceAll('\r\n', '\n');
    const theirs = (await readFile(path.join(from, file), 'utf8')).replaceAll('\r\n', '\n');
    const ancestor = git('show', base + ':src/replay/' + file).replaceAll('\r\n', '\n');
    let merged = ours;
    if (ours === ancestor) merged = theirs;
    else if (theirs !== ancestor && theirs !== ours) {
      const files = ['web', 'base', 'bax'].map(name => path.join(temp, name));
      await Promise.all([ours, ancestor, theirs].map((source, i) => writeFile(files[i], source)));
      try { merged = git('merge-file', '-p', ...files); }
      catch (error) { throw new Error('请先合并 src/replay/' + file + ' 与 BAX 自 ' + base + ' 以来的改动。', { cause: error }); }
    }
    mergedSources.set(file, merged);
  }
} finally {
  await rm(temp, { recursive: true, force: true });
}

const incoming = new Set(await readdir(from));
for (const file of await readdir(to)) {
  if (!mergedSources.has(file) && !webOnly.has(file)) await rm(path.join(to, file), { recursive: true });
}
let count = 0;
for (const file of incoming) {
  if (webOnly.has(file)) continue;
  if (mergedSources.has(file)) {
    await writeFile(path.join(to, file), mergedSources.get(file));
    count++;
    continue;
  }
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

// Replay messages travel with the renderer. Web-only messages stay in src/i18n/en.json.
await cp(path.join(bax, 'src/i18n/replay-en.json'), path.join(here, 'src/i18n/replay-en.json'));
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
await writeFile(baseFile, nextBase + '\n');

console.log(`Synced ${count} renderer files, map assets, unit tables and variants from ${bax}.`);
