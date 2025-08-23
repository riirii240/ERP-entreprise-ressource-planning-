@echo off
echo Starting ERP Admin System...
echo.

echo Starting Backend Server (Laravel)...
start "Backend Server" cmd /k "cd /d "%~dp0..\erp-backend" && php artisan serve --host=127.0.0.1 --port=8000"

echo Waiting for backend to start...
timeout /t 5 /nobreak >nul

echo Starting Frontend Server (Next.js)...
start "Frontend Server" cmd /k "cd /d "%~dp0" && npm run dev"

echo.
echo Both servers are starting...
echo.
echo Backend: http://127.0.0.1:8000
echo Frontend: http://localhost:3000
echo.
echo Wait for both servers to fully start, then:
echo 1. Go to http://localhost:3000
echo 2. Login with: admin@erp.com / admin123
echo 3. You'll see all the database data!
echo.
pause
