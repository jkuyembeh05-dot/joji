import { useEffect, useMemo, useState } from 'react'
import { fetchMovies, type Movie } from './api'
import { MovieRow } from './components/MovieRow'
import { Player } from './components/Player'
import { UploadButton } from './components/UploadButton'
import './App.css'

export default function App() {
  const [movies, setMovies] = useState<Movie[]>([])
  const [query, setQuery] = useState('')
  const [playing, setPlaying] = useState<Movie | null>(null)
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')

  useEffect(() => {
    fetchMovies()
      .then((result) => {
        setMovies(result)
        setStatus('ready')
      })
      .catch(() => setStatus('error'))
  }, [])

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase()
    if (!needle) return movies
    return movies.filter((movie) =>
      [movie.title, movie.genre, movie.description].some((field) =>
        field?.toLowerCase().includes(needle),
      ),
    )
  }, [movies, query])

  const rows = useMemo(() => {
    const byGenre = new Map<string, Movie[]>()
    for (const movie of visible) {
      const key = movie.genre?.trim() || 'My Library'
      byGenre.set(key, [...(byGenre.get(key) ?? []), movie])
    }
    return [...byGenre.entries()].sort(([a], [b]) => a.localeCompare(b))
  }, [visible])

  const featured = visible[0]

  return (
    <div className="app">
      <header className="nav">
        <span className="brand">STREAMFLIX</span>
        <nav className="nav-links">
          <a href="#library">Home</a>
          <a href="#library">My List</a>
        </nav>
        <input
          className="search"
          type="search"
          placeholder="Search titles"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <UploadButton onUploaded={(movie) => setMovies((current) => [...current, movie])} />
      </header>

      {featured && (
        <section className="hero">
          <video
            className="hero-video"
            src={featured.streamUrl}
            poster={featured.posterUrl ?? undefined}
            muted
            loop
            autoPlay
            playsInline
            preload="metadata"
          />
          <div className="hero-copy">
            <h1>{featured.title}</h1>
            <p>{featured.description ?? 'Now streaming from your own library.'}</p>
            <div className="hero-actions">
              <button className="btn primary" onClick={() => setPlaying(featured)}>
                ▶ Play
              </button>
              <span className="hero-meta">
                {featured.year ?? ''} {featured.genre ? `· ${featured.genre}` : ''}
              </span>
            </div>
          </div>
        </section>
      )}

      <main id="library" className="library">
        {status === 'loading' && <p className="notice">Loading your library…</p>}
        {status === 'error' && (
          <p className="notice">Could not reach the API. Is the ASP.NET Core backend running?</p>
        )}
        {status === 'ready' && movies.length === 0 && (
          <p className="notice">
            No titles yet. Drop video files into <code>api/media/</code> or use “+ Add movie”.
          </p>
        )}
        {rows.map(([genre, items]) => (
          <MovieRow key={genre} title={genre} movies={items} onPlay={setPlaying} />
        ))}
      </main>

      {playing && <Player movie={playing} onClose={() => setPlaying(null)} />}
    </div>
  )
}
