import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

import { compute45LeaderPoints } from "../src/ac7-ui";
import { readArchive } from "../src/import/archive";
import { ac7Theme, computeGridSpec, marchContours, minimapToWorld, prepareScene, replayThemes, resolveUnitIcon, worldToMinimap } from "../src/replay";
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

    const prepared = prepareScene(file);
    expect(prepared.byId.size).toBe(file.units.length);
  });
});
