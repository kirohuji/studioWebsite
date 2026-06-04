# 同时启动后端和前端开发服务器
# 用法: .\dev.ps1

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  上海影与达科技 - 工作室官网开发环境" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

$rootDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$backendDir = Join-Path $rootDir "apps\backend"
$frontendDir = Join-Path $rootDir "apps\frontend"

Write-Host "[信息] 后端端口: 3101  前端端口: 5273" -ForegroundColor Yellow
Write-Host "[信息] 数据库: postgresql://echoon2:echoon2@localhost:5432/yingyuda" -ForegroundColor Yellow
Write-Host ""

# 在新窗口中启动后端
Write-Host "[启动] 后端 (NestJS)..." -ForegroundColor Green
$backendJob = Start-Process -WindowStyle Normal -PassThru -FilePath "powershell" -ArgumentList "-NoExit", "-Command", "cd '$backendDir'; pnpm dev"

# 在新窗口中启动前端
Write-Host "[启动] 前端 (Vite + React)..." -ForegroundColor Green
$frontendJob = Start-Process -WindowStyle Normal -PassThru -FilePath "powershell" -ArgumentList "-NoExit", "-Command", "cd '$frontendDir'; pnpm dev"

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  两个服务器已启动，请勿关闭此窗口" -ForegroundColor Cyan
Write-Host "  按任意键停止所有服务..." -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")

# 停止服务
Write-Host "[停止] 正在关闭服务..." -ForegroundColor Red
if (!$backendJob.HasExited) { $backendJob.Kill() }
if (!$frontendJob.HasExited) { $frontendJob.Kill() }
Write-Host "[完成] 已停止所有服务" -ForegroundColor Green
