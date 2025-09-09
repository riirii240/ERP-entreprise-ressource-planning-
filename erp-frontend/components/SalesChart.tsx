"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { TrendingUp, DollarSign } from "lucide-react";

interface SalesData {
  month: string;
  orders_count: number;
  total_sales: number;
  invoices_count: number;
}

interface RevenueData {
  month: string;
  revenue: number;
  profit: number;
}

interface SalesChartProps {
  salesData: SalesData[];
  revenueData: RevenueData[];
}

export default function SalesChart({ salesData, revenueData }: SalesChartProps) {
  // Format month labels for better display
  const formatMonth = (monthStr: string) => {
    const [year, month] = monthStr.split('-');
    const date = new Date(parseInt(year), parseInt(month) - 1);
    return date.toLocaleDateString('fr-FR', { month: 'short', year: '2-digit' });
  };

  // Prepare data for charts
  const chartData = salesData.map(item => ({
    month: formatMonth(item.month),
    sales: item.total_sales,
    orders: item.orders_count,
    invoices: item.invoices_count
  }));

  const revenueChartData = revenueData.map(item => ({
    month: formatMonth(item.month),
    revenue: item.revenue,
    profit: item.profit
  }));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Sales and Orders Chart */}
      <Card className="shadow-xl border-0 bg-white dark:bg-gray-800">
        <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border-b border-blue-200 dark:border-blue-700">
          <CardTitle className="flex items-center space-x-2 text-blue-800 dark:text-blue-200">
            <div className="h-8 w-8 bg-blue-100 dark:bg-blue-800 rounded-full flex items-center justify-center">
              <TrendingUp className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            </div>
            <span>Ventes et commandes par mois</span>
          </CardTitle>
          <CardDescription className="text-blue-600 dark:text-blue-400">
            Évolution des ventes et commandes mensuelles
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6">
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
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
                    name === 'sales' ? 'Ventes' : name === 'orders' ? 'Commandes' : 'Factures'
                  ]}
                />
                <Line 
                  type="monotone" 
                  dataKey="sales" 
                  stroke="#3b82f6" 
                  strokeWidth={3}
                  dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, stroke: '#3b82f6', strokeWidth: 2 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="orders" 
                  stroke="#8b5cf6" 
                  strokeWidth={2}
                  dot={{ fill: '#8b5cf6', strokeWidth: 2, r: 3 }}
                  activeDot={{ r: 5, stroke: '#8b5cf6', strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 text-center text-sm text-gray-500">
            Données disponibles : {chartData.length} mois
          </div>
        </CardContent>
      </Card>

      {/* Revenue and Profit Chart */}
      <Card className="shadow-xl border-0 bg-white dark:bg-gray-800">
        <CardHeader className="bg-gradient-to-r from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20 border-b border-emerald-200 dark:border-emerald-700">
          <CardTitle className="flex items-center space-x-2 text-emerald-800 dark:text-emerald-200">
            <div className="h-8 w-8 bg-emerald-100 dark:bg-emerald-800 rounded-full flex items-center justify-center">
              <DollarSign className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            </div>
            <span>Évolution de la rentabilité</span>
          </CardTitle>
          <CardDescription className="text-emerald-600 dark:text-emerald-400">
            Revenus et profits mensuels
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6">
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueChartData}>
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
                    `${value}€`,
                    name === 'revenue' ? 'Revenus' : 'Profits'
                  ]}
                />
                <Bar 
                  dataKey="revenue" 
                  fill="#10b981" 
                  radius={[4, 4, 0, 0]}
                  name="Revenus"
                />
                <Bar 
                  dataKey="profit" 
                  fill="#059669" 
                  radius={[4, 4, 0, 0]}
                  name="Profits"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 text-center text-sm text-gray-500">
            Données disponibles : {revenueChartData.length} mois
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
