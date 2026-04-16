import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined'
import FavoriteIcon from '@mui/icons-material/Favorite'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import CircularProgress from '@mui/material/CircularProgress'
import Container from '@mui/material/Container'
import Divider from '@mui/material/Divider'
import Grid from '@mui/material/Grid'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { fetchAnimeById } from '../../api/animeApi'
import { useFavoritesContext } from '../../context/FavoritesContext'
import { fullPageContainerSx } from '../../theme/appTheme'
import { getAxiosErrorMessage } from '../../utils/getAxiosErrorMessage'
import type { Anime } from '../../types/anime'

export function AnimeDetails() {
  const { id: idParam } = useParams()
  const numericId = idParam != null ? Number(idParam) : NaN
  const validId = Number.isFinite(numericId) && numericId > 0

  const {
    favorites,
    watched,
    addFavorite,
    removeFavorite,
    addWatched,
    removeWatched,
  } = useFavoritesContext()

  const [anime, setAnime] = useState<Anime | null>(null)
  const [loading, setLoading] = useState(validId)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!validId) {
      setLoading(false)
      setAnime(null)
      setError(null)
      return
    }

    let cancelled = false
    setLoading(true)
    setError(null)
    fetchAnimeById(numericId)
      .then((data) => {
        if (!cancelled) setAnime(data)
      })
      .catch((err: unknown) => {
        if (!cancelled) setError(getAxiosErrorMessage(err))
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [numericId, validId])

  const isFavorite = useMemo(
    () => (anime != null ? favorites.some((a) => a.mal_id === anime.mal_id) : false),
    [anime, favorites],
  )

  const isWatched = useMemo(
    () => (anime != null ? watched.some((a) => a.mal_id === anime.mal_id) : false),
    [anime, watched],
  )

  const posterUrl =
    anime != null
      ? anime.images?.jpg?.large_image_url || anime.images?.jpg?.image_url || ''
      : ''

  const scoreLabel =
    anime?.score != null ? anime.score.toFixed(1) : '—'

  const synopsis =
    anime?.synopsis?.trim() != null && anime.synopsis.trim() !== ''
      ? anime.synopsis.trim()
      : 'Sinopse não disponível.'

  return (
    <Container maxWidth="lg" sx={{ ...fullPageContainerSx, py: 3 }}>
      <Button
        component={Link}
        to="/"
        startIcon={<ArrowBackIcon />}
        sx={{ mb: 2 }}
      >
        Voltar
      </Button>

      {!validId && (
        <Alert severity="warning">ID do anime inválido.</Alert>
      )}

      {validId && loading && (
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            py: 8,
          }}
        >
          <CircularProgress aria-label="Carregando detalhes" sx={{ color: '#fff' }} />
        </Box>
      )}

      {validId && !loading && error != null && (
        <Alert severity="error">{error}</Alert>
      )}

      {validId && !loading && anime != null && error == null && (
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 5 }}>
            <Box
              component="img"
              src={posterUrl || undefined}
              alt=""
              sx={{
                width: '100%',
                maxWidth: 420,
                display: 'block',
                mx: { xs: 'auto', md: 0 },
                borderRadius: 1,
                boxShadow: 2,
                bgcolor: 'action.hover',
              }}
            />
          </Grid>
          <Grid size={{ xs: 12, md: 7 }}>
            <Stack spacing={2}>
              <Typography variant="h4" component="h1">
                {anime.title}
              </Typography>

              <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
                <Button
                  variant={isFavorite ? 'contained' : 'outlined'}
                  color="secondary"
                  startIcon={isFavorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                  onClick={() =>
                    isFavorite
                      ? removeFavorite(anime.mal_id)
                      : addFavorite(anime)
                  }
                >
                  {isFavorite ? 'Remover dos favoritos' : 'Marcar como favorito'}
                </Button>
                <Button
                  variant={isWatched ? 'contained' : 'outlined'}
                  color="primary"
                  startIcon={
                    isWatched ? <CheckCircleIcon /> : <CheckCircleOutlinedIcon />
                  }
                  onClick={() =>
                    isWatched
                      ? removeWatched(anime.mal_id)
                      : addWatched(anime)
                  }
                >
                  {isWatched ? 'Remover dos assistidos' : 'Marcar como assistido'}
                </Button>
              </Stack>

              <Typography variant="h6" component="p">
                Nota:{' '}
                <Box component="span" sx={{ fontWeight: 400 }}>
                  {scoreLabel}
                </Box>
              </Typography>

              <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
                <Typography variant="body2" color="text.secondary" component="span">
                  Episódios:{' '}
                  <Box component="span" color="text.primary">
                    {anime.episodes != null ? anime.episodes : '—'}
                  </Box>
                </Typography>
                <Typography variant="body2" color="text.secondary" component="span">
                  Status:{' '}
                  <Box component="span" color="text.primary">
                    {anime.status || '—'}
                  </Box>
                </Typography>
                <Typography variant="body2" color="text.secondary" component="span">
                  Tipo:{' '}
                  <Box component="span" color="text.primary">
                    {anime.type || '—'}
                  </Box>
                </Typography>
              </Stack>

              <Box>
                <Typography variant="subtitle2" gutterBottom>
                  Gêneros
                </Typography>
                <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
                  {anime.genres?.length ? (
                    anime.genres.map((g) => (
                      <Chip key={g.mal_id} label={g.name} size="small" />
                    ))
                  ) : (
                    <Typography variant="body2" color="text.secondary">
                      —
                    </Typography>
                  )}
                </Stack>
              </Box>

              <Divider />

              <Box>
                <Typography variant="subtitle1" gutterBottom>
                  Sinopse
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ whiteSpace: 'pre-line' }}>
                  {synopsis}
                </Typography>
              </Box>
            </Stack>
          </Grid>
        </Grid>
      )}
    </Container>
  )
}
