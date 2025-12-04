
'use client';

import { useEffect, useRef, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Award, Users, Wrench, Clock, TrendingUp } from 'lucide-react';

interface StatItem {
  icon: React.ReactNode;
  label: string;
  value: number;
  suffix: string;
  color: string;
  bgColor: string;
}

export function ExperienceSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const stats: StatItem[] = [
    {
      icon: <Users className="h-6 w-6" />,
      label: 'Clientes Satisfechos',
      value: 5000,
      suffix: '+',
      color: 'text-primary',
      bgColor: 'bg-primary'
    },
    {
      icon: <Wrench className="h-6 w-6" />,
      label: 'Reparaciones Exitosas',
      value: 8000,
      suffix: '+',
      color: 'text-primary',
      bgColor: 'bg-primary'
    },
    {
      icon: <Clock className="h-6 w-6" />,
      label: 'Años de Experiencia',
      value: 10,
      suffix: '+',
      color: 'text-primary',
      bgColor: 'bg-primary'
    },
    {
      icon: <TrendingUp className="h-6 w-6" />,
      label: 'Tasa de Satisfacción',
      value: 98,
      suffix: '%',
      color: 'text-primary',
      bgColor: 'bg-primary'
    }
  ];

  useEffect(() => {
    const currentSection = sectionRef.current;
    
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (currentSection) {
      observer.observe(currentSection);
    }

    return () => {
      if (currentSection) {
        observer.unobserve(currentSection);
      }
    };
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="min-h-screen flex items-center border-b border-border"
    >
      <div className="container mx-auto px-4 max-w-6xl w-full">
        <div className="text-center mb-10 space-y-3">
          <Badge variant="outline" className="border-primary/50 text-primary text-xs">
            <Award className="h-3 w-3 mr-1" />
            Nuestra Trayectoria
          </Badge>
          <h2 className="text-3xl font-bold">Una Década de Excelencia</h2>
          <p className="text-muted-foreground text-sm max-w-2xl mx-auto">
            Más de 10 años brindando soluciones tecnológicas de calidad
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {stats.map((stat, index) => (
            <Card 
              key={index}
              className="bg-card border-border hover:border-primary/50 transition-all overflow-hidden"
              style={{
                animationDelay: `${index * 150}ms`
              }}
            >
              <CardContent className="p-5 space-y-3">
                <div className={`w-12 h-12 rounded-lg ${stat.bgColor}/10 flex items-center justify-center`}>
                  <div className={stat.color}>
                    {stat.icon}
                  </div>
                </div>
                
                <div className="space-y-1">
                  <div className="flex items-baseline gap-1">
                    <span className={`text-3xl font-bold ${stat.color}`}>
                      {isVisible ? stat.value : 0}
                    </span>
                    <span className={`text-xl font-bold ${stat.color}`}>
                      {stat.suffix}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground font-medium">
                    {stat.label}
                  </p>
                </div>

                <div className="relative h-1.5 bg-muted rounded-full overflow-hidden">
                  <div 
                    className={`absolute top-0 left-0 h-full ${stat.bgColor} rounded-full transition-all duration-2000 ease-out`}
                    style={{
                      width: isVisible ? '100%' : '0%',
                      transitionDelay: `${index * 150}ms`
                    }}
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-10 max-w-4xl mx-auto">
          <Card className="bg-card border-border hover:border-primary/50 transition-all">
            <CardContent className="p-6">
              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div className="space-y-1">
                  <div className="text-2xl font-bold text-primary">2014</div>
                  <p className="text-xs text-muted-foreground">Año de Fundación</p>
                </div>
                <div className="space-y-1">
                  <div className="text-2xl font-bold text-primary">24/7</div>
                  <p className="text-xs text-muted-foreground">Soporte Disponible</p>
                </div>
                <div className="space-y-1">
                  <div className="text-2xl font-bold text-primary">100%</div>
                  <p className="text-xs text-muted-foreground">Productos Originales</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
