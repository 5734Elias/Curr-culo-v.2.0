import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs';
import path from 'node:path';

const PUBLIC_ROUTES = [
  { name: 'home', path: '/' },
  { name: 'sobre', path: '/sobre' },
  { name: 'experiencia', path: '/experiencia' },
  { name: 'projetos', path: '/projetos' },
  { name: 'projeto-detalhe', path: '/projetos/agente-ia-antigravity-foundry' },
  { name: 'competencias', path: '/competencias' },
  { name: 'formacao', path: '/formacao' },
  { name: 'curriculo', path: '/curriculo' },
  { name: 'contato', path: '/contato' },
];

const VIEWPORTS = [
  { name: '375', width: 375, height: 812 },
  { name: '768', width: 768, height: 1024 },
  { name: '1024', width: 1024, height: 768 },
  { name: '1440', width: 1440, height: 900 },
  { name: '1920', width: 1920, height: 1080 },
];

const SCREENSHOT_DIR = path.resolve(process.cwd(), 'test-results', 'screenshots');

test.describe('Portfólio Profissional v3.1 — E2E, 3 Temas, Responsividade e WCAG 2.2 AA', () => {
  test.beforeAll(() => {
    fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
  });

  test('Proteção de rota administrativa (/admin redireciona para /admin/login)', async ({ page }) => {
    const response = await page.goto('/admin', { waitUntil: 'domcontentloaded' });
    expect(response?.status()).toBeLessThan(500);
    await expect(page).toHaveURL(/\/admin\/login/);
    await expect(page.locator('body')).toContainText(/Acesso Administrativo/i);
  });

  test('Persistência dos temas claro, sépia e escuro durante navegação e reload', async ({ page }) => {
    await page.addInitScript(() => {
      try {
        if (!window.localStorage.getItem('theme')) {
          window.localStorage.setItem('theme', 'dark');
        }
      } catch {
        // ignora
      }
    });

    await page.goto('/', { waitUntil: 'networkidle' });

    // Tema inicial deve estar escuro (sem classe light)
    const initialHasLight = await page.evaluate(() => document.documentElement.classList.contains('light'));
    expect(initialHasLight).toBe(false);

    // Alterna para tema claro
    const toggleBtn = page.getByRole('button', { name: /Ativar tema claro/i });
    await toggleBtn.click();

    await expect(page.locator('html')).toHaveClass(/light/);

    // Navega para /sobre e /formacao e valida persistência
    await page.goto('/sobre', { waitUntil: 'networkidle' });
    await expect(page.locator('html')).toHaveClass(/light/);

    await page.goto('/formacao', { waitUntil: 'networkidle' });
    await expect(page.locator('html')).toHaveClass(/light/);

    // Recarrega e confirma persistência via localStorage
    await page.reload({ waitUntil: 'networkidle' });
    await expect(page.locator('html')).toHaveClass(/light/);

    // Avança para o terceiro tema sem trocar de página ou perder a preferência.
    await page.getByRole('button', { name: /Ativar tema sépia/i }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'sepia');
    await page.goto('/competencias', { waitUntil: 'networkidle' });
    await expect(page.locator('html')).toHaveClass(/sepia/);
    await page.reload({ waitUntil: 'networkidle' });
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'sepia');
    expect(await page.evaluate(() => localStorage.getItem('theme'))).toBe('sepia');

    // Completa o ciclo sépia → escuro.
    await page.getByRole('button', { name: /Ativar tema escuro/i }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  });

  test('Formulário de contato e filtros interativos de projetos/formação', async ({ page }) => {
    // Filtro em /projetos
    await page.goto('/projetos', { waitUntil: 'networkidle' });
    await expect(page.locator('h1, h2').first()).toBeVisible();

    // Filtro e busca em /formacao
    await page.goto('/formacao', { waitUntil: 'networkidle' });
    const searchInput = page.getByPlaceholder(/Buscar/i).first();
    if (await searchInput.isVisible()) {
      await searchInput.fill('Java');
      await expect(page.locator('body')).toContainText(/Java/i);
    }

    // Contato
    await page.goto('/contato', { waitUntil: 'networkidle' });
    await expect(page.locator('a[href^="https://wa.me/"]').first()).toBeVisible();
    await expect(page.locator('a[href^="https://t.me/"]').first()).toBeVisible();
  });

  for (const theme of ['dark', 'light', 'sepia'] as const) {
    test(`Auditoria axe-core (WCAG 2.2 AA) e console limpo no tema ${theme}`, async ({ page }) => {
      await page.addInitScript((selectedTheme) => {
        try {
          window.localStorage.setItem('theme', selectedTheme);
        } catch {
          // ignora
        }
      }, theme);

      for (const route of PUBLIC_ROUTES) {
        const consoleErrors: string[] = [];
        const pageErrors: string[] = [];
        const localRequestFailures: string[] = [];

        const onConsole = (msg: { type: () => string; text: () => string }) => {
          const text = msg.text();
          // Ignora falha de rede externa (ex: Google Fonts atrás de proxy corporativo)
          if (msg.type() === 'error' && !text.includes('net::ERR_CONNECTION_RESET')) {
            consoleErrors.push(text);
          }
        };
        const onPageError = (err: Error) => pageErrors.push(err.message);
        const onRequestFailed = (req: { url: () => string; failure: () => { errorText: string } | null }) => {
          const url = req.url();
          if (url.startsWith('http://127.0.0.1:3100')) {
            localRequestFailures.push(`${url}: ${req.failure()?.errorText}`);
          }
        };

        page.on('console', onConsole);
        page.on('pageerror', onPageError);
        page.on('requestfailed', onRequestFailed);

        const res = await page.goto(route.path, { waitUntil: 'networkidle' });
        expect(res?.status(), `Status HTTP em ${route.path}`).toBe(200);

        await expect(page.locator('html')).toHaveAttribute('data-theme', theme);

        // Aguarda animações iniciais estabilizarem
        await page.waitForTimeout(250);

        const axeResults = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
          .analyze();

        expect(
          axeResults.violations,
          `Violações axe-core em ${route.path} (${theme}): ${JSON.stringify(
            axeResults.violations.map((v) => ({
              id: v.id,
              impact: v.impact,
              nodes: v.nodes.length,
              summary: v.help,
            })),
            null,
            2
          )}`
        ).toEqual([]);

        expect(consoleErrors, `Erros de console em ${route.path}`).toEqual([]);
        expect(pageErrors, `Exceções de página em ${route.path}`).toEqual([]);
        expect(localRequestFailures, `Falhas de requisição local em ${route.path}`).toEqual([]);

        page.off('console', onConsole);
        page.off('pageerror', onPageError);
        page.off('requestfailed', onRequestFailed);
      }
    });
  }

  test('Matriz responsiva (375, 768, 1024, 1440, 1920) e captura de screenshots nos 3 temas', async ({
    page,
  }) => {
    for (const theme of ['dark', 'light', 'sepia'] as const) {
      // Configura a origem e a preferência ANTES de navegar pelas demais rotas.
      // Evita empilhar addInitScript com valores concorrentes no mesmo contexto.
      await page.goto('/', { waitUntil: 'domcontentloaded' });
      await page.evaluate((selectedTheme) => {
        window.localStorage.setItem('theme', selectedTheme);
      }, theme);

      for (const vp of VIEWPORTS) {
        await page.setViewportSize({ width: vp.width, height: vp.height });

        for (const route of PUBLIC_ROUTES) {
          await page.goto(route.path, { waitUntil: 'domcontentloaded' });
          await expect(page.locator('html')).toHaveAttribute('data-theme', theme);

          await page.waitForTimeout(150);

          const hasHorizontalOverflow = await page.evaluate(() => {
            return document.documentElement.scrollWidth > document.documentElement.clientWidth + 1;
          });
          expect(
            hasHorizontalOverflow,
            `Overflow horizontal detectado em ${route.path} (${theme} @ ${vp.name}px)`
          ).toBe(false);

          // Captura screenshot na resolução principal mobile (375) e desktop (1440) para evidência
          if (vp.name === '375' || vp.name === '1440') {
            await page.screenshot({
              path: path.join(SCREENSHOT_DIR, `${route.name}-${theme}-${vp.name}.png`),
              fullPage: false,
            });
          }
        }
      }
    }
  });
});
