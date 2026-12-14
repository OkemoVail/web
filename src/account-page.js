(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const t = (source, params) => window.SiteLanguage?.text(source, params) || source;
  const say = (id, source, params) => window.SiteLanguage ? window.SiteLanguage.bind($(id), source, params) : $(id).textContent = source;
  // Explicit origin-page route survives account hash navigation and reloads.
  // Never accept an external return destination or another account-hub route.
  function returnRoute(value) {
    if (!value) return null;
    try {
      const url = new URL(value, location.href);
      if (url.origin !== location.origin || url.pathname.replace(/\/$/, '') === '/account.html') return null;
      return url.pathname + url.search + url.hash;
    } catch { return null; }
  }
  const returnTo = returnRoute(new URLSearchParams(location.search).get('next')) || returnRoute(document.referrer) || '/';
  $('ac-back').href = returnTo;
  const stored = key => { try { return localStorage.getItem(key) || ''; } catch (_) { return ''; } };
  const base = () => 'https://api.okemovail.com';
  const fetch = (url, options = {}) => window.fetch(url, { ...options, redirect: 'error' });
  let version = 0;
  let activeRequest;
  let signingOut = false;
  let editing = false;
  let storageBusy = false;
  let verifiedToken = '';
  let verifiedBackend = '';
  let currentProfile = {};
  let sessionsVersion = 0;
  const editControls = ['ac-display-name', 'ac-edit-name', 'ac-edit-photo'];
  function enableEditing(enabled) {
    editControls.forEach(id => { $(id).disabled = !enabled; });
  }
  const views = {
    home: ['Your account', 'Your personal information, cloud storage and sign-in, all in one place.'],
    personal: ['Personal info', 'Your profile and the account details you use to sign in.'],
    storage: ['Data & storage', 'Your cloud storage and saved conversations.'],
    security: ['Security', 'Manage devices signed in to Okemo Services.']
  };
  function showView() {
    const hash = location.hash.slice(1) === 'session' ? 'security' : location.hash.slice(1);
    const view = Object.hasOwn(views, hash) ? hash : 'home';
    document.body.dataset.accountView = view;
    say('ac-heading', views[view][0]);
    say('ac-intro', views[view][1]);
    document.querySelectorAll('[data-ac-views]').forEach(panel => {
      panel.hidden = !panel.dataset.acViews.split(' ').includes(view);
    });
    document.querySelectorAll('.ac-navigation a').forEach(link => {
      if (link.hash === '#' + view) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  }
  addEventListener('hashchange', () => { showView(); $('ac-main').focus({preventScroll: true}); });
  showView();
  function avatar(name, photo) {
    const host = $('ac-avatar');
    host.replaceChildren();
    host.textContent = Array.from(name)[0]?.toUpperCase() || 'O';
    if (typeof photo !== 'string' || !/^https?:\/\/|^data:image\//i.test(photo)) return;
    const image = document.createElement('img');
    image.alt = '';
    image.referrerPolicy = 'no-referrer';
    image.src = photo;
    image.addEventListener('error', () => { host.textContent = Array.from(name)[0]?.toUpperCase() || 'O'; }, {once: true});
    host.replaceChildren(image);
  }
  async function load() {
    if (signingOut || editing || storageBusy || $('ac-storage-delete-dialog').open || $('photo-editor')?.open || $('ac-photo-chooser')?.open || !$('ac-profile-form').hidden || $('ac-all-dialog').open) return;
    verifiedToken = '';
    verifiedBackend = '';
    enableEditing(false);
    const current = ++version;
    activeRequest?.abort();
    $('ac-details').hidden = true;
    $('ac-recovery').hidden = true;
    say('ac-status', 'Loading your account…');
    const auth = stored('vail_auth_token');
    if (!auth) {
      say('ac-status', 'Sign in to manage your account.');
      $('ac-recovery').hidden = false;
      $('ac-retry').hidden = true;
      return;
    }
    const controller = new AbortController();
    activeRequest = controller;
    const timer = setTimeout(() => controller.abort(), 5000);
    const backend = base();
    const options = {headers: {Authorization: 'Bearer ' + auth}, signal: controller.signal};
    const fresh = () => current === version && stored('vail_auth_token') === auth && base() === backend && !signingOut;
    try {
      const response = await fetch(backend + '/api/accounts/me', options);
      if (!fresh()) return;
      if (!response.ok) throw new Error(response.status === 401 ? 'session' : 'server');
      const account = await response.json();
      if (!fresh()) return;
      const name = account.username || account.email || 'Okemo account';
      currentProfile = {userName: name, userPic: account.profile_pic || null};
      $('ac-display-name').value = name;
      $('ac-name').textContent = name;
      $('ac-email').textContent = account.email || '';
      if (account.email) $('ac-detail-email').textContent = account.email;
      else say('ac-detail-email', 'Not provided');
      const bytes = account.storage_used_bytes;
      $('ac-storage').textContent = typeof bytes === 'number' && Number.isFinite(bytes) && bytes >= 0
        ? bytes === 0 ? '0 B' : bytes < 1048576 ? `${(bytes / 1024).toFixed(1)} KB` : `${(bytes / 1048576).toFixed(1)} MB`
        : 'Unavailable';
      avatar(name, account.profile_pic);
      say('ac-status', '');
      $('ac-details').hidden = false;
      dispatchEvent(new CustomEvent('account-verified', {detail:{auth, backend, account}}));
      loadSessions();
      // Optional edited profile must not block verified account details.
      try {
        const profileResponse = await fetch(backend + '/api/accounts/chats/__vail_profile__', options);
        if (!profileResponse.ok && profileResponse.status !== 404) {
          if (fresh()) say('ac-edit-status', 'Profile editing is unavailable until your saved profile can be loaded. Try again when the server is available.');
          return;
        }
        const profile = profileResponse.status === 404 ? {} : await profileResponse.json();
        if (!profile || typeof profile !== 'object' || Array.isArray(profile)) return;
        if (!fresh()) return;
        const profileName = typeof profile?.userName === 'string' && profile.userName.trim() ? profile.userName.trim() : name;
        $('ac-name').textContent = profileName;
        const photo = profile && Object.prototype.hasOwnProperty.call(profile, 'userPic') ? profile.userPic : account.profile_pic;
        currentProfile = {...profile, userName:profileName, userPic:photo || null};
        $('ac-display-name').value = profileName;
        verifiedToken = auth;
        verifiedBackend = backend;
        say('ac-edit-status', '');
        enableEditing(true);
        avatar(profileName, photo);
        if (requestedPhotoChooser) {
          requestedPhotoChooser = false;
          $('ac-edit-photo').click();
        }
      } catch (_) {
        if (fresh()) say('ac-edit-status', 'Your account details are available, but the saved profile could not be loaded for editing.');
      }
    } catch (error) {
      if (!fresh()) return;
      say('ac-status', error.message === 'session'
        ? 'Your session has expired. Sign in again to manage your account.'
        : 'Could not reach the account server. Your saved session has not been removed.');
      $('ac-recovery').hidden = false;
      $('ac-retry').hidden = error.message === 'session';
    } finally { clearTimeout(timer); }
  }
  async function saveProfile(changes) {
    const auth = verifiedToken;
    if (editing || signingOut || storageBusy || !auth || auth !== stored('vail_auth_token') || verifiedBackend !== base()) throw new Error('Sign in again before saving your profile.');
    editing = true;
    $('ac-signout').disabled = true;
    enableEditing(false);
    say('ac-edit-status', 'Saving your profile…');
    const backend = base();
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    const fresh = () => auth === stored('vail_auth_token') && backend === base() && !signingOut;
    try {
      const headers = {Authorization: 'Bearer ' + auth, 'Content-Type': 'application/json'};
      const url = backend + '/api/accounts/chats/__vail_profile__';
      // Read the latest whole document; never replace Memories, personality or
      // other saved fields with this browser's potentially stale settings.
      const response = await fetch(url, {headers, signal:controller.signal});
      if (!response.ok && response.status !== 404) throw new Error('Your profile could not be loaded. Nothing was saved.');
      const latest = response.status === 404 ? {} : await response.json();
      if (!latest || typeof latest !== 'object' || Array.isArray(latest) || !fresh()) throw new Error('Your session changed. Reload before saving.');
      const profile = {...latest, ...changes};
      const saved = await fetch(url, {method:'PUT', headers, signal:controller.signal,
        body:JSON.stringify({title:'__vail_profile__', payload:profile})});
      if (!saved.ok) throw new Error(saved.status === 401 ? 'Your session has expired. Sign in again.' : 'Your profile could not be saved. Please try again.');
      if (!fresh()) throw new Error('Your session changed. Reload to see the saved profile.');
      currentProfile = {...currentProfile, ...profile};
      $('ac-name').textContent = currentProfile.userName;
      $('ac-display-name').value = currentProfile.userName;
      avatar(currentProfile.userName, currentProfile.userPic);
      try {
        const settings = JSON.parse(stored('vail_settings_v4') || '{}');
        const {userPic, ...slimChanges} = changes;
        localStorage.setItem('vail_settings_v4', JSON.stringify({...settings, ...slimChanges}));
        if (Object.hasOwn(changes, 'userPic')) {
          if (userPic) localStorage.setItem('vail_user_pic', userPic);
          else localStorage.removeItem('vail_user_pic');
        }
        say('ac-edit-status', 'Profile saved to your Okemo account.');
      } catch (_) { say('ac-edit-status', 'Profile saved to your account. This browser could not update its local copy.'); }
    } catch (error) {
      const message = error.name === 'AbortError' ? 'The server did not respond in time. Try again to check and save your profile.' : error.message;
      say('ac-edit-status', message);
      throw new Error(message);
    } finally {
      clearTimeout(timer);
      editing = false;
      $('ac-signout').disabled = signingOut;
      enableEditing(fresh());
    }
  }
  $('ac-profile-form').addEventListener('submit', async event => {
    event.preventDefault();
    await finishNameEditing();
  });
  async function finishNameEditing() {
    if (editing || $('ac-profile-form').hidden) return;
    const userName = $('ac-display-name').value.trim();
    if (!userName) { say('ac-name-status', 'Enter a display name.'); return; }
    if (userName === currentProfile.userName) { closeNameEditor(); return; }
    say('ac-name-status', 'Saving…');
    try { await saveProfile({userName}); closeNameEditor(); }
    catch (error) { say('ac-name-status', error.message); }
  }
  $('ac-display-name').addEventListener('blur', finishNameEditing);
  $('ac-edit-name').addEventListener('click', () => {
    $('ac-display-name').value = currentProfile.userName;
    say('ac-name-status', '');
    $('ac-name-heading').hidden = true;
    $('ac-profile-form').hidden = false;
    $('ac-display-name').focus();
    $('ac-display-name').select();
  });
  function closeNameEditor() {
    if (editing) return;
    $('ac-profile-form').hidden = true;
    $('ac-name-heading').hidden = false;
    $('ac-display-name').value = currentProfile.userName;
    say('ac-name-status', '');
  }
  $('ac-profile-form').addEventListener('keydown', event => {
    if (event.key === 'Escape') { event.preventDefault(); $('ac-display-name').blur(); }
  });
  let photoOpenVersion = 0;
  let requestedPhotoChooser = new URLSearchParams(location.search).get('photo') === 'choose';
  const photoChooser = document.createElement('dialog');
  photoChooser.id = 'ac-photo-chooser';
  photoChooser.setAttribute('aria-labelledby', 'ac-photo-chooser-title');
  photoChooser.innerHTML = `<h2 id="ac-photo-chooser-title">Profile photo</h2><button type="button" data-photo-choice="upload">Upload photo</button><button type="button" data-photo-choice="link">Use image link</button><button type="button" data-photo-choice="edit">Edit current photo</button><button type="button" data-photo-choice="cancel">Cancel</button>`;
  document.body.append(photoChooser);
  window.SiteLanguage?.capture(photoChooser);
  $('ac-edit-photo').setAttribute('aria-haspopup', 'dialog');
  $('ac-edit-photo').setAttribute('aria-controls', photoChooser.id);
  $('ac-edit-photo').setAttribute('aria-expanded', 'false');
  const photoGlyphs = {
    upload: '<path d="M12 15V3m-4 4 4-4 4 4"/><path d="M4 14v5a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.1 0l3-3a5 5 0 0 0-7.1-7.1l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.1 0l-3 3a5 5 0 0 0 7.1 7.1l1.7-1.7"/>',
    edit: '<path d="m16 3 5 5L8 21H3v-5Z"/><path d="m13 6 5 5M3 16l5 5"/>',
    cancel: '<path d="m7 7 10 10M17 7 7 17"/>',
  };
  for (const button of photoChooser.querySelectorAll('[data-photo-choice]')) {
    button.insertAdjacentHTML('beforeend', `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${photoGlyphs[button.dataset.photoChoice]}</svg>`);
  }
  function positionPhotoChooser() {
    if (!photoChooser.open) return;
    const anchor = $('ac-edit-photo').getBoundingClientRect();
    const width = photoChooser.offsetWidth, height = photoChooser.offsetHeight;
    // Open directly below the photo; flip above it only when necessary.
    const left = Math.max(8, Math.min(anchor.left, innerWidth - width - 8));
    const top = anchor.bottom + 8 + height <= innerHeight - 8
      ? anchor.bottom + 8 : Math.max(8, anchor.top - height - 8);
    photoChooser.style.left = left + 'px';
    photoChooser.style.top = top + 'px';
  }
  $('ac-edit-photo').addEventListener('click', () => {
    photoChooser.querySelector('[data-photo-choice="edit"]').disabled = !currentProfile.userPic;
    if (!photoChooser.open) {
      photoChooser.showModal();
      $('ac-edit-photo').setAttribute('aria-expanded', 'true');
      positionPhotoChooser();
      window.addEventListener('resize', positionPhotoChooser);
      window.addEventListener('scroll', positionPhotoChooser, true);
    }
  });
  photoChooser.addEventListener('close', () => {
    $('ac-edit-photo').setAttribute('aria-expanded', 'false');
    window.removeEventListener('resize', positionPhotoChooser);
    window.removeEventListener('scroll', positionPhotoChooser, true);
    if (!$('photo-editor').open) $('ac-edit-photo').focus({preventScroll:true});
  });
  photoChooser.addEventListener('pointerdown', event => {
    const box = photoChooser.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) photoChooser.close();
  });
  photoChooser.addEventListener('keydown', event => {
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const buttons = [...photoChooser.querySelectorAll('button:not(:disabled)')];
    const index = buttons.indexOf(document.activeElement);
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length - 1
      : (index + (event.key === 'ArrowDown' ? 1 : -1) + buttons.length) % buttons.length;
    buttons[next]?.focus();
  });
  photoChooser.addEventListener('click', event => {
    const choice = event.target.closest('[data-photo-choice]');
    if (!choice || choice.disabled) return;
    photoChooser.close();
    $('ac-edit-photo').focus({preventScroll:true});
    if (choice.dataset.photoChoice === 'cancel') return;
    ++photoOpenVersion;
    removePhoto.disabled = !currentProfile.userPic;
    window.PhotoEditor.open({profile:currentProfile, onSave:saveProfile, source:choice.dataset.photoChoice});
    if (choice.dataset.photoChoice === 'upload') $('pfp-upload-settings').click();
  });
  $('pfp-upload-settings').addEventListener('change', event => window.PhotoEditor.chooseFile(event));
  const removePhoto = document.createElement('button');
  removePhoto.id = 'ac-remove-photo'; removePhoto.type = 'button';
  $('photo-editor').querySelector('.photo-editor-actions').append(removePhoto);
  say('ac-remove-photo', 'Remove photo');
  removePhoto.addEventListener('click', async () => {
    if (editing || !currentProfile.userPic) return;
    const current = photoOpenVersion;
    const controls = [...$('photo-editor').querySelectorAll('button, input')];
    const disabled = controls.map(control => control.disabled);
    controls.forEach(control => { control.disabled = true; });
    const blockCancel = event => event.preventDefault();
    $('photo-editor').addEventListener('cancel', blockCancel);
    removePhoto.disabled = true;
    try {
      await saveProfile({userPic:null, pfpX:0, pfpY:0, pfpScale:1, pfpPreviewSize:280});
      if (current === photoOpenVersion) $('photo-editor').close();
    } catch (error) { if (current === photoOpenVersion && $('photo-editor').open) $('photo-error').textContent = error.message; }
    finally {
      $('photo-editor').removeEventListener('cancel', blockCancel);
      if (current === photoOpenVersion) controls.forEach((control, index) => { control.disabled = disabled[index]; });
    }
  });
  async function loadSessions() {
    const auth = stored('vail_auth_token'), backend = base(), current = ++sessionsVersion;
    $('ac-signout-all').disabled = true;
    $('ac-devices').replaceChildren();
    say('ac-devices-status', 'Loading signed-in devices…');
    $('ac-devices-retry').hidden = true;
    const controller = new AbortController(), timer = setTimeout(() => controller.abort(), 5000);
    const fresh = () => current === sessionsVersion && auth === stored('vail_auth_token') && backend === base() && !signingOut;
    try {
      const response = await fetch(backend + '/api/accounts/sessions', {headers:{Authorization:'Bearer ' + auth}, signal:controller.signal});
      if (!response.ok) throw new Error('unavailable');
      const sessions = await response.json();
      if (!fresh()) return;
      if (!Array.isArray(sessions)) throw new Error('invalid');
      for (const session of sessions) {
        const item = document.createElement('li'), name = document.createElement('strong'), details = document.createElement('p');
        const ua = (typeof session.user_agent === 'string' ? session.user_agent : '') || (session.current ? navigator.userAgent : '');
        const ipad = session.current && /Macintosh/.test(ua) && navigator.maxTouchPoints > 1;
        const os = /Android/i.test(ua) ? 'Android' : /iPhone|iPad|iPod/i.test(ua) || ipad ? 'iOS' : /Windows/i.test(ua) ? 'Windows' : /Macintosh|Mac OS/i.test(ua) ? 'Mac' : /Linux/i.test(ua) ? 'Linux' : 'Unknown device';
        name.textContent = t(os) + (session.current ? t(' · This instance') : '');
        name.dataset.sessionOs = os;
        name.dataset.sessionCurrent = String(!!session.current);
        const timestamp = session.last_seen_at || session.created_at;
        const date = new Date(timestamp || NaN);
        details.dataset.sessionTimestamp = timestamp || '';
        details.textContent = Number.isNaN(date.getTime()) ? t('Activity time unavailable') : t('Last active {date}', {date:date.toLocaleString(window.SiteLanguage?.locale)});
        item.append(name, details); $('ac-devices').append(item);
      }
      say('ac-devices-status', sessions.length ? '' : 'No active sessions were returned.');
      $('ac-signout-all').disabled = !sessions.length;
    } catch (_) {
      if (fresh()) { say('ac-devices-status', 'The device list is unavailable. All-device sign-out needs the account server; you can still sign out from this instance.'); $('ac-devices-retry').hidden = false; }
    } finally { clearTimeout(timer); }
  }
  $('ac-devices-retry').addEventListener('click', loadSessions);
  $('ac-signout-all').addEventListener('click', () => { say('ac-all-status', ''); $('ac-all-dialog').showModal(); });
  $('ac-all-cancel').addEventListener('click', () => { if (!signingOut) $('ac-all-dialog').close(); });
  $('ac-all-dialog').addEventListener('cancel', event => { if (signingOut) event.preventDefault(); });
  $('ac-all-dialog').addEventListener('close', () => $('ac-signout-all').focus({preventScroll:true}));
  $('ac-all-confirm').addEventListener('click', async () => {
    if (signingOut || editing || storageBusy) return;
    signingOut = true;
    $('ac-all-confirm').disabled = $('ac-all-cancel').disabled = true;
    const auth = stored('vail_auth_token');
    const controller = new AbortController(), timer = setTimeout(() => controller.abort(), 5000);
    try {
      const response = await fetch(base() + '/api/accounts/logout-all', {method:'POST', headers:{Authorization:'Bearer ' + auth}, signal:controller.signal});
      if (!response.ok) throw new Error('Sign-out was not confirmed. Please try again.');
      if (stored('vail_auth_token') === auth) localStorage.removeItem('vail_auth_token');
      location.assign('/');
    } catch (_) {
      say('ac-all-status', 'All-device sign-out could not be confirmed. Please retry; your saved data has not been deleted.');
      signingOut = false;
    } finally { clearTimeout(timer); $('ac-all-confirm').disabled = $('ac-all-cancel').disabled = false; }
  });
  $('ac-retry').addEventListener('click', load);
  $('ac-signout').addEventListener('click', async () => {
    if (signingOut || editing || storageBusy) return;
    signingOut = true;
    ++version;
    activeRequest?.abort();
    const auth = stored('vail_auth_token');
    const backend = base();
    $('ac-signout').disabled = true;
    try {
      localStorage.removeItem('vail_auth_token');
    } catch (_) {
      signingOut = false;
      $('ac-signout').disabled = false;
      say('ac-status', 'This browser could not clear the saved session. Please try again.');
      return;
    }
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 1500);
    try {
      if (auth) await fetch(backend + '/api/accounts/logout', {method: 'POST', headers: {Authorization: 'Bearer ' + auth}, signal: controller.signal});
    } catch (_) { /* Local sign-out succeeds even when the API is offline. */ }
    finally { clearTimeout(timer); }
    location.assign('/');
  });
  addEventListener('storage', event => {
    if (['vail_auth_token', 'vail_custom_backend_url', 'vail_settings_v4', 'vail_user_pic', null].includes(event.key)) load();
  });
  addEventListener('pageshow', event => { if (event.persisted) load(); });
  addEventListener('focus', load);
  addEventListener('account-storage-busy', event => {
    storageBusy = event.detail;
    $('ac-signout').disabled = storageBusy || signingOut || editing;
    $('ac-signout-all').disabled = storageBusy || signingOut || !$('ac-devices').children.length;
    enableEditing(!storageBusy && !editing && !signingOut && verifiedToken === stored('vail_auth_token') && !!verifiedToken && verifiedBackend === base());
  });
  document.addEventListener('sitelanguagechange', () => {
    showView();
    for (const name of $('ac-devices').querySelectorAll('[data-session-os]')) {
      name.textContent = t(name.dataset.sessionOs) + (name.dataset.sessionCurrent === 'true' ? t(' · This instance') : '');
      const details = name.nextElementSibling, date = new Date(details.dataset.sessionTimestamp || NaN);
      details.textContent = Number.isNaN(date.getTime()) ? t('Activity time unavailable') : t('Last active {date}', {date:date.toLocaleString(window.SiteLanguage?.locale)});
    }
  });
  load();
})();
