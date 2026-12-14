# DESIGN.md — Contrato Visual Oficial do Portfólio

> **Regra de Preservação:** Este documento é o contrato visual oficial do Currículo Profissional de Elias Ribeiro dos Reis. Nenhuma ferramenta, skill ou refatoração deve alterar a identidade visual aprovada, substituir fotografias reais ou reestruturar a Home sem autorização explícita.

---

## 1. Filosofia Visual e Identidade Oficial

- **Conceito:** Engenharia de Software, Arquitetura de Sistemas, Nuvem, IA e Cibersegurança com estética técnica limpa, sobriedade executiva e alto contraste.
- **Composição Oficial da Home:**
  - Fotografia profissional real de Elias Ribeiro dos Reis em destaque à direita (`public/images/elias-hero-architecture.webp`).
  - Nome **Elias Ribeiro Dos Reis** em destaque e apresentação como **Analista de Sistemas & Arquiteto de Software**.
  - Navegação principal: **Início**, **Sobre**, **Projetos**, **Currículo**, **Contato** e **Trajetória**.
- **Restrições de Redesign:**
  - Proibido substituir a pessoa das fotografias ou gerar rostos sintéticos.
  - Proibido restaurar cartão técnico pequeno como Hero principal.
  - Proibido remover certificados, cursos, projetos ou experiências verificadas.

---

## 2. Paleta e Tokens Semânticos (`src/app/globals.css`)

### 2.1 Tema Escuro (Padrão `:root` — Cyber Graphite)
| Token CSS | Valor | Uso |
|---|---|---|
| `--background` | `#0d1515` | Fundo base da aplicação |
| `--foreground` / `--text-primary` | `#dce4e4` | Texto principal (contraste > 12:1) |
| `--text-muted` | `#b9cacb` | Texto secundário e metadados |
| `--surface-lowest` | `#080f10` | Fundo mais profundo |
| `--surface-low` | `#151d1e` | Superfície Nível 1 (informativa) |
| `--surface-container` | `#192122` | Superfície Nível 2 (destacada) |
| `--surface-high` | `#232b2c` | Superfície Nível 3 (interativa) |
| `--surface-highest` | `#2e3637` | Elevação máxima de superfície |
| `--primary` | `#00f2ff` | Ciano tecnológico (ações primárias e foco) |
| `--primary-light` | `#e1fdff` | Realce claro de ciano |
| `--primary-dark` | `#006a71` | Ciano escuro para contraste |
| `--secondary` | `#c0c1ff` | Índigo elétrico (destaques de IA) |
| `--secondary-container` | `#3131c0` | Container secundário |
| `--outline` | `#849495` | Bordas e divisores ativos |
| `--outline-variant` | `#3a494b` | Bordas sutis de containers |

### 2.2 Tema Claro (`html.light` — Slate Accessible)
| Token CSS | Valor | Uso |
|---|---|---|
| `--background` | `#f8fafc` | Fundo base claro |
| `--foreground` / `--text-primary` | `#0f172a` | Texto principal escuro (alto contraste) |
| `--text-muted` | `#475569` | Texto secundário e metadados |
| `--surface-lowest` | `#ffffff` | Fundo de cards e painéis elevados |
| `--surface-low` | `#f1f5f9` | Superfície Nível 1 |
| `--surface-container` | `#e2e8f0` | Superfície Nível 2 |
| `--surface-high` | `#cbd5e1` | Superfície Nível 3 |
| `--surface-highest` | `#94a3b8` | Bordas e controles ativos |
| `--primary` | `#007a87` | Ciano acessível para fundo claro |
| `--primary-light` | `#00a3b4` | Variante média de ciano |
| `--primary-dark` | `#004d55` | Ciano profundo para texto/ícones |
| `--secondary` | `#4338ca` | Índigo acessível para fundo claro |
| `--secondary-container` | `#312e81` | Container secundário |
| `--outline` | `#94a3b8` | Contornos visíveis |
| `--outline-variant` | `#cbd5e1` | Divisores e bordas sutis |


### 2.3 Tema Sépia (`html.sepia` / `data-theme="sepia"` — Warm Paper)
| Token CSS | Valor | Uso |
|---|---|---|
| `--background` | `#f4ecd8` | Fundo de papel bege |
| `--foreground` / `--text-primary` | `#433422` | Texto café escuro |
| `--text-muted` | `#63533e` | Texto secundário |
| `--surface-lowest` | `#fff9ed` | Cartões elevados |
| `--surface-low` | `#f1e7d2` | Cartões informativos |
| `--surface-container` | `#eae0c8` | Blocos e navegação |
| `--surface-high` | `#e2d3b5` | Superfícies interativas |
| `--surface-highest` | `#d6c3a0` | Elevação máxima |
| `--primary` | `#63501a` | Ações e links âmbar profundo |
| `--primary-fg` | `#fffaf0` | Texto em botão primário |
| `--secondary` | `#604562` | Acento ameixa escuro |
| `--outline` | `#766247` | Contornos nítidos |
| `--outline-variant` | `#c5b594` | Bordas de cartões |

**Seleção e persistência:** `ThemeToggle` alterna Escuro → Claro → Sépia → Escuro. A preferência fica no `localStorage.theme` com valores `dark`, `light`, `sepia`. O script inicial no layout aplica `data-theme` e a classe homônima ao elemento `html` antes de renderizar a página. Sem preferência, prevalece `prefers-color-scheme` (claro ou escuro). O novo tema não altera imagens ou geometria.

**QA obrigatório:** validar todos os três temas em todas as rotas, nas resoluções da matriz responsiva, incluindo chips, badges, campos, navegação e versão de impressão. Testes `axe-core` não substituem revisão visual.

---

## 3. Tipografia e Legibilidade

- **Sans-serif (`--font-sans`):** `Inter`, `system-ui`, `sans-serif` (interface, títulos e corpo).
- **Monospace (`--font-mono`):** `JetBrains Mono`, `monospace` (código, badges técnicas, métricas e datas).
- **Escala Base:** `16px` no `html`, `line-height: 1.6` no `body`.
- **Acessibilidade Tipográfica:**
  - Contraste mínimo **4.5:1** para texto normal e placeholders, e **3:1** para texto grande (WCAG 2.2 AA).
  - Evitar textos comprimidos em títulos (`letter-spacing >= -0.04em`).

---

## 4. Elevação, Superfícies e Bordas

- **Nível 1 (`.surface-tier-1`):**
  - Escuro: fundo `#12191b`, borda `rgba(58, 73, 75, 0.35)`.
  - Claro: fundo `#ffffff`, borda `rgba(203, 213, 225, 0.85)`, texto `#0f172a`.
- **Nível 2 (`.surface-tier-2` / `.glass-panel`):**
  - Escuro: fundo `#161f21`, borda `rgba(58, 73, 75, 0.45)`.
  - Claro: fundo `#f8fafc` / `#ffffff`, borda `rgba(203, 213, 225, 0.9)`, texto `#0f172a`.
- **Nível 3 (`.surface-tier-3`):**
  - Escuro: fundo `#1c2628`, borda `rgba(0, 242, 255, 0.45)`, sombra `0 8px 24px rgba(0, 0, 0, 0.25)`.
  - Claro: fundo `#ffffff`, borda `var(--primary)`, texto `#0f172a`.
- **Raio de Borda:** Cards e containers entre `8px` e `16px`; pílulas (`full`) reservadas para badges, tags e botões específicos.

---

## 5. Responsividade, Temas e Padrões de Interação

- **Breakpoints Auditados:** `375px` (mobile), `768px` (tablet), `1024px` (laptop), `1440px` (desktop), `1920px` (wide).
- **Alvos de Toque:** Mínimo `44px × 44px` em botões e links interativos mobile.
- **Persistência de Tema:** Alternância via `ThemeToggle` sem flash visual (FOUC), persistida durante navegação entre todas as rotas e após recarregamento.
- **Foco Visível e Teclado:** Skip link (`#main-content`) no topo do layout e anel de foco nítido (`focus-visible`) em todos os controles interativos.
- **Estados Obrigatórios:** `LoadingState`, `ErrorState` e `EmptyState` padronizados para carregamentos, falhas e listagens vazias.
- **Impressão (`/curriculo`):** Suporte a `window.print()` com `print:break-inside-avoid` e adaptação de contraste para papel.

---

## 6. Movimento e Animações

- **Micro-interações:** `120ms – 200ms` (`ease-out` / `cubic-bezier(0.16, 1, 0.3, 1)`), aplicadas apenas em propriedades GPU-friendly (`transform`, `opacity`, `border-color`).
- **Efeitos de Fundo:** Opacidade máxima controlada (`<= 0.14`), pausa automática em abas ocultas e limite de FPS (`30 FPS`).
- **Redução de Movimento (`prefers-reduced-motion: reduce`):** Obrigatório desativar/simplificar animações para estados estáticos imediatos.

---

## 7. Anti-Padrões Proibidos

- Templates SaaS genéricos ou gradientes roxos que descaracterizem a paleta grafite + ciano.
- Textos ou placeholders com contraste inferior a `4.5:1` em qualquer um dos temas.
- Cards aninhados ou glow exagerado em todos os elementos sem hierarquia.
- Conteúdo oculto permanentemente por animações que dependam de JS caso o movimento esteja desativado.
