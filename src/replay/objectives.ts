// 目标区：沿真实轮廓贴地的发光边线与透明光幕 + AC7 平行斜纹填充 + 中心立柱与悬浮菱形信标。
// 中立为钢青色，占领后按 Alpha（冰青）/ Bravo（洋红粉）高亮。

import {
  AdditiveBlending,
  BufferGeometry,
  Color,
  DoubleSide,
  Float32BufferAttribute,
  Group,
  Line,
  LineBasicMaterial,
  Mesh,
  ShaderMaterial,
  ShapeUtils,
  Vector2,
  Vector3,
  type Scene,
} from "three";

import type { ReplayTheme } from "./theme";

export type ZoneOwner = "neutral" | "alpha" | "bravo";

export interface ZoneShape {
  id: number;
  name: string;
  /** 世界坐标 (x, z) 的闭合轮廓。 */
  outline: [number, number][];
}

interface ZoneEntry {
  shape: ZoneShape;
  group: Group;
  color: Color;
  hatchMat: ShaderMaterial;
  owner: ZoneOwner;
  anchor: Vector3;
}

const rimMaterial = (color: Color) => new ShaderMaterial({
  uniforms: { uColor: { value: color } },
  vertexShader: /* glsl */ `
    attribute vec2 glow;
    varying vec2 vGlow;
    void main() { vGlow = glow; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: /* glsl */ `
    uniform vec3 uColor;
    varying vec2 vGlow;
    void main() {
      gl_FragColor = vec4(uColor * vGlow.x, vGlow.y);
      #include <colorspace_fragment>
    }`,
  transparent: true,
  depthWrite: false,
  side: DoubleSide,
  blending: AdditiveBlending,
});

const hatchMaterial = (color: Color, outline: [number, number][]) => new ShaderMaterial({
  defines: { EDGE_COUNT: outline.length },
  uniforms: {
    uColor: { value: color }, uStrength: { value: 0.2 },
    uOutline: { value: outline.map(([x, z]) => new Vector2(x, z)) },
  },
  vertexShader: /* glsl */ `
    varying vec2 vSurface;
    void main() {
      vSurface = position.xz;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`,
  fragmentShader: /* glsl */ `
    uniform vec3 uColor;
    uniform float uStrength;
    uniform vec2 uOutline[EDGE_COUNT];
    varying vec2 vSurface;
    void main() {
      // 沿实际多边形向内淡出，凹角与细长区域也能保留外缘纹理。
      float dist2 = 1e8;
      vec2 a = uOutline[EDGE_COUNT - 1];
      for (int i = 0; i < EDGE_COUNT; i++) {
        vec2 b = uOutline[i];
        vec2 ab = b - a, ap = vSurface - a;
        vec2 delta = ap - ab * clamp(dot(ap, ab) / max(dot(ab, ab), 0.001), 0.0, 1.0);
        dist2 = min(dist2, dot(delta, delta));
        a = b;
      }
      float fade = 1.0 - smoothstep(4.0, 62.0, sqrt(dist2));
      float pattern = (vSurface.x + vSurface.y * 0.8) * 0.028;
      float edge = abs(fract(pattern) - 0.5);
      float aa = clamp(fwidth(pattern) * 0.5, 0.015, 0.14);
      float stripe = 1.0 - smoothstep(0.14 - aa, 0.14 + aa, edge);
      float alpha = (0.024 + stripe * 0.24) * fade * uStrength;
      gl_FragColor = vec4(uColor * (1.15 + stripe * 0.35), alpha);
      #include <colorspace_fragment>
    }`,
  transparent: true,
  depthWrite: false,
  side: DoubleSide,
  blending: AdditiveBlending,
});

function rim(points: Vector3[], color: Color, halfWidth: number, curtain: number) {
  const pos: number[] = [], glow: number[] = [], index: number[] = [];
  const incoming = new Vector2(), outgoing = new Vector2(), normal = new Vector2(), perp = new Vector2();
  const vertex = (x: number, y: number, z: number, intensity: number, alpha: number) => { pos.push(x, y, z); glow.push(intensity, alpha); };
  for (let i = 0; i < points.length; i++) {
    const p = points[i], before = points[(i + points.length - 1) % points.length], after = points[(i + 1) % points.length];
    incoming.set(p.x - before.x, p.z - before.z).normalize();
    outgoing.set(after.x - p.x, after.z - p.z).normalize();
    normal.set(-incoming.y - outgoing.y, incoming.x + outgoing.x).normalize();
    const miter = halfWidth / Math.max(0.45, normal.dot(perp.set(-outgoing.y, outgoing.x)));
    const dx = normal.x * miter, dz = normal.y * miter;
    // 顶面亮边（俯视可读）、短侧壁、向上衰减的光幕
    vertex(p.x - dx, p.y + 3, p.z - dz, 1.25, 0.8);
    vertex(p.x + dx, p.y + 3, p.z + dz, 1.25, 0.8);
    vertex(p.x + dx, p.y - 1.5, p.z + dz, 0.85, 0.7);
    vertex(p.x, p.y + 3, p.z, 1.3, 0.36);
    vertex(p.x, p.y + 3 + curtain * 0.35, p.z, 0.95, 0.15);
    vertex(p.x, p.y + 3 + curtain, p.z, 0.5, 0);
    const a = i * 6, b = ((i + 1) % points.length) * 6;
    for (const [lo, hi] of [[0, 1], [1, 2], [3, 4], [4, 5]]) index.push(a + lo, b + lo, b + hi, a + lo, b + hi, a + hi);
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(pos, 3));
  g.setAttribute("glow", new Float32BufferAttribute(glow, 2));
  g.setIndex(index);
  const mesh = new Mesh(g, rimMaterial(color));
  mesh.renderOrder = 2;
  const top = new Line(
    new BufferGeometry().setFromPoints([...points, points[0]].map(p => new Vector3(p.x, p.y + 3.2, p.z))),
    new LineBasicMaterial({ color, transparent: true, opacity: 0.88 }),
  );
  return [mesh, top];
}

function buildHatchAndBeacon(outline: [number, number][], points: Vector3[], cx: number, cz: number, groundY: number, color: Color) {
  const hatchMat = hatchMaterial(color, outline);
  const items: (Mesh | Line)[] = [];

  if (outline.length >= 3) {
    const elevation = Math.max(...points.map(p => p.y), groundY) + 1.8;
    const shape2d = outline.map(([x, z]) => new Vector2(x, z));
    const tris = ShapeUtils.triangulateShape(shape2d, []);
    if (tris.length > 0) {
      const flat = outline.map(([x, z]) => new Vector3(x, elevation, z));
      const fillGeo = new BufferGeometry().setFromPoints(flat);
      fillGeo.setIndex(tris.flat());
      const fillMesh = new Mesh(fillGeo, hatchMat);
      fillMesh.renderOrder = 1.5;
      items.push(fillMesh);
    }
  }

  // AC7 中心立柱与悬浮菱形信标
  const baseY = groundY + 3;
  const pinY = groundY + 72;
  const w = 22;
  const stem = new Line(
    new BufferGeometry().setFromPoints([new Vector3(cx, baseY, cz), new Vector3(cx, pinY, cz)]),
    new LineBasicMaterial({ color, transparent: true, opacity: 0.82 }),
  );
  stem.renderOrder = 4;
  const diamond = new Line(
    new BufferGeometry().setFromPoints([
      new Vector3(cx - w, pinY, cz),
      new Vector3(cx, pinY, cz + w),
      new Vector3(cx + w, pinY, cz),
      new Vector3(cx, pinY, cz - w),
      new Vector3(cx - w, pinY, cz),
    ]),
    new LineBasicMaterial({ color, transparent: true, opacity: 0.95 }),
  );
  diamond.renderOrder = 4;
  items.push(stem, diamond);

  return { items, hatchMat, pinY };
}

export class ObjectiveLayer {
  private zones = new Map<number, ZoneEntry>();
  private theme: ReplayTheme;

  constructor(private scene: Scene, theme: ReplayTheme) { this.theme = theme; }

  /** 按地形高度沿轮廓加密取点后建网格。halfWidth 为亮边半宽（世界单位）。 */
  build(shapes: ZoneShape[], height: (x: number, z: number) => number, halfWidth = 2.8, curtain = 34) {
    this.clear();
    for (const shape of shapes) {
      const pts: Vector3[] = [];
      shape.outline.forEach(([x, z], i) => {
        const [bx, bz] = shape.outline[(i + 1) % shape.outline.length];
        const n = Math.max(1, Math.ceil(Math.hypot(bx - x, bz - z) / 40));
        for (let j = 0; j < n; j++) {
          const px = x + (bx - x) * j / n, pz = z + (bz - z) * j / n;
          pts.push(new Vector3(px, height(px, pz) + 2, pz));
        }
      });
      const color = new Color(this.theme.objective.neutral);
      const group = new Group();
      group.add(...rim(pts, color, halfWidth, curtain));
      const cx = shape.outline.reduce((s, p) => s + p[0], 0) / shape.outline.length;
      const cz = shape.outline.reduce((s, p) => s + p[1], 0) / shape.outline.length;
      const groundY = height(cx, cz);
      const { items, hatchMat, pinY } = buildHatchAndBeacon(shape.outline, pts, cx, cz, groundY, color);
      group.add(...items);
      this.scene.add(group);
      this.zones.set(shape.id, { shape, group, color, hatchMat, owner: "neutral", anchor: new Vector3(cx, pinY + 8, cz) });
    }
  }

  setOwner(id: number, owner: ZoneOwner) {
    const z = this.zones.get(id);
    if (!z || z.owner === owner) return;
    z.owner = owner;
    this.paint(z);
  }

  private paint(z: ZoneEntry) {
    z.color.set(this.theme.objective[z.owner]);
    z.hatchMat.uniforms.uStrength.value = z.owner === "neutral" ? 0.22 : 1.0;
    z.group.traverse(o => { if (o instanceof Line) (o.material as LineBasicMaterial).color.copy(z.color); });
  }

  ownerColor(owner: ZoneOwner) { return this.theme.objective[owner]; }

  entries() { return [...this.zones.values()].map(z => ({ id: z.shape.id, name: z.shape.name, owner: z.owner, anchor: z.anchor })); }

  setTheme(theme: ReplayTheme) {
    this.theme = theme;
    for (const z of this.zones.values()) this.paint(z);
  }

  clear() {
    for (const z of this.zones.values()) {
      this.scene.remove(z.group);
      z.group.traverse(o => { if (o instanceof Mesh || o instanceof Line) { o.geometry.dispose(); (o.material as ShaderMaterial).dispose(); } });
    }
    this.zones.clear();
  }
}
