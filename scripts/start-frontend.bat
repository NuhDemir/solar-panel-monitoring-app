@echo off
title Frontend - Solar Panel Expo
color 0E

cd /d "%~dp0..\SolarMonitoringApp"

echo ============================================
echo   Starting Expo Development Server
echo ============================================
echo.

:: Check if node_modules exists
if not exist "node_modules" (
    echo [!] node_modules not found. Installing dependencies...
    npm install
)

echo [*] Starting Expo...
echo [*] Scan QR code with Expo Go app
echo.

npm start

pause
