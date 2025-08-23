Write-Host "========================================" -ForegroundColor Cyan
Write-Host "   DEMARRAGE ERP ADMIN - MODE TEST" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "1. Demarrage du serveur Laravel..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\..\erp-backend'; php artisan serve"

Write-Host "2. Attente du demarrage du serveur..." -ForegroundColor Yellow
Start-Sleep -Seconds 5

Write-Host "3. Demarrage du frontend Next.js..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot'; npm run dev"

Write-Host "4. Attente du demarrage du frontend..." -ForegroundColor Yellow
Start-Sleep -Seconds 10

Write-Host "5. Ouverture de la page de test..." -ForegroundColor Yellow
Start-Process "http://localhost:3000/test-auth.html"

Write-Host "6. Ouverture de l'application principale..." -ForegroundColor Yellow
Start-Process "http://localhost:3000"

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "    ERP DEMARRE AVEC SUCCES !" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "URLs disponibles:" -ForegroundColor White
Write-Host "- Frontend: http://localhost:3000" -ForegroundColor White
Write-Host "- Backend API: http://localhost:8000" -ForegroundColor White
Write-Host "- Test Auth: http://localhost:3000/test-auth.html" -ForegroundColor White
Write-Host ""
Write-Host "Identifiants de test:" -ForegroundColor White
Write-Host "- Email: admin@test.com" -ForegroundColor White
Write-Host "- Mot de passe: password" -ForegroundColor White
Write-Host ""
Write-Host "Appuyez sur une touche pour continuer..." -ForegroundColor Yellow
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
