# Portfólio de Pietro Pasqual Silva: passo a passo do que foi feito

Site no ar: https://pietropasqual.github.io/Portfolio/
Repositório: `PietroPasqual/Portfolio` (a branch publicada se chama `Main`, com M maiúsculo).

Este documento resume, em ordem, tudo o que foi construído, decidido e corrigido, e termina com um guia para manter o site no futuro.

---

## 1. Ponto de partida e regras do projeto

O trabalho seguiu o plano `Plano_Portfolio_Claude_Code.md`. As regras que valeram do começo ao fim:

- **Nenhum dado inventado.** O que não se sabia virou um marcador `[PREENCHER: ...]`, criado pela função `pending('...')` em `src/data/types.ts`. No site publicado, um marcador nunca vira botão quebrado: o item simplesmente não aparece.
- **Texto e dados só em `src/data/`.** Os componentes apenas desenham o que vem de lá.
- **Minimalismo:** sem tela de carregamento, sem cursor personalizado, sem barras de porcentagem de habilidade.
- **Acessibilidade:** contraste mínimo de 4,5:1 (WCAG AA) nos dois temas e respeito a `prefers-reduced-motion`.
- **No máximo duas fontes:** Bricolage Grotesque (títulos e texto) e JetBrains Mono (detalhes técnicos).
- **Git e publicação manuais.** O desenvolvimento ficou na branch `claude/optimistic-planck-vezq5d`. Nada foi para a `Main` sem você pedir ("Pode publicar na Main").

## 2. Tecnologia usada

| Parte | Escolha |
|---|---|
| Base | Vite 8, React 19, TypeScript estrito |
| Rotas | react-router-dom 7 |
| Estilo | Tailwind v4 (tema escuro por classe) |
| Ícones | lucide-react e ícones de marca próprios (`BrandIcons.tsx`) |
| Qualidade | ESLint com `--max-warnings 0`, `tsc --noEmit` |
| Hospedagem | GitHub Pages, publicado por GitHub Actions |

Comandos do dia a dia: `npm run dev`, `npm run typecheck`, `npm run lint`, `npm run build`, `npm run preview`.

## 3. Construção, fase a fase

### 3.1 Base do projeto
Projeto Vite com React e TypeScript estrito, ESLint e o arquivo `public/_redirects` para o fallback de página única (SPA).

### 3.2 Camada de dados tipada
Em `src/data/`:
- `profile.ts`: nome, papel, resumo, contatos, habilidades por área, texto de contato.
- `projects.ts`: todos os projetos, com resumo, problema, decisões técnicas, destaques, stack e links.
- `experience.ts`: formação e experiência, da mais recente para a mais antiga.
- `academic.ts`: projetos em grupo da faculdade.
- `ui.ts`: todos os textos de interface (títulos, botões, rótulos), centralizados.
- `types.ts`: os tipos e o `pending()`.

### 3.3 Design e páginas
- Home com herói, projetos, sobre (formação e stack) e contato.
- Uma página de estudo de caso por projeto, em `/projetos/<slug>`.
- Cabeçalho, rodapé, tema claro e escuro (persistido no navegador, aplicado antes da primeira pintura para não piscar), link "pular para o conteúdo", página 404 própria.
- SEO básico no `index.html`: título, descrição, Open Graph e Twitter.

### 3.4 Conteúdo e projetos
- O projeto de gestão acadêmica saiu da vitrine principal, e o **Hit Confirm** entrou no lugar.
- Projetos atuais na ordem do site: **Estanty, Hit Confirm, Helper / ZZZ Otimizador, Dinero Quant Lab, Existus RPG, dosed**.
- O **Existus RPG** (site feito para um amigo que criou o sistema de RPG) foi adicionado a partir do link que você enviou.
- Os **períodos** (por exemplo, Estanty jul/2026 – atual) foram preenchidos a partir do histórico do Git de cada repositório e **você confirmou todos**.
- O currículo foi usado para conferir experiência, formação, perfil e idiomas.

### 3.5 Identidade visual e movimento
- Cada projeto ganhou uma **capa ilustrada** própria (`ProjectCover.tsx` + `covers.css`). Numa primeira versão as capas eram inventadas e não combinavam com os projetos. Depois foram refeitas **a partir da identidade real de cada um** (ícones, paletas e prévias dos próprios sites/repositórios): estante (Estanty), disco dividido de jogo de luta (Hit Confirm), cartas e brilhos (Helper), candles e linha de tendência (Dinero), cápsula e calendário (dosed), emblema em pixel art (Existus).
- **Movimento** feito só com CSS e `IntersectionObserver`: entrada dos blocos ao rolar, barra de progresso de leitura, palavras do nome entrando no herói. Tudo respeita `prefers-reduced-motion`.
- **Transições nativas do navegador** (View Transitions):
  - a capa do cartão "viaja" até a capa do estudo de caso e volta;
  - o botão de tema abre o novo tema como um círculo a partir do botão;
  - o menu do celular aparece com animação suave (`@starting-style`).
- Arte de terceiros (personagens de jogos) e capturas de tela com contas de outras pessoas **não** foram usadas no site.

### 3.6 Tipografia
Duas rodadas de ajuste de letras, distribuição das imagens e fontes. A fonte principal usa o eixo de largura (`wdth`) e o arquivo foi reduzido de 131 KB para 79 KB ao tirar um eixo que não era usado. Ela é pré-carregada por um plugin do Vite para o texto aparecer mais cedo.

## 4. Publicação no GitHub Pages

1. O Vite lê a base do site da variável `BASE_PATH`. No workflow vale `/Portfolio/`; no uso local, `/`.
2. O `BrowserRouter` recebe esse prefixo (`basename`), então os links internos funcionam em subpasta.
3. Como o GitHub Pages não tem regras de redirecionamento, um plugin do Vite copia `dist/index.html` para `dist/404.html`. Assim, abrir direto `/projetos/dosed` funciona.
4. O workflow `.github/workflows/deploy.yml` roda a cada push na `Main`: instala, faz typecheck, lint, build e publica.
5. Foi preciso trocar a fonte do Pages para **"GitHub Actions"** (você ativou). O `public/_redirects` continua servindo para Cloudflare Pages, e o `README.md` documenta os dois caminhos.

Fluxo usado em toda atualização: **commit → push na branch de desenvolvimento → você pede → push na `Main` → conferência no site no ar.**

## 5. Desempenho

Você sentiu o site "meio pesado", então foi medido com o Lighthouse (celular simulado) e otimizado:
- removido o desfoque (`blur`) das animações de entrada, que pesava;
- o herói passou a animar só com movimento (sem esconder o texto com opacidade), com atrasos menores;
- removido o `backdrop-blur` do cabeçalho;
- fonte principal mais leve e pré-carregada;
- o efeito de "anel" das capas passou a usar opacidade e escala em vez de animar sombras.

Resultado no site no ar: **desempenho 96** (desktop 100), primeira pintura 0,9 s, maior elemento visível 2,1 s, bloqueio 190 ms, deslocamento de layout 0, cerca de 232 KiB transferidos. Acessibilidade, boas práticas e SEO: 100. O ponto mais fraco é o maior elemento visível (~2 s), típico de um site renderizado no navegador.

## 6. Bugs de visual e de uso encontrados e corrigidos

Uma varredura em 7 larguras de tela (320 a 1920 px), nos dois temas e em todas as páginas, mais testes de uso, encontrou:
1. **Voltar do navegador perdia a posição da rolagem.** Agora a posição é restaurada.
2. **O botão "Currículo" desabilitado aparecia três vezes** para visitantes. Item pendente agora fica escondido em produção.
3. **Links "Demo/GitHub" dos cartões tinham só 20 px de altura** no celular. Agora têm área de toque de 44 px.
4. Capas apertadas em cartões estreitos (chips do Hit Confirm sobrepostos, logo do dosed vazio) foram ajustadas com *container queries*.

Resultado final da varredura: **0 problemas**.

## 7. Privacidade e segurança

- O currículo traz endereço, telefone, data de nascimento, estado civil e foto. **Nada disso está no site.**
- O PDF publicado é uma **cópia redigida**: esses dados foram **apagados do arquivo** (não só cobertos) e o texto extraído e o conteúdo bruto foram conferidos. O original não foi alterado.
- A URL do LinkedIn foi guardada **sem parâmetros de rastreamento**.
- Nenhuma credencial entra no código.
- Antes de você abrir o repositório do Helper, foi feita uma busca por chaves, tokens, senhas e arquivos `.env` nos 285 commits: nada encontrado. Foi avisado que o repositório contém cerca de 129 MB de arte de jogos de terceiros, documentada no `THIRD_PARTY_NOTICES.md`.

## 8. Últimos ajustes (esta fase)

| Pedido | O que foi feito |
|---|---|
| Deixar claro que a busca é por desenvolvimento | Selo "Em busca da primeira vaga em desenvolvimento de software" no herói; chamada do contato mudou para "Busco minha primeira vaga como desenvolvedor."; descrições de compartilhamento atualizadas |
| Imagem de compartilhamento | `public/og-image.png` (1200×630) com o tema escuro, as duas fontes, o selo, o nome e um ponto com a cor de cada projeto; `og:image`, `twitter:image` e `og:url` com endereço completo |
| PDF do currículo | Versão sem dados pessoais em `public/cv-pietro-pasqual.pdf`; o botão "Currículo" volta ao cabeçalho, ao menu do celular e ao herói; o link usa `import.meta.env.BASE_URL` para funcionar em `/Portfolio/` |
| Steely e MDGA (DB1) | Seção menor "Projetos em grupo na faculdade", com texto do currículo, sem links nem datas inventados |
| "Ou suporte técnico" | Removido do perfil do PDF; a experiência real em suporte (Ired, Dasa) foi mantida |
| Helper | Repositório aberto por você; link de código adicionado ao card e à página do projeto |
| dosed | Repositório continua privado e você decidiu não precisar do link |

## 9. Como foi verificado

A cada mudança rodaram `typecheck`, `lint` e `build` (todos sem erro). Além disso, scripts do Playwright testaram:
- **funcionalidade:** todas as rotas, links e botões;
- **uso:** links diretos, âncoras com compensação do cabeçalho, voltar/avançar, menu, 404, títulos, persistência do tema;
- **visual:** varredura de 7 larguras × 2 temas × todas as páginas;
- **transições:** capa compartilhada, tema em círculo, menu;
- **GitHub Pages simulado** em `/Portfolio/`, incluindo o fallback `404.html`;
- **site real**, depois de cada publicação.

## 10. Linha do tempo dos commits principais

1. `b7066a2` Base: Vite, React, TypeScript estrito, ESLint, fallback SPA
2. `7b0d1e7` Camada de dados tipada
3. `7e2bf60` Design system, home, estudos de caso, SEO e acessibilidade
4. `ca5b78c` Hit Confirm no lugar do MDGA, capas e sistema de movimento
5. `cb6c787` Tipografia, fonte e distribuição das capas
6. `8fa72e6` Conteúdo atualizado com o currículo
7. `b194e1e` Existus RPG, períodos preenchidos pelo Git, links e motivações
8. `6e5cf8e` Transições nativas (capa compartilhada, tema em círculo, menu)
9. `7c42d04` Deploy no GitHub Pages
10. `43cbe61` Capas a partir da identidade própria de cada projeto
11. `46f5a9c` Desempenho e correções de uso
12. `ed6dec6` Busca declarada por vaga em desenvolvimento
13. `9b9364e` Imagem de compartilhamento e `og:url`
14. `b06e22e` Currículo em PDF sem dados pessoais
15. `a7fe267` Projetos em grupo da faculdade
16. `cd1a91a` Currículo com objetivo só em desenvolvimento
17. `58e386a` Link de código do Helper

## 11. Como manter o site

**Mudar um texto, projeto ou link:** edite o arquivo em `src/data/` (`profile.ts`, `projects.ts`, `experience.ts`, `academic.ts` ou `ui.ts`). Os componentes não precisam mudar.

**Adicionar um projeto:** inclua um item em `projects.ts` com `slug`, textos, stack, `identity` (tipo de capa e cor) e links. Se for um tipo de capa novo, é preciso criá-la em `ProjectCover.tsx` e `covers.css`.

**Trocar o currículo:** substitua `public/cv-pietro-pasqual.pdf`. Antes de publicar, confira que não tem endereço, telefone, data de nascimento, estado civil nem foto.

**Esconder o botão de currículo:** troque `cvUrl` em `profile.ts` por `pending('...')`. O botão some sozinho.

**Mudar de domínio:** atualize `og:url`, `og:image` e `twitter:image` no `index.html`.

**Publicar:**
1. Rode `npm run typecheck`, `npm run lint` e `npm run build`.
2. Faça commit e push na branch de desenvolvimento.
3. Quando quiser colocar no ar, faça o push para a `Main` (`git push origin HEAD:Main`). O workflow publica sozinho em cerca de 1 minuto.
4. Confira o site. Se o navegador mostrar a versão antiga, use Ctrl+Shift+R.

**Cache de prévias:** WhatsApp, LinkedIn e outras redes guardam a prévia do link por um tempo. Use o depurador de links de cada rede para forçar a atualização.

## 12. Decisões suas registradas

- Hit Confirm entra, o projeto de gestão acadêmica sai da vitrine principal.
- DB1 e Steely entram apenas como "projetos em grupo na faculdade", numa seção menor.
- O currículo é publicado **sem dados pessoais**.
- O dosed **não** terá link de código.
- A busca declarada no site é por vaga em **desenvolvimento**.
