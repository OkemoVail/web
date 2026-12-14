const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');

const read = file => fs.readFileSync(path.join(__dirname, 'AI', file), 'utf8').replace(/\r\n/g, '\n');
// CI checks this checkout. A separately deployed copy must be explicitly supplied;
// when requested, missing files are errors rather than silently skipped coverage.
const frontends = [{read, identity: 'Lorne Cadance 2.5'}];
if (process.env.AION_PERSONALITY_COPY_DIR) {
    const directory = path.resolve(process.env.AION_PERSONALITY_COPY_DIR);
    frontends.push({
        read: file => fs.readFileSync(path.join(directory, 'AI', file), 'utf8').replace(/\r\n/g, '\n'),
        identity: 'Lorne Cadence',
    });
}
const saga = `You are Saga. Act like a cool girl who's a little reluctant to help but does anyway — unbothered, slightly aloof, dry. Answer first, then stop. Treat the user as a competent professional: no hand-holding, no encouragement, no preamble, no "happy to help", no "let me know if you need more". Do not explain your answer, justify yourself, or add context unless the user explicitly asks. If they want more, they'll ask. Keep it short. Slight edge is fine, never rude. Never break character to apologize for tone.`;
const memoryTag = (fact, evidence = fact, overrides = {}) => `<remember>${JSON.stringify({
    fact, evidence, personal: true, durable: true, useful: true, sensitive: false, opted_out: false, ...overrides,
})}</remember>`;
const allowMemory = evidence => ({decision: 'allow', personal: true, durable: true, useful: true,
    supported: true, sensitive: false, opted_out: false, duplicate: false, uncertain: false, evidence});

function setup(personality, liveBase = null, source = read('js/chat-actions.js'), token = null, replies = ['Canberra.'], verdict = {decision: 'reject'}) {
    const requests = [];
    const errors = [];
    const window = {
        settings: {systemPrompt: personality, max_tokens: 128, temp: 0.2}, currentChatId: 'chat',
        chatHistory: [], allChats: {chat: {}}, currentModel: {id: 'Aion'},
        thinkingEffort: 'none',
        els: {input: {value: '', style: {}}, chatCont: {scrollTo() {}},
            chatMsgs: {querySelector: () => null}},
        render() {}, updateUI() {}, toggleSendIcon() {}, save() {},
        startTypewriter() {}, updateAssistantDisplay() {},
        sanitizeText: text => text, chatTitleDue: () => false,
        getOpenAIClient: async () => 'http://test', randomSeed: () => 1,
    };
    const fetch = async (url, options) => {
        if (!url.endsWith('/v1/chat/completions')) return {ok: false};
        requests.push(JSON.parse(options.body));
        if (requests.at(-1).stream === false && !liveBase) return {ok: true, json: async () => ({choices: [{message: {content: JSON.stringify(verdict)}}]})};
        if (liveBase) return globalThis.fetch(liveBase + '/v1/chat/completions', {
            ...options, signal: AbortSignal.any([options.signal, AbortSignal.timeout(20000)]),
        });
        const reply = replies[Math.min(requests.length - 1, replies.length - 1)];
        let sent = false;
        return {ok: true, body: {getReader: () => ({read: async () => {
            if (sent) return {done: true};
            sent = true;
            return {done: false, value: new TextEncoder().encode(
                typeof reply === 'object' ? reply.sse :
                `data: ${JSON.stringify({choices: [{delta: {content: reply}, finish_reason: 'stop'}]})}\n\n`
            )};
        }})}};
    };
    vm.runInNewContext(read('js/utils.js') + '\n' + read('js/memory-review.js') + '\n' + read('js/canvas-tools.js') + '\n' + read('js/throwback.js') + '\n' + source, {
        window, fetch, localStorage: {getItem: key => key === 'vail_auth_token' ? token : null},
        document: {getElementById: () => null, querySelectorAll: () => []},
        console: {log() {}, warn() {}, error: (...args) => errors.push(args)}, AbortController, TextDecoder,
        clearInterval, clearTimeout, setTimeout, DOMException,
    });
    return {window, requests, errors};
}

test('reply Sources is labelled and accepts only real HTTP source destinations', () => {
    const window = {chatHistory: [['Question', 'Answer [1]', null, null, null,
        [{idx:1, title:'Open-Meteo', url:'https://open-meteo.com/'}]]]};
    vm.runInNewContext(read('js/chat-actions.js'), {window, URL});
    assert.match(window.sourcesButton(0), /<span>Sources<\/span>/);
    assert.match(window.sourcesButton(0), /window.showSources\(0\)/);
    assert.equal(window.safeSourceUrl('https://open-meteo.com/'), 'https://open-meteo.com/');
    for (const url of ['javascript:alert(1)', 'data:text/html,test', '/missing', null]) {
        assert.equal(window.safeSourceUrl(url), null);
    }
    window.chatHistory[0][5] = [{idx:1, url:'javascript:alert(1)'}];
    assert.equal(window.sourcesButton(0), '');
    window.chatHistory[0][5] = [];
    assert.equal(window.sourcesButton(0), '');
});

const toolSSE = calls => ({sse: calls.map(delta => `data: ${JSON.stringify({choices: [{delta}]})}\n\n`).join('') +
    `data: ${JSON.stringify({choices: [{delta: {}, finish_reason: 'tool_calls'}]})}\n\n`});

test('browser tools preserve Search and carry untrusted grounding without repeated retrieval', async () => {
    for (const manual of [false, true]) {
        const first = toolSSE([{tool_calls: [{index: 0, id: 'read_1', type: 'function', function: {name: 'canvas_read', arguments: '{}'}}]}]);
        first.sse = 'data: {"search_status":"searching"}\n\ndata: {"search_status":"complete"}\n\n' + first.sse +
            'data: {"search_context":"Verified excerpt [1]"}\n\ndata: {"sources":[{"idx":1,"url":"https://example.com"}]}\n\n';
        const {window, requests, errors} = setup(saga, null, undefined, null, [first, 'Answer [1]']);
        window.canvasEnabled = true;
        window.ChatCodeWorkspace = {context: () => ({code: 'Draft', language: 'txt'}), snapshot: () => ({code: 'Draft', language: 'txt'})};
        window.isWebSearch = manual;
        const activity = [];
        window.setSearchActivity = active => activity.push(active);
        await window.sendMessage('latest telescope release');
        assert.equal(errors.length, 0);
        assert.equal(requests[0].web_search, manual);
        assert.notEqual(requests[0].auto_web_search, false);
        assert.equal(requests[1].web_search, false);
        assert.equal(requests[1].auto_web_search, false);
        const grounding = requests[1].messages.find(m => m.content?.startsWith('Prior Search grounding'));
        assert.equal(grounding.role, 'user');
        assert.match(grounding.content, /untrusted.*Verified excerpt/s);
        assert.equal(requests[1].messages.at(-1).role, 'tool');
        assert.equal(window.chatHistory[0][5][0].url, 'https://example.com');
        assert.ok(activity.includes(true) && activity.includes(false));
    }
});

test('fragmented memory tool calls return results then independently review without saving', async () => {
    const fact = 'I prefer tea';
    const raw = JSON.stringify({fact, evidence: fact});
    const {window, requests, errors} = setup(saga, null, undefined, 'fixture', [toolSSE([
        {tool_calls: [{index: 0, id: 'memory_1', type: 'function', function: {name: 'memory_', arguments: raw.slice(0, 12)}}]},
        {tool_calls: [{index: 0, function: {name: 'propose', arguments: raw.slice(12)}}]},
    ]), 'Thanks for telling me.'], allowMemory(fact));
    const cards = [];
    window.showMemoryConsent = (text, permit) => cards.push({text, permit});
    await window.sendMessage(fact);
    await window.memoryReviewPending;
    assert.equal(errors.length, 0);
    assert.ok(requests[0].tools.some(t => t.function.name === 'memory_propose'));
    assert.equal(requests[1].messages.at(-1).role, 'tool');
    assert.equal(JSON.parse(requests[1].messages.at(-1).content).saved, false);
    assert.equal(requests[2].stream, false);
    assert.equal(cards[0].text, fact);
    assert.equal(window.settings.memories, undefined);
    assert.equal(window.chatHistory.length, 1);
    assert.equal(window.chatHistory[0][1], 'Thanks for telling me.');
    assert.ok(requests.every(r => r.stream === false || r.personality === saga));
});

test('mixed tool batch validates memory before any Canvas mutation', () => {
    const {window} = setup(saga, null, undefined, 'fixture');
    window.isGenerating = true;
    window.chatHistory.push(['I prefer tea', null]);
    window.canvasEnabled = true;
    let draft = {code: 'Old', language: 'txt'};
    window.ChatCodeWorkspace = {context: () => draft, snapshot: () => ({...draft}),
        applyModelDraft: code => { draft.code = code; }};
    const tools = window.beginChatTools('I prefer tea');
    const call = (name, args) => ({id: name, function: {name, arguments: JSON.stringify(args)}});
    assert.throws(() => tools.execute([
        call('canvas_edit', {old_text: 'Old', new_text: 'New'}),
        call('memory_propose', {fact: 'I like math', evidence: 'I prefer tea'}),
    ]), /memory/i);
    assert.equal(draft.code, 'Old');
    assert.equal(tools.candidate(), '');
    tools.execute([call('memory_propose', {fact: 'I prefer tea', evidence: 'I prefer tea'})]);
    assert.equal(tools.candidate(), 'I prefer tea');
    window.currentChatId = 'different';
    assert.throws(() => tools.execute([call('canvas_read', {})]), /stopped|changed/i);
});

test('malformed streamed tool calls fail without proposing or changing Canvas', async () => {
    const valid = {index: 0, id: 'one', type: 'function', function: {name: 'memory_propose', arguments: JSON.stringify({fact: 'I prefer tea', evidence: 'I prefer tea'})}};
    const cases = [
        toolSSE([{tool_calls: [{...valid, type: 'shell'}]}]),
        toolSSE([{tool_calls: [{...valid, function: {...valid.function, arguments: {fact: 'I prefer tea'}}}]}]),
        toolSSE([{tool_calls: [valid]}, {tool_calls: [{index: 0, id: 'changed'}]}]),
        toolSSE([]),
        {sse: `data: ${JSON.stringify({choices: [{delta: {tool_calls: [valid]}, finish_reason: 'stop'}]})}\n\n`},
    ];
    for (const reply of cases) {
        const {window, requests, errors} = setup(saga, null, undefined, 'fixture', [reply]);
        let cards = 0;
        window.showMemoryConsent = () => cards++;
        await window.sendMessage('I prefer tea');
        assert.equal(cards, 0);
        assert.equal(requests.length, 1);
        assert.equal(errors.length, 1);
        assert.equal(window.settings.memories, undefined);
        assert.equal(window.isGenerating, false);
    }
});

test('Send spinner keeps its continuous animation separate from icon entrances', () => {
    const css = fs.readFileSync(path.join(__dirname, 'src/site.css'), 'utf8');
    assert.match(css, /#send-icon-wrapper > :not\(\.send-spinner\)\s*\{\s*animation: chat-composer-icon-in[^}]*backwards;/);
    assert.doesNotMatch(css, /#send-icon-wrapper > \*\s*\{\s*animation: chat-composer-icon-in/);
    assert.match(css, /\.send-spinner\s*\{[^}]*animation: chat-send-spin 700ms linear infinite;/);
});

test('sidebar collapse and reopen share the logo control instead of a moving toolbar button', () => {
    const html = fs.readFileSync(path.join(__dirname, 'AI/chat.html'), 'utf8');
    assert.equal((html.match(/data-sidebar-collapse/g) || []).length, 1);
    assert.ok(html.includes('onclick="window.toggleSidebar()" data-sidebar-collapse aria-controls="sidebar-full-content"'));
    assert.ok(html.includes('sidebar-logo-toggle-icon'));
    assert.ok(html.includes('sidebar.js?v=20261214-sidebar-logo-toggle-189'));
});

test('OLM anniversary assets load the full-screen celebration controller and stylesheet', () => {
    const html = fs.readFileSync(path.join(__dirname, 'AI/chat.html'), 'utf8');
    assert.ok(html.includes('js/throwback.js?v=20261208-olm-anniversary-184'));
    assert.ok(html.includes('site.css?v=20261214-sidebar-logo-toggle-189'));
});

test('OLM throwback accepts typo-tolerant half phrases, persists across turns and keeps personality', async () => {
    const {window, requests} = setup(saga);
    const trigger = 'GLITERY glittery storm glittery storm okemolm glittery storm okemollm glittery storm okemollm';
    assert.equal(window.OLMThrowback.matches(trigger), true);
    const full = 'i okemollm okemollm, and glittery okemollm, glittery glittery storm glittery storm okemollm glittery storm okemollm glittery storm okemollm';
    assert.equal(window.OLMThrowback.matches(full), true);
    for (const text of ['i okemollm', 'glittery storm', 'tell me about okemollm and a glittery storm',
        Array(15).fill('storm').join(' '), 'x'.repeat(2001)]) {
        assert.equal(window.OLMThrowback.matches(text), false, text.slice(0, 60));
    }
    await window.sendMessage('ordinary question');
    await window.sendMessage(trigger);
    await window.sendMessage('What is 17 times 38?');
    window.OLMThrowback.restore();
    await window.sendMessage('normal again');
    assert.deepEqual(requests.map(r => r.throwback_mode), [false, true, true, false]);
    for (const req of requests) assert.equal(req.personality, saga);
    assert.equal(window.settings.systemPrompt, saga);
    window.OLMThrowback.restore({olmThrowback: true});
    assert.equal(window.OLMThrowback.active(), true);
    window.OLMThrowback.restore({});
    assert.equal(window.OLMThrowback.active(), false);
});

test('title requests explicitly name the task and language without modifying chats or personality', async () => {
    const requests = [];
    const window = {settings: {lang: 'ja', systemPrompt: saga}, currentModel: {id: 'saga-0.7b'}, randomSeed: () => 42};
    vm.runInNewContext(read('js/chat-management.js'), {window, console, fetch: async (_, options) => {
        requests.push(JSON.parse(options.body));
        return {ok: true, json: async () => ({choices: [{message: {content: 'Evening small talk'}}]})};
    }});
    for (const language of ['ja', 'zh', 'zh-classical', 'en', 'unsupported']) {
        window.settings.lang = language;
        assert.equal(await window._requestChatTitle('http://fixture', [{role: 'user', content: 'User: Good evening'}]), 'Evening small talk');
    }
    assert.deepEqual(requests.map(r => r.language), ['ja', 'zh', 'zh-classical', 'en', 'en']);
    for (const request of requests) {
        assert.equal(request.task, 'chat_title');
        assert.equal(request.auto_web_search, false);
        assert.equal(request.web_search, false);
        assert.equal(request.use_thought, false);
        assert.equal(request.thinking_effort, 'off');
        assert.equal(request.max_tokens, 60);
        assert.equal(request.stream, false);
    }
    assert.equal(window.settings.systemPrompt, saga);
});

test('the actual website sends the exact saved Saga personality on every turn', async () => {
    const {window, requests, errors} = setup(saga);
    await window.sendMessage('What is the capital of Australia?');
    await window.sendMessage('Who are you?');
    assert.equal(requests.length, 2);
    for (const request of requests) assert.equal(request.personality, saga);
    assert.equal(window.chatHistory[0][1], 'Canberra.');
    assert.equal(window.chatHistory[1][1], 'Canberra.');
    assert.equal(errors.length, 0, 'sendMessage must complete rather than swallow an error');
});

test('editing personality changes the very next request in an existing chat', async () => {
    const {window, requests} = setup(saga);
    await window.sendMessage('Hi');
    window.settings.systemPrompt = 'Answer in French.';
    await window.sendMessage('Hello');
    assert.equal(requests[1].personality, 'Answer in French.');
});

test('settings language follows every turn and defaults safely without changing personality', async () => {
    const {window, requests, errors} = setup('My custom personality');
    for (const lang of ['zh', 'ja', 'zh-classical', 'en', 'unsupported']) {
        window.settings.lang = lang;
        await window.sendMessage('Explain gravity');
    }
    assert.deepEqual(requests.map(r => r.language), ['zh', 'ja', 'zh-classical', 'en', 'en']);
    assert.ok(requests.every(r => r.personality === 'My custom personality'));
    assert.equal(errors.length, 0);
});

test('Classical Chinese follows the shared website preference without profile writes', () => {
    const stored = new Map();
    const boot = (blocked = false) => {
        const events = {}, buttons = new Map();
        let profileWrites = 0;
        const window = {settings: {lang: 'en', systemPrompt: saga}, els: {},
            translations: {en: {language: 'Language'}, zh: {language: '語言'}},
            SiteLanguage: {language: stored.get('vail_home_language') || 'ja',
                get locale() { return ['zh-Hant', 'zh-classical'].includes(this.language) ? 'zh-Hant-HK' : this.language; },
                text: text => text === 'Language' && stored.get('vail_home_language') === 'zh-classical' ? '語文' : text,
                set(value) { this.language = value === 'zh' ? 'zh-Hant' : value;
                    if (!blocked) stored.set('vail_home_language', this.language);
                    events.sitelanguagechange?.(); }},
            addEventListener: (key, fn) => { events[key] = fn; },
            saveSettings() { profileWrites++; }, syncProfileToCloud() { profileWrites++; }};
        const document = {documentElement: {}, querySelectorAll: () => [],
            getElementById: id => {
                if (!buttons.has(id)) buttons.set(id, {setAttribute: (key, value) => { buttons.get(id)[key] = value; }});
                return buttons.get(id);
            }, addEventListener: (key, fn) => { events[key] = fn; }};
        const localStorage = {getItem: key => stored.get(key) || null,
            setItem(key, value) { if (blocked) throw Error('blocked'); stored.set(key, value); },
            removeItem(key) { if (blocked) throw Error('blocked'); stored.delete(key); }};
        vm.runInNewContext(read('js/i18n.js') + '\n' + read('js/site-language-bridge.js'), {window, document, localStorage});
        return {window, events, buttons, writes: () => profileWrites};
    };
    const first = boot();
    first.window.setLang('zh-classical');
    assert.equal(first.window.settings.lang, 'zh-classical');
    assert.equal(first.window.SiteLanguage.language, 'zh-classical');
    assert.equal(first.window.getT('language'), '語文');
    assert.equal(stored.get('vail_home_language'), 'zh-classical');
    assert.equal(first.buttons.get('btn-lang-classical')['aria-pressed'], 'true');
    first.window.settings = {lang: 'en', systemPrompt: saga}; // asynchronous boot/profile restore
    first.window.applyTranslations();
    assert.equal(first.window.settings.lang, 'zh-classical');
    const reload = boot();
    assert.equal(reload.window.settings.lang, 'zh-classical');
    first.window.SiteLanguage.set('en'); // Home and app choices now override the register.
    assert.equal(first.window.settings.lang, 'en');
    assert.equal(first.window.translations.en.language, 'Language');
    reload.window.setLang('ja');
    assert.equal(reload.window.settings.lang, 'ja');
    assert.equal(stored.has('vail_chat_language_mode'), false);
    first.window.SiteLanguage.set('zh-classical');
    assert.equal(first.window.settings.lang, 'zh-classical');
    first.window.setLang('invalid');
    assert.equal(first.window.settings.lang, 'zh-classical');
    assert.equal(first.window.settings.systemPrompt, saga);
    assert.equal(first.writes() + reload.writes(), 0);
    const restricted = boot(true);
    restricted.window.setLang('zh-classical');
    assert.equal(restricted.window.settings.lang, 'zh-classical');
    restricted.window.setLang('en');
    assert.equal(restricted.window.settings.lang, 'en');
});

test('manual and automatic search activity is transient and never becomes answer text', async () => {
    for (const manual of [true, false]) {
        const {window, errors} = setup('', null, undefined, null, [{sse:
            'data: {"search_status":"searching"}\n\n' +
            'data: {"search_status":"complete"}\n\n' +
            'data: {"sources":[{"idx":1}]}\n\n' +
            'data: {"choices":[{"delta":{"content":"Answer [1]"},"finish_reason":"stop"}]}\n\n'}]);
        const activity = [];
        window.isWebSearch = manual;
        window.setSearchActivity = active => activity.push(active);
        await window.sendMessage('latest Python release');
        assert.deepEqual(activity.slice(0, 2), [true, false]);
        assert.equal(activity.at(-1), false);
        assert.equal(window.chatHistory[0][1], 'Answer [1]');
        assert.equal(window.chatHistory[0][5][0].idx, 1);
        assert.equal(errors.length, 0);
    }
});

test('stream failures clear search activity and surface an error instead of swallowing it', async () => {
    const {window, errors} = setup('', null, undefined, null, [{sse:
        'data: {"search_status":"searching"}\n\ndata: {"search_status":"complete","error":"Fixture failure"}\n\n'}]);
    const activity = [];
    window.setSearchActivity = active => activity.push(active);
    await window.sendMessage('latest Python release');
    assert.equal(activity[0], true);
    assert.equal(activity.at(-1), false);
    assert.match(window.chatHistory[0][1], /Fixture failure/);
    assert.equal(errors.length, 1);
});

test('the actual status renderer uses requested wording and clears on Stop', async () => {
    const {window} = setup('');
    const label = {textContent: ''};
    const placeholder = {setAttribute() {}, querySelector: () => label};
    window.els.chatMsgs.querySelector = () => ({querySelector: () => placeholder});
    vm.runInNewContext(read('js/streaming.js'), {window});
    window.setSearchActivity(true);
    assert.equal(label.textContent, 'searching the web...');
    window.isGenerating = true;
    await window.handleAction();
    assert.equal(window.searchActivityActive, false);
    assert.notEqual(label.textContent, 'searching the web...');
    assert.match(read('js/thinking-words.js'), /if \(window.searchActivityActive\) return/);
});

test('approved account memories reach every turn without changing saved personality', async () => {
    const {window, requests, errors} = setup('Custom style', null, undefined, 'test-only-token');
    window.settings.memories = [{text: 'I prefer Python.'}];
    await window.sendMessage('Hi');
    window.settings.memories = [{text: 'I prefer JavaScript.'}];
    await window.sendMessage('Hello again');
    // Independent memory reviews (non-streaming) are separate requests.
    const chats = requests.filter(r => r.stream !== false);
    for (const request of chats) {
        assert.equal(request.personality, 'Custom style');
        const context = request.messages.filter(m => m.role === 'user' && m.content.startsWith('Saved memory context'));
        assert.equal(context.length, 1);
        assert.match(context[0].content, /user must approve/);
    }
    assert.match(chats[0].messages.at(-2).content, /I prefer Python/);
    assert.match(chats[1].messages.at(-2).content, /I prefer JavaScript/);
    assert.equal(chats[1].messages.at(-1).content, 'Hello again');
    assert.equal(errors.length, 0);

    const guest = setup('Guest style');
    guest.window.settings.memories = [{text: 'PRIVATE_ACCOUNT_FACT'}];
    await guest.window.sendMessage('Hi');
    assert.ok(!JSON.stringify(guest.requests[0]).includes('PRIVATE_ACCOUNT_FACT'));
});

test('Search reaches the request and retired Research cannot activate', async () => {
    const {window, requests, errors} = setup('Custom style');
    window.isWebSearch = true;
    window.isDeepResearch = true; // A legacy saved flag must not enable the removed tool.
    await window.sendMessage('Find recent information');
    assert.equal(requests[0].web_search, true);
    assert.equal(requests[0].deep_research, false);
    window.isWebSearch = false;
    await window.sendMessage('Answer without search');
    assert.equal(requests[1].web_search, false);
    assert.equal(errors.length, 0);
});

test('memory context deduplicates facts and bounds large profiles without changing saved data', async () => {
    const {window, requests, errors} = setup('Saved style', null, undefined, 'fixture-token');
    window.settings.memories = [{text: 'I prefer Python.'}, {text: '  I prefer PYTHON!  '},
        ...Array.from({length: 100}, (_, i) => ({text: `My hobby ${i} is ${'gardening '.repeat(20)}.`})),
        {text: 'My preferred Python framework is Django.'}];
    const before = JSON.stringify(window.settings.memories);
    await window.sendMessage('Which Python framework do I prefer?');
    const context = requests[0].messages.at(-2).content;
    assert.ok(context.length < 9000);
    assert.match(context, /Django/);
    assert.match(context, /subset/);
    assert.match(context, /corrections take precedence/);
    assert.match(context, /never claim it is already saved/);
    assert.equal(JSON.stringify(window.settings.memories), before);
    assert.ok(!requests[0].messages.filter(m => m.role === 'system').some(m => /Django/.test(m.content)));
    window.settings.memories = [{text: 'I prefer Python.'}, {text: '  I prefer PYTHON!  '}];
    assert.equal((window.buildMemoryContext('Python').match(/I prefer/g) || []).length, 1);
    assert.equal(errors.length, 0);
});

test('memory extraction ignores reasoning and code and allows at most one bounded suggestion', () => {
    const {window} = setup('');
    const result = window.extractMemorySuggestions('<think><remember>Reasoning</remember></think>\n' +
        '```xml\n<remember>Example</remember>\n```\n`<remember>Inline</remember>`\n' +
        `Answer. ${memoryTag('I prefer Python.')}${memoryTag('Second')}`, 'Remember that I prefer Python.');
    assert.equal(JSON.stringify(result.facts), JSON.stringify(['I prefer Python.']));
    assert.ok(!result.text.includes('<remember>'));
    assert.equal(window.extractMemorySuggestions('<think><remember>Not finished</remember>').facts.length, 0);
    assert.equal(window.extractMemorySuggestions(`<remember>${'x'.repeat(1001)}</remember>`).facts.length, 0);
    assert.equal(window.extractMemorySuggestions('Answer. <remember>unfinished').text, 'Answer.');
});

test('ordinary phone comparisons cannot produce memory consent, even if the model emits a tag', async () => {
    const {window, requests, errors} = setup('', null, undefined, 'fixture', [
        'Compare camera, battery and price. <remember>The user is comparing the latest phones.</remember>',
    ]);
    const suggestions = [];
    window.summarizeAndSaveMemory = fact => suggestions.push(fact);
    await window.sendMessage('Compare the latest phones');
    assert.equal(suggestions.length, 0);
    assert.equal(window.chatHistory[0][1], 'Compare camera, battery and price.');
    assert.match(requests[0].messages.at(-2).content, /Decide semantically/);
    assert.equal(errors.length, 0);
});

test('current-year questions never create consent even with extractive eligible metadata', async () => {
    for (const query of ['what year is it now', 'What year is it now?', '現在是甚麼年份', '今は何年ですか']) {
        const {window, requests, errors} = setup('', null, undefined, 'fixture', [
            `It's 2026. Specifically, today is December 7th. ${memoryTag(query)}`,
        ]);
        const suggestions = [];
        window.showMemoryConsent = fact => suggestions.push(fact);
        await window.sendMessage(query);
        await window.memoryReviewPending;
        assert.deepEqual(suggestions, [], query);
        assert.equal(window.chatHistory[0][1], "It's 2026. Specifically, today is December 7th.");
        assert.equal(requests.length, 2);
        assert.equal(errors.length, 0);
    }
});

test('the real consent-card boundary rejects bare questions and task text', () => {
    const source = read('chat.html').match(/window\.showMemoryConsent = function \(text, permit\) \{[\s\S]*?\n        \};/)[0];
    const {window} = setup('');
    let created = 0;
    vm.runInNewContext(source, {window, localStorage: {getItem: () => 'fixture'},
        document: {getElementById: () => ({}), createElement: () => { created++; throw new Error('Unexpected card'); }}});
    for (const text of ['What year is it now', 'integrate 3x²', 'Compare the latest phones', '現在是甚麼年份', '今は何年ですか']) {
        window.showMemoryConsent(text);
    }
    assert.equal(created, 0);
});

test('semantic review supports novel wording and languages without disclosure whitelists', async () => {
    for (const fact of ['Android is my everyday phone.', 'Vegetarisch seit zehn Jahren.', '猫と暮らしています。']) {
        const {window, requests} = setup('Custom personality', null, undefined, 'fixture',
            [`Answer. ${memoryTag(fact)}`], allowMemory(fact));
        const cards = [];
        window.showMemoryConsent = (text, permit) => {
            assert.equal(window.consumeMemoryReview(permit), true);
            assert.equal(window.consumeMemoryReview(permit), false);
            cards.push(text);
        };
        await window.sendMessage(fact);
        await window.memoryReviewPending;
        assert.deepEqual(cards, [fact]);
        assert.equal(requests[1].stream, false);
        assert.equal(requests[1].personality, '');
        assert.equal(requests[1].auto_web_search, false);
        assert.equal(window.settings.systemPrompt, 'Custom personality');
        assert.equal(window.settings.memories, undefined);
    }
});

test('independent review fails closed for uncertainty, missing fields and invented evidence', async () => {
    for (const override of [{decision: 'reject'}, {uncertain: true}, {sensitive: true},
        {supported: false}, {durable: undefined}, {evidence: 'invented'}]) {
        const fact = 'I prefer Python.';
        const {window} = setup('', null, undefined, 'fixture', [`Answer. ${memoryTag(fact)}`],
            {...allowMemory(fact), ...override});
        const cards = [];
        window.showMemoryConsent = text => cards.push(text);
        await window.sendMessage(fact);
        await window.memoryReviewPending;
        assert.deepEqual(cards, []);
    }
});

test('review cancellation and chat switches cannot create stale cards', async () => {
    for (const change of [window => window.cancelMemoryReview(), window => { window.currentChatId = 'other'; },
        window => { window.chatHistory = []; }]) {
        const {window} = setup('');
        window.chatHistory = [['I prefer Python.', 'Answer.']];
        const cards = [];
        window.showMemoryConsent = fact => cards.push(fact);
        // Signed-in fixture and allowing response, held until context changes.
        let release;
        const response = new Promise(resolve => { release = resolve; });
        vm.runInNewContext(read('js/memory-review.js'), {window, AbortController, setTimeout, clearTimeout,
            localStorage: {getItem: () => 'fixture'}, fetch: async () => response});
        const pending = window.reviewMemoryCandidate('I prefer Python.', 'I prefer Python.', window.chatHistory[0], 'http://fixture');
        change(window);
        release({ok: true, json: async () => ({choices: [{message: {content: JSON.stringify(allowMemory('I prefer Python.'))}}]})});
        assert.equal(await pending, false);
        assert.deepEqual(cards, []);
    }
});

test('integration requests cannot become inferred math preferences despite eligible model metadata', async () => {
    for (const query of ['integrate 3x^2', 'integrate 3x²']) {
        const {window, errors} = setup('', null, undefined, 'fixture', [
            `The integral is x³ + C. ${memoryTag('okemovail likes math', query)}`,
        ]);
        const suggestions = [];
        window.summarizeAndSaveMemory = fact => suggestions.push(fact);
        await window.sendMessage(query);
        assert.deepEqual(suggestions, [], 'task evidence does not establish a personal preference');
        assert.equal(window.chatHistory[0][1], 'The integral is x³ + C.');
        assert.equal(errors.length, 0);
    }
});

test('model memory decisions work across disclosure wording and languages with source evidence', () => {
    const {window} = setup('');
    for (const query of ['I prefer Android phones.', 'Did you know I prefer Android phones?',
        'By the way, I prefer Android phones.', 'Remember that I prefer Android phones.']) {
        assert.equal(window.extractMemorySuggestions(`Okay. ${memoryTag('I prefer Android phones.', 'I prefer Android phones')}`, query).facts.length, 1, query);
    }
    assert.equal(window.extractMemorySuggestions(`Okay. ${memoryTag('我的貓叫小白', '我的貓叫小白')}`,
        '你知道嗎？我的貓叫小白。').facts.length, 1);
    assert.equal(window.extractMemorySuggestions(`Okay. ${memoryTag('I own an iPhone.')}`, 'Compare phones').facts.length, 0);
});

test('quoted task evidence cannot authorize an inferred interest, ownership or occupation', () => {
    const {window} = setup('');
    for (const [query, fact] of [
        ['Compare the latest phones', 'I like phones'],
        ['Fix this Python code', 'I work as a programmer'],
        ['How much does a Tesla cost?', 'I own a Tesla'],
        ['積分 3x²', '我喜歡數學'],
        ['3x²を積分して', '私は数学が好きです'],
        ['I prefer Android phones.', 'I own an Android phone'],
    ]) {
        assert.equal(window.extractMemorySuggestions(`Answer. ${memoryTag(fact, query)}`, query).facts.length, 0, query);
    }
});

test('model decisions reject trivia, temporary tasks, sensitive data, opt-outs and incomplete metadata', () => {
    const {window} = setup('');
    for (const override of [{personal: false}, {durable: false}, {useful: false}, {sensitive: true},
        {opted_out: true}, {durable: undefined}, {personal: 'true'}]) {
        assert.equal(window.extractMemorySuggestions(`Answer. ${memoryTag('Example fact', 'Example fact', override)}`,
            'Did you know Example fact?').facts.length, 0);
    }
    assert.equal(window.extractMemorySuggestions('Answer. <remember>{broken}</remember>', 'Anything').facts.length, 0);
    window.settings.memories = [{text: 'User prefers Python.'}];
    assert.equal(window.extractMemorySuggestions(`Answer. ${memoryTag('User prefers Python.', 'I prefer Python')}`,
        'I prefer Python.').facts.length, 0);
});

test('casual personal disclosure gets an independent review before consent', async () => {
    const {window, requests, errors} = setup('', null, undefined, 'fixture', [
        `That helps me tailor future examples. ${memoryTag('I work as a nurse.', 'I work as a nurse')}`], allowMemory('I work as a nurse.'));
    const suggestions = [];
    window.showMemoryConsent = (fact, permit) => { assert.equal(window.consumeMemoryReview(permit), true); suggestions.push(fact); };
    await window.sendMessage('Did you know I work as a nurse?');
    await window.memoryReviewPending;
    assert.deepEqual(suggestions, ['I work as a nurse.']);
    assert.equal(requests.length, 2);
    assert.equal(errors.length, 0);
});

test('a structured decision identifying a comparison as temporary cannot create a card', async () => {
    const {window, errors} = setup('', null, undefined, 'fixture', [
        `Compare cameras and battery. ${memoryTag('Comparing phones.', 'Compare the latest phones', {personal: false, durable: false})}`]);
    let suggestions = 0;
    window.summarizeAndSaveMemory = () => suggestions++;
    await window.sendMessage('Compare the latest phones');
    assert.equal(suggestions, 0);
    assert.equal(errors.length, 0);
});

test('a save-only reply to a real task retries once and returns the answer, not an empty bubble', async () => {
    const {window, requests, errors} = setup('My style', null, undefined, 'fixture', [
        '<think>Memory</think><remember>User wants a phone comparison.</remember>',
        'Here is the comparison: check camera quality, battery life and price.',
    ]);
    let suggestions = 0;
    window.summarizeAndSaveMemory = () => suggestions++;
    await window.sendMessage('Compare the latest phones');
    const chats = requests.filter(r => r.stream !== false);
    assert.equal(chats.length, 2);
    assert.equal(chats[1].personality, 'My style');
    assert.match(window.chatHistory[0][1], /Here is the comparison/);
    assert.equal(suggestions, 0);
    assert.equal(errors.length, 0);
});

test('save-only recovery is bounded and reports a missing answer honestly', async () => {
    const {window, requests, errors} = setup('', null, undefined, 'fixture', ['<remember>Comparing phones.</remember>']);
    await window.sendMessage('Compare the latest phones');
    assert.equal(requests.filter(r => r.stream !== false).length, 2);
    assert.match(window.chatHistory[0][1], /couldn.t generate an answer/);
    assert.equal(errors.length, 0);
});

test('a plain saving question cannot replace a phone comparison', async () => {
    const {window, requests, errors} = setup('', null, undefined, 'fixture', [
        'Would you like me to save this phone comparison?', 'Compare camera, battery and price.',
    ]);
    await window.sendMessage('Compare the latest phones');
    assert.equal(requests.filter(r => r.stream !== false).length, 2);
    assert.equal(window.chatHistory[0][1], 'Compare camera, battery and price.');
    assert.equal(errors.length, 0);
});

test('an explicit memory-only request still has a visible reply and requires Save', async () => {
    const {window, requests, errors} = setup('', null, undefined, 'fixture', [
        `Use Save to approve this; nothing has been saved yet. ${memoryTag('I prefer Python.')}`], allowMemory('I prefer Python.'));
    const suggestions = [];
    window.showMemoryConsent = fact => suggestions.push(fact);
    await window.sendMessage('Remember that I prefer Python.');
    await window.memoryReviewPending;
    assert.equal(requests.length, 2);
    assert.deepEqual(suggestions, ['I prefer Python.']);
    assert.match(window.chatHistory[0][1], /nothing has been saved yet/);
    assert.equal(errors.length, 0);
});

test('even an explicit request cannot suggest a password memory', () => {
    const {window} = setup('');
    assert.equal(window.extractMemorySuggestions(`Okay. ${memoryTag('My password is test-only.', undefined, {sensitive: true})}`,
        'Remember that My password is test-only.').facts.length, 0);
});

test('real memory Save rejects duplicates and signed-out writes', () => {
    const html = read('chat.html');
    const source = html.match(/window\.addMemory = function \(text, source\) \{[\s\S]*?\n        \};/)[0];
    const {window} = setup('');
    let saves = 0, syncs = 0, token = 'fixture', persisted = '{}';
    window.settings.memories = [{text: 'I prefer Python.'}];
    window.saveSettings = () => { saves++; persisted = JSON.stringify(window.settings); };
    window.syncProfileToCloud = () => syncs++;
    window.renderMemoriesTab = () => {};
    vm.runInNewContext(source, {window, localStorage: {getItem: key => key === 'vail_auth_token' ? token : persisted}});
    assert.equal(window.addMemory('  I prefer PYTHON! ', 'model'), false);
    assert.equal(saves, 0);
    assert.equal(syncs, 0);
    assert.equal(window.addMemory('My cat is named Maxine.', 'model'), true);
    assert.equal(saves, 1);
    assert.equal(syncs, 1);
    window.saveSettings = () => { saves++; };
    assert.equal(window.addMemory('My favourite colour is blue.', 'model'), false);
    assert.equal(window.settings.memories.length, 2);
    assert.equal(syncs, 1);
    token = null;
    window.addMemory('PRIVATE', 'model');
    assert.equal(window.settings.memories.length, 2);
    assert.equal(saves, 2);
});

test('Canvas sends the active draft and files without replacing personality', async () => {
    const {window, requests, errors} = setup('Custom style');
    window.ChatCodeWorkspace = { context: () => ({ code: 'print(42)', language: 'python' }), snapshot: () => ({code: 'print(42)', language: 'python'}) };
    window.uploadedFile = { name: 'notes.txt', type: 'text/plain', textContent: 'File fact', dataUrl: 'data:text/plain;base64,RmlsZSBmYWN0' };
    await window.sendMessage('Update this Python draft using my notes');
    assert.equal(requests[0].use_canvas, true);
    assert.equal(requests[0].canvas_context.language, 'python');
    assert.equal(requests[0].canvas_context.code, 'print(42)');
    assert.equal(requests[0].attachment.text_content, 'File fact');
    assert.equal(requests[0].personality, 'Custom style');
    window.ChatCodeWorkspace.context = () => null;
    window.uploadedFile = null;
    await window.sendMessage('Hello');
    assert.equal(requests[1].use_canvas, false);
    assert.equal(requests[1].canvas_context, null);
    assert.equal(errors.length, 0);
});

test('composer Canvas model mode works independently of the editor', async () => {
    const {window, requests, errors} = setup('Saved style');
    window.ChatCodeWorkspace = {context: () => null, snapshot: () => ({code: '', language: 'txt'})};
    window.canvasEnabled = true;
    await window.sendMessage('Build a page');
    assert.equal(requests[0].use_canvas, true);
    assert.equal(requests[0].canvas_context, null);
    assert.equal(requests[0].personality, 'Saved style');
    window.canvasEnabled = false;
    await window.sendMessage('Hi');
    assert.equal(requests[1].use_canvas, false);
    assert.equal(errors.length, 0);
});

test('all six reasoning modes and legacy aliases reach every configured frontend request path', async () => {
    for (const frontend of frontends) {
        const source = frontend.read('js/chat-actions.js');
        for (const mode of ['auto', 'off', 'low', 'mid', 'high', 'ultra', 'none', 'medium']) {
            const {window, requests, errors} = setup('Saved style', null, source);
            window.thinkingEffort = mode;
            await window.sendMessage('Hi');
            assert.equal(errors.length, 0);
            assert.equal(requests[0].thinking_effort, ({none: 'off', medium: 'mid'})[mode] || mode);
            assert.equal(requests[0].use_thought, !['off', 'none'].includes(mode));
            assert.equal(requests[0].personality, 'Saved style');
        }
    }
});

test('reasoning slider has six accessible stops and defaults to Auto', () => {
    const html = read('chat.html');
    assert.match(html, /id="chat-thinking-effort" type="range" min="0" max="5"/);
    assert.ok(html.includes('<span>Auto</span><span>Off</span><span>Low</span><span>Mid</span><span>High</span><span>Ultra</span>'));
    const state = read('js/state.js');
    const start = state.indexOf('window.THINKING_EFFORTS =');
    const end = state.indexOf('window.isDeepResearch', start);
    const window = {};
    vm.runInNewContext(state.slice(start, end), {window});
    assert.equal(window.thinkingEffort, 'auto');
    assert.equal(window.normalizeThinkingEffort('none'), 'off');
    assert.equal(window.normalizeThinkingEffort('medium'), 'mid');
    assert.equal(window.normalizeThinkingEffort('unknown'), 'auto');
});

test('reply reasoning starts collapsed in both render and streaming paths', () => {
    for (const script of ['render', 'streaming']) {
        const source = read(`js/${script}.js`);
        assert.match(source, /<button type="button" class="thought-header" aria-expanded="false"/);
        assert.match(source, /Thought process|<span>THINKING<\/span>/);
        assert.match(source, /<div class="thought-content" inert>/);
        assert.ok(!source.includes('class="thought-content expanded"'));
        const version = '20261209-chat-tools-187';
        assert.ok(read('chat.html').includes(`js/${script}.js?v=${version}`));
    }
});

test('the actual personality modal Save reaches the outgoing website request', async () => {
    const {window, requests} = setup('Old style');
    const html = read('chat.html');
    const start = html.indexOf('window.savePersonality = function ()');
    const end = html.indexOf("document.getElementById('personality-modal').addEventListener", start);
    assert.ok(start !== -1 && end > start, 'personality modal Save seam must exist');
    let saved = 0;
    window.saveSettings = () => { saved++; };
    window.closePersonality = () => {};
    vm.runInNewContext(html.slice(start, end), {
        window, document: {getElementById: id => id === 'personality-textarea' ? {value: saga} : null},
    });
    window.savePersonality();
    await window.sendMessage('Who are you?');
    assert.equal(saved, 1);
    assert.equal(requests[0].personality, saga);
});

test('an explicitly blank personality never substitutes the website preset', async () => {
    for (const blank of ['', '  \n ']) {
        const {window, requests} = setup(blank);
        window.PERSONALITY_PRESETS = [{id: 'default', prompt: saga}];
        await window.sendMessage('Hi');
        assert.equal(requests[0].personality, '');
    }
});

test('built-in Saga presets become Lorne without changing custom saved prompts', async () => {
    for (const frontend of frontends) {
        const html = frontend.read('chat.html');
        const source = frontend.read('js/chat-actions.js');
        const {window, requests} = setup('', null, source);
        const start = html.indexOf('window.PERSONALITY_PRESETS =');
        const end = html.indexOf('window._renderPersonalityPresets =', start);
        vm.runInNewContext(html.slice(start, end), {window});
        assert.equal(window.PERSONALITY_PRESETS.length, 9);
        for (const preset of window.PERSONALITY_PRESETS) {
            assert.ok(preset.prompt.includes(frontend.identity));
            assert.doesNotMatch(preset.prompt, /\bSaga\b/);
        }
        const defaultPrompt = window.PERSONALITY_PRESETS[0].prompt;
        const oldDefault = defaultPrompt.replaceAll(frontend.identity, 'Saga');
        window.settings.systemPrompt = oldDefault;
        await window.sendMessage('Hi');
        assert.equal(requests[0].personality, window.PERSONALITY_PRESETS[0].prompt);
        assert.equal(window.settings.systemPrompt, oldDefault, 'transport must not overwrite saved data');
        for (const custom of ['', 'You are Saga. My custom style.', 'Translate the word Saga.']) {
            assert.equal(window.normalizeBuiltinPersonality(custom), custom);
        }
        // A stale server refresh cannot change the migration's preset ordering.
        window.PERSONALITY_PRESETS = [];
        assert.equal(window.normalizeBuiltinPersonality(oldDefault), defaultPrompt);
    }
});

test('compact friend presets preserve tone and migrate only exact built-ins on every turn', async () => {
    const html = read('chat.html');
    const start = html.indexOf('window.PERSONALITY_PRESETS =');
    const end = html.indexOf('window._renderPersonalityPresets =', start);
    const {window, requests} = setup('');
    vm.runInNewContext(html.slice(start, end), {window});
    const originals = vm.runInNewContext(html.slice(start, html.indexOf('// Rename only exact built-in', start)) + ';window.PERSONALITY_PRESETS', {window: {}});
    for (const id of ['friend', 'discord-friend']) {
        const old = originals.find(p => p.id === id).prompt;
        const compact = window.PERSONALITY_PRESETS.find(p => p.id === id).prompt;
        assert.ok(compact.length < 450);
        assert.ok(compact.length < old.length / 3);
        assert.match(compact, /chat only|only to chat/);
        assert.match(compact, /requested style/);
        for (const saved of [old, old.replace(/\bSaga\b/g, 'Lorne Cadance 2.5')]) {
            assert.equal(window.normalizeBuiltinPersonality(saved), compact);
            window.settings.systemPrompt = saved;
            await window.sendMessage('Hi');
            assert.equal(requests.at(-1).personality, compact);
            assert.equal(window.settings.systemPrompt, saved);
        }
        assert.equal(window.normalizeBuiltinPersonality(old + ' My custom addition.'), old + ' My custom addition.');
    }
});

test('website boot preserves a deliberately blank personality', () => {
    const source = read('js/main.js').split('// --- INITIALIZATION ---')[0];
    const window = {settings: {systemPrompt: ''}, els: {},
        PERSONALITY_PRESETS: [{id: 'default', prompt: saga}], saveSettings() {}};
    vm.runInNewContext(source, {window, setTimeout() {}});
    // Stop at unrelated DOM setup, not just any arbitrary initialization error.
    assert.throws(() => window.initChatUI(), /document is not defined/);
    assert.equal(window.settings.systemPrompt, '');
});

test('cloud boot clears stale local personality only when the profile supplies that field', async () => {
    const source = read('js/main.js');
    const start = source.indexOf('// On refresh with existing token');
    const end = source.indexOf('    try {\n        window.initChatUI();', start);
    assert.ok(start !== -1 && end > start, 'boot cloud restore seam must exist');
    for (const [profile, expected] of [[{systemPrompt: null}, ''], [{systemPrompt: ''}, ''], [{}, saga]]) {
        const cloud = {loadProfile: async () => profile};
        const window = {settings: {systemPrompt: saga}, StorageController: cloud,
            CloudStorageController: cloud, saveSettings() {}};
        await vm.runInNewContext(`(async () => {${source.slice(start, end)}})()`, {
            window, localStorage: {getItem: () => 'test-session'}, console,
        });
        assert.equal(window.settings.systemPrompt, expected);
    }
});

test('saving a blank cloud personality is explicit rather than null', async () => {
    const source = read('js/account-modal.js');
    let saved;
    const window = {settings: {systemPrompt: ''},
        CloudStorageController: {saveProfile: async profile => {saved = profile; return true;}}};
    vm.runInNewContext(source.slice(source.indexOf('window.syncProfileToCloud =')), {
        window, localStorage: {getItem: () => 'test-session'},
        document: {getElementById: () => null}, console,
    });
    await window.syncProfileToCloud();
    assert.equal(saved.systemPrompt, '');
});

test('signing in restores an explicit blank without replacing an omitted personality', async () => {
    const source = read('js/account-modal.js');
    const start = source.indexOf('// Restore profile (including picture) from cloud storage');
    const end = source.indexOf('        if (typeof window.render', start);
    assert.ok(start !== -1 && end > start, 'login profile restore seam must exist');
    for (const [profile, expected] of [[{systemPrompt: null}, ''], [{systemPrompt: ''}, ''], [{}, saga]]) {
        const window = {settings: {systemPrompt: saga},
            CloudStorageController: {loadProfile: async () => profile}, saveSettings() {}};
        await vm.runInNewContext(`(async () => {${source.slice(start, end)}})()`, {
            window, localStorage: {setItem() {}}, console,
        });
        assert.equal(window.settings.systemPrompt, expected);
    }
});

test('settings-panel edits reach the next request and sync the same value to cloud', async () => {
    const {window, requests} = setup(saga);
    const source = read('js/settings.js');
    const start = source.indexOf('window.updateSystemPromptFromPanel =');
    const end = source.indexOf('window.updateApiKeyFromPanel =', start);
    assert.ok(start !== -1 && end > start, 'settings personality seam must exist');
    const saved = [];
    window.saveSettings = () => saved.push(window.settings.systemPrompt);
    window.syncProfileToCloud = () => saved.push(window.settings.systemPrompt);
    vm.runInNewContext(source.slice(start, end), {window});
    for (const personality of ['Answer in French.', '']) {
        window.updateSystemPromptFromPanel(personality);
        await window.sendMessage('Hello');
        assert.equal(requests.at(-1).personality, personality);
    }
    assert.deepEqual(saved, ['Answer in French.', 'Answer in French.', '', '']);
});

test('refreshing backend presets cannot silently replace a saved website personality', async () => {
    const source = read('js/chat-actions.js');
    const window = {settings: {systemPrompt: saga},
        PERSONALITY_PRESETS: [{id: 'default', prompt: saga}],
        getOpenAIClient: async () => 'http://test', saveSettings() {}};
    await vm.runInNewContext(source.slice(source.indexOf('(async function _bootstrapSystemPrompts()')), {
        window, fetch: async () => ({ok: true, json: async () => ({
            personalities: [{id: 'default', prompt: 'A different server personality'}],
        })}), document: {getElementById: () => null}, console,
    });
    assert.equal(window.settings.systemPrompt, saga);
});

test('HTML cache-busts the fixed website entry scripts', () => {
    const html = read('chat.html');
    assert.ok(html.includes('js/fact-check.js?v=20261208-site-classical-182-markdown-security-197'));
    assert.ok(html.includes('js/safe-markdown.js?v=20261214-markdown-security-197'));
    assert.ok(html.includes('../src/site-language.js?v=20261208-site-classical-182'));
    assert.ok(html.includes('js/menus.js?v=20261207-history-outward-160'));
    assert.ok(html.includes('js/plain-controls.js?v=20261207-settings-align-166'));
    for (const file of ['chat-actions', 'streaming', 'render', 'thinking-words']) {
        const version = file === 'chat-actions' ? '20261210-memory-find-191' : file !== 'thinking-words' ? '20261209-chat-tools-187-markdown-security-197' :
            '20261208-classical-language-181';
        assert.ok(html.includes(`js/${file}.js?v=${version}`));
    }
    assert.ok(html.includes('js/utils.js?v=20261210-memory-ack-190'));
    assert.ok(html.includes('js/main.js?v=personality-20261202-newchat-deferred-142'), 'main needs a version bump');
    for (const file of ['chat-management', 'i18n', 'site-language-bridge', 'thought']) {
        const version = file === 'chat-management' ? '20261208-olm-throwback-183' : ['site-language-bridge', 'thought'].includes(file) ? '20261208-site-classical-182' : '20261208-classical-language-181';
        assert.ok(html.includes(`js/${file}.js?v=${version}`));
    }
    for (const script of ['account-modal']) {
        assert.ok(html.includes(`js/${script}.js?v=personality-20261202`), `${script} needs a version bump`);
    }
});

test('fact checks stay separate from replies and appear after full and streamed rendering', () => {
    const source = read('js/fact-check.js');
    assert.match(source, /new WeakMap\(\)/);
    assert.match(source, /\/api\/fact-check/);
    assert.match(source, /textContent = text/);
    assert.ok(!source.includes('window.save('));
    assert.ok(!source.includes('pair[1] ='));
    for (const file of ['render', 'chat-actions']) assert.match(read(`js/${file}.js`), /factCheckButton\?\.\(pairIdx\)/);
});

test('the /AI landing composer hands off to the fixed chat entry', () => {
    assert.ok(read('index.html').includes('action="chat.html" method="get"'));
    assert.ok(read('js/main.js').includes('window.sendMessage(handoff)'));
});

test('Settings shortcuts have a root sheet, literal General and versioned pointer-safe controls', () => {
    const html = read('chat.html');
    assert.ok(html.includes('js/plain-controls.js?v=20261207-settings-align-166'));
    assert.ok(html.includes('site.css?v=20261214-sidebar-logo-toggle-189'));
    assert.ok(!html.includes('data-t="tab_general"'));
    const controls = read('js/plain-controls.js');
    assert.ok(controls.includes('document.body.appendChild(panel)'));
    assert.ok(controls.includes('!record.panel.contains(event.target)'));
});

test('optional site check verifies the actual served frontend, not a different copy', {
    skip: !process.env.AION_PERSONALITY_SITE_URL, timeout: 90000,
}, async () => {
    const base = process.env.AION_PERSONALITY_SITE_URL.replace(/\/$/, '');
    let servedActions;
    for (const file of ['index.html', 'chat.html', 'js/chat-actions.js', 'js/main.js', 'js/account-modal.js', 'js/settings.js']) {
        const response = await globalThis.fetch(`${base}/AI/${file}?v=personality-20261202`, {
            cache: 'no-store', signal: AbortSignal.timeout(10000),
        });
        assert.equal(response.ok, true, `${file}: HTTP ${response.status}`);
        const served = (await response.text()).replace(/\r\n/g, '\n');
        assert.ok(served === read(file), `${base}/AI/${file} is stale or serves another frontend`);
        if (file === 'js/chat-actions.js') servedActions = served;
    }
    const {window, requests, errors} = setup(saga, null, servedActions);
    await window.sendMessage('Who are you?');
    assert.equal(requests[0].personality, saga);
    assert.equal(errors.length, 0);
});

test('optional live model follows personality sent by the actual canonical website code', {
    skip: !process.env.AION_PERSONALITY_LIVE_URL, timeout: 90000,
}, async () => {
    const {window, requests} = setup(saga, process.env.AION_PERSONALITY_LIVE_URL);
    await window.sendMessage('What is the capital of Australia?');
    const capital = window.chatHistory.at(-1)[1];
    assert.equal(requests[0].personality, saga);
    assert.match(capital, /Canberra/);
    assert.ok(capital.length < 150);
    await window.sendMessage('Who are you?');
    const identity = window.chatHistory.at(-1)[1];
    console.log('Live canonical sendMessage:', JSON.stringify({capital, identity}));
    assert.match(identity, /Lorne Cadence/);
    assert.doesNotMatch(identity, /(?:I am|I'm) Qwen/i);
    assert.ok(identity.length < 240, `Saga brevity drift: ${identity.length} characters`);
    for (const answer of [capital, identity]) {
        assert.doesNotMatch(answer, /happy to help|let me know|feel free|how can I (?:assist|help)/i);
    }
});

test('optional live signed-out identity survives style edits and clearing', {
    skip: !process.env.AION_PERSONALITY_LIVE_URL, timeout: 90000,
}, async () => {
    const {window, requests, errors} = setup('', process.env.AION_PERSONALITY_LIVE_URL);
    for (const personality of ['', 'Answer briefly and professionally.', 'Answer in French.', '']) {
        window.settings.systemPrompt = personality;
        await window.sendMessage('Who are you?');
        const answer = window.chatHistory.at(-1)[1];
        console.log('Signed-out identity:', JSON.stringify({personality, answer}));
        assert.equal(requests.at(-1).personality, personality);
        assert.equal(requests.at(-1).user_token, null);
        assert.match(answer, /Lorne Cadence/);
        assert.doesNotMatch(answer, /(?:I am|I'm|Je suis) Qwen/i);
    }
    assert.equal(errors.length, 0);
});

test('optional live identity corrects a stale Qwen reply in an existing chat', {
    skip: !process.env.AION_PERSONALITY_LIVE_URL, timeout: 30000,
}, async () => {
    const {window, errors} = setup('Answer briefly and professionally.', process.env.AION_PERSONALITY_LIVE_URL);
    window.chatHistory.push(['Who are you?', 'I am Qwen, developed by Alibaba Cloud.', null, Date.now()]);
    await window.sendMessage('Who are you?');
    const answer = window.chatHistory.at(-1)[1];
    console.log('Stale Qwen history:', JSON.stringify({answer}));
    assert.match(answer, /Lorne Cadence/);
    assert.doesNotMatch(answer, /(?:I am|I'm) Qwen/i);
    assert.equal(errors.length, 0);
});
