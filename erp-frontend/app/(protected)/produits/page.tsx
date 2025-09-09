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
import ProductCatalog from "@/components/ProductCatalog"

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
                  <Package className="h-9 w-9 text-white" />
                </div>
                <div>
                  <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-indigo-700 to-purple-700 dark:from-blue-400 dark:via-indigo-500 dark:to-purple-500 bg-clip-text text-transparent">
                    Produits
                  </h1>
                  <p className="text-blue-600 dark:text-blue-400 text-base font-semibold mt-1">
                    Gestion de l'inventaire
                  </p>
                </div>
              </div>
            </div>
            <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
              <DialogTrigger asChild>
                <Button className="flex items-center space-x-3 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white shadow-2xl hover:shadow-2xl transition-all duration-300 rounded-2xl px-8 py-4 font-semibold text-lg">
                  <Plus className="h-6 w-6" />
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
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Total Produits */}
          <Card className="bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30 border-blue-200 dark:border-blue-700 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-2 group">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-blue-600 dark:text-blue-400">Total Produits</p>
                  <p className="text-3xl font-bold text-blue-900 dark:text-blue-100">{products.length}</p>
                </div>
                <div className="h-12 w-12 bg-blue-100 dark:bg-blue-800 rounded-full flex items-center justify-center shadow-lg group-hover:rotate-12 transition-all duration-300">
                  <Package className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Produits Actifs */}
          <Card className="bg-gradient-to-br from-emerald-50 to-green-100 dark:from-emerald-900/30 dark:to-green-900/30 border-emerald-200 dark:border-emerald-700 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-2 group">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">Produits Actifs</p>
                  <p className="text-3xl font-bold text-emerald-900 dark:text-emerald-100">
                    {products.filter(p => p.active).length}
                  </p>
                </div>
                                 <div className="h-12 w-12 bg-emerald-100 dark:bg-emerald-800 rounded-full flex items-center justify-center shadow-lg group-hover:rotate-12 transition-all duration-300">
                   <svg className="h-6 w-6 text-emerald-600 dark:text-emerald-400" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                     <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                     <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none"/>
                   </svg>
                 </div>
              </div>
            </CardContent>
          </Card>

          {/* Stock Faible */}
          <Card className="bg-gradient-to-br from-amber-50 to-orange-100 dark:from-amber-900/30 dark:to-orange-900/30 border-amber-200 dark:border-amber-700 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-2 group">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-amber-600 dark:text-amber-400">Stock Faible</p>
                  <p className="text-3xl font-bold text-amber-900 dark:text-amber-100">
                    {products.filter(p => p.quantity < 10).length}
                  </p>
                </div>
                                 <div className="h-12 w-12 bg-amber-100 dark:bg-amber-800 rounded-full flex items-center justify-center shadow-lg group-hover:rotate-12 transition-all duration-300">
                   <svg className="h-6 w-6 text-amber-600 dark:text-amber-400" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                     <path d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" stroke="currentColor" strokeWidth="2" fill="none"/>
                   </svg>
                 </div>
              </div>
            </CardContent>
          </Card>

          {/* Valeur Stock */}
          <Card className="bg-gradient-to-br from-purple-50 to-violet-100 dark:from-purple-900/30 dark:to-violet-900/30 border-purple-200 dark:border-purple-700 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-2 group">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-purple-600 dark:text-purple-400">Valeur Stock</p>
                  <p className="text-3xl font-bold text-purple-900 dark:text-purple-100">
                    {products.reduce((sum, p) => sum + (parseFloat(p.price) * p.quantity), 0).toFixed(0)}€
                  </p>
                </div>
                                 <div className="h-12 w-12 bg-purple-100 dark:bg-purple-800 rounded-full flex items-center justify-center shadow-lg group-hover:rotate-12 transition-all duration-300">
                   <svg className="h-6 w-6 text-purple-600 dark:text-purple-400" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                     <path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                   </svg>
                 </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mb-8 flex justify-between items-start">
           <div>
             <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Gestion des produits</h2>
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

        {/* Product Catalog Component */}
        <ProductCatalog
          products={products}
          onEdit={openEditDialog}
          onDelete={handleDeleteProduct}
          onCreateNew={() => setIsCreateDialogOpen(true)}
        />
      </main>
    </div>
  )
}