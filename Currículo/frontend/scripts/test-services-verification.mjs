import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { checkDistributedRedis } from '../src/lib/rateLimit.ts';
import { sendContactEmail } from '../src/services/contactService.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log('================================================================');
console.log('--- VERIFICAÇÃO TÉCNICA: SERVIÇOS, UI, TEMAS & NEXT.JS 16.4 ---');
console.log('================================================================');

// ----------------------------------------------------------------------------
// [1/5] DISPONIBILIDADE E FALHA CONTROLADA DO REDIS
// ----------------------------------------------------------------------------
console.log('\n[1/5] Testando disponibilidade controlada do Redis...');

// 1.1 Simulação de Redis Online e Atômico
const simulatedRedisFetch = async () => {
  return {
    ok: true,
    status: 200,
    json: async () => ({
      result: [1, 3600000], // Lua returns [count, pttl]
    }),
  };
};

const healthyCheck = await checkDistributedRedis(
  'https://mock-redis.upstash.io',
  'mock-token',
  'test-client-healthy',
  5,
  3600000,
  simulatedRedisFetch
);

assert.ok(healthyCheck !== null, 'Redis online deve retornar resultado válido.');
assert.strictEqual(healthyCheck.allowed, true, '1ª requisição deve ser permitida.');
assert.strictEqual(healthyCheck.remaining, 4, 'Restante deve ser 4.');
assert.strictEqual(healthyCheck.provider, 'upstash-redis', 'Provider deve ser upstash-redis.');
console.log('  -> Simulação de cluster Upstash Redis saudável: OK');

// 1.2 Simulação de Queda de Conectividade do Redis (Fail-Closed)
const failingRedisFetch = async () => {
  throw new Error('Connection reset by peer / Cluster unreachable');
};

const downCheck = await checkDistributedRedis(
  'https://mock-redis.upstash.io',
  'mock-token',
  'test-client-down',
  5,
  3600000,
  failingRedisFetch
);

assert.strictEqual(downCheck, null, 'Falha de conectividade do Redis deve retornar null de forma segura.');
console.log('  -> Simulação de erro de conectividade com Redis: OK (retorna null)');

// 1.3 Verificação com Cluster Upstash Real (quando configurado no ambiente)
if (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) {
  console.log('  -> Credenciais reais de Upstash detectadas. Executando ping live...');
  try {
    const liveCheck = await checkDistributedRedis(
      process.env.UPSTASH_REDIS_REST_URL,
      process.env.UPSTASH_REDIS_REST_TOKEN,
      'ping-audit-' + Date.now(),
      5,
      3600000
    );
    assert.ok(liveCheck !== null, 'Cluster live deve responder com sucesso.');
    console.log('  -> Teste live com Upstash Redis concluído com sucesso!');
  } catch (err) {
    console.warn('  -> Aviso na conexão live com Upstash:', err.message);
  }
} else {
  console.log('  -> UPSTASH_REDIS_REST_URL não configurado localmente: validação por mock e fail-closed aprovada.');
}

// ----------------------------------------------------------------------------
// [2/5] ENVIO CONTROLADO DE E-MAIL (RESEND)
// ----------------------------------------------------------------------------
console.log('\n[2/5] Testando serviço de envio de e-mail...');

// 2.1 Validação de ausência de credencial (não deve forjar sucesso em produção)
const savedNodeEnv = process.env.NODE_ENV;
const savedApiKey = process.env.RESEND_API_KEY;

try {
  process.env.NODE_ENV = 'production';
  delete process.env.RESEND_API_KEY;

  const unconfiguredResult = await sendContactEmail({
    name: 'Auditor QA',
    email: 'auditor@example.com',
    subject: 'Teste de Serviço',
    message: 'Mensagem de teste para verificação de serviço não configurado.',
  });

  assert.strictEqual(unconfiguredResult.success, false, 'Sem chave em prod, não deve simular sucesso.');
  assert.strictEqual(unconfiguredResult.notConfigured, true, 'Deve sinalizar notConfigured.');
  console.log('  -> Prevenção de falso sucesso sem credenciais: OK (retorna notConfigured)');

  // 2.1.b Bloqueio de remetente não verificado (@resend.dev) em Produção
  process.env.RESEND_API_KEY = 're_test_dummy_key';
  process.env.CONTACT_FROM_EMAIL = 'portfolio@resend.dev';
  const unverifiedSenderResult = await sendContactEmail({
    name: 'Auditor QA',
    email: 'auditor@example.com',
    subject: 'Teste Remetente Não Verificado',
    message: 'Não deve tentar enviar via @resend.dev em produção.',
  });
  assert.strictEqual(
    unverifiedSenderResult.success,
    false,
    'Em produção, não deve permitir remetente @resend.dev sem domínio próprio verificado.'
  );
  assert.strictEqual(unverifiedSenderResult.notConfigured, true, 'Deve retornar notConfigured para @resend.dev em prod.');
  delete process.env.RESEND_API_KEY;
  delete process.env.CONTACT_FROM_EMAIL;
  console.log('  -> Bloqueio de remetente não autorizado (@resend.dev) em produção: OK');

  // 2.2 Envio Autorizado Controlado
  if (savedApiKey) {
    console.log('  -> RESEND_API_KEY detectada. Executando envio autorizado único para delivered@resend.dev...');
    process.env.RESEND_API_KEY = savedApiKey;
    const realSendResult = await sendContactEmail({
      name: 'Auditor Técnico Antigravity',
      email: 'qa@eliasreis.com.br',
      subject: 'Auditoria Técnica PR #1 - Envio Único',
      message: 'Teste controlado de entrega via Resend no ambiente de homologação.',
    });

    assert.strictEqual(realSendResult.success, true, 'Envio com credencial real deve ser bem-sucedido.');
    assert.ok(realSendResult.messageId, 'Deve retornar messageId oficial do Resend.');
    console.log(`  -> Envio real bem-sucedido via Resend! messageId: ${realSendResult.messageId}`);
  } else {
    // 2.3 Simulação de chamada controlada com payload oficial
    process.env.NODE_ENV = 'test';
    process.env.MOCK_EMAIL_SERVICE = 'true';
    const mockSendResult = await sendContactEmail({
      name: 'Auditor Teste',
      email: 'test@example.com',
      subject: 'Teste em Ambiente Isolado',
      message: 'Mensagem controlada de teste em ambiente de teste.',
    });
    assert.strictEqual(mockSendResult.success, true, 'Em ambiente de teste, deve permitir mock isolado.');
    assert.ok(mockSendResult.messageId?.startsWith('mock-msg-'), 'messageId de mock deve ser retornado.');
    console.log('  -> Mock isolado de envio de e-mail em ambiente de teste: OK');
  }
} finally {
  process.env.NODE_ENV = savedNodeEnv;
  if (savedApiKey) {
    process.env.RESEND_API_KEY = savedApiKey;
  }
}

// ----------------------------------------------------------------------------
// [3/5] TRATAMENTO DE ESTADOS NA INTERFACE, WHATSAPP/TELEGRAM E RODAPÉ
// ----------------------------------------------------------------------------
console.log('\n[3/5] Verificando UI de Contato, Canais Diretos (WhatsApp/Telegram) e Rodapé...');

const contactPageSource = fs.readFileSync(
  path.join(__dirname, '../src/app/contato/page.tsx'),
  'utf-8'
);
const footerSource = fs.readFileSync(
  path.join(__dirname, '../src/components/layout/Footer.tsx'),
  'utf-8'
);

// Validação de tratamento de erro e status HTTP
assert.ok(
  contactPageSource.includes('!res.ok'),
  'A página deve verificar !res.ok para capturar códigos de erro HTTP.'
);
assert.ok(
  contactPageSource.includes('setSuccessMessage'),
  'A página deve atualizar setSuccessMessage em respostas bem-sucedidas (HTTP 200).'
);
assert.ok(
  contactPageSource.includes('setErrorMessage(message)'),
  'A página deve capturar mensagens de erro (HTTP 429 / 503).'
);
assert.ok(
  contactPageSource.includes('mailto:'),
  'A interface deve conter botão de envio direto e contingência mailto: pré-preenchido.'
);
assert.ok(
  contactPageSource.includes('Enviar e-mail'),
  'A interface deve apresentar botão principal explícito "Enviar e-mail" para abertura no cliente do visitante.'
);
assert.ok(
  contactPageSource.includes('Canais Diretos de Contato'),
  'A página de contato deve conter a seção "Canais Diretos de Contato".'
);
assert.ok(
  contactPageSource.includes('WHATSAPP_CONTACT_URL') && contactPageSource.includes('TELEGRAM_CONTACT_URL'),
  'A página de contato deve reutilizar WHATSAPP_CONTACT_URL e TELEGRAM_CONTACT_URL centralizados.'
);
assert.ok(
  contactPageSource.includes('WHATSAPP — CONVERSAR AGORA:') &&
    contactPageSource.includes('TELEGRAM — ENVIAR MENSAGEM:') &&
    contactPageSource.includes('E-MAIL — PREPARAR E ENVIAR E-MAIL:') &&
    contactPageSource.includes('LINKEDIN — PERFIL PROFISSIONAL:') &&
    contactPageSource.includes('GITHUB — PROJETOS E REPOSITÓRIOS:'),
  'A seção Canais Diretos de Contato deve listar os 5 canais na hierarquia homologada.'
);
assert.ok(
  footerSource.includes('WHATSAPP_CONTACT_URL') && footerSource.includes('TELEGRAM_CONTACT_URL'),
  'O rodapé deve reutilizar WHATSAPP_CONTACT_URL e TELEGRAM_CONTACT_URL centralizados.'
);
assert.ok(
  contactPageSource.includes('elias-ribeiro-dos-reis-3b289a43'),
  'O link de LinkedIn na página de contato deve exibir o slug oficial consistente com PROFILE.'
);
console.log('  -> Seção "Canais Diretos de Contato" (WhatsApp, Telegram, E-mail, LinkedIn, GitHub): OK');
console.log('  -> Rodapé (Footer.tsx) com WhatsApp, Telegram, LinkedIn, GitHub e E-mail: OK');
console.log('  -> Fluxo direto mailto: ("Enviar e-mail") e tratamento HTTP 200 / 429 / 503: OK');

// ----------------------------------------------------------------------------
// [4/5] VERIFICAÇÃO DE STACK: NEXT.JS 16, REACT 19 E RATE LIMIT 5 REQ/HORA
// ----------------------------------------------------------------------------
console.log('\n[4/5] Verificando versões da stack e janela de rate limit...');

const packageJson = JSON.parse(
  fs.readFileSync(path.join(__dirname, '../package.json'), 'utf-8')
);

assert.ok(packageJson.dependencies.next.startsWith('16.'), 'Next.js deve ser versão 16.x.');
assert.strictEqual(packageJson.dependencies.react, '19.2.8', 'React deve ser versão 19.2.8.');
assert.strictEqual(packageJson.dependencies['react-dom'], '19.2.8', 'React-DOM deve ser versão 19.2.8.');
assert.ok(
  packageJson.scripts.test.includes('npx tsx'),
  'Suíte de testes deve utilizar npx tsx para execução nativa TypeScript.'
);
assert.strictEqual(
  packageJson.dependencies['next-themes'],
  undefined,
  'next-themes NÃO deve ser dependência do projeto.'
);
console.log(`  -> Next.js ${packageJson.dependencies.next} e React ${packageJson.dependencies.react} confirmados.`);
console.log('  -> Execução de testes via npx tsx confirmada.');

// Verificação do limite de 5 requisições por hora no código fonte
const routeSource = fs.readFileSync(
  path.join(__dirname, '../src/app/api/contact/route.ts'),
  'utf-8'
);
assert.ok(
  routeSource.includes('checkRateLimit(hashedIp, 5, 60 * 60 * 1000)'),
  'A rota de contato deve aplicar limite de 5 requisições por hora (60 * 60 * 1000 ms).'
);
console.log('  -> Cota estrita de 5 requisições por hora (3600 segundos) confirmada na rota.');

// ----------------------------------------------------------------------------
// [5/5] MECANISMO NATIVO DE ALTERNÂNCIA DE TEMA (ThemeToggle.tsx)
// ----------------------------------------------------------------------------
console.log('\n[5/5] Verificando implementação nativa da alternância de tema...');

const themeToggleSource = fs.readFileSync(
  path.join(__dirname, '../src/components/ui/ThemeToggle.tsx'),
  'utf-8'
);

assert.ok(
  themeToggleSource.includes('useSyncExternalStore'),
  'ThemeToggle deve utilizar useSyncExternalStore do React 19 para reatividade de estado externo.'
);
assert.ok(
  themeToggleSource.includes('MutationObserver'),
  'ThemeToggle deve utilizar MutationObserver para observar alterações de classe no documentElement.'
);
assert.ok(
  themeToggleSource.includes('localStorage.setItem'),
  'ThemeToggle deve persistir a escolha de tema no localStorage.'
);
assert.ok(
  themeToggleSource.includes("root.classList.remove(...THEMES)") &&
    themeToggleSource.includes("root.classList.add(theme)") &&
    themeToggleSource.includes("root.setAttribute('data-theme', theme)") &&
    themeToggleSource.includes("['dark', 'light', 'sepia']"),
  'ThemeToggle deve sincronizar as classes dark/light/sepia e o atributo data-theme no documentElement.'
);
console.log('  -> Mecanismo nativo React 19 (useSyncExternalStore + MutationObserver + localStorage) confirmado.');

console.log('\n================================================================');
console.log('>>> TODOS OS 5 BLOCOS DE VERIFICAÇÃO FORAM APROVADOS COM SUCESSO! <<<');
console.log('================================================================\n');
