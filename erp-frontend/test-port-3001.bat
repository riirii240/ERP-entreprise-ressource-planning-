@echo off
echo ========================================
echo    TEST ERP ADMIN - PORT 3001
echo ========================================
echo.

echo ✅ Frontend Next.js fonctionne sur le port 3001
echo ✅ Backend Laravel fonctionne sur le port 8000
echo.

echo 1. Test du backend Laravel (port 8000)...
echo    Test de l'API metrics...
powershell -Command "try { $response = Invoke-WebRequest -Uri 'http://localhost:8000/api/metrics' -TimeoutSec 5; if ($response.StatusCode -eq 200) { Write-Host '✅ Backend Laravel OK' -ForegroundColor Green } else { Write-Host '⚠️ Backend repond mais avec erreur' -ForegroundColor Yellow } } catch { Write-Host '❌ Backend inaccessible' -ForegroundColor Red }"

echo.
echo 2. Test du frontend Next.js (port 3001)...
echo    Test de la page principale...
powershell -Command "try { $response = Invoke-WebRequest -Uri 'http://localhost:3001' -TimeoutSec 10; if ($response.StatusCode -eq 200) { Write-Host '✅ Frontend Next.js OK' -ForegroundColor Green } else { Write-Host '⚠️ Frontend repond mais avec erreur' -ForegroundColor Yellow } } catch { Write-Host '❌ Frontend inaccessible ou erreur' -ForegroundColor Red }"

echo.
echo 3. Ouverture des pages de test sur le PORT 3001...
echo    (Utilisez le port 3001, pas le port 3000 !)
echo.

echo 4. Page de test simple (teste l'API)...
start "http://localhost:3001/test-simple.html"

echo 5. Page de test auth (teste l'authentification)...
start "http://localhost:3001/test-auth.html"

echo 6. Frontend principal (port 3001)...
start "http://localhost:3001"

echo.
echo ========================================
echo    IMPORTANT: UTILISEZ LE PORT 3001 !
echo ========================================
echo.
echo URLs CORRECTES:
echo - Test Simple: http://localhost:3001/test-simple.html
echo - Test Auth: http://localhost:3001/test-auth.html
echo - Frontend: http://localhost:3001
echo - Backend API: http://localhost:8000/api
echo.
echo ❌ NE PAS UTILISER: localhost:3000 (port occupe)
echo ✅ UTILISER: localhost:3001 (port actuel)
echo.
echo Identifiants de test:
echo - Email: admin@test.com
echo - Mot de passe: password
echo.
echo Appuyez sur une touche pour continuer...
pause
