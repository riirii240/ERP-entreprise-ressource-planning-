<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use App\Services\NotificationService;

class CheckNotifications extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'notifications:check';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Vérifier et créer les notifications automatiques';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $this->info('Début de la vérification des notifications...');

        try {
            $notificationService = new NotificationService();
            
            // Vérifier toutes les notifications
            $notificationService->checkAllNotifications();
            
            // Nettoyer les anciennes notifications
            $notificationService->cleanupOldNotifications();
            
            $this->info('Vérification des notifications terminée avec succès !');
            
        } catch (\Exception $e) {
            $this->error('Erreur lors de la vérification des notifications: ' . $e->getMessage());
            return 1;
        }

        return 0;
    }
}
