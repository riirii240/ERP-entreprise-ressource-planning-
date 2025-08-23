"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useNotification } from "@/contexts/NotificationContext"
import {
  Plus,
  Search,
  Edit,
  Trash2,
  Calendar,
  Euro,
  Package,
  Truck,
  CheckCircle,
  Clock,
  AlertCircle,
  Filter,
  Download,
  Eye,
} from "lucide-react"
import CommandeModal from "./CommandeModal"
import ExportButtons from "./ExportButtons"
import { fetchOrders, createOrder, updateOrder, deleteOrder } from "@/src/lib/api"


interface Commande {
  id: number
  numero: string
  client: string
  produits: Array<{ nom: string; quantite: number; prix: number }>
  montantTotal: number
  statut: "En attente" | "Confirmée" | "Expédiée" | "Livrée" | "Annulée"
  dateCommande: string
  dateLivraison?: string
  adresseLivraison: string
  methodePaiement: string
  notes?: string
}

// Données statiques supprimées - maintenant récupérées depuis le backend

export default function CommandesPage() {
  const [commandes, setCommandes] = useState<Commande[]>([])
  const [loading, setLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingCommande, setEditingCommande] = useState<Commande | null>(null)
  const { showSuccess, showError } = useNotification()

  // Récupérer les commandes depuis le backend
  useEffect(() => {
    fetchCommandes()
  }, [])

  const fetchCommandes = async () => {
    try {
      setLoading(true)
      const data = await fetchOrders()
      setCommandes(data)
    } catch (error) {
      console.error('Erreur lors de la récupération des commandes:', error)
      showError("Erreur lors de la récupération des commandes")
    } finally {
      setLoading(false)
    }
  }

  const handleAddCommande = async (commandeData: Omit<Commande, "id">) => {
    try {
      setLoading(true)
      const newCommande = await createOrder(commandeData)
      setCommandes([...commandes, newCommande])
      showSuccess("Commande ajoutée avec succès")
      setIsModalOpen(false)
    } catch (error) {
      console.error('Erreur lors de l\'ajout de la commande:', error)
      showError("Erreur lors de l'ajout de la commande")
    } finally {
      setLoading(false)
    }
  }

  const handleEditCommande = async (commandeData: Commande) => {
    try {
      setLoading(true)
      const updatedCommande = await updateOrder(commandeData.id, commandeData)
      setCommandes(commandes.map((c) => (c.id === commandeData.id ? updatedCommande : c)))
      showSuccess("Commande modifiée avec succès")
      setIsModalOpen(false)
    } catch (error) {
      console.error('Erreur lors de la modification de la commande:', error)
      showError("Erreur lors de la modification de la commande")
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteCommande = async (id: number) => {
    if (!confirm("Êtes-vous sûr de vouloir supprimer cette commande ?")) return

    try {
      setLoading(true)
      await deleteOrder(id)
      setCommandes(commandes.filter((c) => c.id !== id))
      showSuccess("Commande supprimée avec succès")
    } catch (error) {
      console.error('Erreur lors de la suppression de la commande:', error)
      showError("Erreur lors de la suppression de la commande")
    } finally {
      setLoading(false)
    }
  }

  const handleStatusChange = async (id: number, newStatus: Commande["statut"]) => {
    try {
      setCommandes(commandes.map((c) => (c.id === id ? { ...c, statut: newStatus } : c)))
      showSuccess(`Statut mis à jour: ${newStatus}`)
    } catch (error) {
      showError("Erreur lors de la mise à jour du statut")
    }
  }

  const filteredCommandes = commandes.filter((commande) => {
    const matchesSearch =
      commande.numero.toLowerCase().includes(searchTerm.toLowerCase()) ||
      commande.client.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || commande.statut === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      "En attente": { variant: "secondary" as const, icon: Clock, color: "text-yellow-600" },
      Confirmée: { variant: "default" as const, icon: CheckCircle, color: "text-blue-600" },
      Expédiée: { variant: "default" as const, icon: Truck, color: "text-purple-600" },
      Livrée: { variant: "default" as const, icon: CheckCircle, color: "text-green-600" },
      Annulée: { variant: "destructive" as const, icon: AlertCircle, color: "text-red-600" },
    }

    const config = statusConfig[status as keyof typeof statusConfig]
    const Icon = config.icon

    return (
      <Badge variant={config.variant} className="flex items-center space-x-1">
        <Icon className="h-3 w-3" />
        <span>{status}</span>
      </Badge>
    )
  }

  const getStatusStats = () => {
    const stats = commandes.reduce(
      (acc, commande) => {
        acc[commande.statut] = (acc[commande.statut] || 0) + 1
        acc.total += 1
        return acc
      },
      {} as Record<string, number>,
    )
    return stats
  }

  const stats = getStatusStats()

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
            Gestion des commandes
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Suivez et gérez toutes vos commandes • {commandes.length} commandes au total
          </p>
        </div>
        <div className="flex space-x-3">
          <ExportButtons 
            data={commandes}
            filename="commandes"
          />
          <Button
            onClick={() => setIsModalOpen(true)}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
          >
            <Plus className="mr-2 h-4 w-4" />
            Nouvelle commande
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <Card className="glass-effect card-hover">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Clock className="h-4 w-4 text-yellow-600" />
              <div>
                <p className="text-2xl font-bold">{stats["En attente"] || 0}</p>
                <p className="text-xs text-gray-600 dark:text-gray-400">En attente</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-effect card-hover">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-blue-600" />
              <div>
                <p className="text-2xl font-bold">{stats["Confirmée"] || 0}</p>
                <p className="text-xs text-gray-600 dark:text-gray-400">Confirmées</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-effect card-hover">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Truck className="h-4 w-4 text-purple-600" />
              <div>
                <p className="text-2xl font-bold">{stats["Expédiée"] || 0}</p>
                <p className="text-xs text-gray-600 dark:text-gray-400">Expédiées</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-effect card-hover">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <div>
                <p className="text-2xl font-bold">{stats["Livrée"] || 0}</p>
                <p className="text-xs text-gray-600 dark:text-gray-400">Livrées</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-effect card-hover">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <AlertCircle className="h-4 w-4 text-red-600" />
              <div>
                <p className="text-2xl font-bold">{stats["Annulée"] || 0}</p>
                <p className="text-xs text-gray-600 dark:text-gray-400">Annulées</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card className="glass-effect">
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Rechercher par numéro ou client..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-gray-50 dark:bg-gray-800 border-0"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-48 bg-gray-50 dark:bg-gray-800 border-0">
                <Filter className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Filtrer par statut" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les statuts</SelectItem>
                <SelectItem value="En attente">En attente</SelectItem>
                <SelectItem value="Confirmée">Confirmée</SelectItem>
                <SelectItem value="Expédiée">Expédiée</SelectItem>
                <SelectItem value="Livrée">Livrée</SelectItem>
                <SelectItem value="Annulée">Annulée</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Commands Table */}
      <Card className="glass-effect">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center">
              <Package className="mr-2 h-5 w-5 text-blue-600" />
              Liste des commandes
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={fetchCommandes}
              disabled={loading}
              className="ml-4"
            >
              <div className="flex items-center space-x-2">
                {loading && <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>}
                <span>Actualiser</span>
              </div>
            </Button>
          </CardTitle>
          <CardDescription>
            {filteredCommandes.length} commande{filteredCommandes.length > 1 ? "s" : ""} trouvée
            {filteredCommandes.length > 1 ? "s" : ""}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Numéro</TableHead>
                  <TableHead>Client</TableHead>
                  <TableHead>Produits</TableHead>
                  <TableHead>Montant</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead>Date commande</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-8">
                      <div className="flex items-center justify-center space-x-2">
                        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
                        <span>Chargement des commandes...</span>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : filteredCommandes.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-8 text-gray-500">
                      Aucune commande trouvée
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredCommandes.map((commande) => (
                    <TableRow key={commande.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                    <TableCell className="font-medium">{commande.numero}</TableCell>
                    <TableCell>{commande.client}</TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        {commande.produits.slice(0, 2).map((produit, index) => (
                          <div key={index} className="text-sm">
                            {produit.nom} (x{produit.quantite})
                          </div>
                        ))}
                        {commande.produits.length > 2 && (
                          <div className="text-xs text-gray-500">+{commande.produits.length - 2} autres</div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center">
                        <Euro className="h-4 w-4 mr-1 text-gray-400" />
                        {commande.montantTotal.toFixed(2)} €
                      </div>
                    </TableCell>
                    <TableCell>
                      <Select
                        value={commande.statut}
                        onValueChange={(value) => handleStatusChange(commande.id, value as Commande["statut"])}
                      >
                        <SelectTrigger className="w-32 h-8 border-0 bg-transparent p-0">
                          {getStatusBadge(commande.statut)}
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="En attente">En attente</SelectItem>
                          <SelectItem value="Confirmée">Confirmée</SelectItem>
                          <SelectItem value="Expédiée">Expédiée</SelectItem>
                          <SelectItem value="Livrée">Livrée</SelectItem>
                          <SelectItem value="Annulée">Annulée</SelectItem>
                        </SelectContent>
                      </Select>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-2 text-gray-400" />
                        {new Date(commande.dateCommande).toLocaleDateString("fr-FR")}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm" className="h-8 w-8 p-0 bg-transparent">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-8 w-8 p-0 bg-transparent"
                          onClick={() => {
                            setEditingCommande(commande)
                            setIsModalOpen(true)
                          }}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-8 w-8 p-0 hover:bg-red-50 hover:text-red-600 bg-transparent"
                          onClick={() => handleDeleteCommande(commande.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <CommandeModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setEditingCommande(null)
        }}
        onSubmit={editingCommande ? handleEditCommande : handleAddCommande}
        commande={editingCommande}
      />
    </div>
  )
}
