# Inventário Completo de Arquivos — Currículo Profissional v3.1.0 / v3.2.0

**Data de Geração:** 2026-12-05  
**Diretório Raiz Auditado:** `Curr-culo-v.3.2.0-main`  
**Escopo:** Código-fonte, rotas, componentes, serviços, APIs, banco de dados, scripts de teste, assets, configurações, documentação e agentes.

---

## 1. Raiz do Projeto e CI/CD

| Caminho | Responsabilidade | Dependências | Situação Atual | Documentação | Necessidade de Melhorias | Riscos | Testes Associados |
|---|---|---|---|---|---|---|---|
| `package.json` | Orquestração de scripts na raiz (`dev`, `build`, `start`, `lint`, `typecheck`, `test`) delegando para `Currículo/frontend`. | `next`, `react`, `react-dom` | Ativo | `README.md` | Verificar necessidade de manter `dependencies` duplicadas na raiz. | Baixo | — |
| `vercel.json` | Configuração de build, instalação e diretório de saída (`Currículo/frontend/.next`) na Vercel. | `Currículo/frontend` | Ativo | `docs/DEPLOYMENT.md` | Validar `installCommand` com `ln -sfn` (Linux) e confirmar Root Directory no painel Vercel. | Médio | — |
| `.gitignore` | Exclusão de `node_modules`, `.next`, `.env*`, caches e artefatos de build. | — | Ativo | — | Revisar cobertura para relatórios/screenshots temporários do Playwright. | Baixo | — |
| `.github/workflows/ci.yml` | Pipeline de CI no GitHub Actions (Node 20, `npm ci`, `lint`, `typecheck`, `test`, `build`). | `Currículo/frontend/package-lock.json` | Ativo | `README.md`, `docs/DEPLOYMENT.md` | Adicionar auditoria de dependências, detecção de segredos, E2E e acessibilidade (Fase 11). | Médio | Executa todos os checks |
| `README.md` | Apresentação geral, stack, estrutura, comandos locais e resumo de segurança. | `docs/*` | Ativo (v3.0) | Próprio | Atualizar para refletir v3.1.0, CMS/Prisma, Playwright e novos docs. | Baixo | — |

---

## 2. Aplicação Frontend (`Currículo/frontend/`) — Configurações e Banco

| Caminho | Responsabilidade | Dependências | Situação Atual | Documentação | Necessidade de Melhorias | Riscos | Testes Associados |
|---|---|---|---|---|---|---|---|
| `Currículo/frontend/package.json` | Manifesto de dependências (`next 16.4.3`, `react 19.2.8`, `prisma 6.19.3`, `zod 4.6.6`, `jose 6.2.15`, `tailwindcss v4`) e scripts. | npm / Prisma | Ativo | `README.md` | Avaliar inclusão de Playwright / axe-core na Fase 2/9. | Baixo | `npm run test` |
| `Currículo/frontend/next.config.ts` | Headers HTTP de segurança (CSP, HSTS, X-Frame-Options, COOP, CORP, Permissions-Policy) e `poweredByHeader: false`. | `next` | Ativo | `docs/SECURITY.md` | Revisar diretivas CSP e comentários em PT-BR (Fases 3 e 8). | Alto (Segurança) | `test-cybersecurity-hardening.mjs` |
| `Currículo/frontend/tsconfig.json` | Configuração TypeScript strict e aliases (`@/*`). | `typescript` | Ativo | — | Verificar rigor de tipos (Fase 5). | Baixo | `npm run typecheck` |
| `Currículo/frontend/postcss.config.mjs` | Configuração PostCSS para Tailwind CSS v4. | `@tailwindcss/postcss` | Ativo | — | Sem alterações previstas. | Baixo | `npm run build` |
| `Currículo/frontend/DESIGN.md` | Contrato visual e tokens de design do projeto. | — | Existente | Próprio | Auditar e atualizar com todos os requisitos da Fase 2/7. | Médio | — |
| `Currículo/frontend/PRODUCT.md` | Definição de produto e regras de negócio do portfólio. | — | Existente | Próprio | Revisar alinhamento com v3.1.0. | Baixo | — |
| `Currículo/frontend/.impeccable/config.json` | Configuração da ferramenta Impeccable no frontend. | Impeccable | Existente | — | Validar uso na Fase 2 e Fase 6. | Baixo | — |
| `Currículo/frontend/prisma/schema.prisma` | Modelo relacional PostgreSQL: `Administrator`, `Certificate`, `Skill`, `CertificateSkill`, `Education`, `Project`, `MediaAsset`, `AuditLog`. | `prisma`, `DATABASE_URL` | Ativo | `docs/CMS_ARCHITECTURE_PLAN.md` | Documentar modelos e relacionamentos na Fase 3/4. | Alto (Dados) | `test-cms-database-integrity.mjs` |
| `Currículo/frontend/prisma/migrations/20261105000000_init_cms/migration.sql` | Migration inicial de criação das tabelas do CMS. | PostgreSQL | Ativo | — | Preservar integridade; não alterar sem necessidade. | Alto | `test-cms-database-integrity.mjs` |

---

## 3. Código-Fonte (`Currículo/frontend/src/`)

### 3.1 Middleware, Layout e Páginas Públicas (`src/app/`)

| Caminho | Responsabilidade | Dependências | Situação Atual | Documentação | Necessidade de Melhorias | Riscos | Testes Associados |
|---|---|---|---|---|---|---|---|
| `src/middleware.ts` | Proteção de rotas `/admin/*` via verificação criptográfica do cookie de sessão (`verifySessionToken`), liberando `/admin/login`. | `lib/auth/config`, `lib/auth/session` | Ativo | Parcial | Revisar fluxo de expiração/redirect e documentar (Fases 3 e 8). | Crítico (Auth) | `test-cms-auth-security.mjs` |
| `src/app/layout.tsx` | Layout raiz, fontes, metadata global, JSON-LD (`Person`, `WebSite`), prevenção de FOUC de tema, skip link, `Navbar` e `Footer`. | `components/layout/*`, `data/profile`, `lib/siteConfig` | Ativo | Parcial | Documentar Server Component e revisar acessibilidade/temas. | Médio | `test-seo-and-routes.mjs`, `test-ui-accessibility.mjs` |
| `src/app/globals.css` | Tokens CSS semânticos, temas claro/escuro, regras globais, acessibilidade e impressão. | Tailwind CSS v4 | Ativo | `DESIGN.md` | Auditar contraste WCAG 2.2 AA e documentar tokens (Fases 3 e 7). | Alto (Temas) | `test-ui-accessibility.mjs` |
| `src/app/page.tsx` | Home oficial: Hero com foto de Elias à direita, destaque profissional e seções principais. | `data/profile`, `components/*` | Ativo | Parcial | Preservar identidade visual oficial; auditar temas e documentação. | Médio | `test-seo-and-routes.mjs`, `test-ui-accessibility.mjs` |
| `src/app/sobre/page.tsx` | Página Sobre com trajetória resumida e fotografia profissional. | `data/profile`, `components/*` | Ativo | Parcial | Auditar contraste light/dark e documentar (Fases 3, 6, 7). | Baixo | `test-seo-and-routes.mjs` |
| `src/app/experiencia/page.tsx` | Experiência profissional com cálculo dinâmico de períodos e `overlapNote`. | `data/experiences`, `lib/dateUtils` | Ativo | Parcial | Auditar temas e responsividade; documentar. | Baixo | `test-audit-regressions.mjs` |
| `src/app/projetos/page.tsx` | Wrapper server-side de `/projetos` integrando dados do CMS/fallback. | `services/cmsDataService`, `ProjetosClientView` | Ativo | Parcial | Documentar integração CMS e fallback. | Baixo | `test-cms-public-integration.mjs` |
| `src/app/projetos/ProjetosClientView.tsx` | Listagem interativa, filtros e estado vazio (`EmptyState`) de projetos. | `components/ui/*`, `types/*` | Ativo | Parcial | Auditar acessibilidade, temas e comentários PT-BR. | Baixo | `test-ui-accessibility.mjs` |
| `src/app/projetos/[slug]/page.tsx` | Estudo de caso dinâmico de projeto com `generateMetadata`, breadcrumbs e JSON-LD. | `services/cmsDataService`, `data/projects` | Ativo | Parcial | Auditar temas claro/escuro e comentários PT-BR. | Baixo | `test-seo-and-routes.mjs` |
| `src/app/competencias/page.tsx` | Exibição de competências técnicas (CMS + dados estáticos). | `services/cmsDataService`, `components/ui/*` | Ativo | Parcial | Auditar contraste, badges/tags no modo claro/escuro. | Baixo | `test-cms-skills-module.mjs` |
| `src/app/formacao/page.tsx` | Wrapper server-side de `/formacao` integrando certificados e formação. | `services/cmsDataService`, `FormacaoClientView` | Ativo | Parcial | Documentar carregamento de dados e fallback. | Baixo | `test-cms-certificates-module.mjs` |
| `src/app/formacao/FormacaoClientView.tsx` | Visualização interativa de cursos e certificados com filtros. | `components/ui/*`, `types/*` | Ativo | Parcial | Auditar filtros, modais, temas claro/escuro e acessibilidade. | Baixo | `test-cms-public-integration.mjs` |
| `src/app/curriculo/page.tsx` | Versão imprimível/PDF do currículo completo com `print:break-inside-avoid`. | `data/*`, `lib/dateUtils` | Ativo | Parcial | Auditar estilos de impressão e modo claro/escuro. | Baixo | `test-audit-regressions.mjs` |
| `src/app/contato/page.tsx` | Canais diretos (WhatsApp, Telegram, E-mail, LinkedIn, GitHub) e formulário com validação. | `components/*`, `data/profile` | Ativo | Parcial | Auditar inputs, placeholders, feedback de erro/sucesso nos 2 temas. | Médio | `test-security-and-contact.mjs` |
| `src/app/design-system/page.tsx` | Página de referência do Design System interno. | `components/ui/*` | Ativo | Parcial | Verificar se deve ser indexada ou restrita; auditar temas. | Baixo | — |
| `src/app/robots.ts` | Geração dinâmica de `robots.txt` com bloqueio de rotas administrativas/API. | `lib/siteConfig` | Ativo | `docs/SEO.md` | Confirmar bloqueio de `/admin` e `/api`. | Baixo | `test-seo-and-routes.mjs` |
| `src/app/sitemap.ts` | Geração dinâmica de `sitemap.xml` com slugs de projetos. | `lib/siteConfig`, `data/projects` | Ativo | `docs/SEO.md` | Validar inclusão de rotas públicas e canonicals. | Baixo | `test-seo-and-routes.mjs` |

### 3.2 Painel Administrativo CMS (`src/app/admin/`)

| Caminho | Responsabilidade | Dependências | Situação Atual | Documentação | Necessidade de Melhorias | Riscos | Testes Associados |
|---|---|---|---|---|---|---|---|
| `src/app/admin/layout.tsx` | Layout do painel administrativo autenticado. | `lib/auth/serverAuth` | Ativo | Parcial | Revisar navegação, tema e proteção de sessão. | Alto (Auth) | `test-cms-auth-security.mjs` |
| `src/app/admin/login/page.tsx` | Tela de login com Google OIDC e tratamento de erros de sessão. | `/api/auth/google` | Ativo | Parcial | Auditar contraste, mensagens de erro e acessibilidade. | Alto (Auth) | `test-cms-auth-security.mjs` |
| `src/app/admin/page.tsx` | Dashboard administrativo do CMS. | `services/cmsDataService`, `prisma` | Ativo | Parcial | Documentar e validar permissões server-side. | Alto | `test-cms-hardening-qa.mjs` |
| `src/app/admin/certificates/page.tsx` & `CertificatesClientManager.tsx` | CRUD administrativo de certificados e upload de credenciais. | `/api/admin/certificates/*`, `/api/admin/media/upload` | Ativo | Parcial | Auditar inputs, modais, validação e temas. | Alto | `test-cms-certificates-module.mjs` |
| `src/app/admin/projects/page.tsx` & `ProjectsClientManager.tsx` | CRUD administrativo de projetos e estudos de caso. | `/api/admin/projects/*` | Ativo | Parcial | Auditar formulários JSON/campos, temas e feedback. | Alto | `test-cms-projects-module.mjs` |
| `src/app/admin/skills/page.tsx` & `SkillsClientManager.tsx` | CRUD administrativo de competências técnicas. | `/api/admin/skills/*` | Ativo | Parcial | Auditar formulários, temas e feedback. | Alto | `test-cms-skills-module.mjs` |

### 3.3 Rotas de API (`src/app/api/`)

| Caminho | Responsabilidade | Dependências | Situação Atual | Documentação | Necessidade de Melhorias | Riscos | Testes Associados |
|---|---|---|---|---|---|---|---|
| `src/app/api/contact/route.ts` | Recebe formulário de contato, aplica rate limit, honeypot, validação Zod e envia via `contactService`. | `schemas/content`, `lib/rateLimit`, `lib/bodyLimiter`, `services/contactService` | Ativo | Parcial | Documentar contratos e auditar segurança (Fase 3 e 8). | Alto (Abuso/Spam) | `test-security-and-contact.mjs` |
| `src/app/api/auth/google/route.ts` | Inicia fluxo OAuth/OIDC com Google (state/nonce/PKCE). | `lib/auth/googleOidc` | Ativo | Parcial | Auditar proteção CSRF/state e documentar. | Crítico (Auth) | `test-cms-auth-security.mjs` |
| `src/app/api/auth/callback/google/route.ts` | Callback OIDC do Google, valida `sub`/email de administrador e emite cookie JWT. | `lib/auth/googleOidc`, `lib/auth/session`, `lib/prisma` | Ativo | Parcial | Auditar validação de `sub`, cookies HttpOnly/SameSite/Secure e logs. | Crítico (Auth) | `test-cms-auth-security.mjs` |
| `src/app/api/auth/logout/route.ts` | Encerra sessão administrativa removendo cookie. | `lib/auth/config` | Ativo | Parcial | Verificar método HTTP (POST) e proteção CSRF. | Alto (Auth) | `test-cms-auth-security.mjs` |
| `src/app/api/auth/session/route.ts` | Retorna estado da sessão administrativa atual. | `lib/auth/serverAuth` | Ativo | Parcial | Garantir ausência de vazamento de dados sensíveis. | Alto (Auth) | `test-cms-auth-security.mjs` |
| `src/app/api/admin/certificates/route.ts` & `[id]/route.ts` | Endpoints REST protegidos para listar, criar, editar e excluir certificados. | `lib/auth/serverAuth`, `schemas/cms`, `lib/prisma` | Ativo | Parcial | Auditar autorização, AuditLog e validação Zod. | Alto | `test-cms-certificates-module.mjs` |
| `src/app/api/admin/projects/route.ts` & `[id]/route.ts` | Endpoints REST protegidos para CRUD de projetos. | `lib/auth/serverAuth`, `schemas/cms`, `lib/prisma` | Ativo | Parcial | Auditar autorização, AuditLog e validação Zod. | Alto | `test-cms-projects-module.mjs` |
| `src/app/api/admin/skills/route.ts` & `[id]/route.ts` | Endpoints REST protegidos para CRUD de competências. | `lib/auth/serverAuth`, `schemas/cms`, `lib/prisma` | Ativo | Parcial | Auditar autorização, AuditLog e validação Zod. | Alto | `test-cms-skills-module.mjs` |
| `src/app/api/admin/database/sync/route.ts` | Endpoint administrativo para sincronização/seed de dados no banco. | `lib/auth/serverAuth`, `lib/prisma`, `data/*` | Ativo | Parcial | Auditar autorização estrita, rate limit e idempotência. | Crítico | `test-cms-hardening-qa.mjs` |
| `src/app/api/admin/media/upload/route.ts` | Upload administrativo de arquivos/mídia com validação de tipo/tamanho. | `lib/auth/serverAuth`, `services/mediaStorageService` | Ativo | Parcial | Auditar validação de magic bytes, extensão, path traversal e limite de tamanho. | Crítico (Upload) | `test-cms-hardening-qa.mjs` |
| `src/app/api/media/[key]/route.ts` | Entrega segura de mídia armazenada por chave. | `services/mediaStorageService`, `lib/prisma` | Ativo | Parcial | Auditar prevenção de path traversal, Content-Type e controle de acesso (`isPublic`). | Alto | `test-cms-hardening-qa.mjs` |

### 3.4 Componentes (`src/components/`), Dados (`src/data/`), Bibliotecas (`src/lib/`), Schemas, Serviços e Tipos

| Pasta / Módulo | Arquivos Principais | Responsabilidade | Situação Atual | Necessidade de Melhorias | Riscos |
|---|---|---|---|---|---|
| `src/components/layout/` | `Navbar.tsx`, `Footer.tsx` | Navegação oficial (`Início`, `Sobre`, `Projetos`, `Currículo`, `Contato`, `Trajetória`), menu mobile e rodapé com contatos. | Ativo | Auditar acessibilidade (aria, foco), responsividade e contraste nos 2 temas. | Médio |
| `src/components/ui/` | `Badge.tsx`, `Button.tsx`, `Card.tsx`, `FeedbackStates.tsx`, `Icons.tsx`, `Modal.tsx`, `SectionHeader.tsx`, `ThemeToggle.tsx` | Primitivos reutilizáveis de UI, estados de loading/error/empty e alternador de tema. | Ativo | Documentar props via TSDoc/PT-BR; auditar contraste e alvos >= 44px. | Médio |
| `src/components/motion/` | `Reveal.tsx`, `StaggerGroup.tsx` | Animações de entrada respeitando `prefers-reduced-motion`. | Ativo | Revisar com diretrizes de microinterações e redução de movimento. | Baixo |
| `src/components/effects/` | `AmbientGlow.tsx`, `CyberMatrixBackground.tsx`, `DotGridBackground.tsx`, `LetterGlitchMatrix.tsx`, `ThreadsBackground.tsx` | Efeitos visuais de fundo/canvas. | Ativo | Auditar impacto em LCP/CLS/CPU e adaptação ao modo claro. | Médio (Performance) |
| `src/data/` | `profile.ts`, `projects.ts`, `experiences.ts`, `courses.ts` | Fonte única de dados factuais do currículo (65 cursos, 2.164,5h, experiências, projetos, contatos). | Ativo | **Não alterar dados factuais**; apenas documentar módulos em PT-BR. | Alto (Integridade) |
| `src/lib/` | `bodyLimiter.ts`, `dateUtils.ts`, `prisma.ts`, `rateLimit.ts`, `siteConfig.ts` | Utilitários de segurança, cálculo cronológico, cliente Prisma e URL canônica. | Ativo | Documentar funções públicas com JSDoc/TSDoc PT-BR e auditar edge cases. | Alto |
| `src/lib/auth/` | `config.ts`, `googleOidc.ts`, `serverAuth.ts`, `session.ts` | Configuração OIDC Google, verificação de tokens JWT (`jose`) e guarda de rotas admin. | Ativo | Documentar detalhadamente fluxo de autenticação e revisar segurança. | Crítico |
| `src/schemas/` | `cms.ts`, `content.ts` | Validação de entrada com Zod para formulários públicos e payloads do CMS. | Ativo | Documentar schemas e verificar limites de tamanho/sanitização. | Alto |
| `src/services/` | `cmsDataService.ts`, `contactService.ts`, `mediaStorageService.ts` | Camada de acesso a dados (CMS + fallback), envio de e-mail (Resend) e armazenamento de mídia. | Ativo | Documentar contratos, tratamento de erros e fallbacks. | Alto |
| `src/types/` | `index.ts` | Tipos TypeScript centrais (`ProfileData`, `ProjectCase`, `Course`, `Experience`, etc.). | Ativo | Documentar interfaces públicas em PT-BR. | Baixo |

---

## 4. Scripts de Teste e Manutenção (`Currículo/frontend/scripts/`)

| Caminho | Responsabilidade | Situação Atual |
|---|---|---|
| `scripts/validate-courses.mjs` | Valida integridade, IDs únicos e carga horária (2.164,5h) dos cursos. | Executado em `npm run test` |
| `scripts/validate-data-consistency.mjs` | Valida consistência cruzada entre `PROFILE`, `PROJECTS`, `EXPERIENCES` e `COURSES`. | Executado em `npm run test` |
| `scripts/test-security-and-contact.mjs` | Testa schemas Zod, rate limiter SHA-256 e `contactService`. | Executado em `npm run test` |
| `scripts/test-seo-and-routes.mjs` | Valida `robots.ts`, `sitemap.ts` e rotas críticas. | Executado em `npm run test` |
| `scripts/test-ui-accessibility.mjs` | Verifica alvos de toque, skip link, foco e redução de movimento. | Executado em `npm run test` |
| `scripts/test-audit-regressions.mjs` | Previne regressões de métricas, datas e selos auditados. | Executado em `npm run test` |
| `scripts/test-services-verification.mjs` | Verifica contratos da camada de serviços. | Executado em `npm run test` |
| `scripts/test-cybersecurity-hardening.mjs` | Audita headers HTTP, CSP e controles de segurança. | Executado em `npm run test` |
| `scripts/test-cms-database-integrity.mjs` | Verifica integridade do schema Prisma e migrações do CMS. | Executado em `npm run test` |
| `scripts/test-cms-auth-security.mjs` | Testa segurança da autenticação Google OIDC e sessões JWT. | Executado em `npm run test` |
| `scripts/test-cms-certificates-module.mjs` | Testa regras do módulo de certificados do CMS. | Executado em `npm run test` |
| `scripts/test-cms-skills-module.mjs` | Testa regras do módulo de competências do CMS. | Executado em `npm run test` |
| `scripts/test-cms-projects-module.mjs` | Testa regras do módulo de projetos do CMS. | Executado em `npm run test` |
| `scripts/test-cms-public-integration.mjs` | Testa integração do CMS com as rotas públicas e fallback. | Executado em `npm run test` |
| `scripts/test-cms-hardening-qa.mjs` | Testes de hardening e QA geral do CMS. | Executado em `npm run test` |
| `scripts/seed-cms-data.ts` | Script de carga inicial (seed) dos dados para o PostgreSQL via Prisma. | Uso manual (`npm run db:seed`) |
| `scripts/get-google-sub.mjs` | Utilitário CLI para obter identificador `sub` do Google para cadastro de admin. | Uso manual (`npm run auth:get-sub`) |

---

## 5. Assets Públicos (`Currículo/frontend/public/`)

- **Fotografias Profissionais Oficiais (Preservação Obrigatória):**
  - `public/images/elias-hero-architecture.webp`
  - `public/images/elias-data-center.webp`
  - `public/images/elias-sobre-office.webp`
  - `public/images/equipe-data-science-ia.webp`
  - `public/images/Eu.jpg`
- **Ícones Padrão Next.js/Vercel:** `file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg` (verificar na Fase 5 se algum é obsoleto/não referenciado antes de qualquer remoção).

---

## 6. Documentação Existente (`docs/`), Legado e Agentes

- **`docs/`:** Contém 16 documentos principais (`ARCHITECTURE.md`, `ARCHITECTURE_CURRENT.md`, `AUDIT_BASELINE.md`, `CHANGELOG.md`, `CMS_ARCHITECTURE_PLAN.md`, `DEPLOYMENT.md`, `DEVELOPMENT.md`, `EXECUTION_CHECKLIST.md`, `FINAL_HOMOLOGATION.md`, `IMPLEMENTATION_PLAN.md`, `POST_DEPLOY_AUDIT.md`, `RISK_REGISTER.md`, `SECURITY.md`, `SEO.md`, `TESTING.md`, `ACCESSIBILITY.md`), 2 ADRs (`docs/adr/`) e 10 relatórios de segurança (`docs/security/`).
- **`Currículo/.agents/`:** Contém definições de agentes, regras, memória, workflows e skills locais do workspace.
- **`Currículo/legacy_resume/Currículo/.gitkeep`:** Marcador de pasta legada vazia; avaliar manutenção ou limpeza documentada apenas após verificação de referências.
