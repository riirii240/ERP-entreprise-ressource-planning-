@echo off
echo ========================================
echo Test des Vraies Donnees ERP
echo ========================================
echo.

echo 1. Demarrage du backend Laravel...
cd ..\erp-backend
start "Laravel Backend" cmd /k "php artisan serve"
echo    Backend demarre sur http://127.0.0.1:8000
echo.

echo 2. Attente du demarrage du backend...
timeout /t 5 /nobreak >nul
echo.

echo 3. Test de l'API...
curl -s http://127.0.0.1:8000/api/metrics >nul 2>&1
if %errorlevel% equ 0 (
    echo    ✅ API accessible
) else (
    echo    ❌ API non accessible - verifiez que le backend est demarre
)
echo.

echo 4. Ouverture de la page de test...
start test-api.html
echo    Page de test ouverte dans votre navigateur
echo.

echo 5. Demarrage du frontend Next.js...
cd ..\erp-frontend
start "Next.js Frontend" cmd /k "npm run dev"
echo    Frontend demarre sur http://localhost:3000
echo.

echo ========================================
echo Test termine !
echo ========================================
echo.
echo Votre sidebar devrait maintenant afficher les vraies donnees :
echo - Produits : nombre reel depuis la base
echo - Clients : nombre reel depuis la base  
echo - Commandes : nombre reel depuis la base
echo - Factures : nombre reel depuis la base
echo.
echo Si les nombres sont toujours a 0, verifiez que :
echo 1. Le backend Laravel est demarre
echo 2. La base de donnees MySQL est accessible
echo 3. Les migrations et seeders ont ete executes
echo.
pause
