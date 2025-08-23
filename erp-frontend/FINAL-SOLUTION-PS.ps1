# ERP Frontend Server - FINAL SOLUTION (PowerShell)
# This script will start your ERP server with sidebar permanently!

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "    ERP SERVER - FINAL SOLUTION" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "This will start your ERP server with sidebar permanently!" -ForegroundColor Green
Write-Host ""
Write-Host "Features:" -ForegroundColor Yellow
Write-Host "- Kills any existing processes" -ForegroundColor White
Write-Host "- Clears npm cache" -ForegroundColor White
Write-Host "- Starts the development server" -ForegroundColor White
Write-Host "- Your sidebar will be available" -ForegroundColor White
Write-Host ""
Write-Host "Press any key to start the final solution..." -ForegroundColor Cyan
Write-Host ""
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")

Write-Host ""
Write-Host "Step 1: Killing existing processes..." -ForegroundColor Yellow
Write-Host ""

# Kill existing processes
Get-Process -Name "node" -ErrorAction SilentlyContinue | Stop-Process -Force
Get-Process -Name "npm" -ErrorAction SilentlyContinue | Stop-Process -Force
Start-Sleep -Seconds 3

Write-Host ""
Write-Host "Step 2: Clearing npm cache..." -ForegroundColor Yellow
Write-Host ""

# Clear npm cache
npm cache clean --force

Write-Host ""
Write-Host "Step 3: Starting ERP server..." -ForegroundColor Yellow
Write-Host ""
Write-Host "Your server will start now!" -ForegroundColor Green
Write-Host "Keep this window open to keep your server running." -ForegroundColor Cyan
Write-Host ""
Write-Host "When you see 'Ready' in the output below," -ForegroundColor White
Write-Host "open your browser to: http://localhost:3000/dashboard" -ForegroundColor Green
Write-Host ""
Write-Host "Press any key to start the server..." -ForegroundColor Cyan
Write-Host ""
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")

Write-Host ""
Write-Host "Starting server..." -ForegroundColor Green
Write-Host ""

# Start the server
try {
    npm run dev
} catch {
    Write-Host "Error starting server: $_" -ForegroundColor Red
    Write-Host "Press any key to exit..." -ForegroundColor Yellow
    $null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
}
