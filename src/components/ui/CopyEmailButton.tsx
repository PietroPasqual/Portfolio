import { Check, Copy } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { ui } from '../../data/ui'
import { buttonPrimary } from '../../lib/styles'

type CopyState = 'idle' | 'copied' | 'failed'

export function CopyEmailButton({ email }: { email: string }) {
  const [state, setState] = useState<CopyState>('idle')
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setState('copied')
    } catch {
      setState('failed')
    }
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setState('idle'), 3000)
  }

  const copied = state === 'copied'

  return (
    <>
      <button type="button" onClick={copy} className={`${buttonPrimary} ${copied ? 'pop' : ''}`}>
        {copied ? <Check aria-hidden="true" size={18} /> : <Copy aria-hidden="true" size={18} />}
        {copied ? ui.contact.copied : ui.contact.copyEmail}
      </button>
      <p aria-live="polite" className="sr-only">
        {state === 'copied' && ui.contact.copied}
        {state === 'failed' && ui.contact.copyFailed}
      </p>
      {state === 'failed' && (
        <p className="basis-full text-sm text-muted" aria-hidden="true">
          {ui.contact.copyFailed}
        </p>
      )}
    </>
  )
}
