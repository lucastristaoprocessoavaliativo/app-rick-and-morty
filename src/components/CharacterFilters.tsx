import type { CharacterFilters as Filters, CharacterStatus } from '../types/character'
import { SPECIES_OPTIONS, STATUS_OPTIONS } from '../utils/constants'

interface CharacterFiltersProps {
  filters: Filters
  onChange: (filters: Filters) => void
}

export function CharacterFilters({ filters, onChange }: CharacterFiltersProps) {
  const update = (partial: Partial<Filters>) => {
    onChange({ ...filters, ...partial, page: 1 })
  }

  return (
    <section
      aria-label="Filtros de personagens"
      className="grid gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-lg md:grid-cols-3"
    >
      <label className="flex flex-col gap-1.5">
        <span className="text-xs font-semibold tracking-widest text-[var(--text-secondary)] uppercase">
          Buscar por nome
        </span>
        <input
          type="search"
          placeholder="Ex: Rick, Morty..."
          value={filters.name ?? ''}
          onChange={(event) => update({ name: event.target.value })}
          className="rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-2.5 text-[var(--text-primary)] outline-none transition focus:border-[var(--accent)] focus:shadow-[0_0_12px_var(--glow)]"
        />
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="text-xs font-semibold tracking-widest text-[var(--text-secondary)] uppercase">
          Status
        </span>
        <select
          value={filters.status ?? ''}
          onChange={(event) => update({ status: event.target.value as CharacterStatus | '' })}
          className="rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-2.5 text-[var(--text-primary)] outline-none transition focus:border-[var(--accent)]"
        >
          {STATUS_OPTIONS.map((option) => (
            <option key={option.value || 'all'} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="text-xs font-semibold tracking-widest text-[var(--text-secondary)] uppercase">
          Espécie
        </span>
        <select
          value={filters.species ?? ''}
          onChange={(event) => update({ species: event.target.value })}
          className="rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-2.5 text-[var(--text-primary)] outline-none transition focus:border-[var(--accent)]"
        >
          {SPECIES_OPTIONS.map((option) => (
            <option key={option.value || 'all'} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>
    </section>
  )
}
