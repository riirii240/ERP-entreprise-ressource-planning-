# Test de l'API ERP avec MySQL

Ce fichier contient des tests pour vérifier que l'API fonctionne correctement avec MySQL et affiche les vraies quantités.

## 🧪 Tests de base

### 1. Test de connexion à la base de données
```bash
# Vérifier que MySQL fonctionne
mysql -u root -e "SHOW DATABASES;"

# Vérifier que la base erp_admin existe
mysql -u root -e "USE erp_admin; SHOW TABLES;"
```

### 2. Test de l'API des produits
```bash
# Récupérer tous les produits
curl -X GET "http://127.0.0.1:8000/api/products" \
  -H "Content-Type: application/json"

# Réponse attendue (exemple) :
# [
#   {
#     "id": 1,
#     "name": "Laptop Dell XPS 13",
#     "sku": "LAP-DELL-XPS13",
#     "price": "1299.99",
#     "quantity": 25,
#     "category": "Electronics",
#     "description": "High-performance laptop with 13-inch display",
#     "active": true
#   }
# ]
```

### 3. Test de l'API des métriques
```bash
# Récupérer les métriques globales
curl -X GET "http://127.0.0.1:8000/api/metrics" \
  -H "Content-Type: application/json"

# Réponse attendue (exemple) :
# {
#   "totals": {
#     "total_products": 3,
#     "total_clients": 1,
#     "total_orders": 0,
#     "total_revenue": 0
#   }
# }
```

## 🔍 Vérification des quantités

### 1. Vérifier les données en base
```sql
USE erp_admin;

-- Voir tous les produits avec leurs quantités
SELECT id, name, quantity, category, price 
FROM products 
ORDER BY quantity DESC;

-- Compter les produits par niveau de stock
SELECT 
    CASE 
        WHEN quantity = 0 THEN 'Rupture'
        WHEN quantity < 10 THEN 'Stock faible'
        ELSE 'En stock'
    END as niveau_stock,
    COUNT(*) as nombre_produits,
    SUM(quantity) as total_stock
FROM products 
GROUP BY 
    CASE 
        WHEN quantity = 0 THEN 'Rupture'
        WHEN quantity < 10 THEN 'Stock faible'
        ELSE 'En stock'
    END;
```

### 2. Vérifier les métriques calculées
```sql
-- Total des produits
SELECT COUNT(*) as total_products FROM products;

-- Total du stock
SELECT SUM(quantity) as total_stock FROM products;

-- Produits en rupture
SELECT COUNT(*) as out_of_stock FROM products WHERE quantity = 0;

-- Produits avec stock faible
SELECT COUNT(*) as low_stock FROM products WHERE quantity > 0 AND quantity < 10;

-- Produits bien stockés
SELECT COUNT(*) as good_stock FROM products WHERE quantity >= 10;
```

## 🚀 Tests de l'interface

### 1. Démarrer le frontend
```bash
# Dans le dossier erp-frontend
npm run dev
# ou
pnpm dev
```

### 2. Vérifier le Dashboard
- Ouvrir http://localhost:3000
- Se connecter avec admin@erp.com / admin123
- Vérifier que les KPI affichent les vraies données
- Vérifier l'onglet "Stock" affiche les vraies quantités

### 3. Vérifier la page Produits
- Aller dans Produits
- Vérifier que les quantités affichées correspondent à la base
- Vérifier les badges de statut (En stock, Stock faible, Rupture)

## 🔧 Tests de modification

### 1. Modifier une quantité
```bash
# Modifier la quantité d'un produit
curl -X PUT "http://127.0.0.1:8000/api/products/1" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Laptop Dell XPS 13",
    "price": 1299.99,
    "quantity": 5,
    "category": "Electronics",
    "description": "High-performance laptop with 13-inch display",
    "active": true
  }'
```

### 2. Vérifier le changement
```sql
-- Vérifier que la quantité a changé
SELECT id, name, quantity FROM products WHERE id = 1;
```

### 3. Vérifier l'interface
- Actualiser la page Produits
- Vérifier que la nouvelle quantité s'affiche
- Vérifier que le badge de statut a changé

## 🚨 Tests d'erreur

### 1. Test avec base de données inaccessible
```bash
# Arrêter MySQL dans XAMPP
# Vérifier que l'API retourne une erreur appropriée
curl -X GET "http://127.0.0.1:8000/api/products"
```

### 2. Test avec données invalides
```bash
# Essayer de créer un produit avec quantité négative
curl -X POST "http://127.0.0.1:8000/api/products" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Product",
    "price": -10,
    "quantity": -5,
    "category": "Test",
    "description": "Test description",
    "active": true
  }'
```

## 📊 Validation des composants

### 1. StockLevels
- Vérifier que les cartes de résumé affichent les bonnes quantités
- Vérifier que les produits sont triés par niveau de stock
- Vérifier que les barres de progression sont correctes

### 2. CategoryDistribution
- Vérifier que la répartition par catégorie est correcte
- Vérifier que les pourcentages sont calculés correctement
- Vérifier que les couleurs sont appliquées

### 3. TrendsAnalysis
- Vérifier que les métriques actuelles sont affichées
- Vérifier que les tendances sont calculées
- Vérifier que les icônes de tendance sont correctes

## ✅ Checklist de validation

- [ ] MySQL est accessible et fonctionne
- [ ] La base de données erp_admin existe
- [ ] Les migrations ont été exécutées
- [ ] Les seeders ont créé des données de test
- [ ] L'API /api/products retourne les vraies données
- [ ] L'API /api/metrics retourne les vraies métriques
- [ ] Le Dashboard affiche les vraies quantités
- [ ] La page Produits affiche les vraies quantités
- [ ] Les composants StockLevels, CategoryDistribution et TrendsAnalysis fonctionnent
- [ ] Les modifications de quantités sont persistées en base
- [ ] L'interface se met à jour en temps réel

## 🎯 Résultat attendu

Après tous ces tests, votre ERP Admin devrait :
1. **Afficher les vraies quantités** depuis MySQL au lieu de données statiques
2. **Mettre à jour en temps réel** les affichages quand les données changent
3. **Fournir des métriques précises** basées sur les données réelles
4. **Gérer correctement les stocks** avec alertes et statuts automatiques

---

**Note importante** : Si tous les tests passent, félicitations ! Votre ERP affiche maintenant les vraies quantités depuis la base de données MySQL ! 🎉
