@echo off
echo ========================================
echo Configuration ERP Admin avec MySQL
echo ========================================
echo.

REM Vérifier si le fichier .env existe
if not exist ".env" (
    echo Copie du fichier .env.example vers .env...
    copy "env.example" ".env"
    echo Fichier .env créé avec succès !
) else (
    echo Le fichier .env existe déjà.
)

echo.
echo Configuration de la base de données MySQL...
echo.
echo Assurez-vous que XAMPP est démarré et que MySQL fonctionne.
echo.
echo Paramètres de base de données par défaut :
echo - Host: 127.0.0.1
echo - Port: 3306
echo - Database: erp_admin
echo - Username: root
echo - Password: (vide)
echo.

REM Créer la base de données si elle n'existe pas
echo Création de la base de données 'erp_admin'...
mysql -u root -e "CREATE DATABASE IF NOT EXISTS erp_admin CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;" 2>nul
if %errorlevel% equ 0 (
    echo Base de données créée avec succès !
) else (
    echo Attention: Impossible de créer la base de données.
    echo Assurez-vous que MySQL est démarré et accessible.
)

echo.
echo Installation des dépendances PHP...
composer install

echo.
echo Génération de la clé d'application...
php artisan key:generate

echo.
echo Génération de la clé JWT...
php artisan jwt:secret

echo.
echo Exécution des migrations...
php artisan migrate

echo.
echo Exécution des seeders...
php artisan db:seed

echo.
echo Configuration terminée !
echo.
echo Pour démarrer le serveur, exécutez :
echo php artisan serve
echo.
echo Ou utilisez le script START-ERP-SERVER.bat
echo.
pause
