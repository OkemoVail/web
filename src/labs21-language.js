/* Authored landing copy only; never changes chat settings or model requests. */
(() => {
  'use strict';
  // Put language beside Chat so the right-aligned menu fits a 320px viewport.
  document.querySelector('.lab-header nav').insertBefore(document.querySelector('.hp-language-menu'), document.querySelector('.lab-header .lab-action'));
  const entries = [
    ['.lab-skip', 'skip', '跳至內容', '本文へ移動'],
    ['.lab-header .lab-action', 'chat', '對話', 'チャット'],
    ['#lv-title', 'meet', '認識 ', '紹介'],
    ['.lab-composer label', 'askLabel', '向 Lorne 提問', 'Lorneに質問する'],
    ['#models-title', 'models', '模型.', 'モデル.'],
    ['.lab-model-list article:first-child > p', 'modelIntro', '日常使用的模型. 反應迅速、適合對話，也是目前對話中使用的模型.', '普段使いのモデル. 素早く会話でき、チャットで使われているモデルです.'],
    ['.lab-model-list article:first-child .lab-note', 'available', '現已提供', '利用可能'],
    ['.lab-model-list article:nth-child(2) h3 a', 'preview', '研究預覽 ', '研究プレビュー '],
    ['.lab-model-list article:nth-child(2) > p', 'nextModel', '持續研究下一個 Lorne 模型.', '次のLorneモデルを研究しています.'],
    ['.lab-model-list article:nth-child(2) .lab-note', 'development', '開發中', '開発中'],
    ['#notes-title', 'notes', '實驗室筆記.', 'ラボノート.'],
    ['.lab-section-head .lab-link', 'allResearch', '所有研究 ', '研究一覧 '],
    ['#ah-posts li:first-child .lab-post-title', 'noteOneTitle', '擴展至十億參數', '10億パラメータへ拡張'],
    ['#ah-posts li:first-child .lab-post-text', 'noteOneText', 'Polaris 從五億擴展至十億參數，以涵蓋更廣泛的知識並加強推理能力.', 'Polarisを5億から10億パラメータに拡張し、より幅広い知識と推論能力を目指しています.'],
    ['#ah-posts li:first-child .lab-post-meta', 'noteOneMeta', '2026年3月 · 架構', '2026年3月 · アーキテクチャ'],
    ['#ah-posts li:nth-child(2) .lab-post-title', 'noteTwoTitle', '透過訓練擴展模型', '学習を通じたモデルの拡張'],
    ['#ah-posts li:nth-child(2) .lab-post-text', 'noteTwoText', '模型可隨知識增長而擴展：在 OLM 訓練期間，參數從二億五千六百萬增至五億.', 'OLMの学習中に、知識の増加に合わせてモデルを2億5600万から5億パラメータへ拡張します.'],
    ['#ah-posts li:nth-child(2) .lab-post-meta', 'noteTwoMeta', '2026年2月 · 架構', '2026年2月 · アーキテクチャ'],
    ['#bdh-title', 'bounded', '以有界設計為本.', '有界な設計.'],
    ['.lab-architecture .lab-lead', 'architectureIntro', 'Bounded Dynamic Highway 是 Labs21 正在探索的下一個架構.', 'Bounded Dynamic Highwayは、Labs21で研究中の次のアーキテクチャです.'],
    ['.lab-architecture-inner > div > p:nth-of-type(2)', 'architectureBody', 'Cadence 正轉向循環網絡，以有界隱藏狀態動態取代注意力、RoPE 及大型 KV 快取. 每個區塊保留最近四個隱藏狀態，透過分組時間分支混合，再重複相同的實體深度.', 'Cadenceは、アテンション、RoPE、大きなKVキャッシュを有界な隠れ状態のダイナミクスに置き換えるループ型ネットワークへ移行中です. 各ブロックは直近4つの隠れ状態を保持し、グループ化した時間分岐で混合して、同じ物理的な深さを繰り返します.'],
    ['.lab-architecture-inner > div > p:nth-of-type(3)', 'hardware', '全部在一張 RTX 5080 上建構及訓練，目標是讓模型更實用，並降低運行成本.', 'すべて1枚のRTX 5080で構築・学習し、モデルをより役立つものにしながら実行コストを抑えることを目指しています.'],
    ['.lab-architecture .lab-link', 'exploreResearch', '了解研究 ', '研究を見る '],
    ['.lab-specs div:nth-child(1) dt', 'states', '快取狀態', 'キャッシュ状態'],
    ['.lab-specs div:nth-child(2) dt', 'branches', '時間分支', '時間分岐'],
    ['.lab-specs div:nth-child(3) dt', 'passes', '區塊 × 循環次數', 'ブロック × パス'],
    ['.lab-specs div:nth-child(4) dt', 'gpu', '目標 GPU', '対象GPU'],
    ['.lab-footer-links > div:nth-child(1) h2', 'tools', '工具', 'ツール'],
    ['.lab-footer-links > div:nth-child(2) h2', 'lab', '實驗室', 'ラボ'],
    ['.lab-footer-links a[href="research.html"]', 'research', '研究', '研究'],
    ['.lab-footer-links a[href="#architecture"]', 'architecture', '架構', 'アーキテクチャ'],
    ['.lab-footer-links a[href="goals.html"]', 'goals', '目標', '目標'],
    ['.lab-footer-links a[href="version.html"]', 'versions', '版本', 'バージョン'],
    ['.lab-footer-links > div:nth-child(3) h2', 'connect', '聯絡', '連絡先'],
    ['.lab-footer-base a[href="privacy.html"]', 'privacy', '私隱政策', 'プライバシーポリシー'],
    ['.lab-footer-base a[href="tos.html"]', 'terms', '使用條款', '利用規約']
  ];
  const chinese = {}, japanese = {};
  entries.forEach(([selector, key, zh, ja]) => {
    const node = document.querySelector(selector);
    if (key === 'intro') node.textContent = node.textContent;
    // Wrap only the authored text when a heading/link also contains brand or
    // arrow children. Preserve native links and decorative glyphs.
    let target = node;
    if (node.children.length) {
      target = document.createElement('span');
      target.textContent = node.firstChild.textContent;
      node.firstChild.replaceWith(target);
    }
    target.dataset.homeCopy = key;
    chinese[key] = zh; japanese[key] = ja;
  });
  chinese.description = '認識由 Cadence 2.5 支援的 Lorne. Labs21 的小型模型、持續實驗及好奇心.';
  japanese.description = 'Cadence 2.5で動くLorne. Labs21の小さなモデル、進行中の実験、そして好奇心.';
  chinese.title = japanese.title = 'Lorne Cadence 2.5 | Labs21';
  chinese.placeholder = '有甚麼想問的？'; japanese.placeholder = '何でも聞いてください';
  chinese.brandLabel = 'Labs21 — OkemoVail 主頁'; japanese.brandLabel = 'Labs21 — OkemoVailホーム';
  const labels = [
    ['.lab-send', 'askLabel', '向 Lorne 提問', 'Lorneに質問する'],
    ['.lab-specs', 'specLabel', 'BDH 研究規格', 'BDH研究仕様'],
    ['.lab-footer', 'siteLabel', '網站資訊', 'サイト情報'],
    ['.lab-footer-base nav', 'legalLabel', '法律資訊', '法的情報']
  ];
  labels.forEach(([selector,key,zh,ja]) => {
    document.querySelector(selector).dataset.labLabel = key;
    chinese[key]=zh; japanese[key]=ja;
  });
  window.LabsLanguageCopy = {chinese, japanese};
})();
