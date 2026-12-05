/**
 * Endpoint de consulta da sessão administrativa atual (`GET /api/auth/session`).
 * Retorna estado de autenticação e diagnóstico não sensível dos subsistemas.
 */
import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth/serverAuth';
import { getEnvironmentDiagnostics } from '@/lib/auth/config';

/** Verifica a validade da sessão atual e retorna metadados do administrador autenticado. */
export async function GET(req: NextRequest) {
  try {
    const session = await getAdminSession(req);
    if (!session) {
      return NextResponse.json(
        { authenticated: false },
        {
          headers: {
            'Cache-Control': 'no-store',
          },
        }
      );
    }

    const diagnostics = getEnvironmentDiagnostics();

    return NextResponse.json({
      authenticated: true,
      user: {
        email: session.email,
        name: session.name,
        avatarUrl: session.avatarUrl,
        role: session.role,
      },
      diagnostics: {
        subsystems: diagnostics.subsystems,
        authDiagnostic: diagnostics.authDiagnostic,
        variables: diagnostics.variables,
      },
    });
  } catch (err) {
    console.error('[AUTH_SESSION] Erro ao obter sessão administrativa:', err);
    return NextResponse.json(
      { authenticated: false },
      { status: 500 }
    );
  }
}
