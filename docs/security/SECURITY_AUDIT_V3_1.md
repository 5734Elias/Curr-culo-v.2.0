# Auditoria de Segurança v3.1.0 — Fase 8

**Data:** 2026-12-05  
**Escopo:** Dependências (`npm audit`), Autenticação/Autorização (Google OIDC + JWT), APIs públicas e administrativas, Uploads, Headers HTTP/CSP, Rate Limiting, Segredos e LGPD.

---

## 1. Auditoria de Dependências (`npm audit`)

### Estado Inicial
- **12 vulnerabilidades:** `8 moderate`, `3 high`, `1 critical`:
  - `cross-spawn` (`7.0.0 - 7.1.0`, **critical**): Command/Argument injection no Windows.
  - `minimatch` (`7.0.0 - 11.0.7`, **moderate**): ReDoS em `@typescript-eslint/*` (`devDependencies`).
  - `next` (`16.4.3`, **moderate** — 7 advisories): atualizável para `16.5.0`.
  - `effect` (`<=3.22.0`, **high** — 3 advisories via `@prisma/config` -> `prisma` CLI).

### Ações Executadas
1. `npm --prefix "Currículo/frontend" audit fix` — resolveu `cross-spawn` (critical) e `minimatch` (moderate).
2. `npm --prefix "Currículo/frontend" install next@16.5.0 eslint-config-next@16.5.0 --save-exact` — atualizou o Next.js para `16.5.0` (e alinhado em `package.json` da raiz).

### Estado Final
- **0 vulnerabilidades críticas ou moderadas.**
- **0 vulnerabilidades conhecidas em runtime de produção (`next@16.5.0`, `react@19.2.8`, `jose`, `zod`, `@prisma/client`).**
- **3 vulnerabilidades residuais (`high` — `effect` via `@prisma/config` -> `prisma` CLI):** Mantidas sem `--force` porque a única alternativa do `npm audit fix --force` seria um *downgrade* destrutivo para `prisma@6.12.0`. Risco mitigado em produção pois `prisma` CLI é usado apenas em tempo de build/migration, não processando entradas de usuários finais via `Schema.TemplateLiteral`.

---

## 2. Achados e Correções no Código

### 2.1 Novo Endurecimento Aplicado
- **Arquivo:** `Currículo/frontend/src/app/api/auth/session/route.ts`
- **Problema:** O endpoint retornava `diagnostics` (`subsystems`, `authDiagnostic`, `variables`) mesmo quando `authenticated: false`, revelando a visitantes não autenticados quais variáveis de ambiente estavam configuradas ou ausentes.
- **Severidade / Confiança:** Baixa-Média (Information Disclosure) / Alta.
- **Correção:** Quando `!session`, retorna estritamente `{ authenticated: false }` com header `Cache-Control: no-store`. Os diagnósticos permanecem acessíveis apenas para sessões administrativas autenticadas.

### 2.2 Controles Verificados e Preservados
- **Autenticação Google OIDC + Zero Trust:** PKCE S256, `state` anti-CSRF em cookie `HttpOnly`, validação JWKS contra Google, conferência de `email_verified === true`, `GOOGLE_ADMIN_EMAIL` (`reis.elias.ribeiro@gmail.com`), bloqueio explícito do e-mail público (`elias.re_is@hotmail.com`) e validação de `GOOGLE_ADMIN_SUB` em produção.
- **Middleware & Guards:** `src/middleware.ts` + `requireAdminSession` / `getAdminSession` protegem `/admin/*` e `/api/admin/*`.
- **Headers HTTP (`next.config.ts`):** CSP estrita sem `unsafe-eval` em produção, `script-src-attr 'none'`, HSTS `preload`, `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, `COOP` e `CORP`.
- **Uploads (`/api/admin/media/upload` e `/api/media/[key]`):** Limite de 5 MB, MIME allowlist, verificação de Magic Bytes, sanitização de nome de arquivo e chave UUIDv4 estrita contra Path Traversal.
- **Contato & LGPD (`/api/contact`):** Limite de corpo `10KB` (`ReadableStream`), Zod `.strict()`, honeypot, rate limit Redis atômico (Lua) com policy Fail-Closed em produção e anonimização de IP via SHA-256 + salt.
- **Segredos:** `test-cms-hardening-qa.mjs` confirmou zero segredos ou tokens hardcoded no código.
