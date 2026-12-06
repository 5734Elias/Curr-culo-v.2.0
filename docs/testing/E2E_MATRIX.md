# Matriz de Aprovação E2E, Responsividade e Acessibilidade — Fase 9

**Data:** 2026-12-05  
**Executor:** Playwright Test `1.65.2` + `@axe-core/playwright` `4.14.1` (Google Chrome headless contra build de produção `next start`)  
**Resultado Geral:** **6/6 suítes aprovadas (`exit code 0`)**

---

## 1. Matriz por Página, Temas e Resoluções

| Rota | HTTP | Tema Escuro (`axe-core` WCAG 2.2 AA) | Tema Claro (`axe-core` WCAG 2.2 AA) | `375px` | `768px` | `1024px` | `1440px` | `1920px` | Screenshots |
|---|---|---|---|---|---|---|---|---|---|
| `/` | 200 | 0 violações | 0 violações | OK | OK | OK | OK | OK | `home-{dark,light}-{375,1440}.png` |
| `/sobre` | 200 | 0 violações | 0 violações | OK | OK | OK | OK | OK | `sobre-{dark,light}-{375,1440}.png` |
| `/experiencia` | 200 | 0 violações | 0 violações | OK | OK | OK | OK | OK | `experiencia-{dark,light}-{375,1440}.png` |
| `/projetos` | 200 | 0 violações | 0 violações | OK | OK | OK | OK | OK | `projetos-{dark,light}-{375,1440}.png` |
| `/projetos/agente-ia-antigravity-foundry` | 200 | 0 violações | 0 violações | OK | OK | OK | OK | OK | `projeto-detalhe-{dark,light}-{375,1440}.png` |
| `/competencias` | 200 | 0 violações | 0 violações | OK | OK | OK | OK | OK | `competencias-{dark,light}-{375,1440}.png` |
| `/formacao` | 200 | 0 violações | 0 violações | OK | OK | OK | OK | OK | `formacao-{dark,light}-{375,1440}.png` |
| `/curriculo` | 200 | 0 violações | 0 violações | OK | OK | OK | OK | OK | `curriculo-{dark,light}-{375,1440}.png` |
| `/contato` | 200 | 0 violações | 0 violações | OK | OK | OK | OK | OK | `contato-{dark,light}-{375,1440}.png` |

---

## 2. Fluxos Funcionais Validados

- **Proteção Administrativa (`/admin`):** Redireciona automaticamente para `/admin/login` quando não autenticado.
- **Persistência de Tema:** Alternância entre tema escuro e claro via `ThemeToggle` persiste entre navegações (`/sobre`, `/formacao`) e após recarregamento (`reload()`).
- **Interações de Conteúdo:** Filtros e busca em `/formacao`, listagem de `/projetos` e canais diretos (`wa.me`, `t.me`) em `/contato` validados.

---

## 3. Problemas Reais Encontrados e Corrigidos Durante a Fase 9

1. **WCAG 2.5.3 (`label-content-name-mismatch`) no `Footer.tsx` e `contato/page.tsx`:** Links de canais diretos tinham `aria-label` divergente do texto visível; corrigido para alinhar o nome acessível ao conteúdo visível.
2. **WCAG 1.1.1 (`svg-img-alt`) em `Icons.tsx`:** `GithubIcon` e `LinkedinIcon` possuíam `role="img"` sem texto alternativo quando usados ao lado de rótulos visíveis; ajustados para `aria-hidden="true"`.
3. **WCAG 1.4.3 (`color-contrast`) em `experiencia/page.tsx`:** No tema claro, `text-cyber-blue/80` sobre fundo sutil apresentava contraste `3.89:1` (< `4.5:1`); corrigido para `text-cyber-blue` sólido.
