(() => {
  'use strict';
  const api = 'https://api.okemovail.com'; // Never trust a saved custom backend with account tokens.
  const $ = id => document.getElementById(id);
  const params = new URLSearchParams(location.search);
  const redirect = params.get('redirect_uri') || '';
  const state = params.get('state') || '';
  const challenge = params.get('code_challenge') || '';
  let token = '';
  const fail = message => { $('mote-error').textContent = message; $('mote-error').hidden = false; };
  const callback = /^http:\/\/127\.0\.0\.1:([0-9]{1,5})\/mote\/callback$/.exec(redirect);
  if (!callback || +callback[1] < 1024 || +callback[1] > 65535
      || !/^[A-Za-z0-9_-]{43}$/.test(state) || !/^[A-Za-z0-9_-]{43}$/.test(challenge)
      || [...params.keys()].length !== 3) {
    $('mote-account').textContent = 'Invalid sign-in request.';
    fail('Start again with mote login in your terminal.');
    return;
  }
  async function request(path, data) {
    const response = await fetch(api + '/api/accounts/' + path, {
      method: data ? 'POST' : 'GET', redirect: 'error', cache: 'no-store',
      signal: AbortSignal.timeout(30000),
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
      ...(data ? { body: JSON.stringify(data) } : {}),
    });
    if (!response.ok) throw new Error('Account request failed. Sign in again or restart mote login.');
    return response.json();
  }
  $('mote-approve').addEventListener('click', async () => {
    $('mote-approve').disabled = true;
    try {
      if (!token || localStorage.getItem('vail_auth_token') !== token) throw new Error('Your account changed. Reload before approving.');
      const grant = await request('mote/authorize', { redirect_uri: redirect, code_challenge: challenge });
      if (!/^[A-Za-z0-9_-]{43}$/.test(grant.code || '')) throw new Error('Invalid authorization response.');
      const destination = new URL(redirect);
      destination.search = new URLSearchParams({ code: grant.code, state }).toString();
      location.replace(destination.href); // Only the short-lived PKCE code, never a session token.
    } catch (error) {
      fail(error.message);
      $('mote-approve').disabled = false;
    }
  });
  (async () => {
    try {
      token = localStorage.getItem('vail_auth_token') || '';
      if (!token) {
        $('mote-account').textContent = 'Sign in, then return here to approve Mote Code.';
        $('mote-signin').href = '/AI/login.html?next=' + encodeURIComponent(location.pathname + location.search);
        $('mote-signin').hidden = false;
        return;
      }
      const account = await request('me');
      $('mote-account').textContent = 'Authorize as ' + account.email;
      $('mote-approve').hidden = false;
    } catch (error) {
      $('mote-account').textContent = 'Could not verify your account.';
      fail(error.message);
      $('mote-signin').href = '/AI/login.html?next=' + encodeURIComponent(location.pathname + location.search);
      $('mote-signin').hidden = false;
    }
  })();
})();
