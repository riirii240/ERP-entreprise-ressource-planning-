"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { authFetch } from "@/lib/api"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Users, Plus, ArrowLeft, Edit, Trash2, Loader2 } from "lucide-react"
import ExportButtons from "@/components/ExportButtons"

interface Client {
  id: number
  nom: string
  prenom?: string
  email: string
  telephone?: string
  adresse?: string
  ville?: string
  pays?: string
  created_at: string
  updated_at: string
}

export default function ClientsPage() {
  const [clients, setClients] = useState<Client[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [editingClient, setEditingClient] = useState<Client | null>(null)
  const [newClient, setNewClient] = useState({
    nom: "",
    prenom: "",
    email: "",
    telephone: "",
    adresse: "",
    ville: "",
    pays: ""
  })
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({})
  const router = useRouter()

  useEffect(() => {
    loadClients()
  }, [])

  const loadClients = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await authFetch('clients')
      if (!response.ok) {
        const errorText = await response.text()
        console.error(`API Error ${response.status}: ${response.url}`, errorText)
        throw new Error(`Erreur ${response.status}: ${response.statusText}`)
      }
      const data = await response.json()
      setClients(data)
    } catch (error: any) {
      if (error.message === 'Non authentifié') {
        setError("Vous devez vous connecter pour voir les clients. Utilisez les identifiants de démonstration: admin@erp.com / admin123")
      } else {
        setError(error.message || "Erreur lors du chargement des clients")
      }
    } finally {
      setLoading(false)
    }
  }

  const validateForm = () => {
    const errors: Record<string, string> = {}
    
    if (!newClient.nom.trim()) {
      errors.nom = "Le nom est requis"
    }
    if (!newClient.email.trim()) {
      errors.email = "L'email est requis"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newClient.email)) {
      errors.email = "Format d'email invalide"
    }
    
    setValidationErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleCreateClient = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }
    
    setIsSubmitting(true)
    try {
      const clientData = {
        nom: newClient.nom.trim(),
        prenom: newClient.prenom.trim() || undefined,
        email: newClient.email.trim(),
        telephone: newClient.telephone.trim() || undefined,
        adresse: newClient.adresse.trim() || undefined,
        ville: newClient.ville.trim() || undefined,
        pays: newClient.pays.trim() || undefined
      }
      
      const response = await authFetch('clients', {
        method: 'POST',
        body: JSON.stringify(clientData),
      })
      
      if (!response.ok) {
        const errorText = await response.text()
        console.error(`API Error ${response.status}: ${response.url}`, errorText)
        const errorData = await response.json()
        throw new Error(errorData.message || `Erreur ${response.status}`)
      }
      
      // Reset form and close modal
      setNewClient({
        nom: "",
        prenom: "",
        email: "",
        telephone: "",
        adresse: "",
        ville: "",
        pays: ""
      })
      setValidationErrors({})
      setIsCreateDialogOpen(false)
      
      // Reload clients
      await loadClients()
    } catch (error: any) {
      setError(error.message || "Erreur lors de la création du client")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleEditClient = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!editingClient || !validateForm()) {
      return
    }
    
    setIsSubmitting(true)
    try {
      const clientData = {
        nom: newClient.nom.trim(),
        prenom: newClient.prenom.trim() || undefined,
        email: newClient.email.trim(),
        telephone: newClient.telephone.trim() || undefined,
        adresse: newClient.adresse.trim() || undefined,
        ville: newClient.ville.trim() || undefined,
        pays: newClient.pays.trim() || undefined
      }
      
      const response = await authFetch(`clients/${editingClient.id}`, {
        method: 'PUT',
        body: JSON.stringify(clientData),
      })
      
      if (!response.ok) {
        const errorText = await response.text()
        console.error(`API Error ${response.status}: ${response.url}`, errorText)
        const errorData = await response.json()
        throw new Error(errorData.message || `Erreur ${response.status}`)
      }
      
      // Reset form and close modal
      setNewClient({
        nom: "",
        prenom: "",
        email: "",
        telephone: "",
        adresse: "",
        ville: "",
        pays: ""
      })
      setValidationErrors({})
      setEditingClient(null)
      setIsEditDialogOpen(false)
      
      // Reload clients
      await loadClients()
    } catch (error: any) {
      setError(error.message || "Erreur lors de la modification du client")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDeleteClient = async (clientId: number) => {
    if (!confirm("Êtes-vous sûr de vouloir supprimer ce client ?")) {
      return
    }
    
    try {
      const response = await authFetch(`clients/${clientId}`, {
        method: 'DELETE',
      })
      
      if (!response.ok) {
        const errorText = await response.text()
        console.error(`API Error ${response.status}: ${response.url}`, errorText)
        throw new Error(`Erreur ${response.status}: ${response.statusText}`)
      }
      
      // Reload clients
      await loadClients()
    } catch (error: any) {
      setError(error.message || "Erreur lors de la suppression du client")
    }
  }

  const openEditDialog = (client: Client) => {
    setEditingClient(client)
    setNewClient({
      nom: client.nom,
      prenom: client.prenom || "",
      email: client.email,
      telephone: client.telephone || "",
      adresse: client.adresse || "",
      ville: client.ville || "",
      pays: client.pays || ""
    })
    setIsEditDialogOpen(true)
  }

  const resetForm = () => {
    setNewClient({
      nom: "",
      prenom: "",
      email: "",
      telephone: "",
      adresse: "",
      ville: "",
      pays: ""
    })
    setValidationErrors({})
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="mx-auto h-8 w-8 animate-spin text-blue-600" />
          <p className="mt-2 text-gray-600">Chargement des clients...</p>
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
                <Users className="h-6 w-6 text-blue-600" />
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Clients</h1>
              </div>
            </div>
            
            <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
              <DialogTrigger asChild>
                <Button className="flex items-center space-x-2">
                  <Plus className="h-4 w-4" />
                  <span>Nouveau client</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                  <DialogTitle>Créer un nouveau client</DialogTitle>
                  <DialogDescription>
                    Remplissez les informations du client. Les champs marqués d'un * sont obligatoires.
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleCreateClient} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="nom">Nom *</Label>
                      <Input
                        id="nom"
                        value={newClient.nom}
                        onChange={(e) => setNewClient({ ...newClient, nom: e.target.value })}
                        className={validationErrors.nom ? "border-red-500" : ""}
                      />
                      {validationErrors.nom && (
                        <p className="text-sm text-red-500">{validationErrors.nom}</p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="prenom">Prénom</Label>
                      <Input
                        id="prenom"
                        value={newClient.prenom}
                        onChange={(e) => setNewClient({ ...newClient, prenom: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={newClient.email}
                      onChange={(e) => setNewClient({ ...newClient, email: e.target.value })}
                      className={validationErrors.email ? "border-red-500" : ""}
                    />
                    {validationErrors.email && (
                      <p className="text-sm text-red-500">{validationErrors.email}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="telephone">Téléphone</Label>
                    <Input
                      id="telephone"
                      value={newClient.telephone}
                      onChange={(e) => setNewClient({ ...newClient, telephone: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="adresse">Adresse</Label>
                    <Textarea
                      id="adresse"
                      value={newClient.adresse}
                      onChange={(e) => setNewClient({ ...newClient, adresse: e.target.value })}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="ville">Ville</Label>
                      <Input
                        id="ville"
                        value={newClient.ville}
                        onChange={(e) => setNewClient({ ...newClient, ville: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="pays">Pays</Label>
                      <Input
                        id="pays"
                        value={newClient.pays}
                        onChange={(e) => setNewClient({ ...newClient, pays: e.target.value })}
                      />
                    </div>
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
                        "Créer le client"
                      )}
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>

            {/* Edit Client Dialog */}
            <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
              <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                  <DialogTitle>Modifier le client</DialogTitle>
                  <DialogDescription>
                    Modifiez les informations du client. Les champs marqués d'un * sont obligatoires.
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleEditClient} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="edit-nom">Nom *</Label>
                      <Input
                        id="edit-nom"
                        value={newClient.nom}
                        onChange={(e) => setNewClient({ ...newClient, nom: e.target.value })}
                        className={validationErrors.nom ? "border-red-500" : ""}
                      />
                      {validationErrors.nom && (
                        <p className="text-sm text-red-500">{validationErrors.nom}</p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="edit-prenom">Prénom</Label>
                      <Input
                        id="edit-prenom"
                        value={newClient.prenom}
                        onChange={(e) => setNewClient({ ...newClient, prenom: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="edit-email">Email *</Label>
                    <Input
                      id="edit-email"
                      type="email"
                      value={newClient.email}
                      onChange={(e) => setNewClient({ ...newClient, email: e.target.value })}
                      className={validationErrors.email ? "border-red-500" : ""}
                    />
                    {validationErrors.email && (
                      <p className="text-sm text-red-500">{validationErrors.email}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="edit-telephone">Téléphone</Label>
                    <Input
                      id="edit-telephone"
                      value={newClient.telephone}
                      onChange={(e) => setNewClient({ ...newClient, telephone: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="edit-adresse">Adresse</Label>
                    <Textarea
                      id="edit-adresse"
                      value={newClient.adresse}
                      onChange={(e) => setNewClient({ ...newClient, adresse: e.target.value })}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="edit-ville">Ville</Label>
                      <Input
                        id="edit-ville"
                        value={newClient.ville}
                        onChange={(e) => setNewClient({ ...newClient, ville: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="edit-pays">Pays</Label>
                      <Input
                        id="edit-pays"
                        value={newClient.pays}
                        onChange={(e) => setNewClient({ ...newClient, pays: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="flex justify-end space-x-2 pt-4">
                    <Button type="button" variant="outline" onClick={() => setIsEditDialogOpen(false)}>
                      Annuler
                    </Button>
                    <Button type="submit" disabled={isSubmitting}>
                      {isSubmitting ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Modification...
                        </>
                      ) : (
                        "Modifier le client"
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
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Gestion des clients</h2>
            <p className="mt-2 text-gray-600 dark:text-gray-400">
              Gérez votre base de clients et leurs informations
            </p>
          </div>
          {clients.length > 0 && (
            <ExportButtons 
              data={clients.map(client => ({
                "ID": client.id,
                "Nom": client.nom,
                "Prénom": client.prenom || "",
                "Email": client.email,
                "Téléphone": client.telephone || "",
                "Adresse": client.adresse || "",
                "Ville": client.ville || "",
                "Pays": client.pays || "",
                "Date création": new Date(client.created_at).toLocaleDateString()
              }))}
              filename="clients"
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

        {/* Clients Table */}
        <Card>
          <CardHeader>
            <CardTitle>Liste des clients</CardTitle>
            <CardDescription>
              {clients.length} client(s) trouvé(s)
            </CardDescription>
          </CardHeader>
          <CardContent>
            {clients.length === 0 ? (
              <div className="text-center py-12">
                <Users className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">Aucun client</h3>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  {loading ? "Chargement des clients..." : "Connectez-vous pour voir les clients existants ou créez votre premier client."}
                </p>
                <div className="mt-6">
                  <Button onClick={() => setIsCreateDialogOpen(true)}>
                    <Plus className="h-4 w-4 mr-2" />
                    Nouveau client
                  </Button>
                </div>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Nom complet</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Email</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Téléphone</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Localisation</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {clients.map((client) => (
                      <tr key={client.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800">
                        <td className="py-3 px-4">
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">
                              {client.prenom ? `${client.prenom} ${client.nom}` : client.nom}
                            </p>
                            {client.adresse && (
                              <p className="text-sm text-gray-500 dark:text-gray-400 truncate max-w-xs">
                                {client.adresse}
                              </p>
                            )}
                          </div>
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">{client.email}</td>
                        <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">
                          {client.telephone || "-"}
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">
                          {client.ville && client.pays ? `${client.ville}, ${client.pays}` : "-"}
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex space-x-2">
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => openEditDialog(client)}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button 
                              variant="outline" 
                              size="sm"
                              className="text-red-600 hover:text-red-700"
                              onClick={() => handleDeleteClient(client.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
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