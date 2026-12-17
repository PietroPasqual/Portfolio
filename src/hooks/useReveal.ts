import { type RefObject, useEffect } from 'react'

const MAX_STAGGER = 6
const STEP_MS = 70

export function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * Blocos marcados com `data-reveal` sobem em cascata quando entram na tela
 * (mesma ideia do motion.ts do Helper). Sem JS, sem IntersectionObserver ou
 * com "reduzir movimento" ligado, o conteúdo aparece parado e completo.
 * `key` reinicia a observação a cada página.
 */
export function useReveal(root: RefObject<HTMLElement | null>, key: string): void {
  useEffect(() => {
    const element = root.current
    if (!element) return

    const targets = Array.from(element.querySelectorAll<HTMLElement>('[data-reveal]'))
    const showAll = () => targets.forEach((target) => target.classList.add('is-in'))

    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      showAll()
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        let index = 0
        for (const entry of entries) {
          // também revela o que já ficou para trás (rolagem rápida ou salto por âncora)
          if (!entry.isIntersecting && entry.boundingClientRect.top > 0) continue
          const target = entry.target as HTMLElement
          target.style.setProperty('--reveal-delay', `${Math.min(index, MAX_STAGGER) * STEP_MS}ms`)
          target.classList.add('is-in')
          observer.unobserve(target)
          index += 1
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.01 },
    )

    targets.forEach((target) => observer.observe(target))
    return () => observer.disconnect()
  }, [root, key])
}
