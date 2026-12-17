import { isPending } from '../../data/types'

/** Texto que destaca visualmente marcadores [PREENCHER] ainda não resolvidos. */
export function PendingText({ value }: { value: string }) {
  if (!isPending(value)) return <>{value}</>
  return (
    <span className="rounded-sm border border-dashed border-border px-1 font-mono text-[0.85em] text-muted" data-pending="true">
      {value}
    </span>
  )
}
