import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Filter, X, Search, Grid, List, Calendar, Euro, User, Package } from "lucide-react"

interface Client {
  id: number
  nom: string
  prenom?: string
  email: string
}

interface Product {
  id: number
  name: string
  sku: string
  price: string
  quantity: number
}

interface OrderItem {
  id: number
  product: Product
  quantite: number
  prix_unitaire: string
  total: string
}

interface Order {
  id: number
  client_id: number
  date_commande: string
  statut: string
  total_ht: string
  total_ttc: string
  client: Client
  items: OrderItem[]
  created_at: string
  order_items?: OrderItem[] // Added for table view
}

interface Filters {
  search: string
  statut: string
  montantRange: [number, number]
  dateRange: [string, string]
  client: string
  sortBy: string
}

interface OrderCatalogProps {
  orders: Order[]
  onEdit?: (order: Order) => void
  onDelete?: (orderId: number) => void
  onCreateNew?: () => void
}

export default function OrderCatalog({ orders, onEdit, onDelete, onCreateNew }: OrderCatalogProps) {
  const [viewMode, setViewMode] = useState<'table' | 'catalog'>('catalog')
  const [showFilters, setShowFilters] = useState(true)
  const [filters, setFilters] = useState<Filters>({
    search: "",
    statut: "all",
    montantRange: [0, 10000],
    dateRange: ["", ""],
    client: "all",
    sortBy: "date"
  })

  // Get unique statuses and clients from orders
  const statuses = useMemo(() => {
    const stats = orders.map(o => o.statut).filter(Boolean) as string[]
    return [...new Set(stats)].sort()
  }, [orders])

  const clients = useMemo(() => {
    const clientNames = orders.map(o => `${o.client.nom} ${o.client.prenom || ''}`.trim()).filter(Boolean) as string[]
    return [...new Set(clientNames)].sort()
  }, [orders])

  // Get max amount for slider
  const maxMontant = useMemo(() => {
    if (orders.length === 0) return 10000
    return Math.max(...orders.map(o => parseFloat(o.total_ttc)))
  }, [orders])

  // Filtered and sorted orders
  const filteredOrders = useMemo(() => {
    let filtered = orders.filter(order => {
      // Search filter
      if (filters.search && !order.id.toString().includes(filters.search) && 
          !order.client.nom.toLowerCase().includes(filters.search.toLowerCase()) &&
          !order.client.email.toLowerCase().includes(filters.search.toLowerCase())) {
        return false
      }
      
      // Status filter
      if (filters.statut !== "all" && order.statut !== filters.statut) {
        return false
      }
      
      // Amount range filter
      const montant = parseFloat(order.total_ttc)
      if (montant < filters.montantRange[0] || montant > filters.montantRange[1]) {
        return false
      }
      
      // Date range filter
      if (filters.dateRange[0] && new Date(order.date_commande) < new Date(filters.dateRange[0])) {
        return false
      }
      if (filters.dateRange[1] && new Date(order.date_commande) > new Date(filters.dateRange[1])) {
        return false
      }
      
      // Client filter
      if (filters.client !== "all") {
        const clientName = `${order.client.nom} ${order.client.prenom || ''}`.trim()
        if (clientName !== filters.client) {
          return false
        }
      }
      
      return true
    })

    // Sort orders
    filtered.sort((a, b) => {
      switch (filters.sortBy) {
        case "date":
          return new Date(b.date_commande).getTime() - new Date(a.date_commande).getTime()
        case "montant":
          return parseFloat(a.total_ttc) - parseFloat(b.total_ttc)
        case "montantDesc":
          return parseFloat(b.total_ttc) - parseFloat(a.total_ttc)
        case "id":
          return a.id - b.id
        case "client":
          return a.client.nom.localeCompare(b.client.nom)
        case "newest":
          return new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        default:
          return 0
      }
    })

    return filtered
  }, [orders, filters])

  // Update amount range when max amount changes
  useMemo(() => {
    if (maxMontant > filters.montantRange[1]) {
      setFilters(prev => ({ ...prev, montantRange: [0, Math.ceil(maxMontant)] }))
    }
  }, [maxMontant])

  const resetFilters = () => {
    setFilters({
      search: "",
      statut: "all",
      montantRange: [0, Math.ceil(maxMontant)],
      dateRange: ["", ""],
      client: "all",
      sortBy: "date"
    })
  }

  const getStatusColor = (statut: string) => {
    switch (statut) {
      case "livree": return "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-700"
      case "en_cours": return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200 border border-blue-200 dark:border-blue-700"
      case "en_attente": return "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-200 border border-amber-200 dark:border-amber-700"
      case "annulee": return "bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-200 border border-rose-200 dark:border-rose-700"
      default: return "bg-slate-100 text-slate-800 dark:bg-slate-900/30 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
    }
  }

  const getStatusLabel = (statut: string) => {
    switch (statut) {
      case "livree": return "Livrée"
      case "en_cours": return "En cours"
      case "en_attente": return "En attente"
      case "annulee": return "Annulée"
      default: return statut
    }
  }

  return (
    <div className="space-y-6">
      {/* View Mode Toggle and Filters */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <div className="flex items-center space-x-2">
          <Button
            variant={viewMode === 'catalog' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('catalog')}
            className={viewMode === 'catalog' ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'border-slate-300 dark:border-slate-600'}
          >
            <Grid className="h-4 w-4 mr-2" />
            Catalogue
          </Button>
          <Button
            variant={viewMode === 'table' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('table')}
            className={viewMode === 'table' ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'border-slate-300 dark:border-slate-600'}
          >
            <List className="h-4 w-4 mr-2" />
            Tableau
          </Button>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowFilters(!showFilters)}
            className="border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            <Filter className="h-4 w-4 mr-2" />
            Filtres
          </Button>
          {(filters.search || filters.statut !== "all" || filters.montantRange[0] > 0 || filters.montantRange[1] < maxMontant || filters.client !== "all") && (
            <Button
              variant="ghost"
              size="sm"
              onClick={resetFilters}
              className="text-rose-600 hover:text-rose-700 hover:bg-rose-50 dark:hover:bg-rose-950/30"
            >
              <X className="h-4 w-4 mr-2" />
              Réinitialiser
            </Button>
          )}
        </div>
      </div>

      {/* Filters Section */}
      {showFilters && (
        <Card className="bg-gradient-to-r from-slate-50 to-gray-50 dark:from-slate-900/50 dark:to-gray-900/50 border-slate-200 dark:border-slate-700 shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-slate-900 dark:text-slate-100">
              <Filter className="h-5 w-5 text-blue-600" />
              <span>Filtres et recherche</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Search */}
              <div className="space-y-2">
                <Label htmlFor="search" className="text-slate-700 dark:text-slate-300">Recherche</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input
                    id="search"
                    placeholder="ID, client, email..."
                    value={filters.search}
                    onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                    className="pl-10 bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600 focus:border-blue-500 dark:focus:border-blue-400 focus:ring-blue-500 dark:focus:ring-blue-400"
                  />
                </div>
              </div>

              {/* Status */}
              <div className="space-y-2">
                <Label htmlFor="statut" className="text-slate-700 dark:text-slate-300">Statut</Label>
                <Select value={filters.statut} onValueChange={(value: string) => setFilters({ ...filters, statut: value })}>
                  <SelectTrigger className="bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600 focus:border-blue-500 dark:focus:border-blue-400">
                    <SelectValue placeholder="Tous les statuts" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tous les statuts</SelectItem>
                    {statuses.map(statut => (
                      <SelectItem key={statut} value={statut}>{getStatusLabel(statut)}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Client */}
              <div className="space-y-2">
                <Label htmlFor="client" className="text-slate-700 dark:text-slate-300">Client</Label>
                <Select value={filters.client} onValueChange={(value: string) => setFilters({ ...filters, client: value })}>
                  <SelectTrigger className="bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600 focus:border-blue-500 dark:focus:border-blue-400">
                    <SelectValue placeholder="Tous les clients" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tous les clients</SelectItem>
                    {clients.map(client => (
                      <SelectItem key={client} value={client}>{client}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Sort */}
              <div className="space-y-2">
                <Label htmlFor="sort" className="text-slate-700 dark:text-slate-300">Trier par</Label>
                <Select value={filters.sortBy} onValueChange={(value: string) => setFilters({ ...filters, sortBy: value })}>
                  <SelectTrigger className="bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600 focus:border-blue-500 dark:focus:border-blue-400">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="date">Date décroissante</SelectItem>
                    <SelectItem value="montant">Montant croissant</SelectItem>
                    <SelectItem value="montantDesc">Montant décroissant</SelectItem>
                    <SelectItem value="id">ID croissant</SelectItem>
                    <SelectItem value="client">Client A-Z</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Date Range */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="dateStart" className="text-slate-700 dark:text-slate-300">Date de début</Label>
                <Input
                  id="dateStart"
                  type="date"
                  value={filters.dateRange[0]}
                  onChange={(e) => setFilters({ ...filters, dateRange: [e.target.value, filters.dateRange[1]] })}
                  className="bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600 focus:border-blue-500 dark:focus:border-blue-400"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="dateEnd" className="text-slate-700 dark:text-slate-300">Date de fin</Label>
                <Input
                  id="dateEnd"
                  type="date"
                  value={filters.dateRange[1]}
                  onChange={(e) => setFilters({ ...filters, dateRange: [filters.dateRange[0], e.target.value] })}
                  className="bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600 focus:border-blue-500 dark:focus:border-blue-400"
                />
              </div>
            </div>

            {/* Amount Range */}
            <div className="space-y-2">
              <Label className="text-slate-700 dark:text-slate-300">Fourchette de montant: {filters.montantRange[0]}€ - {filters.montantRange[1]}€</Label>
              <div className="flex space-x-4">
                <Input
                  type="number"
                  placeholder="Min"
                  value={filters.montantRange[0]}
                  onChange={(e) => setFilters({ ...filters, montantRange: [parseInt(e.target.value) || 0, filters.montantRange[1]] })}
                  className="w-24 bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600 focus:border-blue-500 dark:focus:border-blue-400"
                />
                <Input
                  type="number"
                  placeholder="Max"
                  value={filters.montantRange[1]}
                  onChange={(e) => setFilters({ ...filters, montantRange: [filters.montantRange[0], parseInt(e.target.value) || maxMontant] })}
                  className="w-24 bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600 focus:border-blue-500 dark:focus:border-blue-400"
                />
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Results Summary */}
      <div className="flex justify-between items-center">
        <p className="text-sm text-slate-600 dark:text-slate-400">
          {filteredOrders.length} commande(s) trouvée(s) sur {orders.length} total
        </p>
        {filters.search || filters.statut !== "all" || filters.client !== "all" || 
          filters.montantRange[0] > 0 || filters.montantRange[1] < maxMontant ? (
          <Badge variant="secondary" className="bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 border border-blue-200 dark:border-blue-700">
            Filtres actifs
          </Badge>
        ) : null}
      </div>

      {/* Orders Display */}
      {filteredOrders.length === 0 ? (
        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 shadow-lg">
          <CardContent className="pt-6">
            <div className="text-center py-16">
              <div className="mx-auto h-16 w-16 text-slate-300 dark:text-slate-600 mb-4">
                📦
              </div>
              <h3 className="text-lg font-medium text-slate-900 dark:text-slate-100">
                {orders.length === 0 ? "Aucune commande" : "Aucune commande ne correspond aux filtres"}
              </h3>
              <p className="mt-2 text-slate-500 dark:text-slate-400">
                {orders.length === 0 
                  ? "Commencez par créer votre première commande."
                  : "Essayez de modifier vos critères de recherche."
                }
              </p>
              {orders.length === 0 && onCreateNew && (
                <div className="mt-6">
                  <Button onClick={onCreateNew} className="bg-blue-600 hover:bg-blue-700 text-white">
                    Créer une commande
                  </Button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      ) : viewMode === 'catalog' ? (
        /* Catalog View */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredOrders.map((order) => (
            <Card key={order.id} className="hover:shadow-xl transition-all duration-300 hover:scale-105 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 shadow-lg">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <CardTitle className="text-lg line-clamp-2 text-slate-900 dark:text-slate-100">Commande #{order.id}</CardTitle>
                    <CardDescription className="text-sm text-slate-600 dark:text-slate-400">
                      <User className="inline h-3 w-3 mr-1" />
                      {order.client.nom} {order.client.prenom}
                    </CardDescription>
                  </div>
                  <div className="flex flex-col items-end space-y-1">
                    <Badge className={getStatusColor(order.statut)}>
                      {getStatusLabel(order.statut)}
                    </Badge>
                    <Badge className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                      {order.client.email}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-600 dark:text-slate-400">
                      <Calendar className="inline h-3 w-3 mr-1" />
                      Date:
                    </span>
                    <span className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      {new Date(order.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-600 dark:text-slate-400">
                      <Euro className="inline h-3 w-3 mr-1" />
                      Total HT:
                    </span>
                    <span className="text-lg font-bold text-emerald-600 dark:text-emerald-400">
                      {parseFloat(order.total_ht).toFixed(2)} €
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-600 dark:text-slate-400">
                      <Euro className="inline h-3 w-3 mr-1" />
                      Total TTC:
                    </span>
                    <span className="text-lg font-bold text-blue-600 dark:text-blue-400">
                      {parseFloat(order.total_ttc).toFixed(2)} €
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-600 dark:text-slate-400">
                      <Package className="inline h-3 w-3 mr-1" />
                      Articles:
                    </span>
                    <span className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      {order.order_items?.length || 0} article(s)
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-600 dark:text-slate-400">Client:</span>
                    <span className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      {order.client.prenom ? `${order.client.prenom} ${order.client.nom}` : order.client.nom}
                    </span>
                  </div>
                </div>
                
                {onEdit && onDelete && (
                  <div className="flex space-x-2 pt-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="flex-1 border-slate-300 dark:border-slate-600 hover:bg-amber-50 dark:hover:bg-amber-950/30 text-amber-600 dark:text-amber-400"
                      onClick={() => onEdit(order)}
                    >
                      Modifier
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="text-rose-600 hover:text-rose-700 hover:bg-rose-50 dark:hover:bg-rose-950/30 border-rose-300 dark:border-rose-600"
                      onClick={() => onDelete(order.id)}
                    >
                      Supprimer
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        /* Table View */
        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 shadow-lg">
          <CardHeader className="bg-gradient-to-r from-slate-50 to-gray-50 dark:from-slate-800 dark:to-gray-800 border-b border-slate-200 dark:border-slate-700">
            <CardTitle className="text-slate-900 dark:text-slate-100">Liste des commandes</CardTitle>
            <CardDescription className="text-slate-600 dark:text-slate-400">
              {filteredOrders.length} commande(s) trouvée(s)
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gradient-to-r from-slate-50 to-gray-50 dark:from-slate-800 dark:to-gray-800 border-b border-slate-200 dark:border-slate-700">
                    <th className="text-left py-4 px-6 font-semibold text-slate-900 dark:text-slate-100">ID</th>
                    <th className="text-left py-4 px-6 font-semibold text-slate-900 dark:text-slate-100">Client</th>
                    <th className="text-left py-4 px-6 font-semibold text-slate-900 dark:text-slate-100">Date</th>
                    <th className="text-left py-4 px-6 font-semibold text-slate-900 dark:text-slate-100">Total HT</th>
                    <th className="text-left py-4 px-6 font-semibold text-slate-900 dark:text-slate-100">Total TTC</th>
                    <th className="text-left py-4 px-6 font-semibold text-slate-900 dark:text-slate-100">Statut</th>
                    <th className="text-left py-4 px-6 font-semibold text-slate-900 dark:text-slate-100">Articles</th>
                    {onEdit && onDelete && (
                      <th className="text-left py-4 px-6 font-semibold text-slate-900 dark:text-slate-100">Actions</th>
                    )}
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.map((order) => (
                    <tr key={order.id} className="border-b border-slate-100 dark:border-slate-800 hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 dark:hover:from-blue-950/20 dark:hover:to-indigo-950/20 transition-colors duration-200">
                      <td className="py-4 px-6 font-semibold text-slate-900 dark:text-slate-100">
                        <span className="bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 px-3 py-1 rounded-full text-sm font-medium">
                          #{order.id}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <div>
                          <p className="font-semibold text-slate-900 dark:text-slate-100">
                            {order.client.prenom ? `${order.client.prenom} ${order.client.nom}` : order.client.nom}
                          </p>
                          <p className="text-sm text-slate-500 dark:text-slate-400">
                            {order.client.email}
                          </p>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-sm text-slate-600 dark:text-slate-400">
                        {new Date(order.created_at).toLocaleDateString()}
                      </td>
                      <td className="py-4 px-6 text-sm text-slate-600 dark:text-slate-400">
                        <span className="font-bold text-emerald-600 dark:text-emerald-400">
                          {parseFloat(order.total_ht).toFixed(2)} €
                        </span>
                      </td>
                      <td className="py-4 px-6 text-sm text-slate-600 dark:text-slate-400">
                        <span className="font-bold text-blue-600 dark:text-blue-400">
                          {parseFloat(order.total_ttc).toFixed(2)} €
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <Badge className={getStatusColor(order.statut)}>
                          {getStatusLabel(order.statut)}
                        </Badge>
                      </td>
                      <td className="py-4 px-6 text-sm text-slate-600 dark:text-slate-400">
                        <span className="font-medium text-slate-900 dark:text-slate-100">
                          {order.order_items?.length || 0} article(s)
                        </span>
                      </td>
                      {onEdit && onDelete && (
                        <td className="py-4 px-6">
                          <div className="flex space-x-2">
                            <Button 
                              variant="ghost"
                              size="sm" 
                              className="h-9 w-9 p-0 hover:bg-amber-100 dark:hover:bg-amber-900/30 text-amber-600 dark:text-amber-400"
                              onClick={() => onEdit(order)}
                            >
                              <span className="sr-only">Modifier</span>
                              ✏️
                            </Button>
                            <Button 
                              variant="ghost"
                              size="sm" 
                              className="h-9 w-9 p-0 hover:bg-rose-100 dark:hover:bg-rose-900/30 text-rose-600 dark:text-rose-400"
                              onClick={() => onDelete(order.id)}
                            >
                              <span className="sr-only">Supprimer</span>
                              🗑️
                            </Button>
                          </div>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
