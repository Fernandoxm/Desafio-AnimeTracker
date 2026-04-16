# Anime Tracker

Aplicação web para explorar animes usando a [Jikan API](https://jikan.moe/) (MyAnimeList): lista em destaque, busca com filtros, detalhes, favoritos e lista de assistidos com dados salvos no navegador.

## Funcionalidades

- **Início** — carrega os top animes da API; busca com **debounce**; filtros por **ano**, **tipo** e **status** aplicados à busca.
- **Detalhes** (`/anime/:id`) — pôster, nota, sinopse, chips de informação; ações de **favorito** e **marcar como assistido**.
- **Favoritos** e **Assistidos** — rotas dedicadas com resumo da quantidade salva; estado persistido em **`localStorage`** (`anime-tracker:favorites` e `anime-tracker:watched`).
- **Tratamento de erros** e estados de carregamento nas requisições à API.

## Stack

- React 19, TypeScript, Vite 8
- React Router 7
- MUI (Material UI) 9 + Emotion
- Axios (cliente em `src/api/jikanClient.ts`, base `https://api.jikan.moe/v4`)

## Como executar

Na pasta do projeto (onde está o `package.json`):

```bash
npm install
npm run dev
```

Abra o endereço indicado no terminal (por padrão `http://localhost:5173`).

## Scripts

| Comando        | Descrição              |
| -------------- | ---------------------- |
| `npm run dev`  | Servidor de desenvolvimento (Vite) |
| `npm run build` | TypeScript + build de produção |
| `npm run preview` | Pré-visualização do build |
| `npm run lint` | ESLint |

## Estrutura principal

- `src/pages/` — `Home`, `AnimeDetails`, `Favorites`, `Watched`
- `src/components/` — `AnimeCard`, `SearchBar`, `AnimeFilters`
- `src/context/FavoritesContext.tsx` — favoritos e assistidos + persistência
- `src/api/` — chamadas à Jikan (`animeApi.ts`, `jikanClient.ts`)
- `src/theme/appTheme.ts` — tema MUI da aplicação
