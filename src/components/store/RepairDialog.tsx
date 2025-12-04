
'use client';

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useState } from 'react';
import { toast } from 'sonner';
import { Wrench, Smartphone, Laptop, Monitor, Headphones, HardDrive, Cpu } from 'lucide-react';
import { api, ApiError } from '@/lib/api-client';

interface RepairDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const repairCategories = [
  {
    id: 'smartphone',
    name: 'Smartphones',
    icon: Smartphone,
    description: 'Reparación de pantallas, baterías, puertos de carga y más',
    color: 'from-blue-500 to-blue-600'
  },
  {
    id: 'laptop',
    name: 'Laptops',
    icon: Laptop,
    description: 'Limpieza, cambio de componentes, optimización y reparaciones',
    color: 'from-purple-500 to-purple-600'
  },
  {
    id: 'desktop',
    name: 'Computadoras',
    icon: Monitor,
    description: 'Ensamblaje, upgrades, mantenimiento y reparaciones',
    color: 'from-green-500 to-green-600'
  },
  {
    id: 'accessories',
    name: 'Accesorios',
    icon: Headphones,
    description: 'Reparación de auriculares, teclados, mouse y más',
    color: 'from-orange-500 to-orange-600'
  },
  {
    id: 'storage',
    name: 'Almacenamiento',
    icon: HardDrive,
    description: 'Recuperación de datos, clonación, upgrades de SSD',
    color: 'from-pink-500 to-pink-600'
  },
  {
    id: 'custom',
    name: 'Personalizado',
    icon: Cpu,
    description: 'Cualquier otro servicio técnico especializado',
    color: 'from-indigo-500 to-indigo-600'
  }
];

export function RepairDialog({ open, onOpenChange }: RepairDialogProps) {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    device: '',
    brand: '',
    model: '',
    description: ''
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedCategory) {
      toast.error('Por favor selecciona una categoría de servicio');
      return;
    }

    if (!formData.name || !formData.phone || !formData.device || !formData.description) {
      toast.error('Por favor completa los datos requeridos');
      return;
    }

    setSubmitting(true);

    try {
      await api.post('/repair-quotes', {
        device_type: selectedCategory,
        brand: formData.brand,
        model: formData.model,
        issue_description: formData.description,
        customer_name: formData.name,
        customer_phone: formData.phone,
        customer_email: formData.email
      });

      toast.success('¡Solicitud de cotización enviada!', {
        description: 'Nos pondremos en contacto contigo pronto con una cotización personalizada'
      });
      
      setFormData({
        name: '',
        phone: '',
        email: '',
        device: '',
        brand: '',
        model: '',
        description: ''
      });
      setSelectedCategory('');
      onOpenChange(false);
    } catch (error) {
      if (error instanceof ApiError) {
        toast.error(`Error: ${error.errorMessage}`);
      } else {
        toast.error('Error al enviar la solicitud');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-2xl">
            <Wrench className="h-6 w-6 text-primary" />
            Servicio Técnico Personalizado
          </DialogTitle>
          <DialogDescription className="text-base">
            Selecciona el tipo de servicio que necesitas y solicita una cotización gratuita
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-8">
          <div>
            <h3 className="font-semibold text-lg mb-4">Selecciona una Categoría</h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {repairCategories.map((category) => {
                const Icon = category.icon;
                return (
                  <Card
                    key={category.id}
                    className={`cursor-pointer transition-all hover:shadow-lg ${
                      selectedCategory === category.id
                        ? 'ring-2 ring-primary shadow-lg'
                        : 'hover:border-primary'
                    }`}
                    onClick={() => setSelectedCategory(category.id)}
                  >
                    <CardHeader className="pb-3">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-3`}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <CardTitle className="text-base">{category.name}</CardTitle>
                      <CardDescription className="text-sm">
                        {category.description}
                      </CardDescription>
                    </CardHeader>
                  </Card>
                );
              })}
            </div>
          </div>

          {selectedCategory && (
            <form onSubmit={handleSubmit} className="space-y-6 border-t pt-6">
              <div className="bg-primary/5 rounded-lg p-4 border border-primary/20">
                <h3 className="font-semibold text-lg mb-2">Cotización Personalizada</h3>
                <p className="text-sm text-muted-foreground">
                  Cada reparación es única. Completa el formulario y te enviaremos una cotización 
                  adaptada específicamente a las necesidades de tu equipo.
                </p>
              </div>
              
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="repair-name">Nombre Completo *</Label>
                  <Input
                    id="repair-name"
                    placeholder="Tu nombre completo"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="repair-phone">Teléfono / WhatsApp *</Label>
                  <Input
                    id="repair-phone"
                    type="tel"
                    placeholder="+51 999 888 777"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="repair-email">Email (Opcional)</Label>
                <Input
                  id="repair-email"
                  type="email"
                  placeholder="tu@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>

              <div className="grid gap-6 sm:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="repair-device">Tipo de Dispositivo *</Label>
                  <Input
                    id="repair-device"
                    placeholder="Ej: iPhone, Laptop, etc."
                    value={formData.device}
                    onChange={(e) => setFormData({ ...formData, device: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="repair-brand">Marca</Label>
                  <Input
                    id="repair-brand"
                    placeholder="Ej: Apple, HP, Samsung"
                    value={formData.brand}
                    onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="repair-model">Modelo</Label>
                  <Input
                    id="repair-model"
                    placeholder="Ej: 14 Pro, Pavilion 15"
                    value={formData.model}
                    onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="repair-description">Descripción del Problema *</Label>
                <Textarea
                  id="repair-description"
                  placeholder="Describe detalladamente el problema que tiene tu equipo. Mientras más información nos proporciones, más precisa será nuestra cotización..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={5}
                  required
                />
                <p className="text-xs text-muted-foreground">
                  Incluye detalles como: síntomas, cuándo comenzó el problema, si hubo algún incidente, etc.
                </p>
              </div>

              <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                <h4 className="font-semibold text-sm">¿Qué incluye nuestra cotización?</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>✓ Diagnóstico técnico detallado</li>
                  <li>✓ Costo estimado de la reparación</li>
                  <li>✓ Tiempo aproximado de reparación</li>
                  <li>✓ Garantía del servicio</li>
                  <li>✓ Sin compromiso de compra</li>
                </ul>
              </div>

              <div className="flex gap-3">
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1"
                  onClick={() => onOpenChange(false)}
                  disabled={submitting}
                >
                  Cancelar
                </Button>
                <Button type="submit" className="flex-1" disabled={submitting}>
                  {submitting ? 'Enviando...' : 'Solicitar Cotización Gratuita'}
                </Button>
              </div>
            </form>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
