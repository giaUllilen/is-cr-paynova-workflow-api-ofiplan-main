import * as Joi from "joi";
import { Server } from "@hapi/hapi";
import * as paynovaApiOfiplanController from "../controllers/ofiplan.controller";

export const paynovaApiOfiplanRoutes = (server: Server) => {
  // GET /empleados - Buscar empleados por nombres (query parameter)
  server.route({
    method: "GET",
    path: "/empleados",
    handler: paynovaApiOfiplanController.buscarEmpleadosPorNombres,
    options: {
      validate: {
        query: Joi.object({
          nombres: Joi.string()
            .required()
            .min(1)
            .max(200)
            .pattern(/^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s\-']*$/)
            .trim()
            .description("Nombre del empleado a buscar (solo letras, espacios, guiones y apostrofes)"),
        }).options({ stripUnknown: true }),
      },
      description: "Buscar empleados en OFIPLAN por nombres",
      tags: ["empleados"],
      response: {
        schema: Joi.object({
          success: Joi.boolean(),
          data: Joi.array().items(Joi.object()),
          count: Joi.number(),
        }),
      },
    },
  });

  // POST /empleados - Buscar empleados con parámetros completos (body)
  server.route({
    method: "POST",
    path: "/empleados",
    handler: paynovaApiOfiplanController.buscarEmpleadosCompleto,
    options: {
      validate: {
        payload: Joi.object({
          co_trab: Joi.string()
            .optional()
            .allow("")
            .max(50)
            .trim()
            .description("Código de trabajador"),
          nombres: Joi.string()
            .optional()
            .allow("")
            .max(200)
            .pattern(/^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s\-']*$/)
            .trim()
            .description("Nombre del empleado (solo letras, espacios, guiones y apostrofes)"),
        })
          .or("co_trab", "nombres")
          .options({ stripUnknown: true }),
      },
      description: "Buscar empleados en OFIPLAN con parámetros completos",
      tags: ["empleados"],
      response: {
        schema: Joi.object({
          success: Joi.boolean(),
          data: Joi.array().items(Joi.object()),
          count: Joi.number(),
        }),
      },
    },
  });
};
