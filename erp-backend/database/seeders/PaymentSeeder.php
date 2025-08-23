<?php

namespace Database\Seeders;

use App\Models\Payment;
use App\Models\Invoice;
use Illuminate\Database\Seeder;

class PaymentSeeder extends Seeder
{
    public function run(): void
    {
        $invoices = Invoice::where('statut', 'payee')->get();
        
        if ($invoices->isEmpty()) {
            return;
        }

        $payments = [
            [
                'invoice_id' => $invoices->random()->id,
                'montant' => 0,
                'mode' => 'carte',
                'date_paiement' => now()->subDays(27),
                'statut' => 'confirme'
            ],
            [
                'invoice_id' => $invoices->random()->id,
                'montant' => 0,
                'mode' => 'virement',
                'date_paiement' => now()->subDays(22),
                'statut' => 'confirme'
            ],
            [
                'invoice_id' => $invoices->random()->id,
                'montant' => 0,
                'mode' => 'cheque',
                'date_paiement' => now()->subDays(20),
                'statut' => 'confirme'
            ],
            [
                'invoice_id' => $invoices->random()->id,
                'montant' => 0,
                'mode' => 'carte',
                'date_paiement' => now()->subDays(18),
                'statut' => 'confirme'
            ],
            [
                'invoice_id' => $invoices->random()->id,
                'montant' => 0,
                'mode' => 'especes',
                'date_paiement' => now()->subDays(15),
                'statut' => 'confirme'
            ],
            [
                'invoice_id' => $invoices->random()->id,
                'montant' => 0,
                'mode' => 'virement',
                'date_paiement' => now()->subDays(12),
                'statut' => 'confirme'
            ],
            [
                'invoice_id' => $invoices->random()->id,
                'montant' => 0,
                'mode' => 'carte',
                'date_paiement' => now()->subDays(10),
                'statut' => 'confirme'
            ],
            [
                'invoice_id' => $invoices->random()->id,
                'montant' => 0,
                'mode' => 'autre',
                'date_paiement' => now()->subDays(8),
                'statut' => 'confirme'
            ],
            [
                'invoice_id' => $invoices->random()->id,
                'montant' => 0,
                'mode' => 'carte',
                'date_paiement' => now()->subDays(5),
                'statut' => 'confirme'
            ],
            [
                'invoice_id' => $invoices->random()->id,
                'montant' => 0,
                'mode' => 'virement',
                'date_paiement' => now()->subDays(3),
                'statut' => 'confirme'
            ],
            [
                'invoice_id' => $invoices->random()->id,
                'montant' => 0,
                'mode' => 'carte',
                'date_paiement' => now()->subDays(1),
                'statut' => 'confirme'
            ],
            [
                'invoice_id' => $invoices->random()->id,
                'montant' => 0,
                'mode' => 'cheque',
                'date_paiement' => now(),
                'statut' => 'en_attente'
            ]
        ];

        foreach ($payments as $paymentData) {
            $invoice = Invoice::find($paymentData['invoice_id']);
            
            if ($invoice) {
                $paymentData['montant'] = $invoice->montant_ttc;
                
                Payment::create($paymentData);
            }
        }
    }
}
