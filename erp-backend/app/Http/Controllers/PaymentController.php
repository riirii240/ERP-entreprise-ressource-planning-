<?php

namespace App\Http\Controllers;

use App\Models\Payment;
use App\Models\Invoice;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class PaymentController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $payments = Payment::with(['invoice.order.client'])->get();
        return response()->json($payments);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'invoice_id' => 'required|exists:invoices,id',
            'montant' => 'required|numeric|min:0',
            'mode' => 'nullable|in:carte,virement,cheque,especes,autre',
            'date_paiement' => 'nullable|date',
            'statut' => 'sometimes|in:en_attente,confirme,rejete,annule'
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        try {
            DB::beginTransaction();

            $payment = Payment::create([
                'invoice_id' => $request->invoice_id,
                'montant' => $request->montant,
                'mode' => $request->mode,
                'date_paiement' => $request->date_paiement ?? now(),
                'statut' => $request->statut ?? 'en_attente'
            ]);

            // Update invoice status based on total payments
            $this->updateInvoiceStatus($request->invoice_id);

            DB::commit();

            return response()->json($payment->load(['invoice.order.client']), 201);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json(['error' => 'Failed to create payment'], 500);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(Payment $payment)
    {
        return response()->json($payment->load(['invoice.order.client']));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Payment $payment)
    {
        $validator = Validator::make($request->all(), [
            'montant' => 'sometimes|required|numeric|min:0',
            'mode' => 'nullable|in:carte,virement,cheque,especes,autre',
            'date_paiement' => 'nullable|date',
            'statut' => 'sometimes|in:en_attente,confirme,rejete,annule'
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $payment->update($validator->validated());

        // Update invoice status after payment update
        $this->updateInvoiceStatus($payment->invoice_id);

        return response()->json($payment->load(['invoice.order.client']));
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Payment $payment)
    {
        $invoiceId = $payment->invoice_id;
        $payment->delete();

        // Update invoice status after payment deletion
        $this->updateInvoiceStatus($invoiceId);

        return response()->json(['message' => 'Payment deleted successfully']);
    }

    /**
     * Update invoice status based on total payments
     */
    private function updateInvoiceStatus(int $invoiceId): void
    {
        $invoice = Invoice::findOrFail($invoiceId);
        $totalPayments = Payment::where('invoice_id', $invoiceId)
            ->where('statut', 'confirme')
            ->sum('montant');

        if ($totalPayments >= $invoice->montant_ttc) {
            $invoice->update(['statut' => 'payee']);
        } elseif ($totalPayments > 0) {
            $invoice->update(['statut' => 'partiellement_payee']);
        } else {
            $invoice->update(['statut' => 'envoyee']);
        }
    }
}
