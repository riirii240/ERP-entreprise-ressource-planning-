@echo off
echo Starting ERP Frontend Server...
echo.
powershell -ExecutionPolicy Bypass -File "%~dp0start-server.ps1"
pause
