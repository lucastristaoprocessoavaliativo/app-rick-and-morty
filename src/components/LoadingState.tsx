export function LoadingState({ message = 'Carregando personagens...' }: { message?: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-64 flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-[var(--border)] bg-[var(--surface)] p-8"
    >
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-[var(--border)] border-t-[var(--accent)]" />
      <p className="font-display text-lg text-[var(--text-secondary)]">{message}</p>
    </div>
  )
}
