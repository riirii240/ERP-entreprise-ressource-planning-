@echo off
title ERP Admin - Démarrage avec MySQL
color 0A

echo.
echo ========================================
echo    ERP ADMIN - DEMARRAGE COMPLET
echo ========================================
echo.
echo Configuration avec MySQL en cours...
echo.

REM Vérifier si le fichier .env existe
if not exist ".env" (
    echo [INFO] Création du fichier .env...
    copy "env.example" ".env" >nul
    if exist ".env" (
        echo [SUCCESS] Fichier .env créé !
    ) else (
        echo [ERROR] Impossible de créer le fichier .env
        pause
        exit /b 1
    )
) else (
    echo [INFO] Fichier .env trouvé.
)

REM Vérifier si Composer est installé
composer --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Composer n'est pas installé ou n'est pas dans le PATH
    echo Veuillez installer Composer depuis https://getcomposer.org/
    pause
    exit /b 1
)

REM Vérifier si PHP est installé
php --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] PHP n'est pas installé ou n'est pas dans le PATH
    echo Veuillez installer PHP ou vérifier votre configuration XAMPP
    pause
    exit /b 1
)

echo.
echo [INFO] Vérification des dépendances...
echo.

REM Installer les dépendances PHP
echo [INFO] Installation des dépendances Composer...
composer install --no-interaction
if %errorlevel% neq 0 (
    echo [ERROR] Erreur lors de l'installation des dépendances
    pause
    exit /b 1
)

echo.
echo [INFO] Configuration de l'application...
echo.

REM Générer la clé d'application
if not exist "bootstrap/cache/config.php" (
    echo [INFO] Génération de la clé d'application...
    php artisan key:generate --no-interaction
)

REM Générer la clé JWT
if not exist ".env" (
    echo [ERROR] Fichier .env manquant
    pause
    exit /b 1
)

REM Vérifier si la clé JWT existe dans .env
findstr "JWT_SECRET=" .env | findstr "base64:" >nul
if %errorlevel% neq 0 (
    echo [INFO] Génération de la clé JWT...
    php artisan jwt:secret --no-interaction
)

echo.
echo [INFO] Configuration de la base de données...
echo.

REM Vérifier la connexion MySQL
echo [INFO] Test de connexion MySQL...
php artisan tinker --execute="try { DB::connection()->getPdo(); echo 'Connexion MySQL OK'; } catch (Exception \$e) { echo 'Erreur MySQL: ' . \$e->getMessage(); }" 2>nul
if %errorlevel% neq 0 (
    echo [WARNING] Impossible de tester la connexion MySQL
    echo Assurez-vous que XAMPP est démarré et MySQL fonctionne
)

echo.
echo [INFO] Exécution des migrations...
echo.

REM Exécuter les migrations
php artisan migrate --force
if %errorlevel% neq 0 (
    echo [WARNING] Erreur lors des migrations
    echo Tentative de réinitialisation...
    php artisan migrate:fresh --seed --force
)

echo.
echo [INFO] Vérification des données...
echo.

REM Vérifier si des produits existent
php artisan tinker --execute="echo 'Produits en base: ' . App\Models\Product::count();" 2>nul

echo.
echo [SUCCESS] Configuration terminée !
echo.
echo ========================================
echo    DEMARRAGE DU SERVEUR
echo ========================================
echo.
echo Le serveur va démarrer sur http://127.0.0.1:8000
echo.
echo [INFO] Appuyez sur Ctrl+C pour arrêter le serveur
echo.

REM Démarrer le serveur
php artisan serve --host=127.0.0.1 --port=8000

echo.
echo [INFO] Serveur arrêté.
pause
