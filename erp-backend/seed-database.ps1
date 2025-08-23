# ERP Database Seeding Script for PowerShell
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "   🌱 ERP Database Seeding Script" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if we're in the right directory
if (-not (Test-Path "artisan")) {
    Write-Host "❌ Error: artisan file not found!" -ForegroundColor Red
    Write-Host "Please run this script from the erp-backend directory" -ForegroundColor Yellow
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host "✅ Found Laravel project" -ForegroundColor Green
Write-Host ""

Write-Host "Choose seeding option:" -ForegroundColor White
Write-Host "1. Seed with existing data (recommended)" -ForegroundColor Yellow
Write-Host "2. Fresh seed (WARNING: deletes all data!)" -ForegroundColor Red
Write-Host "3. Exit" -ForegroundColor Gray
Write-Host ""

$choice = Read-Host "Enter your choice (1-3)"

switch ($choice) {
    "1" {
        Write-Host ""
        Write-Host "🌱 Seeding database with existing data..." -ForegroundColor Green
        php artisan erp:seed
        Write-Host ""
        Write-Host "✅ Seeding completed!" -ForegroundColor Green
    }
    "2" {
        Write-Host ""
        Write-Host "⚠️  WARNING: This will delete ALL existing data!" -ForegroundColor Red
        $confirm = Read-Host "Are you sure? Type 'yes' to continue"
        if ($confirm -eq "yes") {
            Write-Host ""
            Write-Host "🔄 Fresh seeding database..." -ForegroundColor Yellow
            php artisan erp:seed --fresh
            Write-Host ""
            Write-Host "✅ Fresh seeding completed!" -ForegroundColor Green
        } else {
            Write-Host ""
            Write-Host "❌ Seeding cancelled" -ForegroundColor Yellow
        }
    }
    "3" {
        Write-Host ""
        Write-Host "👋 Goodbye!" -ForegroundColor Cyan
    }
    default {
        Write-Host ""
        Write-Host "❌ Invalid choice. Please run the script again." -ForegroundColor Red
    }
}

Write-Host ""
Read-Host "Press Enter to exit"
