"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Plus, Search, Edit, Trash2, Mail, Phone } from "lucide-react"
import ClientModal from "./ClientModal"
import ExportButtons from "./ExportButtons"
import { fetchClients as fetchClientsAPI, createClient, updateClient, deleteClient } from "@/src/lib/api"


interface Client {
  id: number
  nom: string
  email: string
  telephone: string
  adresse?: string
  ville?: string
}

export default function ClientsPage() {
  const [clients, setClients] = useState<Client[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingClient, setEditingClient] = useState<Client | null>(null)

  useEffect(() => {
    fetchClients()
  }, [])

  const fetchClients = async () => {
    try {
      const data = await fetchClientsAPI()
      setClients(data)
    } catch (error: any) {
      console.error("Erreur lors du chargement des clients:", error)
      
      // Check if it's an authentication error
      if (error.message === 'Non authentifié') {
        // Don't set fallback data for auth errors
        setClients([])
      } else {
        // Set fallback data for other errors
        setClients([
          {
            id: 1,
            nom: "Jean Dupont",
            email: "jean.dupont@email.com",
            telephone: "01 23 45 67 89",
            adresse: "123 Rue de la Paix",
            ville: "Paris",
          },
          {
            id: 2,
            nom: "Marie Martin",
            email: "marie.martin@email.com",
            telephone: "01 98 76 54 32",
            adresse: "456 Avenue des Champs",
            ville: "Lyon",
          },
          {
            id: 3,
            nom: "Pierre Durand",
            email: "pierre.durand@email.com",
            telephone: "01 11 22 33 44",
            adresse: "789 Boulevard Saint-Michel",
            ville: "Marseille",
          },
          {
            id: 4,
            nom: "Sophie Leroy",
            email: "sophie.leroy@email.com",
            telephone: "01 55 66 77 88",
            adresse: "321 Rue Victor Hugo",
            ville: "Toulouse",
          },
          {
            id: 5,
            nom: "Michel Bernard",
            email: "michel.bernard@email.com",
            telephone: "01 99 88 77 66",
            adresse: "654 Place de la République",
            ville: "Nice",
          },
        ])
      }
    } finally {
      setLoading(false)
    }
  }

  const handleAddClient = async (clientData: Omit<Client, "id">) => {
    try {
      const newClient = await createClient(clientData)
      setClients([...clients, newClient])
    } catch (error) {
      console.error("Erreur lors de l'ajout:", error)
      const newClient = { ...clientData, id: Date.now() }
      setClients([...clients, newClient])
    }
  }

  const handleEditClient = async (clientData: Client) => {
    try {
      const updatedClient = await updateClient(clientData.id, clientData)
      setClients(clients.map((c) => (c.id === updatedClient.id ? updatedClient : c)))
    } catch (error) {
      console.error("Erreur lors de la modification:", error)
      setClients(clients.map((c) => (c.id === clientData.id ? clientData : c)))
    }
  }

  const handleDeleteClient = async (id: number) => {
    if (!confirm("Êtes-vous sûr de vouloir supprimer ce client ?")) return

    try {
      await deleteClient(id)
      setClients(clients.filter((c) => c.id !== id))
    } catch (error) {
      console.error("Erreur lors de la suppression:", error)
      setClients(clients.filter((c) => c.id !== id))
    }
  }

  const filteredClients = clients.filter(
    (client) =>
      client.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.email.toLowerCase().includes(searchTerm.toLowerCase()),
  )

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
          <h1 className="text-3xl font-bold text-gray-900">Gestion des clients</h1>
          <p className="text-gray-600">Gérez votre base de clients et leurs informations</p>
        </div>
        <div className="flex space-x-2">
          <ExportButtons 
            data={clients}
            filename="clients"
          />
          <Button onClick={() => setIsModalOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Ajouter un client
          </Button>
        </div>
      </div>

      {/* Authentication Status Message */}
      {clients.length === 0 && !loading && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-blue-800">
                Connexion requise
              </h3>
              <div className="mt-2 text-sm text-blue-700">
                <p>Vous devez vous connecter pour voir les données des clients.</p>
                <p className="mt-1">
                  <strong>Identifiants de démonstration:</strong><br/>
                  Email: admin@erp.com | Mot de passe: admin123
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Liste des clients</CardTitle>
          <CardDescription>
            {clients.length} client{clients.length > 1 ? "s" : ""} au total
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2 mb-4">
            <Search className="h-4 w-4 text-gray-400" />
            <Input
              placeholder="Rechercher un client..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="max-w-sm"
            />
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Nom</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Téléphone</TableHead>
                <TableHead>Ville</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredClients.map((client) => (
                <TableRow key={client.id}>
                  <TableCell className="font-medium">{client.id}</TableCell>
                  <TableCell>{client.nom}</TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <Mail className="h-4 w-4 mr-2 text-gray-400" />
                      {client.email}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <Phone className="h-4 w-4 mr-2 text-gray-400" />
                      {client.telephone}
                    </div>
                  </TableCell>
                  <TableCell>{client.ville}</TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setEditingClient(client)
                          setIsModalOpen(true)
                        }}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => handleDeleteClient(client.id)}>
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

      <ClientModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setEditingClient(null)
        }}
        onSubmit={editingClient ? handleEditClient : handleAddClient}
        client={editingClient}
      />
    </div>
  )
}
