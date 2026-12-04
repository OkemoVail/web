(() => {
  'use strict';
  const root = document.documentElement;
  const themeButton = document.querySelector('.lab-theme');
  const systemTheme = matchMedia('(prefers-color-scheme: dark)');
  let sessionTheme = null;
  function savedTheme() {
    try { return localStorage.getItem('vail_theme'); } catch (_) { return null; }
  }
  function syncTheme() {
    const theme = sessionTheme || savedTheme();
    const dark = theme === 'dark' || (theme !== 'light' && systemTheme.matches);
    root.classList.toggle('dark', dark);
    themeButton.setAttribute('aria-label', window.HomeLanguage?.text(dark ? 'lightTheme' : 'darkTheme') || (dark ? 'Switch to light theme' : 'Switch to dark theme'));
    document.dispatchEvent(new Event('homethemechange'));
  }
  themeButton.addEventListener('click', () => {
    sessionTheme = root.classList.contains('dark') ? 'light' : 'dark';
    try { localStorage.setItem('vail_theme', sessionTheme); } catch (_) {}
    syncTheme();
  });
  systemTheme.addEventListener('change', syncTheme);
  document.addEventListener('homelanguagechange', () => {
    themeButton.setAttribute('aria-label', window.HomeLanguage.text(root.classList.contains('dark') ? 'lightTheme' : 'darkTheme'));
  });
  addEventListener('storage', event => {
    if (event.key === 'vail_theme' || event.key === null) { sessionTheme = null; syncTheme(); }
  });
  syncTheme();
  themeButton.hidden = false;

  // Reuse the homepage's bounded worker renderer and lifecycle protocol.
  const motionButton = document.querySelector('.lab-motion');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const forcedColors = matchMedia('(forced-colors: active)');
  const connection = navigator.connection;
  let userPaused = false;
  let noiseFailed = false;
  let heroVisible = true;
  function syncMotion() {
    const constrained = navigator.webdriver || reducedMotion.matches || forcedColors.matches || connection?.saveData || noiseFailed;
    const running = !constrained && !userPaused && !document.hidden && heroVisible;
    root.dataset.homeMotion = running ? 'running' : 'paused';
    motionButton.hidden = !!constrained;
    motionButton.setAttribute('aria-pressed', String(userPaused));
    motionButton.setAttribute('aria-label', window.HomeLanguage?.text('pause') || 'Pause background');
    document.dispatchEvent(new CustomEvent('homemotionchange', {detail: {
      running,
      low: (navigator.deviceMemory && navigator.deviceMemory <= 4) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4)
    }}));
  }
  motionButton.addEventListener('click', () => { userPaused = !userPaused; syncMotion(); });
  reducedMotion.addEventListener('change', syncMotion);
  document.addEventListener('homelanguagechange', syncMotion);
  forcedColors.addEventListener('change', syncMotion);
  connection?.addEventListener('change', syncMotion);
  document.addEventListener('visibilitychange', syncMotion);
  document.addEventListener('homenoisefailure', () => { noiseFailed = true; syncMotion(); });
  addEventListener('pageshow', syncMotion);
  addEventListener('pagehide', () => {
    root.dataset.homeMotion = 'paused';
    document.dispatchEvent(new CustomEvent('homemotionchange', {detail: {running: false}}));
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      heroVisible = entries[entries.length - 1].isIntersecting;
      syncMotion();
    }).observe(document.querySelector('.lab-hero'));
  }
  syncMotion();

  const form = document.querySelector('.lab-composer');
  const input = document.getElementById('ah-q');
  input.addEventListener('keydown', event => {
    if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
      event.preventDefault();
      if (input.value.trim()) form.requestSubmit();
    }
  });
  form.addEventListener('submit', event => {
    if (!input.value.trim()) { event.preventDefault(); input.focus(); }
  });

  // Existing published notes only; static authored rows remain on failure.
  const rows = document.querySelectorAll('#ah-posts a');
  fetch('data/blogs.json').then(response => response.ok ? response.json() : Promise.reject())
    .then(posts => {
      if (!Array.isArray(posts) || posts.length < 2) return;
      posts.slice().reverse().slice(0, 2).forEach((post, index) => {
        if (!post || typeof post.title !== 'string' || typeof post.content !== 'string') return;
        const content = new DOMParser().parseFromString(post.content, 'text/html').body.textContent.trim();
        const date = String(post.date || '').toLowerCase().replace(/^\w/, char => char.toUpperCase());
        const tag = post.tags?.[0]?.name;
        if (document.documentElement.dataset.homeLanguage !== 'en') return;
        rows[index].querySelector('.lab-post-title').textContent = post.title.replace(/\.$/, '');
        rows[index].querySelector('.lab-post-text').textContent = content;
        rows[index].querySelector('.lab-post-meta').textContent = date + (typeof tag === 'string' ? ` · ${tag}` : '');
      });
      if (document.documentElement.dataset.homeLanguage === 'en') document.dispatchEvent(new Event('labsnotesloaded'));
    }).catch(() => {});
})();
