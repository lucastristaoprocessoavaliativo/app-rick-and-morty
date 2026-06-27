import { useQuery } from '@tanstack/react-query'
import { fetchCharacterById, fetchCharacters } from '../services/api'
import type { CharacterFilters } from '../types/character'

export function useCharacters(filters: CharacterFilters) {
  return useQuery({
    queryKey: ['characters', filters],
    queryFn: () => fetchCharacters(filters),
    placeholderData: (previous) => previous,
  })
}

export function useCharacter(id: number) {
  return useQuery({
    queryKey: ['character', id],
    queryFn: () => fetchCharacterById(id),
    enabled: Number.isFinite(id) && id > 0,
  })
}
