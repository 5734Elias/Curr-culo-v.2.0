/**
 * Definições e Contratos de Tipagem de Domínio do Portfólio v3.0
 * Fonte de tipos centralizada para manter desacoplamento e consistência.
 */

export type {
  Course,
  CourseCategory,
  InstitutionGroup,
  CredentialType,
  VerificationStatus,
  SkillItem,
  Outcome,
  ProjectLink,
  ProjectCase,
  Experience,
  ContactPayload,
} from '@/schemas/content';

export type {
  ContactMessage,
  SendMessageResult,
} from '@/services/contactService';

/**
 * Contrato de dados biográficos e canais oficiais do proprietário do portfólio.
 * Consumido como fonte única da verdade em metadados, layout, páginas e rodapé.
 */
export interface ProfileData {
  /** Nome completo oficial exibido no Hero e metadados. */
  name: string;
  /** Título profissional principal. */
  role: string;
  /** Frase de destaque técnico sob o título. */
  headline: string;
  /** Resumo executivo da trajetória e especialidades. */
  summary: string;
  /** Localização geográfica atual. */
  location: string;
  /** Telefone formatado para exibição e links diretos. */
  phone: string;
  /** E-mail público de contato profissional. */
  email: string;
  /** URL do perfil oficial no GitHub. */
  github: string;
  /** URL do perfil oficial no LinkedIn. */
  linkedin: string;
  /** Status atual de disponibilidade profissional. */
  availability: string;
}

