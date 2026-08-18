import { useRef, useState, type ChangeEvent } from 'react'
import { uploadMovie, type Movie } from '../api'

interface UploadButtonProps {
  onUploaded: (movie: Movie) => void
}

export function UploadButton({ onUploaded }: UploadButtonProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    setBusy(true)
    setError(null)
    try {
      onUploaded(await uploadMovie(file))
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Upload failed')
    } finally {
      setBusy(false)
      if (inputRef.current) inputRef.current.value = ''
    }
  }

  return (
    <div className="upload">
      <button className="upload-button" disabled={busy} onClick={() => inputRef.current?.click()}>
        {busy ? 'Uploading…' : '+ Add movie'}
      </button>
      <input
        ref={inputRef}
        type="file"
        accept="video/mp4,video/webm,video/quicktime,video/x-matroska,.mp4,.webm,.mov,.mkv,.m4v,.ogv"
        hidden
        onChange={handleChange}
      />
      {error && <span className="upload-error">{error}</span>}
    </div>
  )
}
