/* Native document navigation only: no shell, fetch router or replaced inputs. */
(() => {
  'use strict';
  const root = document.documentElement;
  function page(entry) {
    if (!entry?.url) return null;
    const url = new URL(entry.url, location.href);
    if (url.origin !== location.origin) return null;
    if (/^\/(?:index\.html)?$/.test(url.pathname)) return 'home';
    if (/^\/AI\/(?:index\.html)?$/.test(url.pathname)) return 'labs';
    return null;
  }
  function handle(event) {
    const transition = event.viewTransition;
    if (!transition) return;
    const activation = event.type === 'pagereveal' ? window.navigation?.activation : event.activation;
    const from = page(activation?.from);
    const to = page(event.type === 'pagereveal' ? window.navigation?.currentEntry : activation?.entry);
    if (!from || !to || from === to || navigator.webdriver || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      transition.ready.catch(() => {});
      transition.skipTransition();
      return;
    }
    root.dataset.homeLabsTransition = to;
    // Assign identities only during capture. Permanent names create backdrop
    // roots and would change the resting frosted controls' rendering.
    const selectors = document.querySelector('[data-page="home-flat"]') ? {
      field: '.hp-background', brand: '.hp-brand', theme: '.hp-theme',
      action: '.hp-header nav a[href="/AI/index.html"]', composer: '.hp-search',
      intro: '.hp-search-title', greeting: '.hp-hero-greeting', pause: '.hp-motion',
      github: '.hp-header nav a[href="https://github.com/okemovail"]', language: '.hp-language-menu'
    } : {
      field: '.hp-background', brand: '.lab-brand', theme: '.lab-theme',
      action: '.lab-header .lab-action', composer: '.lab-composer',
      intro: '.lab-intro', pause: '.lab-motion', language: '.hp-language-menu'
    };
    const named = [];
    const field = document.querySelector('.hp-background');
    if (field) root.style.setProperty('--home-labs-field-bottom', `${Math.max(0, field.getBoundingClientRect().bottom)}px`);
    for (const [key, selector] of Object.entries(selectors)) {
      const element = document.querySelector(selector);
      if (!element || element.hidden || !element.getClientRects().length) continue;
      element.style.viewTransitionName = `home-labs-${key}`;
      named.push(element);
    }
    function cleanup() {
      delete root.dataset.homeLabsTransition;
      root.style.removeProperty('--home-labs-field-bottom');
      named.forEach(element => element.style.removeProperty('view-transition-name'));
    }
    transition.finished.then(cleanup, cleanup);
  }
  addEventListener('pageswap', handle);
  addEventListener('pagereveal', handle);
})();
