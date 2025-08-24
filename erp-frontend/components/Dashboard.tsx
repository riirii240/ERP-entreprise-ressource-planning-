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
} from "lucide-react";
import ExportButtons from "./ExportButtons";
import { authFetch } from "@/lib/api";

interface DashboardData {
  products: number;
  clients: number;
  invoices: number;
  payments: number;
  revenue: number;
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
    revenue: 0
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
        setData({
          products: parseInt(metrics.totals.total_products) || 0,
          clients: parseInt(metrics.totals.total_clients) || 0,
          invoices: parseInt(metrics.totals.total_invoices) || 0,
          payments: parseInt(metrics.totals.total_payments) || 0,
          revenue: parseFloat(metrics.totals.total_revenue) || 0,
        });
      } else {
        // Afficher les détails de l'erreur
        const errorText = await response.text();
        console.error(`API Error ${response.status}: ${response.url}`, errorText);
        
        // Fallback en cas d'erreur API
        setData({
          products: 0,
          clients: 0,
          invoices: 0,
          payments: 0,
          revenue: 0,
        });
      }
    } catch (error) {
      console.error("Erreur lors du chargement des données:", error);
      // Fallback en cas d'erreur
      setData({
        products: 0,
        clients: 0,
        invoices: 0,
        payments: 0,
        revenue: 0,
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
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
            Tableau de bord
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Gérez votre entreprise depuis un seul endroit
          </p>
        </div>
        <div className="flex space-x-3">
          <ExportButtons 
            data={[
              {
                "Produits": data.products,
                "Clients": data.clients,
                "Factures": data.invoices,
                "Paiements": data.payments,
                "Chiffre d'affaires": `${data.revenue} €`
              }
            ]}
            filename="dashboard-metrics"
            className="mr-2"
          />
          <Button
            onClick={handleRefresh}
            disabled={refreshing}
            className="hover:bg-gray-50 dark:hover:bg-gray-800 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700"
          >
            <RefreshCw className={`mr-2 h-4 w-4 ${refreshing ? "animate-spin" : ""}`} />
            Actualiser
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        <Card className="bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-900 dark:text-white">Produits</CardTitle>
            <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
              <Package className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900 dark:text-white">{data.products}</div>
            <div className="flex items-center mt-2">
              <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
              <p className="text-xs text-green-600 dark:text-green-400">+12% ce mois</p>
            </div>
            <Progress value={75} className="mt-3 h-2" />
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-900 dark:text-white">Clients</CardTitle>
            <div className="p-2 bg-green-100 dark:bg-green-900/20 rounded-lg">
              <Users className="h-4 w-4 text-green-600 dark:text-green-400" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900 dark:text-white">{data.clients}</div>
            <div className="flex items-center mt-2">
              <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
              <p className="text-xs text-green-600 dark:text-green-400">+8% ce mois</p>
            </div>
            <Progress value={60} className="mt-3 h-2" />
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-900 dark:text-white">Factures</CardTitle>
            <div className="p-2 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
              <FileText className="h-4 w-4 text-purple-600 dark:text-purple-400" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900 dark:text-white">{data.invoices}</div>
            <div className="flex items-center mt-2">
              <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
              <p className="text-xs text-green-600 dark:text-green-400">+15% ce mois</p>
            </div>
            <Progress value={85} className="mt-3 h-2" />
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-900 dark:text-white">Paiements</CardTitle>
            <div className="p-2 bg-indigo-100 dark:bg-indigo-900/20 rounded-lg">
              <CreditCard className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900 dark:text-white">{data.payments}</div>
            <div className="flex items-center mt-2">
              <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
              <p className="text-xs text-green-600 dark:text-green-400">+18% ce mois</p>
            </div>
            <Progress value={78} className="mt-3 h-2" />
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-900 dark:text-white">Chiffre d'affaires</CardTitle>
            <div className="p-2 bg-orange-100 dark:bg-orange-900/20 rounded-lg">
              <DollarSign className="h-4 w-4 text-orange-600 dark:text-orange-400" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900 dark:text-white">
              {typeof data.revenue === 'number' ? data.revenue.toLocaleString("fr-FR") : '0'} €
            </div>
            <div className="flex items-center mt-2">
              <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
              <p className="text-xs text-green-600 dark:text-green-400">+23% ce mois</p>
            </div>
            <Progress value={92} className="mt-3 h-2" />
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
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
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center text-gray-900 dark:text-white">
                  <TrendingUp className="mr-2 h-5 w-5 text-blue-600" />
                  Ventes et factures par mois
                </CardTitle>
                <CardDescription>Évolution des ventes mensuelles</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px] flex items-center justify-center">
                  <div className="text-center text-gray-500">
                    <TrendingUp className="h-16 w-16 mx-auto mb-4 text-blue-200" />
                    <p>Graphique des ventes</p>
                    <p className="text-sm">Données disponibles : {salesData.length} mois</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center text-gray-900 dark:text-white">
                  <DollarSign className="mr-2 h-5 w-5 text-green-600" />
                  Évolution de la rentabilité
                </CardTitle>
                <CardDescription>Profits mensuels</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px] flex items-center justify-center">
                  <div className="text-center text-gray-500">
                    <DollarSign className="h-16 w-16 mx-auto mb-4 text-green-200" />
                    <p>Graphique des profits</p>
                    <p className="text-sm">Données disponibles : {salesData.length} mois</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="stock" className="space-y-6">
          <Card className="bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center text-gray-900 dark:text-white">
                <Package className="mr-2 h-5 w-5 text-purple-600" />
                Niveaux de stock
              </CardTitle>
              <CardDescription>État des stocks par produit</CardDescription>
            </CardHeader>
            <CardContent>
              <StockLevels />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="categories" className="space-y-6">
          <Card className="bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center text-gray-900 dark:text-white">
                <ShoppingCart className="mr-2 h-5 w-5 text-indigo-600" />
                Répartition par catégories
              </CardTitle>
              <CardDescription>Distribution des produits par catégorie</CardDescription>
            </CardHeader>
            <CardContent>
              <CategoryDistribution />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="trends" className="space-y-6">
          <Card className="bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center text-gray-900 dark:text-white">
                <TrendingUp className="mr-2 h-5 w-5 text-blue-600" />
                Tendances générales
              </CardTitle>
              <CardDescription>Analyse comparative des métriques clés</CardDescription>
            </CardHeader>
            <CardContent>
              <TrendsAnalysis />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Dernière activité Section */}
      <Card className="bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700 shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center text-gray-900 dark:text-white">
            <Calendar className="mr-2 h-5 w-5 text-purple-600" />
            Dernière activité
          </CardTitle>
          <CardDescription>Activités récentes du système</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-start space-x-3 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
              <div className="w-2 h-2 rounded-full mt-2 bg-green-500" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 dark:text-white">Nouvelle vente - Commande #1234</p>
                <div className="flex items-center justify-between mt-1">
                  <p className="text-xs text-gray-500">Il y a 5 min</p>
                  <Badge className="text-xs">€299.99</Badge>
                </div>
              </div>
            </div>

            <div className="flex items-start space-x-3 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
              <div className="w-2 h-2 rounded-full mt-2 bg-blue-500" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 dark:text-white">Nouveau client inscrit - Marie Dubois</p>
                <div className="flex items-center justify-between mt-1">
                  <p className="text-xs text-gray-500">Il y a 12 min</p>
                </div>
              </div>
            </div>

            <div className="flex items-start space-x-3 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
              <div className="w-2 h-2 rounded-full mt-2 bg-yellow-500" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 dark:text-white">Stock faible - Produit XYZ</p>
                <div className="flex items-center justify-between mt-1">
                  <p className="text-xs text-gray-500">Il y a 1h</p>
                </div>
              </div>
            </div>

            <div className="flex items-start space-x-3 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
              <div className="w-2 h-2 rounded-full mt-2 bg-purple-500" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 dark:text-white">Paiement reçu - Facture #5678</p>
                <div className="flex items-center justify-between mt-1">
                  <p className="text-xs text-gray-500">Il y a 2h</p>
                  <Badge className="text-xs">€1,250.00</Badge>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions Section - Bottom */}
      <Card className="bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700 shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center text-gray-900 dark:text-white">
            <AlertTriangle className="mr-2 h-5 w-5 text-orange-600" />
            Actions rapides
          </CardTitle>
          <CardDescription>Raccourcis vers les tâches importantes</CardDescription>
        </CardHeader>
        <CardContent>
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
    </div>
  );
}