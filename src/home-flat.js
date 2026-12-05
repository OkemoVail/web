(() => {
  'use strict';
  const root = document.documentElement;
  const themeButton = document.querySelector('.hp-theme');
  const motionButton = document.querySelector('.hp-motion');
  const systemTheme = matchMedia('(prefers-color-scheme: dark)');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const forcedColors = matchMedia('(forced-colors: active)');
  const connection = navigator.connection;
  const pressAnimations = new Map();
  const searchCopy = document.querySelector('.hp-intro-copy');
  const queryInput = document.querySelector('#home-query');
  const clearButton = document.querySelector('.hp-search-clear');
  if (queryInput && clearButton) {
    const syncClear = () => { clearButton.hidden = !queryInput.value; };
    // Keep the native clear affordance when JavaScript is unavailable.
    queryInput.setAttribute('data-custom-clear', '');
    queryInput.addEventListener('input', syncClear);
    queryInput.addEventListener('search', syncClear);
    queryInput.form.addEventListener('reset', () => queueMicrotask(syncClear));
    addEventListener('pageshow', syncClear);
    clearButton.addEventListener('click', () => {
      queryInput.value = '';
      queryInput.dispatchEvent(new Event('input', {bubbles: true}));
      queryInput.focus();
    });
    syncClear();
  }
  document.addEventListener('pointerdown', () => root.setAttribute('data-home-search-pointer', ''), true);
  document.addEventListener('keydown', event => {
    if (event.key === 'Tab') root.removeAttribute('data-home-search-pointer');
  }, true);
  let userPaused = false;
  let sessionTheme = null;
  let noiseFailed = false;
  let themeTransition = null;

  function changeTheme() {
    themeTransition?.skipTransition();
    if (!document.startViewTransition || navigator.webdriver || reducedMotion.matches || forcedColors.matches) {
      syncTheme();
      return;
    }
    root.setAttribute('data-home-theme-transition', '');
    const transition = document.startViewTransition(syncTheme);
    themeTransition = transition;
    transition.ready.catch(() => {});
    transition.finished.finally(() => {
      if (themeTransition !== transition) return;
      themeTransition = null;
      root.removeAttribute('data-home-theme-transition');
    }).catch(() => {});
  }

  function savedTheme() {
    try { return localStorage.getItem('vail_theme'); } catch (_) { return null; }
  }
  function syncControlLabels() {
    const dark = root.classList.contains('dark');
    themeButton.setAttribute('aria-label', window.HomeLanguage?.text(dark ? 'lightTheme' : 'darkTheme') || `Switch to ${dark ? 'light' : 'dark'} theme`);
    const label = window.HomeLanguage?.text('pause') || 'Pause background';
    motionButton.setAttribute('aria-label', label);
    motionButton.title = label;
  }
  document.addEventListener('homelanguagechange', syncControlLabels);
  function syncTheme() {
    const theme = sessionTheme || savedTheme();
    const dark = theme === 'dark' || (theme !== 'light' && systemTheme.matches);
    root.classList.toggle('dark', dark);
    syncControlLabels();
    root.style.colorScheme = dark ? 'dark' : 'light';
    document.querySelectorAll('meta[name="theme-color"]').forEach(meta => {
      meta.content = '#83d3c9';
    });
    document.dispatchEvent(new Event('homethemechange'));
  }
  function conserveMotion() {
    return navigator.webdriver || reducedMotion.matches || forcedColors.matches || connection?.saveData || noiseFailed;
  }
  function syncMotion() {
    const constrained = conserveMotion();
    root.dataset.homeMotion = constrained || userPaused || document.hidden ? 'paused' : 'running';
    if (root.dataset.homeMotion === 'running') root.setAttribute('data-home-search-cycle', '');
    motionButton.hidden = !!constrained;
    // A stable toggle label: pressed means the background is paused.
    motionButton.setAttribute('aria-pressed', String(userPaused));
    document.dispatchEvent(new CustomEvent('homemotionchange',{detail:{
      running:root.dataset.homeMotion==='running',
      low:(navigator.deviceMemory && navigator.deviceMemory<=4) ||
        (navigator.hardwareConcurrency && navigator.hardwareConcurrency<=4)
    }}));
    if (constrained) {
      pressAnimations.forEach(animation => animation.cancel());
      pressAnimations.clear();
    }
  }
  themeButton.hidden = false;
  themeButton.addEventListener('click', () => {
    sessionTheme = (sessionTheme ? sessionTheme === 'dark' : root.classList.contains('dark')) ? 'light' : 'dark';
    try { localStorage.setItem('vail_theme', sessionTheme); } catch (_) {}
    changeTheme();
  });
  systemTheme.addEventListener('change', syncTheme);
  addEventListener('storage', event => {
    if (event.key === 'vail_theme' || event.key === null) { sessionTheme = null; syncTheme(); }
  });
  motionButton.addEventListener('click', () => { userPaused = !userPaused; syncMotion(); });
  reducedMotion.addEventListener('change', () => { themeTransition?.skipTransition(); syncMotion(); });
  forcedColors.addEventListener('change', () => { themeTransition?.skipTransition(); syncMotion(); });
  connection?.addEventListener('change', syncMotion);
  document.addEventListener('visibilitychange', syncMotion);
  addEventListener('pagehide', () => { root.dataset.homeMotion = 'paused'; });
  addEventListener('pageshow', syncMotion);
  document.addEventListener('homenoisefailure',() => { noiseFailed=true; syncMotion(); });

  // Freeze the decorative words off-screen, without timers or frame callbacks.
  root.dataset.homeSearchVisible = 'true';
  if (searchCopy && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      root.dataset.homeSearchVisible = String(entries[entries.length - 1].isIntersecting);
    });
    observer.observe(searchCopy);
  }

  document.addEventListener('click', event => {
    if (conserveMotion()) return;
    const control = event.target.closest('.hp-search-submit, .hp-theme, .hp-language, .hp-motion, .hp-header nav a, .hp-text-links a') ||
      event.target.closest('.hp-product-row')?.querySelector('.hp-open');
    if (!control || typeof control.animate !== 'function') return;
    pressAnimations.get(control)?.cancel();
    const animation = control.animate([{transform:'scale(.97)'}, {transform:'scale(1)'}], {
      duration:240, easing:'cubic-bezier(.4, 0, .2, 1)'
    });
    pressAnimations.set(control, animation);
    animation.finished.then(() => {
      if (pressAnimations.get(control) === animation) pressAnimations.delete(control);
    }, () => {});
  });
  syncTheme();
  syncMotion();
})();
