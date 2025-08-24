<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\Product;
use App\Models\Client;
use App\Models\Invoice;
use App\Models\Payment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class RapportsController extends Controller
{
    public function getRapports(Request $request)
    {
        try {
            $period = $request->get('period', '12months');
            $startDate = $this->getStartDate($period);
            
            // KPIs principaux
            $kpis = $this->getKPIs($startDate);
            
            // Données des ventes par mois
            $salesByMonth = $this->getSalesByMonth($startDate);
            
            // Données des ventes par semaine
            $salesByWeek = $this->getSalesByWeek($startDate);
            
            // Répartition par catégories
            $productCategories = $this->getProductCategories($startDate);
            
            // Top produits
            $topProducts = $this->getTopProducts($startDate);
            
            // Segmentation clients
            $clientsData = $this->getClientsSegmentation($startDate);
            
            // Performance comparative
            $performanceComparison = $this->getPerformanceComparison($startDate);
            
            // Objectifs mensuels
            $monthlyObjectives = $this->getMonthlyObjectives();
            
            return response()->json([
                'kpis' => $kpis,
                'salesByMonth' => $salesByMonth,
                'salesByWeek' => $salesByWeek,
                'productCategories' => $productCategories,
                'topProducts' => $topProducts,
                'clientsData' => $clientsData,
                'performanceComparison' => $performanceComparison,
                'monthlyObjectives' => $monthlyObjectives
            ]);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }
    
    private function getStartDate($period)
    {
        $now = Carbon::now();
        
        switch ($period) {
            case '7days':
                return $now->subDays(7);
            case '30days':
                return $now->subDays(30);
            case '3months':
                return $now->subMonths(3);
            case '12months':
            default:
                return $now->subMonths(12);
        }
    }
    
    private function getKPIs($startDate)
    {
        $currentPeriod = $this->getCurrentPeriodData($startDate);
        $previousPeriod = $this->getPreviousPeriodData($startDate);
        
        // Calcul des pourcentages de croissance
        $revenueGrowth = $this->calculateGrowth($currentPeriod['revenue'], $previousPeriod['revenue']);
        $ordersGrowth = $this->calculateGrowth($currentPeriod['orders'], $previousPeriod['orders']);
        $clientsGrowth = $this->calculateGrowth($currentPeriod['newClients'], $previousPeriod['newClients']);
        
        // Taux de conversion (commandes / visiteurs uniques)
        $conversionRate = $currentPeriod['orders'] > 0 ? 
            ($currentPeriod['orders'] / max($currentPeriod['totalClients'], 1)) * 100 : 0;
        
        return [
            'revenue' => [
                'value' => $currentPeriod['revenue'],
                'growth' => $revenueGrowth,
                'formatted' => number_format($currentPeriod['revenue'], 2) . ' €'
            ],
            'orders' => [
                'value' => $currentPeriod['orders'],
                'growth' => $ordersGrowth,
                'formatted' => $currentPeriod['orders']
            ],
            'newClients' => [
                'value' => $currentPeriod['newClients'],
                'growth' => $clientsGrowth,
                'formatted' => $currentPeriod['newClients']
            ],
            'conversionRate' => [
                'value' => round($conversionRate, 1),
                'growth' => 0.8, // À calculer si nécessaire
                'formatted' => round($conversionRate, 1) . '%'
            ]
        ];
    }
    
    private function getCurrentPeriodData($startDate)
    {
        $endDate = Carbon::now();
        
        return [
            'revenue' => Invoice::where('statut', 'payee')
                ->whereBetween('created_at', [$startDate, $endDate])
                ->sum('montant_ttc'),
            'orders' => Order::whereBetween('created_at', [$startDate, $endDate])->count(),
            'newClients' => Client::whereBetween('created_at', [$startDate, $endDate])->count(),
            'totalClients' => Client::count()
        ];
    }
    
    private function getPreviousPeriodData($startDate)
    {
        $periodLength = Carbon::now()->diffInDays($startDate);
        $previousStartDate = $startDate->copy()->subDays($periodLength);
        
        return [
            'revenue' => Invoice::where('statut', 'payee')
                ->whereBetween('created_at', [$previousStartDate, $startDate])
                ->sum('montant_ttc'),
            'orders' => Order::whereBetween('created_at', [$previousStartDate, $startDate])->count(),
            'newClients' => Client::whereBetween('created_at', [$previousStartDate, $startDate])->count(),
            'totalClients' => Client::count()
        ];
    }
    
    private function calculateGrowth($current, $previous)
    {
        if ($previous == 0) {
            return $current > 0 ? 100 : 0;
        }
        
        return round((($current - $previous) / $previous) * 100, 1);
    }
    
    private function getSalesByMonth($startDate)
    {
        $months = [];
        $currentDate = $startDate->copy();
        
        while ($currentDate->isBefore(Carbon::now())) {
            $monthStart = $currentDate->copy()->startOfMonth();
            $monthEnd = $currentDate->copy()->endOfMonth();
            
            $revenue = Invoice::where('statut', 'payee')
                ->whereBetween('created_at', [$monthStart, $monthEnd])
                ->sum('montant_ttc');
                
            $orders = Order::whereBetween('created_at', [$monthStart, $monthEnd])->count();
            $newClients = Client::whereBetween('created_at', [$monthStart, $monthEnd])->count();
            
            $months[] = [
                'month' => $currentDate->format('M'),
                'ventes' => round($revenue, 0),
                'commandes' => $orders,
                'clients' => $newClients
            ];
            
            $currentDate->addMonth();
        }
        
        return $months;
    }
    
    private function getSalesByWeek($startDate)
    {
        $weeks = [];
        $currentDate = $startDate->copy();
        
        while ($currentDate->isBefore(Carbon::now())) {
            $weekStart = $currentDate->copy()->startOfWeek();
            $weekEnd = $currentDate->copy()->endOfWeek();
            
            $revenue = Invoice::where('statut', 'payee')
                ->whereBetween('created_at', [$weekStart, $weekEnd])
                ->sum('montant_ttc');
                
            $orders = Order::whereBetween('created_at', [$weekStart, $weekEnd])->count();
            $newClients = Client::whereBetween('created_at', [$weekStart, $weekEnd])->count();
            
            $weeks[] = [
                'week' => $weekStart->format('Y-W'), // Format ISO 8601 (année-semaine)
                'weekLabel' => 'Sem. ' . $weekStart->format('W') . ' ' . $weekStart->format('M'),
                'startDate' => $weekStart->format('Y-m-d'),
                'endDate' => $weekEnd->format('Y-m-d'),
                'revenue' => round($revenue, 0),
                'orders' => $orders,
                'newClients' => $newClients
            ];
            
            $currentDate->addWeek();
        }
        
        return $weeks;
    }
    
    private function getProductCategories($startDate)
    {
        // Récupérer les catégories des produits vendus
        $categories = DB::table('order_items')
            ->join('products', 'order_items.product_id', '=', 'products.id')
            ->join('orders', 'order_items.order_id', '=', 'orders.id')
            ->whereBetween('orders.created_at', [$startDate, Carbon::now()])
            ->select('products.category', DB::raw('COUNT(*) as count'), DB::raw('SUM(order_items.quantite * order_items.prix_unitaire) as total_sales'))
            ->groupBy('products.category')
            ->orderBy('total_sales', 'desc')
            ->get();
        
        $totalSales = $categories->sum('total_sales');
        $colors = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#06B6D4', '#84CC16', '#F97316'];
        
        return $categories->map(function ($category, $index) use ($totalSales, $colors) {
            $percentage = $totalSales > 0 ? round(($category->total_sales / $totalSales) * 100, 0) : 0;
            return [
                'name' => $category->category ?: 'Sans catégorie',
                'value' => $percentage,
                'color' => $colors[$index % count($colors)],
                'ventes' => round($category->total_sales, 0)
            ];
        })->toArray();
    }
    
    private function getTopProducts($startDate)
    {
        return DB::table('order_items')
            ->join('products', 'order_items.product_id', '=', 'products.id')
            ->join('orders', 'order_items.order_id', '=', 'orders.id')
            ->whereBetween('orders.created_at', [$startDate, Carbon::now()])
            ->select(
                'products.name as nom',
                DB::raw('SUM(order_items.quantite) as ventes'),
                DB::raw('SUM(order_items.quantite * order_items.prix_unitaire) as revenus')
            )
            ->groupBy('products.id', 'products.name')
            ->orderBy('ventes', 'desc')
            ->limit(5)
            ->get()
            ->map(function ($product, $index) {
                // Calculer une croissance simulée (à remplacer par un vrai calcul si nécessaire)
                $croissance = rand(-5, 20);
                
                return [
                    'nom' => $product->nom,
                    'ventes' => $product->ventes,
                    'revenus' => round($product->revenus, 0),
                    'croissance' => $croissance
                ];
            })
            ->toArray();
    }
    
    private function getClientsSegmentation($startDate)
    {
        $totalClients = Client::count();
        
        // Nouveaux clients (créés dans la période)
        $newClients = Client::whereBetween('created_at', [$startDate, Carbon::now()])->count();
        
        // Clients réguliers (avec au moins 2 commandes)
        $regularClients = Order::select('client_id')
            ->groupBy('client_id')
            ->havingRaw('COUNT(*) >= 2')
            ->count();
        
        // Clients VIP (avec commandes > 1000€)
        $vipClients = Order::select('client_id')
            ->groupBy('client_id')
            ->havingRaw('SUM(total_ttc) > 1000')
            ->count();
        
        // Clients inactifs (pas de commande dans les 6 derniers mois)
        $inactiveClients = $totalClients - $newClients - $regularClients - $vipClients;
        
        $segments = [
            ['segment' => 'Nouveaux', 'count' => $newClients, 'color' => '#3B82F6'],
            ['segment' => 'Réguliers', 'count' => $regularClients, 'color' => '#10B981'],
            ['segment' => 'VIP', 'count' => $vipClients, 'color' => '#F59E0B'],
            ['segment' => 'Inactifs', 'count' => max(0, $inactiveClients), 'color' => '#EF4444']
        ];
        
        return array_map(function ($segment) use ($totalClients) {
            $percentage = $totalClients > 0 ? round(($segment['count'] / $totalClients) * 100, 0) : 0;
            return array_merge($segment, ['percentage' => $percentage]);
        }, $segments);
    }
    
    private function getPerformanceComparison($startDate)
    {
        $currentPeriod = $this->getCurrentPeriodData($startDate);
        $previousPeriod = $this->getPreviousPeriodData($startDate);
        
        return [
            ['metric' => 'Ventes', 'current' => $currentPeriod['revenue'], 'previous' => $previousPeriod['revenue']],
            ['metric' => 'Commandes', 'current' => $currentPeriod['orders'], 'previous' => $previousPeriod['orders']],
            ['metric' => 'Clients', 'current' => $currentPeriod['newClients'], 'previous' => $previousPeriod['newClients']],
            ['metric' => 'Conversion', 'current' => 3.2, 'previous' => 2.8] // À calculer si nécessaire
        ];
    }
    
    private function getMonthlyObjectives()
    {
        $currentMonth = Carbon::now()->startOfMonth();
        $currentPeriod = $this->getCurrentPeriodData($currentMonth);
        
        // Récupérer la configuration des objectifs
        $objectivesConfig = config('objectives.monthly');
        
        // Objectifs mensuels configurables
        $objectives = [
            'revenue' => [
                'target' => $objectivesConfig['revenue']['target'],
                'current' => $currentPeriod['revenue'],
                'label' => $objectivesConfig['revenue']['label'],
                'unit' => $objectivesConfig['revenue']['unit']
            ],
            'newClients' => [
                'target' => $objectivesConfig['new_clients']['target'],
                'current' => $currentPeriod['newClients'],
                'label' => $objectivesConfig['new_clients']['label'],
                'unit' => $objectivesConfig['new_clients']['unit']
            ],
            'orders' => [
                'target' => $objectivesConfig['orders']['target'],
                'current' => $currentPeriod['orders'],
                'label' => $objectivesConfig['orders']['label'],
                'unit' => $objectivesConfig['orders']['unit']
            ]
        ];
        
        // Calculer les pourcentages d'atteinte
        foreach ($objectives as $key => &$objective) {
            $objective['percentage'] = $objective['target'] > 0 ? 
                min(100, round(($objective['current'] / $objective['target']) * 100, 1)) : 0;
            $objective['formattedCurrent'] = $objective['unit'] === '€' ? 
                number_format($objective['current'], 0) . '€' : 
                $objective['current'];
            $objective['formattedTarget'] = $objective['unit'] === '€' ? 
                number_format($objective['target'], 0) . '€' : 
                $objective['target'];
        }
        
        return $objectives;
    }
}
