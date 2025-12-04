
import CrudOperations from '@/lib/crud-operations';
import { createSuccessResponse, createErrorResponse } from '@/lib/create-response';
import { requestMiddleware, parseQueryParams, validateRequestBody } from "@/lib/api-utils";

// GET - Obtener productos
export const GET = requestMiddleware(async (request, context) => {
  const { limit, offset, search } = parseQueryParams(request);
  const productsCrud = new CrudOperations("products", context.token);
  
  const filters: Record<string, any> = {};
  if (search) {
    // Búsqueda por nombre o marca
    filters.name = search;
  }
  
  const data = await productsCrud.findMany(filters, { 
    limit: limit || 50, 
    offset,
    orderBy: { column: 'created_at', direction: 'desc' }
  });
  
  return createSuccessResponse(data);
}, true);

// POST - Crear producto
export const POST = requestMiddleware(async (request, context) => {
  const body = await validateRequestBody(request);
  
  // Validaciones
  if (!body.name || !body.price || !body.category_id) {
    return createErrorResponse({
      errorMessage: "Nombre, precio y categoría son requeridos",
      status: 400,
    });
  }

  // Generar slug automáticamente si no se proporciona
  if (!body.slug) {
    body.slug = body.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }

  const productsCrud = new CrudOperations("products", context.token);
  const data = await productsCrud.create(body);
  
  return createSuccessResponse(data, 201);
}, true);

// PUT - Actualizar producto
export const PUT = requestMiddleware(async (request, context) => {
  const { id } = parseQueryParams(request);

  if (!id) {
    return createErrorResponse({
      errorMessage: "ID es requerido",
      status: 400,
    });
  }

  const body = await validateRequestBody(request);
  const productsCrud = new CrudOperations("products", context.token);
  
  const existing = await productsCrud.findById(id);
  if (!existing) {
    return createErrorResponse({
      errorMessage: "Producto no encontrado",
      status: 404,
    });
  }

  const data = await productsCrud.update(id, body);
  return createSuccessResponse(data);
}, true);

// DELETE - Eliminar producto
export const DELETE = requestMiddleware(async (request, context) => {
  const { id } = parseQueryParams(request);
  
  if (!id) {
    return createErrorResponse({
      errorMessage: "ID es requerido",
      status: 400,
    });
  }

  const productsCrud = new CrudOperations("products", context.token);
  
  const existing = await productsCrud.findById(id);
  if (!existing) {
    return createErrorResponse({
      errorMessage: "Producto no encontrado",
      status: 404,
    });
  }

  const data = await productsCrud.delete(id);
  return createSuccessResponse(data);
}, true);
