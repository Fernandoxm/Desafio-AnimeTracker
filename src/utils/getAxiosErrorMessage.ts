import axios from 'axios'

export function getAxiosErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data as { message?: string } | undefined
    return data?.message ?? error.message ?? 'Erro na requisição'
  }
  if (error instanceof Error) return error.message
  return 'Erro desconhecido'
}
