@echo off
echo ========================================
echo    DEMARRAGE ERP ADMIN - MODE TEST
echo ========================================
echo.

echo 1. Demarrage du serveur Laravel...
start "Laravel Server" cmd /k "cd /d "%~dp0..\erp-backend" && php artisan serve"

echo 2. Attente du demarrage du serveur...
timeout /t 5 /nobreak >nul

echo 3. Demarrage du frontend Next.js...
start "Next.js Frontend" cmd /k "cd /d "%~dp0" && npm run dev"

echo 4. Attente du demarrage du frontend...
timeout /t 10 /nobreak >nul

echo 5. Ouverture de la page de test...
start "http://localhost:3000/test-auth.html"

echo 6. Ouverture de l'application principale...
start "http://localhost:3000"

echo.
echo ========================================
echo    ERP DEMARRE AVEC SUCCES !
echo ========================================
echo.
echo URLs disponibles:
echo - Frontend: http://localhost:3000
echo - Backend API: http://localhost:8000
echo - Test Auth: http://localhost:3000/test-auth.html
echo.
echo Identifiants de test:
echo - Email: admin@test.com
echo - Mot de passe: password
echo.
pause
