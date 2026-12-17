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
 * Link de ação externo. Se o destino ainda é um marcador [PREENCHER],
 * renderiza um item desabilitado que mostra o marcador no title,
 * em vez de um link quebrado.
 */
export function ActionLink({ href, children, icon, variant = 'secondary', download = false }: ActionLinkProps) {
  if (href === undefined || isPending(href)) {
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
