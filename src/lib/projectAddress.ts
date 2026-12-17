import { isPending, type Project } from '../data/types'

/** Endereço público do projeto (domínio da demo ou caminho do repositório). */
export function projectAddress(project: Project): string | undefined {
  const url = [project.liveUrl, project.repoUrl].find((value) => value !== undefined && !isPending(value))
  return url?.replace(/^https?:\/\//, '').replace(/\/$/, '')
}
