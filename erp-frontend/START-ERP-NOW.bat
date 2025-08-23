@echo off
title ERP SERVER - START NOW
color 0A

echo.
echo ========================================
echo         ERP SERVER - START NOW
echo ========================================
echo.
echo Starting your ERP server with sidebar...
echo.
echo This will:
echo - Find the correct directory automatically
echo - Kill any existing processes
echo - Clear npm cache
echo - Start the development server
echo - Show your beautiful sidebar
echo.
echo Press any key to start...
echo.
pause >nul

echo.
echo Starting ERP server...
echo.

powershell -ExecutionPolicy Bypass -File "%~dp0START-ERP-PS.ps1"

echo.
echo Setup complete! Press any key to exit...
pause >nul
