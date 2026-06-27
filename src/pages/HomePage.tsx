import { useEffect, useMemo, useState } from 'react'
import { isAxiosError } from 'axios'
import { CharacterCard } from '../components/CharacterCard'
import { CharacterFilters } from '../components/CharacterFilters'
import { EmptyState } from '../components/EmptyState'
import { ErrorState } from '../components/ErrorState'
import { LoadingState } from '../components/LoadingState'
import { Pagination } from '../components/Pagination'
import { useCharacters } from '../hooks/useCharacters'
import type { CharacterFilters as Filters } from '../types/character'

interface HomePageProps {
  isFavorite: (id: number) => boolean
  onToggleFavorite: (id: number) => void
}

export function HomePage({ isFavorite, onToggleFavorite }: HomePageProps) {
  const [filters, setFilters] = useState<Filters>({ page: 1 })
  const [debouncedName, setDebouncedName] = useState('')

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedName(filters.name ?? '')
    }, 400)

    return () => window.clearTimeout(timer)
  }, [filters.name])

  const queryFilters = useMemo(
    () => ({
      ...filters,
      name: debouncedName,
    }),
    [filters, debouncedName],
  )

  const { data, isLoading, isError, error, refetch, isFetching } = useCharacters(queryFilters)

  const errorMessage = isAxiosError(error) && error.response?.status === 404
    ? 'Nenhum personagem corresponde à sua busca.'
    : 'Erro ao carregar personagens. Verifique sua conexão.'

  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <h2 className="font-display text-3xl font-bold">Personagens</h2>
        <p className="max-w-2xl text-[var(--text-secondary)]">
          Explore o multiverso: busque, filtre e salve seus personagens favoritos.
        </p>
      </section>

      <CharacterFilters filters={filters} onChange={setFilters} />

      {isLoading && <LoadingState />}

      {isError && !isLoading && (
        <ErrorState
          message={errorMessage}
          onRetry={() => refetch()}
        />
      )}

      {!isLoading && !isError && data && data.results.length === 0 && <EmptyState />}

      {!isLoading && !isError && data && data.results.length > 0 && (
        <>
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm text-[var(--text-secondary)]">
              {data.info.count} personagem(ns) encontrado(s)
              {isFetching && !isLoading ? ' · atualizando...' : ''}
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {data.results.map((character) => (
              <CharacterCard
                key={character.id}
                character={character}
                isFavorite={isFavorite(character.id)}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </div>

          <Pagination
            currentPage={filters.page ?? 1}
            totalPages={data.info.pages}
            onPageChange={(page) => setFilters((prev) => ({ ...prev, page }))}
          />
        </>
      )}
    </div>
  )
}
