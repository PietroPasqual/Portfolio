import { ArrowLeft, Globe } from 'lucide-react'
import { type CSSProperties, useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ProjectCover } from '../components/covers/ProjectCover'
import { ActionLink } from '../components/ui/ActionLink'
import { GithubIcon } from '../components/ui/BrandIcons'
import { PendingText } from '../components/ui/PendingText'
import { ProjectVisual } from '../components/ui/ProjectVisual'
import { TechBadgeList } from '../components/ui/TechBadge'
import { getNextProject, getProject } from '../data/projects'
import type { Project } from '../data/types'
import { ui } from '../data/ui'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useReveal } from '../hooks/useReveal'
import { container } from '../lib/styles'
import NotFoundPage from './NotFoundPage'

const sectionHeading = 'text-2xl font-semibold tracking-tight sm:text-3xl'

function CaseStudy({ project }: { project: Project }) {
  useDocumentTitle(project.title)
  const root = useRef<HTMLElement>(null)
  useReveal(root, project.slug)
  const next = getNextProject(project.slug)

  return (
    <article
      ref={root}
      className={`${container} pt-8 sm:pt-12`}
      aria-labelledby="estudo-titulo"
      style={{ '--project': project.identity.color } as CSSProperties}
    >
      <Link to={{ pathname: '/', hash: '#projetos' }} className="inline-flex items-center gap-1.5 text-muted hover:text-fg">
        <ArrowLeft aria-hidden="true" size={18} />
        {ui.caseStudy.back}
      </Link>

      <div className="cover-live mt-6 overflow-hidden rounded-lg shadow-[0_40px_70px_-50px_var(--project)]">
        <ProjectVisual project={project} eager coverClassName="aspect-[16/9] sm:aspect-[21/8]" />
      </div>

      <header className="mt-10">
        <h1
          id="estudo-titulo"
          className="hero-rise max-w-[20ch] text-4xl leading-[1.02] font-semibold tracking-[-0.035em] sm:text-6xl"
          style={{ '--d': '120ms' } as CSSProperties}
        >
          {project.title}
        </h1>
        <p className="hero-rise mt-4 max-w-[55ch] text-xl text-muted" style={{ '--d': '220ms' } as CSSProperties}>
          {project.tagline}
        </p>

        <dl
          className="hero-rise mt-8 grid gap-x-10 gap-y-5 border-y border-border py-6 sm:grid-cols-[auto_auto_1fr]"
          style={{ '--d': '320ms' } as CSSProperties}
        >
          <div>
            <dt className="text-sm text-muted">{ui.caseStudy.period}</dt>
            <dd className="mt-1">
              <PendingText value={project.period} />
            </dd>
          </div>
          <div>
            <dt className="text-sm text-muted">{ui.caseStudy.category}</dt>
            <dd className="mt-1">{project.category}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">{ui.caseStudy.role}</dt>
            <dd className="mt-1 max-w-[50ch]">
              <PendingText value={project.role} />
            </dd>
          </div>
        </dl>

        <div className="hero-rise mt-6 flex flex-wrap gap-3" style={{ '--d': '400ms' } as CSSProperties}>
          {project.liveUrl !== undefined && (
            <ActionLink href={project.liveUrl} variant="primary" icon={<Globe aria-hidden="true" size={18} />}>
              {ui.caseStudy.liveDemo}
            </ActionLink>
          )}
          {project.repoUrl !== undefined && (
            <ActionLink href={project.repoUrl} icon={<GithubIcon />}>
              {ui.caseStudy.code}
            </ActionLink>
          )}
        </div>
      </header>

      <div className="mt-20 max-w-[68ch] space-y-20">
        <section aria-labelledby="problema">
          <h2 id="problema" className={sectionHeading} data-reveal>
            {ui.caseStudy.problemHeading}
          </h2>
          <div className="mt-6 space-y-4 text-lg">
            {project.problem.map((paragraph) => (
              <p key={paragraph} data-reveal>
                <PendingText value={paragraph} />
              </p>
            ))}
          </div>
        </section>

        <section aria-labelledby="decisoes">
          <h2 id="decisoes" className={sectionHeading} data-reveal>
            {ui.caseStudy.decisionsHeading}
          </h2>
          <div className="mt-8 space-y-8">
            {project.decisions.map((decision) => (
              <div key={decision.title} className="border-l-[3px] border-[color:var(--project)] pl-5" data-reveal>
                <h3 className="text-lg font-semibold leading-snug">{decision.title}</h3>
                <p className="mt-1.5 text-muted">{decision.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="resultados">
          <h2 id="resultados" className={sectionHeading} data-reveal>
            {ui.caseStudy.resultsHeading}
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {project.highlights.map((highlight) => (
              <li
                key={highlight}
                className="rounded-md border border-border bg-surface p-4 shadow-[inset_3px_0_0_var(--project)]"
                data-reveal
              >
                {highlight}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="stack">
          <h2 id="stack" className={sectionHeading} data-reveal>
            {ui.caseStudy.stackHeading}
          </h2>
          <div className="mt-6" data-reveal>
            <TechBadgeList items={project.stack} />
          </div>
        </section>
      </div>

      <nav aria-label={ui.caseStudy.nextProject} className="mt-24" data-reveal>
        <Link
          to={`/projetos/${next.slug}`}
          className="project-card group grid items-center gap-5 rounded-lg border border-border bg-surface p-4 sm:grid-cols-[14rem_1fr] sm:p-5"
          style={{ '--project': next.identity.color } as CSSProperties}
        >
          <ProjectCover project={next} className="aspect-[16/9]" />
          <span>
            <span className="block text-sm text-muted">{ui.caseStudy.nextProject}</span>
            <span className="mt-1 block text-2xl font-semibold tracking-tight group-hover:text-accent sm:text-3xl">
              {next.title}
            </span>
            <span className="mt-1 block text-muted">{next.tagline}</span>
          </span>
        </Link>
      </nav>
    </article>
  )
}

export default function ProjectDetailPage() {
  const { slug } = useParams()
  const project = getProject(slug)

  if (!project) return <NotFoundPage />
  return <CaseStudy key={project.slug} project={project} />
}
