# Política de Segurança — Portfólio Profissional

## Controles Implementados
- Autenticação administrativa via Google OAuth 2.0 / OpenID Connect (PKCE S256 + validação de `sub` imutável).
- Sessões protegidas com JWT (`jose`) e validação de payloads com `zod`.
- Headers HTTP de segurança (CSP, HSTS, `X-Frame-Options: DENY`, COOP/CORP), rate limiting com anonimização de IP (SHA-256 + salt) e limite de corpo de requisição (10 KB).
- Auditoria de dependências (`npm audit --omit=dev --audit-level=critical`) no pipeline de CI.

A documentação completa de segurança, threat model e conformidade LGPD está em [docs/SECURITY.md](docs/SECURITY.md).

## Como Reportar Vulnerabilidades
Caso identifique qualquer vulnerabilidade de segurança ou exposição indevida de dados:
- **Não** abra uma issue pública expondo detalhes exploráveis ou credenciais.
- Entre em contato de forma responsável pelos canais profissionais listados no [perfil GitHub](https://github.com/5734Elias) ou no [LinkedIn](https://www.linkedin.com/in/elias-ribeiro-dos-reis-3b289a43).
