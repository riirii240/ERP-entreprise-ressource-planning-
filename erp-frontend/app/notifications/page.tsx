"use client"

import { useAuth } from "@/contexts/AuthContext"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import Layout from "@/components/Layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Bell, Check, Trash2, AlertCircle, Info, CheckCircle, AlertTriangle, Filter, Search, Archive, Eye, Users, Package, ShoppingCart, FileText, CreditCard } from "lucide-react"

interface Notification {
  id: string
  title: string
  message: string
  type: 'info' | 'success' | 'warning' | 'error'
  category: 'commandes' | 'paiements' | 'produits' | 'clients' | 'system'
  priority: 'basse' | 'moyenne' | 'haute' | 'critique'
  read: boolean
  created_at: string
  tag?: string
}

export default function Notifications() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      title: 'Nouveau client',
      message: 'Un nouveau client "undefined" s\'est inscrit sur votre plateforme.',
      type: 'info',
      category: 'clients',
      priority: 'basse',
      read: false,
      created_at: '2025-08-26T19:58:34',
      tag: 'users'
    },
    {
      id: '2',
      title: 'Stock faible détecté',
      message: 'Le produit "Ordinateur portable" a un stock faible (3 unités restantes).',
      type: 'warning',
      category: 'produits',
      priority: 'moyenne',
      read: false,
      created_at: new Date().toISOString()
    },
    {
      id: '3',
      title: 'Nouvelle commande reçue',
      message: 'Commande #123 reçue pour un montant de 450.00 €.',
      type: 'success',
      category: 'commandes',
      priority: 'basse',
      read: true,
      created_at: new Date().toISOString()
    }
  ])

  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState<string>('all')
  const [priorityFilter, setPriorityFilter] = useState<string>('all')
  const [statusFilter, setStatusFilter] = useState<string>('all')

  useEffect(() => {
    if (!loading && !user) {
      router.push("/auth/login")
    }
  }, [user, loading, router])

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === id ? { ...notif, read: true } : notif
      )
    )
  }

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id))
  }

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notif => ({ ...notif, read: true }))
    )
  }

  const archiveRead = () => {
    setNotifications(prev => prev.filter(notif => !notif.read))
  }

  const getIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case 'warning':
        return <AlertTriangle className="h-5 w-5 text-yellow-500" />
      case 'error':
        return <AlertCircle className="h-5 w-5 text-red-500" />
      default:
        return <Info className="h-5 w-5 text-blue-500" />
    }
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'clients':
        return <Users className="h-4 w-4" />
      case 'produits':
        return <Package className="h-4 w-4" />
      case 'commandes':
        return <ShoppingCart className="h-4 w-4" />
      case 'factures':
        return <FileText className="h-4 w-4" />
      case 'paiements':
        return <CreditCard className="h-4 w-4" />
      default:
        return <Bell className="h-4 w-4" />
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critique':
        return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-200'
      case 'haute':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-200'
      case 'moyenne':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-200'
      default:
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-200'
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'clients':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-200'
      case 'produits':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-200'
      case 'commandes':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-200'
      case 'factures':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-200'
      case 'paiements':
        return 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/20 dark:text-indigo-200'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-200'
    }
  }

  if (loading || !user) {
    return (
      <div className="flex items-center justify-center min-h-screen gradient-bg">
        <div className="flex flex-col items-center space-y-4">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-blue-200 rounded-full animate-spin"></div>
            <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin absolute top-0 left-0"></div>
          </div>
          <p className="text-lg font-medium text-gray-600 dark:text-gray-300">Chargement...</p>
        </div>
      </div>
    )
  }

  const unreadCount = notifications.filter(n => !n.read).length
  const highPriorityCount = notifications.filter(n => n.priority === 'haute' || n.priority === 'critique').length
  const readCount = notifications.filter(n => n.read).length

  // Filtrage des notifications
  const filteredNotifications = notifications.filter(notification => {
    const matchesSearch = notification.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         notification.message.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = categoryFilter === 'all' || notification.category === categoryFilter
    const matchesPriority = priorityFilter === 'all' || notification.priority === priorityFilter
    const matchesStatus = statusFilter === 'all' || 
                         (statusFilter === 'unread' && !notification.read) ||
                         (statusFilter === 'read' && notification.read)
    
    return matchesSearch && matchesCategory && matchesPriority && matchesStatus
  })

  return (
    <Layout>
      {/* Header avec gradient comme les autres pages */}
      <header className="bg-gradient-to-r from-white via-blue-50 to-indigo-50 dark:from-gray-800 dark:via-blue-900/30 dark:to-indigo-900/30 border-b border-blue-200 dark:border-blue-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
            <div className="flex items-center space-x-4">
              <div className="h-16 w-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl flex items-center justify-center shadow-xl animate-pulse">
                <Bell className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-900 via-orange-800 to-red-700 dark:from-white dark:via-orange-200 dark:to-red-300 bg-clip-text text-transparent">
                  Notifications
                </h1>
                <p className="mt-2 text-gray-600 dark:text-gray-400 text-lg">
                  Gérez toutes vos notifications en un seul endroit
                </p>
              </div>
            </div>
            
            <div className="flex space-x-2">
              <Button 
                onClick={markAllAsRead}
                className="flex items-center space-x-2 bg-green-600 hover:bg-green-700"
              >
                <Check className="h-4 w-4" />
                <span>Tout marquer comme lu</span>
              </Button>
              
              <Button 
                onClick={archiveRead}
                variant="outline"
                className="flex items-center space-x-2 border-orange-200 text-orange-600 hover:bg-orange-50"
              >
                <Archive className="h-4 w-4" />
                <span>Archiver les lues</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Cartes de statistiques avec design moderne */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30 border-blue-200 dark:border-blue-700 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
            <CardContent className="pt-6">
              <div className="flex items-center space-x-3">
                <div className="h-10 w-10 bg-blue-100 dark:bg-blue-800 rounded-full flex items-center justify-center shadow-lg">
                  <Bell className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <p className="text-3xl font-bold text-blue-900 dark:text-blue-100">
                    {notifications.length}
                  </p>
                  <p className="text-sm text-blue-600 dark:text-blue-400 font-medium">Total</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-red-50 to-pink-100 dark:from-red-900/30 dark:to-pink-900/30 border-red-200 dark:border-red-700 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
            <CardContent className="pt-6">
              <div className="flex items-center space-x-3">
                <div className="h-10 w-10 bg-red-100 dark:bg-red-800 rounded-full flex items-center justify-center shadow-lg">
                  <AlertCircle className="h-5 w-5 text-red-600 dark:text-red-400" />
                </div>
                <div>
                  <p className="text-3xl font-bold text-red-900 dark:text-red-100">
                    {unreadCount}
                  </p>
                  <p className="text-sm text-red-600 dark:text-red-400 font-medium">Non lues</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-yellow-50 to-orange-100 dark:from-yellow-900/30 dark:to-orange-900/30 border-yellow-200 dark:border-yellow-700 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
            <CardContent className="pt-6">
              <div className="flex items-center space-x-3">
                <div className="h-10 w-10 bg-yellow-100 dark:bg-yellow-800 rounded-full flex items-center justify-center shadow-lg">
                  <AlertTriangle className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
                </div>
                <div>
                  <p className="text-3xl font-bold text-yellow-900 dark:text-yellow-100">
                    {highPriorityCount}
                  </p>
                  <p className="text-sm text-yellow-600 dark:text-yellow-400 font-medium">Priorité haute</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-green-50 to-emerald-100 dark:from-green-900/30 dark:to-emerald-900/30 border-green-200 dark:border-green-700 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
            <CardContent className="pt-6">
              <div className="flex items-center space-x-3">
                <div className="h-10 w-10 bg-green-100 dark:bg-green-800 rounded-full flex items-center justify-center shadow-lg">
                  <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <p className="text-3xl font-bold text-green-900 dark:text-green-100">
                    {readCount}
                  </p>
                  <p className="text-sm text-green-600 dark:text-green-400 font-medium">Lues</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filtres avec design moderne */}
        <Card className="mb-6 shadow-xl border-0 bg-white dark:bg-gray-800">
          <CardHeader className="bg-gradient-to-r from-gray-50 to-blue-50 dark:from-gray-900/20 dark:to-blue-900/20 border-b border-gray-200 dark:border-gray-700">
            <CardTitle className="flex items-center space-x-2 text-gray-800 dark:text-gray-200">
              <Filter className="h-5 w-5 text-blue-600" />
              <span>Filtres et recherche</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-4">
              {/* Barre de recherche */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Rechercher dans les notifications..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Filtres */}
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Statut :</span>
                </div>
                
                <Button
                  variant={statusFilter === 'all' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setStatusFilter('all')}
                >
                  Toutes
                </Button>
                
                <Button
                  variant={statusFilter === 'unread' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setStatusFilter('unread')}
                >
                  Non lues ({unreadCount})
                </Button>
                
                <Button
                  variant={statusFilter === 'read' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setStatusFilter('read')}
                >
                  Lues
                </Button>
                
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Toutes catégories" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Toutes catégories</SelectItem>
                    <SelectItem value="commandes">Commandes</SelectItem>
                    <SelectItem value="paiements">Paiements</SelectItem>
                    <SelectItem value="produits">Produits</SelectItem>
                    <SelectItem value="clients">Clients</SelectItem>
                    <SelectItem value="system">Système</SelectItem>
                  </SelectContent>
                </Select>
                
                <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Toutes priorités" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Toutes priorités</SelectItem>
                    <SelectItem value="critique">Critique</SelectItem>
                    <SelectItem value="haute">Haute</SelectItem>
                    <SelectItem value="moyenne">Moyenne</SelectItem>
                    <SelectItem value="basse">Basse</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Liste des notifications */}
        <Card className="shadow-xl border-0 bg-white dark:bg-gray-800">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border-b border-blue-200 dark:border-blue-700">
            <div className="flex items-center space-x-2">
              <Bell className="h-5 w-5 text-blue-600" />
              <CardTitle className="text-blue-800 dark:text-blue-200">Liste des notifications</CardTitle>
              <Badge variant="secondary" className="bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-200">
                {filteredNotifications.length} notification{filteredNotifications.length > 1 ? 's' : ''} trouvée{filteredNotifications.length > 1 ? 's' : ''}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            {filteredNotifications.length === 0 ? (
              <div className="text-center py-8">
                <Bell className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">Aucune notification trouvée</p>
                <p className="text-gray-400">Ajustez vos filtres ou créez de nouvelles notifications</p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredNotifications.map((notification) => (
                  <div 
                    key={notification.id} 
                    className={`p-4 rounded-xl border transition-all duration-200 hover:shadow-lg ${
                      notification.read 
                        ? 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700' 
                        : 'bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border-blue-200 dark:border-blue-700'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3 flex-1">
                        <div className="mt-1">
                          {getIcon(notification.type)}
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-2 mb-2">
                            <h3 className="font-semibold text-gray-900 dark:text-white text-lg">
                              {notification.title}
                            </h3>
                            <Badge className={getPriorityColor(notification.priority)}>
                              {notification.priority}
                            </Badge>
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          </div>
                          
                          <p className="text-gray-600 dark:text-gray-400 mb-3 text-base">
                            {notification.message}
                          </p>
                          
                          <div className="flex items-center space-x-2">
                            <p className="text-sm text-gray-500 dark:text-gray-500">
                              {new Date(notification.created_at).toLocaleDateString('fr-FR', {
                                year: 'numeric',
                                month: '2-digit',
                                day: '2-digit',
                                hour: '2-digit',
                                minute: '2-digit',
                                second: '2-digit'
                              })}
                            </p>
                            
                            <Badge className={getCategoryColor(notification.category)}>
                              {notification.category}
                            </Badge>
                            
                            {notification.tag && (
                              <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-900/20 dark:text-purple-300 dark:border-purple-700">
                                {notification.tag}
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex space-x-2 ml-4">
                        <Button
                          size="sm"
                          variant="outline"
                          className="flex items-center space-x-1 bg-blue-50 hover:bg-blue-100 border-blue-200 text-blue-700"
                        >
                          <Eye className="h-3 w-3" />
                          <span>Voir</span>
                        </Button>
                        
                        {!notification.read && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => markAsRead(notification.id)}
                            className="flex items-center space-x-1 text-green-600 hover:text-green-700 hover:bg-green-50 border-green-200"
                          >
                            <Check className="h-3 w-3" />
                          </Button>
                        )}
                        
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => deleteNotification(notification.id)}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200"
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </Layout>
  )
}
