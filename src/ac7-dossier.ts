// 右侧选中单位的改装配置默认展示 + 点击展开式双页战术数值档案（火力总览 / 武器详参）。

import { getLocale, t } from "./i18n";
import { getCachedUnitArsenal, loadUnitArsenal } from "./arsenal/loader";
import { resolveUnitLoadout } from "./arsenal/resolver";
import { ammunitionStock } from "./arsenal/stock";
import type { ResolvedAmmo, ResolvedUnitLoadout, ResolvedWeapon, TargetCapabilities, UnitArsenalFile } from "./arsenal/types";
import type { ReplayViewer } from "./replay";
import { radarStatusAt, type SceneUnit } from "./replay/scene";

type DossierPage = "overview" | "detail";

const TARGET_ICONS: { key: keyof TargetCapabilities; titleZh: string; titleEn: string; svg: string }[] = [
  {
    key: "infantry",
    titleZh: "可打击步兵",
    titleEn: "Targets infantry",
    svg: '<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.35"><circle cx="8" cy="3.8" r="2"/><path d="M4.5 13.5v-3.2c0-1.6 1.5-2.6 3.5-2.6s3.5 1 3.5 2.6v3.2"/></svg>',
  },
  {
    key: "vehicle",
    titleZh: "可打击载具",
    titleEn: "Targets vehicles",
    svg: '<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.35"><path d="M2.5 9.5h11l-1.2-2.8H6l-1.2 1.2H2.5v1.6z"/><path d="M9.5 6.7h4"/><circle cx="4.5" cy="11.5" r="1.2"/><circle cx="8" cy="11.5" r="1.2"/><circle cx="11.5" cy="11.5" r="1.2"/></svg>',
  },
  {
    key: "helicopter",
    titleZh: "可打击低空旋翼",
    titleEn: "Targets helicopters",
    svg: '<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.35"><path d="M2.5 4.2h11M8 4.2v2.4"/><path d="M5.2 6.8h4.8l1.6 1.8v1.4H5.2l-2.5-1.2v-1l2.5-1z"/><path d="M5 12h6.2"/></svg>',
  },
  {
    key: "aircraft",
    titleZh: "可打击高空战机",
    titleEn: "Targets aircraft",
    svg: '<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.35"><path d="M8 2l1.6 4.4 4.4 2.4v1.4l-4.4-1.2-.3 3.2 1.7 1.1v1l-3-.8-3 .8v-1l1.7-1.1-.3-3.2L2 10.2V8.8l4.4-2.4z"/></svg>',
  },
];

function el<K extends keyof HTMLElementTagNameMap>(tag: K, className = "", text = "") {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function fmtNum(v: number) {
  return Number.isInteger(v) ? String(v) : String(Number(v.toFixed(2)));
}

function fmtSecRange(min: number, max: number) {
  if (min <= 0 && max <= 0) return "—";
  return Math.abs(min - max) < 1e-3 ? `${fmtNum(min)} s` : `${fmtNum(min)}–${fmtNum(max)} s`;
}

function fmtDistRange(min: number | null, max: number) {
  return min != null && min > 0 ? `${min}–${max} m` : `${max} m`;
}

function trajectoryLabel(code: number, zh: boolean): string {
  switch (code) {
    case 10: return zh ? "直射弹道" : "Direct shot";
    case 20: return zh ? "曲射炮弹" : "Indirect fire";
    case 30: return zh ? "高抛曲射" : "High-angle arc";
    case 40: return zh ? "低伸曲射" : "Low-angle arc";
    case 50:
    case 60: return zh ? "火箭弹道" : "Rocket";
    case 70:
    case 80: return zh ? "航空炸弹" : "Air-dropped bomb";
    case 90:
    case 100:
    case 110:
    case 120: return zh ? "制导导弹" : "Guided missile";
    default: return zh ? `弹道 #${code}` : `Trajectory #${code}`;
  }
}

function renderTargetIcons(targets: TargetCapabilities, zh: boolean) {
  const wrap = el("span", "dossier-targets");
  for (const item of TARGET_ICONS) {
    const active = targets[item.key];
    const badge = el("span", active ? "dossier-tgt on" : "dossier-tgt");
    badge.innerHTML = item.svg;
    badge.title = zh ? item.titleZh : item.titleEn;
    wrap.append(badge);
  }
  return wrap;
}

function combineWeaponTargets(weapon: ResolvedWeapon): TargetCapabilities {
  const res: TargetCapabilities = { infantry: false, vehicle: false, helicopter: false, aircraft: false };
  for (const r of weapon.rounds) {
    res.infantry ||= r.targets.infantry;
    res.vehicle ||= r.targets.vehicle;
    res.helicopter ||= r.targets.helicopter;
    res.aircraft ||= r.targets.aircraft;
  }
  return res;
}

function primaryRoundOf(weapon: ResolvedWeapon): ResolvedAmmo | undefined {
  return weapon.rounds[0];
}

// 按军械表 Type 分组。每一项包含该组的最大编号和原创单色图标。
const stockGlyphs: [number, string][] = [
  [6, "M1 8h7l3-2h9v1h4v1h7v2H17l-1 4h-4l1-4H9l-2 2H2z M12 4h6v1h-6z"],
  [40, "M1 7h6l2-2h11v2h9v1h3v2H19v2h-5v-2H9l-2 3H2z M12 2h6v2h-6z"],
  [61, "M1 6h5V4h11v1h9v5H15l-2 4H9l1-4H6L1 12z M23 2h2v2h-2z"],
  [64, "M2 7h4V5h17l7 3-7 3H6V9H2z M10 12h4l-1 3H9z"],
  [89, "M1 3l7 3h9l-3-5h4l5 5h4l5 2-5 2h-4l-5 5h-4l3-5H8l-7 3 2-5z"],
  [116, "M2 10h5l3-4h7l2 1h12v2H19v2h-5l3 4h-3l-3-3-3 3H5l3-4H2z"],
  [162, "M1 4l7 2h4l3-2h9l6 2 2 2-2 2-6 2h-9l-3-2H8l-7 2z"],
];

function stockIcon(type: number) {
  const icon = el("span", "stock-icon");
  icon.setAttribute("aria-hidden", "true");
  const path = stockGlyphs.find(([max]) => type <= max)?.[1] ?? "M4 4h24v8H4z";
  icon.innerHTML = `<svg viewBox="0 0 32 16" fill="currentColor"><path d="${path}"/></svg>`;
  return icon;
}

export function mountAc7Dossier(viewer: ReplayViewer, onLayoutChange: () => void) {
  const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

  const rightIntel = $("right-intel");
  const modsWrap = $("unit-mods");
  const modsList = $("unit-mods-list");
  const stock = $("unit-stock");
  const stockGrid = $("unit-stock-grid");
  const toggleBtn = $<HTMLButtonElement>("unit-dossier-toggle");
  const dossierPane = $("unit-dossier");
  const tabOverview = $<HTMLButtonElement>("dossier-tab-overview");
  const tabDetail = $<HTMLButtonElement>("dossier-tab-detail");
  const coreStatsEl = $("dossier-core-stats");
  const pageOverviewEl = $("dossier-page-overview");
  const pageDetailEl = $("dossier-page-detail");

  let lastUnit: SceneUnit | undefined;
  let stockCells: Array<{ value: HTMLElement; at: (time: number) => number | null }> = [];
  let dossierOpen = false;
  let activePage: DossierPage = "overview";
  let selectedWeaponIdx = 0;
  let lastRenderKey = "";
  let currentLoadout: ResolvedUnitLoadout | null = null;
  let requestSeq = 0;

  function syncStock() {
    for (const { value, at } of stockCells) {
      const current = at(viewer.time);
      const text = current === null ? "—" : String(current);
      if (value.textContent !== text) {
        value.textContent = text;
        value.classList.toggle("empty", current === 0);
      }
    }
  }

  function renderStock(loadout: ResolvedUnitLoadout | null) {
    stockCells = [];
    stockGrid.replaceChildren();
    stock.hidden = true;
    const scene = viewer.scene;
    if (!scene || !lastUnit || !loadout?.weapons.length) return;
    const rows = ammunitionStock(scene, lastUnit, loadout.weapons);
    const estimated = rows.some(row => row.estimated);
    $("unit-stock-title").textContent = t("弹药余量");
    $("unit-stock-key").textContent = estimated ? t("≈ 估算") : t("剩余 / 初始");
    const note = estimated ? t("旧回放仅记录发射事件，估算未计入补给和减员。") : "";
    stock.title = note;
    for (const row of rows) {
      const { weapon, capacity, shared } = row;
      const cell = el("div", "stock-cell");
      const name = el("strong", "stock-name", weapon.name || `#${weapon.id}`);
      const amount = el("span", "stock-amount");
      const value = el("b");
      if (row.estimated) amount.append("≈");
      amount.append(value, el("small", "", ` / ${capacity || "—"}`));
      if (shared) amount.append(el("small", "stock-shared", t("共享库存")));
      cell.title = [name.textContent, ...weapon.rounds.map(r => r.name), note].filter(Boolean).join("\n");
      cell.append(stockIcon(weapon.type), name, amount);
      stockGrid.append(cell);
      stockCells.push({ value, at: row.at });
    }
    stock.hidden = false;
    syncStock();
  }

  function applyVisibility() {
    rightIntel.dataset.dossier = dossierOpen ? "open" : "closed";
    dossierPane.hidden = !dossierOpen;
    toggleBtn.setAttribute("aria-expanded", String(dossierOpen));
    toggleBtn.textContent = t(dossierOpen ? "收起具体信息" : "查询单位具体信息");
    tabOverview.setAttribute("aria-selected", String(activePage === "overview"));
    tabDetail.setAttribute("aria-selected", String(activePage === "detail"));
    tabOverview.classList.toggle("active", activePage === "overview");
    tabDetail.classList.toggle("active", activePage === "detail");
    pageOverviewEl.hidden = activePage !== "overview";
    pageDetailEl.hidden = activePage !== "detail";
  }

  function renderCustomizations(loadout: ResolvedUnitLoadout | null, loading: boolean) {
    modsList.replaceChildren();
    if (loading) {
      modsList.append(el("span", "intel-mods-empty", t("正在读取改装…")));
      return;
    }
    if (!loadout) {
      modsList.append(el("span", "intel-mods-empty", t("暂无军械数据")));
      return;
    }
    if (!loadout.customizations.length) {
      modsList.append(el("span", "intel-mods-empty", t("标准原厂配置")));
      return;
    }
    for (const c of loadout.customizations) {
      const row = el("div", c.isDefault ? "intel-mod-row" : "intel-mod-row upgraded");
      const slot = el("span", "intel-mod-slot", c.slotName);
      const val = el("strong", "intel-mod-val", c.optionName);
      row.append(slot, val);
      if (c.cost > 0) {
        row.append(el("span", "intel-mod-cost", `+${c.cost}`));
      }
      modsList.append(row);
    }
  }

  function renderCoreStats(loadout: ResolvedUnitLoadout, radarOn: boolean) {
    const zh = getLocale() === "zh-CN";
    const s = loadout.stats;
    coreStatsEl.replaceChildren();

    const grid = el("div", "dossier-stat-grid");
    const addStat = (label: string, value: string, sub = "") => {
      const card = el("div", "dossier-stat");
      card.append(el("span", "dossier-stat-label", label));
      const strong = el("strong", "dossier-stat-val", value);
      if (sub) strong.title = sub;
      card.append(strong);
      if (sub) card.append(el("small", "dossier-stat-sub", sub));
      grid.append(card);
    };

    addStat(t("生命"), s.maxHealth != null ? String(s.maxHealth) : "—");
    if (s.armor?.kind === "infantry") {
      addStat(t("护甲"), String(s.armor.scalar));
    } else if (s.armor?.kind === "directional") {
      addStat(t("前甲 KE/HEAT"), `${s.armor.kin[0]} / ${s.armor.heat[0]}`);
    } else {
      addStat(t("护甲"), "0");
    }

    if (s.soldiers > 0) {
      addStat(t("编制"), zh ? `${s.soldiers} 人` : `${s.soldiers}`);
    } else if (s.seats > 0) {
      addStat(t("载员"), zh ? `${s.seats} 座` : `${s.seats}`);
    } else {
      addStat(t("造价"), `${s.totalCost} PTS`);
    }

    addStat(t("隐蔽"), s.stealth != null ? fmtNum(s.stealth) : "—");

    const optGround = s.opticsGround != null ? `${s.opticsGround}m` : "—";
    const effHighOpt = radarOn && s.opticsHighAirRadar != null ? s.opticsHighAirRadar : s.opticsHighAir;
    const optAirSub = effHighOpt != null
      ? (zh ? `对空 ${effHighOpt}m${radarOn && s.hasRadar ? " (雷达)" : ""}` : `Air ${effHighOpt}m${radarOn && s.hasRadar ? " (R)" : ""}`)
      : "";
    addStat(t("侦察视野"), optGround, optAirSub);

    if (s.cruiseSpeed != null) {
      addStat(t("速度"), `${s.cruiseSpeed} km/h`, s.afterburnerSpeed ? `AB ${s.afterburnerSpeed}` : "");
    } else if (s.roadSpeed != null) {
      const sub = s.offRoadSpeed && s.offRoadSpeed !== s.roadSpeed
        ? (zh ? `越野 ${s.offRoadSpeed}` : `Off ${s.offRoadSpeed}`)
        : "";
      addStat(t("速度"), `${s.roadSpeed} km/h`, sub);
    } else {
      addStat(t("速度"), "—");
    }

    if (s.weightKg != null) {
      const wt = s.weightKg >= 1000 ? `${(s.weightKg / 1000).toFixed(1)} t` : `${s.weightKg} kg`;
      addStat(t("重量"), wt, s.liftKg > 0 ? (zh ? `吊运 ${(s.liftKg / 1000).toFixed(1)}t` : `Lift ${(s.liftKg / 1000).toFixed(1)}t`) : "");
    } else if (s.soldiers > 0) {
      addStat(t("造价"), `${s.totalCost} PTS`);
    }

    coreStatsEl.append(grid);

    // 载具四向装甲明细表（前 / 侧 / 后 / 顶）
    if (s.armor?.kind === "directional") {
      const armorBox = el("div", "dossier-armor-box");
      const dirs = zh ? ["前", "侧", "后", "顶"] : ["F", "S", "R", "T"];
      const head = el("div", "dossier-armor-row dossier-armor-head");
      head.append(el("span", "", t("方向装甲")), ...dirs.map(d => el("span", "", d)));
      const kinRow = el("div", "dossier-armor-row kin");
      kinRow.append(el("span", "", "KE"), ...s.armor.kin.map(v => el("strong", "", String(v))));
      const heatRow = el("div", "dossier-armor-row heat");
      heatRow.append(el("span", "", "HEAT"), ...s.armor.heat.map(v => el("strong", "", String(v))));
      armorBox.append(head, kinRow, heatRow);
      coreStatsEl.append(armorBox);
    }

    // 能力与机动特性标签
    const chips: string[] = s.abilities.map(a => a.detail ? `${a.label} (${a.detail})` : a.label);
    if (s.amphibious) chips.push(t("两栖"));
    if (s.airDroppable) chips.push(t("可空投"));
    if (chips.length) {
      const chipWrap = el("div", "dossier-abilities");
      for (const text of chips) chipWrap.append(el("span", "dossier-ability-chip", text));
      coreStatsEl.append(chipWrap);
    }
  }

  function renderOverviewPage(loadout: ResolvedUnitLoadout, radarOn: boolean) {
    const zh = getLocale() === "zh-CN";
    pageOverviewEl.replaceChildren();
    if (!loadout.weapons.length) {
      pageOverviewEl.append(el("p", "dossier-empty", t("该单位未装备进攻性武器。")));
      return;
    }

    const head = el("div", "dossier-ov-head");
    head.append(
      el("span", "", t("武器与射程")),
      el("span", "num", t("穿深")),
      el("span", "num", t("伤害")),
      el("span", "tgt", t("目标")),
    );
    pageOverviewEl.append(head);

    loadout.weapons.forEach((w, idx) => {
      const row = el("button", "dossier-ov-row");
      row.type = "button";
      row.title = t("点击查看该武器详细参数");
      row.onclick = () => {
        selectedWeaponIdx = idx;
        activePage = "detail";
        applyVisibility();
        renderDetailPage(loadout, radarOn);
      };

      const infoCol = el("div", "dossier-ov-info");
      const nameLine = el("div", "dossier-ov-title");
      nameLine.append(el("strong", "", w.name));
      if (w.count > 1) nameLine.append(el("span", "dossier-qty-badge", `×${w.count}`));
      if (w.canShootOnTheMove) nameLine.append(el("span", "dossier-flag", zh ? "行进射" : "MOVE"));
      if (w.isRadarDependent) nameLine.append(el("span", "dossier-flag radar", zh ? "雷达" : "RADAR"));
      infoCol.append(nameLine);

      const metaLine = el("div", "dossier-ov-meta");
      const maxG = Math.max(0, ...w.rounds.map(r => r.groundRange ?? 0));
      const maxLA = Math.max(0, ...w.rounds.map(r => (radarOn && w.isRadarDependent ? (r.lowAirRangeWithRadar ?? r.lowAirRange) : r.lowAirRange) ?? 0));
      const maxHA = Math.max(0, ...w.rounds.map(r => (radarOn && w.isRadarDependent ? (r.highAirRangeWithRadar ?? r.highAirRange) : r.highAirRange) ?? 0));

      if (maxG > 0) metaLine.append(el("span", "dossier-range-pill ground", `${maxG}m`));
      if (maxLA > 0 && (maxG === 0 || maxLA !== maxG || w.isRadarDependent)) {
        metaLine.append(el("span", "dossier-range-pill air", `${zh ? "低空" : "Low"} ${maxLA}m`));
      }
      if (maxHA > 0) {
        metaLine.append(el("span", "dossier-range-pill high-air", `${zh ? "高空" : "High"} ${maxHA}m`));
      }
      const primary = primaryRoundOf(w);
      if (primary && primary.quantity > 0) {
        metaLine.append(el("span", "dossier-ammo-pill", `×${primary.quantity}`));
      }
      if (w.rounds.length > 1) {
        metaLine.append(el("span", "dossier-ammo-more", zh ? `${w.rounds.length} 弹种` : `${w.rounds.length} rounds`));
      }
      infoCol.append(metaLine);

      const penVal = primary ? primary.penMax : 0;
      const penEl = el(
        "span",
        `dossier-ov-num ${primary?.armorTargeted === "explosive" ? "heat" : "kin"}`,
        penVal > 0 ? String(penVal) : "—",
      );
      const dmgEl = el("span", "dossier-ov-num", primary ? fmtNum(primary.damage) : "—");
      const tgtEl = renderTargetIcons(combineWeaponTargets(w), zh);

      row.append(infoCol, penEl, dmgEl, tgtEl);
      pageOverviewEl.append(row);
    });
  }

  function renderDetailPage(loadout: ResolvedUnitLoadout, radarOn: boolean) {
    const zh = getLocale() === "zh-CN";
    pageDetailEl.replaceChildren();
    if (!loadout.weapons.length) {
      pageDetailEl.append(el("p", "dossier-empty", t("该单位未装备进攻性武器。")));
      return;
    }
    if (selectedWeaponIdx >= loadout.weapons.length) selectedWeaponIdx = 0;

    const layout = el("div", "dossier-detail-layout");
    const rail = el("div", "dossier-weapon-rail");
    rail.setAttribute("role", "tablist");
    loadout.weapons.forEach((w, idx) => {
      const btn = el("button", idx === selectedWeaponIdx ? "dossier-weapon-tab active" : "dossier-weapon-tab");
      btn.type = "button";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(idx === selectedWeaponIdx));
      btn.append(el("span", "dossier-wt-name", w.name));
      if (w.count > 1) btn.append(el("span", "dossier-wt-count", `×${w.count}`));
      btn.onclick = () => {
        selectedWeaponIdx = idx;
        renderDetailPage(loadout, radarOn);
      };
      rail.append(btn);
    });

    const w = loadout.weapons[selectedWeaponIdx];
    const body = el("div", "dossier-weapon-body");

    const wHead = el("div", "dossier-wb-head");
    wHead.append(el("strong", "", w.name));
    if (w.count > 1) wHead.append(el("span", "dossier-qty-badge", `×${w.count}`));
    body.append(wHead);

    const wSpecs = el("dl", "dossier-kv");
    const addKv = (dl: HTMLDListElement, k: string, v: string, cls = "") => {
      dl.append(el("dt", "", k), el("dd", cls, v));
    };
    addKv(wSpecs, t("瞄准时间"), fmtSecRange(w.aimTimeMin, w.aimTimeMax));
    addKv(wSpecs, t("装填时间"), fmtSecRange(w.reloadTimeMin, w.reloadTimeMax));
    if (w.magazineSize > 0) {
      const burst = w.shotsPerBurstMax > 1 ? ` (${w.shotsPerBurstMin}–${w.shotsPerBurstMax})` : "";
      addKv(wSpecs, t("弹匣 / 连发"), `${w.magazineSize}${burst}`);
    }
    addKv(wSpecs, t("行进间射击"), t(w.canShootOnTheMove ? "支持" : "需静止"));
    if (w.isRadarDependent) {
      addKv(wSpecs, t("雷达测距增益"), radarOn ? t("雷达开启") : t("雷达关闭"));
    }
    body.append(wSpecs);

    // 逐弹种详参卡片
    for (const r of w.rounds) {
      const card = el("div", "dossier-ammo-card");
      const rHead = el("div", "dossier-ammo-head");
      rHead.append(
        el("strong", "", r.name),
        r.quantity > 0 ? el("span", "dossier-ammo-pill", `×${r.quantity}`) : el("span"),
        renderTargetIcons(r.targets, zh),
      );
      card.append(rHead);

      const kv = el("dl", "dossier-kv");
      addKv(kv, t("弹道类型"), trajectoryLabel(r.trajectoryType, zh));
      if (r.groundRange != null) {
        addKv(kv, t("对地射程"), fmtDistRange(r.minRange, r.groundRange));
      }
      if (r.lowAirRange != null) {
        const radarSuffix = r.lowAirRangeWithRadar != null
          ? ` (${zh ? "开雷达" : "w/ radar"} ${r.lowAirRangeWithRadar} m)`
          : "";
        addKv(kv, t("低空射程"), `${fmtDistRange(r.minRange, r.lowAirRange)}${radarSuffix}`);
      }
      if (r.highAirRange != null) {
        const radarSuffix = r.highAirRangeWithRadar != null
          ? ` (${zh ? "开雷达" : "w/ radar"} ${r.highAirRangeWithRadar} m)`
          : "";
        addKv(kv, t("高空射程"), `${fmtDistRange(r.minRange, r.highAirRange)}${radarSuffix}`);
      }
      addKv(kv, t("单发伤害"), fmtNum(r.damage));
      if (r.aoeRadius != null) {
        addKv(kv, t("杀伤半径"), `${fmtNum(r.aoeRadius)} m`);
      }
      const penText = r.penMin === r.penMax ? `${r.penMax} mm` : `${r.penMin}–${r.penMax} mm`;
      const dmgKind = r.armorTargeted === "explosive"
        ? (zh ? "化学能 / 爆破" : "HEAT / Explosive")
        : (zh ? "动能穿甲" : "Kinetic AP");
      addKv(kv, t("穿甲深度"), `${penText} · ${dmgKind}`, r.armorTargeted === "explosive" ? "heat" : "kin");

      if (r.dispersionV != null || r.dispersionH != null) {
        addKv(kv, t("弹着散布"), `V: ${fmtNum(r.dispersionV ?? 0)}m / H: ${fmtNum(r.dispersionH ?? 0)}m`);
      }
      const speed = r.maxSpeed > 0 ? r.maxSpeed : r.muzzleVelocity;
      if (speed > 0) {
        addKv(kv, t("弹药速度"), `${Math.round(speed)} m/s`);
      }
      if (r.supplyCost > 0) {
        addKv(kv, t("补给消耗"), `${fmtNum(r.supplyCost)} kg`);
      }
      addKv(kv, t("可被 APS 拦截"), r.canBeIntercepted ? "+" : "−", r.canBeIntercepted ? "warn" : "");
      if (r.laserGuided || r.topAttack) {
        const traits = [
          r.laserGuided ? t("激光制导") : "",
          r.topAttack ? t("攻顶弹道") : "",
        ].filter(Boolean).join(" · ");
        addKv(kv, t("制导特性"), traits);
      }

      card.append(kv);
      body.append(card);
    }

    layout.append(rail, body);
    pageDetailEl.append(layout);
  }

  function renderResolved(file: UnitArsenalFile | null, optionIds: readonly number[], radarOn: boolean) {
    const locale = getLocale();
    currentLoadout = file ? resolveUnitLoadout(file, optionIds, locale) : null;
    renderCustomizations(currentLoadout, false);
    renderStock(currentLoadout);
    toggleBtn.disabled = !currentLoadout;

    if (dossierOpen && currentLoadout) {
      renderCoreStats(currentLoadout, radarOn);
      renderOverviewPage(currentLoadout, radarOn);
      renderDetailPage(currentLoadout, radarOn);
    }
    applyVisibility();
    onLayoutChange();
  }

  function sync() {
    const selectedId = viewer.selected;
    const sceneUnit = selectedId === null ? undefined : viewer.scene?.byId.get(selectedId);

    if (sceneUnit !== lastUnit) {
      lastUnit = sceneUnit;
      requestSeq++;
      renderStock(null);
      // 切换或取消选中单位时严格收起具体数值面板，默认只展示改装信息
      dossierOpen = false;
      activePage = "overview";
      selectedWeaponIdx = 0;
      lastRenderKey = "";
      currentLoadout = null;
    }

    if (!sceneUnit) {
      modsWrap.hidden = true;
      toggleBtn.hidden = true;
      dossierOpen = false;
      applyVisibility();
      return;
    }

    modsWrap.hidden = false;
    toggleBtn.hidden = false;

    const locale = getLocale();
    const radarOn = radarStatusAt(sceneUnit, viewer.time) === "on";
    const optKey = (sceneUnit.options ?? []).join(",");
    const renderKey = `${sceneUnit.id}|${sceneUnit.unit}|${optKey}|${locale}|${radarOn}|${dossierOpen}`;
    if (renderKey === lastRenderKey) {
      syncStock();
      applyVisibility();
      return;
    }

    const cached = getCachedUnitArsenal(sceneUnit.unit);
    if (cached !== undefined) {
      lastRenderKey = renderKey;
      renderResolved(cached, sceneUnit.options ?? [], radarOn);
      return;
    }

    // 首次命中该型号：惰性请求本地静态分片 JSON
    lastRenderKey = renderKey;
    renderCustomizations(null, true);
    toggleBtn.disabled = true;
    applyVisibility();
    const seq = ++requestSeq;
    const currentId = sceneUnit.id;
    const unitId = sceneUnit.unit;
    const options = sceneUnit.options ?? [];
    void loadUnitArsenal(unitId).then(file => {
      if (seq !== requestSeq || viewer.selected !== currentId) return;
      const latestUnit = viewer.scene?.byId.get(currentId);
      const latestRadar = latestUnit ? radarStatusAt(latestUnit, viewer.time) === "on" : false;
      lastRenderKey = `${currentId}|${unitId}|${options.join(",")}|${getLocale()}|${latestRadar}|${dossierOpen}`;
      renderResolved(file, options, latestRadar);
    });
  }

  toggleBtn.onclick = () => {
    if (!currentLoadout) return;
    dossierOpen = !dossierOpen;
    if (dossierOpen) activePage = "overview";
    lastRenderKey = "";
    sync();
    onLayoutChange();
  };

  tabOverview.onclick = () => {
    if (activePage === "overview") return;
    activePage = "overview";
    applyVisibility();
  };

  tabDetail.onclick = () => {
    if (activePage === "detail") return;
    activePage = "detail";
    applyVisibility();
  };

  applyVisibility();
  return {
    sync,
    syncStock,
    isOpen: () => dossierOpen,
    syncLabels() {
      lastRenderKey = "";
      sync();
    },
  };
}
