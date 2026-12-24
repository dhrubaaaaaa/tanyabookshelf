#!/usr/bin/env python3
"""Audit book-data/*-book.json formatting and write a JSON report for the Book UI Inspector.

Usage:
  .venv/bin/python scripts/audit_books.py
  .venv/bin/python scripts/audit_books.py --book agggtm
  .venv/bin/python scripts/audit_books.py --out tools/book-inspector/audit-report.json
"""

from __future__ import annotations

import argparse
import glob
import json
import os
import re
from datetime import datetime, timezone

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BOOK_DATA_DIR = os.path.join(ROOT, "book-data")
DEFAULT_OUT = os.path.join(ROOT, "tools", "book-inspector", "audit-report.json")

GLUED_I_RE = re.compile(
    r"(?<![A-Za-z])(I(?:"
    r"am|are|was|were|will|would|wish|want|walk|went|watch|wake|woke|won|"
    r"have|had|has|hear|heard|hope|hate|hold|know|knew|keep|kept|"
    r"love|liked|like|look|looking|looked|left|let|feel|felt|find|found|"
    r"get|got|give|gave|go|going|can|could|came|come|call|called|cry|cried|"
    r"did|didn|do|don|decide|make|made|mean|meant|need|needed|never|nod|"
    r"open|put|pull|push|ran|run|reach|remember|return|said|sat|saw|say|see|"
    r"seem|sense|should|sit|sleep|smile|spend|stand|stare|start|step|still|"
    r"stop|take|tell|thank|think|thought|told|took|trust|try|tried|turn|used|whisper|wonder|worry|wrote|"
    r"but|she|the|of|back|bed|best|friend|night|consider|psychiatry|uncharacteristically"
    r"))\b"
)

GLUED_SPEAKER_RE = re.compile(r"(?<![:/A-Za-z])[a-z]([A-Z][a-z]{1,20}:)")


def strip_tags(html: str) -> str:
    s = re.sub(r"</?(?:em|strong|i|b|span|sup|sub|u|a)\b[^>]*>", "", html or "", flags=re.I)
    return re.sub(r"<[^>]+>", " ", s)


def audit_book(path: str) -> dict:
    with open(path, "r", encoding="utf-8") as f:
        data = json.load(f)

    book_id = os.path.basename(path).replace("-book.json", "")
    pages = data.get("pages", [])
    chapters = data.get("chapters", [])
    page_issues: dict[str, list[dict]] = {}
    book_issues: list[dict] = []

    def add_page_issue(page_num: int, kind: str, severity: str, detail: str) -> None:
        key = str(page_num)
        page_issues.setdefault(key, []).append(
            {"kind": kind, "severity": severity, "detail": detail}
        )

    # Chapter list checks
    seen_titles: set[str] = set()
    prev_idx = -1
    for ch in chapters:
        title = (ch.get("title") or "").strip()
        pidx = ch.get("pageIndex", -1)
        if not title or (len(title) <= 2 and not re.match(r"^(\d+|[IVX]+)$", title)):
            book_issues.append(
                {"kind": "bad_chapter_title", "severity": "error", "page": pidx + 1, "detail": f"Invalid chapter title: {title!r}"}
            )
        if title in seen_titles:
            book_issues.append(
                {"kind": "duplicate_chapter", "severity": "warn", "page": pidx + 1, "detail": f"Duplicate chapter title: {title!r}"}
            )
        seen_titles.add(title)
        if pidx < prev_idx:
            book_issues.append(
                {"kind": "chapter_order", "severity": "error", "page": pidx + 1, "detail": f"Out-of-order chapter {title!r} at page {pidx + 1}"}
            )
        if pidx < 0 or pidx >= len(pages):
            book_issues.append(
                {"kind": "chapter_oob", "severity": "error", "page": pidx + 1, "detail": f"Chapter pageIndex out of bounds: {title!r} ({pidx})"}
            )
        if re.search(r"\b(from|from the|of|with)$", title, re.I):
            book_issues.append(
                {"kind": "truncated_chapter_title", "severity": "warn", "page": pidx + 1, "detail": f"Truncated chapter title: {title!r}"}
            )
        if re.search(r"^book\b", title, re.I) and len(title.split()) >= 5:
            book_issues.append(
                {"kind": "false_chapter", "severity": "error", "page": pidx + 1, "detail": f"Likely false chapter from prose: {title!r}"}
            )
        prev_idx = max(prev_idx, pidx)

    # Check numeric chapter gaps (when book uses Chapter N)
    chap_nums = sorted(
        int(m.group(1))
        for ch in chapters
        for m in [re.match(r"^Chapter\s+(\d+)$", (ch.get("title") or "").strip(), re.I)]
        if m
    )
    if len(chap_nums) >= 5:
        expected = set(range(chap_nums[0], chap_nums[-1] + 1))
        missing = sorted(expected - set(chap_nums))
        if missing:
            book_issues.append(
                {"kind": "missing_chapters", "severity": "warn", "page": 1, "detail": f"Missing Chapter numbers: {missing[:20]}"}
            )

    # Per-page checks
    for i, pg in enumerate(pages):
        pnum = i + 1
        html = pg.get("html") or ""

        if not html.strip():
            add_page_issue(pnum, "empty_page", "info", "Page HTML is empty")
            continue

        # Dropcaps (allow one per chapter opening on the same page)
        dcs = re.findall(r'<p[^>]*class="[^"]*\bdropcap\b[^"]*"[^>]*>(.*?)</p>', html, re.DOTALL)
        chap_h2s = re.findall(r'<h2[^>]*class="[^"]*\bchap-title\b[^"]*"[^>]*>', html)
        if len(dcs) > max(1, len(chap_h2s)):
            add_page_issue(pnum, "multi_dropcap", "error", f"{len(dcs)} dropcap paragraphs on one page (only {len(chap_h2s)} chapter heading)")
        for dc in dcs:
            plain = strip_tags(dc).strip()
            if plain and (plain[0].islower() or (len(plain) > 1 and plain[0] in "“\"'" and plain[1].islower())):
                add_page_issue(pnum, "bad_dropcap", "error", f"Dropcap starts lowercase: {plain[:60]!r}")
            if plain and plain[0].islower() and re.search(r'[“"\']?[A-Z]\s', plain[:80]):
                add_page_issue(pnum, "displaced_dropcap", "error", f"Possible displaced dropcap letter: {plain[:60]!r}")

        # Leading broken quote/apostrophe/lowercase paragraph after heading or mid-page
        for m in re.finditer(r'<(?:h[23]|div)[^>]*>.*?</(?:h[23]|div)>\s*<p[^>]*>\s*([’\'a-z][^<]{0,50})', html, re.DOTALL):
            snippet = m.group(1).strip()
            if snippet and (snippet[0] in "’'" or re.match(r"^(?:ou|on’t|he|hey|his|hat|here|hen|t turns)\b", snippet)):
                add_page_issue(pnum, "displaced_dropcap", "error", f"Paragraph missing leading letter: {snippet[:50]!r}")

        # Stray single/double char headings
        for m in re.finditer(r"<h[1-4][^>]*>(.*?)</h[1-4]>", html, re.DOTALL):
            ht = strip_tags(m.group(1)).strip()
            if len(ht) <= 2 and not re.match(r"^(\d+|[IVX]+)$", ht):
                add_page_issue(pnum, "stray_heading", "error", f"Stray short heading: {ht!r}")

        # Unclassed h2
        for m in re.finditer(r"<h2(?![^>]*class=)[^>]*>(.*?)</h2>", html, re.DOTALL):
            ht = strip_tags(m.group(1)).strip()
            add_page_issue(pnum, "unclassed_heading", "warn", f"<h2> missing class='chap-title': {ht[:40]!r}")

        # Split kicker / glued speaker
        for m in re.finditer(r'<div class="chap-kicker">([^<]+(?:from|from the|of|with))</div>\s*<p>([^<]{1,100})', html, re.I):
            add_page_issue(pnum, "split_kicker", "warn", f"Kicker split across <p>: {m.group(1)} | {m.group(2)[:40]}")
        plain = strip_tags(html)
        for m in GLUED_SPEAKER_RE.finditer(plain):
            if m.group(1).lower() not in ("http:", "https:"):
                add_page_issue(pnum, "glued_speaker", "error", f"Glued speaker tag: {m.group(0)!r}")

        # Glued I + word
        for m in GLUED_I_RE.finditer(plain):
            add_page_issue(pnum, "glued_i", "error", f"Glued/displaced 'I': {m.group(1)!r}")

        # Mid-sentence lowercase break
        for m in re.finditer(r"([^\.\!\?\”\"\'\’\…\:\;\—\-\>\)\]])\s*</p>\s*<p[^>]*>\s*([a-z][^<]{0,25})", html):
            add_page_issue(pnum, "midsent_break", "error", f"Mid-sentence break: …{m.group(1)} // {m.group(2)}")

        # Missing image assets
        for m in re.finditer(r'src="([^"]+)"', html):
            src = m.group(1)
            if src.startswith(("http://", "https://", "data:")):
                continue
            rel = src.lstrip("./")
            full = os.path.join(ROOT, rel)
            if not os.path.exists(full):
                add_page_issue(pnum, "missing_img", "error", f"Missing image: {src}")

        # Raw << N >> chapter markers
        for m in re.finditer(r"(?:&lt;&lt;|<<)\s*\d+\s*(?:&gt;&gt;|>>)", html):
            add_page_issue(pnum, "raw_chapter_marker", "error", f"Unparsed chapter marker: {m.group(0)}")

        # Spaced-out PART headings (e.g. P A R T  O N E)
        for m in re.finditer(r"<p[^>]*>\s*(P\s+A\s+R\s+T\s+[A-Z\s]+)</p>", html):
            add_page_issue(pnum, "spaced_part_heading", "error", f"Unstyled spaced PART heading: {m.group(1).strip()!r}")

        # Orphan standalone quote paragraphs
        for m in re.finditer(r'<p[^>]*>\s*["“”\'’]\s*</p>', html):
            add_page_issue(pnum, "orphan_quote", "error", f"Orphan quote paragraph: {m.group(0)}")

        # Double hyphens in body text (ignore censorship/rule bars like ---BEEP---)
        text_only = strip_tags(html)
        if re.search(r"(?<!-)[A-Za-z0-9\"“”’']--(?![-A-Z]{2})|(?<!-)(?<!--)--[A-Za-z0-9\"“”’']", text_only):
            add_page_issue(pnum, "double_hyphen", "warn", "Double hyphen '--' in prose (use em-dash '—')")

        # Stray space before comma
        if re.search(r"[A-Za-z’'\"”]\s+,", text_only):
            add_page_issue(pnum, "space_before_comma", "warn", "Stray space before comma in prose")

        # Merged speaker turns inside transcript <p>
        if "Transcript" in (pg.get("chapter") or "") or 'chap-kicker">Transcript' in html:
            for pm in re.finditer(r"<p[^>]*>(.*?)</p>", html, re.DOTALL):
                sp = re.findall(r"(?:^|\s)([A-Z][a-z]{1,18}):\s", strip_tags(pm.group(1)))
                if len(sp) >= 2:
                    add_page_issue(pnum, "merged_speaker_turns", "warn", f"Merged speaker turns in one <p>: {sp[:4]}")

        # Giant collapsed paragraph wall with multiple quote pairs (dialogue collapse)
        for pm in re.finditer(r"<p[^>]*>(.*?)</p>", html, re.DOTALL):
            pt = strip_tags(pm.group(1)).strip()
            if len(pt) >= 1300 and pt.count("“") >= 4:
                add_page_issue(pnum, "wall_of_text", "info", f"Long collapsed dialogue paragraph ({len(pt)} chars)")

    error_count = sum(
        1 for iss in book_issues if iss["severity"] == "error"
    ) + sum(
        1 for lst in page_issues.values() for iss in lst if iss["severity"] == "error"
    )
    warn_count = sum(
        1 for iss in book_issues if iss["severity"] == "warn"
    ) + sum(
        1 for lst in page_issues.values() for iss in lst if iss["severity"] == "warn"
    )
    info_count = sum(
        1 for lst in page_issues.values() for iss in lst if iss["severity"] == "info"
    )

    return {
        "id": book_id,
        "file": f"book-data/{os.path.basename(path)}",
        "pageCount": len(pages),
        "chapterCount": len(chapters),
        "errors": error_count,
        "warnings": warn_count,
        "info": info_count,
        "flaggedPages": sorted(int(k) for k in page_issues.keys()),
        "bookIssues": book_issues,
        "pageIssues": page_issues,
    }


def main() -> None:
    parser = argparse.ArgumentParser(description="Audit book JSON formatting.")
    parser.add_argument("--book", help="Single book id (e.g. agggtm, toxic, ward-d)")
    parser.add_argument("--out", default=DEFAULT_OUT, help="Output JSON report path")
    args = parser.parse_args()

    if args.book:
        paths = [os.path.join(BOOK_DATA_DIR, f"{args.book}-book.json")]
    else:
        paths = sorted(glob.glob(os.path.join(BOOK_DATA_DIR, "*-book.json")))

    books_report = [audit_book(p) for p in paths if os.path.exists(p)]
    report = {
        "generatedAt": datetime.now(timezone.utc).isoformat(),
        "books": books_report,
    }

    os.makedirs(os.path.dirname(args.out), exist_ok=True)
    with open(args.out, "w", encoding="utf-8") as wf:
        json.dump(report, wf, indent=2, ensure_ascii=False)

    print(f"Wrote audit report to {args.out}")
    for b in books_report:
        print(
            f"  {b['id']:16s} pages={b['pageCount']:3d} chaps={b['chapterCount']:2d} "
            f"errors={b['errors']:3d} warns={b['warnings']:2d} info={b['info']:2d}"
        )


if __name__ == "__main__":
    main()
