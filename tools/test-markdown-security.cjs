// Real DOM sinks, synthetic messages, no resource loading or real fetch.
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {resolve} = require('node:path');
const test = require('node:test');
const vm = require('node:vm');
const {JSDOM} = require('jsdom');
const root = resolve(__dirname, '..');
const source = path => readFileSync(resolve(root, path), 'utf8');

function fixture() {
    const dom = new JSDOM('<body><div id="messages"></div><div id="scroll"></div></body>',
        {url:'https://fixture.invalid/', runScripts:'outside-only'});
    const w = dom.window;
    w.fetch = () => { throw new Error('Network forbidden'); };
    w.marked = {parse() { throw new Error('Fallback must not call Marked'); }};
    w.els = {chatMsgs:w.document.getElementById('messages'), chatCont:w.document.getElementById('scroll')};
    w.settings = {lang:'en'};
    w.chatHistory = []; w.allChats = {}; w.currentChatId = 'fixture'; w.isGenerating = false;
    w.currentModel = {name:'Fixture'};
    w.feather = {replace(){}};
    w.formatDate = () => '';
    w.sourcesButton = () => '';
    w.linkReplySources = () => {};
    w.updateChatTitleDisplay = () => {};
    w.extractMemorySuggestions = text => ({text});
    const run = path => vm.runInContext(source(path), dom.getInternalVMContext());
    run('AI/js/utils.js');
    run('AI/js/safe-markdown.js');
    run('AI/js/thought.js');
    run('AI/js/content-features.js');
    run('AI/js/render.js');
    run('AI/js/streaming.js');
    run('AI/js/fact-check.js');
    return {dom, w, run};
}

const samples = [
    'Normal text & punctuation\nSecond line\n\n**literal bold** and [safe](https://example.invalid/)',
    '<img src=x onerror="alert(1)"><script>alert(2)</script><svg onload="alert(3)"></svg>',
    '[bad](javascript:alert(1)) [bad](data:text/html,evil) [bad](vbscript:evil)',
    '<a href="java&#x73;cript:alert(1)">bad</a><iframe srcdoc="<script>alert(1)</script>"></iframe>',
    '</span></div><style>body{display:none}</style><input name=DOMPurify>',
    'Line one\n$$<img src=x onerror="alert(1)">$$\nLine three',
];

function assertPlain(host, text) {
    assert.equal(host.textContent, text);
    assert.equal(host.querySelector('script, img, svg, iframe, a, style, input'), null);
    const plain = host.querySelector('.safe-markdown-plain');
    assert.ok(plain);
    assert.equal(plain.style.whiteSpace, 'pre-wrap');
    assert.equal(plain.style.overflowWrap, 'anywhere');
    for (const element of host.querySelectorAll('*')) {
        for (const attribute of element.attributes) assert.ok(!attribute.name.startsWith('on'));
    }
}

test('full render encodes user and assistant Markdown without losing newlines', () => {
    const f = fixture();
    try {
        for (const text of samples) {
            f.w.chatHistory = [[text, text, null]];
            f.w.render();
            assertPlain(f.w.els.chatMsgs.querySelector('.user-msg-bubble .prose-target'), text);
            assertPlain(f.w.els.chatMsgs.querySelector('.main-response-content'), text);
            assert.equal(f.w.chatHistory[0][1], text);
        }
    } finally { f.dom.window.close(); }
});

test('partial, complete and empty streams use the same safe DOM boundary', () => {
    const f = fixture();
    try {
        f.w.chatHistory = [['Fixture question', null, null]];
        f.w.isGenerating = true; f.w.render();
        for (const text of samples) {
            for (const end of [Math.floor(text.length / 2), text.length]) {
                const partial = text.slice(0, end);
                f.w.updateAssistantDisplay(partial);
                assertPlain(f.w.els.chatMsgs.querySelector('.main-response-content'), partial.trim());
            }
            f.w.updateAssistantDisplay(text, true);
            assertPlain(f.w.els.chatMsgs.querySelector('.main-response-content'), text);
        }
        f.w.updateAssistantDisplay('', true);
        assert.equal(f.w.els.chatMsgs.querySelector('.main-response-content').textContent, '');
    } finally { f.dom.window.close(); }
});

test('fact-check highlights and panels cannot activate hostile claim HTML or source protocols', async () => {
    const f = fixture();
    try {
        for (const text of samples) {
            f.w.chatHistory = [['Fixture question', text, null]];
            f.w.render();
            f.w.getOpenAIClient = async () => 'https://inference.invalid';
            f.w.fetch = async url => {
                assert.equal(url, 'https://inference.invalid/api/fact-check');
                return {ok:true, json:async () => ({claims:[{claim:text, explanation:text,
                    verdict:'supported', citations:[1, 2, 3]}], sources:[
                    {idx:1, url:'https://example.invalid/', title:'Fixture source'},
                    {idx:2, url:'javascript:alert(1)', title:'Unsafe'},
                    {idx:3, url:'data:text/html,evil', title:'Unsafe'},
                ]})};
            };
            await f.w.factCheckReply(0);
            const content = f.w.els.chatMsgs.querySelector('.main-response-content');
            assertPlain(content, text);
            assert.ok(content.querySelector('mark.fact-check-supported'), 'safe text remains highlightable');
            const panel = f.w.els.chatMsgs.querySelector('.fact-check-results');
            assert.equal(panel.querySelector('script, img, svg, iframe, style, input'), null);
            assert.equal(panel.querySelector('.fact-check-claim p').textContent, text);
            assert.equal(panel.querySelectorAll('a').length, 1);
            assert.equal(panel.querySelector('a').protocol, 'https:');
            assert.equal(f.w.chatHistory[0][1], text);
        }
    } finally { f.dom.window.close(); }
});

test('Canvas Markdown preview and Word transfer use encoded fallback, not raw HTML', () => {
    const f = fixture();
    try {
        f.w.document.body.insertAdjacentHTML('beforeend', '<iframe id="canvas-preview" sandbox="allow-scripts"></iframe>');
        f.run('AI/js/canvas.js');
        f.w.open = () => {};
        f.w.currentCanvasLang = 'markdown';
        for (const text of samples) {
            f.w.currentCanvasCode = text;
            f.w.updateCanvasPreview();
            const preview = new JSDOM(f.w.document.getElementById('canvas-preview').srcdoc);
            try {
                const body = preview.window.document.body;
                assert.equal(body.querySelector('script, img, svg, iframe, a, input'), null);
                const holder = preview.window.document.createElement('div');
                holder.append(body.querySelector('.safe-markdown-plain').cloneNode(true));
                assertPlain(holder, text);
            }
            finally { preview.window.close(); }
            f.w.exportToWord();
            const holder = f.w.document.createElement('div');
            holder.innerHTML = f.w.sessionStorage.getItem('okemo_word_temp_transfer');
            assertPlain(holder, text);
        }
    } finally { f.dom.window.close(); }
});

test('missing, unsupported, clobbered or failing sanitizer always fails closed', () => {
    for (const mode of ['missing', 'unsupported', 'clobbered', 'throw', 'nonstring']) {
        const f = fixture();
        try {
            if (mode === 'clobbered') f.w.document.body.insertAdjacentHTML('beforeend', '<form id="DOMPurify"></form>');
            else if (mode !== 'missing') f.w.DOMPurify = {version:'fixture-only', isSupported:mode !== 'unsupported',
                sanitize() { if (mode === 'throw') throw new Error('Failure'); return null; }};
            f.w.marked = {parse:() => '<img src=x onerror="alert(1)">'};
            f.run('AI/js/safe-markdown.js');
            const holder = f.w.document.createElement('div');
            holder.innerHTML = f.w.safeMarkdown(samples[1]);
            assertPlain(holder, samples[1]);
        } finally { f.dom.window.close(); }
    }
});

test('provisioned sanitizer contract runs after parsing and is captured before content', () => {
    const f = fixture();
    try {
        // Contract double only, NOT a sanitizer or a DOMPurify security test.
        const calls = [];
        f.w.marked = {parse:text => { calls.push(['parse', text]); return '<p>parsed</p>'; }};
        f.w.DOMPurify = {version:'fixture-only', isSupported:true, sanitize:(html, options) => {
            calls.push(['sanitize', html, options]); return '<p><strong>Trusted result</strong></p>';
        }};
        f.run('AI/js/safe-markdown.js');
        f.w.DOMPurify = {sanitize:() => { throw new Error('Must not use later replacement'); }};
        const holder = f.w.document.createElement('div');
        holder.innerHTML = f.w.safeMarkdown('normal');
        assert.equal(holder.querySelector('strong').textContent, 'Trusted result');
        assert.equal(calls[0][0], 'parse'); assert.equal(calls[1][0], 'sanitize');
        assert.equal(calls[1][1], '<p>parsed</p>');
        assert.equal(calls[1][2].USE_PROFILES.html, true);
    } finally { f.dom.window.close(); }
});

test('thought renderer retains raw HTML escaping and HTTP-only links', () => {
    const f = fixture();
    try {
        let parsed;
        // Controlled parser output tests the existing reasoning-only restrictions.
        f.w.marked = {parse:text => { parsed = text; return text +
            '<a href="javascript:alert(1)">bad</a><a href="https://example.invalid/">safe</a><img src=x alt="image">'; }};
        const holder = f.w.document.createElement('div');
        holder.innerHTML = f.w.renderThought('<svg onload="alert(1)"> & normal');
        assert.ok(parsed.includes('&lt;svg'));
        assert.equal(holder.querySelector('svg, img'), null);
        assert.equal(holder.querySelector('a').hasAttribute('href'), false);
        assert.equal(holder.querySelectorAll('a')[1].rel, 'noopener noreferrer');
    } finally { f.dom.window.close(); }
});

test('chat loads common helper before all consumers; only thought keeps direct parsing', () => {
    const html = source('AI/chat.html');
    const helper = html.indexOf('js/safe-markdown.js?v=20261214-markdown-security-197');
    assert.ok(helper > 0);
    for (const name of ['render', 'streaming', 'fact-check', 'canvas', 'content-features']) {
        assert.ok(html.indexOf(`js/${name}.js`) > helper);
        assert.match(html, new RegExp(`js/${name}\\.js\\?v=[^" ]*markdown-security-197`));
        assert.ok(!source(`AI/js/${name}.js`).includes('marked.parse('));
    }
});
