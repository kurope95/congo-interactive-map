@echo off
title Congo River Map
cd /d "%~dp0"

:: Check if node_modules exists, install if missing
if not exist "node_modules\" (
    echo Installing dependencies...
    npm install --silent
)

:: Start dev server in background, then open browser
echo Starting Congo River Map...
start "" npx next dev -p 3000

:: Wait for server to be ready
echo Waiting for server...
timeout /t 6 /nobreak >nul

:: Open in default browser
start http://localhost:3000

echo.
echo Map is running at http://localhost:3000
echo Close this window to stop the server.
echo.
cmd /k "echo Press Ctrl+C to stop the server"
