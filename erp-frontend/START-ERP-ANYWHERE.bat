@echo off
title ERP SERVER - START FROM ANYWHERE
color 0A

echo.
echo ========================================
echo    ERP SERVER - START FROM ANYWHERE
echo ========================================
echo.
echo This will start your ERP server with sidebar from any location!
echo.
echo Features:
echo - Automatically finds the correct directory
echo - Kills any existing processes
echo - Clears npm cache
echo - Starts the development server
echo - Your sidebar will be available
echo.
echo Press any key to start...
echo.
pause >nul

echo.
echo Step 1: Finding ERP project directory...
echo.

REM Get the directory where this batch file is located
set "SCRIPT_DIR=%~dp0"
echo Script directory: %SCRIPT_DIR%

REM Navigate to the ERP frontend directory
cd /d "%SCRIPT_DIR%"
echo Current directory: %CD%

REM Verify we're in the right place
if not exist "package.json" (
    echo ERROR: package.json not found!
    echo Please make sure this batch file is in the erp-frontend directory.
    echo.
    pause
    exit /b 1
)

echo ✅ Found package.json - we're in the right directory!
echo.

echo Step 2: Killing existing processes...
echo.
taskkill /F /IM node.exe 2>nul
taskkill /F /IM npm.exe 2>nul
timeout /t 3 /nobreak >nul

echo.
echo Step 3: Clearing npm cache...
echo.
npm cache clean --force

echo.
echo Step 4: Starting ERP server...
echo.
echo Your server will start now!
echo Keep this window open to keep your server running.
echo.
echo When you see "Ready" in the output below,
echo open your browser to: http://localhost:3000/dashboard
echo.
echo Press any key to start the server...
echo.
pause >nul

echo.
echo Starting server...
echo.

REM Start the server
npm run dev

echo.
echo Server stopped. Press any key to exit...
pause >nul
