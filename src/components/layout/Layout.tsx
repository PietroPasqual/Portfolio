import { type CSSProperties, useEffect, useRef } from 'react'
import { Outlet, useLocation, useNavigationType } from 'react-router-dom'
import { getProject } from '../../data/projects'
import { ui } from '../../data/ui'
import { useScrollProgress } from '../../hooks/useScrollProgress'
import { Footer } from './Footer'
import { Header } from './Header'

const SCROLL_KEY = 'scroll-positions'

function readPositions(): Record<string, number> {
  try {
    return JSON.parse(sessionStorage.getItem(SCROLL_KEY) ?? '{}') as Record<string, number>
  } catch {
    return {}
  }
}

/**
 * Rolagem entre rotas. Link novo: vai até a âncora (se houver) ou ao topo.
 * Voltar/avançar no navegador: devolve a página à posição em que estava
 * (o navegador não consegue sozinho, porque a página é montada pelo React).
 * Posições ficam por entrada do histórico, na sessão.
 */
function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  const navigationType = useNavigationType()

  useEffect(() => {
    history.scrollRestoration = 'manual'
    let frame = 0
    const save = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        try {
          sessionStorage.setItem(SCROLL_KEY, JSON.stringify({ ...readPositions(), [history.state?.key ?? 'default']: Math.round(window.scrollY) }))
        } catch {
          // sem armazenamento (modo privado): só não restaura a posição
        }
      })
    }
    window.addEventListener('scroll', save, { passive: true })
    return () => {
      window.removeEventListener('scroll', save)
      cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    const saved = navigationType === 'POP' ? readPositions()[key] : undefined
    if (saved !== undefined && saved > 0) {
      // a página pode ainda não ter a altura final: tenta por alguns quadros
      let tries = 0
      let frame = 0
      const restore = () => {
        window.scrollTo({ top: saved, left: 0, behavior: 'instant' })
        if (Math.abs(window.scrollY - saved) > 4 && tries++ < 30) frame = requestAnimationFrame(restore)
      }
      restore()
      return () => cancelAnimationFrame(frame)
    }
    if (hash) {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (target) {
        target.scrollIntoView()
        return
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash, key, navigationType])

  return null
}

/** Barra fina no topo: quanto da página já foi lido. */
function ReadBar() {
  const bar = useRef<HTMLDivElement>(null)
  useScrollProgress(bar)
  return <div ref={bar} className="read-bar" aria-hidden="true" />
}

/** Faixa que corre no topo a cada troca de página, na cor do projeto de destino. */
function RouteWipe({ pathname, navigated }: { pathname: string; navigated: boolean }) {
  if (!navigated) return null
  const slug = pathname.match(/^\/projetos\/([^/]+)/)?.[1]
  const color = getProject(slug)?.identity.color
  const style = color ? ({ '--wipe': color } as CSSProperties) : undefined
  return <div key={pathname} className="route-wipe" style={style} aria-hidden="true" />
}

export function Layout() {
  const { pathname, key } = useLocation()

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only z-50 rounded-md bg-accent px-4 py-2 font-medium text-bg focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {ui.skipToContent}
      </a>
      <ScrollManager />
      <ReadBar />
      {/* a primeira entrada no site tem a chave 'default': sem faixa */}
      <RouteWipe key={pathname} pathname={pathname} navigated={key !== 'default'} />
      <Header />
      <main id="conteudo" tabIndex={-1} className="outline-none">
        <div key={pathname} className="page-enter">
          <Outlet />
        </div>
      </main>
      <Footer />
    </>
  )
}
