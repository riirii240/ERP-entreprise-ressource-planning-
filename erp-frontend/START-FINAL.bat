@echo off
echo ========================================
echo    DEMARRAGE ERP ADMIN - FINAL
echo ========================================
echo.

echo 1. Demarrage du serveur Laravel...
cd /d "%~dp0..\erp-backend"
start "Laravel Server" cmd /k "php artisan serve"

echo 2. Demarrage du frontend Next.js...
cd /d "%~dp0"
start "Next.js Frontend" cmd /k "npm run dev"

echo 3. Attente du demarrage des serveurs...
echo    (Attendez que les deux serveurs soient demarres)
echo    (Vous verrez "Laravel development server started" et "Ready - started server")
echo    (Note: Le frontend peut utiliser le port 3001 si 3000 est occupe)
echo.
pause

echo 4. Ouverture des pages de test...
echo    (Ces pages fonctionnent meme si le frontend principal a des erreurs)
echo.

echo 5. Page de test simple (teste l'API)...
start "http://localhost:3001/test-simple.html"

echo 6. Page de test auth (teste l'authentification)...
start "http://localhost:3001/test-auth.html"

echo 7. Tentative d'ouverture du frontend principal...
start "http://localhost:3001"

echo.
echo ========================================
echo    ERP DEMARRE !
echo ========================================
echo.
echo URLs disponibles:
echo - Test Simple: http://localhost:3001/test-simple.html
echo - Test Auth: http://localhost:3001/test-auth.html
echo - Frontend: http://localhost:3001 (peut avoir des erreurs)
echo - Backend API: http://localhost:8000/api
echo.
echo Identifiants de test:
echo - Email: admin@test.com
echo - Mot de passe: password
echo.
echo Instructions:
echo 1. Commencez par tester avec test-simple.html
echo 2. Puis testez l'authentification avec test-auth.html
echo 3. Si ces pages fonctionnent, l'API est OK
echo 4. Le frontend principal peut avoir des erreurs a corriger
echo.
echo Diagnostic des erreurs:
echo - Ouvrez la console du navigateur (F12)
echo - Regardez les erreurs dans l'onglet Console
echo - Notez les messages d'erreur pour le debogage
echo.
echo Appuyez sur une touche pour continuer...
pause
