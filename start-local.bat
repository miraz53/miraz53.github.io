@echo off
title Academic Portfolio - Local Preview
cd /d "%~dp0"

echo ==================================================
echo   Starting Academic Portfolio on localhost...
echo   Your browser will open automatically.
echo   Press Ctrl+C (or close this window) to stop.
echo ==================================================
echo.

if not exist "node_modules" (
    echo Installing dependencies for the first time...
    call npm install
    echo.
)

call npm run dev -- --open
pause
