# Tanya · মেঘনা — 3D Archival Bookshelf

An interactive 3D curved personal bookshelf and digital book reader built with vanilla HTML, CSS, and JavaScript, backed by lightweight Python/Node endpoints for neural narration (`edge-tts`) and book request notifications.

## Features

- **3D Curved Shelf:** Scroll, drag, or arrow-key through volumes loaded from `books.json` with spine-accurate aspect ratios, procedural hardcover foley SFX, and Dark/Light themes.
- **360° Book View:** Inspect front, back, spine, and sprayed/page edges with pointer hover reactivity, free 360° drag rotation (snapping back on pointer leave), and a Front/Back toggle button.
- **FlipHTML5-Style Reader:** Burn-open transition into a desktop two-page spread or mobile single-page view with 3D page-turn animations, drop-caps, and inline artwork plates.
- **Reading Tools:** Word-synced neural voice reader (`edge-tts` via `server.py` / `api/tts.py` with Web Speech fallback), circular optical magnifier loupe, persistent neon highlights, colored underlines, margin notes, bookmarks, and keyboard shortcuts (`?`).

## Project Layout

```text
├── index.html                  # App markup, drawers, 3D view, reader, shortcuts modal
├── styles.css                  # Theme tokens, curved shelf, 6-sided view book, FlipHTML5 reader
├── app.js                      # Shelf physics, view 360°, page-turn engine, TTS & annotations
├── books.json                  # Shelf catalog (metadata, cover paths, bookDataUrl)
├── covers/                     # Front, back, and spine images (<id>.jpg, -back.jpg, -spine.jpg)
├── book-data/                  # Extracted <id>-book.json files and <id>-imgs/*.webp plates
├── scripts/
│   ├── extract_book.py         # Standalone PDF -> HTML/JSON + cover registration tool
│   └── requirements-extract.txt# Extractor deps (pymupdf, pillow), separate from Vercel deps
├── api/                        # Vercel serverless endpoints (tts.py, order.js, push-*.js)
├── docs/add-a-book.html        # In-repo book addition reference
└── server.py                   # Local threaded dev server with /api/tts endpoint
```

## Running Locally

```bash
.venv/bin/python server.py
```

Then open `http://127.0.0.1:4173/`.

## Adding New Books (`scripts/extract_book.py`)

Browsers do not render raw `.pdf` files in the reader. Instead, [scripts/extract_book.py](./scripts/extract_book.py) converts a PDF into `book-data/<id>-book.json` (HTML chapters/paragraphs + `.webp` exhibit images), copies/converts the cover assets into `covers/`, computes `spineAspect`, and updates `books.json`.

### 1. One-Time Extractor Setup

Install the extractor dependencies into `.venv` (`scripts/` is excluded from Vercel deployments via `.vercelignore`, keeping `requirements.txt` slim for `api/tts.py`):

```bash
uv pip install --python .venv/bin/python -r scripts/requirements-extract.txt
```

### 2. Extract a Book & Add It to the Shelf

With front, back, and spine assets (images or single-page `.pdf` covers):

```bash
.venv/bin/python scripts/extract_book.py "/path/to/Book.pdf" \
  --title "Book Title" \
  --author "Author Name" \
  --cover "/path/to/front.jpg" \
  --back "/path/to/back.jpg" \
  --spine "/path/to/spine.jpg" \
  --year 2024 \
  --genre "Psychological Thriller" \
  --synopsis "Back-cover blurb..." \
  --add
```

Quick auto-detect mode (reads title/author from PDF metadata or `Title - Author.pdf`, renders PDF page 1 as the front cover):

```bash
.venv/bin/python scripts/extract_book.py "/path/to/Title - Author.pdf" --cover-from-pdf --add
```

### Common Flags

| Flag | Purpose |
| --- | --- |
| `--id <slug>` | Custom ID and filename stem (defaults to slugified title) |
| `--series`, `--publisher`, `--isbn13` | Optional metadata displayed on the 3D View page |
| `--skip-front <N>` / `--skip-back <N>` | Skip `N` front or trailing PDF pages (e.g. blank cover page or ads) |
| `--no-images` | Skip rendering low-text exhibit/artwork pages as `.webp` files |
| `--spine-bg`, `--spine-text`, `--spine-accent` | Fallback hex colors when no spine image is supplied |
| `--out <path.json>` | Write JSON to a custom path instead of `book-data/<id>-book.json` |
| `--add` | Insert or update the entry in `books.json` with `"readable": true` |

Run `.venv/bin/python scripts/extract_book.py --help` to view all options.

## Deploying to Vercel (GitHub Actions)

The workflow at [.github/workflows/deploy-vercel.yml](./.github/workflows/deploy-vercel.yml) deploys `main` to Vercel production on every push to `main` and adds a manual **Run workflow** trigger button under GitHub **Actions → Deploy to Vercel**.

Add these three repository secrets in GitHub (**Settings → Secrets and variables → Actions**):

- `VERCEL_TOKEN` — Vercel personal or team API token
- `VERCEL_ORG_ID` — Team/Org ID from `.vercel/project.json`
- `VERCEL_PROJECT_ID` — Project ID from `.vercel/project.json`
