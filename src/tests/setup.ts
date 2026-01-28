// Setup global para los tests
import 'reflect-metadata';

// Mock global de process.env para tests
const originalEnv = process.env;

beforeEach(() => {
  // Resetear variables de entorno para cada test
  process.env = { ...originalEnv };
  
  // Limpiar todos los mocks antes de cada test
  jest.clearAllMocks();
});

afterEach(() => {
  // Restaurar variables de entorno originales
  process.env = originalEnv;
});
