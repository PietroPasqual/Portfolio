import { Globe } from 'lucide-react'
import type { CSSProperties, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { isPending, type Project } from '../../data/types'
import { ui } from '../../data/ui'
import { textLink } from '../../lib/styles'
import { GithubIcon } from './BrandIcons'
import { ProjectVisual } from './ProjectVisual'
import { TechBadgeList } from './TechBadge'

const MAX_TAGS = 5

export type CardVariant = 'wide' | 'narrow' | 'row'

const variantStyles: Record<CardVariant, { card: string; cover: string; title: string; body: string }> = {
  wide: {
    card: 'md:col-span-7',
    cover: 'aspect-[16/10]',
    title: 'text-3xl sm:text-4xl',
    body: '',
  },
  narrow: {
    card: 'md:col-span-5',
    cover: 'aspect-[16/9] md:aspect-[4/3]',
    title: 'text-3xl',
    body: '',
  },
  row: {
    card: 'md:col-span-12 md:flex-row',
    cover: 'aspect-[16/9] md:aspect-auto md:h-full md:min-h-[14rem]',
    title: 'text-2xl sm:text-3xl',
    body: 'md:flex-1',
  },
}

function CardExternalLink({ href, label, icon }: { href: string; label: string; icon: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-accent sm:min-h-0"
    >
      {icon}
      {label}
      <span className="sr-only"> {ui.externalLink}</span>
    </a>
  )
}

interface ProjectCardProps {
  project: Project
  /** Nível do título, para manter a hierarquia sequencial da seção. */
  headingLevel?: 3 | 4
  variant?: CardVariant
}

export function ProjectCard({ project, headingLevel = 3, variant = 'narrow' }: ProjectCardProps) {
  const Heading = headingLevel === 4 ? 'h4' : 'h3'
  const caseStudyPath = `/projetos/${project.slug}`
  const titleId = `projeto-${project.slug}`
  const styles = variantStyles[variant]

  return (
    <article
      aria-labelledby={titleId}
      data-reveal
      style={{ '--project': project.identity.color } as CSSProperties}
      className={`project-card flex flex-col overflow-hidden rounded-xl border border-border bg-surface ${styles.card}`}
    >
      <div className={variant === 'row' ? 'md:w-[42%] md:shrink-0' : ''}>
        <ProjectVisual project={project} coverClassName={styles.cover} sharedCover />
      </div>

      <div className={`flex flex-1 flex-col gap-4 p-5 sm:p-7 ${styles.body}`}>
        <p className="inline-flex items-center gap-2 text-sm text-muted">
          <span aria-hidden="true" className="size-2 rounded-full bg-[color:var(--project)]" />
          {ui.projects.status[project.status]}
        </p>
        <Heading id={titleId} className={`${styles.title} -mt-1`}>
          <Link to={caseStudyPath} viewTransition className="hover:text-accent">
            {project.title}
          </Link>
        </Heading>
        <p className="max-w-[52ch] text-muted">{project.summary}</p>
        <div className="mt-auto pt-2">
          <TechBadgeList items={project.stack.slice(0, MAX_TAGS)} label={ui.projects.stackLabel} />
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-4">
          <Link to={caseStudyPath} viewTransition className={textLink}>
            {ui.projects.readCaseStudy}
            <span className="sr-only">: {project.title}</span>
          </Link>
          {project.liveUrl && !isPending(project.liveUrl) && (
            <CardExternalLink href={project.liveUrl} label={ui.projects.demo} icon={<Globe aria-hidden="true" size={16} />} />
          )}
          {project.repoUrl && !isPending(project.repoUrl) && (
            <CardExternalLink href={project.repoUrl} label={ui.projects.code} icon={<GithubIcon size={15} />} />
          )}
        </div>
      </div>
    </article>
  )
}
