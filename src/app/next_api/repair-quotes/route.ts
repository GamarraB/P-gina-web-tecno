
import CrudOperations from '@/lib/crud-operations';
import { createSuccessResponse, createErrorResponse } from '@/lib/create-response';
import { requestMiddleware, parseQueryParams, validateRequestBody } from "@/lib/api-utils";

// GET - Obtener cotizaciones de reparación
export const GET = requestMiddleware(async (request, context) => {
  const { limit, offset } = parseQueryParams(request);
  const quotesCrud = new CrudOperations("repair_quotes", context.token);
  
  const data = await quotesCrud.findMany({}, { 
    limit: limit || 50, 
    offset,
    orderBy: { column: 'created_at', direction: 'desc' }
  });
  
  return createSuccessResponse(data);
}, true);

// POST - Crear cotización
export const POST = requestMiddleware(async (request, context) => {
  const body = await validateRequestBody(request);
  
  if (!body.device_type || !body.issue_description || !body.customer_name || !body.customer_phone) {
    return createErrorResponse({
      errorMessage: "Faltan campos requeridos",
      status: 400,
    });
  }

  // Generar número de cotización único
  const quoteNumber = `RQ-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
  body.quote_number = quoteNumber;
  body.user_id = context.payload?.sub || 0;

  const quotesCrud = new CrudOperations("repair_quotes", context.token);
  const data = await quotesCrud.create(body);
  
  return createSuccessResponse(data, 201);
}, false);

// PUT - Actualizar cotización
export const PUT = requestMiddleware(async (request, context) => {
  const { id } = parseQueryParams(request);

  if (!id) {
    return createErrorResponse({
      errorMessage: "ID es requerido",
      status: 400,
    });
  }

  const body = await validateRequestBody(request);
  const quotesCrud = new CrudOperations("repair_quotes", context.token);
  
  const existing = await quotesCrud.findById(id);
  if (!existing) {
    return createErrorResponse({
      errorMessage: "Cotización no encontrada",
      status: 404,
    });
  }

  const data = await quotesCrud.update(id, body);
  return createSuccessResponse(data);
}, true);
