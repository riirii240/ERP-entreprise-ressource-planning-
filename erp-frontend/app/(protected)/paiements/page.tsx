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
import { CreditCard, Plus, ArrowLeft, Loader2 } from "lucide-react"
import ExportButtons from "@/components/ExportButtons"
import PaymentCatalog from "@/components/PaymentCatalog"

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

export default function PaiementsPage() {
  const [payments, setPayments] = useState<Payment[]>([])
  const [invoices, setInvoices] = useState<Invoice[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [newPayment, setNewPayment] = useState({
    invoice_id: "",
    montant: "",
    mode: "carte",
    date_paiement: new Date().toISOString().split('T')[0]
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
      
      const [paymentsRes, invoicesRes] = await Promise.all([
        authFetch('payments'),
        authFetch('invoices')
      ])

      if (!paymentsRes.ok) {
        const errorText = await paymentsRes.text()
        console.error(`API Error ${paymentsRes.status}: ${paymentsRes.url}`, errorText)
        throw new Error(`Erreur ${paymentsRes.status}: ${paymentsRes.statusText}`)
      }

      if (!invoicesRes.ok) {
        const errorText = await invoicesRes.text()
        console.error(`API Error ${invoicesRes.status}: ${invoicesRes.url}`, errorText)
        throw new Error(`Erreur ${invoicesRes.status}: ${invoicesRes.statusText}`)
      }

      const [paymentsData, invoicesData] = await Promise.all([
        paymentsRes.json(),
        invoicesRes.json()
      ])

      setPayments(paymentsData)
      setInvoices(invoicesData)
    } catch (error: any) {
      setError(error.message || "Erreur lors du chargement des données")
    } finally {
      setLoading(false)
    }
  }

  const validateForm = () => {
    const errors: Record<string, string> = {}
    
    if (!newPayment.invoice_id) {
      errors.invoice_id = "La facture est requise"
    }

    if (!newPayment.montant || parseFloat(newPayment.montant) <= 0) {
      errors.montant = "Le montant doit être positif"
    }

    setValidationErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleCreatePayment = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)
    try {
      const paymentData = {
        invoice_id: parseInt(newPayment.invoice_id),
        montant: parseFloat(newPayment.montant),
        mode: newPayment.mode,
        date_paiement: newPayment.date_paiement
      }

      const response = await authFetch('payments', {
        method: 'POST',
        body: JSON.stringify(paymentData),
      })

      if (!response.ok) {
        const errorText = await response.text()
        console.error(`API Error ${response.status}: ${response.url}`, errorText)
        const errorData = await response.json()
        throw new Error(errorData.message || `Erreur ${response.status}`)
      }

      // Reset form and close modal
      setNewPayment({
        invoice_id: "",
        montant: "",
        mode: "carte",
        date_paiement: new Date().toISOString().split('T')[0]
      })
      setValidationErrors({})
      setIsCreateDialogOpen(false)
      
      // Reload data
      await loadData()
    } catch (error: any) {
      setError(error.message || "Erreur lors de la création du paiement")
    } finally {
      setIsSubmitting(false)
    }
  }

  const resetForm = () => {
    setNewPayment({
      invoice_id: "",
      montant: "",
      mode: "carte",
      date_paiement: new Date().toISOString().split('T')[0]
    })
    setValidationErrors({})
  }

  const getStatusColor = (statut: string) => {
    switch (statut) {
      case 'confirme':
        return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-200"
      case 'rejete':
        return "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-200"
      case 'annule':
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-200"
      default:
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-200"
    }
  }

  const getStatusLabel = (statut: string) => {
    switch (statut) {
      case 'confirme':
        return "Confirmé"
      case 'rejete':
        return "Rejeté"
      case 'annule':
        return "Annulé"
      default:
        return "En attente"
    }
  }

  const getModeLabel = (mode: string) => {
    switch (mode) {
      case 'carte':
        return "Carte bancaire"
      case 'virement':
        return "Virement"
      case 'cheque':
        return "Chèque"
      case 'especes':
        return "Espèces"
      default:
        return mode
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="mx-auto h-8 w-8 animate-spin text-blue-600" />
          <p className="mt-2 text-gray-600">Chargement des paiements...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-gradient-to-r from-white to-slate-50 dark:from-slate-800 dark:to-slate-900 shadow-lg border-b border-slate-200 dark:border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-6">
              <Button variant="ghost" onClick={() => router.push("/dashboard")} className="flex items-center space-x-2 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors duration-200">
                <ArrowLeft className="h-4 w-4" />
                <span>Retour</span>
              </Button>
              <div className="flex items-center space-x-3">
                <div className="h-12 w-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                  <svg className="h-7 w-7 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
                    <line x1="1" y1="10" x2="23" y2="10"/>
                  </svg>
                </div>
                                 <div>
                   <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-900 via-blue-800 to-indigo-700 dark:from-white dark:via-blue-200 dark:to-indigo-300 bg-clip-text text-transparent">
                     Gestion des Paiements
                   </h1>
                   <p className="text-sm text-slate-600 dark:text-slate-400">Suivi et gestion des transactions</p>
                 </div>
              </div>
            </div>
            
            <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
              <DialogTrigger asChild>
                <Button className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 px-6 py-3 rounded-xl">
                  <Plus className="h-5 w-5" />
                  <span className="font-semibold">Nouveau paiement</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                  <DialogTitle>Ajouter un nouveau paiement</DialogTitle>
                  <DialogDescription>
                    Enregistrez un paiement pour une facture.
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleCreatePayment} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="invoice_id">Facture *</Label>
                    <Select value={newPayment.invoice_id} onValueChange={(value: string) => setNewPayment({ ...newPayment, invoice_id: value })}>
                      <SelectTrigger className={validationErrors.invoice_id ? "border-red-500" : ""}>
                        <SelectValue placeholder="Sélectionner une facture" />
                      </SelectTrigger>
                      <SelectContent>
                        {invoices.map((invoice) => (
                          <SelectItem key={invoice.id} value={invoice.id.toString()}>
                            {invoice.numero} - {invoice.order.client.prenom ? `${invoice.order.client.prenom} ${invoice.order.client.nom}` : invoice.order.client.nom} ({parseFloat(invoice.montant_ttc).toFixed(2)} €)
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {validationErrors.invoice_id && (
                      <p className="text-sm text-red-500">{validationErrors.invoice_id}</p>
                    )}
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="montant">Montant *</Label>
                      <Input
                        id="montant"
                        type="number"
                        step="0.01"
                        min="0"
                        placeholder="0.00"
                        value={newPayment.montant}
                        onChange={(e) => setNewPayment({ ...newPayment, montant: e.target.value })}
                        className={validationErrors.montant ? "border-red-500" : ""}
                      />
                      {validationErrors.montant && (
                        <p className="text-sm text-red-500">{validationErrors.montant}</p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="mode">Mode de paiement</Label>
                      <Select value={newPayment.mode} onValueChange={(value: string) => setNewPayment({ ...newPayment, mode: value })}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="carte">Carte bancaire</SelectItem>
                          <SelectItem value="virement">Virement</SelectItem>
                          <SelectItem value="cheque">Chèque</SelectItem>
                          <SelectItem value="especes">Espèces</SelectItem>
                          <SelectItem value="autre">Autre</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="date_paiement">Date de paiement</Label>
                    <Input
                      id="date_paiement"
                      type="date"
                      value={newPayment.date_paiement}
                      onChange={(e) => setNewPayment({ ...newPayment, date_paiement: e.target.value })}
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
                        "Ajouter le paiement"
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
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30 border-blue-200 dark:border-blue-700 shadow-lg hover:shadow-xl transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-blue-600 dark:text-blue-400">Total Paiements</p>
                  <p className="text-3xl font-bold text-blue-900 dark:text-blue-100">{payments.length}</p>
                </div>
                <div className="h-12 w-12 bg-blue-100 dark:bg-blue-800 rounded-full flex items-center justify-center shadow-lg">
                  <svg className="h-6 w-6 text-blue-600 dark:text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
                    <line x1="1" y1="10" x2="23" y2="10"/>
                  </svg>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-emerald-50 to-green-100 dark:from-emerald-900/30 dark:to-green-900/30 border-emerald-200 dark:border-emerald-700 shadow-lg hover:shadow-xl transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">Paiements Confirmés</p>
                  <p className="text-3xl font-bold text-emerald-900 dark:text-emerald-100">
                    {payments.filter(p => p.statut === 'confirme').length}
                  </p>
                </div>
                <div className="h-12 w-12 bg-emerald-100 dark:bg-emerald-800 rounded-full flex items-center justify-center shadow-lg">
                  <svg className="h-6 w-6 text-emerald-600 dark:text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                    <polyline points="22,4 12,14.01 9,11.01"/>
                  </svg>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-amber-50 to-orange-100 dark:from-amber-900/30 dark:to-amber-900/30 border-amber-200 dark:border-amber-700 shadow-lg hover:shadow-xl transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-amber-600 dark:text-amber-400">En Attente</p>
                  <p className="text-3xl font-bold text-amber-900 dark:text-amber-100">
                    {payments.filter(p => p.statut === 'en_attente').length}
                  </p>
                </div>
                <div className="h-12 w-12 bg-amber-100 dark:bg-amber-800 rounded-full flex items-center justify-center shadow-lg">
                  <svg className="h-6 w-6 text-amber-600 dark:text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"/>
                    <polyline points="12,6 12,12 16,14"/>
                  </svg>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-violet-100 dark:from-purple-900/30 dark:to-violet-900/30 border-purple-200 dark:border-purple-700 shadow-lg hover:shadow-xl transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-purple-600 dark:text-purple-400">Montant Total</p>
                  <p className="text-3xl font-bold text-purple-900 dark:text-purple-100">
                    {payments.reduce((sum, p) => sum + parseFloat(p.montant), 0).toFixed(2)} €
                  </p>
                </div>
                <div className="h-12 w-12 bg-purple-100 dark:bg-purple-800 rounded-full flex items-center justify-center shadow-lg">
                  <svg className="h-6 w-6 text-purple-600 dark:text-purple-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="12" y1="1" x2="12" y2="23"/>
                    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
                  </svg>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mb-8 flex justify-between items-start">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Gestion des paiements</h2>
            <p className="mt-2 text-gray-600 dark:text-gray-400">
              Suivez vos paiements et gérez le statut de vos factures
            </p>
          </div>
          {payments.length > 0 && (
            <ExportButtons 
              data={payments.map(payment => ({
                "ID": payment.id,
                "Facture": payment.invoice.numero,
                "Client": payment.invoice.order.client.prenom ? `${payment.invoice.order.client.prenom} ${payment.invoice.order.client.nom}` : payment.invoice.order.client.nom,
                "Montant": `${parseFloat(payment.montant).toFixed(2)} €`,
                "Mode": payment.mode || "",
                "Date paiement": payment.date_paiement ? new Date(payment.date_paiement).toLocaleDateString() : "",
                "Statut": payment.statut,
                "Date création": new Date(payment.created_at).toLocaleDateString()
              }))}
              filename="paiements"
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

        {/* Payment Catalog Component */}
        <PaymentCatalog
          payments={payments}
          onCreateNew={() => setIsCreateDialogOpen(true)}
        />
      </main>
    </div>
  )
}