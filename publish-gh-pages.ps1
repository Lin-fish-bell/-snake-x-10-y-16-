param(
  [Parameter(Mandatory=$true)][string]$Owner,
  [Parameter(Mandatory=$true)][string]$Repo,
  [switch]$UseGhCli,
  [switch]$CreateRepo
)

Write-Host "== 贪吃蛇教育游戏 · GitHub Pages 发布脚本 ==" -ForegroundColor Green
Write-Host "仓库: $Owner/$Repo"

# 基础检查
if (-not (Test-Path -Path "index.html")) { throw "未找到 index.html，请在项目根目录执行此脚本。" }
if (-not (Get-Command git -ErrorAction SilentlyContinue)) { throw "未安装 Git，请先安装 Git。" }

# 初始化 Git 仓库
if (-not (Test-Path -Path ".git")) {
  git init | Out-Null
}

# 统一主分支为 main
try { git symbolic-ref refs/heads/main refs/heads/main 2>$null } catch {}
git checkout -B main | Out-Null

# 提交当前内容
git add -A
if (-not (git diff --cached --quiet)) {
  git commit -m "chore: initial publish" | Out-Null
} else {
  Write-Host "工作区无变更，跳过提交。"
}

$remoteUrl = "https://github.com/$Owner/$Repo.git"

# 如果需要，用 gh CLI 创建仓库
if ($UseGhCli -and $CreateRepo) {
  if (-not (Get-Command gh -ErrorAction SilentlyContinue)) { throw "未检测到 GitHub CLI (gh)。请安装后重试，或去 GitHub 网站手动创建仓库。" }
  Write-Host "使用 gh CLI 创建仓库 $Owner/$Repo ..."
  gh repo create "$Owner/$Repo" --public --confirm | Out-Null
}

# 配置远程
if (-not (git remote | Select-String -SimpleMatch "origin")) {
  git remote add origin $remoteUrl | Out-Null
} else {
  git remote set-url origin $remoteUrl | Out-Null
}

# 推送 main 分支
git push -u origin main

# 创建并推送 gh-pages 分支（项目页常用默认来源）
Write-Host "构建 gh-pages 分支用于 Pages 发布..."
git checkout --orphan gh-pages
git reset -- .
git add -A
git commit -m "deploy: GitHub Pages"
git push -u origin gh-pages -f

# 切回 main
git checkout main | Out-Null

Write-Host "已推送 main 与 gh-pages 分支。" -ForegroundColor Green
Write-Host "接下来到 GitHub 仓库 Settings → Pages："
Write-Host "- Source 选择 'Deploy from a branch'"
Write-Host "- Branch 选择 'gh-pages'，文件夹选择 '/' 并保存"
Write-Host "等待 1-3 分钟，页面将发布在 仓库的 Pages URL 上。"



