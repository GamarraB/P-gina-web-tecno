
'use client';

import { Badge } from '@/components/ui/badge';
import { ProductCard } from './ProductCard';
import { products } from '@/data/products';
import { Sparkles } from 'lucide-react';

export function NewProductsSection() {
  const newProducts = products.slice(4, 8);

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Badge className="mb-4" variant="secondary">
            <Sparkles className="h-3 w-3 mr-1" />
            Recién Llegados
          </Badge>
          <h2 className="text-4xl font-bold mb-4">Productos Nuevos</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Los últimos lanzamientos en tecnología ya están disponibles
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
