"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { TrendingUp, TrendingDown, Minus, Users, ShoppingCart, DollarSign, Star } from "lucide-react";

interface TrendsData {
  salesData: any[];
  revenueData: any[];
  totals: any;
}

interface TrendsAnalysisProps {
  trendsData?: TrendsData;
}

export default function TrendsAnalysis({ trendsData }: TrendsAnalysisProps) {
  const getTrendIcon = (value: number) => {
    if (value > 0) return <TrendingUp className="h-4 w-4 text-green-500" />;
    if (value < 0) return <TrendingDown className="h-4 w-4 text-red-500" />;
    return <Minus className="h-4 w-4 text-gray-500" />;
  };

  const getTrendColor = (value: number) => {
    if (value > 0) return 'text-green-600';
    if (value < 0) return 'text-red-600';
    return 'text-gray-600';
  };

  const getTrendLabel = (value: number) => {
    if (value > 0) return `+${value.toFixed(1)}%`;
    if (value < 0) return `${value.toFixed(1)}%`;
    return '0%';
  };

  // Calculate trends based on available data
  const calculateTrends = () => {
    if (!trendsData) return {};

    const { salesData, revenueData } = trendsData;
    
    // Calculate sales trend (last 2 months comparison)
    let salesTrend = 0;
    if (salesData && salesData.length >= 2) {
      const currentMonth = salesData[salesData.length - 1]?.total_sales || 0;
      const previousMonth = salesData[salesData.length - 2]?.total_sales || 0;
      if (previousMonth > 0) {
        salesTrend = ((currentMonth - previousMonth) / previousMonth) * 100;
      }
    }

    // Calculate revenue trend
    let revenueTrend = 0;
    if (revenueData && revenueData.length >= 2) {
      const currentMonth = revenueData[revenueData.length - 1]?.revenue || 0;
      const previousMonth = revenueData[revenueData.length - 2]?.revenue || 0;
      if (previousMonth > 0) {
        revenueTrend = ((currentMonth - previousMonth) / previousMonth) * 100;
      }
    }

    // Calculate client growth trend (mock data for now)
    const clientGrowthTrend = 12.5;

    // Calculate conversion rate (mock data for now)
    const conversionRate = 4.2;

    return {
      salesTrend,
      revenueTrend,
      clientGrowthTrend,
      conversionRate
    };
  };

  const trends = calculateTrends();

  // Prepare chart data
  const chartData = trendsData?.salesData?.map(item => ({
    month: new Date(item.month + '-01').toLocaleDateString('fr-FR', { month: 'short' }),
    sales: item.total_sales,
    orders: item.orders_count
  })) || [];

  if (!trendsData) {
    return (
      <div className="text-center text-gray-500 py-8">
        <TrendingUp className="h-12 w-12 mx-auto mb-4 text-gray-300" />
        <p>Aucune donnée de tendances disponible</p>
        <p className="text-sm">Les tendances apparaîtront une fois que vous aurez des données</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Trends Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-600 dark:text-blue-400">Ventes mensuelles</p>
                <p className="text-2xl font-bold text-blue-900 dark:text-blue-100">
                  {getTrendLabel(trends.salesTrend || 0)}
                </p>
              </div>
              {getTrendIcon(trends.salesTrend || 0)}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-emerald-100 dark:from-green-900/30 dark:to-emerald-900/30">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-600 dark:text-green-400">Croissance clients</p>
                <p className="text-2xl font-bold text-green-900 dark:text-green-100">
                  {getTrendLabel(trends.clientGrowthTrend || 0)}
                </p>
              </div>
              {getTrendIcon(trends.clientGrowthTrend || 0)}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-purple-600 dark:text-purple-400">Taux de conversion</p>
                <p className="text-2xl font-bold text-purple-900 dark:text-purple-100">
                  {(trends.conversionRate || 0).toFixed(1)}%
                </p>
              </div>
              <Star className="h-6 w-6 text-purple-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-50 to-red-100 dark:from-orange-900/30 dark:to-red-900/30">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-orange-600 dark:text-orange-400">Revenus</p>
                <p className="text-2xl font-bold text-orange-900 dark:text-orange-100">
                  {getTrendLabel(trends.revenueTrend || 0)}
                </p>
              </div>
              {getTrendIcon(trends.revenueTrend || 0)}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Trends Chart */}
      <Card className="shadow-xl border-0 bg-white dark:bg-gray-800">
        <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border-b border-blue-200 dark:border-blue-700">
          <CardTitle className="flex items-center space-x-2 text-blue-800 dark:text-blue-200">
            <div className="h-8 w-8 bg-blue-100 dark:bg-blue-800 rounded-full flex items-center justify-center">
              <TrendingUp className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            </div>
            <span>Évolution des tendances</span>
          </CardTitle>
          <CardDescription className="text-blue-600 dark:text-blue-400">
            Analyse comparative des métriques clés
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6">
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis 
                  dataKey="month" 
                  stroke="#6b7280"
                  fontSize={12}
                />
                <YAxis 
                  stroke="#6b7280"
                  fontSize={12}
                  tickFormatter={(value) => `${value}€`}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                  formatter={(value: any, name: string) => [
                    name === 'sales' ? `${value}€` : value,
                    name === 'sales' ? 'Ventes' : 'Commandes'
                  ]}
                />
                <Area 
                  type="monotone" 
                  dataKey="sales" 
                  stackId="1"
                  stroke="#3b82f6" 
                  fill="#3b82f6"
                  fillOpacity={0.3}
                />
                <Area 
                  type="monotone" 
                  dataKey="orders" 
                  stackId="2"
                  stroke="#8b5cf6" 
                  fill="#8b5cf6"
                  fillOpacity={0.3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Key Insights */}
      <Card className="shadow-xl border-0 bg-white dark:bg-gray-800">
        <CardHeader className="bg-gradient-to-r from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20 border-b border-emerald-200 dark:border-emerald-700">
          <CardTitle className="flex items-center space-x-2 text-emerald-800 dark:text-emerald-200">
            <div className="h-8 w-8 bg-emerald-100 dark:bg-emerald-800 rounded-full flex items-center justify-center">
              <TrendingUp className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            </div>
            <span>Insights clés</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-700">
              <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">Performance des ventes</h4>
              <p className="text-sm text-blue-600 dark:text-blue-400">
                {trends.salesTrend > 0 
                  ? `Vos ventes ont augmenté de ${trends.salesTrend.toFixed(1)}% ce mois-ci.`
                  : trends.salesTrend < 0
                  ? `Vos ventes ont diminué de ${Math.abs(trends.salesTrend).toFixed(1)}% ce mois-ci.`
                  : 'Vos ventes sont stables ce mois-ci.'
                }
              </p>
            </div>
            
            <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-700">
              <h4 className="font-medium text-green-900 dark:text-green-100 mb-2">Croissance client</h4>
              <p className="text-sm text-green-600 dark:text-green-400">
                {trends.clientGrowthTrend > 0 
                  ? `Vous avez gagné ${trends.clientGrowthTrend.toFixed(1)}% de nouveaux clients.`
                  : 'Votre base client est stable.'
                }
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}