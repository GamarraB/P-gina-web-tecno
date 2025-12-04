
'use client';

import { useEffect, useState } from 'react';
import { api, ApiError } from '@/lib/api-client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { Wrench, Calendar, Phone, Mail, Edit } from 'lucide-react';

interface RepairQuote {
  id: number;
  quote_number: string;
  device_type: string;
  brand?: string;
  model?: string;
  issue_description: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string;
  status: string;
  estimated_cost?: number;
  estimated_days?: number;
  admin_notes?: string;
  created_at: string;
}

const statusColors: Record<string, string> = {
  pending: 'bg-yellow-500',
  reviewed: 'bg-blue-500',
  quoted: 'bg-purple-500',
  approved: 'bg-green-500',
  in_progress: 'bg-indigo-500',
  completed: 'bg-emerald-500',
  cancelled: 'bg-red-500'
};

const statusLabels: Record<string, string> = {
  pending: 'Pendiente',
  reviewed: 'Revisado',
  quoted: 'Cotizado',
  approved: 'Aprobado',
  in_progress: 'En Progreso',
  completed: 'Completado',
  cancelled: 'Cancelado'
};

export function RepairQuotesManager() {
  const [quotes, setQuotes] = useState<RepairQuote[]>([]);
  const [loading, setLoading] = useState(false);
  const [editingQuote, setEditingQuote] = useState<RepairQuote | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    status: '',
    estimated_cost: '',
    estimated_days: '',
    admin_notes: ''
  });

  useEffect(() => {
    fetchQuotes();
  }, []);

  const fetchQuotes = async () => {
    setLoading(true);
    try {
      const data = await api.get<RepairQuote[]>('/repair-quotes');
      setQuotes(data);
    } catch (error) {
      if (error instanceof ApiError) {
        toast.error(`Error al cargar cotizaciones: ${error.errorMessage}`);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (quote: RepairQuote) => {
    setEditingQuote(quote);
    setFormData({
      status: quote.status,
      estimated_cost: quote.estimated_cost?.toString() || '',
      estimated_days: quote.estimated_days?.toString() || '',
      admin_notes: quote.admin_notes || ''
    });
    setDialogOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!editingQuote) return;

    try {
      const updateData = {
        status: formData.status,
        estimated_cost: formData.estimated_cost ? parseFloat(formData.estimated_cost) : null,
        estimated_days: formData.estimated_days ? parseInt(formData.estimated_days) : null,
        admin_notes: formData.admin_notes
      };

      await api.put(`/repair-quotes?id=${editingQuote.id}`, updateData);
      toast.success('Cotización actualizada exitosamente');
      setDialogOpen(false);
      fetchQuotes();
    } catch (error) {
      if (error instanceof ApiError) {
        toast.error(`Error: ${error.errorMessage}`);
      }
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Gestión de Cotizaciones de Reparación</CardTitle>
          <CardDescription>Administra las solicitudes de reparación de los clientes</CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          {loading ? (
            <div className="text-center py-8 text-muted-foreground">
              Cargando cotizaciones...
            </div>
          ) : quotes.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              No hay cotizaciones registradas
            </div>
          ) : (
            <div className="grid gap-4">
              {quotes.map((quote) => (
                <Card key={quote.id}>
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div className="flex items-start justify-between">
                        <div className="space-y-2 flex-1">
                          <div className="flex items-center gap-2">
                            <Wrench className="h-4 w-4 text-muted-foreground" />
                            <span className="font-semibold">{quote.quote_number}</span>
                            <Badge className={statusColors[quote.status]}>
                              {statusLabels[quote.status]}
                            </Badge>
                          </div>

                          <div className="text-sm">
                            <span className="font-medium">Dispositivo: </span>
                            <span>{quote.device_type}</span>
                            {quote.brand && <span> - {quote.brand}</span>}
                            {quote.model && <span> {quote.model}</span>}
                          </div>

                          <div className="text-sm">
                            <span className="font-medium">Problema: </span>
                            <span className="text-muted-foreground">{quote.issue_description}</span>
                          </div>

                          <div className="flex flex-wrap gap-4 text-sm">
                            <div className="flex items-center gap-1">
                              <Phone className="h-3 w-3 text-muted-foreground" />
                              <span className="font-medium">{quote.customer_name}</span>
                              <span className="text-muted-foreground">- {quote.customer_phone}</span>
                            </div>
                            {quote.customer_email && (
                              <div className="flex items-center gap-1">
                                <Mail className="h-3 w-3 text-muted-foreground" />
                                <span className="text-muted-foreground">{quote.customer_email}</span>
                              </div>
                            )}
                          </div>

                          {(quote.estimated_cost || quote.estimated_days) && (
                            <div className="flex gap-4 text-sm pt-2">
                              {quote.estimated_cost && (
                                <div>
                                  <span className="font-medium">Costo estimado: </span>
                                  <span className="text-green-600 font-semibold">
                                    S/ {quote.estimated_cost.toFixed(2)}
                                  </span>
                                </div>
                              )}
                              {quote.estimated_days && (
                                <div>
                                  <span className="font-medium">Tiempo estimado: </span>
                                  <span>{quote.estimated_days} días</span>
                                </div>
                              )}
                            </div>
                          )}

                          {quote.admin_notes && (
                            <div className="text-sm bg-muted/50 p-3 rounded">
                              <span className="font-medium">Notas internas: </span>
                              <span className="text-muted-foreground">{quote.admin_notes}</span>
                            </div>
                          )}

                          <div className="flex items-center gap-2 text-xs text-muted-foreground pt-2">
                            <Calendar className="h-3 w-3" />
                            {new Date(quote.created_at).toLocaleDateString('es-PE', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </div>
                        </div>

                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleEdit(quote)}
                        >
                          <Edit className="h-4 w-4 mr-2" />
                          Editar
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Actualizar Cotización</DialogTitle>
            <DialogDescription>
              Actualiza el estado y detalles de la cotización
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="status">Estado</Label>
              <Select
                value={formData.status}
                onValueChange={(value) => setFormData({ ...formData, status: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(statusLabels).map(([value, label]) => (
                    <SelectItem key={value} value={value}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="cost">Costo Estimado (S/)</Label>
                <Input
                  id="cost"
                  type="number"
                  step="0.01"
                  value={formData.estimated_cost}
                  onChange={(e) => setFormData({ ...formData, estimated_cost: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="days">Días Estimados</Label>
                <Input
                  id="days"
                  type="number"
                  value={formData.estimated_days}
                  onChange={(e) => setFormData({ ...formData, estimated_days: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Notas Internas</Label>
              <Textarea
                id="notes"
                value={formData.admin_notes}
                onChange={(e) => setFormData({ ...formData, admin_notes: e.target.value })}
                rows={4}
                placeholder="Notas para uso interno del equipo..."
              />
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={() => setDialogOpen(false)}
              >
                Cancelar
              </Button>
              <Button type="submit" className="flex-1">
                Actualizar Cotización
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
