<?php

namespace Database\Seeders;

use App\Models\Notification;
use Illuminate\Database\Seeder;

class NotificationSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Créer des notifications système d'exemple
        $notifications = [
            [
                'type' => 'info',
                'title' => 'Bienvenue sur ERP Admin',
                'message' => 'Votre système ERP est maintenant configuré et prêt à l\'utilisation.',
                'category' => 'system',
                'priority' => 'low',
                'read' => false,
                'action_url' => '/dashboard',
                'metadata' => [
                    'welcome' => true,
                    'system_setup' => true
                ]
            ],
            [
                'type' => 'success',
                'title' => 'Base de données initialisée',
                'message' => 'Toutes les tables et données de base ont été créées avec succès.',
                'category' => 'system',
                'priority' => 'medium',
                'read' => false,
                'action_url' => '/parametres',
                'metadata' => [
                    'database_init' => true,
                    'tables_created' => true
                ]
            ],
            [
                'type' => 'warning',
                'title' => 'Configuration requise',
                'message' => 'Veuillez configurer vos paramètres d\'entreprise dans la section Paramètres.',
                'category' => 'system',
                'priority' => 'medium',
                'read' => false,
                'action_url' => '/parametres',
                'metadata' => [
                    'config_required' => true,
                    'company_settings' => true
                ]
            ]
        ];

        foreach ($notifications as $notificationData) {
            Notification::create($notificationData);
        }
    }
}
