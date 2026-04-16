import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import CircularProgress from '@mui/material/CircularProgress'
import Container from '@mui/material/Container'
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'
import { useEffect, useState } from 'react'
import { fetchTopAnime, searchAnime } from '../../api/animeApi'
import { AnimeCard } from '../../components/AnimeCard/AnimeCard'
import {
  AnimeFilters,
  type AnimeFilterValues,
} from '../../components/AnimeFilters/AnimeFilters'
import { SearchBar } from '../../components/SearchBar/SearchBar'
import { useDebouncedValue } from '../../hooks/useDebouncedValue'
import { fullPageContainerSx } from '../../theme/appTheme'
import { getAxiosErrorMessage } from '../../utils/getAxiosErrorMessage'
import type { Anime } from '../../types/anime'

const SEARCH_DEBOUNCE_MS = 450

const defaultFilters: AnimeFilterValues = {
  year: '',
  type: '',
  status: '',
}

export function Home() {
  const [searchInput, setSearchInput] = useState('')
  const debouncedQuery = useDebouncedValue(searchInput, SEARCH_DEBOUNCE_MS)
  const [filters, setFilters] = useState<AnimeFilterValues>(defaultFilters)

  const [topAnimes, setTopAnimes] = useState<Anime[]>([])
  const [topLoading, setTopLoading] = useState(true)
  const [topError, setTopError] = useState<string | null>(null)

  const [searchResults, setSearchResults] = useState<Anime[]>([])
  const [searchLoading, setSearchLoading] = useState(false)
  const [searchError, setSearchError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    setTopLoading(true)
    setTopError(null)
    fetchTopAnime()
      .then((list) => {
        if (!cancelled) setTopAnimes(list)
      })
      .catch((err: unknown) => {
        if (!cancelled) setTopError(getAxiosErrorMessage(err))
      })
      .finally(() => {
        if (!cancelled) setTopLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    const q = debouncedQuery.trim()
    if (q.length === 0) {
      setSearchResults([])
      setSearchError(null)
      setSearchLoading(false)
      return
    }

    let cancelled = false
    setSearchLoading(true)
    setSearchError(null)
    searchAnime(q, {
      year: filters.year || undefined,
      type: filters.type || undefined,
      status: filters.status || undefined,
    })
      .then((list) => {
        if (!cancelled) setSearchResults(list)
      })
      .catch((err: unknown) => {
        if (!cancelled) setSearchError(getAxiosErrorMessage(err))
      })
      .finally(() => {
        if (!cancelled) setSearchLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [debouncedQuery, filters.year, filters.type, filters.status])

  const isSearchMode = debouncedQuery.trim().length > 0
  const loading = isSearchMode ? searchLoading : topLoading
  const error = isSearchMode ? searchError : topError
  const list = isSearchMode ? searchResults : topAnimes

  return (
    <Container maxWidth="lg" sx={{ ...fullPageContainerSx, py: 3 }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#fff' }}>
        Anime List
      </Typography>
      <Typography sx={{ mb: 2, color: 'rgba(255,255,255,0.75)' }}>
        Search for your favorite Anime
      </Typography>

      <Box
        sx={{
          mb: 3,
          '& .MuiOutlinedInput-root': {
            bgcolor: 'rgba(255,255,255,0.08)',
            '& fieldset': { borderColor: 'rgba(255,255,255,0.35)' },
            '&:hover fieldset': { borderColor: 'rgba(255,255,255,0.55)' },
            '&.Mui-focused fieldset': { borderColor: 'rgba(255,255,255,0.85)' },
          },
          '& .MuiInputBase-input': { color: '#fff' },
          '& .MuiInputBase-input::placeholder': {
            color: 'rgba(255,255,255,0.5)',
            opacity: 1,
          },
          '& .MuiInputAdornment-root .MuiSvgIcon-root': { color: 'rgba(255,255,255,0.7)' },
        }}
      >
        <SearchBar value={searchInput} onChange={setSearchInput} />
      </Box>

      <AnimeFilters value={filters} onChange={setFilters} />

      {error != null && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {loading ? (
        <Box
          role="status"
          aria-live="polite"
          aria-label="Carregando"
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: 240,
          }}
        >
          <CircularProgress sx={{ color: '#fff' }} />
        </Box>
      ) : (
        <>
          {!isSearchMode && topAnimes.length === 0 && topError == null && (
            <Typography sx={{ color: 'rgba(255,255,255,0.75)' }}>
              Nenhum anime para exibir.
            </Typography>
          )}
          {isSearchMode && searchResults.length === 0 && searchError == null && (
            <Typography sx={{ color: 'rgba(255,255,255,0.75)' }}>
              Nenhum resultado para essa busca.
            </Typography>
          )}
          <Grid container spacing={2}>
            {list.map((anime) => (
              <Grid key={anime.mal_id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                <AnimeCard anime={anime} to={`/anime/${anime.mal_id}`} />
              </Grid>
            ))}
          </Grid>
        </>
      )}
    </Container>
  )
}
