@echo off
echo ========================================
echo Test des Metriques ERP - Vraies Donnees
echo ========================================
echo.

echo 🔍 Test de l'API des metriques...
echo.

REM Test de l'API avec curl
curl -s "http://127.0.0.1:8000/api/metrics" > temp_metrics.json 2>nul

if %errorlevel% equ 0 (
    echo ✅ API accessible et donnees recuperees !
    echo.
    
    echo 📊 METRIQUES RECUPEREES :
    echo ================================
    echo.
    
    REM Afficher les métriques principales (simplifié pour batch)
    echo 🏷️  PRODUITS:
    findstr "total_products" temp_metrics.json
    echo.
    
    echo 👥 CLIENTS:
    findstr "total_clients" temp_metrics.json
    echo.
    
    echo 🛒 COMMANDES:
    findstr "total_orders" temp_metrics.json
    echo.
    
    echo 📄 FACTURES:
    findstr "total_invoices" temp_metrics.json
    echo.
    
    echo 💳 PAIEMENTS:
    findstr "total_payments" temp_metrics.json
    echo.
    
    echo 💰 CHIFFRE D'AFFAIRES:
    findstr "total_revenue" temp_metrics.json
    echo.
    
    echo 🎯 VOTRE SIDEBAR AFFICHERA MAINTENANT :
    echo    Les vraies donnees depuis votre base MySQL !
    echo.
    
    REM Nettoyer le fichier temporaire
    del temp_metrics.json >nul 2>&1
    
) else (
    echo ❌ Erreur lors du test de l'API
    echo.
    echo 💡 Verifiez que :
    echo    1. Le serveur Laravel est demarre sur http://127.0.0.1:8000
    echo    2. La base de donnees MySQL est accessible
    echo    3. Les migrations et seeders ont ete executes
    echo.
)

echo ========================================
echo Test termine !
echo ========================================
echo.
echo Pour un test plus detaille, utilisez :
echo   - test-metrics.ps1 (PowerShell)
echo   - test-api.html (Navigateur web)
echo.
pause
