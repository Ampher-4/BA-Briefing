// 《皇牌空战 7》按住 Alt + 鼠标悬停时的三维贴地全息武器射程环与屏幕投影标牌层。
// - 独立挂载于 viewer.stage.scene 与页面 DOM，不改动 BAX 共享渲染器核心；
// - 敌方为绯红/玫红 AC7 威胁环，友方为冰蓝/青色 AC7 覆盖环，带外圈双层精细虚线、
//   向内平滑逐渐黯淡的平行斜纹带与暗化内部微点阵；
// - 惰性读取 public/arsenal/units/<unitId>.json，并随回放时刻的实时防空雷达状态动态切换射程。

import {
  BufferAttribute,
  BufferGeometry,
  Color,
  DoubleSide,
  Group,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  Points,
  PointsMaterial,
  ShaderMaterial,
  Vector3,
} from "three";

import { getLocale } from "./i18n";
import { getCachedUnitArsenal, loadUnitArsenal } from "./arsenal/loader";
import { buildWeaponRangeRings, resolveUnitLoadout } from "./arsenal/resolver";
import type { RangeRingKind, WeaponRangeRing } from "./arsenal/types";
import type { ReplayViewer } from "./replay";
import { radarStatusAt, sampleTrack, unitPhase } from "./replay/scene";

const ANGULAR_SEGS = 128;
const RADIAL_FRACS = [0, 0.14, 0.28, 0.42, 0.56, 0.68, 0.78, 0.86, 0.92, 0.965, 1.0];
const RADIAL_COUNT = RADIAL_FRACS.length;
const DISC_VERT_COUNT = RADIAL_COUNT * (ANGULAR_SEGS + 1);
const OUTER_MAX_DASHES = 160;
const INNER_DASHES = 128;
const RING_LIFT = 1.6;

interface RingPaletteEntry {
  core: [number, number, number]; // linear RGB for shader interior/hatch
  rim: [number, number, number];  // linear RGB for crisp outer edge & diagonal hatch tips
  outerDash: number;
  innerDash: number;
  outerOpacity: number;
  innerOpacity: number;
}

const ENEMY_PALETTE: Record<RangeRingKind, RingPaletteEntry> = {
  highAir: {
    core: [0.85, 0.025, 0.14],
    rim: [0.98, 0.045, 0.22],
    outerDash: 0xeb2464,
    innerDash: 0xc21850,
    outerOpacity: 0.90,
    innerOpacity: 0.48,
  },
  lowAir: {
    core: [0.92, 0.035, 0.18],
    rim: [1.02, 0.065, 0.26],
    outerDash: 0xf53274,
    innerDash: 0xcf1e5a,
    outerOpacity: 0.88,
    innerOpacity: 0.46,
  },
  ground: {
    core: [0.96, 0.05, 0.20],
    rim: [1.05, 0.085, 0.29],
    outerDash: 0xff4280,
    innerDash: 0xd82864,
    outerOpacity: 0.88,
    innerOpacity: 0.44,
  },
  min: {
    core: [0.92, 0.16, 0.06],
    rim: [1.05, 0.24, 0.10],
    outerDash: 0xff6e48,
    innerDash: 0xff6e48,
    outerOpacity: 0.86,
    innerOpacity: 0.0,
  },
};

const ALLY_PALETTE: Record<RangeRingKind, RingPaletteEntry> = {
  highAir: {
    core: [0.02, 0.18, 0.88],
    rim: [0.04, 0.34, 1.05],
    outerDash: 0x2490ff,
    innerDash: 0x1668cc,
    outerOpacity: 0.90,
    innerOpacity: 0.48,
  },
  lowAir: {
    core: [0.03, 0.36, 0.92],
    rim: [0.06, 0.54, 1.08],
    outerDash: 0x36bfff,
    innerDash: 0x1e8cd4,
    outerOpacity: 0.88,
    innerOpacity: 0.46,
  },
  ground: {
    core: [0.05, 0.48, 0.96],
    rim: [0.10, 0.68, 1.12],
    outerDash: 0x4ed2ff,
    innerDash: 0x289ed6,
    outerOpacity: 0.88,
    innerOpacity: 0.44,
  },
  min: {
    core: [0.92, 0.28, 0.05],
    rim: [1.05, 0.40, 0.10],
    outerDash: 0xff9242,
    innerDash: 0xff9242,
    outerOpacity: 0.86,
    innerOpacity: 0.0,
  },
};

// 预先计算极坐标单元局部坐标与共享索引表，避免每次更新分配内存
const SHARED_LOCAL = new Float32Array(DISC_VERT_COUNT * 2);
const SHARED_INDICES = new Uint16Array((RADIAL_COUNT - 1) * ANGULAR_SEGS * 6);
{
  let v = 0;
  for (let ri = 0; ri < RADIAL_COUNT; ri++) {
    const frac = RADIAL_FRACS[ri];
    for (let ai = 0; ai <= ANGULAR_SEGS; ai++) {
      const theta = (ai / ANGULAR_SEGS) * Math.PI * 2;
      SHARED_LOCAL[v * 2] = Math.cos(theta) * frac;
      SHARED_LOCAL[v * 2 + 1] = Math.sin(theta) * frac;
      v++;
    }
  }
  let idx = 0;
  const stride = ANGULAR_SEGS + 1;
  for (let ri = 0; ri < RADIAL_COUNT - 1; ri++) {
    for (let ai = 0; ai < ANGULAR_SEGS; ai++) {
      const a = ri * stride + ai;
      const b = a + 1;
      const c = (ri + 1) * stride + ai;
      const d = c + 1;
      SHARED_INDICES[idx++] = a;
      SHARED_INDICES[idx++] = c;
      SHARED_INDICES[idx++] = b;
      SHARED_INDICES[idx++] = b;
      SHARED_INDICES[idx++] = c;
      SHARED_INDICES[idx++] = d;
    }
  }
}

const DISC_VERTEX_SHADER = /* glsl */ `
  attribute vec2 aLocal;
  varying vec2 vLocal;
  void main() {
    vLocal = aLocal;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const DISC_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColor;
  uniform vec3 uRimColor;
  uniform float uTime;
  uniform float uBandInner;
  uniform float uStripeFreq;
  uniform float uDotFreq;
  uniform float uHasInterior;
  uniform float uInnerCut;
  uniform float uIsMin;
  uniform float uGain;
  varying vec2 vLocal;

  void main() {
    float d = length(vLocal);
    if (d > 1.0) discard;

    // 1. 外缘精细亮边
    float rimLine = smoothstep(0.974, 0.990, d) * (1.0 - smoothstep(0.996, 1.0, d)) * 0.58;

    // 2. 外圈平行斜纹带：从外缘向内平滑逐渐黯淡，无生硬截断
    float diagCoord = (vLocal.x * 0.68 + vLocal.y * 0.73) * uStripeFreq;
    float diagFw = max(fwidth(diagCoord), 0.015);
    float stripe = 1.0 - smoothstep(0.20, 0.20 + diagFw * 1.15, abs(fract(diagCoord) - 0.5));
    float tBand = clamp((d - uBandInner) / max(0.03, 0.985 - uBandInner), 0.0, 1.0);
    float inwardFade = pow(tBand, 1.9);
    float outerClip = 1.0 - smoothstep(0.982, 0.998, d);
    float pulse = 0.95 + 0.05 * sin(uTime * 1.6 - d * 6.0);
    float bandAlpha = outerClip * inwardFade * (0.04 + stripe * 0.72) * pulse;
    if (uIsMin > 0.5) {
      bandAlpha *= 0.42;
      rimLine *= 0.65;
    }

    // 3. 暗化版内部微点阵（仅最外层有效火力环绘制，且避开最小射界盲区）
    float interiorAlpha = 0.0;
    if (uHasInterior > 0.5) {
      float cutMask = uInnerCut > 0.001 ? smoothstep(uInnerCut, uInnerCut + 0.025, d) : 1.0;
      float insideMask = cutMask * (1.0 - smoothstep(0.92, 0.985, d));
      vec2 dotUv = vLocal * uDotFreq;
      vec2 dotCell = fract(dotUv) - 0.5;
      float dotFw = max(length(fwidth(dotUv)), 0.02);
      float microDot = 1.0 - smoothstep(0.10, 0.10 + dotFw * 0.85, length(dotCell));
      float innerFade = mix(0.24, 0.74, smoothstep(0.10, 0.88, d));
      interiorAlpha = insideMask * (0.012 + microDot * 0.056) * innerFade;
    }

    float totalAlpha = clamp((bandAlpha + rimLine + interiorAlpha) * uGain, 0.0, 0.86);
    if (totalAlpha < 0.003) discard;

    // 4. 克制 HDR 泛光：突出外缘与斜纹尖端，内部点阵刻意压暗，避免泛白糊掉斜纹
    float hdr = 1.0 + (outerClip * inwardFade * stripe * 0.18 + rimLine * 0.26);
    vec3 col = mix(uColor * 0.62, uRimColor * hdr, clamp(bandAlpha * 1.35 + rimLine * 1.6, 0.0, 1.0));
    gl_FragColor = vec4(col, totalAlpha);
  }
`;

interface RingVisual {
  disc: Mesh;
  discPos: Float32Array;
  discMat: ShaderMaterial;
  outerDash: LineSegments;
  outerDashPos: Float32Array;
  outerDashMat: LineBasicMaterial;
  innerDash: LineSegments;
  innerDashPos: Float32Array;
  innerDashMat: LineBasicMaterial;
  ticks: LineSegments;
  tickPos: Float32Array;
  tickMat: LineBasicMaterial;
}

function createRingVisual(parent: Group, index: number): RingVisual {
  // A. 贴地极坐标圆盘/斜纹着色器网格
  const discPos = new Float32Array(DISC_VERT_COUNT * 3);
  const discGeo = new BufferGeometry();
  discGeo.setAttribute("position", new BufferAttribute(discPos, 3));
  discGeo.setAttribute("aLocal", new BufferAttribute(SHARED_LOCAL, 2));
  discGeo.setIndex(new BufferAttribute(SHARED_INDICES, 1));

  const discMat = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
    uniforms: {
      uColor: { value: new Color().setRGB(0.10, 0.68, 0.98) },
      uRimColor: { value: new Color().setRGB(0.46, 0.88, 1.0) },
      uTime: { value: 0 },
      uBandInner: { value: 0.68 },
      uStripeFreq: { value: 32 },
      uDotFreq: { value: 32 },
      uHasInterior: { value: 0 },
      uInnerCut: { value: 0 },
      uIsMin: { value: 0 },
      uGain: { value: 1 },
    },
    vertexShader: DISC_VERTEX_SHADER,
    fragmentShader: DISC_FRAGMENT_SHADER,
  });
  const disc = new Mesh(discGeo, discMat);
  disc.frustumCulled = false;
  disc.renderOrder = 4.5 + index * 0.01;
  disc.visible = false;

  // B. 贴地外层精细虚线边界环
  const outerDashPos = new Float32Array(OUTER_MAX_DASHES * 2 * 3);
  const outerDashGeo = new BufferGeometry();
  outerDashGeo.setAttribute("position", new BufferAttribute(outerDashPos, 3));
  const outerDashMat = new LineBasicMaterial({
    color: 0x68dcff,
    transparent: true,
    opacity: 0.90,
    depthWrite: false,
  });
  const outerDash = new LineSegments(outerDashGeo, outerDashMat);
  outerDash.frustumCulled = false;
  outerDash.renderOrder = 4.65 + index * 0.01;
  outerDash.visible = false;

  // C. 贴地内副虚线边界环（双虚线外轮廓）
  const innerDashPos = new Float32Array(INNER_DASHES * 2 * 3);
  const innerDashGeo = new BufferGeometry();
  innerDashGeo.setAttribute("position", new BufferAttribute(innerDashPos, 3));
  const innerDashMat = new LineBasicMaterial({
    color: 0x36b2e6,
    transparent: true,
    opacity: 0.46,
    depthWrite: false,
  });
  const innerDash = new LineSegments(innerDashGeo, innerDashMat);
  innerDash.frustumCulled = false;
  innerDash.renderOrder = 4.64 + index * 0.01;
  innerDash.visible = false;

  // D. 四象限方位微标尺（8 个端点 = 4 段短刻度）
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
  ticks.renderOrder = 4.7 + index * 0.01;
  ticks.visible = false;

  parent.add(disc, outerDash, innerDash, ticks);
  return {
    disc,
    discPos,
    discMat,
    outerDash,
    outerDashPos,
    outerDashMat,
    innerDash,
    innerDashPos,
    innerDashMat,
    ticks,
    tickPos,
    tickMat,
  };
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

const samplePos = { x: 0, y: 0, z: 0 };
const anchorVec = new Vector3();

export function mountAc7RangeOverlay(viewer: ReplayViewer, labelHost: HTMLElement) {
  const group = new Group();
  group.name = "ac7-weapon-range-rings";
  group.visible = false;
  viewer.stage.scene.add(group);

  // 中心微光定位点
  const beaconPos = new Float32Array(3);
  const beaconGeo = new BufferGeometry();
  beaconGeo.setAttribute("position", new BufferAttribute(beaconPos, 3));
  const beaconMat = new PointsMaterial({
    color: 0xc8f0ff,
    size: 5,
    sizeAttenuation: false,
    transparent: true,
    opacity: 0.9,
    depthWrite: false,
  });
  const beacon = new Points(beaconGeo, beaconMat);
  beacon.frustumCulled = false;
  beacon.renderOrder = 4.8;
  beacon.visible = false;
  group.add(beacon);

  const pool: RingVisual[] = [];
  const labelNodes: HTMLDivElement[] = [];

  let altHeld = false;
  let pointerInside = false;
  let lastGeometryKey = "";
  let lastRingList: WeaponRangeRing[] = [];
  let lastCenterX = 0;
  let lastCenterZ = 0;
  let lastIsEnemy = false;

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
    beacon.visible = false;
    for (const v of pool) {
      v.disc.visible = false;
      v.outerDash.visible = false;
      v.innerDash.visible = false;
      v.ticks.visible = false;
    }
    labelHost.hidden = true;
    for (const node of labelNodes) node.hidden = true;
    lastGeometryKey = "";
    lastRingList = [];
  }

  function ensurePool(count: number) {
    while (pool.length < count) pool.push(createRingVisual(group, pool.length));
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

  function writeDottedCircle(
    target: Float32Array,
    cx: number,
    cz: number,
    radius: number,
    dashes: number,
    duty: number,
    sampleY: (x: number, z: number) => number,
    yExtra: number,
  ) {
    let ptr = 0;
    for (let i = 0; i < dashes; i++) {
      const a0 = (i / dashes) * Math.PI * 2;
      const a1 = ((i + duty) / dashes) * Math.PI * 2;
      const x0 = cx + Math.cos(a0) * radius;
      const z0 = cz + Math.sin(a0) * radius;
      const x1 = cx + Math.cos(a1) * radius;
      const z1 = cz + Math.sin(a1) * radius;
      target[ptr++] = x0;
      target[ptr++] = sampleY(x0, z0) + yExtra;
      target[ptr++] = z0;
      target[ptr++] = x1;
      target[ptr++] = sampleY(x1, z1) + yExtra;
      target[ptr++] = z1;
    }
  }

  function updateGeometry(cx: number, cz: number, rings: WeaponRangeRing[], isEnemy: boolean) {
    const snap = viewer.surfaceSnapshot();
    if (!snap) return;
    const { bounds, height } = snap;
    const sampleY = (x: number, z: number) =>
      height(clamp(x, bounds.xmin, bounds.xmax), clamp(z, bounds.zmin, bounds.zmax)) + RING_LIFT;

    const palette = isEnemy ? ENEMY_PALETTE : ALLY_PALETTE;

    // 找出最外层非盲区火力环（仅由其绘制暗化微点阵内部，避免多层叠加过亮）与最大最小射界盲区半径
    let outerCombatIdx = -1;
    let maxMinRadius = 0;
    for (let i = 0; i < rings.length; i++) {
      if (rings[i].kind === "min") {
        maxMinRadius = Math.max(maxMinRadius, rings[i].worldRadius);
      } else {
        outerCombatIdx = i;
      }
    }

    ensurePool(rings.length);
    for (let i = 0; i < pool.length; i++) {
      const v = pool[i];
      if (i >= rings.length) {
        v.disc.visible = false;
        v.outerDash.visible = false;
        v.innerDash.visible = false;
        v.ticks.visible = false;
        continue;
      }

      const ring = rings[i];
      const style = palette[ring.kind];
      const r = ring.worldRadius;
      const isMin = ring.kind === "min";

      // 寻找内侧相邻更小半径环，动态收束斜纹渐隐内界，避免紧密嵌套的步兵多环相互糊住
      let prevR = 0;
      for (let j = i - 1; j >= 0; j--) {
        if (rings[j].worldRadius < r - 1) {
          prevR = rings[j].worldRadius;
          break;
        }
      }
      const bandInner = isMin
        ? 0.84
        : prevR > 0
          ? clamp(Math.max(0.68, (prevR + (r - prevR) * 0.14) / r), 0.68, 0.90)
          : 0.68;

      const hasInterior = !isMin && i === outerCombatIdx ? 1 : 0;
      const innerCut = hasInterior > 0 && maxMinRadius > 0 && maxMinRadius < r
        ? clamp(maxMinRadius / r, 0, 0.92)
        : 0;
      const radiusFactor = clamp((r - 150) / 3600, 0, 1);
      const stripeFreq = 26 + 24 * radiusFactor;
      const dotFreq = 26 + 22 * radiusFactor;

      // 1. 更新贴地极坐标圆盘网格顶点（含轻微层级抬高防 Z-fighting）
      const layerLift = i * 0.06;
      for (let vi = 0; vi < DISC_VERT_COUNT; vi++) {
        const lx = SHARED_LOCAL[vi * 2];
        const lz = SHARED_LOCAL[vi * 2 + 1];
        const wx = cx + lx * r;
        const wz = cz + lz * r;
        v.discPos[vi * 3] = wx;
        v.discPos[vi * 3 + 1] = sampleY(wx, wz) + layerLift;
        v.discPos[vi * 3 + 2] = wz;
      }
      v.disc.geometry.attributes.position.needsUpdate = true;
      v.discMat.uniforms.uColor.value.setRGB(style.core[0], style.core[1], style.core[2]);
      v.discMat.uniforms.uRimColor.value.setRGB(style.rim[0], style.rim[1], style.rim[2]);
      v.discMat.uniforms.uTime.value = viewer.time;
      v.discMat.uniforms.uBandInner.value = bandInner;
      v.discMat.uniforms.uStripeFreq.value = stripeFreq;
      v.discMat.uniforms.uDotFreq.value = dotFreq;
      v.discMat.uniforms.uHasInterior.value = hasInterior;
      v.discMat.uniforms.uInnerCut.value = innerCut;
      v.discMat.uniforms.uIsMin.value = isMin ? 1 : 0;
      v.discMat.uniforms.uGain.value = 1;
      v.disc.visible = true;

      // 2. 更新贴地外层精细虚线环（对标 AC7 双虚线轮廓）
      const outerCount = isMin ? 64 : OUTER_MAX_DASHES;
      const outerDuty = isMin ? 0.48 : 0.54;
      writeDottedCircle(v.outerDashPos, cx, cz, r, outerCount, outerDuty, sampleY, layerLift + 0.22);
      v.outerDash.geometry.attributes.position.needsUpdate = true;
      v.outerDash.geometry.setDrawRange(0, outerCount * 2);
      v.outerDashMat.color.setHex(style.outerDash);
      v.outerDashMat.opacity = style.outerOpacity;
      v.outerDash.visible = true;

      // 3. 更新贴地内副虚线环（非盲区火力环启用）
      if (!isMin && style.innerOpacity > 0) {
        writeDottedCircle(v.innerDashPos, cx, cz, r * 0.968, INNER_DASHES, 0.66, sampleY, layerLift + 0.16);
        v.innerDash.geometry.attributes.position.needsUpdate = true;
        v.innerDash.geometry.setDrawRange(0, INNER_DASHES * 2);
        v.innerDashMat.color.setHex(style.innerDash);
        v.innerDashMat.opacity = style.innerOpacity;
        v.innerDash.visible = true;
      } else {
        v.innerDash.visible = false;
      }

      // 4. 四象限方位微刻度短线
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
        v.tickPos[base + 1] = sampleY(ox, oz) + layerLift + 0.24;
        v.tickPos[base + 2] = oz;
        v.tickPos[base + 3] = ix;
        v.tickPos[base + 4] = sampleY(ix, iz) + layerLift + 0.24;
        v.tickPos[base + 5] = iz;
      }
      v.ticks.geometry.attributes.position.needsUpdate = true;
      v.tickMat.color.setHex(style.outerDash);
      v.tickMat.opacity = style.outerOpacity * 0.78;
      v.ticks.visible = true;
    }

    // 中心定位信标点
    if (rings.length > 0) {
      beaconPos[0] = cx;
      beaconPos[1] = sampleY(cx, cz) + 0.38;
      beaconPos[2] = cz;
      beacon.geometry.attributes.position.needsUpdate = true;
      beaconMat.color.setHex(isEnemy ? 0xff70a4 : 0x9ceeff);
      beacon.visible = true;
    } else {
      beacon.visible = false;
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
    const faction = lastIsEnemy ? "enemy" : "ally";
    for (let i = 0; i < labelNodes.length; i++) {
      const node = labelNodes[i];
      if (i >= placed.length) {
        node.hidden = true;
        continue;
      }
      const item = placed[i];
      node.hidden = false;
      node.dataset.kind = item.ring.kind;
      node.dataset.faction = faction;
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
    const isEnemy = viewer.unitCard(unit.id)?.owner?.role === "enemy";
    const key = `${unit.id}|${unit.unit}|${isEnemy ? "e" : "a"}|${radarState}|${locale}|${Math.round(pos.x * 2)}|${Math.round(pos.z * 2)}`;
    if (key !== lastGeometryKey) {
      const loadout = resolveUnitLoadout(cached, unit.options ?? [], locale);
      lastRingList = buildWeaponRangeRings(loadout, radarState, locale);
      lastCenterX = pos.x;
      lastCenterZ = pos.z;
      lastIsEnemy = isEnemy;
      lastGeometryKey = key;
      updateGeometry(pos.x, pos.z, lastRingList, isEnemy);
      // onFrameRender 在本帧 WebGL 渲染后触发，更新 3D 环几何后请求下一帧立即绘制
      viewer.stage.invalidate();
    }
  }

  function syncLabels() {
    if (!group.visible || !lastRingList.length) {
      if (!labelHost.hidden) labelHost.hidden = true;
      return;
    }
    // 随回放时间平稳推进斜纹脉冲相位，暂停时不主动触发额外重绘
    const nowTime = viewer.time;
    for (let i = 0; i < lastRingList.length && i < pool.length; i++) {
      if (pool[i].disc.visible) pool[i].discMat.uniforms.uTime.value = nowTime;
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
      beacon.geometry.dispose();
      beaconMat.dispose();
      for (const v of pool) {
        v.disc.geometry.dispose();
        v.discMat.dispose();
        v.outerDash.geometry.dispose();
        v.outerDashMat.dispose();
        v.innerDash.geometry.dispose();
        v.innerDashMat.dispose();
        v.ticks.geometry.dispose();
        v.tickMat.dispose();
      }
      labelHost.replaceChildren();
    },
  };
}
