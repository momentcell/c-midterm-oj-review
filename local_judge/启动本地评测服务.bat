@echo off
chcp 65001 >nul
title C语言期中复习工作台 - 本地GCC判题服务
echo 正在启动本地 GCC 判题服务...
cd /d "%~dp0"
python start_server.py
if %errorlevel% neq 0 (
    echo.
    echo 未检测到 python 命令，尝试使用 py 启动...
    py -3 start_server.py
)
pause
