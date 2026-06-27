import { Link, useParams } from 'react-router-dom'
import { isAxiosError } from 'axios'
import { EmptyState } from '../components/EmptyState'
import { ErrorState } from '../components/ErrorState'
import { FavoriteButton } from '../components/FavoriteButton'
import { LoadingState } from '../components/LoadingState'
import { StatusBadge } from '../components/StatusBadge'
import { useCharacter } from '../hooks/useCharacters'

interface CharacterDetailPageProps {
  isFavorite: (id: number) => boolean
  onToggleFavorite: (id: number) => void
}

export function CharacterDetailPage({ isFavorite, onToggleFavorite }: CharacterDetailPageProps) {
  const { id } = useParams<{ id: string }>()
  const characterId = Number(id)
  const { data: character, isLoading, isError, error, refetch } = useCharacter(characterId)

  if (!Number.isFinite(characterId) || characterId <= 0) {
    return <EmptyState title="Personagem inválido" description="O ID informado não é válido." />
  }

  if (isLoading) return <LoadingState message="Carregando detalhes..." />

  if (isError) {
    const message = isAxiosError(error) && error.response?.status === 404
      ? 'Personagem não encontrado.'
      : 'Erro ao carregar detalhes do personagem.'

    return <ErrorState message={message} onRetry={() => refetch()} />
  }

  if (!character) return null

  return (
    <div className="space-y-6">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)] hover:underline"
      >
        ← Voltar para lista
      </Link>

      <article className="overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl">
        <div className="grid gap-0 md:grid-cols-[320px_1fr]">
          <div className="relative bg-[var(--surface-muted)]">
            <img
              src={character.image}
              alt={character.name}
              className="h-full w-full object-cover md:min-h-[420px]"
            />
          </div>

          <div className="space-y-6 p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-3">
                <h2 className="font-display text-3xl font-black sm:text-4xl">{character.name}</h2>
                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge status={character.status} />
                  <span className="rounded-full border border-[var(--border)] px-3 py-1 text-sm">
                    {character.species}
                  </span>
                </div>
              </div>
              <FavoriteButton
                isFavorite={isFavorite(character.id)}
                onToggle={() => onToggleFavorite(character.id)}
              />
            </div>

            <dl className="grid gap-4 sm:grid-cols-2">
              <DetailItem label="Gênero" value={character.gender} />
              <DetailItem label="Tipo" value={character.type || 'N/A'} />
              <DetailItem label="Origem" value={character.origin.name} />
              <DetailItem label="Localização atual" value={character.location.name} />
              <DetailItem
                label="Episódios"
                value={`${character.episode.length} episódio(s)`}
              />
            </dl>
          </div>
        </div>
      </article>
    </div>
  )
}

function DetailItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-4">
      <dt className="text-xs font-semibold tracking-widest text-[var(--text-secondary)] uppercase">
        {label}
      </dt>
      <dd className="mt-1 text-lg font-semibold text-[var(--text-primary)]">{value}</dd>
    </div>
  )
}
