export interface AnimeImageJpg {
  image_url: string
  small_image_url: string
  large_image_url: string
}

export interface AnimeGenre {
  mal_id: number
  type: string
  name: string
  url: string
}

export interface Anime {
  mal_id: number
  title: string
  score: number | null
  synopsis: string | null
  images: {
    jpg: AnimeImageJpg
  }
  type: string
  status: string
  episodes: number | null
  genres: AnimeGenre[]
}
