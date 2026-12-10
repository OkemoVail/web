"""Loopback static preview with the production extensionless HTML routes."""
import argparse
import http.server
from pathlib import Path
from urllib.parse import urlsplit, urlunsplit


class PreviewHandler(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        url = urlsplit(self.path)
        target = Path(self.translate_path(url.path))
        if not target.exists() and not target.suffix and target.with_suffix('.html').is_file():
            self.path = urlunsplit(('', '', url.path + '.html', url.query, ''))
        super().do_GET()

    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--port', type=int, default=8773)
    parser.add_argument('--directory', default=str(Path(__file__).resolve().parents[1]))
    args = parser.parse_args()
    root = args.directory
    handler = lambda *a, **kw: PreviewHandler(*a, directory=root, **kw)
    http.server.ThreadingHTTPServer(('127.0.0.1', args.port), handler).serve_forever()
