import { copyFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * GitHub Pages não tem "reescrever tudo para index.html" (o _redirects é do
 * Cloudflare Pages). Para as rotas /projetos/... abrirem direto ou ao
 * atualizar, o 404.html é uma cópia do index.html, que o React Router resolve.
 */
function spaFallback404(): Plugin {
  let outDir = 'dist'
  return {
    name: 'spa-fallback-404',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      copyFileSync(resolve(outDir, 'index.html'), resolve(outDir, '404.html'))
    },
  }
}

// BASE_PATH vem do workflow do GitHub Pages ("/Portfolio/"); sem ele o site
// sai na raiz, como no Cloudflare Pages ou num domínio próprio.
export default defineConfig({
  base: process.env.BASE_PATH ?? '/',
  plugins: [react(), tailwindcss(), spaFallback404()],
})
