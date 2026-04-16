import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import { useFavoritesContext } from '../../context/FavoritesContext'
import { fullPageContainerSx } from '../../theme/appTheme'

export function Favorites() {
  const { favorites } = useFavoritesContext()

  return (
    <Container maxWidth="lg" sx={{ ...fullPageContainerSx, py: 3 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Favoritos
      </Typography>
      <Typography sx={{ color: 'rgba(255,255,255,0.75)' }}>
        {favorites.length === 0
          ? 'Nenhum favorito ainda.'
          : `${favorites.length} no total.`}
      </Typography>
    </Container>
  )
}
