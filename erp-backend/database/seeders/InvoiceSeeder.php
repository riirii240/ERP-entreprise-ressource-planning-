<?php

namespace Database\Seeders;

use App\Models\Invoice;
use App\Models\Order;
use Illuminate\Database\Seeder;

class InvoiceSeeder extends Seeder
{
    public function run(): void
    {
        $orders = Order::whereNotIn('statut', ['en_attente'])->get();
        
        if ($orders->isEmpty()) {
            return;
        }

        $invoices = [
            [
                'order_id' => $orders->where('statut', 'livree')->random()->id,
                'numero' => 'FAC-2024-001',
                'date_facture' => now()->subDays(28),
                'montant_ht' => 0,
                'montant_ttc' => 0,
                'statut' => 'payee'
            ],
            [
                'order_id' => $orders->where('statut', 'livree')->random()->id,
                'numero' => 'FAC-2024-002',
                'date_facture' => now()->subDays(23),
                'montant_ht' => 0,
                'montant_ttc' => 0,
                'statut' => 'payee'
            ],
            [
                'order_id' => $orders->where('statut', 'expediee')->random()->id,
                'numero' => 'FAC-2024-003',
                'date_facture' => now()->subDays(18),
                'montant_ht' => 0,
                'montant_ttc' => 0,
                'statut' => 'envoyee'
            ],
            [
                'order_id' => $orders->where('statut', 'expediee')->random()->id,
                'numero' => 'FAC-2024-004',
                'date_facture' => now()->subDays(13),
                'montant_ht' => 0,
                'montant_ttc' => 0,
                'statut' => 'envoyee'
            ],
            [
                'order_id' => $orders->where('statut', 'en_preparation')->random()->id,
                'numero' => 'FAC-2024-005',
                'date_facture' => now()->subDays(8),
                'montant_ht' => 0,
                'montant_ttc' => 0,
                'statut' => 'brouillon'
            ],
            [
                'order_id' => $orders->where('statut', 'en_preparation')->random()->id,
                'numero' => 'FAC-2024-006',
                'date_facture' => now()->subDays(5),
                'montant_ht' => 0,
                'montant_ttc' => 0,
                'statut' => 'brouillon'
            ],
            [
                'order_id' => $orders->where('statut', 'livree')->random()->id,
                'numero' => 'FAC-2024-007',
                'date_facture' => now()->subDays(2),
                'montant_ht' => 0,
                'montant_ttc' => 0,
                'statut' => 'payee'
            ],
            [
                'order_id' => $orders->where('statut', 'expediee')->random()->id,
                'numero' => 'FAC-2024-008',
                'date_facture' => now()->subDays(1),
                'montant_ht' => 0,
                'montant_ttc' => 0,
                'statut' => 'envoyee'
            ]
        ];

        foreach ($invoices as $invoiceData) {
            $order = Order::find($invoiceData['order_id']);
            
            if ($order) {
                $invoiceData['montant_ht'] = $order->total_ht;
                $invoiceData['montant_ttc'] = $order->total_ttc;
                
                Invoice::updateOrCreate(
                    ['numero' => $invoiceData['numero']],
                    $invoiceData
                );
            }
        }
    }
}
