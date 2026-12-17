export function TechBadge({ name }: { name: string }) {
  return (
    <li className="rounded-sm bg-accent-soft px-2 py-1 font-mono text-[0.78rem] leading-none text-fg">{name}</li>
  )
}

export function TechBadgeList({ items, label }: { items: string[]; label?: string }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label={label}>
      {items.map((item) => (
        <TechBadge key={item} name={item} />
      ))}
    </ul>
  )
}
