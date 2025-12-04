
'use client';

import { Product } from '@/types/product';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import Image from 'next/image';
import { toast } from 'sonner';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product);
    toast.success('Producto agregado', {
      description: `${product.name} se agregó al carrito`
    });
  };

  const finalPrice = product.discount 
    ? product.price * (1 - product.discount / 100)
    : product.price;

  return (
    <Card className="group border border-border bg-card hover:shadow-lg transition-all duration-300 overflow-hidden">
      <div className="relative h-56 w-full overflow-hidden bg-muted/30">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-contain p-4 group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {product.discount && product.discount > 0 && (
          <Badge className="absolute top-3 right-3 bg-foreground text-background hover:bg-foreground/90 text-xs font-medium">
            -{product.discount}%
          </Badge>
        )}
        {product.stock < 5 && product.stock > 0 && (
          <Badge className="absolute top-3 left-3 bg-orange-600 hover:bg-orange-700 text-xs">
            ¡Últimas {product.stock}!
          </Badge>
        )}
        {product.stock === 0 && (
          <Badge className="absolute top-3 left-3 bg-red-600 hover:bg-red-700 text-xs">
            Agotado
          </Badge>
        )}
      </div>
      
      <CardContent className="p-5 space-y-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-xs border-border font-normal">{product.brand}</Badge>
          </div>
          <h3 className="font-medium text-sm line-clamp-2 leading-snug group-hover:text-foreground/80 transition-colors">
            {product.name}
          </h3>
        </div>

        <div className="space-y-3">
          {product.discount && product.discount > 0 ? (
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-xl font-semibold">
                  S/ {finalPrice.toFixed(2)}
                </span>
                <span className="text-sm text-muted-foreground line-through">
                  S/ {product.price.toFixed(2)}
                </span>
              </div>
            </div>
          ) : (
            <div className="text-xl font-semibold">
              S/ {product.price.toFixed(2)}
            </div>
          )}
          
          <Button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="w-full bg-foreground text-background hover:bg-foreground/90 rounded-full"
            size="sm"
          >
            <ShoppingCart className="h-4 w-4 mr-2" />
            {product.stock === 0 ? 'Agotado' : 'Agregar al carrito'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
