import { TypeMapper } from "ts-mapper";
import { Empleado } from "../repositories/models/empleado.model";
import { EmpleadoEntity } from "../entities/empleado.entity";

export class EmpleadoMapper extends TypeMapper {
  constructor() {
    super();
    this.config();
  }

  private config(): void {
    this.createMap<Empleado, EmpleadoEntity>()
      .map(
        (src) => src.co_trab,
        (dest) => dest.co_trab,
      )
      .map(
        (src) => src.co_mone_suel,
        (dest) => dest.co_mone_suel,
      )
      .map(
        (src) => src.nu_cnta_suel,
        (dest) => dest.nu_cnta_suel,
      )
      .map(
        (src) => src.co_banc_suel,
        (dest) => dest.co_banc_suel,
      )
      .map(
        (src) => src.de_banc,
        (dest) => dest.de_banc,
      )
      .map(
        (src) => src.no_apel_pate,
        (dest) => dest.no_apel_pate,
      )
      .map(
        (src) => src.no_apel_mate,
        (dest) => dest.no_apel_mate,
      )
      .map(
        (src) => src.no_trab,
        (dest) => dest.no_trab,
      )
      .map(
        (src) => src.nu_docu_iden,
        (dest) => dest.nu_docu_iden,
      );
  }

  mapToEntity(empleadoDb: Empleado): EmpleadoEntity {
    const entity = this.map<Empleado, EmpleadoEntity>(empleadoDb, new EmpleadoEntity());
    
    // Agregar campos adicionales para compatibilidad con frontend
    entity.CO_MONE_SUEL = entity.co_mone_suel;
    entity.De_Banc = entity.de_banc;
    entity.dni = entity.nu_docu_iden;
    
    // Construir nombre_completo: no_trab + no_apel_pate + no_apel_mate
    const partesNombre = [
      entity.no_trab,
      entity.no_apel_pate,
      entity.no_apel_mate
    ].filter(parte => parte && parte.trim()).map(parte => parte.trim());
    
    entity.nombre_completo = partesNombre.join(' ') || entity.no_trab || '';
    
    return entity;
  }

  mapToEntityList(empleadosDb: Empleado[]): EmpleadoEntity[] {
    return empleadosDb.map((empleado) => this.mapToEntity(empleado));
  }
}

// Instancia singleton del mapper
export const empleadoMapper = new EmpleadoMapper();
