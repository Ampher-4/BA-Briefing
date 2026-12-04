// 单位模型的分派与建模约束（BAX 的 docs/guides/replay-modeling.md）：每个单位表条目都落到一个已有模型上，
// 面数、部件数、屏幕尺寸不超出预算，模型名不和射弹弹种重名。

import { expect, test } from "vitest";

import { unitTable } from "../src/import/tables";
import { modelKindOf, modelSpecs, projectileKinds, unitModel, unitModelKinds, UnitType } from "../src/replay";
import { unitClass } from "../src/replay/unit-class";

const kindOf = (category: number, type: number, role: number) => modelKindOf(unitClass(category, role), type, role);

test("variants split by Type and Role", () => {
  // 火炮类：火箭炮、迫击炮，自行榴弹炮与战术导弹车仍是火炮
  expect(kindOf(3, UnitType.Vehicle, 130)).toBe("mlrs");
  expect(kindOf(3, UnitType.Vehicle, 131)).toBe("mortar");
  expect(kindOf(3, UnitType.Vehicle, 132)).toBe("artillery");
  expect(kindOf(3, UnitType.Vehicle, 133)).toBe("artillery");
  // 防空类：近程一个新模型，远程沿用原来的防空模型
  expect(kindOf(3, UnitType.Vehicle, 16)).toBe("shorad");
  expect(kindOf(3, UnitType.Vehicle, 15)).toBe("airDefense");
  // 步战类里的反坦克车；侦察类的 Role 13 仍是侦察车
  expect(kindOf(2, UnitType.Vehicle, 13)).toBe("atgmCarrier");
  expect(kindOf(2, UnitType.Vehicle, 10)).toBe("ifv");
  expect(kindOf(0, UnitType.Vehicle, 13)).toBe("recon");
  // 直升机：武装与侦察直升机、通用与运输直升机；侦察类的旋翼仍是旋翼无人机
  expect(kindOf(5, UnitType.Rotary, 73)).toBe("attackHeli");
  expect(kindOf(5, UnitType.Rotary, 70)).toBe("attackHeli");
  expect(kindOf(5, UnitType.Rotary, 71)).toBe("helicopter");
  expect(kindOf(5, UnitType.Rotary, 72)).toBe("helicopter");
  expect(kindOf(0, UnitType.Rotary, 70)).toBe("rotorDrone");
  // 固定翼：轰炸机，其余战斗机、攻击机、运输机仍是固定翼
  expect(kindOf(6, UnitType.FixedWing, 162)).toBe("bomber");
  expect(kindOf(6, UnitType.FixedWing, 164)).toBe("jet");
  expect(kindOf(6, UnitType.FixedWing, 163)).toBe("jet");
  // 没有 Role 的旧场景按兵种
  expect(kindOf(3, UnitType.Vehicle, -1)).toBe("artillery");
  expect(kindOf(5, UnitType.Rotary, -1)).toBe("helicopter");
});

test("every unit in the table has a model", () => {
  const used = new Set<string>();
  for (const row of unitTable.values()) {
    const kind = modelKindOf(unitClass(row.category, row.role), row.type, row.role);
    expect(unitModelKinds, `${row.name} → ${kind}`).toContain(kind);
    used.add(kind);
  }
  // 每个模型都至少代表一个单位
  for (const kind of unitModelKinds) expect(used, kind).toContain(kind);
});

test("models stay within the modelling budget", () => {
  for (const kind of unitModelKinds) {
    const model = unitModel(kind);
    const spec = modelSpecs[kind];
    expect(spec.kind).toBe(kind);
    expect(projectileKinds as string[]).not.toContain(kind);
    // 侦察变体多一套桅杆和镜筒，最多 120 个三角面；其余不超过 92
    expect(model.triangles, kind).toBeLessThanOrEqual(kind.startsWith("recon") ? 120 : 92);
    expect(spec.parts.length, kind).toBeGreaterThanOrEqual(2);
    expect(spec.parts.length, kind).toBeLessThanOrEqual(5);
    // 地面单位 15～30 像素；空中单位脚下没有光斑托住，可以大一档
    expect(spec.screenPx, kind).toBeGreaterThanOrEqual(15);
    expect(spec.screenPx, kind).toBeLessThanOrEqual(spec.airborne ? 36 : 30);
  }
});
