
'use client';

import { useEffect, useState } from 'react';
import { api, ApiError } from '@/lib/api-client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { Package, Calendar, DollarSign } from 'lucide-react';

interface Order {
  id: number;
  order_number: string;
  status: string;
  total: number;
  customer_notes?: string;
  shipping_address?: string;
  created_at: string;
  payment_method?: string;
  payment_status: string;
}

const statusColors: Record<string, string> = {
  pending: 'bg-yellow-500',
  confirmed: 'bg-blue-500',
  processing: 'bg-purple-500',
  shipped: 'bg-indigo-500',
  delivered: 'bg-green-500',
  cancelled: 'bg-red-500'
};

const statusLabels: Record<string, string> = {
  pending: 'Pendiente',
  confirmed: 'Confirmado',
  processing: 'En Proceso',
  shipped: 'Enviado',
  delivered: 'Entregado',
  cancelled: 'Cancelado'
};

export function OrdersManager() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const data = await api.get<Order[]>('/orders');
      setOrders(data);
    } catch (error) {
      if (error instanceof ApiError) {
        toast.error(`Error al cargar órdenes: ${error.errorMessage}`);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (orderId: number, newStatus: string) => {
    try {
      await api.put(`/orders?id=${orderId}`, { status: newStatus });
      toast.success('Estado actualizado exitosamente');
      fetchOrders();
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
          <CardTitle>Gestión de Órdenes</CardTitle>
          <CardDescription>Administra las órdenes de compra de los clientes</CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          {loading ? (
            <div className="text-center py-8 text-muted-foreground">
              Cargando órdenes...
            </div>
          ) : orders.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              No hay órdenes registradas
            </div>
          ) : (
            <div className="grid gap-4">
              {orders.map((order) => (
                <Card key={order.id}>
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div className="flex items-start justify-between">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <Package className="h-4 w-4 text-muted-foreground" />
                            <span className="font-semibold">{order.order_number}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Calendar className="h-3 w-3" />
                            {new Date(order.created_at).toLocaleDateString('es-PE', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </div>
                        </div>

                        <div className="text-right space-y-2">
                          <div className="flex items-center gap-2 justify-end">
                            <DollarSign className="h-4 w-4 text-muted-foreground" />
                            <span className="font-semibold text-lg">
                              S/ {order.total.toFixed(2)}
                            </span>
                          </div>
                          <Badge className={statusColors[order.status]}>
                            {statusLabels[order.status]}
                          </Badge>
                        </div>
                      </div>

                      {order.shipping_address && (
                        <div className="text-sm">
                          <span className="text-muted-foreground">Dirección: </span>
                          <span>{order.shipping_address}</span>
                        </div>
                      )}

                      {order.customer_notes && (
                        <div className="text-sm">
                          <span className="text-muted-foreground">Notas: </span>
                          <span>{order.customer_notes}</span>
                        </div>
                      )}

                      <div className="flex items-center gap-2 pt-2">
                        <span className="text-sm text-muted-foreground">Cambiar estado:</span>
                        <Select
                          value={order.status}
                          onValueChange={(value) => handleStatusChange(order.id, value)}
                        >
                          <SelectTrigger className="w-[180px]">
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
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
