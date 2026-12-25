import type { Project } from './types'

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
    period: 'jul/2026 – atual',
    featured: true,
    role: 'Projeto próprio: desenvolvimento e manutenção',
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
      'Vitest',
      'GitHub Actions',
    ],
    summary:
      'Plataforma offline-first para organizar uma estante de mídia e acompanhar a de outras pessoas, com app web, app mobile e backend Supabase.',
    problem: [
      'A Estanty é uma plataforma de estante de mídia com acompanhamento social, publicada em estanty.com.br.',
      'O requisito central é ser offline-first: a experiência precisa continuar utilizável sem conexão, tanto no navegador quanto no app mobile.',
      'Nasceu de um problema meu: eu precisava de um lugar para salvar as obras que acompanho.',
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
      'App web com mais de 570 arquivos de teste, com Vitest',
      'App mobile com mais de 170 arquivos de teste',
      'Pipeline de CI/CD com orçamento de bundle',
      'Em produção em estanty.com.br',
    ],
    liveUrl: 'https://estanty.com.br',
    // O repositório PietroPasqual/minha-estante é privado: sem link de código.
    status: 'no-ar',
    identity: { cover: 'shelf', color: '#f0a521' },
  },
  {
    slug: 'hit-confirm',
    title: 'Hit Confirm',
    tagline: 'App para PC que ensina combos de jogos de luta e lê o seu controle enquanto você treina.',
    category: 'App desktop em Rust (Tauri + WebAssembly)',
    period: 'dez/2026 – atual',
    featured: true,
    role: 'Projeto próprio',
    stack: ['Rust', 'Tauri 2', 'Leptos', 'WebAssembly', 'Trunk', 'Playwright', 'GitHub Actions'],
    summary:
      'App desktop para seis jogos de luta, de Street Fighter 6 a BlazBlue: guia de 207 personagens, 2.166 combos em escada de dificuldade e um Treino que mostra onde o combo quebrou.',
    problem: [
      'O Hit Confirm é um app para PC de apoio a seis jogos de luta: Street Fighter 6, Tekken 8, Guilty Gear -Strive-, Granblue Fantasy Versus: Rising, 2XKO e BlazBlue: Central Fiction. Traz configurações de teclado, controle e hitbox, guia dos personagens e combos para treinar, com marcação de progresso.',
      'O nome vem do termo dos jogos de luta para confirmar que o golpe acertou antes de completar o combo. É isso que a tela de Treino ajuda a praticar: ela lê o teclado, o controle ou a hitbox enquanto você joga e mostra em que passo o combo quebrou e por quê (direção faltando, botão errado ou demora entre golpes).',
      'Criei o Hit Confirm para me ajudar, no futuro, com os jogos de luta: treinar combos e saber onde errei.',
      'Funciona offline. É um projeto de fã, gratuito e sem vínculo com a Capcom, a Bandai Namco, a Arc System Works, a Cygames ou a Riot Games.',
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
      '2.166 combos em seis jogos, em escada de Fácil a Difícil',
      '207 personagens com guia',
      'Mais de 570 testes em Rust e mais de 460 testes de interface em Playwright',
      'CI com rustfmt, Clippy sem warnings, testes e build do instalador Windows (NSIS)',
    ],
    repoUrl: 'https://github.com/PietroPasqual/street',
    status: 'codigo-aberto',
    identity: { cover: 'versus', color: '#ff3d8b' },
  },
  {
    slug: 'helper-otimizador',
    title: 'Helper / ZZZ Otimizador',
    tagline: 'Guias e ferramentas para cinco jogos, com um motor de otimização de builds.',
    category: 'Web app multi-jogos e motor de otimização',
    period: 'nov/2026 – atual',
    featured: true,
    role: 'Projeto próprio',
    stack: ['React', 'TypeScript', 'Vite', 'Zustand', 'Cloudflare Pages', 'Cloudflare Functions', 'Vitest', 'GitHub Actions'],
    summary:
      'Hub web com guias para cinco jogos e um otimizador de builds, em React e TypeScript no Cloudflare Pages, coberto por mais de 400 testes automatizados.',
    problem: [
      'O Helper reúne guias e ferramentas para cinco jogos em um único app web: Zenless Zone Zero, Genshin Impact, Honkai: Star Rail, Arknights: Endfield e Silver Palace. A principal ferramenta é o ZZZ Otimizador, um motor de otimização de builds para o Zenless Zone Zero.',
      'O otimizador calcula a melhor build de um personagem, sozinho ou dentro de um time, e é inspirado no Fribbels HSR Optimizer.',
      'O projeto nasceu para testar os meus limites: juntar vários jogos num app só e construir um motor de otimização de builds.',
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
      'Mais de 400 testes automatizados com Vitest',
      'Guias de cinco jogos, cada um carregado só quando aberto',
      'Sete versões de estado com migração (v1 a v7)',
      'Busca global por atalho (Ctrl+K)',
      'Proxy de API em Cloudflare Functions',
    ],
    liveUrl: 'https://otimizador.pages.dev',
    repoUrl: 'https://github.com/PietroPasqual/otimizador',
    status: 'no-ar',
    identity: { cover: 'pull', color: '#b884ff' },
  },
  {
    slug: 'dinero-quant-lab',
    title: 'Dinero Quant Lab',
    tagline: 'Laboratório que testa estratégias de investimento em reais, com um painel público dos resultados.',
    category: 'Pesquisa quantitativa e engenharia de dados',
    period: 'nov/2026 – atual',
    featured: true,
    role: 'Projeto próprio',
    stack: ['Python', 'Pandas', 'NumPy', 'CLI', 'Servidor MCP', 'GitHub Actions', 'GitHub Pages'],
    summary:
      'Software em Python e Pandas para pesquisar e testar estratégias no mercado Spot BRL da Binance e em ETFs da B3, com validação estatística em 4 etapas e um painel público atualizado pelo GitHub Actions.',
    problem: [
      'O Dinero é um software de pesquisa e testes para o mercado Spot BRL da Binance (pares como BTCBRL, ETHBRL e SOLBRL, só compra e sem alavancagem) e, mais recentemente, para ETFs da B3 como BOVA11, IVVB11 e GOLD11.',
      'A missão é descobrir, testar e rejeitar estratégias fracas. O projeto nunca envia ordens reais, e o painel é educacional: não é recomendação de investimento.',
      'Nasceu para testar os meus limites, desta vez em pesquisa quantitativa e engenharia de dados.',
    ],
    decisions: [
      {
        title: 'Validação em 4 etapas (Gates)',
        detail:
          'Uma estratégia só passa se mostrar platô estável no período de treino, resistir a permutações dos preços (OHLC), superar o CDI e o Buy & Hold em reais fora da amostra (walk-forward) e resistir a permutações também no walk-forward.',
      },
      {
        title: 'Zero look-ahead, com teste',
        detail:
          'Os sinais só usam dados de barras já fechadas. Um teste dedicado confere isso para todas as estratégias.',
      },
      {
        title: 'Caixa rendendo CDI/Selic',
        detail:
          'No módulo brasileiro, o dinheiro fora do ativo de risco rende CDI/Selic, e os Gates medem o excesso de retorno sobre o CDI. Ficar parado no CDI não conta como estratégia.',
      },
      {
        title: 'Painel público que se atualiza sozinho',
        detail:
          'O Dinero View é uma página no GitHub Pages que compara as estratégias com o CDI. Uma rotina no GitHub Actions roda os testes, busca os dados novos e publica o painel três vezes por dia.',
      },
      {
        title: 'CLI e servidor MCP',
        detail:
          'O laboratório roda por uma interface de linha de comando (backtest, gates e lotes) e por um servidor MCP, que o expõe a assistentes de IA.',
      },
    ],
    highlights: [
      'Mais de 380 testes automatizados, rodados no GitHub Actions',
      'Teste de zero look-ahead para todas as estratégias',
      'Validação com dados congelados do BCB (Selic/CDI) e da Binance',
      'Painel público atualizado três vezes por dia',
    ],
    liveUrl: 'https://pietropasqual.github.io/dinero/',
    repoUrl: 'https://github.com/PietroPasqual/dinero',
    status: 'no-ar',
    identity: { cover: 'curve', color: '#10b981' },
  },
  {
    slug: 'relaypulse',
    title: 'RelayPulse',
    tagline: 'Monitoramento de uptime e entrega confiável de webhooks, com API em Rust e painel em React.',
    category: 'API multi-tenant e observabilidade',
    period: 'dez/2026 – atual',
    featured: false,
    role: 'Projeto próprio: API e painel web',
    stack: ['Rust', 'Axum', 'PostgreSQL', 'React', 'TypeScript', 'Vite', 'Supabase Auth', 'Docker'],
    summary:
      'API multi-tenant em Rust que monitora endpoints e entrega webhooks assinados com HMAC, com retentativas e fila de mortos, além de um painel em React.',
    problem: [
      'Sem monitoramento ativo, uma API pode cair sem que o time saiba até o cliente reclamar.',
      'Webhooks são fáceis de perder: se o destino está fora do ar ou lento, o evento some, sem fila, sem retentativa e sem histórico para depurar.',
      'O RelayPulse junta as duas partes numa plataforma só, com isolamento por organização, papéis de acesso e trilha de auditoria.',
    ],
    decisions: [
      {
        title: 'Entrega de webhooks com retentativa controlada',
        detail:
          'Retentativas com backoff exponencial e jitter, fila de mortos (DLQ) para eventos que esgotam as tentativas e circuit breaker para não insistir num destino fora do ar.',
      },
      {
        title: 'Isolamento por organização no próprio banco',
        detail:
          'Row Level Security no PostgreSQL, com a aplicação conectando em papéis separados (aplicação, worker e público) para que uma consulta não alcance dados de outra organização.',
      },
      {
        title: 'Proteção contra SSRF e webhooks assinados',
        detail:
          'Alvos de monitoramento privados ou de loopback ficam bloqueados por padrão, e cada webhook sai assinado com HMAC-SHA256 para o destinatário validar a origem.',
      },
    ],
    highlights: [
      'Webhooks assinados com HMAC-SHA256',
      'Retentativas com backoff e jitter, fila de mortos e replay',
      'Papéis Owner, Admin, Developer e Viewer',
      'Mais de 290 testes em Rust na API',
      'API e painel no ar, com modo demo de dados de exemplo',
    ],
    liveUrl: 'https://pietropasqual.github.io/RelayPulse/',
    repoUrl: 'https://github.com/PietroPasqual/RelayPulse',
    status: 'no-ar',
    identity: { cover: 'pulse', color: '#34d399' },
  },
  {
    slug: 'existus-rpg',
    title: 'Existus RPG',
    tagline: 'Campanhas, fichas e mesa virtual para o sistema de RPG de um amigo.',
    category: 'Web app interativo (RPG de mesa)',
    period: 'out/2026',
    featured: false,
    role: 'Desenvolvedor do site, feito para um amigo que criou o sistema de RPG',
    stack: ['TypeScript', 'Vite', 'Supabase', 'Vitest', 'GitHub Pages', 'GitHub Actions'],
    summary:
      'Site de campanhas, fichas de personagem e mesa virtual para o sistema de RPG de um amigo, com campanhas online no Supabase e mais de 3.600 testes automatizados.',
    problem: [
      'O Existus RPG é um sistema de RPG de mesa criado por um amigo meu. Fiz o site dele: as campanhas e os personagens de cada uma ficam no centro, com um Livro de Regras e uma Mesa do Mestre para conduzir a sessão.',
      'Quem joga cria o personagem em etapas e escolhe os caminhos de poder. Quem mestra cria a campanha e passa um código para os jogadores pedirem para entrar.',
    ],
    decisions: [
      {
        title: 'Mesa do Mestre dentro do navegador',
        detail:
          'Mapa em grade com terreno, objetos, névoa, régua, tokens e dados, inclusive rolagem secreta. A arte em pixel é desenhada em código, sem imagens externas.',
      },
      {
        title: 'Janela dos jogadores só com o que é público',
        detail:
          'A tela dos jogadores esconde o que está sob a névoa: tokens e objetos ocultos somem e o terreno coberto é apagado do que é enviado.',
      },
      {
        title: 'Campanhas online com autorização do mestre',
        detail:
          'O mestre passa um código de 8 letras e o jogador pede para entrar. As regras de acesso ficam no banco (Supabase) e têm um script de verificação: pedido pendente não vê a mesa, só o mestre autoriza e o jogador autorizado só lê.',
      },
      {
        title: 'Celular é sempre jogador',
        detail: 'No celular aparece só a parte do jogador. A Mesa do Mestre abre no computador, com o modo mestre ligado.',
      },
      {
        title: 'Supabase gratuito sem pausar',
        detail:
          'Uma rotina no GitHub Actions faz uma consulta a cada 3 dias para o plano gratuito do Supabase não pausar o projeto.',
      },
    ],
    highlights: [
      'Mais de 3.600 testes automatizados com Vitest',
      'Campanhas online com autorização do mestre e regras de acesso no banco',
      'Publicação automática no GitHub Pages, com auditoria de dependências',
      'Mesa do Mestre com mapa, névoa, tokens e dados',
    ],
    liveUrl: 'https://pietropasqual.github.io/Exitus/',
    repoUrl: 'https://github.com/PietroPasqual/Exitus',
    status: 'no-ar',
    identity: { cover: 'grid', color: '#d4a853' },
  },
  {
    slug: 'grimorio-5e',
    title: 'Grimório 5e',
    tagline: 'Fichas de D&D 5e passo a passo e um Livro de Regras com busca.',
    category: 'Web app e API de catálogo (RPG de mesa)',
    period: 'out/2026 – atual',
    featured: false,
    role: 'Projeto próprio',
    stack: ['React', 'TypeScript', 'Python', 'FastAPI', 'SQLAlchemy', 'Pydantic', 'Vite', 'Vitest', 'Pytest', 'Docker', 'GitHub Pages'],
    summary:
      'Montador de fichas de D&D 5e (regras de 2024) com Livro de Regras, em React, e uma API em Python com o catálogo de magias, monstros e itens.',
    problem: [
      'O Grimório 5e monta fichas de personagem de D&D 5e, nas regras de 2024, com explicações em cada passo: classe e origem, atributos, escolhas, magias e equipamento, até a ficha pronta para usar na mesa ou imprimir em PDF.',
      'Ao lado das fichas fica o Livro de Regras, com busca por classes, magias, equipamentos, itens mágicos e monstros.',
      'O conteúdo vem do System Reference Document 5.2.1, o conjunto aberto das regras (CC-BY 4.0). A interface é em português, e os textos das regras seguem em inglês, como na fonte.',
    ],
    decisions: [
      {
        title: 'API de catálogo em FastAPI',
        detail:
          'O catálogo é servido por uma API REST somente leitura, com SQLAlchemy e Pydantic. Um importador converte os dados do SRD e valida cada registro antes de gravar no banco.',
      },
      {
        title: 'Site publicado sem depender da API',
        detail:
          'No GitHub Pages, o site lê arquivos JSON gerados a partir do mesmo catálogo, e até a busca do livro roda no navegador.',
      },
      {
        title: 'Conta opcional para sincronizar',
        detail:
          'As fichas ficam no navegador e podem ser exportadas. Quem cria uma conta sincroniza entre aparelhos: a edição mais recente vence, e as exclusões também são sincronizadas.',
      },
      {
        title: 'Regras testadas por combinação',
        detail:
          'Um teste preenche todas as classes em 13 níveis e todas as combinações de espécie e antecedente, e exige que nenhuma ficha fique com pendência ou valor impossível.',
      },
    ],
    highlights: [
      'Mais de 180 testes automatizados, entre site (Vitest) e API (Pytest)',
      'Catálogo com 339 magias, 331 monstros e 760 itens mágicos',
      'Multiclasse e controle de pontos de vida e magias durante o jogo',
      'Ficha pronta para imprimir em PDF',
    ],
    liveUrl: 'https://pietropasqual.github.io/rpg_marcos/',
    repoUrl: 'https://github.com/PietroPasqual/rpg_marcos',
    status: 'no-ar',
    identity: { cover: 'tome', color: '#c8474f' },
  },
  {
    slug: 'dosed',
    title: 'dosed',
    tagline: 'App para marcar os remédios do dia, receber lembretes e ver tudo num calendário.',
    category: 'App web com banco de dados',
    period: 'out/2026 – atual',
    featured: false,
    role: 'Projeto próprio',
    stack: ['Supabase', 'Vercel'],
    summary: 'App para registrar os remédios tomados, no ar na Vercel e com banco de dados no Supabase.',
    problem: [
      'O dosed ajuda a não esquecer remédios: marque cada remédio do dia, receba lembretes e veja tudo num calendário.',
      'Foi mais um projeto para testar os meus limites: construir e publicar um app completo, com banco de dados.',
    ],
    decisions: [
      {
        title: 'Supabase como banco de dados',
        detail: 'Os remédios tomados ficam registrados em um banco de dados no Supabase.',
      },
      {
        title: 'Publicado na Vercel',
        detail: 'O app está no ar em tomei-remedio-estanty.vercel.app.',
      },
    ],
    highlights: ['No ar e com dados persistidos no Supabase'],
    liveUrl: 'https://tomei-remedio-estanty.vercel.app',
    // O código fica no repositório PietroPasqual/existe, que é privado: sem link de código.
    status: 'no-ar',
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
