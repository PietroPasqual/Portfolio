import { FileDown, Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useId, useState } from 'react'
import { Link } from 'react-router-dom'
import { profile } from '../../data/profile'
import { isPending } from '../../data/types'
import { ui } from '../../data/ui'
import { useTheme } from '../../hooks/useTheme'
import { container } from '../../lib/styles'

const sections = [
  { hash: '#projetos', label: ui.nav.projects },
  { hash: '#sobre', label: ui.nav.about },
  { hash: '#contato', label: ui.nav.contact },
] as const

/** Sem currículo publicado, o item não aparece no site (só no desenvolvimento, como lembrete). */
const hasCv = !isPending(profile.cvUrl) || import.meta.env.DEV

const navLink = 'rounded-sm py-1 text-[0.95rem] text-muted transition-colors hover:text-fg'

function CvLink({ className, onClick }: { className: string; onClick?: () => void }) {
  if (isPending(profile.cvUrl)) {
    if (!import.meta.env.DEV) return null
    return (
      <span className={`${className} cursor-not-allowed opacity-60`} aria-disabled="true" title={profile.cvUrl}>
        {ui.nav.cv}
        <span className="sr-only">: {ui.pendingLink}</span>
      </span>
    )
  }
  return (
    <a href={profile.cvUrl} className={className} download="" onClick={onClick}>
      <FileDown aria-hidden="true" size={16} className="inline align-[-3px]" /> {ui.nav.cv}
    </a>
  )
}

export function Header() {
  const { theme, toggleTheme } = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuId = useId()
  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const themeLabel = theme === 'dark' ? ui.theme.toLight : ui.theme.toDark

  const themeButton = (
    <button
      type="button"
      onClick={(event) => toggleTheme(event.currentTarget)}
      aria-label={themeLabel}
      title={themeLabel}
      className="grid size-9 place-items-center rounded-md text-muted transition-colors hover:bg-accent-soft hover:text-fg"
    >
      {theme === 'dark' ? <Sun aria-hidden="true" size={18} /> : <Moon aria-hidden="true" size={18} />}
    </button>
  )

  return (
    <header className="sticky top-0 z-20 border-b border-border bg-bg/95">
      <div className={`${container} flex h-16 items-center justify-between gap-4`}>
        <Link to="/" className="rounded-sm text-xl font-bold tracking-tight [font-stretch:80%]">
          {profile.name}
        </Link>

        <nav aria-label={ui.nav.label} className="hidden items-center gap-6 md:flex">
          <ul className="flex items-center gap-6">
            {sections.map((section) => (
              <li key={section.hash}>
                <Link to={{ pathname: '/', hash: section.hash }} className={navLink}>
                  {section.label}
                </Link>
              </li>
            ))}
            {hasCv && (
              <li>
                <CvLink className={navLink} />
              </li>
            )}
          </ul>
          {themeButton}
        </nav>

        <div className="flex items-center gap-1 md:hidden">
          {themeButton}
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls={menuId}
            aria-label={menuOpen ? ui.nav.closeMenu : ui.nav.openMenu}
            onClick={() => setMenuOpen((open) => !open)}
            className="grid size-9 place-items-center rounded-md text-fg transition-colors hover:bg-accent-soft"
          >
            {menuOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
          </button>
        </div>
      </div>

      <nav id={menuId} aria-label={ui.nav.label} hidden={!menuOpen} className="mobile-menu border-t border-border md:hidden">
        <ul className={`${container} flex flex-col py-2`}>
          {sections.map((section) => (
            <li key={section.hash}>
              <Link to={{ pathname: '/', hash: section.hash }} onClick={closeMenu} className="block py-3 text-lg">
                {section.label}
              </Link>
            </li>
          ))}
          {hasCv && (
            <li>
              <CvLink className="block py-3 text-lg" onClick={closeMenu} />
            </li>
          )}
        </ul>
      </nav>
    </header>
  )
}
