from http.server import BaseHTTPRequestHandler
import asyncio
import base64
import json
import re

import edge_tts

VOICE_MAP = {
    "female-young": ("en-US-AvaMultilingualNeural", "+0Hz", "+0%"),
    "female-mature": ("en-GB-SoniaNeural", "-2Hz", "-3%"),
    "male-normal": ("en-US-AndrewMultilingualNeural", "+0Hz", "+0%"),
    "male-heavy": ("en-US-BrianMultilingualNeural", "-8Hz", "-6%"),
}


def pct_delta(base_mul: float, extra_pct: int = 0) -> str:
    pct = round((base_mul - 1.0) * 100) + extra_pct
    pct = max(-45, min(60, pct))
    return f"{pct:+d}%"


async def synthesize_edge_tts(text: str, profile: str, mode: str, speed: float) -> dict:
    voice, base_pitch, base_rate_str = VOICE_MAP.get(profile, VOICE_MAP["female-young"])
    if not re.search(r"[A-Za-z0-9\u0980-\u09FF]", text):
        return {"audioB64": "", "boundaries": [], "voice": voice}

    base_rate_num = int(base_rate_str.replace("%", "").replace("+", ""))

    # Steady speaker pitch & volume so audiobook narration never shifts timbre or drops volume
    extra_rate = 0
    if mode in ("whisper", "thought"):
        extra_rate = -5
    elif mode == "dialogue":
        extra_rate = 2

    rate_str = pct_delta(speed, base_rate_num + extra_rate)

    comm = edge_tts.Communicate(
        text,
        voice=voice,
        rate=rate_str,
        pitch=base_pitch,
        volume="+0%",
        boundary="WordBoundary",
    )

    audio_chunks = bytearray()
    boundaries = []
    async for chunk in comm.stream():
        ctype = chunk.get("type")
        if ctype == "audio":
            audio_chunks.extend(chunk["data"])
        elif ctype == "WordBoundary":
            boundaries.append({
                "offsetMs": chunk.get("offset", 0) / 10000.0,
                "durationMs": chunk.get("duration", 0) / 10000.0,
                "text": chunk.get("text", ""),
                "textOffset": chunk.get("text_offset"),
                "wordLength": chunk.get("word_length"),
            })

    return {
        "audioB64": base64.b64encode(bytes(audio_chunks)).decode("ascii"),
        "boundaries": boundaries,
        "voice": voice,
    }


class handler(BaseHTTPRequestHandler):
    def do_POST(self):
        try:
            length = int(self.headers.get("Content-Length", "0"))
            body = json.loads(self.rfile.read(length).decode("utf-8"))
            text = (body.get("text") or "").strip()
            profile = body.get("profile") or "female-young"
            mode = body.get("mode") or "narration"
            speed = float(body.get("speed") or 1.0)
            if not text:
                self._send_json(400, {"error": "Empty text"})
                return
            result = asyncio.run(synthesize_edge_tts(text, profile, mode, speed))
            self._send_json(200, result)
        except Exception as exc:
            self._send_json(500, {"error": str(exc)})

    def _send_json(self, status: int, data: dict):
        payload = json.dumps(data).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(payload)))
        self.end_headers()
        self.wfile.write(payload)
