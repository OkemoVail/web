(() => {
  'use strict';
  const link = document.querySelector('[data-home-account]');
  if (!link) return;
  let version = 0;
  let activeRequest;
  let name = '';
  let photo = '';
  const menu = document.createElement('dialog');
  menu.id = 'hp-account-menu';
  menu.setAttribute('aria-label', 'Account');
  menu.innerHTML = '<a data-account-photo>Change profile picture</a><a data-account-settings>Settings</a><button type="button" data-account-logout>Log out</button><p role="status"></p>';
  document.body.append(menu);
  const menuCopy = {
    en: ['Change profile picture', 'Settings', 'Log out'],
    'zh-Hant': ['更改個人頭像', '設定', '登出'],
    ja: ['プロフィール写真を変更', '設定', 'ログアウト']
  };
  function positionMenu() {
    if (!menu.open) return;
    const box = link.getBoundingClientRect();
    menu.style.left = Math.max(8, Math.min(box.right - menu.offsetWidth, innerWidth - menu.offsetWidth - 8)) + 'px';
    menu.style.top = Math.max(8, Math.min(box.bottom + 8, innerHeight - menu.offsetHeight - 8)) + 'px';
  }
  link.addEventListener('click', event => {
    if (!name || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const labels = menuCopy[document.documentElement.dataset.homeLanguage] || menuCopy.en;
    const next = encodeURIComponent(location.pathname + location.search + location.hash);
    menu.querySelector('[data-account-photo]').href = '/account.html?photo=choose&next=' + next + '#personal';
    menu.querySelector('[data-account-settings]').href = '/account.html?next=' + next + '#personal';
    [...menu.querySelectorAll('a, button')].forEach((item, index) => { item.textContent = labels[index]; });
    menu.querySelector('p').textContent = '';
    menu.showModal(); positionMenu();
    link.setAttribute('aria-expanded', 'true');
  });
  menu.addEventListener('close', () => {
    link.setAttribute('aria-expanded', 'false');
    link.focus({preventScroll:true});
  });
  menu.addEventListener('pointerdown', event => {
    const box = menu.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) menu.close();
  });
  menu.addEventListener('keydown', event => {
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const items = [...menu.querySelectorAll('a, button:not(:disabled)')];
    const index = items.indexOf(document.activeElement);
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? items.length - 1
      : (index + (event.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
    items[next]?.focus();
  });
  addEventListener('resize', positionMenu);
  addEventListener('scroll', positionMenu, true);
  menu.querySelector('[data-account-logout]').addEventListener('click', async event => {
    const auth = token();
    if (!auth || event.target.disabled) return;
    event.target.disabled = true;
    const controller = new AbortController(), timer = setTimeout(() => controller.abort(), 5000);
    try {
      const base = 'https://api.okemovail.com';
      const response = await fetch(base.replace(/\/$/, '') + '/api/accounts/logout', {
        method:'POST', redirect:'error', headers:{Authorization:'Bearer ' + auth}, signal:controller.signal
      });
      if (!response.ok) throw new Error();
      if (token() !== auth) { menu.close(); refresh(); return; }
      localStorage.removeItem('vail_auth_token');
      menu.close(); refresh();
    } catch (_) { menu.querySelector('p').textContent = 'Could not log out. Please try again. Your saved session was kept.'; }
    finally { clearTimeout(timer); event.target.disabled = false; }
  });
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
    if (name) {
      link.setAttribute('aria-haspopup', 'dialog');
      link.setAttribute('aria-controls', menu.id);
      link.setAttribute('aria-expanded', String(menu.open));
    } else {
      if (menu.open) menu.close();
      link.removeAttribute('aria-haspopup'); link.removeAttribute('aria-controls'); link.removeAttribute('aria-expanded');
    }
    link.setAttribute('aria-label', name ? `${text.loggedIn} ${name}` : text.signIn);
    link.title = link.getAttribute('aria-label');
    link.href = name ? '/account.html?next=' + encodeURIComponent(location.pathname + location.search + location.hash) : '/search/login.html?next=' + encodeURIComponent(location.pathname + location.search);
  }
  function token() {
    try { return localStorage.getItem('vail_auth_token') || ''; } catch (_) { return ''; }
  }
  async function refresh() {
    if (menu.open) return;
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
      const base = 'https://api.okemovail.com';
      const response = await fetch(base.replace(/\/$/, '') + '/api/accounts/me', {
        redirect:'error', headers: {Authorization: 'Bearer ' + auth}, signal: controller.signal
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
          redirect:'error', headers: {Authorization: 'Bearer ' + auth}, signal: controller.signal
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
    if (['vail_auth_token', 'vail_custom_backend_url', 'vail_settings_v4', 'vail_user_pic', null].includes(event.key)) { if (menu.open) menu.close(); refresh(); }
  });
  addEventListener('focus', refresh);
  addEventListener('pageshow', event => { if (event.persisted) refresh(); });
  refresh();
})();
