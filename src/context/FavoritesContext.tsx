import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { Anime } from '../types/anime'

const STORAGE_FAVORITES = 'anime-tracker:favorites'
const STORAGE_WATCHED = 'anime-tracker:watched'

function readAnimeList(key: string): Anime[] {
  try {
    const raw = localStorage.getItem(key)
    if (raw == null) return []
    const parsed = JSON.parse(raw) as unknown
    return Array.isArray(parsed) ? (parsed as Anime[]) : []
  } catch {
    return []
  }
}

export interface FavoritesContextValue {
  favorites: Anime[]
  watched: Anime[]
  addFavorite: (anime: Anime) => void
  removeFavorite: (malId: number) => void
  addWatched: (anime: Anime) => void
  removeWatched: (malId: number) => void
}

const FavoritesContext = createContext<FavoritesContextValue | null>(null)

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<Anime[]>(() =>
    readAnimeList(STORAGE_FAVORITES),
  )
  const [watched, setWatched] = useState<Anime[]>(() =>
    readAnimeList(STORAGE_WATCHED),
  )

  useEffect(() => {
    localStorage.setItem(STORAGE_FAVORITES, JSON.stringify(favorites))
  }, [favorites])

  useEffect(() => {
    localStorage.setItem(STORAGE_WATCHED, JSON.stringify(watched))
  }, [watched])

  const addFavorite = useCallback((anime: Anime) => {
    setFavorites((prev) =>
      prev.some((a) => a.mal_id === anime.mal_id) ? prev : [...prev, anime],
    )
  }, [])

  const removeFavorite = useCallback((malId: number) => {
    setFavorites((prev) => prev.filter((a) => a.mal_id !== malId))
  }, [])

  const addWatched = useCallback((anime: Anime) => {
    setWatched((prev) =>
      prev.some((a) => a.mal_id === anime.mal_id) ? prev : [...prev, anime],
    )
  }, [])

  const removeWatched = useCallback((malId: number) => {
    setWatched((prev) => prev.filter((a) => a.mal_id !== malId))
  }, [])

  const value = useMemo<FavoritesContextValue>(
    () => ({
      favorites,
      watched,
      addFavorite,
      removeFavorite,
      addWatched,
      removeWatched,
    }),
    [
      favorites,
      watched,
      addFavorite,
      removeFavorite,
      addWatched,
      removeWatched,
    ],
  )

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavoritesContext(): FavoritesContextValue {
  const ctx = useContext(FavoritesContext)
  if (ctx == null) {
    throw new Error('useFavoritesContext must be used within a FavoritesProvider')
  }
  return ctx
}
