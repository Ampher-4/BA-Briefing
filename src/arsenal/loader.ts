// 惰性按 unitId 加载静态军械分片（public/arsenal/units/<unitId>.json），并发与重复查询严格去重缓存。

import type { UnitArsenalFile } from "./types";

const pending = new Map<number, Promise<UnitArsenalFile | null>>();
const resolved = new Map<number, UnitArsenalFile | null>();

export function getCachedUnitArsenal(unitId: number): UnitArsenalFile | null | undefined {
  return resolved.get(unitId);
}

export function loadUnitArsenal(
  unitId: number,
  baseUrl = import.meta.env.BASE_URL,
): Promise<UnitArsenalFile | null> {
  const existing = pending.get(unitId);
  if (existing) return existing;

  const prefix = baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`;
  const task = fetch(`${prefix}arsenal/units/${unitId}.json`)
    .then(res => (res.ok ? (res.json() as Promise<UnitArsenalFile>) : null))
    .catch(() => null)
    .then(data => {
      resolved.set(unitId, data);
      return data;
    });

  pending.set(unitId, task);
  return task;
}

export function resetArsenalCache() {
  pending.clear();
  resolved.clear();
}
