# ChronoWeave

**Personal Time Archaeology**

> Reconstruct your digital past into living memory threads.

ChronoWeave is a local-first web app that turns the scattered debris of your digital life — notes, chat exports, browser history dumps, calendar files, screenshots metadata, voice-memo transcripts — into a dense, searchable timeline. From that timeline it surfaces **Memory Threads**: narrative arcs that connect moments you forgot were connected.

No accounts. No cloud. Everything lives in your browser (IndexedDB via Zustand persist).

---

## Why this exists

Most of your life is already recorded, just not in a form you can *feel*.

Chat logs, browser histories, photo EXIF, calendar stubs, half-finished notes — they sit in exports and folders like unexcavated layers. ChronoWeave is the trowel: it lets you dump the layers in, then walk the resulting stratigraphy.

The demo data tells a small story of leaving one city for another, a plant that came along, and the quiet work of making a place feel like home. Load it. Trace the threads. Then replace it with your own artifacts.

---

## Features

- **Artifact intake** — drop text-based exports (`.txt`, `.md`, `.json`, `.csv`, `.ics`, `.log`…). Timestamps are extracted automatically when present; file modification time is used as fallback.
- **Timeline view** — chronological, grouped by month, with kind indicators, locations, tags, and thread membership.
- **Memory Threads** — hand-crafted (or demo) narrative arcs that bind related artifacts across time. Expand a thread to walk its sequence.
- **Archive grid** — flat, searchable inventory of everything recovered.
- **Local-only** — Zustand + `localStorage` persistence. Clear everything with one click.
- **Demo dataset** — a carefully written 12-artifact, 3-thread story so the product is alive the moment you open it.

---

## Quick start

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

Click **Explore demo timeline** to load the sample story, or **Upload artifacts** to begin with your own files.

```bash
npm run build    # production build → dist/
npm run preview  # serve the production build
```

---

## Tech

| Layer        | Choice                          |
|--------------|---------------------------------|
| UI           | React 19 + TypeScript           |
| Styling      | Tailwind CSS                    |
| State        | Zustand (persisted)             |
| Build        | Vite 6                          |
| Icons        | Lucide                          |
| Dates        | date-fns                        |

No backend. No database server. The entire application is a static SPA.

---

## Project structure

```
src/
  components/     # Header, Sidebar, Timeline, ThreadsView, Archive, Detail, Upload, Empty
  lib/
    store.ts      # Zustand store + persistence
    types.ts      # Artifact, MemoryThread, …
    sample-data.ts
    utils.ts
  App.tsx
  main.tsx
  index.css
```

---

## Roadmap (ideas, not promises)

- Automatic thread suggestion via simple clustering (shared tags, temporal proximity, location)
- Image EXIF + client-side OCR for screenshots
- Import adapters for specific export formats (Google Takeout, iMessage, WhatsApp, Chrome history)
- Export a thread as Markdown or a shareable static page
- Optional end-to-end encrypted sync (still local-first)

---

## License

MIT. See [LICENSE](LICENSE).

---

Built as an experiment in making personal history legible again.
