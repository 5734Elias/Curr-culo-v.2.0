# Guia de Publicação & Operação — Vercel & CI/CD

---

## 1. Projeto Oficial na Vercel

- **Projeto:** `frontend` (`prj_EB1RhFGf1QZwosDLNm3tf076asfl`)
- **Domínio de Produção:** `https://frontend-three-khaki-46.vercel.app/`
- **Repositório GitHub:** `https://github.com/5734Elias/Curr-culo-v.2.0.git`
- **Branch de Produção:** `main`
- **Configuração de Build (`vercel.json`):**
  - `framework`: `nextjs`
  - `installCommand`: `npm --prefix "Currículo/frontend" ci && ln -sfn "Currículo/frontend/node_modules" node_modules`
  - `buildCommand`: `npm --prefix "Currículo/frontend" run build`
  - `outputDirectory`: `Currículo/frontend/.next`

---

## 2. Variáveis de Ambiente Necessárias (Somente Nomes)

Configurar em **Vercel > Project Settings > Environment Variables** (*Production* e *Preview*):
- **Site & Contato:** `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_CONTACT_API_ENABLED`, `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_DESTINATION_EMAIL`
- **Banco & Storage:** `DATABASE_URL`, `BLOB_READ_WRITE_TOKEN`
- **Autenticação Admin:** `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_ADMIN_EMAIL`, `GOOGLE_ADMIN_SUB`, `AUTH_SECRET`, `NEXTAUTH_URL`
- **Rate Limiting:** `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, `RATE_LIMIT_SALT`

---

## 3. Fluxo de CI/CD, Preview e Produção

1. Desenvolver em branch específica (ex.: `feat/portfolio-v3-1-quality-documentation-2026-12-05`).
2. O GitHub Actions (`.github/workflows/ci.yml`) executa `npm ci`, `lint`, `typecheck`, `test` e `build` em `Currículo/frontend`.
3. A Vercel gera um **Preview Deployment** automático para a branch/PR.
4. Validar temas claro/escuro, navegação, CMS e autenticação no Preview.
5. Efetuar merge na `main` para disparar o **Production Deployment** em `https://frontend-three-khaki-46.vercel.app/`.

---

## 4. Validação Pós-Deploy e Rollback

- **Pós-Deploy:** Confirmar commit SHA publicado na Vercel, testar rotas públicas (`/`, `/sobre`, `/projetos`, `/formacao`, `/curriculo`, `/contato`, `/experiencia`, `/competencias`), verificar `/admin/login`, checar `robots.txt`/`sitemap.xml` e inspecionar logs.
- **Rollback Seguro:** Em caso de regressão em produção, acessar **Vercel > Deployments**, selecionar o último deployment estável aprovado e acionar **Promote to Production** (ou reverter o commit via `git revert` na `main`).
