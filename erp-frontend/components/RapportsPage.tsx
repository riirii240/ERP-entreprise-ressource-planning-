"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  AreaChart,
  Area,
  Tooltip,
} from "recharts"
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Users,
  Package,
  FileText,
  Calendar,
  Download,
  BarChart3,
  PieChartIcon,
  Activity,
  Loader2,
} from "lucide-react"
import ExportButtons from "./ExportButtons"
import { authFetch } from "@/lib/api"

// Données par défaut (fallback)
const defaultSalesByMonth = [
  { month: "Jan", ventes: 0, commandes: 0, clients: 0 },
  { month: "Fév", ventes: 0, commandes: 0, clients: 0 },
  { month: "Mar", ventes: 0, commandes: 0, clients: 0 },
  { month: "Avr", ventes: 0, commandes: 0, clients: 0 },
  { month: "Mai", ventes: 0, commandes: 0, clients: 0 },
  { month: "Jun", ventes: 0, commandes: 0, clients: 0 },
  { month: "Jul", ventes: 0, commandes: 0, clients: 0 },
  { month: "Aoû", ventes: 0, commandes: 0, clients: 0 },
  { month: "Sep", ventes: 0, commandes: 0, clients: 0 },
  { month: "Oct", ventes: 0, commandes: 0, clients: 0 },
  { month: "Nov", ventes: 0, commandes: 0, clients: 0 },
  { month: "Déc", ventes: 0, commandes: 0, clients: 0 },
]

const defaultProductCategories = [
  { name: "Aucune donnée", value: 100, color: "#6B7280", ventes: 0 },
]

const defaultTopProducts = [
  { nom: "Aucun produit", ventes: 0, revenus: 0, croissance: 0 },
]

const defaultClientsData = [
  { segment: "Aucun client", count: 0, percentage: 100, color: "#6B7280" },
]

export default function RapportsPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("12months")
  const [loading, setLoading] = useState(false)
  const [dataLoading, setDataLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  
  // États pour les données dynamiques
  const [kpis, setKpis] = useState({
    revenue: { value: 0, growth: 0, formatted: "0 €" },
    orders: { value: 0, growth: 0, formatted: "0" },
    newClients: { value: 0, growth: 0, formatted: "0" },
    conversionRate: { value: 0, growth: 0, formatted: "0%" }
  })
  const [salesByMonth, setSalesByMonth] = useState(defaultSalesByMonth)
  const [productCategories, setProductCategories] = useState(defaultProductCategories)
  const [topProducts, setTopProducts] = useState(defaultTopProducts)
  const [clientsData, setClientsData] = useState(defaultClientsData)
  const [performanceComparison, setPerformanceComparison] = useState([])
  const [monthlyObjectives, setMonthlyObjectives] = useState({
    revenue: { target: 80000, current: 0, percentage: 0, formattedCurrent: '0€', formattedTarget: '80,000€' },
    newClients: { target: 100, current: 0, percentage: 0, formattedCurrent: '0', formattedTarget: '100' },
    orders: { target: 500, current: 0, percentage: 0, formattedCurrent: '0', formattedTarget: '500' }
  })

  // Charger les données au montage et quand la période change
  useEffect(() => {
    loadRapportsData()
  }, [selectedPeriod])

  const loadRapportsData = async () => {
    try {
      setDataLoading(true)
      setError(null)
      
      const response = await authFetch(`rapports?period=${selectedPeriod}`)
      
      if (!response.ok) {
        const errorText = await response.text()
        console.error(`API Error ${response.status}: ${response.url}`, errorText)
        throw new Error(`Erreur ${response.status}: ${response.statusText}`)
      }
      
      const data = await response.json()
      
      // Mettre à jour tous les états avec les données de l'API
      setKpis(data.kpis || kpis)
      setSalesByMonth(data.salesByMonth || defaultSalesByMonth)
      setProductCategories(data.productCategories || defaultProductCategories)
      setTopProducts(data.topProducts || defaultTopProducts)
      setClientsData(data.clientsData || defaultClientsData)
      setPerformanceComparison(data.performanceComparison || [])
      setMonthlyObjectives(data.monthlyObjectives || monthlyObjectives)
      
    } catch (error: any) {
      console.error('Erreur lors du chargement des rapports:', error)
      setError(error.message || "Erreur lors du chargement des rapports")
      
      // Utiliser les données par défaut en cas d'erreur
      setSalesByMonth(defaultSalesByMonth)
      setProductCategories(defaultProductCategories)
      setTopProducts(defaultTopProducts)
      setClientsData(defaultClientsData)
    } finally {
      setDataLoading(false)
    }
  }

  const handleExport = (type: string) => {
    setLoading(true)
    // Simulation d'export
    setTimeout(() => {
      setLoading(false)
      console.log(`Export ${type} généré`)
    }, 2000)
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Error Display */}
      {error && (
        <Card className="mb-6 border-red-200 bg-red-50 dark:bg-red-900/20">
          <CardContent className="pt-6">
            <p className="text-red-800 dark:text-red-200">{error}</p>
            <Button 
              onClick={loadRapportsData} 
              variant="outline" 
              size="sm" 
              className="mt-2"
            >
              Réessayer
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
            Rapports & Analytics
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Analysez vos performances et tendances • Données en temps réel
          </p>
        </div>
        <div className="flex space-x-3">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-48 bg-transparent">
              <Calendar className="mr-2 h-4 w-4" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7days">7 derniers jours</SelectItem>
              <SelectItem value="30days">30 derniers jours</SelectItem>
              <SelectItem value="3months">3 derniers mois</SelectItem>
              <SelectItem value="12months">12 derniers mois</SelectItem>
              <SelectItem value="custom">Période personnalisée</SelectItem>
            </SelectContent>
          </Select>
          <ExportButtons 
            data={[
              { 
                "Période": selectedPeriod, 
                "Chiffre d'affaires": kpis.revenue.formatted, 
                "Commandes": kpis.orders.value, 
                "Nouveaux clients": kpis.newClients.value, 
                "Taux de conversion": kpis.conversionRate.formatted 
              },
              {
                "Objectifs mensuels": "Progression",
                "Chiffre d'affaires": `${monthlyObjectives.revenue.percentage}% (${monthlyObjectives.revenue.formattedCurrent} / ${monthlyObjectives.revenue.formattedTarget})`,
                "Nouveaux clients": `${monthlyObjectives.newClients.percentage}% (${monthlyObjectives.newClients.formattedCurrent} / ${monthlyObjectives.newClients.formattedTarget})`,
                "Commandes": `${monthlyObjectives.orders.percentage}% (${monthlyObjectives.orders.formattedCurrent} / ${monthlyObjectives.orders.formattedTarget})`
              },
              ...salesByMonth,
              ...productCategories,
              ...topProducts,
              ...clientsData
            ]}
            filename="rapports-analytics"
          />
        </div>
      </div>

      {/* KPI Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="glass-effect card-hover">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Chiffre d'affaires</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">
                  {dataLoading ? (
                    <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
                  ) : (
                    kpis.revenue.formatted
                  )}
                </p>
                <div className="flex items-center mt-2">
                  {kpis.revenue.growth >= 0 ? (
                    <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                  )}
                  <span className={`text-sm ${kpis.revenue.growth >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                    {kpis.revenue.growth >= 0 ? '+' : ''}{kpis.revenue.growth}%
                  </span>
                </div>
              </div>
              <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-xl">
                <DollarSign className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-effect card-hover">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Commandes</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">
                  {dataLoading ? (
                    <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
                  ) : (
                    kpis.orders.formatted
                  )}
                </p>
                <div className="flex items-center mt-2">
                  {kpis.orders.growth >= 0 ? (
                    <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                  )}
                  <span className={`text-sm ${kpis.orders.growth >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                    {kpis.orders.growth >= 0 ? '+' : ''}{kpis.orders.growth}%
                  </span>
                </div>
              </div>
              <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-xl">
                <FileText className="h-6 w-6 text-green-600 dark:text-green-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-effect card-hover">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Nouveaux clients</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">
                  {dataLoading ? (
                    <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
                  ) : (
                    kpis.newClients.formatted
                  )}
                </p>
                <div className="flex items-center mt-2">
                  {kpis.newClients.growth >= 0 ? (
                    <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                  )}
                  <span className={`text-sm ${kpis.newClients.growth >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                    {kpis.newClients.growth >= 0 ? '+' : ''}{kpis.newClients.growth}%
                  </span>
                </div>
              </div>
              <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-xl">
                <Users className="h-6 w-6 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-effect card-hover">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Taux de conversion</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">
                  {dataLoading ? (
                    <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
                  ) : (
                    kpis.conversionRate.formatted
                  )}
                </p>
                <div className="flex items-center mt-2">
                  {kpis.conversionRate.growth >= 0 ? (
                    <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                  )}
                  <span className={`text-sm ${kpis.conversionRate.growth >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                    {kpis.conversionRate.growth >= 0 ? '+' : ''}{kpis.conversionRate.growth}%
                  </span>
                </div>
              </div>
              <div className="p-3 bg-orange-100 dark:bg-orange-900/20 rounded-xl">
                <Activity className="h-6 w-6 text-orange-600 dark:text-orange-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Tabs */}
      <Tabs defaultValue="sales" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="sales" className="flex items-center space-x-2">
            <BarChart3 className="h-4 w-4" />
            <span>Ventes</span>
          </TabsTrigger>
          <TabsTrigger value="products" className="flex items-center space-x-2">
            <Package className="h-4 w-4" />
            <span>Produits</span>
          </TabsTrigger>
          <TabsTrigger value="clients" className="flex items-center space-x-2">
            <Users className="h-4 w-4" />
            <span>Clients</span>
          </TabsTrigger>
          <TabsTrigger value="performance" className="flex items-center space-x-2">
            <Activity className="h-4 w-4" />
            <span>Performance</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="sales" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="glass-effect">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="mr-2 h-5 w-5 text-blue-600" />
                  Évolution des ventes
                </CardTitle>
                <CardDescription>Chiffre d'affaires mensuel sur 12 mois</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={salesByMonth}>
                      <defs>
                        <linearGradient id="colorVentes" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                      <XAxis dataKey="month" stroke="#6B7280" />
                      <YAxis stroke="#6B7280" />
                      <Tooltip />
                      <Area
                        type="monotone"
                        dataKey="ventes"
                        stroke="#3B82F6"
                        fillOpacity={1}
                        fill="url(#colorVentes)"
                        strokeWidth={3}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-effect">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FileText className="mr-2 h-5 w-5 text-green-600" />
                  Commandes et clients
                </CardTitle>
                <CardDescription>Évolution du nombre de commandes et nouveaux clients</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={salesByMonth}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                      <XAxis dataKey="month" stroke="#6B7280" />
                      <YAxis stroke="#6B7280" />
                      <Tooltip />
                      <Line type="monotone" dataKey="commandes" stroke="#10B981" strokeWidth={3} />
                      <Line type="monotone" dataKey="clients" stroke="#F59E0B" strokeWidth={3} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="products" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="glass-effect">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <PieChartIcon className="mr-2 h-5 w-5 text-purple-600" />
                  Répartition par catégories
                </CardTitle>
                <CardDescription>Ventes par catégorie de produits</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={productCategories}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        dataKey="value"
                        label={({ name, value }) => `${name}: ${value}%`}
                      >
                        {productCategories.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-effect">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Package className="mr-2 h-5 w-5 text-indigo-600" />
                  Top produits
                </CardTitle>
                <CardDescription>Produits les plus vendus ce mois</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {topProducts.map((product, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                          {index + 1}
                        </div>
                        <div>
                          <p className="font-medium">{product.nom}</p>
                          <p className="text-sm text-gray-500">{product.ventes} ventes</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">{product.revenus.toLocaleString("fr-FR")} €</p>
                        <div className="flex items-center">
                          {product.croissance > 0 ? (
                            <TrendingUp className="h-3 w-3 text-green-500 mr-1" />
                          ) : (
                            <TrendingDown className="h-3 w-3 text-red-500 mr-1" />
                          )}
                          <span className={`text-xs ${product.croissance > 0 ? "text-green-600" : "text-red-600"}`}>
                            {product.croissance > 0 ? "+" : ""}
                            {product.croissance}%
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="clients" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="glass-effect">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Users className="mr-2 h-5 w-5 text-blue-600" />
                  Segmentation clients
                </CardTitle>
                <CardDescription>Répartition de votre base clients</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {clientsData.map((segment, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: segment.color }} />
                          <span className="font-medium">{segment.segment}</span>
                        </div>
                        <div className="text-right">
                          <span className="font-semibold">{segment.count}</span>
                          <span className="text-sm text-gray-500 ml-2">({segment.percentage}%)</span>
                        </div>
                      </div>
                      <Progress value={segment.percentage} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="glass-effect">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Activity className="mr-2 h-5 w-5 text-green-600" />
                  Acquisition clients
                </CardTitle>
                <CardDescription>Nouveaux clients par mois</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[250px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={salesByMonth}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                      <XAxis dataKey="month" stroke="#6B7280" />
                      <YAxis stroke="#6B7280" />
                      <Tooltip />
                      <Bar dataKey="clients" fill="#10B981" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="glass-effect">
              <CardHeader>
                <CardTitle className="text-lg">Objectifs mensuels</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Chiffre d'affaires</span>
                    <span>
                      {dataLoading ? (
                        <Loader2 className="h-4 w-4 animate-spin inline" />
                      ) : (
                        `${monthlyObjectives.revenue.formattedCurrent} / ${monthlyObjectives.revenue.formattedTarget}`
                      )}
                    </span>
                  </div>
                  <Progress 
                    value={dataLoading ? 0 : monthlyObjectives.revenue.percentage} 
                    className="h-2" 
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    {dataLoading ? "Chargement..." : `${monthlyObjectives.revenue.percentage}% de l'objectif atteint`}
                  </p>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Nouveaux clients</span>
                    <span>
                      {dataLoading ? (
                        <Loader2 className="h-4 w-4 animate-spin inline" />
                      ) : (
                        `${monthlyObjectives.newClients.formattedCurrent} / ${monthlyObjectives.newClients.formattedTarget}`
                      )}
                    </span>
                  </div>
                  <Progress 
                    value={dataLoading ? 0 : monthlyObjectives.newClients.percentage} 
                    className="h-2" 
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    {dataLoading ? "Chargement..." : `${monthlyObjectives.newClients.percentage}% de l'objectif atteint`}
                  </p>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Commandes</span>
                    <span>
                      {dataLoading ? (
                        <Loader2 className="h-4 w-4 animate-spin inline" />
                      ) : (
                        `${monthlyObjectives.orders.formattedCurrent} / ${monthlyObjectives.orders.formattedTarget}`
                      )}
                    </span>
                  </div>
                  <Progress 
                    value={dataLoading ? 0 : monthlyObjectives.orders.percentage} 
                    className="h-2" 
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    {dataLoading ? "Chargement..." : `${monthlyObjectives.orders.percentage}% de l'objectif atteint`}
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-effect lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BarChart3 className="mr-2 h-5 w-5 text-purple-600" />
                  Performance comparative
                </CardTitle>
                <CardDescription>Comparaison avec la période précédente</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[250px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={performanceComparison.length > 0 ? performanceComparison : [
                        { metric: "Ventes", current: 0, previous: 0 },
                        { metric: "Commandes", current: 0, previous: 0 },
                        { metric: "Clients", current: 0, previous: 0 },
                        { metric: "Conversion", current: 0, previous: 0 },
                      ]}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                      <XAxis dataKey="metric" stroke="#6B7280" />
                      <YAxis stroke="#6B7280" />
                      <Tooltip />
                      <Bar dataKey="previous" fill="#E5E7EB" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="current" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
