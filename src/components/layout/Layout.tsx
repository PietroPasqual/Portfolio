import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { ui } from '../../data/ui'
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

export function Layout() {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only z-50 rounded-md bg-accent px-4 py-2 font-medium text-bg focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {ui.skipToContent}
      </a>
      <ScrollManager />
      <Header />
      <main id="conteudo" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
