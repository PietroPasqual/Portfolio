import type { ReactNode } from 'react'
import { isPending } from '../../data/types'
import { ui } from '../../data/ui'
import { buttonPending, buttonPrimary, buttonSecondary } from '../../lib/styles'

interface ActionLinkProps {
  href: string | undefined
  children: ReactNode
  icon?: ReactNode
  variant?: 'primary' | 'secondary'
  download?: boolean
}

/**
 * Link de ação externo. Se o destino ainda é um marcador [PREENCHER], no
 * desenvolvimento mostra um item desabilitado com o marcador no title; no site
 * publicado o botão simplesmente não aparece (nada de botão quebrado).
 */
export function ActionLink({ href, children, icon, variant = 'secondary', download = false }: ActionLinkProps) {
  if (href === undefined || isPending(href)) {
    if (!import.meta.env.DEV) return null
    return (
      <span className={buttonPending} aria-disabled="true" title={href ?? ui.pendingLink} data-pending="true">
        {icon}
        {children}
        <span className="sr-only">: {ui.pendingLink}</span>
      </span>
    )
  }

  const isExternal = /^https?:\/\//.test(href)
  const className = variant === 'primary' ? buttonPrimary : buttonSecondary

  return (
    <a
      href={href}
      className={className}
      {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...(download ? { download: '' } : {})}
    >
      {icon}
      {children}
      {isExternal && <span className="sr-only"> {ui.externalLink}</span>}
    </a>
  )
}
