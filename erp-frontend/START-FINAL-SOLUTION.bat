@echo off
title ERP SERVER - FINAL SOLUTION
color 0C

echo.
echo ========================================
echo    ERP SERVER - FINAL SOLUTION
echo ========================================
echo.
echo This will start your ERP server with sidebar permanently!
echo.
echo Features:
echo - Kills any existing processes
echo - Clears npm cache
echo - Starts the development server
echo - Your sidebar will be available
echo.
echo Press any key to start the final solution...
echo.
pause >nul

echo.
echo Starting PowerShell solution...
echo.

powershell -ExecutionPolicy Bypass -File "%~dp0FINAL-SOLUTION-PS.ps1"

echo.
echo Setup complete! Press any key to exit...
pause >nul
