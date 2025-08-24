"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/AuthContext"
import { authFetch } from "@/lib/api"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Package, BarChart3, Settings, LogOut, TrendingUp, DollarSign, ShoppingCart, FileText, CreditCard } from "lucide-react"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts"
import ExportButtons from "@/components/ExportButtons"

interface Metrics {
  totals: {
    total_products: number
    total_clients: number
    total_orders: number
    total_revenue: number
    total_invoices: number
    total_payments: number
  }
  revenueMonthly: Array<{
    month: string
    revenue: number
  }>
  profitsMonthly: Array<{
    month: string
    profit: number
  }>
  topProducts: Array<{
    id: number
    name: string
    sku: string
    total_sold: number
  }>
  latestOrders: Array<{
    id: number
    client_name: string
    statut: string
    total_ttc: number
    date_commande: string
    created_at: string
  }>
}

export default function DashboardPage() {
  const { user, logout, loading } = useAuth()
  const [metrics, setMetrics] = useState<Metrics | null>(null)
  const [metricsLoading, setMetricsLoading] = useState(true)
  const [metricsError, setMetricsError] = useState<string | null>(null)
  const router = useRouter()

  useEffect(() => {
    if (!loading && !user) {
      router.push("/auth/login")
    }
  }, [user, loading, router])

  useEffect(() => {
    if (user) {
      loadMetrics()
    }
  }, [user])

  const loadMetrics = async () => {
    try {
      setMetricsLoading(true)
      setMetricsError(null)
      const response = await authFetch('metrics')
      if (!response.ok) {
        const errorText = await response.text()
        console.error(`API Error ${response.status}: ${response.url}`, errorText)
        throw new Error(`Erreur ${response.status}: ${response.statusText}`)
      }
      const data = await response.json()
      // Debug: Log the received data structure
      console.log('Received metrics data:', data)
      console.log('Data structure:', {
        totals: data.totals,
        revenueMonthly: data.revenueMonthly,
        topProducts: data.topProducts,
        latestOrders: data.latestOrders
      })
      
      // S'assurer que les valeurs sont des nombres
      if (data.totals) {
        data.totals.total_products = parseInt(data.totals.total_products) || 0
        data.totals.total_clients = parseInt(data.totals.total_clients) || 0
        data.totals.total_orders = parseInt(data.totals.total_orders) || 0
        data.totals.total_revenue = parseFloat(data.totals.total_revenue) || 0
        data.totals.total_invoices = parseInt(data.totals.total_invoices) || 0
        data.totals.total_payments = parseInt(data.totals.total_payments) || 0
      }
      setMetrics(data)
    } catch (error: any) {
      setMetricsError(error.message || "Erreur lors du chargement des métriques")
    } finally {
      setMetricsLoading(false)
    }
  }

  const handleLogout = async () => {
    await logout()
    router.push("/auth/login")
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Main Content */}
      <main className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex justify-between items-start">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Tableau de bord</h2>
            <p className="mt-2 text-gray-600 dark:text-gray-400">
              Gérez votre entreprise depuis un seul endroit
            </p>
          </div>
          {metrics && (
            <ExportButtons 
              data={[
                {
                  "Clients": metrics.totals.total_clients,
                  "Produits": metrics.totals.total_products,
                  "Commandes": metrics.totals.total_orders,
                  "Factures": metrics.totals.total_invoices,
                  "Paiements": metrics.totals.total_payments,
                  "Revenus": `${metrics.totals.total_revenue.toFixed(2)} €`
                },
                ...(metrics.revenueMonthly || []).map(item => ({
                  "Mois": item.month,
                  "Ventes": `${item.revenue} €`,
                  "Type": "Revenus"
                })),
                ...(metrics.profitsMonthly || []).map(item => ({
                  "Mois": item.month,
                  "Profits": `${item.profit} €`,
                  "Type": "Profits"
                }))
              ]}
              filename="dashboard-metrics"
            />
          )}
        </div>

        {/* Error Display */}
        {metricsError && (
          <Card className="mb-6 border-red-200 bg-red-50 dark:bg-red-900/20">
            <CardContent className="pt-6">
              <p className="text-red-800 dark:text-red-200">{metricsError}</p>
            </CardContent>
          </Card>
        )}

        {/* KPIs */}
        {metrics && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => router.push("/clients")}>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center space-x-2">
                  <Users className="h-5 w-5 text-blue-600" />
                  <span>Clients</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-blue-600">{metrics.totals.total_clients}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Total des clients
                </p>
              </CardContent>
            </Card>
            <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => router.push("/produits")}>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center space-x-2">
                  <Package className="h-5 w-5 text-green-600" />
                  <span>Produits</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-green-600">{metrics.totals.total_products}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Total des produits
                </p>
              </CardContent>
            </Card>
            <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => router.push("/commandes")}>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center space-x-2">
                  <ShoppingCart className="h-5 w-5 text-purple-600" />
                  <span>Commandes</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-purple-600">{metrics.totals.total_orders}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Total des commandes
                </p>
              </CardContent>
            </Card>
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center space-x-2">
                  <DollarSign className="h-5 w-5 text-yellow-600" />
                  <span>Revenus</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-yellow-600">
                  {typeof metrics.totals.total_revenue === 'number' ? metrics.totals.total_revenue.toFixed(2) : '0.00'} €
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Revenus totaux
                </p>
              </CardContent>
            </Card>
            <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => router.push("/factures")}>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center space-x-2">
                  <FileText className="h-5 w-5 text-orange-600" />
                  <span>Factures</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-orange-600">{metrics.totals.total_invoices}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Total des factures
                </p>
              </CardContent>
            </Card>
            <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => router.push("/paiements")}>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center space-x-2">
                  <CreditCard className="h-5 w-5 text-indigo-600" />
                  <span>Paiements</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-indigo-600">{metrics.totals.total_payments}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Total des paiements
                </p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* No Data Fallback */}
        {metrics && (!metrics.revenueMonthly || metrics.revenueMonthly.length === 0) && 
          (!metrics.topProducts || metrics.topProducts.length === 0) && 
          (!metrics.latestOrders || metrics.latestOrders.length === 0) && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Aucune donnée disponible</CardTitle>
              <CardDescription>
                Les graphiques et statistiques s'afficheront une fois que vous aurez des données dans votre système
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-gray-500">
                <p>Commencez par ajouter des produits, clients et commandes pour voir vos métriques</p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Sales Evolution and Profits Charts */}
        {metrics && metrics.revenueMonthly && Array.isArray(metrics.revenueMonthly) && metrics.revenueMonthly.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Sales Evolution Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="h-5 w-5 text-blue-600" />
                  <span>Évolution des ventes</span>
                </CardTitle>
                <CardDescription>
                  Ventes et factures par mois
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={metrics.revenueMonthly}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip 
                        formatter={(value) => [`${value} €`, 'Ventes']}
                        labelFormatter={(label) => `Mois: ${label}`}
                      />
                      <Bar 
                        dataKey="revenue" 
                        fill="#3B82F6"
                        radius={[4, 4, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
            {/* Monthly Profits Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <DollarSign className="h-5 w-5 text-green-600" />
                  <span>$ Profits mensuels</span>
                </CardTitle>
                <CardDescription>
                  Évolution de la rentabilité
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={metrics.profitsMonthly || metrics.revenueMonthly}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip 
                        formatter={(value) => [`${value} €`, 'Profits']}
                        labelFormatter={(label) => `Mois: ${label}`}
                      />
                      <Bar 
                        dataKey="profit" 
                        fill="#10B981"
                        radius={[4, 4, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Top Products */}
        {metrics && metrics.topProducts && Array.isArray(metrics.topProducts) && metrics.topProducts.length > 0 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Produits les plus vendus</CardTitle>
              <CardDescription>
                Top 5 des produits par quantité vendue
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {metrics.topProducts.map((product, index) => (
                  <div key={product.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center">
                        <span className="text-sm font-bold text-blue-600 dark:text-blue-400">#{index + 1}</span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">{product.name}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{product.sku}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-gray-900 dark:text-white">{product.total_sold}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">unités vendues</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Latest Orders */}
        {metrics && metrics.latestOrders && Array.isArray(metrics.latestOrders) && metrics.latestOrders.length > 0 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Dernières commandes</CardTitle>
              <CardDescription>
                Les 5 dernières commandes passées
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {metrics.latestOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">
                        Commande #{order.id} - {order.client_name}
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {new Date(order.date_commande || order.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-gray-900 dark:text-white">
                        {typeof order.total_ttc === 'number' ? order.total_ttc.toFixed(2) : '0.00'} €
                      </p>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        order.statut === 'livree' ? "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-200" :
                        order.statut === 'annulee' ? "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-200" :
                        "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-200"
                      }`}>
                        {order.statut.replace('_', ' ')}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Loading State for Metrics */}
        {metricsLoading && (
          <Card className="mb-8">
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                <p className="text-gray-600">Chargement des métriques...</p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => router.push("/clients")}>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center space-x-2">
                <Users className="h-5 w-5 text-blue-600" />
                <span>Gérer les clients</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Ajouter, modifier ou supprimer des clients
              </p>
            </CardContent>
          </Card>
          <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => router.push("/produits")}>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center space-x-2">
                <Package className="h-5 w-5 text-green-600" />
                <span>Gérer les produits</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Inventaire et catalogue de produits
              </p>
            </CardContent>
          </Card>
          <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => router.push("/commandes")}>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center space-x-2">
                <ShoppingCart className="h-5 w-5 text-purple-600" />
                <span>Gérer les commandes</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Créer et suivre les commandes
              </p>
            </CardContent>
          </Card>
          <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => router.push("/factures")}>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center space-x-2">
                <BarChart3 className="h-5 w-5 text-orange-600" />
                <span>Gérer les factures</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Facturation et suivi des paiements
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}