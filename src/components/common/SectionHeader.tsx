interface SectionHeaderProps {
  index: string
  label: string
  title: string
  description?: string
  align?: 'left' | 'center'
}

export function SectionHeader({
  index,
  label,
  title,
  description,
  align = 'left',
}: SectionHeaderProps) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <div
        className={`mb-4 flex items-center gap-3 ${align === 'center' ? 'justify-center' : ''}`}
      >
        <span className="section-index">{index}</span>
        <span
          className="h-px w-8"
          style={{ backgroundColor: 'var(--border-strong)' }}
          aria-hidden="true"
        />
        <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
          {label}
        </span>
      </div>
      <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-[var(--text-primary)] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)] sm:text-[1.03rem]">
          {description}
        </p>
      )}
    </div>
  )
}
