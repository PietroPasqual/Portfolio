/**
 * Marcador explícito para dados que ainda precisam ser preenchidos.
 * Use sempre `pending('descrição')` para que as pendências sejam
 * fáceis de localizar (grep por "[PREENCHER") e para que a interface
 * nunca transforme um marcador em link clicável.
 */
export const PENDING_PREFIX = '[PREENCHER'

export function pending(what: string): string {
  return `${PENDING_PREFIX}: ${what}]`
}

export function isPending(value: string | undefined): boolean {
  return value === undefined || value.startsWith(PENDING_PREFIX)
}

export interface SkillGroup {
  domain: string
  items: string[]
}

export interface Profile {
  name: string
  role: string
  /** Resumo de duas linhas para o hero. */
  summary: string
  /** Objetivo profissional, exibido em destaque no hero. */
  seeking: string
  location: string
  email: string
  githubUrl: string
  linkedinUrl: string
  /** Caminho do PDF em /public. */
  cvUrl: string
  /** Apresentação técnica curta (3–4 linhas). */
  about: string
  skills: SkillGroup[]
  contactHeadline: string
  contactText: string
}

export interface Decision {
  title: string
  detail: string
}

export type ProjectStatus = 'no-ar' | 'codigo-aberto' | 'em-equipe' | 'a-confirmar'

/** Capa ilustrada: cada projeto é desenhado no idioma visual do próprio produto. */
export type ProjectCover = 'shelf' | 'versus' | 'pull' | 'curve' | 'brutal' | 'grid' | 'pulse' | 'tome'

export interface ProjectIdentity {
  cover: ProjectCover
  /** Cor de assinatura (decorativa: faixas, filetes e bordas, nunca texto). */
  color: string
}

export interface Project {
  slug: string
  title: string
  tagline: string
  category: string
  period: string
  /** Destaque principal da home. */
  featured: boolean
  role: string
  stack: string[]
  /** Resumo curto (1–2 linhas) exibido no card. */
  summary: string
  /** Contexto e problema, um parágrafo por item. */
  problem: string[]
  decisions: Decision[]
  /** Qualidade e resultados concretos. */
  highlights: string[]
  liveUrl?: string
  repoUrl?: string
  image?: string
  imageAlt?: string
  imageWidth?: number
  imageHeight?: number
  status: ProjectStatus
  identity: ProjectIdentity
}

export interface TimelineItem {
  period: string
  title: string
  organization: string
  description: string
  tags?: string[]
  /** Slug de projeto relacionado, quando houver estudo de caso. */
  projectSlug?: string
}

/** Projeto em grupo feito durante a graduação (exibido numa seção menor, sem estudo de caso). */
export interface AcademicProject {
  name: string
  /** Contexto, por exemplo disciplina ou projeto de extensão. */
  context: string
  /** O que a pessoa fez, conforme o currículo. */
  description: string
}
