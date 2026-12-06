# Auditoria e Instalação de Ferramentas — Fase 2

**Data:** 2026-12-05  
**Ambiente Base:** Windows 11, Node.js `v24.22.3`, npm `12.2.3`, Python `3.15.0`, Git `2.56.1.windows.1`.

---

## 1. Resumo das Ferramentas Auditadas

| Ferramenta / Skill | Versão | Origem | Licença | Compatibilidade | Status | Objetivo no Projeto |
|---|---|---|---|---|---|---|
| `frontend-design` | Local / Global | `anthropics/skills` (já presente em `Currículo/.agents/skills/frontend-design` e `~/.gemini/config/skills/frontend-design`) | Apache-2.0 / MIT | Alta (Next.js / React / Tailwind) | **Já disponível (sem reinstalação)** | Avaliar hierarquia visual, clareza, responsividade e acessibilidade sem redesenhar a aplicação. |
| `ui-ux-pro-max` | Global (`2026-02-27`) | `nextlevelbuilder/ui-ux-pro-max-skill` (já presente em `~/.gemini/config/skills/ui-ux-pro-max`) | MIT / Community | Alta | **Já disponível (sem reinstalação)** | Auditoria UI/UX, contraste WCAG, identificação de antipadrões e refinamento preservando cores oficiais. |
| `DESIGN.md` | Contrato v3.1.0 | `Currículo/frontend/DESIGN.md` (referências `awesome-design-md` / `getdesign.md`) | Projeto | 100% | **Atualizado** | Contrato visual oficial documentando tema escuro (`:root`), tema claro (`html.light`), tipografia, superfícies, responsividade e restrições de redesign. |
| `taste-skill` | N/A | `Leonxlnx/taste-skill` | — | Opcional | **Não instalada (Decisão registrada)** | Como o projeto já possui identidade visual aprovada e `DESIGN.md` + `impeccable` + `ui-ux-pro-max`, a instalação foi dispensada para evitar risco de alteração estrutural não autorizada. |
| `impeccable` | `3.9.1` | `pbakaus/impeccable` (já presente em `Currículo/.agents/skills/impeccable` e `.impeccable/config.json`) | MIT | Alta | **Já disponível (sem reinstalação)** | Executar revisão (`critique`, `audit`, `polish`, `harden`, `clarify`) na Fase 6 respeitando estritamente o `DESIGN.md`. |
| `emilkowalski/skills` | N/A | `emilkowalski/skills` | — | Opcional | **Não instalada externamente** | Revisão de microinterações, transições e `prefers-reduced-motion` será conduzida diretamente com base nas regras de `impeccable`, `ui-ux-pro-max` e `accessibility-review` já presentes, evitando animações desnecessárias ou downloads externos não auditados. |
| `@playwright/test` | `^1.65.2` | `microsoft/playwright` (npm registry) | Apache-2.0 | Alta (Next.js 16 + Chrome/Edge locais) | **Instalado em `devDependencies`** | Automação de navegador, screenshots em 5 resoluções nos 2 temas, testes E2E de navegação, formulários e CMS. |
| `@axe-core/playwright` | `^4.14.1` | `dequelabs/axe-core-npm` (npm registry) | MPL-2.0 | Alta (Playwright Test) | **Instalado em `devDependencies`** | Auditoria automatizada de acessibilidade WCAG 2.2 AA em rotas renderizadas (complementar à revisão manual). |

---

## 2. Alterações Realizadas nesta Etapa

1. **`Currículo/frontend/DESIGN.md`:** Atualizado para documentar integralmente:
   - Identidade visual oficial e restrições de redesign.
   - Tokens reais de `src/app/globals.css` para **Tema Escuro (`:root`)** e **Tema Claro (`html.light`)**.
   - Tipografia (`Inter` e `JetBrains Mono`), elevação em 3 níveis (`.surface-tier-1/2/3`), bordas, responsividade (`375px` a `1920px`), alvos de toque (`>= 44px`), foco, estados (`Loading`, `Error`, `Empty`), impressão e movimento (`prefers-reduced-motion`).
2. **`Currículo/frontend/package.json` & `package-lock.json`:** Adicionadas as dependências de desenvolvimento `@playwright/test` (`^1.65.2`) e `@axe-core/playwright` (`^4.14.1`).

---

## 3. Comandos Executados

```powershell
# Verificação de skills locais e Playwright prévio
Get-ChildItem "Currículo/.agents/skills" -Directory | Select-Object -ExpandProperty Name
npx --prefix "Currículo/frontend" --no-install playwright --version

# Verificação de navegadores locais disponíveis para o Playwright
Test-Path "C:\Program Files\Google\Chrome\Application\chrome.exe"
Test-Path "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"

# Instalação das dependências de E2E e acessibilidade
npm --prefix "Currículo/frontend" install -D @playwright/test @axe-core/playwright
```

---

## 4. Riscos e Observações

- **Navegadores do Playwright:** Como a rede local possui proxy/inspeção TLS que bloqueia downloads diretos com `SEC_E_UNTRUSTED_ROOT`, os testes Playwright na Fase 9 deverão utilizar preferencialmente os navegadores já instalados no sistema (`channel: 'chrome'` ou `channel: 'msedge'`), evitando falha no download da CDN do Playwright.
- **Vulnerabilidades de dependências:** `npm audit` reportou 12 vulnerabilidades no grafo de dependências (`8 moderate`, `3 high`, `1 critical`), que serão analisadas e tratadas na **Fase 8 (Segurança)**.
- **Limitação da automação:** `axe-core` e Playwright validam violações programáticas e visuais, mas não substituem auditoria completa de segurança nem revisão humana de leitura/teclado.
