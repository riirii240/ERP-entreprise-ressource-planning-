@echo off
echo ========================================
echo    DIAGNOSTIC API BACKEND
echo ========================================
echo.

echo 1. Test de l'API metrics (publique)...
echo    URL: http://localhost:8000/api/metrics
echo    Attendu: Status 200 avec donnees JSON
echo.

echo 2. Test de l'API orders (protegee)...
echo    URL: http://localhost:8000/api/orders
echo    Attendu: Status 401 (non authentifie) ou 200 (si authentifie)
echo.

echo 3. Test de l'API clients (protegee)...
echo    URL: http://localhost:8000/api/clients
echo    Attendu: Status 401 (non authentifie) ou 200 (si authentifie)
echo.

echo 4. Ouverture des pages de test...
echo    (Ces pages peuvent tester l'authentification)
echo.

echo 5. Page de test simple...
start "http://localhost:3001/test-simple.html"

echo 6. Page de test auth...
start "http://localhost:3001/test-auth.html"

echo.
echo ========================================
echo    INSTRUCTIONS DE TEST
echo ========================================
echo.
echo 1. Ouvrez les pages de test dans votre navigateur
echo 2. Sur test-auth.html, cliquez sur "Se connecter"
echo 3. Notez le token JWT recu
echo 4. Testez ensuite "Tester API Clients"
echo 5. Vérifiez la console du navigateur (F12) pour les erreurs
echo.
echo URLs de test:
echo - Test Simple: http://localhost:3001/test-simple.html
echo - Test Auth: http://localhost:3001/test-auth.html
echo - Backend API: http://localhost:8000/api
echo.
echo Appuyez sur une touche pour continuer...
pause
