<p align="right">
  <strong>Português</strong> | <a href="README.en.md">English</a>
</p>

# Portfólio Profissional v3.1 — Elias Ribeiro dos Reis

> **Plataforma de Engenharia de Software, Arquitetura de Sistemas, Nuvem, Inteligência Artificial & Cibersegurança.**

[![CI - Portfólio Profissional](https://github.com/5734Elias/Curr-culo-v.2.0/actions/workflows/ci.yml/badge.svg)](https://github.com/5734Elias/Curr-culo-v.2.0/actions/workflows/ci.yml)
[![Next.js 16.5](https://img.shields.io/badge/Next.js-16.5.0-0D1515?logo=next.js)](https://nextjs.org/)
[![React 19.2](https://img.shields.io/badge/React-19.2.8-0D1515?logo=react)](https://react.dev/)
[![TypeScript 5](https://img.shields.io/badge/TypeScript-5.x-0D1515?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS 4](https://img.shields.io/badge/TailwindCSS-4.x-0D1515?logo=tailwindcss)](https://tailwindcss.com/)
[![WCAG 2.2 Aligned](https://img.shields.io/badge/Accessibility-WCAG%202.2%20Aligned-0D1515)](#qualidade-testes-e-acessibilidade)

**Demonstração oficial em produção:** https://frontend-three-khaki-46.vercel.app/

---

## Visão Geral e Problema Resolvido

Aplicação web Full Stack de portfólio e currículo profissional de **Elias Ribeiro dos Reis** (Analista de Sistemas & Full Stack Developer), projetada para centralizar experiência, estudos de caso de engenharia e comprovantes de formação com alta performance, acessibilidade e segurança.

Combina páginas públicas otimizadas (App Router / SSG / ISR), painel administrativo CMS protegido por **Google OAuth 2.0 / OIDC (PKCE S256 + `sub` imutável)**, persistência em **PostgreSQL via Prisma ORM**, validação estrita com **Zod** e camada fail-safe para continuidade operacional.

---

## Status das Funcionalidades

### Implementado
- **Identidade Visual & Temas:** modo escuro padrão (`#0D1515` grafite + `#00F2FF` ciano) e modo claro acessível (`html.light`), com prevenção de FOUC e contrato visual em [DESIGN.md](Curr%C3%ADculo/frontend/DESIGN.md).
- **CMS Administrativo Seguro (`/admin`):** gestão de certificados, competências e projetos com Google OIDC, PKCE S256, JWT (`jose`), trilha `AuditLog` e validação de mídia por Magic Bytes.
- **Resiliência Fail-Safe:** `cmsDataService` com fallback determinístico para os dados estáticos em `src/data/` caso o banco PostgreSQL não esteja acessível.
- **Segurança & LGPD:** headers HTTP estritos (CSP, HSTS, `X-Frame-Options: DENY`, COOP/CORP), rate limiting com anonimização de IP (SHA-256 + salt), honeypot e limite de corpo de requisição (10 KB).
- **SEO & Acessibilidade (Alinhamento WCAG 2.2 AA):** JSON-LD `@graph`, `sitemap.ts`, `robots.ts`, suporte a `prefers-reduced-motion`, foco visível, skip link e testes automatizados com `@axe-core/playwright`.
- **Pipeline de CI (`.github/workflows/ci.yml`):** `npm ci`, `npm audit --omit=dev --audit-level=critical`, `lint`, `typecheck`, `test`, `build` e E2E Playwright + WCAG 2.2 AA (5 cenários em `e2e/portfolio.spec.ts`).

### Planejado / Melhorias Futuras
- Migração opcional para domínio personalizado com ativação da API de contato via Resend.
- Higienização de diretórios auxiliares de agentes (`Currículo/.agents/`) fora do repositório público, mediante aprovação específica.
- Substituição de e-mails de exemplo em `.env.example` por placeholders genéricos.

---

## Stack Tecnológica Comprovada

| Camada | Tecnologias (versões em `package.json`) |
| :--- | :--- |
| **Framework & UI** | Next.js `16.5.0` (App Router), React `19.2.8`, TypeScript `5` (Strict) |
| **Estilização** | Tailwind CSS `v4` (`@tailwindcss/postcss`), Lucide React `1.31.0` |
| **Banco & ORM** | PostgreSQL, Prisma ORM `6.19.3` (`Currículo/frontend/prisma/schema.prisma`) |
| **Autenticação & Validação** | Google OAuth 2.0 / OIDC (PKCE S256), `jose` `6.2.15`, `zod` `4.6.6` |
| **Armazenamento & Contato** | Vercel Blob (com fallback local em dev), Resend API / `mailto:` |
| **Qualidade & Testes** | ESLint, TypeScript, `tsx`, `@playwright/test`, `@axe-core/playwright` |
| **CI/CD & Hospedagem** | GitHub Actions (`.github/workflows/ci.yml`), Vercel (`vercel.json`) |

---

## Documentação Técnica

- [Arquitetura e Diagramas](docs/ARCHITECTURE.md)
- [Segurança, OIDC e LGPD](docs/SECURITY.md) (e política raiz em [SECURITY.md](SECURITY.md))
- [Estratégia de Testes](docs/TESTING.md)
- [Guia de Deploy na Vercel](docs/DEPLOYMENT.md)
- [Histórico de Versões](docs/CHANGELOG.md)
- [Guia de Contribuição](CONTRIBUTING.md)

---

## Execução Local

### Pré-requisitos
- **Node.js:** `20.x` ou superior
- **npm:** `10.x` ou superior

### Instalação e Execução
```bash
# Instalar dependências (na pasta da aplicação)
npm --prefix "Currículo/frontend" ci

# Configurar variáveis locais a partir do template (nunca versionar segredos)
cp "Currículo/frontend/.env.example" "Currículo/frontend/.env.local"

# Rodar servidor de desenvolvimento
npm --prefix "Currículo/frontend" run dev
```
Acesse `http://localhost:3000`.

### Qualidade, Testes e Acessibilidade
```bash
npm --prefix "Currículo/frontend" run lint
npm --prefix "Currículo/frontend" run typecheck
npm --prefix "Currículo/frontend" run test
npm --prefix "Currículo/frontend" run build
```

---

## Variáveis de Ambiente (Somente Nomes)

Consulte `Currículo/frontend/.env.example`:
- **Site & Contato:** `NEXT_PUBLIC_SITE_URL`, `VERCEL_PROJECT_PRODUCTION_URL`, `NEXT_PUBLIC_CONTACT_API_ENABLED`, `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_DESTINATION_EMAIL`, `MOCK_EMAIL_SERVICE`
- **Banco & Storage:** `DATABASE_URL`, `BLOB_READ_WRITE_TOKEN`
- **Autenticação Admin (Google OIDC):** `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_ADMIN_EMAIL`, `GOOGLE_ADMIN_SUB`, `AUTH_SECRET`, `NEXTAUTH_URL`
- **Rate Limiting & Privacidade:** `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, `KV_REST_API_URL`, `KV_REST_API_TOKEN`, `RATE_LIMIT_SALT`, `RATE_LIMIT_ALLOW_DEGRADED_FALLBACK`

---

## Limitações Conhecidas

- O envio de formulário via API Resend permanece desativado por padrão (`NEXT_PUBLIC_CONTACT_API_ENABLED="false"`) enquanto a aplicação utiliza o domínio `.vercel.app`, operando via `mailto:`.
- O painel `/admin` depende de credenciais válidas de Google OIDC e instância PostgreSQL configuradas no ambiente de produção; sem banco configurado, a área pública utiliza fallback estático automaticamente.

---

## Autor

**Elias Ribeiro dos Reis** — [GitHub](https://github.com/5734Elias) · [LinkedIn](https://www.linkedin.com/in/elias-ribeiro-dos-reis-3b289a43) · [Portfólio](https://frontend-three-khaki-46.vercel.app/)
