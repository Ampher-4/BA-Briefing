// 《皇牌空战 7》后期渲染管线：
// - 3D 场景渲染目标（sceneTarget）保留 4× MSAA + Depth/Stencil 以保证 1px 细网格与驻守建筑模板描边，
//   并显式关闭 resolveDepthBuffer / resolveStencilBuffer（后处理不读深度/模板，避免 ANGLE D3D11 模板 Resolve 慢路径）。
// - 后续 Bloom 回写与两遍分离式 DOF 全程在无 MSAA、无 Depth/Stencil 的 1× HalfFloat 纹理上 ping-pong，
//   每帧严格只发生 1 次 COLOR_BUFFER_BIT 硬件 MSAA Resolve，同时显存占用大幅下降。

import {
  HalfFloatType,
  Matrix4,
  NoBlending,
  OrthographicCamera,
  Vector2,
  Vector3,
  WebGLRenderTarget,
  type Camera,
  type Scene,
  type WebGLRenderer,
} from "three";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { CopyShader } from "three/addons/shaders/CopyShader.js";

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
  });
  rt.texture.name = name;
  return rt;
}

export class Ac7PostPipeline {
  private renderer: WebGLRenderer;
  private sceneTarget: WebGLRenderTarget;
  private postTargetA: WebGLRenderTarget;
  private postTargetB: WebGLRenderTarget;
  private scenePass: RenderPass;
  private copyPass: ShaderPass;
  private bloomPass: UnrealBloomPass;
  private dofPasses: [ShaderPass, ShaderPass];
  private outputPass: OutputPass;
  private bloomEnabled = defaultAc7PostTuning.bloom.enabled;
  private dofEnabled = defaultAc7PostTuning.dof.enabled;
  private viewProj = new Matrix4();
  private invViewProj = new Matrix4();
  private camForward = new Vector3();

  constructor(renderer: WebGLRenderer, scene: Scene, camera: Camera, width: number, height: number, pixelRatio: number) {
    this.renderer = renderer;
    const rw = Math.max(1, Math.round(width * pixelRatio));
    const rh = Math.max(1, Math.round(height * pixelRatio));

    this.sceneTarget = createAc7SceneRenderTarget(rw, rh);
    this.postTargetA = createAc7PostRenderTarget(rw, rh, "Ac7Post.postA");
    this.postTargetB = createAc7PostRenderTarget(rw, rh, "Ac7Post.postB");

    this.scenePass = new RenderPass(scene, camera);
    this.scenePass.renderToScreen = false;

    this.copyPass = new ShaderPass(CopyShader);
    this.copyPass.material.blending = NoBlending;
    this.copyPass.material.depthTest = false;
    this.copyPass.material.depthWrite = false;
    this.copyPass.renderToScreen = false;

    const b = defaultAc7PostTuning.bloom;
    this.bloomPass = new UnrealBloomPass(new Vector2(rw, rh), b.strength, b.radius, b.threshold);
    this.bloomPass.renderToScreen = false;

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

  setSize(width: number, height: number, pixelRatio: number) {
    const rw = Math.max(1, Math.round(Math.max(1, width) * pixelRatio));
    const rh = Math.max(1, Math.round(Math.max(1, height) * pixelRatio));
    this.sceneTarget.setSize(rw, rh);
    this.postTargetA.setSize(rw, rh);
    this.postTargetB.setSize(rw, rh);
    this.bloomPass.resolution.set(rw, rh);
    this.bloomPass.setSize(rw, rh);
    for (const pass of this.dofPasses) {
      pass.uniforms.uResolution.value.set(rw, rh);
      pass.uniforms.uPixelRatio.value = pixelRatio;
    }
  }

  applyTuning(tuning: Ac7PostTuning) {
    this.bloomEnabled = tuning.bloom.enabled;
    this.bloomPass.enabled = tuning.bloom.enabled;
    this.bloomPass.strength = tuning.bloom.strength;
    this.bloomPass.radius = tuning.bloom.radius;
    this.bloomPass.threshold = tuning.bloom.threshold;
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

  render(camera: Camera, focus: Vector3, viewDistance: number) {
    const prevTarget = this.renderer.getRenderTarget();

    // 1. 3D 场景渲染到 4× MSAA + Depth/Stencil 目标（驻守建筑模板描边在此完成）
    this.scenePass.camera = camera;
    this.scenePass.render(this.renderer, this.postTargetA, this.sceneTarget, 0, false);

    let readBuffer: WebGLRenderTarget = this.sceneTarget;
    let writeBuffer: WebGLRenderTarget = this.postTargetA;

    // 2. Bloom 阶段：先把已 Resolve（仅 COLOR_BUFFER_BIT，唯一 1 次）的场景颜色拷入 1× 非 MSAA 纹理，
    //    让 UnrealBloomPass 的叠加写回落在非 MSAA 的 postTargetA 上，避免对 sceneTarget 触发第 2 次 MSAA Resolve。
    if (this.bloomEnabled) {
      this.copyPass.render(this.renderer, this.postTargetA, this.sceneTarget, 0, false);
      this.bloomPass.render(this.renderer, this.postTargetB, this.postTargetA, 0, false);
      readBuffer = this.postTargetA;
      writeBuffer = this.postTargetB;
    }

    // 3. 分离式三维焦平面 DOF 阶段：全程在 1× 非 MSAA 纹理上 ping-pong（0 次 Resolve）
    if (this.dofEnabled) {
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
    this.copyPass.dispose();
    this.bloomPass.dispose();
    for (const pass of this.dofPasses) pass.dispose();
    this.outputPass.dispose();
    this.sceneTarget.dispose();
    this.postTargetA.dispose();
    this.postTargetB.dispose();
  }
}
