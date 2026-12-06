# Estratégia de Testes Automatizados & QA

---

## 1. Visão Geral da Suíte Atual (`npm run test`)

O comando `npm --prefix "Currículo/frontend" run test` executa **15 scripts** nativos via `npx tsx`:

1. `validate-courses.mjs` — Unicidade e carga horária dos **76 cursos** (**3.090,5h**).
2. `test-security-and-contact.mjs` — `ContactPayloadSchema`, extração/hash SHA-256 de IP, rate limit e prevenção de falso sucesso.
3. `validate-data-consistency.mjs` — Consistência entre `PROFILE`, `PROJECTS` (4 slugs), `EXPERIENCES` (7 vínculos) e `COURSES`.
4. `test-seo-and-routes.mjs` — `robots.ts`, `sitemap.ts` e rotas críticas.
5. `test-ui-accessibility.mjs` — `prefers-reduced-motion`, alvos `>= 44px`, ARIA no `ThemeToggle` e skip link.
6. `test-audit-regressions.mjs` — Prevenção de regressões de métricas, datas e Lua atômico.
7. `test-services-verification.mjs` — Contratos de serviços (`contactService`, Redis, UI).
8. `test-cybersecurity-hardening.mjs` — Endurecimento CSP, headers HTTP e limites de payload.
9. `test-cms-database-integrity.mjs` — Integridade do schema Prisma e migrações.
10. `test-cms-auth-security.mjs` — Segurança Google OIDC, PKCE, `sub` imutável e sessão JWT.
11. `test-cms-certificates-module.mjs` — Regras do módulo de certificados do CMS.
12. `test-cms-skills-module.mjs` — Regras do módulo de competências do CMS.
13. `test-cms-projects-module.mjs` — Regras do módulo de projetos do CMS.
14. `test-cms-public-integration.mjs` — Integração CMS com rotas públicas e fallback fail-safe.
15. `test-cms-hardening-qa.mjs` — Portões finais de cibersegurança, Magic Bytes, Path Traversal e varredura de segredos.

---

## 2. Verificações Estáticas e Build

```bash
npm --prefix "Currículo/frontend" run lint
npm --prefix "Currículo/frontend" run typecheck
npm --prefix "Currículo/frontend" run build
```

---

## 3. Testes E2E e Acessibilidade em Navegador (Playwright + axe-core)

- Dependências instaladas em `Currículo/frontend`: `@playwright/test` (`^1.65.2`) e `@axe-core/playwright` (`^4.14.1`).
- Cobertura planejada para a Fase 9: navegação entre rotas, persistência dos temas claro e escuro, formulários, links, ausência de erros de console, auditoria `axe-core` e matriz responsiva (`375px`, `768px`, `1024px`, `1440px`, `1920px`).
