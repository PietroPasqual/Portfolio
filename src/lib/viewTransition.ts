import type { CSSProperties } from 'react'

/**
 * Nome compartilhado entre a capa do cartão (home) e a capa da página do
 * projeto: o navegador anima uma na outra (View Transitions API, nativa,
 * sem biblioteca). Cada nome precisa ser único na tela.
 */
export function coverTransitionStyle(slug: string): CSSProperties {
  return {
    viewTransitionName: `cover-${slug}`,
    viewTransitionClass: 'cover-vt',
  } as CSSProperties
}

export function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}
