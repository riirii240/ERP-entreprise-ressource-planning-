<?php

return [
    /*
    |--------------------------------------------------------------------------
    | Objectifs Mensuels
    |--------------------------------------------------------------------------
    |
    | Configuration des objectifs mensuels pour les rapports et analytics.
    | Ces valeurs peuvent être modifiées selon les besoins de l'entreprise.
    |
    */

    'monthly' => [
        'revenue' => [
            'target' => env('MONTHLY_REVENUE_TARGET', 80000), // Objectif en euros
            'label' => 'Chiffre d\'affaires',
            'unit' => '€',
            'description' => 'Objectif de chiffre d\'affaires mensuel'
        ],
        
        'new_clients' => [
            'target' => env('MONTHLY_NEW_CLIENTS_TARGET', 100), // Objectif en nombre
            'label' => 'Nouveaux clients',
            'unit' => '',
            'description' => 'Objectif de nouveaux clients mensuel'
        ],
        
        'orders' => [
            'target' => env('MONTHLY_ORDERS_TARGET', 500), // Objectif en nombre
            'label' => 'Commandes',
            'unit' => '',
            'description' => 'Objectif de commandes mensuel'
        ],
        
        'conversion_rate' => [
            'target' => env('MONTHLY_CONVERSION_RATE_TARGET', 3.5), // Objectif en pourcentage
            'label' => 'Taux de conversion',
            'unit' => '%',
            'description' => 'Objectif de taux de conversion mensuel'
        ]
    ],
    
    /*
    |--------------------------------------------------------------------------
    | Périodes d'Analyse
    |--------------------------------------------------------------------------
    |
    | Configuration des périodes d'analyse disponibles dans les rapports.
    |
    */
    
    'periods' => [
        '7days' => [
            'label' => '7 derniers jours',
            'description' => 'Analyse sur la semaine écoulée'
        ],
        '30days' => [
            'label' => '30 derniers jours',
            'description' => 'Analyse sur le mois écoulé'
        ],
        '3months' => [
            'label' => '3 derniers mois',
            'description' => 'Analyse sur le trimestre écoulé'
        ],
        '12months' => [
            'label' => '12 derniers mois',
            'description' => 'Analyse sur l\'année écoulée'
        ]
    ]
];
