"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { authFetch } from "@/lib/api"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { FileText, Plus, ArrowLeft, Loader2 } from "lucide-react"
import ExportButtons from "@/components/ExportButtons"
import InvoiceCatalog from "@/components/InvoiceCatalog"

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

export default function FacturesPage() {
  const [invoices, setInvoices] = useState<Invoice[]>([])
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [newInvoice, setNewInvoice] = useState({
    order_id: "",
    date_facture: new Date().toISOString().split('T')[0]
  })
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({})
  const router = useRouter()

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      setLoading(true)
      setError(null)
      
      const [invoicesRes, ordersRes] = await Promise.all([
        authFetch('invoices'),
        authFetch('orders')
      ])

      if (!invoicesRes.ok) {
        const errorText = await invoicesRes.text()
        console.error(`API Error ${invoicesRes.status}: ${invoicesRes.url}`, errorText)
        throw new Error(`Erreur ${invoicesRes.status}: ${invoicesRes.statusText}`)
      }

      if (!ordersRes.ok) {
        const errorText = await ordersRes.text()
        console.error(`API Error ${ordersRes.status}: ${ordersRes.url}`, errorText)
        throw new Error(`Erreur ${ordersRes.status}: ${ordersRes.statusText}`)
      }

      const [invoicesData, ordersData] = await Promise.all([
        invoicesRes.json(),
        ordersRes.json()
      ])

      setInvoices(invoicesData)
      setOrders(ordersData)
    } catch (error: any) {
      setError(error.message || "Erreur lors du chargement des données")
    } finally {
      setLoading(false)
    }
  }

  const validateForm = () => {
    const errors: Record<string, string> = {}
    
    if (!newInvoice.order_id) {
      errors.order_id = "La commande est requise"
    }
    
    setValidationErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleCreateInvoice = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }
    
    setIsSubmitting(true)
    try {
      const invoiceData = {
        order_id: parseInt(newInvoice.order_id),
        date_facture: newInvoice.date_facture
      }
      
      const response = await authFetch('invoices', {
        method: 'POST',
        body: JSON.stringify(invoiceData),
      })
      
      if (!response.ok) {
        const errorText = await response.text()
        console.error(`API Error ${response.status}: ${response.url}`, errorText)
        const errorData = await response.json()
        throw new Error(errorData.message || `Erreur ${response.status}`)
      }
      
      // Reset form and close modal
      setNewInvoice({
        order_id: "",
        date_facture: new Date().toISOString().split('T')[0]
      })
      setValidationErrors({})
      setIsCreateDialogOpen(false)
      
      // Reload invoices
      await loadData()
    } catch (error: any) {
      setError(error.message || "Erreur lors de la création de la facture")
    } finally {
      setIsSubmitting(false)
    }
  }

  const resetForm = () => {
    setNewInvoice({
      order_id: "",
      date_facture: new Date().toISOString().split('T')[0]
    })
    setValidationErrors({})
  }

  const getStatusColor = (statut: string) => {
    switch (statut) {
      case 'payee':
        return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-200"
      case 'partiellement_payee':
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-200"
      case 'annulee':
        return "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-200"
      case 'unpaid':
        return "bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-200"
      default:
        return "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-200"
    }
  }

  const getStatusLabel = (statut: string) => {
    switch (statut) {
      case 'payee':
        return "Payée"
      case 'partiellement_payee':
        return "Partiellement payée"
      case 'annulee':
        return "Annulée"
      case 'unpaid':
        return "Non payée"
      case 'envoyee':
        return "Envoyée"
      case 'brouillon':
        return "Brouillon"
      default:
        return statut.replace('_', ' ')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="mx-auto h-8 w-8 animate-spin text-blue-600" />
          <p className="mt-2 text-gray-600">Chargement des factures...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-gradient-to-r from-white via-red-50 to-orange-50 dark:from-slate-900 dark:via-red-900/20 dark:to-orange-900/20 shadow-xl border-b border-red-200 dark:border-red-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-24">
            <div className="flex items-center space-x-8">
              <Button 
                variant="ghost" 
                onClick={() => router.push("/dashboard")} 
                className="flex items-center space-x-3 hover:bg-red-100 dark:hover:bg-red-900/20 rounded-2xl px-6 py-3 transition-all duration-300 hover:scale-105"
              >
                <ArrowLeft className="h-6 w-6 text-red-600" />
                <span className="text-red-700 dark:text-red-300 font-semibold text-lg">Retour</span>
              </Button>
              <div className="flex items-center space-x-6">
                <div className="w-16 h-16 bg-gradient-to-br from-red-500 via-orange-500 to-amber-500 rounded-3xl flex items-center justify-center shadow-2xl transform rotate-12 hover:rotate-0 transition-all duration-500">
                  <FileText className="h-9 w-9 text-white" />
                </div>
                <div>
                  <h1 className="text-4xl font-bold bg-gradient-to-r from-red-600 via-orange-600 to-amber-600 dark:from-red-400 dark:via-orange-400 dark:to-amber-400 bg-clip-text text-transparent">
                    Factures
                  </h1>
                  <p className="text-red-600 dark:text-red-400 text-base font-semibold mt-1">
                    Gestion de la facturation
                  </p>
                </div>
              </div>
            </div>
            
            <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
              <DialogTrigger asChild>
                <Button className="flex items-center space-x-3 bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white shadow-2xl hover:shadow-2xl transition-all duration-300 rounded-2xl px-8 py-4 font-semibold text-lg">
                  <Plus className="h-6 w-6" />
                  <span>Nouvelle facture</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                  <DialogTitle>Créer une nouvelle facture</DialogTitle>
                  <DialogDescription>
                    Sélectionnez une commande pour générer une facture.
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleCreateInvoice} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="order_id">Commande *</Label>
                    <Select value={newInvoice.order_id} onValueChange={(value) => setNewInvoice({ ...newInvoice, order_id: value })}>
                      <SelectTrigger className={validationErrors.order_id ? "border-red-500" : ""}>
                        <SelectValue placeholder="Sélectionner une commande" />
                      </SelectTrigger>
                      <SelectContent>
                        {orders.map((order) => (
                          <SelectItem key={order.id} value={order.id.toString()}>
                            Commande #{order.id} - {order.client.prenom ? `${order.client.prenom} ${order.client.nom}` : order.client.nom} ({parseFloat(order.total_ttc).toFixed(2)} €)
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {validationErrors.order_id && (
                      <p className="text-sm text-red-500">{validationErrors.order_id}</p>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="date_facture">Date de facture</Label>
                    <Input
                      id="date_facture"
                      type="date"
                      value={newInvoice.date_facture}
                      onChange={(e) => setNewInvoice({ ...newInvoice, date_facture: e.target.value })}
                    />
                  </div>
                  <div className="flex justify-end space-x-2 pt-4">
                    <Button type="button" variant="outline" onClick={resetForm}>
                      Réinitialiser
                    </Button>
                    <Button type="button" variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                      Annuler
                    </Button>
                    <Button type="submit" disabled={isSubmitting}>
                      {isSubmitting ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Création...
                        </>
                      ) : (
                        "Créer la facture"
                      )}
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </header>

      {/* Stats Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          {/* Total Factures */}
          <Card className="bg-gradient-to-br from-red-50 to-orange-100 dark:from-red-900/30 dark:to-orange-900/30 border-red-200 dark:border-red-700 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-2 group">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-red-600 dark:text-red-400">Total Factures</p>
                  <p className="text-3xl font-bold text-red-900 dark:text-red-100">{invoices.length}</p>
                </div>
                <div className="h-12 w-12 bg-red-100 dark:bg-red-800 rounded-full flex items-center justify-center shadow-lg group-hover:rotate-12 transition-all duration-300">
                  <FileText className="h-6 w-6 text-red-600 dark:text-red-400" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Montant Total */}
          <Card className="bg-gradient-to-br from-orange-50 to-amber-100 dark:from-orange-900/30 dark:to-amber-900/30 border-orange-200 dark:border-orange-700 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-2 group">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-orange-600 dark:text-orange-400">Montant Total</p>
                  <p className="text-3xl font-bold text-orange-900 dark:text-orange-100">
                    {invoices.reduce((sum, invoice) => sum + parseFloat(invoice.montant_ttc), 0).toFixed(2)} €
                  </p>
                </div>
                <div className="h-12 w-12 bg-orange-100 dark:bg-orange-800 rounded-full flex items-center justify-center shadow-lg group-hover:rotate-12 transition-all duration-300">
                  <svg className="h-6 w-6 text-orange-600 dark:text-orange-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7H14a3.5 3.5 0 0 1 0 7H7"/>
                  </svg>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Factures Payées */}
          <Card className="bg-gradient-to-br from-emerald-50 to-green-100 dark:from-emerald-900/30 dark:to-green-900/30 border-emerald-200 dark:border-emerald-700 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-2 group">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">Factures Payées</p>
                  <p className="text-3xl font-bold text-emerald-900 dark:text-emerald-100">
                    {invoices.filter(inv => inv.statut === 'payee').length}
                  </p>
                </div>
                <div className="h-12 w-12 bg-emerald-100 dark:bg-emerald-800 rounded-full flex items-center justify-center shadow-lg group-hover:rotate-12 transition-all duration-300">
                  <svg className="h-6 w-6 text-emerald-600 dark:text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Factures Envoyées */}
          <Card className="bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30 border-blue-200 dark:border-blue-700 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-2 group">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-blue-600 dark:text-blue-400">Envoyées</p>
                  <p className="text-3xl font-bold text-blue-900 dark:text-blue-100">
                    {invoices.filter(inv => inv.statut === 'envoyee').length}
                  </p>
                </div>
                <div className="h-12 w-12 bg-blue-100 dark:bg-blue-800 rounded-full flex items-center justify-center shadow-lg group-hover:rotate-12 transition-all duration-300">
                  <svg className="h-6 w-6 text-blue-600 dark:text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 2H2v12h20V2zM2 22l4-4h16l-4 4z"/>
                  </svg>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Factures Brouillon */}
          <Card className="bg-gradient-to-br from-slate-50 to-gray-100 dark:from-slate-900/30 dark:to-gray-900/30 border-slate-200 dark:border-slate-700 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-2 group">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Brouillon</p>
                  <p className="text-3xl font-bold text-slate-900 dark:text-slate-100">
                    {invoices.filter(inv => inv.statut === 'brouillon').length}
                  </p>
                </div>
                <div className="h-12 w-12 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center shadow-lg group-hover:rotate-12 transition-all duration-300">
                  <svg className="h-6 w-6 text-slate-600 dark:text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                    <polyline points="14,2 14,8 20,8"/>
                    <line x1="16" y1="13" x2="8" y2="13"/>
                    <line x1="16" y1="17" x2="8" y2="17"/>
                    <polyline points="10,9 9,9 8,9"/>
                  </svg>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="mb-8 flex justify-between items-start">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Gestion des factures</h2>
          </div>
          {invoices.length > 0 && (
            <ExportButtons 
              data={invoices.map(invoice => ({
                "ID": invoice.id,
                "Numéro": invoice.numero,
                "Commande": invoice.order_id,
                "Client": invoice.order.client.prenom ? `${invoice.order.client.prenom} ${invoice.order.client.nom}` : invoice.order.client.nom,
                "Email client": invoice.order.client.email,
                "Date facture": new Date(invoice.date_facture).toLocaleDateString(),
                "Montant HT": `${parseFloat(invoice.montant_ht).toFixed(2)} €`,
                "Montant TTC": `${parseFloat(invoice.montant_ttc).toFixed(2)} €`,
                "Statut": invoice.statut,
                "Date création": new Date(invoice.created_at).toLocaleDateString()
              }))}
              filename="factures"
            />
          )}
        </div>

        {/* Error Display */}
        {error && (
          <Card className="mb-6 border-red-200 bg-red-50 dark:bg-red-900/20">
            <CardContent className="pt-6">
              <p className="text-red-800 dark:text-red-200">{error}</p>
            </CardContent>
          </Card>
        )}

        {/* Invoice Catalog Component */}
        <InvoiceCatalog
          invoices={invoices}
          onCreateNew={() => setIsCreateDialogOpen(true)}
        />
      </main>
    </div>
  )
}