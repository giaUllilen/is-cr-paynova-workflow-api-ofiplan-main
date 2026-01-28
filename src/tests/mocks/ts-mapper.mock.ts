// Mock de ts-mapper
export const mockTypeMapper = {
  createMap: jest.fn().mockReturnThis(),
  map: jest.fn(),
  config: jest.fn()
};

export const mockEmpleadoMapper = {
  mapToEntity: jest.fn(),
  mapToEntityList: jest.fn()
};
