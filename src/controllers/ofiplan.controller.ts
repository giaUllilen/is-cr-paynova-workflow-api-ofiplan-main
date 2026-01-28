import { Request, ResponseToolkit } from "@hapi/hapi";
import * as Boom from "@hapi/boom";
import * as paynovaApiOfiplanService from "../services/ofiplan.service";
import { getLogger } from "../utils/logger";
import { Context, ContextRequestApplicationState } from "../middleware/context";
import { sanitizeString } from "../utils/sanitizer";

/**
 * Extrae el contexto de la aplicación desde la request
 * @param request - Request de Hapi.js
 * @returns Contexto de la aplicación con transactionId y applicationId
 */
const getContext = (request: Request): Context => {
  return (request.app as ContextRequestApplicationState).context;
};

/**
 * Controlador para buscar empleados por nombres
 * @param request - Request de Hapi.js que contiene los query parameters
 * @param h - ResponseToolkit de Hapi.js para construir la respuesta
 * @returns Respuesta HTTP con la lista de empleados encontrados o error
 */
export const buscarEmpleadosPorNombres = async (
  request: Request,
  h: ResponseToolkit,
) => {
  const ctx = getContext(request);
  try {
    getLogger(ctx).debug("Inicio del metodo buscarEmpleadosPorNombres");

    const { nombres } = request.query as { nombres: string };

    // Sanitizar entrada de usuario antes del procesamiento
    const sanitizedNombres = sanitizeString(nombres);

    const empleados = await paynovaApiOfiplanService.buscarEmpleadosPorNombres(
      ctx,
      sanitizedNombres,
    );

    return h.response({
      success: true,
      data: empleados,
      count: empleados.length,
    });
  } catch (error: any) {
    getLogger(ctx).error("Error en buscarEmpleadosPorNombres:", error);
    const e = Boom.internal("Error interno al buscar empleados por nombres");
    e.output.payload.message =
      error.message || "Error desconocido al buscar empleados por nombres";
    return e;
  }
};

/**
 * Controlador para buscar empleados con parámetros completos
 * @param request - Request de Hapi.js que contiene el payload con los parámetros
 * @param h - ResponseToolkit de Hapi.js para construir la respuesta
 * @returns Respuesta HTTP con la lista de empleados encontrados o error
 */
export const buscarEmpleadosCompleto = async (
  request: Request,
  h: ResponseToolkit,
) => {
  const ctx = getContext(request);
  try {
    getLogger(ctx).debug("Inicio del metodo buscarEmpleadosCompleto");

    const { co_trab, nombres } = request.payload as {
      co_trab: string;
      nombres: string;
    };

    // Sanitizar entrada de usuario antes del procesamiento
    const sanitizedParams = {
      co_trab: sanitizeString(co_trab || ""),
      nombres: sanitizeString(nombres || ""),
    };

    const empleados = await paynovaApiOfiplanService.buscarEmpleadosCompleto(
      ctx,
      sanitizedParams,
    );

    return h.response({
      success: true,
      data: empleados,
      count: empleados.length,
    });
  } catch (error: any) {
    getLogger(ctx).error("Error en buscarEmpleadosCompleto:", error);
    const e = Boom.internal("Error interno al buscar empleados");
    e.output.payload.message =
      error.message || "Error desconocido al buscar empleados";
    return e;
  }
};
