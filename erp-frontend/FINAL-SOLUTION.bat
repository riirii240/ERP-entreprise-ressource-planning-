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
echo Step 1: Killing existing processes...
echo.
taskkill /F /IM node.exe 2>nul
taskkill /F /IM npm.exe 2>nul
timeout /t 3 /nobreak >nul

echo.
echo Step 2: Clearing npm cache...
echo.
npm cache clean --force

echo.
echo Step 3: Starting ERP server...
echo.
echo Your server will start in a new window.
echo Keep that window open to keep your server running.
echo.
echo When you see "Ready" in the new window,
echo open your browser to: http://localhost:3000/dashboard
echo.
echo Press any key to continue...
echo.
pause >nul

echo.
echo Starting server in new window...
echo.

start "ERP Server" cmd /k "cd /d %~dp0 && npm run dev"

echo.
echo Server started in new window!
echo.
echo IMPORTANT: Keep that new window open!
echo Your sidebar will be available at: http://localhost:3000/dashboard
echo.
echo Press any key to exit this setup...
echo.
pause >nul
