<?php

return [
    /*
    |--------------------------------------------------------------------------
    | Configuration des notifications
    |--------------------------------------------------------------------------
    |
    | Ce fichier contient la configuration pour le système de notifications
    | de l'application ERP Admin.
    |
    */

    // Intervalle de vérification des notifications (en minutes)
    'check_interval' => env('NOTIFICATION_CHECK_INTERVAL', 10),

    // Seuils de stock
    'stock_thresholds' => [
        'low' => env('LOW_STOCK_THRESHOLD', 5),
        'critical' => env('CRITICAL_STOCK_THRESHOLD', 2),
        'out_of_stock' => env('OUT_OF_STOCK_THRESHOLD', 0),
    ],

    // Seuils de factures en retard (en jours)
    'invoice_overdue' => [
        'warning' => env('INVOICE_OVERDUE_WARNING', 1),
        'critical' => env('INVOICE_OVERDUE_CRITICAL', 7),
        'urgent' => env('INVOICE_OVERDUE_URGENT', 30),
    ],

    // Rétention des notifications (en jours)
    'retention' => [
        'read' => env('READ_NOTIFICATIONS_RETENTION_DAYS', 30),
        'system' => env('SYSTEM_NOTIFICATIONS_RETENTION_DAYS', 7),
        'unread' => env('UNREAD_NOTIFICATIONS_RETENTION_DAYS', 90),
    ],

    // Notifications en temps réel
    'realtime' => [
        'enabled' => env('REALTIME_NOTIFICATIONS', true),
        'polling_interval' => env('NOTIFICATION_POLLING_INTERVAL', 10000), // en millisecondes
    ],

    // Affichage
    'display' => [
        'max_notifications' => env('MAX_NOTIFICATIONS_DISPLAY', 50),
    ],

    // Notifications par email
    'email' => [
        'enabled' => env('EMAIL_NOTIFICATIONS', false),
        'high_priority_only' => env('EMAIL_HIGH_PRIORITY_ONLY', true),
        'digest_frequency' => env('EMAIL_DIGEST_FREQUENCY', 'daily'), // daily, weekly, never
    ],

    // Webhooks
    'webhooks' => [
        'enabled' => env('WEBHOOK_NOTIFICATIONS', false),
        'url' => env('WEBHOOK_URL', ''),
        'secret' => env('WEBHOOK_SECRET', ''),
    ],

    // Types de notifications supportés
    'types' => [
        'success' => [
            'icon' => 'check-circle',
            'color' => 'text-green-500',
            'bg_color' => 'bg-green-100',
        ],
        'warning' => [
            'icon' => 'alert-triangle',
            'color' => 'text-yellow-500',
            'bg_color' => 'bg-yellow-100',
        ],
        'error' => [
            'icon' => 'alert-circle',
            'color' => 'text-red-500',
            'bg_color' => 'bg-red-100',
        ],
        'info' => [
            'icon' => 'info',
            'color' => 'text-blue-500',
            'bg_color' => 'bg-blue-100',
        ],
    ],

    // Priorités
    'priorities' => [
        'low' => [
            'color' => 'text-gray-600',
            'bg_color' => 'bg-gray-100',
        ],
        'medium' => [
            'color' => 'text-yellow-600',
            'bg_color' => 'bg-yellow-100',
        ],
        'high' => [
            'color' => 'text-red-600',
            'bg_color' => 'bg-red-100',
        ],
    ],

    // Catégories par défaut
    'categories' => [
        'system' => 'Système',
        'products' => 'Produits',
        'clients' => 'Clients',
        'invoices' => 'Factures',
        'orders' => 'Commandes',
        'payments' => 'Paiements',
        'stock' => 'Stock',
        'security' => 'Sécurité',
    ],
];
