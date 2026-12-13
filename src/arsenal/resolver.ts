// 根据单位军械图谱、回放携带的 options 数组与当前时刻雷达状态，解析改装、属性、武器弹药及射程圈。

import type { Locale } from "../i18n";
import type { RadarLiveState } from "../replay/scene";
import type {
  RangeRingKind,
  RawAbility,
  RawAmmo,
  RawOption,
  RawSlot,
  RawTurret,
  RawUnit,
  ResolvedAbility,
  ResolvedAmmo,
  ResolvedArmor,
  ResolvedCustomization,
  ResolvedUnitLoadout,
  ResolvedUnitStats,
  ResolvedWeapon,
  TargetCapabilities,
  UnitArsenalFile,
  WeaponRangeRing,
} from "./types";

const RANGE_MULTIPLIER = 2;
const MIN_RANGE_RING_THRESHOLD_M = 50;

function toDisplayRange(raw: number | null | undefined): number | null {
  return raw != null && raw > 0 ? Math.round(raw * RANGE_MULTIPLIER) : null;
}

function toDisplayScalar(raw: number | null | undefined): number | null {
  return raw != null && raw > 0 ? Math.round(raw * RANGE_MULTIPLIER * 10) / 10 : null;
}

function toDisplayStealth(raw: number | null | undefined): number | null {
  return raw != null && raw > 0 ? Math.round((1 / raw) * 100) / 100 : null;
}

function pickLocalized(item: { zh?: string; en?: string; name: string }, locale: Locale): string {
  if (locale === "zh-CN") return item.zh || item.en || item.name;
  return item.en || item.zh || item.name;
}

function decodeTargets(raw: RawAmmo): TargetCapabilities {
  const mask = raw.TargetType || 0;
  return {
    infantry: (mask & 2) !== 0,
    vehicle: (mask & (4 | 32)) !== 0,
    helicopter: (mask & (8 | 16)) !== 0 || raw.LowAltRange > 0,
    aircraft: (mask & (128 | 256 | 512 | 1024)) !== 0 || raw.HighAltRange > 0,
  };
}

function formatAbility(ab: RawAbility, locale: Locale): ResolvedAbility[] {
  const zh = locale === "zh-CN";
  const out: ResolvedAbility[] = [];
  if (ab.IsAPS) {
    out.push({
      kind: "aps",
      label: zh ? `主动防御 ×${ab.APSQuantity}` : `APS ×${ab.APSQuantity}`,
      detail: zh ? `冷却 ${ab.APSCooldown}s` : `CD ${ab.APSCooldown}s`,
    });
  }
  if (ab.IsRadar) {
    out.push({
      kind: "radar",
      label: zh ? "防空雷达" : "Radar",
      detail: `${ab.RadarLowAltWeaponRangeModifier}× / ${ab.RadarHighAltWeaponRangeModifier}×`,
    });
  }
  if (ab.IsSmoke && ab.SmokeAmmunitionQuantity > 0) {
    out.push({
      kind: "smoke",
      label: zh ? `烟幕 ×${ab.SmokeAmmunitionQuantity}` : `Smoke ×${ab.SmokeAmmunitionQuantity}`,
      detail: zh ? `冷却 ${ab.SmokeCooldown}s` : `CD ${ab.SmokeCooldown}s`,
    });
  }
  if (ab.IsInfantrySprint) {
    out.push({
      kind: "sprint",
      label: zh ? "疾跑" : "Sprint",
      detail: `${ab.SprintDuration}s / ${ab.SprintCooldown}s`,
    });
  }
  if (ab.IsLaserDesignator) {
    const r = toDisplayRange(ab.LaserMaxRange);
    out.push({
      kind: "laser",
      label: zh ? "激光指示" : "Laser",
      detail: r ? `${r}m` : "",
    });
  }
  if (ab.ECMAccuracyMultiplier > 0) {
    out.push({
      kind: "ecm",
      label: `ECM ${Math.round(ab.ECMAccuracyMultiplier * 100)}%`,
      detail: "",
    });
  }
  if (ab.IsDecoy && ab.DecoyQuantity > 0) {
    out.push({
      kind: "decoy",
      label: zh ? `热诱弹 ×${ab.DecoyQuantity}` : `Flares ×${ab.DecoyQuantity}`,
      detail: "",
    });
  }
  return out;
}

export function resolveUnitLoadout(
  file: UnitArsenalFile,
  optionIds: readonly number[] = [],
  locale: Locale = "zh-CN",
): ResolvedUnitLoadout {
  const { unit, graph } = file;
  const optionSet = new Set(optionIds);

  const slots: RawSlot[] = graph.slots
    .filter(s => s.unit_id === unit.id)
    .slice()
    .sort((a, b) => a.order - b.order || a.id - b.id);

  const optionsBySlot = new Map<number, RawOption[]>();
  for (const opt of graph.options) {
    const list = optionsBySlot.get(opt.slot_id) ?? [];
    list.push(opt);
    optionsBySlot.set(opt.slot_id, list);
  }
  for (const list of optionsBySlot.values()) {
    list.sort((a, b) => a.order - b.order || a.id - b.id);
  }

  const chosenOptions: RawOption[] = [];
  const customizations: ResolvedCustomization[] = [];

  for (const slot of slots) {
    const candidates = optionsBySlot.get(slot.id) ?? [];
    if (!candidates.length) continue;
    const chosen =
      candidates.find(o => optionSet.has(o.id)) ??
      candidates.find(o => o.id === slot.default_option_id) ??
      candidates.find(o => o.is_default) ??
      candidates[0];
    chosenOptions.push(chosen);
    customizations.push({
      slotId: slot.id,
      slotName: pickLocalized(slot, locale),
      optionId: chosen.id,
      optionName: pickLocalized(chosen, locale),
      cost: chosen.cost || 0,
      isDefault: chosen.id === slot.default_option_id || (chosen.cost === 0 && chosen.order === 0),
    });
  }

  // 解析选项覆盖：派生单位、护甲、机动、传感器、能力与炮塔槽位
  let effectiveUnitId = unit.id;
  let overrideArmorId: number | null = null;
  let overrideMobilityId: number | null = null;
  let overrideMainSensorId: number | null = null;
  let overrideExtraSensorId: number | null = null;
  let overrideStealth: number | null = null;
  let hasAbilityOverride = false;
  const abilitySlots = new Map<number, number>();
  let hasTurretOverride = false;
  const turretOverrides = new Map<number, number>();
  const attachedOverrides = new Map<number, number>();
  const turretById = new Map<number, RawTurret>(graph.turrets.map(t => [t.Id, t]));

  for (const opt of chosenOptions) {
    const ov = opt.overrides;
    if (!ov) continue;
    if (typeof ov.ReplaceUnitId === "number" && ov.ReplaceUnitId > 0) effectiveUnitId = ov.ReplaceUnitId;
    if (typeof ov.ArmorId === "number" && ov.ArmorId > 0) overrideArmorId = ov.ArmorId;
    if (typeof ov.MobilityId === "number" && ov.MobilityId > 0) overrideMobilityId = ov.MobilityId;
    if (typeof ov.MainSensorId === "number" && ov.MainSensorId > 0) overrideMainSensorId = ov.MainSensorId;
    if (typeof ov.ExtraSensorId === "number" && ov.ExtraSensorId > 0) overrideExtraSensorId = ov.ExtraSensorId;
    if (typeof ov.StealthOverride === "number" && ov.StealthOverride > 0) overrideStealth = ov.StealthOverride;

    for (const [key, val] of Object.entries(ov)) {
      const abMatch = /^Ability(\d+)Id$/.exec(key);
      if (abMatch) {
        hasAbilityOverride = true;
        const idx = Number(abMatch[1]);
        if (typeof val === "number" && val > 0) abilitySlots.set(idx, val);
        else abilitySlots.delete(idx);
        continue;
      }
      const turMatch = /^Turret(\d+)Id$/.exec(key);
      if (turMatch) {
        hasTurretOverride = true;
        const idx = Number(turMatch[1]);
        const id = typeof val === "number" ? val : 0;
        // 附加槽位的父索引 0 与主槽位的 null 不同。两组改装可以同时写入 Turret0Id。
        const overrides = turretById.get(id)?.ParentTurretId === 0 ? attachedOverrides : turretOverrides;
        overrides.set(idx, id);
      }
    }
  }

  const effectiveUnit: RawUnit =
    graph.replacementUnits.find(u => u.id === effectiveUnitId) ?? unit;

  // 护甲与血量
  const armorById = new Map(graph.armors.map(a => [a.Id, a]));
  const unitArmorRows = graph.unitArmors.filter(r => r.UnitId === effectiveUnitId);
  const armor =
    (overrideArmorId != null ? armorById.get(overrideArmorId) : undefined) ??
    unitArmorRows.map(r => armorById.get(r.ArmorId)).find(a => a?.IsDefault) ??
    unitArmorRows.map(r => armorById.get(r.ArmorId)).find(Boolean) ??
    graph.armors[0];

  let resolvedArmor: ResolvedArmor | null = null;
  if (armor) {
    const dirSum =
      armor.KinArmorFront + armor.KinArmorSides + armor.KinArmorRear + armor.KinArmorTop +
      armor.HeatArmorFront + armor.HeatArmorSides + armor.HeatArmorRear + armor.HeatArmorTop;
    if (effectiveUnit.typeId === 2 || (dirSum === 0 && armor.ArmorValue > 0)) {
      resolvedArmor = { kind: "infantry", scalar: armor.ArmorValue };
    } else if (dirSum > 0) {
      resolvedArmor = {
        kind: "directional",
        kin: [armor.KinArmorFront, armor.KinArmorSides, armor.KinArmorRear, armor.KinArmorTop],
        heat: [armor.HeatArmorFront, armor.HeatArmorSides, armor.HeatArmorRear, armor.HeatArmorTop],
      };
    } else if (armor.ArmorValue > 0) {
      resolvedArmor = { kind: "infantry", scalar: armor.ArmorValue };
    }
  }

  // 机动
  const mobById = new Map(graph.mobility.map(m => [m.Id, m]));
  const propRows = graph.unitPropulsions.filter(r => r.UnitId === effectiveUnitId);
  const mobility =
    (overrideMobilityId != null ? mobById.get(overrideMobilityId) : undefined) ??
    propRows.map(r => mobById.get(r.MobilityId)).find(Boolean) ??
    graph.mobility[0];

  // 传感器与视野
  const sensorById = new Map(graph.sensors.map(s => [s.Id, s]));
  const activeSensors = [];
  if (overrideMainSensorId != null || overrideExtraSensorId != null) {
    if (overrideMainSensorId != null) {
      const s = sensorById.get(overrideMainSensorId);
      if (s) activeSensors.push(s);
    }
    if (overrideExtraSensorId != null) {
      const s = sensorById.get(overrideExtraSensorId);
      if (s) activeSensors.push(s);
    }
  } else {
    const rows = graph.sensorUnits.filter(r => r.UnitId === effectiveUnitId);
    for (const r of rows) {
      const s = sensorById.get(r.SensorId);
      if (s) activeSensors.push(s);
    }
    if (!activeSensors.length && graph.sensors.length) {
      activeSensors.push(graph.sensors.find(s => s.IsDefault) ?? graph.sensors[0]);
    }
  }
  const rawOptGround = activeSensors.reduce((m, s) => Math.max(m, s.OpticsGround || 0), 0);
  const rawOptLow = activeSensors.reduce((m, s) => Math.max(m, s.OpticsLowAltitude || 0), 0);
  const rawOptHigh = activeSensors.reduce((m, s) => Math.max(m, s.OpticsHighAltitude || 0), 0);

  // 主动能力与防空雷达倍率
  const abilityById = new Map(graph.abilities.map(a => [a.Id, a]));
  const activeAbilityIds: number[] = [];
  if (hasAbilityOverride) {
    for (const [, aid] of [...abilitySlots.entries()].sort((a, b) => a[0] - b[0])) {
      if (aid > 0 && !activeAbilityIds.includes(aid)) activeAbilityIds.push(aid);
    }
  } else {
    for (const row of graph.unitAbilities) {
      if (row.UnitId === effectiveUnitId && !activeAbilityIds.includes(row.AbilityId)) {
        activeAbilityIds.push(row.AbilityId);
      }
    }
  }
  const activeAbilities = activeAbilityIds
    .map(id => abilityById.get(id))
    .filter((a): a is RawAbility => a !== undefined);
  const radarAbility = activeAbilities.find(a => a.IsRadar);
  const radarLowWeaponMult = radarAbility ? (radarAbility.RadarLowAltWeaponRangeModifier || 1) : 1;
  const radarHighWeaponMult = radarAbility ? (radarAbility.RadarHighAltWeaponRangeModifier || 1) : 1;
  const radarLowOpticsMult = radarAbility ? (radarAbility.RadarLowAltOpticsModifier || 1) : 1;
  const radarHighOpticsMult = radarAbility ? (radarAbility.RadarHighAltOpticsModifier || 1) : 1;

  const formattedAbilities: ResolvedAbility[] = [];
  for (const ab of activeAbilities) {
    formattedAbilities.push(...formatAbility(ab, locale));
  }

  // 武器收集：先处理炮塔（含子炮塔递归），再处理步兵班组
  const childTurretsByParent = new Map<number, RawTurret[]>();
  for (const t of graph.turrets) {
    if (t.ParentTurretId != null && t.ParentTurretId > 0) {
      const list = childTurretsByParent.get(t.ParentTurretId) ?? [];
      list.push(t);
      childTurretsByParent.set(t.ParentTurretId, list);
    }
  }

  const turretSlots = new Map<number, number>();
  const baseTurretRows = graph.turretUnits
    .filter(tu => tu.UnitId === effectiveUnitId)
    .slice()
    .sort((a, b) => a.Order - b.Order || a.Id - b.Id);

  for (const tu of baseTurretRows) {
    const t = turretById.get(tu.TurretId);
    if (!t || t.ParentTurretId != null || !t.IsDefault) continue;
    let slotIdx = tu.Order;
    while (turretSlots.has(slotIdx)) slotIdx++;
    turretSlots.set(slotIdx, t.Id);
  }
  if (!hasTurretOverride && turretSlots.size === 0) {
    for (const tu of baseTurretRows) {
      const t = turretById.get(tu.TurretId);
      if (!t || t.ParentTurretId != null) continue;
      let slotIdx = tu.Order;
      while (turretSlots.has(slotIdx)) slotIdx++;
      turretSlots.set(slotIdx, t.Id);
    }
  }
  for (const [slotIdx, tid] of turretOverrides) {
    if (tid > 0) turretSlots.set(slotIdx, tid);
    else turretSlots.delete(slotIdx);
  }

  const activeTurretIds: number[] = [];
  const collectTurretTree = (tid: number, depth = 0) => {
    if (depth > 4) return;
    activeTurretIds.push(tid);
    const children = childTurretsByParent.get(tid);
    if (!children) return;
    for (const child of children) {
      collectTurretTree(child.Id, depth + 1);
    }
  };
  for (const [, tid] of [...turretSlots.entries()].sort((a, b) => a[0] - b[0])) {
    if (tid > 0) collectTurretTree(tid);
  }
  for (const tid of attachedOverrides.values()) collectTurretTree(tid);

  const weaponCounts = new Map<number, number>();
  const weaponOrder: number[] = [];
  const addWeaponCount = (weaponId: number, delta = 1) => {
    if (!weaponCounts.has(weaponId)) weaponOrder.push(weaponId);
    weaponCounts.set(weaponId, (weaponCounts.get(weaponId) ?? 0) + delta);
  };

  for (const tid of activeTurretIds) {
    const rows = graph.turretWeapons
      .filter(tw => tw.TurretId === tid)
      .slice()
      .sort((a, b) => a.Order - b.Order || a.Id - b.Id);
    for (const tw of rows) {
      addWeaponCount(tw.WeaponId, 1);
    }
  }

  // 步兵班组武器统计
  const squadMembers = graph.squadMembers.filter(m => m.UnitId === effectiveUnitId);
  if (squadMembers.length > 0) {
    const squadCounts = new Map<number, number>();
    for (const member of squadMembers) {
      if (member.PrimaryWeaponId && member.PrimaryWeaponId > 0) {
        squadCounts.set(member.PrimaryWeaponId, (squadCounts.get(member.PrimaryWeaponId) ?? 0) + 1);
      }
      if (member.SpecialWeaponId && member.SpecialWeaponId > 0) {
        squadCounts.set(member.SpecialWeaponId, (squadCounts.get(member.SpecialWeaponId) ?? 0) + 1);
      }
    }
    const orderedSquadWeapons = graph.squadWeapons
      .filter(sw => sw.UnitId === effectiveUnitId)
      .slice()
      .sort((a, b) => a.Order - b.Order || a.Id - b.Id);
    for (const sw of orderedSquadWeapons) {
      const cnt = squadCounts.get(sw.WeaponId);
      if (cnt && cnt > 0) {
        addWeaponCount(sw.WeaponId, cnt);
        squadCounts.delete(sw.WeaponId);
      }
    }
    for (const [wid, cnt] of squadCounts) {
      addWeaponCount(wid, cnt);
    }
  }

  // 组装标准化武器与弹药
  const weaponById = new Map(graph.weapons.map(w => [w.Id, w]));
  const ammoById = new Map(graph.ammo.map(a => [a.Id, a]));

  const resolvedWeapons: ResolvedWeapon[] = [];
  for (const wid of weaponOrder) {
    const rawW = weaponById.get(wid);
    if (!rawW) continue;
    const count = weaponCounts.get(wid) ?? 1;

    let waRows = graph.weaponAmmunitions
      .filter(wa => wa.WeaponId === wid && wa.UnitId === effectiveUnitId)
      .slice()
      .sort((a, b) => a.Order - b.Order || a.Id - b.Id);
    if (!waRows.length) {
      const seen = new Set<number>();
      waRows = graph.weaponAmmunitions
        .filter(wa => wa.WeaponId === wid)
        .slice()
        .sort((a, b) => a.Order - b.Order || a.Id - b.Id)
        .filter(wa => {
          if (seen.has(wa.AmmunitionId)) return false;
          seen.add(wa.AmmunitionId);
          return true;
        });
    }

    const rounds: ResolvedAmmo[] = [];
    for (const wa of waRows) {
      const rawA = ammoById.get(wa.AmmunitionId);
      if (!rawA) continue;
      const groundRange = toDisplayRange(rawA.GroundRange);
      const lowAirRange = toDisplayRange(rawA.LowAltRange);
      const highAirRange = toDisplayRange(rawA.HighAltRange);
      const minRange = toDisplayRange(rawA.MinimalRange);
      const lowAirRangeWithRadar =
        lowAirRange != null && radarAbility && radarLowWeaponMult > 1
          ? Math.round(lowAirRange * radarLowWeaponMult)
          : null;
      const highAirRangeWithRadar =
        highAirRange != null && radarAbility && radarHighWeaponMult > 1
          ? Math.round(highAirRange * radarHighWeaponMult)
          : null;

      rounds.push({
        id: rawA.Id,
        name: (rawA.HUDName || rawA.Name || "").trim(),
        quantity: Math.max(0, Math.round((wa.Quantity || 0) * count)),
        damage: rawA.Damage,
        armorTargeted: rawA.ArmorTargeted === 2 ? "explosive" : "kinetic",
        penMin: rawA.PenetrationAtGroundRange,
        penMax: rawA.PenetrationAtMinRange,
        groundRange,
        lowAirRange,
        highAirRange,
        lowAirRangeWithRadar,
        highAirRangeWithRadar,
        minRange,
        dispersionH: toDisplayScalar(rawA.DispersionHorizontalRadius),
        dispersionV: toDisplayScalar(rawA.DispersionVerticalRadius),
        aoeRadius: toDisplayScalar(rawA.HealthAOERadius),
        supplyCost: rawA.SupplyCost,
        trajectoryType: rawA.TrajectoryType,
        canBeIntercepted: Boolean(rawA.CanBeIntercepted),
        laserGuided: Boolean(rawA.LaserGuided),
        topAttack: Boolean(rawA.TopArmorAttack),
        muzzleVelocity: rawA.MuzzleVelocity,
        maxSpeed: rawA.MaxSpeed,
        targets: decodeTargets(rawA),
      });
    }

    resolvedWeapons.push({
      id: rawW.Id,
      name: (rawW.HUDName || rawW.Name || "").trim(),
      count,
      aimTimeMin: rawW.AimTimeMin,
      aimTimeMax: rawW.AimTimeMax,
      reloadTimeMin: rawW.MagazineReloadTimeMin,
      reloadTimeMax: rawW.MagazineReloadTimeMax,
      magazineSize: rawW.MagazineSize,
      shotsPerBurstMin: rawW.ShotsPerBurstMin,
      shotsPerBurstMax: rawW.ShotsPerBurstMax,
      timeBetweenShots: rawW.TimeBetweenShotsInBurst,
      timeBetweenBurstsMin: rawW.TimeBetweenBurstsMin,
      timeBetweenBurstsMax: rawW.TimeBetweenBurstsMax,
      canShootOnTheMove: Boolean(rawW.CanShootOnTheMove),
      isRadarDependent:
        Boolean(rawW.IsRadarDependent) ||
        rounds.some(r => r.lowAirRangeWithRadar != null || r.highAirRangeWithRadar != null),
      type: rawW.Type,
      rounds,
    });
  }

  const rawWeight = (mobility?.Weight && mobility.Weight > 0)
    ? mobility.Weight
    : (effectiveUnit.weight && effectiveUnit.weight > 10 ? effectiveUnit.weight : null);

  const opticsGround = toDisplayRange(rawOptGround);
  const opticsLowAir = toDisplayRange(rawOptLow);
  const opticsHighAir = toDisplayRange(rawOptHigh);
  const opticsLowAirRadar =
    opticsLowAir != null && radarAbility ? Math.round(opticsLowAir * radarLowOpticsMult) : null;
  const opticsHighAirRadar =
    opticsHighAir != null && radarAbility ? Math.round(opticsHighAir * radarHighOpticsMult) : null;

  const optionCostSum = customizations.reduce((sum, c) => sum + c.cost, 0);
  const baseCost = unit.cost || 0;
  const stats: ResolvedUnitStats = {
    baseCost,
    totalCost: baseCost + optionCostSum,
    maxHealth: armor?.MaxHealthPoints ?? null,
    armor: resolvedArmor,
    soldiers: squadMembers.length,
    seats: effectiveUnit.seats ?? unit.seats ?? 0,
    weightKg: rawWeight,
    liftKg: mobility?.HeavyLiftWeight ?? 0,
    opticsGround,
    opticsLowAir,
    opticsHighAir,
    opticsLowAirRadar,
    opticsHighAirRadar,
    stealth: toDisplayStealth(overrideStealth ?? effectiveUnit.stealth ?? unit.stealth),
    roadSpeed: mobility?.MaxSpeedRoad ? mobility.MaxSpeedRoad : null,
    offRoadSpeed: mobility?.MaxCrossCountrySpeed ? mobility.MaxCrossCountrySpeed : null,
    reverseSpeed: mobility?.MaxSpeedReverse ? mobility.MaxSpeedReverse : null,
    waterSpeed: mobility?.IsAmphibious && mobility.MaxSpeedWater ? mobility.MaxSpeedWater : null,
    cruiseSpeed: mobility?.CruiseSpeed ? mobility.CruiseSpeed : null,
    afterburnerSpeed: mobility?.AfterburnerSpeed ? mobility.AfterburnerSpeed : null,
    turnRate: mobility?.TurnRate ? mobility.TurnRate : null,
    amphibious: Boolean(mobility?.IsAmphibious),
    airDroppable: Boolean(mobility?.IsAirDroppable),
    hasRadar: Boolean(radarAbility),
    radarLowWeaponMult,
    radarHighWeaponMult,
    abilities: formattedAbilities,
  };

  return {
    unitId: unit.id,
    effectiveUnitId,
    baseName: (effectiveUnit.name || unit.name).trim(),
    customizations,
    stats,
    weapons: resolvedWeapons,
  };
}

// ---------------------------------------------------------------- Alt+悬停武器射程环生成

export function buildWeaponRangeRings(
  loadout: ResolvedUnitLoadout,
  radarState: RadarLiveState,
  locale: Locale = "zh-CN",
): WeaponRangeRing[] {
  const zh = locale === "zh-CN";
  const radarOn = radarState === "on";
  const groups = new Map<string, { kind: RangeRingKind; displayMeters: number; weapons: string[] }>();

  const pushEntry = (kind: RangeRingKind, displayMeters: number, label: string) => {
    if (!Number.isFinite(displayMeters) || displayMeters <= 0) return;
    const key = `${kind}:${displayMeters}`;
    let group = groups.get(key);
    if (!group) {
      group = { kind, displayMeters, weapons: [] };
      groups.set(key, group);
    }
    if (!group.weapons.includes(label)) {
      group.weapons.push(label);
    }
  };

  for (const weapon of loadout.weapons) {
    if (!weapon.rounds.length) continue;

    // 1. 对地射程
    const groundByRange = new Map<number, string[]>();
    for (const r of weapon.rounds) {
      if (r.groundRange != null && r.groundRange > 0) {
        const list = groundByRange.get(r.groundRange) ?? [];
        list.push(r.name);
        groundByRange.set(r.groundRange, list);
      }
    }
    let maxGround: number | null = null;
    if (groundByRange.size === 1) {
      const [range] = groundByRange.keys();
      maxGround = range;
      pushEntry("ground", range, weapon.name);
    } else if (groundByRange.size > 1) {
      for (const [range, roundNames] of groundByRange) {
        maxGround = Math.max(maxGround ?? 0, range);
        const suffix = roundNames[0] ? ` (${roundNames[0]})` : "";
        pushEntry("ground", range, `${weapon.name}${suffix}`);
      }
    }

    // 2. 低空对空射界
    let maxLowAir = 0;
    let lowUsesRadar = false;
    for (const r of weapon.rounds) {
      const eff =
        radarOn && weapon.isRadarDependent && r.lowAirRangeWithRadar != null
          ? r.lowAirRangeWithRadar
          : r.lowAirRange;
      if (eff != null && eff > maxLowAir) {
        maxLowAir = eff;
        lowUsesRadar = radarOn && weapon.isRadarDependent && r.lowAirRangeWithRadar != null;
      }
    }
    if (maxLowAir > 0 && (maxGround == null || maxLowAir !== maxGround || weapon.isRadarDependent)) {
      const tag = lowUsesRadar
        ? zh ? `${weapon.name} (低空 · 雷达)` : `${weapon.name} (Low alt. w/ radar)`
        : zh ? `${weapon.name} (低空)` : `${weapon.name} (Low alt.)`;
      pushEntry("lowAir", maxLowAir, tag);
    }

    // 3. 高空对空射界
    let maxHighAir = 0;
    let highUsesRadar = false;
    for (const r of weapon.rounds) {
      const eff =
        radarOn && weapon.isRadarDependent && r.highAirRangeWithRadar != null
          ? r.highAirRangeWithRadar
          : r.highAirRange;
      if (eff != null && eff > maxHighAir) {
        maxHighAir = eff;
        highUsesRadar = radarOn && weapon.isRadarDependent && r.highAirRangeWithRadar != null;
      }
    }
    if (maxHighAir > 0) {
      const tag = highUsesRadar
        ? zh ? `${weapon.name} (高空 · 雷达)` : `${weapon.name} (High alt. w/ radar)`
        : zh ? `${weapon.name} (高空)` : `${weapon.name} (High alt.)`;
      pushEntry("highAir", maxHighAir, tag);
    }

    // 4. 最小射界盲区（过滤 < 50m 的步兵极近安全距离）
    const minRanges = new Set<number>();
    for (const r of weapon.rounds) {
      if (r.minRange != null && r.minRange >= MIN_RANGE_RING_THRESHOLD_M) {
        minRanges.add(r.minRange);
      }
    }
    for (const minM of minRanges) {
      const tag = zh ? `${weapon.name} (最小射界)` : `${weapon.name} (Min range)`;
      pushEntry("min", minM, tag);
    }
  }

  // 当同一武器的低空与高空射程相同时（如雷达关闭时的 S-350 1950m），保留独立标签或合并为同半径单一标牌
  const kindOrder: Record<RangeRingKind, number> = { min: 0, ground: 1, lowAir: 2, highAir: 3 };
  return [...groups.values()]
    .sort((a, b) => a.displayMeters - b.displayMeters || kindOrder[a.kind] - kindOrder[b.kind])
    .map(g => ({
      kind: g.kind,
      displayMeters: g.displayMeters,
      worldRadius: g.displayMeters / RANGE_MULTIPLIER,
      label: g.weapons.join(" | "),
      weapons: g.weapons,
    }));
}
