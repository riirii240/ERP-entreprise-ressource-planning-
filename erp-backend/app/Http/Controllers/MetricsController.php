<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\Product;
use App\Models\Client;
use App\Models\Invoice;
use App\Models\Payment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class MetricsController extends Controller
{
    /**
     * Get business metrics
     */
    public function index()
    {
        $metrics = [
            'totals' => $this->getTotals(),
            'revenueMonthly' => $this->getMonthlyRevenue(),
            'profitsMonthly' => $this->getMonthlyProfits(),
            'topProducts' => $this->getTopProducts(),
            'latestOrders' => $this->getLatestOrders()
        ];

        return response()->json($metrics);
    }

    /**
     * Get total counts and amounts
     */
    private function getTotals(): array
    {
        return [
            'total_products' => Product::count(),
            'total_clients' => Client::count(),
            'total_orders' => Order::count(),
            'total_invoices' => Invoice::count(),
            'total_payments' => Payment::count(),
            'total_revenue' => Invoice::where('statut', 'payee')->sum('montant_ttc'),
            'pending_orders' => Order::where('statut', 'en_attente')->count(),
            'completed_orders' => Order::where('statut', 'livree')->count(),
            'paid_invoices' => Invoice::where('statut', 'payee')->count(),
            'pending_invoices' => Invoice::where('statut', 'en_attente')->count()
        ];
    }

    /**
     * Get monthly revenue for the last 12 months
     */
    private function getMonthlyRevenue(): array
    {
        $revenue = Invoice::selectRaw('
                DATE_FORMAT(created_at, "%Y-%m") as month,
                SUM(montant_ttc) as revenue
            ')
            ->where('statut', 'payee')
            ->where('created_at', '>=', now()->subMonths(12))
            ->groupBy('month')
            ->orderBy('month')
            ->get();

        return $revenue->map(function ($item) {
            return [
                'month' => $item->month,
                'revenue' => (float) $item->revenue
            ];
        })->toArray();
    }

    /**
     * Get monthly profits for the last 12 months
     */
    private function getMonthlyProfits(): array
    {
        $profits = Invoice::selectRaw('
                DATE_FORMAT(created_at, "%Y-%m") as month,
                SUM(montant_ttc * 0.3) as profit
            ')
            ->where('statut', 'payee')
            ->where('created_at', '>=', now()->subMonths(12))
            ->groupBy('month')
            ->orderBy('month')
            ->get();

        return $profits->map(function ($item) {
            return [
                'month' => $item->month,
                'profit' => (float) $item->profit
            ];
        })->toArray();
    }



    /**
     * Get top selling products
     */
    private function getTopProducts(): array
    {
        $products = Product::selectRaw('
                products.id,
                products.name,
                products.sku,
                COALESCE(SUM(order_items.quantite), 0) as total_sold
            ')
            ->leftJoin('order_items', 'products.id', '=', 'order_items.product_id')
            ->groupBy('products.id', 'products.name', 'products.sku')
            ->orderByDesc('total_sold')
            ->limit(5)
            ->get();

        // If no products exist, return empty array
        if ($products->isEmpty()) {
            return [];
        }

        return $products->map(function ($product) {
            return [
                'id' => $product->id,
                'name' => $product->name,
                'sku' => $product->sku,
                'total_sold' => (int) $product->total_sold
            ];
        })->toArray();
    }

    /**
     * Get latest orders with client information
     */
    private function getLatestOrders(): array
    {
        $orders = Order::with(['client'])
            ->orderBy('created_at', 'desc')
            ->limit(5)
            ->get();

        // If no orders exist, return empty array
        if ($orders->isEmpty()) {
            return [];
        }

        return $orders->map(function ($order) {
            return [
                'id' => $order->id,
                'client_name' => $order->client ? ($order->client->nom . ' ' . ($order->client->prenom ?? '')) : 'Unknown Client',
                'statut' => $order->statut,
                'total_ttc' => (float) ($order->total_ttc ?? 0),
                'date_commande' => $order->date_commande,
                'created_at' => $order->created_at
            ];
        })->toArray();
    }
}
