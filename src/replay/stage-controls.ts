import type { Vector3 } from "three";
import type { ReplayStage } from "./stage";

export interface StageControls {
  panOnDrag?(pointerType: string): boolean;
  onHover?(x: number, y: number): void;
  onLeave?(): void;
  onClick?(x: number, y: number, pointerType: string): void;
  /** The viewer can acquire a unit on a mouse wheel zoom. */
  onZoom?(factor: number, x: number, y: number): boolean;
  onPanStart?(): void;
}

type Point = { x: number; y: number };
type Contact = Point & { type: string; pan: boolean; primaryButton: boolean };

function dragThreshold(type: string) { return type === "touch" ? 8 : 4; }

function pairPose(a: Point, b: Point) {
  const dx = b.x - a.x, dy = b.y - a.y;
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2,
    distance: Math.hypot(dx, dy), angle: Math.atan2(dy, dx) };
}

export function attachStageControls(stage: ReplayStage, handlers: StageControls) {
  const el = stage.renderer.domElement;
  const contacts = new Map<number, Contact>();
  let single: { start: Point; last: Point; moved: boolean } | null = null;
  let pair: { start: ReturnType<typeof pairPose>; span: number; yaw: number; moved: boolean } | null = null;
  let anchor: Vector3 | null = null;
  let canTap = false;

  function local(e: PointerEvent | WheelEvent) {
    const rect = el.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  // Rebase on the remaining fingers whenever one joins or leaves. Three or
  // more fingers suspend the gesture until there is an unambiguous pair.
  function rebase() {
    single = null;
    pair = null;
    anchor = null;
    const [a, b] = contacts.values();
    if (contacts.size === 1) single = { start: { ...a }, last: { ...a }, moved: false };
    if (contacts.size === 2) pair = { start: pairPose(a, b), span: stage.span, yaw: stage.yaw, moved: false };
  }

  function holdAnchor(at: Point) {
    if (!anchor) return;
    const under = stage.groundAt(at.x, at.y);
    if (under) stage.focus.sub(under.sub(anchor));
  }

  function moveSingle(p: Contact) {
    if (!single) return;
    const { start, last } = single;
    if (!single.moved) {
      if (Math.hypot(p.x - start.x, p.y - start.y) < dragThreshold(p.type)) return;
      single.moved = true;
      canTap = false;
      if (p.pan) {
        handlers.onPanStart?.();
        anchor = stage.groundAt(start.x, start.y);
      }
    }
    if (p.pan) holdAnchor(p);
    else {
      stage.yaw -= (p.x - last.x) * 0.006;
      stage.tilt = Math.min(Math.PI / 2, Math.max(0.35, stage.tilt + (p.y - last.y) * 0.004));
    }
    single.last = { x: p.x, y: p.y };
    stage.invalidate();
  }

  function movePair() {
    if (!pair) return;
    const [a, b] = contacts.values();
    const now = pairPose(a, b), start = pair.start;
    // Very close or crossing fingers have no reliable heading or scale.
    if (Math.min(now.distance, start.distance) < 12) { rebase(); return; }
    const angle = now.angle - start.angle;
    if (!pair.moved) {
      const twist = Math.abs(Math.sin(angle / 2)) * start.distance;
      if (Math.max(Math.hypot(now.x - start.x, now.y - start.y), Math.abs(now.distance - start.distance), twist) < 5) return;
      handlers.onPanStart?.();
      anchor = stage.groundAt(start.x, start.y);
      pair.moved = true;
    }
    stage.span = Math.max(stage.minSpan, Math.min(stage.maxSpan, pair.span * start.distance / now.distance));
    stage.yaw = pair.yaw + angle;
    holdAnchor(now);
    stage.invalidate();
  }

  el.addEventListener("contextmenu", e => e.preventDefault());
  el.addEventListener("mousedown", e => { if (e.button === 1) e.preventDefault(); });
  el.addEventListener("auxclick", e => e.preventDefault());
  el.addEventListener("pointerdown", e => {
    const active = contacts.values().next().value;
    if (e.button > 2 || (active && (active.type !== "touch" || e.pointerType !== "touch"))) return;
    const pan = e.button === 1 || e.button === 2 || e.shiftKey
      || (handlers.panOnDrag?.(e.pointerType) ?? e.pointerType === "touch");
    contacts.set(e.pointerId, { ...local(e), type: e.pointerType, pan, primaryButton: e.button === 0 });
    canTap = contacts.size === 1;
    rebase();
    el.setPointerCapture(e.pointerId);
    handlers.onLeave?.();
  });
  el.addEventListener("pointermove", e => {
    const p = local(e), contact = contacts.get(e.pointerId);
    if (!contact) {
      if (!contacts.size && e.pointerType !== "touch") handlers.onHover?.(p.x, p.y);
      return;
    }
    Object.assign(contact, p);
    if (single) moveSingle(contact);
    else if (pair) movePair();
  });
  function finish(e: PointerEvent) {
    const contact = contacts.get(e.pointerId);
    if (!contact) return;
    if (e.type === "pointerup" && canTap && contact.primaryButton && single) {
      const p = local(e);
      if (Math.hypot(p.x - single.start.x, p.y - single.start.y) < dragThreshold(contact.type)) {
        handlers.onClick?.(p.x, p.y, contact.type);
      }
    }
    contacts.delete(e.pointerId);
    canTap = false;
    rebase();
  }
  el.addEventListener("pointerup", finish);
  el.addEventListener("pointercancel", finish);
  el.addEventListener("lostpointercapture", finish);
  el.addEventListener("pointerleave", () => handlers.onLeave?.());
  el.addEventListener("wheel", e => {
    e.preventDefault();
    const unit = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? stage.height : 1;
    const delta = e.deltaY * unit;
    if (!delta || contacts.size) return;
    const p = local(e);
    const factor = Math.exp(Math.min(160, Math.max(-160, delta)) * 0.0018);
    if (!handlers.onZoom?.(factor, p.x, p.y)) stage.zoomAt(factor, p.x, p.y);
  }, { passive: false });
}
