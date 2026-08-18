import type { Movie } from '../api'

interface MovieRowProps {
  title: string
  movies: Movie[]
  onPlay: (movie: Movie) => void
}

export function MovieRow({ title, movies, onPlay }: MovieRowProps) {
  if (movies.length === 0) return null

  return (
    <section className="row">
      <h2 className="row-title">{title}</h2>
      <div className="row-cards">
        {movies.map((movie) => (
          <button key={movie.id} className="card" onClick={() => onPlay(movie)}>
            {movie.posterUrl ? (
              <img className="card-art" src={movie.posterUrl} alt={movie.title} loading="lazy" />
            ) : (
              <video className="card-art" src={`${movie.streamUrl}#t=3`} preload="metadata" muted />
            )}
            <span className="card-play">▶</span>
            <span className="card-title">{movie.title}</span>
          </button>
        ))}
      </div>
    </section>
  )
}
