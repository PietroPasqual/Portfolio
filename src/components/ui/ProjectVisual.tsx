import type { Project } from '../../data/types'
import { ProjectCover } from '../covers/ProjectCover'

interface ProjectVisualProps {
  project: Project
  /** true para a imagem acima da dobra (sem lazy loading). */
  eager?: boolean
  /** Proporção da capa ilustrada, usada enquanto não há captura de tela. */
  coverClassName?: string
  /** Capa com nome de transição compartilhada (cartão <-> página do projeto). */
  sharedCover?: boolean
}

/** Captura de tela do projeto, ou a capa ilustrada no idioma visual dele. */
export function ProjectVisual({ project, eager = false, coverClassName = 'aspect-[16/9]', sharedCover = false }: ProjectVisualProps) {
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

  return <ProjectCover project={project} className={coverClassName} shared={sharedCover} />
}
