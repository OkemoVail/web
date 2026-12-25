/* Isolated Chromium checks. Static site + mocked API; no live accounts/services. */
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs/promises');
const http = require('node:http');
const { chromium } = require(process.env.CHESS_NODE_MODULES ? path.join(process.env.CHESS_NODE_MODULES, 'playwright') : 'playwright');
const root = path.resolve(__dirname, '..');
const id = '12345678-1234-4234-8234-123456789abc', secret = 'A'.repeat(43), invite = 'B'.repeat(43);
const initial = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
function view(revision = 0, status = 'waiting', seat = 'white') { return { id, revision, status, seat, mode: 'friend', fen: initial, moves: [], legal_moves: status === 'active' ? ['e2e4'] : [], ready: { white: false, black: false }, clocks: { white_ms: null, black_ms: null }, result: null, draw_offer: null }; }
(async () => {
  const server = http.createServer(async (req, res) => {
    try {
      const pathname = new URL(req.url, 'http://localhost').pathname;
      const file = path.resolve(root, '.' + (pathname.endsWith('/') ? pathname + 'index.html' : pathname));
      if (!file.startsWith(root + path.sep) || !/\.(html|css|js|svg|ttf)$/.test(file)) throw new Error('blocked');
      const data = await fs.readFile(file); res.setHeader('Content-Type', { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.ttf': 'font/ttf' }[path.extname(file)]); res.end(data);
    } catch (_) { res.statusCode = 404; res.end(); }
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  let browser;
  try { browser = await chromium.launch({ headless: true, executablePath: process.env.CHESS_CHROMIUM || undefined }); }
  catch (error) { await new Promise(resolve => server.close(resolve)); throw error; }
  const screenshots = process.env.CHESS_SCREENSHOTS || '/tmp/opencode/chess-web-screenshots'; await fs.mkdir(screenshots, { recursive: true });
  try {
    for (const width of [320, 390, 768, 1440]) for (const theme of ['light', 'dark']) {
      const context = await browser.newContext({ viewport: { width, height: 960 }, reducedMotion: 'reduce' });
      const page = await context.newPage(); const errors = []; page.on('pageerror', error => errors.push(error.message));
      await context.addInitScript(t => { localStorage.setItem('vail_theme', t); localStorage.setItem('vail_auth_token', 'never-send-this'); navigator.clipboard.writeText = async text => { window.copiedInvitation = text; }; }, theme);
      let state = view(), actions = 0, offline = false;
      await context.route('**/*', async route => {
        const request = route.request(), url = new URL(request.url());
        if (url.origin === base) return route.continue();
        if (url.origin !== 'https://api.okemovail.com') return route.abort();
        assert.ok(!JSON.stringify(request.headers()).includes('never-send-this'));
        assert.equal(request.headers().authorization, undefined);
        if (offline) return route.abort();
        const body = request.postDataJSON();
        let response = state;
        if (url.pathname === '/api/chess/games') response = { game: state, seat_secret: secret, invite_secret: invite };
        if (url.pathname.endsWith('/actions')) {
          actions++; assert.equal(request.headers()['x-chess-seat'], secret);
          if (body.action === 'ready') { state = { ...view(1, 'active'), ready: { white: true, black: true } }; }
          if (body.action === 'move') { assert.equal(body.uci, 'e2e4'); state = { ...state, revision: state.revision + 1, fen: 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1', moves: [{ uci: 'e2e4', san: 'e4' }], legal_moves: ['e7e5'] }; }
          if (body.action === 'resign') state = { ...state, revision: state.revision + 1, status: 'finished', result: { score: '0-1', reason: 'resignation' }, legal_moves: [] };
          response = state;
        }
        await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(response), headers: { 'Access-Control-Allow-Origin': base } });
      });
      await page.goto(base + '/chess/');
      await page.locator('#chess-create').click(); await page.locator('#chess-game').waitFor({ state: 'visible' });
      await page.locator('#chess-share').click();
      assert.equal(await page.evaluate(() => window.copiedInvitation), base + '/chess/?game=' + id + '#invite=' + invite);
      assert.ok(!(await page.locator('body').innerText()).includes(invite));
      await page.locator('#chess-ready').click(); await page.waitForFunction(() => document.querySelector('#chess-status').textContent === 'Your move.');
      await page.locator('[data-square="e2"]').focus(); await page.keyboard.press('Enter'); await page.keyboard.press('ArrowUp'); await page.keyboard.press('ArrowUp'); await page.keyboard.press('Enter');
      await page.waitForFunction(() => document.querySelector('#chess-moves').textContent.includes('e4'));
      assert.equal(actions, 2);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
      assert.match(await page.locator('body').evaluate(el => getComputedStyle(el).fontFamily), /Satoshi/);
      assert.equal(await page.locator('[data-square="e4"] img').evaluate(img => img.complete && img.naturalWidth > 0), true);
      assert.equal(await page.locator('#chess-board').evaluate(host => [...host.querySelectorAll('img, svg')].every(piece => {
        const p = piece.getBoundingClientRect(), square = piece.closest('button').getBoundingClientRect();
        return p.width > 0 && p.height > 0 && p.left >= square.left && p.right <= square.right && p.top >= square.top && p.bottom <= square.bottom;
      })), true, 'every piece must fit inside its square');
      await page.screenshot({ path: path.join(screenshots, `${width}-${theme}.png`), fullPage: true });
      await page.reload(); await page.waitForFunction(() => document.querySelector('#chess-moves').textContent.includes('e4'));
      offline = true; await page.evaluate(() => window.OkemoChess.instance.poll()); assert.match(await page.locator('#chess-message').innerText(), /fetch|connection/i);
      offline = false; await page.locator('#chess-retry').click(); await page.waitForFunction(() => document.querySelector('#chess-message').textContent.includes('up to date'));
      await page.locator('#chess-resign').click(); await page.locator('#chess-confirm button[value="cancel"]').click(); assert.equal(actions, 2);
      await page.locator('#chess-resign').click(); await page.locator('#chess-confirm button[value="resign"]').click(); await page.waitForFunction(() => document.querySelector('#chess-status').textContent.includes('resignation'));
      assert.deepEqual(errors, []); await context.close(); console.log(`PASS ${width} ${theme}: create/share/Ready/keyboard move/reload/offline/retry/resign`);
    }
    const context = await browser.newContext({ viewport: { width: 390, height: 844 } }); const page = await context.newPage();
    let claims = [], fail = true;
    await context.route('**/*', async route => {
      const url = new URL(route.request().url()); if (url.origin === base) return route.continue();
      if (url.origin !== 'https://api.okemovail.com') return route.abort();
      if (url.pathname.endsWith('/join')) { claims.push(route.request().postDataJSON().claim_secret); if (fail) return route.abort(); }
      await route.fulfill({ contentType: 'application/json', body: JSON.stringify(view(0, 'waiting', 'black')) });
    });
    await page.goto(base + '/chess/?game=' + id + '#invite=' + invite);
    assert.equal(new URL(page.url()).hash, ''); await page.locator('#chess-join').click(); await page.locator('#chess-retry').waitFor({ state: 'visible' });
    await page.reload(); fail = false; await page.locator('#chess-retry').click(); await page.locator('#chess-game').waitFor({ state: 'visible' }); assert.equal(claims[0], claims[1]);
    const promotion = { ...view(2, 'active', 'black'), fen: '4K2k/8/8/8/8/8/p7/8 b - - 0 1', legal_moves: ['a2a1q', 'a2a1n'], ready: { white: true, black: true } };
    await page.evaluate(s => window.OkemoChess.instance.accept(s), promotion);
    await page.locator('[data-square="a2"]').click(); await page.locator('[data-square="a1"]').click(); await page.locator('#chess-promotion').waitFor({ state: 'visible' });
    await page.keyboard.press('Escape'); await page.locator('#chess-promotion').waitFor({ state: 'hidden' });
    await context.close(); console.log('PASS invite fragment/lost join/reload/retry/promotion Escape');
    if (process.env.CHESS_TEST_DATABASE_URL) {
      const { spawn } = require('node:child_process');
      const service = spawn(process.env.CHESS_PYTHON || 'python3', ['-c',
        'import os,uvicorn; from chess_platform.runtime import create_runtime_app; uvicorn.run(create_runtime_app(os.environ["CHESS_TEST_DATABASE_URL"],origins=[os.environ["CHESS_TEST_ORIGIN"]]),host="127.0.0.1",port=18082,access_log=False,proxy_headers=False)'],
      { cwd: process.env.CHESS_BACKEND_DIR, env: { ...process.env, CHESS_TEST_ORIGIN: base }, stdio: ['ignore', 'ignore', 'pipe'] });
      try {
        await new Promise((resolve, reject) => {
          const timeout = setTimeout(() => reject(new Error('Isolated service startup timed out')), 10000);
          service.on('error', error => { clearTimeout(timeout); reject(error); });
          service.on('exit', code => { clearTimeout(timeout); reject(new Error('Isolated service exited: ' + code)); });
          service.stderr.on('data', chunk => { if (chunk.toString().includes('Application startup complete')) { clearTimeout(timeout); resolve(); } });
        });
        const white = await browser.newContext(), black = await browser.newContext();
        for (const client of [white, black]) await client.route('https://api.okemovail.com/**', async route => {
          const url = new URL(route.request().url());
          const response = await route.fetch({ url: 'http://127.0.0.1:18082' + url.pathname, maxRedirects: 0 });
          await route.fulfill({ response });
        });
        const a = await white.newPage(), b = await black.newPage();
        await a.goto(base + '/chess/'); await a.locator('#chess-create').click(); await a.locator('#chess-game').waitFor({ state: 'visible' });
        const invitation = await a.evaluate(() => { const id = new URL(location.href).searchParams.get('game'); const saved = JSON.parse(localStorage.getItem('okemo_chess_' + id)); return location.href + '#invite=' + saved.invite; });
        await b.goto(invitation); await b.locator('#chess-join').click(); await b.locator('#chess-game').waitFor({ state: 'visible' });
        await a.locator('#chess-ready').click();
        await b.evaluate(() => window.OkemoChess.instance.poll());
        await b.waitForFunction(() => document.querySelector('#chess-ready-state').textContent.includes('White ready'));
        await b.locator('#chess-ready').click();
        await a.waitForFunction(() => document.querySelector('#chess-status').textContent === 'Your move.');
        await a.locator('[data-square="e2"]').click(); await a.locator('[data-square="e4"]').click();
        await b.waitForFunction(() => document.querySelector('#chess-moves').textContent.includes('e4'));
        await b.locator('#chess-resign').click(); await b.locator('#chess-confirm button[value="resign"]').click();
        await a.waitForFunction(() => document.querySelector('#chess-status').textContent.includes('resignation'));
        await b.reload(); await b.waitForFunction(() => document.querySelector('#chess-status').textContent.includes('resignation'));
        await white.close(); await black.close(); console.log('PASS real isolated PostgreSQL/API: two guest browsers/create/join/Ready/move/resign/reload');
      } finally { service.kill('SIGTERM'); await new Promise(resolve => { if (service.exitCode !== null) resolve(); else service.once('exit', resolve); }); }
    }
  } finally { await browser.close(); await new Promise(resolve => server.close(resolve)); }
})().catch(error => { console.error(error); process.exitCode = 1; });
