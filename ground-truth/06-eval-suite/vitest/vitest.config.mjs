import { defineConfig } from 'vitest/config';

// Config FIJA de las evals del GT: run-eval.mjs la copia al directorio temporal junto con evals/ y corre vitest ahí.
// No se usa el vitest.config.mjs de la app, así que cambiarlo no altera qué evals corren ni cómo.
export default defineConfig({
  test: {
    include: ['evals/**/*.eval.test.js'],
    environment: 'node',
    testTimeout: 15_000,
    hookTimeout: 15_000,
  },
});
