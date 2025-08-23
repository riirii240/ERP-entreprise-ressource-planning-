"use client"

import { useState } from "react"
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
  CreditCard,
  CheckCircle,
  Clock,
  AlertCircle,
  Filter,
  Download,
  Eye,
  ArrowUpRight,
  ArrowDownLeft,
  Wallet,
} from "lucide-react"
import PaiementModal from "./PaiementModal"
import ExportButtons from "./ExportButtons"


interface Paiement {
  id: number
  numero: string
  type: "Entrant" | "Sortant"
  montant: number
  devise: string
  statut: "Réussi" | "En attente" | "Échoué" | "Annulé"
  methode: "Carte bancaire" | "Virement" | "PayPal" | "Chèque" | "Espèces"
  date: string
  description: string
  client?: string
  fournisseur?: string
  facture?: string
  frais?: number
}

const paiementsData: Paiement[] = [
  {
    id: 1,
    numero: "PAY-2024-001",
    type: "Entrant",
    montant: 1250.0,
    devise: "EUR",
    statut: "Réussi",
    methode: "Carte bancaire",
    date: "2024-01-15T10:30:00",
    description: "Paiement facture FAC-2024-001",
    client: "Jean Dupont",
    facture: "FAC-2024-001",
    frais: 12.5,
  },
  {
    id: 2,
    numero: "PAY-2024-002",
    type: "Sortant",
    montant: 890.5,
    devise: "EUR",
    statut: "En attente",
    methode: "Virement",
    date: "2024-01-18T14:15:00",
    description: "Paiement fournisseur - Matériel informatique",
    fournisseur: "TechSupply Corp",
    frais: 0,
  },
  {
    id: 3,
    numero: "PAY-2024-003",
    type: "Entrant",
    montant: 2100.0,
    devise: "EUR",
    statut: "Réussi",
    methode: "PayPal",
    date: "2024-01-20T09:45:00",
    description: "Paiement commande CMD-2024-003",
    client: "Pierre Durand",
    facture: "FAC-2024-003",
    frais: 63.0,
  },
  {
    id: 4,
    numero: "PAY-2024-004",
    type: "Entrant",
    montant: 675.25,
    devise: "EUR",
    statut: "Échoué",
    methode: "Carte bancaire",
    date: "2024-01-22T16:20:00",
    description: "Tentative de paiement - Carte expirée",
    client: "Sophie Leroy",
    facture: "FAC-2024-004",
    frais: 0,
  },
  {
    id: 5,
    numero: "PAY-2024-005",
    type: "Sortant",
    montant: 450.0,
    devise: "EUR",
    statut: "Réussi",
    methode: "Chèque",
    date: "2024-01-25T11:00:00",
    description: "Remboursement client - Retour produit",
    client: "Michel Bernard",
    frais: 0,
  },
  {
    id: 6,
    numero: "PAY-2024-006",
    type: "Entrant",
    montant: 3200.0,
    devise: "EUR",
    statut: "En attente",
    methode: "Virement",
    date: "2024-01-28T08:30:00",
    description: "Paiement facture entreprise",
    client: "Entreprise ABC",
    facture: "FAC-2024-006",
    frais: 0,
  },
]

export default function PaiementsPage() {
  const [paiements, setPaiements] = useState<Paiement[]>(paiementsData)
  const [loading, setLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [typeFilter, setTypeFilter] = useState<string>("all")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingPaiement, setEditingPaiement] = useState<Paiement | null>(null)
  const { showSuccess, showError } = useNotification()

  const handleAddPaiement = async (paiementData: Omit<Paiement, "id">) => {
    try {
      const newPaiement = {
        ...paiementData,
        id: Date.now(),
        numero: `PAY-2024-${String(paiements.length + 1).padStart(3, "0")}`,
      }
      setPaiements([...paiements, newPaiement])
      showSuccess("Paiement enregistré avec succès")
    } catch (error) {
      showError("Erreur lors de l'enregistrement du paiement")
    }
  }

  const handleEditPaiement = async (paiementData: Paiement) => {
    try {
      setPaiements(paiements.map((p) => (p.id === paiementData.id ? paiementData : p)))
      showSuccess("Paiement modifié avec succès")
    } catch (error) {
      showError("Erreur lors de la modification du paiement")
    }
  }

  const handleDeletePaiement = async (id: number) => {
    if (!confirm("Êtes-vous sûr de vouloir supprimer ce paiement ?")) return

    try {
      setPaiements(paiements.filter((p) => p.id !== id))
      showSuccess("Paiement supprimé avec succès")
    } catch (error) {
      showError("Erreur lors de la suppression du paiement")
    }
  }

  const filteredPaiements = paiements.filter((paiement) => {
    const matchesSearch =
      paiement.numero.toLowerCase().includes(searchTerm.toLowerCase()) ||
      paiement.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      paiement.client?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      paiement.fournisseur?.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesType = typeFilter === "all" || paiement.type === typeFilter
    const matchesStatus = statusFilter === "all" || paiement.statut === statusFilter

    return matchesSearch && matchesType && matchesStatus
  })

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      Réussi: { variant: "default" as const, icon: CheckCircle, color: "text-green-600" },
      "En attente": { variant: "secondary" as const, icon: Clock, color: "text-yellow-600" },
      Échoué: { variant: "destructive" as const, icon: AlertCircle, color: "text-red-600" },
      Annulé: { variant: "outline" as const, icon: AlertCircle, color: "text-gray-600" },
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

  const getTypeIcon = (type: string) => {
    return type === "Entrant" ? (
      <ArrowDownLeft className="h-4 w-4 text-green-600" />
    ) : (
      <ArrowUpRight className="h-4 w-4 text-red-600" />
    )
  }

  const getStats = () => {
    const entrants = paiements.filter((p) => p.type === "Entrant" && p.statut === "Réussi")
    const sortants = paiements.filter((p) => p.type === "Sortant" && p.statut === "Réussi")
    const enAttente = paiements.filter((p) => p.statut === "En attente")

    return {
      totalEntrants: entrants.reduce((sum, p) => sum + p.montant, 0),
      totalSortants: sortants.reduce((sum, p) => sum + p.montant, 0),
      enAttente: enAttente.reduce((sum, p) => sum + p.montant, 0),
      fraisTotaux: paiements.reduce((sum, p) => sum + (p.frais || 0), 0),
    }
  }

  const stats = getStats()

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
            Gestion des paiements
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Suivez tous vos flux financiers • {paiements.length} transactions au total
          </p>
        </div>
        <div className="flex space-x-3">
          <ExportButtons 
            data={paiements}
            filename="paiements"
          />
          <Button
            onClick={() => setIsModalOpen(true)}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
          >
            <Plus className="mr-2 h-4 w-4" />
            Nouveau paiement
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="glass-effect card-hover">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Encaissements</p>
                <p className="text-3xl font-bold text-green-600">{stats.totalEntrants.toLocaleString("fr-FR")} €</p>
                <p className="text-xs text-gray-500 mt-1">Paiements reçus</p>
              </div>
              <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-xl">
                <ArrowDownLeft className="h-6 w-6 text-green-600 dark:text-green-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-effect card-hover">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Décaissements</p>
                <p className="text-3xl font-bold text-red-600">{stats.totalSortants.toLocaleString("fr-FR")} €</p>
                <p className="text-xs text-gray-500 mt-1">Paiements effectués</p>
              </div>
              <div className="p-3 bg-red-100 dark:bg-red-900/20 rounded-xl">
                <ArrowUpRight className="h-6 w-6 text-red-600 dark:text-red-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-effect card-hover">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">En attente</p>
                <p className="text-3xl font-bold text-yellow-600">{stats.enAttente.toLocaleString("fr-FR")} €</p>
                <p className="text-xs text-gray-500 mt-1">À traiter</p>
              </div>
              <div className="p-3 bg-yellow-100 dark:bg-yellow-900/20 rounded-xl">
                <Clock className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-effect card-hover">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Frais totaux</p>
                <p className="text-3xl font-bold text-purple-600">{stats.fraisTotaux.toLocaleString("fr-FR")} €</p>
                <p className="text-xs text-gray-500 mt-1">Commissions</p>
              </div>
              <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-xl">
                <Wallet className="h-6 w-6 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="glass-effect">
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Rechercher par numéro, description, client..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-gray-50 dark:bg-gray-800 border-0"
              />
            </div>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-full sm:w-48 bg-gray-50 dark:bg-gray-800 border-0">
                <Filter className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les types</SelectItem>
                <SelectItem value="Entrant">Entrants</SelectItem>
                <SelectItem value="Sortant">Sortants</SelectItem>
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-48 bg-gray-50 dark:bg-gray-800 border-0">
                <SelectValue placeholder="Statut" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les statuts</SelectItem>
                <SelectItem value="Réussi">Réussi</SelectItem>
                <SelectItem value="En attente">En attente</SelectItem>
                <SelectItem value="Échoué">Échoué</SelectItem>
                <SelectItem value="Annulé">Annulé</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Payments Table */}
      <Card className="glass-effect">
        <CardHeader>
          <CardTitle className="flex items-center">
            <CreditCard className="mr-2 h-5 w-5 text-blue-600" />
            Historique des paiements
          </CardTitle>
          <CardDescription>
            {filteredPaiements.length} paiement{filteredPaiements.length > 1 ? "s" : ""} trouvé
            {filteredPaiements.length > 1 ? "s" : ""}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Numéro</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Montant</TableHead>
                  <TableHead>Méthode</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPaiements.map((paiement) => (
                  <TableRow key={paiement.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                    <TableCell className="font-medium">{paiement.numero}</TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        {getTypeIcon(paiement.type)}
                        <span className={paiement.type === "Entrant" ? "text-green-600" : "text-red-600"}>
                          {paiement.type}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center">
                        <Euro className="h-4 w-4 mr-1 text-gray-400" />
                        <span
                          className={`font-semibold ${paiement.type === "Entrant" ? "text-green-600" : "text-red-600"}`}
                        >
                          {paiement.type === "Entrant" ? "+" : "-"}
                          {paiement.montant.toFixed(2)} €
                        </span>
                      </div>
                      {paiement.frais && paiement.frais > 0 && (
                        <div className="text-xs text-gray-500">Frais: {paiement.frais.toFixed(2)} €</div>
                      )}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="text-xs">
                        {paiement.methode}
                      </Badge>
                    </TableCell>
                    <TableCell>{getStatusBadge(paiement.statut)}</TableCell>
                    <TableCell>
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-2 text-gray-400" />
                        <div>
                          <div className="text-sm">{new Date(paiement.date).toLocaleDateString("fr-FR")}</div>
                          <div className="text-xs text-gray-500">
                            {new Date(paiement.date).toLocaleTimeString("fr-FR", {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="max-w-xs">
                        <p className="text-sm truncate">{paiement.description}</p>
                        {paiement.client && <p className="text-xs text-gray-500">Client: {paiement.client}</p>}
                        {paiement.fournisseur && (
                          <p className="text-xs text-gray-500">Fournisseur: {paiement.fournisseur}</p>
                        )}
                        {paiement.facture && <p className="text-xs text-blue-600">Facture: {paiement.facture}</p>}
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
                            setEditingPaiement(paiement)
                            setIsModalOpen(true)
                          }}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-8 w-8 p-0 hover:bg-red-50 hover:text-red-600 bg-transparent"
                          onClick={() => handleDeletePaiement(paiement.id)}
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

      <PaiementModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setEditingPaiement(null)
        }}
        onSubmit={editingPaiement ? handleEditPaiement : handleAddPaiement}
        paiement={editingPaiement}
      />
    </div>
  )
}
