
'use client';

import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export function HeroSection() {
  return (
    <section className="relative h-[600px] w-full overflow-hidden bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600">
      <div className="absolute inset-0 bg-black/20" />
      
      <div className="container mx-auto px-4 h-full flex items-center relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center w-full">
          <div className="text-white space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              Tecnología de
              <br />
              <span className="text-yellow-300">Última Generación</span>
            </h1>
            <p className="text-xl text-gray-100 max-w-lg">
              Descubre los mejores productos tecnológicos con garantía y servicio técnico especializado en Perú
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/catalog">
                <Button size="lg" className="bg-white text-black hover:bg-gray-100">
                  Ver Catálogo
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                Servicio Técnico
              </Button>
            </div>
          </div>

          <div className="hidden lg:block relative h-[400px]">
            <Image
              src="https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=800"
              alt="Tecnología moderna"
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
