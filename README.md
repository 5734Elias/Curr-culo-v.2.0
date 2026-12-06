# Portfólio Profissional v3.1 — Elias Ribeiro dos Reis

> **Plataforma de Engenharia de Software, Arquitetura de Sistemas, Nuvem, Inteligência Artificial & Cibersegurança.**

[![CI - Portfólio Profissional](https://github.com/5734Elias/Curr-culo-v.2.0/actions/workflows/ci.yml/badge.svg)](https://github.com/5734Elias/Curr-culo-v.2.0/actions/workflows/ci.yml)
[![Next.js 16](https://img.shields.io/badge/Next.js-16.4-black?logo=next.js)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19.2-blue?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-4.x-38bdf8?logo=tailwindcss)](https://tailwindcss.com/)
[![WCAG 2.2 Aligned](https://img.shields.io/badge/Accessibility-WCAG%202.2%20Aligned-blue)](#acessibilidade)

---

## 📌 Visão Geral

Aplicação web de portfólio e currículo profissional de **Elias Ribeiro dos Reis** (Analista de Sistemas & Arquiteto de Software), combinando páginas públicas otimizadas (SSG/ISR), painel administrativo CMS protegido por Google OAuth 2.0 / OIDC (PKCE + `sub` imutável), persistência em PostgreSQL via Prisma e validação rigorosa de dados e segurança.

### 🌟 Destaques Técnicos
- **Identidade Visual Oficial & Temas:** Modo escuro padrão (`#0d1515` grafite + `#00f2ff` ciano) e modo claro acessível (`html.light`), com prevenção de FOUC e contrato visual em [DESIGN.md](Curr%C3%ADculo/frontend/DESIGN.md).
- **CMS Administrativo Seguro:** Gestão de certificados, competências e projetos em `/admin` com autenticação Google OIDC, PKCE S256, JWT (`jose`), trilha `AuditLog` e upload de mídia validado por Magic Bytes.
- **Resiliência Fail-Safe:** Camada `cmsDataService` com fallback determinístico para dados estáticos auditados (`76` cursos / `3.090,5h`, `4` projetos, `7` experiências) caso o banco não esteja disponível.
- **Segurança & LGPD:** Headers HTTP estritos (CSP, HSTS, X-Frame-Options DENY, COOP/CORP), rate limiting com anonimização de IP via SHA-256 + salt, honeypot e limite de corpo de requisição (10KB).
- **SEO & Acessibilidade (WCAG 2.2 AA):** JSON-LD `@graph`, sitemap canônico, `robots.txt`, `prefers-reduced-motion`, foco visível, skip link e alvos de toque `>= 44px`.

---

## 🛠️ Stack Tecnológica

| Camada | Tecnologias |
|---|---|
| **Framework & UI** | Next.js 16.4.3 (App Router), React 19.2.8, TypeScript 5 (Strict) |
| **Estilização** | Tailwind CSS v4 (`@theme inline`), Lucide React |
| **Banco & ORM** | PostgreSQL, Prisma ORM 6.19.3 |
| **Autenticação & Segurança** | Google OAuth 2.0 / OIDC (PKCE S256), `jose` (JWT HS256/JWKS), Zod 4.6.6 |
| **Armazenamento & Mensageria** | Vercel Blob (com fallback local em dev), Resend API / `mailto:` |
| **Qualidade & Testes** | ESLint 9, TypeScript, `tsx` (15 suítes), Playwright + axe-core |
| **CI/CD & Hospedagem** | GitHub Actions, Vercel (`frontend` / `prj_EB1RhFGf1QZwosDLNm3tf076asfl`) |

---

## 📂 Estrutura de Diretórios

```text
Curr-culo-v.3.2.0-main/
├── .github/workflows/ci.yml      # Pipeline de CI (lint, typecheck, test, build)
├── docs/                         # Documentação técnica, inventário, ADRs e segurança
│   ├── ARCHITECTURE.md           # Arquitetura e diagramas Mermaid
│   ├── DEPLOYMENT.md             # Guia de publicação Vercel e variáveis
│   ├── SECURITY.md               # Políticas de segurança, OIDC e LGPD
│   ├── TESTING.md                # Estratégia de testes (15 suítes + E2E)
│   ├── CHANGELOG.md              # Histórico de versões
│   ├── architecture/             # Inventário completo (FILE_INVENTORY.md)
│   ├── tools/                    # Auditoria de ferramentas (TOOLS_AUDIT.md)
│   └── security/                 # Relatórios de segurança e threat model
├── Currículo/
│   ├── .agents/                  # Skills e agentes locais
│   └── frontend/                 # Aplicação Next.js principal
│       ├── prisma/               # Schema relacional e migrations PostgreSQL
│       ├── public/images/        # Fotografias profissionais oficiais
│       ├── scripts/              # 15 suítes automatizadas + seed e auth helpers
│       └── src/
│           ├── app/              # Rotas públicas, /admin e APIs (/api/*)
│           ├── components/       # UI, layout, motion e effects
│           ├── data/             # Fonte única factual (profile, courses, projects, experiences)
│           ├── lib/              # Prisma, rateLimit, bodyLimiter, dateUtils, siteConfig, auth/
│           ├── schemas/          # Validação Zod (content.ts e cms.ts)
│           ├── services/         # cmsDataService, contactService, mediaStorageService
│           └── types/            # Contratos TypeScript
├── CONTRIBUTING.md               # Regras de contribuição e padrão de commits
├── package.json                  # Scripts delegados na raiz
└── vercel.json                   # Configuração de build para Vercel
```

---

## 🚀 Requisitos e Execução Local

### Pré-requisitos
- **Node.js:** `20.x` ou superior (testado em `v24.22.3`)
- **npm:** `10.x` ou superior

### Instalação e Execução
```bash
# Instalar dependências (na pasta da aplicação)
npm --prefix "Currículo/frontend" ci

# Configurar variáveis locais a partir do template (sem versionar segredos)
cp "Currículo/frontend/.env.example" "Currículo/frontend/.env.local"

# Rodar servidor de desenvolvimento
npm --prefix "Currículo/frontend" run dev
```
Acesse `http://localhost:3000`.

### Comandos de Qualidade e Build
```bash
npm --prefix "Currículo/frontend" run lint
npm --prefix "Currículo/frontend" run typecheck
npm --prefix "Currículo/frontend" run test
npm --prefix "Currículo/frontend" run build
```

---

## 🔐 Variáveis de Ambiente (Somente Nomes)

Consulte `Currículo/frontend/.env.example` para detalhes de configuração:
- **Site & Contato:** `NEXT_PUBLIC_SITE_URL`, `VERCEL_PROJECT_PRODUCTION_URL`, `NEXT_PUBLIC_CONTACT_API_ENABLED`, `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_DESTINATION_EMAIL`, `MOCK_EMAIL_SERVICE`
- **Banco & Storage:** `DATABASE_URL`, `BLOB_READ_WRITE_TOKEN`
- **Autenticação Admin (Google OIDC):** `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_ADMIN_EMAIL`, `GOOGLE_ADMIN_SUB`, `AUTH_SECRET`, `NEXTAUTH_URL`
- **Rate Limiting & Privacidade:** `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, `KV_REST_API_URL`, `KV_REST_API_TOKEN`, `RATE_LIMIT_SALT`, `RATE_LIMIT_ALLOW_DEGRADED_FALLBACK`

---

## 🔗 Integração GitHub & Vercel

- **Repositório GitHub:** `https://github.com/5734Elias/Curr-culo-v.2.0.git` (branch `main`)
- **Projeto Vercel:** `frontend` (`prj_EB1RhFGf1QZwosDLNm3tf076asfl`)
- **Produção:** `https://frontend-three-khaki-46.vercel.app/`

---

## 🤝 Contribuição e Licença

Consulte [CONTRIBUTING.md](CONTRIBUTING.md) para padrões de commit, fluxo de branches e checklists de validação.  
Distribuído sob licença MIT. Autor: [Elias Ribeiro dos Reis](https://www.linkedin.com/in/elias-ribeiro-dos-reis-3b289a43).
