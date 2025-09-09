# Système de Notifications - ERP Admin

## Vue d'ensemble

Le système de notifications d'ERP Admin permet de rester informé en temps réel des événements importants de votre entreprise. Il génère automatiquement des alertes pour les stocks faibles, factures en retard, nouvelles commandes, etc.

## Fonctionnalités

### 🔔 Notifications automatiques
- **Stock faible** : Alertes quand un produit a moins de 5 unités
- **Rupture de stock** : Notifications pour les produits en stock 0
- **Factures en retard** : Alertes progressives (1 jour, 7 jours, 30 jours)
- **Nouvelles commandes** : Notifications pour les commandes récentes
- **Santé du système** : Vérifications automatiques de la configuration

### 📱 Interface utilisateur
- Badge de notifications dans la navbar
- Page dédiée aux notifications avec filtres
- Marquer comme lu/Non lu
- Suppression des notifications
- Filtres par catégorie, priorité et statut

### ⚙️ Configuration
- Variables d'environnement configurables
- Seuils personnalisables pour les alertes
- Rétention des notifications configurable
- Support des webhooks (optionnel)

## Installation

### 1. Migration de base de données

```bash
php artisan migrate
```

### 2. Seeding des données

```bash
php artisan db:seed --class=NotificationSeeder
```

### 3. Configuration des variables d'environnement

Ajoutez ces variables à votre fichier `.env` :

```env
# Configuration des notifications
NOTIFICATION_CHECK_INTERVAL=10
LOW_STOCK_THRESHOLD=5
CRITICAL_STOCK_THRESHOLD=2
OUT_OF_STOCK_THRESHOLD=0
INVOICE_OVERDUE_WARNING=1
INVOICE_OVERDUE_CRITICAL=7
INVOICE_OVERDUE_URGENT=30
READ_NOTIFICATIONS_RETENTION_DAYS=30
SYSTEM_NOTIFICATIONS_RETENTION_DAYS=7
UNREAD_NOTIFICATIONS_RETENTION_DAYS=90
REALTIME_NOTIFICATIONS=true
NOTIFICATION_POLLING_INTERVAL=10000
MAX_NOTIFICATIONS_DISPLAY=50
EMAIL_NOTIFICATIONS=false
EMAIL_HIGH_PRIORITY_ONLY=true
EMAIL_DIGEST_FREQUENCY=daily
WEBHOOK_NOTIFICATIONS=false
WEBHOOK_URL=
WEBHOOK_SECRET=
```

## Utilisation

### Vérification manuelle des notifications

```bash
php artisan notifications:check
```

### Programmation automatique (cron)

Ajoutez cette ligne à votre crontab pour une vérification automatique :

```bash
*/10 * * * * cd /path/to/your/project && php artisan notifications:check
```

### API des notifications

#### Récupérer toutes les notifications
```http
GET /api/notifications
Authorization: Bearer {token}
```

#### Compter les notifications non lues
```http
GET /api/notifications/unread-count
Authorization: Bearer {token}
```

#### Marquer une notification comme lue
```http
POST /api/notifications/{id}/read
Authorization: Bearer {token}
```

#### Marquer toutes les notifications comme lues
```http
POST /api/notifications/mark-all-read
Authorization: Bearer {token}
```

#### Supprimer une notification
```http
DELETE /api/notifications/{id}
Authorization: Bearer {token}
```

#### Filtrer par catégorie
```http
GET /api/notifications/category/{category}
Authorization: Bearer {token}
```

#### Filtrer par priorité
```http
GET /api/notifications/priority/{priority}
Authorization: Bearer {token}
```

## Structure des notifications

### Modèle de données

```php
{
    "id": 1,
    "type": "warning", // success, warning, error, info
    "title": "Stock faible",
    "message": "Le produit X a un stock de seulement 3 unité(s).",
    "category": "products", // system, products, clients, invoices, orders, payments
    "priority": "high", // low, medium, high
    "read": false,
    "action_url": "/produits",
    "metadata": {
        "product_id": 123,
        "product_name": "Produit X",
        "current_stock": 3,
        "type": "low_stock"
    },
    "created_at": "2024-01-15T10:30:00.000000Z",
    "updated_at": "2024-01-15T10:30:00.000000Z"
}
```

### Types de notifications

- **success** : Opérations réussies, confirmations
- **warning** : Alertes, avertissements
- **error** : Erreurs critiques, problèmes urgents
- **info** : Informations générales

### Priorités

- **low** : Informations non critiques
- **medium** : Alertes modérées
- **high** : Problèmes urgents nécessitant une action immédiate

### Catégories

- **system** : Notifications système et configuration
- **products** : Alertes liées aux produits et stocks
- **clients** : Informations sur les clients
- **invoices** : Factures et paiements
- **orders** : Commandes et expéditions
- **payments** : Transactions financières
- **stock** : Gestion des stocks
- **security** : Alertes de sécurité

## Personnalisation

### Ajouter de nouveaux types de notifications

1. Créez une nouvelle méthode dans `NotificationService`
2. Ajoutez la logique de vérification
3. Utilisez `Notification::create()` pour créer la notification
4. Ajoutez la méthode à `checkAllNotifications()`

### Modifier les seuils

Ajustez les variables d'environnement selon vos besoins :

```env
LOW_STOCK_THRESHOLD=10        # Alerte à 10 unités au lieu de 5
INVOICE_OVERDUE_WARNING=3     # Avertissement à 3 jours au lieu de 1
```

### Personnaliser l'affichage

Modifiez le composant `NotificationsPage.tsx` pour adapter l'interface à vos besoins.

## Maintenance

### Nettoyage automatique

Le système nettoie automatiquement les anciennes notifications selon la configuration de rétention.

### Logs

Les opérations de notifications sont loggées dans `storage/logs/laravel.log`.

### Monitoring

Surveillez la commande `notifications:check` pour vous assurer qu'elle s'exécute correctement.

## Dépannage

### Problèmes courants

1. **Notifications non créées** : Vérifiez que la commande cron s'exécute
2. **Erreurs de base de données** : Vérifiez la migration et les permissions
3. **Interface non mise à jour** : Vérifiez le polling côté frontend

### Commandes utiles

```bash
# Vérifier l'état des notifications
php artisan notifications:check

# Vider le cache de configuration
php artisan config:clear

# Vérifier les logs
tail -f storage/logs/laravel.log
```

## Support

Pour toute question ou problème avec le système de notifications, consultez la documentation Laravel ou contactez l'équipe de développement.
