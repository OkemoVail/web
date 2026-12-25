(function () {
  'use strict';
  const ns = window.OkemoChess = window.OkemoChess || {};
  ns.api = { async request(path, { method = 'GET', body, seat, signal } = {}) {
    if (!/^\/(?:games(?:\/[0-9a-f-]+(?:\/(?:join|actions))?)?|health)$/.test(path)) throw new Error('Invalid chess route');
    const controller = new AbortController();
    const abort = () => controller.abort();
    if (signal?.aborted) abort();
    signal?.addEventListener('abort', abort, { once: true });
    const timer = setTimeout(abort, 10000);
    const headers = { Accept: 'application/json' };
    if (body !== undefined) headers['Content-Type'] = 'application/json';
    if (seat) headers['X-Chess-Seat'] = seat;
    try {
      const response = await fetch('https://api.okemovail.com/api/chess' + path, {
        method, headers, body: body === undefined ? undefined : JSON.stringify(body),
        signal: controller.signal, credentials: 'omit', redirect: 'error', cache: 'no-store', referrerPolicy: 'no-referrer'
      });
      const text = await response.text();
      if (text.length > 1048576) throw new Error('Chess response is too large');
      let data;
      try { data = JSON.parse(text); } catch (_) { throw new Error('Chess service returned an invalid response'); }
      if (!response.ok) {
        const error = new Error(typeof data.detail === 'string' ? data.detail : 'Chess request failed');
        error.status = response.status;
        error.retryAfter = Math.min(3600000, Math.max(1000, Number(response.headers?.get('Retry-After') || 1) * 1000));
        throw error;
      }
      return data;
    } finally { clearTimeout(timer); signal?.removeEventListener('abort', abort); }
  } };
}());
