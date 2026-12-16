import { AdditiveBlending, Group, LineSegments, Mesh, PlaneGeometry, ShaderMaterial, Vector3 } from "three";
import type { Ac7Cartography } from "./replay/ac7-cartography";

export interface SweepFrame {
  baseRadius: number;
  upperRadius: number;
  ignition: number;
  finish: number;
}

// 两层共用世界坐标和传播距离。下层在海岸倒影高度展开，上层在地形中心高度点亮。
// 在已有场景之后合成，边缘高光也能进入 Bloom，关闭后期仍保留线芯和柔光。
export function createMapSweep(center: Vector3, extent: number, plate: Ac7Cartography["lowerPlate"]) {
  const { geography } = plate;
  const uniforms = {
    center: { value: center }, extent: { value: extent },
    lowerY: { value: (plate.y - center.y) / extent },
    baseRadius: { value: 0 }, upperRadius: { value: 0 },
    ignition: { value: 0 }, finish: { value: 0 },
  };
  const layer = new Group();
  layer.renderOrder = 10000;
  layer.name = "Map acquisition";
  const material = new ShaderMaterial({
    transparent: true, premultipliedAlpha: true, depthTest: false, depthWrite: false,
    defines: geography ? { HAS_ATLAS: 1 } : {},
    uniforms: {
      ...uniforms,
      coast: { value: geography?.texture },
      side: { value: geography ? geography.side / extent : 1 },
      halfMap: { value: geography?.halfMap },
    },
    vertexShader: /* glsl */ `
      uniform vec3 center;
      uniform float extent;
      varying vec3 a, b;
      varying vec2 screen;
      varying vec2 origin;
      void main() {
        mat4 vp = projectionMatrix * viewMatrix;
        mat4 unproject = inverse(vp);
        vec4 first = unproject * vec4(position.xy, -1., 1.);
        vec4 last = unproject * vec4(position.xy, 1., 1.);
        a = (first.xyz / first.w - center) / extent;
        b = (last.xyz / last.w - center) / extent;
        vec4 anchor = vp * vec4(center, 1.);
        origin = anchor.xy / anchor.w;
        screen = position.xy;
        gl_Position = vec4(position.xy, 0., 1.);
      }`,
    fragmentShader: /* glsl */ `
      uniform float lowerY, baseRadius, upperRadius, ignition, finish;
      varying vec3 a, b;
      varying vec2 screen, origin;
      #ifdef HAS_ATLAS
        uniform sampler2D coast;
        uniform float side;
        uniform vec2 halfMap;
      #endif
      void main() {
        vec2 slope = (b.xz - a.xz) / max(a.y - b.y, .0001);
        vec2 lower = a.xz + slope * (a.y - lowerY);
        vec2 upper = a.xz + slope * a.y;
        float r = length(lower);
        float d = upperRadius - length(upper);
        float mask = smoothstep(0., .042 + .055 * baseRadius, baseRadius - r);
        float edge = .008 + .017 * upperRadius;
        float through = smoothstep(-edge, 2. * edge, d) * smoothstep(0., .045, upperRadius);

        // 下层只有浅蓝色测绘数据，第一道前沿不透出地形和阵营颜色。
        vec2 pitch = lower * 10.;
        vec2 fw = max(fwidth(pitch), vec2(.0001));
        vec2 cell = abs(fract(pitch + .5) - .5) / fw;
        float line = 1. - smoothstep(.0, .95, min(cell.x, cell.y));
        float crosshair = line * (1. - smoothstep(1.4, 3., max(cell.x, cell.y)));
        float detail = 1. - smoothstep(.2, .8, max(fw.x, fw.y));
        vec2 dotCell = abs(fract(pitch * 5.) - .5) / (5. * fw);
        float dots = 1. - smoothstep(.0, .94, length(dotCell));
        float chart = (.039 * line + .29 * crosshair + .06 * dots) * detail *
                      (1. - smoothstep(.55, 2., r));
        #ifdef HAS_ATLAS
          vec3 data = texture2D(coast, .5 + lower * vec2(1., -1.) / side).rgb;
          vec2 outside = abs(lower * 100.) - halfMap;
          chart += (.28 * data.g + .08 * data.b) * smoothstep(2.4, 6.2, max(outside.x, outside.y));
        #endif
        float reflection = chart * mask * (1. - .88 * through) * (1. - smoothstep(1.4, 4., r));

        // 瞬时灯芯引出亮边。边缘的细线、宽光晕和沿网格的闪点同时向外传播。
        vec2 ray = screen - origin;
        float bulb = ignition * (4. * exp(-length(ray) * 76.) +
          .52 * exp(-length(ray * vec2(6., 150.))) + .19 * exp(-length(ray) * 11.));
        // 地平线处相邻像素可能分别落在天空与地面，限制导数以免整行被误判为光圈。
        float aa = clamp(fwidth(d), .0001, edge * 1.4);
        float core = 1. - smoothstep(.0, max(aa, edge * .17), abs(d));
        float halo = exp(-abs(d) / edge);
        float rim = (core * .62 + halo * (.092 + detail * (.56 * line + .85 * dots))) *
                    smoothstep(0., .075, upperRadius) * (1. - smoothstep(1.2, 3.6, upperRadius));
        vec3 light = vec3(.32, .71, 1.) * reflection + vec3(.36, .82, 1.) * (bulb + rim);
        float alpha = (1. - through) * (1. - finish);
        vec3 sky = vec3(.0006,.0012,.0035) + vec3(.0009,.0018,.003) * (1. - screen.y);
        gl_FragColor = vec4(sky * alpha + light * (1. - finish), alpha);
        #include <colorspace_fragment>
      }`,
  });
  const plane = new Mesh(new PlaneGeometry(2, 2), material);
  plane.frustumCulled = false;
  layer.add(plane);

  // 复用主图的等高线与边框顶点。玻璃下沿固定在另一高度，运镜时有真实视差。
  const tracing = new ShaderMaterial({
    uniforms, transparent: true, blending: AdditiveBlending, depthTest: false, depthWrite: false,
    vertexShader: /* glsl */ `
      uniform vec3 center;
      uniform float extent, lowerY;
      varying vec2 p;
      void main() {
        p = (position.xz - center.xz) / extent;
        vec3 point = vec3(position.x, center.y + lowerY * extent, position.z);
        gl_Position = projectionMatrix * viewMatrix * vec4(point, 1.);
      }`,
    fragmentShader: /* glsl */ `
      uniform float baseRadius, upperRadius, finish;
      varying vec2 p;
      void main() {
        float radius = length(p);
        float fade = smoothstep(.0, .042 + .055 * baseRadius, baseRadius - radius);
        fade *= 1. - .76 * smoothstep(.0, .09, upperRadius - radius);
        gl_FragColor = vec4(.031, .101, .159, fade * (1. - finish));
        #include <colorspace_fragment>
      }`,
  });
  for (const geometry of plate.lines) {
    const lines = new LineSegments(geometry, tracing);
    lines.renderOrder = 1;
    lines.frustumCulled = false;
    layer.add(lines);
  }
  return {
    layer,
    update(frame: SweepFrame) {
      layer.visible = frame.finish < 1;
      uniforms.baseRadius.value = frame.baseRadius;
      uniforms.upperRadius.value = frame.upperRadius;
      uniforms.ignition.value = frame.ignition;
      uniforms.finish.value = frame.finish;
    },
    dispose() {
      layer.removeFromParent();
      material.dispose();
      tracing.dispose();
      plane.geometry.dispose();
    },
  };
}
