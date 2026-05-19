@echo off
title Solar Panel Monitoring - Launcher
color 0A

echo ============================================
echo   Solar Panel Monitoring System Launcher
echo ============================================
echo.

:: Get the directory where this script is located
set "ROOT_DIR=%~dp0"

echo [1/2] Starting Backend Server (FastAPI)...
start "Solar Backend" cmd /k "cd /d "%ROOT_DIR%solarpanel" && python -m uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload"

:: Wait a moment for backend to initialize
timeout /t 3 /nocheck > nul

echo [2/2] Starting Frontend (Expo)...
start "Solar Frontend" cmd /k "cd /d "%ROOT_DIR%SolarMonitoringApp" && npm start"

echo.
echo ============================================
echo   Both servers are starting...
echo   
echo   Backend: http://localhost:8000
echo   Expo:    Check the new terminal window
echo   
echo   Press any key to close this window
echo ============================================
pause > nul
