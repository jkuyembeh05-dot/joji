# Streamflix

A working movie streaming app (not a poster gallery): ASP.NET Core serves the video bytes with
HTTP range support, and a React + Vite client plays them in the browser.

```
streamflix/
  api/   ASP.NET Core 8 minimal API + media library
  ui/    React 18 + Vite + TypeScript client
```

## Add movies

Drop video files (`.mp4`, `.webm`, `.m4v`, `.mov`, `.mkv`, `.ogv`) into `api/media/`, or use
"+ Add movie" in the UI to upload one. Anything in that folder is immediately streamable.

Optional per-movie extras, matched by filename:

- `api/media/inception.json` — `{ "title": "Inception", "description": "...", "genre": "Sci-Fi", "year": 2010 }`
- `api/media/inception.jpg` (or `.png` / `.webp`) — poster art

Movies without a `genre` are grouped under "My Library". Rows are grouped by genre.

> H.264/AAC `.mp4` and VP8/VP9 `.webm` play natively in browsers. `.mkv` is served but playback
> depends on the codecs inside it.

## Run

Backend (port 5010):

```bash
cd api
dotnet run
```

Frontend (port 5173, proxies `/api` to the backend):

```bash
cd ui
npm install
npm run dev
```

Open http://localhost:5173. Override the backend URL with `STREAMFLIX_API_URL` when running Vite,
and the media location with `Streamflix__MediaRoot` for the API.

## API

| Method | Route                     | Purpose                                          |
| ------ | ------------------------- | ------------------------------------------------ |
| GET    | `/api/movies`             | Catalog built from the media folder              |
| GET    | `/api/movies/{id}`        | Single title                                     |
| GET    | `/api/movies/{id}/stream` | Video bytes, `Accept-Ranges: bytes` so seeking works |
| GET    | `/api/movies/{id}/poster` | Poster art, when present                         |
| POST   | `/api/movies`             | Multipart upload (`file`)                        |
| GET    | `/api/health`             | Status, media root, title count                  |
