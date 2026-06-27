import { useQueries } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { CharacterCard } from '../components/CharacterCard'
import { EmptyState } from '../components/EmptyState'
import { LoadingState } from '../components/LoadingState'
import { fetchCharacterById } from '../services/api'

interface FavoritesPageProps {
  favorites: number[]
  isFavorite: (id: number) => boolean
  onToggleFavorite: (id: number) => void
}

export function FavoritesPage({ favorites, isFavorite, onToggleFavorite }: FavoritesPageProps) {
  const queries = useQueries({
    queries: favorites.map((id) => ({
      queryKey: ['character', id],
      queryFn: () => fetchCharacterById(id),
    })),
  })

  if (favorites.length === 0) {
    return (
      <div className="space-y-6">
        <h2 className="font-display text-3xl font-bold">Favoritos</h2>
        <EmptyState
          title="Nenhum favorito ainda"
          description="Adicione personagens aos favoritos clicando na estrela nos cards."
        />
        <div className="text-center">
          <Link
            to="/"
            className="inline-flex rounded-xl bg-[var(--accent)] px-5 py-2.5 font-semibold text-black transition hover:brightness-110"
          >
            Explorar personagens
          </Link>
        </div>
      </div>
    )
  }

  const isLoading = queries.some((query) => query.isLoading)
  const characters = queries.map((query) => query.data).filter(Boolean)

  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <h2 className="font-display text-3xl font-bold">Favoritos</h2>
        <p className="text-[var(--text-secondary)]">
          {favorites.length} personagem(ns) salvo(s) no seu dispositivo.
        </p>
      </section>

      {isLoading && <LoadingState message="Carregando favoritos..." />}

      {!isLoading && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {characters.map(
            (character) =>
              character && (
                <CharacterCard
                  key={character.id}
                  character={character}
                  isFavorite={isFavorite(character.id)}
                  onToggleFavorite={onToggleFavorite}
                />
              ),
          )}
        </div>
      )}
    </div>
  )
}
