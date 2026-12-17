import { ArrowDown, FileDown, MapPin } from 'lucide-react'
import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { profile } from '../../data/profile'
import { projects } from '../../data/projects'
import { ui } from '../../data/ui'
import { buttonPrimary, container } from '../../lib/styles'
import { ProjectCover } from '../covers/ProjectCover'
import { ActionLink } from '../ui/ActionLink'
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons'

type Vars = CSSProperties & Record<`--${string}`, string | number>

/** Posição de cada carta no baralho (deslocamento e giro), de trás para frente. */
const FAN = [
  { x: '-30%', y: '-22%', r: '-12deg' },
  { x: '-10%', y: '-8%', r: '-5deg' },
  { x: '10%', y: '6%', r: '3deg' },
  { x: '28%', y: '20%', r: '9deg' },
]

/** Ordem do baralho, de trás para frente: o projeto mais novo fica na frente. */
const DECK_ORDER = ['dinero-quant-lab', 'helper-otimizador', 'estanty', 'hit-confirm']

/** Baralho com as capas dos projetos em destaque. Atalho visual: os cards abaixo são a navegação acessível. */
function HeroDeck() {
  const featured = DECK_ORDER.map((slug) => projects.find((project) => project.slug === slug)).filter(
    (project) => project !== undefined,
  )

  return (
    <div className="deck" aria-hidden="true">
      {featured.map((project, index) => {
        const fan = FAN[index]
        if (!fan) return null
        return (
          <Link
            key={project.slug}
            to={`/projetos/${project.slug}`}
            tabIndex={-1}
            className="deck-card cover-live"
            style={{ '--x': fan.x, '--y': fan.y, '--r': fan.r, '--i': index, '--reveal-delay': `${650 + index * 110}ms` } as Vars}
          >
            <ProjectCover project={project} />
          </Link>
        )
      })}
    </div>
  )
}

function StackTicker() {
  const items = profile.skills.flatMap((group) => group.items)
  const row = (
    <ul className="flex shrink-0 items-center gap-8 pr-8">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-8 font-mono text-sm whitespace-nowrap text-muted">
          {item}
          <span className="size-1.5 rounded-full bg-accent" />
        </li>
      ))}
    </ul>
  )

  return (
    <div className="ticker border-y border-border py-4" aria-hidden="true">
      <div className="ticker-track">
        {row}
        {row}
      </div>
    </div>
  )
}

export function Hero() {
  const words = profile.name.split(' ')

  return (
    <section aria-labelledby="hero-titulo" className="overflow-x-clip">
      <div className={`${container} grid items-center gap-12 pt-14 pb-16 sm:pt-20 lg:grid-cols-[1.2fr_0.8fr] lg:gap-6 lg:pb-24`}>
        <div>
          <p
            className="hero-rise mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-sm font-medium"
            style={{ '--d': '0ms' } as Vars}
          >
            <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
            {profile.seeking}
          </p>
          <h1
            id="hero-titulo"
            className="text-[clamp(3.75rem,12vw,9rem)] leading-[0.88] font-bold tracking-[-0.015em] [font-stretch:78%]"
          >
            {words.map((word, index) => (
              <span key={`${word}-${index}`} className="block">
                <span className="hero-word" style={{ '--w': index } as Vars}>
                  {word}
                </span>
                {index < words.length - 1 && ' '}
              </span>
            ))}
          </h1>

          <span aria-hidden="true" className="hero-rule mt-8 block h-[3px] w-24 origin-left rounded-full bg-[image:var(--signature)]" />

          <p className="hero-rise mt-6 text-xl leading-snug font-medium [font-stretch:92%] sm:text-2xl" style={{ '--d': '0ms' } as Vars}>{profile.role}</p>
          <p className="hero-rise mt-3 max-w-[54ch] text-lg text-muted" style={{ '--d': '70ms' } as Vars}>
            {profile.summary}
          </p>

          <p className="hero-rise mt-4 inline-flex items-center gap-1.5 text-sm text-muted" style={{ '--d': '130ms' } as Vars}>
            <MapPin aria-hidden="true" size={15} />
            <span className="sr-only">{ui.hero.location}: </span>
            {profile.location}
          </p>

          <div className="hero-rise mt-9 flex flex-wrap gap-3" style={{ '--d': '190ms' } as Vars}>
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
        </div>

        <div className="mx-auto w-full max-w-[34rem] px-6 sm:px-10 lg:px-0">
          <HeroDeck />
        </div>
      </div>

      <StackTicker />
    </section>
  )
}
