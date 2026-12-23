#!/usr/bin/env python3
"""
Standalone PDF-to-HTML book extractor for Tanya (মেঘনা) Bookshelf.

Converts a book PDF into `book-data/<id>-book.json` (plus `.webp` exhibit/artwork
pages in `book-data/<id>-imgs/`), optionally converts/copies cover, back, and spine
artwork into `covers/`, and registers the book in `books.json`.

Usage:
  .venv/bin/python scripts/extract_book.py "/path/to/Book.pdf" \
    --title "Book Title" --author "Author" \
    --cover "/path/to/cover.jpg" --back "/path/to/back.jpg" --spine "/path/to/spine.jpg" \
    --add
"""

from __future__ import annotations

import argparse
import datetime as dt
import html
import json
import re
import statistics
import sys
from pathlib import Path
from typing import Any

try:
    import pymupdf as fitz
except ImportError:
    sys.stderr.write(
        "Missing PyMuPDF (fitz). Install extractor dependencies into the project venv:\n"
        "  uv pip install --python .venv/bin/python -r scripts/requirements-extract.txt\n"
    )
    sys.exit(1)

try:
    from PIL import Image
except ImportError:
    sys.stderr.write(
        "Missing Pillow. Install extractor dependencies into the project venv:\n"
        "  uv pip install --python .venv/bin/python -r scripts/requirements-extract.txt\n"
    )
    sys.exit(1)


SCENE_BREAK_RE = re.compile(
    r"^(?:(\*\s*){3,}|([-—•~◇❖✦❦]\s*){3,}|\*\s+\*\s+\*|#|~)$"
)
HEADING_PREFIX_RE = re.compile(
    r"^(?:CHAPTER|PART|PROLOGUE|EPILOGUE|DEDICATION|ACKNOWLEDGEMENTS?|"
    r"AUTHOR['’]?S NOTE|IMPORTANT NOTE|PLAYLIST|CONTENTS|INDEX)\b"
)
HEADING_WORD_NUM_RE = re.compile(
    r"^(?:Chapter|Part|Prologue|Epilogue|Day|Week|Month|Book)\s+"
    r"(?:[A-Z0-9]+|[A-Z][a-z]+)$"
)
STANDALONE_NUM_RE = re.compile(r"^\d{1,4}$|^[ivxlcdmIVXLCDM]{1,6}$")
PAGE_NUM_FOOTER_RE = re.compile(r"^(?:page\s+)?\d{1,4}(?:\s+of\s+\d{1,4})?$", re.I)


def slugify(text: str) -> str:
    slug = re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")
    return slug or f"book-{int(dt.datetime.now().timestamp())}"


def detect_repo_root(explicit: str) -> Path:
    if explicit:
        return Path(explicit).expanduser().resolve()
    cwd = Path.cwd().resolve()
    if (cwd / "books.json").exists():
        return cwd
    script_parent = Path(__file__).resolve().parent.parent
    if (script_parent / "books.json").exists():
        return script_parent
    return cwd


def clean_text(text: str) -> str:
    return (
        text.replace("\u00a0", " ")
        .replace("\u200b", "")
        .replace("\u2002", " ")
        .replace("\u2005", " ")
        .replace("\u2009", " ")
        .replace("\ufeff", "")
        .replace("\r", "")
        .strip()
    )


def build_line_info(line_dict: dict[str, Any], body_size: float) -> dict[str, Any] | None:
    spans = line_dict.get("spans") or []
    parts_plain: list[str] = []
    parts_html: list[str] = []
    weighted_size = 0.0
    total_chars = 0
    bold_chars = 0
    italic_chars = 0

    for sp in spans:
        raw = (
            str(sp.get("text", ""))
            .replace("\u00a0", " ")
            .replace("\u200b", "")
            .replace("\ufeff", "")
            .replace("\r", "")
        )
        if not raw:
            continue
        size = float(sp.get("size") or body_size)
        flags = int(sp.get("flags") or 0)
        fname = str(sp.get("font") or "").lower()
        is_italic = bool(flags & 2) or ("italic" in fname or "oblique" in fname)
        is_bold = bool(flags & 16) or (
            "bold" in fname or "semibold" in fname or "demibold" in fname or "heavy" in fname
        )

        n = len(raw)
        weighted_size += size * n
        total_chars += n
        if is_bold:
            bold_chars += n
        if is_italic:
            italic_chars += n

        parts_plain.append(raw)
        escaped = html.escape(raw, quote=False)
        if is_italic and size <= body_size * 1.18:
            parts_html.append(f"<em>{escaped}</em>")
        elif is_bold and size <= body_size * 1.18:
            parts_html.append(f"<strong>{escaped}</strong>")
        else:
            parts_html.append(escaped)

    plain = clean_text("".join(parts_plain))
    if not plain:
        return None

    inline_html = (
        "".join(parts_html)
        .replace("</em><em>", "")
        .replace("</strong><strong>", "")
        .strip()
    )
    avg_size = (weighted_size / total_chars) if total_chars else body_size
    bbox = tuple(float(v) for v in (line_dict.get("bbox") or (0, 0, 0, 0)))

    return {
        "text": plain,
        "html": inline_html,
        "bbox": bbox,  # (x0, y0, x1, y1) top-origin in PyMuPDF
        "size": avg_size,
        "bold": (bold_chars * 2) > max(1, total_chars),
        "italic": (italic_chars * 2) > max(1, total_chars),
    }


def extract_page_lines(page: fitz.Page, body_size: float) -> list[dict[str, Any]]:
    data = page.get_text("dict")
    out: list[dict[str, Any]] = []
    for block in data.get("blocks", []):
        if block.get("type", 0) != 0:
            continue
        for ln in block.get("lines", []):
            info = build_line_info(ln, body_size)
            if info:
                out.append(info)
    out.sort(key=lambda ln: (round(ln["bbox"][1], 1), ln["bbox"][0]))
    return out


def estimate_body_metrics(doc: fitz.Document, start_idx: int, end_idx: int) -> dict[str, float]:
    size_counts: dict[float, int] = {}
    left_xs: list[float] = []
    right_xs: list[float] = []
    gaps: list[float] = []

    span_len = max(1, end_idx - start_idx)
    step = max(1, span_len // 28)

    for p_idx in range(start_idx, end_idx, step):
        page = doc.load_page(p_idx)
        data = page.get_text("dict")
        prev_cy: float | None = None
        for block in data.get("blocks", []):
            if block.get("type", 0) != 0:
                continue
            for ln in block.get("lines", []):
                x0, y0, x1, y1 = ln.get("bbox", (0, 0, 0, 0))
                line_text = "".join(sp.get("text", "") for sp in ln.get("spans", [])).strip()
                for sp in ln.get("spans", []):
                    t = sp.get("text", "").strip()
                    if t:
                        sz = round(float(sp.get("size", 11.0)) * 2.0) / 2.0
                        size_counts[sz] = size_counts.get(sz, 0) + len(t)
                if (x1 - x0) > 120 and len(line_text) > 30:
                    left_xs.append(float(x0))
                    right_xs.append(float(x1))
                    cy = (float(y0) + float(y1)) / 2.0
                    if prev_cy is not None:
                        dy = cy - prev_cy
                        if 6.0 < dy < 34.0:
                            gaps.append(dy)
                    prev_cy = cy

    body_size = max(size_counts, key=lambda k: size_counts[k]) if size_counts else 11.0
    left_xs.sort()
    right_xs.sort()
    gaps.sort()

    left_margin = left_xs[len(left_xs) // 5] if left_xs else 72.0
    right_margin = right_xs[(len(right_xs) * 4) // 5] if right_xs else 520.0
    line_step = statistics.median(gaps) if gaps else (body_size * 1.35)
    return {
        "body_size": body_size,
        "left_margin": left_margin,
        "right_margin": right_margin,
        "line_step": line_step,
    }


def is_running_header_or_footer(
    line: dict[str, Any], page_rect: fitz.Rect, title_lower: str, author_lower: str
) -> bool:
    t = line["text"]
    if len(t) > 75 or page_rect.height <= 0:
        return False
    _, y0, _, y1 = line["bbox"]
    rel_y = (((y0 + y1) / 2.0) - page_rect.y0) / page_rect.height
    if 0.095 <= rel_y <= 0.905:
        return False
    if STANDALONE_NUM_RE.match(t) or PAGE_NUM_FOOTER_RE.match(t):
        return True
    low = t.lower()
    if title_lower and low == title_lower:
        return True
    if author_lower and low == author_lower:
        return True
    return False


def is_heading_line(line: dict[str, Any], page_rect: fitz.Rect, body_size: float) -> bool:
    t = line["text"]
    if len(t) > 95 or STANDALONE_NUM_RE.match(t):
        return False
    if HEADING_PREFIX_RE.match(t) or HEADING_WORD_NUM_RE.match(t):
        return True
    if line["size"] >= body_size * 1.24 and len(t) <= 65:
        return True
    x0, _, x1, _ = line["bbox"]
    w = x1 - x0
    mid_x = (x0 + x1) / 2.0
    page_mid = (page_rect.x0 + page_rect.x1) / 2.0
    centered = w > 0 and abs(mid_x - page_mid) < 16.0 and w < (page_rect.width * 0.58)
    if (
        centered
        and len(t) <= 42
        and (line["bold"] or t.isupper())
        and not t.endswith(".")
        and not t.endswith(",")
    ):
        return True
    return False


def append_wrapped_line(cur_plain: str, cur_html: str, nxt_plain: str, nxt_html: str) -> tuple[str, str]:
    if (
        cur_plain.endswith("-")
        and not cur_plain.endswith("--")
        and not cur_plain.endswith(" -")
        and nxt_plain[:1].islower()
    ):
        cur_plain = cur_plain[:-1] + nxt_plain
        if cur_html.endswith("-"):
            cur_html = cur_html[:-1] + nxt_html
        elif cur_html.endswith("-</em>"):
            cur_html = cur_html[:-6] + "</em>" + nxt_html
        elif cur_html.endswith("-</strong>"):
            cur_html = cur_html[:-10] + "</strong>" + nxt_html
        else:
            cur_html += nxt_html
        return cur_plain, cur_html
    return f"{cur_plain} {nxt_plain}", f"{cur_html} {nxt_html}"


def save_cover_asset(src_path: Path, dest_jpg: Path, max_height: int = 2000) -> tuple[int, int]:
    dest_jpg.parent.mkdir(parents=True, exist_ok=True)
    if src_path.suffix.lower() == ".pdf":
        with fitz.open(src_path) as cdoc:
            page = cdoc.load_page(0)
            scale = min(3.5, max(1.5, max_height / max(1.0, page.rect.height)))
            pix = page.get_pixmap(matrix=fitz.Matrix(scale, scale), alpha=False)
            img = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
    else:
        img = Image.open(src_path).convert("RGB")
        if img.height > max_height:
            new_w = max(1, round(img.width * (max_height / img.height)))
            img = img.resize((new_w, max_height), Image.Resampling.LANCZOS)

    img.save(dest_jpg, format="JPEG", quality=92, optimize=True)
    return img.width, img.height


def infer_metadata(pdf_path: Path, doc: fitz.Document, args: argparse.Namespace) -> tuple[str, str, str]:
    meta = doc.metadata or {}
    meta_title = (meta.get("title") or "").strip()
    meta_author = (meta.get("author") or "").strip()
    stem = pdf_path.stem.replace("_", " ").strip()

    title = args.title.strip()
    if not title:
        if meta_title and meta_title.lower() != "untitled":
            title = meta_title
        elif " - " in stem:
            title = stem.split(" - ", 1)[0].strip()
        else:
            title = stem

    author = args.author.strip()
    if not author:
        if meta_author:
            author = meta_author
        elif " - " in stem:
            author = stem.split(" - ", 1)[1].strip()
        else:
            author = "Unknown Author"

    book_id = slugify(args.id or title)
    return book_id, title, author


def update_books_catalog(
    repo_root: Path,
    book_id: str,
    title: str,
    author: str,
    args: argparse.Namespace,
    pages_count: int,
    has_cover: bool,
    has_back: bool,
    has_spine: bool,
    spine_aspect: float | None,
) -> Path:
    catalog_path = repo_root / "books.json"
    if catalog_path.exists():
        data = json.loads(catalog_path.read_text(encoding="utf-8"))
        if not isinstance(data, list):
            data = []
    else:
        data = []

    existing = next((b for b in data if b.get("id") == book_id), None)
    entry: dict[str, Any] = dict(existing) if existing else {}

    entry.update(
        {
            "id": book_id,
            "title": title,
            "author": author,
            "series": args.series or entry.get("series") or "Standalone Edition",
            "year": args.year,
            "pages": pages_count,
            "publisher": args.publisher or entry.get("publisher") or "Personal Edition",
            "isbn13": args.isbn13 or entry.get("isbn13") or "",
            "genre": args.genre,
            "readable": True,
            "bookDataUrl": f"./book-data/{book_id}-book.json",
            "coverUrl": f"./covers/{book_id}.jpg"
            if (has_cover or not entry.get("coverUrl"))
            else entry["coverUrl"],
            "backUrl": (
                f"./covers/{book_id}-back.jpg"
                if has_back
                else entry.get("backUrl") or f"./covers/{book_id}.jpg"
            ),
            "spineUrl": (
                f"./covers/{book_id}-spine.jpg"
                if has_spine
                else entry.get("spineUrl") or ""
            ),
            "spineAspect": round(spine_aspect, 4)
            if spine_aspect
            else entry.get("spineAspect", 0.12),
            "edgesUrl": entry.get("edgesUrl", ""),
            "foreEdgeUrl": entry.get("foreEdgeUrl", ""),
            "sourceUrl": entry.get("sourceUrl", ""),
            "spineBg": args.spine_bg,
            "spineText": args.spine_text,
            "spineAccent": args.spine_accent,
            "synopsis": args.synopsis
            or entry.get("synopsis")
            or "Extracted from PDF into Tanya’s personal archive.",
        }
    )

    if existing is None:
        data.append(entry)
    else:
        idx = data.index(existing)
        data[idx] = entry

    catalog_path.write_text(
        json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    return catalog_path


def extract_book(args: argparse.Namespace) -> None:
    pdf_path = Path(args.pdf).expanduser().resolve()
    if not pdf_path.exists():
        raise SystemExit(f"error: PDF not found: {pdf_path}")

    repo_root = detect_repo_root(args.repo)
    doc = fitz.open(pdf_path)

    book_id, title, author = infer_metadata(pdf_path, doc, args)
    out_json = (
        Path(args.out).expanduser().resolve()
        if args.out
        else repo_root / "book-data" / f"{book_id}-book.json"
    )
    imgs_dir = out_json.parent / f"{book_id}-imgs"

    total_pdf = len(doc)
    start_idx = min(total_pdf, max(0, args.skip_front))
    end_idx = max(start_idx, total_pdf - max(0, args.skip_back))
    if start_idx >= end_idx:
        raise SystemExit("error: No PDF pages in selected range.")

    toc_map: dict[int, str] = {}
    generic_toc = {"begin reading", "start", "cover", "title page", "navigation"}
    for level, toc_title, toc_page in doc.get_toc(simple=True):
        p0 = toc_page - 1
        cleaned_toc = clean_text(toc_title)
        if 0 <= p0 < total_pdf and cleaned_toc and level <= 4:
            if p0 not in toc_map or toc_map[p0].lower() in generic_toc:
                toc_map[p0] = cleaned_toc

    metrics = estimate_body_metrics(doc, start_idx, end_idx)
    title_low = title.lower()
    author_low = author.lower()

    pages: list[dict[str, Any]] = []
    chapters: list[dict[str, Any]] = []
    seen_chapters: set[str] = set()
    active_chapter = "Front Matter"

    for pdf_idx in range(start_idx, end_idx):
        page = doc.load_page(pdf_idx)
        page_rect = page.rect

        if pdf_idx in toc_map:
            active_chapter = toc_map[pdf_idx]
            if active_chapter not in seen_chapters:
                chapters.append({"title": active_chapter, "pageIndex": len(pages)})
                seen_chapters.add(active_chapter)

        raw_lines = extract_page_lines(page, metrics["body_size"])
        lines = [
            ln
            for ln in raw_lines
            if not is_running_header_or_footer(ln, page_rect, title_low, author_low)
        ]
        raw_plain_len = sum(len(ln["text"]) for ln in lines)

        has_raster_img = not args.no_images and len(page.get_images(full=True)) > 0
        if has_raster_img and raw_plain_len < 120:
            imgs_dir.mkdir(parents=True, exist_ok=True)
            scale = min(3.0, max(1.4, 1440.0 / max(1.0, page_rect.height)))
            pix = page.get_pixmap(matrix=fitz.Matrix(scale, scale), alpha=False)
            img = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
            img_name = f"page_{pdf_idx + 1}.webp"
            img.save(imgs_dir / img_name, format="WEBP", quality=88, method=4)
            rel_src = f"./book-data/{book_id}-imgs/{img_name}"
            pages.append(
                {
                    "index": len(pages),
                    "pdfPage": pdf_idx + 1,
                    "chapter": active_chapter,
                    "isArtwork": True,
                    "html": f'<div class="art-page art-photo"><img src="{rel_src}" alt="Exhibit p.{pdf_idx + 1}"></div>',
                    "plainText": f"[Exhibit Page {pdf_idx + 1}]",
                }
            )
            continue

        html_blocks: list[str] = []
        plain_blocks: list[str] = []
        cur_plain = ""
        cur_html = ""
        prev_line: dict[str, Any] | None = None
        awaiting_dropcap = False

        def flush_para() -> None:
            nonlocal cur_plain, cur_html, awaiting_dropcap
            cleaned = cur_plain.strip()
            if not cleaned:
                cur_plain = ""
                cur_html = ""
                return
            cls = ' class="dropcap"' if (awaiting_dropcap and len(cleaned) > 24) else ""
            awaiting_dropcap = False
            html_blocks.append(f"<p{cls}>{cur_html.strip()}</p>")
            plain_blocks.append(cleaned)
            cur_plain = ""
            cur_html = ""

        for ln in lines:
            if SCENE_BREAK_RE.match(ln["text"]):
                flush_para()
                html_blocks.append(
                    '<p class="scene-break" style="text-align:center;text-indent:0;'
                    'letter-spacing:0.35em;margin:1.1em 0;">* * *</p>'
                )
                plain_blocks.append("* * *")
                prev_line = ln
                continue

            if is_heading_line(ln, page_rect, metrics["body_size"]):
                flush_para()
                is_primary = all("chap-title" not in b for b in html_blocks)
                if is_primary:
                    html_blocks.append(f'<h2 class="chap-title">{ln["html"]}</h2>')
                    if pdf_idx not in toc_map:
                        active_chapter = ln["text"]
                        if active_chapter not in seen_chapters:
                            chapters.append(
                                {"title": active_chapter, "pageIndex": len(pages)}
                            )
                            seen_chapters.add(active_chapter)
                else:
                    html_blocks.append(f'<h3 class="sub-title">{ln["html"]}</h3>')
                plain_blocks.append(ln["text"])
                awaiting_dropcap = True
                prev_line = ln
                continue

            starts_new = not cur_plain
            if not starts_new and prev_line is not None:
                prev_cy = (prev_line["bbox"][1] + prev_line["bbox"][3]) / 2.0
                cur_cy = (ln["bbox"][1] + ln["bbox"][3]) / 2.0
                dy = cur_cy - prev_cy
                vertical_gap = dy > (metrics["line_step"] * 1.38)
                indented = ln["bbox"][0] > (metrics["left_margin"] + 7.5)
                prev_short = (
                    prev_line["bbox"][2] > 0
                    and prev_line["bbox"][2] < (metrics["right_margin"] - 30.0)
                )
                if vertical_gap or indented or prev_short:
                    starts_new = True

            if starts_new:
                flush_para()
                cur_plain = ln["text"]
                cur_html = ln["html"]
            else:
                cur_plain, cur_html = append_wrapped_line(
                    cur_plain, cur_html, ln["text"], ln["html"]
                )
            prev_line = ln

        flush_para()
        if not html_blocks and not plain_blocks:
            continue

        pages.append(
            {
                "index": len(pages),
                "pdfPage": pdf_idx + 1,
                "chapter": active_chapter,
                "isArtwork": False,
                "html": "\n".join(html_blocks),
                "plainText": "\n\n".join(plain_blocks),
            }
        )

    out_json.parent.mkdir(parents=True, exist_ok=True)
    payload = {
        "sourceFilename": pdf_path.name,
        "extractedPages": len(pages),
        "chapters": chapters,
        "pages": pages,
    }
    out_json.write_text(json.dumps(payload, ensure_ascii=False), encoding="utf-8")

    covers_dir = repo_root / "covers"
    has_cover = False
    has_back = False
    has_spine = False
    spine_aspect: float | None = None

    if args.cover:
        save_cover_asset(Path(args.cover).expanduser(), covers_dir / f"{book_id}.jpg")
        has_cover = True
    elif args.cover_from_pdf and len(doc) > 0:
        save_cover_asset(pdf_path, covers_dir / f"{book_id}.jpg")
        has_cover = True

    if args.back:
        save_cover_asset(Path(args.back).expanduser(), covers_dir / f"{book_id}-back.jpg")
        has_back = True

    if args.spine:
        w, h = save_cover_asset(
            Path(args.spine).expanduser(), covers_dir / f"{book_id}-spine.jpg"
        )
        has_spine = True
        if h > 0:
            spine_aspect = w / h

    if args.add:
        catalog_path = update_books_catalog(
            repo_root,
            book_id,
            title,
            author,
            args,
            len(pages),
            has_cover,
            has_back,
            has_spine,
            spine_aspect,
        )
    else:
        catalog_path = None

    print(f"Extracted '{title}' by {author}")
    print(f"  id:       {book_id}")
    print(f"  pages:    {len(pages)} (from {end_idx - start_idx} PDF pages)")
    print(f"  chapters: {len(chapters)}")
    print(f"  json:     {out_json}")
    if catalog_path:
        print(f"  catalog:  updated {catalog_path}")
    else:
        print("  next:     re-run with --add to register in books.json")


def parse_args() -> argparse.Namespace:
    p = argparse.ArgumentParser(
        description="Extract a book PDF into HTML/JSON for Tanya (মেঘনা) Bookshelf."
    )
    p.add_argument("pdf", help="Path to the input book PDF")
    p.add_argument("--id", default="", help="Book ID & filename stem (default: slug of title)")
    p.add_argument("--title", default="", help="Book title (default: PDF metadata or filename)")
    p.add_argument("--author", default="", help="Author name (default: PDF metadata or filename)")
    p.add_argument("--series", default="", help="Series / subtitle label")
    p.add_argument("--year", type=int, default=dt.date.today().year, help="Publication year")
    p.add_argument("--publisher", default="", help="Publisher name")
    p.add_argument("--isbn13", default="", help="ISBN-13 digits")
    p.add_argument("--genre", default="Fiction", help="Genre label")
    p.add_argument("--synopsis", default="", help="Book synopsis")
    p.add_argument("--cover", default="", help="Front cover image or PDF")
    p.add_argument("--back", default="", help="Back cover image or PDF")
    p.add_argument("--spine", default="", help="Spine image or PDF")
    p.add_argument("--cover-from-pdf", action="store_true", help="Render PDF page 1 as front cover")
    p.add_argument("--spine-bg", default="#101216", help="Fallback spine background hex")
    p.add_argument("--spine-text", default="#f4f0e9", help="Fallback spine text hex")
    p.add_argument("--spine-accent", default="#EE1B3E", help="Spine accent hex")
    p.add_argument("--skip-front", type=int, default=0, help="Skip first N PDF pages")
    p.add_argument("--skip-back", type=int, default=0, help="Skip last N PDF pages")
    p.add_argument("--no-images", action="store_true", help="Skip rendering artwork pages")
    p.add_argument("--out", default="", help="Override output JSON file path")
    p.add_argument("--repo", default="", help="Target bookshelf root directory")
    p.add_argument("--add", action="store_true", help="Register/update the book in books.json")
    return p.parse_args()


if __name__ == "__main__":
    extract_book(parse_args())
