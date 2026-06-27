import { useEffect, useState } from 'react'
import { THEME_STORAGE_KEY } from '../utils/constants'
import { getStorageItem, setStorageItem } from '../utils/storage'

export type Theme = 'light' | 'dark'

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() =>
    getStorageItem<Theme>(THEME_STORAGE_KEY, 'dark'),
  )

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    setStorageItem(THEME_STORAGE_KEY, theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  return { theme, toggleTheme }
}
