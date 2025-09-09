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
            'salesMonthly' => $this->getMonthlySales(),
            'invoicesMonthly' => $this->getMonthlyInvoices(),
            'topProducts' => $this->getTopProducts(),
            'latestOrders' => $this->getLatestOrders(),
            'stockLevels' => $this->getStockLevels(),
            'categoryDistribution' => $this->getCategoryDistribution(),
            'recentActivity' => $this->getRecentActivity()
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
     * Get monthly sales data for the last 6 months
     */
    private function getMonthlySales(): array
    {
        $sales = Order::selectRaw('
                DATE_FORMAT(created_at, "%Y-%m") as month,
                COUNT(*) as orders_count,
                SUM(total_ttc) as total_sales
            ')
            ->where('created_at', '>=', now()->subMonths(6))
            ->groupBy('month')
            ->orderBy('month')
            ->get();

        // Fill missing months with zero values
        $months = [];
        for ($i = 5; $i >= 0; $i--) {
            $month = now()->subMonths($i)->format('Y-m');
            $months[$month] = [
                'month' => $month,
                'orders_count' => 0,
                'total_sales' => 0
            ];
        }

        foreach ($sales as $sale) {
            if (isset($months[$sale->month])) {
                $months[$sale->month] = [
                    'month' => $sale->month,
                    'orders_count' => (int) $sale->orders_count,
                    'total_sales' => (float) $sale->total_sales
                ];
            }
        }

        return array_values($months);
    }

    /**
     * Get monthly invoice counts for the last 6 months
     */
    private function getMonthlyInvoices(): array
    {
        $invoices = Invoice::selectRaw('
                DATE_FORMAT(created_at, "%Y-%m") as month,
                COUNT(*) as invoices_count
            ')
            ->where('created_at', '>=', now()->subMonths(6))
            ->groupBy('month')
            ->orderBy('month')
            ->get();

        // Fill missing months with zero values
        $months = [];
        for ($i = 5; $i >= 0; $i--) {
            $month = now()->subMonths($i)->format('Y-m');
            $months[$month] = [
                'month' => $month,
                'invoices_count' => 0
            ];
        }

        foreach ($invoices as $invoice) {
            if (isset($months[$invoice->month])) {
                $months[$invoice->month] = [
                    'month' => $invoice->month,
                    'invoices_count' => (int) $invoice->invoices_count
                ];
            }
        }

        return array_values($months);
    }

    /**
     * Get stock levels for products
     */
    private function getStockLevels(): array
    {
        $products = Product::select('id', 'name', 'quantity', 'price')
            ->orderBy('quantity', 'asc')
            ->limit(10)
            ->get();

        return $products->map(function ($product) {
            $stockPercentage = $product->quantity > 0 ? min(100, ($product->quantity / 100) * 100) : 0;
            $status = $product->quantity <= 10 ? 'low' : ($product->quantity <= 50 ? 'medium' : 'good');
            
            return [
                'id' => $product->id,
                'name' => $product->name,
                'stock' => (int) $product->quantity,
                'price' => (float) $product->price,
                'stock_percentage' => round($stockPercentage, 1),
                'status' => $status
            ];
        })->toArray();
    }

    /**
     * Get category distribution
     */
    private function getCategoryDistribution(): array
    {
        $categories = Product::selectRaw('
                COALESCE(category, "Non catégorisé") as category,
                COUNT(*) as count,
                SUM(price * quantity) as total_value
            ')
            ->groupBy('category')
            ->orderByDesc('count')
            ->get();

        return $categories->map(function ($category) {
            return [
                'category' => $category->category,
                'count' => (int) $category->count,
                'total_value' => (float) $category->total_value
            ];
        })->toArray();
    }

    /**
     * Get recent activity
     */
    private function getRecentActivity(): array
    {
        $activities = [];

        // Recent orders
        $recentOrders = Order::with('client')
            ->orderBy('created_at', 'desc')
            ->limit(3)
            ->get();

        foreach ($recentOrders as $order) {
            $activities[] = [
                'type' => 'order',
                'title' => 'Nouvelle commande - #' . $order->id,
                'description' => $order->client ? ($order->client->nom . ' ' . ($order->client->prenom ?? '')) : 'Client inconnu',
                'amount' => $order->total_ttc,
                'status' => $order->statut,
                'time' => $order->created_at->diffForHumans(),
                'created_at' => $order->created_at
            ];
        }

        // Recent invoices
        $recentInvoices = Invoice::with('order.client')
            ->orderBy('created_at', 'desc')
            ->limit(2)
            ->get();

        foreach ($recentInvoices as $invoice) {
            $activities[] = [
                'type' => 'invoice',
                'title' => 'Facture créée - ' . $invoice->numero,
                'description' => $invoice->order && $invoice->order->client ? 
                    ($invoice->order->client->nom . ' ' . ($invoice->order->client->prenom ?? '')) : 'Client inconnu',
                'amount' => $invoice->montant_ttc,
                'status' => $invoice->statut,
                'time' => $invoice->created_at->diffForHumans(),
                'created_at' => $invoice->created_at
            ];
        }

        // Recent payments
        $recentPayments = Payment::with('invoice.order.client')
            ->orderBy('created_at', 'desc')
            ->limit(2)
            ->get();

        foreach ($recentPayments as $payment) {
            $activities[] = [
                'type' => 'payment',
                'title' => 'Paiement reçu - #' . $payment->id,
                'description' => $payment->invoice && $payment->invoice->order && $payment->invoice->order->client ? 
                    ($payment->invoice->order->client->nom . ' ' . ($payment->invoice->order->client->prenom ?? '')) : 'Client inconnu',
                'amount' => $payment->montant,
                'status' => $payment->statut,
                'time' => $payment->created_at->diffForHumans(),
                'created_at' => $payment->created_at
            ];
        }

        // Sort by creation date
        usort($activities, function ($a, $b) {
            return $b['created_at']->timestamp - $a['created_at']->timestamp;
        });

        return array_slice($activities, 0, 5);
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
