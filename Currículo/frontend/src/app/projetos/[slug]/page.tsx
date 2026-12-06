import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { getPublishedProjects } from '@/services/cmsDataService';
import { PROFILE } from '@/data/profile';
import { getSiteUrl } from '@/lib/siteConfig';
import { CheckCircle, ExternalLink, Server, Lock, TestTube, ChevronRight, ShieldCheck } from 'lucide-react';

interface ProjectSlugPageProps {
  params: Promise<{ slug: string }>;
}

/** Gera os parâmetros estáticos (`slug`) para pré-renderização dos estudos de caso. */
export async function generateStaticParams() {
  const projects = await getPublishedProjects();
  return projects.map((p) => ({
    slug: p.slug,
  }));
}

/** Gera metadados dinâmicos (título, descrição e OpenGraph) para cada estudo de caso. */
export async function generateMetadata({ params }: ProjectSlugPageProps): Promise<Metadata> {
  const { slug } = await params;
  const projects = await getPublishedProjects();
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: 'Projeto Não Encontrado' };

  return {
    title: `${project.title} | ${PROFILE.name}`,
    description: project.summary,
    openGraph: {
      title: `${project.title} | Elias Ribeiro dos Reis`,
      description: project.summary,
      type: 'article',
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectSlugPageProps) {
  const { slug } = await params;
  const projects = await getPublishedProjects();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const siteUrl = getSiteUrl();

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Início',
        item: siteUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Projetos',
        item: `${siteUrl}/projetos`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: project.title,
        item: `${siteUrl}/projetos/${project.slug}`,
      },
    ],
  };

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: project.title,
    description: project.summary,
    author: {
      '@type': 'Person',
      name: PROFILE.name,
      url: siteUrl,
    },
    inLanguage: 'pt-BR',
    keywords: project.technologies.join(', '),
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-text-primary">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <Navbar />

      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        {/* Breadcrumb de Navegação Acessível */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-text-muted">
          <Link href="/" className="hover:text-cyber-blue transition-colors">
            Início
          </Link>
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          <Link href="/projetos" className="hover:text-cyber-blue transition-colors">
            Projetos
          </Link>
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          <span className="text-cyber-blue truncate max-w-xs sm:max-w-md font-semibold" aria-current="page">
            {project.title}
          </span>
        </nav>

        {/* Header do Estudo de Caso */}
        <div className="space-y-4 border-b border-outline-variant/80 pb-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <Badge key={tech} variant="cyber">
                  {tech}
                </Badge>
              ))}
            </div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[0.25rem] bg-cyber-blue/10 border border-cyber-blue/30 text-[11px] font-mono text-cyber-blue">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Estudo de Caso Prático</span>
            </div>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-text-primary tracking-tight">
            {project.title}
          </h1>
          <p className="text-base text-text-muted max-w-3xl leading-relaxed">
            {project.summary}
          </p>
        </div>

        {/* Grid de Seções Técnicas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Coluna Esquerda: Contexto, Problema e Solução */}
          <div className="lg:col-span-8 space-y-8">
            <Card hoverEffect={false}>
              <CardHeader>
                <CardTitle className="text-base text-cyber-blue">Contexto & Motivação</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-text-muted leading-relaxed">
                {project.context}
              </CardContent>
            </Card>

            <Card hoverEffect={false}>
              <CardHeader>
                <CardTitle className="text-base text-[#ffb4ab] [.light_&]:text-rose-700">O Problema Enfrentado</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-text-muted leading-relaxed">
                {project.problem}
              </CardContent>
            </Card>

            <Card hoverEffect={false}>
              <CardHeader>
                <CardTitle className="text-base text-electric-indigo">A Solução Desenvolvida</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-text-muted leading-relaxed">
                {project.solution}
              </CardContent>
            </Card>

            {/* Arquitetura */}
            <Card hoverEffect={false}>
              <CardHeader>
                <CardTitle className="text-base text-cyber-blue flex items-center gap-2">
                  <Server className="w-5 h-5" />
                  <span>Componentes da Arquitetura</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2.5 text-xs sm:text-sm text-text-muted">
                  {project.architecture.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 bg-surface-low p-3 rounded-[0.25rem] border border-outline-variant">
                      <span className="text-cyber-blue font-mono shrink-0">[{i + 1}]</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Controles de Segurança & Testes */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card hoverEffect={false}>
                <CardHeader>
                  <CardTitle className="text-sm text-[#ffb4ab] [.light_&]:text-rose-700 flex items-center gap-2">
                    <Lock className="w-4 h-4" />
                    Controles de Segurança
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-xs text-text-muted">
                    {project.securityControls.map((sec, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-[#ffb4ab] [.light_&]:text-rose-700 font-mono">•</span>
                        <span>{sec}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card hoverEffect={false}>
                <CardHeader>
                  <CardTitle className="text-sm text-cyber-blue flex items-center gap-2">
                    <TestTube className="w-4 h-4" />
                    Validação & Testes
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-xs text-text-muted">
                    {project.testing.map((test, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-cyber-blue font-mono">•</span>
                        <span>{test}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Coluna Direita: Métricas e Links */}
          <div className="lg:col-span-4 space-y-6">
            <Card activeGlow>
              <CardHeader>
                <CardTitle className="text-base text-cyber-blue flex items-center gap-2">
                  <CheckCircle className="w-5 h-5" />
                  Destaques Técnicos da Solução
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {project.outcomes.map((outcome) => (
                  <div key={outcome.label} className="p-3 rounded-[0.25rem] bg-surface-low border border-outline-variant space-y-2">
                    <span className="text-xs font-semibold text-cyber-blue block font-mono">{outcome.label}</span>
                    <p className="text-xs text-text-primary leading-relaxed">{outcome.value}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card hoverEffect={false}>
              <CardHeader>
                <CardTitle className="text-base text-text-primary">Links & Artefatos</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {project.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full"
                  >
                    <Button variant="outline" size="sm" className="w-full justify-between" rightIcon={<ExternalLink className="w-4 h-4" />}>
                      <span>{link.label}</span>
                    </Button>
                  </a>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
