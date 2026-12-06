# Políticas de Segurança & Conformidade LGPD

---

## 1. Cabeçalhos HTTP e Defesa em Profundidade (`next.config.ts`)

Todas as rotas aplicam cabeçalhos de proteção alinhados à OWASP:
- **`Content-Security-Policy`:** `default-src 'self'`, `script-src-attr 'none'`, `object-src 'none'`, `base-uri 'self'`, `frame-ancestors 'none'`, `form-action 'self'`, `connect-src 'self'`, e eliminação de `'unsafe-eval'` em produção.
- **`Strict-Transport-Security`:** `max-age=63072000; includeSubDomains; preload`.
- **`X-Frame-Options`:** `DENY` (mitigação de clickjacking).
- **`X-Content-Type-Options`:** `nosniff`.
- **`Referrer-Policy`:** `strict-origin-when-cross-origin`.
- **`Permissions-Policy`:** `camera=(), microphone=(), geolocation=(), browsing-topics=()`.
- **`Cross-Origin-Opener-Policy` / `Cross-Origin-Resource-Policy`:** `same-origin`.

---

## 2. Autenticação e Autorização do CMS (Zero Trust)

- **Provedor:** Google OAuth 2.0 / OpenID Connect (`/api/auth/google` e `/api/auth/callback/google`) com `state` anti-CSRF e **PKCE S256** (RFC 7636) em cookies `HttpOnly`, `SameSite=Lax` e `Secure` em produção.
- **Verificação Criptográfica:** O `id_token` do Google é validado contra o JWKS oficial (`https://www.googleapis.com/oauth2/v3/certs`) via `jose`.
- **Restrição Estrita de Identidade:** Apenas a conta administrativa configurada (`OFFICIAL_ADMIN_EMAIL`) com `email_verified === true` e correspondência exata do identificador imutável `GOOGLE_ADMIN_SUB` é autorizada. O e-mail público de contato (`PUBLIC_CONTACT_ONLY_EMAIL`) é explicitamente rejeitado.
- **Sessão JWT:** Cookie `HttpOnly` assinado (`HS256`) validado tanto no `src/middleware.ts` quanto em `requireAdminSession` / `getAdminSession` nas rotas `/api/admin/*`.

---

## 3. Segurança de APIs, Uploads e Formulário de Contato

- **Rate Limiting (`src/lib/rateLimit.ts`):** Janela deslizante via script Lua atômico no Redis (Upstash / Vercel KV), com política **Fail-Closed** em produção quando Redis não está configurado ou falha. IPs são extraídos prioritariamente de cabeçalhos confiáveis da borda Vercel (`x-vercel-forwarded-for`, `x-real-ip`) e anonimizados com **SHA-256 + salt** (`LGPD`).
- **Limite de Corpo (`src/lib/bodyLimiter.ts`):** Leitura incremental via `ReadableStream` com teto estrito de **10.240 bytes (10 KB)** e decodificação UTF-8 `fatal: true`.
- **Validação Estrita:** Schemas Zod (`.strict()` no contato, allowlists e limites no CMS) e honeypot anti-spam.
- **Upload de Mídia (`/api/admin/media/upload` e `/api/media/[key]`):** Limite de 5 MB, allowlist de MIME (`pdf`, `png`, `jpeg`, `webp`), verificação de **Magic Bytes**, sanitização multiplataforma de nome de arquivo (`sanitizeFileName`), chave UUIDv4 estrita contra Path Traversal e cálculo de SHA-256.

---

## 4. Gestão de Segredos, Dependências e Incidentes

- **Segredos:** Nunca armazenados no código; `.env.example` contém apenas placeholders.
- **Dependências:** Monitoradas via `npm audit` (pendências encontradas serão tratadas e documentadas na Fase 8 em `docs/security/`).
- **Auditoria e Resposta a Incidentes:** Operações administrativas geram registros em `AuditLog` no PostgreSQL (com `ipHash` anonimizado). Procedimentos completos em `docs/security/INCIDENT_RESPONSE.md`.
