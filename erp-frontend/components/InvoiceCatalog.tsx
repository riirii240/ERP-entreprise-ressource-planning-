import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Filter, X, Search, Grid, List, Calendar, Euro, User } from "lucide-react"

interface Order {
  id: number
  client_id: number
  total_ht: string
  total_ttc: string
  client: {
    nom: string
    prenom?: string
    email: string
  }
}

interface Invoice {
  id: number
  order_id: number
  numero: string
  date_facture: string
  montant_ht: string
  montant_ttc: string
  statut: string
  order: Order
  created_at: string
}

interface Filters {
  search: string
  statut: string
  montantRange: [number, number]
  dateRange: [string, string]
  client: string
  sortBy: string
}

interface InvoiceCatalogProps {
  invoices: Invoice[]
  onEdit?: (invoice: Invoice) => void
  onDelete?: (invoiceId: number) => void
  onCreateNew?: () => void
}

export default function InvoiceCatalog({ invoices, onEdit, onDelete, onCreateNew }: InvoiceCatalogProps) {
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

  // Get unique statuses and clients from invoices
  const statuses = useMemo(() => {
    const stats = invoices.map(i => i.statut).filter(Boolean) as string[]
    return [...new Set(stats)].sort()
  }, [invoices])

  const clients = useMemo(() => {
    const clientNames = invoices.map(i => `${i.order.client.nom} ${i.order.client.prenom || ''}`.trim()).filter(Boolean) as string[]
    return [...new Set(clientNames)].sort()
  }, [invoices])

  // Get max amount for slider
  const maxMontant = useMemo(() => {
    if (invoices.length === 0) return 10000
    return Math.max(...invoices.map(i => parseFloat(i.montant_ttc)))
  }, [invoices])

  // Filtered and sorted invoices
  const filteredInvoices = useMemo(() => {
    let filtered = invoices.filter(invoice => {
      // Search filter
      if (filters.search && !invoice.numero.toLowerCase().includes(filters.search.toLowerCase()) && 
          !invoice.order.client.nom.toLowerCase().includes(filters.search.toLowerCase()) &&
          !invoice.order.client.email.toLowerCase().includes(filters.search.toLowerCase())) {
        return false
      }
      
      // Status filter
      if (filters.statut !== "all" && invoice.statut !== filters.statut) {
        return false
      }
      
      // Amount range filter
      const montant = parseFloat(invoice.montant_ttc)
      if (montant < filters.montantRange[0] || montant > filters.montantRange[1]) {
        return false
      }
      
      // Date range filter
      if (filters.dateRange[0] && new Date(invoice.date_facture) < new Date(filters.dateRange[0])) {
        return false
      }
      if (filters.dateRange[1] && new Date(invoice.date_facture) > new Date(filters.dateRange[1])) {
        return false
      }
      
      // Client filter
      if (filters.client !== "all") {
        const clientName = `${invoice.order.client.nom} ${invoice.order.client.prenom || ''}`.trim()
        if (clientName !== filters.client) {
          return false
        }
      }
      
      return true
    })

    // Sort invoices
    filtered.sort((a, b) => {
      switch (filters.sortBy) {
        case "date":
          return new Date(b.date_facture).getTime() - new Date(a.date_facture).getTime()
        case "montant":
          return parseFloat(a.montant_ttc) - parseFloat(b.montant_ttc)
        case "montantDesc":
          return parseFloat(b.montant_ttc) - parseFloat(a.montant_ttc)
        case "numero":
          return a.numero.localeCompare(b.numero)
        case "client":
          return a.order.client.nom.localeCompare(b.order.client.nom)
        case "newest":
          return new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        default:
          return 0
      }
    })

    return filtered
  }, [invoices, filters])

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
      case "payee": return "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-700"
      case "en_attente": return "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-200 border border-amber-200 dark:border-amber-700"
      case "annulee": return "bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-200 border border-rose-200 dark:border-rose-700"
      default: return "bg-slate-100 text-slate-800 dark:bg-slate-900/30 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
    }
  }

  const getStatusLabel = (statut: string) => {
    switch (statut) {
      case "payee": return "Payée"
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
            onClick={() => setViewMode('catalog')}
            className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
              viewMode === 'catalog' 
                ? 'bg-gradient-to-r from-red-500 to-orange-600 text-white shadow-lg hover:shadow-xl' 
                : 'bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:border-red-300 dark:hover:border-red-600'
            }`}
          >
            <Grid className="h-4 w-4 mr-2" />
            Catalogue
          </Button>
          <Button
            onClick={() => setViewMode('table')}
            className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
              viewMode === 'table' 
                ? 'bg-gradient-to-r from-red-500 to-orange-600 text-white shadow-lg hover:shadow-xl' 
                : 'bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:border-red-300 dark:hover:border-red-600'
            }`}
          >
            <List className="h-4 w-4 mr-2" />
            Tableau
          </Button>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button
            onClick={() => setShowFilters(!showFilters)}
            className="bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-600 hover:border-red-300 dark:hover:border-red-600 text-slate-700 dark:text-slate-300 px-4 py-2 rounded-lg font-medium transition-all duration-200"
          >
            <Filter className="h-4 w-4 mr-2" />
            Filtres
          </Button>
          {(filters.search || filters.statut !== "all" || filters.montantRange[0] > 0 || filters.montantRange[1] < maxMontant || filters.client !== "all") && (
            <Button
              onClick={resetFilters}
              className="bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white px-4 py-2 rounded-lg font-medium shadow-md hover:shadow-lg transition-all duration-200"
            >
              <X className="h-4 w-4 mr-2" />
              Réinitialiser
            </Button>
          )}
        </div>
      </div>

      {/* Filters Section */}
      {showFilters && (
        <Card className="bg-gradient-to-br from-red-50 via-orange-50 to-amber-50 dark:from-red-900/20 dark:via-orange-900/20 dark:to-amber-900/20 border-red-200 dark:border-red-700 shadow-xl hover:shadow-2xl transition-all duration-300">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center space-x-3 text-red-900 dark:text-red-100">
              <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg">
                <Filter className="h-5 w-5 text-white" />
              </div>
              <div>
                <span className="text-2xl font-bold bg-gradient-to-r from-red-600 to-orange-700 dark:from-red-400 dark:to-orange-500 bg-clip-text text-transparent">
                  Filtres et recherche
                </span>
                <p className="text-sm text-red-600 dark:text-red-400 font-medium">
                  Affinez vos résultats
                </p>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Search */}
              <div className="space-y-3">
                <Label htmlFor="search" className="text-red-800 dark:text-red-200 font-semibold text-sm uppercase tracking-wide">
                  Recherche
                </Label>
                <div className="relative group">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-red-400 group-focus-within:text-red-600 transition-colors duration-200" />
                  <Input
                    id="search"
                    placeholder="Numéro, client, email..."
                    value={filters.search}
                    onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                    className="pl-12 pr-4 py-3 bg-white dark:bg-slate-800 border-2 border-red-200 dark:border-red-700 focus:border-red-500 dark:focus:border-red-400 focus:ring-2 focus:ring-red-500/20 rounded-xl transition-all duration-200 hover:border-red-300 dark:hover:border-red-600"
                  />
                </div>
              </div>

              {/* Status */}
              <div className="space-y-3">
                <Label htmlFor="statut" className="text-red-800 dark:text-red-200 font-semibold text-sm uppercase tracking-wide">
                  Statut
                </Label>
                <Select value={filters.statut} onValueChange={(value: string) => setFilters({ ...filters, statut: value })}>
                  <SelectTrigger className="bg-white dark:bg-slate-800 border-2 border-red-200 dark:border-red-700 focus:border-red-500 dark:focus:border-red-400 focus:ring-2 focus:ring-red-500/20 rounded-xl py-3 transition-all duration-200 hover:border-red-300 dark:hover:border-red-600">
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
              <div className="space-y-3">
                <Label htmlFor="client" className="text-red-800 dark:text-red-200 font-semibold text-sm uppercase tracking-wide">
                  Client
                </Label>
                <Select value={filters.client} onValueChange={(value: string) => setFilters({ ...filters, client: value })}>
                  <SelectTrigger className="bg-white dark:bg-slate-800 border-2 border-red-200 dark:border-red-700 focus:border-red-500 dark:focus:border-red-400 focus:ring-2 focus:ring-red-500/20 rounded-xl py-3 transition-all duration-200 hover:border-red-300 dark:hover:border-red-600">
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
              <div className="space-y-3">
                <Label htmlFor="sort" className="text-red-800 dark:text-red-200 font-semibold text-sm uppercase tracking-wide">
                  Trier par
                </Label>
                <Select value={filters.sortBy} onValueChange={(value: string) => setFilters({ ...filters, sortBy: value })}>
                  <SelectTrigger className="bg-white dark:bg-slate-800 border-2 border-red-200 dark:border-red-700 focus:border-red-500 dark:focus:border-red-400 focus:ring-2 focus:ring-red-500/20 rounded-xl py-3 transition-all duration-200 hover:border-red-300 dark:hover:border-red-600">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="date">Date décroissante</SelectItem>
                    <SelectItem value="montant">Montant croissant</SelectItem>
                    <SelectItem value="montantDesc">Montant décroissant</SelectItem>
                    <SelectItem value="numero">Numéro A-Z</SelectItem>
                    <SelectItem value="client">Client A-Z</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>



            {/* Amount Range */}
            <div className="space-y-4 bg-gradient-to-r from-white to-red-50 dark:from-slate-800 dark:to-red-900/20 rounded-xl p-6 border border-red-100 dark:border-red-800 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-orange-600 rounded-lg flex items-center justify-center shadow-md">
                    <svg className="h-4 w-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7H14a3.5 3.5 0 0 1 0 7H7"/>
                    </svg>
                  </div>
                  <Label className="text-red-800 dark:text-red-200 font-bold text-lg uppercase tracking-wide">
                    Fourchette de montant
                  </Label>
                </div>
                <div className="text-xl font-bold bg-gradient-to-r from-red-600 to-orange-700 dark:from-red-400 dark:to-orange-500 bg-clip-text text-transparent">
                  {filters.montantRange[0]}€ - {filters.montantRange[1]}€
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <Label className="text-red-700 dark:text-red-300 font-semibold text-sm uppercase tracking-wide flex items-center space-x-2">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    <span>Montant minimum</span>
                  </Label>
                  <Input
                    type="number"
                    placeholder="0"
                    value={filters.montantRange[0]}
                    onChange={(e) => setFilters({ ...filters, montantRange: [parseInt(e.target.value) || 0, filters.montantRange[1]] })}
                    className="w-full bg-white dark:bg-slate-800 border-2 border-red-200 dark:border-red-700 focus:border-red-500 dark:focus:border-red-400 focus:ring-2 focus:ring-red-500/20 rounded-xl py-3 px-4 transition-all duration-200 hover:border-red-300 dark:hover:border-red-600 text-center font-semibold text-lg"
                  />
                </div>
                <div className="space-y-3">
                  <Label className="text-red-700 dark:text-red-300 font-semibold text-sm uppercase tracking-wide flex items-center space-x-2">
                    <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                    <span>Montant maximum</span>
                  </Label>
                  <Input
                    type="number"
                    placeholder="10000"
                    value={filters.montantRange[1]}
                    onChange={(e) => setFilters({ ...filters, montantRange: [filters.montantRange[0], parseInt(e.target.value) || maxMontant] })}
                    className="w-full bg-white dark:bg-slate-800 border-2 border-red-200 dark:border-red-700 focus:border-red-500 dark:focus:border-red-400 focus:ring-2 focus:ring-red-500/20 rounded-xl py-3 px-4 transition-all duration-200 hover:border-red-300 dark:hover:border-red-600 text-center font-semibold text-lg"
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Results Summary */}
      <div className="flex justify-between items-center bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 rounded-xl p-4 border border-red-200 dark:border-red-700">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-red-100 dark:bg-red-800 rounded-full flex items-center justify-center">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
          </div>
          <p className="text-red-800 dark:text-red-200 font-medium">
            <span className="font-bold text-lg">{filteredInvoices.length}</span> facture(s) trouvée(s) sur <span className="font-bold">{invoices.length}</span> total
          </p>
        </div>
        {filters.search || filters.statut !== "all" || filters.client !== "all" || 
          filters.montantRange[0] > 0 || filters.montantRange[1] < maxMontant ? (
          <Badge className="bg-gradient-to-r from-red-500 to-orange-600 text-white px-4 py-2 rounded-full font-medium shadow-lg">
            <svg className="h-4 w-4 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"/>
              <path d="m21 21-4.35-4.35"/>
            </svg>
            Filtres actifs
          </Badge>
        ) : null}
      </div>

      {/* Invoices Display */}
      {filteredInvoices.length === 0 ? (
        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 shadow-lg">
          <CardContent className="pt-6">
            <div className="text-center py-16">
              <div className="mx-auto h-16 w-16 text-red-300 dark:text-red-600 mb-4">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full">
                  <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                </svg>
              </div>
              <h3 className="text-lg font-medium text-slate-900 dark:text-slate-100">
                {invoices.length === 0 ? "Aucune facture" : "Aucune facture ne correspond aux filtres"}
              </h3>
              <p className="mt-2 text-slate-500 dark:text-slate-400">
                {invoices.length === 0 
                  ? "Commencez par créer votre première facture."
                  : "Essayez de modifier vos critères de recherche."
                }
              </p>
              {invoices.length === 0 && onCreateNew && (
                <div className="mt-6">
                  <Button onClick={onCreateNew} className="bg-gradient-to-r from-red-500 to-orange-600 hover:from-red-600 hover:to-orange-700 text-white shadow-lg hover:shadow-xl transition-all duration-200">
                    Créer une facture
                  </Button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      ) : viewMode === 'catalog' ? (
        /* Catalog View */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredInvoices.map((invoice) => (
            <Card key={invoice.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-md hover:shadow-lg transition-all duration-200">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <div className="w-6 h-6 bg-slate-100 dark:bg-slate-800 rounded flex items-center justify-center">
                        <svg className="h-3 w-3 text-slate-600 dark:text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                        </svg>
                      </div>
                      <CardTitle className="text-base font-semibold text-slate-900 dark:text-slate-100">{invoice.numero}</CardTitle>
                    </div>
                    <CardDescription className="text-sm text-slate-600 dark:text-slate-400">
                      {invoice.order.client.nom} {invoice.order.client.prenom}
                    </CardDescription>
                  </div>
                  <Badge className={`${getStatusColor(invoice.statut)} text-xs px-2 py-1`}>
                    {getStatusLabel(invoice.statut)}
                  </Badge>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-3">
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {invoice.order.client.email}
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-slate-600 dark:text-slate-400">Date:</span>
                    <span className="font-medium text-slate-900 dark:text-slate-100">
                      {new Date(invoice.date_facture).toLocaleDateString()}
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-slate-600 dark:text-slate-400">Montant HT:</span>
                    <span className="font-medium text-slate-900 dark:text-slate-100">
                      {parseFloat(invoice.montant_ht).toFixed(2)} €
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-slate-600 dark:text-slate-400">Montant TTC:</span>
                    <span className="font-medium text-slate-900 dark:text-slate-100">
                      {parseFloat(invoice.montant_ttc).toFixed(2)} €
                    </span>
                  </div>
                </div>
                
                                 {onEdit && onDelete && (
                   <div className="flex space-x-2 pt-2">
                     <Button 
                       onClick={() => onEdit(invoice)}
                       className="flex-1 bg-white border border-slate-300 text-slate-700 hover:bg-slate-50"
                     >
                       Modifier
                     </Button>
                     <Button 
                       onClick={() => onDelete(invoice.id)}
                       className="bg-white border border-red-300 text-red-600 hover:bg-red-50"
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
                <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 shadow-xl hover:shadow-2xl transition-all duration-300">
          <CardHeader className="bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 dark:from-blue-900/20 dark:via-indigo-900/20 dark:to-purple-900/20 border-b border-blue-200 dark:border-blue-700">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 dark:from-blue-400 dark:via-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">
                  Liste des factures
                </CardTitle>
                <CardDescription className="text-blue-600 dark:text-blue-400 font-medium mt-1">
                  {filteredInvoices.length} facture(s) trouvée(s)
                </CardDescription>
              </div>
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <svg className="h-6 w-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                </svg>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/30 dark:to-indigo-900/30 border-b border-blue-200 dark:border-blue-700">
                    <th className="text-left py-4 px-6 font-bold text-blue-900 dark:text-blue-100 uppercase tracking-wide">Numéro</th>
                    <th className="text-left py-4 px-6 font-bold text-blue-900 dark:text-blue-100 uppercase tracking-wide">Client</th>
                    <th className="text-left py-4 px-6 font-bold text-blue-900 dark:text-blue-100 uppercase tracking-wide">Date</th>
                    <th className="text-left py-4 px-6 font-bold text-blue-900 dark:text-blue-100 uppercase tracking-wide">Montant HT</th>
                    <th className="text-left py-4 px-6 font-bold text-blue-900 dark:text-blue-100 uppercase tracking-wide">Montant TTC</th>
                    <th className="text-left py-4 px-6 font-bold text-blue-900 dark:text-blue-100 uppercase tracking-wide">Statut</th>
                    {onEdit && onDelete && (
                      <th className="text-left py-4 px-6 font-bold text-blue-900 dark:text-blue-100 uppercase tracking-wide">Actions</th>
                    )}
                  </tr>
                </thead>
                <tbody>
                  {filteredInvoices.map((invoice, index) => (
                    <tr key={invoice.id} className={`border-b border-blue-100 dark:border-blue-800 transition-all duration-200 ${
                      index % 2 === 0 
                        ? 'bg-white dark:bg-slate-900' 
                        : 'bg-blue-50/30 dark:bg-blue-900/10'
                    } hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 dark:hover:from-blue-950/20 dark:hover:to-indigo-950/20`}>
                      <td className="py-4 px-6 font-semibold">
                        <span className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-4 py-2 rounded-full text-sm font-medium shadow-md hover:shadow-lg transition-all duration-200">
                          {invoice.numero}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <div className="bg-white dark:bg-slate-800 p-3 rounded-lg border border-blue-100 dark:border-blue-800">
                          <p className="font-bold text-blue-900 dark:text-blue-100">
                            {invoice.order.client.prenom ? `${invoice.order.client.prenom} ${invoice.order.client.nom}` : invoice.order.client.nom}
                          </p>
                          <p className="text-sm text-blue-600 dark:text-blue-400 mt-1">
                            {invoice.order.client.email}
                          </p>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="bg-emerald-50 dark:bg-emerald-900/20 p-2 rounded-lg border border-emerald-200 dark:border-emerald-700">
                          <span className="text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                            {new Date(invoice.date_facture).toLocaleDateString()}
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="bg-emerald-100 dark:bg-emerald-900/30 p-2 rounded-lg border border-emerald-200 dark:border-emerald-700">
                          <span className="font-bold text-lg text-emerald-700 dark:text-emerald-300">
                            {parseFloat(invoice.montant_ht).toFixed(2)} €
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="bg-blue-100 dark:bg-blue-900/30 p-2 rounded-lg border border-blue-200 dark:border-blue-700">
                          <span className="font-bold text-lg text-blue-700 dark:text-blue-300">
                            {parseFloat(invoice.montant_ttc).toFixed(2)} €
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <Badge className={`${getStatusColor(invoice.statut)} text-sm font-semibold px-3 py-2 shadow-md`}>
                          {getStatusLabel(invoice.statut)}
                        </Badge>
                      </td>
                      {onEdit && onDelete && (
                        <td className="py-4 px-6">
                          <div className="flex space-x-2">
                            <Button 
                              onClick={() => onEdit(invoice)}
                              className="h-12 w-12 p-0 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-200 rounded-xl group"
                            >
                              <span className="sr-only">Modifier</span>
                              <svg className="h-6 w-6 text-white group-hover:scale-110 transition-transform duration-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                                <path d="m18.5 2.5 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                              </svg>
                            </Button>
                            <Button 
                              onClick={() => onDelete(invoice.id)}
                              className="h-12 w-12 p-0 bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-200 rounded-xl group"
                            >
                              <span className="sr-only">Supprimer</span>
                              <svg className="h-6 w-6 text-white group-hover:scale-110 transition-transform duration-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M3 6h18"/>
                                <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/>
                                <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>
                              </svg>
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
