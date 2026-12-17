import { useCallback, useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { prefersReducedMotion } from '../lib/viewTransition'

export type Theme = 'light' | 'dark'

/** Mesma chave usada pelo script síncrono em index.html. */
const STORAGE_KEY = 'theme'

function readStored(): Theme | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    return null
  }
}

function applyTheme(theme: Theme): void {
  document.documentElement.classList.toggle('dark', theme === 'dark')
}

function currentTheme(): Theme {
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
}

/**
 * Tema claro/escuro. A classe inicial é aplicada antes da renderização
 * por um script inline em index.html (sem flash); este hook só lê esse
 * estado, segue o sistema enquanto não houver escolha salva e persiste
 * a escolha manual.
 */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(currentTheme)

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = (event: MediaQueryListEvent) => {
      if (readStored()) return
      const next: Theme = event.matches ? 'dark' : 'light'
      applyTheme(next)
      setTheme(next)
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  /**
   * Alterna o tema. Com suporte a View Transitions e sem "reduzir movimento",
   * o tema novo se abre em círculo a partir do botão que foi acionado.
   */
  const toggleTheme = useCallback((origin?: HTMLElement) => {
    const next: Theme = currentTheme() === 'dark' ? 'light' : 'dark'
    const commit = () => {
      applyTheme(next)
      setTheme(next)
    }

    if (typeof document.startViewTransition === 'function' && !prefersReducedMotion()) {
      const box = origin?.getBoundingClientRect()
      const x = box ? box.left + box.width / 2 : window.innerWidth / 2
      const y = box ? box.top + box.height / 2 : 0
      const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
      const root = document.documentElement
      root.classList.add('theme-vt')
      const transition = document.startViewTransition(() => flushSync(commit))
      transition.ready
        .then(() =>
          root.animate(
            { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
            { duration: 650, easing: 'cubic-bezier(0.76, 0, 0.2, 1)', pseudoElement: '::view-transition-new(root)' },
          ),
        )
        .catch(() => undefined)
      void transition.finished.finally(() => root.classList.remove('theme-vt'))
    } else {
      commit()
    }

    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Armazenamento indisponível (ex.: modo privado): o tema vale só para esta visita.
    }
  }, [])

  return { theme, toggleTheme }
}
