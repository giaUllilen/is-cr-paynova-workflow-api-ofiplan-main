import { EmpleadoEntity } from "../entities/empleado.entity";
import * as empleadoRepository from "../repositories/empleado.repository";
import { empleadoMapper } from "../mappers/empleado.mapper";
import { getLogger } from "../utils/logger";
import { Context } from "../middleware/context";

/**
 * Busca empleados por nombres en la base de datos OFIPLAN
 * Arquitectura: Repository retorna Models → Service/Mapper convierte a Entities
 * @param ctx - Contexto de la aplicación que contiene transactionId y applicationId
 * @param nombres - Nombre del empleado a buscar
 * @returns Promise que resuelve con un array de EmpleadoEntity con campos calculados
 * @throws Error si ocurre algún problema durante la búsqueda
 */
export const buscarEmpleadosPorNombres = async (
  ctx: Context,
  nombres: string,
): Promise<EmpleadoEntity[]> => {
  getLogger(ctx).debug("Iniciando búsqueda de empleados por nombres", {
    nombres,
  });

  try {
    // Repository retorna Models (datos crudos de BD)
    const empleadosDb = await empleadoRepository.buscarEmpleados(ctx, {
      co_trab: "",
      nombres: nombres,
    });

    // Mapper convierte Models → Entities (agrega campos calculados: nombre_completo, dni, alias)
    const empleados = empleadoMapper.mapToEntityList(empleadosDb);
    
    getLogger(ctx).info(
      `Se encontraron ${empleados.length} empleados por nombres`,
    );
    return empleados;
  } catch (error: any) {
    getLogger(ctx).error(
      "Error en el servicio al buscar empleados por nombres:",
      error,
    );
    throw error;
  }
};

/**
 * Busca empleados con parámetros completos en la base de datos OFIPLAN
 * Arquitectura: Repository retorna Models → Service/Mapper convierte a Entities
 * @param ctx - Contexto de la aplicación que contiene transactionId y applicationId
 * @param params - Parámetros de búsqueda
 * @param params.co_trab - Código del trabajador (opcional)
 * @param params.nombres - Nombre del empleado a buscar (opcional)
 * @returns Promise que resuelve con un array de EmpleadoEntity con campos calculados
 * @throws Error si ocurre algún problema durante la búsqueda
 */
export const buscarEmpleadosCompleto = async (
  ctx: Context,
  params: {
    co_trab: string;
    nombres: string;
  },
): Promise<EmpleadoEntity[]> => {
  getLogger(ctx).debug("Iniciando búsqueda completa de empleados", params);

  try {
    // Repository retorna Models (datos crudos de BD)
    const empleadosDb = await empleadoRepository.buscarEmpleados(ctx, params);

    // Mapper convierte Models → Entities (agrega campos calculados: nombre_completo, dni, alias)
    const empleados = empleadoMapper.mapToEntityList(empleadosDb);

    getLogger(ctx).info(`Se encontraron ${empleados.length} empleados`);
    return empleados;
  } catch (error: any) {
    getLogger(ctx).error("Error en el servicio al buscar empleados:", error);
    throw error;
  }
};
