import { type CSSProperties, useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { getProject } from '../../data/projects'
import { ui } from '../../data/ui'
import { useScrollProgress } from '../../hooks/useScrollProgress'
import { Footer } from './Footer'
import { Header } from './Header'

/**
 * Ao trocar de rota: rola até a âncora (se houver) ou volta ao topo.
 * O scroll inicial é instantâneo para não animar a troca de página.
 */
function ScrollManager() {
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (target) {
        target.scrollIntoView()
        return
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash, key])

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
