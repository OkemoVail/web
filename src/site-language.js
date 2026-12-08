// Authored interface copy only: never walk user content or translate input values.
(() => {
  'use strict';
  const key = 'vail_home_language';
  const normalize = value => value === 'zh-classical' ? value : value === 'ja' ? 'ja' : ['zh', 'zh-Hant', 'zh-Hant-HK'].includes(value) ? 'zh-Hant' : 'en';
  let language;
  try {
    language = normalize(localStorage.getItem(key));
    if (localStorage.getItem('vail_chat_language_mode') === 'zh-classical') {
      language = 'zh-classical';
      try {
        localStorage.setItem(key, language);
        localStorage.removeItem('vail_chat_language_mode');
      } catch { /* Keep the readable legacy choice even if storage is full. */ }
    }
  } catch { language = 'en'; }
  const dictionaries = { 'zh-Hant': {}, ja: {}, 'zh-classical': {} };
  // Explicit authored register overrides. Unreviewed long-form/legal copy keeps
  // its Traditional Chinese wording rather than inventing a lossy paraphrase.
  const classicalCopy = {
    Language: '語文', Home: '首頁', Search: '尋', 'Search the web': '尋諸網頁', 'search the web…': '尋諸網頁…',
    'Ask anything': '欲問何事？', 'Reply to {{model}}...': '答 {{model}}…',
    'How can I help you today?': '今日欲問何事？', Welcome: '敬候',
    'New chat': '新談', 'New Chat': '新談', Chats: '對談', Chat: '對談',
    'Chat History': '舊談', 'No recent history.': '近無舊談。',
    'Your Folders': '所藏卷夾', 'No folders found': '未見卷夾', 'New folder': '新建卷夾',
    'Clear chats': '刪除舊談', 'Clear all chats': '刪除諸談', 'Clear All Chats': '刪除諸談',
    Settings: '設定', Profile: '個人資料', Personality: '性情', Memories: '所記',
    'Display Name': '名號', 'Your Name': '君之名', 'Name or Alias': '名或別號',
    Continue: '續行', 'Continue as Guest': '以客身續行', 'Go Back': '返', Back: '返',
    Close: '閉', Cancel: '罷', Save: '存', Copy: '複寫', Edit: '修訂', Rename: '易名',
    Regenerate: '重作', Send: '送出', 'Send message': '送出此言', 'Send message to Lorne': '問於 Lorne',
    'Sign In': '登入', 'Sign in': '登入', 'Sign out': '登出', 'Welcome back': '君復至矣',
    'Ask a follow-up': '續問', 'ask follow-up': '續問', 'ask more…': '續問…',
    'stop generating': '止作', stop: '止', Stopped: '已止', 'Hmmmm...': '思之…',
    Answer: '答', 'Astra answer': 'Astra 之答', 'Astra Answer': 'Astra 之答', Perspectives: '諸家之見',
    'Hide AI answer': '隱其答', 'Show AI answer': '示其答', 'Grounding sources': '所據',
    'No results for this search.': '尋之無所得。', 'try again': '再試', retry: '再試',
    'Load more results': '續載所得', 'You’ve reached the end of these results.': '所得已盡。',
    'consulting the cosmos…': '尋之…', 'reticulating telescopes…': '理其所據…',
    'asking the moon…': '查之…', 'warming up the stardust…': '備答…',
    'visit source': '閱其所據', 'open image': '展圖', 'close preview': '閉預覽',
    'New document': '新篇', 'Document title': '篇名', 'Save document': '存篇',
    'Document actions': '篇章操作', 'Start writing…': '始書…', 'Document saved': '篇已存',
    'Not saved': '未存', 'Unsaved changes': '所改未存', 'Saved {time}': '已存於 {time}',
    Improve: '潤色', Summarize: '撮其要', 'Fix Grammar': '正其文法', Shorter: '簡之', Expand: '詳之',
    'Suggest Edits': '議其修訂', 'Clear conversation': '刪除此談', 'Close AI panel': '閉 AI 窗',
    'Lorne can make mistakes. Review important information.': 'Lorne 亦或有誤；要事宜核。',
    'An AI answer from the first five results. Check the sources for important details.': 'AI 據前五項而答；要事宜核其所出。'
  };
  const bindings = new Map();
  const assetRoot = new URL('../', document.currentScript.src);
  let menuEngine;
  let controlSerial = 0;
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
    document.documentElement.lang = locale();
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
    document.querySelectorAll('.site-language-menu').forEach(menu => {
      menu.querySelector('.hp-language').setAttribute('aria-label', text('Language'));
      menu.querySelectorAll('[data-site-language-option]').forEach(row => row.setAttribute('aria-checked', String(row.dataset.siteLanguageOption === language)));
    });
    document.dispatchEvent(new CustomEvent('sitelanguagechange', {detail:language}));
  }
  function set(value) {
    language = normalize(value);
    try { localStorage.setItem(key, language); } catch { /* In-memory preference still works. */ }
    refresh();
  }
  function register(rows) {
    for (const [en, zh, ja, classical] of rows) {
      dictionaries['zh-Hant'][en] = zh; dictionaries.ja[en] = ja;
      dictionaries['zh-classical'][en] = classical ?? classicalCopy[en] ?? zh;
    }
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
      mountControl(select);
      select.hidden = false;
      select.addEventListener('change', () => set(select.value));
    });
    refresh();
  }
  // Load the accepted Home Options controller, not a second animation recipe.
  function loadMenuEngine() {
    if (menuEngine) return menuEngine;
    if (!document.querySelector('link[data-site-language-engine]')) {
      const css = document.createElement('link');
      css.rel = 'stylesheet'; css.dataset.siteLanguageEngine = '';
      css.href = new URL('liquid-design/liquid-design.css?v=20261204-home-japanese-1', assetRoot);
      document.head.append(css);
    }
    menuEngine = window.LiquidDesign ? Promise.resolve(window.LiquidDesign) : new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = new URL('liquid-design/liquid-design.js?v=20261204-home-japanese-1', assetRoot);
      script.onload = () => resolve(window.LiquidDesign);
      script.onerror = reject;
      document.head.append(script);
    });
    return menuEngine;
  }
  function mountControl(select) {
    if (!select) return;
    if (![...select.options].some(option => option.value === 'zh-classical')) {
      const option = document.createElement('option');
      option.value = 'zh-classical'; option.textContent = '中文 文言文';
      select.append(option);
    }
    if (select.closest('.site-language-globe')) return;
    const wrapper = document.createElement('span');
    wrapper.className = 'site-language-globe';
    select.before(wrapper);
    wrapper.append(select);
    wrapper.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg>');
    loadMenuEngine().then(engine => {
      if (!wrapper.isConnected || !engine) return;
      const id = `site-language-options-${++controlSerial}`;
      const menu = document.createElement('div');
      menu.className = 'site-language-menu hp-language-menu';
      menu.dataset.liquidDesignComponent = 'options';
      menu.dataset.liquidDesignRefraction = 'off';
      menu.dataset.liquidDesignAdapt = 'off';
      menu.innerHTML = `<button class="hp-language" type="button" translate="no" data-liquid-design data-liquid-design-toggle="${id}"><span class="hp-language-label"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg></span></button><div id="${id}" class="site-language-options" role="menu" hidden inert></div>`;
      const trigger = menu.querySelector('.hp-language');
      trigger.setAttribute('aria-label', text('Language'));
      const panel = menu.querySelector('[role="menu"]');
      panel.setAttribute('aria-label', text('Language'));
      let pending = null;
      let restoreFocus = false;
      menu.addEventListener('keydown', event => {
        if (event.key === 'Escape') restoreFocus = true;
      }, true);
      for (const option of select.options) {
        const row = document.createElement('button');
        row.type = 'button'; row.role = 'menuitemradio'; row.textContent = option.textContent;
        row.lang = ['zh-Hant', 'zh-classical'].includes(option.value) ? 'zh-Hant-HK' : option.value;
        row.setAttribute('translate', 'no'); row.setAttribute('data-liquid-design', '');
        row.dataset.siteLanguageOption = option.value;
        row.setAttribute('aria-checked', String(option.value === language));
        row.addEventListener('click', () => { pending = option.value; });
        panel.append(row);
      }
      // Like Home, apply copy only after the return path settles: translated
      // neighbouring labels must not shift its captured anchor mid-animation.
      new MutationObserver(() => {
        if (menu.dataset.expanded !== 'false' || menu.dataset.morphPhase !== 'settled') return;
        if (pending !== null) {
          select.value = pending; pending = null;
          select.dispatchEvent(new Event('change', {bubbles: true}));
        }
        if (restoreFocus) { restoreFocus = false; trigger.focus({preventScroll: true}); }
      }).observe(menu, {attributes: true, attributeFilter: ['data-expanded', 'data-morph-phase']});
      menu.addEventListener('pointerdown', event => {
        if (event.target.closest('.hp-language')) event.stopImmediatePropagation();
      }, true);
      wrapper.classList.add('has-animated-menu');
      wrapper.append(menu);
      engine.refresh(menu);
    }).catch(() => { /* Native select remains usable if the engine fails. */ });
  }
  const locale = () => ({en:'en', 'zh-Hant':'zh-Hant-HK', 'zh-classical':'zh-Hant-HK', ja:'ja'}[language]);
  window.SiteLanguage = {text, bind, unbind, set, register, capture, mountControl, get language() { return language; }, get locale() { return locale(); }, get responseLanguage() { return language === 'zh-Hant' ? 'zh' : language; }};
  register([['Language','語言','言語']]);
  addEventListener('storage', event => {
    if (event.key !== key && event.key !== null) return;
    language = normalize(event.newValue); refresh();
  });
  // Home/Labs retain their accepted animated menu and typography controller.
  document.addEventListener('homelanguagechange', event => {
    language = normalize(event.detail);
    refresh();
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, {once:true});
  else mount();
})();
