(() => {
  'use strict';
  const root = document.documentElement;
  const button = document.querySelector('.hp-language');
  const storageKey = 'vail_home_language';
  const labs = document.body.dataset.page === 'labs21';
  const chinese = {
    skip: '跳至內容', greeting: '你好，我是Okemo.',
    description: '這裏集合了我開發的對話、搜尋及寫作工具.',
    discover: '發現.', explore: '探索.', uncover: '發掘.',
    searchPhrase: '搜尋.', learn: '學習.', find: '尋找.', wonder: '好奇.',
    ask: '提問.', look: '查看.', browse: '瀏覽.', read: '閱讀.',
    listen: '聆聽.', watch: '觀看.', study: '研習.', researchPhrase: '研究.',
    inspect: '檢視.', examine: '審視.', observe: '觀察.', follow: '追蹤.',
    seek: '探尋.', question: '追問.', connectPhrase: '連繫.', compare: '比較.',
    consider: '思量.', reflect: '反思.', imagine: '想像.', create: '創作.',
    write: '寫作.', think: '思考.', solve: '解決.', build: '建構.',
    trace: '追溯.', check: '查核.', review: '回顧.', gather: '收集.',
    share: '分享.', choose: '選擇.', plan: '規劃.', travel: '旅行.',
    map: '繪圖.', navigate: '導航.', venture: '探險.', dig: '深究.',
    focus: '專注.', notice: '留意.', decode: '解讀.', clarify: '釐清.',
    understand: '理解.', reveal: '揭示.', revisit: '重訪.',
    searchLabel: '使用 Astra 搜尋網頁', search: '搜尋', placeholder: '搜尋網頁',
    storyTitle: '這些工具的用途.',
    lorneStory: '無論是問題、初步構思，還是尚待修改的段落，都可以與 Lorne 討論. 嘗試從另一個角度思考，讓對話繼續下去.',
    lorneAction: '與 Lorne 對話',
    astraStory: '從搜尋開始，瀏覽網頁結果，對照答案及來源. 如希望比較不同觀點，可試用「Perspectives」.',
    astraAction: '使用 Astra 搜尋',
    wordStory: '撰寫內容、調整文件格式，並在需要修改段落時請 Lorne 協助. 您的文件始終是重點.',
    wordAction: '使用 Word 寫作',
    moteStory: '在終端機中處理您的專案. 先與 Mote 規劃修改，再透過 Claw 編程引擎及您選擇的模型進行建構.',
    moteAction: '下載 Mote Code',
    labTitle: '持續開發新工具.', labIntro: '模型、實驗，以及值得深入研究的問題.',
    labAction: '了解 Labs21', tools: '工具', lab: '實驗室', research: '研究',
    goals: '目標', connect: '聯絡', information: '資訊', versions: '版本',
    privacy: '私隱', terms: '使用條款', brandLabel: 'OkemoVail 主頁',
    navLabel: '主要導覽', footerLabel: '頁尾導覽', pause: '暫停背景動畫',
    lightTheme: '切換至淺色模式', darkTheme: '切換至深色模式',
    title: 'OkemoVail — 對話、搜尋及寫作工具'
  };
  const english = {
    pause: 'Pause background', lightTheme: 'Switch to light theme', darkTheme: 'Switch to dark theme',
    entryLabel: 'Search the web or ask Lorne', entryPlaceholder: 'Search or ask anything', searchAction: 'Search the web', askAction: 'Ask Lorne', clearAction: 'Clear search'
  };
  const japanese = {
    skip: '本文へ移動', greeting: '僕はOkemoです.',
    description: '私が作った会話、検索、文章作成のためのツールをまとめています.',
    discover: '発見.', explore: '探索.', uncover: '発掘.',
    searchPhrase: '検索.', learn: '学ぶ.', find: '見つける.', wonder: '気になる.',
    ask: '尋ねる.', look: '見る.', browse: '閲覧.', read: '読む.',
    listen: '聴く.', watch: '観る.', study: '学習.', researchPhrase: '研究.',
    inspect: '点検.', examine: '検討.', observe: '観察.', follow: '追う.',
    seek: '探す.', question: '問いかける.', connectPhrase: 'つなぐ.', compare: '比較.',
    consider: '考える.', reflect: '振り返る.', imagine: '想像.', create: '創作.',
    write: '書く.', think: '思考.', solve: '解決.', build: '作る.',
    trace: 'たどる.', check: '確認.', review: '見直す.', gather: '集める.',
    share: '共有.', choose: '選ぶ.', plan: '計画.', travel: '旅する.',
    map: '地図を描く.', navigate: '道を探す.', venture: '冒険.', dig: '掘り下げる.',
    focus: '集中.', notice: '気づく.', decode: '読み解く.', clarify: '明確にする.',
    understand: '理解.', reveal: '明らかにする.', revisit: '再訪.',
    searchLabel: 'Astraでウェブを検索', search: '検索', placeholder: 'ウェブを検索',
    storyTitle: 'このツールでできること.',
    lorneStory: '質問、思いついたアイデア、書きかけの文章をLorneに話してみてください. 別の視点から考え、会話を続けられます.',
    lorneAction: 'Lorneと話す',
    astraStory: '検索から始めて、ウェブの結果を読み、回答と出典を確かめられます. 異なる視点を比べたいときは「Perspectives」を試してみてください.',
    astraAction: 'Astraで検索',
    wordStory: '文章を書き、書式を整え、必要なときはLorneに推敲を手伝ってもらえます. 主役はいつも、あなたの文書です.',
    wordAction: 'Wordで書く',
    moteStory: 'プロジェクトをターミナルへ. Moteと変更を計画し、Clawのコーディングエンジンと選んだモデルで実装します.',
    moteAction: 'Mote Codeを入手',
    labTitle: 'まだまだ制作中.', labIntro: 'モデル、実験、ときには深掘りしたくなる話題.',
    labAction: 'Labs21を見る', tools: 'ツール', lab: 'ラボ', research: '研究',
    goals: '目標', connect: '連絡先', information: '情報', versions: 'バージョン',
    privacy: 'プライバシー', terms: '利用規約', brandLabel: 'OkemoVailホーム',
    navLabel: 'メインナビゲーション', footerLabel: 'フッターナビゲーション', pause: '背景のアニメーションを一時停止',
    lightTheme: 'ライトモードに切り替え', darkTheme: 'ダークモードに切り替え',
    title: 'OkemoVail — 会話、検索、文章作成のツール'
  };
  if (labs) {
    Object.assign(chinese, window.LabsLanguageCopy.chinese);
    Object.assign(japanese, window.LabsLanguageCopy.japanese);
  }
  Object.assign(chinese, {entryLabel: '搜尋網頁或向 Lorne 提問', entryPlaceholder: '搜尋或提出問題', searchAction: '搜尋網頁', askAction: '向 Lorne 提問', clearAction: '清除搜尋'});
  Object.assign(japanese, {entryLabel: 'ウェブを検索、またはLorneに質問', entryPlaceholder: '検索、または質問', searchAction: 'ウェブを検索', askAction: 'Lorneに質問', clearAction: '検索をクリア'});
  const classical = {...chinese,
    skip: '直至正文', greeting: '君安，吾乃Okemo.',
    description: '吾作對談、尋索、著述之具，皆聚於此。',
    discover: '探幽', explore: '尋索', uncover: '發微', searchPhrase: '尋', learn: '學', find: '求', wonder: '思',
    ask: '問', look: '觀', browse: '覽', read: '讀', listen: '聽', watch: '觀', study: '研習', researchPhrase: '考究',
    inspect: '察', examine: '審', observe: '觀察', follow: '循', seek: '求索', question: '詰問', connectPhrase: '聯',
    compare: '比', consider: '思量', reflect: '省', imagine: '設想', create: '創', write: '書', think: '思', solve: '解',
    build: '構', trace: '溯', check: '核', review: '覆閱', gather: '集', share: '與眾共之', choose: '擇', plan: '謀',
    travel: '遊', map: '繪輿圖', navigate: '導行', venture: '探險', dig: '深究', focus: '專注', notice: '察',
    decode: '解讀', clarify: '明之', understand: '悟', reveal: '顯之', revisit: '重訪',
    searchLabel: '以 Astra 尋諸網頁', search: '尋', placeholder: '欲問何事？', storyTitle: '諸具何用？',
    lorneStory: '有疑、有初念、有未成之文，皆可與 Lorne 論之。易其所觀，續其所談。', lorneAction: '與 Lorne 論之',
    astraStory: '尋諸網頁，覽其所得，核其答與所據。欲參諸說，可閱「Perspectives」。', astraAction: '以 Astra 尋之',
    wordStory: '著文、整其式，欲修其辭則問於 Lorne。所重者，君之篇也。', wordAction: '以 Word 著文',
    moteStory: '於終端治君之專案。先與 Mote 謀其改，再藉 Claw 編程引擎與所選模型構之。', moteAction: '下載 Mote Code',
    labTitle: '作具未輟。', labIntro: '模型、試驗與可深究之疑。', labAction: '覽 Labs21',
    entryLabel: '尋諸網頁或問於 Lorne', entryPlaceholder: '欲尋何物，欲問何事？', searchAction: '尋諸網頁', askAction: '問於 Lorne', clearAction: '清除此尋',
    pause: '暫止背景之動', lightTheme: '易為淺色', darkTheme: '易為深色', title: 'OkemoVail — 對談、尋索、著述之具',
    ...(labs ? {meet: '識 ', chat: '對談', askLabel: '問於 Lorne', models: '模型。',
      modelIntro: '日用之模型，應答迅捷，宜於對談；今之對談亦用之。', available: '今可用',
      preview: '研究初覽 ', nextModel: '續研 Lorne 之新模型。', development: '研製中', notes: '試驗札記。',
      allResearch: '覽諸研究 ', bounded: '以有界為本。', architectureIntro: 'Bounded Dynamic Highway，Labs21 所研之新架構也。',
      hardware: '皆以一張 RTX 5080 構而訓之，期其益用而省其費。', exploreResearch: '覽其研究 ',
      description: '識 Lorne，其所用者 Cadence 2.5。Labs21 研小型模型，試驗未輟。', title: 'Lorne Cadence 2.5 | Labs21'} : {})
  };
  // Save only authored copy. Never replace link children, input values or live controls.
  const bindings = [...document.querySelectorAll('[data-home-copy]')].map(node => ({node, key: node.dataset.homeCopy}));
  const attributes = [
    ['#ah-q', 'placeholder', 'placeholder'],
    ['.lab-brand', 'aria-label', 'brandLabel'],
    ['.lab-header nav', 'aria-label', 'navLabel'],
    ['.lab-footer-links', 'aria-label', 'footerLabel'],
    ['.lab-composer', 'aria-label', 'askLabel'],
    ['#home-query', 'placeholder', document.body.classList.contains('hp-search-home') ? 'entryPlaceholder' : 'placeholder'],
    ['.hp-brand', 'aria-label', 'brandLabel'],
    ['.hp-header nav', 'aria-label', 'navLabel'],
    ['.hp-footer-links', 'aria-label', 'footerLabel'],
    ['meta[name="description"]', 'content', 'description'],
    ['meta[property="og:description"]', 'content', 'description'],
    ['meta[name="twitter:description"]', 'content', 'description']
   ].map(([selector, attribute, key]) => ({node: document.querySelector(selector), attribute, key})).filter(({node}) => node);
  bindings.forEach(({node, key}) => { english[key] = node.textContent; });
  attributes.forEach(({node, attribute, key}) => { english[key] = node.getAttribute(attribute); });
  english.title = document.title;
  const labLabels = [...document.querySelectorAll('[data-lab-label]')];
  labLabels.forEach(node => { english[node.dataset.labLabel] = node.getAttribute('aria-label'); });
  document.addEventListener('labsnotesloaded', () => {
    bindings.filter(({key}) => key.startsWith('noteOne') || key.startsWith('noteTwo')).forEach(({node, key}) => { english[key] = node.textContent; });
  });
  let sessionLanguage = null;
  let language = 'en';
  let pendingSelection = false;
  const menu = document.querySelector('.hp-language-menu');
  // Translation can resize neighbouring header labels. Keep the return
  // anchor fixed until the Options controller has finished its reverse path.
  const selectionObserver = new MutationObserver(() => {
    if (!pendingSelection || menu.dataset.morphPhase !== 'settled' || menu.dataset.expanded !== 'false') return;
    pendingSelection = false;
    syncLanguage();
  });
  selectionObserver.observe(menu, {attributes:true, attributeFilter:['data-morph-phase','data-expanded']});
  function savedLanguage() {
    try { return localStorage.getItem(storageKey); } catch (_) { return null; }
  }
  function text(key) { return ({'zh-Hant': chinese, 'zh-classical': classical, ja: japanese, en: english})[language][key]; }
  function syncLanguage() {
    const selected = sessionLanguage || savedLanguage();
    language = ['zh-Hant', 'zh-classical', 'ja'].includes(selected) ? selected : 'en';
    // Keep the existing saved value, but give glyph selection and AT the HK locale.
    root.lang = ['zh-Hant', 'zh-classical'].includes(language) ? 'zh-Hant-HK' : language;
    // Site-owned state keeps typography stable if the browser normalizes lang.
    root.dataset.homeLanguage = language === 'zh-classical' ? 'zh-Hant' : language;
    bindings.forEach(({node, key}) => {
      const copy = text(key);
      node.textContent = language !== 'en' && node.closest('.hp-search-title')
        ? copy.replace(/[.。]$/, '') : copy;
      if (key === 'greeting' && language === 'zh-Hant') {
        // Keep the introduction together; narrow screens break after the comma,
        // not between 我 and 是. Exact authored text is unchanged for copying/AT.
        const parts = chinese.greeting.split('，');
        const hello = document.createElement('span');
        const introduction = document.createElement('span');
        hello.className = introduction.className = 'hp-greeting-phrase';
        hello.textContent = `${parts[0]}，`;
        introduction.textContent = parts[1];
        node.replaceChildren(hello, document.createElement('wbr'), introduction);
      }
    });
    attributes.forEach(({node, attribute, key}) => { node.setAttribute(attribute, text(key)); });
    document.querySelectorAll('[data-home-entry]').forEach(node => {
      node.setAttribute('aria-label', text(node.dataset.homeEntry));
      node.title = text(node.dataset.homeEntry);
    });
    labLabels.forEach(node => node.setAttribute('aria-label', text(node.dataset.labLabel)));
    document.title = text('title');
    button.lang = root.lang;
    const label = {en: 'Choose language', 'zh-Hant': '選擇語言', 'zh-classical': '擇語文', ja: '言語を選択'}[language];
    button.setAttribute('aria-label', label);
    button.title = label;
    document.querySelector('#home-language-options').setAttribute('aria-label', label);
    document.querySelectorAll('[data-home-language-option]').forEach(option => option.setAttribute('aria-checked', String(option.dataset.homeLanguageOption === language)));
    document.dispatchEvent(new CustomEvent('homelanguagechange', {detail: language}));
  }
  window.HomeLanguage = {text};
  if (!document.querySelector('[data-home-language-option="zh-classical"]')) {
    const option = document.createElement('button');
    option.type = 'button'; option.role = 'menuitemradio'; option.lang = 'zh-Hant-HK';
    option.textContent = '中文 文言文'; option.dataset.homeLanguageOption = 'zh-classical';
    option.setAttribute('data-liquid-design', ''); option.setAttribute('translate', 'no');
    document.querySelector('#home-language-options').append(option);
  }
  // Migrate the former chat-only preference once; subsequent choices are shared.
  try {
    if (localStorage.getItem('vail_chat_language_mode') === 'zh-classical') {
      sessionLanguage = 'zh-classical';
      localStorage.setItem(storageKey, 'zh-classical'); localStorage.removeItem('vail_chat_language_mode');
    }
  } catch (_) {}
  document.querySelectorAll('[data-home-language-option]').forEach(option => option.addEventListener('click', () => {
    sessionLanguage = option.dataset.homeLanguageOption;
    try { localStorage.setItem(storageKey, sessionLanguage); } catch (_) {}
    if (menu.dataset.morphPhase !== 'settled' || menu.dataset.expanded === 'true') {
      pendingSelection = true;
    } else syncLanguage();
  }));
  addEventListener('storage', event => {
    if (event.key === storageKey || event.key === null) { sessionLanguage = null; syncLanguage(); }
  });
  syncLanguage();
  button.hidden = false;
  // Retain click/keyboard Options choreography, without starting the library's
  // hold/pull gesture on either the trigger or its menu rows. Native clicks
  // still reach the real buttons; no pointer capture or deformation begins.
  menu.addEventListener('pointerdown', event => event.stopImmediatePropagation(), true);
  function syncGlassTheme() {
    menu.setAttribute('data-liquid-design-theme', root.classList.contains('dark') ? 'dark' : 'light');
    window.LiquidDesign?.refresh(menu);
  }
  document.addEventListener('homethemechange', syncGlassTheme);
  syncGlassTheme();
})();
