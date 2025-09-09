# 🚀 Système de Notifications ERP - Guide Complet

## 📋 Résumé

Votre ERP dispose maintenant d'un **système de notifications automatiques** qui surveille en temps réel votre base de données et crée des alertes intelligentes pour :

- 📦 **Stock faible** et **ruptures de stock**
- 💰 **Factures en retard** de paiement
- 🛒 **Nouvelles commandes** reçues
- 💳 **Paiements reçus**
- 👥 **Nouveaux clients** inscrits
- ⚙️ **Alertes système** et maintenance

## 🚀 Démarrage Rapide

### 1. Installation

```bash
# Dans le dossier erp-backend
php artisan migrate
php artisan db:seed --class=NotificationSeeder
```

### 2. Test du système

```bash
# Vérifier que les notifications fonctionnent
php artisan notifications:check

# Créer un produit avec stock faible pour tester
php artisan tinker
>>> App\Models\Product::create(['name' => 'Test', 'sku' => 'TEST001', 'price' => 10, 'quantity' => 3]);
```

### 3. Vérification

```bash
# Vérifier que la notification a été créée
php artisan tinker
>>> App\Models\Notification::all();
```

## 🔧 Configuration

### Variables d'environnement (.env)

```env
# Configuration des notifications
NOTIFICATION_CHECK_INTERVAL=10
LOW_STOCK_THRESHOLD=5
CRITICAL_STOCK_THRESHOLD=2
OUT_OF_STOCK_THRESHOLD=0
INVOICE_OVERDUE_WARNING=1
INVOICE_OVERDUE_CRITICAL=7
INVOICE_OVERDUE_URGENT=30
REALTIME_NOTIFICATIONS=true
NOTIFICATION_POLLING_INTERVAL=10000
MAX_NOTIFICATIONS_DISPLAY=50
```

### Seuils personnalisables

- **Stock faible** : ≤ 5 unités (configurable)
- **Stock critique** : ≤ 2 unités (configurable)
- **Rupture de stock** : = 0 unité
- **Factures en retard** : 1, 7, 30 jours (configurables)

## 📱 Utilisation Frontend

### Récupération des notifications

```typescript
import { authFetch } from '@/lib/api';

// Récupérer toutes les notifications
const getNotifications = async () => {
  const response = await authFetch('/notifications');
  if (response.ok) {
    return await response.json();
  }
  throw new Error('Erreur lors de la récupération des notifications');
};

// Récupérer le nombre de notifications non lues
const getUnreadCount = async () => {
  const response = await authFetch('/notifications/unread-count');
  if (response.ok) {
    const data = await response.json();
    return data.count;
  }
  return 0;
};
```

### Marquer comme lue

```typescript
const markAsRead = async (notificationId: string) => {
  const response = await authFetch(`/notifications/${notificationId}/read`, {
    method: 'POST'
  });
  return response.ok;
};
```

### Polling en temps réel

```typescript
useEffect(() => {
  const interval = setInterval(async () => {
    const count = await getUnreadCount();
    setUnreadCount(count);
  }, 10000); // Vérifier toutes les 10 secondes

  return () => clearInterval(interval);
}, []);
```

## 🔄 API Endpoints

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| `GET` | `/api/notifications` | Récupérer toutes les notifications |
| `GET` | `/api/notifications/unread-count` | Nombre de notifications non lues |
| `POST` | `/api/notifications/{id}/read` | Marquer comme lue |
| `POST` | `/api/notifications/mark-all-read` | Tout marquer comme lu |
| `DELETE` | `/api/notifications/{id}` | Supprimer une notification |
| `GET` | `/api/notifications/category/{category}` | Filtrer par catégorie |
| `GET` | `/api/notifications/priority/{priority}` | Filtrer par priorité |

## 📊 Types de Notifications

### 🟢 Succès (success)
- Nouveaux produits créés
- Stock réapprovisionné
- Paiements reçus

### 🔵 Information (info)
- Produits mis à jour
- Nouvelles commandes
- Nouveaux clients

### 🟡 Avertissement (warning)
- Stock faible
- Produits supprimés
- Factures en retard

### 🔴 Erreur (error)
- Ruptures de stock
- Factures très en retard

## 🎯 Catégories

- **`system`** : Notifications système et maintenance
- **`products`** : Alertes de stock et produits
- **`orders`** : Commandes et statuts
- **`payments`** : Factures et paiements
- **`users`** : Clients et utilisateurs

## ⚡ Priorités

- **`low`** : Informations générales (gris)
- **`medium`** : Actions requises (orange)
- **`high`** : Actions urgentes (rouge)

## 🤖 Automatisation

### Commande Artisan

```bash
# Vérification manuelle
php artisan notifications:check

# Vérification + nettoyage
php artisan notifications:check --cleanup
```

### Tâches Cron (recommandé)

```bash
# Vérifier toutes les 10 minutes
*/10 * * * * cd /path/to/erp-backend && php artisan notifications:check

# Nettoyer tous les jours à 2h du matin
0 2 * * * cd /path/to/erp-backend && php artisan notifications:check --cleanup
```

## 🧪 Tests

```bash
# Lancer tous les tests
php artisan test

# Lancer uniquement les tests de notifications
php artisan test --filter=NotificationTest
```

## 📈 Exemples d'utilisation

### 1. Surveillance du stock

```bash
# Créer un produit avec stock faible
php artisan tinker
>>> $product = App\Models\Product::create(['name' => 'Laptop', 'sku' => 'LAP001', 'price' => 999, 'quantity' => 3]);

# Vérifier les notifications
php artisan notifications:check

# Vérifier que la notification a été créée
>>> App\Models\Notification::where('title', 'Stock faible')->first();
```

### 2. Test des factures en retard

```bash
# Créer une facture en retard
php artisan tinker
>>> $invoice = App\Models\Invoice::create(['reference' => 'INV001', 'status' => 'pending', 'due_date' => now()->subDays(5)]);

# Vérifier les notifications
php artisan notifications:check
```

## 🔍 Dépannage

### Problèmes courants

1. **Notifications non créées**
   ```bash
   # Vérifier les logs
   tail -f storage/logs/laravel.log
   
   # Vérifier la base de données
   php artisan tinker
   >>> App\Models\Notification::count();
   ```

2. **Erreurs de migration**
   ```bash
   # Recréer la base
   php artisan migrate:fresh --seed
   ```

3. **Problèmes d'authentification**
   ```bash
   # Vérifier les tokens JWT
   php artisan config:cache
   ```

### Logs utiles

Recherchez dans `storage/logs/laravel.log` :
- "Notifications automatiques vérifiées avec succès"
- "Erreur lors de la vérification des notifications"
- "Nettoyage des notifications"

## 🚀 Prochaines étapes

### Fonctionnalités avancées

1. **Notifications par email**
   - Configuration SMTP
   - Templates personnalisés
   - Fréquence de digest

2. **Webhooks**
   - Intégration Slack/Discord
   - Notifications push
   - API externes

3. **Planification intelligente**
   - Notifications programmées
   - Rappels automatiques
   - Alertes conditionnelles

### Intégration frontend

1. **Composant de notifications**
   - Badge avec compteur
   - Dropdown des notifications
   - Marquer comme lue

2. **Page de gestion**
   - Liste des notifications
   - Filtres et recherche
   - Actions en lot

## 📚 Documentation complète

Pour plus de détails techniques, consultez :
- `erp-backend/docs/NOTIFICATIONS.md` - Documentation technique
- `erp-backend/config/notifications.php` - Configuration
- `erp-backend/app/Services/NotificationService.php` - Service principal

## 🆘 Support

En cas de problème :

1. ✅ Vérifiez les logs Laravel
2. ✅ Testez avec les commandes Artisan
3. ✅ Consultez la configuration
4. ✅ Lancez les tests unitaires

---

**🎉 Votre système de notifications est maintenant opérationnel !** 

Les notifications se créent automatiquement et vous pouvez les récupérer via l'API pour les afficher dans votre interface frontend.
