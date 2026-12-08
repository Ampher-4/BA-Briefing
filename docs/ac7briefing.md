# `themes/ac7briefing` 视觉原型子项目使用与架构指南

`themes/ac7briefing` 是挂在 BA-Briefing 仓库内的一个**独立 Git 子仓库**，专门用于探索、验证和敲定《皇牌空战 7》简报风格的视觉审美（深黑蓝光学底板、精密网格与刻度、双层玻璃视差、斜纹双虚线红圈、近远双向散景景深、双侧横向泛光灯效，以及真实 3D 建筑/林地实战地图融合效果）。

等视觉方案和参数在这里定型后，再把成熟的配色、着色器与 UI 语义整合进主站主题系统，避免探索期频繁改动污染主仓库历史。

---

## 1. 为什么在子目录跑 `npm run dev` / `npm run build` 打开的却是主仓库？

这是第一次接触前端工具链时非常容易遇到的机制，原因有两点：

### ① `npm` 会向上查找最近的 `package.json`

`themes/ac7briefing/` **没有**自己的 `package.json` 和 `node_modules/`，它直接复用主仓库的依赖（`three`、`vite`、`typescript`）和 `public/maps/` 地图数据包。

当你在 `themes/ac7briefing` 目录里执行 `npm run dev` 或 `npm run build` 时：

```text
当前目录: BA-Briefing/themes/ac7briefing/  ← 没有 package.json
      ↓ npm 自动向上查找父目录
命中文件: BA-Briefing/package.json         ← 找到主仓库配置，并切回主仓库根目录执行脚本
```

所以执行效果和你在主仓库根目录运行完全一样：
- **`npm run dev`** 启动的是**主仓库的 Vite 开发服务器**，根地址 `http://localhost:5173/` 指向主仓库根目录的 `index.html`（即 BA-Briefing 主站）。
- **`npm run build`** 执行的是主仓库的 `vite.config.ts`，只打包根入口 `index.html` 到 `dist/`，**不会**把 `themes/ac7briefing/` 打包进去。

### ② 子项目实际是通过“子路径”挂在同一个 Vite 开发服务器下的

Vite 开发服务器启动后，根目录 `BA-Briefing/` 下的任意子目录 HTML 都可以直接按路径访问：

- 主仓库页面：`http://localhost:5173/`（对应 `BA-Briefing/index.html`）
- **子项目页面**：`http://localhost:5173/themes/ac7briefing/`（对应 `BA-Briefing/themes/ac7briefing/index.html`）

---

## 2. 如何正确启动并直接打开这个子项目？

### 方式一：一键启动并自动打开子项目（推荐）

在仓库根目录（或在子目录，效果相同）执行：

```powershell
# 启动开发服务器，并让浏览器直接打开子项目首页（场景 01 港湾航迹）
npm run dev -- --open /themes/ac7briefing/

# 或者直接打开场景 04（Central Village 3D 实战地图）
npm run dev -- --open /themes/ac7briefing/?scene=central-village-tactical
```

> 说明：命令中间单独的 `--` 表示“后面的 `--open ...` 参数透传给底层的 `vite`，而不是给 `npm` 自己”。

### 方式二：常规启动 + 手动访问子路径

如果主仓库的 `npm run dev` 已经在后台跑着（比如你正在同时对照主站和子项目），**不需要再起第二个服务**，直接新开一个浏览器标签页访问即可：

- `http://localhost:5173/themes/ac7briefing/`

### 方式三：指定单独端口同时运行（可选）

如果想把子项目挂在独立端口（例如 `5174`）避免和主站混淆：

```powershell
npm run dev -- --port 5174 --open /themes/ac7briefing/
```

### 常用调试 URL 参数速查

以下参数可直接拼在 `http://localhost:5173/themes/ac7briefing/` 后，用 `&` 组合：

| 参数 | 可选值 | 作用 |
| --- | --- | --- |
| `scene` | `tallinn-harbour` / `coal-mountain` / `central-village` / `central-village-tactical` | 直达 01～04 四个场景之一 |
| `shot` | `0` / `1` / `2` | 载入后直接跳到对应预设镜头（如场景 04 的近景 / 林地 / 总览） |
| `lighting` | `blue` / `red` / `dual` | 切换左右双侧灯效：蓝光 / 红警 / 左蓝右红双色 |
| `tuning` | `0` / `1` | 初始收起（`0`）或展开（`1`）右侧临时调参面板 |

示例：

```text
http://localhost:5173/themes/ac7briefing/?scene=central-village-tactical&shot=0&lighting=blue
http://localhost:5173/themes/ac7briefing/?scene=tallinn-harbour&lighting=red&tuning=0
```

### 为什么目前不建议对子项目单独跑 `npm run build`？

- 本子项目定位是**本地视觉验证沙盒**，不参与主站 GitHub Pages 发布，平时只需 `npm run dev` 实时预览。
- 如果未来确实需要把子项目**独立打包成可部署的静态网站**（或彻底迁出 BA-Briefing 仓库），需要补齐三件事：
  1. 在 `themes/ac7briefing/` 内新建独立的 `package.json` 和 `vite.config.ts`；
  2. 在 `vite.config.ts` 中指定 `publicDir: "../../public"`（或拷贝所需的地图包目录）；
  3. 将 `cartography.ts` 里的 `mapAsset()` 路径由 `../../maps/...` 改为适配独立根目录的 `./maps/...`。

---

## 3. 子项目目录结构与模块职责

```text
themes/ac7briefing/
├── .git/                # 独立子仓库的 Git 元数据（已由主仓库 .gitignore 忽略）
├── .gitignore           # 子仓库忽略规则：排除 refs/ 本地参考图与系统临时文件
├── tsconfig.json        # 继承主仓库编译选项，仅检查本目录 *.ts
├── index.html           # 全屏简报骨架（WebGL 画布、双侧灯效层、左侧竖线轴、卫星窗、调参面板、底栏）
├── style.css            # AC7 深黑蓝样式、双侧横向拉丝泛光（mix-blend-mode: screen）、UI 布局
├── main.ts              # 入口与编排：WebGLRenderer、EffectComposer 后期链、镜头/单位时钟、45° 引线、调参面板联动
├── scenes.ts            # 四个演示场景的配置（地图、镜头眼位、动态单位编队、雷达圈与行动元数据）
├── cartography.ts       # 读取 public/maps/ 下的高度网格与小地图；提供平滑/原始采样与等高线 Marching Triangles 提取
├── graphics.ts          # 核心三维图形：深黑蓝玻璃底板、精密网格与游标刻度尺、双层玻璃、斜纹红圈、动态单位与虚线航迹
├── tactical-map.ts      # 场景 04 专用：加载真实 buildings.glb、building-ground.bin、roads.bin.gz 与 3D 视差林地树冠
├── dof-pass.ts          # 自定义双 Pass 可分离焦平面散景景深后期通道（21×21 = 441 等效二维采样）
├── previews/            # 各场景无头浏览器验收截图（参与子仓库版本控制，方便对比迭代变化）
├── references/          # 早期收集的公开参考图
└── refs/                # 你本地整理的 4K 参考截图（不参与 Git 版本控制）
```

### 渲染管线顺序（`main.ts`）

浏览器中每一帧的绘制顺序如下，便于你排查“为什么某项改动影响/不影响另一层”：

```text
WebGL 场景渲染 (RenderPass)
  ↓ 地形 / 建筑 / 林地 / 等高线 / 精密网格 / 红圈 / 动态单位
泛光后期 (UnrealBloomPass)
  ↓ 对高亮 HDR 线条与单位生成扩散光晕
双 Pass 焦平面景深 (DofPass: 水平 + 垂直)
  ↓ 按像素到地图焦平面的三维距离，对近景与远景做平滑散景虚化
色彩空间输出 (OutputPass: Linear → sRGB)
  ════════════ 以上在 WebGL <canvas> 内完成 ════════════
DOM + Canvas 2D 叠层（永远保持锐利，不受景深模糊影响）
  ├── .optical-lights : 左右双侧光源与横向拉丝泛光（mix-blend-mode: screen）
  ├── .leaders        : 2D Canvas 实时绘制 45° 细折线引线
  ├── .markers        : 实时跟踪三维移动单位的悬浮标签
  └── AC7 HUD 面板    : 左侧五重竖线轴、徽标、行动卡、右上卫星窗、右下遥测表、调参面板与底栏
```

---

## 4. 四个演示场景对照

| 编号 | 场景名（`scene` 参数） | 使用地图 | 核心渲染特征 | 主要用于验证 |
| --- | --- | --- | --- | --- |
| `01` | 港湾航迹 (`tallinn-harbour`) | Tallinn Harbour | 双层玻璃投影 + 发光海岸线 + 多路出击编队 | 沿海轮廓、双层玻璃视差、蓝/红双侧灯效 |
| `02` | 山脊剖面 (`coal-mountain`) | Coal Mountain | 双层玻璃投影 + 立体山体点阵 | 低空侧视起伏、双色灯效与景深纵深 |
| `03` | 村镇网格 (`central-village`) | Central Village | 双层玻璃投影 + 平滑发光等高线 + 精密网格 | 纯抽象测绘风格下的路网与等高线层级 |
| `04` | 实战地图 (`central-village-tactical`) | Central Village（全资产） | **1:1 真实 3D 建筑盒 + 3D 立体林地 + 矢量道路 + 场景三等高线与贴地精密网格（暂关双层玻璃投影）** | 验证 AC7 风格直接套用到 BA-Briefing 真实对战地图上的可读性与观感 |

---

## 5. 临时调参面板使用说明

右侧「`VISUAL TUNING · 临时调参`」面板（可由底栏 **「调参」** 按钮展开或收起）用于现场微调后期参数，无需反复改代码：

- **泛光 BLOOM**：控制 `UnrealBloomPass` 的开关、强度（`strength`）、扩散半径（`radius`）和起辉阈值（`threshold`）。
- **景深 DOF**：控制 `dof-pass.ts` 的开关、最大虚化强度（像素）、合焦清晰带范围、焦距前后偏移、近景/远景虚化倍率以及高光散景提亮。
- **两侧灯效 LAMPS**：整体缩放左右边缘灯源与横向拉丝的亮度（CSS 变量 `--lamp-intensity`）。
- **复制参数 / 重置默认**：调出满意的手感后，点 **「复制参数」** 会将当前 JSON 数值复制到剪贴板，可直接发给协作者或 Agent 固化进默认配置。

---

## 6. 日常开发、类型检查与常见坑排查

### 类型检查（与主仓库分开）

主仓库的 `npm run typecheck` 只检查 `src/` 和 `tests/`。检查子项目需要单独指定它的 `tsconfig.json`：

```powershell
npx tsc -p themes/ac7briefing/tsconfig.json --noEmit
```

### 常见坑：改了 `.ts` 代码但页面行为没变（调参面板不响应等）

- **现象**：刷新页面后看到了新的 HTML 结构（例如新加的按钮或面板），但点上去没反应或还是旧逻辑。
- **原因**：Vite 每次请求都会从磁盘直读 `index.html`，但对 `.ts` 模块会缓存在内存的 `moduleGraph` 里；在 Windows 上如果文件监听偶尔漏掉了变更事件（或者刚改动过子目录的 `.git` / `.gitignore`），Vite 可能继续返回旧缓存的 `.ts`。
- **解决**：
  1. 最彻底：切到运行 `npm run dev` 的终端按 `Ctrl + C` 停止后重新执行 `npm run dev`；
  2. 或在浏览器 DevTools（`F12`）→ **Network** 勾选 **Disable cache** 后强制刷新（`Ctrl + Shift + R`）。

---

## 7. 子仓库 Git 版本控制常用命令

`themes/ac7briefing` 有自己独立的 `.git`，且主仓库的 `.gitignore` 已经添加了 `/themes/ac7briefing/`，两者提交历史完全互不干扰。

在主仓库根目录操作子仓库时，用 `git -C themes/ac7briefing ...`（或先 `cd themes/ac7briefing` 再执行普通 `git` 命令）：

```powershell
# 查看子仓库修改状态（refs/ 已被忽略，不会出现）
git -C themes/ac7briefing status

# 保存一个视觉审美存档点
git -C themes/ac7briefing add -A
git -C themes/ac7briefing commit -m "style: tune DOF bokeh and tactical red ring"

# 查看子仓库历史记录
git -C themes/ac7briefing log --oneline

# 需要对比或回退到某个旧审美版本时
git -C themes/ac7briefing checkout <commit-hash>
```

> 延伸阅读：主仓库的整体技术栈与启停命令见 [quickstart.md](quickstart.md)，渲染架构与主题同步边界见 [architecture.md](architecture.md)。
