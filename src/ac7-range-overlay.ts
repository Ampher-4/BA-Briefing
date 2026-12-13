// 《皇牌空战 7》按住 Alt + 鼠标悬停时的三维贴地全息武器射程环与屏幕投影标牌层。
// - 独立挂载于 viewer.stage.scene 与页面 DOM，不改动 BAX 共享渲染器核心；
// - 惰性读取 public/arsenal/units/<unitId>.json，并随回放时刻的实时防空雷达状态动态切换射程。

import {
  BufferAttribute,
  BufferGeometry,
  Color,
  DoubleSide,
  Group,
  Mesh,
  RingGeometry,
  ShaderMaterial,
  Line,
  LineBasicMaterial,
  LineDashedMaterial,
  LineLoop,
  LineSegments,
  Vector3,
} from "three";

import { getLocale } from "./i18n";
import { getCachedUnitArsenal, loadUnitArsenal } from "./arsenal/loader";
import { buildWeaponRangeRings, resolveUnitLoadout } from "./arsenal/resolver";
import type { RangeRingKind, WeaponRangeRing } from "./arsenal/types";
import type { ReplayViewer } from "./replay";
import { radarStatusAt, sampleTrack, unitPhase } from "./replay/scene";

const SEGMENTS = 160;
const CIRCLE_VERTS = SEGMENTS + 1;
const RING_LIFT = 1.4;

const RING_STYLE: Record<RangeRingKind, { color: number; opacity: number; dashed: boolean }> = {
  ground: { color: 0xe6f7ff, opacity: 0.84, dashed: false },
  lowAir: { color: 0x62dcff, opacity: 0.90, dashed: false },
  highAir: { color: 0x2da8ff, opacity: 0.94, dashed: false },
  min: { color: 0xff7e9d, opacity: 0.86, dashed: true },
};

const isAir = (kind: RangeRingKind) => kind === "lowAir" || kind === "highAir";

// 只有防空圈需要纹理。保留网页原版的独立细线，填充随地形起伏。
function createAirDisc(parent: Group) {
  const geometry = new RingGeometry(0, 1, SEGMENTS, 10).rotateX(-Math.PI / 2);
  const material = new ShaderMaterial({
    transparent: true, depthWrite: false, side: DoubleSide,
    uniforms: {
      uColor: { value: new Color() },
      uTime: { value: 0 },
      uBandStart: { value: 0.74 },
      uDotStart: { value: 0 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vLocal;
      void main() {
        vLocal = uv * 2.0 - 1.0;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uTime, uBandStart, uDotStart;
      varying vec2 vLocal;
      void main() {
        float r = length(vLocal);
        float line = dot(vLocal, vec2(0.68, -0.73)) * 32.0;
        float aa = clamp(fwidth(line) * 0.5, 0.012, 0.16);
        float stripe = 1.0 - smoothstep(0.15 - aa, 0.15 + aa, abs(fract(line) - 0.5));
        float band = smoothstep(uBandStart, 0.98, r) * (1.0 - smoothstep(0.968, 0.985, r));
        float pulse = 0.94 + 0.06 * sin(uTime * 1.8 - r * 6.0);
        float hatching = band * (0.018 + 0.52 * stripe) * pulse;
        float rim = smoothstep(0.974, 0.986, r) * (1.0 - smoothstep(0.987, 0.998, r));

        vec2 grid = vLocal * 38.0;
        float fw = clamp(length(fwidth(grid)) * 0.45, 0.01, 0.18);
        float dots = 1.0 - smoothstep(0.105 - fw, 0.105 + fw, length(fract(grid) - 0.5));
        float fade = smoothstep(uDotStart, uDotStart + 0.40, r) * (1.0 - smoothstep(0.76, 0.815, r));
        float alpha = hatching + rim * 0.23 + fade * (0.006 + dots * 0.12);
        gl_FragColor = vec4(uColor * (1.0 + hatching * 0.35), alpha);
      }`,
  });
  const disc = new Mesh(geometry, material);
  disc.frustumCulled = false;
  disc.renderOrder = 4.5;
  parent.add(disc);
  return disc;
}

interface RingVisual {
  disc?: ReturnType<typeof createAirDisc>;
  solid: LineLoop;
  solidPos: Float32Array;
  dashed: Line;
  dashedPos: Float32Array;
  dashedMat: LineDashedMaterial;
  solidMat: LineBasicMaterial;
  ticks: LineSegments;
  tickPos: Float32Array;
  tickMat: LineBasicMaterial;
}

function createRingVisual(parent: Group): RingVisual {
  const solidPos = new Float32Array(SEGMENTS * 3);
  const solidGeo = new BufferGeometry();
  solidGeo.setAttribute("position", new BufferAttribute(solidPos, 3));
  const solidMat = new LineBasicMaterial({
    color: 0xe6f7ff,
    transparent: true,
    opacity: 0.84,
    depthWrite: false,
  });
  const solid = new LineLoop(solidGeo, solidMat);
  solid.frustumCulled = false;
  solid.renderOrder = 4.6;
  solid.visible = false;

  const dashedPos = new Float32Array(CIRCLE_VERTS * 3);
  const dashedGeo = new BufferGeometry();
  dashedGeo.setAttribute("position", new BufferAttribute(dashedPos, 3));
  const dashedMat = new LineDashedMaterial({
    color: 0xff7e9d,
    transparent: true,
    opacity: 0.86,
    dashSize: 16,
    gapSize: 10,
    depthWrite: false,
  });
  const dashed = new Line(dashedGeo, dashedMat);
  dashed.frustumCulled = false;
  dashed.renderOrder = 4.6;
  dashed.visible = false;

  // 四象限方位微标尺（8 个端点 = 4 段短刻度）
  const tickPos = new Float32Array(8 * 3);
  const tickGeo = new BufferGeometry();
  tickGeo.setAttribute("position", new BufferAttribute(tickPos, 3));
  const tickMat = new LineBasicMaterial({
    color: 0xe6f7ff,
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
  });
  const ticks = new LineSegments(tickGeo, tickMat);
  ticks.frustumCulled = false;
  ticks.renderOrder = 4.65;
  ticks.visible = false;

  parent.add(solid, dashed, ticks);
  return { solid, solidPos, dashed, dashedPos, dashedMat, solidMat, ticks, tickPos, tickMat };
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

const samplePos = { x: 0, y: 0, z: 0 };
const anchorVec = new Vector3();

export function mountAc7RangeOverlay(viewer: ReplayViewer, labelHost: HTMLElement, isRed: (role?: string) => boolean) {
  const group = new Group();
  group.name = "ac7-weapon-range-rings";
  group.visible = false;
  viewer.stage.scene.add(group);

  const pool: RingVisual[] = [];
  const labelNodes: HTMLDivElement[] = [];

  let altHeld = false;
  let pointerInside = false;
  let red = false;
  let lastGeometryKey = "";
  let lastRingList: WeaponRangeRing[] = [];
  let lastCenterX = 0;
  let lastCenterZ = 0;

  function setAlt(next: boolean) {
    if (altHeld === next) return;
    altHeld = next;
    if (!altHeld) hide();
    viewer.stage.invalidate();
  }

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Alt") {
      if (pointerInside && !e.ctrlKey && !e.metaKey) e.preventDefault();
      setAlt(true);
    }
  };
  const onKeyUp = (e: KeyboardEvent) => {
    if (e.key === "Alt") {
      if (pointerInside && !e.ctrlKey && !e.metaKey) e.preventDefault();
      setAlt(false);
    }
  };
  const onBlur = () => setAlt(false);
  const onVisibility = () => { if (document.hidden) setAlt(false); };

  const stageEl = viewer.stage.renderer.domElement;
  const onPointerEnter = (e: PointerEvent) => {
    pointerInside = true;
    setAlt(e.altKey);
  };
  const onPointerLeave = () => {
    pointerInside = false;
  };
  const onPointerMove = (e: PointerEvent) => {
    pointerInside = true;
    setAlt(e.altKey);
  };

  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("keyup", onKeyUp);
  window.addEventListener("blur", onBlur);
  document.addEventListener("visibilitychange", onVisibility);
  stageEl.addEventListener("pointerenter", onPointerEnter);
  stageEl.addEventListener("pointerleave", onPointerLeave);
  stageEl.addEventListener("pointermove", onPointerMove);

  function hide() {
    group.visible = false;
    for (const v of pool) {
      if (v.disc) v.disc.visible = false;
      v.solid.visible = false;
      v.dashed.visible = false;
      v.ticks.visible = false;
    }
    labelHost.hidden = true;
    for (const node of labelNodes) node.hidden = true;
    lastGeometryKey = "";
    lastRingList = [];
  }

  function ensurePool(count: number) {
    while (pool.length < count) pool.push(createRingVisual(group));
  }

  function ensureLabels(count: number) {
    while (labelNodes.length < count) {
      const node = document.createElement("div");
      node.className = "range-tag";
      node.hidden = true;
      const dist = document.createElement("strong");
      const name = document.createElement("span");
      node.append(dist, name);
      labelHost.append(node);
      labelNodes.push(node);
    }
  }

  function sampleUnitWorldXZ(unitId: number): { x: number; z: number } | null {
    const scene = viewer.scene;
    if (!scene) return null;
    const unit = scene.byId.get(unitId);
    if (!unit) return null;
    const { phase, carrier } = unitPhase(unit, viewer.time);
    if (phase === "absent") return null;
    if (phase === "carried" && carrier) {
      const host = scene.byId.get(carrier);
      if (host && sampleTrack(host.track, viewer.time, samplePos)) {
        return { x: samplePos.x, z: samplePos.z };
      }
    }
    if (sampleTrack(unit.track, viewer.time, samplePos)) {
      return { x: samplePos.x, z: samplePos.z };
    }
    return null;
  }

  function updateGeometry(cx: number, cz: number, rings: WeaponRangeRing[]) {
    const snap = viewer.surfaceSnapshot();
    if (!snap) return;
    const { bounds, height } = snap;
    const sampleY = (x: number, z: number) =>
      height(clamp(x, bounds.xmin, bounds.xmax), clamp(z, bounds.zmin, bounds.zmax)) + RING_LIFT;

    // 按半径升序排列。同半径只填一次，点阵仅取最外圈，中心和最小距离内留空。
    let outer = -1, blind = 0;
    rings.forEach((ring, i) => {
      if (isAir(ring.kind)) outer = i;
      if (ring.kind === "min") blind = ring.worldRadius;
    });
    ensurePool(rings.length);
    for (let i = 0; i < pool.length; i++) {
      const v = pool[i];
      if (v.disc) v.disc.visible = false;
      if (i >= rings.length) {
        v.solid.visible = false;
        v.dashed.visible = false;
        v.ticks.visible = false;
        continue;
      }
      const ring = rings[i];
      const { kind, worldRadius: r } = ring;
      const style = RING_STYLE[kind];
      const color = red && isAir(kind) ? (kind === "lowAir" ? 0xff598f : 0xff2969) : style.color;
      if (isAir(kind) && rings[i + 1]?.worldRadius !== r) {
        const disc = v.disc ??= createAirDisc(group);
        const { position, uv } = disc.geometry.attributes;
        for (let j = 0; j < position.count; j++) {
          const x = cx + (uv.getX(j) * 2 - 1) * r;
          const z = cz - (uv.getY(j) * 2 - 1) * r;
          position.setXYZ(j, x, sampleY(x, z), z);
        }
        position.needsUpdate = true;
        const uniforms = disc.material.uniforms;
        uniforms.uColor.value.setHex(color);
        let prev = i - 1;
        while (prev >= 0 && rings[prev].worldRadius === r) prev--;
        uniforms.uBandStart.value = clamp((rings[prev]?.worldRadius ?? 0) / r, 0.72, 0.94);
        uniforms.uDotStart.value = i === outer ? Math.max(0.19, blind / r) : 1;
        disc.visible = true;
      }

      if (style.dashed) {
        for (let s = 0; s <= SEGMENTS; s++) {
          const theta = (s / SEGMENTS) * Math.PI * 2;
          const x = cx + Math.cos(theta) * r;
          const z = cz + Math.sin(theta) * r;
          v.dashedPos[s * 3] = x;
          v.dashedPos[s * 3 + 1] = sampleY(x, z);
          v.dashedPos[s * 3 + 2] = z;
        }
        v.dashed.geometry.attributes.position.needsUpdate = true;
        v.dashedMat.color.setHex(color);
        v.dashedMat.opacity = style.opacity;
        v.dashedMat.dashSize = Math.max(8, r * 0.032);
        v.dashedMat.gapSize = Math.max(6, r * 0.022);
        v.dashed.computeLineDistances();
        v.dashed.visible = true;
        v.solid.visible = false;
      } else {
        for (let s = 0; s < SEGMENTS; s++) {
          const theta = (s / SEGMENTS) * Math.PI * 2;
          const x = cx + Math.cos(theta) * r;
          const z = cz + Math.sin(theta) * r;
          v.solidPos[s * 3] = x;
          v.solidPos[s * 3 + 1] = sampleY(x, z);
          v.solidPos[s * 3 + 2] = z;
        }
        v.solid.geometry.attributes.position.needsUpdate = true;
        v.solidMat.color.setHex(color);
        v.solidMat.opacity = style.opacity;
        v.solid.visible = true;
        v.dashed.visible = false;
      }

      // 四象限刻度短线（内向延伸 3% 半径，限定在 4～28m）
      const tickLen = clamp(r * 0.032, 4, 28);
      for (let q = 0; q < 4; q++) {
        const theta = (q * Math.PI) / 2;
        const cos = Math.cos(theta);
        const sin = Math.sin(theta);
        const ox = cx + cos * r;
        const oz = cz + sin * r;
        const ix = cx + cos * Math.max(0, r - tickLen);
        const iz = cz + sin * Math.max(0, r - tickLen);
        const base = q * 6;
        v.tickPos[base] = ox;
        v.tickPos[base + 1] = sampleY(ox, oz) + 0.2;
        v.tickPos[base + 2] = oz;
        v.tickPos[base + 3] = ix;
        v.tickPos[base + 4] = sampleY(ix, iz) + 0.2;
        v.tickPos[base + 5] = iz;
      }
      v.ticks.geometry.attributes.position.needsUpdate = true;
      v.tickMat.color.setHex(color);
      v.tickMat.opacity = style.opacity * 0.85;
      v.ticks.visible = true;
    }
    group.visible = rings.length > 0;
  }

  function updateLabels(cx: number, cz: number, rings: WeaponRangeRing[]) {
    const snap = viewer.surfaceSnapshot();
    if (!snap || !rings.length) {
      labelHost.hidden = true;
      return;
    }
    const { bounds, height } = snap;
    const sampleY = (x: number, z: number) =>
      height(clamp(x, bounds.xmin, bounds.xmax), clamp(z, bounds.zmin, bounds.zmax)) + RING_LIFT + 0.5;

    const cam = viewer.stage.camera.position;
    let fx = cx - cam.x;
    let fz = cz - cam.z;
    const len = Math.hypot(fx, fz);
    if (len > 1e-3) {
      fx /= len;
      fz /= len;
    } else {
      fx = 0;
      fz = -1;
    }
    const baseAngle = Math.atan2(fz, fx);
    const stageRect = stageEl.getBoundingClientRect();
    const hostRect = labelHost.parentElement?.getBoundingClientRect() ?? stageRect;
    const offX = stageRect.left - hostRect.left;
    const offY = stageRect.top - hostRect.top;
    const w = viewer.stage.width;
    const h = viewer.stage.height;

    const fallbackOffsets = [0, 0.35, -0.35, 0.75, -0.75, Math.PI, Math.PI + 0.4, Math.PI - 0.4];
    const placed: { idx: number; ring: WeaponRangeRing; x: number; y: number }[] = [];

    for (let i = 0; i < rings.length; i++) {
      const ring = rings[i];
      let chosen: { x: number; y: number } | null = null;
      for (const da of fallbackOffsets) {
        const angle = baseAngle + da;
        const ax = cx + Math.cos(angle) * ring.worldRadius;
        const az = cz + Math.sin(angle) * ring.worldRadius;
        anchorVec.set(ax, sampleY(ax, az), az);
        const screen = viewer.stage.toScreen(anchorVec);
        if (screen && screen.x >= 44 && screen.x <= w - 44 && screen.y >= 68 && screen.y <= h - 78) {
          chosen = screen;
          break;
        }
      }
      if (chosen) {
        placed.push({ idx: i, ring, x: offX + chosen.x, y: offY + chosen.y });
      }
    }

    // 垂直防重叠：从屏幕上方到下方扫描，同列邻近标签保持至少 38px 间距
    placed.sort((a, b) => a.y - b.y);
    for (let i = 1; i < placed.length; i++) {
      const prev = placed[i - 1];
      const curr = placed[i];
      if (Math.abs(curr.x - prev.x) < 160 && curr.y - prev.y < 38) {
        curr.y = prev.y + 38;
      }
    }

    ensureLabels(placed.length);
    labelHost.hidden = placed.length === 0;
    for (let i = 0; i < labelNodes.length; i++) {
      const node = labelNodes[i];
      if (i >= placed.length) {
        node.hidden = true;
        continue;
      }
      const item = placed[i];
      node.hidden = false;
      node.dataset.kind = item.ring.kind;
      node.dataset.faction = red && isAir(item.ring.kind) ? "enemy" : "ally";
      const [distEl, nameEl] = node.children as unknown as [HTMLElement, HTMLElement];
      distEl.textContent = `${item.ring.displayMeters}m`;
      nameEl.textContent = item.ring.label;
      node.style.transform = `translate(${Math.round(item.x)}px, ${Math.round(item.y)}px) translate(-50%, -50%)`;
    }
  }

  /** 每帧渲染前更新三维射程环几何，每帧渲染后更新屏幕投影标牌。 */
  function sync3D() {
    const uiHidden =
      viewer.root.classList.contains("rv-ui-hidden") ||
      viewer.root.classList.contains("rv-trail-mode");
    const hoveredId = viewer.hovered;
    if (!altHeld || uiHidden || hoveredId === null || !viewer.scene) {
      if (group.visible || !labelHost.hidden) {
        hide();
        viewer.stage.invalidate();
      }
      return;
    }

    const unit = viewer.scene.byId.get(hoveredId);
    if (!unit) {
      if (group.visible || !labelHost.hidden) {
        hide();
        viewer.stage.invalidate();
      }
      return;
    }

    const pos = sampleUnitWorldXZ(hoveredId);
    if (!pos) {
      if (group.visible || !labelHost.hidden) {
        hide();
        viewer.stage.invalidate();
      }
      return;
    }

    const cached = getCachedUnitArsenal(unit.unit);
    if (cached === undefined) {
      void loadUnitArsenal(unit.unit).then(() => viewer.stage.invalidate());
      if (group.visible || !labelHost.hidden) {
        hide();
        viewer.stage.invalidate();
      }
      return;
    }
    if (cached === null) {
      if (group.visible || !labelHost.hidden) {
        hide();
        viewer.stage.invalidate();
      }
      return;
    }

    const locale = getLocale();
    const radarState = radarStatusAt(unit, viewer.time);
    red = isRed(viewer.styleOf(unit.player)?.role);
    const key = `${red}|${unit.id}|${unit.unit}|${radarState}|${locale}|${Math.round(pos.x * 2)}|${Math.round(pos.z * 2)}`;
    if (key !== lastGeometryKey) {
      const loadout = resolveUnitLoadout(cached, unit.options ?? [], locale);
      lastRingList = buildWeaponRangeRings(loadout, radarState, locale);
      lastCenterX = pos.x;
      lastCenterZ = pos.z;
      lastGeometryKey = key;
      updateGeometry(pos.x, pos.z, lastRingList);
      // onFrameRender 在本帧 WebGL 渲染后触发，更新 3D 环几何后请求下一帧立即绘制
      viewer.stage.invalidate();
    }
  }

  function syncLabels() {
    if (!group.visible || !lastRingList.length) {
      if (!labelHost.hidden) labelHost.hidden = true;
      return;
    }
    for (const { disc } of pool) {
      if (disc?.visible) disc.material.uniforms.uTime.value = viewer.time;
    }
    updateLabels(lastCenterX, lastCenterZ, lastRingList);
  }

  function refresh() {
    sync3D();
    syncLabels();
  }

  return {
    sync3D,
    syncLabels,
    refresh,
    setAltForTest(on: boolean) { setAlt(on); },
    dispose() {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("blur", onBlur);
      document.removeEventListener("visibilitychange", onVisibility);
      stageEl.removeEventListener("pointerenter", onPointerEnter);
      stageEl.removeEventListener("pointerleave", onPointerLeave);
      stageEl.removeEventListener("pointermove", onPointerMove);
      group.removeFromParent();
      for (const v of pool) {
        v.disc?.geometry.dispose();
        v.disc?.material.dispose();
        v.solid.geometry.dispose();
        v.solidMat.dispose();
        v.dashed.geometry.dispose();
        v.dashedMat.dispose();
        v.ticks.geometry.dispose();
        v.tickMat.dispose();
      }
      labelHost.replaceChildren();
    },
  };
}
