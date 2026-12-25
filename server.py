from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse
import argparse
import mimetypes
import webbrowser


PROJECT_DIR = Path(__file__).resolve().parent
ALLOWED_FILES = {
    "/": "index.html",
    "/index.html": "index.html",
    "/styles.css": "styles.css",
    "/script.js": "script.js",
    "/mazda5-white.jpg": "mazda5-white.jpg",
    "/stepan_persoenlicher_fahrer.jpg": "stepan_persoenlicher_fahrer.jpg",
}


class ProjectHandler(BaseHTTPRequestHandler):
    def do_GET(self):
        path = urlparse(self.path).path
        filename = ALLOWED_FILES.get(path)
        if filename is None:
            self.send_error(404, "File not found")
            return

        file_path = PROJECT_DIR / filename
        if not file_path.is_file():
            self.send_error(404, "File not found")
            return

        content = file_path.read_bytes()
        content_type = mimetypes.guess_type(filename)[0] or "application/octet-stream"
        self.send_response(200)
        self.send_header(
            "Content-Type",
            f"{content_type}; charset=utf-8"
            if content_type.startswith("text/")
            else content_type,
        )
        self.send_header("Content-Length", str(len(content)))
        self.end_headers()
        self.wfile.write(content)

    def log_message(self, format, *args):
        print("%s - %s" % (self.address_string(), format % args))


def main():
    parser = argparse.ArgumentParser(description="Baloh Lifer local website")
    parser.add_argument("--host", default="127.0.0.1")
    parser.add_argument("--port", type=int, default=4173)
    parser.add_argument("--no-browser", action="store_true")
    args = parser.parse_args()

    server = ThreadingHTTPServer((args.host, args.port), ProjectHandler)
    url = f"http://127.0.0.1:{args.port}/"
    print(f"Baloh Lifer: {url}")
    print("Press Ctrl+C to stop.")

    if not args.no_browser:
        webbrowser.open(url)

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
