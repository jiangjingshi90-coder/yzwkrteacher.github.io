from __future__ import annotations

import json
import mimetypes
import pathlib
import urllib.parse
import urllib.request
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer


ROOT = pathlib.Path(__file__).resolve().parent
HOST = "127.0.0.1"
PORT = 8080


class CoachHandler(BaseHTTPRequestHandler):
    def do_GET(self) -> None:
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == "/api/search":
            self.handle_search(parsed)
            return
        self.serve_static(parsed.path)

    def handle_search(self, parsed: urllib.parse.ParseResult) -> None:
        query = urllib.parse.parse_qs(parsed.query).get("q", [""])[0].strip()
        if not query:
            self.send_json({"error": "missing query"}, status=400)
            return

        ddg_url = "https://api.duckduckgo.com/?" + urllib.parse.urlencode(
            {
                "q": f"{query} HSK 2 Chinese example",
                "format": "json",
                "no_html": "1",
                "skip_disambig": "1",
            }
        )

        try:
            with urllib.request.urlopen(ddg_url, timeout=8) as response:
                payload = json.loads(response.read().decode("utf-8", "replace"))
        except Exception as exc:
            self.send_json({"error": str(exc)}, status=502)
            return

        summary = payload.get("AbstractText") or ""
        title = payload.get("Heading") or query
        url = payload.get("AbstractURL") or ""

        if not summary and payload.get("RelatedTopics"):
            first = payload["RelatedTopics"][0]
            summary = first.get("Text", "")
            url = first.get("FirstURL", url)

        self.send_json({"title": title, "summary": summary, "url": url})

    def serve_static(self, request_path: str) -> None:
        safe_path = urllib.parse.unquote(request_path).lstrip("/") or "index.html"
        target = (ROOT / safe_path).resolve()
        if ROOT not in target.parents and target != ROOT:
            self.send_error(403)
            return
        if target.is_dir():
            target = target / "index.html"
        if not target.exists():
            self.send_error(404)
            return

        content_type = mimetypes.guess_type(target.name)[0] or "application/octet-stream"
        data = target.read_bytes()
        self.send_response(200)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def send_json(self, payload: dict, status: int = 200) -> None:
        data = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def log_message(self, format: str, *args: object) -> None:
        print("%s - %s" % (self.address_string(), format % args))


def main() -> None:
    server = ThreadingHTTPServer((HOST, PORT), CoachHandler)
    print(f"Chinese speaking coach running at http://{HOST}:{PORT}/")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
