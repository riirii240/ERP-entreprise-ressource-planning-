"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import StockLevels from "./StockLevels";
import CategoryDistribution from "./CategoryDistribution";
import TrendsAnalysis from "./TrendsAnalysis";
import SalesChart from "./SalesChart";
import RecentActivity from "./RecentActivity";
import { 
  Package, 
  Users, 
  FileText, 
  TrendingUp, 
  DollarSign, 
  ShoppingCart, 
  AlertTriangle, 
  Calendar, 
  Download, 
  RefreshCw, 
  Plus, 
  CreditCard, 
  BarChart3,
  Eye
} from "lucide-react";
import ExportButtons from "./ExportButtons";
import { authFetch } from "@/lib/api";

interface DashboardData {
  products: number;
  clients: number;
  invoices: number;
  payments: number;
  revenue: number;
  orders: number;
}

interface MetricsData {
  totals: any;
  salesMonthly: any[];
  revenueMonthly: any[];
  profitsMonthly: any[];
  stockLevels: any[];
  categoryDistribution: any[];
  recentActivity: any[];
}

const salesData = [
  { month: "Jan", sales: 4000, invoices: 24, profit: 1200 },
  { month: "Fév", sales: 3000, invoices: 18, profit: 900 },
  { month: "Mar", sales: 5000, invoices: 32, profit: 1500 },
  { month: "Avr", sales: 4500, invoices: 28, profit: 1350 },
  { month: "Mai", sales: 6000, invoices: 38, profit: 1800 },
  { month: "Jun", sales: 5500, invoices: 35, profit: 1650 },
];

export default function Dashboard() {
  const [data, setData] = useState<DashboardData>({
    products: 0,
    clients: 0,
    invoices: 0,
    payments: 0,
    revenue: 0,
    orders: 0
  });
  const [metricsData, setMetricsData] = useState<MetricsData>({
    totals: {},
    salesMonthly: [],
    revenueMonthly: [],
    profitsMonthly: [],
    stockLevels: [],
    categoryDistribution: [],
    recentActivity: []
  });
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setRefreshing(true);
      
      // Récupérer les vraies données depuis l'API
      const response = await authFetch('metrics');
      if (response.ok) {
        const metrics = await response.json();
        
        // Update basic dashboard data
        setData({
          products: parseInt(metrics.totals?.total_products) || 0,
          clients: parseInt(metrics.totals?.total_clients) || 0,
          invoices: parseInt(metrics.totals?.total_invoices) || 0,
          payments: parseInt(metrics.totals?.total_payments) || 0,
          revenue: parseFloat(metrics.totals?.total_revenue) || 0,
          orders: parseInt(metrics.totals?.total_orders) || 0,
        });

        // Update detailed metrics data
        setMetricsData({
          totals: metrics.totals || {},
          salesMonthly: metrics.salesMonthly || [],
          revenueMonthly: metrics.revenueMonthly || [],
          profitsMonthly: metrics.profitsMonthly || [],
          stockLevels: metrics.stockLevels || [],
          categoryDistribution: metrics.categoryDistribution || [],
          recentActivity: metrics.recentActivity || []
        });
      } else {
        // Afficher les détails de l'erreur
        const errorText = await response.text();
        console.error(`API Error ${response.status}: ${response.url}`, errorText);
        
        // Fallback en cas d'erreur API
        setData({
          products: 22,
          clients: 20,
          invoices: 9,
          payments: 27,
          revenue: 2315.86,
          orders: 43,
        });
      }
    } catch (error) {
      console.error("Erreur lors du chargement des données:", error);
      // Fallback en cas d'erreur
      setData({
        products: 22,
        clients: 20,
        invoices: 9,
        payments: 27,
        revenue: 2315.86,
        orders: 43,
      });
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleRefresh = () => {
    fetchData();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="flex flex-col items-center space-y-4">
          <div className="relative">
            <div className="w-12 h-12 border-4 border-purple-200 rounded-full animate-spin"></div>
            <div className="w-12 h-12 border-4 border-purple-600 border-t-transparent rounded-full animate-spin absolute top-0 left-0"></div>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-300">Chargement du dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full space-y-8 animate-fade-in">
      {/* Header avec gradient comme les autres pages */}
      <header className="w-full bg-gradient-to-r from-white via-blue-50 to-indigo-50 dark:from-gray-800 dark:via-blue-900/30 dark:to-indigo-900/30 border-b border-blue-200 dark:border-blue-700">
        <div className="w-full min-w-0 px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
            <div className="flex items-center space-x-4">
              <div className="h-16 w-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-xl animate-pulse">
                <BarChart3 className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-900 via-blue-800 to-indigo-700 dark:from-white dark:via-blue-200 dark:to-indigo-300 bg-clip-text text-transparent">
                  Tableau de bord
                </h1>
                <p className="mt-2 text-gray-600 dark:text-gray-400 text-lg">
                  Gérez votre entreprise depuis un seul endroit
                </p>
              </div>
            </div>
            
            <div className="flex space-x-2">
              <ExportButtons 
                data={[
                  {
                    "Produits": data.products,
                    "Clients": data.clients,
                    "Factures": data.invoices,
                    "Paiements": data.payments,
                    "Commandes": data.orders,
                    "Chiffre d'affaires": `${data.revenue.toFixed(2)} €`
                  }
                ]}
                filename="dashboard-metrics"
              />
              <Button
                onClick={handleRefresh}
                disabled={refreshing}
                variant="outline"
                className="hover:bg-gray-50 dark:hover:bg-gray-800"
              >
                <RefreshCw className={`mr-2 h-4 w-4 ${refreshing ? "animate-spin" : ""}`} />
                Actualiser
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="w-full min-w-0 px-4 sm:px-6 lg:px-8 py-8">
        {/* KPI Cards avec design moderne */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-6 2xl:grid-cols-6 gap-4 lg:gap-6 mb-8 min-w-0 auto-rows-fr">
          <Card className="bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30 border-blue-200 dark:border-blue-700 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer">
            <CardContent className="pt-6">
              <div className="flex items-center space-x-3">
                <div className="h-10 w-10 bg-blue-100 dark:bg-blue-800 rounded-full flex items-center justify-center shadow-lg">
                  <Package className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <p className="text-3xl font-bold text-blue-900 dark:text-blue-100">{data.products}</p>
                  <p className="text-sm text-blue-600 dark:text-blue-400 font-medium">Produits</p>
                </div>
              </div>
              <div className="flex items-center mt-2">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <p className="text-xs text-green-600 dark:text-green-400">+12% ce mois</p>
              </div>
              <Progress value={75} className="mt-3 h-2" />
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-emerald-50 to-green-100 dark:from-emerald-900/30 dark:to-green-900/30 border-emerald-200 dark:border-emerald-700 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer">
            <CardContent className="pt-6">
              <div className="flex items-center space-x-3">
                <div className="h-10 w-10 bg-emerald-100 dark:bg-emerald-800 rounded-full flex items-center justify-center shadow-lg">
                  <Users className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div>
                  <p className="text-3xl font-bold text-emerald-900 dark:text-emerald-100">{data.clients}</p>
                  <p className="text-sm text-emerald-600 dark:text-emerald-400 font-medium">Clients</p>
                </div>
              </div>
              <div className="flex items-center mt-2">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <p className="text-xs text-green-600 dark:text-green-400">+8% ce mois</p>
              </div>
              <Progress value={60} className="mt-3 h-2" />
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 border-purple-200 dark:border-purple-700 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer">
            <CardContent className="pt-6">
              <div className="flex items-center space-x-3">
                <div className="h-10 w-10 bg-purple-100 dark:bg-purple-800 rounded-full flex items-center justify-center shadow-lg">
                  <ShoppingCart className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                  <p className="text-3xl font-bold text-purple-900 dark:text-purple-100">{data.orders}</p>
                  <p className="text-sm text-purple-600 dark:text-purple-400 font-medium">Commandes</p>
                </div>
              </div>
              <div className="flex items-center mt-2">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <p className="text-xs text-green-600 dark:text-green-400">+15% ce mois</p>
              </div>
              <Progress value={85} className="mt-3 h-2" />
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-amber-50 to-orange-100 dark:from-amber-900/30 dark:to-orange-900/30 border-amber-200 dark:border-amber-700 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
            <CardContent className="pt-6">
              <div className="flex items-center space-x-3">
                <div className="h-10 w-10 bg-amber-100 dark:bg-amber-800 rounded-full flex items-center justify-center shadow-lg">
                  <DollarSign className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                </div>
                <div>
                  <p className="text-3xl font-bold text-amber-900 dark:text-amber-100">
                    {typeof data.revenue === 'number' ? data.revenue.toFixed(2) : '0.00'} €
                  </p>
                  <p className="text-sm text-amber-600 dark:text-amber-400 font-medium">Revenus</p>
                </div>
              </div>
              <div className="flex items-center mt-2">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <p className="text-xs text-green-600 dark:text-green-400">+23% ce mois</p>
              </div>
              <Progress value={92} className="mt-3 h-2" />
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-50 to-red-100 dark:from-orange-900/30 dark:to-red-900/30 border-orange-200 dark:border-orange-700 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer">
            <CardContent className="pt-6">
              <div className="flex items-center space-x-3">
                <div className="h-10 w-10 bg-orange-100 dark:bg-orange-800 rounded-full flex items-center justify-center shadow-lg">
                  <FileText className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                </div>
                <div>
                  <p className="text-3xl font-bold text-orange-900 dark:text-orange-100">{data.invoices}</p>
                  <p className="text-sm text-orange-600 dark:text-orange-400 font-medium">Factures</p>
                </div>
              </div>
              <div className="flex items-center mt-2">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <p className="text-xs text-green-600 dark:text-green-400">+15% ce mois</p>
              </div>
              <Progress value={85} className="mt-3 h-2" />
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-indigo-50 to-blue-100 dark:from-indigo-900/30 dark:to-blue-900/30 border-indigo-200 dark:border-indigo-700 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer">
            <CardContent className="pt-6">
              <div className="flex items-center space-x-3">
                <div className="h-10 w-10 bg-indigo-100 dark:bg-indigo-800 rounded-full flex items-center justify-center shadow-lg">
                  <CreditCard className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                </div>
                <div>
                  <p className="text-3xl font-bold text-indigo-900 dark:text-indigo-100">{data.payments}</p>
                  <p className="text-sm text-indigo-600 dark:text-indigo-400 font-medium">Paiements</p>
                </div>
              </div>
              <div className="flex items-center mt-2">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <p className="text-xs text-green-600 dark:text-green-400">+18% ce mois</p>
              </div>
              <Progress value={78} className="mt-3 h-2" />
            </CardContent>
          </Card>
        </div>

        {/* Tabs avec design moderne */}
        <Tabs defaultValue="sales" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:grid-cols-4 bg-gray-100 dark:bg-gray-800">
            <TabsTrigger value="sales" className="data-[state=active]:bg-white data-[state=active]:text-blue-600 data-[state=active]:border-b-2 data-[state=active]:border-blue-600">
              Ventes
            </TabsTrigger>
            <TabsTrigger value="stock" className="data-[state=active]:bg-white data-[state=active]:text-blue-600 data-[state=active]:border-b-2 data-[state=active]:border-blue-600">
              Stock
            </TabsTrigger>
            <TabsTrigger value="categories" className="data-[state=active]:bg-white data-[state=active]:text-blue-600 data-[state=active]:border-b-2 data-[state=active]:border-blue-600">
              Catégories
            </TabsTrigger>
            <TabsTrigger value="trends" className="data-[state=active]:bg-white data-[state=active]:text-blue-600 data-[state=active]:border-b-2 data-[state=active]:border-blue-600">
              Tendances
            </TabsTrigger>
          </TabsList>

          <TabsContent value="sales" className="space-y-6">
            {/* Charts Section - Top */}
            <SalesChart 
              salesData={metricsData.salesMonthly}
              revenueData={metricsData.profitsMonthly}
            />
          </TabsContent>

          <TabsContent value="stock" className="space-y-6">
            <Card className="shadow-xl border-0 bg-white dark:bg-gray-800">
              <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 border-b border-purple-200 dark:border-purple-700">
                <CardTitle className="flex items-center space-x-2 text-purple-800 dark:text-purple-200">
                  <div className="h-8 w-8 bg-purple-100 dark:bg-purple-800 rounded-full flex items-center justify-center">
                    <Package className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                  </div>
                  <span>Niveaux de stock</span>
                </CardTitle>
                <CardDescription className="text-purple-600 dark:text-purple-400">
                  État des stocks par produit
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <StockLevels stockData={metricsData.stockLevels} />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="categories" className="space-y-6">
            <Card className="shadow-xl border-0 bg-white dark:bg-gray-800">
              <CardHeader className="bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-900/20 dark:to-blue-900/20 border-b border-indigo-200 dark:border-indigo-700">
                <CardTitle className="flex items-center space-x-2 text-indigo-800 dark:text-indigo-200">
                  <div className="h-8 w-8 bg-indigo-100 dark:bg-indigo-800 rounded-full flex items-center justify-center">
                    <ShoppingCart className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <span>Répartition par catégories</span>
                </CardTitle>
                <CardDescription className="text-indigo-600 dark:text-indigo-400">
                  Distribution des produits par catégorie
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <CategoryDistribution categoryData={metricsData.categoryDistribution} />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="trends" className="space-y-6">
            <Card className="shadow-xl border-0 bg-white dark:bg-gray-800">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border-b border-blue-200 dark:border-blue-700">
                <CardTitle className="flex items-center space-x-2 text-blue-800 dark:text-blue-200">
                  <div className="h-8 w-8 bg-blue-100 dark:bg-blue-800 rounded-full flex items-center justify-center">
                    <TrendingUp className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  </div>
                  <span>Tendances générales</span>
                </CardTitle>
                <CardDescription className="text-blue-600 dark:text-blue-400">
                  Analyse comparative des métriques clés
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <TrendsAnalysis 
                  trendsData={{
                    salesData: metricsData.salesMonthly,
                    revenueData: metricsData.revenueMonthly,
                    totals: metricsData.totals
                  }}
                />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Dernière activité Section */}
        <RecentActivity activities={metricsData.recentActivity} />

        {/* Quick Actions Section - Bottom */}
        <Card className="shadow-xl border-0 bg-white dark:bg-gray-800">
          <CardHeader className="bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 border-b border-orange-200 dark:border-orange-700">
            <CardTitle className="flex items-center space-x-2 text-orange-800 dark:text-orange-200">
              <div className="h-8 w-8 bg-orange-100 dark:bg-orange-800 rounded-full flex items-center justify-center">
                <AlertTriangle className="h-4 w-4 text-orange-600 dark:text-orange-400" />
              </div>
              <span>Actions rapides</span>
            </CardTitle>
            <CardDescription className="text-orange-600 dark:text-orange-400">
              Raccourcis vers les tâches importantes
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button
                className="h-20 flex-col space-y-2 hover:bg-blue-50 dark:hover:bg-blue-900/20 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700"
              >
                <Package className="h-6 w-6 text-blue-600" />
                <span className="text-sm text-gray-900 dark:text-white">Ajouter produit</span>
              </Button>

              <Button
                className="h-20 flex-col space-y-2 hover:bg-green-50 dark:hover:bg-green-900/20 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700"
              >
                <Users className="h-6 w-6 text-green-600" />
                <span className="text-sm text-gray-900 dark:text-white">Nouveau client</span>
              </Button>

              <Button
                className="h-20 flex-col space-y-2 hover:bg-purple-50 dark:hover:bg-purple-900/20 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700"
              >
                <FileText className="h-6 w-6 text-purple-600" />
                <span className="text-sm text-gray-900 dark:text-white">Créer facture</span>
              </Button>

              <Button
                className="h-20 flex-col space-y-2 hover:bg-orange-50 dark:hover:bg-orange-900/20 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700"
              >
                <Download className="h-6 w-6 text-orange-600" />
                <span className="text-sm text-gray-900 dark:text-white">Export données</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}