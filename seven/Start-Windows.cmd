@echo off
cd /d "%~dp0"
where node >nul 2>nul
if not errorlevel 1 (
  node preview.mjs --open
  exit /b
)
echo Install Node.js LTS from https://nodejs.org/ and open this file again.
pause
