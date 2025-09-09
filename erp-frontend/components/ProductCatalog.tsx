import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { Filter, X, Search, Grid, List } from "lucide-react"
import { Euro } from "lucide-react"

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
  availability: string
}

interface Filters {
  search: string
  category: string
  priceRange: [number, number]
  availability: string
  sortBy: string
}

interface ProductCatalogProps {
  products: Product[]
  onEdit: (product: Product) => void
  onDelete: (productId: number) => void
  onCreateNew?: () => void
}

export default function ProductCatalog({ products, onEdit, onDelete, onCreateNew }: ProductCatalogProps) {
  const [viewMode, setViewMode] = useState<'table' | 'catalog'>('catalog')
  const [showFilters, setShowFilters] = useState(true)
  const [filters, setFilters] = useState<Filters>({
    search: "",
    category: "all",
    priceRange: [0, 1000],
    availability: "all",
    sortBy: "name"
  })

  // Get unique categories from products
  const categories = useMemo(() => {
    const cats = products.map(p => p.category).filter(Boolean) as string[]
    return [...new Set(cats)].sort()
  }, [products])

  // Get max price for slider
  const maxPrice = useMemo(() => {
    if (products.length === 0) return 1000
    return Math.max(...products.map(p => parseFloat(p.price)))
  }, [products])

  // Filtered and sorted products
  const filteredProducts = useMemo(() => {
    let filtered = products.filter(product => {
      // Search filter
      if (filters.search && !product.name.toLowerCase().includes(filters.search.toLowerCase()) && 
          !product.sku.toLowerCase().includes(filters.search.toLowerCase()) &&
          !(product.description && product.description.toLowerCase().includes(filters.search.toLowerCase()))) {
        return false
      }
      
      // Category filter
      if (filters.category !== "all" && product.category !== filters.category) {
        return false
      }
      
      // Price range filter
      const price = parseFloat(product.price)
      if (price < filters.priceRange[0] || price > filters.priceRange[1]) {
        return false
      }
      
      // Availability filter
      if (filters.availability === "inStock" && product.quantity === 0) {
        return false
      }
      if (filters.availability === "outOfStock" && product.quantity > 0) {
        return false
      }
      if (filters.availability === "lowStock" && product.quantity > 5) {
        return false
      }
      
      return true
    })

    // Sort products
    filtered.sort((a, b) => {
      switch (filters.sortBy) {
        case "name":
          return a.name.localeCompare(b.name)
        case "price":
          return parseFloat(a.price) - parseFloat(b.price)
        case "priceDesc":
          return parseFloat(b.price) - parseFloat(a.price)
        case "stock":
          return b.quantity - a.quantity
        case "newest":
          return new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        default:
          return 0
      }
    })

    return filtered
  }, [products, filters])

  // Update price range when max price changes
  useMemo(() => {
    if (maxPrice > filters.priceRange[1]) {
      setFilters(prev => ({ ...prev, priceRange: [0, Math.ceil(maxPrice)] }))
    }
  }, [maxPrice])

  const resetFilters = () => {
    setFilters({
      search: "",
      category: "all",
      priceRange: [0, Math.ceil(maxPrice)],
      availability: "all",
      sortBy: "name"
    })
  }

  const getStockStatus = (quantity: number) => {
    if (quantity === 0) return { label: "Rupture", color: "destructive" }
    if (quantity <= 5) return { label: "Stock faible", color: "secondary" }
    return { label: "En stock", color: "default" }
  }

  const getStatusColor = (availability: string) => {
    switch (availability) {
      case "en_stock": return "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-700"
      case "rupture": return "bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-200 border border-rose-200 dark:border-rose-700"
      case "stock_faible": return "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-200 border border-amber-200 dark:border-amber-700"
      default: return "bg-slate-100 text-slate-800 dark:bg-slate-900/30 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
    }
  }

  const getStatusLabel = (availability: string) => {
    switch (availability) {
      case "en_stock": return "En stock"
      case "rupture": return "Rupture"
      case "stock_faible": return "Stock faible"
      default: return availability
    }
  }

  return (
    <div className="space-y-6">
      {/* View Mode Toggle and Filters */}
      <div className="flex flex-col sm:flex-row gap-6 justify-between items-start sm:items-center">
        <div className="flex items-center space-x-3">
          <Button
            onClick={() => setViewMode('catalog')}
            className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
              viewMode === 'catalog' 
                ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg hover:shadow-xl scale-105' 
                : 'bg-white dark:bg-slate-800 border-2 border-blue-200 dark:border-blue-700 text-blue-700 dark:text-blue-300 hover:border-blue-400 dark:hover:border-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20'
            }`}
          >
            <Grid className="h-5 w-5" />
            <span>Catalogue</span>
          </Button>
          <Button
            onClick={() => setViewMode('table')}
            className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
              viewMode === 'table' 
                ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg hover:shadow-xl scale-105' 
                : 'bg-white dark:bg-slate-800 border-2 border-blue-200 dark:border-blue-700 text-blue-700 dark:text-blue-300 hover:border-blue-400 dark:hover:border-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20'
            }`}
          >
            <List className="h-5 w-5" />
            <span>Tableau</span>
          </Button>
        </div>
        
        <div className="flex items-center space-x-3">
          <Button
            onClick={() => setShowFilters(!showFilters)}
            className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white px-6 py-3 rounded-xl font-medium shadow-lg hover:shadow-xl transition-all duration-200 flex items-center space-x-2"
          >
            <Filter className="h-5 w-5" />
            <span>{showFilters ? 'Masquer' : 'Afficher'} Filtres</span>
          </Button>
          {(filters.search || filters.category !== "all" || filters.availability !== "all" || filters.priceRange[0] > 0 || filters.priceRange[1] < maxPrice) && (
            <Button
              onClick={resetFilters}
              className="bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white px-4 py-3 rounded-xl font-medium shadow-lg hover:shadow-xl transition-all duration-200 flex items-center space-x-2"
            >
              <X className="h-5 w-5" />
              <span>Réinitialiser</span>
            </Button>
          )}
        </div>
      </div>

      {/* Filters Section */}
      {showFilters && (
        <Card className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-blue-900/20 dark:via-indigo-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-700 shadow-xl hover:shadow-2xl transition-all duration-300">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center space-x-3 text-blue-900 dark:text-blue-100">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                <Filter className="h-5 w-5 text-white" />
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
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-blue-400 group-focus-within:text-blue-600 transition-colors duration-200" />
                  <Input
                    id="search"
                    placeholder="Nom, SKU, description..."
                    value={filters.search}
                    onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                    className="pl-12 pr-4 py-3 bg-white dark:bg-slate-800 border-2 border-blue-200 dark:border-blue-700 focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 rounded-xl transition-all duration-200 hover:border-blue-300 dark:hover:border-blue-600"
                  />
                </div>
              </div>

              {/* Category */}
              <div className="space-y-3">
                <Label htmlFor="category" className="text-blue-800 dark:text-blue-200 font-semibold text-sm uppercase tracking-wide">
                  Catégorie
                </Label>
                <Select value={filters.category} onValueChange={(value) => setFilters({ ...filters, category: value })}>
                  <SelectTrigger className="bg-white dark:bg-slate-800 border-2 border-blue-200 dark:border-blue-700 focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 rounded-xl py-3 transition-all duration-200 hover:border-blue-300 dark:hover:border-blue-600">
                    <SelectValue placeholder="Toutes les catégories" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Toutes les catégories</SelectItem>
                    {categories.map(category => (
                      <SelectItem key={category} value={category}>{category}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Availability */}
              <div className="space-y-3">
                <Label htmlFor="availability" className="text-blue-800 dark:text-blue-200 font-semibold text-sm uppercase tracking-wide">
                  Disponibilité
                </Label>
                <Select value={filters.availability} onValueChange={(value) => setFilters({ ...filters, availability: value })}>
                  <SelectTrigger className="bg-white dark:bg-slate-800 border-2 border-blue-200 dark:border-blue-700 focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 rounded-xl py-3 transition-all duration-200 hover:border-blue-300 dark:hover:border-blue-600">
                    <SelectValue placeholder="Toutes" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tous</SelectItem>
                    <SelectItem value="en_stock">En stock</SelectItem>
                    <SelectItem value="stock_faible">Stock faible</SelectItem>
                    <SelectItem value="rupture">Rupture</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Sort */}
              <div className="space-y-3">
                <Label htmlFor="sort" className="text-blue-800 dark:text-blue-200 font-semibold text-sm uppercase tracking-wide">
                  Trier par
                </Label>
                <Select value={filters.sortBy} onValueChange={(value) => setFilters({ ...filters, sortBy: value })}>
                  <SelectTrigger className="bg-white dark:bg-slate-800 border-2 border-blue-200 dark:border-blue-700 focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 rounded-xl py-3 transition-all duration-200 hover:border-blue-300 dark:hover:border-blue-600">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="name">Nom A-Z</SelectItem>
                    <SelectItem value="price">Prix croissant</SelectItem>
                    <SelectItem value="priceDesc">Prix décroissant</SelectItem>
                    <SelectItem value="stock">Stock croissant</SelectItem>
                    <SelectItem value="newest">Plus récents</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Price Range */}
            <div className="space-y-4 bg-gradient-to-r from-white to-blue-50 dark:from-slate-800 dark:to-blue-900/20 rounded-xl p-6 border border-blue-100 dark:border-blue-800">
              <div className="flex items-center justify-between">
                <Label className="text-blue-800 dark:text-blue-200 font-semibold text-sm uppercase tracking-wide">
                  Fourchette de prix
                </Label>
                <div className="text-lg font-bold text-blue-600 dark:text-blue-400">
                  {filters.priceRange[0]}€ - {filters.priceRange[1]}€
                </div>
              </div>
              <div className="flex items-center space-x-6">
                <div className="flex-1">
                  <Label className="text-xs text-blue-600 dark:text-blue-400 mb-2 block">Prix minimum</Label>
                  <Input
                    type="number"
                    placeholder="Min"
                    value={filters.priceRange[0]}
                    onChange={(e) => setFilters({ ...filters, priceRange: [parseInt(e.target.value) || 0, filters.priceRange[1]] })}
                    className="w-full bg-white dark:bg-slate-800 border-2 border-blue-200 dark:border-blue-700 focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 rounded-lg py-2 transition-all duration-200 hover:border-blue-300 dark:hover:border-blue-600"
                  />
                </div>
                <div className="flex-1">
                  <Label className="text-xs text-blue-600 dark:text-blue-400 mb-2 block">Prix maximum</Label>
                  <Input
                    type="number"
                    placeholder="Max"
                    value={filters.priceRange[1]}
                    onChange={(e) => setFilters({ ...filters, priceRange: [filters.priceRange[0], parseInt(e.target.value) || maxPrice] })}
                    className="w-full bg-white dark:bg-slate-800 border-2 border-blue-200 dark:border-blue-700 focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 rounded-lg py-2 transition-all duration-200 hover:border-blue-300 dark:hover:border-blue-600"
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Results Summary */}
      <div className="flex justify-between items-center bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl p-4 border border-blue-200 dark:border-blue-700">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-blue-100 dark:bg-blue-800 rounded-full flex items-center justify-center">
            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
          </div>
          <p className="text-blue-800 dark:text-blue-200 font-medium">
            <span className="font-bold text-lg">{filteredProducts.length}</span> produit(s) trouvé(s) sur <span className="font-bold">{products.length}</span> total
          </p>
        </div>
        {filters.search || filters.category !== "all" || filters.availability !== "all" || 
          filters.priceRange[0] > 0 || filters.priceRange[1] < maxPrice ? (
                     <Badge className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-4 py-2 rounded-full font-medium shadow-lg">
             <svg className="h-4 w-4 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
               <circle cx="11" cy="11" r="8"/>
               <path d="m21 21-4.35-4.35"/>
             </svg>
             Filtres actifs
           </Badge>
        ) : null}
      </div>

      {/* Products Display */}
      {filteredProducts.length === 0 ? (
        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 shadow-lg">
          <CardContent className="pt-6">
            <div className="text-center py-16">
                             <div className="mx-auto h-16 w-16 text-slate-300 dark:text-slate-600 mb-4">
                 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full">
                   <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
                   <polyline points="3.27,6.96 12,12.01 20.73,6.96"/>
                   <line x1="12" y1="22.08" x2="12" y2="12"/>
                 </svg>
               </div>
              <h3 className="text-lg font-medium text-slate-900 dark:text-slate-100">
                {products.length === 0 ? "Aucun produit" : "Aucun produit ne correspond aux filtres"}
              </h3>
              <p className="mt-2 text-slate-500 dark:text-slate-400">
                {products.length === 0 
                  ? "Commencez par créer votre premier produit."
                  : "Essayez de modifier vos critères de recherche."
                }
              </p>
              {products.length === 0 && onCreateNew && (
                <div className="mt-6">
                  <Button onClick={onCreateNew} className="bg-blue-600 hover:bg-blue-700 text-white">
                    Créer un produit
                  </Button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      ) : viewMode === 'catalog' ? (
        /* Catalog View */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="group hover:shadow-xl transition-all duration-300 hover:scale-105 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-md overflow-hidden">
              <CardHeader className="pb-3 bg-gradient-to-r from-slate-50 to-gray-50 dark:from-slate-800 dark:to-gray-800 border-b border-slate-200 dark:border-slate-700">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <CardTitle className="text-lg line-clamp-2 text-slate-900 dark:text-slate-100 font-semibold">{product.name}</CardTitle>
                    <CardDescription className="text-sm text-slate-600 dark:text-slate-400 font-medium">
                      SKU: {product.sku}
                    </CardDescription>
                  </div>
                  <div className="flex flex-col items-end space-y-2">
                    <Badge className={`${getStatusColor(product.availability)} shadow-sm`}>
                      {getStatusLabel(product.availability)}
                    </Badge>
                    <Badge className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 shadow-sm">
                      {product.category}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4 p-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-2 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg border border-emerald-100 dark:border-emerald-800">
                    <span className="text-sm text-emerald-700 dark:text-emerald-300 font-medium flex items-center">
                      <Euro className="inline h-4 w-4 mr-2 text-emerald-600" />
                      Prix
                    </span>
                    <span className="text-lg font-bold text-emerald-600 dark:text-emerald-400">
                      {parseFloat(product.price).toFixed(2)} €
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-100 dark:border-blue-800">
                    <span className="text-sm text-blue-700 dark:text-blue-300 font-medium flex items-center">
                      <svg className="h-4 w-4 mr-2 text-blue-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
                        <polyline points="3.27,6.96 12,12.01 20.73,6.96"/>
                        <line x1="12" y1="22.08" x2="12" y2="12"/>
                      </svg>
                      Stock
                    </span>
                    <span className={`text-lg font-bold ${product.quantity > 10 ? 'text-emerald-600 dark:text-emerald-400' : product.quantity > 0 ? 'text-amber-600 dark:text-amber-400' : 'text-rose-600 dark:text-rose-400'}`}>
                      {product.quantity} unités
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center p-2 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-100 dark:border-purple-800">
                    <span className="text-sm text-purple-700 dark:text-purple-300 font-medium flex items-center">
                      <svg className="h-4 w-4 mr-2 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                      </svg>
                      Catégorie
                    </span>
                    <span className="text-sm font-semibold text-purple-900 dark:text-purple-100">
                      {product.category}
                    </span>
                  </div>
                </div>
                
                {onEdit && onDelete && (
                  <div className="flex space-x-3 pt-3">
                                         <Button 
                       className="flex-1 bg-blue-500 hover:bg-blue-600 text-white border border-blue-600 hover:border-blue-700 transition-colors shadow-md hover:shadow-lg"
                       onClick={() => onEdit(product)}
                     >
                       Modifier
                     </Button>
                     <Button 
                       className="flex-1 bg-red-500 hover:bg-red-600 text-white border border-red-600 hover:border-red-700 transition-colors shadow-md hover:shadow-lg"
                       onClick={() => onDelete(product.id)}
                     >
                       Supprimer
                     </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
                 /* Table View */
                   <Card className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-xl hover:shadow-2xl transition-all duration-300">
            <CardHeader className="bg-gradient-to-r from-slate-100 to-gray-100 dark:from-slate-800 dark:to-gray-800 border-b border-slate-200 dark:border-slate-700 pb-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                  <svg className="h-5 w-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                  </svg>
                </div>
                <div>
                  <CardTitle className="text-xl font-bold text-slate-900 dark:text-slate-100">Liste des produits</CardTitle>
                  <CardDescription className="text-slate-600 dark:text-slate-400 font-medium">
                    {filteredProducts.length} produit(s) trouvé(s)
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gradient-to-r from-slate-100 to-gray-100 dark:from-slate-800 dark:to-gray-800 border-b-2 border-slate-200 dark:border-slate-700">
                      <th className="text-left py-5 px-6 font-bold text-slate-900 dark:text-slate-100 text-sm uppercase tracking-wide">Nom</th>
                      <th className="text-left py-5 px-6 font-bold text-slate-900 dark:text-slate-100 text-sm uppercase tracking-wide">SKU</th>
                      <th className="text-left py-5 px-6 font-bold text-slate-900 dark:text-slate-100 text-sm uppercase tracking-wide">Prix</th>
                      <th className="text-left py-5 px-6 font-bold text-slate-900 dark:text-slate-100 text-sm uppercase tracking-wide">Stock</th>
                      <th className="text-left py-5 px-6 font-bold text-slate-900 dark:text-slate-100 text-sm uppercase tracking-wide">Catégorie</th>
                      {onEdit && onDelete && (
                        <th className="text-left py-5 px-6 font-bold text-slate-900 dark:text-slate-100 text-sm uppercase tracking-wide">Actions</th>
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProducts.map((product, index) => (
                      <tr key={product.id} className={`border-b border-slate-100 dark:border-slate-800 transition-all duration-200 hover:bg-slate-50 dark:hover:bg-slate-800/50 ${index % 2 === 0 ? 'bg-white dark:bg-slate-900' : 'bg-slate-50/30 dark:bg-slate-800/30'}`}>
                        <td className="py-5 px-6">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30 rounded-full flex items-center justify-center">
                              <svg className="h-5 w-5 text-blue-600 dark:text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
                                <polyline points="3.27,6.96 12,12.01 20.73,6.96"/>
                                <line x1="12" y1="22.08" x2="12" y2="12"/>
                              </svg>
                            </div>
                            <div>
                              <div className="font-semibold text-slate-900 dark:text-slate-100">{product.name}</div>
                              <div className="text-xs text-slate-500 dark:text-slate-400">ID: {product.id}</div>
                            </div>
                          </div>
                        </td>
                        <td className="py-5 px-6">
                          <span className="bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 px-3 py-2 rounded-xl text-sm font-semibold border border-blue-200 dark:border-blue-700 shadow-sm">
                            {product.sku}
                          </span>
                        </td>
                        <td className="py-5 px-6">
                          <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center">
                              <svg className="h-4 w-4 text-emerald-600 dark:text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7H14a3.5 3.5 0 0 1 0 7H7"/>
                              </svg>
                            </div>
                            <span className="font-bold text-lg text-emerald-600 dark:text-emerald-400">
                              {parseFloat(product.price).toFixed(2)} €
                            </span>
                          </div>
                        </td>
                        <td className="py-5 px-6">
                          <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center">
                              <svg className="h-4 w-4 text-slate-600 dark:text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
                                <polyline points="3.27,6.96 12,12.01 20.73,6.96"/>
                                <line x1="12" y1="22.08" x2="12" y2="12"/>
                              </svg>
                            </div>
                            <span className={`font-semibold text-lg ${product.quantity > 10 ? 'text-emerald-600 dark:text-emerald-400' : product.quantity > 0 ? 'text-amber-600 dark:text-amber-400' : 'text-rose-600 dark:text-rose-400'}`}>
                              {product.quantity} unités
                            </span>
                          </div>
                        </td>
                        <td className="py-5 px-6">
                          <Badge className="bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 text-purple-800 dark:text-purple-200 border border-purple-200 dark:border-purple-700 px-4 py-2 rounded-xl font-semibold shadow-sm">
                            {product.category}
                          </Badge>
                        </td>
                        {onEdit && onDelete && (
                          <td className="py-5 px-6">
                            <div className="flex items-center space-x-3">
                              <Button 
                                className="h-10 w-10 p-0 bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-200 rounded-xl group"
                                onClick={() => onEdit(product)}
                              >
                                <span className="sr-only">Modifier</span>
                                <svg className="h-5 w-5 group-hover:scale-110 transition-transform duration-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                  <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>
                                  <path d="m15 5 4 4"/>
                                </svg>
                              </Button>
                              <Button 
                                className="h-10 w-10 p-0 bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-200 rounded-xl group"
                                onClick={() => onDelete(product.id)}
                              >
                                <span className="sr-only">Supprimer</span>
                                <svg className="h-5 w-5 group-hover:scale-110 transition-transform duration-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                  <path d="M3 6h18"/>
                                  <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/>
                                  <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>
                                  <line x1="10" y1="11" x2="10" y2="17"/>
                                  <line x1="14" y1="11" x2="14" y2="17"/>
                                </svg>
                              </Button>
                            </div>
                          </td>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
      )}
    </div>
  )
}

