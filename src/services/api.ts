import axios from 'axios'
import type { Character, CharacterFilters, CharactersResponse } from '../types/character'
import { API_BASE_URL } from '../utils/constants'

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
})

export async function fetchCharacters(filters: CharacterFilters = {}): Promise<CharactersResponse> {
  const params: Record<string, string | number> = {}

  if (filters.name?.trim()) params.name = filters.name.trim()
  if (filters.status) params.status = filters.status
  if (filters.species) params.species = filters.species
  if (filters.page) params.page = filters.page

  const { data } = await api.get<CharactersResponse>('/character', { params })
  return data
}

export async function fetchCharacterById(id: number): Promise<Character> {
  const { data } = await api.get<Character>(`/character/${id}`)
  return data
}
