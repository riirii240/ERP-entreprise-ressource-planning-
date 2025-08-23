Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Configuration ERP Admin avec MySQL" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Vérifier si le fichier .env existe
if (-not (Test-Path ".env")) {
    Write-Host "Copie du fichier .env.example vers .env..." -ForegroundColor Yellow
    Copy-Item "env.example" ".env"
    Write-Host "Fichier .env créé avec succès !" -ForegroundColor Green
} else {
    Write-Host "Le fichier .env existe déjà." -ForegroundColor Green
}

Write-Host ""
Write-Host "Configuration de la base de données MySQL..." -ForegroundColor Yellow
Write-Host ""
Write-Host "Assurez-vous que XAMPP est démarré et que MySQL fonctionne." -ForegroundColor Yellow
Write-Host ""
Write-Host "Paramètres de base de données par défaut :" -ForegroundColor White
Write-Host "- Host: 127.0.0.1" -ForegroundColor Gray
Write-Host "- Port: 3306" -ForegroundColor Gray
Write-Host "- Database: erp_admin" -ForegroundColor Gray
Write-Host "- Username: root" -ForegroundColor Gray
Write-Host "- Password: (vide)" -ForegroundColor Gray
Write-Host ""

# Créer la base de données si elle n'existe pas
Write-Host "Création de la base de données 'erp_admin'..." -ForegroundColor Yellow
try {
    mysql -u root -e "CREATE DATABASE IF NOT EXISTS erp_admin CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;" 2>$null
    Write-Host "Base de données créée avec succès !" -ForegroundColor Green
} catch {
    Write-Host "Attention: Impossible de créer la base de données." -ForegroundColor Red
    Write-Host "Assurez-vous que MySQL est démarré et accessible." -ForegroundColor Yellow
}

Write-Host ""
Write-Host "Installation des dépendances PHP..." -ForegroundColor Yellow
composer install

Write-Host ""
Write-Host "Génération de la clé d'application..." -ForegroundColor Yellow
php artisan key:generate

Write-Host ""
Write-Host "Génération de la clé JWT..." -ForegroundColor Yellow
php artisan jwt:secret

Write-Host ""
Write-Host "Exécution des migrations..." -ForegroundColor Yellow
php artisan migrate

Write-Host ""
Write-Host "Exécution des seeders..." -ForegroundColor Yellow
php artisan db:seed

Write-Host ""
Write-Host "Configuration terminée !" -ForegroundColor Green
Write-Host ""
Write-Host "Pour démarrer le serveur, exécutez :" -ForegroundColor White
Write-Host "php artisan serve" -ForegroundColor Gray
Write-Host ""
Write-Host "Ou utilisez le script START-ERP-SERVER.bat" -ForegroundColor Gray
Write-Host ""

Read-Host "Appuyez sur Entrée pour continuer..."
