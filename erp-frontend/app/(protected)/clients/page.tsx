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
      <header className="bg-gradient-to-r from-white via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-blue-900/20 dark:to-indigo-900/20 shadow-xl border-b border-blue-200 dark:border-blue-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-24">
            <div className="flex items-center space-x-8">
              <Button 
                variant="ghost" 
                onClick={() => router.push("/dashboard")} 
                className="flex items-center space-x-3 hover:bg-blue-100 dark:hover:bg-blue-900/20 rounded-2xl px-6 py-3 transition-all duration-300 hover:scale-105"
              >
                <ArrowLeft className="h-6 w-6 text-blue-600" />
                <span className="text-blue-700 dark:text-blue-300 font-semibold text-lg">Retour</span>
              </Button>
              <div className="flex items-center space-x-6">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-600 rounded-3xl flex items-center justify-center shadow-2xl transform rotate-12 hover:rotate-0 transition-all duration-500">
                  <Users className="h-9 w-9 text-white" />
                </div>
                <div>
                  <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-indigo-700 to-purple-700 dark:from-blue-400 dark:via-indigo-500 dark:to-purple-500 bg-clip-text text-transparent">
                     Clients
                  </h1>
                  <p className="text-blue-600 dark:text-blue-400 text-base font-semibold mt-1">
                     Gestion de la base clients
                  </p>
                </div>
              </div>
            </div>
            
            <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
              <DialogTrigger asChild>
                <Button className="flex items-center space-x-3 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white shadow-2xl hover:shadow-2xl transition-all duration-300 rounded-2xl px-8 py-4 font-semibold text-lg">
                  <Plus className="h-6 w-6" />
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
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 mt-12">
          <Card className="bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30 border-blue-200 dark:border-blue-700 shadow-lg hover:shadow-xl transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-blue-600 dark:text-blue-400">Total Clients</p>
                  <p className="text-3xl font-bold text-blue-900 dark:text-blue-100">{clients.length}</p>
                </div>
                <div className="h-12 w-12 bg-blue-100 dark:bg-blue-800 rounded-full flex items-center justify-center">
                  <Users className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-emerald-50 to-green-100 dark:from-emerald-900/30 dark:to-green-900/30 border-emerald-200 dark:border-emerald-700 shadow-lg hover:shadow-xl transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">Clients Actifs</p>
                  <p className="text-3xl font-bold text-emerald-900 dark:text-emerald-100">
                    {clients.filter(c => c.email).length}
                  </p>
                </div>
                                 <div className="h-12 w-12 bg-emerald-100 dark:bg-emerald-800 rounded-full flex items-center justify-center">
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
                  <p className="text-sm font-medium text-amber-600 dark:text-amber-400">Avec Téléphone</p>
                  <p className="text-3xl font-bold text-amber-900 dark:text-amber-100">
                    {clients.filter(c => c.telephone).length}
                  </p>
                </div>
                                 <div className="h-12 w-12 bg-amber-100 dark:bg-amber-800 rounded-full flex items-center justify-center">
                   <svg className="h-6 w-6 text-amber-600 dark:text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                     <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                   </svg>
                 </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-violet-100 dark:from-purple-900/30 dark:to-violet-900/30 border-purple-200 dark:border-purple-700 shadow-lg hover:shadow-xl transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-purple-600 dark:text-purple-400">Avec Adresse</p>
                  <p className="text-3xl font-bold text-purple-900 dark:text-purple-100">
                    {clients.filter(c => c.adresse).length}
                  </p>
                </div>
                                 <div className="h-12 w-12 bg-purple-100 dark:bg-purple-800 rounded-full flex items-center justify-center">
                   <svg className="h-6 w-6 text-purple-600 dark:text-purple-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                     <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                     <circle cx="12" cy="10" r="3"/>
                   </svg>
                 </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mb-8 flex justify-between items-start">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Gestion des clients</h2>
            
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
        <Card className="bg-white dark:bg-slate-900 border-2 border-blue-200 dark:border-blue-700 shadow-2xl hover:shadow-3xl transition-all duration-300 overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-blue-500 via-indigo-600 to-purple-600 border-b-2 border-blue-300 dark:border-blue-600">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-white text-2xl font-bold flex items-center">
                  <Users className="h-8 w-8 mr-3 text-white" />
                  Liste des clients
                </CardTitle>
                <CardDescription className="text-blue-100 text-base mt-2">
                  {clients.length} client(s) trouvé(s) dans votre base de données
                </CardDescription>
              </div>
              <div className="h-16 w-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                <Users className="h-8 w-8 text-white" />
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            {clients.length === 0 ? (
              <div className="text-center py-20 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/10 dark:to-indigo-900/10">
                <div className="mx-auto h-20 w-20 bg-gradient-to-br from-blue-100 to-indigo-200 dark:from-blue-800 dark:to-indigo-800 rounded-full flex items-center justify-center mb-6 shadow-lg">
                  <Users className="h-10 w-10 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-3">Aucun client trouvé</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md mx-auto">
                  {loading ? "Chargement des clients..." : "Commencez par créer votre premier client pour gérer votre base de données."}
                </p>
                <Button 
                  onClick={() => setIsCreateDialogOpen(true)} 
                  className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white px-8 py-3 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                  <Plus className="h-5 w-5 mr-2" />
                  Créer le premier client
                </Button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 dark:from-blue-900/20 dark:via-indigo-900/20 dark:to-purple-900/20 border-b-2 border-blue-200 dark:border-blue-700">
                      <th className="text-left py-6 px-8 font-bold text-blue-900 dark:text-blue-100 uppercase tracking-wider">Client</th>
                      <th className="text-left py-6 px-8 font-bold text-blue-900 dark:text-blue-100 uppercase tracking-wider">Contact</th>
                      <th className="text-left py-6 px-8 font-bold text-blue-900 dark:text-blue-100 uppercase tracking-wider">Localisation</th>
                      <th className="text-left py-6 px-8 font-bold text-blue-900 dark:text-blue-100 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {clients.map((client, index) => (
                      <tr 
                        key={client.id} 
                        className="border-b border-blue-100 dark:border-blue-800 hover:bg-gradient-to-r hover:from-blue-50/80 hover:to-indigo-50/80 dark:hover:from-blue-900/20 dark:hover:to-indigo-900/20 transition-all duration-300 group cursor-pointer"
                        style={{ animationDelay: `${index * 50}ms` }}
                      >
                        <td className="py-6 px-8">
                          <div className="flex items-center">
                            <div className="h-12 w-12 bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center mr-4 shadow-lg group-hover:scale-110 transition-all duration-300">
                              <span className="text-white font-bold text-lg">
                                {client.nom.charAt(0)}{client.prenom?.charAt(0) || ''}
                              </span>
                            </div>
                            <div>
                              <div className="text-lg font-bold text-gray-900 dark:text-gray-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
                                {client.prenom ? `${client.prenom} ${client.nom}` : client.nom}
                              </div>
                              {client.adresse && (
                                <div className="text-sm text-gray-500 dark:text-gray-400 flex items-center mt-2">
                                  <svg className="h-4 w-4 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                  </svg>
                                  <span className="truncate max-w-48">{client.adresse}</span>
                                </div>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="py-6 px-8">
                          <div className="space-y-3">
                            <div className="flex items-center">
                              <div className="h-8 w-8 bg-gradient-to-br from-emerald-100 to-green-200 dark:from-emerald-800 dark:to-green-800 rounded-lg flex items-center justify-center mr-3">
                                <svg className="h-4 w-4 text-emerald-600 dark:text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                              </div>
                              <span className="text-sm font-medium text-gray-900 dark:text-gray-100 break-all">
                                {client.email}
                              </span>
                            </div>
                            {client.telephone && (
                              <div className="flex items-center">
                                <div className="h-8 w-8 bg-gradient-to-br from-blue-100 to-indigo-200 dark:from-blue-800 dark:to-indigo-800 rounded-lg flex items-center justify-center mr-3">
                                  <svg className="h-4 w-4 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                  </svg>
                                </div>
                                <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                                  {client.telephone}
                                </span>
                              </div>
                            )}
                          </div>
                        </td>
                        <td className="py-6 px-8">
                          {(client.ville || client.pays) ? (
                            <div className="flex items-center">
                              <div className="h-8 w-8 bg-gradient-to-br from-purple-100 to-violet-200 dark:from-purple-800 dark:to-violet-800 rounded-lg flex items-center justify-center mr-3">
                                <svg className="h-4 w-4 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                              </div>
                              <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                                {client.ville && client.pays ? `${client.ville}, ${client.pays}` : (client.ville || client.pays)}
                              </span>
                            </div>
                          ) : (
                            <span className="text-sm text-gray-400 dark:text-gray-500 italic">Non renseigné</span>
                          )}
                        </td>
                        <td className="py-6 px-8">
                          <div className="flex items-center space-x-3">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => openEditDialog(client)}
                              className="h-10 w-10 p-0 bg-gradient-to-r from-yellow-100 to-amber-100 dark:from-yellow-900/20 dark:to-amber-900/20 hover:from-yellow-200 hover:to-amber-200 dark:hover:from-yellow-800/30 dark:hover:to-amber-800/30 rounded-xl group-hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-xl"
                            >
                              <Edit className="h-5 w-5 text-yellow-700 dark:text-yellow-300" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDeleteClient(client.id)}
                              className="h-10 w-10 p-0 bg-gradient-to-r from-red-100 to-pink-100 dark:from-red-900/20 dark:to-pink-900/20 hover:from-red-200 hover:to-pink-200 dark:hover:from-red-800/30 dark:hover:to-pink-800/30 rounded-xl group-hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-xl"
                            >
                              <Trash2 className="h-5 w-5 text-red-700 dark:text-red-300" />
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