@echo off
chcp 65001 >nul
cd /d "%~dp0" || (
    echo [Error] Cannot open project folder.
    pause
    exit /b 1
)

where node >nul 2>nul
if errorlevel 1 (
    echo [错误] 未检测到 Node.js，请先安装 Node.js ^(https://nodejs.org/^) 后重试。
    pause
    exit /b 1
)

echo 正在启动 Java Playground PPT...
node server.js --open
if errorlevel 1 (
    echo.
    echo [提示] 服务异常退出，请查看上方报错信息。
    pause
    exit /b 1
)
