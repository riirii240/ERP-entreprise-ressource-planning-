# Dashboard Charts - Documentation

## Vue d'ensemble

Le dashboard ERP a été mis à jour pour afficher des graphiques en temps réel basés sur les données de la base de données. Tous les graphiques utilisent la bibliothèque Recharts pour une visualisation moderne et interactive.

## Composants ajoutés

### 1. SalesChart
- **Fichier**: `erp-frontend/components/SalesChart.tsx`
- **Fonctionnalité**: Affiche les graphiques de ventes et de rentabilité
- **Données**: Utilise `salesMonthly` et `profitsMonthly` de l'API

### 2. RecentActivity
- **Fichier**: `erp-frontend/components/RecentActivity.tsx`
- **Fonctionnalité**: Affiche les activités récentes du système
- **Données**: Utilise `recentActivity` de l'API

### 3. StockLevels (mis à jour)
- **Fichier**: `erp-frontend/components/StockLevels.tsx`
- **Fonctionnalité**: Affiche les niveaux de stock avec indicateurs visuels
- **Données**: Utilise `stockLevels` de l'API

### 4. CategoryDistribution (mis à jour)
- **Fichier**: `erp-frontend/components/CategoryDistribution.tsx`
- **Fonctionnalité**: Affiche la répartition des produits par catégorie
- **Données**: Utilise `categoryDistribution` de l'API

### 5. TrendsAnalysis (mis à jour)
- **Fichier**: `erp-frontend/components/TrendsAnalysis.tsx`
- **Fonctionnalité**: Affiche l'analyse des tendances avec métriques calculées
- **Données**: Utilise `salesMonthly` et `revenueMonthly` de l'API

## API Backend

### MetricsController
- **Fichier**: `erp-backend/app/Http/Controllers/MetricsController.php`
- **Endpoint**: `GET /api/metrics`
- **Données retournées**:
  - `totals`: Compteurs totaux (produits, clients, commandes, etc.)
  - `salesMonthly`: Ventes mensuelles des 6 derniers mois
  - `revenueMonthly`: Revenus mensuels des 12 derniers mois
  - `profitsMonthly`: Profits mensuels des 12 derniers mois
  - `stockLevels`: Niveaux de stock des produits
  - `categoryDistribution`: Répartition par catégories
  - `recentActivity`: Activités récentes du système

## Structure des données

### SalesMonthly
```json
{
  "month": "2024-01",
  "orders_count": 15,
  "total_sales": 2500.00
}
```

### RevenueMonthly
```json
{
  "month": "2024-01",
  "revenue": 2500.00
}
```

### StockLevels
```json
{
  "id": 1,
  "name": "Produit A",
  "stock": 25,
  "price": 99.99,
  "stock_percentage": 25.0,
  "status": "medium"
}
```

### CategoryDistribution
```json
{
  "category": "Électronique",
  "count": 15,
  "total_value": 1500.00
}
```

### RecentActivity
```json
{
  "type": "order",
  "title": "Nouvelle commande - #123",
  "description": "Jean Dupont",
  "amount": 299.99,
  "status": "en_attente",
  "time": "il y a 5 min"
}
```

## Installation et configuration

### 1. Dépendances
Assurez-vous que `recharts` est installé dans le frontend :
```bash
cd erp-frontend
npm install recharts
```

### 2. Base de données
Exécutez les migrations et seeders :
```bash
cd erp-backend
php artisan migrate
php artisan db:seed
```

### 3. Vérification
- Vérifiez que l'endpoint `/api/metrics` retourne des données
- Assurez-vous que les modèles Eloquent ont les bonnes relations

## Personnalisation

### Ajouter de nouveaux graphiques
1. Créez un nouveau composant dans `erp-frontend/components/`
2. Ajoutez la méthode correspondante dans `MetricsController`
3. Intégrez le composant dans le dashboard

### Modifier les couleurs
Les couleurs sont définies dans chaque composant. Modifiez les constantes `COLORS` pour personnaliser l'apparence.

### Ajouter de nouvelles métriques
1. Ajoutez la méthode dans `MetricsController`
2. Mettez à jour l'interface `MetricsData` dans le Dashboard
3. Passez les données au composant approprié

## Dépannage

### Graphiques vides
- Vérifiez que la base de données contient des données
- Vérifiez les logs Laravel pour les erreurs SQL
- Assurez-vous que les relations Eloquent sont correctes

### Erreurs de type
- Vérifiez que les interfaces TypeScript correspondent aux données de l'API
- Assurez-vous que les champs de base de données correspondent aux noms utilisés

### Performance
- Les requêtes sont optimisées avec des `selectRaw` et des `groupBy`
- Considérez l'ajout d'index sur les colonnes fréquemment utilisées
- Utilisez le cache Laravel pour les métriques lourdes

## Support

Pour toute question ou problème, consultez :
1. Les logs Laravel (`storage/logs/laravel.log`)
2. La console du navigateur pour les erreurs JavaScript
3. La documentation Recharts : https://recharts.org/
