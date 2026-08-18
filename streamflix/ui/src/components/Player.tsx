import { useEffect, useRef } from 'react'
import type { Movie } from '../api'

interface PlayerProps {
  movie: Movie
  onClose: () => void
}

export function Player({ movie, onClose }: PlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [onClose])

  useEffect(() => {
    videoRef.current?.play().catch(() => {
      /* autoplay may be blocked; controls remain available */
    })
  }, [movie.id])

  return (
    <div className="player-backdrop" onClick={onClose}>
      <div className="player" onClick={(event) => event.stopPropagation()}>
        <button className="player-close" onClick={onClose} aria-label="Close player">
          ✕
        </button>
        <video
          ref={videoRef}
          key={movie.id}
          className="player-video"
          src={movie.streamUrl}
          poster={movie.posterUrl ?? undefined}
          controls
          autoPlay
          preload="metadata"
        />
        <div className="player-meta">
          <h2>{movie.title}</h2>
          <p>{movie.description ?? 'No description available.'}</p>
        </div>
      </div>
    </div>
  )
}
