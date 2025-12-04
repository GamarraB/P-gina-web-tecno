
import CrudOperations from '@/lib/crud-operations';
import { createSuccessResponse, createErrorResponse } from '@/lib/create-response';
import { requestMiddleware, parseQueryParams, validateRequestBody } from "@/lib/api-utils";

// GET - Obtener órdenes
export const GET = requestMiddleware(async (request, context) => {
  const { limit, offset } = parseQueryParams(request);
  const ordersCrud = new CrudOperations("orders", context.token);
  
  const data = await ordersCrud.findMany({}, { 
    limit: limit || 50, 
    offset,
    orderBy: { column: 'created_at', direction: 'desc' }
  });
  
  return createSuccessResponse(data);
}, true);

// PUT - Actualizar estado de orden
export const PUT = requestMiddleware(async (request, context) => {
  const { id } = parseQueryParams(request);

  if (!id) {
    return createErrorResponse({
      errorMessage: "ID es requerido",
      status: 400,
    });
  }

  const body = await validateRequestBody(request);
  const ordersCrud = new CrudOperations("orders", context.token);
  
  const existing = await ordersCrud.findById(id);
  if (!existing) {
    return createErrorResponse({
      errorMessage: "Orden no encontrada",
      status: 404,
    });
  }

  const data = await ordersCrud.update(id, body);
  return createSuccessResponse(data);
}, true);
