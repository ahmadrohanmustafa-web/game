@echo off
title PROJECT ZERO - LAST SIGNAL
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (echo Install Node.js 20+ from https://nodejs.org/ & pause & exit /b 1)
if not exist node_modules (echo Installing dependencies... & call npm install)
call npm run dev
pause
