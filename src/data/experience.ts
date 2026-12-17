import { pending, type TimelineItem } from './types'

/** Formação e trajetória, da mais recente para a mais antiga (conforme o currículo). */
export const experience: TimelineItem[] = [
  {
    period: 'jan/2026 – atual',
    title: 'Suporte técnico',
    organization: 'Ired · Maringá, PR',
    description:
      'Ajudo os clientes a identificar e descrever falhas de conexão à internet e oriento os testes e procedimentos para resolvê-las.',
  },
  {
    period: 'jul/2024 – fev/2026',
    title: 'Anfitrião de atendimento ao cliente',
    organization: 'Dasa · Maringá, PR',
    description:
      'Recepcionei clientes e os auxiliei com suas solicitações, contribuindo para a satisfação com o atendimento. Apoiei a equipe nas tarefas diárias para manter a agilidade do serviço.',
  },
  {
    period: pending('período'),
    title: 'Projeto de extensão DB1',
    organization: 'UniCesumar',
    description:
      'Integrante do grupo 4 do Módulo de Gestão Acadêmica (MDGA): desenvolvi as fichas clínicas e o relatório evolutivo do paciente, com sprints no Jira, pull requests e code review.',
    tags: ['Jira', 'Pull requests', 'Code review'],
  },
  {
    period: 'fev/2023 – dez/2026',
    title: 'Engenharia de Software',
    organization: 'UniCesumar · Maringá, PR',
    description: 'Graduação concluída.',
  },
]
