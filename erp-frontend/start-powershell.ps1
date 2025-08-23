# Script PowerShell pour démarrer l'ERP Admin
# Exécutez ce script en tant qu'administrateur si nécessaire

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "   DEMARRAGE ERP ADMIN - MODE TEST" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Vérifier que nous sommes dans le bon répertoire
$currentDir = Get-Location
Write-Host "Répertoire actuel: $currentDir" -ForegroundColor Yellow

# 1. Démarrer le serveur Laravel
Write-Host "1. Demarrage du serveur Laravel..." -ForegroundColor Yellow
$backendPath = Join-Path $currentDir "..\erp-backend"
Write-Host "Chemin backend: $backendPath" -ForegroundColor Gray

if (Test-Path $backendPath) {
    Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$backendPath'; php artisan serve"
    Write-Host "✅ Serveur Laravel démarré" -ForegroundColor Green
} else {
    Write-Host "❌ Répertoire backend non trouvé: $backendPath" -ForegroundColor Red
    exit 1
}

# 2. Attendre le démarrage du serveur
Write-Host "2. Attente du demarrage du serveur Laravel..." -ForegroundColor Yellow
Start-Sleep -Seconds 8

# 3. Démarrer le frontend Next.js
Write-Host "3. Demarrage du frontend Next.js..." -ForegroundColor Yellow
$frontendPath = $currentDir
Write-Host "Chemin frontend: $frontendPath" -ForegroundColor Gray

if (Test-Path (Join-Path $frontendPath "package.json")) {
    Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$frontendPath'; npm run dev"
    Write-Host "✅ Frontend Next.js démarré" -ForegroundColor Green
} else {
    Write-Host "❌ package.json non trouvé dans: $frontendPath" -ForegroundColor Red
    exit 1
}

# 4. Attendre le démarrage du frontend
Write-Host "4. Attente du demarrage du frontend..." -ForegroundColor Yellow
Start-Sleep -Seconds 12

# 5. Vérifier que les serveurs fonctionnent
Write-Host "5. Verification des serveurs..." -ForegroundColor Yellow

# Vérifier le backend
try {
    $backendResponse = Invoke-WebRequest -Uri "http://localhost:8000/api/metrics" -TimeoutSec 5 -ErrorAction Stop
    if ($backendResponse.StatusCode -eq 200) {
        Write-Host "✅ Backend Laravel fonctionne (port 8000)" -ForegroundColor Green
    } else {
        Write-Host "⚠️ Backend répond mais avec le statut: $($backendResponse.StatusCode)" -ForegroundColor Yellow
    }
} catch {
    Write-Host "❌ Backend non accessible: $($_.Exception.Message)" -ForegroundColor Red
}

# Vérifier le frontend
try {
    $frontendResponse = Invoke-WebRequest -Uri "http://localhost:3000" -TimeoutSec 5 -ErrorAction Stop
    if ($frontendResponse.StatusCode -eq 200) {
        Write-Host "✅ Frontend Next.js fonctionne (port 3000)" -ForegroundColor Green
    } else {
        Write-Host "⚠️ Frontend répond mais avec le statut: $($frontendResponse.StatusCode)" -ForegroundColor Yellow
    }
} catch {
    Write-Host "❌ Frontend non accessible: $($_.Exception.Message)" -ForegroundColor Red
}

# 6. Ouvrir les pages de test
Write-Host "6. Ouverture des pages de test..." -ForegroundColor Yellow

# Page de test simple
try {
    Start-Process "http://localhost:3000/test-simple.html"
    Write-Host "✅ Page de test simple ouverte" -ForegroundColor Green
} catch {
    Write-Host "⚠️ Impossible d'ouvrir la page de test: $($_.Exception.Message)" -ForegroundColor Yellow
}

# Page de test auth
try {
    Start-Process "http://localhost:3000/test-auth.html"
    Write-Host "✅ Page de test auth ouverte" -ForegroundColor Green
} catch {
    Write-Host "⚠️ Impossible d'ouvrir la page de test auth: $($_.Exception.Message)" -ForegroundColor Yellow
}

# 7. Ouvrir l'application principale
Write-Host "7. Ouverture de l'application principale..." -ForegroundColor Yellow
try {
    Start-Process "http://localhost:3000"
    Write-Host "✅ Application principale ouverte" -ForegroundColor Green
} catch {
    Write-Host "⚠️ Impossible d'ouvrir l'application: $($_.Exception.Message)" -ForegroundColor Yellow
}

# 8. Résumé final
Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "    ERP DEMARRE AVEC SUCCES !" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "URLs disponibles:" -ForegroundColor White
Write-Host "- Frontend: http://localhost:3000" -ForegroundColor White
Write-Host "- Backend API: http://localhost:8000" -ForegroundColor White
Write-Host "- Test Simple: http://localhost:3000/test-simple.html" -ForegroundColor White
Write-Host "- Test Auth: http://localhost:3000/test-auth.html" -ForegroundColor White
Write-Host ""
Write-Host "Identifiants de test:" -ForegroundColor White
Write-Host "- Email: admin@test.com" -ForegroundColor White
Write-Host "- Mot de passe: password" -ForegroundColor White
Write-Host ""
Write-Host "Instructions:" -ForegroundColor Cyan
Write-Host "1. Testez d'abord avec test-simple.html" -ForegroundColor White
Write-Host "2. Vérifiez que l'authentification fonctionne" -ForegroundColor White
Write-Host "3. Puis utilisez l'application principale" -ForegroundColor White
Write-Host ""
Write-Host "Appuyez sur une touche pour continuer..." -ForegroundColor Yellow
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
