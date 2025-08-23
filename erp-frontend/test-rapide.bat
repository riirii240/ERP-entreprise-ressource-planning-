@echo off
echo ========================================
echo    TEST RAPIDE ERP ADMIN
echo ========================================
echo.

echo 1. Test du backend Laravel (port 8000)...
echo    Test de l'API metrics...
powershell -Command "try { $response = Invoke-WebRequest -Uri 'http://localhost:8000/api/metrics' -TimeoutSec 5; if ($response.StatusCode -eq 200) { Write-Host '✅ Backend Laravel OK' -ForegroundColor Green } else { Write-Host '⚠️ Backend repond mais avec erreur' -ForegroundColor Yellow } } catch { Write-Host '❌ Backend inaccessible' -ForegroundColor Red }"

echo.
echo 2. Test du frontend Next.js (port 3001)...
echo    Test de la page principale...
powershell -Command "try { $response = Invoke-WebRequest -Uri 'http://localhost:3001' -TimeoutSec 10; if ($response.StatusCode -eq 200) { Write-Host '✅ Frontend Next.js OK' -ForegroundColor Green } else { Write-Host '⚠️ Frontend repond mais avec erreur' -ForegroundColor Yellow } } catch { Write-Host '❌ Frontend inaccessible ou erreur' -ForegroundColor Red }"

echo.
echo 3. Ouverture des pages de test...
echo    (Ces pages fonctionnent meme si le frontend principal a des erreurs)
echo.

echo 4. Page de test simple (teste l'API)...
start "http://localhost:3001/test-simple.html"

echo 5. Page de test auth (teste l'authentification)...
start "http://localhost:3001/test-auth.html"

echo 6. Tentative d'ouverture du frontend principal...
start "http://localhost:3001"

echo.
echo ========================================
echo    DIAGNOSTIC TERMINE
echo ========================================
echo.
echo Instructions de diagnostic:
echo 1. Regardez les resultats des tests ci-dessus
echo 2. Ouvrez les pages de test dans votre navigateur
echo 3. Si le frontend principal s'ouvre, appuyez sur F12
echo 4. Regardez l'onglet Console pour les erreurs
echo 5. Notez les messages d'erreur exacts
echo.
echo URLs de test:
echo - Test Simple: http://localhost:3001/test-simple.html
echo - Test Auth: http://localhost:3001/test-auth.html
echo - Frontend: http://localhost:3001
echo - Backend API: http://localhost:8000/api
echo.
echo Appuyez sur une touche pour continuer...
pause
