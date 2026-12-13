import type { ReplayScene, SceneUnit } from "../replay/scene";
import { latestSample, type ValueSample } from "../replay/unit-status";
import type { ResolvedWeapon } from "./types";

/** 库存按单位和弹种共享。旧场景缺少余量记录，只能按发射事件估算。 */
export function ammunitionStock(scene: ReplayScene, unit: SceneUnit, weapons: ResolvedWeapon[]) {
  const capacities = new Map<number, number>();
  const shared = new Set<number>();
  for (const weapon of weapons) {
    for (const round of weapon.rounds) {
      if (capacities.has(round.id)) shared.add(round.id);
      capacities.set(round.id, (capacities.get(round.id) ?? 0) + round.quantity);
    }
  }

  const estimates = new Map<number, ValueSample[]>();
  if (!unit.ammunition) {
    const events = [
      ...scene.shots.filter(s => s.shooter === unit.id).map(s => ({ time: s.t, ammo: s.ammo })),
      ...scene.missiles.filter(m => m.source === unit.id).map(m => ({ time: m.born, ammo: m.ammo })),
    ].sort((a, b) => a.time - b.time);
    for (const { time, ammo } of events) {
      const samples = estimates.get(ammo) ?? [];
      samples.push([time, Math.max(0, (capacities.get(ammo) ?? 0) - samples.length - 1)]);
      estimates.set(ammo, samples);
    }
  }

  return weapons.map(weapon => {
    const ids = [...new Set(weapon.rounds.map(round => round.id))];
    const capacity = ids.reduce((sum, id) => sum + (capacities.get(id) ?? 0), 0);
    const pools = ids.map(id => ({
      initial: capacities.get(id) ?? 0,
      samples: unit.ammunition?.[id] ?? estimates.get(id) ?? [],
    }));
    return {
      weapon, capacity, shared: ids.some(id => shared.has(id)),
      estimated: !unit.ammunition,
      at(time: number) {
        if (time < unit.born || !pools.length) return null;
        let total = 0;
        for (const pool of pools) {
          const current = latestSample(pool.samples, time)?.[1] ?? (pool.initial || null);
          if (current === null) return null;
          total += current;
        }
        return total;
      },
    };
  });
}
