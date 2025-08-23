# ERP Frontend Server Startup Script
# This script will start the Next.js development server and keep it running

Write-Host "Starting ERP Frontend Development Server..." -ForegroundColor Green
Write-Host "Server will be available at: http://localhost:3000" -ForegroundColor Cyan
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Yellow
Write-Host ""

# Change to the correct directory
Set-Location $PSScriptRoot

# Start the development server
try {
    npm run dev
} catch {
    Write-Host "Error starting server: $_" -ForegroundColor Red
    Write-Host "Press any key to exit..." -ForegroundColor Yellow
    $null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
}
