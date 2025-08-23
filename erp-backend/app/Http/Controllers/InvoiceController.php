<?php

namespace App\Http\Controllers;

use App\Models\Invoice;
use App\Models\Order;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class InvoiceController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $invoices = Invoice::with(['order.client'])->get();
        return response()->json($invoices);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'order_id' => 'required|exists:orders,id',
            'date_facture' => 'nullable|date',
            'statut' => 'sometimes|in:brouillon,envoyee,payee,partiellement_payee,annulee'
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        // Check if invoice already exists for this order
        if (Invoice::where('order_id', $request->order_id)->exists()) {
            return response()->json(['error' => 'Invoice already exists for this order'], 422);
        }

        $order = Order::findOrFail($request->order_id);
        
        // Generate invoice number
        $numero = $this->generateInvoiceNumber();
        
        $invoice = Invoice::create([
            'order_id' => $request->order_id,
            'numero' => $numero,
            'date_facture' => $request->date_facture ?? now(),
            'montant_ht' => $order->total_ht,
            'montant_ttc' => $order->total_ttc,
            'statut' => $request->statut ?? 'unpaid'
        ]);

        return response()->json($invoice->load(['order.client']), 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Invoice $invoice)
    {
        return response()->json($invoice->load(['order.client', 'payments']));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Invoice $invoice)
    {
        $validator = Validator::make($request->all(), [
            'date_facture' => 'nullable|date',
            'statut' => 'sometimes|in:brouillon,envoyee,payee,partiellement_payee,annulee'
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $invoice->update($validator->validated());
        return response()->json($invoice->load(['order.client', 'payments']));
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Invoice $invoice)
    {
        $invoice->delete();
        return response()->json(['message' => 'Invoice deleted successfully']);
    }

    /**
     * Generate unique invoice number
     */
    private function generateInvoiceNumber(): string
    {
        $year = now()->format('Y');
        $month = now()->format('m');
        
        $lastInvoice = Invoice::where('numero', 'like', "INV-{$year}{$month}-%")
            ->orderBy('numero', 'desc')
            ->first();
        
        if ($lastInvoice) {
            $lastNumber = (int) substr($lastInvoice->numero, -4);
            $newNumber = str_pad($lastNumber + 1, 4, '0', STR_PAD_LEFT);
        } else {
            $newNumber = '0001';
        }
        
        return "INV-{$year}{$month}-{$newNumber}";
    }
}
