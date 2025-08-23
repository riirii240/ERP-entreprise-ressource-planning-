"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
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
} from "lucide-react"
import ExportButtons from "./ExportButtons"


const salesByMonth = [
  { month: "Jan", ventes: 4000, commandes: 24, clients: 12 },
  { month: "Fév", ventes: 3000, commandes: 18, clients: 8 },
  { month: "Mar", ventes: 5000, commandes: 32, clients: 15 },
  { month: "Avr", ventes: 4500, commandes: 28, clients: 13 },
  { month: "Mai", ventes: 6000, commandes: 38, clients: 18 },
  { month: "Jun", ventes: 5500, commandes: 35, clients: 16 },
  { month: "Jul", ventes: 7000, commandes: 42, clients: 22 },
  { month: "Aoû", ventes: 6500, commandes: 39, clients: 20 },
  { month: "Sep", ventes: 8000, commandes: 48, clients: 25 },
  { month: "Oct", ventes: 7500, commandes: 45, clients: 23 },
  { month: "Nov", ventes: 9000, commandes: 54, clients: 28 },
  { month: "Déc", ventes: 8500, commandes: 51, clients: 26 },
]

const productCategories = [
  { name: "Électronique", value: 35, color: "#3B82F6", ventes: 15000 },
  { name: "Vêtements", value: 25, color: "#10B981", ventes: 10500 },
  { name: "Maison", value: 20, color: "#F59E0B", ventes: 8500 },
  { name: "Sport", value: 15, color: "#EF4444", ventes: 6200 },
  { name: "Autres", value: 5, color: "#8B5CF6", ventes: 2100 },
]

const topProducts = [
  { nom: "Ordinateur portable", ventes: 45, revenus: 40455, croissance: 12 },
  { nom: "Smartphone", ventes: 38, revenus: 22800, croissance: 8 },
  { nom: 'Écran 24"', ventes: 32, revenus: 6400, croissance: -3 },
  { nom: "Clavier mécanique", ventes: 28, revenus: 3640, croissance: 15 },
  { nom: "Souris sans fil", ventes: 25, revenus: 750, croissance: 5 },
]

const clientsData = [
  { segment: "Nouveaux", count: 45, percentage: 25, color: "#3B82F6" },
  { segment: "Réguliers", count: 89, percentage: 50, color: "#10B981" },
  { segment: "VIP", count: 34, percentage: 19, color: "#F59E0B" },
  { segment: "Inactifs", count: 12, percentage: 6, color: "#EF4444" },
]

export default function RapportsPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("12months")
  const [loading, setLoading] = useState(false)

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
              { "Période": selectedPeriod, "Chiffre d'affaires": "72,450 €", "Commandes": 456, "Nouveaux clients": 89, "Taux de conversion": "3.2%" },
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
                <p className="text-3xl font-bold text-gray-900 dark:text-white">72,450 €</p>
                <div className="flex items-center mt-2">
                  <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                  <span className="text-sm text-green-600 dark:text-green-400">+23.5%</span>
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
                <p className="text-3xl font-bold text-gray-900 dark:text-white">456</p>
                <div className="flex items-center mt-2">
                  <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                  <span className="text-sm text-green-600 dark:text-green-400">+18.2%</span>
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
                <p className="text-3xl font-bold text-gray-900 dark:text-white">89</p>
                <div className="flex items-center mt-2">
                  <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                  <span className="text-sm text-red-600 dark:text-red-400">-5.1%</span>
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
                <p className="text-3xl font-bold text-gray-900 dark:text-white">3.2%</p>
                <div className="flex items-center mt-2">
                  <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                  <span className="text-sm text-green-600 dark:text-green-400">+0.8%</span>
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
                <ChartContainer
                  config={{
                    ventes: { label: "Ventes", color: "hsl(var(--chart-1))" },
                  }}
                  className="h-[300px]"
                >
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
                      <ChartTooltip content={<ChartTooltipContent />} />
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
                </ChartContainer>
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
                <ChartContainer
                  config={{
                    commandes: { label: "Commandes", color: "#10B981" },
                    clients: { label: "Nouveaux clients", color: "#F59E0B" },
                  }}
                  className="h-[300px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={salesByMonth}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                      <XAxis dataKey="month" stroke="#6B7280" />
                      <YAxis stroke="#6B7280" />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Line type="monotone" dataKey="commandes" stroke="#10B981" strokeWidth={3} />
                      <Line type="monotone" dataKey="clients" stroke="#F59E0B" strokeWidth={3} />
                    </LineChart>
                  </ResponsiveContainer>
                </ChartContainer>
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
                <ChartContainer config={{}} className="h-[300px]">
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
                      <ChartTooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </ChartContainer>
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
                <ChartContainer
                  config={{
                    clients: { label: "Nouveaux clients", color: "#10B981" },
                  }}
                  className="h-[250px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={salesByMonth}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                      <XAxis dataKey="month" stroke="#6B7280" />
                      <YAxis stroke="#6B7280" />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Bar dataKey="clients" fill="#10B981" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartContainer>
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
                    <span>72,450€ / 80,000€</span>
                  </div>
                  <Progress value={90.5} className="h-2" />
                  <p className="text-xs text-gray-500 mt-1">90.5% de l'objectif atteint</p>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Nouveaux clients</span>
                    <span>89 / 100</span>
                  </div>
                  <Progress value={89} className="h-2" />
                  <p className="text-xs text-gray-500 mt-1">89% de l'objectif atteint</p>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Commandes</span>
                    <span>456 / 500</span>
                  </div>
                  <Progress value={91.2} className="h-2" />
                  <p className="text-xs text-gray-500 mt-1">91.2% de l'objectif atteint</p>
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
                <ChartContainer
                  config={{
                    current: { label: "Période actuelle", color: "#3B82F6" },
                    previous: { label: "Période précédente", color: "#E5E7EB" },
                  }}
                  className="h-[250px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={[
                        { metric: "Ventes", current: 72450, previous: 58900 },
                        { metric: "Commandes", current: 456, previous: 385 },
                        { metric: "Clients", current: 89, previous: 94 },
                        { metric: "Conversion", current: 3.2, previous: 2.8 },
                      ]}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                      <XAxis dataKey="metric" stroke="#6B7280" />
                      <YAxis stroke="#6B7280" />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Bar dataKey="previous" fill="#E5E7EB" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="current" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
