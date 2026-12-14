"""Isolated stdlib regressions; never serves or reads real repository secrets."""
import functools
import http.client
import http.server
import importlib.util
import os
from pathlib import Path
import tempfile
import threading
import unittest


spec = importlib.util.spec_from_file_location('preview_site', Path(__file__).with_name('preview-site.py'))
preview = importlib.util.module_from_spec(spec)
spec.loader.exec_module(preview)


class QuietHandler(preview.PreviewHandler):
    def log_message(self, *args):
        pass


class PreviewSecurityTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.fixture = tempfile.TemporaryDirectory(prefix='preview-security-', dir='/tmp/opencode')
        base = Path(cls.fixture.name)
        cls.root = base / 'public'
        cls.root.mkdir()
        fixtures = {
            'index.html': 'fixture home', 'AI/chat.html': 'fixture chat',
            'src/site.css': 'fixture css', 'listing/visible.txt': 'fixture listing',
            '.git/config': 'synthetic private marker', '.env': 'synthetic private marker',
            'nested/.env.local': 'synthetic private marker',
            'private/data.json': 'synthetic private marker',
            'credentials/token.json': 'synthetic private marker',
            'tools/probe.py': 'synthetic private marker',
            'CLAUDE.md': 'synthetic private marker', 'data.pem': 'synthetic private marker',
            'config.json.bak': 'synthetic private marker',
            'secrets.json': 'synthetic private marker',
            'nested/token.json': 'synthetic private marker',
        }
        for name, content in fixtures.items():
            target = cls.root / name
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_text(content)
        outside = base / 'outside'
        outside.mkdir()
        (outside / 'index.html').write_text('synthetic outside marker')
        (cls.root / 'escape.html').symlink_to(outside / 'index.html')
        (cls.root / 'escape-dir').symlink_to(outside, target_is_directory=True)
        (cls.root / 'inside.html').symlink_to(cls.root / 'index.html')
        os.mkfifo(cls.root / 'pipe.txt')
        cls.server = http.server.ThreadingHTTPServer(
            ('127.0.0.1', 0), functools.partial(QuietHandler, directory=str(cls.root)))
        cls.thread = threading.Thread(target=cls.server.serve_forever, daemon=True)
        cls.thread.start()

    @classmethod
    def tearDownClass(cls):
        cls.server.shutdown()
        cls.server.server_close()
        cls.thread.join()
        cls.fixture.cleanup()

    def request(self, path, method='GET', headers=None):
        connection = http.client.HTTPConnection('127.0.0.1', self.server.server_port, timeout=3)
        try:
            connection.request(method, path, headers=headers or {})
            response = connection.getresponse()
            return response.status, dict(response.getheaders()), response.read()
        finally:
            connection.close()

    def test_public_get_and_head(self):
        for route, body in [('/', b'fixture home'), ('/AI/chat?x=1', b'fixture chat'),
                            ('/AI/chat.html', b'fixture chat'), ('/src/site.css', b'fixture css')]:
            with self.subTest(route=route):
                status, headers, actual = self.request(route)
                self.assertEqual((status, actual), (200, body))
                self.assertEqual(headers['Cache-Control'], 'no-store')
                self.assertEqual(headers['X-Content-Type-Options'], 'nosniff')
                status, headers, actual = self.request(route, 'HEAD')
                self.assertEqual((status, actual), (200, b''))
                self.assertEqual(int(headers['Content-Length']), len(body))

    def test_private_and_traversal_paths_fail_for_both_methods(self):
        paths = ['/%20.env', '/.env', '/%2eenv', '/.git/config', '/%2egit/config',
                 '/nested/.env.local', '/private/data.json', '/credentials/token.json',
                 '/tools/probe.py', '/CLAUDE.md', '/data.pem', '/config.json.bak',
                 '/secrets.json', '/nested/token.json',
                 '/../outside/index.html', '/%2e%2e/outside/index.html',
                 '/src/../index.html', '/src%2f..%2findex.html',
                 '/src%5c..%5cindex.html', '/index.html%00', '/%FF', '/missing']
        for method in ['GET', 'HEAD']:
            for path in paths:
                with self.subTest(method=method, path=path):
                    status, _, body = self.request(path, method)
                    self.assertEqual(status, 404)
                    self.assertNotIn(b'synthetic private marker', body)

    def test_symlinks_and_nonregular_files_fail(self):
        for method in ['GET', 'HEAD']:
            for path in ['/escape.html', '/escape', '/escape-dir/',
                         '/escape-dir/index.html', '/inside.html', '/pipe.txt']:
                with self.subTest(method=method, path=path):
                    status, _, body = self.request(path, method)
                    self.assertEqual(status, 404)
                    self.assertNotIn(b'synthetic outside marker', body)

    def test_directories_never_list(self):
        for method in ['GET', 'HEAD']:
            status, _, body = self.request('/listing/', method)
            self.assertEqual(status, 404)
            self.assertNotIn(b'visible.txt', body)
            status, headers, body = self.request('/AI?x=1', method)
            self.assertEqual((status, headers['Location'], body), (301, '/AI/?x=1', b''))

    def test_rebinding_hosts_and_absolute_targets_fail(self):
        for method in ['GET', 'HEAD']:
            for host in ['evil.example', 'evil.example:' + str(self.server.server_port),
                         '127.0.0.1:1', '127.0.0.1.evil.example', 'user@127.0.0.1']:
                with self.subTest(method=method, host=host):
                    self.assertEqual(self.request('/', method, {'Host': host})[0], 403)
            host = '127.0.0.1:' + str(self.server.server_port)
            self.assertEqual(self.request('http://evil.example/index.html', method,
                                          {'Host': host})[0], 404)


if __name__ == '__main__':
    unittest.main()
