(() => {
  'use strict';
  const link = document.querySelector('[data-home-account]');
  if (!link) return;
  let version = 0;
  let activeRequest;
  let name = '';
  let photo = '';
  const copy = {
    en: {signIn: 'Sign in to Astra', loggedIn: 'Logged in as'},
    'zh-Hant': {signIn: '登入 Astra', loggedIn: '已登入：'},
    ja: {signIn: 'Astraにログイン', loggedIn: 'ログイン中：'}
  };
  function paint() {
    const text = copy[document.documentElement.dataset.homeLanguage] || copy.en;
    link.replaceChildren();
    if (name) {
      const fallback = () => {
        const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        icon.setAttribute('viewBox', '0 0 24 24');
        icon.setAttribute('aria-hidden', 'true');
        icon.innerHTML = '<circle cx="12" cy="8" r="3.5"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/>';
        return icon;
      };
      if (photo && /^https?:\/\/|^data:image\//i.test(photo)) {
        const image = document.createElement('img');
        image.src = photo;
        image.alt = '';
        image.referrerPolicy = 'no-referrer';
        image.addEventListener('error', () => image.replaceWith(fallback()), {once: true});
        link.append(image);
      } else link.append(fallback());
    } else link.textContent = text.signIn;
    link.classList.toggle('is-signed-in', !!name);
    link.setAttribute('aria-label', name ? `${text.loggedIn} ${name}` : text.signIn);
    link.title = link.getAttribute('aria-label');
    link.href = name ? '/account.html?next=' + encodeURIComponent(location.pathname + location.search + location.hash) : '/search/login.html?next=' + encodeURIComponent(location.pathname + location.search);
  }
  function token() {
    try { return localStorage.getItem('vail_auth_token') || ''; } catch (_) { return ''; }
  }
  async function refresh() {
    const current = ++version;
    activeRequest?.abort();
    const auth = token();
    name = '';
    photo = '';
    paint();
    if (!auth) return;
    const controller = new AbortController();
    activeRequest = controller;
    const timeout = setTimeout(() => controller.abort(), 4000);
    try {
      let base = 'https://api.okemovail.com';
      try { base = localStorage.getItem('vail_custom_backend_url') || base; } catch (_) {}
      const response = await fetch(base.replace(/\/$/, '') + '/api/accounts/me', {
        headers: {Authorization: 'Bearer ' + auth}, signal: controller.signal
      });
      if (!response.ok) return;
      const account = await response.json();
      if (current !== version || token() !== auth) return;
      name = typeof account.username === 'string' && account.username.trim()
        ? account.username.trim() : typeof account.email === 'string' && account.email.trim()
        ? account.email.trim() : 'Account';
      photo = typeof account.profile_pic === 'string' ? account.profile_pic : '';
      paint();
      // Read the same edited profile as Astra without loading a controller
      // that can change credentials or chat storage on this homepage.
      try {
        const profileResponse = await fetch(base.replace(/\/$/, '') + '/api/accounts/chats/__vail_profile__', {
          headers: {Authorization: 'Bearer ' + auth}, signal: controller.signal
        });
        if (!profileResponse.ok) return;
        const profile = await profileResponse.json();
        if (current !== version || token() !== auth) return;
        if (profile && Object.prototype.hasOwnProperty.call(profile, 'userPic')) {
          photo = typeof profile.userPic === 'string' ? profile.userPic : '';
        }
        if (typeof profile?.userName === 'string' && profile.userName.trim()) name = profile.userName.trim();
        paint();
      } catch (_) { /* Keep the verified account photo if profile loading fails. */ }
    } catch (_) {
      // Cannot confirm the session: keep the sign-in route, without deleting credentials.
    } finally { clearTimeout(timeout); }
  }
  document.addEventListener('homelanguagechange', paint);
  addEventListener('storage', event => {
    if (['vail_auth_token', 'vail_custom_backend_url', 'vail_settings_v4', 'vail_user_pic', null].includes(event.key)) refresh();
  });
  addEventListener('focus', refresh);
  addEventListener('pageshow', event => { if (event.persisted) refresh(); });
  refresh();
})();
