(() => {
  const L = window.SiteLanguage;
  L.register([
    ['AutoSave','自動儲存','自動保存'], ['Not saved','尚未儲存','未保存'], ['Unsaved changes','尚未儲存的變更','未保存の変更'], ['Saved {time}','已於 {time} 儲存','{time} に保存済み'], ['Document saved','文件已儲存','文書を保存しました'],
    ['{count} word','{count} 字','{count} 語'], ['{count} words','{count} 字','{count} 語'], ['{count} char','{count} 個字元','{count} 文字'], ['{count} chars','{count} 個字元','{count} 文字'], ['< 1 min read','閱讀時間少於 1 分鐘','読了まで 1 分未満'], ['{count} min read','閱讀時間 {count} 分鐘','読了まで {count} 分'],
    ['Start a new document? Unsaved changes will be lost.','開始新文件？尚未儲存的變更將會遺失。','新しい文書を開始しますか？未保存の変更は失われます。'], ['Document title','文件標題','文書のタイトル'],
    ['New document','新增文件','新しい文書'], ['Save document','儲存文件','文書を保存'], ['Document actions','文件操作','文書の操作'], ['Bold','粗體','太字'], ['Italic','斜體','斜体'], ['Underline','底線','下線'], ['Align left','靠左對齊','左揃え'], ['Align center','置中對齊','中央揃え'], ['Align right','靠右對齊','右揃え'], ['Bullet list','項目符號清單','箇条書き'], ['Numbered list','編號清單','番号付きリスト'], ['Insert link','插入連結','リンクを挿入'], ['Clear formatting','清除格式','書式を解除'], ['Copy HTML','複製 HTML','HTML をコピー'], ['Copy Text','複製文字','テキストをコピー'], ['Print','列印','印刷'], ['Export as HTML','匯出為 HTML','HTML で書き出す'], ['Export as Text','匯出為文字','テキストで書き出す'], ['Start writing…','開始寫作…','書き始めましょう…'],
    ['Improve','改善','改善'], ['Summarize','摘要','要約'], ['Fix Grammar','修正文法','文法を修正'], ['Shorter','縮短','短くする'], ['Expand','擴寫','詳しくする'], ['Suggest Edits','建議修改','修正を提案'], ['Professional','專業','フォーマル'], ['Casual','輕鬆','カジュアル'], ['Send message','傳送訊息','メッセージを送信'], ['Clear conversation','清除對話','会話を消去'], ['Close AI panel','關閉 AI 面板','AI パネルを閉じる'],
    ['Privacy Policy','私隱政策','プライバシーポリシー'], ['Terms of Service','服務條款','利用規約'], ['On this page','本頁內容','このページの内容'], ['Last updated','最後更新','最終更新'], ['December 5, 2026','2026 年 12 月 5 日','2026 年 12 月 5 日'], ['Browser storage','瀏覽器儲存空間','ブラウザー内の保存'], ['Messages and files','訊息與檔案','メッセージとファイル'], ['Accounts and sync','帳戶及同步','アカウントと同期'], ['Other services','其他服務','その他のサービス'], ['Your controls','您的管理選項','利用者の操作'], ['Questions about your data','有關您的資料的查詢','データに関するお問い合わせ'], ['Using Lorne','使用 Lorne','Lorne の利用'], ['Acceptable use','可接受的使用方式','許容される利用'], ['AI output','AI 輸出','AI の出力'], ['Your content','您的內容','利用者のコンテンツ'], ['Accounts and data','帳戶及資料','アカウントとデータ'], ['Service availability','服務可用性','サービスの可用性'], ['Responsibility','責任','責任'], ['Questions and changes','查詢及修訂','お問い合わせと変更'],
    ['Connect Storage','連接儲存空間','ストレージに接続'], ['Research Management','研究管理','研究の管理'], ['Manage, edit, or remove your published research papers.','管理、編輯或移除已發佈的研究文章。','公開した研究記事を管理、編集、削除します。'], ['No custom research papers found.','沒有自訂研究文章。','独自の研究記事はありません。'], ['Create your first paper','建立第一篇文章','最初の記事を作成'],
    ['Goals','目標','目標'], ['Research','研究','研究'], ['Selected work','精選作品','制作物'], ['Menu','選單','メニュー'], ['Navigation','導覽','ナビゲーション'], ['Toggle theme','切換主題','テーマを切り替え'], ['Back to Labs21','返回 Labs21','Labs21 に戻る'], ['Chat','對話','チャット']
  ]);
  L.capture(document.body, 'script, style, noscript, input, textarea, [contenteditable], [data-site-language-select], #doc-title, #ai-messages, #manage-list, #editor-content');
  if (document.querySelector('#editor[data-placeholder]')) L.bind(document.querySelector('#editor'), 'Start writing…', {}, 'data-placeholder');
  // Word inherits Home's persisted language and cross-tab updates; no local picker.
  if (document.body.dataset.page === 'word') return;
  if (!document.querySelector('[data-site-language-select]')) {
    const holder = document.createElement('div'); holder.className = 'site-language-corner';
    holder.innerHTML = '<select class="site-language-select" data-site-language-select aria-label="Language"><option value="en">English</option><option value="zh-Hant">繁體中文</option><option value="ja">日本語</option></select>';
    document.body.append(holder);
  }
  const select = document.querySelector('[data-site-language-select]');
  L.mountControl(select);
  select.hidden = false; select.value = L.language; select.addEventListener('change', () => L.set(select.value));
  document.addEventListener('sitelanguagechange', () => { select.value = L.language; select.setAttribute('aria-label', L.text('Language')); });
})();
