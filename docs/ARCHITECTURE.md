# Arquitetura de Software — Portfólio Profissional v3.1

**Autor:** Elias Ribeiro dos Reis  
**Versão:** 3.1.0  

---

## 1. Visão Geral e Princípios Fundamentais

- **Separação de Preocupações (SoC):** Isolamento entre rotas/páginas (`src/app`), componentes visuais (`src/components`), serviços (`src/services`), validação (`src/schemas`), segurança/utilitários (`src/lib`) e fonte factual (`src/data`).
- **Single Source of Truth (SSoT):** Dados pessoais e canais oficiais residem em `src/data/profile.ts`; dados base auditados (76 cursos / 3.090,5h, 4 projetos, 7 experiências) servem de seed e fallback seguro.
- **Resiliência Fail-Safe:** Se o PostgreSQL não estiver disponível, `cmsDataService.ts` retorna os dados estáticos auditados para o portfólio público sem erro 500.
- **Zero Trust no CMS:** Painel `/admin` e endpoints `/api/admin/*` exigem sessão JWT (`HS256`) validada após Google OIDC com PKCE S256 e conferência de e-mail + `GOOGLE_ADMIN_SUB`.

---

## 2. Diagrama de Arquitetura (Mermaid)

```mermaid
flowchart TD
  User["Visitante / Administrador"] -->|HTTPS| Edge["Vercel Edge + Next.js Headers (CSP, HSTS)"]
  Edge --> Public["Rotas Públicas (/, /sobre, /projetos, /formacao, /curriculo, /contato)"]
  Edge --> Middleware["src/middleware.ts (/admin/*)"]
  Middleware -->|Sem sessão| Login["/admin/login"]
  Middleware -->|JWT válido| AdminUI["Painel CMS (/admin, /certificates, /projects, /skills)"]

  Public --> CmsSvc["src/services/cmsDataService.ts"]
  CmsSvc -->|Conectado| Prisma["Prisma ORM -> PostgreSQL"]
  CmsSvc -->|Fallback Fail-Safe| StaticData["src/data/* (76 cursos, 4 projetos, 7 experiências)"]

  Public --> ContactAPI["POST /api/contact"]
  ContactAPI --> SecLib["rateLimit (SHA-256 + Redis) + bodyLimiter (10KB) + Zod"]
  SecLib --> ContactSvc["src/services/contactService.ts -> Resend API"]

  Login --> AuthAPI["/api/auth/google & /api/auth/callback/google"]
  AuthAPI --> GoogleOIDC["Google OAuth 2.0 / OIDC (PKCE S256 + JWKS)"]
  AdminUI --> AdminAPI["/api/admin/* (CRUD, sync, upload)"]
  AdminAPI --> MediaSvc["src/services/mediaStorageService.ts -> Vercel Blob / Local"]
  AdminAPI --> Prisma
```

---

## 3. Camadas e Responsabilidades

- **`src/app/`:** App Router com Server Components (SEO, `generateMetadata`, `generateStaticParams`, JSON-LD `@graph`) e Client Components interativos (`FormacaoClientView`, `ProjetosClientView`, `ContatoPage`, `Admin*ClientManager`).
- **`src/components/`:** Primitivos UI (`Button`, `Card`, `Badge`, `Modal`, `FeedbackStates`, `ThemeToggle`), layout (`Navbar`, `Footer`), animações (`Reveal`, `StaggerGroup`) e efeitos Canvas (`CyberMatrixBackground`).
- **`src/services/`:** `cmsDataService.ts` (CRUD, revalidação ISR, auto-seed idempotente, backup SHA-256), `contactService.ts` (Resend) e `mediaStorageService.ts` (Vercel Blob com verificação de leitura pós-gravação).
- **`prisma/schema.prisma`:** Modelos `Administrator`, `Certificate`, `Skill`, `CertificateSkill`, `Education`, `Project`, `MediaAsset` e `AuditLog`.
