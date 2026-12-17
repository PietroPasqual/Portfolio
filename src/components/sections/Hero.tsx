import { ArrowDown, FileDown, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { profile } from '../../data/profile'
import { ui } from '../../data/ui'
import { buttonPrimary, container } from '../../lib/styles'
import { ActionLink } from '../ui/ActionLink'
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons'

export function Hero() {
  return (
    <section aria-labelledby="hero-titulo" className={`${container} pt-16 pb-20 sm:pt-24 sm:pb-28`}>
      <h1
        id="hero-titulo"
        className="max-w-[12ch] text-[clamp(2.9rem,9vw,6.25rem)] leading-[0.92] font-semibold tracking-[-0.04em] text-balance"
      >
        {profile.name}
      </h1>

      <p className="mt-8 text-xl font-medium tracking-tight sm:text-2xl">{profile.role}</p>
      <p className="mt-3 max-w-[58ch] text-lg text-muted">{profile.summary}</p>

      <p className="mt-4 inline-flex items-center gap-1.5 text-sm text-muted">
        <MapPin aria-hidden="true" size={15} />
        <span className="sr-only">{ui.hero.location}: </span>
        {profile.location}
      </p>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link to={{ pathname: '/', hash: '#projetos' }} className={buttonPrimary}>
          <ArrowDown aria-hidden="true" size={18} />
          {ui.hero.seeProjects}
        </Link>
        <ActionLink href={profile.githubUrl} icon={<GithubIcon />}>
          {ui.hero.github}
        </ActionLink>
        <ActionLink href={profile.linkedinUrl} icon={<LinkedinIcon />}>
          {ui.hero.linkedin}
        </ActionLink>
        <ActionLink href={profile.cvUrl} icon={<FileDown aria-hidden="true" size={18} />} download>
          {ui.hero.cv}
        </ActionLink>
      </div>
    </section>
  )
}
