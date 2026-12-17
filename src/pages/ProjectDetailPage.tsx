import { ArrowLeft, Globe } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { ActionLink } from '../components/ui/ActionLink'
import { GithubIcon } from '../components/ui/BrandIcons'
import { PendingText } from '../components/ui/PendingText'
import { ProjectVisual } from '../components/ui/ProjectVisual'
import { TechBadgeList } from '../components/ui/TechBadge'
import { getNextProject, getProject } from '../data/projects'
import type { Project } from '../data/types'
import { ui } from '../data/ui'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { container, textLink } from '../lib/styles'
import NotFoundPage from './NotFoundPage'

const sectionHeading = 'text-2xl font-semibold tracking-tight'

function CaseStudy({ project }: { project: Project }) {
  useDocumentTitle(project.title)
  const next = getNextProject(project.slug)

  return (
    <article className={`${container} pt-10 sm:pt-14`} aria-labelledby="estudo-titulo">
      <Link to={{ pathname: '/', hash: '#projetos' }} className="inline-flex items-center gap-1.5 text-muted hover:text-fg">
        <ArrowLeft aria-hidden="true" size={18} />
        {ui.caseStudy.back}
      </Link>

      <header className="mt-8">
        <h1 id="estudo-titulo" className="max-w-[20ch] text-4xl leading-[1.05] font-semibold tracking-[-0.03em] sm:text-6xl">
          {project.title}
        </h1>
        <p className="mt-4 max-w-[55ch] text-xl text-muted">{project.tagline}</p>

        <dl className="mt-8 grid gap-x-10 gap-y-5 border-y border-border py-6 sm:grid-cols-[auto_auto_1fr]">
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

        <div className="mt-6 flex flex-wrap gap-3">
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

      <div className="mt-12">
        <ProjectVisual project={project} eager placeholderClassName="aspect-[5/2] sm:aspect-[4/1]" />
      </div>

      <div className="mt-16 max-w-[68ch] space-y-16">
        <section aria-labelledby="problema">
          <h2 id="problema" className={sectionHeading}>
            {ui.caseStudy.problemHeading}
          </h2>
          <div className="mt-5 space-y-4 text-lg">
            {project.problem.map((paragraph) => (
              <p key={paragraph}>
                <PendingText value={paragraph} />
              </p>
            ))}
          </div>
        </section>

        <section aria-labelledby="decisoes">
          <h2 id="decisoes" className={sectionHeading}>
            {ui.caseStudy.decisionsHeading}
          </h2>
          <div className="mt-6 space-y-7">
            {project.decisions.map((decision) => (
              <div key={decision.title} className="border-l-2 border-accent pl-5">
                <h3 className="text-lg font-semibold leading-snug">{decision.title}</h3>
                <p className="mt-1.5 text-muted">{decision.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="resultados">
          <h2 id="resultados" className={sectionHeading}>
            {ui.caseStudy.resultsHeading}
          </h2>
          <ul className="mt-5 space-y-3 text-lg">
            {project.highlights.map((highlight) => (
              <li key={highlight} className="flex gap-3">
                <span aria-hidden="true" className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-accent" />
                {highlight}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="stack">
          <h2 id="stack" className={sectionHeading}>
            {ui.caseStudy.stackHeading}
          </h2>
          <div className="mt-5">
            <TechBadgeList items={project.stack} />
          </div>
        </section>
      </div>

      <nav aria-label={ui.caseStudy.nextProject} className="mt-20 border-t border-border pt-8">
        <p className="text-sm text-muted">{ui.caseStudy.nextProject}</p>
        <Link to={`/projetos/${next.slug}`} className={`${textLink} mt-1 inline-block text-2xl tracking-tight`}>
          {next.title}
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
