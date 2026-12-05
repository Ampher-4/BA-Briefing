# 结构与数据流

BA-Briefing 是一个没有后端的静态页面。用户选中的回放压缩包在浏览器里解压、解码、整理成场景，交给 three.js 渲染器播放。

```text
fight_<编号>.replay.zip
   │  File → ArrayBuffer（转交给 Worker，不复制）
   ▼
src/import/worker.ts ── archive.ts  按 manifest.json 取出四个文件，先核对大小再解压
   │                    scene.ts    解码数据流，整理成 SceneFile
   │                    wire.ts     线格式：变长整数、字段、数据包
   │                    tables.ts / variants.ts  单位与弹药表、改型名称
   ▼  SceneFile（结构化克隆传回主线程）
src/main.ts ── 右侧栏（导入、对局、回放选项、选中单位）
   ▼
src/replay/viewer.ts  ReplayViewer：地图、单位、轨迹、射弹、目标区、时间轴
   │  按 SceneFile.map（游戏场景名）在 maps/index.json 里找地图
   ▼
public/maps/<地图>/   map.json、minimap.jpg、terrain-heights.bin、terrain-classes.png，Airbase 用 terrain.glb，其余地图用 buildings.glb 加载建筑实例
```

## 目录

| 路径 | 内容 |
|---|---|
| `index.html`、`src/main.ts`、`src/style.css` | 页面外壳：顶栏、右侧栏、拖放 |
| `src/unit-gallery.ts`、`src/unit-gallery.css` | 单位模型图鉴，从顶栏「单位模型」打开，首次打开时才加载。读取 `src/import/tables.json`，列出每个模型对应的单位 |
| `src/import/` | 回放导入。只在 Web Worker 里加载，单位表和解码代码不进页面主包 |
| `src/replay/` | 回放渲染器，从 BAX 同步（见 [CONTRIBUTING.md](../CONTRIBUTING.md)） |
| `public/maps/` | 地图资源包，从 BAX 同步 |
| `tests/` | vitest 单元测试；`fixture.ts` 手工编码一场虚构对局 |
| `scripts/sync-from-bax.mjs` | 从 BAX 同步渲染器、地图和数据表 |

## 回放格式 1

压缩包里的 `manifest.json` 给出四个文件的路径：对局模型（JSON，含单位实例、出生时间、击毁记录）、元数据（地图场景名、时长）、玩家名单和二进制数据流。数据流由类 protobuf 的记录组成，每条记录带毫秒时间戳。查看器使用下列数据包。

| 数据包 | 用途 |
|---|---|
| `d2 00` 出生 | 单位和导弹的编号、玩家、型号、初始位置；导弹另有弹药、发射者和目标 |
| `214` 位置更新 | 每个实体的 x、y、z（可缺省） |
| `d4 00` 移除 | 实体离开场景的时刻 |
| `dd 00` GalaxyVarsFrame v1 | 单位实例的血量（变量 1）与压制值（变量 5），与出生描述的字段 6、16 组成时间序列 |
| `02 18` UnitGetCriticalEffect | 瞄准、装填、光学和机动四项完整等级，空字符串表示全部恢复。出生描述的重复字段 17 提供初始状态 |
| `02 64` 组件消息 101 | 开火：射手、弹药、目标单位或目标点 |
| `00 51` 消息 3 | 目标区归属变化 |
| `00 98` 阶段变化 | 单字节阶段值 `0x0a` 表示部署，首次 `0x14` 标记开战 |
| `00 54` 建筑摧毁 | 字段 1 为有符号 int32 建筑编号。同一编号首次摧毁时楼体变暗并以 60% 不透明度显示，仍可驻守。`00 53` 仅记录受损 |
| `d2 00` Supply、`02 05`、`d4 00` | 补给堆的出生位置与移除时间。空投堆从落地位置同步包开始显示 |
| `d4 00` Supply 移除原因 | 字段 2 的五字节负载以 `SupplyDestroyReason` 开头。只有 `0x14`（Exploded）生成爆炸，`0x05`（Loaded）与 `0x0a`（Ended）只移除补给。缺少原因的旧场景直接移除。 |
| `dd 00` SupplyPoints | 补给堆变量 3 是库存读数，初值来自出生描述字段 1。悬停或选中补给标签时显示当前时刻的整公斤数；每次实录消耗触发一秒黄色光效，连续消耗延长显示时间 |

整理时的几条规则：

- **时钟对齐。** 将同一单位在流中的出生毫秒与统计中的整秒 Unix 时间配对，估算录像起点。没有可配对的出生记录时使用对局模型的 UTC 日期。有有效的 `FightStatistic.StartTime` 时沿用统计时钟。自定义房间可能把该字段写成零，此时用流中的开战阶段标记定位比赛第零秒，再将战报的击毁时间换算到同一时间轴。
- **坐标。** 场景坐标为 (Unity X, Unity Y, −Unity Z)，与地图资源相同。
- **轨迹压缩。** 静止段只留首尾两个采样；时间保留两位小数，坐标一位。
- **搭载。** 徒步单位在载具里不报告位置。一段静止如果以跳到同一玩家某个载具旁结束，或者和接走它的载具一起被击毁，就记为在车上。
- **目标区。** 回放只记录易手，轮廓和这局启用了哪些目标区由查看器按地图的开局布局补上（`src/replay/zones.ts`）。

单位的可选 `status` 保留实录值及其生效时刻。血量上限取单位或所选装甲，压制上限取单位表。游戏 1.3.0 在 40%（徒步）或 50%（其他单位）进入压制，80% 进入恐慌。部件等级 0、1、2 分别为正常、受损和严重受损。旧场景缺少读数时，详情显示 `—`。

轨迹、开火、击毁与占领可对照 BAX 的 `bax replay-scene` 输出。

建筑编号由 Unity 实例根节点的位置和朝向生成。渲染器在地图载入后按编号匹配建筑，跳过无法唯一定位的实例。回放 10007718 在 04:05.04 同时摧毁 Foxtrot 附近的五个建筑实例，可用来核对楼体变色和回退后的颜色恢复。05:05.74，一队 Ognemetchiki 进入其中一栋，楼体显示驻守方颜色。

BAX 的 Rust 场景导出也包含 `buildingDestructions`。旧场景文件缺省为空列表。

## 地图资源包

`maps/index.json` 列出每张地图的游戏场景名、目录名、尺寸，以及是否有三维地形。每张地图的 `map.json` 给出：

- `bounds`：地图在场景坐标里的范围（x 从 0 到宽，z 从 −高 到 0）。
- `objectives`：目标区编号、名称与轮廓。
- `layouts`：开局布局，`matchmaking` 为排位，其余按双方人数（如 `"2v2"`）。
- `heights`：高度网格的列数、行数、间距（30 米）、原点和缩放。`terrain-heights.bin` 是小端 int16，单位分米，第 0 行在北边。
- `buildingGround` 为可选的楼区地形修正。每个受影响的地形单元细分为 8 × 8 格，按分米记录各顶点相对于原三角面的下降量。路面和贴地单位共用修正后的高度。

从游戏资源重建时，先运行 `scripts/export-building-ground.py`，再运行 `scripts/export-roads.py`，两个脚本都接受 `--game`、`--tools`、`--maps` 和可选的 `--scene`。前者将屋面与地形三角面相交的区域对齐到 Unity TerrainData，港区船体取附近水位；后者按同一套细分三角形切割道路。抬高的桥面周围保留原有高程。

`roads` 指向压缩的路面三角网格。导出脚本 `scripts/export-roads.py` 读取游戏场景里的道路、桥面及机场铺装网格，用地表分类轮廓补齐其余路段和停机坪。网格沿地形三角形边界切分，显示时与地形共享高程、林冠、光照及主题。脚本的 `--svg-out` 参数可单独导出补绘的轮廓。

高度场地图通过 buildings.glb 载入各建筑模板的位置、旋转与缩放。每个模板一次实例化绘制。地表着色使用原生 3 米分类图，远景用 mipmap 过滤；像素坐标的原点位于地图西北角。
