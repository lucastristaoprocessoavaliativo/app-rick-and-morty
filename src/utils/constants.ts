import type { CharacterStatus } from '../types/character'

export const API_BASE_URL = 'https://rickandmortyapi.com/api'

export const STATUS_OPTIONS: { label: string; value: CharacterStatus | '' }[] = [
  { label: 'Todos os status', value: '' },
  { label: 'Vivo', value: 'Alive' },
  { label: 'Morto', value: 'Dead' },
  { label: 'Desconhecido', value: 'unknown' },
]

export const SPECIES_OPTIONS = [
  { label: 'Todas as espécies', value: '' },
  { label: 'Humano', value: 'Human' },
  { label: 'Alienígena', value: 'Alien' },
  { label: 'Humanoide', value: 'Humanoid' },
  { label: 'Robô', value: 'Robot' },
  { label: 'Animal', value: 'Animal' },
  { label: 'Doença', value: 'Disease' },
  { label: 'Mito', value: 'Mythological Creature' },
]

export const FAVORITES_STORAGE_KEY = 'rick-morty-favorites'
export const THEME_STORAGE_KEY = 'rick-morty-theme'
