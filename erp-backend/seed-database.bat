@echo off
echo ========================================
echo    🌱 ERP Database Seeding Script
echo ========================================
echo.

echo Checking if we're in the right directory...
if not exist "artisan" (
    echo ❌ Error: artisan file not found!
    echo Please run this script from the erp-backend directory
    pause
    exit /b 1
)

echo ✅ Found Laravel project
echo.

echo Choose seeding option:
echo 1. Seed with existing data (recommended)
echo 2. Fresh seed (WARNING: deletes all data!)
echo 3. Exit
echo.

set /p choice="Enter your choice (1-3): "

if "%choice%"=="1" (
    echo.
    echo 🌱 Seeding database with existing data...
    php artisan erp:seed
    echo.
    echo ✅ Seeding completed!
) else if "%choice%"=="2" (
    echo.
    echo ⚠️  WARNING: This will delete ALL existing data!
    set /p confirm="Are you sure? Type 'yes' to continue: "
    if /i "%confirm%"=="yes" (
        echo.
        echo 🔄 Fresh seeding database...
        php artisan erp:seed --fresh
        echo.
        echo ✅ Fresh seeding completed!
    ) else (
        echo.
        echo ❌ Seeding cancelled
    )
) else if "%choice%"=="3" (
    echo.
    echo 👋 Goodbye!
) else (
    echo.
    echo ❌ Invalid choice. Please run the script again.
)

echo.
echo Press any key to exit...
pause >nul
