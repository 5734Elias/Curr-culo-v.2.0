# Auditoria da Arquitetura — Fase 5

**Data:** 2026-12-05  
**Escopo:** `Currículo/frontend/src/`, `package.json` (raiz e frontend), `public/`.

---

## 1. Resumo Executivo

A arquitetura atual em **Next.js 16 (App Router) + React 19 + TypeScript (Strict) + Tailwind CSS v4 + Prisma** encontra-se bem estruturada, com separação clara entre camada de apresentação (`app/`, `components/`), contratos (`types/`, `schemas/`), serviços (`services/`), segurança (`lib/`, `lib/auth/`) e dados estáticos (`data/`).

**Resultado:** Nenhuma migração arquitetural foi necessária. Foram identificados pontos de atenção pontuais e oportunidades de melhoria incremental documentadas abaixo, sem introduzir regressões nos 15 scripts de teste existentes.

---

## 2. Achados da Auditoria

### 2.1 Tipagem Estática e Qualidade de Código
- **Tipagem `any`:** `0` ocorrências encontradas em `src/**/*.ts` e `src/**/*.tsx`.
- **Validação de Entrada:** Todas as entradas de formulário público e endpoints administrativos utilizam schemas `Zod` com `.safeParse()`.
- **Imports Circulares:** Nenhum ciclo crítico detectado; o grafo segue fluxo unidirecional (`app -> services -> lib/data -> schemas/types`).

### 2.2 Arquivos Extensos e Oportunidades de Modularização Futura
| Arquivo | Linhas | Diagnóstico | Recomendação |
|---|---|---|---|
| `src/services/cmsDataService.ts` | 1.610 | Concentra seed, backup, métricas e CRUD de 3 entidades (`Certificate`, `Skill`, `Project`). | Manter coeso nesta release para preservar compatibilidade com os testes; futuramente dividir em sub-módulos (`cmsCertificates`, `cmsSkills`, `cmsProjects`, `cmsSeed`). |
| `src/data/courses.ts` | 1.201 | Dataset estático factual dos 76 cursos (3.090,5h). | Manter como fonte única factual. |
| `ProjectsClientManager.tsx` | 823 | Listagem, filtros e formulário modal administrativo. | Futuramente extrair formulário modal para componente filho dedicado. |
| `CertificatesClientManager.tsx` | 759 | Listagem, filtros, upload e formulário modal. | Futuramente extrair formulário modal para componente filho dedicado. |
| `SkillsClientManager.tsx` | 618 | Listagem, filtros e formulário modal. | Futuramente extrair formulário modal para componente filho dedicado. |

### 2.3 Código Morto, Assets e Dependências
- **SVGs de template Next.js em `Currículo/frontend/public/`:** `file.svg`, `globe.svg`, `next.svg`, `vercel.svg` e `window.svg` não possuem referências em `src/` ou `scripts/`. Mantidos sem remoção destrutiva para evitar impacto inesperado; podem ser removidos em limpeza futura.
- **Dependências:**
  - `Currículo/frontend/package.json`: dependências principais utilizadas (`next`, `react`, `react-dom`, `@prisma/client`, `jose`, `zod`, `lucide-react`, `clsx`). Verificar `tailwind-merge` (sem importação direta detectada em `src/`).
  - `package.json` (raiz): lista `next`, `react` e `react-dom` embora a aplicação rode em `Currículo/frontend`.

### 2.4 Pontos de Atenção para Fases Seguintes
1. **Temas Claro/Escuro (Fase 7):** Diversos componentes (`Footer.tsx`, `Card.tsx`, `Badge.tsx`, `Button.tsx`, `FeedbackStates.tsx`, `SectionHeader.tsx`, `sobre/page.tsx`, `experiencia/page.tsx`, `curriculo/page.tsx`) utilizam cores hexadecimais fixas do tema escuro (`bg-[#0d1515]`, `text-[#dce4e4]`, `text-[#b9cacb]`), o que pode comprometer contraste e consistência no modo claro (`html.light`).
2. **Segurança (Fase 8):** `src/app/api/auth/session/route.ts` retorna `diagnostics` mesmo quando `authenticated: false`, além das 12 vulnerabilidades apontadas pelo `npm audit`.
3. **Domínio Canônico (Fase 10/14):** `DEFAULT_VERCEL_DOMAIN` em `siteConfig.ts` e `OFFICIAL_PRODUCTION_SITE_URL` em `lib/auth/config.ts` estão duplicados e apontam para `curriculo-v3-admin.vercel.app` em vez de `frontend-three-khaki-46.vercel.app`.
