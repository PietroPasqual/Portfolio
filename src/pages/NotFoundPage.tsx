import { Link } from 'react-router-dom'
import { ui } from '../data/ui'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { buttonPrimary, container } from '../lib/styles'

export default function NotFoundPage() {
  useDocumentTitle(ui.notFound.title)

  return (
    <section className={`${container} py-28`} aria-labelledby="nao-encontrado-titulo">
      <p className="font-mono text-muted">404</p>
      <h1 id="nao-encontrado-titulo" className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
        {ui.notFound.title}
      </h1>
      <p className="mt-4 max-w-[50ch] text-lg text-muted">{ui.notFound.text}</p>
      <Link to="/" className={`${buttonPrimary} mt-8`}>
        {ui.notFound.back}
      </Link>
    </section>
  )
}
