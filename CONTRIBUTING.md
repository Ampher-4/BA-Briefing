# 协作约定

## 代码从哪里改

| 目录 | 来源 | 怎么改 |
|---|---|---|
| `src/replay/` | BAX 的 `src/replay/`，网页触控和界面翻译由本仓库维护 | 共享功能在 BAX 验证后用 `npm run sync` 同步。脚本保留网页的 `stage-controls.ts`、`unit-class.ts`，按上次同步的 BAX 提交合并两端都有改动的相机、轨迹图和本地化文件 |
| `public/maps/` | BAX 的 `public/replay-maps/`（`tools/replay-maps/pack_maps.py` 生成） | 同上 |
| `src/import/tables.json`、`variants.json` | BAX 的 `replay-tables.json`、`unit-variants.json`（由 BA-Units 生成） | 同上；`variants.json` 由同步脚本精简 |
| `src/import/*.ts` | 本仓库；与 BAX 的 `crates/bax-engine/src/replay_scene.rs` 是同一套规则 | 两边一起改，测试期望值保持一致 |
| `src/main.ts`、`src/style.css`、`index.html`、`src/unit-gallery.*` | 本仓库 | 直接改。单位模型图鉴的卡片与 BAX 预览页 `dev/replay.html?tab=models` 同源，改动后同步到 BAX |

同步脚本默认 BAX 在同级目录（`../BAX`），也可以传路径：`node scripts/sync-from-bax.mjs D:\src\BAX`。

## 分支与提交

- `main` 始终可以构建、测试通过；推到 `main` 会自动部署到 GitHub Pages。
- 改动在短期分支上完成，分支名用 `类型/简短描述`，如 `feat/minimap`、`fix/drop-overlay`。
- 提交信息用 Conventional Commits 格式，摘要用中文：

  ```text
  feat(import): 支持回放格式 2
  fix(ui): 窄屏下侧栏遮住时间轴
  ```

  类型取 `feat`、`fix`、`docs`、`refactor`、`perf`、`test`、`build`、`chore`；范围取 `import`、`replay`、`ui`、`maps`、`ci`，跨模块时省略。
- 同步 BAX 的提交写明 BAX 的提交号，如 `chore(replay): 同步 BAX 渲染器（a1b2c3d）`。

## 提交前

```powershell
npm run typecheck
npm test
npm run build
```

CI 会在每个推送和拉取请求上跑同样的三步。

## 数据与隐私

- 回放文件含其他玩家的编号和名称。不要把真实回放、由它导出的场景 JSON 或截图提交进仓库；本机调试用的文件放在 `.local/`（已被忽略）。
- 本站的 Central Village 展示对局使用专门导出的公开场景。双方均使用编号化昵称，玩家账号编号均替换为场内编号。
- 测试和文档里只用虚构的名字、编号和比赛号，见 `tests/fixture.ts`。
- 报告问题时不要公开附上回放文件；需要时说明比赛编号和地图即可。

## 版本

版本号遵循语义化版本，写在 `package.json` 里；发布时在 `main` 上打附注标签 `vX.Y.Z`，并在 [CHANGELOG.md](CHANGELOG.md) 里记一节。

回放渲染器的英文文案在 BAX 的 `src/i18n/replay-en.json` 维护，随 `npm run sync` 同步。本站导入、地图预览等页面专用文案放在 `src/i18n/en.json`。
