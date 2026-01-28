// Mock de la base de datos
export const mockDataSource = {
  query: jest.fn(),
  initialize: jest.fn(),
  isInitialized: true
};

export const mockConnectToDatabase = jest.fn();
export const mockCheckConnection = jest.fn();
