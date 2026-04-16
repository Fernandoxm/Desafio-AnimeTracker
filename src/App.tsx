import CssBaseline from '@mui/material/CssBaseline'
import { ThemeProvider } from '@mui/material/styles'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { FavoritesProvider } from './context/FavoritesContext'
import { AnimeDetails } from './pages/AnimeDetails/AnimeDetails'
import { Favorites } from './pages/Favorites/Favorites'
import { Home } from './pages/Home/Home'
import { Watched } from './pages/Watched/Watched'
import { appTheme } from './theme/appTheme'

function App() {
  return (
    <ThemeProvider theme={appTheme}>
      <CssBaseline enableColorScheme />
      <FavoritesProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/anime/:id" element={<AnimeDetails />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/watched" element={<Watched />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </FavoritesProvider>
    </ThemeProvider>
  )
}

export default App
