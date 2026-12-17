import { Mail } from 'lucide-react'
import { profile } from '../../data/profile'
import { isPending } from '../../data/types'
import { ui } from '../../data/ui'
import { container } from '../../lib/styles'
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons'

const iconLink = 'grid size-9 place-items-center rounded-md text-muted transition-colors hover:bg-accent-soft hover:text-fg'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="mt-24 border-t border-border">
      <div className={`${container} flex flex-col gap-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between`}>
        <div>
          <p>
            © {year} {profile.name}
          </p>
          <p>{ui.footer.builtWith}</p>
        </div>
        <ul className="-ml-2 flex items-center gap-1" aria-label={ui.footer.linksLabel}>
          <li>
            <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" className={iconLink}>
              <GithubIcon />
              <span className="sr-only">
                {ui.hero.github} {ui.externalLink}
              </span>
            </a>
          </li>
          {!isPending(profile.linkedinUrl) && (
            <li>
              <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" className={iconLink}>
                <LinkedinIcon />
                <span className="sr-only">
                  {ui.hero.linkedin} {ui.externalLink}
                </span>
              </a>
            </li>
          )}
          <li>
            <a href={`mailto:${profile.email}`} className={iconLink}>
              <Mail aria-hidden="true" size={18} />
              <span className="sr-only">{ui.contact.sendEmail}</span>
            </a>
          </li>
        </ul>
      </div>
    </footer>
  )
}
