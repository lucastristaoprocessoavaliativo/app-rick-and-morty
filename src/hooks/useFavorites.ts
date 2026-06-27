import { useCallback, useEffect, useState } from 'react'
import { FAVORITES_STORAGE_KEY } from '../utils/constants'
import { getStorageItem, setStorageItem } from '../utils/storage'

export function useFavorites() {
  const [favorites, setFavorites] = useState<number[]>(() =>
    getStorageItem<number[]>(FAVORITES_STORAGE_KEY, []),
  )

  useEffect(() => {
    setStorageItem(FAVORITES_STORAGE_KEY, favorites)
  }, [favorites])

  const toggleFavorite = useCallback((id: number) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }, [])

  const isFavorite = useCallback(
    (id: number) => favorites.includes(id),
    [favorites],
  )

  return { favorites, toggleFavorite, isFavorite }
}
