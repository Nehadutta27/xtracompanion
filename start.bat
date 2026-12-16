@echo off
cd /d "%~dp0"
title XtraCompanion
if not exist package.json (
  echo.
  echo Please EXTRACT the zip file first ^(right click - Extract All^), then open start.bat from the extracted folder.
  echo.
  pause
  exit /b
)
where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo Node.js is not installed. Install it from https://nodejs.org ^(LTS^), restart the laptop, then double click start.bat again.
  echo.
  pause
  exit /b
)
if not exist node_modules (
  echo Installing, please wait 1-2 minutes...
  call npm install
)
echo.
echo Starting the website. The browser will open by itself.
echo Keep this window open. Press Ctrl+C to stop.
echo.
call npm run dev
pause
