import { defineConfig } from '@playwright/test';

/**
 * Configuração oficial do Playwright Test para validação E2E,
 * acessibilidade (axe-core), temas claro/escuro e matriz responsiva.
 * Utiliza o navegador Chrome/Edge já instalado no sistema operacional.
 */
export default defineConfig({
  testDir: './e2e',
  timeout: 60_000,
  expect: {
    timeout: 10_000,
  },
  fullyParallel: false,
  workers: 1,
  reporter: [['list']],
  use: {
    baseURL: 'http://127.0.0.1:3100',
    channel: process.env.CI ? undefined : 'chrome',
    headless: true,
    trace: 'off',
  },
  webServer: {
    command: 'npm run start -- -p 3100 -H 127.0.0.1',
    url: 'http://127.0.0.1:3100',
    reuseExistingServer: false,
    timeout: 60_000,
  },
});
