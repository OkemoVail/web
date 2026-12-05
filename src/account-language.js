(() => {
  'use strict';
  const L = window.SiteLanguage;
  // Explicit authored markup scope excludes all profile data and live chat rows.
  const excluded = '#ac-avatar, #ac-name, #ac-email, #ac-detail-email, #ac-storage, #ac-status, #ac-edit-status, #ac-name-status, #ac-devices, #ac-devices-status, #ac-files-list, #ac-files-status, #ac-files-selected, #ac-storage-capacity, #ac-storage-delete-summary, #ac-all-status, script, noscript, [data-site-language-select]';
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.parentElement.closest(excluded) || !node.textContent.trim()) continue;
    nodes.push(node);
  }
  for (const node of nodes) {
    const source = node.textContent.trim();
    if (node.parentElement.id === 'photo-error') continue;
    L.bind(node, source === 'used' ? ' used' : source);
  }
  for (const node of document.querySelectorAll('[aria-label], [title], [placeholder]')) {
    if (node.closest(excluded)) continue;
    for (const attribute of ['aria-label','title','placeholder']) {
      if (node.hasAttribute(attribute)) L.bind(node, node.getAttribute(attribute), {}, attribute);
    }
  }
  L.bind(document.querySelector('title'), 'Your account — Okemo');
})();
