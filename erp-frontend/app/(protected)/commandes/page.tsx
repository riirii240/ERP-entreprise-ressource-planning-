"use client"

import { useEffect, useState, useMemo } from "react"
import { useRouter } from "next/navigation"
import { authFetch } from "@/lib/api"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Package, Plus, ArrowLeft, Loader2, Trash2, Edit, ShoppingCart, CheckCircle, Clock, XCircle } from "lucide-react"
import ExportButtons from "@/components/ExportButtons"

interface Client {
  id: number
  nom: string
  prenom?: string
  email: string
}

interface Product {
  id: number
  name: string
  sku: string
  price: string
  quantity: number
}

interface OrderItem {
  product_id: number
  quantite: number
  prix_unitaire: number
}

interface OrderItemForm {
  product_id: string
  quantite: string
  prix_unitaire: string
}

interface Order {
  id: number
  client_id: number
  date_commande: string
  statut: string
  total_ht: string
  total_ttc: string
  client: Client
  items: Array<{
    id: number
    product: Product
    quantite: number
    prix_unitaire: string
    total: string
  }>
  created_at: string
}

export default function CommandesPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [clients, setClients] = useState<Client[]>([])
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [editingOrder, setEditingOrder] = useState<Order | null>(null)
  const [newOrder, setNewOrder] = useState({
    client_id: "",
    date_commande: new Date().toISOString().split('T')[0],
    statut: "en_attente",
    items: [{ product_id: "", quantite: "", prix_unitaire: "" }] as OrderItemForm[]
  })
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({})
  
  // États pour les filtres
  const [filters, setFilters] = useState({
    search: "",
    statut: "all",
    client: "all",
    sortBy: "date"
  })
  
  const router = useRouter()

  useEffect(() => {
    loadData()
  }, [])

  // Fonction pour filtrer et trier les commandes
  const filteredAndSortedOrders = useMemo(() => {
    let filtered = orders.filter(order => {
      // Filtre de recherche
      if (filters.search) {
        const searchTerm = filters.search.toLowerCase()
        const orderId = order.id.toString()
        const clientName = order.client.prenom 
          ? `${order.client.prenom} ${order.client.nom}`.toLowerCase()
          : order.client.nom.toLowerCase()
        const clientEmail = order.client.email.toLowerCase()
        
        if (!orderId.includes(searchTerm) && 
            !clientName.includes(searchTerm) && 
            !clientEmail.includes(searchTerm)) {
          return false
        }
      }
      
      // Filtre par statut
      if (filters.statut !== "all" && order.statut !== filters.statut) {
        return false
      }
      
      // Filtre par client
      if (filters.client !== "all" && order.client_id.toString() !== filters.client) {
        return false
      }
      
      return true
    })
    
    // Tri des commandes
    filtered.sort((a, b) => {
      switch (filters.sortBy) {
        case 'date':
          return new Date(b.date_commande).getTime() - new Date(a.date_commande).getTime()
        case 'montant':
          return parseFloat(a.total_ttc) - parseFloat(b.total_ttc)
        case 'montantDesc':
          return parseFloat(b.total_ttc) - parseFloat(a.total_ttc)
        case 'id':
          return a.id - b.id
        case 'client':
          const nameA = a.client.prenom ? `${a.client.prenom} ${a.client.nom}` : a.client.nom
          const nameB = b.client.prenom ? `${b.client.prenom} ${b.client.nom}` : b.client.nom
          return nameA.localeCompare(nameB)
        default:
          return 0
      }
    })
    
    return filtered
  }, [orders, filters])

  // Fonction pour réinitialiser les filtres
  const resetFilters = () => {
    setFilters({
      search: "",
      statut: "all",
      client: "all",
      sortBy: "date"
    })
  }

  // Fonction pour appliquer les filtres
  const applyFilters = () => {
    // Les filtres sont appliqués automatiquement via useMemo
    // Cette fonction peut être utilisée pour des actions supplémentaires si nécessaire
  }

  const loadData = async () => {
    try {
      setLoading(true)
      setError(null)
      
      const [ordersRes, clientsRes, productsRes] = await Promise.all([
        authFetch('orders'),
        authFetch('clients'),
        authFetch('products')
      ])

      if (!ordersRes.ok) {
        const errorText = await ordersRes.text()
        console.error(`API Error ${ordersRes.status}: ${ordersRes.url}`, errorText)
        throw new Error(`Erreur ${ordersRes.status}: ${ordersRes.statusText}`)
      }

      if (!clientsRes.ok) {
        const errorText = await clientsRes.text()
        console.error(`API Error ${clientsRes.status}: ${clientsRes.url}`, errorText)
        throw new Error(`Erreur ${clientsRes.status}: ${clientsRes.statusText}`)
      }

      if (!productsRes.ok) {
        const errorText = await productsRes.text()
        console.error(`API Error ${productsRes.status}: ${productsRes.url}`, errorText)
        throw new Error(`Erreur ${productsRes.status}: ${productsRes.statusText}`)
      }

      const [ordersData, clientsData, productsData] = await Promise.all([
        ordersRes.json(),
        clientsRes.json(),
        productsRes.json()
      ])

      setOrders(ordersData)
      setClients(clientsData)
      setProducts(productsData)
    } catch (error: any) {
      setError(error.message || "Erreur lors du chargement des données")
    } finally {
      setLoading(false)
    }
  }

  const addOrderItem = () => {
    setNewOrder(prev => ({
      ...prev,
      items: [...prev.items, { product_id: "", quantite: "", prix_unitaire: "" }]
    }))
  }

  const removeOrderItem = (index: number) => {
    setNewOrder(prev => ({
      ...prev,
      items: prev.items.filter((_, i) => i !== index)
    }))
  }

  const updateOrderItem = (index: number, field: keyof OrderItemForm, value: string) => {
    setNewOrder(prev => ({
      ...prev,
      items: prev.items.map((item, i) => 
        i === index ? { ...item, [field]: value } : item
      )
    }))
  }

  const validateForm = () => {
    const errors: Record<string, string> = {}
    
    if (!newOrder.client_id) {
      errors.client_id = "Le client est requis"
    }

    if (newOrder.items.length === 0) {
      errors.items = "Au moins un article est requis"
    }
    
    newOrder.items.forEach((item, index) => {
      if (!item.product_id) {
        errors[`items.${index}.product_id`] = "Le produit est requis"
      }
      if (!item.quantite || parseInt(item.quantite) <= 0) {
        errors[`items.${index}.quantite`] = "La quantité doit être positive"
      }
      if (!item.prix_unitaire || parseFloat(item.prix_unitaire) <= 0) {
        errors[`items.${index}.prix_unitaire`] = "Le prix doit être positif"
      }
    })

    setValidationErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleCreateOrder = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)
    try {
      const orderData = {
        client_id: parseInt(newOrder.client_id),
        date_commande: newOrder.date_commande,
        statut: newOrder.statut,
        items: newOrder.items.map(item => ({
          product_id: parseInt(item.product_id),
          quantite: parseInt(item.quantite),
          prix_unitaire: parseFloat(item.prix_unitaire)
        }))
      }

      const response = await authFetch('orders', {
        method: 'POST',
        body: JSON.stringify(orderData),
      })

      if (!response.ok) {
        const errorText = await response.text()
        console.error(`API Error ${response.status}: ${response.url}`, errorText)
        const errorData = await response.json()
        throw new Error(errorData.message || `Erreur ${response.status}`)
      }

      // Reset form and close modal
      setNewOrder({
        client_id: "",
        date_commande: new Date().toISOString().split('T')[0],
        statut: "en_attente",
        items: [{ product_id: "", quantite: "", prix_unitaire: "" }]
      })
      setValidationErrors({})
      setIsCreateDialogOpen(false)
      
      // Reload orders
      await loadData()
    } catch (error: any) {
      setError(error.message || "Erreur lors de la création de la commande")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleEditOrder = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!editingOrder || !validateForm()) {
      return
    }

    setIsSubmitting(true)
    try {
      const orderData = {
        client_id: parseInt(newOrder.client_id),
        date_commande: newOrder.date_commande,
        statut: newOrder.statut,
        items: newOrder.items.map(item => ({
          product_id: parseInt(item.product_id),
          quantite: parseInt(item.quantite),
          prix_unitaire: parseFloat(item.prix_unitaire)
        }))
      }

      const response = await authFetch(`orders/${editingOrder.id}`, {
        method: 'PUT',
        body: JSON.stringify(orderData),
      })

      if (!response.ok) {
        const errorText = await response.text()
        console.error(`API Error ${response.status}: ${response.url}`, errorText)
        const errorData = await response.json()
        throw new Error(errorData.message || `Erreur ${response.status}`)
      }

      // Reset form and close modal
      setNewOrder({
        client_id: "",
        date_commande: new Date().toISOString().split('T')[0],
        statut: "en_attente",
        items: [{ product_id: "", quantite: "", prix_unitaire: "" }]
      })
      setValidationErrors({})
      setEditingOrder(null)
      setIsEditDialogOpen(false)
      
      // Reload orders
      await loadData()
    } catch (error: any) {
      setError(error.message || "Erreur lors de la modification de la commande")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDeleteOrder = async (orderId: number) => {
    if (!confirm("Êtes-vous sûr de vouloir supprimer cette commande ?")) {
      return
    }

    try {
      const response = await authFetch(`orders/${orderId}`, {
        method: 'DELETE',
      })

      if (!response.ok) {
        const errorText = await response.text()
        console.error(`API Error ${response.status}: ${response.url}`, errorText)
        throw new Error(`Erreur ${response.status}: ${response.statusText}`)
      }

      // Reload orders
      await loadData()
    } catch (error: any) {
      setError(error.message || "Erreur lors de la suppression de la commande")
    }
  }

  const openEditDialog = (order: Order) => {
    setEditingOrder(order)
    setNewOrder({
      client_id: order.client_id.toString(),
      date_commande: order.date_commande,
      statut: order.statut,
      items: order.items.map(item => ({
        product_id: item.product.id.toString(),
        quantite: item.quantite.toString(),
        prix_unitaire: item.prix_unitaire.toString()
      }))
    })
    setIsEditDialogOpen(true)
  }

  const resetForm = () => {
    setNewOrder({
      client_id: "",
      date_commande: new Date().toISOString().split('T')[0],
      statut: "en_attente",
      items: [{ product_id: "", quantite: "", prix_unitaire: "" }]
    })
    setValidationErrors({})
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="mx-auto h-8 w-8 animate-spin text-blue-600" />
          <p className="mt-2 text-gray-600">Chargement des commandes...</p>
        </div>
      </div>
    )
  }

  // Calcul des statistiques
  const totalOrders = filteredAndSortedOrders.length
  const totalAmount = filteredAndSortedOrders.reduce((sum, order) => sum + parseFloat(order.total_ttc), 0)
  const deliveredOrders = filteredAndSortedOrders.filter(order => order.statut === 'livree').length
  const pendingOrders = filteredAndSortedOrders.filter(order => order.statut === 'en_attente').length
  const cancelledOrders = filteredAndSortedOrders.filter(order => order.statut === 'annulee').length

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
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-500 rounded-3xl flex items-center justify-center shadow-2xl transform rotate-12 hover:rotate-0 transition-all duration-500">
                  <Package className="h-9 w-9 text-white" />
                </div>
                <div>
                  <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 dark:from-blue-400 dark:via-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">
                    Commandes
                  </h1>
                  <p className="text-blue-600 dark:text-blue-400 text-base font-semibold mt-1">
                    Gestion des commandes et suivi
                  </p>
                </div>
              </div>
            </div>
            
            <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
              <DialogTrigger asChild>
                <Button className="flex items-center space-x-3 bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white shadow-2xl hover:shadow-2xl transition-all duration-300 rounded-2xl px-8 py-4 font-semibold text-lg">
                  <Plus className="h-6 w-6" />
                  <span>Nouvelle commande</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                  <DialogTitle>Créer une nouvelle commande</DialogTitle>
                  <DialogDescription>
                    Remplissez les informations de la commande et ajoutez des articles.
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleCreateOrder} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="client_id">Client *</Label>
                      <Select value={newOrder.client_id} onValueChange={(value: string) => setNewOrder({ ...newOrder, client_id: value })}>
                        <SelectTrigger className={validationErrors.client_id ? "border-red-500" : ""}>
                          <SelectValue placeholder="Sélectionner un client" />
                        </SelectTrigger>
                        <SelectContent>
                          {clients.map((client) => (
                            <SelectItem key={client.id} value={client.id.toString()}>
                              {client.prenom ? `${client.prenom} ${client.nom}` : client.nom}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {validationErrors.client_id && (
                        <p className="text-sm text-red-500">{validationErrors.client_id}</p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="date_commande">Date de commande</Label>
                      <Input
                        id="date_commande"
                        type="date"
                        value={newOrder.date_commande}
                        onChange={(e) => setNewOrder({ ...newOrder, date_commande: e.target.value })}
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Articles *</Label>
                    {newOrder.items.map((item, index) => (
                      <div key={index} className="flex items-center space-x-2 p-3 border rounded-lg">
                        <div className="flex-1">
                          <Select value={item.product_id} onValueChange={(value: string) => updateOrderItem(index, 'product_id', value)}>
                            <SelectTrigger className={validationErrors[`items.${index}.product_id`] ? "border-red-500" : ""}>
                              <SelectValue placeholder="Sélectionner un produit" />
                            </SelectTrigger>
                            <SelectContent>
                              {products.map((product) => (
                                <SelectItem key={product.id} value={product.id.toString()}>
                                  {product.name} - {product.sku}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="w-24">
                          <Input
                            placeholder="Qté"
                            type="number"
                            min="1"
                            value={item.quantite}
                            onChange={(e) => updateOrderItem(index, 'quantite', e.target.value)}
                            className={validationErrors[`items.${index}.quantite`] ? "border-red-500" : ""}
                          />
                        </div>
                        <div className="w-24">
                          <Input
                            placeholder="Prix"
                            type="number"
                            step="0.01"
                            min="0"
                            value={item.prix_unitaire}
                            onChange={(e) => updateOrderItem(index, 'prix_unitaire', e.target.value)}
                            className={validationErrors[`items.${index}.prix_unitaire`] ? "border-red-500" : ""}
                          />
                        </div>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => removeOrderItem(index)}
                          disabled={newOrder.items.length === 1}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                    <Button type="button" variant="outline" onClick={addOrderItem} className="w-full">
                      <Plus className="h-4 w-4 mr-2" />
                      Ajouter un article
                    </Button>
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
                        "Créer la commande"
                      )}
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>

            {/* Edit Order Dialog */}
            <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
              <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                  <DialogTitle>Modifier la commande</DialogTitle>
                  <DialogDescription>
                    Modifiez les informations de la commande. Les champs marqués d'un * sont obligatoires.
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleEditOrder} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="edit-client">Client *</Label>
                      <Select value={newOrder.client_id} onValueChange={(value: string) => setNewOrder({ ...newOrder, client_id: value })}>
                        <SelectTrigger className={validationErrors.client_id ? "border-red-500" : ""}>
                          <SelectValue placeholder="Sélectionnez un client" />
                        </SelectTrigger>
                        <SelectContent>
                          {clients.map((client) => (
                            <SelectItem key={client.id} value={client.id.toString()}>
                              {client.prenom ? `${client.prenom} ${client.nom}` : client.nom} - {client.email}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {validationErrors.client_id && (
                        <p className="text-sm text-red-500">{validationErrors.client_id}</p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="edit-date">Date de commande *</Label>
                      <Input
                        id="edit-date"
                        type="date"
                        value={newOrder.date_commande}
                        onChange={(e) => setNewOrder({ ...newOrder, date_commande: e.target.value })}
                        className={validationErrors.date_commande ? "border-red-500" : ""}
                      />
                      {validationErrors.date_commande && (
                        <p className="text-sm text-red-500">{validationErrors.date_commande}</p>
                      )}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="edit-statut">Statut *</Label>
                    <Select value={newOrder.statut} onValueChange={(value: string) => setNewOrder({ ...newOrder, statut: value })}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="en_attente">En attente</SelectItem>
                        <SelectItem value="en_preparation">En préparation</SelectItem>
                        <SelectItem value="livree">Livrée</SelectItem>
                        <SelectItem value="annulee">Annulée</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <Label>Articles de la commande</Label>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => setNewOrder({
                          ...newOrder,
                          items: [...newOrder.items, { product_id: "", quantite: "", prix_unitaire: "" }]
                        })}
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Ajouter un article
                      </Button>
                    </div>
                    {newOrder.items.map((item, index) => (
                      <div key={index} className="grid grid-cols-3 gap-4 p-4 border rounded-lg">
                        <div className="space-y-2">
                          <Label>Produit *</Label>
                          <Select value={item.product_id} onValueChange={(value: string) => {
                            const updatedItems = [...newOrder.items]
                            updatedItems[index].product_id = value
                            setNewOrder({ ...newOrder, items: updatedItems })
                          }}>
                            <SelectTrigger>
                              <SelectValue placeholder="Sélectionnez un produit" />
                            </SelectTrigger>
                            <SelectContent>
                              {products.map((product) => (
                                <SelectItem key={product.id} value={product.id.toString()}>
                                  {product.name} - {product.sku}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label>Quantité *</Label>
                          <Input
                            type="number"
                            min="1"
                            value={item.quantite}
                            onChange={(e) => {
                              const updatedItems = [...newOrder.items]
                              updatedItems[index].quantite = e.target.value
                              setNewOrder({ ...newOrder, items: updatedItems })
                            }}
                            placeholder="Quantité"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Prix unitaire *</Label>
                          <Input
                            type="number"
                            step="0.01"
                            min="0"
                            value={item.prix_unitaire}
                            onChange={(e) => {
                              const updatedItems = [...newOrder.items]
                              updatedItems[index].prix_unitaire = e.target.value
                              setNewOrder({ ...newOrder, items: updatedItems })
                            }}
                            placeholder="0.00"
                          />
                        </div>
                        {newOrder.items.length > 1 && (
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            className="col-span-3 mt-2"
                            onClick={() => {
                              const updatedItems = newOrder.items.filter((_, i) => i !== index)
                              setNewOrder({ ...newOrder, items: updatedItems })
                            }}
                          >
                            Supprimer cet article
                          </Button>
                        )}
                      </div>
                    ))}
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
                        "Modifier la commande"
                      )}
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </header>

      {/* Stats Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          {/* Total Commandes */}
          <Card className="bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30 border-blue-200 dark:border-blue-700 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-2 group">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-blue-600 dark:text-blue-400">Total Commandes</p>
                  <p className="text-3xl font-bold text-blue-900 dark:text-blue-100">{totalOrders}</p>
                </div>
                <div className="h-12 w-12 bg-blue-100 dark:bg-blue-800 rounded-full flex items-center justify-center shadow-lg group-hover:rotate-12 transition-all duration-300">
                  <ShoppingCart className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Montant Total */}
          <Card className="bg-gradient-to-br from-indigo-50 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 border-indigo-200 dark:border-indigo-700 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-2 group">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">Montant Total</p>
                  <p className="text-3xl font-bold text-indigo-900 dark:text-indigo-100">
                    {totalAmount.toFixed(2)} €
                  </p>
                </div>
                <div className="h-12 w-12 bg-indigo-100 dark:bg-indigo-800 rounded-full flex items-center justify-center shadow-lg group-hover:rotate-12 transition-all duration-300">
                  <svg className="h-6 w-6 text-indigo-600 dark:text-indigo-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7H14a3.5 3.5 0 0 1 0 7H7"/>
                  </svg>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Commandes Livrées */}
          <Card className="bg-gradient-to-br from-emerald-50 to-green-100 dark:from-emerald-900/30 dark:to-green-900/30 border-emerald-200 dark:border-emerald-700 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-2 group">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">Livrées</p>
                  <p className="text-3xl font-bold text-emerald-900 dark:text-emerald-100">
                    {deliveredOrders}
                  </p>
                </div>
                <div className="h-12 w-12 bg-emerald-100 dark:bg-emerald-800 rounded-full flex items-center justify-center shadow-lg group-hover:rotate-12 transition-all duration-300">
                  <CheckCircle className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Commandes En Attente */}
          <Card className="bg-gradient-to-br from-amber-50 to-orange-100 dark:from-amber-900/30 dark:to-orange-900/30 border-amber-200 dark:border-amber-700 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-2 group">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-amber-600 dark:text-amber-400">En Attente</p>
                  <p className="text-3xl font-bold text-amber-900 dark:text-amber-100">
                    {pendingOrders}
                  </p>
                </div>
                <div className="h-12 w-12 bg-amber-100 dark:bg-amber-800 rounded-full flex items-center justify-center shadow-lg group-hover:rotate-12 transition-all duration-300">
                  <Clock className="h-6 w-6 text-amber-600 dark:text-amber-400" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Commandes Annulées */}
          <Card className="bg-gradient-to-br from-red-50 to-pink-100 dark:from-red-900/30 dark:to-pink-900/30 border-red-200 dark:border-red-700 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-2 group">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-red-600 dark:text-red-400">Annulées</p>
                  <p className="text-3xl font-bold text-red-900 dark:text-red-100">
                    {cancelledOrders}
                  </p>
                </div>
                <div className="h-12 w-12 bg-red-100 dark:bg-red-800 rounded-full flex items-center justify-center shadow-lg group-hover:rotate-12 transition-all duration-300">
                  <XCircle className="h-6 w-6 text-red-600 dark:text-red-400" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Filters Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <Card className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-blue-900/20 dark:via-indigo-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-700 shadow-xl hover:shadow-2xl transition-all duration-300">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center space-x-3 text-blue-900 dark:text-blue-100">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                <svg className="h-5 w-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="22,3 2,3 10,12.46 10,19 14,21 14,12.46 22,3"/>
                </svg>
              </div>
              <div>
                <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-700 dark:from-blue-400 dark:to-indigo-500 bg-clip-text text-transparent">
                  Filtres et recherche
                </span>
                <p className="text-sm text-blue-600 dark:text-blue-400 font-medium">
                  Affinez vos résultats
                </p>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Search */}
              <div className="space-y-3">
                <Label htmlFor="search" className="text-blue-800 dark:text-blue-200 font-semibold text-sm uppercase tracking-wide">
                  Recherche
                </Label>
                <div className="relative group">
                  <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-blue-400 group-focus-within:text-blue-600 transition-colors duration-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8"/>
                    <path d="m21 21-4.35-4.35"/>
                  </svg>
                  <Input
                    id="search"
                    placeholder="ID, client, email..."
                    value={filters.search}
                    onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                    className="pl-12 pr-4 py-3 bg-white dark:bg-slate-800 border-2 border-blue-200 dark:border-blue-700 focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 rounded-xl transition-all duration-200 hover:border-blue-300 dark:hover:border-blue-600"
                  />
                </div>
              </div>

              {/* Status */}
              <div className="space-y-3">
                <Label htmlFor="statut" className="text-blue-800 dark:text-blue-200 font-semibold text-sm uppercase tracking-wide">
                  Statut
                </Label>
                <Select value={filters.statut} onValueChange={(value: string) => setFilters({ ...filters, statut: value })}>
                  <SelectTrigger className="bg-white dark:bg-slate-800 border-2 border-blue-200 dark:border-blue-700 focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 rounded-xl py-3 transition-all duration-200 hover:border-blue-300 dark:hover:border-blue-600">
                    <SelectValue placeholder="Tous les statuts" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tous les statuts</SelectItem>
                    <SelectItem value="en_attente">En attente</SelectItem>
                    <SelectItem value="en_preparation">En préparation</SelectItem>
                    <SelectItem value="livree">Livrée</SelectItem>
                    <SelectItem value="annulee">Annulée</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Client */}
              <div className="space-y-3">
                <Label htmlFor="client" className="text-blue-800 dark:text-blue-200 font-semibold text-sm uppercase tracking-wide">
                  Client
                </Label>
                <Select value={filters.client} onValueChange={(value: string) => setFilters({ ...filters, client: value })}>
                  <SelectTrigger className="bg-white dark:bg-slate-800 border-2 border-blue-200 dark:border-blue-700 focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 rounded-xl py-3 transition-all duration-200 hover:border-blue-300 dark:hover:border-blue-600">
                    <SelectValue placeholder="Tous les clients" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tous les clients</SelectItem>
                    {clients.map((client) => (
                      <SelectItem key={client.id} value={client.id.toString()}>
                        {client.prenom ? `${client.prenom} ${client.nom}` : client.nom}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Sort */}
              <div className="space-y-3">
                <Label htmlFor="sort" className="text-blue-800 dark:text-blue-200 font-semibold text-sm uppercase tracking-wide">
                  Trier par
                </Label>
                <Select value={filters.sortBy} onValueChange={(value: string) => setFilters({ ...filters, sortBy: value })}>
                  <SelectTrigger className="bg-white dark:bg-slate-800 border-2 border-blue-200 dark:border-blue-700 focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 rounded-xl py-3 transition-all duration-200 hover:border-blue-300 dark:hover:border-blue-600">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="date">Date décroissante</SelectItem>
                    <SelectItem value="montant">Montant croissant</SelectItem>
                    <SelectItem value="montantDesc">Montant décroissant</SelectItem>
                    <SelectItem value="id">ID croissant</SelectItem>
                    <SelectItem value="client">Client A-Z</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end space-x-4 pt-4">
              <Button 
                variant="outline" 
                onClick={resetFilters}
                className="border-blue-200 text-blue-600 hover:bg-blue-50 dark:border-blue-700 dark:text-blue-400 dark:hover:bg-blue-900/20 px-6 py-3 rounded-xl font-medium transition-all duration-200"
              >
                <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
                Réinitialiser
              </Button>
              <Button 
                onClick={applyFilters}
                className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white px-8 py-3 rounded-xl font-medium shadow-lg hover:shadow-xl transition-all duration-200"
              >
                <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="22,3 2,3 10,12.46 10,19 14,21 14,12.46 22,3"/>
                </svg>
                Appliquer les filtres
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="mb-8 flex justify-between items-start">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Gestion des commandes</h2>
          </div>
          {orders.length > 0 && (
            <ExportButtons 
              data={filteredAndSortedOrders.map(order => ({
                "ID": order.id,
                "Client": order.client.prenom ? `${order.client.prenom} ${order.client.nom}` : order.client.nom,
                "Email client": order.client.email,
                "Date commande": new Date(order.date_commande).toLocaleDateString(),
                "Statut": order.statut.replace('_', ' '),
                "Total HT": `${parseFloat(order.total_ht).toFixed(2)} €`,
                "Total TTC": `${parseFloat(order.total_ttc).toFixed(2)} €`,
                "Nombre articles": order.items.length,
                "Date création": new Date(order.created_at).toLocaleDateString()
              }))}
              filename="commandes"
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

        {/* Orders Table */}
        <Card className="shadow-xl border-0 bg-white dark:bg-gray-800">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border-b border-blue-200 dark:border-blue-700">
            <CardTitle className="text-2xl font-bold text-blue-900 dark:text-blue-100">Liste des commandes</CardTitle>
            <CardDescription className="text-blue-700 dark:text-blue-300">
              {filteredAndSortedOrders.length} commande(s) trouvée(s)
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            {filteredAndSortedOrders.length === 0 ? (
              <div className="text-center py-16">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-800 dark:to-indigo-800 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Package className="h-10 w-10 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Aucune commande</h3>
                <p className="text-gray-500 dark:text-gray-400 mb-6">
                  Commencez par créer votre première commande.
                </p>
                <Button 
                  onClick={() => setIsCreateDialogOpen(true)}
                  className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 rounded-xl px-6 py-3"
                >
                  <Plus className="h-5 w-5 mr-2" />
                  Nouvelle commande
                </Button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border-b border-blue-200 dark:border-blue-700">
                      <th className="text-left py-4 px-6 font-semibold text-blue-900 dark:text-blue-100">N°</th>
                      <th className="text-left py-4 px-6 font-semibold text-blue-900 dark:text-blue-100">Client</th>
                      <th className="text-left py-4 px-6 font-semibold text-blue-900 dark:text-blue-100">Date</th>
                      <th className="text-left py-4 px-6 font-semibold text-blue-900 dark:text-blue-100">Statut</th>
                      <th className="text-left py-4 px-6 font-semibold text-blue-900 dark:text-blue-100">Total HT</th>
                      <th className="text-left py-4 px-6 font-semibold text-blue-900 dark:text-blue-100">Total TTC</th>
                      <th className="text-left py-4 px-6 font-semibold text-blue-900 dark:text-blue-100">Articles</th>
                      <th className="text-left py-4 px-6 font-semibold text-blue-900 dark:text-blue-100">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredAndSortedOrders.map((order) => (
                      <tr key={order.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 dark:hover:from-blue-900/10 dark:hover:to-indigo-900/10 transition-all duration-200">
                        <td className="py-4 px-6 font-semibold text-gray-900 dark:text-white">#{order.id}</td>
                        <td className="py-4 px-6">
                          <div>
                            <p className="font-semibold text-gray-900 dark:text-white">
                              {order.client.prenom ? `${order.client.prenom} ${order.client.nom}` : order.client.nom}
                            </p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">{order.client.email}</p>
                          </div>
                        </td>
                        <td className="py-4 px-6 text-sm text-gray-600 dark:text-gray-400">
                          {new Date(order.date_commande).toLocaleDateString()}
                        </td>
                        <td className="py-4 px-6">
                          <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium ${
                            order.statut === 'livree' ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-200" :
                            order.statut === 'annulee' ? "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-200" :
                            order.statut === 'en_preparation' ? "bg-amber-100 text-amber-800 dark:bg-amber-900/20 dark:text-amber-200" :
                            "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-200"
                          }`}>
                            {order.statut.replace('_', ' ')}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-sm font-medium text-gray-600 dark:text-gray-400">
                          {parseFloat(order.total_ht).toFixed(2)} €
                        </td>
                        <td className="py-4 px-6 text-sm font-medium text-gray-600 dark:text-gray-400">
                          {parseFloat(order.total_ttc).toFixed(2)} €
                        </td>
                        <td className="py-4 px-6 text-sm text-gray-600 dark:text-gray-400">
                          {order.items.length} article(s)
                        </td>
                        <td className="py-4 px-6">
                          <div className="flex space-x-2">
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => openEditDialog(order)}
                              className="border-blue-200 text-blue-600 hover:bg-blue-50 dark:border-blue-700 dark:text-blue-400 dark:hover:bg-blue-900/20"
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button 
                              variant="outline" 
                              size="sm"
                              className="border-red-200 text-red-600 hover:bg-red-50 dark:border-red-700 dark:text-red-400 dark:hover:bg-red-900/20"
                              onClick={() => handleDeleteOrder(order.id)}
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