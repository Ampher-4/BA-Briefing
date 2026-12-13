// 《皇牌空战 7》后期渲染管线：
// - 3D 场景渲染目标（sceneTarget）保留 4× MSAA + Depth/Stencil 以保证 1px 细网格与驻守建筑模板描边，
//   并显式关闭 resolveDepthBuffer / resolveStencilBuffer（后处理不读深度/模板，避免 ANGLE D3D11 模板 Resolve 慢路径）。
// - Bloom 采用 Jorge Jimenez (SIGGRAPH 2014) 物理稳定双滤波管线：
//   13-tap 抗锯齿降采样 + Soft-Knee 软阈值 + Firefly 软限幅 + 首层 Karis Average + 9-tap Tent 渐进升采样，
//   并在 1/2 分辨率 Bloom 种子层上叠加基于 y=focus.y 焦平面重投影与 3×3 方差裁剪的 Bloom 专用时域滤波，
//   从根源消除 1px 矢量线与叠加高光的时间闪烁，同时保持主场景 4× MSAA 锐利度与移动目标零拖影。
// - 后续两遍分离式 DOF 全程在无 MSAA、无 Depth/Stencil 的 1× HalfFloat 纹理上 ping-pong，
//   每帧严格只发生 1 次 COLOR_BUFFER_BIT 硬件 MSAA Resolve。

import {
  AdditiveBlending,
  ClampToEdgeWrapping,
  HalfFloatType,
  LinearFilter,
  Matrix4,
  NoBlending,
  OrthographicCamera,
  ShaderMaterial,
  Vector2,
  Vector3,
  WebGLRenderTarget,
  type Camera,
  type Scene,
  type WebGLRenderer,
} from "three";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { FullScreenQuad } from "three/addons/postprocessing/Pass.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js";

export interface BloomParams {
  enabled: boolean;
  strength: number;
  radius: number;
  threshold: number;
}

export interface DofParams {
  enabled: boolean;
  maxBlur: number;
  focusRange: number;
  focusOffset: number;
  nearWeight: number;
  farWeight: number;
  bokehGain: number;
}

export interface Ac7PostTuning {
  bloom: BloomParams;
  dof: DofParams;
}

export const defaultAc7PostTuning: Ac7PostTuning = {
  bloom: {
    enabled: true,
    strength: 0.64,
    radius: 0.34,
    threshold: 0.56,
  },
  dof: {
    enabled: true,
    maxBlur: 7.5,
    focusRange: 0.22,
    focusOffset: 0.0,
    nearWeight: 1.25,
    farWeight: 1.35,
    bokehGain: 0.45,
  },
};

const BLOOM_MIPS = 5;
const BLOOM_GAIN = 4.0;
const BLOOM_TEMPORAL_ALPHA = 0.22;
const BLOOM_FIREFLY_MAX_LUM = 4.0;

const fullscreenVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const cocGlsl = /* glsl */ `
  uniform float uIsOrtho;
  uniform vec3 uCameraPos;
  uniform vec3 uFocusPoint;
  uniform vec3 uCamForward;
  uniform mat4 uInvViewProj;
  uniform float uFocusY;
  uniform float uFocusDist;
  uniform float uFocusRange;
  uniform float uFocusOffset;
  uniform float uNearWeight;
  uniform float uFarWeight;

  float computeCoc(vec2 uv) {
    vec4 ndcNear = vec4(uv * 2.0 - 1.0, -1.0, 1.0);
    vec4 ndcFar  = vec4(uv * 2.0 - 1.0,  1.0, 1.0);
    vec4 wNear = uInvViewProj * ndcNear;
    vec4 wFar  = uInvViewProj * ndcFar;
    vec3 rayOrigin = wNear.xyz / wNear.w;
    vec3 rayDir = normalize(wFar.xyz / wFar.w - rayOrigin);

    if (rayDir.y >= -0.015) {
      return clamp(uFarWeight, 0.0, 1.6);
    }

    float rel = 0.0;
    if (uIsOrtho > 0.5) {
      float tHit = (uFocusY - rayOrigin.y) / rayDir.y;
      vec3 hitPos = rayOrigin + rayDir * tHit;
      float targetDist = max(uFocusDist, 1.0);
      rel = (dot(hitPos - uFocusPoint, uCamForward) - targetDist * uFocusOffset) / targetDist;
    } else {
      float hitDist = (uFocusY - uCameraPos.y) / rayDir.y;
      if (hitDist <= 0.0) {
        return clamp(uFarWeight, 0.0, 1.6);
      }
      float targetDist = max(uFocusDist * (1.0 + uFocusOffset), 0.5);
      rel = (hitDist - targetDist) / targetDist;
    }

    float coc = 0.0;
    if (rel < 0.0) {
      coc = smoothstep(uFocusRange * 0.78, uFocusRange * 0.78 + 0.52, -rel) * uNearWeight;
    } else {
      coc = smoothstep(uFocusRange, uFocusRange + 0.88, rel) * uFarWeight;
    }
    return clamp(coc, 0.0, 1.6);
  }
`;

function makeBloomPrefilterMaterial() {
  return new ShaderMaterial({
    name: "Ac7Bloom.prefilter",
    uniforms: {
      tDiffuse: { value: null },
      uTexelSize: { value: new Vector2(1, 1) },
      uThreshold: { value: defaultAc7PostTuning.bloom.threshold },
      uKnee: { value: Math.max(defaultAc7PostTuning.bloom.threshold * 0.5, 0.08) },
    },
    vertexShader: fullscreenVertex,
    fragmentShader: /* glsl */ `
      uniform sampler2D tDiffuse;
      uniform vec2 uTexelSize;
      uniform float uThreshold;
      uniform float uKnee;
      varying vec2 vUv;

      float luma(vec3 c) {
        return dot(c, vec3(0.2126, 0.7152, 0.0722));
      }

      vec3 prefilterColor(vec3 c) {
        c = max(c, vec3(0.0));
        float lum = luma(c);
        const float MAX_LUM = ${BLOOM_FIREFLY_MAX_LUM.toFixed(1)};
        if (lum > MAX_LUM) {
          float compressed = MAX_LUM + log2(1.0 + (lum - MAX_LUM));
          c *= compressed / max(lum, 1e-5);
          lum = compressed;
        }
        float rq = clamp(lum - uThreshold + uKnee, 0.0, 2.0 * uKnee);
        rq = (rq * rq) / max(4.0 * uKnee, 1e-5);
        float contrib = max(rq, lum - uThreshold) / max(lum, 1e-5);
        return max(c * max(contrib, 0.0), vec3(0.0));
      }

      vec3 samplePre(vec2 offset) {
        vec2 uv = clamp(vUv + offset * uTexelSize, uTexelSize * 0.5, 1.0 - uTexelSize * 0.5);
        return prefilterColor(texture2D(tDiffuse, uv).rgb);
      }

      void main() {
        // Jorge Jimenez (SIGGRAPH 2014) 13-tap overlapping 5-quad downsample with normalized Karis average
        vec3 a = samplePre(vec2(-2.0,  2.0));
        vec3 b = samplePre(vec2( 0.0,  2.0));
        vec3 c = samplePre(vec2( 2.0,  2.0));

        vec3 d = samplePre(vec2(-1.0,  1.0));
        vec3 e = samplePre(vec2( 1.0,  1.0));

        vec3 f = samplePre(vec2(-2.0,  0.0));
        vec3 g = samplePre(vec2( 0.0,  0.0));
        vec3 h = samplePre(vec2( 2.0,  0.0));

        vec3 i = samplePre(vec2(-1.0, -1.0));
        vec3 j = samplePre(vec2( 1.0, -1.0));

        vec3 k = samplePre(vec2(-2.0, -2.0));
        vec3 l = samplePre(vec2( 0.0, -2.0));
        vec3 m = samplePre(vec2( 2.0, -2.0));

        vec3 g0 = (d + e + i + j) * 0.25;
        vec3 g1 = (a + b + f + g) * 0.25;
        vec3 g2 = (b + c + g + h) * 0.25;
        vec3 g3 = (f + g + k + l) * 0.25;
        vec3 g4 = (g + h + l + m) * 0.25;

        float kw0 = 0.5   / (1.0 + luma(g0));
        float kw1 = 0.125 / (1.0 + luma(g1));
        float kw2 = 0.125 / (1.0 + luma(g2));
        float kw3 = 0.125 / (1.0 + luma(g3));
        float kw4 = 0.125 / (1.0 + luma(g4));
        float wSum = kw0 + kw1 + kw2 + kw3 + kw4;

        vec3 result = (g0 * kw0 + g1 * kw1 + g2 * kw2 + g3 * kw3 + g4 * kw4) / max(wSum, 1e-5);
        gl_FragColor = vec4(result, 1.0);
      }
    `,
    blending: NoBlending,
    depthTest: false,
    depthWrite: false,
  });
}

function makeBloomTemporalMaterial() {
  return new ShaderMaterial({
    name: "Ac7Bloom.temporal",
    uniforms: {
      tCurrent: { value: null },
      tHistory: { value: null },
      uTexelSize: { value: new Vector2(1, 1) },
      uInvViewProj: { value: new Matrix4() },
      uPrevViewProj: { value: new Matrix4() },
      uFocusY: { value: 0 },
      uBlendAlpha: { value: 1.0 },
    },
    vertexShader: fullscreenVertex,
    fragmentShader: /* glsl */ `
      uniform sampler2D tCurrent;
      uniform sampler2D tHistory;
      uniform vec2 uTexelSize;
      uniform mat4 uInvViewProj;
      uniform mat4 uPrevViewProj;
      uniform float uFocusY;
      uniform float uBlendAlpha;
      varying vec2 vUv;

      vec2 reprojectUv(vec2 uv) {
        vec4 ndcNear = vec4(uv * 2.0 - 1.0, -1.0, 1.0);
        vec4 ndcFar  = vec4(uv * 2.0 - 1.0,  1.0, 1.0);
        vec4 wNear = uInvViewProj * ndcNear;
        vec4 wFar  = uInvViewProj * ndcFar;
        vec3 ro = wNear.xyz / wNear.w;
        vec3 rd = wFar.xyz / wFar.w - ro;
        if (rd.y >= -1e-4) return vec2(-1.0);
        float tHit = (uFocusY - ro.y) / rd.y;
        if (tHit <= 0.0 || tHit >= 1.0) return vec2(-1.0);
        vec3 worldPos = ro + rd * tHit;
        vec4 prevClip = uPrevViewProj * vec4(worldPos, 1.0);
        if (prevClip.w <= 1e-4) return vec2(-1.0);
        return (prevClip.xy / prevClip.w) * 0.5 + 0.5;
      }

      void main() {
        vec3 current = texture2D(tCurrent, vUv).rgb;
        if (uBlendAlpha >= 0.999) {
          gl_FragColor = vec4(current, 1.0);
          return;
        }

        vec2 prevUv = reprojectUv(vUv);
        if (prevUv.x < 0.002 || prevUv.x > 0.998 || prevUv.y < 0.002 || prevUv.y > 0.998) {
          gl_FragColor = vec4(current, 1.0);
          return;
        }

        // 3×3 neighborhood variance clipping (Marco Salvi) prevents ghosting on moving units/flashes
        // while damping sub-pixel shimmering on 1px contours, grid lines, and crosshairs.
        vec3 m1 = vec3(0.0);
        vec3 m2 = vec3(0.0);
        vec3 cMin = vec3(1e6);
        vec3 cMax = vec3(0.0);
        for (int y = -1; y <= 1; y++) {
          for (int x = -1; x <= 1; x++) {
            vec2 suv = clamp(vUv + vec2(float(x), float(y)) * uTexelSize, uTexelSize * 0.5, 1.0 - uTexelSize * 0.5);
            vec3 s = texture2D(tCurrent, suv).rgb;
            m1 += s;
            m2 += s * s;
            cMin = min(cMin, s);
            cMax = max(cMax, s);
          }
        }
        vec3 mean = m1 * (1.0 / 9.0);
        vec3 sigma = sqrt(max(m2 * (1.0 / 9.0) - mean * mean, vec3(0.0)));
        vec3 boxMin = max(cMin, mean - sigma * 1.25);
        vec3 boxMax = min(cMax, mean + sigma * 1.25);

        vec3 history = clamp(texture2D(tHistory, prevUv).rgb, boxMin, boxMax);
        float motion = length(prevUv - vUv);
        float alpha = clamp(uBlendAlpha + motion * 2.2, uBlendAlpha, 0.72);
        gl_FragColor = vec4(mix(history, current, alpha), 1.0);
      }
    `,
    blending: NoBlending,
    depthTest: false,
    depthWrite: false,
  });
}

function makeBloomDownsampleMaterial() {
  return new ShaderMaterial({
    name: "Ac7Bloom.downsample",
    uniforms: {
      tDiffuse: { value: null },
      uTexelSize: { value: new Vector2(1, 1) },
    },
    vertexShader: fullscreenVertex,
    fragmentShader: /* glsl */ `
      uniform sampler2D tDiffuse;
      uniform vec2 uTexelSize;
      varying vec2 vUv;

      vec3 tap(vec2 offset) {
        vec2 uv = clamp(vUv + offset * uTexelSize, uTexelSize * 0.5, 1.0 - uTexelSize * 0.5);
        return texture2D(tDiffuse, uv).rgb;
      }

      void main() {
        vec3 a = tap(vec2(-2.0,  2.0));
        vec3 b = tap(vec2( 0.0,  2.0));
        vec3 c = tap(vec2( 2.0,  2.0));

        vec3 d = tap(vec2(-1.0,  1.0));
        vec3 e = tap(vec2( 1.0,  1.0));

        vec3 f = tap(vec2(-2.0,  0.0));
        vec3 g = tap(vec2( 0.0,  0.0));
        vec3 h = tap(vec2( 2.0,  0.0));

        vec3 i = tap(vec2(-1.0, -1.0));
        vec3 j = tap(vec2( 1.0, -1.0));

        vec3 k = tap(vec2(-2.0, -2.0));
        vec3 l = tap(vec2( 0.0, -2.0));
        vec3 m = tap(vec2( 2.0, -2.0));

        vec3 sum = g * 0.125;
        sum += (a + c + k + m) * 0.03125;
        sum += (b + f + h + l) * 0.0625;
        sum += (d + e + i + j) * 0.125;
        gl_FragColor = vec4(max(sum, vec3(0.0)), 1.0);
      }
    `,
    blending: NoBlending,
    depthTest: false,
    depthWrite: false,
  });
}

const tentSampleGlsl = /* glsl */ `
  vec3 sampleTent(sampler2D tex, vec2 uv, vec2 stepUv) {
    vec2 lo = stepUv * 0.25;
    vec2 hi = 1.0 - lo;
    vec3 s =
        texture2D(tex, clamp(uv + vec2(-stepUv.x,  stepUv.y), lo, hi)).rgb * 1.0
      + texture2D(tex, clamp(uv + vec2(      0.0,  stepUv.y), lo, hi)).rgb * 2.0
      + texture2D(tex, clamp(uv + vec2( stepUv.x,  stepUv.y), lo, hi)).rgb * 1.0
      + texture2D(tex, clamp(uv + vec2(-stepUv.x,       0.0), lo, hi)).rgb * 2.0
      + texture2D(tex, clamp(uv,                              lo, hi)).rgb * 4.0
      + texture2D(tex, clamp(uv + vec2( stepUv.x,       0.0), lo, hi)).rgb * 2.0
      + texture2D(tex, clamp(uv + vec2(-stepUv.x, -stepUv.y), lo, hi)).rgb * 1.0
      + texture2D(tex, clamp(uv + vec2(      0.0, -stepUv.y), lo, hi)).rgb * 2.0
      + texture2D(tex, clamp(uv + vec2( stepUv.x, -stepUv.y), lo, hi)).rgb * 1.0;
    return s * (1.0 / 16.0);
  }
`;

function makeBloomUpsampleAddMaterial() {
  return new ShaderMaterial({
    name: "Ac7Bloom.upsampleAdd",
    uniforms: {
      tLow: { value: null },
      uTexelSize: { value: new Vector2(1, 1) },
      uFilterRadius: { value: 1.0 },
      uScatter: { value: 0.6 },
    },
    vertexShader: fullscreenVertex,
    fragmentShader: /* glsl */ `
      uniform sampler2D tLow;
      uniform vec2 uTexelSize;
      uniform float uFilterRadius;
      uniform float uScatter;
      varying vec2 vUv;

      ${tentSampleGlsl}

      void main() {
        vec3 tent = sampleTent(tLow, vUv, uTexelSize * uFilterRadius);
        gl_FragColor = vec4(tent * uScatter, 1.0);
      }
    `,
    transparent: true,
    blending: AdditiveBlending,
    depthTest: false,
    depthWrite: false,
  });
}

function makeBloomUpsampleMergeMaterial() {
  return new ShaderMaterial({
    name: "Ac7Bloom.upsampleMerge",
    uniforms: {
      tHigh: { value: null },
      tLow: { value: null },
      uTexelSize: { value: new Vector2(1, 1) },
      uFilterRadius: { value: 1.0 },
      uScatter: { value: 0.6 },
    },
    vertexShader: fullscreenVertex,
    fragmentShader: /* glsl */ `
      uniform sampler2D tHigh;
      uniform sampler2D tLow;
      uniform vec2 uTexelSize;
      uniform float uFilterRadius;
      uniform float uScatter;
      varying vec2 vUv;

      ${tentSampleGlsl}

      void main() {
        vec3 high = texture2D(tHigh, vUv).rgb;
        vec3 tent = sampleTent(tLow, vUv, uTexelSize * uFilterRadius);
        gl_FragColor = vec4(high + tent * uScatter, 1.0);
      }
    `,
    blending: NoBlending,
    depthTest: false,
    depthWrite: false,
  });
}

function makeBloomCompositeMaterial() {
  return new ShaderMaterial({
    name: "Ac7Bloom.composite",
    uniforms: {
      tScene: { value: null },
      tBloom: { value: null },
      uBloomScale: { value: 0.6 },
    },
    vertexShader: fullscreenVertex,
    fragmentShader: /* glsl */ `
      uniform sampler2D tScene;
      uniform sampler2D tBloom;
      uniform float uBloomScale;
      varying vec2 vUv;

      void main() {
        vec4 scene = texture2D(tScene, vUv);
        vec3 bloom = texture2D(tBloom, vUv).rgb;
        gl_FragColor = vec4(scene.rgb + bloom * uBloomScale, scene.a);
      }
    `,
    blending: NoBlending,
    depthTest: false,
    depthWrite: false,
  });
}

function makeSeparableDofShader(axis: [number, number]) {
  const def = defaultAc7PostTuning.dof;
  return {
    uniforms: {
      tDiffuse: { value: null },
      uResolution: { value: new Vector2(1, 1) },
      uPixelRatio: { value: 1 },
      uAxis: { value: new Vector2(axis[0], axis[1]) },
      uIsOrtho: { value: 0 },
      uCameraPos: { value: new Vector3() },
      uFocusPoint: { value: new Vector3() },
      uCamForward: { value: new Vector3(0, -1, 0) },
      uInvViewProj: { value: new Matrix4() },
      uFocusY: { value: 0 },
      uFocusDist: { value: 1200 },
      uMaxBlur: { value: def.maxBlur },
      uFocusRange: { value: def.focusRange },
      uFocusOffset: { value: def.focusOffset },
      uNearWeight: { value: def.nearWeight },
      uFarWeight: { value: def.farWeight },
      uBokehGain: { value: def.bokehGain },
    },
    vertexShader: fullscreenVertex,
    fragmentShader: /* glsl */ `
      uniform sampler2D tDiffuse;
      uniform vec2 uResolution;
      uniform float uPixelRatio;
      uniform vec2 uAxis;
      uniform float uMaxBlur;
      uniform float uBokehGain;
      varying vec2 vUv;

      ${cocGlsl}

      const int HALF_TAPS = 10;

      void main() {
        vec4 center = texture2D(tDiffuse, vUv);
        float coc = computeCoc(vUv);
        float radiusPx = coc * uMaxBlur * uPixelRatio;

        if (radiusPx < 0.25) {
          gl_FragColor = center;
          return;
        }

        vec2 stepUv = (uAxis * (radiusPx / float(HALF_TAPS))) / uResolution;
        vec3 accum = center.rgb;
        float totalWeight = 1.0;

        for (int i = -HALF_TAPS; i <= HALF_TAPS; i++) {
          if (i == 0) continue;
          float t = float(i) / float(HALF_TAPS);
          vec2 sampleUv = clamp(vUv + stepUv * float(i), vec2(0.001), vec2(0.999));
          float sampleCoc = computeCoc(sampleUv);
          float leakGuard = smoothstep(0.0, 0.35, sampleCoc);
          float kernel = exp(-t * t * 1.45) * mix(0.25, 1.0, leakGuard);

          vec3 s = texture2D(tDiffuse, sampleUv).rgb;
          float lum = dot(s, vec3(0.2126, 0.7152, 0.0722));
          float bokehBoost = 1.0 + min(lum, 2.5) * uBokehGain * min(coc, 1.0);
          float w = kernel * bokehBoost;
          accum += s * w;
          totalWeight += w;
        }

        gl_FragColor = vec4(accum / totalWeight, center.a);
      }`,
  };
}

/** 3D 场景专用渲染目标：4× MSAA + Depth/Stencil，仅 Resolve 颜色缓冲。 */
export function createAc7SceneRenderTarget(width: number, height: number) {
  const rt = new WebGLRenderTarget(Math.max(1, Math.round(width)), Math.max(1, Math.round(height)), {
    type: HalfFloatType,
    depthBuffer: true,
    stencilBuffer: true,
    samples: 4,
    resolveDepthBuffer: false,
    resolveStencilBuffer: false,
    storeMultisampledDepthBuffer: false,
    storeMultisampledStencilBuffer: false,
  });
  rt.texture.name = "Ac7Post.scene";
  return rt;
}

/** 后处理 ping-pong 专用渲染目标：1× 非 MSAA、无 Depth/Stencil，避免多余 MSAA Resolve 与显存浪费。 */
export function createAc7PostRenderTarget(width: number, height: number, name = "Ac7Post.post") {
  const rt = new WebGLRenderTarget(Math.max(1, Math.round(width)), Math.max(1, Math.round(height)), {
    type: HalfFloatType,
    depthBuffer: false,
    stencilBuffer: false,
    samples: 0,
    minFilter: LinearFilter,
    magFilter: LinearFilter,
    wrapS: ClampToEdgeWrapping,
    wrapT: ClampToEdgeWrapping,
  });
  rt.texture.name = name;
  rt.texture.generateMipmaps = false;
  return rt;
}

export class Ac7PostPipeline {
  private renderer: WebGLRenderer;
  private sceneTarget: WebGLRenderTarget;
  private postTargetA: WebGLRenderTarget;
  private postTargetB: WebGLRenderTarget;
  private bloomMips: WebGLRenderTarget[];
  private bloomHistory: [WebGLRenderTarget, WebGLRenderTarget];
  private bloomHistoryIndex = 0;
  private bloomHistoryValid = false;
  private scenePass: RenderPass;
  private bloomPrefilterMat: ShaderMaterial;
  private bloomTemporalMat: ShaderMaterial;
  private bloomDownsampleMat: ShaderMaterial;
  private bloomUpsampleAddMat: ShaderMaterial;
  private bloomUpsampleMergeMat: ShaderMaterial;
  private bloomCompositeMat: ShaderMaterial;
  private bloomQuad: FullScreenQuad;
  private dofPasses: [ShaderPass, ShaderPass];
  private outputPass: OutputPass;
  private bloomEnabled = defaultAc7PostTuning.bloom.enabled;
  private bloomStrength = defaultAc7PostTuning.bloom.strength;
  private bloomRadius = defaultAc7PostTuning.bloom.radius;
  private bloomThreshold = defaultAc7PostTuning.bloom.threshold;
  private dofEnabled = defaultAc7PostTuning.dof.enabled;
  private viewProj = new Matrix4();
  private invViewProj = new Matrix4();
  private prevViewProj = new Matrix4();
  private prevFocus = new Vector3();
  private prevViewDistance = 0;
  private prevIsOrtho: boolean | null = null;
  private camForward = new Vector3();
  private lastBlendAlpha = 1.0;

  constructor(renderer: WebGLRenderer, scene: Scene, camera: Camera, width: number, height: number, pixelRatio: number) {
    this.renderer = renderer;
    const rw = Math.max(1, Math.round(width * pixelRatio));
    const rh = Math.max(1, Math.round(height * pixelRatio));

    this.sceneTarget = createAc7SceneRenderTarget(rw, rh);
    this.postTargetA = createAc7PostRenderTarget(rw, rh, "Ac7Post.postA");
    this.postTargetB = createAc7PostRenderTarget(rw, rh, "Ac7Post.postB");

    this.bloomMips = [];
    let mw = Math.max(1, Math.round(rw / 2));
    let mh = Math.max(1, Math.round(rh / 2));
    for (let i = 0; i < BLOOM_MIPS; i++) {
      this.bloomMips.push(createAc7PostRenderTarget(mw, mh, `Ac7Post.bloomMip${i}`));
      mw = Math.max(1, Math.round(mw / 2));
      mh = Math.max(1, Math.round(mh / 2));
    }
    const hw = this.bloomMips[0].width;
    const hh = this.bloomMips[0].height;
    this.bloomHistory = [
      createAc7PostRenderTarget(hw, hh, "Ac7Post.bloomHistA"),
      createAc7PostRenderTarget(hw, hh, "Ac7Post.bloomHistB"),
    ];

    this.scenePass = new RenderPass(scene, camera);
    this.scenePass.renderToScreen = false;

    this.bloomPrefilterMat = makeBloomPrefilterMaterial();
    this.bloomTemporalMat = makeBloomTemporalMaterial();
    this.bloomDownsampleMat = makeBloomDownsampleMaterial();
    this.bloomUpsampleAddMat = makeBloomUpsampleAddMaterial();
    this.bloomUpsampleMergeMat = makeBloomUpsampleMergeMaterial();
    this.bloomCompositeMat = makeBloomCompositeMaterial();
    this.bloomQuad = new FullScreenQuad(this.bloomPrefilterMat);

    this.dofPasses = [
      new ShaderPass(makeSeparableDofShader([1, 0])),
      new ShaderPass(makeSeparableDofShader([0, 1])),
    ];
    for (const pass of this.dofPasses) {
      pass.material.depthTest = false;
      pass.material.depthWrite = false;
      pass.renderToScreen = false;
    }

    this.outputPass = new OutputPass();
    this.outputPass.renderToScreen = true;

    this.setSize(width, height, pixelRatio);
    this.applyTuning(defaultAc7PostTuning);
  }

  /** 当前 Bloom 时域滤波历史是否有效（供单测与诊断读取）。 */
  get hasBloomHistory() { return this.bloomHistoryValid; }

  /** 最近一帧 Bloom 时域滤波使用的融合权重（1.0 表示首帧或已重置）。 */
  get lastBloomBlendAlpha() { return this.lastBlendAlpha; }

  /** 清空 Bloom 时域历史缓冲（切换投影、大幅跳转时间轴或重置镜头时调用）。 */
  resetHistory() {
    this.bloomHistoryValid = false;
    this.prevIsOrtho = null;
  }

  setSize(width: number, height: number, pixelRatio: number) {
    const rw = Math.max(1, Math.round(Math.max(1, width) * pixelRatio));
    const rh = Math.max(1, Math.round(Math.max(1, height) * pixelRatio));
    this.sceneTarget.setSize(rw, rh);
    this.postTargetA.setSize(rw, rh);
    this.postTargetB.setSize(rw, rh);

    let mw = Math.max(1, Math.round(rw / 2));
    let mh = Math.max(1, Math.round(rh / 2));
    for (let i = 0; i < this.bloomMips.length; i++) {
      this.bloomMips[i].setSize(mw, mh);
      mw = Math.max(1, Math.round(mw / 2));
      mh = Math.max(1, Math.round(mh / 2));
    }
    const hw = this.bloomMips[0].width;
    const hh = this.bloomMips[0].height;
    this.bloomHistory[0].setSize(hw, hh);
    this.bloomHistory[1].setSize(hw, hh);

    for (const pass of this.dofPasses) {
      pass.uniforms.uResolution.value.set(rw, rh);
      pass.uniforms.uPixelRatio.value = pixelRatio;
    }
    this.resetHistory();
  }

  applyTuning(tuning: Ac7PostTuning) {
    this.bloomEnabled = tuning.bloom.enabled;
    this.bloomStrength = Math.max(0, tuning.bloom.strength);
    this.bloomRadius = Math.max(0, Math.min(1, tuning.bloom.radius));
    this.bloomThreshold = Math.max(0, tuning.bloom.threshold);
    if (!this.bloomEnabled) {
      this.bloomHistoryValid = false;
    }

    this.bloomPrefilterMat.uniforms.uThreshold.value = this.bloomThreshold;
    this.bloomPrefilterMat.uniforms.uKnee.value = Math.max(this.bloomThreshold * 0.5, 0.08);

    this.dofEnabled = tuning.dof.enabled && tuning.dof.maxBlur > 0.05;
    for (const pass of this.dofPasses) {
      pass.enabled = this.dofEnabled;
      pass.uniforms.uMaxBlur.value = tuning.dof.maxBlur;
      pass.uniforms.uFocusRange.value = tuning.dof.focusRange;
      pass.uniforms.uFocusOffset.value = tuning.dof.focusOffset;
      pass.uniforms.uNearWeight.value = tuning.dof.nearWeight;
      pass.uniforms.uFarWeight.value = tuning.dof.farWeight;
      pass.uniforms.uBokehGain.value = tuning.dof.bokehGain;
    }
  }

  private renderStableBloom(focus: Vector3, viewDistance: number, isOrtho: boolean) {
    const oldAutoClear = this.renderer.autoClear;
    this.renderer.autoClear = false;

    const mip0 = this.bloomMips[0];
    const historyPrev = this.bloomHistory[this.bloomHistoryIndex];
    const historyCurr = this.bloomHistory[1 - this.bloomHistoryIndex];

    // 2a. Prefilter + 13-tap Karis Downsample（sceneTarget -> mip0）：
    //     从 4× MSAA sceneTarget 切换到 1× mip0 时触发唯一 1 次 COLOR_BUFFER_BIT 硬件 Resolve。
    this.bloomPrefilterMat.uniforms.tDiffuse.value = this.sceneTarget.texture;
    this.bloomPrefilterMat.uniforms.uTexelSize.value.set(
      1 / Math.max(1, this.sceneTarget.width),
      1 / Math.max(1, this.sceneTarget.height),
    );
    this.bloomQuad.material = this.bloomPrefilterMat;
    this.renderer.setRenderTarget(mip0);
    this.renderer.clear();
    this.bloomQuad.render(this.renderer);

    // 2b. 半分辨率 Bloom 专用时域重投影滤波（mip0 + historyPrev -> historyCurr）
    const safeDist = Math.max(viewDistance, 1);
    const jumped = !this.bloomHistoryValid
      || this.prevIsOrtho !== isOrtho
      || focus.distanceToSquared(this.prevFocus) > (safeDist * 0.5) ** 2
      || Math.abs(safeDist - this.prevViewDistance) / Math.max(this.prevViewDistance, 1) > 0.6;
    const blendAlpha = jumped ? 1.0 : BLOOM_TEMPORAL_ALPHA;
    this.lastBlendAlpha = blendAlpha;

    this.bloomTemporalMat.uniforms.tCurrent.value = mip0.texture;
    this.bloomTemporalMat.uniforms.tHistory.value = historyPrev.texture;
    this.bloomTemporalMat.uniforms.uTexelSize.value.set(1 / Math.max(1, mip0.width), 1 / Math.max(1, mip0.height));
    this.bloomTemporalMat.uniforms.uInvViewProj.value.copy(this.invViewProj);
    this.bloomTemporalMat.uniforms.uPrevViewProj.value.copy(this.prevViewProj);
    this.bloomTemporalMat.uniforms.uFocusY.value = focus.y;
    this.bloomTemporalMat.uniforms.uBlendAlpha.value = blendAlpha;
    this.bloomQuad.material = this.bloomTemporalMat;
    this.renderer.setRenderTarget(historyCurr);
    this.renderer.clear();
    this.bloomQuad.render(this.renderer);

    this.bloomHistoryIndex = 1 - this.bloomHistoryIndex;
    this.bloomHistoryValid = true;
    this.prevViewProj.copy(this.viewProj);
    this.prevFocus.copy(focus);
    this.prevViewDistance = safeDist;
    this.prevIsOrtho = isOrtho;

    // 2c. 13-tap 抗锯齿逐级降采样（historyCurr -> mip1 -> ... -> mip4）
    this.bloomQuad.material = this.bloomDownsampleMat;
    let srcTarget: WebGLRenderTarget = historyCurr;
    for (let i = 1; i < this.bloomMips.length; i++) {
      const dstTarget = this.bloomMips[i];
      this.bloomDownsampleMat.uniforms.tDiffuse.value = srcTarget.texture;
      this.bloomDownsampleMat.uniforms.uTexelSize.value.set(
        1 / Math.max(1, srcTarget.width),
        1 / Math.max(1, srcTarget.height),
      );
      this.renderer.setRenderTarget(dstTarget);
      this.renderer.clear();
      this.bloomQuad.render(this.renderer);
      srcTarget = dstTarget;
    }

    // 2d. 9-tap Tent 渐进升采样（mip4 -> ... -> mip1 -> mip0）
    const scatter = 0.48 + (0.92 - 0.48) * this.bloomRadius;
    const filterRadius = 0.90 + (1.40 - 0.90) * this.bloomRadius;
    this.bloomUpsampleAddMat.uniforms.uFilterRadius.value = filterRadius;
    this.bloomUpsampleAddMat.uniforms.uScatter.value = scatter;
    this.bloomQuad.material = this.bloomUpsampleAddMat;
    for (let i = this.bloomMips.length - 1; i >= 2; i--) {
      const low = this.bloomMips[i];
      const high = this.bloomMips[i - 1];
      this.bloomUpsampleAddMat.uniforms.tLow.value = low.texture;
      this.bloomUpsampleAddMat.uniforms.uTexelSize.value.set(
        1 / Math.max(1, low.width),
        1 / Math.max(1, low.height),
      );
      this.renderer.setRenderTarget(high);
      this.bloomQuad.render(this.renderer);
    }

    // 最顶层将稳定的 historyCurr 与 mip1 升采样结果合并写入 mip0（不覆盖 historyCurr，保留供下一帧重投影）
    const mip1 = this.bloomMips[1];
    this.bloomUpsampleMergeMat.uniforms.tHigh.value = historyCurr.texture;
    this.bloomUpsampleMergeMat.uniforms.tLow.value = mip1.texture;
    this.bloomUpsampleMergeMat.uniforms.uTexelSize.value.set(
      1 / Math.max(1, mip1.width),
      1 / Math.max(1, mip1.height),
    );
    this.bloomUpsampleMergeMat.uniforms.uFilterRadius.value = filterRadius;
    this.bloomUpsampleMergeMat.uniforms.uScatter.value = scatter;
    this.bloomQuad.material = this.bloomUpsampleMergeMat;
    this.renderer.setRenderTarget(mip0);
    this.renderer.clear();
    this.bloomQuad.render(this.renderer);

    // 2e. 归一化能量并与原始场景合成到 postTargetA（省去额外全屏 CopyPass）
    let weightNorm = 1;
    let factor = scatter;
    for (let i = 1; i < this.bloomMips.length; i++) {
      weightNorm += factor;
      factor *= scatter;
    }
    this.bloomCompositeMat.uniforms.tScene.value = this.sceneTarget.texture;
    this.bloomCompositeMat.uniforms.tBloom.value = mip0.texture;
    this.bloomCompositeMat.uniforms.uBloomScale.value = (this.bloomStrength * BLOOM_GAIN) / weightNorm;
    this.bloomQuad.material = this.bloomCompositeMat;
    this.renderer.setRenderTarget(this.postTargetA);
    this.renderer.clear();
    this.bloomQuad.render(this.renderer);

    this.renderer.autoClear = oldAutoClear;
  }

  render(camera: Camera, focus: Vector3, viewDistance: number) {
    const prevTarget = this.renderer.getRenderTarget();

    // 1. 3D 场景渲染到 4× MSAA + Depth/Stencil 目标（驻守建筑模板描边在此完成）
    this.scenePass.camera = camera;
    this.scenePass.render(this.renderer, this.postTargetA, this.sceneTarget, 0, false);

    const isOrtho = camera instanceof OrthographicCamera;
    if (this.bloomEnabled || this.dofEnabled) {
      camera.updateMatrixWorld();
      this.viewProj.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
      this.invViewProj.copy(this.viewProj).invert();
    }

    let readBuffer: WebGLRenderTarget = this.sceneTarget;
    let writeBuffer: WebGLRenderTarget = this.postTargetA;

    // 2. 物理稳定双滤波 Bloom + 半分辨率时域重投影稳定
    if (this.bloomEnabled) {
      this.renderStableBloom(focus, viewDistance, isOrtho);
      readBuffer = this.postTargetA;
      writeBuffer = this.postTargetB;
    }

    // 3. 分离式三维焦平面 DOF 阶段：全程在 1× 非 MSAA 纹理上 ping-pong（0 次 Resolve）
    if (this.dofEnabled) {
      const dist = isOrtho ? viewDistance : camera.position.distanceTo(focus);
      camera.getWorldDirection(this.camForward);
      for (const pass of this.dofPasses) {
        pass.uniforms.uIsOrtho.value = isOrtho ? 1 : 0;
        pass.uniforms.uInvViewProj.value.copy(this.invViewProj);
        pass.uniforms.uCameraPos.value.copy(camera.position);
        pass.uniforms.uFocusPoint.value.copy(focus);
        pass.uniforms.uCamForward.value.copy(this.camForward);
        pass.uniforms.uFocusY.value = focus.y;
        pass.uniforms.uFocusDist.value = Math.max(dist, 1);
        pass.render(this.renderer, writeBuffer, readBuffer, 0, false);
        const nextRead = writeBuffer;
        writeBuffer = readBuffer === this.sceneTarget ? this.postTargetB : readBuffer;
        readBuffer = nextRead;
      }
    }

    // 4. 输出到屏幕（色调映射 + sRGB 转换）
    this.outputPass.render(this.renderer, writeBuffer, readBuffer, 0, false);
    this.renderer.setRenderTarget(prevTarget);
  }

  dispose() {
    this.scenePass.dispose();
    this.bloomPrefilterMat.dispose();
    this.bloomTemporalMat.dispose();
    this.bloomDownsampleMat.dispose();
    this.bloomUpsampleAddMat.dispose();
    this.bloomUpsampleMergeMat.dispose();
    this.bloomCompositeMat.dispose();
    this.bloomQuad.dispose();
    for (const pass of this.dofPasses) pass.dispose();
    this.outputPass.dispose();
    this.sceneTarget.dispose();
    this.postTargetA.dispose();
    this.postTargetB.dispose();
    for (const rt of this.bloomMips) rt.dispose();
    this.bloomHistory[0].dispose();
    this.bloomHistory[1].dispose();
  }
}
