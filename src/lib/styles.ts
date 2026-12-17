/** Classes compartilhadas para ações (links e botões). */
const base =
  'inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-[0.95rem] font-medium leading-none transition-colors'

export const buttonPrimary = `${base} bg-accent text-bg hover:bg-fg`
export const buttonSecondary = `${base} border border-border text-fg hover:border-accent hover:text-accent`
export const buttonPending = `${base} cursor-not-allowed border border-dashed border-border text-muted`
export const textLink =
  'font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:decoration-accent'
export const container = 'mx-auto w-full max-w-5xl px-5 sm:px-8'
