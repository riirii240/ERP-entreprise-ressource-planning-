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

interface Invoice {
  id: number
  numero: string
  montant_ttc: string
  statut: string
  order: {
    client: {
      nom: string
      prenom?: string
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
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" onClick={() => router.push("/dashboard")} className="flex items-center space-x-2">
                <ArrowLeft className="h-4 w-4" />
                <span>Retour</span>
              </Button>
              <div className="flex items-center space-x-2">
                <CreditCard className="h-6 w-6 text-blue-600" />
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Paiements</h1>
              </div>
            </div>
            
            <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
              <DialogTrigger asChild>
                <Button className="flex items-center space-x-2">
                  <Plus className="h-4 w-4" />
                  <span>Nouveau paiement</span>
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

        {/* Payments Table */}
        <Card>
          <CardHeader>
            <CardTitle>Liste des paiements</CardTitle>
            <CardDescription>
              {payments.length} paiement(s) trouvé(s)
            </CardDescription>
          </CardHeader>
          <CardContent>
            {payments.length === 0 ? (
              <div className="text-center py-12">
                <CreditCard className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">Aucun paiement</h3>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  Commencez par ajouter votre premier paiement.
                </p>
                <div className="mt-6">
                  <Button onClick={() => setIsCreateDialogOpen(true)}>
                    <Plus className="h-4 w-4 mr-2" />
                    Nouveau paiement
                  </Button>
                </div>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">ID</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Facture</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Client</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Montant</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Mode</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Date</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Statut</th>
                    </tr>
                  </thead>
                  <tbody>
                    {payments.map((payment) => (
                      <tr key={payment.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800">
                        <td className="py-3 px-4 font-medium text-gray-900 dark:text-white">#{payment.id}</td>
                        <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">{payment.invoice.numero}</td>
                        <td className="py-3 px-4">
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">
                              {payment.invoice.order.client.prenom ? `${payment.invoice.order.client.prenom} ${payment.invoice.order.client.nom}` : payment.invoice.order.client.nom}
                            </p>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">
                          {parseFloat(payment.montant).toFixed(2)} €
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">
                          {getModeLabel(payment.mode || '')}
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">
                          {payment.date_paiement ? new Date(payment.date_paiement).toLocaleDateString() : "-"}
                        </td>
                        <td className="py-3 px-4">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(payment.statut)}`}>
                            {getStatusLabel(payment.statut)}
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