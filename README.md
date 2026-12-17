# Portfólio · Pietro Pasqual Silva

Site de portfólio em React + Vite + TypeScript (estrito), Tailwind CSS v4 e React Router, com deploy no GitHub Pages (e pronto também para o Cloudflare Pages).

## Scripts

| Comando | O que faz |
| :--- | :--- |
| `npm run dev` | Servidor local de desenvolvimento |
| `npm run typecheck` | Checagem de tipos (`tsc --noEmit`) |
| `npm run lint` | ESLint (React + TypeScript), falha com qualquer warning |
| `npm run build` | `tsc -b && vite build` |
| `npm run preview` | Serve o build de produção localmente |

## Onde editar o conteúdo

Todo o texto do site fica em `src/data/`; os componentes só renderizam dados.

- `profile.ts`: nome, resumo, links, apresentação e stack por domínio
- `projects.ts`: estudos de caso (a ordem do array é a ordem na home)
- `experience.ts`: formação e trajetória
- `ui.ts`: rótulos de interface (preparado para uma futura versão en-US)

Dados ainda não informados usam `pending('...')`, que gera o marcador `[PREENCHER: ...]`.
Links com marcador aparecem desabilitados, nunca como link quebrado.
Para achar todas as pendências: `grep -rn "pending(\|PREENCHER" src index.html`.

## Capas e movimento

Cada projeto tem uma capa ilustrada no idioma visual do próprio produto (`identity` em `projects.ts`,
desenhos em `src/components/covers/ProjectCover.tsx` e `src/styles/covers.css`). Se `image` for preenchido
com uma captura em `public/projects/` (preferencialmente `.webp`, com `imageAlt`, `imageWidth` e `imageHeight`),
ela substitui a capa.

O movimento (`src/styles/motion.css` e `src/hooks/useReveal.ts`) segue o do Helper: nome que sobe palavra por
palavra, baralho de capas, blocos em cascata ao rolar, barra de leitura e faixa na cor do projeto a cada troca
de página. Com "reduzir movimento" ligado no sistema, tudo aparece parado e completo.

## Deploy (GitHub Pages)

- O workflow `.github/workflows/deploy.yml` roda a cada push na branch `Main`: instala, confere tipos, lint, gera o build e publica.
- Uma vez, em **Settings → Pages → Build and deployment → Source**, escolha **GitHub Actions**.
- O site sai em `https://<usuário>.github.io/Portfolio/`: o workflow define `BASE_PATH=/Portfolio/` e o React Router usa essa base.
- O Pages não reescreve rotas, então o build gera um `404.html` igual ao `index.html` (plugin em `vite.config.ts`). Assim `/projetos/...` abre direto e ao atualizar a página.
- Com domínio próprio, a base volta a ser `/` (remova `BASE_PATH` do workflow).

## Deploy (Cloudflare Pages)

- Comando de build: `npm run build`
- Diretório de saída: `dist`
- `public/_redirects` já faz o fallback de SPA (`/* /index.html 200`)
