import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { useFavorites } from './hooks/useFavorites'
import { useTheme } from './hooks/useTheme'
import { CharacterDetailPage } from './pages/CharacterDetailPage'
import { FavoritesPage } from './pages/FavoritesPage'
import { HomePage } from './pages/HomePage'

export default function App() {
  const { theme, toggleTheme } = useTheme()
  const { favorites, toggleFavorite, isFavorite } = useFavorites()

  return (
    <BrowserRouter>
      <Routes>
        <Route
          element={
            <Layout
              theme={theme}
              onToggleTheme={toggleTheme}
              favoritesCount={favorites.length}
            />
          }
        >
          <Route
            index
            element={
              <HomePage isFavorite={isFavorite} onToggleFavorite={toggleFavorite} />
            }
          />
          <Route
            path="character/:id"
            element={
              <CharacterDetailPage
                isFavorite={isFavorite}
                onToggleFavorite={toggleFavorite}
              />
            }
          />
          <Route
            path="favorites"
            element={
              <FavoritesPage
                favorites={favorites}
                isFavorite={isFavorite}
                onToggleFavorite={toggleFavorite}
              />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
