import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Filter, X, Search, Calendar, Euro, User, CreditCard, TrendingUp, TrendingDown, Clock, Wallet } from "lucide-react"

interface Invoice {
  id: number
  numero: string
  montant_ttc: string
  statut: string
  order: {
    client: {
      nom: string
      prenom?: string
      email: string
    }
  }
}

interface Payment {
  id: number
  invoice_id: number
  montant: string
  mode?: string
  date_paiement?: string
  statut: string
  invoice: Invoice
  created_at: string
}

interface Filters {
  search: string
  type: string
  statut: string
}

interface PaymentCatalogProps {
  payments: Payment[]
  onEdit?: (payment: Payment) => void
  onDelete?: (paymentId: number) => void
  onCreateNew?: () => void
}

export default function PaymentCatalog({ payments, onEdit, onDelete, onCreateNew }: PaymentCatalogProps) {
  const [filters, setFilters] = useState<Filters>({
    search: "",
    type: "all",
    statut: "all"
  })

  // Calculate summary metrics
  const summaryMetrics = useMemo(() => {
    const encaissements = payments
      .filter(p => p.statut === 'reussi' && parseFloat(p.montant) > 0)
      .reduce((sum, p) => sum + parseFloat(p.montant), 0)
    
    const decaissements = payments
      .filter(p => p.statut === 'reussi' && parseFloat(p.montant) < 0)
      .reduce((sum, p) => sum + Math.abs(parseFloat(p.montant)), 0)
    
    const enAttente = payments
      .filter(p => p.statut === 'en_attente')
      .reduce((sum, p) => sum + parseFloat(p.montant), 0)
    
    const fraisTotaux = payments
      .filter(p => p.statut === 'reussi')
      .reduce((sum, p) => sum + (parseFloat(p.montant) * 0.01), 0) // 1% fees example
    
    return { encaissements, decaissements, enAttente, fraisTotaux }
  }, [payments])

  // Get unique types and statuses
  const types = useMemo(() => {
    const paymentTypes = payments.map(p => parseFloat(p.montant) > 0 ? 'entrant' : 'sortant')
    return [...new Set(paymentTypes)].sort()
  }, [payments])

  const statuses = useMemo(() => {
    const stats = payments.map(p => p.statut).filter(Boolean) as string[]
    return [...new Set(stats)].sort()
  }, [payments])

  // Filtered payments
  const filteredPayments = useMemo(() => {
    return payments.filter(payment => {
      // Search filter
      if (filters.search && !payment.id.toString().includes(filters.search.toLowerCase()) && 
          !payment.invoice.numero.toLowerCase().includes(filters.search.toLowerCase()) &&
          !payment.invoice.order.client.nom.toLowerCase().includes(filters.search.toLowerCase()) &&
          !payment.invoice.order.client.email.toLowerCase().includes(filters.search.toLowerCase())) {
        return false
      }
      
      // Type filter
      if (filters.type !== "all") {
        const paymentType = parseFloat(payment.montant) > 0 ? 'entrant' : 'sortant'
        if (paymentType !== filters.type) {
          return false
        }
      }
      
      // Status filter
      if (filters.statut !== "all" && payment.statut !== filters.statut) {
        return false
      }
      
      return true
    })
  }, [payments, filters])

  const resetFilters = () => {
    setFilters({
      search: "",
      type: "all",
      statut: "all"
    })
  }

  const getStatusColor = (statut: string) => {
    switch (statut) {
      case "reussi": return "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-700"
      case "en_attente": return "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-200 border border-amber-200 dark:border-amber-700"
      case "annule": return "bg-slate-100 text-slate-800 dark:bg-slate-900/30 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
      case "echec": return "bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-200 border border-rose-200 dark:border-rose-700"
      default: return "bg-slate-100 text-slate-800 dark:bg-slate-900/30 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
    }
  }

  const getStatusLabel = (statut: string) => {
    switch (statut) {
      case "reussi": return "Réussi"
      case "en_attente": return "En attente"
      case "annule": return "Annulé"
      case "echec": return "Échec"
      default: return statut
    }
  }

  const getModeLabel = (mode: string) => {
    switch (mode) {
      case "carte": return "Carte bancaire"
      case "virement": return "Virement"
      case "especes": return "Espèces"
      case "cheque": return "Chèque"
      default: return mode
    }
  }

  const getTypeColor = (montant: string) => {
    return parseFloat(montant) > 0 ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-700" : "bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-200 border border-rose-200 dark:border-rose-700"
  }

  const getTypeLabel = (montant: string) => {
    return parseFloat(montant) > 0 ? "Entrant" : "Sortant"
  }

  const getTypeIcon = (montant: string) => {
    return parseFloat(montant) > 0 ? <TrendingDown className="h-3 w-3" /> : <TrendingUp className="h-3 w-3" />
  }

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Encaissements */}
        <Card className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/40 dark:to-teal-950/40 border-emerald-200 dark:border-emerald-700 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-300">Encaissements</p>
                <p className="text-3xl font-bold text-emerald-900 dark:text-emerald-100">
                  {summaryMetrics.encaissements.toFixed(0)} €
                </p>
                <p className="text-xs text-emerald-600 dark:text-emerald-400">Paiements reçus</p>
              </div>
              <div className="h-14 w-14 bg-gradient-to-br from-emerald-400 to-teal-500 dark:from-emerald-500 dark:to-teal-600 rounded-xl flex items-center justify-center shadow-lg">
                <TrendingDown className="h-7 w-7 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Décaissements */}
        <Card className="bg-gradient-to-br from-rose-50 to-pink-50 dark:from-rose-950/40 dark:to-pink-950/40 border-rose-200 dark:border-rose-700 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-rose-700 dark:text-rose-300">Décaissements</p>
                <p className="text-3xl font-bold text-rose-900 dark:text-rose-100">
                  {summaryMetrics.decaissements.toFixed(0)} €
                </p>
                <p className="text-xs text-rose-600 dark:text-rose-400">Paiements effectués</p>
              </div>
              <div className="h-14 w-14 bg-gradient-to-br from-rose-400 to-pink-500 dark:from-rose-500 dark:to-pink-600 rounded-xl flex items-center justify-center shadow-lg">
                <TrendingUp className="h-7 w-7 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* En attente */}
        <Card className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/40 dark:to-orange-950/40 border-amber-200 dark:border-amber-700 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-amber-700 dark:text-amber-300">En attente</p>
                <p className="text-3xl font-bold text-amber-900 dark:text-amber-100">
                  {summaryMetrics.enAttente.toFixed(1)} €
                </p>
                <p className="text-xs text-amber-600 dark:text-amber-400">À traiter</p>
              </div>
              <div className="h-14 w-14 bg-gradient-to-br from-amber-400 to-orange-500 dark:from-amber-500 dark:to-orange-600 rounded-xl flex items-center justify-center shadow-lg">
                <Clock className="h-7 w-7 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Frais totaux */}
        <Card className="bg-gradient-to-br from-violet-50 to-purple-50 dark:from-violet-950/40 dark:to-purple-950/40 border-violet-200 dark:border-violet-700 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-violet-700 dark:text-violet-300">Frais totaux</p>
                <p className="text-3xl font-bold text-violet-900 dark:text-violet-100">
                  {summaryMetrics.fraisTotaux.toFixed(1)} €
                </p>
                <p className="text-xs text-violet-600 dark:text-violet-400">Commissions</p>
              </div>
              <div className="h-14 w-14 bg-gradient-to-br from-violet-400 to-purple-500 dark:from-violet-500 dark:to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <Wallet className="h-7 w-7 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter Bar */}
      <Card className="bg-gradient-to-r from-slate-50 to-gray-50 dark:from-slate-900/50 dark:to-gray-900/50 border-slate-200 dark:border-slate-700 shadow-md">
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                placeholder="Rechercher par numéro, description, client..."
                value={filters.search}
                onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                className="pl-10 bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600 focus:border-blue-500 dark:focus:border-blue-400 focus:ring-blue-500 dark:focus:ring-blue-400"
              />
            </div>

            {/* Type Filter */}
            <Select value={filters.type} onValueChange={(value: string) => setFilters({ ...filters, type: value })}>
              <SelectTrigger className="w-40 bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600 focus:border-blue-500 dark:focus:border-blue-400">
                <SelectValue placeholder="Tous les types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les types</SelectItem>
                <SelectItem value="entrant">Entrant</SelectItem>
                <SelectItem value="sortant">Sortant</SelectItem>
              </SelectContent>
            </Select>

            {/* Status Filter */}
            <Select value={filters.statut} onValueChange={(value: string) => setFilters({ ...filters, statut: value })}>
              <SelectTrigger className="w-40 bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600 focus:border-blue-500 dark:focus:border-blue-400">
                <SelectValue placeholder="Tous les statuts" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les statuts</SelectItem>
                {statuses.map(statut => (
                  <SelectItem key={statut} value={statut}>{getStatusLabel(statut)}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Reset Button */}
            {(filters.search || filters.type !== "all" || filters.statut !== "all") && (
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
        </CardContent>
      </Card>

      {/* Payment History Table */}
      <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 shadow-lg">
        <CardHeader className="bg-gradient-to-r from-slate-50 to-gray-50 dark:from-slate-800 dark:to-gray-800 border-b border-slate-200 dark:border-slate-700">
          <CardTitle className="flex items-center space-x-2 text-slate-900 dark:text-slate-100">
            <Calendar className="h-5 w-5 text-blue-600" />
            <span>Historique des paiements</span>
          </CardTitle>
          <CardDescription className="text-slate-600 dark:text-slate-400">
            {filteredPayments.length} paiement(s) trouvé(s)
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          {filteredPayments.length === 0 ? (
            <div className="text-center py-16">
              <div className="mx-auto h-16 w-16 text-slate-300 dark:text-slate-600 mb-4">
                💳
              </div>
              <h3 className="text-lg font-medium text-slate-900 dark:text-slate-100">
                {payments.length === 0 ? "Aucun paiement" : "Aucun paiement ne correspond aux filtres"}
              </h3>
              <p className="mt-2 text-slate-500 dark:text-slate-400">
                {payments.length === 0 
                  ? "Commencez par créer votre premier paiement."
                  : "Essayez de modifier vos critères de recherche."
                }
              </p>
              {payments.length === 0 && onCreateNew && (
                <div className="mt-6">
                  <Button onClick={onCreateNew} className="bg-blue-600 hover:bg-blue-700 text-white">
                    Créer un paiement
                  </Button>
                </div>
              )}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gradient-to-r from-slate-50 to-gray-50 dark:from-slate-800 dark:to-gray-800 border-b border-slate-200 dark:border-slate-700">
                    <th className="text-left py-4 px-6 font-semibold text-slate-900 dark:text-slate-100">Numéro</th>
                    <th className="text-left py-4 px-6 font-semibold text-slate-900 dark:text-slate-100">Type</th>
                    <th className="text-left py-4 px-6 font-semibold text-slate-900 dark:text-slate-100">Montant</th>
                    <th className="text-left py-4 px-6 font-semibold text-slate-900 dark:text-slate-100">Méthode</th>
                    <th className="text-left py-4 px-6 font-semibold text-slate-900 dark:text-slate-100">Statut</th>
                    <th className="text-left py-4 px-6 font-semibold text-slate-900 dark:text-slate-100">Date</th>
                    <th className="text-left py-4 px-6 font-semibold text-slate-900 dark:text-slate-100">Description</th>
                    {onEdit && onDelete && (
                      <th className="text-left py-4 px-6 font-semibold text-slate-900 dark:text-slate-100">Actions</th>
                    )}
                  </tr>
                </thead>
                <tbody>
                  {filteredPayments.map((payment) => (
                    <tr key={payment.id} className="border-b border-slate-100 dark:border-slate-800 hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 dark:hover:from-blue-950/20 dark:hover:to-indigo-950/20 transition-colors duration-200">
                      <td className="py-4 px-6 font-semibold text-slate-900 dark:text-slate-100">
                        <span className="bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 px-3 py-1 rounded-full text-sm font-medium">
                          PAY-{payment.id.toString().padStart(3, '0')}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <Badge className={getTypeColor(payment.montant)}>
                          {getTypeIcon(payment.montant)}
                          <span className="ml-1 font-medium">{getTypeLabel(payment.montant)}</span>
                        </Badge>
                      </td>
                      <td className="py-4 px-6">
                        <div className="text-sm">
                          <span className={`font-bold text-lg ${parseFloat(payment.montant) > 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                            {parseFloat(payment.montant) > 0 ? '+' : ''}{parseFloat(payment.montant).toFixed(2)} €
                          </span>
                          <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                            Frais: {(parseFloat(payment.montant) * 0.01).toFixed(2)} €
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <Badge className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 font-medium">
                          {getModeLabel(payment.mode || '')}
                        </Badge>
                      </td>
                      <td className="py-4 px-6">
                        <Badge className={getStatusColor(payment.statut)}>
                          {getStatusLabel(payment.statut)}
                        </Badge>
                      </td>
                      <td className="py-4 px-6 text-sm text-slate-600 dark:text-slate-400">
                        <div className="font-medium">
                          {payment.date_paiement ? new Date(payment.date_paiement).toLocaleDateString() : "-"}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          {payment.date_paiement ? new Date(payment.date_paiement).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : ""}
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="text-sm">
                          <div className="font-semibold text-slate-900 dark:text-slate-100">
                            Paiement facture {payment.invoice.numero}
                          </div>
                          <div className="text-slate-600 dark:text-slate-400 mt-1">
                            Client: {payment.invoice.order.client.prenom ? `${payment.invoice.order.client.prenom} ${payment.invoice.order.client.nom}` : payment.invoice.order.client.nom}
                          </div>
                          <div className="text-blue-600 dark:text-blue-400 text-xs cursor-pointer hover:underline mt-1 font-medium">
                            Facture: {payment.invoice.numero}
                          </div>
                        </div>
                      </td>
                      {onEdit && onDelete && (
                        <td className="py-4 px-6">
                          <div className="flex space-x-2">
                            <Button variant="ghost" size="sm" className="h-9 w-9 p-0 hover:bg-blue-100 dark:hover:bg-blue-900/30 text-blue-600 dark:text-blue-400">
                              <span className="sr-only">Voir</span>
                              👁️
                            </Button>
                            <Button 
                              variant="ghost"
                              size="sm" 
                              className="h-9 w-9 p-0 hover:bg-amber-100 dark:hover:bg-amber-900/30 text-amber-600 dark:text-amber-400"
                              onClick={() => onEdit(payment)}
                            >
                              <span className="sr-only">Modifier</span>
                              ✏️
                            </Button>
                            <Button 
                              variant="ghost"
                              size="sm" 
                              className="h-9 w-9 p-0 hover:bg-rose-100 dark:hover:bg-rose-900/30 text-rose-600 dark:text-rose-400"
                              onClick={() => onDelete(payment.id)}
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
          )}
        </CardContent>
      </Card>
    </div>
  )
}
