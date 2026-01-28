import * as validator from "validator";

/**
 * Sanitiza una cadena de texto escapando caracteres especiales
 * @param input - Cadena de texto a sanitizar
 * @returns Cadena sanitizada
 */
export const sanitizeString = (input: string | undefined | null): string => {
  if (!input) {
    return "";
  }

  // Escapar caracteres especiales que podrían ser peligrosos
  return validator.escape(input);
};

/**
 * Sanitiza un objeto eliminando caracteres especiales de sus propiedades de tipo string
 * @param obj - Objeto a sanitizar
 * @returns Objeto con propiedades sanitizadas
 */
export const sanitizeObject = <T extends Record<string, any>>(obj: T): T => {
  const sanitized: any = { ...obj };

  for (const key in sanitized) {
    if (sanitized.hasOwnProperty(key) && typeof sanitized[key] === "string") {
      sanitized[key] = sanitizeString(sanitized[key]);
    }
  }

  return sanitized as T;
};
