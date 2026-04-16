import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import { useFavoritesContext } from '../../context/FavoritesContext'
import { fullPageContainerSx } from '../../theme/appTheme'

export function Watched() {
  const { watched } = useFavoritesContext()

  return (
    <Container maxWidth="lg" sx={{ ...fullPageContainerSx, py: 3 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Assistidos
      </Typography>
      <Typography sx={{ color: 'rgba(255,255,255,0.75)' }}>
        {watched.length === 0
          ? 'Nenhum anime marcado como assistido.'
          : `${watched.length} no total.`}
      </Typography>
    </Container>
  )
}
