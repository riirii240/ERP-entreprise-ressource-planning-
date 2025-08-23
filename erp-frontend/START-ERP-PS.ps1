# ERP Server Starter - Run from Anywhere
# This script will automatically find the ERP directory and start the server

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "    ERP SERVER - START FROM ANYWHERE" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "This will start your ERP server with sidebar from any location!" -ForegroundColor Green
Write-Host ""
Write-Host "Features:" -ForegroundColor Yellow
Write-Host "- Automatically finds the correct directory" -ForegroundColor White
Write-Host "- Kills any existing processes" -ForegroundColor White
Write-Host "- Clears npm cache" -ForegroundColor White
Write-Host "- Starts the development server" -ForegroundColor White
Write-Host "- Your sidebar will be available" -ForegroundColor White
Write-Host ""
Write-Host "Press any key to start..." -ForegroundColor Cyan
Write-Host ""
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")

Write-Host ""
Write-Host "Step 1: Finding ERP project directory..." -ForegroundColor Yellow
Write-Host ""

# Get the directory where this script is located
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
Write-Host "Script directory: $ScriptDir" -ForegroundColor Cyan

# Navigate to the ERP frontend directory
Set-Location $ScriptDir
Write-Host "Current directory: $(Get-Location)" -ForegroundColor Cyan

# Verify we're in the right place
if (-not (Test-Path "package.json")) {
    Write-Host "❌ ERROR: package.json not found!" -ForegroundColor Red
    Write-Host "Please make sure this script is in the erp-frontend directory." -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Press any key to exit..." -ForegroundColor Yellow
    $null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
    exit 1
}

Write-Host "✅ Found package.json - we're in the right directory!" -ForegroundColor Green
Write-Host ""

Write-Host "Step 2: Killing existing processes..." -ForegroundColor Yellow
Write-Host ""

# Kill existing processes
Get-Process -Name "node" -ErrorAction SilentlyContinue | Stop-Process -Force
Get-Process -Name "npm" -ErrorAction SilentlyContinue | Stop-Process -Force
Start-Sleep -Seconds 3

Write-Host ""
Write-Host "Step 3: Clearing npm cache..." -ForegroundColor Yellow
Write-Host ""

# Clear npm cache
npm cache clean --force

Write-Host ""
Write-Host "Step 4: Starting ERP server..." -ForegroundColor Yellow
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
