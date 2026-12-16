// 《皇牌空战 7》三维全息测绘层（对齐 04 实战地图）：
// 在原生 Broken Arrow 世界米制 Bounds 上绘制光学玻璃底板、贴地精密网格、十字准星、
// 双轨游标刻度框、字母数字标尺与双级矢量等高线，同时导出供小地图与单测使用的纯坐标函数。

import {
  BufferGeometry,
  CanvasTexture,
  Color,
  Float32BufferAttribute,
  Group,
  Line,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  PlaneGeometry,
  Points,
  PointsMaterial,
  ShaderMaterial,
} from "three";

import type { Bounds } from "./terrain";
import { atlasSeparation, buildAtlas } from "./ac7-atlas";
import type { ReplayStage } from "./stage";

export interface GridSpec {
  cols: number;
  rows: number;
  stepX: number;
  stepZ: number;
  widthX: number;
  depthZ: number;
  centerX: number;
  centerZ: number;
  maxSpan: number;
  /** 1 个原型单位对应的世界米数（9000m 地图约为 90m）。 */
  unitScale: number;
}

export function computeGridSpec(bounds: Bounds): GridSpec {
  const widthX = Math.max(1, bounds.xmax - bounds.xmin);
  const depthZ = Math.max(1, bounds.zmax - bounds.zmin);
  const maxSpan = Math.max(widthX, depthZ);
  const unitScale = maxSpan / 100;
  const baseStep = maxSpan / 10;
  const cols = Math.max(4, Math.round(widthX / baseStep));
  const rows = Math.max(4, Math.round(depthZ / baseStep));
  return {
    cols,
    rows,
    stepX: widthX / cols,
    stepZ: depthZ / rows,
    widthX,
    depthZ,
    centerX: (bounds.xmin + bounds.xmax) / 2,
    centerZ: (bounds.zmin + bounds.zmax) / 2,
    maxSpan,
    unitScale,
  };
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/** 将世界坐标 (x, z) 换算为小地图百分比位置 (u, v) ∈ [0, 100]。 */
export function worldToMinimap(x: number, z: number, bounds: Bounds): { u: number; v: number } {
  const w = Math.max(1e-6, bounds.xmax - bounds.xmin);
  const d = Math.max(1e-6, bounds.zmax - bounds.zmin);
  return {
    u: clamp(((x - bounds.xmin) / w) * 100, 0, 100),
    v: clamp(((z - bounds.zmin) / d) * 100, 0, 100),
  };
}

/** 将小地图百分比位置 (u, v) ∈ [0, 100] 还原为世界坐标 (x, z)。 */
export function minimapToWorld(u: number, v: number, bounds: Bounds): { x: number; z: number } {
  const nu = clamp(u, 0, 100) / 100;
  const nv = clamp(v, 0, 100) / 100;
  return {
    x: bounds.xmin + nu * (bounds.xmax - bounds.xmin),
    z: bounds.zmin + nv * (bounds.zmax - bounds.zmin),
  };
}

export interface ContourMeshData {
  minor: Float32Array;
  major: Float32Array;
  interval: number;
  minY: number;
  maxY: number;
}

/** 在地图高度场上按双三角形步进提取普通等高线与主等高线（每 3 档一条）。 */
export function marchContours(
  bounds: Bounds,
  heightAt: (x: number, z: number) => number,
  cols = 140,
  rows = 140,
): ContourMeshData {
  const widthX = Math.max(1, bounds.xmax - bounds.xmin);
  const depthZ = Math.max(1, bounds.zmax - bounds.zmin);
  const grid = new Float32Array((cols + 1) * (rows + 1));
  let minY = Infinity;
  let maxY = -Infinity;
  for (let r = 0; r <= rows; r++) {
    const z = bounds.zmin + (r / rows) * depthZ;
    for (let c = 0; c <= cols; c++) {
      const x = bounds.xmin + (c / cols) * widthX;
      const h = heightAt(x, z);
      const safe = Number.isFinite(h) ? h : 0;
      grid[r * (cols + 1) + c] = safe;
      if (safe < minY) minY = safe;
      if (safe > maxY) maxY = safe;
    }
  }
  if (!Number.isFinite(minY) || !Number.isFinite(maxY)) {
    return { minor: new Float32Array(0), major: new Float32Array(0), interval: 4, minY: 0, maxY: 0 };
  }
  const relief = maxY - minY;
  if (relief < 0.75) {
    return { minor: new Float32Array(0), major: new Float32Array(0), interval: 4, minY, maxY };
  }
  const interval = relief > 360 ? 12 : relief > 200 ? 8 : relief > 110 ? 6 : 4;
  const base = Math.floor(minY / interval) * interval + 0.5;
  const maxLevels = Math.min(72, Math.ceil((maxY - base) / interval) + 1);
  const minor: number[] = [];
  const major: number[] = [];

  type Sample = { x: number; z: number; h: number };
  const sampleAt = (c: number, r: number): Sample => ({
    x: bounds.xmin + (c / cols) * widthX,
    z: bounds.zmin + (r / rows) * depthZ,
    h: grid[r * (cols + 1) + c],
  });

  const emitTriangle = (a: Sample, b: Sample, c: Sample) => {
    const loH = Math.min(a.h, b.h, c.h);
    const hiH = Math.max(a.h, b.h, c.h);
    const start = Math.max(0, Math.ceil((loH - base) / interval));
    const end = Math.min(maxLevels - 1, Math.floor((hiH - base) / interval));
    for (let idx = start; idx <= end; idx++) {
      const level = base + idx * interval;
      const isMajor = idx % 3 === 0;
      const target = isMajor ? major : minor;
      const lift = isMajor ? 1.15 : 0.75;
      let hit = 0;
      let x0 = 0, z0 = 0, x1 = 0, z1 = 0;
      const edges: [Sample, Sample][] = [[a, b], [b, c], [c, a]];
      for (const [p, q] of edges) {
        if ((p.h < level) === (q.h < level)) continue;
        const denom = q.h - p.h;
        if (Math.abs(denom) < 1e-6) continue;
        const f = (level - p.h) / denom;
        const px = p.x + (q.x - p.x) * f;
        const pz = p.z + (q.z - p.z) * f;
        if (hit === 0) { x0 = px; z0 = pz; }
        else { x1 = px; z1 = pz; }
        hit++;
      }
      if (hit === 2) {
        target.push(x0, level + lift, z0, x1, level + lift, z1);
      }
    }
  };

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const a = sampleAt(c, r);
      const b = sampleAt(c + 1, r);
      const d = sampleAt(c, r + 1);
      const e = sampleAt(c + 1, r + 1);
      emitTriangle(a, b, d);
      emitTriangle(b, e, d);
    }
  }

  return {
    minor: Float32Array.from(minor),
    major: Float32Array.from(major),
    interval,
    minY,
    maxY,
  };
}

function addLineSegments(
  group: Group,
  vertices: ArrayLike<number>,
  color: Color | number,
  opacity: number,
  renderOrder: number,
) {
  if (!vertices.length) return null;
  const geo = new BufferGeometry();
  const array = vertices instanceof Float32Array ? vertices : Float32Array.from(vertices);
  geo.setAttribute("position", new Float32BufferAttribute(array, 3));
  const mat = new LineBasicMaterial({
    color,
    opacity,
    transparent: opacity < 1,
    depthWrite: false,
  });
  const lines = new LineSegments(geo, mat);
  lines.renderOrder = renderOrder;
  group.add(lines);
  return lines;
}

function buildOpticalSubstrate(group: Group, spec: GridSpec, baseY: number) {
  const extent = spec.maxSpan * 24;
  const geo = new PlaneGeometry(extent, extent).rotateX(-Math.PI / 2);
  const mat = new ShaderMaterial({
    transparent: false,
    depthWrite: true,
    uniforms: {
      uCenter: { value: [spec.centerX, spec.centerZ] },
      uScale: { value: spec.unitScale },
      uLampTint: { value: new Color(0x2d8cff) },
      uTime: { value: 0 },
    },
    vertexShader: /* glsl */ `
      varying vec3 vWorld;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,
    fragmentShader: /* glsl */ `
      uniform vec2 uCenter;
      uniform float uScale;
      uniform vec3 uLampTint;
      uniform float uTime;
      varying vec3 vWorld;
      void main() {
        vec2 p = (vWorld.xz - uCenter) / max(uScale, 1.0);
        float dist = length(p);
        float fade = 1.0 - smoothstep(385.0, 955.0, dist);

        vec2 majorCell = abs(fract(p / 10.0 + 0.5) - 0.5) * 10.0;
        vec2 fw = max(fwidth(p), vec2(0.02));
        vec2 pixel = majorCell / fw;
        float majorLine = 1. - smoothstep(.0, .85, min(pixel.x, pixel.y));
        float crosshair = (1. - smoothstep(.0, .95, min(pixel.x, pixel.y))) *
                          (1. - smoothstep(.27, .42, max(majorCell.x, majorCell.y)));
        float aa = max(fw.x, fw.y);
        // 经纬线之间的成对光点随距离合并，保留主刻度，抑制斜视时的摩尔纹。
        vec2 cell = abs(fract(p / 2.5) - .5) * 2.5;
        vec2 pair = vec2(cell.x, abs(cell.y - .14));
        float dots = 1. - smoothstep(.0, .058 + .69 * aa, length(pair));
        float meridian = 1. - smoothstep(.0, .65 * fw.x, 1.25 - cell.x);
        float detail = 1. - smoothstep(.35, .95, aa);
        float scan = pow(.5 + .5 * cos(p.y * .117 - uTime * .68), 42.);
        float ruler = 1. - smoothstep(.0, fw.y * .95, abs(mod(p.y + 30., 60.) - 30.));
        float dash = 1. - smoothstep(.6, .82, abs(mod(p.x + 1.25, 2.5) - 1.25));
        float ticks = (1. - smoothstep(.0, .72 * fw.x, 1.25 - cell.x)) *
                      (1. - smoothstep(.5, .55 + aa, abs(mod(p.y + 30., 60.) - 30.)));

        float sideWash = smoothstep(42.0, 120.0, abs(p.x)) * exp(-abs(p.y - 20.0) * 0.022) * fade;
        float tableSheen = exp(-dist * 0.018) * 0.006;

        vec3 col = vec3(.0016, .0034, .008);
        col += (majorLine * .08 + crosshair * .93 + ruler * dash * .7 + ticks * detail * .32)
             * fade * vec3(.115, .164, .213);
        col += (dots * (.51 + .46 * scan) + meridian * .057) * detail * fade * vec3(.15, .21, .26);
        col += vec3(.0014, .003, .006) * scan * fade;
        col += uLampTint * (sideWash * 0.016 + tableSheen);

        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new Mesh(geo, mat);
  mesh.position.set(spec.centerX, baseY, spec.centerZ);
  mesh.renderOrder = -3;
  group.add(mesh);
  return mat;
}

function buildRulerLabels(group: Group, bounds: Bounds, spec: GridSpec, frameY: number) {
  if (typeof document === "undefined") return;
  const s = spec.unitScale;

  const makeStrip = (
    cw: number,
    ch: number,
    worldW: number,
    worldH: number,
    draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void,
    pos: [number, number, number],
  ) => {
    const canvas = document.createElement("canvas");
    canvas.width = cw;
    canvas.height = ch;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, cw, ch);
    ctx.fillStyle = "#c8ecff";
    ctx.textBaseline = "middle";
    ctx.textAlign = "center";
    draw(ctx, cw, ch);
    const texture = new CanvasTexture(canvas);
    texture.anisotropy = 4;
    const geo = new PlaneGeometry(worldW, worldH).rotateX(-Math.PI / 2);
    const mat = new MeshBasicMaterial({
      map: texture,
      transparent: true,
      opacity: 0.82,
      depthWrite: false,
    });
    const mesh = new Mesh(geo, mat);
    mesh.position.set(...pos);
    mesh.renderOrder = 2;
    group.add(mesh);
  };

  const letters = Array.from({ length: spec.cols }, (_, i) => String.fromCharCode(65 + i));
  makeStrip(
    2048,
    128,
    spec.widthX + 6 * s,
    5.4 * s,
    (ctx, w, h) => {
      const pad = ((3 * s) / (spec.widthX + 6 * s)) * w;
      const spanPx = w - pad * 2;
      ctx.font = "600 44px 'Cascadia Mono', Consolas, monospace";
      letters.forEach((ch, idx) => {
        ctx.fillText(ch, pad + ((idx + 0.5) / spec.cols) * spanPx, h * 0.62);
      });
      ctx.font = "500 22px 'Cascadia Mono', Consolas, monospace";
      ctx.globalAlpha = 0.72;
      "ABCDEFGHIJ".split("").forEach((ch, idx) => {
        ctx.fillText(ch, pad + ((idx + 0.5) / (spec.cols * 10)) * spanPx, h * 0.18);
      });
    },
    [spec.centerX, frameY + 0.5, bounds.zmax + 4.0 * s],
  );

  makeStrip(
    1024,
    64,
    spec.widthX + 4 * s,
    3.5 * s,
    (ctx, w, h) => {
      const pad = ((2 * s) / (spec.widthX + 4 * s)) * w;
      const spanPx = w - pad * 2;
      ctx.font = "500 26px 'Cascadia Mono', Consolas, monospace";
      ctx.globalAlpha = 0.62;
      letters.forEach((ch, idx) => {
        ctx.fillText(ch, pad + ((idx + 0.5) / spec.cols) * spanPx, h * 0.5);
      });
    },
    [spec.centerX, frameY + 0.5, bounds.zmin - 3.2 * s],
  );

  makeStrip(
    128,
    2048,
    5.0 * s,
    spec.depthZ + 6 * s,
    (ctx, w, h) => {
      const pad = ((3 * s) / (spec.depthZ + 6 * s)) * h;
      const spanPx = h - pad * 2;
      ctx.font = "600 42px 'Cascadia Mono', Consolas, monospace";
      for (let idx = 0; idx < spec.rows; idx++) {
        ctx.fillText(String(idx + 1), w * 0.42, pad + ((idx + 0.5) / spec.rows) * spanPx);
      }
    },
    [bounds.xmin - 3.8 * s, frameY + 0.5, spec.centerZ],
  );

  makeStrip(
    1024,
    64,
    spec.widthX,
    2.5 * s,
    (ctx, w, h) => {
      ctx.font = "600 22px 'Cascadia Mono', Consolas, monospace";
      ctx.globalAlpha = 0.76;
      ctx.fillText("45", w * 0.2, h * 0.54);
      ctx.fillText("30", w * 0.5, h * 0.54);
      ctx.fillText("15", w * 0.8, h * 0.54);
    },
    [spec.centerX, frameY + 1.8, spec.centerZ + 0.1 * spec.depthZ + 1.6 * s],
  );
}

export interface Ac7Cartography {
  group: Group;
  /** 开场借用底图的线段和海岸纹理，只读，资源仍由测绘层持有。 */
  readonly lowerPlate: {
    y: number;
    lines: BufferGeometry[];
    geography?: NonNullable<ReturnType<typeof buildAtlas>>["geography"];
  };
  setAtlas(enabled: boolean): void;
  update(seconds: number, stage: ReplayStage): boolean;
  setLampColor(hex: number): void;
  dispose(): void;
}

export function buildAc7Cartography(bounds: Bounds, heightAt: (x: number, z: number) => number, name = ""): Ac7Cartography {
  const group = new Group();
  group.name = "Ac7Cartography";
  const spec = computeGridSpec(bounds);
  const s = spec.unitScale;
  const contours = marchContours(bounds, heightAt);
  const frameY = contours.minY + 0.6;

  // 1. 延伸光学玻璃桌底板
  const baseY = contours.minY - 8;
  const substrateMat = buildOpticalSubstrate(group, spec, baseY - (atlasSeparation + .25) * s);
  let atlas: ReturnType<typeof buildAtlas> = null;
  function setAtlas(enabled: boolean) {
    if (enabled && name && !atlas) {
      atlas = buildAtlas(spec, baseY, name, contours.maxY - contours.minY);
      if (atlas) group.add(atlas.group);
    } else if (!enabled && atlas) {
      atlas.dispose();
      atlas = null;
      substrateMat.uniforms.uTime.value = 0;
    }
  }

  // 2. 贴地 10 格精密战术网格
  const yAt = (x: number, z: number) => heightAt(x, z) + 0.9;
  const majorLines: number[] = [];
  const segX = 80;
  const segZ = Math.max(40, Math.round((80 * spec.depthZ) / spec.widthX));
  for (let i = 0; i <= spec.rows; i++) {
    const z = bounds.zmin + i * spec.stepZ;
    for (let k = 0; k < segX; k++) {
      const x0 = bounds.xmin + (k / segX) * spec.widthX;
      const x1 = bounds.xmin + ((k + 1) / segX) * spec.widthX;
      majorLines.push(x0, yAt(x0, z), z, x1, yAt(x1, z), z);
    }
  }
  for (let i = 0; i <= spec.cols; i++) {
    const x = bounds.xmin + i * spec.stepX;
    for (let k = 0; k < segZ; k++) {
      const z0 = bounds.zmin + (k / segZ) * spec.depthZ;
      const z1 = bounds.zmin + ((k + 1) / segZ) * spec.depthZ;
      majorLines.push(x, yAt(x, z0), z0, x, yAt(x, z1), z1);
    }
  }
  addLineSegments(group, majorLines, 0x7bc2e6, 0.30, 0.5);

  // 半格虚线子网格
  const subDashed: number[] = [];
  const dashStep = 2.5 * s;
  const dashLen = 0.85 * s;
  for (let i = 0; i < spec.rows; i++) {
    const z = bounds.zmin + (i + 0.5) * spec.stepZ;
    for (let x = bounds.xmin; x < bounds.xmax; x += dashStep) {
      const x2 = Math.min(bounds.xmax, x + dashLen);
      subDashed.push(x, yAt(x, z), z, x2, yAt(x2, z), z);
    }
  }
  for (let i = 0; i < spec.cols; i++) {
    const x = bounds.xmin + (i + 0.5) * spec.stepX;
    for (let z = bounds.zmin; z < bounds.zmax; z += dashStep) {
      const z2 = Math.min(bounds.zmax, z + dashLen);
      subDashed.push(x, yAt(x, z), z, x, yAt(x, z2), z2);
    }
  }
  addLineSegments(group, subDashed, 0x4b87aa, 0.14, 0.4);

  // 3. 网格交点 + 十字准星、亮点与微点阵
  const crosshairs: number[] = [];
  const nodePoints: number[] = [];
  const arm = 0.62 * s;
  for (let ix = 0; ix <= spec.cols; ix++) {
    const x = bounds.xmin + ix * spec.stepX;
    for (let iz = 0; iz <= spec.rows; iz++) {
      const z = bounds.zmin + iz * spec.stepZ;
      const cy = yAt(x, z) + 0.3;
      crosshairs.push(x - arm, cy, z, x + arm, cy, z, x, cy, z - arm, x, cy, z + arm);
      nodePoints.push(x, cy + 0.2, z);
    }
  }
  addLineSegments(group, crosshairs, 0xcbeeff, 0.82, 0.7);

  const iceWhite = new Color().setRGB(1.15, 1.55, 2.15);
  const nodeGeo = new BufferGeometry();
  nodeGeo.setAttribute("position", new Float32BufferAttribute(nodePoints, 3));
  const nodes = new Points(nodeGeo, new PointsMaterial({ color: iceWhite, size: 2.3, sizeAttenuation: false, depthWrite: false }));
  nodes.renderOrder = 0.8;
  group.add(nodes);

  const railDots: number[] = [];
  for (let iz = 0; iz <= spec.rows; iz++) {
    const z = bounds.zmin + iz * spec.stepZ;
    for (let ix = 0; ix < spec.cols; ix++) {
      for (let sub = 1; sub <= 4; sub++) {
        const x = bounds.xmin + (ix + sub / 5) * spec.stepX;
        railDots.push(x, yAt(x, z) + 0.2, z);
      }
    }
  }
  for (let ix = 0; ix <= spec.cols; ix++) {
    const x = bounds.xmin + ix * spec.stepX;
    for (let iz = 0; iz < spec.rows; iz++) {
      for (let sub = 1; sub <= 4; sub++) {
        const z = bounds.zmin + (iz + sub / 5) * spec.stepZ;
        railDots.push(x, yAt(x, z) + 0.2, z);
      }
    }
  }
  const dotGeo = new BufferGeometry();
  dotGeo.setAttribute("position", new Float32BufferAttribute(railDots, 3));
  const dots = new Points(
    dotGeo,
    new PointsMaterial({ color: 0x8ad4f5, size: 1.5, sizeAttenuation: false, transparent: true, opacity: 0.52, depthWrite: false }),
  );
  dots.renderOrder = 0.6;
  group.add(dots);

  // 4. 外围双轨游标刻度框、四边 100 档刻度与原点十字校准标
  const o1 = 1.55 * s;
  const o2 = 2.25 * s;
  const x0 = bounds.xmin - o1, x1 = bounds.xmax + o1;
  const z0 = bounds.zmin - o1, z1 = bounds.zmax + o1;
  const x0b = bounds.xmin - o2, x1b = bounds.xmax + o2;
  const z0b = bounds.zmin - o2, z1b = bounds.zmax + o2;
  const frameLines = [
    x0, frameY, z0, x1, frameY, z0,
    x1, frameY, z0, x1, frameY, z1,
    x1, frameY, z1, x0, frameY, z1,
    x0, frameY, z1, x0, frameY, z0,
    x0b, frameY, z1b, x1b, frameY, z1b,
    x0b, frameY, z0b, x0b, frameY, z1b,
  ];
  const border = addLineSegments(group, frameLines, 0x9cd8f5, 0.66, 0.7);

  const ticks: number[] = [];
  const tickCountX = spec.cols * 10;
  const tickCountZ = spec.rows * 10;
  for (let i = 0; i <= tickCountX; i++) {
    const x = bounds.xmin + (i / tickCountX) * spec.widthX;
    const isMajor = i % 10 === 0;
    const isMid = i % 5 === 0;
    const len = (isMajor ? 1.85 : isMid ? 1.15 : 0.62) * s;
    ticks.push(x, frameY, bounds.zmax, x, frameY, bounds.zmax + len);
    if (i % 2 === 0) {
      const shortLen = (isMajor ? 1.35 : 0.52) * s;
      ticks.push(x, frameY, bounds.zmin, x, frameY, bounds.zmin - shortLen);
    }
  }
  for (let i = 0; i <= tickCountZ; i++) {
    const z = bounds.zmin + (i / tickCountZ) * spec.depthZ;
    const isMajor = i % 10 === 0;
    const isMid = i % 5 === 0;
    const len = (isMajor ? 1.85 : isMid ? 1.15 : 0.62) * s;
    ticks.push(bounds.xmin, frameY, z, bounds.xmin - len, frameY, z);
    if (i % 2 === 0) {
      const shortLen = (isMajor ? 1.35 : 0.52) * s;
      ticks.push(bounds.xmax, frameY, z, bounds.xmax + shortLen, frameY, z);
    }
  }
  addLineSegments(group, ticks, 0xb4e4fc, 0.68, 0.7);

  // 左下角原点校准准星
  const cx = x0b - 1.2 * s;
  const cz = z1b + 1.2 * s;
  const rArm = 1.1 * s;
  addLineSegments(group, [
    cx - rArm, frameY, cz, cx + rArm, frameY, cz,
    cx, frameY, cz - rArm, cx, frameY, cz + rArm,
    x0b, frameY, z1b, x0b - 2.8 * s, frameY, z1b,
    x0b, frameY, z1b, x0b, frameY, z1b + 2.8 * s,
  ], 0xd4f2ff, 0.85, 0.8);

  // 横穿基准子午刻度线
  const datumZ = spec.centerZ + 0.1 * spec.depthZ;
  const datumExt = spec.widthX * 0.72;
  const datumStart = spec.centerX - datumExt;
  const datumEnd = spec.centerX + datumExt;
  const datumYAt = (x: number, z: number) =>
    x >= bounds.xmin && x <= bounds.xmax && z >= bounds.zmin && z <= bounds.zmax ? yAt(x, z) + 0.25 : frameY;
  const datumLines: number[] = [];
  const dStep = 1.25 * s;
  for (let x = datumStart; x < datumEnd; x += dStep) {
    const nx = Math.min(datumEnd, x + dStep);
    datumLines.push(x, datumYAt(x, datumZ), datumZ, nx, datumYAt(nx, datumZ), datumZ);
    datumLines.push(x, datumYAt(x, datumZ + 0.36 * s), datumZ + 0.36 * s, nx, datumYAt(nx, datumZ + 0.36 * s), datumZ + 0.36 * s);
  }
  for (let i = 0; i <= Math.round((datumEnd - datumStart) / dStep); i++) {
    const x = datumStart + i * dStep;
    const major = i % 8 === 0;
    const mid = i % 4 === 0;
    const tLen = (major ? 1.05 : mid ? 0.65 : 0.36) * s;
    const dy = datumYAt(x, datumZ + 0.36 * s);
    datumLines.push(x, dy, datumZ + 0.36 * s, x, dy, datumZ + 0.36 * s + tLen);
  }
  addLineSegments(group, datumLines, 0xc2eaff, 0.62, 0.7);

  const fiducials: number[] = [];
  for (const frac of [-0.3, 0, 0.3]) {
    const fx = spec.centerX + frac * spec.widthX;
    const fArm = 1.2 * s;
    const fy = datumYAt(fx, datumZ) + 0.4;
    fiducials.push(fx - fArm, fy, datumZ, fx + fArm, fy, datumZ, fx, fy, datumZ - fArm, fx, fy, datumZ + fArm);
  }
  addLineSegments(group, fiducials, iceWhite, 0.92, 0.8);

  // 5. 字母/数字标尺贴片
  buildRulerLabels(group, bounds, spec, frameY);

  // 6. 三维双级矢量等高线（普通钢青 + 主等高线 HDR 发光青）
  const minor = addLineSegments(group, contours.minor, 0x5da2bf, 0.48, 0.6);
  const indexCyan = new Color().setRGB(0.22, 1.05, 2.15);
  const major = addLineSegments(group, contours.major, indexCyan, 0.72, 0.75);
  const lines = [border, minor, major].flatMap(line => line ? [line.geometry] : []);

  return {
    group,
    get lowerPlate() {
      return { y: baseY - atlasSeparation * s, lines, geography: atlas?.geography };
    },
    setAtlas,
    update(seconds, stage) {
      if (!atlas) return false;
      substrateMat.uniforms.uTime.value = seconds;
      return atlas.update(seconds, stage.camera, stage.focus, stage.span);
    },
    setLampColor(hex: number) {
      substrateMat.uniforms.uLampTint.value.setHex(hex);
    },
    dispose() {
      setAtlas(false);
      group.traverse(obj => {
        if (obj instanceof Mesh || obj instanceof Line || obj instanceof Points) {
          obj.geometry.dispose();
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          for (const m of mats) {
            if ("map" in m && m.map instanceof CanvasTexture) m.map.dispose();
            m.dispose();
          }
        }
      });
    },
  };
}
