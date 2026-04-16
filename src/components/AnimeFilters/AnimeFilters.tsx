import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
import Stack from '@mui/material/Stack'

export type AnimeTypeFilter = '' | 'tv' | 'movie'
export type AnimeStatusFilter = '' | 'airing' | 'complete' | 'upcoming'

export interface AnimeFilterValues {
  year: string
  type: AnimeTypeFilter
  status: AnimeStatusFilter
}

const CURRENT_YEAR = new Date().getFullYear()
const FIRST_YEAR = 1970
const YEAR_CHOICES = Array.from(
  { length: CURRENT_YEAR - FIRST_YEAR + 1 },
  (_, i) => String(CURRENT_YEAR - i),
)

const selectSx = {
  '& .MuiOutlinedInput-notchedOutline': {
    borderColor: 'rgba(255,255,255,0.35)',
  },
  '&:hover .MuiOutlinedInput-notchedOutline': {
    borderColor: 'rgba(255,255,255,0.55)',
  },
  '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
    borderColor: 'rgba(255,255,255,0.85)',
  },
  bgcolor: 'rgba(255,255,255,0.08)',
  color: '#fff',
  '& .MuiSvgIcon-root': { color: 'rgba(255,255,255,0.7)' },
}

const labelSx = { color: 'rgba(255,255,255,0.7)' }

const menuPaperSx = { bgcolor: '#1a1a1a', color: '#fff' }

export interface AnimeFiltersProps {
  value: AnimeFilterValues
  onChange: (next: AnimeFilterValues) => void
}

export function AnimeFilters({ value, onChange }: AnimeFiltersProps) {
  const set = (partial: Partial<AnimeFilterValues>) => {
    onChange({ ...value, ...partial })
  }

  return (
    <Stack
      direction={{ xs: 'column', sm: 'row' }}
      spacing={2}
      useFlexGap
      sx={{ flexWrap: 'wrap', mb: 2 }}
    >
      <FormControl size="small" sx={{ minWidth: { xs: '100%', sm: 140 } }}>
        <InputLabel id="filter-year-label" shrink sx={labelSx}>
          Ano
        </InputLabel>
        <Select
          labelId="filter-year-label"
          label="Ano"
          notched
          displayEmpty
          value={value.year}
          onChange={(e) => set({ year: e.target.value })}
          sx={selectSx}
          MenuProps={{ PaperProps: { sx: menuPaperSx } }}
        >
          <MenuItem value="">
            <em>Todos</em>
          </MenuItem>
          {YEAR_CHOICES.map((y) => (
            <MenuItem key={y} value={y}>
              {y}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <FormControl size="small" sx={{ minWidth: { xs: '100%', sm: 140 } }}>
        <InputLabel id="filter-type-label" shrink sx={labelSx}>
          Tipo
        </InputLabel>
        <Select
          labelId="filter-type-label"
          label="Tipo"
          notched
          displayEmpty
          value={value.type}
          onChange={(e) => set({ type: e.target.value as AnimeTypeFilter })}
          sx={selectSx}
          MenuProps={{ PaperProps: { sx: menuPaperSx } }}
        >
          <MenuItem value="">
            <em>Todos</em>
          </MenuItem>
          <MenuItem value="tv">TV</MenuItem>
          <MenuItem value="movie">Movie</MenuItem>
        </Select>
      </FormControl>

      <FormControl size="small" sx={{ minWidth: { xs: '100%', sm: 200 } }}>
        <InputLabel id="filter-status-label" shrink sx={labelSx}>
          Status
        </InputLabel>
        <Select
          labelId="filter-status-label"
          label="Status"
          notched
          displayEmpty
          value={value.status}
          onChange={(e) =>
            set({ status: e.target.value as AnimeStatusFilter })
          }
          sx={selectSx}
          MenuProps={{ PaperProps: { sx: menuPaperSx } }}
        >
          <MenuItem value="">
            <em>Todos</em>
          </MenuItem>
          <MenuItem value="airing">Em exibição</MenuItem>
          <MenuItem value="complete">Completo</MenuItem>
          <MenuItem value="upcoming">Em breve</MenuItem>
        </Select>
      </FormControl>
    </Stack>
  )
}
