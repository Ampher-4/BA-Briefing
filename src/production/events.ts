import { t as translate } from "../i18n";
import { sampleTrack, shotFlight, unitPhase, type Point3, type ReplayScene, type SceneUnit } from "../replay/scene";
import { framesOf, ProductionError, type Draft, type Input, type kinds } from "./contracts";

type Kind = typeof kinds[number];
interface ReplayEvent {
  eventId: string; kind: Kind; matchSec: number; source: "stream" | "match_stats";
  actorId: number | null; targetId: number | null; ammoId?: number; ammoName?: string | null;
  estimatedImpactSec?: number | null; zoneId?: number; owner?: string | null; buildingId?: number;
}

export class ReplayIndex {
  readonly events: ReplayEvent[] = [];
  private teams: Map<number, string>;
  constructor(readonly scene: ReplayScene, private ground: (x: number, z: number) => number) {
    this.teams = new Map(scene.players.map(p => [p.id, p.team]));
    const add = (kind: Kind, index: number, matchSec: number, actorId: number | null, targetId: number | null,
      fields: Partial<ReplayEvent> = {}) => this.events.push({ eventId: kind + "/" + index, kind, matchSec,
        source: kind === "unit_destroyed" ? "match_stats" : "stream", actorId, targetId, ...fields });
    scene.shots.forEach((s,i) => {
      const flight = shotFlight(scene, s, this.sample, ground);
      add("fire", i, s.t, s.shooter || null, s.target || null, { ammoId: s.ammo, ammoName: scene.ammo.get(s.ammo)?.name ?? null,
        estimatedImpactSec: flight ? s.t + flight.duration : null });
    });
    scene.missiles.forEach((m,i) => add("missile_launch", i, m.born, m.source, m.target, { ammoId: m.ammo, ammoName: scene.ammo.get(m.ammo)?.name ?? null }));
    scene.deaths.forEach(([t,k,v],i) => add("unit_destroyed", i, t, k || null, v || null));
    scene.control.forEach((c,i) => add("zone_changed", i, c.t, null, null, { zoneId: c.zone, owner: c.owner }));
    scene.buildingDestructions.forEach(([t,b],i) => add("building_destroyed", i, t, null, null, { buildingId: b }));
    // Stable sort preserves source order for simultaneous records of one kind.
    this.events.sort((a,b) => a.matchSec - b.matchSec || a.kind.localeCompare(b.kind));
  }

  private sample = (unit: SceneUnit, t: number, out: Point3) => {
    if (!sampleTrack(unit.track, t, out)) return false;
    if (!unit.air) out.y = this.ground(out.x, out.z);
    return true;
  };

  unit(id: number) {
    const unit = this.scene.byId.get(id);
    if (!unit) throw new ProductionError("UNKNOWN_ID", translate("未知单位 #{0}", id), "unitId");
    return unit;
  }

  position(id: number, t: number, hold = false): Point3 | null {
    const u = this.unit(id), point = { x: 0, y: 0, z: 0 };
    if (hold) t = Math.min(t, u.death ?? Infinity, u.end ?? Infinity);
    const { phase, carrier } = unitPhase(u, t);
    if (!hold && phase === "absent") return null;
    const subject = phase === "carried" ? this.scene.byId.get(carrier) : u;
    const at = phase === "wreck" ? u.death! : t;
    return subject && t >= u.born && this.sample(subject, at, point) ? point : null;
  }

  checkTime(t: number) {
    if (t > this.scene.duration) throw new ProductionError("INVALID_RANGE", "时间超出当前对局。");
  }

  findUnits({ name, team, atSec, cursor = 0 }: Input<"find_units">) {
    if (atSec !== undefined) this.checkTime(atSec);
    const query = name?.toLowerCase() ?? "";
    const units = this.scene.units.filter(u => u.name.toLowerCase().includes(query) && (!team || team === this.teams.get(u.player)));
    return { items: units.slice(cursor, cursor + 50).map(u => ({
      id: u.id, name: u.name, team: this.teams.get(u.player) ?? null, bornSec: u.born, deathSec: u.death, endSec: u.end,
      ...(atSec === undefined ? {} : { phase: unitPhase(u, atSec).phase, position: this.position(u.id, atSec) }),
    })), nextCursor: cursor + 50 < units.length ? cursor + 50 : null };
  }

  findEvents({ kinds, fromSec = 0, toSec = this.scene.duration, actorId, targetId, cursor = 0 }: Input<"find_events">) {
    this.checkTime(toSec);
    if (fromSec > toSec) throw new ProductionError("INVALID_RANGE", "查询结束时间早于开始时间。");
    const matches = this.events.filter(e => kinds.includes(e.kind) && e.matchSec >= fromSec && e.matchSec <= toSec &&
      (actorId === undefined || e.actorId === actorId) && (targetId === undefined || e.targetId === targetId));
    return { items: matches.slice(cursor, cursor + 50), nextCursor: cursor + 50 < matches.length ? cursor + 50 : null };
  }

  cues(shot: Draft) {
    const markers: {eventId: string; kind: string; matchSec: number; source: string; frame: number | null; actorId: number | null; targetId: number | null}[] = [];
    const add = (e: ReplayEvent, t: number, kind: string, source: string) => {
      if (t < shot.inSec || t >= shot.outSec) return;
      const frame = Math.ceil((t - shot.inSec) * shot.output.fps / shot.speed - 1e-8);
      markers.push({ eventId: e.eventId, kind, source, matchSec: t, frame: frame < framesOf(shot) ? Math.max(0,frame) : null,
        actorId: e.actorId, targetId: e.targetId });
    };
    for (const e of this.events) {
      if (e.matchSec >= shot.outSec) break;
      add(e, e.matchSec, e.kind, e.source);
      if (e.estimatedImpactSec != null) add(e, e.estimatedImpactSec, "impact", "estimated_flight");
    }
    return markers.sort((a,b) => a.matchSec - b.matchSec);
  }
}
