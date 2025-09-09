"use client"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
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
  Eye,
  RefreshCw,
  TrendingUp,
} from "lucide-react"
import CommandeModal from "./CommandeModal"
import ExportButtons from "./ExportButtons"
import { fetchOrders, createOrder, updateOrder, deleteOrder } from "@/lib/api"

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

export default function CommandesPage() {
  const [commandes, setCommandes] = useState<Commande[]>([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingCommande, setEditingCommande] = useState<Commande | null>(null)
  const { showSuccess, showError } = useNotification()

  useEffect(() => {
    fetchCommandes()
  }, [])

  const fetchCommandes = async () => {
    try {
      setLoading(true)
      const data = await fetchOrders()
      setCommandes(data)
    } catch (error: any) {
      console.error('Erreur lors de la récupération des commandes:', error)
      // Check if it's an authentication error
      if (error.message === 'Non authentifié') {
        // Don't set fallback data for auth errors
        setCommandes([])
      } else {
        // Set fallback data for other errors
        setCommandes([
          {
            id: 1,
            numero: "CMD-001",
            client: "Jean Dupont",
            produits: [{ nom: "Produit A", quantite: 2, prix: 25.50 }],
            montantTotal: 51.00,
            statut: "En attente",
            dateCommande: "2024-01-15",
            adresseLivraison: "123 Rue de la Paix, Paris",
            methodePaiement: "Carte bancaire"
          },
          {
            id: 2,
            numero: "CMD-002",
            client: "Marie Martin",
            produits: [{ nom: "Produit B", quantite: 1, prix: 45.00 }],
            montantTotal: 45.00,
            statut: "Confirmée",
            dateCommande: "2024-01-14",
            adresseLivraison: "456 Avenue des Champs, Lyon",
            methodePaiement: "Virement"
          },
          {
            id: 3,
            numero: "CMD-003",
            client: "Pierre Durand",
            produits: [{ nom: "Produit C", quantite: 3, prix: 15.75 }],
            montantTotal: 47.25,
            statut: "Expédiée",
            dateCommande: "2024-01-13",
            adresseLivraison: "789 Boulevard Saint-Michel, Marseille",
            methodePaiement: "Chèque"
          }
        ])
      }
    } finally {
      setLoading(false)
    }
  }

  const handleRefresh = () => {
    setRefreshing(true)
    fetchCommandes().finally(() => setRefreshing(false))
  }

  const handleAddCommande = async (commandeData: Omit<Commande, "id">) => {
    try {
      const newCommande = await createOrder(commandeData)
      setCommandes([...commandes, newCommande])
      showSuccess("Commande ajoutée avec succès")
    } catch (error) {
      console.error('Erreur lors de l\'ajout de la commande:', error)
      showError("Erreur lors de l'ajout de la commande")
      const newCommande = { ...commandeData, id: Date.now() }
      setCommandes([...commandes, newCommande])
    }
  }

  const handleEditCommande = async (commandeData: Commande) => {
    try {
      const updatedCommande = await updateOrder(commandeData.id, commandeData)
      setCommandes(commandes.map((c) => (c.id === commandeData.id ? updatedCommande : c)))
      showSuccess("Commande modifiée avec succès")
    } catch (error) {
      console.error('Erreur lors de la modification de la commande:', error)
      showError("Erreur lors de la modification de la commande")
      setCommandes(commandes.map((c) => (c.id === commandeData.id ? commandeData : c)))
    }
  }

  const handleDeleteCommande = async (id: number) => {
    if (!confirm("Êtes-vous sûr de vouloir supprimer cette commande ?")) return
    try {
      await deleteOrder(id)
      setCommandes(commandes.filter((c) => c.id !== id))
      showSuccess("Commande supprimée avec succès")
    } catch (error) {
      console.error('Erreur lors de la suppression de la commande:', error)
      showError("Erreur lors de la suppression de la commande")
      setCommandes(commandes.filter((c) => c.id !== id))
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
      "En attente": { icon: Clock, bg: "bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-200" },
      Confirmée: { icon: CheckCircle, bg: "bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-200" },
      Expédiée: { icon: Truck, bg: "bg-purple-100 dark:bg-purple-900/20 text-purple-800 dark:text-purple-200" },
      Livrée: { icon: CheckCircle, bg: "bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-200" },
      Annulée: { icon: AlertCircle, bg: "bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-200" },
    }
    const config = statusConfig[status as keyof typeof statusConfig]
    const Icon = config.icon
    return (
      <Badge className={`flex items-center space-x-1 ${config.bg}`}>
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

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="flex flex-col items-center space-y-4">
          <div className="relative">
            <div className="w-12 h-12 border-4 border-purple-200 rounded-full animate-spin"></div>
            <div className="w-12 h-12 border-4 border-purple-600 border-t-transparent rounded-full animate-spin absolute top-0 left-0"></div>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-300">Chargement des commandes...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header amélioré et harmonisé */}
      <div className="space-y-6">
        {/* Titre principal et description */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Gestion des commandes
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Suivez et gérez toutes vos commandes • {commandes.length} commande{commandes.length > 1 ? "s" : ""} au total
            </p>
          </div>
          
          {/* Actions principales */}
          <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3">
            <div className="flex space-x-2">
              <ExportButtons 
                data={commandes}
                filename="commandes"
              />
              <Button
                onClick={handleRefresh}
                disabled={refreshing}
                className="hover:bg-gray-50 dark:hover:bg-gray-800 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700 border"
              >
                <RefreshCw className={`mr-2 h-4 w-4 ${refreshing ? "animate-spin" : ""}`} />
                Actualiser
              </Button>
            </div>
            <Button 
              onClick={() => setIsModalOpen(true)}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-200"
            >
              <Plus className="mr-2 h-4 w-4" />
              Nouvelle commande
            </Button>
          </div>
        </div>

        {/* Barre d'informations contextuelles */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="flex items-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-700">
            <div className="p-2 bg-blue-100 dark:bg-blue-800 rounded-lg mr-3">
              <Package className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-blue-900 dark:text-blue-100">Total commandes</p>
              <p className="text-lg font-bold text-blue-700 dark:text-blue-300">{commandes.length}</p>
            </div>
          </div>
          
          <div className="flex items-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-700">
            <div className="p-2 bg-green-100 dark:bg-green-800 rounded-lg mr-3">
              <Euro className="h-5 w-5 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-green-900 dark:text-green-100">Chiffre d'affaires</p>
              <p className="text-lg font-bold text-green-700 dark:text-green-300">
                {commandes.reduce((sum, cmd) => sum + cmd.montantTotal, 0).toFixed(2)} €
              </p>
            </div>
          </div>
          
          <div className="flex items-center p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-700">
            <div className="p-2 bg-yellow-100 dark:bg-yellow-800 rounded-lg mr-3">
              <Clock className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-yellow-900 dark:text-yellow-100">En attente</p>
              <p className="text-lg font-bold text-yellow-700 dark:text-yellow-300">{stats["En attente"] || 0}</p>
            </div>
          </div>
          
          <div className="flex items-center p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-700">
            <div className="p-2 bg-purple-100 dark:bg-purple-800 rounded-lg mr-3">
              <Truck className="h-5 w-5 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-purple-900 dark:text-purple-100">En cours</p>
              <p className="text-lg font-bold text-purple-700 dark:text-purple-300">
                {(stats["Confirmée"] || 0) + (stats["Expédiée"] || 0)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Authentication Status Message */}
      {commandes.length === 0 && !loading && (
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border border-blue-200 dark:border-blue-700 rounded-xl p-6 mb-6 shadow-sm">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                <svg className="h-6 w-6 text-blue-600 dark:text-blue-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-semibold text-blue-800 dark:text-blue-200">
                Connexion requise
              </h3>
              <div className="mt-2 text-blue-700 dark:text-blue-300">
                <p>Vous devez vous connecter pour voir les données des commandes.</p>
                <p className="mt-2">
                  <strong>Identifiants de démonstration:</strong><br/>
                  Email: admin@erp.com | Mot de passe: admin123
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Stats Cards détaillées */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
        <Card className="bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-all duration-200 hover:scale-105">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">{stats["En attente"] || 0}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">En attente</p>
              </div>
              <div className="p-3 bg-yellow-100 dark:bg-yellow-900/20 rounded-xl">
                <Clock className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
              </div>
            </div>
            <div className="flex items-center mt-3">
              <TrendingUp className="h-4 w-4 text-yellow-500 mr-1" />
              <p className="text-xs text-yellow-600 dark:text-yellow-400">+5% ce mois</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-all duration-200 hover:scale-105">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">{stats["Confirmée"] || 0}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Confirmées</p>
              </div>
              <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-xl">
                <CheckCircle className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
            <div className="flex items-center mt-3">
              <TrendingUp className="h-4 w-4 text-blue-500 mr-1" />
              <p className="text-xs text-blue-600 dark:text-blue-400">+12% ce mois</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-all duration-200 hover:scale-105">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">{stats["Expédiée"] || 0}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Expédiées</p>
              </div>
              <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-xl">
                <Truck className="h-6 w-6 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
            <div className="flex items-center mt-3">
              <TrendingUp className="h-4 w-4 text-purple-500 mr-1" />
              <p className="text-xs text-purple-600 dark:text-purple-400">+8% ce mois</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-all duration-200 hover:scale-105">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">{stats["Livrée"] || 0}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Livrées</p>
              </div>
              <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-xl">
                <CheckCircle className="h-6 w-6 text-green-600 dark:text-green-400" />
              </div>
            </div>
            <div className="flex items-center mt-3">
              <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
              <p className="text-xs text-green-600 dark:text-green-400">+15% ce mois</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-all duration-200 hover:scale-105">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">{stats["Annulée"] || 0}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Annulées</p>
              </div>
              <div className="p-3 bg-red-100 dark:bg-red-900/20 rounded-xl">
                <AlertCircle className="h-6 w-6 text-red-600 dark:text-red-400" />
              </div>
            </div>
            <div className="flex items-center mt-3">
              <TrendingUp className="h-4 w-4 text-red-500 mr-1" />
              <p className="text-xs text-red-600 dark:text-red-400">-3% ce mois</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Commands List Card */}
      <Card className="bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700 shadow-lg">
        <CardHeader className="border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                <Package className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <CardTitle className="text-xl font-semibold text-gray-900 dark:text-white">
                  Liste des commandes
                </CardTitle>
                <CardDescription className="text-gray-600 dark:text-gray-400">
                  {filteredCommandes.length} commande{filteredCommandes.length > 1 ? "s" : ""} trouvée{filteredCommandes.length > 1 ? "s" : ""}
                </CardDescription>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-6">
          {/* Filters and Search */}
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                placeholder="Rechercher par numéro ou client..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 h-12 bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-48 h-12 bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                <Filter className="mr-2 h-5 w-5" />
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

          {/* Table */}
          <div className="overflow-hidden rounded-lg border border-gray-200 dark:border-gray-700">
            <Table>
              <TableHeader>
                <TableRow className="bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                  <TableHead className="font-semibold text-gray-900 dark:text-white">Numéro</TableHead>
                  <TableHead className="font-semibold text-gray-900 dark:text-white">Client</TableHead>
                  <TableHead className="font-semibold text-gray-900 dark:text-white">Produits</TableHead>
                  <TableHead className="font-semibold text-gray-900 dark:text-white">Montant</TableHead>
                  <TableHead className="font-semibold text-gray-900 dark:text-white">Statut</TableHead>
                  <TableHead className="font-semibold text-gray-900 dark:text-white">Date commande</TableHead>
                  <TableHead className="font-semibold text-gray-900 dark:text-white">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCommandes.map((commande) => (
                  <TableRow key={commande.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors duration-150">
                    <TableCell className="font-medium text-gray-900 dark:text-white">{commande.numero}</TableCell>
                    <TableCell>
                      <div className="font-medium text-gray-900 dark:text-white">{commande.client}</div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        {commande.produits.slice(0, 2).map((produit, index) => (
                          <div key={index} className="text-sm text-gray-700 dark:text-gray-300">
                            {produit.nom} (x{produit.quantite})
                          </div>
                        ))}
                        {commande.produits.length > 2 && (
                          <div className="text-xs text-gray-500 dark:text-gray-400">+{commande.produits.length - 2} autres</div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center font-semibold text-gray-900 dark:text-white">
                        <Euro className="h-4 w-4 mr-1 text-gray-400" />
                        {commande.montantTotal.toFixed(2)} €
                      </div>
                    </TableCell>
                    <TableCell>
                      <Select
                        value={commande.statut}
                        onValueChange={(value: string) => handleStatusChange(commande.id, value as Commande["statut"])}
                      >
                        <SelectTrigger className="w-32 h-8 border-0 bg-transparent p-0 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors duration-150">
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
                      <div className="flex items-center text-gray-700 dark:text-gray-300">
                        <Calendar className="h-4 w-4 mr-2 text-gray-400" />
                        {new Date(commande.dateCommande).toLocaleDateString("fr-FR")}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        <Button 
                          className="h-8 w-8 p-0 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-all duration-150 border"
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button
                          className="h-8 w-8 p-0 hover:bg-green-50 hover:text-green-600 hover:border-green-200 transition-all duration-150 border"
                          onClick={() => {
                            setEditingCommande(commande)
                            setIsModalOpen(true)
                          }}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          className="h-8 w-8 p-0 hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-all duration-150 border"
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