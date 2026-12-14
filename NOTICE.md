# 来源与许可声明

BA-Briefing 的代码采用 MIT 许可（见 [LICENSE](LICENSE)）。下面列出的游戏素材和数据不在 MIT 许可范围内。

## 《Broken Arrow》游戏素材与数据

以下内容取自游戏《Broken Arrow》的文件，权利归原权利人所有，不属于本项目的 MIT 许可范围：

| 路径 | 内容 | 来源 |
|---|---|---|
| `src/replay/caption-icons.webp` | 击毁报幕中的单位剪影 | 游戏的单位缩略图，由 BAX 的图标目录拼成图集 |
| `public/maps/*/minimap.jpg` | 地图底图 | 游戏的小地图资源 |
| `public/maps/*/terrain-heights.bin`、`terrain-classes.png`、`terrain-classes.json` | 地形高度网格与地表分类 | 由游戏地形数据烘焙 |
| `public/maps/airbase/terrain.glb` | Airbase 的低多边形地形、建筑与地物 | 由游戏场景导出并简化 |
| `public/maps/*/roads.bin.gz` | 道路、桥面与机场铺装轮廓 | 游戏场景的路面几何与地表分类 |
| `public/maps/*/buildings.glb` | 房区建筑与大型地物的低多边形模板、位置、朝向与缩放 | 游戏预制体与场景实例表 |
| `public/maps/*/map.json` | 地图范围、目标区轮廓与开局布局 | 游戏的地图数据 |
| `src/import/tables.json` | 单位的类型、角色、兵种、载员与英文名；弹药的弹道、速度、杀伤半径与英文名 | BA-Units 整理的游戏数据表 |
| `src/import/variants.json` | 单位改型选项与改型名称 | BA-Units 整理的游戏数据表（Units、Modifications、Options） |
| `src/replay-soundbank/` | 战斗、点选、占领、履带与旋翼等 17 种回放音效及分类表 | 由游戏的 UI、武器和单位音效库采样加工或测音重合成，分类来自游戏弹药、武器和底盘预设 |
| `src/replay/unit-label-assets/` | 单位标签底板、边框、血条、压制辉光、四项部件图标与单位剪影图集 | 《Broken Arrow》1.3.0 的 `prefabsgui` 资源包，按 `HUD/Labels/Label.prefab` 布局；剪影来自 BA-DeckEditor，按 BA-Units 的型号与改型选项匹配剪影 |
| `src/import/status-limits.json` | 血量上限、装甲选项对应血量、压制上限 | BA-Units 的 Units、UnitArmors、Armors、Options 数据表；压制等级阈值来自游戏的 Buff Config |
| `public/arsenal/` | 单位改装槽位、护甲、机动、传感器、战术能力与武器弹药数值分片表 | 游戏数据表与本机 `localization_assets_all` 中英词库离线整理 |

由地表分类导出的 SVG 沿用相同的游戏素材权利归属。

单位标签图集与状态上限表使用 `scripts/export-unit-labels.py` 生成。

地图资源由 BAX 的 `tools/replay-maps/`（`export_terrain.py`、`export_airbase.py`、`export_buildings.py`、`pack_maps.py`）生成，数据表由 BAX 的 `scripts/import-replay-tables.mjs`、`scripts/import-unit-variants.mjs` 生成，再用本仓库的 `scripts/sync-from-bax.mjs` 复制过来。

## 区域底图

`src/replay/baltic-coast.txt` 由 Natural Earth 1:10m 陆地、湖泊、陆地国界和一级行政区界裁剪简化而成。该数据属于公有领域。[Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/)

## BAX

`src/replay/`（`unit-class.ts` 除外）复制自 BAX 的回放渲染器。`src/import/` 是 BAX 的 `crates/bax-engine/src/replay_scene.rs` 与 `variants.rs` 的 TypeScript 移植。BAX 采用 MIT 许可，版权声明为 `Copyright (c) 2026 BAX contributors`，许可条款与本项目的 LICENSE 相同。

## BriefingAtlas-Replay 设计预览

回放渲染器的几处写法（轨迹截面、开火星芒与击毁圆环、目标区亮边）和回放格式 1 的记录解码，最早来自作者自己的回放设计稿 BriefingAtlas-Replay（未公开）。BAX 在移植时已改写，并在其 NOTICE.md 中登记。

## 第三方依赖

| 包 | 许可 |
|---|---|
| [three](https://github.com/mrdoob/three.js) | MIT |
| [fflate](https://github.com/101arrowz/fflate) | MIT |
| [Mediabunny 1.66.5（视频封装，含源码和许可）](https://www.npmjs.com/package/mediabunny/v/1.66.5) | MPL-2.0 |

开发依赖（TypeScript、Vite、Vitest 及其依赖）不随页面分发，许可见各包。
