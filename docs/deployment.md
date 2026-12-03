# 部署

页面部署在 GitHub Pages，地址为 <https://johnjinhm.github.io/BA-Briefing/>。

## 自动部署

`.github/workflows/pages.yml` 在每次推到 `main`（或在 Actions 页面手动运行）时：

1. `npm ci`，跑类型检查和测试；
2. `npm run build`，输出 `dist/`；
3. 把 `dist/` 作为一个全新的单提交强制推到 `gh-pages` 分支。

`gh-pages` 只保留最新一次构建，不累积历史：地图资源约 15 MB，每次部署都留一份会让仓库很快变大。

工作流用仓库自带的 `GITHUB_TOKEN`，需要 `contents: write` 权限，已在工作流里声明。

## 首次启用

在仓库的 Settings → Pages 里，把 Source 设为 “Deploy from a branch”，分支选 `gh-pages`，目录选 `/ (root)`。也可以用命令行：

```powershell
gh api -X POST repos/JohnJinHM/BA-Briefing/pages -f "source[branch]=gh-pages" -f "source[path]=/"
```

免费账户的私有仓库不能开 Pages；仓库设为公开后再启用。

## 路径

Vite 的 `base` 设为 `./`，构建出的页面只用相对路径，放在任意子路径下都能用。地图资源按 `import.meta.env.BASE_URL + "maps/"` 取。`public/.nojekyll` 让 Pages 不经 Jekyll 处理，直接发布文件。

本地预览部署后的样子：

```powershell
npm run build
npx vite preview --base /BA-Briefing/
```
