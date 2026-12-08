// UI preference only. Never sync a language change as a cloud profile edit.
(() => {
  const L = window.SiteLanguage;
  if (!L) return;
  const code = () => L.language === 'zh-Hant' ? 'zh' : L.language;
  const chinese = {...window.translations.zh};
  // All four reply languages now follow the shared website preference.
  const replyCode = code;
  window.translations['zh-classical'] = chinese;
  window.translations.ja = {};
  for (const [key, source] of Object.entries(window.translations.en)) {
    window.translations.ja[key] = source;
  }
  // Resolve from shared dictionaries at call time, including English restoration.
  window.getT = (key, params = {}) => {
    const source = window.translations.en[key] || key;
    let result = L.text(source);
    if (result === source && code() === 'zh') result = chinese[key] || source;
    for (const [name, value] of Object.entries(params)) result = result.split('{{' + name + '}}').join(String(value));
    return result;
  };
  function apply() {
    if (!window.settings) return;
    window.settings.lang = replyCode();
    window.applyTranslations?.();
    window.updateLangButtons?.(replyCode());
  }
  window.setLang = value => {
    if (!['en', 'zh', 'ja', 'zh-classical'].includes(value)) return;
    L.set(value);
    apply();
  };
  document.addEventListener('sitelanguagechange', apply);
  // Boot loads the saved settings object asynchronously; apply after its own
  // translation pass too, without persisting or rewriting unrelated settings.
  const original = window.applyTranslations;
  window.applyTranslations = () => {
    if (window.settings) window.settings.lang = replyCode();
    for (const key of Object.keys(window.translations.en)) {
      window.translations[replyCode()][key] = window.getT(key);
    }
    original();
    document.querySelectorAll('[data-t]').forEach(node => {
      const content = node.tagName === 'BUTTON' ? window.getButtonContent(node) : node;
      content.innerText = window.getT(node.dataset.t);
    });
    for (const attribute of ['placeholder','title']) document.querySelectorAll('[data-t-' + attribute + ']').forEach(node => {
      node.setAttribute(attribute, window.getT(node.getAttribute('data-t-' + attribute)));
    });
    document.documentElement.lang = L.locale;
  };
  document.addEventListener('DOMContentLoaded', () => {
    L.capture(document.body, 'script, style, noscript, input, textarea, [contenteditable], [data-t], [data-site-language-select], #chat-container, #history-list, #folders-section, #sidebar-user-name, #settings-sidebar-name-card, #settings-username, #system-prompt-input');
    apply();
  }, {once:true});
  apply();
})();
