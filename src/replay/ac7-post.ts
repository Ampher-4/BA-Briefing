// 《皇牌空战 7》后期渲染管线：UnrealBloom 泛光 + 三维焦平面分离式光学散景景深（DOF）+ OutputPass。
// 渲染目标显式开启 stencilBuffer 与 4× MSAA，确保驻守建筑模板描边与 1px 细网格/等高线同时清晰。

import {
  HalfFloatType,
  Matrix4,
  OrthographicCamera,
  Vector2,
  Vector3,
  WebGLRenderTarget,
  type Camera,
  type Scene,
  type WebGLRenderer,
} from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";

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
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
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

export class Ac7PostPipeline {
  private composer: EffectComposer;
  private scenePass: RenderPass;
  private bloomPass: UnrealBloomPass;
  private dofPasses: [ShaderPass, ShaderPass];
  private viewProj = new Matrix4();
  private invViewProj = new Matrix4();
  private camForward = new Vector3();

  constructor(renderer: WebGLRenderer, scene: Scene, camera: Camera, width: number, height: number, pixelRatio: number) {
    const rt = new WebGLRenderTarget(
      Math.max(1, Math.round(width * pixelRatio)),
      Math.max(1, Math.round(height * pixelRatio)),
      { type: HalfFloatType, depthBuffer: true, stencilBuffer: true, samples: 4 },
    );
    this.composer = new EffectComposer(renderer, rt);
    this.composer.renderTarget1.stencilBuffer = true;
    this.composer.renderTarget2.stencilBuffer = true;
    this.composer.setPixelRatio(pixelRatio);
    this.composer.setSize(width, height);

    this.scenePass = new RenderPass(scene, camera);
    const b = defaultAc7PostTuning.bloom;
    this.bloomPass = new UnrealBloomPass(
      new Vector2(Math.max(1, width * pixelRatio), Math.max(1, height * pixelRatio)),
      b.strength,
      b.radius,
      b.threshold,
    );
    this.dofPasses = [
      new ShaderPass(makeSeparableDofShader([1, 0])),
      new ShaderPass(makeSeparableDofShader([0, 1])),
    ];
    this.composer.addPass(this.scenePass);
    this.composer.addPass(this.bloomPass);
    this.composer.addPass(this.dofPasses[0]);
    this.composer.addPass(this.dofPasses[1]);
    this.composer.addPass(new OutputPass());
    this.setSize(width, height, pixelRatio);
    this.applyTuning(defaultAc7PostTuning);
  }

  setSize(width: number, height: number, pixelRatio: number) {
    const w = Math.max(1, width);
    const h = Math.max(1, height);
    this.composer.setPixelRatio(pixelRatio);
    this.composer.setSize(w, h);
    this.bloomPass.resolution.set(Math.max(1, Math.round(w * pixelRatio)), Math.max(1, Math.round(h * pixelRatio)));
    for (const pass of this.dofPasses) {
      pass.uniforms.uResolution.value.set(w * pixelRatio, h * pixelRatio);
      pass.uniforms.uPixelRatio.value = pixelRatio;
    }
  }

  applyTuning(tuning: Ac7PostTuning) {
    this.bloomPass.enabled = tuning.bloom.enabled;
    this.bloomPass.strength = tuning.bloom.strength;
    this.bloomPass.radius = tuning.bloom.radius;
    this.bloomPass.threshold = tuning.bloom.threshold;
    for (const pass of this.dofPasses) {
      pass.enabled = tuning.dof.enabled && tuning.dof.maxBlur > 0.05;
      pass.uniforms.uMaxBlur.value = tuning.dof.maxBlur;
      pass.uniforms.uFocusRange.value = tuning.dof.focusRange;
      pass.uniforms.uFocusOffset.value = tuning.dof.focusOffset;
      pass.uniforms.uNearWeight.value = tuning.dof.nearWeight;
      pass.uniforms.uFarWeight.value = tuning.dof.farWeight;
      pass.uniforms.uBokehGain.value = tuning.dof.bokehGain;
    }
  }

  render(camera: Camera, focus: Vector3, viewDistance: number) {
    this.scenePass.camera = camera;
    camera.updateMatrixWorld();
    this.viewProj.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    this.invViewProj.copy(this.viewProj).invert();
    const isOrtho = camera instanceof OrthographicCamera;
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
    }
    this.composer.render();
  }

  dispose() {
    for (const pass of this.composer.passes) pass.dispose();
    this.composer.dispose();
  }
}
