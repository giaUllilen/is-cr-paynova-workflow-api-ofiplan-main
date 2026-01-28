import { Column, Entity, PrimaryColumn } from "typeorm";

@Entity({ name: "TMTRAB_EMPR", synchronize: false })
export class Empleado {
  @PrimaryColumn()
  co_trab: string;

  @Column({ name: "CO_MONE_SUEL", nullable: true })
  co_mone_suel: string;

  @Column({ name: "nu_cnta_suel", nullable: true })
  nu_cnta_suel: string;

  @Column({ name: "co_banc_suel", nullable: true })
  co_banc_suel: string;

  @Column({ name: "De_Banc", nullable: true })
  de_banc: string;

  @Column({ name: "no_apel_pate", nullable: true })
  no_apel_pate: string;

  @Column({ name: "no_apel_mate", nullable: true })
  no_apel_mate: string;

  @Column({ name: "no_trab", nullable: true })
  no_trab: string;

  @Column({ name: "nu_docu_iden", nullable: true })
  nu_docu_iden: string;
}
