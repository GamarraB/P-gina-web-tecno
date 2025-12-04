
'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ProductCard } from './ProductCard';
import { products } from '@/data/products';
import { Percent, TrendingDown } from 'lucide-react';
import Link from 'next/link';

export function PromotionalSection() {
  const promotionalProducts = products.slice(0, 4);

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-red-500 hover:bg-red-600">
            <Percent className="h-3 w-3 mr-1" />
            Ofertas Especiales
          </Badge>
          <h2 className="text-4xl font-bold mb-4">Promociones de la Semana</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Aprovecha nuestras ofertas exclusivas con descuentos de hasta 30%
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {promotionalProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center">
          <Link href="/catalog">
            <Button size="lg" variant="outline">
              Ver Todas las Ofertas
              <TrendingDown className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
