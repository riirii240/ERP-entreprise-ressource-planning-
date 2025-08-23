@echo off
title Setup Permanent ERP Server
color 0E

echo.
echo ========================================
echo    SETUP PERMANENT ERP SERVER
echo ========================================
echo.
echo This will create a Windows Task that keeps your ERP server
echo running automatically FOREVER!
echo.
echo Features:
echo - Starts automatically when you log in
echo - Auto-restarts if it crashes
echo - Runs even when you're not logged in
echo - Your sidebar will always be available
echo.
echo IMPORTANT: This requires Administrator privileges
echo.
echo Press any key to continue...
echo.
pause >nul

echo.
echo Setting up permanent server...
echo.

powershell -ExecutionPolicy Bypass -File "%~dp0setup-windows-task.ps1"

echo.
echo Setup complete! Press any key to exit...
pause >nul
