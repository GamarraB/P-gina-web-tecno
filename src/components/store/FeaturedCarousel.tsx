
'use client';

import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { Zap, Shield, Sparkles } from 'lucide-react';

const featuredProducts = [
  {
    id: 1,
    title: 'Cable USB-C SuperCharge Pro',
    subtitle: 'Carga Ultra Rápida 100W',
    description: 'Cable de última generación con tecnología de carga rápida PD 3.0. Carga tu laptop, tablet o smartphone a máxima velocidad. Construcción reforzada con nylon trenzado para mayor durabilidad.',
    image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=800',
    features: ['100W Power Delivery', 'Cable trenzado reforzado', 'Conectores de aluminio', 'Garantía 2 años'],
    price: 89,
    badge: 'NUEVO',
  },
  {
    id: 2,
    title: 'Cargador GaN 65W Compacto',
    subtitle: 'Tecnología GaN de Nueva Generación',
    description: 'Cargador ultracompacto con tecnología GaN que reduce el tamaño en 40% sin sacrificar potencia. Carga hasta 3 dispositivos simultáneamente con distribución inteligente de energía.',
    image: 'https://images.unsplash.com/photo-1591290619762-c588f7e8e86f?w=800',
    features: ['65W total', '3 puertos (2 USB-C + 1 USB-A)', 'Tecnología GaN', 'Protección múltiple'],
    price: 149,
    badge: 'DESTACADO',
  },
  {
    id: 3,
    title: 'Hub USB-C 7 en 1',
    subtitle: 'Expande tu Conectividad',
    description: 'Hub multifuncional con 7 puertos: HDMI 4K, USB 3.0, lector SD/microSD, puerto Ethernet y carga PD. Perfecto para laptops modernas con puertos limitados.',
    image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=800',
    features: ['HDMI 4K@60Hz', 'USB 3.0 5Gbps', 'Carga PD 100W', 'Diseño aluminio'],
    price: 199,
    badge: 'POPULAR',
  },
];

export function FeaturedCarousel() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Badge className="mb-4" variant="secondary">
            <Sparkles className="h-3 w-3 mr-1" />
            Productos Destacados
          </Badge>
          <h2 className="text-4xl font-bold mb-4">Lo Último en Tecnología</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Descubre nuestros productos más innovadores con las últimas tecnologías del mercado
          </p>
        </div>

        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full max-w-6xl mx-auto"
        >
          <CarouselContent>
            {featuredProducts.map((product) => (
              <CarouselItem key={product.id} className="md:basis-1/2 lg:basis-1/3">
                <Card className="overflow-hidden h-full hover:shadow-xl transition-shadow">
                  <div className="relative h-64 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950">
                    <Image
                      src={product.image}
                      alt={product.title}
                      fill
                      className="object-cover"
                    />
                    <Badge className="absolute top-4 right-4 bg-yellow-500 text-black">
                      {product.badge}
                    </Badge>
                  </div>
                  <CardContent className="p-6 space-y-4">
                    <div>
                      <h3 className="text-xl font-bold mb-1">{product.title}</h3>
                      <p className="text-sm text-primary font-semibold">{product.subtitle}</p>
                    </div>
                    
                    <p className="text-sm text-muted-foreground line-clamp-3">
                      {product.description}
                    </p>

                    <div className="space-y-2">
                      {product.features.slice(0, 3).map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs">
                          <Zap className="h-3 w-3 text-yellow-500" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t">
                      <div>
                        <p className="text-2xl font-bold">S/ {product.price}</p>
                      </div>
                      <Button>Ver Más</Button>
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex" />
          <CarouselNext className="hidden md:flex" />
        </Carousel>
      </div>
    </section>
  );
}
