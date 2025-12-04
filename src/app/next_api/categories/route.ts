
import CrudOperations from '@/lib/crud-operations';
import { createSuccessResponse, createErrorResponse } from '@/lib/create-response';
import { requestMiddleware, parseQueryParams, validateRequestBody } from "@/lib/api-utils";

// GET - Obtener categorías
export const GET = requestMiddleware(async (request, context) => {
  const categoriesCrud = new CrudOperations("categories", context.token);
  
  const data = await categoriesCrud.findMany({}, { 
    orderBy: { column: 'display_order', direction: 'asc' }
  });
  
  return createSuccessResponse(data);
}, true);

// POST - Crear categoría
export const POST = requestMiddleware(async (request, context) => {
  const body = await validateRequestBody(request);
  
  if (!body.name) {
    return createErrorResponse({
      errorMessage: "Nombre es requerido",
      status: 400,
    });
  }

  // Generar slug automáticamente
  if (!body.slug) {
    body.slug = body.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }

  const categoriesCrud = new CrudOperations("categories", context.token);
  const data = await categoriesCrud.create(body);
  
  return createSuccessResponse(data, 201);
}, true);
