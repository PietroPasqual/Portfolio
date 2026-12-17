import { Mail } from 'lucide-react'
import { profile } from '../../data/profile'
import { ui } from '../../data/ui'
import { buttonSecondary, container } from '../../lib/styles'
import { ActionLink } from '../ui/ActionLink'
import { LinkedinIcon } from '../ui/BrandIcons'
import { CopyEmailButton } from '../ui/CopyEmailButton'

export function Contact() {
  return (
    <section id="contato" aria-labelledby="contato-titulo" className={`${container} mt-28`}>
      <div className="relative overflow-hidden rounded-lg border border-border bg-surface p-6 sm:p-10" data-reveal>
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-[image:var(--signature)]" />
        <h2 id="contato-titulo" className="text-5xl sm:text-7xl">
          {ui.contact.heading}
        </h2>
        <p className="mt-6 max-w-[24ch] text-3xl leading-[1.1] font-semibold tracking-tight text-balance [font-stretch:85%] sm:text-5xl">
          {profile.contactHeadline}
        </p>
        <p className="mt-4 max-w-[60ch] text-muted">{profile.contactText}</p>

        <p className="mt-8 font-mono text-[clamp(1rem,4vw,1.5rem)] break-all select-all">{profile.email}</p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <CopyEmailButton email={profile.email} />
          <a href={`mailto:${profile.email}`} className={buttonSecondary}>
            <Mail aria-hidden="true" size={18} />
            {ui.contact.sendEmail}
          </a>
          <ActionLink href={profile.linkedinUrl} icon={<LinkedinIcon />}>
            {ui.contact.linkedin}
          </ActionLink>
        </div>
      </div>
    </section>
  )
}
