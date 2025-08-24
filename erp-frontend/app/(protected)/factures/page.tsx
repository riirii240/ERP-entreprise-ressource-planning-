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
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" onClick={() => router.push("/dashboard")} className="flex items-center space-x-2">
                <ArrowLeft className="h-4 w-4" />
                <span>Retour</span>
              </Button>
              <div className="flex items-center space-x-2">
                <FileText className="h-6 w-6 text-blue-600" />
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Factures</h1>
              </div>
            </div>
            
            <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
              <DialogTrigger asChild>
                <Button className="flex items-center space-x-2">
                  <Plus className="h-4 w-4" />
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

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex justify-between items-start">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Gestion des factures</h2>
            <p className="mt-2 text-gray-600 dark:text-gray-400">
              Gérez vos factures et suivez leur statut de paiement
            </p>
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

        {/* Invoices Table */}
        <Card>
          <CardHeader>
            <CardTitle>Liste des factures</CardTitle>
            <CardDescription>
              {invoices.length} facture(s) trouvée(s)
            </CardDescription>
          </CardHeader>
          <CardContent>
            {invoices.length === 0 ? (
              <div className="text-center py-12">
                <FileText className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">Aucune facture</h3>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  Commencez par créer votre première facture.
                </p>
                <div className="mt-6">
                  <Button onClick={() => setIsCreateDialogOpen(true)}>
                    <Plus className="h-4 w-4 mr-2" />
                    Nouvelle facture
                  </Button>
                </div>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Numéro</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Commande</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Client</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Date</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Montant HT</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Montant TTC</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Statut</th>
                    </tr>
                  </thead>
                  <tbody>
                    {invoices.map((invoice) => (
                      <tr key={invoice.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800">
                        <td className="py-3 px-4 font-medium text-gray-900 dark:text-white">{invoice.numero}</td>
                        <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">#{invoice.order_id}</td>
                        <td className="py-3 px-4">
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">
                              {invoice.order.client.prenom ? `${invoice.order.client.prenom} ${invoice.order.client.nom}` : invoice.order.client.nom}
                            </p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">{invoice.order.client.email}</p>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">
                          {new Date(invoice.date_facture).toLocaleDateString()}
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">
                          {parseFloat(invoice.montant_ht).toFixed(2)} €
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">
                          {parseFloat(invoice.montant_ttc).toFixed(2)} €
                        </td>
                        <td className="py-3 px-4">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(invoice.statut)}`}>
                            {getStatusLabel(invoice.statut)}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  )
}