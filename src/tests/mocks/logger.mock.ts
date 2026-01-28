// Mock del logger
export const mockLogger = {
  debug: jest.fn(),
  error: jest.fn(),
  info: jest.fn(),
  warn: jest.fn()
};

export const mockGetLogger = jest.fn(() => mockLogger);
