@echo off
title ERP Frontend Server - Keep Alive
color 0A

echo.
echo ========================================
echo    ERP FRONTEND SERVER - KEEP ALIVE
echo ========================================
echo.
echo This will start your ERP server and keep it running permanently!
echo.
echo Features:
echo - Auto-restart if server crashes
echo - Port monitoring
echo - Sidebar navigation included
echo.
echo Press any key to start the server...
echo.
pause >nul

echo.
echo Starting ERP Server...
echo.

powershell -ExecutionPolicy Bypass -File "%~dp0keep-alive-server.ps1"

echo.
echo Server stopped. Press any key to exit...
pause >nul
