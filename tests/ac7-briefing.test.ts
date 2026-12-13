import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { Color, HalfFloatType, OrthographicCamera, PerspectiveCamera, Scene, Vector3, type WebGLRenderer, type WebGLRenderTarget } from "three";
import { describe, expect, it } from "vitest";

import { compute45LeaderPoints } from "../src/ac7-ui";
import { readArchive } from "../src/import/archive";
import { ac7Theme, computeGridSpec, marchContours, minimapToWorld, prepareScene, replayThemes, resolveUnitIcon, worldToMinimap } from "../src/replay";
import { Ac7PostPipeline, createAc7PostRenderTarget, createAc7SceneRenderTarget, defaultAc7PostTuning } from "../src/replay/ac7-post";
import { teamPalette } from "../src/replay/player-palette";

describe("AC7 theme & palette", () => {
  it("registers ac7Theme as the sole replay theme with 10 distinct team swatches", () => {
    expect(replayThemes).toEqual([ac7Theme]);
    expect(ac7Theme.id).toBe("ac7");
    expect(ac7Theme.background).toBe("#02060e");

    const players = [
      ...Array.from({ length: 5 }, (_, i) => ({ id: 100 + i, name: `A${i}`, team: "alpha" as const })),
      ...Array.from({ length: 5 }, (_, i) => ({ id: 200 + i, name: `B${i}`, team: "bravo" as const })),
    ];
    const styles = teamPalette(ac7Theme).stylesFor(players);
    const colors = [...styles.values()].map(s => s.color);
    expect(new Set(colors).size).toBe(10);
    for (const hex of colors) expect(hex).toMatch(/^#[0-9a-f]{6}$/);
  });
});

describe("AC7 cartography & minimap coordinate mapping", () => {
  it("computes proportional near-square grids for square and rectangular maps", () => {
    const sq = computeGridSpec({ xmin: 0, xmax: 9000, zmin: -9000, zmax: 0 });
    expect(sq.cols).toBe(10);
    expect(sq.rows).toBe(10);
    expect(sq.stepX).toBe(900);
    expect(sq.stepZ).toBe(900);
    expect(sq.unitScale).toBe(90);

    const rect = computeGridSpec({ xmin: 0, xmax: 12000, zmin: -6000, zmax: 0 });
    expect(rect.cols).toBe(10);
    expect(rect.rows).toBe(5);
    expect(rect.stepX).toBe(1200);
    expect(rect.stepZ).toBe(1200);
    expect(rect.unitScale).toBe(120);
  });

  it("round-trips worldToMinimap and minimapToWorld and clamps out-of-bounds points", () => {
    const bounds = { xmin: 100, xmax: 9100, zmin: -8500, zmax: -500 };
    for (const [x, z] of [[100, -8500], [9100, -500], [4600, -4500], [2350, -6100]]) {
      const mm = worldToMinimap(x, z, bounds);
      const back = minimapToWorld(mm.u, mm.v, bounds);
      expect(back.x).toBeCloseTo(x, 6);
      expect(back.z).toBeCloseTo(z, 6);
    }
    expect(worldToMinimap(-5000, 5000, bounds)).toEqual({ u: 0, v: 100 });
    expect(worldToMinimap(99999, -99999, bounds)).toEqual({ u: 100, v: 0 });
  });

  it("marches valid 3D vector contour segments on sloped terrain and empty arrays on flat ground", () => {
    const bounds = { xmin: 0, xmax: 2000, zmin: -2000, zmax: 0 };
    const flat = marchContours(bounds, () => 100, 24, 24);
    expect(flat.minor.length).toBe(0);
    expect(flat.major.length).toBe(0);

    const hill = marchContours(
      bounds,
      (x, z) => 100 + 60 * Math.exp(-(((x - 1000) ** 2 + (z + 1000) ** 2) / 300000)),
      32,
      32,
    );
    expect(hill.minor.length).toBeGreaterThan(0);
    expect(hill.major.length).toBeGreaterThan(0);
    expect(hill.minor.length % 6).toBe(0);
    expect(hill.major.length % 6).toBe(0);
    for (let i = 0; i < hill.major.length; i += 3) {
      const x = hill.major[i], y = hill.major[i + 1], z = hill.major[i + 2];
      expect(Number.isFinite(x) && Number.isFinite(y) && Number.isFinite(z)).toBe(true);
      expect(x).toBeGreaterThanOrEqual(bounds.xmin - 1e-3);
      expect(x).toBeLessThanOrEqual(bounds.xmax + 1e-3);
      expect(z).toBeGreaterThanOrEqual(bounds.zmin - 1e-3);
      expect(z).toBeLessThanOrEqual(bounds.zmax + 1e-3);
    }
  });
});

describe("AC7 45-degree leader line geometry", () => {
  it("produces an exact 45-degree diagonal when horizontal room is sufficient", () => {
    const pts = compute45LeaderPoints(320, 420, 740, 260);
    expect(pts).toHaveLength(4);
    expect(pts[0]).toEqual({ x: 320, y: 420 });
    expect(pts[3]).toEqual({ x: 740, y: 260 });
    // First and third segments are horizontal
    expect(pts[1].y).toBe(420);
    expect(pts[2].y).toBe(260);
    // Middle segment is strictly 45 degrees: |dx| === |dy|
    expect(Math.abs(pts[2].x - pts[1].x)).toBeCloseTo(Math.abs(pts[2].y - pts[1].y), 6);
  });

  it("produces an exact right-to-left 45-degree diagonal from the right intel window to a 3D unit", () => {
    const pts = compute45LeaderPoints(1120, 220, 620, 410, true);
    expect(pts).toHaveLength(4);
    expect(pts[0]).toEqual({ x: 1120, y: 220 });
    expect(pts[3]).toEqual({ x: 620, y: 410 });
    // First and third segments are horizontal, heading left
    expect(pts[1].y).toBe(220);
    expect(pts[1].x).toBeLessThan(pts[0].x);
    expect(pts[2].y).toBe(410);
    expect(pts[3].x).toBeLessThan(pts[2].x);
    // Middle diagonal segment is strictly 45 degrees: |dx| === |dy|
    expect(Math.abs(pts[2].x - pts[1].x)).toBeCloseTo(Math.abs(pts[2].y - pts[1].y), 6);
  });

  it("handles tightly spaced or aligned endpoints cleanly in both directions", () => {
    const aligned = compute45LeaderPoints(320, 300, 600, 300);
    expect(aligned).toEqual([{ x: 320, y: 300 }, { x: 600, y: 300 }]);
    const alignedRight = compute45LeaderPoints(1000, 300, 600, 300, true);
    expect(alignedRight).toEqual([{ x: 1000, y: 300 }, { x: 600, y: 300 }]);
    const tight = compute45LeaderPoints(320, 100, 380, 400);
    expect(tight[0]).toEqual({ x: 320, y: 100 });
    expect(tight[tight.length - 1]).toEqual({ x: 380, y: 400 });
    const tightRight = compute45LeaderPoints(680, 100, 620, 400, true);
    expect(tightRight[0]).toEqual({ x: 680, y: 100 });
    expect(tightRight[tightRight.length - 1]).toEqual({ x: 620, y: 400 });
  });
});

describe("AC7 right-intel unit silhouette atlas lookup", () => {
  it("resolves known thumbnail names and unit definition IDs and returns null for unknown units", () => {
    const byThumb = resolveUnitIcon({ unit: -1, thumbnail: "US_F22-Label.webp" });
    expect(byThumb).not.toBeNull();
    expect(byThumb!.width).toBeGreaterThan(0);
    expect(byThumb!.height).toBeGreaterThan(0);
    expect(byThumb!.sx % byThumb!.width).toBe(0);
    expect(byThumb!.sy % byThumb!.height).toBe(0);

    const byId = resolveUnitIcon({ unit: 1, thumbnail: null });
    expect(byId).not.toBeNull();
    expect(byId!.sx).toBeGreaterThanOrEqual(0);
    expect(byId!.sy).toBeGreaterThanOrEqual(0);

    expect(resolveUnitIcon({ unit: 9999999, thumbnail: "NO_SUCH_UNIT.webp" })).toBeNull();
  });
});

describe("Local sample replay smoke check", () => {
  const samplePath = path.resolve(import.meta.dirname, "../example/fight_10070731.replay.zip");

  it.skipIf(!existsSync(samplePath))("decodes and prepares the local example replay cleanly", () => {
    const bytes = new Uint8Array(readFileSync(samplePath));
    const file = readArchive(bytes);
    expect(file.format).toBe(1);
    expect(file.match).toBe(10070731);
    expect(file.map).toBe("Ruda");
    expect(file.duration).toBeGreaterThan(2600);
    expect(file.units.length).toBeGreaterThan(0);
    expect(file.players).toHaveLength(10);
    expect(file.eloLow).toBeGreaterThan(0);
    expect(file.eloHigh).toBeGreaterThanOrEqual(file.eloLow!);
    for (const p of file.players) {
      expect(p.name.length).toBeGreaterThan(0);
      expect(p.elo).toBeGreaterThan(0);
      expect(typeof p.eloDelta).toBe("number");
      expect(p.level).toBeGreaterThan(0);
      expect(p.country).toBeTruthy();
    }

    const prepared = prepareScene(file);
    expect(prepared.byId.size).toBe(file.units.length);
    expect(prepared.players[0].elo).toBe(file.players[0].elo);
    expect(prepared.players[0].level).toBe(file.players[0].level);
  });
});

describe("AC7 post-processing render target & MSAA resolve discipline", () => {
  it("configures scene target as 4x MSAA color-only resolve and post targets as 1x non-MSAA without depth/stencil", () => {
    const sceneRt = createAc7SceneRenderTarget(1920.4, 1080.2);
    expect(sceneRt.width).toBe(1920);
    expect(sceneRt.height).toBe(1080);
    expect(sceneRt.texture.type).toBe(HalfFloatType);
    expect(sceneRt.samples).toBe(4);
    expect(sceneRt.depthBuffer).toBe(true);
    expect(sceneRt.stencilBuffer).toBe(true);
    expect(sceneRt.resolveDepthBuffer).toBe(false);
    expect(sceneRt.resolveStencilBuffer).toBe(false);
    expect(sceneRt.storeMultisampledDepthBuffer).toBe(false);
    expect(sceneRt.storeMultisampledStencilBuffer).toBe(false);
    sceneRt.dispose();

    const postRt = createAc7PostRenderTarget(0, -10, "Ac7Post.test");
    expect(postRt.width).toBe(1);
    expect(postRt.height).toBe(1);
    expect(postRt.texture.name).toBe("Ac7Post.test");
    expect(postRt.texture.type).toBe(HalfFloatType);
    expect(postRt.samples).toBe(0);
    expect(postRt.depthBuffer).toBe(false);
    expect(postRt.stencilBuffer).toBe(false);
    postRt.dispose();
  });

  it("triggers exactly 1 color-only MSAA resolve per frame across all Bloom/DOF toggle combinations", () => {
    let currentTarget: WebGLRenderTarget | null = null;
    const clearColor = new Color(0x02060e);
    let clearAlpha = 1;
    const boundTargets: Array<WebGLRenderTarget | null> = [];
    const msaaResolves: WebGLRenderTarget[] = [];

    const mockRenderer = {
      autoClear: true,
      autoClearColor: true,
      autoClearDepth: true,
      autoClearStencil: true,
      outputColorSpace: "srgb",
      toneMapping: 0,
      toneMappingExposure: 1,
      getRenderTarget: () => currentTarget,
      setRenderTarget: (rt: WebGLRenderTarget | null) => {
        // Mirror WebGLRenderer: switching away from a multisampled target triggers an MSAA blit resolve.
        if (currentTarget && currentTarget.samples > 0 && currentTarget !== rt) {
          msaaResolves.push(currentTarget);
        }
        currentTarget = rt;
        boundTargets.push(rt);
      },
      getClearColor: (target: Color) => target.copy(clearColor),
      setClearColor: (color: Color | number, alpha?: number) => {
        if (typeof color === "number") clearColor.setHex(color);
        else clearColor.copy(color);
        if (alpha !== undefined) clearAlpha = alpha;
      },
      getClearAlpha: () => clearAlpha,
      setClearAlpha: (alpha: number) => { clearAlpha = alpha; },
      clear: () => {},
      clearDepth: () => {},
      render: () => {},
    } as unknown as WebGLRenderer;

    const scene = new Scene();
    const camera = new PerspectiveCamera(45, 16 / 9, 1, 5000);
    camera.position.set(0, 500, 500);
    camera.lookAt(0, 0, 0);

    const pipeline = new Ac7PostPipeline(mockRenderer, scene, camera, 1280, 720, 1.5);
    const combos: Array<[boolean, boolean]> = [
      [true, true],
      [true, false],
      [false, true],
      [false, false],
    ];

    for (const [bloomEnabled, dofEnabled] of combos) {
      boundTargets.length = 0;
      msaaResolves.length = 0;
      pipeline.applyTuning({
        bloom: { ...defaultAc7PostTuning.bloom, enabled: bloomEnabled },
        dof: { ...defaultAc7PostTuning.dof, enabled: dofEnabled },
      });
      pipeline.render(camera, new Vector3(0, 0, 0), 1000);

      // Strictly 1 MSAA resolve per frame, exclusively from the color-only scene target.
      expect(msaaResolves).toHaveLength(1);
      expect(msaaResolves[0].texture.name).toBe("Ac7Post.scene");
      expect(msaaResolves[0].samples).toBe(4);
      expect(msaaResolves[0].resolveDepthBuffer).toBe(false);
      expect(msaaResolves[0].resolveStencilBuffer).toBe(false);

      // No post-processing render target should use MSAA or Depth/Stencil.
      for (const rt of boundTargets) {
        if (!rt || rt.texture.name === "Ac7Post.scene") continue;
        expect(rt.samples).toBe(0);
        expect(rt.depthBuffer).toBe(false);
        expect(rt.stencilBuffer).toBe(false);
      }

      // Final draw renders to screen and restores prevTarget (null).
      expect(currentTarget).toBeNull();
    }

    pipeline.setSize(800, 600, 2);
    pipeline.dispose();
  });

  it("stabilizes Bloom temporally across smooth camera motion and resets cleanly on cuts, resize, or projection switch", () => {
    let currentTarget: WebGLRenderTarget | null = null;
    const clearColor = new Color(0x02060e);
    let clearAlpha = 1;
    const mockRenderer = {
      autoClear: true,
      autoClearColor: true,
      autoClearDepth: true,
      autoClearStencil: true,
      outputColorSpace: "srgb",
      toneMapping: 0,
      toneMappingExposure: 1,
      getRenderTarget: () => currentTarget,
      setRenderTarget: (rt: WebGLRenderTarget | null) => { currentTarget = rt; },
      getClearColor: (target: Color) => target.copy(clearColor),
      setClearColor: (color: Color | number, alpha?: number) => {
        if (typeof color === "number") clearColor.setHex(color);
        else clearColor.copy(color);
        if (alpha !== undefined) clearAlpha = alpha;
      },
      getClearAlpha: () => clearAlpha,
      setClearAlpha: (alpha: number) => { clearAlpha = alpha; },
      clear: () => {},
      clearDepth: () => {},
      render: () => {},
    } as unknown as WebGLRenderer;

    const scene = new Scene();
    const persp = new PerspectiveCamera(42, 16 / 9, 2, 40000);
    persp.position.set(0, 600, 800);
    persp.lookAt(0, 0, 0);
    const ortho = new OrthographicCamera(-800, 800, 450, -450, 1, 40000);
    ortho.position.set(0, 600, 800);
    ortho.lookAt(0, 0, 0);

    const pipeline = new Ac7PostPipeline(mockRenderer, scene, persp, 1280, 720, 1);
    const focus = new Vector3(0, 0, 0);

    // First frame initializes history without blending garbage.
    expect(pipeline.hasBloomHistory).toBe(false);
    pipeline.render(persp, focus, 1000);
    expect(pipeline.hasBloomHistory).toBe(true);
    expect(pipeline.lastBloomBlendAlpha).toBe(1);

    // Smooth camera pan engages temporal blending (< 0.5).
    focus.set(15, 0, -10);
    persp.position.set(15, 600, 790);
    persp.lookAt(focus);
    pipeline.render(persp, focus, 1000);
    expect(pipeline.lastBloomBlendAlpha).toBeGreaterThan(0);
    expect(pipeline.lastBloomBlendAlpha).toBeLessThan(0.5);

    // Explicit resetHistory forces clean first-frame capture.
    pipeline.resetHistory();
    expect(pipeline.hasBloomHistory).toBe(false);
    pipeline.render(persp, focus, 1000);
    expect(pipeline.lastBloomBlendAlpha).toBe(1);
    expect(pipeline.hasBloomHistory).toBe(true);

    // Switching perspective -> orthographic resets history automatically.
    pipeline.render(ortho, focus, 1000);
    expect(pipeline.lastBloomBlendAlpha).toBe(1);

    // Large camera teleport resets history automatically.
    pipeline.render(ortho, focus, 1000);
    expect(pipeline.lastBloomBlendAlpha).toBeLessThan(0.5);
    focus.set(5000, 0, -4000);
    pipeline.render(ortho, focus, 1000);
    expect(pipeline.lastBloomBlendAlpha).toBe(1);

    // Resize invalidates history; disabling bloom also clears history.
    pipeline.render(ortho, focus, 1000);
    expect(pipeline.lastBloomBlendAlpha).toBeLessThan(0.5);
    pipeline.setSize(1600, 900, 1);
    expect(pipeline.hasBloomHistory).toBe(false);
    pipeline.render(ortho, focus, 1000);
    expect(pipeline.lastBloomBlendAlpha).toBe(1);

    pipeline.applyTuning({
      bloom: { ...defaultAc7PostTuning.bloom, enabled: false },
      dof: { ...defaultAc7PostTuning.dof, enabled: false },
    });
    expect(pipeline.hasBloomHistory).toBe(false);
    pipeline.dispose();
  });
});
