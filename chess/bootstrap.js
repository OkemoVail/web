/* First script: remove invitation fragments before any optional code runs. */
(function () {
  'use strict';
  const ns = window.OkemoChess = window.OkemoChess || {};
  const hash = location.hash;
  ns.invitation = /^#invite=([A-Za-z0-9_-]{43})$/.exec(hash)?.[1] || null;
  if (hash) {
    try { history.replaceState(history.state, '', location.pathname + location.search); }
    catch (_) { ns.invitation = null; ns.fragmentError = true; }
  }
  try { ns.theme = localStorage.getItem('vail_theme') || 'system'; } catch (_) { ns.theme = 'system'; }
  document.documentElement.classList.toggle('dark', ns.theme === 'dark' || (ns.theme === 'system' && window.matchMedia?.('(prefers-color-scheme: dark)').matches));
  try { ns.language = localStorage.getItem('vail_home_language') || 'en'; } catch (_) { ns.language = 'en'; }
  // UI is authored in English; never translate user content or saved settings.
}());
