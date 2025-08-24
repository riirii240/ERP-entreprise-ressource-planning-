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
import { Switch } from "@/components/ui/switch"
import { Package, Plus, ArrowLeft, Edit, Trash2, Loader2 } from "lucide-react"
import ExportButtons from "@/components/ExportButtons"

interface Product {
  id: number
  name: string
  sku: string
  price: string
  quantity: number
  category?: string
  description?: string
  active: boolean
  created_at: string
  updated_at: string
}

export default function ProduitsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [newProduct, setNewProduct] = useState({
    name: "",
    sku: "",
    price: "",
    quantity: "",
    category: "",
    description: "",
    active: true
  })
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({})
  const router = useRouter()

  useEffect(() => {
    loadProducts()
  }, [])

  const loadProducts = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await authFetch('products')
      if (!response.ok) {
        const errorText = await response.text()
        console.error(`API Error ${response.status}: ${response.url}`, errorText)
        throw new Error(`Erreur ${response.status}: ${response.statusText}`)
      }
      const data = await response.json()
      setProducts(data)
    } catch (error: any) {
      setError(error.message || "Erreur lors du chargement des produits")
    } finally {
      setLoading(false)
    }
  }

  const validateForm = () => {
    const errors: Record<string, string> = {}
    
    if (!newProduct.name.trim()) {
      errors.name = "Le nom est requis"
    }
    if (!newProduct.sku.trim()) {
      errors.sku = "Le SKU est requis"
    }
    if (!newProduct.price || parseFloat(newProduct.price) <= 0) {
      errors.price = "Le prix doit être supérieur à 0"
    }
    if (!newProduct.quantity || parseInt(newProduct.quantity) < 0) {
      errors.quantity = "La quantité doit être positive"
    }
    setValidationErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }
    setIsSubmitting(true)
    try {
      const productData = {
        name: newProduct.name.trim(),
        sku: newProduct.sku.trim(),
        price: parseFloat(newProduct.price),
        quantity: parseInt(newProduct.quantity),
        category: newProduct.category.trim() || undefined,
        description: newProduct.description.trim() || undefined,
        active: newProduct.active
      }
      const response = await authFetch('products', {
        method: 'POST',
        body: JSON.stringify(productData),
      })
      if (!response.ok) {
        const errorText = await response.text()
        console.error(`API Error ${response.status}: ${response.url}`, errorText)
        const errorData = await response.json()
        throw new Error(errorData.message || `Erreur ${response.status}`)
      }
      // Reset form and close modal
      setNewProduct({
        name: "",
        sku: "",
        price: "",
        quantity: "",
        category: "",
        description: "",
        active: true
      })
      setValidationErrors({})
      setIsCreateDialogOpen(false)
      
      // Reload products
      await loadProducts()
    } catch (error: any) {
      setError(error.message || "Erreur lors de la création du produit")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleEditProduct = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!editingProduct || !validateForm()) {
      return
    }
    setIsSubmitting(true)
    try {
      const productData = {
        name: newProduct.name.trim(),
        sku: newProduct.sku.trim(),
        price: parseFloat(newProduct.price),
        quantity: parseInt(newProduct.quantity),
        category: newProduct.category.trim() || undefined,
        description: newProduct.description.trim() || undefined,
        active: newProduct.active
      }
      const response = await authFetch(`products/${editingProduct.id}`, {
        method: 'PUT',
        body: JSON.stringify(productData),
      })
      if (!response.ok) {
        const errorText = await response.text()
        console.error(`API Error ${response.status}: ${response.url}`, errorText)
        const errorData = await response.json()
        throw new Error(errorData.message || `Erreur ${response.status}`)
      }
      // Reset form and close modal
      setNewProduct({
        name: "",
        sku: "",
        price: "",
        quantity: "",
        category: "",
        description: "",
        active: true
      })
      setValidationErrors({})
      setEditingProduct(null)
      setIsEditDialogOpen(false)
      
      // Reload products
      await loadProducts()
    } catch (error: any) {
      setError(error.message || "Erreur lors de la modification du produit")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDeleteProduct = async (productId: number) => {
    if (!confirm("Êtes-vous sûr de vouloir supprimer ce produit ?")) {
      return
    }
    try {
      const response = await authFetch(`products/${productId}`, {
        method: 'DELETE',
      })
      if (!response.ok) {
        const errorText = await response.text()
        console.error(`API Error ${response.status}: ${response.url}`, errorText)
        throw new Error(`Erreur ${response.status}: ${response.statusText}`)
      }
      // Reload products
      await loadProducts()
    } catch (error: any) {
      setError(error.message || "Erreur lors de la suppression du produit")
    }
  }

  const openEditDialog = (product: Product) => {
    setEditingProduct(product)
    setNewProduct({
      name: product.name,
      sku: product.sku,
      price: product.price,
      quantity: product.quantity.toString(),
      category: product.category || "",
      description: product.description || "",
      active: product.active
    })
    setIsEditDialogOpen(true)
  }

  const resetForm = () => {
    setNewProduct({
      name: "",
      sku: "",
      price: "",
      quantity: "",
      category: "",
      description: "",
      active: true
    })
    setValidationErrors({})
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="mx-auto h-8 w-8 animate-spin text-blue-600" />
          <p className="mt-2 text-gray-600">Chargement des produits...</p>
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
                <Package className="h-6 w-6 text-green-600" />
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Produits</h1>
              </div>
            </div>
            <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
              <DialogTrigger asChild>
                <Button className="flex items-center space-x-2">
                  <Plus className="h-4 w-4" />
                  <span>Nouveau produit</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                  <DialogTitle>Créer un nouveau produit</DialogTitle>
                  <DialogDescription>
                    Remplissez les informations du produit. Les champs marqués d'un * sont obligatoires.
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleCreateProduct} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Nom *</Label>
                      <Input
                        id="name"
                        value={newProduct.name}
                        onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                        className={validationErrors.name ? "border-red-500" : ""}
                      />
                      {validationErrors.name && (
                        <p className="text-sm text-red-500">{validationErrors.name}</p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="sku">SKU *</Label>
                      <Input
                        id="sku"
                        value={newProduct.sku}
                        onChange={(e) => setNewProduct({ ...newProduct, sku: e.target.value })}
                        className={validationErrors.sku ? "border-red-500" : ""}
                      />
                      {validationErrors.sku && (
                        <p className="text-sm text-red-500">{validationErrors.sku}</p>
                      )}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="price">Prix *</Label>
                      <Input
                        id="price"
                        type="number"
                        step="0.01"
                        min="0"
                        value={newProduct.price}
                        onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                        className={validationErrors.price ? "border-red-500" : ""}
                      />
                      {validationErrors.price && (
                        <p className="text-sm text-red-500">{validationErrors.price}</p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="quantity">Quantité *</Label>
                      <Input
                        id="quantity"
                        type="number"
                        min="0"
                        value={newProduct.quantity}
                        onChange={(e) => setNewProduct({ ...newProduct, quantity: e.target.value })}
                        className={validationErrors.quantity ? "border-red-500" : ""}
                      />
                      {validationErrors.quantity && (
                        <p className="text-sm text-red-500">{validationErrors.quantity}</p>
                      )}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category">Catégorie</Label>
                    <Input
                      id="category"
                      value={newProduct.category}
                      onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={newProduct.description}
                      onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                    />
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch
                      id="active"
                      checked={newProduct.active}
                      onCheckedChange={(checked) => setNewProduct({ ...newProduct, active: checked })}
                    />
                    <Label htmlFor="active">Produit actif</Label>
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
                        "Créer le produit"
                      )}
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
            {/* Edit Product Dialog */}
            <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
              <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                  <DialogTitle>Modifier le produit</DialogTitle>
                  <DialogDescription>
                    Modifiez les informations du produit. Les champs marqués d'un * sont obligatoires.
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleEditProduct} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="edit-name">Nom *</Label>
                      <Input
                        id="edit-name"
                        value={newProduct.name}
                        onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                        className={validationErrors.name ? "border-red-500" : ""}
                      />
                      {validationErrors.name && (
                        <p className="text-sm text-red-500">{validationErrors.name}</p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="edit-sku">SKU *</Label>
                      <Input
                        id="edit-sku"
                        value={newProduct.sku}
                        onChange={(e) => setNewProduct({ ...newProduct, sku: e.target.value })}
                        className={validationErrors.sku ? "border-red-500" : ""}
                      />
                      {validationErrors.sku && (
                        <p className="text-sm text-red-500">{validationErrors.sku}</p>
                      )}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="edit-price">Prix *</Label>
                      <Input
                        id="edit-price"
                        type="number"
                        step="0.01"
                        min="0"
                        value={newProduct.price}
                        onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                        className={validationErrors.price ? "border-red-500" : ""}
                      />
                      {validationErrors.price && (
                        <p className="text-sm text-red-500">{validationErrors.price}</p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="edit-quantity">Quantité *</Label>
                      <Input
                        id="edit-quantity"
                        type="number"
                        min="0"
                        value={newProduct.quantity}
                        onChange={(e) => setNewProduct({ ...newProduct, quantity: e.target.value })}
                        className={validationErrors.quantity ? "border-red-500" : ""}
                      />
                      {validationErrors.quantity && (
                        <p className="text-sm text-red-500">{validationErrors.quantity}</p>
                      )}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="edit-category">Catégorie</Label>
                    <Input
                      id="edit-category"
                      value={newProduct.category}
                      onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="edit-description">Description</Label>
                    <Textarea
                      id="edit-description"
                      value={newProduct.description}
                      onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                    />
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch
                      id="edit-active"
                      checked={newProduct.active}
                      onCheckedChange={(checked) => setNewProduct({ ...newProduct, active: checked })}
                    />
                    <Label htmlFor="edit-active">Produit actif</Label>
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
                        "Modifier le produit"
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
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Gestion des produits</h2>
            <p className="mt-2 text-gray-600 dark:text-gray-400">
              Gérez votre inventaire et votre catalogue de produits
            </p>
          </div>
          {products.length > 0 && (
            <ExportButtons 
              data={products.map(product => ({
                "ID": product.id,
                "Nom": product.name,
                "SKU": product.sku,
                "Prix": `${parseFloat(product.price).toFixed(2)} €`,
                "Stock": product.quantity,
                "Catégorie": product.category || "",
                "Description": product.description || "",
                "Statut": product.active ? "Actif" : "Inactif",
                "Date création": new Date(product.created_at).toLocaleDateString()
              }))}
              filename="produits"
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

        {/* Products Table */}
        <Card>
          <CardHeader>
            <CardTitle>Liste des produits</CardTitle>
            <CardDescription>
              {products.length} produit(s) trouvé(s)
            </CardDescription>
          </CardHeader>
          <CardContent>
            {products.length === 0 ? (
              <div className="text-center py-12">
                <Package className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">Aucun produit</h3>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  Commencez par créer votre premier produit.
                </p>
                <div className="mt-6">
                  <Button onClick={() => setIsCreateDialogOpen(true)}>
                    <Plus className="h-4 w-4 mr-2" />
                    Nouveau produit
                  </Button>
                </div>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Nom</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">SKU</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Prix</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Stock</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Catégorie</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Statut</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product) => (
                      <tr key={product.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800">
                        <td className="py-3 px-4">
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">{product.name}</p>
                            {product.description && (
                              <p className="text-sm text-gray-500 dark:text-gray-400 truncate max-w-xs">
                                {product.description}
                              </p>
                            )}
                          </div>
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">{product.sku}</td>
                        <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">
                          {parseFloat(product.price).toFixed(2)} €
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">{product.quantity}</td>
                        <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">
                          {product.category || "-"}
                        </td>
                        <td className="py-3 px-4">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            product.active
                              ? "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-200"
                              : "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-200"
                          }`}>
                            {product.active ? "Actif" : "Inactif"}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex space-x-2">
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => openEditDialog(product)}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button 
                              variant="outline" 
                              size="sm"
                              className="text-red-600 hover:text-red-700"
                              onClick={() => handleDeleteProduct(product.id)}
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