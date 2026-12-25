const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { JSDOM } = require(process.env.CHESS_NODE_MODULES ? path.join(process.env.CHESS_NODE_MODULES, 'jsdom') : 'jsdom');
const root = path.resolve(__dirname, '..');
test('homepage exposes Chess in tools and footer with honest launch status', () => {
  const home = new JSDOM(fs.readFileSync(path.join(root, 'index.html'), 'utf8'));
  assert.equal(home.window.document.querySelector('.hp-tools-story-list a[href="/chess/"]')?.textContent.trim(), 'Open Chess ↗');
  assert.equal(home.window.document.querySelector('.hp-footer-links a[href="/chess/"]')?.textContent, 'Chess');
  assert.match(fs.readFileSync(path.join(root, 'chess/index.html'), 'utf8'), /Friend matches aren’t publicly available yet/);
  home.window.close();
});
const secret = 'A'.repeat(43);
const id = '12345678-1234-4234-8234-123456789abc';
const fen = '8/P7/8/8/8/8/4P3/4K2k w - - 0 1';
function fixture(hash = '') {
  const dom = new JSDOM(fs.readFileSync(path.join(root, 'chess/index.html'), 'utf8'), { url: `https://okemovail.com/chess/?game=${id}${hash}`, runScripts: 'outside-only', pretendToBeVisual: true });
  dom.window.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
  for (const file of ['bootstrap.js', 'api.js', 'board.js', 'app.js']) dom.window.eval(fs.readFileSync(path.join(root, 'chess', file), 'utf8'));
  return dom;
}
function snapshot(revision = 1) { return { id, revision, mode: 'friend', status: 'active', fen, seat: 'white', ready: { white: true, black: true }, moves: [], legal_moves: ['e2e4', 'a7a8q', 'a7a8r', 'a7a8b', 'a7a8n'], clocks: { white_ms: null, black_ms: null }, result: null, draw_offer: null }; }
test('fragment removed before optional scripts; secrets absent from DOM', () => {
  const dom = fixture(`#invite=${secret}`);
  assert.equal(dom.window.location.hash, '');
  assert.equal(dom.window.OkemoChess.invitation, secret);
  assert.ok(!dom.window.document.body.textContent.includes(secret));
  const html = fs.readFileSync(path.join(root, 'chess/index.html'), 'utf8');
  assert.ok(html.indexOf('bootstrap.js') < html.indexOf('stylesheet'));
  dom.window.close();
});
test('guest transport fixed origin, no account credentials, redirects rejected', async () => {
  const dom = fixture(); let capture;
  dom.window.localStorage.setItem('vail_auth_token', 'account-secret');
  dom.window.localStorage.setItem('vail_custom_backend_url', 'https://evil.example');
  dom.window.fetch = async (url, options) => { capture = { url, options }; return { ok: true, status: 200, text: async () => JSON.stringify(snapshot()) }; };
  await dom.window.OkemoChess.api.request(`/games/${id}`, { seat: secret });
  assert.equal(capture.url, `https://api.okemovail.com/api/chess/games/${id}`);
  assert.equal(capture.options.credentials, 'omit'); assert.equal(capture.options.redirect, 'error');
  assert.equal(capture.options.referrerPolicy, 'no-referrer');
  assert.equal(capture.options.headers['X-Chess-Seat'], secret);
  assert.ok(!JSON.stringify(capture).includes('account-secret'));
  await assert.rejects(dom.window.OkemoChess.api.request('https://evil.example'), /Invalid/);
  dom.window.close();
});
test('claim storage failure never consumes invitation', async () => {
  const dom = fixture(`#invite=${secret}`); let requests = 0;
  dom.window.Storage.prototype.setItem = () => { throw new Error('denied'); };
  dom.window.OkemoChess.api.request = async () => { requests++; return snapshot(); };
  const app = dom.window.OkemoChess.app.mount();
  await app.join(); assert.equal(requests, 0);
  assert.match(dom.window.document.querySelector('#chess-message').textContent, /storage/i);
  app.destroy(); dom.window.close();
});
test('lost join response retries same durable claim after reload', async () => {
  const dom = fixture(`#invite=${secret}`); const claims = [];
  dom.window.OkemoChess.api.request = async (url, options) => { claims.push(options.body.claim_secret); throw new Error('offline'); };
  const app = dom.window.OkemoChess.app.mount();
  await app.join(); await app.join();
  assert.equal(claims.length, 2); assert.equal(claims[0], claims[1]);
  const saved = dom.window.localStorage.getItem(`okemo_chess_${id}`);
  app.destroy(); const other = fixture(); other.window.localStorage.setItem(`okemo_chess_${id}`, saved);
  other.window.OkemoChess.api.request = async (url, options) => { claims.push(options.body.claim_secret); return snapshot(); };
  const restored = other.window.OkemoChess.app.mount(); await restored.join();
  assert.equal(claims[2], claims[0]); restored.destroy(); dom.window.close(); other.window.close();
});
test('stale snapshots ignored and poll single flight', async () => {
  const dom = fixture(); const app = dom.window.OkemoChess.app.mount();
  assert.equal(app.accept(snapshot(4)), true); assert.equal(app.accept(snapshot(3)), false);
  let resolve, count = 0;
  dom.window.localStorage.setItem(`okemo_chess_${id}`, JSON.stringify({ seat: secret }));
  app.destroy();
  dom.window.OkemoChess.api.request = () => { count++; return new Promise(r => { resolve = r; }); };
  const restored = dom.window.OkemoChess.app.mount();
  const one = restored.poll(); const two = restored.poll();
  assert.equal(count, 1); resolve(snapshot(5)); await Promise.all([one, two]);
  restored.destroy(); dom.window.close();
});
test('keyboard promotion chooses exact UCI, authoritative board only', () => {
  const dom = fixture(); const moves = []; const board = dom.window.OkemoChess.board.mount(dom.window.document.querySelector('#chess-board'), { onMove: uci => moves.push(uci) });
  board.update(snapshot());
  const square = name => dom.window.document.querySelector(`[data-square="${name}"]`);
  square('e2').focus(); square('e2').dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: 'ArrowUp', bubbles: true }));
  assert.equal(dom.window.document.activeElement.dataset.square, 'e3');
  square('a7').click(); square('a8').click();
  dom.window.document.querySelector('[data-promote="n"]').click();
  assert.deepEqual(moves, ['a7a8n']); assert.match(square('a7').getAttribute('aria-label'), /pawn/i);
  board.flip(); assert.equal(dom.window.document.querySelector('[data-square]').dataset.square, 'h1');
  board.destroy(); dom.window.close();
});
test('ambiguous mutation retry preserves exact durable request', async () => {
  const dom = fixture(); dom.window.localStorage.setItem(`okemo_chess_${id}`, JSON.stringify({ seat: secret }));
  const payloads = [];
  dom.window.OkemoChess.api.request = async (url, opts) => {
    if (!opts?.body) return snapshot(); payloads.push(JSON.stringify(opts.body));
    if (payloads.length === 1) throw new Error('lost response'); return snapshot(2);
  };
  const app = dom.window.OkemoChess.app.mount(); app.accept(snapshot());
  await app.act('move', 'e2e4'); await app.retry();
  assert.equal(payloads.length, 2); assert.equal(payloads[0], payloads[1]);
  assert.equal(JSON.parse(dom.window.localStorage.getItem(`okemo_chess_${id}`)).pending, undefined);
  app.destroy(); dom.window.close();
});
test('retry acknowledgement clears pending without rolling back a newer poll', async () => {
  const dom = fixture(); dom.window.localStorage.setItem(`okemo_chess_${id}`, JSON.stringify({ seat: secret }));
  let attempts = 0;
  dom.window.OkemoChess.api.request = async () => { if (++attempts === 1) throw new Error('lost'); return snapshot(2); };
  const app = dom.window.OkemoChess.app.mount(); app.accept(snapshot(1));
  await app.act('move', 'e2e4'); app.accept(snapshot(5)); await app.retry();
  assert.equal(JSON.parse(dom.window.localStorage.getItem(`okemo_chess_${id}`)).pending, undefined);
  assert.equal(app.accept(snapshot(4)), false);
  app.destroy(); dom.window.close();
});
