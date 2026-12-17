import { pending, type TimelineItem } from './types'

/** Formação e trajetória. Ordem de exibição: a definida aqui. */
export const experience: TimelineItem[] = [
  {
    period: pending('período'),
    title: 'Projeto UniDB1 Software House',
    organization: 'UniCesumar',
    description:
      'Desenvolvimento em equipe do Módulo de Gestão Acadêmica (MDGA): fluxo de devolução de atendimentos, migrações Flyway, revisão de PRs e organização do fluxo ágil no Jira.',
    tags: ['React', 'Java 21', 'Spring Boot', 'Jira'],
    projectSlug: 'mdga-unidb1',
  },
  {
    period: pending('período / previsão de conclusão'),
    title: 'Graduação em Engenharia de Software',
    organization: 'UniCesumar',
    description: 'Graduação em andamento.',
  },
  {
    period: pending('período'),
    title: pending('cargo'),
    organization: 'Dasa',
    description: `Experiência profissional anterior. ${pending('principais atividades')}`,
  },
]
