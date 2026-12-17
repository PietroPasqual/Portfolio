import { academicProjects } from '../../data/academic'
import { projects } from '../../data/projects'
import { ui } from '../../data/ui'
import { container } from '../../lib/styles'
import { type CardVariant, ProjectCard } from '../ui/ProjectCard'

/** Grade assimétrica: 7/5 e 5/7 colunas, para as capas terem ritmo e tamanhos diferentes. */
const RHYTHM: CardVariant[] = ['wide', 'narrow', 'narrow', 'wide']

export function FeaturedProjects() {
  const featured = projects.filter((project) => project.featured)
  const others = projects.filter((project) => !project.featured)

  return (
    <section id="projetos" aria-labelledby="projetos-titulo" className={`${container} pt-24 sm:pt-32`}>
      <div className="mb-12 max-w-[56ch]" data-reveal>
        <h2 id="projetos-titulo" className="text-5xl sm:text-7xl">
          {ui.projects.heading}
        </h2>
        <p className="mt-5 text-lg text-muted">{ui.projects.intro}</p>
      </div>

      <div className="grid gap-6 md:grid-cols-12">
        {featured.map((project, index) => (
          <ProjectCard key={project.slug} project={project} variant={RHYTHM[index % RHYTHM.length] ?? 'narrow'} />
        ))}
      </div>

      {others.length > 0 && (
        <div className="mt-20">
          <h3 className="mb-6 text-2xl sm:text-3xl" data-reveal>
            {ui.projects.moreHeading}
          </h3>
          <div className="grid gap-6 md:grid-cols-12">
            {others.map((project) => (
              <ProjectCard key={project.slug} project={project} headingLevel={4} variant="row" />
            ))}
          </div>
        </div>
      )}

      {academicProjects.length > 0 && (
        <div className="mt-20">
          <div data-reveal>
            <h3 className="text-xl sm:text-2xl">{ui.projects.academicHeading}</h3>
            <p className="mt-2 text-muted">{ui.projects.academicIntro}</p>
          </div>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2">
            {academicProjects.map((item) => (
              <li key={item.name} className="rounded-lg border border-border bg-surface p-5" data-reveal>
                <h4 className="text-lg font-semibold [font-stretch:90%]">{item.name}</h4>
                <p className="mt-1 font-mono text-sm text-muted">{item.context}</p>
                <p className="mt-3 text-[0.95rem] text-muted">{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}
