(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const say = (node, source, params) => window.SiteLanguage ? window.SiteLanguage.bind(typeof node === 'string' ? $(node) : node, source, params) : (typeof node === 'string' ? $(node) : node).textContent = source;
  window.SiteLanguage?.capture(document.body);

  function backendBase() {
    if (/^\/devs\/auth(?:\.html)?\?/.test(returnHref)) return 'https://api.okemovail.com';
    let custom = '';
    try { custom = localStorage.getItem('vail_custom_backend_url') || ''; } catch (_) {}
    return (custom || 'https://api.okemovail.com').replace(/\/$/, '');
  }

  function safeReturnUrl() {
    const fallback = document.body.dataset.loginReturn || './';
    const raw = new URLSearchParams(location.search).get('next') || fallback;
    try {
      const resolved = new URL(raw, location.href);
      if (resolved.origin === location.origin) return resolved.pathname + resolved.search + resolved.hash;
    } catch (_) {}
    return fallback;
  }

  const returnHref = safeReturnUrl();
  $('al-back-link').href = returnHref;
  $('al-continue-link').href = returnHref;

  let mode = 'login';
  let verifyKind = null; // 'login' | 'register'
  let pendingEmail = '';
  let pendingChallenge = '';

  function showError(el, msg) {
    say(el, msg || '');
    el.hidden = !msg;
  }

  function setMode(next) {
    mode = next;
    const isLogin = mode === 'login';
    $('al-tab-login').classList.toggle('on', isLogin);
    $('al-tab-login').setAttribute('aria-selected', isLogin ? 'true' : 'false');
    $('al-tab-register').classList.toggle('on', !isLogin);
    $('al-tab-register').setAttribute('aria-selected', !isLogin ? 'true' : 'false');
    say('al-heading', isLogin ? 'Sign in' : 'Create account');
    say('al-subtitle', document.body.dataset.loginProduct === 'Lorne'
      ? 'Use your Okemo account to save memories in Lorne.'
      : isLogin
      ? 'Use your Okemo account across Astra and Lorne.'
      : 'One Okemo account works across Astra and Lorne.');
    $('al-password').autocomplete = isLogin ? 'current-password' : 'new-password';
    say('al-submit', isLogin ? 'Next' : 'Create account');
    showError($('al-error'), '');
  }

  function openVerify(kind, email, challenge) {
    verifyKind = kind;
    pendingEmail = email;
    pendingChallenge = challenge || '';
    $('al-auth-form').hidden = true;
    $('al-signed-in').hidden = true;
    $('al-verify-form').hidden = false;
    say('al-heading', kind === 'login' ? 'Check your email' : 'Confirm your email');
    say('al-subtitle', 'Enter the 6-digit verification code we sent.');
    say('al-verify-copy', 'Sent to {email}', {email});
    $('al-resend').hidden = kind === 'login';
    $('al-code').value = '';
    showError($('al-verify-error'), '');
    $('al-code').focus();
  }

  function closeVerify() {
    verifyKind = null;
    pendingChallenge = '';
    $('al-verify-form').hidden = true;
    $('al-auth-form').hidden = false;
    setMode(mode);
  }

  function showSignedIn(profile) {
    $('al-auth-form').hidden = true;
    $('al-verify-form').hidden = true;
    $('al-signed-in').hidden = false;
    say('al-heading', 'Signed in');
    say('al-subtitle', 'Your Okemo account is active on this device.');
    const name = (profile && (profile.username || profile.email)) || 'Okemo account';
    const email = (profile && profile.email) || '';
    $('al-account-name').textContent = name;
    $('al-account-email').textContent = email;
    const avatar = $('al-avatar');
    if (profile && profile.profile_pic && /^https?:|^data:image\//i.test(profile.profile_pic)) {
      avatar.innerHTML = '';
      const img = document.createElement('img');
      img.src = profile.profile_pic;
      img.alt = '';
      avatar.appendChild(img);
    } else {
      avatar.textContent = (name.trim()[0] || 'O').toUpperCase();
    }
  }

  let sessionVersion = 0;
  async function loadSession() {
    const version = ++sessionVersion;
    let token = '';
    try { token = localStorage.getItem('vail_auth_token') || ''; } catch (_) {}
    if (!token) {
      $('al-signed-in').hidden = true;
      if (!verifyKind) { $('al-auth-form').hidden = false; setMode(mode); }
      return;
    }
    try {
      const res = await fetch(backendBase() + '/api/accounts/me', {
        headers: { Authorization: 'Bearer ' + token },
      });
      if (version !== sessionVersion) return;
      if (!res.ok) {
        if (res.status === 401) {
          try { localStorage.removeItem('vail_auth_token'); } catch (_) {}
        }
        return;
      }
      const data = await res.json();
      const profile = await window.CloudStorageController.loadProfile().catch(() => null);
      if (version !== sessionVersion || localStorage.getItem('vail_auth_token') !== token) return;
      if (profile && Object.prototype.hasOwnProperty.call(profile, 'userPic')) data.profile_pic = profile.userPic;
      if (profile && profile.userName) data.username = profile.userName;
      showSignedIn(data);
    } catch (_) {}
  }

  $('al-tab-login').addEventListener('click', () => setMode('login'));
  $('al-tab-register').addEventListener('click', () => setMode('register'));
  $('al-verify-back').addEventListener('click', closeVerify);

  $('al-auth-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = $('al-email').value.trim();
    const password = $('al-password').value;
    showError($('al-error'), '');
    if (!email || !password) {
      showError($('al-error'), 'Enter your email and password.');
      return;
    }
    const btn = $('al-submit');
    btn.disabled = true;
    const prevLabel = mode === 'login' ? 'Next' : 'Create account';
    say(btn, mode === 'login' ? 'Signing in…' : 'Creating…');
    try {
      const endpoint = mode === 'login' ? 'login' : 'register';
      const res = await fetch(backendBase() + '/api/accounts/' + endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (data.verification_required) {
          openVerify('register', data.email || email, '');
          return;
        }
        showError($('al-error'), data.detail || 'Could not sign in. Please check your details.');
        return;
      }
      if (data.login_verification_required) {
        openVerify('login', data.email || email, data.challenge || '');
        return;
      }
      if (mode === 'register' && !data.token) {
        openVerify('register', data.email || email, '');
        return;
      }
      if (data.token) {
        try { localStorage.setItem('vail_auth_token', data.token); } catch (_) {}
        location.href = returnHref;
      }
    } catch (_) {
      showError($('al-error'), 'Could not reach the account server.');
    } finally {
      btn.disabled = false;
      say(btn, prevLabel);
    }
  });

  $('al-verify-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const code = $('al-code').value.replace(/\s+/g, '');
    showError($('al-verify-error'), '');
    if (!/^[0-9]{6}$/.test(code)) {
      showError($('al-verify-error'), 'Enter the 6-digit code from your email.');
      return;
    }
    const btn = $('al-verify-submit');
    btn.disabled = true;
    say(btn, 'Verifying…');
    try {
      const endpoint = verifyKind === 'login' ? 'verify-login' : 'verify-email';
      const payload = verifyKind === 'login'
        ? { challenge: pendingChallenge, code }
        : { email: pendingEmail, code };
      const res = await fetch(backendBase() + '/api/accounts/' + endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        showError($('al-verify-error'), data.detail || 'Invalid or expired code.');
        return;
      }
      if (data.token) {
        try { localStorage.setItem('vail_auth_token', data.token); } catch (_) {}
        location.href = returnHref;
      }
    } catch (_) {
      showError($('al-verify-error'), 'Could not reach the account server.');
    } finally {
      btn.disabled = false;
      say(btn, 'Verify');
    }
  });

  $('al-resend').addEventListener('click', async () => {
    if (!pendingEmail) return;
    const btn = $('al-resend');
    btn.disabled = true;
    say(btn, 'Sending…');
    showError($('al-verify-error'), '');
    try {
      const res = await fetch(backendBase() + '/api/accounts/resend-verification', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: pendingEmail }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) showError($('al-verify-error'), data.detail || 'Could not resend code.');
      else showError($('al-verify-error'), 'A new code was sent.');
    } catch (_) {
      showError($('al-verify-error'), 'Could not reach the account server.');
    } finally {
      btn.disabled = false;
      say(btn, 'Resend');
    }
  });

  $('al-signout-btn').addEventListener('click', async () => {
    ++sessionVersion;
    let token = '';
    try { token = localStorage.getItem('vail_auth_token') || ''; } catch (_) {}
    if (token) {
      try {
        await fetch(backendBase() + '/api/accounts/logout', {
          method: 'POST',
          headers: { Authorization: 'Bearer ' + token },
        });
      } catch (_) {}
      try { localStorage.removeItem('vail_auth_token'); } catch (_) {}
    }
    $('al-signed-in').hidden = true;
    $('al-auth-form').hidden = false;
    setMode('login');
  });

  window.addEventListener('storage', event => {
    if (['vail_auth_token', 'vail_user_pic', 'vail_settings_v4', null].includes(event.key)) loadSession();
  });
  window.addEventListener('focus', loadSession);
  window.addEventListener('pageshow', event => { if (event.persisted) loadSession(); });
  loadSession();
})();
