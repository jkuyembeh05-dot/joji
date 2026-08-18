export interface Movie {
  id: string
  title: string
  description?: string | null
  genre?: string | null
  year?: number | null
  posterUrl?: string | null
  sizeBytes: number
  streamUrl: string
}

async function json<T>(response: Response): Promise<T> {
  if (!response.ok) {
    throw new Error(`${response.status} ${response.statusText}`)
  }
  return (await response.json()) as T
}

export const fetchMovies = () => fetch('/api/movies').then(json<Movie[]>)

export function uploadMovie(file: File): Promise<Movie> {
  const body = new FormData()
  body.append('file', file)
  return fetch('/api/movies', { method: 'POST', body }).then(json<Movie>)
}
