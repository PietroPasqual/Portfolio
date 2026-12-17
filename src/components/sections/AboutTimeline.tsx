import { Link } from 'react-router-dom'
import { experience } from '../../data/experience'
import { profile } from '../../data/profile'
import { ui } from '../../data/ui'
import { container, textLink } from '../../lib/styles'
import { PendingText } from '../ui/PendingText'
import { TechBadgeList } from '../ui/TechBadge'

export function AboutTimeline() {
  return (
    <section id="sobre" aria-labelledby="sobre-titulo" className={`${container} mt-28`}>
      <h2 id="sobre-titulo" className="text-5xl sm:text-7xl" data-reveal>
        {ui.about.heading}
      </h2>

      <div className="mt-8 grid gap-14 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="max-w-[60ch] text-xl leading-relaxed" data-reveal>
            {profile.about}
          </p>

          <h3 className="mt-14 text-2xl sm:text-3xl">{ui.about.skillsHeading}</h3>
          <dl className="mt-5 space-y-6">
            {profile.skills.map((group) => (
              <div key={group.domain} data-reveal>
                <dt className="mb-2 text-lg font-semibold [font-stretch:90%]">{group.domain}</dt>
                <dd>
                  <TechBadgeList items={group.items} />
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h3 className="text-2xl sm:text-3xl">{ui.about.timelineHeading}</h3>
          <ol className="mt-5 border-l border-border">
            {experience.map((item) => (
              <li key={`${item.organization}-${item.title}`} className="relative pb-9 pl-6 last:pb-0" data-reveal>
                <span
                  aria-hidden="true"
                  className="absolute top-2 -left-[5px] size-[9px] rounded-full border-2 border-accent bg-bg"
                />
                <p className="font-mono text-[0.8rem] text-muted">
                  <PendingText value={item.period} />
                </p>
                <h4 className="mt-1 text-xl">
                  <PendingText value={item.title} />
                </h4>
                <p className="text-muted">{item.organization}</p>
                <p className="mt-2">{item.description}</p>
                {item.tags && (
                  <div className="mt-3">
                    <TechBadgeList items={item.tags} />
                  </div>
                )}
                {item.projectSlug && (
                  <p className="mt-3">
                    <Link to={`/projetos/${item.projectSlug}`} className={textLink}>
                      {ui.about.relatedProject}
                    </Link>
                  </p>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
