import * as dotenv from "dotenv";
dotenv.config();

// Variables de entorno
export const LOG_LEVEL = process.env.LOG_LEVEL || "info";

export const HOST = process.env.HOST || "0.0.0.0";
export const PORT = process.env.PORT || 8080;

export const DATABASE = {
  HOST: process.env.OFIPLAN_HOST,
  PORT: process.env.OFIPLAN_PORT,
  DB: process.env.OFIPLAN_DB,
  USER: process.env.OFIPLAN_USER,
  PASSWORD: process.env.OFIPLAN_PASSWORD,
};
