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

/*
 * Cada capa parte da identidade que o próprio projeto já tem: o ícone, a
 * paleta e o nome nas telas dele. Nada aqui inventa tela, dado ou número.
 */

/* Estanty: o ícone "pilha" (três barras, a do meio vermelha) e o nome em caixa
   alta, no tinta e papel da marca, com a estante embaixo e a faixa vermelha. */
const SPINES: [width: number, height: number, color: string][] = [
  [7, 74, 'var(--es-wood)'],
  [5, 62, 'var(--es-gold)'],
  [9, 82, 'var(--es-teal)'],
  [6, 70, 'var(--es-paper-2)'],
  [8, 88, 'var(--es-red)'],
  [5, 66, 'var(--es-wood)'],
  [10, 78, 'var(--es-green)'],
  [6, 58, 'var(--es-gold)'],
  [7, 84, 'var(--es-paper-2)'],
  [5, 72, 'var(--es-red)'],
  [9, 64, 'var(--es-teal)'],
  [6, 80, 'var(--es-wood)'],
  [8, 69, 'var(--es-gold)'],
  [5, 86, 'var(--es-paper-2)'],
  [7, 60, 'var(--es-green)'],
  [6, 76, 'var(--es-wood)'],
]

function ShelfCover({ address }: { address: string | undefined }) {
  return (
    <>
      <span className="shelf-lines" />
      <div className="shelf-lockup">
        <svg className="shelf-mark" viewBox="0 0 100 100" aria-hidden="true">
          <rect x="6" y="13" width="88" height="21" rx="6" />
          <rect className="is-red" x="6" y="40" width="69" height="21" rx="6" />
          <rect x="6" y="67" width="88" height="21" rx="6" />
        </svg>
        <span className="shelf-word">Estanty</span>
        <span className="shelf-tick" />
      </div>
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

/* Hit Confirm: o ícone do app (disco P1 magenta × P2 ciano, cortado na diagonal,
   com um anel) no meio de uma tela de luta: barras de vida e comando ↓ ↘ → + P. */
const INPUTS = [90, 45, 0] as const

function InputArrow({ deg }: { deg: number }) {
  return (
    <svg viewBox="0 0 24 24" style={{ rotate: `${deg}deg` }} aria-hidden="true">
      <path d="M4 12h15m-6-6 6 6-6 6" />
    </svg>
  )
}

function VersusCover() {
  return (
    <>
      <span className="vs-side vs-p1" />
      <span className="vs-side vs-p2" />
      <span className="vs-dots" />
      <span className="vs-lines" />
      <span className="vs-hud vs-hud-1" style={{ '--fill': 0.84 } as Vars}>
        <span />
      </span>
      <span className="vs-hud vs-hud-2" style={{ '--fill': 0.62 } as Vars}>
        <span />
      </span>
      <span className="vs-inputs">
        {INPUTS.map((deg, index) => (
          <span key={deg} className="vs-chip" style={{ '--i': index } as Vars}>
            <InputArrow deg={deg} />
          </span>
        ))}
        <span className="vs-chip vs-chip-btn" style={{ '--i': INPUTS.length } as Vars}>
          P
        </span>
      </span>
      <svg className="vs-splash" viewBox="0 0 100 100" aria-hidden="true">
        <rect width="100" height="100" rx="22" fill="#101113" />
        <path d="M70.71 21.79A35 35 0 0 0 21.79 70.71Z" fill="#ff3d8b" />
        <path d="M73.99 24.51A35 35 0 1 1 24.51 73.99Z" fill="#27d3f2" />
        <circle cx="50" cy="50" r="21.5" fill="none" stroke="#fff" strokeOpacity="0.45" strokeWidth="3.6" />
      </svg>
      <span className="vs-word vs-hit">Hit</span>
      <span className="vs-word vs-confirm">Confirm</span>
    </>
  )
}

/* Helper: o brilho de quatro pontas da marca (azul → roxo → ouro) e uma tiragem
   de cartas na escala de raridade, com a barra de progresso embaixo. */
const PULL = ['var(--r3)', 'var(--r4)', 'var(--r3)', 'var(--r5)', 'var(--r4)']

function PullCover() {
  return (
    <>
      <span className="pull-logo">
        <span className="spark-mark" />
        Helper
      </span>
      <div className="pull-row">
        {PULL.map((color, index) => {
          const gold = color === 'var(--r5)'
          return (
            <span key={index} className={`pull-card${gold ? ' is-gold' : ''}`} style={{ '--rc': color, '--i': index } as Vars}>
              {gold && <span className="pull-rays" />}
              <span className="pull-gem spark-mark" />
              <span className="pull-foil" />
              <span className="pull-star" />
              {gold && (
                <>
                  <span className="pull-spark pull-spark-a" />
                  <span className="pull-spark pull-spark-b" />
                  <span className="pull-spark pull-spark-c" />
                </>
              )}
            </span>
          )
        })}
      </div>
      <span className="pull-meter">
        {Array.from({ length: 10 }, (_, index) => (
          <span key={index} className={index < 7 ? 'is-on' : ''} style={{ '--i': index } as Vars} />
        ))}
      </span>
    </>
  )
}

/* Dinero: candles verde e vermelho com a linha de tendência azul e o ponto de
   destaque, como no ícone, sobre as linhas de referência (Selic e CDI). */
const CANDLE_COUNT = 14
const CANDLES = Array.from({ length: CANDLE_COUNT }, (_, index) => {
  const mid = 84 - index * 5.2
  const down = index === 1 || index === 4 || index === 7 || index === 10
  const open = down ? mid - 3 : mid + 7
  const close = down ? mid + 7 : mid - 5
  return {
    up: !down,
    high: Math.min(open, close) - 6,
    low: Math.max(open, close) + 5,
    top: Math.min(open, close),
    bottom: Math.max(open, close),
    trend: mid - 1,
  }
})
const VOLUME = [34, 52, 28, 60, 44, 38, 70, 48, 56, 30, 64, 42, 74, 50]
const TREND_POINTS = CANDLES.map((candle, index) => `${(((index + 0.5) / CANDLE_COUNT) * 100).toFixed(1)} ${candle.trend.toFixed(1)}`)
const LAST_TREND = CANDLES[CANDLES.length - 1]

function CurveCover() {
  const gradientId = `trend-${useId().replace(/[^\w-]/g, '')}`
  return (
    <>
      <span className="curve-vol" aria-hidden="true">
        {VOLUME.map((height, index) => (
          <span key={index} style={{ '--h': `${height}%`, '--i': index } as Vars} />
        ))}
      </span>
      <div className="curve-chart">
        <svg className="curve-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#2962ff" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#5b8cff" stopOpacity="1" />
            </linearGradient>
          </defs>
          <line className="curve-ref" x1="0" y1="58" x2="100" y2="58" />
          <line className="curve-ref" x1="0" y1="68" x2="100" y2="68" />
        </svg>
        <div className="curve-candles">
          {CANDLES.map((candle, index) => (
            <span
              key={index}
              className={`candle ${candle.up ? 'is-up' : 'is-down'}`}
              style={
                {
                  '--hi': `${candle.high}%`,
                  '--lo': `${100 - candle.low}%`,
                  '--bt': `${candle.top}%`,
                  '--bb': `${100 - candle.bottom}%`,
                  '--i': index,
                } as Vars
              }
            />
          ))}
        </div>
        <svg className="curve-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path className="curve-line" pathLength={1} stroke={`url(#${gradientId})`} d={`M${TREND_POINTS.join(' L')}`} />
        </svg>
        <span className="curve-label curve-label-selic">Selic</span>
        <span className="curve-label curve-label-cdi">CDI</span>
        <span
          className="curve-dot"
          style={{ left: `${(((CANDLE_COUNT - 0.5) / CANDLE_COUNT) * 100).toFixed(1)}%`, top: `${LAST_TREND?.trend ?? 15}%` }}
        />
      </div>
      <span className="curve-gates" aria-hidden="true">
        {[0, 1, 2, 3].map((index) => (
          <span key={index} className="curve-gate" style={{ '--i': index } as Vars}>
            <svg viewBox="0 0 24 24">
              <path d="M5 12.5 10 17.5 19 7" />
            </svg>
          </span>
        ))}
        <span className="curve-gates-label">4 gates</span>
      </span>
    </>
  )
}

/* dosed: a cápsula verde e branca com brilhos do ícone, o selo "dos|ed" e o
   calendário do mês, em cores chapadas, borda grossa e sombra dura. */
const CALENDAR_DONE = new Set([0, 1, 2, 4, 5, 7, 8, 9, 11, 12, 14, 15])
const CALENDAR_TODAY = 16
const SPARKLE = 'M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6z'

function BrutalCover() {
  return (
    <>
      <span className="brutal-logo">
        <span>dos</span>
        <span>ed</span>
      </span>
      <div className="brutal-cal">
        <span className="brutal-cal-head" />
        <span className="brutal-cal-grid">
          {Array.from({ length: 21 }, (_, index) => (
            <span
              key={index}
              className={CALENDAR_DONE.has(index) ? 'is-done' : index === CALENDAR_TODAY ? 'is-today' : ''}
              style={{ '--i': index } as Vars}
            />
          ))}
        </span>
      </div>
      <div className="brutal-card">
        <svg className="brutal-spark brutal-spark-a" viewBox="0 0 24 24" aria-hidden="true">
          <path d={SPARKLE} />
        </svg>
        <svg className="brutal-spark brutal-spark-b" viewBox="0 0 24 24" aria-hidden="true">
          <path d={SPARKLE} />
        </svg>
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
    </>
  )
}

/* Existus RPG: o emblema em pixel art do site (anel ciano, cruz dourada) sobre a
   mesa do mestre: grade, água e muro, luz de tocha, tokens, régua e um d20. */
const EMBLEM = [
  '...#####...',
  '.##cccccc#.',
  '.#c.....c#.',
  '#c...y...c#',
  '#c..yyy..c#',
  '#c.yyyyy.c#',
  '#c..yyy..c#',
  '#c...y...c#',
  '.#c.....c#.',
  '.##cccccc#.',
  '...#####...',
]

function GridCover() {
  return (
    <>
      <span className="gr-torch" />
      <span className="gr-tile gr-water" />
      <span className="gr-tile gr-wall" />
      <span className="gr-fog" />
      <svg className="gr-ruler" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <line x1="77" y1="22" x2="84" y2="72" />
      </svg>
      <svg className="gr-d20" viewBox="0 0 48 48" aria-hidden="true">
        <polygon points="24,3 43,14 43,34 24,45 5,34 5,14" />
        <polygon points="24,13 34,30 14,30" />
        <path d="M24 3v10M43 14 34 30M5 14l9 16M43 34 34 30M5 34l9-4M24 45V30" />
      </svg>
      <svg className="gr-emblem" viewBox="0 0 11 11" shapeRendering="crispEdges" aria-hidden="true">
        {EMBLEM.flatMap((row, y) =>
          [...row].map((cell, x) =>
            cell === '.' ? null : <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" className={`px-${cell === '#' ? 'o' : cell}`} />,
          ),
        )}
      </svg>
      <span className="gr-token gr-t1" style={{ '--i': 0 } as Vars} />
      <span className="gr-token gr-t2" style={{ '--i': 1 } as Vars} />
      <span className="gr-token gr-t3" style={{ '--i': 2 } as Vars} />
    </>
  )
}

function PulseCover() {
  return (
    <>
      <svg className="pl-line" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <polyline pathLength="1" points="0,64 20,64 25,52 30,74 36,40 41,64 66,64 70,58 74,68 78,64 100,64" />
      </svg>
      <span className="pl-rows">
        <span className="pl-row" style={{ '--c': '#10b981', '--w': '82%', '--i': 0 } as Vars} />
        <span className="pl-row" style={{ '--c': '#fbbf24', '--w': '54%', '--i': 1 } as Vars} />
        <span className="pl-row" style={{ '--c': '#f43f5e', '--w': '30%', '--i': 2 } as Vars} />
      </span>
      <span className="pl-hook">HMAC</span>
    </>
  )
}

/* Grimório 5e: o emblema do site (hexágono e losango em latão sobre vinho) na
   capa do livro, com uma ficha de pergaminho saindo dela. */
function TomeCover() {
  return (
    <>
      <span className="tm-frame" />
      <span className="tm-sheet">
        <span className="tm-stats">
          {Array.from({ length: 6 }, (_, index) => (
            <svg key={index} viewBox="0 0 64 64" style={{ '--i': index } as Vars} aria-hidden="true">
              <polygon points="32,8 54,22 54,42 32,56 10,42 10,22" />
            </svg>
          ))}
        </span>
        <span className="tm-lines" />
      </span>
      <span className="tm-lockup">
        <svg className="tm-emblem" viewBox="6 4 52 56" aria-hidden="true">
          <polygon className="tm-hex" pathLength={1} points="32,8 54,22 54,42 32,56 10,42 10,22" />
          <polygon className="tm-gem" points="32,16 46,32 32,48 18,32" />
        </svg>
        <span className="tm-word">Grimório 5e</span>
      </span>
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
      {cover === 'pulse' && <PulseCover />}
      {cover === 'tome' && <TomeCover />}
    </div>
  )
}
