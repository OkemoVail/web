(function () {
  'use strict';
  const ns = window.OkemoChess = window.OkemoChess || {};
  const validSecret = s => typeof s === 'string' && /^[A-Za-z0-9_-]{43}$/.test(s);
  const validId = s => typeof s === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(s);
  const secret = () => { const bytes = crypto.getRandomValues(new Uint8Array(32)); return btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
  ns.app = { mount() {
    const $ = id => document.getElementById('chess-' + id);
    let id = new URL(location.href).searchParams.get('game'), record = {}, current = null;
    let destroyed = false, busy = false, flight = null, timer = null, failures = 0, pauseUntil = 0;
    const controller = new AbortController(), listeners = [];
    function on(element, event, handler) { element.addEventListener(event, handler); listeners.push(() => element.removeEventListener(event, handler)); }
    function message(text, retryable = false) { $('message').textContent = text; $('retry').hidden = !retryable; }
    function save(value, gameId = id) {
      const json = JSON.stringify(value); localStorage.setItem('okemo_chess_' + gameId, json);
      if (localStorage.getItem('okemo_chess_' + gameId) !== json) throw new Error('Browser storage could not save your seat. Nothing has been joined.');
      record = value;
    }
    function load() {
      if (!validId(id)) { id = null; return; }
      try {
        const value = JSON.parse(localStorage.getItem('okemo_chess_' + id) || '{}');
        if (validSecret(value.seat) || validSecret(value.claim)) record = value;
      } catch (_) { message('Browser storage is unavailable. Enable storage before joining.'); }
    }
    load();
    function request(path, options = {}) { return ns.api.request(path, { ...options, signal: controller.signal }); }
    function render() {
      if (!current) return;
      const active = current.status === 'active', waiting = current.status === 'waiting';
      const locked = busy || !!record.pending;
      $('game').hidden = false; $('lobby').hidden = true;
      $('seat').textContent = 'You · ' + (current.seat === 'white' ? 'White' : 'Black');
      $('opponent').textContent = current.seat === 'white' ? 'Black' : 'White';
      $('status').textContent = current.result ? `${current.result.score} · ${String(current.result.reason).replace(/_/g, ' ')}` : waiting ? 'Ready when you are.' : active ? (current.fen.split(' ')[1] === (current.seat === 'white' ? 'w' : 'b') ? 'Your move.' : 'Your friend’s move.') : current.status === 'expired' ? 'This game has expired.' : 'Game paused.';
      $('ready-state').textContent = waiting ? `White ${current.ready.white ? 'ready' : 'not ready'} · Black ${current.ready.black ? 'ready' : 'not ready'}` : (current.draw_offer ? (current.draw_offer === current.seat ? 'You offered a draw.' : 'Your friend offered a draw.') : '');
      $('ready').hidden = !waiting; $('ready').disabled = locked || current.ready[current.seat];
      $('invite').hidden = !waiting || !validSecret(record.invite);
      for (const button of document.querySelectorAll('[data-action]')) {
        const action = button.dataset.action;
        button.hidden = !active || (action !== 'offer_draw' && (!current.draw_offer || current.draw_offer === current.seat));
        button.disabled = locked || (action === 'offer_draw' && !!current.draw_offer);
      }
      $('resign').hidden = !active; $('resign').disabled = locked;
      $('claim').hidden = !active; $('claim').disabled = locked || current.fen.split(' ')[1] !== (current.seat === 'white' ? 'w' : 'b');
      $('new').hidden = !['finished', 'expired'].includes(current.status);
      $('new').disabled = locked;
      const rows = document.createDocumentFragment();
      for (let i = 0; i < current.moves.length; i += 2) { const li = document.createElement('li'); const white = document.createElement('span'), black = document.createElement('span'); white.textContent = current.moves[i].san; black.textContent = current.moves[i + 1]?.san || ''; li.append(white, black); rows.append(li); }
      $('moves').replaceChildren(rows); $('no-moves').hidden = current.moves.length > 0;
      board.update({ ...current, input_locked: locked });
    }
    const board = ns.board.mount($('board'), { onMove: uci => act('move', uci) });
    function accept(view, acknowledgement = false) {
      if (destroyed || !view || !validId(view.id) || (id && view.id !== id) || !Number.isInteger(view.revision) || !['white', 'black'].includes(view.seat) || !Array.isArray(view.moves) || !Array.isArray(view.legal_moves) || typeof view.fen !== 'string' || !view.ready || !view.clocks) return false;
      if (current && view.revision < current.revision) return acknowledgement;
      current = view; render(); return true;
    }
    function failure(error) {
      failures++; if (error.retryAfter) pauseUntil = Date.now() + error.retryAfter;
      const detail = error.status === 404 ? 'Game unavailable: the invitation may have expired, the seat may be lost, or this browser doesn’t have access.' : error.name === 'AbortError' ? 'Connection timed out. Your last confirmed position is unchanged.' : error.message;
      message(detail + (record.pending ? ' The action is saved; Retry sends the identical request.' : ''), true);
    }
    function schedule() {
      clearTimeout(timer); timer = null;
      if (destroyed || document.hidden || !id || !validSecret(record.seat) || ['finished', 'expired'].includes(current?.status)) return;
      timer = setTimeout(poll, Math.max(Math.min(10000, 1000 * 2 ** Math.min(failures, 4)), pauseUntil - Date.now()));
    }
    async function poll() {
      if (destroyed || flight || document.hidden || !id || !validSecret(record.seat)) return flight;
      clearTimeout(timer); timer = null;
      flight = (async () => {
        try { const view = await request('/games/' + id, { seat: record.seat });
          if (accept(view)) { failures = 0; if (!busy && !record.pending) message('Connected · your position is up to date.'); }
        } catch (error) { if (!destroyed) failure(error); }
        finally { flight = null; schedule(); }
      })();
      return flight;
    }
    async function create() {
      if (busy || destroyed || record.pending) return;
      busy = true; $('create').disabled = true; $('new').disabled = true;
      try {
        // Confirm durable storage before creating a guest game.
        const probe = 'okemo_chess_storage_probe'; localStorage.setItem(probe, 'ok');
        if (localStorage.getItem(probe) !== 'ok') throw new Error('Browser storage is unavailable'); localStorage.removeItem(probe);
        const response = await request('/games', { method: 'POST', body: { mode: 'friend', time_control: 'untimed' } });
        if (!validSecret(response.seat_secret) || !validSecret(response.invite_secret) || !validId(response.game?.id)) throw new Error('Invalid challenge response');
        // Preserve the original game and stop its polling before switching.
        save({ seat: response.seat_secret, invite: response.invite_secret }, response.game.id);
        clearTimeout(timer); id = response.game.id; current = null; ns.invitation = null;
        history.replaceState(history.state, '', location.pathname + '?game=' + id);
        if (!accept(response.game)) throw new Error('Invalid game snapshot');
        message('Challenge created. Copy the invitation, then both choose I’m ready.'); schedule();
      } catch (error) { failure(error); }
      finally { busy = false; $('create').disabled = false; render(); }
    }
    async function join() {
      if (busy || destroyed || !id) return;
      busy = true; $('join').disabled = true;
      try {
        const invite = ns.invitation || record.invite;
        if (!validSecret(invite)) throw new Error('Open a valid invitation from your friend.');
        const claim = validSecret(record.claim) ? record.claim : secret();
        try { save({ ...record, invite, claim }); } catch (_) { throw new Error('Browser storage is unavailable. Enable storage before joining; nothing has been joined.'); }
        const view = await request('/games/' + id + '/join', { method: 'POST', body: { invite_secret: invite, claim_secret: claim } });
        if (!accept(view)) throw new Error('Invalid joined game snapshot');
        // The persisted claim already authenticates the seat if this write fails.
        save({ seat: claim }); ns.invitation = null; message('Joined. Both players must choose I’m ready.'); schedule();
      } catch (error) { failure(error); }
      finally { busy = false; $('join').disabled = false; render(); }
    }
    async function sendPending() {
      if (busy || destroyed || !record.pending || !validSecret(record.seat)) return;
      busy = true; render();
      const payload = record.pending;
      try {
        const view = await request('/games/' + id + '/actions', { method: 'POST', seat: record.seat, body: payload });
        if (!accept(view, true)) throw new Error('Invalid action response');
        const value = { ...record }; delete value.pending; save(value); accept(view);
        failures = 0; message('Connected · action confirmed.');
      } catch (error) {
        if ([400, 404, 409, 410, 422].includes(error.status)) {
          try { const value = { ...record }; delete value.pending; save(value); } catch (_) { /* retain lock until storage recovers */ }
        }
        failure(error);
      } finally { busy = false; render(); schedule(); }
    }
    async function act(action, uci) {
      if (!current || busy || destroyed || record.pending || !validSecret(record.seat)) return;
      const payload = { revision: current.revision, request_id: crypto.randomUUID(), action };
      if (uci) payload.uci = uci;
      try { save({ ...record, pending: payload }); } catch (_) { message('Browser storage could not save this action. No action was sent.', true); return; }
      await sendPending();
    }
    async function retry() {
      if (Date.now() < pauseUntil) { message('Please wait before retrying.', true); return; }
      if (record.pending) return sendPending();
      if (validSecret(record.claim) && !record.seat) return join();
      if (record.seat) return poll();
      if (id && ns.invitation) return join();
      message('Create a new challenge when the service is available.');
    }
    on($('create'), 'click', create); on($('new'), 'click', create); on($('join'), 'click', join); on($('retry'), 'click', retry);
    on($('ready'), 'click', () => act('ready')); on($('flip'), 'click', () => board.flip());
    for (const button of document.querySelectorAll('[data-action]')) on(button, 'click', () => act(button.dataset.action));
    on($('resign'), 'click', () => { if (!busy && !record.pending) { $('confirm').returnValue = ''; $('confirm').showModal(); } });
    on($('confirm'), 'close', () => { if ($('confirm').returnValue === 'resign') act('resign'); });
    on($('claim'), 'click', () => { $('intended').value = ''; $('draw').returnValue = ''; $('draw').showModal(); });
    on($('draw'), 'close', () => { if ($('draw').returnValue === 'claim') act('claim_draw', $('intended').value.trim()); });
    on($('share'), 'click', async () => {
      if (!validSecret(record.invite) || !id) return;
      try { await navigator.clipboard.writeText(location.origin + '/chess/?game=' + id + '#invite=' + record.invite); message('Private invitation copied. Send it only to your friend.'); }
      catch (_) { message('Clipboard unavailable. Allow clipboard access and try Copy invitation again.'); }
    });
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    function theme() {
      const dark = ns.theme === 'dark' || (ns.theme === 'system' && media.matches);
      document.documentElement.classList.toggle('dark', dark); $('theme').setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    }
    $('theme').hidden = false; theme();
    on($('theme'), 'click', () => { ns.theme = document.documentElement.classList.contains('dark') ? 'light' : 'dark'; try { localStorage.setItem('vail_theme', ns.theme); } catch (_) { /* in-memory fallback */ } theme(); });
    media.addEventListener('change', theme); listeners.push(() => media.removeEventListener('change', theme));
    on(window, 'storage', event => { if (event.key === 'vail_theme') { ns.theme = event.newValue || 'system'; theme(); }
      if (event.key === null || event.key === 'okemo_chess_' + id) { controller.abort(); clearTimeout(timer); destroyed = true; message('Guest storage changed in another tab. Reload before continuing.', false); for (const b of document.querySelectorAll('.chess-game-actions button')) b.disabled = true; if (current) board.update({ ...current, input_locked: true }); }
    });
    on(document, 'visibilitychange', () => { clearTimeout(timer); if (!document.hidden) poll(); });
    on(window, 'pagehide', () => { clearTimeout(timer); controller.abort(); destroyed = true; });
    on(window, 'pageshow', event => { if (event.persisted) location.reload(); });
    $('join').hidden = !(id && (ns.invitation || record.claim));
    if (ns.fragmentError) message('The invitation could not be removed safely. Close this page and try again.');
    else if (record.pending) message('An unconfirmed action is saved. Retry it before playing another move.', true);
    else if (record.seat) { message('Reconnecting to your game…'); schedule(); }
    else if (record.claim) message('Your claim is saved. Retry to recover the same seat.', true);
    else if (id && ns.invitation) message('Private invitation received. Join this challenge to claim your seat.');
    else if (id) message('This browser has no saved seat. Open the original invitation or return to the browser that joined.');
    const instance = { accept, create, join, act, retry, poll, destroy() { destroyed = true; clearTimeout(timer); controller.abort(); listeners.forEach(fn => fn()); board.destroy(); if (ns.instance === instance) ns.instance = null; } };
    ns.instance = instance;
    return instance;
  } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => { if (!ns.instance) ns.app.mount(); }, { once: true });
  else if (!ns.instance) ns.app.mount();
}());
