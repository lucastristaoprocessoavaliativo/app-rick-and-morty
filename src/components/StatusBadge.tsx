import type { CharacterStatus } from '../types/character'

const STATUS_STYLES: Record<CharacterStatus, string> = {
  Alive: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40',
  Dead: 'bg-rose-500/20 text-rose-300 border-rose-400/40',
  unknown: 'bg-amber-500/20 text-amber-300 border-amber-400/40',
}

const STATUS_LABELS: Record<CharacterStatus, string> = {
  Alive: 'Vivo',
  Dead: 'Morto',
  unknown: 'Desconhecido',
}

interface StatusBadgeProps {
  status: CharacterStatus
}

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold tracking-wide uppercase ${STATUS_STYLES[status]}`}
    >
      {STATUS_LABELS[status]}
    </span>
  )
}
