/**
 * paynova-api-ofiplan
 * Microservicio del proyecto Paynova para la conexión con la bd de Ofiplan
 *
 * @author Jhonel Rios
 */

// Cargar variables de entorno desde archivo .env
import * as dotenv from 'dotenv';
dotenv.config();

import * as Hapi from "@hapi/hapi";
import { paynovaApiOfiplanRoutes } from './routes/ofiplan.route';
import { contextServerMiddleware, responseHeadersMiddleware } from './middleware/context';
import { HealthPlugin } from 'hapi-k8s-health';
import { connectToDatabase, checkConnection } from './utils/database';

const init = async () => {
  // Conectar a la base de datos antes de iniciar el servidor
  await connectToDatabase();

  const server = Hapi.server({
    port: process.env.PORT || 8080,
    host: '0.0.0.0',
    routes: {
      cors: {
        origin: ["*"]
      },
      validate: {
        failAction: (request, h, err) => {
          // Formatear la respuesta de error de validación de manera más limpia
          if (err && 'details' in err) {
            // Usar la estructura nativa de Joi
            const details = (err as any).details || [];
            
            // Extraer solo los mensajes de error más importantes
            const errorMessages = details.map((detail: any) => ({
              field: detail.path ? detail.path.join('.') : 'unknown',
              message: detail.message,
              type: detail.type
            }));

            return h.response({
              success: false,
              error: err.message,
              details: errorMessages,
              statusCode: 400
            }).code(400).takeover();
          }
          
          // Fallback para errores no esperados
          return h.response({
            success: false,
            error: 'Validation error',
            details: [{ field: 'unknown', message: err?.message || 'Invalid request', type: 'unknown' }],
            statusCode: 400
          }).code(400).takeover();
        }
      }
    }
  });

  // Registra el path /liveness y /readiness para que se puedan hacer pruebas de salud
  await server.register({
    plugin: HealthPlugin,
    options: {
      livenessProbes: {
        status: () => Promise.resolve('OK')
      },
      readinessProbes: {
        database: () => Promise.resolve(checkConnection())
      }
    }
  });

  // Contexto de la aplicación
  contextServerMiddleware(server);
  // Headers de respuesta
  responseHeadersMiddleware(server);
  // Inicia los routes
  paynovaApiOfiplanRoutes(server);
  // Inicia el servidor
  await server.start();
  console.info(`[paynova-api-ofiplan] Server running on ${server.info.uri}`);
};

process.on('unhandledRejection', (err) => {
  console.error(err);
  process.exit(1);
});

init();
