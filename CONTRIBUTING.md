# Guia de Contribuição — Portfólio Profissional

Obrigado pelo interesse em manter a qualidade, segurança e consistência do projeto.

---

## 1. Fluxo de Trabalho e Branches

- **Branch principal:** `main` (protegida; nunca fazer `force push` ou sobrescrever histórico).
- **Branches de evolução:** utilize prefixos descritivos (ex.: `feat/portfolio-v3-1-quality-documentation-2026-12-05`).
- **Pull Requests:** todo código deve passar por `lint`, `typecheck`, `test` e `build` antes do merge.

---

## 2. Padrão de Commits

Utilize commits atômicos separados por responsabilidade (documentação, ferramentas, refatoração, UI/UX, acessibilidade, segurança, testes):

```text
tipo(escopo): descrição - AAAA-MM-DD HH:mm
```

Exemplos:
- `docs(code): documentar componentes e servicos - 2026-12-05 18:50`
- `fix(theme): corrigir contraste no modo claro - 2026-12-05 19:10`
- `test(e2e): adicionar matriz responsiva playwright - 2026-12-05 19:30`

---

## 3. Regras de Código e Documentação

- **Comentários e JSDoc/TSDoc:** escritos em **português do Brasil**, explicando responsabilidades, parâmetros, retornos, regras de negócio e decisões de segurança.
- **Identidade Visual:** respeitar integralmente [DESIGN.md](Curr%C3%ADculo/frontend/DESIGN.md) e preservar fotografias e dados profissionais verificados.
- **Segurança:** nunca incluir segredos, tokens, senhas ou chaves no código ou em logs.

---

## 4. Validação Obrigatória Antes de Abrir PR

Execute todos os comandos em `Currículo/frontend`:

```bash
npm --prefix "Currículo/frontend" run lint
npm --prefix "Currículo/frontend" run typecheck
npm --prefix "Currículo/frontend" run test
npm --prefix "Currículo/frontend" run build
```
