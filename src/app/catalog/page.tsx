
'use client';

import { useState } from 'react';
import { Header } from '@/components/store/Header';
import { ProductCard } from '@/components/store/ProductCard';
import { CartSheet } from '@/components/store/CartSheet';
import { RepairDialog } from '@/components/store/RepairDialog';
import { CartProvider } from '@/contexts/CartContext';
import { products, categories } from '@/data/products';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, X, ChevronDown, ChevronUp } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { Separator } from '@/components/ui/separator';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

function CatalogContent() {
  const [cartOpen, setCartOpen] = useState(false);
  const [repairOpen, setRepairOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState([0, 6000]);
  const [sortBy, setSortBy] = useState('featured');
  const [showBrands, setShowBrands] = useState(true);
  const [showPrice, setShowPrice] = useState(true);

  const brands = Array.from(new Set(products.map(p => p.brand)));
  const maxPrice = Math.max(...products.map(p => p.price));

  const filteredProducts = products
    .filter(product => {
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           product.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesBrand = selectedBrands.length === 0 || selectedBrands.includes(product.brand);
      const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
      return matchesCategory && matchesSearch && matchesBrand && matchesPrice;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'name':
          return a.name.localeCompare(b.name);
        case 'featured':
        default:
          return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      }
    });

  const toggleBrand = (brand: string) => {
    setSelectedBrands(prev =>
      prev.includes(brand)
        ? prev.filter(b => b !== brand)
        : [...prev, brand]
    );
  };

  const clearFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setSelectedBrands([]);
    setPriceRange([0, maxPrice]);
    setSortBy('featured');
  };

  const hasActiveFilters = selectedBrands.length > 0 || searchQuery || selectedCategory !== 'all' || priceRange[0] !== 0 || priceRange[1] !== maxPrice;

  return (
    <div className="min-h-screen bg-background">
      <Header onCartClick={() => setCartOpen(true)} onRepairClick={() => setRepairOpen(true)} />
      
      <main className="container mx-auto px-4 py-6">
        <div className="flex gap-6">
          {/* Sidebar de Filtros */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-6 space-y-6">
              {/* Búsqueda */}
              <div className="bg-card border border-border rounded-lg p-4">
                <Label className="text-sm font-semibold mb-3 block">Buscar</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Buscar productos..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9"
                  />
                </div>
              </div>

              {/* Categorías */}
              <div className="bg-card border border-border rounded-lg p-4">
                <Label className="text-sm font-semibold mb-3 block">Categorías</Label>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors flex items-center gap-2 ${
                        selectedCategory === category.id
                          ? 'bg-primary text-primary-foreground'
                          : 'hover:bg-accent'
                      }`}
                    >
                      <span>{category.icon}</span>
                      <span>{category.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Marcas */}
              <div className="bg-card border border-border rounded-lg p-4">
                <button
                  onClick={() => setShowBrands(!showBrands)}
                  className="w-full flex items-center justify-between mb-3"
                >
                  <Label className="text-sm font-semibold cursor-pointer">Marcas</Label>
                  {showBrands ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </button>
                {showBrands && (
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {brands.map(brand => (
                      <div key={brand} className="flex items-center space-x-2">
                        <Checkbox
                          id={`brand-${brand}`}
                          checked={selectedBrands.includes(brand)}
                          onCheckedChange={() => toggleBrand(brand)}
                        />
                        <label
                          htmlFor={`brand-${brand}`}
                          className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer flex-1"
                        >
                          {brand}
                        </label>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Rango de Precio */}
              <div className="bg-card border border-border rounded-lg p-4">
                <button
                  onClick={() => setShowPrice(!showPrice)}
                  className="w-full flex items-center justify-between mb-3"
                >
                  <Label className="text-sm font-semibold cursor-pointer">Precio</Label>
                  {showPrice ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </button>
                {showPrice && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">S/ {priceRange[0]}</span>
                      <span className="text-muted-foreground">S/ {priceRange[1]}</span>
                    </div>
                    <Slider
                      min={0}
                      max={maxPrice}
                      step={50}
                      value={priceRange}
                      onValueChange={setPriceRange}
                    />
                  </div>
                )}
              </div>

              {/* Limpiar Filtros */}
              {hasActiveFilters && (
                <Button 
                  onClick={clearFilters} 
                  variant="outline" 
                  className="w-full gap-2"
                >
                  <X className="h-4 w-4" />
                  Limpiar Filtros
                </Button>
              )}
            </div>
          </aside>

          {/* Contenido Principal */}
          <div className="flex-1 min-w-0">
            {/* Header de Productos */}
            <div className="mb-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold tracking-tight">Catálogo de Productos</h1>
                  <p className="text-sm text-muted-foreground mt-1">
                    {filteredProducts.length} {filteredProducts.length === 1 ? 'producto encontrado' : 'productos encontrados'}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <Label className="text-sm whitespace-nowrap">Ordenar por:</Label>
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="featured">Destacados</SelectItem>
                      <SelectItem value="price-asc">Precio: Menor a Mayor</SelectItem>
                      <SelectItem value="price-desc">Precio: Mayor a Menor</SelectItem>
                      <SelectItem value="name">Nombre A-Z</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Filtros Móviles - Búsqueda */}
              <div className="lg:hidden">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Buscar productos..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9"
                  />
                </div>
              </div>

              {/* Categorías Móviles */}
              <div className="lg:hidden flex gap-2 overflow-x-auto pb-2">
                {categories.map((category) => (
                  <Button
                    key={category.id}
                    variant={selectedCategory === category.id ? 'default' : 'outline'}
                    onClick={() => setSelectedCategory(category.id)}
                    className="gap-2 whitespace-nowrap"
                    size="sm"
                  >
                    <span>{category.icon}</span>
                    <span>{category.name}</span>
                  </Button>
                ))}
              </div>

              <Separator />
            </div>

            {/* Grid de Productos */}
            {filteredProducts.length === 0 ? (
              <div className="text-center py-16">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-4">
                  <Search className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-semibold mb-2">No se encontraron productos</h3>
                <p className="text-muted-foreground mb-4">
                  Intenta ajustar los filtros o buscar con otros términos
                </p>
                {hasActiveFilters && (
                  <Button onClick={clearFilters} variant="outline">
                    Limpiar Filtros
                  </Button>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      <CartSheet open={cartOpen} onOpenChange={setCartOpen} />
      <RepairDialog open={repairOpen} onOpenChange={setRepairOpen} />
    </div>
  );
}

export default function CatalogPage() {
  return (
    <CartProvider>
      <CatalogContent />
    </CartProvider>
  );
}
