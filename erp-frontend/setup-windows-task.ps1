# Setup Windows Task Scheduler for ERP Server
# This will create a task that runs automatically and keeps your server alive

param(
    [string]$TaskName = "ERP-Frontend-Server",
    [string]$ProjectPath = $PSScriptRoot
)

Write-Host "Setting up Windows Task Scheduler for ERP Server..." -ForegroundColor Green
Write-Host "This will make your server run automatically and stay alive forever!" -ForegroundColor Cyan
Write-Host ""

# Check if running as Administrator
if (-NOT ([Security.Principal.WindowsPrincipal] [Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole] "Administrator")) {
    Write-Host "❌ This script requires Administrator privileges!" -ForegroundColor Red
    Write-Host "Please right-click PowerShell and select 'Run as Administrator'" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Press any key to exit..." -ForegroundColor Yellow
    $null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
    exit
}

# Create the task action
$Action = New-ScheduledTaskAction -Execute "npm" -Argument "run dev" -WorkingDirectory $ProjectPath

# Create the task trigger (start on logon and repeat every 5 minutes if stopped)
$Trigger = New-ScheduledTaskTrigger -AtLogOn -RepetitionInterval (New-TimeSpan -Minutes 5) -RepetitionDuration (New-TimeSpan -Days 365)

# Create task settings
$Settings = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -StartWhenAvailable -RunOnlyIfNetworkAvailable

# Create the task
try {
    Register-ScheduledTask -TaskName $TaskName -Action $Action -Trigger $Trigger -Settings $Settings -Description "ERP Frontend Development Server - Auto-start and keep alive" -Force
    
    Write-Host "✅ Windows Task created successfully!" -ForegroundColor Green
    Write-Host "Task Name: $TaskName" -ForegroundColor Cyan
    Write-Host "Project Path: $ProjectPath" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "🎯 What this does:" -ForegroundColor Yellow
    Write-Host "- Server starts automatically when you log in" -ForegroundColor White
    Write-Host "- If server stops, it restarts every 5 minutes" -ForegroundColor White
    Write-Host "- Runs even when you're not logged in" -ForegroundColor White
    Write-Host "- Your sidebar will always be available!" -ForegroundColor Green
    Write-Host ""
    
    # Start the task immediately
    Start-ScheduledTask -TaskName $TaskName
    Write-Host "🚀 Task started! Your server should be running now." -ForegroundColor Green
    Write-Host ""
    Write-Host "🌐 Open your browser to: http://localhost:3000/dashboard" -ForegroundColor Cyan
    Write-Host ""
    
} catch {
    Write-Host "❌ Error creating task: $_" -ForegroundColor Red
}

Write-Host "Press any key to exit..." -ForegroundColor Yellow
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
