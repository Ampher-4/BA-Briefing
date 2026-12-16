import {
  AdditiveBlending, CanvasTexture, Group, MathUtils, Mesh, MeshBasicMaterial, PlaneGeometry,
  ShaderMaterial, SRGBColorSpace, Vector2, Vector3, type Camera,
} from "three";
import type { GridSpec } from "./ac7-cartography";
import paths from "./baltic-coast.txt?raw";

// Natural Earth 1:10m，陆地扣除湖泊、陆地国界、一级行政区界。各组用空行分隔。
// 路径坐标为 (经度 − 18.65) × 145，(57.95 − 纬度) × 275。主地图长边占 1000。
const extent = 8400;
const labelExtent = 3800;
export const atlasSeparation = 2.1;

function projectionCanvas(size: number, span: number) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  ctx.translate(size / 2, size / 2);
  ctx.scale(size / span, size / span);
  return ctx;
}

function drawGeography() {
  const ctx = projectionCanvas(3072, extent);
  const [land, countries, regions] = paths.trim().split(/\r?\n\r?\n/).map(data => new Path2D(data));
  // RGB 三通道分别存陆地掩码、海岸线与分级行政边界。着色器只需一次纹理采样。
  ctx.fillStyle = "#000";
  ctx.fillRect(-extent / 2, -extent / 2, extent, extent);
  ctx.fillStyle = "#f00";
  ctx.fill(land, "evenodd");
  ctx.globalCompositeOperation = "lighter";
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.lineWidth = 2.25;
  ctx.strokeStyle = "#00ff00";
  ctx.stroke(land);
  ctx.save();
  ctx.clip(land, "evenodd");
  ctx.lineWidth = 1.6;
  ctx.strokeStyle = "#00007a";
  ctx.stroke(regions);
  ctx.lineWidth = 2.1;
  ctx.strokeStyle = "#0000ff";
  ctx.stroke(countries);
  ctx.restore();
  const texture = new CanvasTexture(ctx.canvas);
  texture.anisotropy = 4;
  return texture;
}

function drawPlaces(ctx: CanvasRenderingContext2D, halfX: number, halfZ: number) {
  ctx.textAlign = "center";
  for (const [lon, lat, name] of [
    [18.07, 59.33, "STOCKHOLM"], [15.63, 58.41, "LINKÖPING"], [16.36, 56.66, "KALMAR"],
    [11.97, 57.71, "GÖTEBORG"], [12.57, 55.68, "COPENHAGEN"], [10.75, 59.91, "OSLO"],
    [22.27, 60.45, "TURKU"], [24.94, 60.17, "HELSINKI"], [23.76, 61.5, "TAMPERE"],
    [24.75, 59.44, "TALLINN"], [26.73, 58.38, "TARTU"], [24.11, 56.95, "RIGA"],
    [21.13, 55.71, "KLAIPĖDA"], [18.65, 54.35, "GDAŃSK"], [25.28, 54.69, "VILNIUS"],
    [21, 52.23, "WARSAW"], [13.41, 52.52, "BERLIN"], [14.55, 53.43, "SZCZECIN"],
    [30.32, 59.94, "ST. PETERSBURG"], [27.56, 53.9, "MINSK"], [10.0, 53.55, "HAMBURG"],
  ] as const) {
    const x = (lon - 18.65) * 145, z = (57.95 - lat) * 275;
    ctx.font = "600 16px Consolas, monospace";
    if (Math.abs(x) < halfX + 50 + ctx.measureText(name).width / 2 && Math.abs(z) < halfZ + 76) continue;
    ctx.fillStyle = "#def5ff";
    ctx.fillRect(x - 2.8, z - 2.8, 5.6, 5.6);
    ctx.fillText(name, x, z - 11);
  }
  ctx.fillStyle = "#a8cee5b0";
  ctx.font = "500 24px Consolas, monospace";
  for (const [x, z, name] of [
    [-680, -690, "S W E D E N"], [920, -1060, "F I N L A N D"],
    [1025, -248, "E S T O N I A"], [1095, 332, "L A T V I A"],
    [832, 720, "L I T H U A N I A"], [-136, 1320, "P O L A N D"],
    [-1380, 361, "D E N M A R K"], [30, -1015, "GULF OF BOTHNIA"],
  ] as const) ctx.fillText(name, x, z);
}

function drawIndex(ctx: CanvasRenderingContext2D, x: number, y: number, title: string, rows: string[][]) {
  ctx.save();
  ctx.translate(x, y);
  ctx.clearRect(-5, -25, 262, 35 + rows.length * 19);
  ctx.fillStyle = "#030b1bd9";
  ctx.fillRect(-5, -25, 262, 35 + rows.length * 19);
  ctx.fillStyle = "#d9f3ff";
  ctx.textAlign = "left";
  ctx.font = "bold 17px Consolas, monospace";
  ctx.fillText(title, 0, -6, 246);
  ctx.fillRect(0, 0, 248, 1.8);
  ctx.fillRect(0, 4, 58, 2);
  const edge = x > 0 ? 0 : 248;
  const outward = x > 0 ? -1 : 1;
  ctx.strokeStyle = "#93cdf8ae";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(edge, 0);
  ctx.lineTo(edge + outward * 28, 0);
  ctx.lineTo(edge + outward * 56, 28);
  ctx.stroke();
  ctx.fillRect(edge + outward * 56 - 2, 26, 4, 4);
  ctx.font = "14px Consolas, monospace";
  rows.forEach(([label, value], index) => {
    const baseline = 22 + index * 19;
    ctx.textAlign = "left";
    ctx.fillStyle = "#95bed6";
    ctx.fillText(label, 0, baseline);
    ctx.textAlign = "right";
    ctx.fillStyle = "#d6eeff";
    ctx.fillText(value, 248, baseline, 157);
  });
  ctx.restore();
}

function drawLabels(spec: GridSpec, name: string, relief: number) {
  const ctx = projectionCanvas(2048, labelExtent);
  const halfX = spec.widthX / spec.unitScale * 5;
  const halfZ = spec.depthZ / spec.unitScale * 5;
  drawPlaces(ctx, halfX, halfZ);
  drawIndex(ctx, halfX + 66, -halfZ * 0.43, name.toUpperCase(), [
    ["EXTENT", `${spec.widthX / 1000} × ${spec.depthZ / 1000} KM`],
    ["GRID", `${spec.cols} × ${spec.rows}`],
    ["RELIEF", `${Math.round(relief)} M`],
  ]);
  drawIndex(ctx, -halfX - 324, halfZ * 0.49, "BALTIC SEA", [
    ["REGION", "NORTHERN EUROPE"],
    ["BASE MAP", "NATURAL EARTH"],
  ]);
  const texture = new CanvasTexture(ctx.canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

const vertex = /* glsl */ `
  varying vec2 coords;
  void main() {
    coords = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }
`;

const fragment = /* glsl */ `
  uniform sampler2D geography;
  uniform vec2 halfMap;
  uniform float clockTime;
  uniform float brightness;
  uniform float span;
  varying vec2 coords;

  float hash(vec2 p) {
    vec3 q = fract(p.xyx * vec3(.1031, .1030, .0973));
    q += dot(q, q.yzx + 33.33);
    return fract((q.x + q.y) * q.z);
  }
  float noise(vec2 p) {
    vec2 cell = floor(p);
    vec2 f = fract(p);
    f = f*f*(3. - 2.*f);
    return mix(mix(hash(cell), hash(cell + vec2(1,0)), f.x),
               mix(hash(cell + vec2(0,1)), hash(cell + vec2(1,1)), f.x), f.y);
  }

  // 地表发光区域缓慢移动，细点的相位由地理位置固定，远处逐渐合并为连续亮度。
  vec3 surface(vec2 p) {
    vec2 flow = vec2(clockTime * .11, -clockTime * .075);
    float cloud = noise(p * .052 + flow) * .54 + noise(p * .14 - flow) * .29
                + noise(p * .38 + flow * 1.8) * .17;
    float phase = noise(p * .036) * 6.28;
    float pulse = .72 + .28 * sin(clockTime * 1.7 + phase + p.y * .09);
    float light = .036 + 1.5 * pow(smoothstep(.21, .9, cloud), 2.4) * pulse;
    vec2 cell = p / vec2(.4, .46);
    vec2 aa = max(fwidth(cell), vec2(.001));
    vec2 dist = abs(fract(cell + .5) - .5);
    float grain = hash(floor(cell + .5));
    float row = 1. - smoothstep(.055, .12 + aa.y * .47, dist.y);
    float dotMask = 1. - smoothstep(.05, .15 + max(aa.x, aa.y) * .5, length(dist));
    float raster = (.075 + .49 * row + dotMask * (.35 + grain)) * (.58 + .86 * grain);
    raster = mix(raster, .34, smoothstep(.42, 1.05, max(aa.x, aa.y)));
    // 横向光带穿过点阵，几组窄光柱各自明灭，底图本身始终固定。
    float wave = .5 + .5 * sin(p.y * .41 + phase - clockTime * 1.85);
    float column = noise(vec2(p.x * 2.8, p.y * .063 - clockTime * .26));
    float streak = pow(column, 5.) * (.21 + wave * .8);
    raster *= .69 + .56 * wave + .9 * streak;
    float boundary = p.x * .67 + p.y * .84 + 55. * (noise(p * .022) - .5);
    vec3 tint = mix(vec3(.33,.036,.109), vec3(.046,.179,.30), smoothstep(-18., 18., boundary));
    return tint * (light * raster + .042 * streak);
  }

  void main() {
    vec2 p = (coords - .5) * vec2(span, -span);
    vec2 edge = abs(p) - halfMap;
    float clearance = max(edge.x, edge.y);
    vec3 data = texture2D(geography, coords).rgb;
    float fade = (1. - smoothstep(292., 417., length(p))) * smoothstep(2.4, 6.2, clearance);
    // 近景取陆地覆盖率的等值线，拉远后混入预先绘制的细线，保留小岛。
    float aa = max(.012, fwidth(data.r));
    float core = 1. - smoothstep(.08, .18 + .75 * aa, abs(data.r - .5));
    float closeUp = 1. - smoothstep(.12, .34, length(fwidth(p)));
    float rim = mix(data.g, core + .13 * data.g, closeUp);
    rim *= .89 + .11 * sin(p.y * .075 + p.x * .12 + clockTime * .75);
    #ifdef REFLECTION
      vec3 color = vec3(.066, .26, .32) * rim + vec3(.008, .021, .03) * data.b;
    #else
      vec3 color = surface(p) * data.r;
      color += vec3(.24,.32,.43) * data.b;
      color += vec3(.71,1.08,1.31) * rim;
    #endif
    gl_FragColor = vec4(color * fade * brightness, 1.);
    #include <colorspace_fragment>
  }
`;

export function buildAtlas(spec: GridSpec, baseY: number, name: string, relief: number) {
  if (typeof document === "undefined") return null;
  const group = new Group();
  group.name = "BalticAtlas";
  group.position.set(spec.centerX, baseY, spec.centerZ);
  const scale = spec.unitScale;
  const halfMap = new Vector2(spec.widthX, spec.depthZ).multiplyScalar(.5 / scale);
  const texture = drawGeography();
  const time = { value: 0 };
  const brightness = { value: 1 };
  const side = extent * scale / 10;
  const geographyPlane = new PlaneGeometry(side, side).rotateX(-Math.PI / 2);
  const materials: ShaderMaterial[] = [];
  for (const lower of [true, false]) {
    const material = new ShaderMaterial({
      defines: lower ? { REFLECTION: 1 } : {},
      uniforms: {
        geography: { value: texture }, halfMap: { value: halfMap },
        clockTime: time, brightness, span: { value: extent / 10 },
      },
      vertexShader: vertex, fragmentShader: fragment,
      transparent: true, depthWrite: false, blending: AdditiveBlending,
    });
    materials.push(material);
    const plate = new Mesh(geographyPlane, material);
    plate.name = lower ? "CoastReflection" : "CoastProjection";
    plate.position.y = lower ? -atlasSeparation * scale : 0;
    plate.renderOrder = lower ? -2 : -1;
    group.add(plate);
  }
  const labelSide = labelExtent * scale / 10;
  const labels = new Mesh(new PlaneGeometry(labelSide, labelSide).rotateX(-Math.PI / 2),
    new MeshBasicMaterial({ map: drawLabels(spec, name, relief), transparent: true, depthWrite: false }));
  group.add(labels);
  const ghost = new Mesh(labels.geometry, new MeshBasicMaterial({
    map: labels.material.map, transparent: true, depthWrite: false,
    blending: AdditiveBlending, opacity: .11, color: 0x88cdff,
  }));
  ghost.position.y = -atlasSeparation * scale;
  ghost.renderOrder = -2;
  group.add(ghost);

  // 当视口四角都在主地图内时，暂停状态不需要为底图请求额外帧。
  const near = new Vector3(), far = new Vector3();
  function visible(camera: Camera) {
    for (const x of [-1, 1]) {
      for (const y of [-1, 1]) {
        near.set(x, y, -1).unproject(camera);
        far.set(x, y, 1).unproject(camera);
        if (far.y >= baseY) return true;
        near.lerp(far, (baseY - near.y) / (far.y - near.y));
        if (Math.abs(near.x - spec.centerX) > spec.widthX / 2 ||
            Math.abs(near.z - spec.centerZ) > spec.depthZ / 2) return true;
      }
    }
    return false;
  }
  function update(seconds: number, camera: Camera, focus: Vector3, viewSpan: number) {
    group.visible = visible(camera);
    if (!group.visible) return false;
    time.value = seconds;
    // 推近主地图时压暗外围。镜头移到海岸上方时恢复全亮度，便于近看双层投影。
    const focusOffset = Math.max(Math.abs(focus.x - spec.centerX) / spec.widthX,
      Math.abs(focus.z - spec.centerZ) / spec.depthZ);
    const overview = MathUtils.smoothstep(viewSpan / spec.maxSpan, .85, 2.75);
    const outside = MathUtils.smoothstep(focusOffset, .30, .63);
    brightness.value = .26 + .68 * Math.max(overview, outside);
    labels.material.opacity = .57 + .43 * brightness.value;
    return true;
  }
  function dispose() {
    group.removeFromParent();
    geographyPlane.dispose();
    for (const material of materials) material.dispose();
    texture.dispose();
    labels.geometry.dispose();
    labels.material.map?.dispose();
    labels.material.dispose();
    ghost.material.dispose();
  }
  return { group, update, dispose, geography: { texture, side, halfMap } };
}
