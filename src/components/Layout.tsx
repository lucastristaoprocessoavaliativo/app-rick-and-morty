import { NavLink, Outlet } from 'react-router-dom'
import type { Theme } from '../hooks/useTheme'
import { ThemeToggle } from './ThemeToggle'

interface LayoutProps {
  theme: Theme
  onToggleTheme: () => void
  favoritesCount: number
}

export function Layout({ theme, onToggleTheme, favoritesCount }: LayoutProps) {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)]">
      <div className="pointer-events-none fixed inset-0 portal-bg" aria-hidden="true" />

      <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--bg)]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.3em] text-[var(--accent)] uppercase">
              Multiverso
            </p>
            <h1 className="font-display text-2xl font-black tracking-wide sm:text-3xl">
              Rick & Morty Explorer
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <nav className="flex items-center gap-2">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `rounded-xl px-3 py-2 text-sm font-semibold transition ${
                    isActive
                      ? 'bg-[var(--accent)] text-black'
                      : 'border border-[var(--border)] hover:border-[var(--accent)]'
                  }`
                }
              >
                Personagens
              </NavLink>
              <NavLink
                to="/favorites"
                className={({ isActive }) =>
                  `rounded-xl px-3 py-2 text-sm font-semibold transition ${
                    isActive
                      ? 'bg-[var(--accent)] text-black'
                      : 'border border-[var(--border)] hover:border-[var(--accent)]'
                  }`
                }
              >
                Favoritos ({favoritesCount})
              </NavLink>
            </nav>
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          </div>
        </div>
      </header>

      <main className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <Outlet />
      </main>

      <footer className="border-t border-[var(--border)] py-6 text-center text-sm text-[var(--text-secondary)]">
        Dados fornecidos por{' '}
        <a
          href="https://rickandmortyapi.com"
          target="_blank"
          rel="noreferrer"
          className="text-[var(--accent)] hover:underline"
        >
          Rick and Morty API
        </a>
      </footer>
    </div>
  )
}
