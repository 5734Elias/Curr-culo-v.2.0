'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { PROFILE, WHATSAPP_CONTACT_URL, TELEGRAM_CONTACT_URL } from '@/data/profile';
import { isContactApiEnabled } from '@/lib/siteConfig';
import { ContactPayloadSchema, ContactPayload } from '@/schemas/content';
import { Send, CheckCircle, AlertCircle, Mail, Lock, ExternalLink, MessageCircle } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/ui/Icons';

const DEFAULT_SUBJECT = 'Oportunidade Profissional / Contato via Portfólio';
const DEFAULT_BODY_INTRO = 'Olá Elias,\n\nAcessei seu portfólio profissional e gostaria de conversar sobre ';

/**
 * Página de Contato (Client Component).
 * Apresenta canais diretos (WhatsApp, Telegram, E-mail, LinkedIn, GitHub) e formulário
 * com validação Zod, suporte condicional à API `/api/contact` e fallback seguro `mailto:`.
 */
export default function ContatoPage() {
  const apiEnabled = isContactApiEnabled();

  const [formData, setFormData] = useState<Partial<ContactPayload>>({
    name: '',
    email: '',
    subject: '',
    message: '',
    websiteHoneypot: '',
    consent: true,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const buildMailtoHref = () => {
    const subjectText = formData.subject?.trim() || DEFAULT_SUBJECT;
    const hasCustomFields = Boolean(
      formData.name?.trim() || formData.email?.trim() || formData.message?.trim()
    );
    const bodyText = hasCustomFields
      ? `Olá Elias,\n\nMeu nome: ${formData.name || ''}${
          formData.email ? `\nMeu e-mail: ${formData.email}` : ''
        }\n\nMensagem:\n${formData.message || ''}`
      : DEFAULT_BODY_INTRO;

    return `mailto:${PROFILE.email}?subject=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(
      bodyText
    )}`;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMessage(null);
    setErrorMessage(null);

    // Modo Direto via Aplicativo de E-mail (padrão enquanto não há domínio de e-mail próprio verificado)
    // Não transmite nem armazena dados em serviços externos; abre o cliente de e-mail do visitante.
    if (!apiEnabled) {
      if (formData.websiteHoneypot && formData.websiteHoneypot.trim().length > 0) {
        return;
      }
      window.location.href = buildMailtoHref();
      return;
    }

    // Modo API Automática (ativado futuramente via NEXT_PUBLIC_CONTACT_API_ENABLED="true" com domínio verificado)
    const validation = ContactPayloadSchema.safeParse(formData);
    if (!validation.success) {
      const fieldErrors: Record<string, string> = {};
      validation.error.issues.forEach((issue) => {
        if (issue.path[0]) {
          fieldErrors[issue.path[0].toString()] = issue.message;
        }
      });
      setErrors(fieldErrors);
      return;
    }

    setIsLoading(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Falha ao enviar mensagem.');
      }

      setSuccessMessage(data.message || 'Mensagem enviada com sucesso!');
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
        websiteHoneypot: '',
        consent: true,
      });
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : 'Ocorreu um erro ao enviar. Utilize o e-mail ou LinkedIn como alternativa.';
      setErrorMessage(message);
    } finally {
      setIsLoading(false);
    }
  };

  const preparedMailtoHref = buildMailtoHref();

  return (
    <div className="min-h-screen flex flex-col bg-background text-text-primary">
      <Navbar />

      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <SectionHeader
          badge="Contato Profissional"
          title="Fale Comigo & Propostas de Trabalho"
          description="Entre em contato para oportunidades profissionais, projetos de software, consultoria em IA ou cibersegurança diretamente por WhatsApp, Telegram, e-mail ou LinkedIn."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Card Principal de Contato */}
          <div className="lg:col-span-7">
            <Card hoverEffect={false} className="bg-surface-container/90 border border-outline-variant">
              <CardHeader>
                <CardTitle className="text-lg text-text-primary">
                  {apiEnabled ? 'Enviar Mensagem Direta' : 'Preparar & Enviar E-mail'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {!apiEnabled && (
                  <div className="mb-6 p-4 rounded-[0.25rem] bg-cyber-blue/10 border border-cyber-blue/30 text-xs text-text-primary space-y-2">
                    <div className="flex items-center gap-2 font-mono font-bold text-cyber-blue">
                      <Mail className="w-4 h-4 shrink-0" />
                      <span>Abertura no seu aplicativo de e-mail</span>
                    </div>
                    <p className="text-text-muted leading-relaxed">
                      Ao clicar em <strong className="text-text-primary">Enviar e-mail</strong>, o aplicativo de e-mail padrão do seu dispositivo será aberto diretamente para{' '}
                      <span className="font-mono text-cyber-blue">{PROFILE.email}</span> com o assunto e a mensagem preparados. Nenhum dado digitado abaixo é transmitido ou armazenado em servidores externos.
                    </p>
                  </div>
                )}

                {successMessage ? (
                  <div className="p-6 rounded-[0.25rem] bg-cyber-blue/10 border border-cyber-blue/30 text-cyber-blue space-y-3">
                    <div className="flex items-center gap-2 font-bold text-sm">
                      <CheckCircle className="w-5 h-5" />
                      <span>{successMessage}</span>
                    </div>
                    <p className="text-xs text-text-muted">
                      Obrigado pelo contato! Responderei no e-mail informado o mais rápido possível.
                    </p>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSuccessMessage(null)}
                      className="mt-2"
                    >
                      Enviar Nova Mensagem
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                    {errorMessage && (
                      <div className="p-4 rounded-[0.25rem] bg-[#ffb4ab]/10 [.light_&]:bg-rose-50 border border-[#ffb4ab]/30 [.light_&]:border-rose-300 text-[#ffb4ab] [.light_&]:text-rose-700 text-xs space-y-3">
                        <div className="flex items-start gap-2">
                          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                          <span>{errorMessage}</span>
                        </div>
                        <div>
                          <a
                            href={preparedMailtoHref}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[0.25rem] bg-cyber-blue/20 hover:bg-cyber-blue/30 border border-cyber-blue/40 text-cyber-blue font-medium transition-colors"
                          >
                            <Mail className="w-3.5 h-3.5" />
                            <span>Enviar diretamente pelo seu e-mail</span>
                          </a>
                        </div>
                      </div>
                    )}

                    {/* Honeypot Invisível para Bots */}
                    <div className="hidden" aria-hidden="true">
                      <input
                        type="text"
                        name="websiteHoneypot"
                        tabIndex={-1}
                        autoComplete="off"
                        value={formData.websiteHoneypot || ''}
                        onChange={handleChange}
                      />
                    </div>

                    {/* Nome */}
                    <div className="space-y-1">
                      <label htmlFor="name" className="text-xs font-mono text-text-muted block">
                        Seu Nome {apiEnabled ? '*' : '(opcional para compor a mensagem)'}
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required={apiEnabled}
                        maxLength={100}
                        value={formData.name || ''}
                        onChange={handleChange}
                        className="w-full px-3 py-2 rounded-[0.25rem] bg-surface-low border border-outline-variant text-xs text-text-primary focus:outline-none focus:border-cyber-blue"
                        placeholder="Ex: Maria Silva"
                      />
                      {errors.name && <span className="text-[11px] text-[#ffb4ab] [.light_&]:text-rose-700 block">{errors.name}</span>}
                    </div>

                    {/* E-mail */}
                    <div className="space-y-1">
                      <label htmlFor="email" className="text-xs font-mono text-text-muted block">
                        Seu E-mail {apiEnabled ? '*' : '(opcional)'}
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required={apiEnabled}
                        maxLength={254}
                        value={formData.email || ''}
                        onChange={handleChange}
                        className="w-full px-3 py-2 rounded-[0.25rem] bg-surface-low border border-outline-variant text-xs text-text-primary focus:outline-none focus:border-cyber-blue"
                        placeholder="Ex: maria@empresa.com"
                      />
                      {errors.email && <span className="text-[11px] text-[#ffb4ab] [.light_&]:text-rose-700 block">{errors.email}</span>}
                    </div>

                    {/* Assunto */}
                    <div className="space-y-1">
                      <label htmlFor="subject" className="text-xs font-mono text-text-muted block">
                        Assunto {apiEnabled ? '*' : '(opcional)'}
                      </label>
                      <input
                        id="subject"
                        name="subject"
                        type="text"
                        required={apiEnabled}
                        maxLength={150}
                        value={formData.subject || ''}
                        onChange={handleChange}
                        className="w-full px-3 py-2 rounded-[0.25rem] bg-surface-low border border-outline-variant text-xs text-text-primary focus:outline-none focus:border-cyber-blue"
                        placeholder="Ex: Oportunidade de Projeto / Vaga Desenvolvedor"
                      />
                      {errors.subject && <span className="text-[11px] text-[#ffb4ab] [.light_&]:text-rose-700 block">{errors.subject}</span>}
                    </div>

                    {/* Mensagem */}
                    <div className="space-y-1">
                      <label htmlFor="message" className="text-xs font-mono text-text-muted block">
                        Sua Mensagem {apiEnabled ? '*' : '(opcional)'}
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        required={apiEnabled}
                        maxLength={2000}
                        value={formData.message || ''}
                        onChange={handleChange}
                        className="w-full px-3 py-2 rounded-[0.25rem] bg-surface-low border border-outline-variant text-xs text-text-primary focus:outline-none focus:border-cyber-blue resize-y"
                        placeholder="Escreva os detalhes da proposta ou clique diretamente em Enviar e-mail..."
                      />
                      {errors.message && <span className="text-[11px] text-[#ffb4ab] [.light_&]:text-rose-700 block">{errors.message}</span>}
                    </div>

                    {apiEnabled && (
                      <>
                        <div className="flex items-start gap-2 pt-1">
                          <input
                            id="consent"
                            name="consent"
                            type="checkbox"
                            checked={formData.consent || false}
                            onChange={handleChange}
                            className="mt-0.5 accent-[#00f2ff]"
                          />
                          <label htmlFor="consent" className="text-[11px] text-text-muted">
                            Concordo em fornecer meu e-mail e nome para comunicação direta referente a este contato.
                          </label>
                        </div>
                        {errors.consent && <span className="text-[11px] text-[#ffb4ab] [.light_&]:text-rose-700 block">{errors.consent}</span>}
                      </>
                    )}

                    {apiEnabled ? (
                      <Button
                        type="submit"
                        variant="primary"
                        size="md"
                        isLoading={isLoading}
                        className="w-full"
                        leftIcon={<Send className="w-4 h-4" />}
                      >
                        Enviar Mensagem
                      </Button>
                    ) : (
                      <a
                        href={preparedMailtoHref}
                        className="inline-flex items-center justify-center font-medium transition-all duration-200 rounded-[0.25rem] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyber-blue bg-gradient-to-r from-[#00f2ff] to-[#00dbe7] text-cyber-blue-fg hover:brightness-110 shadow-[0_0_20px_rgba(0,242,255,0.2)] font-bold px-5 py-2.5 text-sm min-h-[44px] gap-2 w-full"
                      >
                        <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Enviar e-mail</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-80" aria-hidden="true" />
                      </a>
                    )}
                  </form>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Canais Diretos de Contato (WhatsApp, Telegram, E-mail, LinkedIn e GitHub) */}
          <div className="lg:col-span-5 space-y-6">
            <Card hoverEffect={false} className="bg-surface-container border border-outline-variant">
              <CardHeader>
                <CardTitle className="text-base text-cyber-blue">Canais Diretos de Contato</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-xs text-text-muted leading-relaxed">
                  Você também pode iniciar uma conversa pelo WhatsApp ou Telegram, abrir seu aplicativo de e-mail ou acessar minhas redes profissionais:
                </p>

                <div className="space-y-3 font-mono text-xs">
                  {/* 1. WhatsApp — Conversar agora */}
                  <a
                    href={WHATSAPP_CONTACT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-[0.25rem] bg-surface-low border border-outline-variant hover:border-cyber-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyber-blue text-text-primary transition-colors min-h-[44px]"
                  >
                    <MessageCircle className="w-5 h-5 text-cyber-blue shrink-0" aria-hidden="true" />
                    <div>
                      <span className="text-[10px] text-text-muted block">WHATSAPP — CONVERSAR AGORA:</span>
                      <span className="font-semibold">{PROFILE.phone}</span>
                    </div>
                  </a>

                  {/* 2. Telegram — Enviar mensagem */}
                  <a
                    href={TELEGRAM_CONTACT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-[0.25rem] bg-surface-low border border-outline-variant hover:border-cyber-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyber-blue text-text-primary transition-colors min-h-[44px]"
                  >
                    <Send className="w-5 h-5 text-cyber-blue shrink-0" aria-hidden="true" />
                    <div>
                      <span className="text-[10px] text-text-muted block">TELEGRAM — ENVIAR MENSAGEM:</span>
                      <span className="font-semibold">{PROFILE.phone}</span>
                    </div>
                  </a>

                  {/* 3. E-mail — Preparar e enviar e-mail */}
                  <a
                    href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                      DEFAULT_SUBJECT
                    )}&body=${encodeURIComponent(DEFAULT_BODY_INTRO)}`}
                    className="flex items-center gap-3 p-3 rounded-[0.25rem] bg-surface-low border border-outline-variant hover:border-cyber-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyber-blue text-text-primary transition-colors min-h-[44px]"
                  >
                    <Mail className="w-5 h-5 text-cyber-blue shrink-0" aria-hidden="true" />
                    <div>
                      <span className="text-[10px] text-text-muted block">E-MAIL — PREPARAR E ENVIAR E-MAIL:</span>
                      <span className="font-semibold">{PROFILE.email}</span>
                    </div>
                  </a>

                  {/* 4. LinkedIn — Perfil profissional */}
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-[0.25rem] bg-surface-low border border-outline-variant hover:border-cyber-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyber-blue text-text-primary transition-colors min-h-[44px]"
                  >
                    <LinkedinIcon className="w-5 h-5 text-cyber-blue shrink-0" aria-hidden="true" />
                    <div>
                      <span className="text-[10px] text-text-muted block">LINKEDIN — PERFIL PROFISSIONAL:</span>
                      <span className="font-semibold">elias-ribeiro-dos-reis-3b289a43</span>
                    </div>
                  </a>

                  {/* 5. GitHub — Projetos e repositórios */}
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-[0.25rem] bg-surface-low border border-outline-variant hover:border-cyber-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyber-blue text-text-primary transition-colors min-h-[44px]"
                  >
                    <GithubIcon className="w-5 h-5 text-cyber-blue shrink-0" aria-hidden="true" />
                    <div>
                      <span className="text-[10px] text-text-muted block">GITHUB — PROJETOS E REPOSITÓRIOS:</span>
                      <span className="font-semibold">5734Elias</span>
                    </div>
                  </a>
                </div>
              </CardContent>
            </Card>

            <div className="p-4 rounded-[0.25rem] bg-surface-low border border-outline-variant space-y-2 text-xs text-text-muted">
              <div className="flex items-center gap-2 text-cyber-blue font-mono text-xs uppercase font-bold">
                <Lock className="w-4 h-4" />
                <span>Privacidade Garantida</span>
              </div>
              <p className="text-[11px]">
                Os dados preparados nesta página abrem diretamente no seu cliente de e-mail e não são armazenados nem compartilhados com terceiros.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
