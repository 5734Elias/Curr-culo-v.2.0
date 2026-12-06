# CHANGESET — Currículo Profissional v3.1.0 (Release Candidate)

**Data:** 2026-12-05  
**Base Comparada:** `Curr-culo-v.3.1.0-main.7z` (481 arquivos originais)  
**Escopo Validado:** Fases 0 a 12 + Documentação Final (Fase 15) + Empacotamento (Fase 13A)

---

## 1. Arquivos Criados

| Arquivo | Categoria | Descrição |
|---|---|---|
| `CONTRIBUTING.md` | Documentação | Guia de contribuição, fluxo de branches, padrão de commits e validação pré-PR. |
| `CHANGESET.md` | Release | Inventário consolidado de alterações deste pacote de entrega. |
| `docs/architecture/FILE_INVENTORY.md` | Arquitetura | Inventário recursivo de arquivos, responsabilidades, riscos e testes associados. |
| `docs/architecture/ARCHITECTURE_AUDIT.md` | Arquitetura | Auditoria de acoplamento, tipagem (`0` ocorrências de `any`), arquivos longos e código morto. |
| `docs/tools/TOOLS_AUDIT.md` | Ferramentas | Registro de skills/ferramentas auditadas e instalação de Playwright + axe-core. |
| `docs/security/SECURITY_AUDIT_V3_1.md` | Segurança | Relatório de auditoria de dependências (`npm audit`), APIs, OIDC, uploads e hardening. |
| `docs/testing/E2E_MATRIX.md` | Testes / QA | Matriz de aprovação E2E por rota, temas claro/escuro e 5 resoluções (`375px`–`1920px`). |
| `docs/reports/INDEPENDENT_REVIEW_2026-12-05.md` | QA / Revisão | Revisão independente classificada (`P0`–`P3`) confirmando 0 pendências `P0`/`P1` no código local. |
| `docs/reports/FINAL_TECHNICAL_AUDIT_2026-12-05.md` | Handoff | Relatório técnico final consolidando todas as evidências e bloqueios externos. |
| `docs/reports/RELEASE_RUNBOOK_2026-12-05.md` | Release | Guia reproduzível para concluir Fases 13B, 13C, 14 e 15 em ambiente autorizado. |
| `docs/reports/MANIFEST_SHA256_2026-12-05.txt` | Integridade | Manifesto de hashes SHA-256 de todos os arquivos incluídos no pacote ZIP. |
| `Currículo/frontend/playwright.config.ts` | Testes E2E | Configuração Playwright (Chrome local / Chromium no CI, servidor de produção na porta 3100). |
| `Currículo/frontend/e2e/portfolio.spec.ts` | Testes E2E | Suíte E2E cobrindo `/admin` redirect, persistência de temas, `axe-core` WCAG 2.2 AA e matriz responsiva. |

---

## 2. Arquivos Modificados

### 2.1 Raiz, CI/CD e Documentação
- `.gitignore`: adicionados `test-results/` e `playwright-report/` para evitar versionamento de artefatos temporários.
- `.github/workflows/ci.yml`: adicionada auditoria de dependências críticas (`npm audit --omit=dev --audit-level=critical`) e job `e2e-accessibility` (Playwright + `axe-core`).
- `package.json`: atualizado `next` para `16.5.0`.
- `README.md`: atualizado para v3.1.0 (76 cursos / 3.090,5h, CMS/Prisma/OIDC, 15 suítes, Playwright, variáveis apenas por nome, badge `WCAG 2.2 Aligned`).
- `docs/ARCHITECTURE.md`: atualizado com diagrama Mermaid completo.
- `docs/SECURITY.md`: atualizado com políticas de CMS, Google OIDC PKCE S256, Magic Bytes e rate limit.
- `docs/DEPLOYMENT.md`: atualizado para o projeto Vercel oficial `frontend` (`prj_EB1RhFGf1QZwosDLNm3tf076asfl` / `https://frontend-three-khaki-46.vercel.app/`).
- `docs/TESTING.md`: atualizado para as 15 suítes de `npm run test` + Playwright/axe-core.
- `docs/CHANGELOG.md`: adicionada entrada `[3.1.0] - 2026-12-05`.
- `Currículo/frontend/DESIGN.md`: atualizado com contrato visual completo dos temas escuro (`:root`) e claro (`html.light`).

### 2.2 Dependências, Segurança, SEO e Prisma
- `Currículo/frontend/package.json` & `package-lock.json`: `next` e `eslint-config-next` atualizados para `16.5.0`; `npm audit fix` aplicado (`cross-spawn` critical e `minimatch` moderate resolvidos); adicionados `@playwright/test` (`^1.65.2`) e `@axe-core/playwright` (`^4.14.1`).
- `Currículo/frontend/src/app/api/auth/session/route.ts`: removido retorno de `diagnostics` para requisições não autenticadas (`Cache-Control: no-store`).
- `Currículo/frontend/src/lib/siteConfig.ts`, `src/lib/auth/config.ts`, `scripts/test-cms-auth-security.mjs`: alinhado domínio padrão oficial para `https://frontend-three-khaki-46.vercel.app` (`projectTarget: 'frontend'`).
- `Currículo/frontend/prisma/schema.prisma`: adicionados comentários técnicos em português do Brasil nos modelos.

### 2.3 Temas Claro/Escuro, Acessibilidade WCAG 2.2 AA e Documentação de Código (PT-BR)
- `Currículo/frontend/src/app/globals.css`: ajustado `--primary` em `html.light` (`#006873`) e adicionados `--primary-fg` e `--primary-hover`.
- **Componentes base (`src/components/`):** `Navbar.tsx`, `Footer.tsx`, `Badge.tsx`, `Button.tsx`, `Card.tsx`, `FeedbackStates.tsx`, `Icons.tsx`, `Modal.tsx`, `SectionHeader.tsx`, `ThemeToggle.tsx`, `Reveal.tsx`, `StaggerGroup.tsx`, `AmbientGlow.tsx`, `CyberMatrixBackground.tsx`, `DotGridBackground.tsx`, `LetterGlitchMatrix.tsx`, `ThreadsBackground.tsx` — documentação PT-BR e adaptação para tokens semânticos de tema claro/escuro + correções WCAG (`aria-hidden` em ícones decorativos, alinhamento de `aria-label` no `Footer`).
- **Páginas App Router & Admin (`src/app/`):** `layout.tsx`, `page.tsx`, `robots.ts`, `sitemap.ts`, `sobre/page.tsx`, `experiencia/page.tsx`, `projetos/page.tsx`, `projetos/ProjetosClientView.tsx`, `projetos/[slug]/page.tsx`, `competencias/page.tsx`, `formacao/page.tsx`, `formacao/FormacaoClientView.tsx`, `curriculo/page.tsx`, `contato/page.tsx`, `design-system/page.tsx`, `admin/layout.tsx`, `admin/page.tsx`, `admin/login/page.tsx`, `admin/certificates/*`, `admin/projects/*`, `admin/skills/*` — documentação PT-BR, tokens de tema claro/escuro e correções WCAG (`color-contrast` em `experiencia/page.tsx` e `label-content-name-mismatch` em `contato/page.tsx`).
- **Tipos, Schemas, Libs, Serviços, Dados e APIs:** documentação PT-BR em `src/types/index.ts`, `src/schemas/content.ts`, `src/lib/auth/session.ts`, `src/middleware.ts`, `next.config.ts`, `src/data/profile.ts`, `src/services/contactService.ts` e todas as rotas `src/app/api/**`.
