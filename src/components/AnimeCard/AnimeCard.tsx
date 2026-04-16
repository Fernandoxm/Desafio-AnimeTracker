import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardActionArea from '@mui/material/CardActionArea'
import CardContent from '@mui/material/CardContent'
import CardMedia from '@mui/material/CardMedia'
import Typography from '@mui/material/Typography'
import { Link } from 'react-router-dom'
import type { Anime } from '../../types/anime'

export interface AnimeCardProps {
  anime: Anime
  /** Se definido, o card inteiro vira link para esta rota. */
  to?: string
}

function cardImage(anime: Anime): string {
  const jpg = anime.images?.jpg
  return jpg?.large_image_url || jpg?.image_url || ''
}

export function AnimeCard({ anime, to }: AnimeCardProps) {
  const image = cardImage(anime)
  const scoreLabel =
    anime.score != null ? anime.score.toFixed(1) : '—'

  const body = (
    <>
      {image ? (
        <CardMedia
          component="img"
          height="280"
          image={image}
          alt=""
          sx={{ objectFit: 'cover' }}
        />
      ) : (
        <Box sx={{ height: 280, bgcolor: 'action.hover' }} aria-hidden />
      )}
      <CardContent sx={{ bgcolor: '#000' }}>
        <Typography
          variant="subtitle1"
          component="h2"
          gutterBottom
          sx={{
            fontWeight: 600,
            color: '#fff',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
          title={anime.title}
        >
          {anime.title}
        </Typography>
        <Typography variant="body2" sx={{ color: '#fff' }}>
          Score: {scoreLabel}
        </Typography>
      </CardContent>
    </>
  )

  return (
    <Card
      variant="outlined"
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: '#000',
        borderColor: 'rgba(255,255,255,0.2)',
      }}
    >
      {to ? (
        <CardActionArea component={Link} to={to} sx={{ flex: 1, alignItems: 'stretch' }}>
          {body}
        </CardActionArea>
      ) : (
        body
      )}
    </Card>
  )
}
