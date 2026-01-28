import { Empleado } from "./models/empleado.model";
import { dataSource } from "../utils/database";
import { getLogger } from "../utils/logger";
import { Context } from "../middleware/context";

/**
 * Busca empleados en la base de datos OFIPLAN utilizando un stored procedure con búsqueda inteligente
 * Esta función implementa:
 * - Búsqueda amplia inicial para obtener más resultados
 * - Filtrado local por coincidencias parciales de términos
 * - Ordenamiento por relevancia (coincidencias al inicio tienen prioridad)
 * - Limitación de resultados a 50 empleados
 * El repository retorna Models (Empleado) que representan datos crudos de BD
 * @param ctx - Contexto de la aplicación que contiene transactionId y applicationId
 * @param params - Parámetros de búsqueda
 * @param params.co_trab - Código del trabajador (opcional)
 * @param params.nombres - Nombre del empleado a buscar (opcional)
 * @returns Promise que resuelve con un array de Empleado (models de BD)
 * @throws Error si ocurre algún problema durante la consulta a la base de datos
 */
export const buscarEmpleados = async (
  ctx: Context,
  params: {
    co_trab: string;
    nombres: string;
  },
): Promise<Empleado[]> => {
  getLogger(ctx).debug("Búsqueda inteligente de empleados en OFIPLAN", params);

  try {
    let allResults: any[] = [];

    // 🎯 BÚSQUEDA INTELIGENTE: Primero intentar búsqueda amplia
    getLogger(ctx).debug("Ejecutando búsqueda amplia de empleados");
    const resultAmplia = await dataSource.query(
      `EXEC SP_PAYNOVA_TRABAJADORES_NN @co_trab = @0, @Nombres = @1`,
      ["", ""],
    );

    if (resultAmplia && resultAmplia.length > 0) {
      allResults = resultAmplia;
      getLogger(ctx).debug(`Búsqueda amplia obtuvo ${allResults.length} registros`);
    }

    // Si no hay resultados con búsqueda amplia, intentar con los parámetros originales
    if (allResults.length === 0) {
      getLogger(ctx).debug("Búsqueda amplia sin resultados, intentando con parámetros específicos");
      const resultEspecifica = await dataSource.query(
        `EXEC SP_PAYNOVA_TRABAJADORES_NN @co_trab = @0, @Nombres = @1`,
        [params.co_trab || "", params.nombres || ""],
      );

      if (resultEspecifica && resultEspecifica.length > 0) {
        allResults = resultEspecifica;
        getLogger(ctx).debug(`Búsqueda específica obtuvo ${allResults.length} registros`);
      }
    }

    // Si aún no hay resultados, retornar array vacío
    if (allResults.length === 0) {
      getLogger(ctx).warn("No se encontraron empleados", params);
      return [];
    }

    // 2. 🔄 TRANSFORMACIÓN: Convertir resultados del SP a models de Empleado
    const empleadosTransformados = allResults.map((emp: any) => {
      const empleadoModel = new Empleado();
      empleadoModel.co_trab = emp.co_trab || "";
      empleadoModel.co_mone_suel = emp.CO_MONE_SUEL || "";
      empleadoModel.nu_cnta_suel = emp.nu_cnta_suel || "";
      empleadoModel.co_banc_suel = emp.co_banc_suel || "";
      empleadoModel.de_banc = emp.De_Banc || "";
      empleadoModel.no_apel_pate = emp.no_apel_pate || "";
      empleadoModel.no_apel_mate = emp.no_apel_mate || "";
      empleadoModel.no_trab = emp.no_trab || "";
      empleadoModel.nu_docu_iden = emp.nu_docu_iden || "";
      
      return empleadoModel;
    });

    // Si no se especificó un nombre para filtrar, retornar todos los transformados
    if (!params.nombres || params.nombres.trim() === "") {
      const empleadosLimitados = empleadosTransformados.slice(0, 50);
      getLogger(ctx).info(`Retornando ${empleadosLimitados.length} empleados sin filtrado`);
      return empleadosLimitados;
    }

    // 3. 🔍 FILTRADO INTELIGENTE: Buscar coincidencias parciales
    const terminosBusqueda = params.nombres.toLowerCase().trim().split(/\s+/);
    getLogger(ctx).debug(`Filtrando por términos: [${terminosBusqueda.join(", ")}]`);

    const empleadosFiltrados = empleadosTransformados.filter((emp) => {
      // Construir nombre completo para búsqueda
      const nombreCompleto = `${emp.no_trab || ""} ${emp.no_apel_pate || ""} ${emp.no_apel_mate || ""}`.trim().toLowerCase();
      const dni = (emp.nu_docu_iden || emp.co_trab || "").toLowerCase();

      // Verificar que TODOS los términos de búsqueda estén presentes en el nombre o DNI
      return terminosBusqueda.every((termino) =>
        nombreCompleto.includes(termino) || dni.includes(termino),
      );
    });

    getLogger(ctx).debug(`Filtrado resultó en ${empleadosFiltrados.length} empleados`);

    // 4. 📊 ORDENAMIENTO: Por relevancia (coincidencias al inicio tienen prioridad)
    const empleadosOrdenados = empleadosFiltrados.sort((a, b) => {
      const nombreA = `${a.no_trab || ""} ${a.no_apel_pate || ""} ${a.no_apel_mate || ""}`.trim().toLowerCase();
      const nombreB = `${b.no_trab || ""} ${b.no_apel_pate || ""} ${b.no_apel_mate || ""}`.trim().toLowerCase();
      const primerTermino = terminosBusqueda[0];

      // Priorizar nombres que empiecen con el primer término
      const aEmpiezaCon = nombreA.startsWith(primerTermino);
      const bEmpiezaCon = nombreB.startsWith(primerTermino);

      if (aEmpiezaCon && !bEmpiezaCon) return -1;
      if (!aEmpiezaCon && bEmpiezaCon) return 1;

      // Si ambos empiezan igual, ordenar alfabéticamente
      return nombreA.localeCompare(nombreB);
    });

    // 5. ✂️ LIMITACIÓN: Máximo 50 resultados para rendimiento
    const empleadosFinales = empleadosOrdenados.slice(0, 50);

    getLogger(ctx).info(
      `Búsqueda inteligente completada: ${empleadosFinales.length} empleados encontrados de ${allResults.length} totales`,
    );

    return empleadosFinales;
  } catch (error: any) {
    getLogger(ctx).error("Error en búsqueda inteligente de empleados:", error);
    throw error;
  }
};
