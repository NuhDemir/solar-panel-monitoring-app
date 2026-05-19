@echo off
title Backend Server - Solar Panel
color 0B

cd /d "%~dp0..\solarpanel"

echo ============================================
echo   Starting FastAPI Backend Server
echo ============================================
echo.

:: Check if uvicorn is installed
python -m uvicorn --version > nul 2>&1
if errorlevel 1 (
    echo [!] uvicorn not found. Installing...
    pip install uvicorn
)

echo [*] Starting server on http://localhost:8000
echo [*] Press Ctrl+C to stop
echo.

python -m uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload

pause
