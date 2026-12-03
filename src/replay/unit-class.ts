// 兵种：由单位表的 CategoryType 与 Role 组合得出（BAX 里是 Rust 一侧 bax-core 的 UnitClass，这里手写同样的取值）。
// 规则见 src/import/scene.ts 的 unitClass。
export type UnitClass = "recon" | "infantry" | "tank" | "ifv" | "transport" | "supply" | "airDefense" | "artillery" | "helicopter" | "jet" | "other";
