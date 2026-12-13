import { AdditiveBlending, CanvasTexture, Mesh, MeshBasicMaterial, PlaneGeometry, SRGBColorSpace } from "three";
import type { GridSpec } from "./ac7-cartography";
import coast from "./baltic-coast.txt?raw";

// Natural Earth 1:10m Land，裁取波罗的海。背景是区域索引，中央留给独立比例尺的实战地图。
// 路径坐标为 (经度 − 19.1) × 250，(58.05 − 纬度) × 470。
const extent = 2800;

function drawCoast(ctx: CanvasRenderingContext2D) {
  const land = new Path2D(coast);
  const tint = ctx.createLinearGradient(-650, -780, 510, 660);
  tint.addColorStop(0, "#b23d841f");
  tint.addColorStop(0.52, "#6c64950d");
  tint.addColorStop(1, "#2284ac20");
  ctx.fillStyle = tint;
  ctx.fill(land, "evenodd");
  ctx.save();
  ctx.clip(land, "evenodd");
  // 低对比度扫描线与断续的地表点阵，避免与主图的目标区斜纹混淆。
  ctx.fillStyle = "#68b9d81c";
  for (let x = -1400; x < 1400; x += 6) ctx.fillRect(x, -1400, 0.8, extent);
  // 以固定采样生成起伏的粒子带。切换地图或导出视频时纹理位置保持一致。
  for (let x = -1400; x < 1400; x += 7) {
    for (let z = -1400; z < 1400; z += 7) {
      const field = Math.sin(x * .011 + Math.sin(z * .021)) + Math.cos(z * .017 + x * .004);
      const grain = Math.sin(x * 45.1 + z * 73.2) * 1385.3;
      const density = Math.abs(grain % 1) + field * .28;
      if (density < .55) continue;
      ctx.fillStyle = x + z < 0 ? "#e3619c66" : "#70d9ff66";
      ctx.fillRect(x, z, 1.3, density * 2.8);
    }
  }
  ctx.restore();
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.save();
  ctx.translate(0, 6);
  ctx.strokeStyle = "#3a9cb18a";
  ctx.lineWidth = 1.65;
  ctx.stroke(land);
  ctx.restore();
  for (const [width, color] of [[12, "#3188ac18"], [4, "#4cbee239"], [1.55, "#a5e5ffdf"]] as const) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke(land);
  }
  ctx.fillStyle = "#98ddff";
  ctx.font = "14px Consolas, monospace";
  ctx.textAlign = "center";
  for (const [lon, lat, name] of [
    [18.07, 59.33, "STOCKHOLM"], [16.36, 56.66, "KALMAR"], [22.35, 60.45, "TURKU"],
    [22.49, 58.25, "KURESSAARE"], [21.56, 57.39, "VENTSPILS"], [21.01, 56.51, "LIEPAJA"],
    [21.13, 55.71, "KLAIPEDA"], [18.65, 54.35, "GDANSK"],
  ] as const) {
    const x = (lon - 19.1) * 250, z = (58.05 - lat) * 470;
    ctx.fillRect(x - 2.4, z - 2.4, 4.8, 4.8);
    ctx.fillText(name, x, z - 10);
  }
}

function drawIndex(ctx: CanvasRenderingContext2D, x: number, y: number, title: string, rows: string[][]) {
  ctx.save();
  ctx.translate(x, y);
  ctx.clearRect(-5, -25, 262, 35 + rows.length * 19);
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

export function buildAtlas(spec: GridSpec, baseY: number, name: string, relief: number) {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 2560;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.translate(canvas.width / 2, canvas.height / 2);
  ctx.scale(canvas.width / extent, canvas.height / extent);
  const halfX = spec.widthX / spec.unitScale * 5;
  const halfZ = spec.depthZ / spec.unitScale * 5;
  drawCoast(ctx);
  const fade = ctx.createRadialGradient(0, 0, 830, 0, 0, extent / 2);
  fade.addColorStop(0, "#000");
  fade.addColorStop(1, "#0000");
  ctx.globalCompositeOperation = "destination-in";
  ctx.fillStyle = fade;
  ctx.fillRect(-1400, -1400, extent, extent);
  ctx.globalCompositeOperation = "source-over";
  ctx.clearRect(-halfX - 50, -halfZ - 50, halfX * 2 + 100, halfZ * 2 + 100);
  drawIndex(ctx, halfX + 66, -halfZ * 0.43, name.toUpperCase(), [
    ["EXTENT", `${spec.widthX / 1000} × ${spec.depthZ / 1000} KM`],
    ["GRID", `${spec.cols} × ${spec.rows}`],
    ["RELIEF", `${Math.round(relief)} M`],
  ]);
  drawIndex(ctx, -halfX - 324, halfZ * 0.49, "BALTIC SEA", [
    ["REGION", "NORTHERN EUROPE"],
    ["BASE MAP", "NATURAL EARTH"],
  ]);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  const side = extent / 10 * spec.unitScale;
  const material = new MeshBasicMaterial({
    map: texture, transparent: true, depthWrite: false, blending: AdditiveBlending,
  });
  const plate = new Mesh(new PlaneGeometry(side, side).rotateX(-Math.PI / 2), material);
  plate.name = "BalticAtlas";
  plate.position.set(spec.centerX, baseY + 1, spec.centerZ);
  plate.renderOrder = -2;
  return plate;
}
