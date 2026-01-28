import { buscarEmpleadosPorNombres, buscarEmpleadosCompleto } from '../services/ofiplan.service';

// Mock de las dependencias
jest.mock('../repositories/empleado.repository');
jest.mock('../mappers/empleado.mapper');
jest.mock('../utils/logger', () => ({
  getLogger: jest.fn(() => ({
    debug: jest.fn(),
    error: jest.fn(),
    info: jest.fn(),
    warn: jest.fn()
  }))
}));

// Importar mocks centralizados después de los jest.mock()
import { mockContext, mockEmpleadosDb, mockEmpleadosEntity } from './mocks';

import * as empleadoRepository from '../repositories/empleado.repository';
import { empleadoMapper } from '../mappers/empleado.mapper';

describe('PaynovaApiOfiplanService', () => {
  beforeEach(() => {
    // Arquitectura correcta: Repository retorna Models, Mapper convierte a Entities
    (empleadoRepository.buscarEmpleados as jest.Mock).mockResolvedValue(mockEmpleadosDb);
    (empleadoMapper.mapToEntityList as jest.Mock).mockReturnValue(mockEmpleadosEntity);
  });

  describe('buscarEmpleadosPorNombres', () => {
    it('should return a list of EmpleadoEntity when names are provided', async () => {
      const nombres = 'Juan';
      const result = await buscarEmpleadosPorNombres(mockContext, nombres);

      expect(empleadoRepository.buscarEmpleados).toHaveBeenCalledWith(mockContext, {
        co_trab: '',
        nombres: nombres,
      });
      expect(empleadoMapper.mapToEntityList).toHaveBeenCalledWith(mockEmpleadosDb);
      expect(result).toEqual(mockEmpleadosEntity);
      expect(result.length).toBe(1);
    });

    it('should throw an error if repository call fails', async () => {
      const nombres = 'Juan';
      const mockError = new Error('DB error');
      (empleadoRepository.buscarEmpleados as jest.Mock).mockRejectedValue(mockError);

      await expect(buscarEmpleadosPorNombres(mockContext, nombres)).rejects.toThrow(mockError);
      expect(empleadoRepository.buscarEmpleados).toHaveBeenCalledTimes(1);
    });

    it('should handle empty names parameter', async () => {
      const nombres = '';
      const result = await buscarEmpleadosPorNombres(mockContext, nombres);

      expect(empleadoRepository.buscarEmpleados).toHaveBeenCalledWith(mockContext, {
        co_trab: '',
        nombres: '',
      });
      expect(result).toEqual(mockEmpleadosEntity);
    });

    it('should handle multiple employees returned', async () => {
      const nombres = 'Juan';
      const multipleEmpleados = [
        ...mockEmpleadosDb,
        { ...mockEmpleadosDb[0], co_trab: '67890', no_trab: 'María' }
      ];
      const multipleEntities = [
        ...mockEmpleadosEntity,
        { ...mockEmpleadosEntity[0], co_trab: '67890', no_trab: 'María', nombre_completo: 'María Pérez García' }
      ];

      (empleadoRepository.buscarEmpleados as jest.Mock).mockResolvedValue(multipleEmpleados);
      (empleadoMapper.mapToEntityList as jest.Mock).mockReturnValue(multipleEntities);

      const result = await buscarEmpleadosPorNombres(mockContext, nombres);

      expect(result).toHaveLength(2);
      expect(result[0].co_trab).toBe('12345');
      expect(result[1].co_trab).toBe('67890');
    });
  });

  describe('buscarEmpleadosCompleto', () => {
    it('should return a list of EmpleadoEntity when params are provided', async () => {
      const params = { co_trab: '1', nombres: 'Juan' };
      const result = await buscarEmpleadosCompleto(mockContext, params);

      expect(empleadoRepository.buscarEmpleados).toHaveBeenCalledWith(mockContext, params);
      expect(empleadoMapper.mapToEntityList).toHaveBeenCalledWith(mockEmpleadosDb);
      expect(result).toEqual(mockEmpleadosEntity);
      expect(result.length).toBe(1);
    });

    it('should throw an error if repository call fails', async () => {
      const params = { co_trab: '1', nombres: 'Juan' };
      const mockError = new Error('DB error');
      (empleadoRepository.buscarEmpleados as jest.Mock).mockRejectedValue(mockError);

      await expect(buscarEmpleadosCompleto(mockContext, params)).rejects.toThrow(mockError);
      expect(empleadoRepository.buscarEmpleados).toHaveBeenCalledTimes(1);
    });

    it('should handle empty parameters', async () => {
      const params = { co_trab: '', nombres: '' };
      const result = await buscarEmpleadosCompleto(mockContext, params);

      expect(empleadoRepository.buscarEmpleados).toHaveBeenCalledWith(mockContext, params);
      expect(result).toEqual(mockEmpleadosEntity);
    });

    it('should handle only co_trab parameter', async () => {
      const params = { co_trab: '12345', nombres: '' };
      const result = await buscarEmpleadosCompleto(mockContext, params);

      expect(empleadoRepository.buscarEmpleados).toHaveBeenCalledWith(mockContext, params);
      expect(result).toEqual(mockEmpleadosEntity);
    });

    it('should handle only nombres parameter', async () => {
      const params = { co_trab: '', nombres: 'Juan' };
      const result = await buscarEmpleadosCompleto(mockContext, params);

      expect(empleadoRepository.buscarEmpleados).toHaveBeenCalledWith(mockContext, params);
      expect(result).toEqual(mockEmpleadosEntity);
    });

    it('should handle empty results from repository', async () => {
      const params = { co_trab: '99999', nombres: 'NoExiste' };
      (empleadoRepository.buscarEmpleados as jest.Mock).mockResolvedValue([]);
      (empleadoMapper.mapToEntityList as jest.Mock).mockReturnValue([]);

      const result = await buscarEmpleadosCompleto(mockContext, params);

      expect(result).toEqual([]);
      expect(result.length).toBe(0);
    });
  });
});