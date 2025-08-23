"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Plus, Search, Edit, Trash2, Calendar, Euro } from "lucide-react"
import InvoiceModal from "./InvoiceModal"
import ExportButtons from "./ExportButtons"
import { fetchInvoices as fetchInvoicesAPI, createInvoice, updateInvoice, deleteInvoice } from "@/src/lib/api"

interface Invoice {
  id: number
  client: string
  montant: number
  date: string
  statut: "En attente" | "Payée" | "Annulée"
  numero?: string
}

export default function InvoicesPage() {
  const [invoices, setInvoices] = useState<Invoice[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingInvoice, setEditingInvoice] = useState<Invoice | null>(null)

  useEffect(() => {
    fetchInvoices()
  }, [])

  const fetchInvoices = async () => {
    try {
      const data = await fetchInvoicesAPI()
      setInvoices(data)
    } catch (error) {
      console.error("Erreur lors du chargement des factures:", error)
      // Données de fallback
      setInvoices([
        { id: 1, client: "Jean Dupont", montant: 1250.0, date: "2024-01-15", statut: "Payée", numero: "FAC-2024-001" },
        {
          id: 2,
          client: "Marie Martin",
          montant: 890.5,
          date: "2024-01-18",
          statut: "En attente",
          numero: "FAC-2024-002",
        },
        {
          id: 3,
          client: "Pierre Durand",
          montant: 2100.0,
          date: "2024-01-20",
          statut: "Payée",
          numero: "FAC-2024-003",
        },
        {
          id: 4,
          client: "Sophie Leroy",
          montant: 675.25,
          date: "2024-01-22",
          statut: "En attente",
          numero: "FAC-2024-004",
        },
        {
          id: 5,
          client: "Michel Bernard",
          montant: 1450.75,
          date: "2024-01-25",
          statut: "Annulée",
          numero: "FAC-2024-005",
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  const handleAddInvoice = async (invoiceData: Omit<Invoice, "id">) => {
    try {
      const newInvoice = await createInvoice(invoiceData)
      setInvoices([...invoices, newInvoice])
    } catch (error) {
      console.error("Erreur lors de l'ajout:", error)
      const newInvoice = {
        ...invoiceData,
        id: Date.now(),
        numero: `FAC-2024-${String(invoices.length + 1).padStart(3, "0")}`,
      }
      setInvoices([...invoices, newInvoice])
    }
  }

  const handleEditInvoice = async (invoiceData: Invoice) => {
    try {
      const updatedInvoice = await updateInvoice(invoiceData.id, invoiceData)
      setInvoices(invoices.map((i) => (i.id === updatedInvoice.id ? updatedInvoice : i)))
    } catch (error) {
      console.error("Erreur lors de la modification:", error)
      setInvoices(invoices.map((i) => (i.id === invoiceData.id ? invoiceData : i)))
    }
  }

  const handleDeleteInvoice = async (id: number) => {
    if (!confirm("Êtes-vous sûr de vouloir supprimer cette facture ?")) return

    try {
      await deleteInvoice(id)
      setInvoices(invoices.filter((i) => i.id !== id))
    } catch (error) {
      console.error("Erreur lors de la suppression:", error)
      setInvoices(invoices.filter((i) => i.id !== id))
    }
  }

  const filteredInvoices = invoices.filter(
    (invoice) =>
      invoice.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.numero?.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Payée":
        return (
          <Badge variant="default" className="bg-green-100 text-green-800">
            Payée
          </Badge>
        )
      case "En attente":
        return (
          <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
            En attente
          </Badge>
        )
      case "Annulée":
        return <Badge variant="destructive">Annulée</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("fr-FR")
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Gestion des factures</h1>
          <p className="text-gray-600">Gérez vos factures et paiements</p>
        </div>
        <div className="flex space-x-2">
          <ExportButtons 
            data={invoices}
            filename="factures"
          />
          <Button onClick={() => setIsModalOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Ajouter une facture
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Liste des factures</CardTitle>
          <CardDescription>
            {invoices.length} facture{invoices.length > 1 ? "s" : ""} au total
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2 mb-4">
            <Search className="h-4 w-4 text-gray-400" />
            <Input
              placeholder="Rechercher une facture..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="max-w-sm"
            />
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Numéro</TableHead>
                <TableHead>Client</TableHead>
                <TableHead>Montant</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredInvoices.map((invoice) => (
                <TableRow key={invoice.id}>
                  <TableCell className="font-medium">{invoice.numero}</TableCell>
                  <TableCell>{invoice.client}</TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <Euro className="h-4 w-4 mr-1 text-gray-400" />
                      {invoice.montant.toFixed(2)} €
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-2 text-gray-400" />
                      {formatDate(invoice.date)}
                    </div>
                  </TableCell>
                  <TableCell>{getStatusBadge(invoice.statut)}</TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setEditingInvoice(invoice)
                          setIsModalOpen(true)
                        }}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => handleDeleteInvoice(invoice.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <InvoiceModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setEditingInvoice(null)
        }}
        onSubmit={editingInvoice ? handleEditInvoice : handleAddInvoice}
        invoice={editingInvoice}
      />
    </div>
  )
}
