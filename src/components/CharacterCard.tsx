import { Link } from 'react-router-dom'
import type { Character } from '../types/character'
import { FavoriteButton } from './FavoriteButton'
import { StatusBadge } from './StatusBadge'

interface CharacterCardProps {
  character: Character
  isFavorite: boolean
  onToggleFavorite: (id: number) => void
}

export function CharacterCard({ character, isFavorite, onToggleFavorite }: CharacterCardProps) {
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-lg transition duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-[0_0_24px_var(--glow)]">
      <div className="absolute top-3 right-3 z-10">
        <FavoriteButton
          isFavorite={isFavorite}
          onToggle={() => onToggleFavorite(character.id)}
          size="sm"
        />
      </div>

      <Link to={`/character/${character.id}`} className="block">
        <div className="relative aspect-square overflow-hidden bg-[var(--surface-muted)]">
          <img
            src={character.image}
            alt={character.name}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
        </div>

        <div className="space-y-2 p-4">
          <h3 className="font-display text-lg font-bold tracking-wide text-[var(--text-primary)]">
            {character.name}
          </h3>
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge status={character.status} />
            <span className="text-sm text-[var(--text-secondary)]">{character.species}</span>
          </div>
        </div>
      </Link>
    </article>
  )
}
