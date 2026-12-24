# Book JSON Visual Inspector

Lightweight zero-build browser viewer that renders any `book-data/*-book.json` file with the exact typography and theme rules of Tanya Bookshelf so you can visually judge storytelling layout and catch formatting defects.

## Quick Start

1. Run the formatter audit to refresh `audit-report.json`:
   ```bash
   .venv/bin/python scripts/audit_books.py
   ```
   *(Single book: `.venv/bin/python scripts/audit_books.py --book agggtm`)*

2. Start the bookshelf server (already serves static files from the repo root):
   ```bash
   .venv/bin/python server.py
   ```

3. Open the inspector in your browser:
   ```
   http://127.0.0.1:4173/tools/book-inspector/index.html?book=agggtm
   ```

## Controls & Shortcuts
- `←` / `→` — Previous / next spread (or page)
- `H` — Toggle Raw HTML view
- `Q` — Toggle QA Overlay (outlines headings, drop-caps, and images)
- `T` — Toggle Dark / Light theme
- **Prev Flag / Next Flag** — Jump directly between flagged pages from `audit-report.json`
