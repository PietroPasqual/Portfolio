import { pending, type Project } from './types'

/**
 * Estudos de caso. Só contém fatos fornecidos no plano do portfólio;
 * tudo o que ainda não foi informado está marcado com pending().
 * A ordem do array define a ordem na home e a navegação "próximo projeto".
 */
export const projects: Project[] = [
  {
    slug: 'estanty',
    title: 'Estanty (Minha Estante)',
    tagline: 'Estante de mídia com acompanhamento social, offline-first, na web e no celular.',
    category: 'Produto full-stack e mobile (offline-first)',
    period: pending('período do projeto'),
    featured: true,
    role: pending('papel no projeto (ex.: autor e desenvolvedor único)'),
    stack: [
      'React 18',
      'TypeScript',
      'Vite',
      'Zustand',
      'Expo / React Native',
      'Supabase',
      'PostgreSQL + RLS',
      'Edge Functions',
      'Cloudflare Pages',
      'Docker',
    ],
    summary:
      'Plataforma offline-first para organizar uma estante de mídia e acompanhar a de outras pessoas, com app web, app mobile e backend Supabase.',
    problem: [
      'A Estanty é uma plataforma de estante de mídia com acompanhamento social, publicada em estanty.com.br.',
      'O requisito central é ser offline-first: a experiência precisa continuar utilizável sem conexão, tanto no navegador quanto no app mobile.',
      pending('motivação do projeto: qual dor real ele resolve'),
    ],
    decisions: [
      {
        title: 'Monorepo com app web e app mobile',
        detail:
          'O app web (React 18 + Vite + Zustand) e o app mobile (Expo/React Native) ficam no mesmo repositório e usam o mesmo backend.',
      },
      {
        title: 'Supabase como backend',
        detail:
          'PostgreSQL com Row Level Security, que aplica as regras de acesso no próprio banco, e Edge Functions para a lógica de servidor.',
      },
      {
        title: 'Orçamento de bundle no CI/CD',
        detail:
          'O pipeline de CI/CD verifica um orçamento de tamanho de bundle, para que regressões de peso no app web sejam barradas antes do deploy.',
      },
      {
        title: 'Deploy no Cloudflare Pages',
        detail: 'O app web é servido pelo Cloudflare Pages no domínio estanty.com.br.',
      },
    ],
    highlights: [
      'App web com mais de 560 arquivos de teste',
      'App mobile com mais de 130 arquivos de teste',
      'Pipeline de CI/CD com orçamento de bundle',
      'Em produção em estanty.com.br',
    ],
    liveUrl: 'https://estanty.com.br',
    repoUrl: pending('URL do repositório, se público'),
    status: 'no-ar',
  },
  {
    slug: 'helper-otimizador',
    title: 'Helper / ZZZ Otimizador',
    tagline: 'Hub web multi-jogos com um motor de otimização de builds.',
    category: 'Web app multi-jogos e motor de otimização',
    period: pending('período do projeto'),
    featured: true,
    role: pending('papel no projeto'),
    stack: ['React', 'TypeScript', 'Vite', 'Cloudflare Pages', 'Cloudflare Functions'],
    summary:
      'Hub web para vários jogos com um otimizador de builds, em React e TypeScript no Cloudflare Pages, coberto por 295 testes automatizados.',
    problem: [
      'O Helper reúne ferramentas para mais de um jogo em um único app web. A principal delas é o ZZZ Otimizador, um motor de otimização de builds.',
      pending('qual problema dos jogadores o otimizador resolve'),
    ],
    decisions: [
      {
        title: 'Proxy de API em Cloudflare Functions',
        detail:
          'As chamadas a APIs externas passam por Cloudflare Functions, publicadas junto com o app no Cloudflare Pages.',
      },
      {
        title: 'Migrações de estado versionadas (v1 a v7)',
        detail:
          'O estado persistido passa por migrações versionadas, de v1 a v7, para que novas versões do app continuem lendo dados antigos.',
      },
      {
        title: 'Busca global com Ctrl+K',
        detail: 'Um atalho de teclado abre a busca global do app.',
      },
    ],
    highlights: [
      '295 testes automatizados',
      'Sete versões de estado com migração (v1 a v7)',
      'Busca global por atalho (Ctrl+K)',
      'Proxy de API em Cloudflare Functions',
    ],
    liveUrl: pending('URL do Cloudflare Pages'),
    repoUrl: 'https://github.com/PietroPasqual/otimizador',
    status: 'codigo-aberto',
  },
  {
    slug: 'dinero-quant-lab',
    title: 'Dinero Quant Lab (v4-BR)',
    tagline: 'Laboratório de pesquisa quantitativa para o mercado brasileiro.',
    category: 'Engenharia de dados e pesquisa quantitativa',
    period: pending('período do projeto'),
    featured: true,
    role: pending('papel no projeto'),
    stack: ['Python', 'CLI', 'Servidor MCP', 'Dinero View AI Assistant'],
    summary:
      'Laboratório em Python para validar estratégias e carteiras multiativos brasileiras, com motor de rendimento em CDI/Selic, CLI e servidor MCP.',
    problem: [
      'O Dinero Quant Lab (v4-BR) é um laboratório de pesquisa quantitativa voltado a ativos brasileiros.',
      'Ele calcula rendimentos com base em CDI/Selic e valida estratégias e carteiras multiativos.',
      pending('motivação do projeto: que pergunta de pesquisa ele responde'),
    ],
    decisions: [
      {
        title: 'Motor de rendimento em CDI/Selic',
        detail: 'Os rendimentos são calculados a partir das taxas de referência brasileiras, CDI e Selic.',
      },
      {
        title: 'Interface de linha de comando',
        detail: 'As validações de estratégias e carteiras são executadas por uma CLI.',
      },
      {
        title: 'Servidor MCP',
        detail:
          'O projeto inclui um servidor MCP e o Dinero View AI Assistant, que permitem consultar o laboratório a partir de um assistente de IA.',
      },
    ],
    highlights: ['66 testes unitários', 'CLI para validação de estratégias e carteiras', 'Servidor MCP'],
    repoUrl: 'https://github.com/PietroPasqual/dinero',
    status: 'codigo-aberto',
  },
  {
    slug: 'mdga-unidb1',
    title: 'Módulo de Gestão Acadêmica (MDGA)',
    tagline: 'Sistema de gestão acadêmica para clínicas integradas, desenvolvido em equipe.',
    category: 'Sistema acadêmico em equipe (UniDB1 / UniCesumar)',
    period: pending('período do projeto'),
    featured: true,
    role: 'Desenvolvedor no time: fluxo de devolução de atendimentos (MDGA-35), migrações Flyway, revisão de PRs e organização do fluxo ágil no Jira',
    stack: ['React', 'Axios', 'Java 21', 'Spring Boot', 'Spring Data JPA', 'Flyway', 'MySQL', 'Docker Compose'],
    summary:
      'Sistema de gestão acadêmica para clínicas integradas, feito em equipe no projeto UniDB1 da UniCesumar, com React, Java 21 e Spring Boot.',
    problem: [
      'O MDGA é um sistema de gestão acadêmica para clínicas integradas, desenvolvido em equipe dentro do projeto UniDB1 Software House, da UniCesumar.',
      pending('contexto: quem usa o sistema e qual processo ele organiza'),
    ],
    decisions: [
      {
        title: 'Java 21 com Spring Boot e Spring Data JPA',
        detail: 'O backend usa Spring Boot sobre Java 21, com acesso a dados via Spring Data JPA e banco MySQL.',
      },
      {
        title: 'Esquema versionado com Flyway',
        detail: 'Toda mudança de banco entra como migração Flyway, versionada junto com o código.',
      },
      {
        title: 'Ambiente com Docker Compose',
        detail: 'Os serviços do projeto sobem com Docker Compose.',
      },
      {
        title: 'Frontend React com Axios',
        detail: 'A interface em React consome a API do backend por meio do Axios.',
      },
    ],
    highlights: [
      'Implementação do fluxo de devolução de atendimentos (MDGA-35)',
      'Escrita de migrações Flyway',
      'Revisão de pull requests do time',
      'Organização do fluxo ágil no Jira',
    ],
    repoUrl: 'https://github.com/gabrielhcmaia/modulo-gestao-academica',
    status: 'em-equipe',
  },
  {
    slug: 'tomei-o-remedio',
    title: 'Tomei o remédio?',
    tagline: 'PWA de lembrete de medicação.',
    category: 'Projeto complementar (PWA)',
    period: pending('período do projeto'),
    featured: false,
    role: pending('papel no projeto'),
    stack: ['JavaScript', 'Service Worker', 'localStorage', 'Java', 'PostgreSQL', 'Vercel', 'Render'],
    summary:
      'PWA de lembrete de medicação com design neo-brutalista, Service Worker, localStorage e backend em Java com PostgreSQL.',
    problem: ['Tomei o remédio? é um PWA para lembrar de tomar medicamentos.', pending('motivação do projeto')],
    decisions: [
      {
        title: 'PWA com Service Worker e localStorage',
        detail: 'O app é instalável como PWA, usa Service Worker e guarda dados no localStorage do navegador.',
      },
      {
        title: 'Backend em Java com PostgreSQL',
        detail: 'O backend é escrito em Java e persiste os dados em PostgreSQL.',
      },
      {
        title: 'Design neo-brutalista',
        detail: 'A interface segue uma linguagem visual neo-brutalista.',
      },
    ],
    highlights: ['Hospedagem em Vercel e Render'],
    liveUrl: pending('URL da demo'),
    repoUrl: pending('URL do repositório'),
    status: 'a-confirmar',
  },
]

export function getProject(slug: string | undefined): Project | undefined {
  return projects.find((project) => project.slug === slug)
}

export function getNextProject(slug: string): Project {
  const index = projects.findIndex((project) => project.slug === slug)
  const next = projects[(index + 1) % projects.length]
  if (!next) throw new Error('Lista de projetos vazia')
  return next
}
