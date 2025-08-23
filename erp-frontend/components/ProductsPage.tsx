"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Plus, Search, Edit, Trash2 } from "lucide-react"
import ProductModal from "./ProductModal"
import ExportButtons from "./ExportButtons"
import { fetchProducts as fetchProductsAPI, createProduct, updateProduct, deleteProduct } from "@/src/lib/api"


interface Product {
  id: number
  nom: string
  prix: number
  stock: number
  description?: string
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      const data = await fetchProductsAPI()
      // Mapper les données de l'API vers le format du frontend
      const mappedProducts = data.map((product: any) => ({
        id: product.id,
        nom: product.name,
        prix: parseFloat(product.price),
        stock: product.quantity,
        description: product.description
      }))
      setProducts(mappedProducts)
    } catch (error) {
      console.error("Erreur lors du chargement des produits:", error)
      // Données de fallback
      setProducts([
        { id: 1, nom: "Ordinateur portable", prix: 899.99, stock: 15 },
        { id: 2, nom: "Souris sans fil", prix: 29.99, stock: 45 },
        { id: 3, nom: "Clavier mécanique", prix: 129.99, stock: 8 },
        { id: 4, nom: 'Écran 24"', prix: 199.99, stock: 22 },
        { id: 5, nom: "Webcam HD", prix: 79.99, stock: 3 },
      ])
    } finally {
      setLoading(false)
    }
  }

  const handleAddProduct = async (productData: Omit<Product, "id">) => {
    try {
      // Mapper les données du frontend vers le format de l'API
      const apiProductData = {
        name: productData.nom,
        price: productData.prix,
        quantity: productData.stock,
        description: productData.description,
        sku: `SKU-${Date.now()}`, // Générer un SKU unique
        category: 'General',
        active: true
      }
      
      const newProduct = await createProduct(apiProductData)
      // Mapper la réponse de l'API vers le format du frontend
      const mappedProduct = {
        id: newProduct.id,
        nom: newProduct.name,
        prix: parseFloat(newProduct.price),
        stock: newProduct.quantity,
        description: newProduct.description
      }
      setProducts([...products, mappedProduct])
    } catch (error) {
      console.error("Erreur lors de l'ajout:", error)
      // Simulation d'ajout en cas d'erreur
      const newProduct = { ...productData, id: Date.now() }
      setProducts([...products, newProduct])
    }
  }

  const handleEditProduct = async (productData: Product) => {
    try {
      // Mapper les données du frontend vers le format de l'API
      const apiProductData = {
        name: productData.nom,
        price: productData.prix,
        quantity: productData.stock,
        description: productData.description,
        category: 'General',
        active: true
      }
      
      const updatedProduct = await updateProduct(productData.id, apiProductData)
      // Mapper la réponse de l'API vers le format du frontend
      const mappedProduct = {
        id: updatedProduct.id,
        nom: updatedProduct.name,
        prix: parseFloat(updatedProduct.price),
        stock: updatedProduct.quantity,
        description: updatedProduct.description
      }
      setProducts(products.map((p) => (p.id === mappedProduct.id ? mappedProduct : p)))
    } catch (error) {
      console.error("Erreur lors de la modification:", error)
      // Simulation de modification en cas d'erreur
      setProducts(products.map((p) => (p.id === productData.id ? productData : p)))
    }
  }

  const handleDeleteProduct = async (id: number) => {
    if (!confirm("Êtes-vous sûr de vouloir supprimer ce produit ?")) return

    try {
      await deleteProduct(id)
      setProducts(products.filter((p) => p.id !== id))
    } catch (error) {
      console.error("Erreur lors de la suppression:", error)
      // Simulation de suppression en cas d'erreur
      setProducts(products.filter((p) => p.id !== id))
    }
  }

  const filteredProducts = products.filter((product) => product.nom.toLowerCase().includes(searchTerm.toLowerCase()))

  const getStockBadge = (stock: number) => {
    if (stock === 0) return <Badge variant="destructive">Rupture</Badge>
    if (stock < 10) return <Badge variant="secondary">Stock faible</Badge>
    return <Badge variant="default">En stock</Badge>
  }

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
          <h1 className="text-3xl font-bold text-gray-900">Gestion des produits</h1>
          <p className="text-gray-600">Gérez votre catalogue de produits</p>
        </div>
        <div className="flex space-x-2">
          <ExportButtons 
            data={products}
            filename="produits"
          />
          <Button onClick={() => setIsModalOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Ajouter un produit
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Liste des produits</CardTitle>
          <CardDescription>
            {products.length} produit{products.length > 1 ? "s" : ""} au total
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2 mb-4">
            <Search className="h-4 w-4 text-gray-400" />
            <Input
              placeholder="Rechercher un produit..."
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
                <TableHead>Prix</TableHead>
                <TableHead>Stock</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProducts.map((product) => (
                <TableRow key={product.id}>
                  <TableCell className="font-medium">{product.id}</TableCell>
                  <TableCell>{product.nom}</TableCell>
                  <TableCell>{product.prix.toFixed(2)} €</TableCell>
                  <TableCell>{product.stock}</TableCell>
                  <TableCell>{getStockBadge(product.stock)}</TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setEditingProduct(product)
                          setIsModalOpen(true)
                        }}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => handleDeleteProduct(product.id)}>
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

      <ProductModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setEditingProduct(null)
        }}
        onSubmit={editingProduct ? handleEditProduct : handleAddProduct}
        product={editingProduct}
      />
    </div>
  )
}
