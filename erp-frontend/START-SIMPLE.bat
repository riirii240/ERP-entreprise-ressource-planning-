@echo off
title ERP Server - Simple Start
color 0A

echo.
echo ========================================
echo         ERP FRONTEND SERVER
echo ========================================
echo.
echo Starting your ERP server with sidebar...
echo.
echo This will:
echo - Start the development server
echo - Show your beautiful sidebar
echo - Keep running until you close this window
echo.
echo Press any key to start...
echo.
pause >nul

echo.
echo Starting server...
echo.

powershell -ExecutionPolicy Bypass -File "%~dp0start-simple.ps1"

echo.
echo Server stopped. Press any key to exit...
pause >nul
