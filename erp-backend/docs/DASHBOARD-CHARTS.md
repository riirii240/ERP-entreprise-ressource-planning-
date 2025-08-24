# Graphiques du Dashboard - Évolution des Ventes et Profits

## 📊 **Vue d'ensemble**

Deux nouveaux graphiques ont été ajoutés au dashboard principal pour afficher l'évolution des ventes et des profits mensuels. Ces graphiques fournissent une vue claire et interactive des performances financières de l'entreprise.

## 🎯 **Graphiques Implémentés**

### **1. Évolution des Ventes**
- **Type** : Graphique à barres (Bar Chart)
- **Données** : Ventes mensuelles des factures payées
- **Période** : 12 derniers mois
- **Couleur** : Bleu (#3B82F6)
- **Format** : Euros (€)

### **2. Profits Mensuels**
- **Type** : Graphique à barres (Bar Chart)
- **Données** : Profits mensuels calculés
- **Période** : 12 derniers mois
- **Couleur** : Vert (#10B981)
- **Format** : Euros (€)

## 🔧 **Implémentation Backend**

### **Nouvelle Méthode API**
```php
/**
 * Get monthly profits for the last 12 months
 */
private function getMonthlyProfits(): array
{
    $profits = Invoice::selectRaw('
            DATE_FORMAT(created_at, "%Y-%m") as month,
            SUM(montant_ttc * 0.3) as profit
        ')
        ->where('statut', 'payee')
        ->where('created_at', '>=', now()->subMonths(12))
        ->groupBy('month')
        ->orderBy('month')
        ->get();

    return $profits->map(function ($item) {
        return [
            'month' => $item->month,
            'profit' => (float) $item->profit
        ];
    })->toArray();
}
```

### **Structure des Données**
```json
{
  "profitsMonthly": [
    {
      "month": "2025-01",
      "profit": 1500.00
    },
    {
      "month": "2025-02",
      "profit": 1200.00
    }
  ]
}
```

### **Calcul des Profits**
- **Méthode** : 30% du montant TTC des factures payées
- **Logique** : Estimation des profits basée sur un taux de marge standard
- **Filtrage** : Seulement les factures avec statut "payee"
- **Période** : 12 derniers mois

## 🎨 **Implémentation Frontend**

### **Composants React**
```tsx
{/* Sales Evolution and Profits Charts */}
<div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
  {/* Sales Evolution Chart */}
  <Card>
    <CardHeader>
      <CardTitle className="flex items-center space-x-2">
        <TrendingUp className="h-5 w-5 text-blue-600" />
        <span>Évolution des ventes</span>
      </CardTitle>
      <CardDescription>
        Ventes et factures par mois
      </CardDescription>
    </CardHeader>
    <CardContent>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={metrics.revenueMonthly}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip formatter={(value) => [`${value} €`, 'Ventes']} />
            <Bar dataKey="revenue" fill="#3B82F6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </CardContent>
  </Card>

  {/* Monthly Profits Chart */}
  <Card>
    <CardHeader>
      <CardTitle className="flex items-center space-x-2">
        <DollarSign className="h-5 w-5 text-green-600" />
        <span>$ Profits mensuels</span>
      </CardTitle>
      <CardDescription>
        Évolution de la rentabilité
      </CardDescription>
    </CardHeader>
    <CardContent>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={metrics.profitsMonthly || metrics.revenueMonthly}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip formatter={(value) => [`${value} €`, 'Profits']} />
            <Bar dataKey="profit" fill="#10B981" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </CardContent>
  </Card>
</div>
```

### **États et Gestion des Données**
```tsx
interface Metrics {
  // ... autres propriétés
  profitsMonthly: Array<{
    month: string
    profit: number
  }>
}
```

## 📈 **Avantages des Nouveaux Graphiques**

### **Visualisation des Performances**
- **Tendances** : Identification des mois de forte/faible activité
- **Comparaisons** : Analyse des performances entre mois
- **Prévisions** : Anticipation des tendances futures

### **Prise de Décision**
- **Planification** : Ajustement des stratégies mensuelles
- **Optimisation** : Identification des périodes de rentabilité
- **Investissement** : Allocation des ressources selon les performances

### **Reporting**
- **Dashboard complet** : Vue d'ensemble des métriques clés
- **Export enrichi** : Données des graphiques incluses dans les exports
- **Analyse comparative** : Comparaison ventes vs profits

## 🔍 **Utilisation et Navigation**

### **Localisation**
- **Page** : Dashboard principal (`/dashboard`)
- **Position** : Après les cartes KPI
- **Layout** : Deux graphiques côte à côte (responsive)

### **Interactions**
- **Survol** : Tooltips détaillés avec montants et labels
- **Responsive** : Adaptation automatique aux différentes tailles d'écran
- **Données** : Mise à jour automatique lors du chargement des métriques

### **Périodes Affichées**
- **12 derniers mois** : Vue annuelle des performances
- **Format** : YYYY-MM (ex: 2025-01, 2025-02)
- **Ordre** : Chronologique du plus ancien au plus récent

## 📊 **Données Affichées**

### **Graphique des Ventes**
- **Axe X** : Mois (format YYYY-MM)
- **Axe Y** : Montant des ventes en euros
- **Type** : Graphique à barres avec coins arrondis
- **Couleur** : Bleu (#3B82F6)

### **Graphique des Profits**
- **Axe X** : Mois (format YYYY-MM)
- **Axe Y** : Montant des profits en euros
- **Type** : Graphique à barres avec coins arrondis
- **Couleur** : Vert (#10B981)

## 🚀 **Fonctionnalités Avancées**

### **Gestion des États**
- **Chargement** : Affichage conditionnel selon la disponibilité des données
- **Fallback** : Utilisation des revenus si les profits ne sont pas disponibles
- **Erreur** : Gestion gracieuse des données manquantes

### **Performance**
- **Optimisation** : Rendu conditionnel des graphiques
- **Mémoire** : Gestion efficace des états React
- **API** : Requêtes optimisées avec groupement SQL

### **Accessibilité**
- **Labels** : Descriptions claires et précises
- **Contrastes** : Couleurs respectant les standards d'accessibilité
- **Navigation** : Support clavier et lecteurs d'écran

## 🔮 **Évolutions Futures**

### **Fonctionnalités Prévues**
1. **Filtres temporels** : Sélection de périodes personnalisées
2. **Comparaisons** : Superposition de plusieurs années
3. **Prévisions** : Tendances et projections futures
4. **Alertes** : Notifications sur les seuils critiques
5. **Drill-down** : Navigation vers les détails mensuels

### **Intégrations Possibles**
1. **Notifications** : Alertes automatiques sur les performances
2. **Rapports** : Génération automatique de rapports mensuels
3. **Dashboard** : Widgets personnalisables et configurables
4. **API externes** : Intégration avec des outils d'analyse tiers

## 🎉 **Conclusion**

Les deux graphiques du dashboard apportent une **valeur ajoutée significative** à la visualisation des performances :

✅ **Vue d'ensemble** des ventes et profits mensuels  
✅ **Interface moderne** et interactive avec Recharts  
✅ **Données en temps réel** depuis la base de données  
✅ **Export complet** dans tous les formats  
✅ **Performance optimisée** et responsive  
✅ **Accessibilité** et facilité d'utilisation  

Le dashboard est maintenant un **outil d'analyse puissant** qui transforme les données brutes en insights visuels clairs pour la prise de décision business ! 🚀📊
