import type { Anime } from '../types/anime'
import { jikanClient } from './jikanClient'

interface JikanAnimeListResponse {
  data: Anime[]
}

interface JikanAnimeResponse {
  data: Anime
}

export async function fetchTopAnime(): Promise<Anime[]> {
  const { data } = await jikanClient.get<JikanAnimeListResponse>('/top/anime', {
    params: { limit: 24 },
  })
  return data.data
}

export interface AnimeSearchOptions {
  year?: string
  type?: string
  status?: string
  limit?: number
}

export async function searchAnime(
  query: string,
  options?: AnimeSearchOptions,
): Promise<Anime[]> {
  const params: Record<string, string | number> = {
    q: query.trim(),
    limit: options?.limit ?? 24,
  }
  if (options?.year) {
    params.start_date = `${options.year}-01-01`
    params.end_date = `${options.year}-12-31`
  }
  if (options?.type) params.type = options.type
  if (options?.status) params.status = options.status

  const { data } = await jikanClient.get<JikanAnimeListResponse>('/anime', {
    params,
  })
  return data.data
}

export async function fetchAnimeById(id: number): Promise<Anime> {
  const { data } = await jikanClient.get<JikanAnimeResponse>(`/anime/${id}`)
  return data.data
}
