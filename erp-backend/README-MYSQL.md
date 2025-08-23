# ERP Admin - Configuration avec MySQL

Ce projet ERP Admin utilise MySQL comme base de données backend et affiche les vraies quantités depuis la base de données.

## 🚀 Configuration rapide

### Prérequis
- XAMPP installé et démarré
- PHP 8.1+ installé
- Composer installé
- MySQL accessible sur le port 3306

### Installation automatique

#### Option 1: Script Batch (Windows)
```bash
# Double-cliquez sur le fichier
setup-mysql.bat
```

#### Option 2: Script PowerShell (Windows)
```powershell
# Exécutez dans PowerShell
.\setup-mysql.ps1
```

### Installation manuelle

1. **Copier le fichier .env**
```bash
cp env.example .env
```

2. **Configurer la base de données dans .env**
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=erp_admin
DB_USERNAME=root
DB_PASSWORD=
```

3. **Créer la base de données**
```sql
CREATE DATABASE erp_admin CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

4. **Installer les dépendances**
```bash
composer install
```

5. **Générer les clés**
```bash
php artisan key:generate
php artisan jwt:secret
```

6. **Exécuter les migrations et seeders**
```bash
php artisan migrate
php artisan db:seed
```

## 🗄️ Structure de la base de données

### Tables principales
- **users** - Utilisateurs du système
- **products** - Produits avec quantités en stock
- **clients** - Clients de l'entreprise
- **orders** - Commandes des clients
- **order_items** - Articles des commandes
- **invoices** - Factures générées
- **payments** - Paiements reçus

### Données de test
Le seeder crée automatiquement :
- 1 utilisateur admin (admin@erp.com / admin123)
- 3 produits d'exemple avec différentes quantités
- 1 client d'exemple

## 🔧 Démarrage du serveur

```bash
php artisan serve
```

Le serveur sera accessible sur `http://127.0.0.1:8000`

## 📊 API Endpoints

### Authentification
- `POST /api/login` - Connexion utilisateur
- `POST /api/register` - Inscription utilisateur
- `POST /api/logout` - Déconnexion

### Produits (avec vraies quantités)
- `GET /api/products` - Liste des produits
- `POST /api/products` - Créer un produit
- `GET /api/products/{id}` - Détails d'un produit
- `PUT /api/products/{id}` - Modifier un produit
- `DELETE /api/products/{id}` - Supprimer un produit

### Métriques
- `GET /api/metrics` - Statistiques globales

## 🎯 Fonctionnalités principales

### Dashboard en temps réel
- **KPI Cards** : Affichage des vraies quantités depuis la base de données
- **Niveaux de stock** : Vue détaillée des stocks avec alertes
- **Répartition par catégories** : Analyse des produits par catégorie
- **Tendances** : Évolution des métriques clés

### Gestion des produits
- Affichage des vraies quantités en stock
- Statuts automatiques (En stock, Stock faible, Rupture)
- Gestion des catégories
- Suivi des prix et descriptions

### Gestion des commandes
- Création de commandes avec vérification des stocks
- Suivi des statuts
- Calcul automatique des totaux

## 🔍 Vérification des données

### Vérifier les quantités en base
```sql
USE erp_admin;
SELECT name, quantity, category FROM products;
```

### Vérifier les métriques
```sql
SELECT 
    COUNT(*) as total_products,
    SUM(quantity) as total_stock,
    COUNT(CASE WHEN quantity = 0 THEN 1 END) as out_of_stock,
    COUNT(CASE WHEN quantity < 10 THEN 1 END) as low_stock
FROM products;
```

## 🚨 Résolution des problèmes

### Erreur de connexion MySQL
- Vérifiez que XAMPP est démarré
- Vérifiez que MySQL fonctionne sur le port 3306
- Vérifiez les identifiants dans le fichier .env

### Erreur de migration
```bash
# Réinitialiser la base de données
php artisan migrate:fresh --seed
```

### Erreur de permissions
- Vérifiez que l'utilisateur MySQL a les droits sur la base `erp_admin`

## 📈 Personnalisation

### Ajouter de nouveaux champs aux produits
1. Modifiez la migration `create_products_table.php`
2. Mettez à jour le modèle `Product.php`
3. Mettez à jour le contrôleur `ProductController.php`
4. Exécutez `php artisan migrate`

### Modifier les seuils d'alerte stock
Dans `StockLevels.tsx`, modifiez les valeurs :
```typescript
if (quantity < 10) return { status: "Stock faible", ... }
```

## 🔐 Sécurité

- Authentification JWT requise pour toutes les routes API
- Validation des données côté serveur
- Protection CSRF activée
- Sanitisation des entrées utilisateur

## 📞 Support

Pour toute question ou problème :
1. Vérifiez les logs dans `storage/logs/`
2. Consultez la documentation Laravel
3. Vérifiez la configuration de la base de données

---

**Note** : Ce projet affiche maintenant les vraies quantités depuis la base de données MySQL au lieu de données statiques !
