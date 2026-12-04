const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');

function setup(personality, lang = 'en') {
    const values = new Map([['vail_settings_v4', JSON.stringify({systemPrompt: personality, lang, accent: '#333333'})]]);
    const localStorage = {getItem: key => values.get(key) ?? null};
    const input = {placeholder: ''};
    const favicon = {};
    const document = {
        body: {classList: {toggle() {}, add() {}, remove() {}}},
        documentElement: {classList: {contains: () => false}},
        getElementById: id => id === 'dynamic-favicon' ? favicon : null,
        querySelectorAll: () => [],
    };
    const window = {crypto: {randomUUID: () => 'isolated-branding-test'}, dispatchEvent() {}};
    const context = vm.createContext({window, history: {}, localStorage, document, navigator: {webdriver: true}, Event: class {}, console});
    for (const file of ['state', 'i18n', 'ui']) vm.runInContext(read(`AI/js/${file}.js`), context);
    window.els.input = input;
    return {window, input, values};
}

test('assistant and model have separate public names without changing the API identity', () => {
    const {window} = setup('saved personality');
    assert.equal(window.ASSISTANT_NAME, 'Lorne');
    assert.deepEqual(Object.keys(window.MODELS), ['SAGA']);
    assert.equal(window.currentModel.id, 'saga-0.7b');
    assert.equal(window.currentModel.name, 'Cadence 2.5');
    assert.match(read('AI/js/chat-actions.js'), /model:\s*window\.currentModel\.id/);
});

test('branding leaves blank and custom saved personalities and storage intact', () => {
    for (const personality of ['', 'Keep this custom personality exactly.']) {
        const {window, values} = setup(personality);
        assert.equal(window.settings.systemPrompt, personality);
        assert.equal(JSON.parse(values.get('vail_settings_v4')).systemPrompt, personality);
    }
});

test('reply placeholders address Lorne, not the model version, in both languages', () => {
    for (const lang of ['en', 'zh']) {
        const {window, input} = setup('', lang);
        window.chatHistory = [['hello', 'reply']];
        window.updateUI();
        assert.match(input.placeholder, /Lorne/);
        assert.doesNotMatch(input.placeholder, /Cadence|Saga/);
        input.placeholder = '';
        window.applyTranslations();
        assert.match(input.placeholder, /Lorne/);
        assert.equal(window.translations[lang].model_saga_0_7b, 'Cadence 2.5');
    }
});

test('chat cache-busts renamed assets and presents the model name', () => {
    const html = read('AI/chat.html');
    assert.match(html, /<title>Lorne \| Cadence 2\.5<\/title>/);
    assert.match(html, /id="chat-model-trigger-name">Cadence 2\.5<\/span>/);
    for (const file of ['state', 'i18n', 'render', 'ui']) {
        assert.match(html, new RegExp(`js/${file}\\.js\\?v=[^"\\s]+`), file);
    }
    assert.match(html, /js\/main\.js\?v=[^"\s]+/);
    if (fs.existsSync(path.join(__dirname, 'AI/js/thinking-words.js'))) {
        assert.match(html, /js\/thinking-words\.js\?v=[^"\s]+/);
        assert.match(read('AI/js/thinking-words.js'), /THINKING_FALLBACK = 'Lorne is thinking'/);
    } else {
        assert.ok(!html.includes('js/thinking-words.js'));
    }
    assert.match(read('AI/js/render.js'), /Lorne is thinking/);
});

test('landing and website links keep their routes with the new public names', () => {
    const landing = read('AI/index.html');
    assert.match(landing, /<title>Lorne Cadence 2\.5 \| Labs21<\/title>/);
    if (landing.includes('data-page="labs21"')) {
        assert.match(landing, /id="lv-title">Meet <span translate="no">Lorne\.<\/span><\/h1>/);
        assert.match(landing, /action="chat.html" method="get"/);
        assert.match(landing, /aria-label="Ask Lorne"/);
        assert.match(landing, /class="lab-composer-model" translate="no">Cadence 2\.5<\/span>/);
    } else if (landing.includes('id="lv-title"')) {
        assert.match(landing, /id="lv-title"[^>]*>Lorne<\/h1>/);
        assert.match(landing, /action="chat.html" method="get"/);
        assert.match(landing, /aria-label="Ask Lorne"/);
        assert.match(landing, /aria-label="Send to Lorne"/);
    } else {
        // The remote branch still has the carousel; naming must not migrate its layout.
        assert.match(landing, /<h1>Lorne<\/h1>/);
        assert.match(landing, /class="lumen-eyebrow">Cadence 2\.5<\/p>/);
        assert.match(landing, /class="work-title">Chat with Lorne<\/span>/);
        assert.match(landing, /href="chat.html"[^>]*>Start here<\/a>/);
    }
    const home = read('index.html');
    if (home.includes('data-page="home-flat"')) {
        assert.match(home, /href="\/AI\/chat.html"><span data-home-copy="lorneAction">Talk with Lorne<\/span>/);
        assert.match(home, /<h3 translate="no">Lorne<\/h3>/);
    } else {
        assert.match(home, /href="\/AI\/chat.html" translate="no">Lorne<\/a>/);
    }
    assert.match(read('AI/version.html'), /Build Management \| Lorne/);
});

test('Word labels use Lorne without rewriting its model prompt', () => {
    const html = read('word/index.html');
    assert.match(html, /aria-label="Open Lorne writing assistant"/);
    assert.match(html, /aria-label="Ask Lorne"/);
    assert.doesNotMatch(html, /Oaky/);
    assert.match(html, /word\.js\?v=lorne-cadence-20261202/);
    const script = read('word/word.js');
    assert.match(script, /Could not reach Lorne/);
    assert.match(script, /content: 'You are Oaky, an AI writing assistant inside Okemo Word\./);
});
