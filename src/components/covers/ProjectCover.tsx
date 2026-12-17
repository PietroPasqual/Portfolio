import { type CSSProperties, useId } from 'react'
import type { Project } from '../../data/types'
import { ui } from '../../data/ui'
import { projectAddress } from '../../lib/projectAddress'
import { coverTransitionStyle } from '../../lib/viewTransition'

/*
 * Capas ilustradas. Cada projeto é desenhado no idioma visual do próprio
 * produto, como cada jogo tem a própria pele no Helper. São ilustrações,
 * não capturas de tela: nenhuma inventa dado ou interface do produto.
 * O movimento (entrada e hover) vive em src/styles/covers.css.
 */

type Vars = CSSProperties & Record<`--${string}`, string | number>

/* Estanty: lombadas na estante, nas cores de papel, tinta e ouro da marca. */
const SPINES: [width: number, height: number, color: string][] = [
  [7, 74, 'var(--es-ink)'],
  [5, 62, 'var(--es-gold)'],
  [9, 82, 'var(--es-teal)'],
  [6, 70, 'var(--es-paper-2)'],
  [8, 88, 'var(--es-red)'],
  [5, 66, 'var(--es-ink)'],
  [10, 78, 'var(--es-green)'],
  [6, 58, 'var(--es-gold)'],
  [7, 84, 'var(--es-ink)'],
  [5, 72, 'var(--es-red)'],
  [9, 64, 'var(--es-paper-2)'],
  [6, 80, 'var(--es-teal)'],
  [8, 69, 'var(--es-gold)'],
  [5, 86, 'var(--es-ink)'],
]

function ShelfCover({ address }: { address: string | undefined }) {
  return (
    <>
      <div className="shelf-row">
        {SPINES.map(([width, height, color], index) => (
          <span
            key={index}
            className="shelf-spine"
            style={{ '--w': width, '--h': `${height}%`, '--c': color, '--i': index } as Vars}
          />
        ))}
      </div>
      <span className="shelf-board" />
      {address && <span className="cover-tag shelf-tag">{address}</span>}
    </>
  )
}

/* Hit Confirm: a dupla rival P1 magenta × P2 ciano, corte diagonal e retícula. */
function VersusCover() {
  return (
    <>
      <span className="vs-side vs-p1" />
      <span className="vs-side vs-p2" />
      <span className="vs-dots" />
      <svg className="vs-splash" viewBox="0 0 100 100">
        <polygon points="50,2 58,34 92,18 66,44 98,58 62,62 74,96 50,70 24,94 36,62 2,56 34,42 10,14 42,32" />
      </svg>
      <span className="vs-word vs-hit">Hit</span>
      <span className="vs-word vs-confirm">Confirm</span>
    </>
  )
}

/* Helper: uma tiragem, na escala de raridade azul, roxo e dourado. */
const PULL = ['var(--r3)', 'var(--r4)', 'var(--r3)', 'var(--r5)', 'var(--r4)']

function PullCover() {
  return (
    <div className="pull-row">
      {PULL.map((color, index) => (
        <span
          key={index}
          className={`pull-card${color === 'var(--r5)' ? ' is-gold' : ''}`}
          style={{ '--rc': color, '--i': index } as Vars}
        >
          <span className="pull-star" />
        </span>
      ))}
    </div>
  )
}

/* Dinero: uma curva de rendimento desenhada sobre as linhas de referência. */
function CurveCover() {
  const gradientId = `curve-${useId().replace(/[^\w-]/g, '')}`
  return (
    <>
      <svg className="curve-svg" viewBox="0 0 400 160" preserveAspectRatio="none">
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--dn-green)" stopOpacity="0.38" />
            <stop offset="100%" stopColor="var(--dn-green)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <line className="curve-ref" x1="0" y1="104" x2="400" y2="104" />
        <line className="curve-ref" x1="0" y1="80" x2="400" y2="80" />
        <path
          className="curve-area"
          fill={`url(#${gradientId})`}
          d="M0 132 L40 126 L80 128 L120 114 L160 116 L200 100 L240 92 L280 96 L320 72 L360 60 L400 40 L400 160 L0 160 Z"
        />
        <path
          className="curve-line"
          pathLength={1}
          d="M0 132 L40 126 L80 128 L120 114 L160 116 L200 100 L240 92 L280 96 L320 72 L360 60 L400 40"
        />
      </svg>
      <span className="curve-label curve-label-cdi">CDI</span>
      <span className="curve-label curve-label-selic">Selic</span>
      <span className="curve-dot" />
    </>
  )
}

/* Tomei o remédio?: bloco neo-brutalista, borda grossa e sombra dura. */
function BrutalCover() {
  return (
    <div className="brutal-card">
      <span className="brutal-pill">
        <span />
        <span />
      </span>
      <span className="brutal-check">
        <svg viewBox="0 0 24 24">
          <path pathLength={1} d="M4 12.5 9.5 18 20 6" />
        </svg>
      </span>
    </div>
  )
}

/* Existus RPG: mesa do mestre (grade, névoa, tokens) com um círculo mágico, nas cores do site: azul-noite, ouro e mana. */
function GridCover() {
  return (
    <>
      <span className="gr-fog" />
      <svg className="gr-circle" viewBox="0 0 200 200">
        <circle className="gr-ring" pathLength={1} cx="100" cy="100" r="92" />
        <circle className="gr-ring" pathLength={1} cx="100" cy="100" r="76" />
        <polygon className="gr-star" pathLength={1} points="100,28 142.3,158.2 31.5,77.8 168.5,77.8 57.7,158.2" />
        <circle className="gr-core" cx="100" cy="100" r="9" />
      </svg>
      <span className="gr-token gr-t1" style={{ '--i': 0 } as Vars} />
      <span className="gr-token gr-t2" style={{ '--i': 1 } as Vars} />
      <span className="gr-token gr-t3" style={{ '--i': 2 } as Vars} />
    </>
  )
}

interface ProjectCoverProps {
  project: Project
  className?: string
  /** Liga a capa à transição compartilhada entre cartão e página do projeto. */
  shared?: boolean
}

export function ProjectCover({ project, className = '', shared = false }: ProjectCoverProps) {
  const { cover } = project.identity

  return (
    <div
      className={`cover cover-${cover} ${className}`}
      role="img"
      style={shared ? coverTransitionStyle(project.slug) : undefined}
      aria-label={`${ui.projects.coverLabel}: ${project.title}`}
    >
      {cover === 'shelf' && <ShelfCover address={projectAddress(project)} />}
      {cover === 'versus' && <VersusCover />}
      {cover === 'pull' && <PullCover />}
      {cover === 'curve' && <CurveCover />}
      {cover === 'brutal' && <BrutalCover />}
      {cover === 'grid' && <GridCover />}
    </div>
  )
}
