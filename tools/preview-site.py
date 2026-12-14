"""Loopback static preview with the production extensionless HTML routes."""
import argparse
import http.server
import os
import stat
from pathlib import Path
from urllib.parse import unquote, urlsplit, urlunsplit


class PreviewHandler(http.server.SimpleHTTPRequestHandler):
    # This previews public static assets, not an arbitrary repository browser.
    public_suffixes = frozenset({
        '.html', '.css', '.js', '.mjs', '.json', '.svg', '.png', '.jpg',
        '.jpeg', '.webp', '.gif', '.ico', '.woff', '.woff2', '.ttf', '.otf',
        '.wasm', '.bin', '.data', '.txt', '.md', '.pdf', '.zip', '.gz',
        '.mp4', '.webm', '.mov', '.mp3', '.wav', '.ogg', '.sh', '.ps1',
    })
    private_names = frozenset({
        'node_modules', 'tools', 'scripts', 'tests', 'private', 'secrets',
        'credentials', 'backups', 'logs', 'backend', 'claude.md', 'agents.md',
        'package.json', 'package-lock.json', 'tailwind.config.js', '67.md',
    })
    private_stems = frozenset({'secret', 'secrets', 'credential', 'credentials',
                               'private', 'backup', 'backups', 'token', 'tokens',
                               'password', 'passwords', 'id_rsa', 'id_ed25519'})

    @classmethod
    def _public_parts(cls, parts):
        return all(part and not part.startswith('.') and
                   part.lower() not in cls.private_names and
                   part.lower().split('.')[0] not in cls.private_stems and
                   not part.lower().startswith(('test-', 'test_', 'zz-')) and
                   not part.endswith('~') and
                   not any(word in part.lower() for word in
                           ('.env', '.secret', '.credential', '.backup', '.bak.'))
                   for part in parts)

    def _open_parts(self, parts):
        """Walk with directory FDs: no symlinks, including during rename races."""
        fd = os.open(self.directory, os.O_RDONLY | os.O_DIRECTORY | os.O_NOFOLLOW)
        try:
            for index, part in enumerate(parts):
                flags = os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK
                if index < len(parts) - 1:
                    flags |= os.O_DIRECTORY
                child = os.open(part, flags, dir_fd=fd)
                os.close(fd)
                fd = child
            result, fd = fd, None
            return result
        finally:
            if fd is not None:
                os.close(fd)

    def send_head(self):
        # Shared by GET and HEAD; never delegate a rejected path to the stdlib.
        fd = None
        try:
            host = urlsplit('//' + self.headers.get('Host', ''))
            if (host.hostname not in {'localhost', '127.0.0.1'} or
                    host.port != self.server.server_port or host.username or
                    host.password or host.path or host.query or host.fragment):
                self.send_error(403, 'Loopback Host required')
                return None
            url = urlsplit(self.path)
            path = unquote(url.path, errors='strict')
            if (url.scheme or url.netloc or not path.startswith('/') or
                    '\\' in path or any(ord(char) < 32 or ord(char) == 127 for char in path)):
                raise ValueError('Invalid path')
            parts = [part for part in path.split('/') if part]
            if not self._public_parts(parts):
                raise ValueError('Private path')
            try:
                fd = self._open_parts(parts)
            except FileNotFoundError:
                if not parts or Path(parts[-1]).suffix or path.endswith('/'):
                    raise
                parts[-1] += '.html'
                fd = self._open_parts(parts)
            info = os.fstat(fd)
            if stat.S_ISDIR(info.st_mode):
                if not path.endswith('/'):
                    self.send_response(301)
                    self.send_header('Location', urlunsplit(('', '', url.path + '/', url.query, '')))
                    self.send_header('Content-Length', '0')
                    self.end_headers()
                    return None
                os.close(fd)
                fd = None
                parts.append('index.html')
                fd = self._open_parts(parts)
                info = os.fstat(fd)
            if (not stat.S_ISREG(info.st_mode) or
                    Path(parts[-1]).suffix.lower() not in self.public_suffixes):
                raise ValueError('Not a public static file')
            stream = os.fdopen(fd, 'rb')
            fd = None
            self.send_response(200)
            self.send_header('Content-type', self.guess_type(parts[-1]))
            self.send_header('Content-Length', str(info.st_size))
            self.send_header('Last-Modified', self.date_time_string(info.st_mtime))
            self.end_headers()
            return stream
        except (OSError, ValueError, UnicodeError):
            self.send_error(404, 'Not found')
            return None
        finally:
            if fd is not None:
                os.close(fd)

    def list_directory(self, path):
        self.send_error(404, 'Not found')
        return None

    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        self.send_header('X-Content-Type-Options', 'nosniff')
        super().end_headers()


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--port', type=int, default=8773)
    parser.add_argument('--directory', default=str(Path(__file__).resolve().parents[1]))
    args = parser.parse_args()
    root = str(Path(args.directory).resolve(strict=True))
    handler = lambda *a, **kw: PreviewHandler(*a, directory=root, **kw)
    http.server.ThreadingHTTPServer(('127.0.0.1', args.port), handler).serve_forever()
