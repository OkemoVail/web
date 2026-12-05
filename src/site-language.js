// Authored interface copy only: never walk user content or translate input values.
(() => {
  'use strict';
  const key = 'vail_home_language';
  const normalize = value => value === 'ja' ? 'ja' : ['zh', 'zh-Hant', 'zh-Hant-HK'].includes(value) ? 'zh-Hant' : 'en';
  let language;
  try { language = normalize(localStorage.getItem(key)); } catch { language = 'en'; }
  const dictionaries = { 'zh-Hant': {}, ja: {} };
  const bindings = new Map();
  function text(source, params = {}) {
    const dict = dictionaries[language];
    let result = dict && Object.hasOwn(dict, source) ? dict[source] : source;
    if (result === source && typeof source === 'string' && dict && Object.hasOwn(dict, source.trim())) {
      result = source.replace(source.trim(), dict[source.trim()]);
    }
    for (const [name, value] of Object.entries(params)) result = result.split('{' + name + '}').join(String(value));
    return result;
  }
  function bind(node, source, params = {}, attribute = '') {
    if (!node) return;
    if (!attribute && node.nodeType === Node.ELEMENT_NODE) {
      for (const bound of bindings.keys()) if (bound !== node && node.contains(bound)) bindings.delete(bound);
    }
    if (!bindings.has(node)) bindings.set(node, new Map());
    bindings.get(node).set(attribute, {source, params});
    if (attribute) node.setAttribute(attribute, text(source, params));
    else node.textContent = text(source, params);
  }
  function unbind(node) { bindings.delete(node); }
  function refresh() {
    document.documentElement.lang = {en:'en', 'zh-Hant':'zh-Hant-HK', ja:'ja'}[language];
    for (const [node, entries] of bindings) {
      if (!node.isConnected) { bindings.delete(node); continue; }
      for (const [attribute, value] of entries) {
        if (attribute) node.setAttribute(attribute, text(value.source, value.params));
        else node.textContent = text(value.source, value.params);
      }
    }
    document.querySelectorAll('[data-site-language-select]').forEach(select => {
      select.value = language;
      select.setAttribute('aria-label', text('Language'));
    });
    document.dispatchEvent(new CustomEvent('sitelanguagechange', {detail:language}));
  }
  function set(value) {
    language = normalize(value);
    try { localStorage.setItem(key, language); } catch { /* In-memory preference still works. */ }
    refresh();
  }
  function register(rows) {
    for (const [en, zh, ja] of rows) { dictionaries['zh-Hant'][en] = zh; dictionaries.ja[en] = ja; }
  }
  // Capture authored markup once before rendering application data.
  function capture(scope, excluded = 'script, style, noscript, textarea, [contenteditable], [data-site-language-select]') {
    const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT), nodes = [];
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (!node.parentElement.closest(excluded) && node.textContent.trim()) nodes.push(node);
    }
    for (const node of nodes) {
      const source = node.textContent.trim();
      if (Object.hasOwn(dictionaries.ja, source) || Object.hasOwn(dictionaries['zh-Hant'], source)) bind(node, node.textContent);
    }
    for (const node of scope.querySelectorAll('[aria-label], [title], [placeholder]')) {
      if (node.closest(excluded)) continue;
      for (const attribute of ['aria-label', 'title', 'placeholder']) {
        const source = node.getAttribute(attribute);
        if (dictionaries.ja[source] || dictionaries['zh-Hant'][source]) bind(node, source, {}, attribute);
      }
    }
  }
  function mount() {
    document.querySelectorAll('[data-site-copy]').forEach(node => bind(node, node.dataset.siteCopy));
    document.querySelectorAll('[data-site-placeholder]').forEach(node => bind(node, node.dataset.sitePlaceholder, {}, 'placeholder'));
    document.querySelectorAll('[data-site-label]').forEach(node => bind(node, node.dataset.siteLabel, {}, 'aria-label'));
    document.querySelectorAll('[data-site-language-select]').forEach(select => {
      select.hidden = false;
      select.addEventListener('change', () => set(select.value));
    });
    refresh();
  }
  window.SiteLanguage = {text, bind, unbind, set, register, capture, get language() { return language; }, get locale() { return {en:'en', 'zh-Hant':'zh-Hant-HK', ja:'ja'}[language]; }};
  register([['Language','語言','言語']]);
  addEventListener('storage', event => {
    if (event.key !== key && event.key !== null) return;
    language = normalize(event.newValue); refresh();
  });
  // Home/Labs retain their accepted animated menu and typography controller.
  document.addEventListener('homelanguagechange', () => {
    try { language = normalize(localStorage.getItem(key)); } catch { return; }
    refresh();
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, {once:true});
  else mount();
})();
