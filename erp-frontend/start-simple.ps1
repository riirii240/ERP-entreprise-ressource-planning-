# Simple ERP Server Starter
# This script starts your ERP server and keeps it running

Write-Host "Starting ERP Frontend Server..." -ForegroundColor Green
Write-Host ""

# Kill any existing processes
Get-Process -Name "node" -ErrorAction SilentlyContinue | Stop-Process -Force
Start-Sleep -Seconds 2

# Change to the correct directory
Set-Location $PSScriptRoot

Write-Host "Current directory: $(Get-Location)" -ForegroundColor Cyan
Write-Host "Starting npm run dev..." -ForegroundColor Yellow
Write-Host ""

# Start the server
try {
    npm run dev
} catch {
    Write-Host "Error: $_" -ForegroundColor Red
    Write-Host "Press any key to exit..." -ForegroundColor Yellow
    $null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
}
