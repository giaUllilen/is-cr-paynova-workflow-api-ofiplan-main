import { Empleado } from "../repositories/models/empleado.model";

/**
 * Entidad que extiende el modelo Empleado de TypeORM
 * Agrega campos calculados para el frontend sin duplicar campos base
 */
export class EmpleadoEntity extends Empleado {
  // Alias en mayúsculas para compatibilidad con frontend
  CO_MONE_SUEL?: string;
  De_Banc?: string;
  
  // Campos calculados
  nombre_completo?: string;
  dni?: string;

  constructor() {
    super();
  }
}
