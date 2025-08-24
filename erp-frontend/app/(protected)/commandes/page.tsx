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
import { Package, Plus, ArrowLeft, Loader2, Trash2, Edit } from "lucide-react"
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
  const router = useRouter()

  useEffect(() => {
    loadData()
  }, [])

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
                <Package className="h-6 w-6 text-blue-600" />
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Commandes</h1>
              </div>
            </div>
            
            <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
              <DialogTrigger asChild>
                <Button className="flex items-center space-x-2">
                  <Plus className="h-4 w-4" />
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

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex justify-between items-start">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Gestion des commandes</h2>
            <p className="mt-2 text-gray-600 dark:text-gray-400">
              Gérez vos commandes et suivez leur statut
            </p>
          </div>
          {orders.length > 0 && (
            <ExportButtons 
              data={orders.map(order => ({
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
        <Card>
          <CardHeader>
            <CardTitle>Liste des commandes</CardTitle>
            <CardDescription>
              {orders.length} commande(s) trouvée(s)
            </CardDescription>
          </CardHeader>
          <CardContent>
            {orders.length === 0 ? (
              <div className="text-center py-12">
                <Package className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">Aucune commande</h3>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  Commencez par créer votre première commande.
                </p>
                <div className="mt-6">
                  <Button onClick={() => setIsCreateDialogOpen(true)}>
                    <Plus className="h-4 w-4 mr-2" />
                    Nouvelle commande
                  </Button>
                </div>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">N°</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Client</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Date</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Statut</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Total HT</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Total TTC</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Articles</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800">
                        <td className="py-3 px-4 font-medium text-gray-900 dark:text-white">#{order.id}</td>
                        <td className="py-3 px-4">
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">
                              {order.client.prenom ? `${order.client.prenom} ${order.client.nom}` : order.client.nom}
                            </p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">{order.client.email}</p>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">
                          {new Date(order.date_commande).toLocaleDateString()}
                        </td>
                        <td className="py-3 px-4">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            order.statut === 'livree' ? "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-200" :
                            order.statut === 'annulee' ? "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-200" :
                            "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-200"
                          }`}>
                            {order.statut.replace('_', ' ')}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">
                          {parseFloat(order.total_ht).toFixed(2)} €
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">
                          {parseFloat(order.total_ttc).toFixed(2)} €
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">
                          {order.items.length} article(s)
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex space-x-2">
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => openEditDialog(order)}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button 
                              variant="outline" 
                              size="sm"
                              className="text-red-600 hover:text-red-700"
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