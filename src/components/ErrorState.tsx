interface ErrorStateProps {
  message?: string
  onRetry?: () => void
}

export function ErrorState({
  message = 'Não foi possível carregar os dados. Tente novamente.',
  onRetry,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className="flex min-h-64 flex-col items-center justify-center gap-4 rounded-2xl border border-rose-400/30 bg-rose-500/10 p-8 text-center"
    >
      <span className="text-4xl" aria-hidden="true">
        ⚠
      </span>
      <p className="max-w-md text-[var(--text-primary)]">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="rounded-xl bg-[var(--accent)] px-5 py-2.5 font-semibold text-black transition hover:brightness-110"
        >
          Tentar novamente
        </button>
      )}
    </div>
  )
}
