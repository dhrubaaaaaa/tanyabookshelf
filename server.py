#!/usr/bin/env python3
"""Threaded archival bookshelf server with neural human TTS endpoint (edge-tts)."""

from collections import OrderedDict
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import asyncio
import base64
import json
import mimetypes
import os
import re
import threading
import urllib.parse
import urllib.request

import edge_tts

PORT = int(os.environ.get("PORT", "4173"))
ROOT = os.path.dirname(os.path.abspath(__file__))

mimetypes.add_type("application/javascript", ".mjs")
mimetypes.add_type("application/json", ".json")
mimetypes.add_type("image/svg+xml", ".svg")
mimetypes.add_type("audio/mpeg", ".mp3")
mimetypes.add_type("audio/mp4", ".m4a")
mimetypes.add_type("audio/ogg", ".ogg")
mimetypes.add_type("audio/ogg", ".opus")

VOICE_MAP = {
    "female-young": ("en-US-AvaNeural", "+2Hz", "+2%"),
    "female-mature": ("en-US-MichelleNeural", "-3Hz", "-3%"),
    "male-normal": ("en-US-AndrewNeural", "+0Hz", "+0%"),
    "male-heavy": ("en-US-ChristopherNeural", "-12Hz", "-6%"),
}

TTS_CACHE: OrderedDict[str, bytes] = OrderedDict()
CACHE_LOCK = threading.Lock()
MAX_CACHE = 240


def pct_delta(base_mul: float, extra_pct: int = 0) -> str:
    pct = round((base_mul - 1.0) * 100) + extra_pct
    pct = max(-45, min(60, pct))
    return f"{pct:+d}%"


async def synthesize_edge_tts(text: str, profile: str, mode: str, speed: float) -> dict:
    voice, base_pitch, base_rate_str = VOICE_MAP.get(profile, VOICE_MAP["female-young"])
    if not re.search(r"[A-Za-z0-9\u0980-\u09FF]", text):
        return {"audioB64": "", "boundaries": [], "voice": voice}

    base_rate_num = int(base_rate_str.replace("%", "").replace("+", ""))

    # Keep timbre, pitch, and volume 100% consistent per speaker across every sentence;
    # apply only subtle cadence differences so dialogue/thoughts never drop volume or shift voice.
    extra_rate = 0
    if mode in ("whisper", "thought"):
        extra_rate = -5
    elif mode == "dialogue":
        extra_rate = 2

    rate_str = pct_delta(speed, base_rate_num + extra_rate)

    comm = edge_tts.Communicate(
        text=text,
        voice=voice,
        rate=rate_str,
        pitch=base_pitch,
        volume="+0%",
        boundary="WordBoundary",
    )

    audio_chunks = bytearray()
    boundaries = []

    async for chunk in comm.stream():
        if chunk["type"] == "audio":
            audio_chunks.extend(chunk["data"])
        elif chunk["type"] == "WordBoundary":
            boundaries.append({
                "text": chunk.get("text", ""),
                "offsetMs": round(chunk.get("offset", 0) / 10000.0, 1),
                "durationMs": round(chunk.get("duration", 0) / 10000.0, 1),
                "textOffset": chunk.get("text_offset"),
                "wordLength": chunk.get("word_length"),
            })

    return {
        "audioB64": base64.b64encode(bytes(audio_chunks)).decode("ascii"),
        "boundaries": boundaries,
        "voice": voice,
    }


DEFAULT_NTFY_TOPIC = "tanya-meghna-dhru-8419"
DEFAULT_NTFY_SERVER = "https://ntfy.sh"


def load_push_config() -> dict:
    cfg_path = os.path.join(ROOT, "push-config.json")
    topic = DEFAULT_NTFY_TOPIC
    server_url = DEFAULT_NTFY_SERVER
    if os.path.exists(cfg_path):
        try:
            with open(cfg_path, "r", encoding="utf-8") as rf:
                cfg = json.load(rf)
            raw_topic = re.sub(r"[^A-Za-z0-9_-]", "", (cfg.get("topic") or "").strip())
            if raw_topic:
                topic = raw_topic
            raw_srv = (cfg.get("serverUrl") or "").strip().rstrip("/")
            if raw_srv.startswith(("https://", "http://")):
                server_url = raw_srv
        except Exception:
            pass
    return {"configured": True, "topic": topic, "serverUrl": server_url}


def send_ntfy_push(header_title: str, body_text: str, topic: str, server_url: str) -> tuple[bool, str]:
    endpoint = f"{server_url.rstrip('/')}/{urllib.parse.quote(topic)}"
    clean_header = header_title.encode("ascii", "ignore").decode("ascii").strip() or "New Book Order"
    req = urllib.request.Request(
        endpoint,
        data=body_text.encode("utf-8"),
        method="POST",
        headers={
            "Title": clean_header,
            "Priority": "high",
            "Tags": "book,rose",
            "User-Agent": "TanyaMeghnaBookshelf/1.0",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=8) as resp:
            return (200 <= resp.status < 300, "")
    except Exception as exc:
        return (False, str(exc))


class ArchivalHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def log_message(self, fmt, *args):
        pass

    def end_headers(self):
        self.send_header("Cache-Control", "no-store, must-revalidate")
        super().end_headers()

    def _send_json(self, status: int, data: dict):
        payload = json.dumps(data).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(payload)))
        self.end_headers()
        self.wfile.write(payload)

    def do_GET(self):
        if self.path == "/api/push-config":
            self._send_json(200, load_push_config())
            return
        if self.path == "/api/orders":
            req_path = os.path.join(ROOT, "book-requests.json")
            orders = []
            if os.path.exists(req_path):
                try:
                    with open(req_path, "r", encoding="utf-8") as rf:
                        orders = json.load(rf)
                except Exception:
                    orders = []
            self._send_json(200, {"orders": orders})
            return
        super().do_GET()

    def do_POST(self):
        if self.path == "/api/push-config":
            try:
                length = int(self.headers.get("Content-Length", "0"))
                body = json.loads(self.rfile.read(length).decode("utf-8"))
                topic = re.sub(r"[^A-Za-z0-9_-]", "", (body.get("topic") or "").strip())
                if not topic:
                    self._send_json(400, {"error": "Enter a valid ntfy topic"})
                    return
                raw_srv = ((body.get("serverUrl") or "").strip() or DEFAULT_NTFY_SERVER).rstrip("/")
                if not raw_srv.startswith(("https://", "http://")):
                    self._send_json(400, {"error": "Server URL must start with https:// or http://"})
                    return

                cfg = {"topic": topic, "serverUrl": raw_srv}
                cfg_path = os.path.join(ROOT, "push-config.json")
                with CACHE_LOCK:
                    with open(cfg_path, "w", encoding="utf-8") as wf:
                        json.dump(cfg, wf, ensure_ascii=False, indent=2)
                self._send_json(200, {"ok": True, "configured": True, "topic": topic, "serverUrl": raw_srv})
            except Exception as exc:
                self._send_json(500, {"error": str(exc)})
            return

        if self.path == "/api/push-test":
            try:
                cfg = load_push_config()
                ok, err = send_ntfy_push(
                    "Tanya (Meghna) Bookshelf",
                    "Phone push notifications are live! Every book order will arrive here instantly.",
                    cfg["topic"],
                    cfg["serverUrl"],
                )
                self._send_json(200 if ok else 502, {"ok": ok, "topic": cfg["topic"], "error": err})
            except Exception as exc:
                self._send_json(500, {"ok": False, "error": str(exc)})
            return

        if self.path == "/api/order":
            try:
                length = int(self.headers.get("Content-Length", "0"))
                body = json.loads(self.rfile.read(length).decode("utf-8"))
                req_path = os.path.join(ROOT, "book-requests.json")
                cfg = load_push_config()
                title = (body.get("title") or "").strip()
                author = (body.get("author") or "").strip() or "Not specified"
                note = (body.get("note") or "").strip() or "Standard edition"
                msg = (
                    f"New Book Order from Tanya (মেঘনা)\n"
                    f"Title: {title}\n"
                    f"Author: {author}\n"
                    f"Note: {note}"
                )
                push_sent, push_err = send_ntfy_push(
                    f"Book Order: {title}",
                    msg,
                    cfg["topic"],
                    cfg["serverUrl"],
                )
                body["pushDelivered"] = push_sent
                with CACHE_LOCK:
                    existing = []
                    if os.path.exists(req_path):
                        try:
                            with open(req_path, "r", encoding="utf-8") as rf:
                                existing = json.load(rf)
                        except Exception:
                            existing = []
                    existing.append(body)
                    with open(req_path, "w", encoding="utf-8") as wf:
                        json.dump(existing, wf, ensure_ascii=False, indent=2)

                self._send_json(200, {
                    "ok": True,
                    "count": len(existing),
                    "pushSent": push_sent,
                    "pushErr": push_err,
                    "topic": cfg["topic"],
                })
            except Exception as exc:
                self._send_json(500, {"error": str(exc)})
            return

        if self.path != "/api/tts":
            self.send_error(404)
            return

        try:
            length = int(self.headers.get("Content-Length", "0"))
            body = json.loads(self.rfile.read(length).decode("utf-8"))
            text = (body.get("text") or "").strip()
            profile = body.get("profile") or "female-young"
            mode = body.get("mode") or "normal"
            speed = float(body.get("speed") or 1.0)

            if not text:
                self.send_error(400, "Empty text")
                return

            cache_key = f"{profile}|{mode}|{speed:.2f}|{text}"
            with CACHE_LOCK:
                cached = TTS_CACHE.get(cache_key)
                if cached is not None:
                    TTS_CACHE.move_to_end(cache_key)

            if cached is None:
                result = asyncio.run(synthesize_edge_tts(text, profile, mode, speed))
                cached = json.dumps(result).encode("utf-8")
                with CACHE_LOCK:
                    TTS_CACHE[cache_key] = cached
                    if len(TTS_CACHE) > MAX_CACHE:
                        TTS_CACHE.popitem(last=False)

            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(cached)))
            self.end_headers()
            self.wfile.write(cached)
        except Exception as exc:
            err = json.dumps({"error": str(exc)}).encode("utf-8")
            self.send_response(500)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(err)))
            self.end_headers()
            self.wfile.write(err)


if __name__ == "__main__":
    server = ThreadingHTTPServer(("0.0.0.0", PORT), ArchivalHandler)
    print(f"Serving Tanya (মেঘনা) shelf + Neural TTS on http://127.0.0.1:{PORT}/")
    server.serve_forever()
