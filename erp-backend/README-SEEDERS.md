# 🌱 ERP Database Seeders

Ce document explique comment utiliser les seeders pour peupler la base de données de l'ERP avec des données d'exemple.

## 📋 Seeders Disponibles

### 1. ProductSeeder
- **Fichier**: `database/seeders/ProductSeeder.php`
- **Données**: 20 produits variés dans différentes catégories
- **Catégories**: Electronics, Furniture, Clothing, Books, Accessories
- **Produits**: Laptops, smartphones, meubles, vêtements, livres, accessoires

### 2. ClientSeeder
- **Fichier**: `database/seeders/ClientSeeder.php`
- **Données**: 20 clients internationaux
- **Pays**: France, USA, Germany, Canada, Switzerland, Belgium
- **Informations**: Nom, prénom, email, téléphone, adresse complète

### 3. OrderSeeder
- **Fichier**: `database/seeders/OrderSeeder.php`
- **Données**: 10 commandes avec différents statuts
- **Statuts**: livrée, en cours, en préparation, en attente
- **Fonctionnalités**: Calcul automatique des totaux HT/TTC, création d'éléments de commande

### 4. InvoiceSeeder
- **Fichier**: `database/seeders/InvoiceSeeder.php`
- **Données**: 8 factures liées aux commandes
- **Statuts**: payée, en attente, brouillon
- **Fonctionnalités**: Liaison automatique avec les commandes, calcul des montants

### 5. PaymentSeeder
- **Fichier**: `database/seeders/PaymentSeeder.php`
- **Données**: 12 paiements avec différents modes
- **Modes**: carte bancaire, virement, chèque, espèces, PayPal
- **Statuts**: confirmé, en attente

## 🚀 Utilisation

### Option 1: Commande Artisan Personnalisée (Recommandée)

```bash
# Seeder avec données existantes
php artisan erp:seed

# Seeder avec base de données fraîche (supprime toutes les données existantes)
php artisan erp:seed --fresh
```

### Option 2: Seeder Standard Laravel

```bash
# Exécuter tous les seeders
php artisan db:seed

# Exécuter un seeder spécifique
php artisan db:seed --class=ProductSeeder
php artisan db:seed --class=ClientSeeder
php artisan db:seed --class=OrderSeeder
php artisan db:seed --class=InvoiceSeeder
php artisan db:seed --class=PaymentSeeder
```

### Option 3: Seeder Individuel

```bash
# Créer et exécuter un seeder spécifique
php artisan make:seeder ProductSeeder
php artisan db:seed --class=ProductSeeder
```

## 📊 Données Générées

Après l'exécution des seeders, vous aurez :

- **20 produits** dans 5 catégories différentes
- **20 clients** de 6 pays différents
- **10 commandes** avec différents statuts et dates
- **8 factures** liées aux commandes
- **12 paiements** avec différents modes de paiement

## 🔄 Réinitialisation

Pour réinitialiser complètement la base de données :

```bash
# Migrations + Seeders
php artisan migrate:fresh --seed

# Ou utiliser notre commande personnalisée
php artisan erp:seed --fresh
```

## ⚠️ Notes Importantes

1. **Ordre d'exécution**: Les seeders s'exécutent dans l'ordre suivant :
   - Products → Clients → Orders → Invoices → Payments

2. **Dépendances**: 
   - Les commandes nécessitent des produits et clients existants
   - Les factures nécessitent des commandes existantes
   - Les paiements nécessitent des factures existantes

3. **Données existantes**: Les seeders utilisent `updateOrCreate` pour éviter les doublons

4. **Calculs automatiques**: Les totaux des commandes et factures sont calculés automatiquement

## 🛠️ Personnalisation

Pour modifier les données générées :

1. Éditez le fichier du seeder correspondant
2. Modifiez le tableau de données
3. Exécutez le seeder avec l'option `--fresh` si nécessaire

## 📝 Exemple de Données

### Produit
```php
[
    'name' => 'Laptop Dell XPS 13',
    'sku' => 'LAP-DELL-XPS13',
    'price' => 1299.99,
    'quantity' => 25,
    'category' => 'Electronics',
    'description' => 'High-performance laptop with 13-inch display',
    'active' => true
]
```

### Client
```php
[
    'nom' => 'Dupont',
    'prenom' => 'Jean',
    'email' => 'jean.dupont@email.com',
    'telephone' => '+33 1 23 45 67 89',
    'adresse' => '123 Rue de la Paix',
    'ville' => 'Paris',
    'pays' => 'France'
]
```

## 🎯 Cas d'Usage

- **Développement**: Tester l'interface avec des données réalistes
- **Démonstration**: Présenter le système avec des exemples concrets
- **Tests**: Valider les fonctionnalités avec différents scénarios
- **Formation**: Former les utilisateurs avec des données d'exemple

## 🔧 Support

En cas de problème avec les seeders :

1. Vérifiez que toutes les migrations sont exécutées
2. Assurez-vous que les modèles sont correctement configurés
3. Vérifiez les logs d'erreur dans `storage/logs/laravel.log`
4. Utilisez l'option `--fresh` pour repartir d'une base propre
