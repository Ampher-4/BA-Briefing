// 离线生成 BA-Briefing 静态单位军械与本地化分片库（public/arsenal/units/<unitId>.json）。
// 用法：node scripts/export-unit-arsenal.mjs [--game <broken_arrow目录>]
// - 从本机游戏目录的 localization_assets_all_*.bundle 提取官方简中（chi）与英文（eng）词条；
// - 低频限速拉取并缓存单位关系图谱到 .local/arsenal-cache/，离线编译为纯静态分片，前端运行期零第三方请求。

import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { openSync, readSync, closeSync, existsSync } from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const DEFAULT_GAME_DIR = "R:\\SteamLibrary\\steamapps\\common\\broken_arrow";
const CACHE_DIR = path.join(ROOT, ".local", "arsenal-cache");
const OUT_DIR = path.join(ROOT, "public", "arsenal");
const UNITS_OUT_DIR = path.join(OUT_DIR, "units");

function parseArgs(argv) {
  let gameDir = DEFAULT_GAME_DIR;
  let concurrency = 2;
  let delayMs = 120;
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--game" && argv[i + 1]) gameDir = argv[++i];
    else if (argv[i] === "--concurrency" && argv[i + 1]) concurrency = Math.max(1, Number(argv[++i]) || 2);
    else if (argv[i] === "--delay" && argv[i + 1]) delayMs = Math.max(0, Number(argv[++i]) || 120);
  }
  return { gameDir, concurrency, delayMs };
}

// ---------------------------------------------------------------- Pure-JS UnityFS LZ4 解压

function lz4Decode(src, outLen) {
  const dst = Buffer.alloc(outLen);
  let s = 0;
  let d = 0;
  while (s < src.length && d < outLen) {
    const token = src[s++];
    let lit = token >> 4;
    if (lit === 15) {
      let b;
      do {
        b = src[s++];
        lit += b;
      } while (b === 255);
    }
    src.copy(dst, d, s, s + lit);
    s += lit;
    d += lit;
    if (s >= src.length || d >= outLen) break;
    const off = src[s] | (src[s + 1] << 8);
    s += 2;
    let match = (token & 15) + 4;
    if ((token & 15) === 15) {
      let b;
      do {
        b = src[s++];
        match += b;
      } while (b === 255);
    }
    for (let i = 0; i < match; i++) {
      dst[d] = dst[d - off];
      d++;
    }
  }
  return dst;
}

function decompressUnityFSBundle(filePath) {
  const fd = openSync(filePath, "r");
  try {
    const head = Buffer.alloc(64 * 1024);
    readSync(fd, head, 0, head.length, 0);
    let p = 0;
    const cstr = () => {
      const e = head.indexOf(0, p);
      const s = head.toString("utf8", p, e);
      p = e + 1;
      return s;
    };
    const sig = cstr();
    if (sig !== "UnityFS") throw new Error(`Unsupported bundle signature: ${sig}`);
    const ver = head.readUInt32BE(p);
    p += 4;
    cstr();
    cstr();
    p += 8; // total size
    const cSize = head.readUInt32BE(p);
    p += 4;
    const uSize = head.readUInt32BE(p);
    p += 4;
    const flags = head.readUInt32BE(p);
    p += 4;
    if (ver >= 7) p = (p + 15) & ~15;

    const dirCompressed = Buffer.alloc(cSize);
    readSync(fd, dirCompressed, 0, cSize, p);
    const dir = (flags & 0x3f) === 0 ? dirCompressed : lz4Decode(dirCompressed, uSize);
    let dataStart = p + cSize;
    if (flags & 0x200) dataStart = (dataStart + 15) & ~15;

    let dp = 16; // 16-byte hash
    const nBlocks = dir.readInt32BE(dp);
    dp += 4;
    const blocks = [];
    let uOff = 0;
    let cOff = dataStart;
    for (let i = 0; i < nBlocks; i++) {
      const bu = dir.readUInt32BE(dp);
      const bc = dir.readUInt32BE(dp + 4);
      const bf = dir.readUInt16BE(dp + 8);
      dp += 10;
      blocks.push({ bu, bc, bf, uOff, cOff });
      uOff += bu;
      cOff += bc;
    }

    const buf = Buffer.alloc(uOff);
    for (const b of blocks) {
      const cb = Buffer.alloc(b.bc);
      readSync(fd, cb, 0, b.bc, b.cOff);
      const ub = (b.bf & 0x3f) === 0 ? cb : lz4Decode(cb, b.bu);
      ub.copy(buf, b.uOff);
    }
    return buf;
  } finally {
    closeSync(fd);
  }
}

async function loadGameLocalization(gameDir) {
  const aaPcDir = path.join(gameDir, "BrokenArrow_Data", "StreamingAssets", "aa", "PC");
  const files = await readdir(aaPcDir);
  const locBundle = files.find(f => /^localization_assets_all_.*\.bundle$/i.test(f));
  if (!locBundle) throw new Error(`localization_assets_all_*.bundle not found in ${aaPcDir}`);

  const raw = decompressUnityFSBundle(path.join(aaPcDir, locBundle));
  const text = raw.toString("utf8");
  const tables = new Map();
  let pos = 0;
  while ((pos = text.indexOf("[\r\n", pos)) >= 0) {
    const end = text.indexOf("\r\n]", pos);
    if (end < 0) break;
    try {
      const arr = JSON.parse(text.slice(pos, end + 3));
      if (Array.isArray(arr) && arr.length > 1000 && typeof arr[0] === "string") {
        tables.set(arr[0], arr);
      }
    } catch {
      /* ignore non-JSON slices */
    }
    pos = end + 3;
  }

  const keys = tables.get("keys");
  const chi = tables.get("chi");
  const eng = tables.get("eng");
  if (!keys || !chi || !eng || keys.length !== chi.length || keys.length !== eng.length) {
    throw new Error(`Invalid localization arrays in ${locBundle}: keys=${keys?.length} chi=${chi?.length} eng=${eng?.length}`);
  }

  const map = new Map();
  for (let i = 1; i < keys.length; i++) {
    const k = String(keys[i] ?? "").trim().toLowerCase();
    if (!k) continue;
    map.set(k, {
      zh: String(chi[i] ?? "").trim(),
      en: String(eng[i] ?? "").trim(),
    });
  }
  console.log(`Loaded ${map.size} official zh/en localization entries from ${locBundle}`);
  return map;
}

function cleanFallbackLabel(raw) {
  return String(raw ?? "")
    .replace(/^Custom_(?:Slot|Option)_/i, "")
    .replace(/_/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function localizeUiKey(locMap, uiName, fallbackName) {
  const key = String(uiName ?? "").trim();
  if (key) {
    const hit = locMap.get(key.toLowerCase());
    if (hit && (hit.zh || hit.en)) {
      return {
        zh: hit.zh || hit.en || cleanFallbackLabel(key),
        en: hit.en || hit.zh || cleanFallbackLabel(key),
      };
    }
    // Literal label (e.g. "2x R-77, 2x R-37") or unmapped Custom_* key
    const cleaned = cleanFallbackLabel(key);
    if (cleaned) return { zh: cleaned, en: cleaned };
  }
  const fb = cleanFallbackLabel(fallbackName);
  return { zh: fb, en: fb };
}

// ---------------------------------------------------------------- RSC 单位图谱提取

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

async function fetchTextWithRetry(url, retries = 1) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
      return await res.text();
    } catch (err) {
      if (attempt === retries) throw err;
      await sleep(500 * (attempt + 1));
    }
  }
  throw new Error(`Failed to fetch ${url}`);
}

function extractUnitGraphFromHtml(html) {
  const chunks = [];
  const regex = /self\.__next_f\.push\(\[1,"((?:\\.|[^"\\])*)"\]\)/g;
  let m;
  while ((m = regex.exec(html)) !== null) {
    try {
      chunks.push(JSON.parse(`"${m[1]}"`));
    } catch {
      /* ignore malformed chunk */
    }
  }
  const full = chunks.join("");
  const lines = full.split("\n");
  for (const line of lines) {
    if (!line.includes('"turretUnits"') && !line.includes('"unitArmors"') && !line.includes('"slots"')) continue;
    const colon = line.indexOf(":");
    if (colon < 0) continue;
    let parsed;
    try {
      parsed = JSON.parse(line.slice(colon + 1));
    } catch {
      continue;
    }
    let found = null;
    const walk = node => {
      if (!node || typeof node !== "object" || found) return;
      if (node.unit && node.graph && typeof node.unit.id === "number" && Array.isArray(node.graph.slots)) {
        found = { unit: node.unit, graph: node.graph };
        return;
      }
      if (Array.isArray(node)) {
        for (const item of node) walk(item);
      } else {
        for (const val of Object.values(node)) walk(val);
      }
    };
    walk(parsed);
    if (found) return found;
  }
  return null;
}

function enrichAndCompact(record, locMap) {
  const { unit, graph } = record;
  const slots = (graph.slots ?? []).map(slot => {
    const loc = localizeUiKey(locMap, slot.ui_name, slot.name);
    return { ...slot, zh: loc.zh, en: loc.en };
  });
  const options = (graph.options ?? []).map(opt => {
    const loc = localizeUiKey(locMap, opt.ui_name, opt.name);
    return { ...opt, zh: loc.zh, en: loc.en };
  });
  return {
    unit,
    graph: {
      slots,
      options,
      armors: graph.armors ?? [],
      mobility: graph.mobility ?? [],
      sensors: graph.sensors ?? [],
      turrets: graph.turrets ?? [],
      turretUnits: graph.turretUnits ?? [],
      turretWeapons: graph.turretWeapons ?? [],
      weapons: graph.weapons ?? [],
      weaponAmmunitions: graph.weaponAmmunitions ?? [],
      ammo: graph.ammo ?? [],
      unitArmors: graph.unitArmors ?? [],
      unitPropulsions: graph.unitPropulsions ?? [],
      sensorUnits: graph.sensorUnits ?? [],
      abilities: graph.abilities ?? [],
      unitAbilities: graph.unitAbilities ?? [],
      squadMembers: graph.squadMembers ?? [],
      squadWeapons: graph.squadWeapons ?? [],
      replacementUnits: graph.replacementUnits ?? [],
    },
  };
}

async function main() {
  const { gameDir, concurrency, delayMs } = parseArgs(process.argv.slice(2));
  const locMap = await loadGameLocalization(gameDir);

  await mkdir(CACHE_DIR, { recursive: true });
  await mkdir(UNITS_OUT_DIR, { recursive: true });

  const sitemapXml = await fetchTextWithRetry("https://brokenarrowstats.com/sitemap.xml", 2);
  const unitUrls = [...new Set([...sitemapXml.matchAll(/https:\/\/brokenarrowstats\.com\/unit\/([a-z0-9-]+-\d+)\//gi)].map(m => ({
    url: m[0],
    slug: m[1],
  })))];
  console.log(`Found ${unitUrls.length} unit pages in sitemap.xml`);

  const primaryRecords = new Map();
  let fetched = 0;
  let cached = 0;
  let failed = [];
  let cursor = 0;

  async function worker() {
    while (cursor < unitUrls.length) {
      const idx = cursor++;
      const { url, slug } = unitUrls[idx];
      const cacheFile = path.join(CACHE_DIR, `${slug}.json`);
      let rawRecord = null;
      if (existsSync(cacheFile)) {
        try {
          rawRecord = JSON.parse(await readFile(cacheFile, "utf8"));
          cached++;
        } catch {
          rawRecord = null;
        }
      }
      if (!rawRecord) {
        try {
          const html = await fetchTextWithRetry(url, 2);
          rawRecord = extractUnitGraphFromHtml(html);
          if (!rawRecord) throw new Error("No unit graph found in RSC payload");
          await writeFile(cacheFile, JSON.stringify(rawRecord));
          fetched++;
        } catch (err) {
          failed.push({ slug, error: err.message });
          continue;
        }
        if (delayMs > 0) await sleep(delayMs);
      }
      primaryRecords.set(rawRecord.unit.id, rawRecord);
      const done = fetched + cached + failed.length;
      if (done % 50 === 0 || done === unitUrls.length) {
        console.log(`Progress: ${done}/${unitUrls.length} (cached=${cached}, fetched=${fetched}, failed=${failed.length})`);
      }
    }
  }

  await Promise.all(Array.from({ length: concurrency }, () => worker()));
  if (failed.length) {
    console.warn(`Failed units (${failed.length}):`, failed.slice(0, 10));
  }

  const emittedIds = new Set();
  const replacementQueue = [];

  for (const [id, rawRecord] of primaryRecords) {
    const enriched = enrichAndCompact(rawRecord, locMap);
    await writeFile(path.join(UNITS_OUT_DIR, `${id}.json`), JSON.stringify(enriched));
    emittedIds.add(id);
    for (const rep of enriched.graph.replacementUnits) {
      if (rep && typeof rep.id === "number" && !primaryRecords.has(rep.id)) {
        replacementQueue.push({ rep, graph: enriched.graph });
      }
    }
  }

  let repCount = 0;
  for (const { rep, graph } of replacementQueue) {
    if (emittedIds.has(rep.id)) continue;
    await writeFile(path.join(UNITS_OUT_DIR, `${rep.id}.json`), JSON.stringify({ unit: rep, graph }));
    emittedIds.add(rep.id);
    repCount++;
  }

  const sortedIds = [...emittedIds].sort((a, b) => a - b);
  await writeFile(
    path.join(OUT_DIR, "manifest.json"),
    JSON.stringify({ version: "1.3.0", unitCount: sortedIds.length, units: sortedIds }, null, 2) + "\n",
  );
  console.log(`Wrote ${primaryRecords.size} primary + ${repCount} replacement = ${sortedIds.length} unit shards to public/arsenal/units/`);

  // 核对 showcase 对局覆盖率
  const showcasePath = path.join(ROOT, "public", "showcase", "10007718.json");
  if (existsSync(showcasePath)) {
    const showcase = JSON.parse(await readFile(showcasePath, "utf8"));
    const showcaseIds = [...new Set(showcase.units.map(u => u.unit))].sort((a, b) => a - b);
    const missing = showcaseIds.filter(id => !emittedIds.has(id));
    console.log(`Showcase coverage: ${showcaseIds.length - missing.length}/${showcaseIds.length} (missing: ${missing.length})`);
    if (missing.length) {
      console.error("Missing showcase unit IDs:", missing);
      process.exitCode = 1;
    }
  }
}

await main();
