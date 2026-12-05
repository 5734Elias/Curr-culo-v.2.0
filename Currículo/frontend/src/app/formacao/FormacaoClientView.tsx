'use client';

import React, { useState, useMemo } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/Card';
import { Modal } from '@/components/ui/Modal';
import { Course } from '@/schemas/content';
import {
  Award,
  GraduationCap,
  Clock,
  ShieldCheck,
  Search,
  BookOpen,
  Building2,
  Sparkles,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

interface Props {
  initialCourses: Course[];
}

/**
 * Visualização interativa de Formação e Certificações (Client Component).
 * Permite busca textual, filtragem por grupo/categoria, exibição de carga horária e modal de detalhes.
 */
export function FormacaoClientView({ initialCourses }: Props) {
  const [courses] = useState<Course[]>(initialCourses);
  const [selectedGroup, setSelectedGroup] = useState<string>('todos');
  const [selectedCategory, setSelectedCategory] = useState<string>('todos');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeCourse, setActiveCourse] = useState<Course | null>(null);
  const [showSecondaryExpansible, setShowSecondaryExpansible] = useState<boolean>(true);

  // Estatísticas Determinísticas baseadas no acervo ativo
  const totalVerifiedHours = useMemo(() => {
    return courses.reduce((sum, c) => sum + (c.workloadHours ?? 0), 0);
  }, [courses]);

  const totalUniqueInstitutions = useMemo(() => {
    return new Set(courses.map((c) => c.institution)).size;
  }, [courses]);

  // Filtragem combinada por Grupo, Categoria e Busca
  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      // Filtro por Grupo Institucional
      if (selectedGroup !== 'todos' && course.institutionGroup !== selectedGroup) {
        return false;
      }

      // Filtro por Categoria
      if (selectedCategory !== 'todos' && course.category !== selectedCategory) {
        return false;
      }

      // Filtro por Busca textual
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchesTitle = course.title.toLowerCase().includes(query);
        const matchesInst = course.institution.toLowerCase().includes(query);
        const matchesTech = course.technologyProvider?.toLowerCase().includes(query) ?? false;
        const matchesSkills = course.skills.some((s) => s.toLowerCase().includes(query));
        return matchesTitle || matchesInst || matchesTech || matchesSkills;
      }

      return true;
    });
  }, [courses, selectedGroup, selectedCategory, searchQuery]);

  // Separação em Cursos de Instituições em Destaque e Secundárias
  const featuredGroupCourses = useMemo(() => {
    return filteredCourses.filter((c) => c.issuerPriority === 'featured');
  }, [filteredCourses]);

  const secondaryGroupCourses = useMemo(() => {
    return filteredCourses.filter((c) => c.issuerPriority === 'standard');
  }, [filteredCourses]);

  return (
    <div className="min-h-screen flex flex-col bg-background text-text-primary">
      <Navbar />

      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <SectionHeader
          badge="Educação & Evidências Auditadas"
          title="Formação, Cursos & Certificações"
          description="Acervo completo de qualificações técnicas, treinamentos corporativos, especializações em IA/Cibersegurança/Nuvem e participações em eventos."
        />

        {/* RESUMO VERIFICÁVEL EM CARDS COMPACTOS */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="p-5 rounded-[0.375rem] bg-surface-low border border-outline-variant/45 space-y-1">
            <div className="flex items-center justify-between text-cyber-blue">
              <span className="text-xs font-medium uppercase tracking-wider">Cursos e Certificados</span>
              <BookOpen className="w-4 h-4" aria-hidden="true" />
            </div>
            <p className="text-3xl font-bold text-text-primary">{courses.length}</p>
            <p className="text-xs text-text-muted">Certificados únicos conferidos</p>
          </div>

          <div className="p-5 rounded-[0.375rem] bg-surface-low border border-outline-variant/45 space-y-1">
            <div className="flex items-center justify-between text-cyber-blue">
              <span className="text-xs font-medium uppercase tracking-wider">Horas Comprovadas</span>
              <Clock className="w-4 h-4" aria-hidden="true" />
            </div>
            <p className="text-3xl font-bold text-text-primary">{totalVerifiedHours.toLocaleString('pt-BR')}h</p>
            <p className="text-xs text-text-muted">Em certificados com carga informada</p>
          </div>

          <div className="p-5 rounded-[0.375rem] bg-surface-low border border-outline-variant/45 space-y-1">
            <div className="flex items-center justify-between text-cyber-blue">
              <span className="text-xs font-medium uppercase tracking-wider">Instituições</span>
              <Building2 className="w-4 h-4" aria-hidden="true" />
            </div>
            <p className="text-3xl font-bold text-text-primary">{totalUniqueInstitutions}</p>
            <p className="text-xs text-text-muted">SENAI, Ka Solution, Bradesco e outras</p>
          </div>
        </section>

        {/* FORMAÇÃO ACADÊMICA E TÉCNICA PRINCIPAL */}
        <section className="space-y-6">
          <h3 className="text-lg font-bold text-text-primary border-b border-outline-variant/60 pb-3 flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-cyber-blue" aria-hidden="true" />
            <span>Formação Acadêmica &amp; Técnica</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card surfaceTier="featured" className="border-outline-variant/60">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge variant="cyber">Diploma Técnico SENAI</Badge>
                  <span className="text-xs font-mono text-cyber-blue">Conclusão: 2023</span>
                </div>
                <CardTitle className="mt-2 text-lg">Técnico em Desenvolvimento de Sistemas</CardTitle>
                <CardDescription className="text-xs text-electric-indigo font-semibold">
                  SENAI Suíço-Brasileiro Paulo Ernesto Tolle
                </CardDescription>
              </CardHeader>
              <CardContent className="text-xs text-text-muted space-y-2">
                <p>
                  Formação técnica completa em análise de sistemas, algoritmos, arquitetura de software, POO, modelagem de dados relacionais e ciclo de desenvolvimento.
                </p>
                <div className="flex items-center gap-2 font-mono text-[11px] text-cyber-blue pt-2">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Carga Horária: 1.200 Horas Comprovadas</span>
                </div>
              </CardContent>
            </Card>

            <Card surfaceTier="featured">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge variant="outline">Ensino Médio</Badge>
                  <span className="text-xs font-mono text-text-muted">Conclusão: 2000</span>
                </div>
                <CardTitle className="mt-2 text-lg">Ensino Médio Completo</CardTitle>
                <CardDescription className="text-xs text-text-muted">
                  Claudionor Augusto Dias
                </CardDescription>
              </CardHeader>
              <CardContent className="text-xs text-text-muted">
                Formação regular de ensino médio completa.
              </CardContent>
            </Card>
          </div>
        </section>

        {/* BARRA DE BUSCA E FILTROS HIERÁRQUICOS */}
        <section className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-outline-variant pb-6">
            <h3 className="text-lg font-bold text-text-primary flex items-center gap-2">
              <Award className="w-5 h-5 text-cyber-blue" />
              <span>Cursos, Especializações & Certificações</span>
            </h3>

            {/* Campo de Busca */}
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
              <input
                type="text"
                placeholder="Buscar por curso, habilidade ou tecnologia..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-surface-low border border-outline-variant rounded-[0.25rem] pl-9 pr-4 py-1.5 text-xs text-text-primary placeholder-text-muted focus:border-cyber-blue focus:outline-none"
              />
            </div>
          </div>

          {/* Filtros de Instituição em Destaque */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono text-cyber-blue uppercase tracking-wider mr-2">
                Instituições em Destaque:
              </span>
              <Button
                size="sm"
                variant={selectedGroup === 'todos' ? 'primary' : 'outline'}
                onClick={() => setSelectedGroup('todos')}
              >
                Todas ({courses.length})
              </Button>
              <Button
                size="sm"
                variant={selectedGroup === 'senai' ? 'primary' : 'ghost'}
                onClick={() => setSelectedGroup('senai')}
                className="border border-cyber-blue/30"
              >
                SENAI ({courses.filter((c) => c.institutionGroup === 'senai').length})
              </Button>
              <Button
                size="sm"
                variant={selectedGroup === 'ka-solution' ? 'primary' : 'ghost'}
                onClick={() => setSelectedGroup('ka-solution')}
                className="border border-electric-indigo/30"
              >
                Ka Solution ({courses.filter((c) => c.institutionGroup === 'ka-solution').length})
              </Button>
              <Button
                size="sm"
                variant={selectedGroup === 'fundacao-bradesco' ? 'primary' : 'ghost'}
                onClick={() => setSelectedGroup('fundacao-bradesco')}
                className="border border-[#ffe173]/30 [.light_&]:border-amber-400"
              >
                Fundação Bradesco ({courses.filter((c) => c.institutionGroup === 'fundacao-bradesco').length})
              </Button>
              <Button
                size="sm"
                variant={selectedGroup === 'outras' ? 'primary' : 'ghost'}
                onClick={() => setSelectedGroup('outras')}
              >
                Outras Instituições ({courses.filter((c) => c.institutionGroup === 'outras').length})
              </Button>
            </div>

            {/* Filtro secundário por Categoria */}
            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-outline-variant/40">
              <span className="text-[11px] font-mono text-text-muted uppercase tracking-wider mr-2">
                Categoria:
              </span>
              {[
                { id: 'todos', label: 'Todas' },
                { id: 'desenvolvimento', label: 'Desenvolvimento' },
                { id: 'ia', label: 'IA Generativa' },
                { id: 'seguranca', label: 'Cibersegurança' },
                { id: 'dados', label: 'Dados & SQL' },
                { id: 'cloud', label: 'Nuvem AWS/Azure' },
                { id: 'infraestrutura', label: 'Infraestrutura' },
              ].map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`text-[11px] font-mono px-2.5 py-1 rounded-[0.25rem] transition-colors ${
                    selectedCategory === cat.id
                      ? 'bg-cyber-blue/20 text-cyber-blue border border-cyber-blue/40 font-semibold'
                      : 'text-text-muted hover:text-text-primary bg-surface-low border border-outline-variant'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* SEÇÃO 1: CURSOS DE INSTITUIÇÕES EM DESTAQUE (SENAI, KA SOLUTION, BRADESCO) */}
        {featuredGroupCourses.length > 0 && (
          <section className="space-y-6">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyber-blue">
              <Sparkles className="w-4 h-4 text-cyber-blue" />
              <span>Instituições Principais em Destaque ({featuredGroupCourses.length})</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredGroupCourses.map((course) => (
                <Card
                  key={course.id}
                  surfaceTier="featured"
                  hoverEffect
                  className="flex flex-col justify-between h-full bg-surface-container/90 border border-cyber-blue/30 shadow-[0_0_12px_rgba(0,242,255,0.08)]"
                >
                  <div>
                    <CardHeader>
                      <div className="flex items-center justify-between mb-2">
                        <Badge category={course.category}>{course.category}</Badge>
                        <span className="text-[11px] font-mono font-semibold text-cyber-blue">
                          {course.workloadHours ? `${course.workloadHours}h` : 'Carga não informada'}
                        </span>
                      </div>
                      <CardTitle className="text-base leading-snug">{course.title}</CardTitle>
                      <CardDescription className="text-xs text-text-muted mt-1 font-semibold flex items-center gap-1.5">
                        <span className="text-cyber-blue">{course.institution}</span>
                        {course.technologyProvider && (
                          <span className="text-electric-indigo font-mono">({course.technologyProvider})</span>
                        )}
                      </CardDescription>
                    </CardHeader>

                    <CardContent className="pt-2 space-y-3">
                      <div className="flex items-center justify-between text-[11px] font-mono text-text-muted">
                        <span>Tipo: {course.credentialType}</span>
                        <span>{course.issuedAt || 'Concluído'}</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {course.skills.slice(0, 5).map((skill) => (
                          <span
                            key={skill}
                            className="text-[10px] font-mono px-2 py-0.5 rounded-[0.25rem] bg-surface-low text-text-muted border border-outline-variant"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </CardContent>
                  </div>

                  <CardFooter className="pt-3 border-t border-outline-variant/60">
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full"
                      onClick={() => setActiveCourse(course)}
                    >
                      Ver detalhes do curso
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* SEÇÃO 2: OUTRAS INSTITUIÇÕES (EXPANSÍVEL) */}
        {secondaryGroupCourses.length > 0 && (
          <section className="space-y-6 pt-4 border-t border-outline-variant">
            <button
              onClick={() => setShowSecondaryExpansible(!showSecondaryExpansible)}
              className="w-full flex items-center justify-between p-4 rounded-[0.25rem] bg-surface-low border border-outline-variant text-left hover:border-outline transition-colors"
            >
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-electric-indigo" />
                <span className="text-sm font-mono font-bold text-text-primary">
                  Outras Instituições & Cursos de Extensão ({secondaryGroupCourses.length})
                </span>
                <span className="text-xs text-text-muted hidden sm:inline">
                  (RL System, DIO, Softblue, Dev Samurai, Udemy, Programador Primata)
                </span>
              </div>
              {showSecondaryExpansible ? (
                <ChevronUp className="w-5 h-5 text-text-muted" />
              ) : (
                <ChevronDown className="w-5 h-5 text-text-muted" />
              )}
            </button>

            {showSecondaryExpansible && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
                {secondaryGroupCourses.map((course) => (
                  <Card
                    key={course.id}
                    surfaceTier="informative"
                    hoverEffect
                    className="flex flex-col justify-between h-full bg-surface-low/80 border border-outline-variant"
                  >
                    <div>
                      <CardHeader>
                        <div className="flex items-center justify-between mb-2">
                          <Badge variant="outline">{course.category}</Badge>
                          <span className="text-[11px] font-mono text-text-muted">
                            {course.workloadHours ? `${course.workloadHours}h` : 'Carga não informada'}
                          </span>
                        </div>
                        <CardTitle className="text-sm leading-snug">{course.title}</CardTitle>
                        <CardDescription className="text-xs text-text-muted mt-1">
                          {course.institution}
                        </CardDescription>
                      </CardHeader>

                      <CardContent className="pt-2 space-y-3">
                        <div className="flex items-center justify-between text-[10px] font-mono text-text-muted">
                          <span>Tipo: {course.credentialType}</span>
                          <span>{course.issuedAt || 'Concluído'}</span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {course.skills.slice(0, 4).map((skill) => (
                            <span
                              key={skill}
                              className="text-[10px] font-mono px-2 py-0.5 rounded-[0.25rem] bg-surface-container text-text-muted border border-outline-variant"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </CardContent>
                    </div>

                    <CardFooter className="pt-3 border-t border-outline-variant/60">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="w-full text-xs"
                        onClick={() => setActiveCourse(course)}
                      >
                        Ver detalhes do curso
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            )}
          </section>
        )}

        {/* MODAL DE EVIDÊNCIA E DETALHES DO CURSO */}
        {activeCourse && (
          <Modal
            isOpen={!!activeCourse}
            onClose={() => setActiveCourse(null)}
            title={activeCourse.title}
            subtitle={`Instituição: ${activeCourse.institution}${
              activeCourse.technologyProvider ? ` (${activeCourse.technologyProvider})` : ''
            }`}
            footer={
              <Button variant="primary" size="sm" onClick={() => setActiveCourse(null)}>
                Concluir Visualização
              </Button>
            }
          >
            <div className="space-y-4 text-xs text-text-muted">
              <div className="p-4 rounded-[0.25rem] bg-surface-low border border-cyber-blue/30 space-y-2">
                <div className="flex items-center gap-2 text-cyber-blue font-semibold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Dados conferidos no certificado fornecido</span>
                </div>
                <p>
                  As informações exibidas foram extraídas do documento anexo conferido. Isso representa a verificação fiel do acervo apresentado.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 font-mono text-[11px] bg-surface-container p-4 rounded-[0.25rem] border border-outline-variant">
                <div>
                  <span className="text-text-muted block">INSTITUIÇÃO:</span>
                  <span className="text-text-primary font-semibold">{activeCourse.institution}</span>
                </div>
                <div>
                  <span className="text-text-muted block">CARGA HORÁRIA:</span>
                  <span className="text-cyber-blue font-semibold">
                    {activeCourse.workloadHours
                      ? `${activeCourse.workloadHours} Horas Comprovadas`
                      : 'Carga horária não informada no certificado'}
                  </span>
                </div>
                <div>
                  <span className="text-text-muted block">GRUPO INSTITUCIONAL:</span>
                  <span className="text-electric-indigo font-semibold uppercase">{activeCourse.institutionGroup}</span>
                </div>
                <div>
                  <span className="text-text-muted block">EMISSÃO / PERÍODO:</span>
                  <span className="text-text-primary font-semibold">{activeCourse.issuedAt || 'Informada em certificado'}</span>
                </div>
                {activeCourse.sourceFile && (
                  <div className="col-span-2 border-t border-outline-variant pt-2">
                    <span className="text-text-muted block">REGISTRO INSTITUCIONAL / ARQUIVO:</span>
                    <span className="text-text-muted font-mono text-[10px]">{activeCourse.sourceFile}</span>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <span className="text-xs font-mono text-cyber-blue uppercase tracking-wider block">
                  Habilidades & Tópicos do Programa:
                </span>
                <div className="flex flex-wrap gap-2">
                  {activeCourse.skills.map((skill) => (
                    <Badge key={skill} variant="cyber">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </Modal>
        )}
      </main>

      <Footer />
    </div>
  );
}

