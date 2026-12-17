# Portfólio · Pietro Pasqual Silva

Site de portfólio em React + Vite + TypeScript (estrito), Tailwind CSS v4 e React Router, com deploy previsto no Cloudflare Pages.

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

## Imagens

Capturas de tela vão em `public/projects/` (preferencialmente `.webp`). Em `projects.ts`, preencha
`image`, `imageAlt`, `imageWidth` e `imageHeight`. Sem imagem, o card mostra um quadro com o endereço do projeto.

## Deploy (Cloudflare Pages)

- Comando de build: `npm run build`
- Diretório de saída: `dist`
- `public/_redirects` já faz o fallback de SPA (`/* /index.html 200`)
