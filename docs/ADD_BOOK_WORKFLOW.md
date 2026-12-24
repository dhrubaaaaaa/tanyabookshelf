# Deterministic Add-a-Book Workflow (AI Playbook)

Follow every step in order. Do **not** paraphrase, omit, or rewrite author prose. Do **not** regenerate an entire `book-data/<id>-book.json` file through an LLM — use scripts and targeted patches only.

## Preconditions
- Python environment: `.venv/bin/python` (do **not** use global `python`).
- Inputs required from the user (ask if missing):
  - Source PDF path
  - Exact `title` and `author`
  - Optional: `series`, `year`, `publisher`, `isbn13`, `genre`, `synopsis` (3rd-person POV), front/back/spine cover images, `--skip-front` / `--skip-back`.

## Step 1 — Extract & Register
Run `scripts/extract_book.py` once:

```bash
.venv/bin/python scripts/extract_book.py "<PDF_PATH>" \
  --title "<TITLE>" \
  --author "<AUTHOR>" \
  --genre "<GENRE>" \
  --synopsis "<3RD_PERSON_SYNOPSIS>" \
  --cover-from-pdf \
  --add
```

*(Replace `--cover-from-pdf` with `--cover`, `--back`, `--spine` when separate cover images are provided.)*

Expected outputs:
- `book-data/<id>-book.json`
- `book-data/<id>-imgs/` (if PDF contains exhibits/artwork)
- `covers/<id>.jpg`, `covers/<id>-back.jpg`, `covers/<id>-spine.jpg`
- Updated `books.json` entry with `"readable": true` and `"bookDataUrl": "./book-data/<id>-book.json"`.

## Step 2 — Run Automated Formatting Audit
```bash
.venv/bin/python scripts/audit_books.py --book <id>
```

Inspect every `error` and `warn` in `tools/book-inspector/audit-report.json`.

## Step 3 — Apply Deterministic Fixes Only
When `audit_books.py` reports issues (or visual inspection reveals defects), fix them via a small, targeted Python patch script obeying these **strict HTML & schema rules**:

### Allowed Reader Markup (`styles.css` + `app.js`)
- Chapter kicker: `<div class="chap-kicker">Chapter N</div>` (or `Part One`, `Transcript of interview with ...`).
- Chapter title: `<h2 class="chap-title">TITLE</h2>` *(required — `app.js` skips `.chap-title` during TTS word tokenization)*.
  - For red styled chapter titles, keep the class: `<h2 class="chap-title" style="color:var(--rose-red);letter-spacing:0.08em;">One</h2>`.
- Subtitle: `<h3 class="sub-title">…</h3>`
- Drop-cap: `<p class="dropcap">…</p>` — **only once per chapter opening**, **never** on front matter (copyright/dedication/TOC) or mid-chapter paragraphs. Must start with an uppercase letter or opening quote + uppercase letter.
- Exhibits/images: keep original `./book-data/<id>-imgs/<file>.webp` paths intact.

### Mandatory Checks & Fixes
1. **No raw extraction markers**: Convert `<< N >>` or spaced `P A R T  O N E` into `.chap-kicker` / `.chap-title`.
2. **No split/displaced drop-caps**: Merge stray single-letter headings (`<h2>T</h2>`, `<h3>“A</h3>`) and displaced `I` / `“Y` / `“D` back into their opening word.
3. **No glued `I+word` OCR typos**: Fix `Iam`, `Ican`, `Idon’t`, `Ihave`, `Iwish`, `Iwake`, `Iwatch`, etc.
4. **No glued speaker tags or merged transcript turns**: Split `BureauAngela:` and separate `Name:` turns in transcripts into individual `<p>` tags.
5. **No mid-sentence `<p>` breaks or orphan quotes**: Merge paragraphs broken mid-sentence (no terminal punctuation + lowercase continuation); remove standalone `<p>"</p>`.
6. **Typography**: Replace prose `--` with `—` (preserve censorship bars like `---BEEP---`); remove stray spaces before commas (`word ,` → `word,`).
7. **Sync `chapters[]` & `page.chapter`**:
   - Rebuild `chapters[]` in strict ascending `pageIndex` order.
   - No duplicates, no truncated titles ending in `from`/`of`/`with`, no prose sentences flagged as chapters.
   - **Never** delete blank separator pages without updating `chapters[].pageIndex` and `books.json` `pages`.
   - Ensure `books.json` `synopsis` is written in **3rd-person POV**.

## Step 4 — Re-Audit (Hard Gate)
```bash
.venv/bin/python scripts/audit_books.py --book <id>
```

**Gate**: Must report **`errors=0` and `warns=0`** before proceeding.

## Step 5 — Visual Verification in Book UI Inspector
1. Ensure local server is running (port `4173`): `.venv/bin/python server.py`
2. Open:
   `http://127.0.0.1:4173/tools/book-inspector/index.html?book=<id>&page=1`
3. Verify at least:
   - Copyright / front matter page (no drop-cap).
   - Chapter 1 opening (correct heading, red drop-cap, kicker spacing).
   - One mid-book chapter opening and one image/transcript page (if applicable).
   - Chapters sidebar order and count.
   - Zero broken images / non-200 book assets (ignore `/favicon.ico`).

## Step 6 — Refresh Full Catalog Report
```bash
.venv/bin/python scripts/audit_books.py
```

Report back with:
- `<id>`, page count, chapter count, cover/synopsis status
- Exact counts of deterministic fixes applied
- Final `audit_books.py` result (`errors`, `warns`, `info`)
- Live inspector URL (`http://127.0.0.1:4173/tools/book-inspector/index.html?book=<id>`)
