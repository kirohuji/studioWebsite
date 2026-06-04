@echo off
chcp 65001 >nul
title 影与达科技 - 开发环境

echo ========================================
echo   上海影与达科技 - 工作室官网开发环境
echo ========================================
echo.
echo [信息] 后端端口: 3101  前端端口: 5273
echo [信息] 数据库: postgresql://echoon2:echoon2@localhost:5432/yingyuda
echo.

:: 启动后端（新窗口）
echo [启动] 后端 (NestJS)...
start "影与达-后端" cmd /k "cd /d %~dp0apps\backend && pnpm dev"

:: 启动前端（新窗口）
echo [启动] 前端 (Vite + React)...
start "影与达-前端" cmd /k "cd /d %~dp0apps\frontend && pnpm dev"

echo.
echo 两个服务已启动！
echo 后端: http://localhost:3101
echo 前端: http://localhost:5273
echo.
echo 按任意键退出（不会关闭服务窗口）...
pause >nul
