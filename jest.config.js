/** @type {import('jest').Config} */
module.exports = {
  preset: 'ts-jest', // Usa ts-jest para interpretar TypeScript
  testEnvironment: 'jsdom', // ⬅️ Necesario para simular el DOM
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'], // ⬅️ Configuración adicional para Testing Library
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],
  testMatch: ['<rootDir>/src/**/*.(test|spec).{ts,tsx,js}'], // Puedes ajustar esta ruta según tu estructura
  transform: {
    '^.+\\.(ts|tsx)$': 'ts-jest',
  },
  moduleNameMapper: {
    // Opcional: ajusta si usas paths personalizados en tsconfig.json
    '^@components/(.*)$': '<rootDir>/src/components/$1',
    '^@interfaces/(.*)$': '<rootDir>/src/interfaces/$1',
    // Si usas CSS o imágenes, puedes mockearlos también
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
    '\\.(jpg|jpeg|png|gif|webp|svg)$': '<rootDir>/__mocks__/fileMock.js',
  },
};
