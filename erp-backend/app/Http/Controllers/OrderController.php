<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\OrderItem;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class OrderController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $orders = Order::with(['client', 'items.product'])->get();
        return response()->json($orders);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'client_id' => 'required|exists:clients,id',
            'date_commande' => 'nullable|date',
            'statut' => 'sometimes|in:en_attente,confirmee,en_preparation,expediee,livree,annulee',
            'items' => 'required|array|min:1',
            'items.*.product_id' => 'required|exists:products,id',
            'items.*.quantite' => 'required|integer|min:1',
            'items.*.prix_unitaire' => 'required|numeric|min:0'
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        try {
            DB::beginTransaction();

            $order = Order::create([
                'client_id' => $request->client_id,
                'date_commande' => $request->date_commande ?? now(),
                'statut' => $request->statut ?? 'en_attente',
                'total_ht' => 0,
                'total_ttc' => 0
            ]);

            $total_ht = 0;
            $total_ttc = 0;

            foreach ($request->items as $item) {
                $total = $item['quantite'] * $item['prix_unitaire'];
                $total_ht += $total;
                $total_ttc += $total * 1.20; // TVA 20%

                OrderItem::create([
                    'order_id' => $order->id,
                    'product_id' => $item['product_id'],
                    'quantite' => $item['quantite'],
                    'prix_unitaire' => $item['prix_unitaire'],
                    'total' => $total
                ]);
            }

            $order->update([
                'total_ht' => $total_ht,
                'total_ttc' => $total_ttc
            ]);

            DB::commit();

            return response()->json($order->load(['client', 'items.product']), 201);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json(['error' => 'Failed to create order'], 500);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(Order $order)
    {
        return response()->json($order->load(['client', 'items.product']));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Order $order)
    {
        $validator = Validator::make($request->all(), [
            'client_id' => 'sometimes|required|exists:clients,id',
            'date_commande' => 'nullable|date',
            'statut' => 'sometimes|in:en_attente,confirmee,en_preparation,expediee,livree,annulee'
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $order->update($validator->validated());
        return response()->json($order->load(['client', 'items.product']));
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Order $order)
    {
        $order->delete();
        return response()->json(['message' => 'Order deleted successfully']);
    }
}
