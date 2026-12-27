@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Install Node.js LTS from https://nodejs.org/ and open this file again.
  pause
  exit /b 1
)
node preview.mjs --offline --open
if errorlevel 1 (
  echo To open already installed files, run node preview.mjs --open
  pause
)
