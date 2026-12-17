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
    identity: { cover: 'shelf', color: '#f0a521' },
  },
  {
    slug: 'hit-confirm',
    title: 'Hit Confirm',
    tagline: 'App para PC que ensina combos de jogos de luta e lê o seu controle enquanto você treina.',
    category: 'App desktop em Rust (Tauri + WebAssembly)',
    period: pending('período do projeto'),
    featured: true,
    role: pending('papel no projeto'),
    stack: ['Rust', 'Tauri 2', 'Leptos', 'WebAssembly', 'Trunk', 'Playwright', 'GitHub Actions'],
    summary:
      'App desktop para Street Fighter 6 e Guilty Gear -Strive-: guia de lutadores, 475 combos em escada de dificuldade e um Treino que mostra onde o combo quebrou.',
    problem: [
      'O Hit Confirm é um app para PC de apoio ao Street Fighter 6 e ao Guilty Gear -Strive-: configurações de teclado, controle e hitbox, guia dos personagens e combos para treinar, com marcação de progresso.',
      'O nome vem do termo dos jogos de luta para confirmar que o golpe acertou antes de completar o combo. É isso que a tela de Treino ajuda a praticar: ela lê o teclado, o controle ou a hitbox enquanto você joga e mostra em que passo o combo quebrou e por quê (direção faltando, botão errado ou demora entre golpes).',
      'Funciona offline. É um projeto de fã, gratuito e sem vínculo com a Capcom ou com a Arc System Works.',
    ],
    decisions: [
      {
        title: 'Tudo em Rust, em três camadas',
        detail:
          'core/ guarda dados, notação, progresso e a leitura dos inputs, sem depender de interface; ui/ é a interface em Leptos, compilada para WebAssembly com Trunk; src-tauri/ é a casca desktop.',
      },
      {
        title: 'Tauri no lugar de Electron',
        detail:
          'A versão anterior, chamada SF6 Guia, era em Electron. O Tauri 2 usa o WebView do sistema (WebView2 no Windows) em vez de levar um navegador inteiro.',
      },
      {
        title: 'Migração sem perder progresso',
        detail:
          'Na primeira abertura, o app traz da versão anterior os combos marcados como aprendidos e a calibração de teclas e botões.',
      },
      {
        title: 'Leitura de inputs com limites claros',
        detail:
          'O app lê só o dispositivo do jogador, nunca a memória do jogo. O teclado só é lido na tela de Treino e só nas teclas calibradas; passos que ele não consegue julgar com segurança aparecem como "não verificado".',
      },
    ],
    highlights: [
      '201 combos do Street Fighter 6 e 274 do Guilty Gear -Strive-, em escada de Fácil a Difícil',
      '35 lutadores do Strive com guia completo',
      '176 testes em Rust e mais de 100 testes de interface em Playwright',
      'CI com rustfmt, Clippy sem warnings, testes e build do instalador Windows (NSIS)',
    ],
    repoUrl: 'https://github.com/PietroPasqual/street',
    status: 'codigo-aberto',
    identity: { cover: 'versus', color: '#ff3d8b' },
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
    // Atenção: este repositório está privado no GitHub; o link só funciona para quem tem acesso.
    repoUrl: 'https://github.com/PietroPasqual/otimizador',
    status: 'codigo-aberto',
    identity: { cover: 'pull', color: '#b884ff' },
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
    identity: { cover: 'curve', color: '#10b981' },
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
    identity: { cover: 'brutal', color: '#ffd23f' },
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
