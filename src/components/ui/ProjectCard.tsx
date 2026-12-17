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

function CardExternalLink({ href, label, icon }: { href: string; label: string; icon: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-accent"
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
  /** Variante sem visual, para projetos secundários. */
  compact?: boolean
}

export function ProjectCard({ project, headingLevel = 3, compact = false }: ProjectCardProps) {
  const Heading = headingLevel === 4 ? 'h4' : 'h3'
  const caseStudyPath = `/projetos/${project.slug}`
  const titleId = `projeto-${project.slug}`

  return (
    <article
      aria-labelledby={titleId}
      data-reveal
      style={{ '--project': project.identity.color } as CSSProperties}
      className="project-card flex flex-col gap-5 rounded-lg border border-border bg-surface p-4 sm:p-5"
    >
      {!compact && <ProjectVisual project={project} />}

      <div className="flex flex-1 flex-col gap-3">
        <p className="text-sm text-muted">{ui.projects.status[project.status]}</p>
        <Heading id={titleId} className="text-xl font-semibold leading-tight tracking-tight">
          <Link to={caseStudyPath} className="hover:text-accent">
            {project.title}
          </Link>
        </Heading>
        <p className="text-muted">{project.summary}</p>
        <div className="mt-auto pt-2">
          <TechBadgeList items={project.stack.slice(0, MAX_TAGS)} label={ui.projects.stackLabel} />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-4">
        <Link to={caseStudyPath} className={textLink}>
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
    </article>
  )
}
