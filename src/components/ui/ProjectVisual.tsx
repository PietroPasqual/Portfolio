import type { Project } from '../../data/types'
import { ui } from '../../data/ui'
import { projectAddress } from '../../lib/projectAddress'

interface ProjectVisualProps {
  project: Project
  /** true para a imagem acima da dobra (sem lazy loading). */
  eager?: boolean
  /** Proporção do quadro reservado enquanto não há captura de tela. */
  placeholderClassName?: string
}

/**
 * Captura de tela do projeto ou, enquanto ela não existe, um quadro
 * discreto com o endereço público do projeto.
 */
export function ProjectVisual({ project, eager = false, placeholderClassName = 'aspect-[5/2]' }: ProjectVisualProps) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={project.imageAlt ?? ''}
        width={project.imageWidth}
        height={project.imageHeight}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className="aspect-[16/9] w-full rounded-md border border-border object-cover"
      />
    )
  }

  const address = projectAddress(project)

  return (
    <div
      className={`project-placeholder relative flex ${placeholderClassName} w-full items-end overflow-hidden rounded-md border border-border bg-accent-soft p-4`}
      role="img"
      aria-label={`${project.title}: ${ui.projects.imagePlaceholder}`}
    >
      <span className="relative font-mono text-[0.8rem] text-fg" aria-hidden="true">
        {address ?? project.category}
      </span>
    </div>
  )
}
