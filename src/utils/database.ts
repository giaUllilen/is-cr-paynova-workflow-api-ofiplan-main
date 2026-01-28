import { DataSource } from "typeorm";
import { Empleado } from "../repositories/models/empleado.model";
import { DATABASE } from "./environment";

if (!DATABASE.HOST || !DATABASE.DB || !DATABASE.USER || !DATABASE.PASSWORD) {
  throw new Error("Environment variables for database are not set properly");
}

export const dataSource = new DataSource({
  type: "mssql",
  host: DATABASE.HOST,
  port: parseInt(DATABASE.PORT || "1433"),
  username: DATABASE.USER,
  password: DATABASE.PASSWORD,
  database: DATABASE.DB,
  entities: [Empleado],
  synchronize: false,
  logging: false,
  options: {
    encrypt: false, // Deshabilitado para desarrollo local
    trustServerCertificate: true, // Confiar en certificado del servidor para desarrollo
  },
});

export const connectToDatabase = async (): Promise<void> => {
  console.log(`Conectando a ${DATABASE.HOST}...`);
  try {
    await dataSource.initialize();
    console.log("Conectado a la base de datos OFIPLAN");
  } catch (error) {
    console.error("Error al conectarse a la base de datos:", error);
    process.exit(1);
  }
};

export const checkConnection = (): string => {
  const isInitialized = dataSource.isInitialized;
  if (isInitialized) {
    return "OK";
  }
  throw new Error("ERROR");
};
