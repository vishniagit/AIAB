@echo off
setlocal
cd /d "%~dp0"
title AIAB - local test preview
if exist "%~dp0runtime\node.exe" (
  "%~dp0runtime\node.exe" "%~dp0server.mjs" --open
) else (
  where node >nul 2>nul
  if errorlevel 1 (
    echo Node.js not found. Use the Windows x64 portable archive or install Node.js 22+.
    pause
    exit /b 1
  )
  node "%~dp0server.mjs" --open
)
if errorlevel 1 pause
