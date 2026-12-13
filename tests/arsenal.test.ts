import { readFileSync } from "node:fs";
import path from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";

import { getCachedUnitArsenal, loadUnitArsenal, resetArsenalCache } from "../src/arsenal/loader";
import { buildWeaponRangeRings, resolveUnitLoadout } from "../src/arsenal/resolver";
import type { UnitArsenalFile } from "../src/arsenal/types";

function readShard(unitId: number): UnitArsenalFile {
  const file = path.resolve(import.meta.dirname, "..", "public", "arsenal", "units", `${unitId}.json`);
  return JSON.parse(readFileSync(file, "utf8")) as UnitArsenalFile;
}

describe("unit arsenal lazy loader", () => {
  afterEach(() => {
    resetArsenalCache();
    vi.restoreAllMocks();
  });

  it("deduplicates concurrent and repeated fetches for the same unitId", async () => {
    const sample = readShard(191);
    const fetchSpy = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => sample,
    });
    vi.stubGlobal("fetch", fetchSpy);

    expect(getCachedUnitArsenal(191)).toBeUndefined();
    const [a, b] = await Promise.all([loadUnitArsenal(191, "/"), loadUnitArsenal(191, "/")]);
    const c = await loadUnitArsenal(191, "/");

    expect(fetchSpy).toHaveBeenCalledTimes(1);
    expect(fetchSpy).toHaveBeenCalledWith("/arsenal/units/191.json");
    expect(a?.unit.id).toBe(191);
    expect(b).toBe(a);
    expect(c).toBe(a);
    expect(getCachedUnitArsenal(191)).toBe(a);
  });
});

describe("resolveUnitLoadout", () => {
  it("keeps main and attached loadout slots with the same index", () => {
    const file = readShard(628);
    const combined = resolveUnitLoadout(file, [3068, 3072]);
    const ids = combined.weapons.flatMap(weapon => weapon.rounds.map(round => round.id));
    expect(ids.sort((a, b) => a - b)).toEqual([3, 9, 123, 127, 177]);
    const repeated = resolveUnitLoadout(file, [3069, 3071]);
    expect(repeated.weapons.find(weapon => weapon.id === 934)?.count).toBe(2);
  });

  it("resolves M1A2 SEP v3 TUSK1 + Trophy customizations, APS, directional armor, and child cupola turrets", () => {
    const file = readShard(191);
    const zh = resolveUnitLoadout(file, [414], "zh-CN");
    const en = resolveUnitLoadout(file, [414], "en");

    expect(zh.customizations).toHaveLength(1);
    expect(zh.customizations[0].optionId).toBe(414);
    expect(zh.customizations[0].cost).toBe(95);
    expect(en.customizations[0].optionName.toLowerCase()).toContain("tusk");
    expect(en.customizations[0].optionName.toLowerCase()).toContain("trophy");
    expect(zh.customizations[0].optionName.length).toBeGreaterThan(0);

    expect(zh.stats.armor?.kind).toBe("directional");
    expect(zh.stats.abilities.some(a => a.kind === "aps")).toBe(true);
    expect(zh.stats.abilities.some(a => a.kind === "smoke")).toBe(true);

    // Base (411) has 1x M2 Browning; TUSK (414) adds a second M2 Browning via MainTurret + CupolaTurret
    const baseLoadout = resolveUnitLoadout(file, [411], "en");
    const baseM2 = baseLoadout.weapons.find(w => w.name.includes("M2 Browning"));
    const tuskM2 = en.weapons.find(w => w.name.includes("M2 Browning"));
    const tuskMain = en.weapons.find(w => w.name.includes("120mm"));
    const tuskM240 = en.weapons.find(w => w.name.includes("M240"));
    expect(tuskMain?.count).toBe(1);
    expect(baseM2?.count).toBe(1);
    expect(tuskM2?.count).toBe(2);
    expect(tuskM240?.count).toBe(2);
    expect(baseLoadout.stats.abilities.some(a => a.kind === "aps")).toBe(false);
  });

  it("resolves Su-35S multi-pylon options and filters empty outer pylons", () => {
    const file = readShard(169);
    const loadout = resolveUnitLoadout(file, [1999, 1128, 1117], "en");

    expect(loadout.customizations).toHaveLength(3);
    const byName = new Map(loadout.weapons.map(w => [w.name, w.count]));
    expect(byName.get("GSh-30-1") ?? loadout.weapons.find(w => /30/.test(w.name))?.count).toBe(1);
    expect(loadout.weapons.find(w => w.name.includes("R-37"))?.count).toBe(4);
    expect(loadout.weapons.find(w => w.name.includes("R-77"))?.count).toBe(2);
    expect(loadout.weapons.find(w => w.name.includes("R-27"))?.count).toBe(2);
  });

  it("resolves Pogranichniki infantry squad weapons, 2x ranges/dispersion, stealth inversion, and targets", () => {
    const file = readShard(135);
    const loadout = resolveUnitLoadout(file, [], "en");

    expect(loadout.stats.soldiers).toBe(4);
    expect(loadout.stats.maxHealth).toBe(20);
    expect(loadout.stats.stealth).toBe(2.5);
    expect(loadout.stats.opticsGround).toBe(1750);
    expect(loadout.stats.armor).toEqual({ kind: "infantry", scalar: 6 });

    const aks = loadout.weapons.find(w => w.name === "AKS-74U");
    const gp25 = loadout.weapons.find(w => w.name === "GP-25");
    const rpk = loadout.weapons.find(w => w.name === "RPK-74N PSO");
    const rpg = loadout.weapons.find(w => w.name === "RPG-18");

    expect(aks?.count).toBe(3);
    expect(aks?.rounds[0].groundRange).toBe(500);
    expect(gp25?.count).toBe(1);
    expect(gp25?.rounds[0].groundRange).toBe(400);
    expect(rpk?.count).toBe(1);
    expect(rpk?.rounds[0].groundRange).toBe(600);
    expect(rpg?.count).toBe(3);
    expect(rpg?.rounds[0].groundRange).toBe(400);
    expect(rpg?.rounds[0].lowAirRange).toBe(150);
    expect(rpg?.rounds[0].minRange).toBe(2);
    expect(rpg?.rounds[0].dispersionH).toBe(4);
    expect(rpg?.rounds[0].dispersionV).toBe(4);
    expect(rpg?.rounds[0].canBeIntercepted).toBe(true);
    expect(rpg?.rounds[0].targets).toEqual({ infantry: false, vehicle: true, helicopter: true, aircraft: false });
  });
});

describe("buildWeaponRangeRings", () => {
  it("switches S-350 Vityaz low/high air ranges with live radar state and keeps 600m min range", () => {
    const file = readShard(225);
    const loadout = resolveUnitLoadout(file, [2032], "en");

    const offRings = buildWeaponRangeRings(loadout, "off", "en");
    expect(offRings.find(r => r.kind === "min")?.displayMeters).toBe(600);
    expect(offRings.find(r => r.kind === "min")?.worldRadius).toBe(300);
    expect(offRings.find(r => r.kind === "lowAir")?.displayMeters).toBe(1950);
    expect(offRings.find(r => r.kind === "highAir")?.displayMeters).toBe(1950);

    const onRings = buildWeaponRangeRings(loadout, "on", "en");
    const lowOn = onRings.find(r => r.kind === "lowAir");
    const highOn = onRings.find(r => r.kind === "highAir");
    expect(onRings.find(r => r.kind === "min")?.displayMeters).toBe(600);
    expect(lowOn?.displayMeters).toBe(3900);
    expect(lowOn?.worldRadius).toBe(1950);
    expect(lowOn?.label).toContain("Low alt. w/ radar");
    expect(highOn?.displayMeters).toBe(5850);
    expect(highOn?.worldRadius).toBe(2925);
    expect(highOn?.label).toContain("High alt. w/ radar");
  });

  it("merges same-range weapons with ' | ' and omits microscopic infantry safety min-ranges", () => {
    const file = readShard(135);
    const loadout = resolveUnitLoadout(file, [], "en");
    const rings = buildWeaponRangeRings(loadout, "none", "en");

    // No 2m or 12m min-range rings for RPG-18 / GP-25
    expect(rings.some(r => r.kind === "min")).toBe(false);

    // GP-25 (400m) and RPG-18 (400m) merge onto a single 400m ground ring
    const ring400 = rings.find(r => r.kind === "ground" && r.displayMeters === 400);
    expect(ring400).toBeDefined();
    expect(ring400?.worldRadius).toBe(200);
    expect(ring400?.label).toBe("GP-25 | RPG-18");
  });
});
