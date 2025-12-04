
'use client';

import { useState, useRef } from 'react';
import { Header } from '@/components/store/Header';
import { CartSheet } from '@/components/store/CartSheet';
import { RepairDialog } from '@/components/store/RepairDialog';
import { CartProvider } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';
import { Package, Shield, Wrench, Star, Phone, Mail, MapPin, Clock, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { products } from '@/data/products';
import { motion, useScroll, useTransform } from 'framer-motion';

function StoreContent() {
  const [cartOpen, setCartOpen] = useState(false);
  const [repairOpen, setRepairOpen] = useState(false);

  const featuredProduct = products[0];
  const newProducts = products.slice(1, 5);

  const heroRef = useRef<HTMLDivElement>(null);
  const cinemaRef = useRef<HTMLDivElement>(null);
  const innovationRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const { scrollYProgress: cinemaScroll } = useScroll({
    target: cinemaRef,
    offset: ["start start", "end start"]
  });

  const { scrollYProgress: innovationScroll } = useScroll({
    target: innovationRef,
    offset: ["start start", "end start"]
  });

  const heroScale = useTransform(heroScroll, [0, 1], [1, 0.8]);
  const heroOpacity = useTransform(heroScroll, [0, 0.5, 1], [1, 0.8, 0]);
  const heroY = useTransform(heroScroll, [0, 1], [0, -100]);

  const cinemaScale = useTransform(cinemaScroll, [0, 0.5, 1], [1, 0.95, 0.7]);
  const cinemaRadius = useTransform(cinemaScroll, [0, 0.5, 1], [0, 16, 32]);
  const cinemaY = useTransform(cinemaScroll, [0, 1], [0, -150]);

  const innovationScale = useTransform(innovationScroll, [0, 0.5, 1], [1, 0.95, 0.7]);
  const innovationRadius = useTransform(innovationScroll, [0, 0.5, 1], [0, 16, 32]);
  const innovationY = useTransform(innovationScroll, [0, 1], [0, -150]);

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
  };

  const scaleIn = {
    initial: { opacity: 0, scale: 0.9 },
    whileInView: { opacity: 1, scale: 1 },
    viewport: { once: true },
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header onCartClick={() => setCartOpen(true)} onRepairClick={() => setRepairOpen(true)} />
      
      <main>
        {/* Hero Section Principal - Mejorado */}
        <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
          <motion.div 
            className="absolute inset-0 z-0"
            style={{ scale: heroScale, opacity: heroOpacity, y: heroY }}
          >
            <Image
              src="https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=1920"
              alt="Hero background"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-background" />
          </motion.div>
          
          <div className="container mx-auto px-4 relative z-10 max-w-7xl">
            <motion.div 
              className="text-center space-y-8 text-white"
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.2 }}
                className="inline-block"
              >
                <div className="px-6 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-sm font-medium">
                  ✨ Nuevos productos disponibles
                </div>
              </motion.div>

              <motion.h1 
                className="text-5xl md:text-7xl lg:text-8xl font-light tracking-tight"
                initial={{ opacity: 0, y: 80 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              >
                Tecnología que
                <br />
                <span className="font-semibold bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent">
                  Transforma Vidas
                </span>
              </motion.h1>
              
              <motion.p 
                className="text-lg md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed"
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                Descubre productos innovadores diseñados para mejorar tu experiencia digital
              </motion.p>
              
              <motion.div 
                className="flex flex-col sm:flex-row gap-4 justify-center pt-4"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link href="/catalog">
                  <Button size="lg" className="bg-white text-black hover:bg-white/90 rounded-full px-10 text-lg h-14 shadow-2xl shadow-white/20">
                    Explorar productos
                    <ChevronRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-2 border-white/30 text-white hover:bg-white/10 backdrop-blur-sm rounded-full px-10 text-lg h-14"
                  onClick={() => setRepairOpen(true)}
                >
                  Servicio técnico
                </Button>
              </motion.div>
            </motion.div>
          </div>

          <motion.div 
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronRight className="h-8 w-8 text-white rotate-90 opacity-60" />
          </motion.div>
        </section>

        {/* Sección Hero con Imagen - "La magia del cine en casa" con efecto parallax */}
        <section ref={cinemaRef} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background py-20">
          <motion.div 
            className="absolute inset-0 z-0 mx-4 md:mx-8 lg:mx-16"
            style={{ 
              scale: cinemaScale, 
              borderRadius: cinemaRadius,
              y: cinemaY
            }}
          >
            <div className="relative w-full h-full overflow-hidden" style={{ borderRadius: 'inherit' }}>
              <Image
                src="https://images.unsplash.com/photo-1593784991095-a205069470b6?w=1920"
                alt="Experiencia visual"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
            </div>
          </motion.div>

          <div className="container mx-auto px-4 relative z-10 max-w-7xl">
            <motion.div 
              className="max-w-2xl text-white"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.h2 
                className="text-4xl md:text-6xl lg:text-7xl font-light mb-6"
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                La magia del cine
                <br />
                <span className="font-semibold">en casa</span>
              </motion.h2>
              
              <motion.p 
                className="text-lg md:text-xl text-white/90 mb-8 max-w-xl"
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                Experimenta una calidad de imagen excepcional con nuestras pantallas de última generación
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link href="/catalog">
                  <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-black rounded-full px-8">
                    Descubre más
                  </Button>
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Featured Product Section */}
        <section className="min-h-screen flex items-center bg-muted/30">
          <div className="container mx-auto px-4 max-w-7xl w-full py-20">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div 
                className="relative h-[400px] lg:h-[600px] order-2 lg:order-1"
                {...scaleIn}
              >
                <Image
                  src={featuredProduct.image}
                  alt={featuredProduct.name}
                  fill
                  className="object-contain"
                  priority
                />
              </motion.div>

              <motion.div 
                className="space-y-6 order-1 lg:order-2 text-center lg:text-left"
                {...fadeInUp}
              >
                <motion.div 
                  className="inline-block px-4 py-1 bg-foreground text-background text-xs font-medium rounded-full"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  NUEVO
                </motion.div>

                <h2 className="text-4xl md:text-5xl lg:text-6xl font-light">
                  {featuredProduct.name}
                </h2>

                <p className="text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0">
                  {featuredProduct.description}
                </p>

                <div className="space-y-3">
                  {featuredProduct.specs?.slice(0, 3).map((spec, index) => (
                    <motion.div 
                      key={index} 
                      className="flex items-center gap-3 justify-center lg:justify-start"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1, duration: 0.5 }}
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-foreground" />
                      <span className="text-sm text-muted-foreground">{spec}</span>
                    </motion.div>
                  ))}
                </div>

                <motion.div 
                  className="flex flex-col sm:flex-row gap-4 pt-4 justify-center lg:justify-start"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                >
                  <Link href="/catalog">
                    <Button size="lg" className="bg-foreground text-background hover:bg-foreground/90 rounded-full px-8">
                      Comprar ahora
                    </Button>
                  </Link>
                  <Link href="/catalog">
                    <Button size="lg" variant="outline" className="rounded-full px-8">
                      Más información
                    </Button>
                  </Link>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Sección Hero - Innovación con efecto parallax */}
        <section ref={innovationRef} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background py-20">
          <motion.div 
            className="absolute inset-0 z-0 mx-4 md:mx-8 lg:mx-16"
            style={{ 
              scale: innovationScale, 
              borderRadius: innovationRadius,
              y: innovationY
            }}
          >
            <div className="relative w-full h-full overflow-hidden" style={{ borderRadius: 'inherit' }}>
              <Image
                src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1920"
                alt="Innovación"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/60 to-black/40" />
            </div>
          </motion.div>

          <div className="container mx-auto px-4 relative z-10 max-w-7xl">
            <motion.div 
              className="text-center text-white space-y-6"
              {...fadeInUp}
            >
              <h2 className="text-4xl md:text-6xl lg:text-7xl font-light">
                Innovación sin
                <br />
                <span className="font-semibold">límites</span>
              </h2>
              
              <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
                Tecnología de vanguardia que se adapta a tu estilo de vida
              </p>
            </motion.div>
          </div>
        </section>

        {/* Products Grid - Diseño Bento */}
        <section className="min-h-screen flex items-center">
          <div className="container mx-auto px-4 max-w-7xl w-full py-20">
            <motion.div 
              className="text-center mb-16 space-y-4"
              {...fadeInUp}
            >
              <h2 className="text-4xl md:text-5xl font-light">
                Explora nuestra colección
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Productos cuidadosamente seleccionados para ti
              </p>
            </motion.div>

            {/* Grid Bento - Diseño asimétrico */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
              {newProducts.map((product, index) => {
                const bentoSizes = [
                  'col-span-2 row-span-2',
                  'col-span-1 row-span-1',
                  'col-span-1 row-span-2',
                  'col-span-2 row-span-1',
                ];
                
                return (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    className={bentoSizes[index % bentoSizes.length]}
                  >
                    <Link href="/catalog" className="block h-full">
                      <Card className="group border-0 bg-card hover:bg-muted/50 transition-all duration-300 overflow-hidden h-full">
                        <CardContent className="p-0 h-full flex flex-col">
                          <div className="relative flex-1 overflow-hidden">
                            <Image
                              src={product.image}
                              alt={product.name}
                              fill
                              className="object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                            />
                          </div>
                          <div className="px-4 pb-4 space-y-1">
                            <h3 className="font-medium text-sm line-clamp-2">
                              {product.name}
                            </h3>
                            <p className="text-xs text-muted-foreground">
                              {product.brand}
                            </p>
                            <p className="text-base font-semibold">
                              S/ {product.price.toFixed(2)}
                            </p>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            <motion.div 
              className="text-center mt-12"
              {...fadeInUp}
            >
              <Link href="/catalog">
                <Button size="lg" variant="outline" className="rounded-full px-8">
                  Ver todos los productos
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="min-h-screen flex items-center bg-muted/30">
          <div className="container mx-auto px-4 max-w-7xl w-full py-20">
            <motion.div 
              className="text-center mb-16 space-y-4"
              {...fadeInUp}
            >
              <h2 className="text-4xl md:text-5xl font-light">
                ¿Por qué elegirnos?
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: Package, title: 'Recojo en tienda', desc: 'Disponible de inmediato' },
                { icon: Shield, title: 'Garantía oficial', desc: 'Productos certificados' },
                { icon: Wrench, title: 'Servicio técnico', desc: 'Reparaciones especializadas' },
                { icon: Star, title: 'Atención premium', desc: 'Soporte personalizado' }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  className="text-center space-y-4"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                >
                  <motion.div 
                    className="mx-auto w-16 h-16 rounded-full bg-foreground/5 flex items-center justify-center"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <item.icon className="h-8 w-8" />
                  </motion.div>
                  <h3 className="font-medium text-lg">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section className="min-h-screen flex items-center">
          <div className="container mx-auto px-4 max-w-7xl w-full py-20">
            <motion.div 
              className="text-center mb-16 space-y-4"
              {...fadeInUp}
            >
              <h2 className="text-4xl md:text-5xl font-light">
                Una década de excelencia
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Comprometidos con la calidad y la innovación
              </p>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
              {[
                { value: '5000+', label: 'Clientes' },
                { value: '8000+', label: 'Reparaciones' },
                { value: '10+', label: 'Años' },
                { value: '98%', label: 'Satisfacción' }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  className="text-center space-y-2"
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.6, type: "spring" }}
                >
                  <div className="text-5xl md:text-6xl font-light">{stat.value}</div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Repair Services Section */}
        <section className="min-h-screen flex items-center bg-muted/30">
          <div className="container mx-auto px-4 max-w-7xl w-full py-20">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div 
                className="space-y-8 text-center lg:text-left order-2 lg:order-1"
                {...fadeInUp}
              >
                <h2 className="text-4xl md:text-5xl font-light">
                  Servicio técnico
                  <br />
                  <span className="font-semibold">especializado</span>
                </h2>

                <p className="text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0">
                  Reparaciones personalizadas con diagnóstico gratuito y garantía en todos nuestros trabajos
                </p>

                <div className="space-y-4">
                  {[
                    { title: 'Diagnóstico sin costo', desc: 'Evaluamos tu equipo gratuitamente' },
                    { title: 'Técnicos certificados', desc: 'Personal con amplia experiencia' },
                    { title: 'Garantía incluida', desc: 'Respaldamos nuestro trabajo' }
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      className="flex items-start gap-4 justify-center lg:justify-start"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1, duration: 0.5 }}
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-foreground mt-2" />
                      <div className="text-left">
                        <h3 className="font-medium mb-1">{item.title}</h3>
                        <p className="text-sm text-muted-foreground">{item.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <motion.div 
                  className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                >
                  <Button 
                    size="lg" 
                    className="bg-foreground text-background hover:bg-foreground/90 rounded-full px-8"
                    onClick={() => setRepairOpen(true)}
                  >
                    Solicitar cotización
                  </Button>
                </motion.div>
              </motion.div>

              <motion.div 
                className="relative h-[400px] lg:h-[600px] order-1 lg:order-2"
                {...scaleIn}
              >
                <Image
                  src="https://images.unsplash.com/photo-1625948515291-69613efd103f?w=1200"
                  alt="Servicio técnico"
                  fill
                  className="object-cover rounded-2xl"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="min-h-screen flex items-center">
          <div className="container mx-auto px-4 max-w-7xl w-full py-20">
            <motion.div 
              className="text-center mb-16 space-y-4"
              {...fadeInUp}
            >
              <h2 className="text-4xl md:text-5xl font-light">
                Estamos aquí para ti
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Visítanos o contáctanos por tu medio preferido
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
              {[
                { icon: MapPin, title: 'Ubicación', info: 'Av. Tecnología 123\nSan Isidro, Lima' },
                { icon: Phone, title: 'Teléfono', info: '+51 999 888 777' },
                { icon: Mail, title: 'Email', info: 'ventas@techstore.pe' },
                { icon: Clock, title: 'Horario', info: 'Lun - Sáb\n9:00 AM - 7:00 PM' }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  className="text-center space-y-4"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                >
                  <motion.div 
                    className="mx-auto w-16 h-16 rounded-full bg-foreground/5 flex items-center justify-center"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <item.icon className="h-8 w-8" />
                  </motion.div>
                  <div>
                    <h3 className="font-medium mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground whitespace-pre-line">
                      {item.info}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div 
              className="text-center"
              {...fadeInUp}
            >
              <Button size="lg" className="bg-foreground text-background hover:bg-foreground/90 rounded-full px-8">
                <Phone className="mr-2 h-5 w-5" />
                Contactar por WhatsApp
              </Button>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-background">
        <div className="container mx-auto px-4 py-16 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="space-y-4">
              <h3 className="font-semibold text-lg">TechStore</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Tecnología de calidad con garantía oficial y servicio técnico especializado
              </p>
            </div>
            
            <div className="space-y-4">
              <h3 className="font-semibold">Productos</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/catalog" className="hover:text-foreground transition-colors">
                    Laptops
                  </Link>
                </li>
                <li>
                  <Link href="/catalog" className="hover:text-foreground transition-colors">
                    Smartphones
                  </Link>
                </li>
                <li>
                  <Link href="/catalog" className="hover:text-foreground transition-colors">
                    Accesorios
                  </Link>
                </li>
              </ul>
            </div>
            
            <div className="space-y-4">
              <h3 className="font-semibold">Servicios</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <button 
                    onClick={() => setRepairOpen(true)} 
                    className="hover:text-foreground transition-colors"
                  >
                    Reparaciones
                  </button>
                </li>
                <li>
                  <Link href="/catalog" className="hover:text-foreground transition-colors">
                    Garantía
                  </Link>
                </li>
              </ul>
            </div>
            
            <div className="space-y-4">
              <h3 className="font-semibold">Contacto</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>+51 999 888 777</li>
                <li>ventas@techstore.pe</li>
                <li>Av. Tecnología 123</li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-border text-center text-sm text-muted-foreground">
            <p>© 2024 TechStore Perú. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>

      <CartSheet open={cartOpen} onOpenChange={setCartOpen} />
      <RepairDialog open={repairOpen} onOpenChange={setRepairOpen} />
    </div>
  );
}

export default function Home() {
  return (
    <CartProvider>
      <StoreContent />
    </CartProvider>
  );
}
