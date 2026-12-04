# BA-Briefing

在浏览器里播放《Broken Arrow》（断箭）的对局回放，查看单位轨迹、开火、击毁和目标区争夺。地图支持跟随单位、切换投影和调节移轴景深。

**在线使用：** <https://johnjinhm.github.io/BA-Briefing/>

[打开 Central Village 展示对局](https://johnjinhm.github.io/BA-Briefing/) · 5 对 5 · 39 分 48 秒。首页停在 30:30，镜头框住本场目标区。两队均使用编号化昵称，从 `alpha player 1`、`bravo player 1` 到各队的 5 号。

回放文件只在浏览器里解析，不会上传到任何服务器。

回放的战斗声和单位行进声随镜头距离衰减。拖动时间轴上的「音量」可调节响度，刷新后会保留设置。「选项」可单独开关回放音效。试听页可跳到航弹落地、核爆、履带行进和旋翼掠过等片段，也可用近、中、远三档听距对比同一个声音。[打开音效试听](https://johnjinhm.github.io/BA-Briefing/?audio-preview)

## 使用

1. 在游戏里下载或观看一场对局的回放。游戏会把它存到

   ```text
   %USERPROFILE%\AppData\LocalLow\SteelBalalaikaStudio\BrokenArrow\Downloads\Replays
   ```

   文件名形如 `ru_fight_<比赛编号>.replay.zip`。
2. 打开页面，在右侧栏的「导入战报」里选择这个文件，或者直接把文件拖进页面。
3. 目标区按阵营着色。单位和轨迹按玩家着色，图例中的每个色点对应一名玩家，悬停可查看昵称。可在侧栏「选项」切换投影、调整景深，以及开关光斑、轨迹、射弹和选中单位的聚焦跟随。

| 操作 | 方式 |
|---|---|
| 旋转视角 | 左键拖动 |
| 平移视野 | 中键拖动（右键或 Shift + 左键也可以） |
| 缩放 | 滚轮 |
| 跟随单位 | 默认点选单位或在单位上向上滚轮即可聚焦并跟随。向下滚轮、平移或点 × 结束本次跟随。可在选项中关闭此功能 |
| 查看单位 | 点选；悬停显示名称 |
| 播放、暂停 | 空格，或时间轴左侧的按钮 |
| 时间轴摧毁柱 | 悬停查看该时段的击毁双方。点击柱子跳至首个事件，点击列表行可跳至指定击毁。 |
| 导出整局轨迹图 | 从右侧「对局」点击「预览轨迹图」，右上角菜单可「返回回放」。预览起始视角跟随回放，可独立旋转、平移、缩放，切换投影和景深，也可「俯视整局」。默认按玩家着色，可切阵营色。单位与弹药透明度默认分别为 20% 和 5%，双方路线重合处混合显示两队颜色。点位框和名称可分别开关。底图就绪后点击「导出轨迹图 PNG」导出当前构图，长边 1920 像素。若底图不可用，预览会提示，仍可保存地形和轨迹。 |
| 前后五秒 | ← → |
| 倍速 | 时间轴上的倍速按钮，0.5× 到 32× |
| 导出视频 | 调好镜头后点击时间轴右侧的「导出视频」，选择起止时间、倍速和分辨率，生成后点击「保存 MP4」。自动尺寸沿用当前画幅，长边最多 1920 像素；720p、1080p、1440p 和 4K 按 16:9 输出，画幅不同时居中留黑边。视频沿用当前投影、景深、图层和单位跟随，按 30 fps 在本机生成。 |
| 隐藏或恢复界面 | F1 |
| 击毁报幕 | 在「选项」中开关、调节大小和不透明度。默认大小 50%、不透明度 100%。两个滑杆的设置会在本机记住，视频预览与导出沿用相同效果，导出时也可单独开关报幕。 |
| 查看单位模型 | 点顶栏右上角的「单位模型」。每个模型一张卡片，显示近景、识别特征、部件和单位表里对应的单位。可切换本机、队友、对手配色，以及旋转、斜视、侧视、俯视视角，也可拖动单个模型。「地图尺度」按回放的默认视距和全图视距并排显示全部单位模型。地址加 `?models` 可直接打开，按 Esc 返回回放。 |

目前支持游戏 1.3.0 的回放格式 1。22 张正式地图均带地形、房区建筑和大型地物。道路、水域、林地和建成区按游戏原始的每像素 3 米绘制。地图包以外的场景会退回平地显示。

## 导出矢量地图

[下载全部 22 张分层 SVG（ZIP）](https://johnjinhm.github.io/BA-Briefing/downloads/BA-Briefing-map-svg.zip)

可从随包地表数据生成 22 张独立 SVG，在矢量编辑器中单独选取道路、跑道、水域、林地和建成区。默认轮廓简化容差为 0.7 个源像素，传入 `--tolerance 0` 可保留原始像素边界。

```powershell
python -m pip install rasterio shapely pillow
python scripts/export-map-svg.py --maps public/maps --out .local/map-svg
```

## 开发

需要 Node.js 22.12 或更新的版本。

```powershell
npm ci
npm run dev         # 本地开发服务器
npm test            # 单元测试（vitest）
npm run typecheck   # 类型检查
npm run build       # 输出到 dist/
npm run preview     # 预览 dist/
```

仓库结构和数据流见 [docs/architecture.md](docs/architecture.md)，部署见 [docs/deployment.md](docs/deployment.md)，协作约定见 [CONTRIBUTING.md](CONTRIBUTING.md)。

渲染器（`src/replay/`）、地图资源（`public/maps/`）和单位表（`src/import/*.json`）在 [BAX](https://github.com/JohnJinHM/BAX) 里维护，用 `npm run sync` 同步过来，不在本仓库里直接改。

## 许可

代码采用 MIT 许可，见 [LICENSE](LICENSE)。地图底图、地形与单位数据取自游戏文件，权利归原权利人所有，不在 MIT 许可范围内，详见 [NOTICE.md](NOTICE.md)。

本项目是玩家自制的非官方工具，与 Steel Balalaika 及发行商无关。
