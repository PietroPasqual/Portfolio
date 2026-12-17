import type { ProjectStatus } from './types'

/**
 * Todos os textos de interface (rótulos, botões, títulos de seção).
 * Centralizados aqui para permitir uma futura versão en-US.
 */
export const ui = {
  locale: 'pt-BR',
  siteTitle: 'Pietro Pasqual Silva · Desenvolvimento Web Full-Stack',
  skipToContent: 'Pular para o conteúdo principal',
  nav: {
    label: 'Navegação principal',
    home: 'Início',
    projects: 'Projetos',
    about: 'Sobre',
    contact: 'Contato',
    cv: 'Currículo',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
  },
  theme: {
    toDark: 'Ativar tema escuro',
    toLight: 'Ativar tema claro',
  },
  hero: {
    seeProjects: 'Ver projetos',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    cv: 'Baixar currículo',
    location: 'Localização',
  },
  projects: {
    heading: 'Projetos',
    intro: 'Cada projeto tem o seu mundo: um produto publicado, um app desktop em Rust, um hub para jogadores e um laboratório quantitativo.',
    moreHeading: 'Outros projetos',
    academicHeading: 'Projetos em grupo na faculdade',
    academicIntro: 'Projetos de que participei durante a graduação, em equipe.',
    readCaseStudy: 'Ler estudo de caso',
    demo: 'Demo',
    code: 'GitHub',
    stackLabel: 'Stack principal',
    coverLabel: 'Ilustração de capa',
    status: {
      'no-ar': 'No ar',
      'codigo-aberto': 'Código aberto',
      'em-equipe': 'Em equipe',
      'a-confirmar': 'Links a confirmar',
    } satisfies Record<ProjectStatus, string>,
  },
  about: {
    heading: 'Sobre',
    timelineHeading: 'Formação e experiência',
    skillsHeading: 'Stack por domínio',
    relatedProject: 'Ver projeto relacionado',
  },
  contact: {
    heading: 'Contato',
    copyEmail: 'Copiar e-mail',
    copied: 'E-mail copiado',
    copyFailed: 'Não foi possível copiar. Selecione o endereço e copie manualmente.',
    sendEmail: 'Enviar e-mail',
    linkedin: 'LinkedIn',
  },
  caseStudy: {
    back: 'Voltar para projetos',
    period: 'Período',
    role: 'Papel',
    category: 'Categoria',
    liveDemo: 'Demo ao vivo',
    code: 'Código no GitHub',
    problemHeading: 'Contexto e problema',
    decisionsHeading: 'Arquitetura e decisões técnicas',
    resultsHeading: 'Qualidade e resultados',
    stackHeading: 'Stack utilizada',
    nextProject: 'Próximo projeto',
  },
  notFound: {
    title: 'Página não encontrada',
    text: 'O endereço acessado não existe ou o projeto mudou de nome.',
    back: 'Ir para a página inicial',
  },
  footer: {
    builtWith: 'Feito com React, TypeScript e Tailwind CSS.',
    linksLabel: 'Links',
  },
  pendingLink: 'Link ainda não definido',
  externalLink: '(abre em nova aba)',
} as const
