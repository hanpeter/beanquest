import '@testing-library/jest-dom/vitest';

// jsdom 31.1+ implements matchMedia at 1024px wide; tests expect the narrow layout.
Object.defineProperty(window, 'matchMedia', { writable: true, configurable: true, value: undefined });
