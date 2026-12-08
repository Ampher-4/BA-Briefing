# BA-Briefing 快速上手与前端技术栈速查

这份文档面向**有其他领域工程经验、正在熟悉 Web 前端的开发者**，用来快速查阅本项目的技术栈、本地启停命令、测试方式、代码边界以及核心前端概念。

如果你想先看软件内部的数据流与模块关系，配合阅读 [architecture.md](architecture.md)（内含 4 张带关系标注的架构图）。

---

## 1. 技术栈与框架一览

BA-Briefing 是一个**纯前端静态站点（无后端服务器）**。它的技术选型非常克制——**没有引入 React、Vue、Angular 或 Tailwind CSS**，而是直接用 **TypeScript + 原生 DOM + 原生 CSS + Three.js** 编写。

> **为什么不用前端大框架？**  
> 核心渲染器 `src/replay/` 同时给桌面端应用 BAX（Vue + Tauri）和本静态网页共用。不绑定任何 UI 框架可以做到零耦合、体积极小，也方便直接操控高频更新的 3D 画布。

### 核心依赖（见 `package.json`）

| 角色 | 工具 / 库 | 版本 | 类比与在本项目的用途 |
| --- | --- | --- | --- |
| 运行环境 | **Node.js** + **npm** | `>= 22.12`（`.nvmrc` 指定 `22`） | 类似 Python + pip / Rust + cargo，仅在开发和打包阶段使用；最终产出纯静态文件交给浏览器运行 |
| 编程语言 | **TypeScript** | `5.9` | 带静态类型检查的 JavaScript 超集，编译期抓错；`tsconfig.json` 开启了 `strict: true` |
| 构建与开发服 | **Vite** | `7.3` | 本地热更新开发服务器（HMR）+ 生产环境打包器（把 `.ts`/`.css` 打包成浏览器可直接加载的 `dist/`） |
| 3D 渲染引擎 | **Three.js** | `0.187` | WebGL 的高层封装，负责地形、建筑、单位模型、轨迹、射弹、光照与相机 |
| 压缩包解压 | **fflate** | `0.8` | 纯 JS/TS 的高速 ZIP 解压库，在 Web Worker 里读取 `.replay.zip` |
| 视频封装 | **mediabunny** | `1.66` | 浏览器本地视频编码/封装（导出回放视频） |
| 运行时校验 | **zod** | `4.6` | 运行时数据结构校验（类似 Pydantic），用于 WebMCP 制作镜头的配方校验 |
| 单元测试 | **Vitest** | `5.1` | 类似 pytest / GoogleTest，与 Vite 共享配置，直接测试 TypeScript 模块 |

---

## 2. 本地运行：安装、启动与停止（Windows PowerShell）

所有命令在仓库根目录 `BA-Briefing` 下执行。

### ① 首次准备：检查环境并安装依赖

```powershell
node -v          # 确认 >= v22.12.0
npm ci           # 按 package-lock.json 严格安装依赖到 node_modules/
```

> `npm ci` 比 `npm install` 更可靠：它不会改动 `package-lock.json`，确保和 CI 环境依赖版本完全一致。只有新增或升级第三方库时才用 `npm install <pkg>`。

### ② 启动本地开发服务器

```powershell
npm run dev
```

启动后终端会打印类似：

```text
  VITE v7.3.8  ready in 200 ms

  ➜  Local:   http://localhost:5173/
```

- 在浏览器打开 `http://localhost:5173/` 即可查看页面。
- **热更新（HMR）**：修改 `src/` 下的 `.ts` / `.css` 并保存后，浏览器会自动更新或刷新，**不需要重启服务**。
- 指定端口或允许局域网访问（可选）：`npm run dev -- --port 5174 --host`

### ③ 常用调试 URL（直接拼接在 `http://localhost:5173/` 后）

| 相对地址 | 效果 | 常见用途 |
| --- | --- | --- |
| `?showcase=10007718` | 自动载入 Central Village 展示对局（默认也会载入） | 对比不同主题、反复验证配色和 UI |
| `?models` | 直接打开「单位模型图鉴」覆盖层 | 检查单位模型材质与图鉴主题联动 |
| `?map-preview` | 直接打开「地图预览」弹窗 | 检查纯地图模式下的主题和地形渲染 |
| `?unit-labels` | 跳到多单位带损伤时刻并开启游戏单位标签 | 检查单位标签叠层与侧栏读数 |
| `?radar-preview` | 跳到雷达开关变化时刻 | 检查雷达状态切换 |
| `?supply-preview` | 跳到补给消耗时刻（`=explosion` 看补给爆炸） | 检查补给图层与特效 |
| `?terrain-preview` | 跳到建筑摧毁时刻 | 检查楼体变暗与回退恢复 |
| `?audio-preview` | 在侧栏打开「音效预览」面板 | 试听各距离战斗音效 |

### ④ 如何停止开发服务器

- **常规方式（前台运行）**：切回运行 `npm run dev` 的终端窗口，按 **`Ctrl + C`**；如果 PowerShell 询问 `终止批处理操作吗(Y/N)?`，输入 `Y` 回车。
- **后台残留 / 端口 `5173` 被占用时强制关闭**：

```powershell
# 查看占用 5173 端口的进程 PID
Get-NetTCPConnection -LocalPort 5173 -ErrorAction SilentlyContinue | Select-Object LocalPort, OwningProcess

# 按查到的 PID 结束进程（把 <PID> 换成实际数字）
Stop-Process -Id <PID> -Force
```

### ⑤ 生产构建与预览打包产物

开发服务器和最终部署的静态文件略有差异（例如路径、压缩、代码分包）。发布或验证构建结果时：

```powershell
npm run build      # 先做 TypeScript 类型检查，再用 Vite 打包输出到 dist/
npm run preview    # 起一个静态服务预览 dist/（默认 http://localhost:4173/），Ctrl + C 停止
```

---

## 3. 测试框架与质量检查

本项目使用 **Vitest**（配置在 `vite.config.ts` 的 `test` 字段下，匹配 `tests/**/*.test.ts`）。

### 常用命令

```powershell
npm run typecheck                             # 仅跑 TypeScript 类型检查（tsc --noEmit），极快
npm test                                      # 跑完所有单元测试并退出（vitest run）
npx vitest                                    # 监听模式：改代码自动重跑相关测试（按 q 退出）
npx vitest run tests/player-palette.test.ts   # 只跑单个测试文件
npx vitest run -t "玩家配色"                   # 按用例名关键字过滤运行
```

### 测试范围与边界（重要）

`vite.config.ts` 指定了 `environment: "node"`，意味着单元测试跑在 **Node.js 纯逻辑环境**里，**没有真实浏览器和 WebGL 上下文**：
- **适合用 Vitest 测的**：回放解包与解码（`tests/import.test.ts`）、玩家色板分配（`tests/player-palette.test.ts`）、目标区匹配（`tests/zones.test.ts`）、单位模型映射（`tests/unit-models.test.ts`）、音效事件（`tests/replay-audio.test.ts`）、地图资源完整性（`tests/map-assets.test.ts`）、国际化（`tests/i18n.test.ts`）、WebMCP 配方（`tests/production.test.ts`）。
- **必须进浏览器肉眼核对的**：CSS 样式、颜色对比度、键盘焦点框（按 `Tab` 测试）、窄屏响应式布局、Three.js 实际画面、视频导出和图鉴弹窗。

### 提交前必跑三连（与 GitHub CI 一致）

```powershell
npm run typecheck
npm test
npm run build
```

---

## 4. 目录结构与代码修改边界

```text
BA-Briefing/
├── index.html                 # 网页 HTML 骨架（顶栏、查看器挂载点 #viewer、右侧栏、地图预览弹窗）
├── vite.config.ts             # Vite 打包与 Vitest 测试配置（base: "./" 适配子路径部署）
├── tsconfig.json              # TypeScript 严格编译检查配置
├── package.json               # 依赖与 npm 脚本入口
├── public/                    # 不经打包、原样复制的静态资源（通过 import.meta.env.BASE_URL 访问）
│   ├── maps/                  # 地图高度场、建筑 GLB、道路网格（从 BAX 同步）
│   └── showcase/10007718.json # 内置展示对局（预导出的 SceneFile JSON）
├── src/
│   ├── main.ts                # 页面外壳总入口：绑事件、主题下拉、加载回放、刷新侧栏
│   ├── style.css              # 页面外壳样式（:root 上的 --bg / --surface / --accent 等变量）
│   ├── legend-editor.ts       # 网页专用图例配色编辑器（叠加并持久化用户手动改色）
│   ├── unit-gallery.ts / .css # 单位模型图鉴（动态懒加载）
│   ├── map-preview.ts         # 地图预览弹窗（动态懒加载）
│   ├── import/                # 回放 ZIP 解包与二进制流解析（仅在 Web Worker 内加载）
│   ├── replay/                # 核心 3D 渲染器与播放查看器（上游来自 BAX）
│   ├── i18n/                  # 中英文文案（en.json 本站维护；replay-en.json 从 BAX 同步）
│   └── production/            # WebMCP 镜头制作与批量导出模块
├── tests/                     # Vitest 单元测试与虚构对局 fixture.ts
├── scripts/                   # 工具脚本（BAX 同步、地图导出、架构图生成 draw-architecture.py）
└── docs/                      # 文档与架构图
```

### ⚠️ 改代码前先看同步边界（`scripts/sync-from-bax.mjs`）

本仓库通过 `npm run sync` 从上游桌面端仓库 **BAX** 同步渲染器。修改文件前务必分清归属：

| 类别 | 典型文件 | 同步时的处理 | 建议做法 |
| --- | --- | --- | --- |
| **本站完全维护** | `index.html`、`src/main.ts`、`src/style.css`、`src/legend-editor.ts`、`src/unit-gallery.*`、本站新建模块 | 同步脚本不会碰它们 | **放开改**。网页级主题抽象、新主题注册与 UI 皮肤放这里 |
| **三方合并** | `src/replay/viewer.ts`、`src/replay/viewer.css`、`src/replay/stage.ts`、`src/replay/scene.ts` 等（见 `mergedFiles`） | 按上游基线做 `git merge-file` | **克制改动**，尽量只做小幅语义化调整（如抽 CSS 变量）以减少冲突 |
| **上游直接覆盖** | `src/replay/theme.ts`、`src/replay/unit-layer.ts`、`src/replay/materials.ts`、`public/maps/` | 下次 `npm run sync` 会**直接覆盖** | **不要把网页专用逻辑直接塞进去**；应通过外层组合复用其公开接口 |

---

## 5. 给非 Web 工程师的 5 个关键前端概念速查

下面 5 个概念在改主题和前端交互时会反复用到，直接结合本仓库代码理解：

### ① DOM（文档对象模型）与事件绑定
- 浏览器把 `index.html` 解析成一棵内存中的树（DOM 树），每个标签（`<header>`、`<select id="theme">`、`<section id="viewer">`）都是一个节点对象。
- 本项目在 `src/main.ts` 里直接用 `document.getElementById("theme")` 拿到节点，绑上 `themeSelect.onchange = () => { ... }`，改文字直接写 `el.textContent = ...`。没有虚拟 DOM 或响应式黑盒，调用链非常直观。

### ② CSS 自定义属性（CSS Variables，`--xxx`）与继承
- CSS 变量以 `--` 开头，例如 `src/style.css` 顶部的 `:root { --accent: #4cc2ff; }`（`:root` 就是整棵树的根节点 `<html>`）。
- 它像**作用域变量**一样沿 DOM 树向下继承；JS 可以运行时改写：`document.documentElement.style.setProperty("--accent", "#00e5ff")`，所有用到 `var(--accent)` 的元素会瞬间变色，无需重绘整页。
- **本仓库的坑点**：`src/replay/viewer.css` 在 `.rv` 上独立定义了 `--rv-*`（`--rv-bg`、`--rv-accent` 等），而且部分浮层背景写了固定色值。因此改 `:root` 的 `--accent` **不会自动影响 `.rv` 内部控件**。

### ③ 三层渲染分工：DOM vs Canvas 2D vs WebGL（Three.js）
- **DOM**：擅长排版、文字、按钮、表单、无障碍和键盘焦点（顶栏、侧栏、时间轴）。
- **Canvas 2D**：一张位图画布，靠 JS 逐像素/路径重绘，适合每帧都在动但不想频繁改 DOM 的 2D 元素（单位头顶标签 `unit-labels.ts`、击毁报幕 `kill-feed.ts`）。
- **WebGL（Three.js）**：走 GPU 着色器（GLSL）画 3D 场景。**关键区别：WebGL 完全不读 CSS**，换主题时必须由 TypeScript 显式调用 `setTheme(theme)` 把新颜色传进 Three.js 材质和 Shader `uniforms`。

### ④ ES Modules、动态 `import()` 与 Web Worker 分包
- 现代前端用 `import ... from "./xxx"` 组织模块。
- `import("./unit-gallery")` 这种**动态导入**会让 Vite 把它拆成单独文件，只有用户点了「单位模型」才下载。
- `new Worker(new URL("./worker.ts", import.meta.url), { type: "module" })` 启动独立后台线程：一方面避免解压大 ZIP 卡住 60fps 主线程，另一方面让几 MB 的 `tables.json` 单位表不进首屏主包。

### ⑤ 浏览器开发者工具（DevTools）日常排错三板斧
在浏览器按 **`F12`** 打开 DevTools：
1. **Elements（元素）**：点左上角箭头选中页面任意控件，右侧 **Styles / Computed** 面板可以直接看到它用的是哪个 CSS 变量、被哪条规则覆盖，甚至可以**现场双击改颜色看效果**（不改源码）。
2. **Console（控制台）**：查看 `console.log` 和运行时报错堆栈（Vite 开了 SourceMap，报错行号直接对应 `.ts` 源码）。
3. **Network（网络）**：确认展示对局 JSON、地图资源包（`public/maps/...`）是否 200 加载成功；勾选 **Disable cache** 避免调试时被缓存干扰。

---

## 6. 延伸阅读

- [architecture.md](architecture.md) — 软件数据流与 4 张 SVG 架构图（导入 / 播放与跳转 / 交互与渲染 / 主题现状）
- [CONTRIBUTING.md](../CONTRIBUTING.md) — 分支规范、提交信息格式、隐私约定与 BAX 同步说明
- [deployment.md](deployment.md) — GitHub Pages 构建与部署说明
- [webmcp.md](webmcp.md) — WebMCP 制作镜头协议说明
