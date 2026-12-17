import { projects } from '../../data/projects'
import { ui } from '../../data/ui'
import { container } from '../../lib/styles'
import { ProjectCard } from '../ui/ProjectCard'

export function FeaturedProjects() {
  const featured = projects.filter((project) => project.featured)
  const others = projects.filter((project) => !project.featured)

  return (
    <section id="projetos" aria-labelledby="projetos-titulo" className={`${container} pt-20 sm:pt-28`}>
      <div className="mb-10 max-w-[60ch]" data-reveal>
        <h2 id="projetos-titulo" className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {ui.projects.heading}
        </h2>
        <p className="mt-3 text-muted">{ui.projects.intro}</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {featured.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      {others.length > 0 && (
        <div className="mt-16">
          <h3 className="mb-6 text-xl font-semibold tracking-tight" data-reveal>{ui.projects.moreHeading}</h3>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {others.map((project) => (
              <ProjectCard key={project.slug} project={project} headingLevel={4} compact />
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
