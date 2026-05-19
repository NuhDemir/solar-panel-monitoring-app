@echo off
title Solar Panel - Stop All
color 0C

echo ============================================
echo   Stopping All Solar Panel Services
echo ============================================
echo.

:: Kill Python processes (backend)
echo [1/2] Stopping Backend...
taskkill /f /im python.exe > nul 2>&1

:: Kill Node processes (Expo)
echo [2/2] Stopping Frontend...
taskkill /f /im node.exe > nul 2>&1

echo.
echo [OK] All services stopped.
timeout /t 2 > nul
