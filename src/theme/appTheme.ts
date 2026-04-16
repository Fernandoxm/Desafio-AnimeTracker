import { createTheme } from '@mui/material/styles'

/** Fundo preto em toda a app; paleta escura para texto/contrastes do MUI. */
export const appTheme = createTheme({
  palette: {
    mode: 'dark',
    background: {
      default: '#000000',
      paper: '#000000',
    },
  },
})

/** Estilo comum para `Container` de página: preenche a altura da viewport. */
export const fullPageContainerSx = {
  bgcolor: '#000000',
  minHeight: '100vh',
  width: '100%',
  boxSizing: 'border-box' as const,
}
