/**
 * Endpoint de inicialização do fluxo OAuth 2.0 / OpenID Connect com o Google (`GET /api/auth/google`).
 *
 * Aplica rate limiting, valida configuração de ambiente e gera tokens `state` (anti-CSRF)
 * e PKCE S256 em cookies temporários `HttpOnly` antes de redirecionar para o provedor Google.
 */
import { NextRequest, NextResponse } from 'next/server';
import {
  getAuthConfig,
  OAUTH_STATE_COOKIE_NAME,
  OAUTH_PKCE_COOKIE_NAME,
} from '@/lib/auth/config';
import { buildGoogleAuthUrl, generatePkcePair } from '@/lib/auth/googleOidc';
import { extractClientIp, hashIpForPrivacy, checkAuthRateLimit } from '@/lib/rateLimit';

/** Inicia o handshake de autenticação administrativa com o Google. */
export async function GET(req: NextRequest) {
  // 1. Rate limiting no fluxo de autenticação
  const clientIp = extractClientIp(req.headers);
  const clientIpHash = hashIpForPrivacy(clientIp || '127.0.0.1');
  const rateLimit = await checkAuthRateLimit(clientIpHash);

  if (!rateLimit.allowed) {
    console.warn('[SECURITY] Rate limit atingido no início do fluxo Google OAuth.');
    return NextResponse.redirect(new URL('/admin/login?error=RateLimitExceeded', req.url));
  }

  const config = getAuthConfig();

  // 2. Validação separada da URL de callback OAuth
  if (!config.isCallbackValid) {
    console.warn('[AUTH] URL de callback OAuth inválida na configuração.');
    const errorUrl = new URL('/admin/login?error=InvalidCallback', req.url);
    return NextResponse.redirect(errorUrl);
  }

  // 3. Validação separada das credenciais OAuth e segredo de sessão (independente do banco PostgreSQL)
  if (!config.isOAuthConfigured || !config.isAuthSecretValid) {
    console.warn('[AUTH] Tentativa de login Google com variáveis OAuth/AUTH_SECRET pendentes.');
    const errorUrl = new URL(
      '/admin/login?error=ConfigurationError&reason=OAuthNotConfigured',
      req.url
    );
    return NextResponse.redirect(errorUrl);
  }

  // 4. Em produção, exige que GOOGLE_ADMIN_SUB esteja previamente configurado (Zero Trust)
  if (process.env.NODE_ENV === 'production' && !config.isSubConfigured) {
    console.warn('[SECURITY] Tentativa de login em produção sem GOOGLE_ADMIN_SUB configurado.');
    const errorUrl = new URL('/admin/login?error=SubNotConfigured', req.url);
    return NextResponse.redirect(errorUrl);
  }

  // 5. Gera estado criptográfico aleatório (CSRF) e par PKCE (S256)
  const stateBytes = new Uint8Array(24);
  crypto.getRandomValues(stateBytes);
  const state = Buffer.from(stateBytes).toString('base64url');
  const { codeVerifier, codeChallenge } = generatePkcePair();

  try {
    const authUrl = buildGoogleAuthUrl(state, codeChallenge);
    const response = NextResponse.redirect(authUrl);
    const isProd = process.env.NODE_ENV === 'production';

    // Grava o cookie temporário de validação de estado (10 minutos)
    response.cookies.set(OAUTH_STATE_COOKIE_NAME, state, {
      httpOnly: true,
      secure: isProd,
      sameSite: 'lax',
      path: '/',
      maxAge: 600,
    });

    // Grava o cookie temporário do verificador PKCE (10 minutos)
    response.cookies.set(OAUTH_PKCE_COOKIE_NAME, codeVerifier, {
      httpOnly: true,
      secure: isProd,
      sameSite: 'lax',
      path: '/',
      maxAge: 600,
    });

    return response;
  } catch {
    console.error('[AUTH_ERROR] Erro ao construir URL de autenticação Google.');
    return NextResponse.redirect(new URL('/admin/login?error=AuthenticationFailed', req.url));
  }
}
