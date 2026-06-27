interface EmptyStateProps {
  title?: string
  description?: string
}

export function EmptyState({
  title = 'Nenhum personagem encontrado',
  description = 'Tente ajustar os filtros ou buscar por outro nome.',
}: EmptyStateProps) {
  return (
    <div className="flex min-h-64 flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-[var(--border)] bg-[var(--surface)] p-8 text-center">
      <span className="text-4xl" aria-hidden="true">
        🔍
      </span>
      <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">{title}</h2>
      <p className="max-w-md text-[var(--text-secondary)]">{description}</p>
    </div>
  )
}
