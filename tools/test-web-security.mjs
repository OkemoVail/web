// Isolated DOM/VM fixtures only: fetch is always mocked, never real accounts.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';
import {JSDOM} from 'jsdom';

const root = new URL('../', import.meta.url);
const source = path => readFileSync(new URL(path, root), 'utf8');
const canonical = 'https://api.okemovail.com';

function fixture(html = '<body></body>') {
    const dom = new JSDOM(html, {url:'https://fixture.invalid/', runScripts:'outside-only'});
    const w = dom.window, calls = [];
    w.localStorage.setItem('vail_auth_token', 'synthetic-session');
    w.localStorage.setItem('vail_custom_backend_url', 'https://untrusted.invalid');
    w.matchMedia = () => ({matches:false, addEventListener(){}, removeEventListener(){}});
    w.confirm = () => true;
    w.fetch = async (url, options = {}) => {
        calls.push({url:String(url), options});
        const body = String(url).endsWith('/chats') ? [] :
            String(url).includes('__vail_profile__') ? {userName:'Fixture'} :
            {username:'Fixture', email:'fixture@example.invalid', storage_used_bytes:0};
        return {ok:true, status:200, json:async () => body};
    };
    return {dom, w, calls, run:path => vm.runInContext(source(path), dom.getInternalVMContext())};
}

function safeCalls(calls) {
    assert.ok(calls.length, 'actual code issued a mocked request');
    for (const {url, options} of calls) {
        assert.equal(new URL(url).origin, canonical);
        assert.equal(options.redirect, 'error');
    }
}

test('cloud account CRUD ignores inference override and rejects redirects', async () => {
    const f = fixture();
    try {
        f.run('AI/js/cloud-storage.js');
        const c = f.w.CloudStorageController;
        await c.init(); await c.getAllChats(); await c.loadProfile();
        await c.saveProfile({userName:'Fixture'}); await c.saveChat({id:'fixture-chat'});
        await c.deleteChat('fixture-chat'); await c.estimateSize();
        safeCalls(f.calls);
        assert.equal(f.w.localStorage.getItem('vail_custom_backend_url'), 'https://untrusted.invalid');
    } finally { f.dom.window.close(); }
});

test('account modal and explicit cloud deletion pin account destinations', async () => {
    const f = fixture('<body><span id="sign-in-text"></span><span id="account-info"></span></body>');
    try {
        f.run('AI/js/account-modal.js');
        f.w.AccountModal.updateSidebar();
        await f.w.clearAllCloudData();
        safeCalls(f.calls);
    } finally { f.dom.window.close(); }
});

test('Home verification, profile and logout use canonical account origin', async () => {
    const f = fixture(source('index.html'));
    try {
        f.run('src/home-account.js');
        await new Promise(resolve => setImmediate(resolve));
        const button = f.w.document.querySelector('[data-account-logout]');
        button.click();
        await new Promise(resolve => setImmediate(resolve));
        safeCalls(f.calls);
        assert.ok(f.calls.some(call => call.url.endsWith('/logout')));
    } finally { f.dom.window.close(); }
});

test('Account hub and login verification ignore stored custom destination', async () => {
    for (const [html, script] of [['account.html','src/account-page.js'], ['search/login.html','search/login.js']]) {
        const f = fixture(source(html));
        try {
            if (script === 'src/account-page.js') {
                f.w.document.body.insertAdjacentHTML('beforeend', '<dialog id="photo-editor"><div class="photo-editor-actions"></div></dialog>');
            }
            f.run(script);
            await new Promise(resolve => setImmediate(resolve));
            safeCalls(f.calls);
        } finally { f.dom.window.close(); }
    }
});

test('remaining account consumers pin destination without changing inference routing', () => {
    assert.match(source('search/astra.js'), /fetch\('https:\/\/api\.okemovail\.com\/api\/accounts\/me',\s*\{\s*redirect: 'error'/);
    assert.match(source('AI/js/settings.js'), /const base = 'https:\/\/api\.okemovail\.com'/);
    assert.match(source('AI/js/settings.js'), /fetch\(`\$\{base\}\/api\/accounts\/me`, \{ headers, redirect: 'error' \}\)/);
    assert.match(source('src/account-storage.js'), /fetch\('https:\/\/api\.okemovail\.com\/api\/accounts\/' \+ path, \{method, redirect:'error'/);
    assert.match(source('src/account-storage.js'), /owner\.backend === 'https:\/\/api\.okemovail\.com'/);
    assert.match(source('search/astra.js'), /localStorage\.getItem\('vail_custom_backend_url'\)/);
});

test('storage manager rejects untrusted owner and accepts canonical verified identity', async () => {
    const f = fixture(source('account.html'));
    try {
        f.run('src/account-storage.js');
        const verified = backend => new f.w.CustomEvent('account-verified', {detail:{
            auth:'synthetic-session', backend, account:{storage_used_bytes:0, storage_limit_bytes:1024}
        }});
        f.w.dispatchEvent(verified('https://untrusted.invalid'));
        await new Promise(resolve => setImmediate(resolve));
        assert.equal(f.calls.length, 0);
        f.w.dispatchEvent(verified(canonical));
        await new Promise(resolve => setImmediate(resolve));
        safeCalls(f.calls);
    } finally { f.dom.window.close(); }
});

test('saved profile URL cannot inject image attributes, HTML or executable schemes', () => {
    const f = fixture('<body><div id="avatar"></div><div id="onboarding-pfp-preview"></div></body>');
    try {
        const host = f.w.document.getElementById('avatar');
        f.w.els = {avatarDisplay:host};
        f.w.settings = {userName:'<Fixture>', lang:'en', pfpScale:2, pfpX:5, pfpY:6};
        f.w.translations = {en:{onboarding_guest:'Guest'}};
        f.run('AI/js/profile.js');
        for (const value of ['javascript:alert(1)', 'data:text/html,<script>alert(1)</script>',
                             'data:image/svg+xml,<svg onload="alert(1)">', 'https://user:pass@example.invalid/x']) {
            f.w.settings.userPic = value;
            f.w.updateProfileUI();
            assert.equal(host.querySelector('img'), null);
        }
        f.w.settings.userPic = 'https://images.invalid/a" onerror="alert(1)';
        f.w.updateProfileUI();
        const image = host.querySelector('img');
        assert.ok(image);
        assert.equal(image.getAttribute('onerror'), null);
        assert.equal(host.querySelectorAll('img').length, 1);
        assert.equal(image.referrerPolicy, 'no-referrer');
        assert.match(image.style.transform, /scale\(2\)/);
        f.w.settings.userPic = 'data:image/png;base64,aW1hZ2U=';
        f.w.updateProfileUI();
        assert.equal(host.querySelector('img').src, f.w.settings.userPic);
        f.w.FileReader = class {
            readAsDataURL() { this.onload({target:{result:'https://images.invalid/a" onerror="alert(1)'}}); }
        };
        f.w.handleOnboardingPfp({target:{files:[{}]}});
        const onboarding = f.w.document.querySelector('#onboarding-pfp-preview img');
        assert.ok(onboarding);
        assert.equal(onboarding.getAttribute('onerror'), null);
    } finally { f.dom.window.close(); }
});
