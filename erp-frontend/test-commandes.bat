@echo off
echo ========================================
echo    TEST PAGE COMMANDES - PORT 3001
echo ========================================
echo.

echo ✅ Test de la page des commandes avec données du backend
echo.

echo 1. Test du backend Laravel (port 8000)...
echo    Test de l'API orders...
powershell -Command "try { $response = Invoke-WebRequest -Uri 'http://localhost:8000/api/orders' -TimeoutSec 5; if ($response.StatusCode -eq 200) { Write-Host '✅ Backend Laravel OK' -ForegroundColor Green } else { Write-Host '⚠️ Backend repond mais avec erreur' -ForegroundColor Yellow } } catch { Write-Host '❌ Backend inaccessible' -ForegroundColor Red }"

echo.
echo 2. Test du frontend Next.js (port 3001)...
echo    Test de la page des commandes...
powershell -Command "try { $response = Invoke-WebRequest -Uri 'http://localhost:3001/commandes' -TimeoutSec 10; if ($response.StatusCode -eq 200) { Write-Host '✅ Frontend Next.js OK' -ForegroundColor Green } else { Write-Host '⚠️ Frontend repond mais avec erreur' -ForegroundColor Yellow } } catch { Write-Host '❌ Frontend inaccessible ou erreur' -ForegroundColor Red }"

echo.
echo 3. Ouverture de la page des commandes...
echo    (Utilisez le port 3001, pas le port 3000 !)
echo.

echo 4. Page des commandes (port 3001)...
start "http://localhost:3001/commandes"

echo.
echo ========================================
echo    IMPORTANT: UTILISEZ LE PORT 3001 !
echo ========================================
echo.
echo URLs CORRECTES:
echo - Commandes: http://localhost:3001/commandes
echo - Frontend: http://localhost:3001
echo - Backend API: http://localhost:8000/api
echo.
echo ❌ NE PAS UTILISER: localhost:3000/commandes (erreur 404)
echo ✅ UTILISER: localhost:3001/commandes (page fonctionnelle)
echo.
echo Fonctionnalités à tester:
echo 1. Chargement des données depuis le backend
echo 2. Affichage des commandes (si elles existent)
echo 3. Message "Aucune commande trouvée" si la base est vide
echo 4. Bouton "Actualiser" pour recharger les données
echo 5. Boutons d'export (CSV, Excel, PDF, Word)
echo.
echo Appuyez sur une touche pour continuer...
pause
