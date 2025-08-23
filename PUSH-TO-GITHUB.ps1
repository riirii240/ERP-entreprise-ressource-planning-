Write-Host "========================================" -ForegroundColor Cyan
Write-Host "    PUSH ERP PROJECT TO GITHUB" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "This script will help you push your ERP project to GitHub" -ForegroundColor Yellow
Write-Host ""
Write-Host "STEPS TO FOLLOW:" -ForegroundColor Green
Write-Host ""
Write-Host "1. Go to GitHub.com and create a NEW repository" -ForegroundColor White
Write-Host "   - Name it: erp-admin-system" -ForegroundColor Gray
Write-Host "   - Make it Public or Private (your choice)" -ForegroundColor Gray
Write-Host "   - DON'T initialize with README, .gitignore, or license" -ForegroundColor Gray
Write-Host "   - Just create an empty repository" -ForegroundColor Gray
Write-Host ""
Write-Host "2. Copy the repository URL (HTTPS or SSH)" -ForegroundColor White
Write-Host ""
Write-Host "3. Run the commands below:" -ForegroundColor White
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "COMMANDS TO RUN:" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "git remote add origin YOUR_REPOSITORY_URL" -ForegroundColor Yellow
Write-Host "git branch -M main" -ForegroundColor Yellow
Write-Host "git push -u origin main" -ForegroundColor Yellow
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Replace YOUR_REPOSITORY_URL with your actual GitHub repo URL" -ForegroundColor White
Write-Host "Example: https://github.com/yourusername/erp-admin-system.git" -ForegroundColor Gray
Write-Host ""
Write-Host "Press any key to continue..." -ForegroundColor Green
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
Write-Host ""
Write-Host "Current Git status:" -ForegroundColor Cyan
git status
Write-Host ""
Write-Host "Current commits:" -ForegroundColor Cyan
git log --oneline
Write-Host ""
Write-Host "Ready to push to GitHub!" -ForegroundColor Green
Write-Host ""
Write-Host "Press any key to exit..." -ForegroundColor Green
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
