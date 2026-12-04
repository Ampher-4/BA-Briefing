// 兵种：由单位表的 CategoryType 与 Role 组合得出（BAX 里是 Rust 一侧 bax-core 的 UnitClass，这里手写同样的取值）。
// 回放导入（src/import/scene.ts）和单位模型图鉴共用 unitClass；不依赖单位表，图鉴不会因此带上导入代码。
export type UnitClass = "recon" | "infantry" | "tank" | "ifv" | "transport" | "supply" | "airDefense" | "artillery" | "helicopter" | "jet" | "other";

/** 兵种：与 BAX 的 bax-core UnitClass::of 相同的 (CategoryType, Role) 规则。 */
export function unitClass(category: number | null, role: number | null): UnitClass {
  switch (category) {
    case 0: return "recon";
    case 1: return "infantry";
    case 2: return role === 11 ? "tank" : role === 10 || role === 13 ? "ifv" : "transport";
    case 3: return role === 14 ? "supply" : role === 15 || role === 16 ? "airDefense" : "artillery";
    case 5: return "helicopter";
    case 6: return "jet";
    default: return "other";
  }
}
