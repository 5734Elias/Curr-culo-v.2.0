# Runbook de Publicação GitHub e Vercel — Fases 13B, 13C, 14 e 15

Use este guia em um ambiente autorizado com Git, acesso HTTPS/SSH ao GitHub (`5734Elias/Curr-culo-v.2.0.git`) e acesso à Vercel (`prj_EB1RhFGf1QZwosDLNm3tf076asfl`).

---

## 1. Fase 13B — Reconciliação com o GitHub

```bash
# 1. Clonar o repositório oficial (não usar git init)
git clone https://github.com/5734Elias/Curr-culo-v.2.0.git
cd Curr-culo-v.2.0

# 2. Verificar estado da main remota
git checkout main
git pull origin main
git log -n 5 --oneline

# 3. Criar branch de evolução a partir da main atual
git checkout -b feat/portfolio-v3-1-quality-documentation-2026-12-05
```

4. Descompactar `portfolio-v3.1.0-release-candidate-2026-12-05.zip` em uma pasta temporária e comparar os arquivos contra o repositório clonado (verificando se há commits recentes na `main` que devam ser preservados).
5. Copiar os arquivos atualizados do pacote para o repositório clonado (sem `node_modules`, `.next` ou `test-results`).
6. Verificar integridade usando `docs/reports/MANIFEST_SHA256_2026-12-05.txt`.
7. Inspecionar `git status` e `git diff` antes dos commits.
8. Criar commits organizados por responsabilidade no formato `tipo(escopo): descrição - AAAA-MM-DD HH:mm`:
   - `docs(project): atualizar documentacao tecnica e relatorios v3.1.0 - AAAA-MM-DD HH:mm`
   - `docs(code): documentar modulos, componentes e APIs em PT-BR - AAAA-MM-DD HH:mm`
   - `fix(theme): adaptar componentes e paginas para temas claro e escuro - AAAA-MM-DD HH:mm`
   - `fix(a11y): corrigir apontamentos WCAG 2.2 AA do axe-core - AAAA-MM-DD HH:mm`
   - `security(deps): atualizar Next.js para 16.5.0 e endurecer auth session - AAAA-MM-DD HH:mm`
   - `test(e2e): adicionar suite Playwright e axe-core e aprimorar CI - AAAA-MM-DD HH:mm`

---

## 2. Fase 13C — Validação Final e Pull Request

```bash
cd "Currículo/frontend"
npm ci
npm audit --omit=dev --audit-level=critical
npm run lint
npm run typecheck
npm run test
npm run build
npx playwright install chromium --with-deps
npx playwright test
```

- Fazer `git push -u origin feat/portfolio-v3-1-quality-documentation-2026-12-05`.
- Abrir Pull Request para `main` no GitHub e confirmar todos os checks do GitHub Actions verdes.

---

## 3. Fase 14 — Publicação na Vercel (`prj_EB1RhFGf1QZwosDLNm3tf076asfl`)

1. Confirmar no painel da Vercel que o projeto **`frontend`** (`prj_EB1RhFGf1QZwosDLNm3tf076asfl`) está vinculado a `5734Elias/Curr-culo-v.2.0` com branch de produção `main`.
2. Abrir o **Preview Deployment** gerado para o PR e validar:
   - Todas as rotas (`/`, `/sobre`, `/experiencia`, `/projetos`, `/competencias`, `/formacao`, `/curriculo`, `/contato`) nos modos **claro** e **escuro**.
   - Redirecionamento e login em `/admin/login` (Google OIDC).
   - Responsividade mobile/desktop e ausência de erros nos logs da Vercel.
3. Realizar o **merge** do PR na `main` (sem force push).
4. Acompanhar o **Production Deployment** e confirmar o SHA publicado em `https://frontend-three-khaki-46.vercel.app/`.

---

## 4. Fase 15 — Registro Pós-Publicação

Atualizar `docs/reports/FINAL_TECHNICAL_AUDIT_2026-12-05.md` com:
- SHA do commit publicado na `main`.
- URL do Pull Request aprovado.
- ID/URL do deployment de produção na Vercel.
- Confirmação dos smoke tests em produção.
