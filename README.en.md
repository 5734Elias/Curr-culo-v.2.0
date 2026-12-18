<p align="right">
  <a href="README.md">Português</a> | <strong>English</strong>
</p>

# Professional Portfolio v3.1 — Elias Ribeiro dos Reis

> **Full Stack Software Engineering, Systems Architecture, Cloud, Generative AI & Cybersecurity Platform.**

[![CI - Portfólio Profissional](https://github.com/5734Elias/Curr-culo-v.2.0/actions/workflows/ci.yml/badge.svg)](https://github.com/5734Elias/Curr-culo-v.2.0/actions/workflows/ci.yml)
[![Next.js 16.5](https://img.shields.io/badge/Next.js-16.5.0-0D1515?logo=next.js)](https://nextjs.org/)
[![React 19.2](https://img.shields.io/badge/React-19.2.8-0D1515?logo=react)](https://react.dev/)
[![TypeScript 5](https://img.shields.io/badge/TypeScript-5.x-0D1515?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS 4](https://img.shields.io/badge/TailwindCSS-4.x-0D1515?logo=tailwindcss)](https://tailwindcss.com/)
[![WCAG 2.2 Aligned](https://img.shields.io/badge/Accessibility-WCAG%202.2%20Aligned-0D1515)](#quality-testing--accessibility)

**Live Production Deployment:** https://frontend-three-khaki-46.vercel.app/

---

## Overview

Full Stack portfolio and engineering showcase of **Elias Ribeiro dos Reis** (Systems Analyst & Full Stack Developer), uniting optimized public pages (Next.js App Router), an administrative CMS protected by **Google OAuth 2.0 / OIDC (PKCE S256 + immutable `sub`)**, **PostgreSQL persistence via Prisma ORM**, **Zod** schema validation, and deterministic fail-safe fallbacks.

---

## Feature Status

### Implemented
- **Visual Identity & Themes:** dark mode default (`#0D1515` graphite + `#00F2FF` cyan) and accessible light mode (`html.light`) with FOUC prevention and design contract in [DESIGN.md](Curr%C3%ADculo/frontend/DESIGN.md).
- **Secure Admin CMS (`/admin`):** management of certificates, skills, and case studies using Google OIDC, PKCE S256, `jose` JWT, `AuditLog` trail, and Magic Bytes media validation.
- **Fail-Safe Resilience:** `cmsDataService` falls back deterministically to static datasets in `src/data/` if PostgreSQL is unreachable.
- **Application Security & Privacy (LGPD):** strict HTTP security headers (CSP, HSTS, `X-Frame-Options: DENY`, COOP/CORP), IP-anonymized rate limiting (SHA-256 + salt), honeypot, and 10 KB request body cap.
- **SEO & Accessibility (WCAG 2.2 AA Aligned):** JSON-LD `@graph`, `sitemap.ts`, `robots.ts`, `prefers-reduced-motion`, visible focus, skip links, and automated `@axe-core/playwright` checks.
- **CI Pipeline (`.github/workflows/ci.yml`):** `npm ci`, `npm audit --omit=dev --audit-level=critical`, `lint`, `typecheck`, `test`, `build`, and 5 Playwright + WCAG 2.2 AA E2E tests (`e2e/portfolio.spec.ts`).

### Planned
- Optional custom domain migration with Resend API contact delivery enabled.
- Cleanup of auxiliary local AI agent directories (`Currículo/.agents/`) pending owner approval.
- Replacement of example emails in `.env.example` with generic placeholders.

---

## Verified Tech Stack

| Layer | Technologies (`package.json`) |
| :--- | :--- |
| **Framework & UI** | Next.js `16.5.0` (App Router), React `19.2.8`, TypeScript `5` (Strict) |
| **Styling** | Tailwind CSS `v4` (`@tailwindcss/postcss`), Lucide React `1.31.0` |
| **Database & ORM** | PostgreSQL, Prisma ORM `6.19.3` (`Currículo/frontend/prisma/schema.prisma`) |
| **Auth & Validation** | Google OAuth 2.0 / OIDC (PKCE S256), `jose` `6.2.15`, `zod` `4.6.6` |
| **Storage & Contact** | Vercel Blob (local fallback in dev), Resend API / `mailto:` |
| **Quality & Testing** | ESLint, TypeScript, `tsx`, `@playwright/test`, `@axe-core/playwright` |
| **CI/CD & Hosting** | GitHub Actions (`.github/workflows/ci.yml`), Vercel (`vercel.json`) |

---

## Local Setup

```bash
npm --prefix "Currículo/frontend" ci
cp "Currículo/frontend/.env.example" "Currículo/frontend/.env.local"
npm --prefix "Currículo/frontend" run dev
```

### Quality, Testing & Accessibility
```bash
npm --prefix "Currículo/frontend" run lint
npm --prefix "Currículo/frontend" run typecheck
npm --prefix "Currículo/frontend" run test
npm --prefix "Currículo/frontend" run build
```

---

## Technical Documentation

- [Architecture & Diagrams](docs/ARCHITECTURE.md) · [Security Policy](SECURITY.md) · [Security & LGPD Details](docs/SECURITY.md) · [Testing Strategy](docs/TESTING.md) · [Deployment Guide](docs/DEPLOYMENT.md) · [Changelog](docs/CHANGELOG.md)

## Known Limitations

- Resend API contact delivery is disabled by default (`NEXT_PUBLIC_CONTACT_API_ENABLED="false"`) on `.vercel.app`, using `mailto:`.
- `/admin` requires configured Google OIDC credentials and PostgreSQL; public pages gracefully serve static fallback data if no database is attached.

## Author

**Elias Ribeiro dos Reis** — [GitHub](https://github.com/5734Elias) · [LinkedIn](https://www.linkedin.com/in/elias-ribeiro-dos-reis-3b289a43) · [Portfolio](https://frontend-three-khaki-46.vercel.app/)
