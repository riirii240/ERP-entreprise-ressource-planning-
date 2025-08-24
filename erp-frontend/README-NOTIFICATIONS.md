# 🔔 Système de Notifications en Temps Réel - ERP Pro

## Vue d'ensemble

Le système de notifications en temps réel d'ERP Pro surveille automatiquement votre système et crée des notifications pour les événements importants, sans nécessiter de modifications de base de données.

## ✨ Fonctionnalités

### 🔄 **Surveillance Automatique**
- **Polling intelligent** toutes les 10 secondes
- **Détection en temps réel** des événements système
- **Notifications automatiques** sans intervention manuelle

### 📊 **Types de Notifications**

#### 🛒 **Commandes**
- Nouvelles commandes créées
- Mises à jour de statut
- Montants et références clients

#### 💳 **Paiements**
- Paiements reçus
- Échecs de paiement
- Factures en retard

#### 📦 **Produits**
- Stock faible (≤ 5 unités)
- Alertes de rupture
- Mises à jour de prix

#### 👤 **Clients**
- Nouveaux clients inscrits
- Modifications de profil
- Activité des comptes

#### ⚙️ **Système**
- Mises à jour système
- Sauvegardes automatiques
- Maintenance planifiée

## 🏗️ Architecture

### **Fichiers Principaux**

```
erp-frontend/
├── src/lib/
│   └── notificationService.ts    # Service principal
├── components/
│   ├── NotificationsPage.tsx     # Page des notifications
│   ├── Navbar.tsx                # Barre avec compteur
│   └── Sidebar.tsx               # Menu avec compteur
└── test-notifications.html       # Page de test
```

### **Service de Notifications**

```typescript
// Interface principale
interface Notification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  category: 'system' | 'orders' | 'payments' | 'users' | 'products';
  priority: 'low' | 'medium' | 'high';
  actionUrl?: string;
  metadata?: any;
}

// Méthodes principales
notificationService.addListener(callback)      // S'abonner aux mises à jour
notificationService.getUnreadCount()           // Nombre de notifications non lues
notificationService.markAsRead(id)             // Marquer comme lu
notificationService.markAllAsRead()            // Tout marquer comme lu
notificationService.deleteNotification(id)     // Supprimer une notification
```

## 🚀 Utilisation

### **1. Affichage Automatique**
Les notifications apparaissent automatiquement dans :
- **Page Notifications** (`/notifications`)
- **Badge de la navbar** (compteur en temps réel)
- **Menu sidebar** (compteur dynamique)

### **2. Gestion des Notifications**
- ✅ **Marquer comme lu** : Clic sur la coche
- 🔄 **Marquer comme non lu** : Clic sur l'icône de marquage
- 🗑️ **Supprimer** : Clic sur la poubelle
- 📊 **Filtrer** : Par catégorie, statut, priorité

### **3. Test du Système**
Ouvrez `test-notifications.html` pour :
- Simuler des événements
- Voir les notifications en temps réel
- Tester toutes les fonctionnalités

## ⚙️ Configuration

### **Fréquence de Vérification**
```typescript
// Dans notificationService.ts
private startPolling() {
  this.pollInterval = setInterval(() => {
    this.checkForNewNotifications();
  }, 10000); // 10 secondes
}
```

### **Seuils de Stock**
```typescript
// Alertes de stock faible
const lowStockProducts = products.filter((product: any) => 
  product.stock_quantity <= 5 && product.stock_quantity > 0
);
```

### **Priorités**
- **🔴 Haute** : Stock faible, factures en retard
- **🟡 Moyenne** : Nouvelles commandes, paiements
- **🟢 Basse** : Nouveaux clients, mises à jour système

## 🔧 Personnalisation

### **Ajouter de Nouveaux Types**
```typescript
// Dans checkForNewNotifications()
await this.checkNewShipments();  // Nouvelle méthode
await this.checkInventory();      // Nouvelle méthode
```

### **Modifier les Messages**
```typescript
// Personnaliser le contenu des notifications
title: 'Nouvelle commande',
message: `Commande ${order.reference} créée par ${order.client_name}`,
```

### **Changer les Seuils**
```typescript
// Modifier le seuil de stock
product.stock_quantity <= 10  // Au lieu de 5
```

## 📱 Interface Utilisateur

### **Page Notifications**
- **Statistiques en temps réel** (Total, Non lues, Priorité haute, Lues)
- **Filtres avancés** (Catégorie, Statut, Priorité)
- **Actions en masse** (Tout marquer comme lu, Archiver les lues)
- **Export des données** (CSV, Excel, PDF)

### **Indicateurs Visuels**
- **Badge rouge** avec compteur de notifications non lues
- **Icônes colorées** selon le type et la priorité
- **Animations** pour les nouvelles notifications
- **Responsive design** pour mobile et desktop

## 🚨 Dépannage

### **Notifications qui n'apparaissent pas**
1. Vérifiez la console du navigateur pour les erreurs
2. Assurez-vous que l'API backend est accessible
3. Vérifiez les permissions d'authentification

### **Compteur qui ne se met pas à jour**
1. Vérifiez que les composants sont bien abonnés
2. Assurez-vous que le service est initialisé
3. Vérifiez les erreurs dans la console

### **Performance lente**
1. Augmentez l'intervalle de polling (actuellement 10s)
2. Optimisez les requêtes API
3. Limitez le nombre de notifications stockées

## 🔮 Évolutions Futures

### **Fonctionnalités Planifiées**
- 🔔 **Notifications push** dans le navigateur
- 📧 **Notifications par email** automatiques
- 📱 **Notifications mobiles** (PWA)
- 🤖 **Intelligence artificielle** pour la priorisation

### **Intégrations**
- 📊 **Webhooks** pour les événements externes
- 🔗 **APIs tierces** (CRM, comptabilité)
- 📈 **Analytics** des notifications
- 🎯 **Segmentation** des utilisateurs

## 📚 Ressources

- **Documentation API** : `/api/notifications`
- **Page de test** : `test-notifications.html`
- **Code source** : `src/lib/notificationService.ts`
- **Composants UI** : `components/NotificationsPage.tsx`

---

**💡 Conseil** : Le système est conçu pour être non-intrusif et fonctionner en arrière-plan. Les utilisateurs verront les notifications apparaître automatiquement sans action de leur part.
