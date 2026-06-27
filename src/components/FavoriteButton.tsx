interface FavoriteButtonProps {
  isFavorite: boolean
  onToggle: () => void
  size?: 'sm' | 'md'
}

export function FavoriteButton({ isFavorite, onToggle, size = 'md' }: FavoriteButtonProps) {
  const sizeClasses = size === 'sm' ? 'h-8 w-8 text-base' : 'h-10 w-10 text-lg'

  return (
    <button
      type="button"
      aria-label={isFavorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
      aria-pressed={isFavorite}
      onClick={(event) => {
        event.preventDefault()
        event.stopPropagation()
        onToggle()
      }}
      className={`${sizeClasses} inline-flex items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--accent)] transition hover:scale-110 hover:border-[var(--accent)] hover:shadow-[0_0_16px_var(--glow)]`}
    >
      {isFavorite ? '★' : '☆'}
    </button>
  )
}
