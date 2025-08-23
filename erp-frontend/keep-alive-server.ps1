# ERP Frontend Keep-Alive Server Script
# This script will continuously monitor and restart the server if it stops

param(
    [int]$Port = 3000,
    [string]$ProjectPath = $PSScriptRoot
)

function Test-Port {
    param([int]$Port)
    try {
        $connection = New-Object System.Net.Sockets.TcpClient
        $connection.Connect("localhost", $Port)
        $connection.Close()
        return $true
    } catch {
        return $false
    }
}

function Start-ERPServer {
    param([string]$Path)
    
    Write-Host "Starting ERP Frontend Server at $(Get-Date)" -ForegroundColor Green
    Write-Host "Project Path: $Path" -ForegroundColor Cyan
    Write-Host "Server Port: $Port" -ForegroundColor Cyan
    Write-Host ""
    
    Set-Location $Path
    
    # Start the server
    $process = Start-Process -FilePath "npm" -ArgumentList "run", "dev" -WindowStyle Hidden -PassThru
    
    # Wait for server to start
    $attempts = 0
    $maxAttempts = 30
    
    while ($attempts -lt $maxAttempts) {
        Start-Sleep -Seconds 2
        if (Test-Port -Port $Port) {
            Write-Host "✅ Server is now running on port $Port!" -ForegroundColor Green
            Write-Host "🌐 Open your browser to: http://localhost:$Port" -ForegroundColor Cyan
            Write-Host "📱 Your sidebar is now available!" -ForegroundColor Yellow
            Write-Host ""
            return $process
        }
        $attempts++
        Write-Host "⏳ Waiting for server to start... (Attempt $attempts/$maxAttempts)" -ForegroundColor Yellow
    }
    
    Write-Host "❌ Server failed to start after $maxAttempts attempts" -ForegroundColor Red
    return $null
}

function Monitor-Server {
    param([System.Diagnostics.Process]$Process, [int]$Port)
    
    Write-Host "🔍 Monitoring server process..." -ForegroundColor Blue
    
    while (-not $Process.HasExited) {
        Start-Sleep -Seconds 5
        
        if (-not (Test-Port -Port $Port)) {
            Write-Host "⚠️  Server port $Port is not responding!" -ForegroundColor Yellow
            Write-Host "🔄 Attempting to restart server..." -ForegroundColor Blue
            break
        }
    }
    
    Write-Host "🔄 Server process stopped, restarting..." -ForegroundColor Yellow
}

# Main execution
Write-Host "🚀 ERP Frontend Keep-Alive Server Starting..." -ForegroundColor Green
Write-Host "This script will keep your server running permanently!" -ForegroundColor Cyan
Write-Host ""

# Kill any existing processes
Get-Process -Name "node" -ErrorAction SilentlyContinue | Stop-Process -Force
Start-Sleep -Seconds 2

# Main loop - keep the server running forever
while ($true) {
    try {
        $serverProcess = Start-ERPServer -Path $ProjectPath
        
        if ($serverProcess) {
            Monitor-Server -Process $serverProcess -Port $Port
        } else {
            Write-Host "❌ Failed to start server, retrying in 10 seconds..." -ForegroundColor Red
            Start-Sleep -Seconds 10
        }
    } catch {
        Write-Host "❌ Error occurred: $_" -ForegroundColor Red
        Write-Host "🔄 Retrying in 10 seconds..." -ForegroundColor Yellow
        Start-Sleep -Seconds 10
    }
}
