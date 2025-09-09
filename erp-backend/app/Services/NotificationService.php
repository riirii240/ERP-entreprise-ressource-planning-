<?php

namespace App\Services;

use App\Models\Notification;
use App\Models\Product;
use App\Models\Invoice;
use App\Models\Order;
use Carbon\Carbon;
use Illuminate\Support\Facades\Log;

class NotificationService
{
    /**
     * Vérifier et créer toutes les notifications nécessaires
     */
    public function checkAllNotifications()
    {
        try {
            $this->checkLowStockProducts();
            $this->checkOverdueInvoices();
            $this->checkNewOrders();
            $this->checkSystemHealth();
            
            Log::info('Vérification des notifications terminée avec succès');
        } catch (\Exception $e) {
            Log::error('Erreur lors de la vérification des notifications: ' . $e->getMessage());
        }
    }

    /**
     * Vérifier les produits en stock faible
     */
    private function checkLowStockProducts()
    {
        // Vérifier les produits en stock faible (≤ 5 mais > 0)
        $lowStockProducts = Product::where('quantity', '<=', 5)
            ->where('quantity', '>', 0)
            ->where('active', true)
            ->get();

        foreach ($lowStockProducts as $product) {
            $existingNotification = Notification::where('category', 'products')
                ->where('metadata->product_id', $product->id)
                ->where('metadata->type', 'low_stock')
                ->where('read', false)
                ->first();

            if (!$existingNotification) {
                Notification::create([
                    'type' => 'warning',
                    'title' => 'Stock faible',
                    'message' => "Le produit \"{$product->name}\" a un stock de seulement {$product->quantity} unité(s).",
                    'category' => 'products',
                    'priority' => 'high',
                    'action_url' => '/produits',
                    'metadata' => [
                        'product_id' => $product->id,
                        'product_name' => $product->name,
                        'current_stock' => $product->quantity,
                        'type' => 'low_stock'
                    ]
                ]);
            }
        }

        // Vérifier les produits en rupture de stock (= 0)
        $outOfStockProducts = Product::where('quantity', 0)
            ->where('active', true)
            ->get();

        foreach ($outOfStockProducts as $product) {
            $existingNotification = Notification::where('category', 'products')
                ->where('metadata->product_id', $product->id)
                ->where('metadata->type', 'out_of_stock')
                ->where('read', false)
                ->first();

            if (!$existingNotification) {
                Notification::create([
                    'type' => 'error',
                    'title' => 'Rupture de stock',
                    'message' => "Le produit \"{$product->name}\" est en rupture de stock.",
                    'category' => 'products',
                    'priority' => 'high',
                    'action_url' => '/produits',
                    'metadata' => [
                        'product_id' => $product->id,
                        'product_name' => $product->name,
                        'current_stock' => 0,
                        'type' => 'out_of_stock'
                    ]
                ]);
            }
        }
    }

    /**
     * Vérifier les factures en retard
     */
    private function checkOverdueInvoices()
    {
        $today = Carbon::today();
        
        // Factures en retard de 1 jour (avertissement)
        $warningInvoices = Invoice::where('due_date', '<', $today)
            ->where('due_date', '>=', $today->copy()->subDay())
            ->where('status', '!=', 'paid')
            ->get();

        foreach ($warningInvoices as $invoice) {
            $this->createInvoiceNotification($invoice, 'warning', 'Facture en retard', 'warning');
        }

        // Factures en retard de 7 jours (critique)
        $criticalInvoices = Invoice::where('due_date', '<', $today->copy()->subDays(7))
            ->where('due_date', '>=', $today->copy()->subDays(8))
            ->where('status', '!=', 'paid')
            ->get();

        foreach ($criticalInvoices as $invoice) {
            $this->createInvoiceNotification($invoice, 'critical', 'Facture en retard critique', 'error');
        }

        // Factures en retard de 30 jours (urgent)
        $urgentInvoices = Invoice::where('due_date', '<', $today->copy()->subDays(30))
            ->where('status', '!=', 'paid')
            ->get();

        foreach ($urgentInvoices as $invoice) {
            $this->createInvoiceNotification($invoice, 'urgent', 'Facture en retard urgente', 'error');
        }
    }

    /**
     * Créer une notification pour une facture en retard
     */
    private function createInvoiceNotification($invoice, $level, $title, $type)
    {
        $existingNotification = Notification::where('category', 'invoices')
            ->where('metadata->invoice_id', $invoice->id)
            ->where('metadata->overdue_level', $level)
            ->where('read', false)
            ->first();

        if (!$existingNotification) {
            $daysOverdue = Carbon::today()->diffInDays($invoice->due_date);
            
            Notification::create([
                'type' => $type,
                'title' => $title,
                'message' => "La facture {$invoice->number} est en retard de {$daysOverdue} jour(s). Montant: {$invoice->total} €",
                'category' => 'invoices',
                'priority' => 'high',
                'action_url' => '/factures',
                'metadata' => [
                    'invoice_id' => $invoice->id,
                    'invoice_number' => $invoice->number,
                    'overdue_level' => $level,
                    'days_overdue' => $daysOverdue,
                    'amount' => $invoice->total
                ]
            ]);
        }
    }

    /**
     * Vérifier les nouvelles commandes
     */
    private function checkNewOrders()
    {
        $recentOrders = Order::where('created_at', '>=', Carbon::now()->subHours(24))
            ->where('status', 'pending')
            ->get();

        foreach ($recentOrders as $order) {
            $existingNotification = Notification::where('category', 'orders')
                ->where('metadata->order_id', $order->id)
                ->where('metadata->type', 'new_order')
                ->where('read', false)
                ->first();

            if (!$existingNotification) {
                Notification::create([
                    'type' => 'info',
                    'title' => 'Nouvelle commande',
                    'message' => "Nouvelle commande reçue: {$order->number} pour {$order->client_name}",
                    'category' => 'orders',
                    'priority' => 'medium',
                    'action_url' => '/commandes',
                    'metadata' => [
                        'order_id' => $order->id,
                        'order_number' => $order->number,
                        'client_name' => $order->client_name,
                        'type' => 'new_order'
                    ]
                ]);
            }
        }
    }

    /**
     * Vérifier la santé du système
     */
    private function checkSystemHealth()
    {
        // Vérifier le nombre total de produits
        $totalProducts = Product::count();
        if ($totalProducts === 0) {
            $this->createSystemNotification(
                'warning',
                'Aucun produit enregistré',
                'Votre catalogue de produits est vide. Ajoutez vos premiers produits pour commencer.',
                'system_health'
            );
        }

        // Vérifier le nombre de clients
        $totalClients = \App\Models\Client::count();
        if ($totalClients === 0) {
            $this->createSystemNotification(
                'info',
                'Aucun client enregistré',
                'Votre base de données clients est vide. Ajoutez vos premiers clients.',
                'system_health'
            );
        }
    }

    /**
     * Créer une notification système
     */
    private function createSystemNotification($type, $title, $message, $key)
    {
        $existingNotification = Notification::where('category', 'system')
            ->where('metadata->key', $key)
            ->where('read', false)
            ->first();

        if (!$existingNotification) {
            Notification::create([
                'type' => $type,
                'title' => $title,
                'message' => $message,
                'category' => 'system',
                'priority' => 'medium',
                'action_url' => '/dashboard',
                'metadata' => [
                    'key' => $key,
                    'timestamp' => now()->toISOString()
                ]
            ]);
        }
    }

    /**
     * Nettoyer les anciennes notifications
     */
    public function cleanupOldNotifications()
    {
        $config = config('notifications');
        
        // Supprimer les notifications lues anciennes
        $readRetentionDays = $config['retention']['read'] ?? 30;
        Notification::where('read', true)
            ->where('created_at', '<', Carbon::now()->subDays($readRetentionDays))
            ->delete();

        // Supprimer les notifications système anciennes
        $systemRetentionDays = $config['retention']['system'] ?? 7;
        Notification::where('category', 'system')
            ->where('created_at', '<', Carbon::now()->subDays($systemRetentionDays))
            ->delete();

        Log::info('Nettoyage des anciennes notifications terminé');
    }
}
