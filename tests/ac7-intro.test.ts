import { describe, expect, it } from "vitest";
import { BufferGeometry, Group, Mesh, Vector3 } from "three";
import { introDuration, introPose } from "../src/ac7-intro";
import { createMapSweep } from "../src/ac7-sweep";

describe("briefing entrance", () => {
  it("unfolds from the map center before the low camera lifts, then returns to the match", () => {
    for (const atlas of [false, true]) {
      const boot = introPose(0, atlas, 16 / 9);
      const scan = introPose(1340, atlas, 16 / 9);
      expect(boot.baseRadius).toBe(0);
      expect(scan.baseRadius).toBeGreaterThan(0);
      expect(scan.baseRadius).toBeLessThan(.5);
      expect(scan.lift).toBe(0);
      expect(scan.offset).toBeGreaterThan(0);
      let previous = scan;
      for (let ms = 1350; ms <= introDuration; ms += 50) {
        const pose = introPose(ms, atlas, 16 / 9);
        expect(pose.baseRadius).toBeGreaterThanOrEqual(previous.baseRadius);
        expect(pose.upperRadius).toBeGreaterThanOrEqual(previous.upperRadius);
        expect(pose.upperRadius).toBeLessThanOrEqual(pose.baseRadius);
        expect(pose.offset).toBeLessThanOrEqual(previous.offset);
        expect(pose.approach).toBeGreaterThanOrEqual(previous.approach);
        previous = pose;
      }
      expect(previous.offset).toBe(0);
      expect(previous.approach).toBe(1);
    }
  });

  it("lights the upper glass only once the blue plate reaches the corners", () => {
    for (const atlas of [false, true]) {
      const blue = introPose(1640, atlas, 16 / 9);
      expect(blue.baseRadius).toBeGreaterThan(Math.SQRT1_2 * .95);
      expect(blue.upperRadius).toBe(0);
      expect(blue.ignition).toBe(0);
      const flash = introPose(1730, atlas, 16 / 9);
      expect(flash.ignition).toBe(1);
      expect(flash.upperRadius).toBeLessThan(.05);
      const wave = introPose(2200, atlas, 16 / 9);
      expect(wave.ignition).toBeLessThan(.06);
      expect(wave.upperRadius).toBeGreaterThan(.4);
      expect(wave.finish).toBe(0);
      expect(introPose(3800, atlas, 16 / 9).finish).toBe(1);
    }
  });

  it("frames the optional continent and widens the view on portrait screens", () => {
    const board = introPose(3070, false, 16 / 9);
    const continent = introPose(3070, true, 16 / 9);
    expect(board.baseRadius).toBeGreaterThan(Math.SQRT1_2);
    expect(continent.baseRadius).toBeGreaterThan(board.baseRadius);
    expect(continent.span).toBeGreaterThan(board.span);
    expect(introPose(3070, false, 390 / 844).span).toBeGreaterThan(board.span);
  });

  it("retires the sweep before handing back control and disposes its resources", () => {
    const contour = new BufferGeometry();
    const sweep = createMapSweep(new Vector3(500, 0, -500), 1000, { y: -30, lines: [contour] });
    const root = new Group();
    const plane = sweep.layer.children[0] as Mesh;
    let disposed = 0;
    plane.geometry.addEventListener("dispose", () => disposed++);
    if (!Array.isArray(plane.material)) plane.material.addEventListener("dispose", () => disposed++);
    root.add(sweep.layer);
    let contourReleased = false;
    contour.addEventListener("dispose", () => { contourReleased = true; });
    sweep.update(introPose(2050, false, 1));
    expect(sweep.layer.visible).toBe(true);
    sweep.update(introPose(3800, false, 1));
    expect(sweep.layer.visible).toBe(false);
    sweep.dispose();
    expect(disposed).toBe(2);
    expect(contourReleased).toBe(false);
    contour.dispose();
    expect(root.children).toHaveLength(0);
  });
});
