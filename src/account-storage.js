// Account-owned cloud documents only. Never expose the reserved profile as a file.
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const t = (source, params) => window.SiteLanguage?.text(source, params) || source;
  const say = (id, source, params) => {
    if (id === 'ac-files-status') deletionStatus = null;
    if (window.SiteLanguage) window.SiteLanguage.bind($(id), source, params);
    else $(id).textContent = source;
  };
  let lastUsage;
  let deletionStatus;
  function showDeletionStatus() {
    if (!deletionStatus) return;
    const {count, failure, usageFailed} = deletionStatus;
    $('ac-files-status').textContent = t('{count} chats deleted.', {count}) + (failure ? ' ' + t(failure) + t(' Refresh to check before retrying.') : '') + (usageFailed ? t(' Storage usage could not be refreshed.') : '');
  }
  let identity, items = [], selected = new Set(), generation = 0, busy = false;
  const stored = key => { try { return localStorage.getItem(key) || ''; } catch { return ''; } };
  const fresh = owner => owner && owner === identity && owner.auth === stored('vail_auth_token') && owner.backend === (stored('vail_custom_backend_url') || 'https://api.okemovail.com').replace(/\/$/, '');
  function usage(account) {
    lastUsage = account;
    const used = account?.storage_used_bytes, limit = account?.storage_limit_bytes;
    const valid = Number.isFinite(used) && used >= 0 && Number.isFinite(limit) && limit > 0;
    $('ac-storage-bar').hidden = !valid;
    if (!valid) { say('ac-storage-capacity', 'Storage capacity unavailable.'); return; }
    $('ac-storage-bar').max = limit;
    $('ac-storage-bar').value = Math.min(used, limit);
    const format = bytes => bytes >= 1073741824 ? (bytes / 1073741824).toFixed(1) + ' GB' : bytes >= 1048576 ? (bytes / 1048576).toFixed(1) + ' MB' : bytes >= 1024 ? (bytes / 1024).toFixed(1) + ' KB' : bytes + ' B';
    const percent = used / limit * 100;
    say('ac-storage-capacity', '{used} of {limit} used · {percent}%', {used:format(used), limit:format(limit), percent:percent > 0 && percent < 0.1 ? '<0.1' : percent.toFixed(1)});
  }
  async function request(owner, path, method = 'GET') {
    if (!fresh(owner)) throw new Error('Your session changed. Refresh before managing storage.');
    const controller = new AbortController(), timer = setTimeout(() => controller.abort(), 8000);
    try {
      const response = await fetch(owner.backend + '/api/accounts/' + path, {method, cache:'no-store', headers:{Authorization:'Bearer ' + owner.auth}, signal:controller.signal});
      if (!response.ok) throw new Error(response.status === 401 ? 'Your session expired. Sign in again.' : 'The storage server could not complete this request. Please retry.');
      const result = await response.json();
      if (!fresh(owner)) throw new Error('Your session changed. Refresh to check the result.');
      return result;
    } finally { clearTimeout(timer); }
  }
  function visible() {
    const query = $('ac-files-search').value.toLocaleLowerCase();
    return items.filter(item => item.title.toLocaleLowerCase().includes(query)).sort((a,b) => $('ac-files-sort').value === 'name' ? a.title.localeCompare(b.title) : (Date.parse(b.updated_at) || 0) - (Date.parse(a.updated_at) || 0));
  }
  function render() {
    const focused = document.activeElement?.getAttribute('aria-label');
    const rows = visible(); $('ac-files-list').replaceChildren();
    for (const item of rows) {
      const row = document.createElement('tr'), pick = document.createElement('td'), name = document.createElement('td'), modified = document.createElement('td'), checkbox = document.createElement('input');
      checkbox.type = 'checkbox'; checkbox.checked = selected.has(item.id); checkbox.disabled = busy || !fresh(identity);
      checkbox.setAttribute('aria-label', t('Select {name}', {name:item.title}));
      checkbox.addEventListener('change', () => { if (checkbox.checked) selected.add(item.id); else selected.delete(item.id); render(); });
      pick.append(checkbox);
      const label = document.createElement('span'); label.className = 'ac-drive-filename';
      const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      icon.setAttribute('viewBox', '0 0 24 24'); icon.setAttribute('aria-hidden', 'true');
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', 'M5 3h9l5 5v13H5ZM14 3v6h5M8 13h8M8 17h6'); icon.append(path);
      const title = document.createElement('span'); title.textContent = item.title; title.title = item.title;
      label.append(icon, title); name.append(label); row.classList.toggle('is-selected', selected.has(item.id));
      const date = new Date(item.updated_at || NaN); modified.textContent = Number.isNaN(date.getTime()) ? t('Unknown') : date.toLocaleDateString(window.SiteLanguage?.locale);
      row.append(pick, name, modified); $('ac-files-list').append(row);
      if (focused === checkbox.getAttribute('aria-label')) checkbox.focus({preventScroll:true});
    }
    say('ac-files-all', $('ac-files-search').value ? 'Select all results' : 'Select all');
    $('ac-files-all').disabled = busy || !fresh(identity) || !rows.length || rows.every(item => selected.has(item.id));
    $('ac-files-clear').disabled = busy || !fresh(identity) || !selected.size;
    say('ac-files-selected', selected.size ? '{count} selected' : '', {count:selected.size});
    $('ac-files-clear').hidden = !selected.size;
    $('ac-drive-heading').closest('.ac-drive').classList.toggle('has-selection', !!selected.size);
    for (const id of ['ac-files-download','ac-files-delete']) $(id).hidden = !selected.size;
    for (const id of ['ac-files-download','ac-files-delete']) $(id).disabled = busy || !selected.size || !fresh(identity);
    $('ac-files-refresh').disabled = busy || !fresh(identity);
  }
  async function load() {
    if (busy || $('ac-storage-delete-dialog').open || !fresh(identity)) return;
    const owner = identity, current = ++generation;
    busy = true; render();
    say('ac-files-status', 'Loading saved chats…');
    try {
      const list = await request(owner, 'chats');
      if (current !== generation) return;
      if (!Array.isArray(list)) throw new Error('The storage list could not be read. Please retry.');
      items = list.filter(item => item && typeof item.id === 'string' && item.id !== '__vail_profile__').map(item => ({...item, title: typeof item.title === 'string' && item.title ? item.title : 'Untitled chat'}));
      selected = new Set([...selected].filter(id => items.some(item => item.id === id)));
      say('ac-files-status', items.length ? '{count} saved chats' : 'No cloud chats saved yet.', {count:items.length});
      render();
    } catch (error) { if (current === generation) { items = []; selected.clear(); say('ac-files-status', error.name === 'AbortError' ? 'The storage server timed out. Please refresh to retry.' : error.message); } }
    finally { busy = false; render(); if (identity !== owner && fresh(identity)) load(); }
  }
  addEventListener('account-verified', event => {
    usage(event.detail.account);
    if (identity?.auth !== event.detail.auth || identity?.backend !== event.detail.backend) { identity = event.detail; items = []; selected.clear(); }
    load();
  });
  addEventListener('storage', event => { if (['vail_auth_token','vail_custom_backend_url',null].includes(event.key)) { ++generation; identity = null; items = []; selected.clear(); $('ac-storage-delete-dialog').close(); render(); say('ac-files-status', 'Your session changed. Refresh before managing storage.'); } });
  $('ac-files-search').addEventListener('input', render);
  $('ac-files-sort').addEventListener('change', render);
  $('ac-files-refresh').addEventListener('click', load);
  $('ac-files-all').addEventListener('click', () => { if (busy || !fresh(identity)) return; for (const item of visible()) selected.add(item.id); render(); });
  $('ac-files-clear').addEventListener('click', () => { if (busy || !fresh(identity)) return; selected.clear(); render(); });
  async function operation(action) {
    if (busy || !fresh(identity)) return;
    const owner = identity, ids = [...selected]; ++generation; busy = true;
    dispatchEvent(new CustomEvent('account-storage-busy', {detail:true})); render();
    try { await action(owner, ids); }
    catch (error) { say('ac-files-status', error.name === 'AbortError' ? 'The request timed out. Refresh to check which items were changed before retrying.' : error.message); }
    finally { busy = false; dispatchEvent(new CustomEvent('account-storage-busy', {detail:false})); render(); if (identity !== owner && fresh(identity)) load(); }
  }
  $('ac-files-download').addEventListener('click', () => operation(async (owner, ids) => {
    const documents = [];
    for (const id of ids) documents.push({id, title:items.find(item => item.id === id)?.title, payload:await request(owner, 'chats/' + encodeURIComponent(id))});
    const url = URL.createObjectURL(new Blob([JSON.stringify(documents, null, 2)], {type:'application/json'}));
    const link = document.createElement('a'); link.href = url; link.download = 'okemo-chats.json'; link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    say('ac-files-status', 'Selected chats downloaded.');
  }));
  let deletion = [], deletionOwner;
  $('ac-files-delete').addEventListener('click', () => {
    if (busy || !fresh(identity) || !selected.size) return;
    deletion = [...selected]; deletionOwner = identity;
    const names = items.filter(item => selected.has(item.id)).map(item => item.title);
    say('ac-storage-delete-summary', '{count} selected chats: {names}', {count:deletion.length, names:names.join(', ')});
    $('ac-storage-delete-dialog').showModal();
  });
  $('ac-storage-delete-dialog').addEventListener('close', () => { if (fresh(identity)) $('ac-files-delete').focus({preventScroll:true}); });
  $('ac-storage-delete-cancel').addEventListener('click', () => $('ac-storage-delete-dialog').close());
  $('ac-storage-delete-confirm').addEventListener('click', () => {
    if (!$('ac-storage-delete-dialog').open || busy) return;
    const confirmed = [...deletion];
    $('ac-storage-delete-dialog').close();
    if (!fresh(deletionOwner)) { say('ac-files-status', 'Your session changed. Select chats again before deleting.'); return; }
    operation(async owner => {
      let count = 0;
      let failure;
      for (const id of confirmed) {
        if (id === '__vail_profile__') continue;
        try { await request(owner, 'chats/' + encodeURIComponent(id), 'DELETE'); }
        catch (error) { failure = error; break; }
        count++;
        items = items.filter(item => item.id !== id); selected.delete(id); render();
      }
      if (!fresh(owner)) throw failure || new Error('Your session changed. Refresh to check the result.');
      deletionStatus = {count, failure:failure?.message, usageFailed:false};
      if (window.SiteLanguage) window.SiteLanguage.bind($('ac-files-status'), '');
      showDeletionStatus();
      try {
        const account = await request(owner, 'me');
        usage(account);
        const bytes = account.storage_used_bytes;
        if (typeof bytes === 'number' && Number.isFinite(bytes) && bytes >= 0) $('ac-storage').textContent = bytes === 0 ? '0 B' : bytes < 1048576 ? (bytes / 1024).toFixed(1) + ' KB' : (bytes / 1048576).toFixed(1) + ' MB';
      } catch (_) {
        if (fresh(owner)) { usage(null); say('ac-storage', 'Unavailable'); deletionStatus.usageFailed = true; showDeletionStatus(); }
      }
    });
  });
  render();
  document.addEventListener('sitelanguagechange', () => { render(); usage(lastUsage); if (deletionStatus) showDeletionStatus(); });
})();
