// Separate, ephemeral assessments: never replace or save the original reply.
(() => {
    const checks = new WeakMap();
    const active = new Set();
    const labels = () => ({
        en: ['Fact check', 'Checking sources…', 'Cancel', 'Supported', 'Contradicted', 'Mixed', 'Unverified'],
        zh: ['事實查核', '正在查核來源…', '取消', '有證據支持', '與證據矛盾', '證據不一致', '未能核實'],
        'zh-classical': ['核其實', '核其所據…', '罷', '有所據', '與據相違', '所據不一', '未可核實'],
        ja: ['ファクトチェック', '出典を確認中…', 'キャンセル', '裏付けあり', '矛盾あり', '証拠が混在', '未確認']
    }[window.settings.lang] || ['Fact check', 'Checking sources…', 'Cancel', 'Supported', 'Contradicted', 'Mixed', 'Unverified']);
    window.factCheckButton = idx => `<button type="button" onclick="window.factCheckReply(${idx})" class="ai-action-btn fact-check-btn" title="${labels()[0]}" aria-label="${labels()[0]}"><svg class="fact-check-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 6 2 2 4-4M13 6h8M3 14l5 5m0-5-5 5M13 16.5h8"/></svg></button>`;
    const node = (tag, text, className) => {
        const el = document.createElement(tag);
        if (text) el.textContent = text;
        if (className) el.className = className;
        return el;
    };
    const clearHighlights = bubble => {
        bubble.querySelectorAll('mark.fact-check-highlight').forEach(mark => mark.replaceWith(...mark.childNodes));
        bubble.querySelector('.main-response-content')?.normalize();
    };
    const highlightClaims = (bubble, result) => {
        const content = bubble.querySelector('.main-response-content');
        if (!content) return;
        // Match rendered prose, not HTML or markdown syntax. Never touch code,
        // reasoning, math, buttons or their handlers, or change the saved reply.
        const excluded = 'pre, code, .katex, .MathJax, button, script, style';
        const blocks = 'p, li, h1, h2, h3, h4, h5, h6, td, th';
        const groups = new Map();
        const walker = document.createTreeWalker(content, NodeFilter.SHOW_TEXT);
        while (walker.nextNode()) {
            const text = walker.currentNode;
            const block = text.parentElement.closest(blocks) || content;
            if (!groups.has(block)) groups.set(block, []);
            groups.get(block).push(text);
        }
        const normalize = text => text.replace(/\s+/g, ' ').trim();
        const claims = (result.claims || []).slice(0, 8).map(claim => {
            const template = document.createElement('template');
            template.innerHTML = window.safeMarkdown(window.sanitizeText(String(claim.claim || '')));
            const supported = claim.verdict === 'supported';
            const contradicted = claim.verdict === 'contradicted';
            const cited = (claim.citations || []).some(idx => result.sources?.some(source =>
                source.idx === idx && /^https?:\/\//i.test(source.url)));
            return {text: normalize(template.content.textContent),
                verdict: cited && (supported || contradicted) ? claim.verdict : null,
                label: labels()[supported ? 3 : 4]};
        }).filter(claim => claim.text && claim.verdict);
        for (const texts of groups.values()) {
            let prose = '';
            const positions = [];
            for (const text of texts) {
                if (text.parentElement.closest(excluded)) { prose += '\0'; positions.push(null); continue; }
                for (let offset = 0; offset < text.length; offset++) {
                    const char = /\s/.test(text.data[offset]) ? ' ' : text.data[offset];
                    if (char === ' ' && prose.endsWith(' ')) continue;
                    prose += char;
                    positions.push({text, offset});
                }
            }
            const occupied = new Set();
            const segments = [];
            for (const claim of claims) {
                let start = prose.indexOf(claim.text);
                while (start !== -1) {
                    const end = start + claim.text.length;
                    // No substring colouring inside a different word or an
                    // overlapping assessment; missing matches stay uncoloured.
                    const word = char => char && /[\p{L}\p{N}_]/u.test(char);
                    if (!(word(claim.text[0]) && word(prose[start - 1])) &&
                        !(word(claim.text.at(-1)) && word(prose[end])) &&
                        !positions.slice(start, end).some((pos, i) => !pos || occupied.has(start + i))) {
                        let segment;
                        for (let i = start; i < end; i++) {
                            occupied.add(i);
                            const pos = positions[i];
                            if (!segment || segment.text !== pos.text) {
                                segment = {text: pos.text, start: pos.offset, end: pos.offset + 1, claim};
                                segments.push(segment);
                            } else segment.end = pos.offset + 1;
                        }
                    }
                    start = prose.indexOf(claim.text, end);
                }
            }
            // Split from the end so earlier offsets and inline formatting hold.
            segments.sort((a, b) => texts.indexOf(b.text) - texts.indexOf(a.text) || b.start - a.start);
            for (const segment of segments) {
                const selected = segment.text.splitText(segment.start);
                selected.splitText(segment.end - segment.start);
                const mark = node('mark', '', `fact-check-highlight fact-check-${segment.claim.verdict}`);
                mark.title = segment.claim.label;
                selected.replaceWith(mark);
                mark.append(selected);
            }
        }
    };
    window.refreshFactChecks = () => {
        for (const state of active) {
            if (state.chat !== window.currentChatId || !window.chatHistory.includes(state.pair) || state.pair[1] !== state.answer) state.controller.abort();
        }
        window.els.chatMsgs?.querySelectorAll('[data-fact-check-pair]').forEach(bubble => {
            bubble.querySelector('.fact-check-results')?.remove();
            clearHighlights(bubble);
            const pair = window.chatHistory[Number(bubble.dataset.factCheckPair)];
            const state = pair && checks.get(pair);
            if (!state || state.answer !== pair[1]) return;
            const panel = node('section', '', 'fact-check-results');
            panel.setAttribute('aria-label', labels()[0]);
            panel.setAttribute('aria-live', 'polite');
            panel.setAttribute('aria-busy', String(state.loading));
            panel.append(node('h3', state.loading ? labels()[1] : labels()[0]));
            const control = node('button', state.loading ? labels()[2] : 'Close');
            control.type = 'button';
            control.className = 'fact-check-close';
            control.onclick = () => { state.controller.abort(); checks.delete(pair); window.refreshFactChecks(); bubble.querySelector('.fact-check-btn')?.focus(); };
            panel.append(control);
            if (state.error) panel.append(node('p', state.error));
            if (state.result) {
                const result = state.result;
                highlightClaims(bubble, result);
                const details = node('details', '', 'fact-check-details');
                details.append(node('summary', {en: 'Sources and explanations', zh: '來源及解釋', ja: '出典と説明'}[window.settings.lang] || 'Sources and explanations'));
                panel.append(details);
                details.append(node('p', result.note, 'fact-check-note'));
                if (result.partial) panel.append(node('p', 'Partial check: up to eight prose claims were assessed.'));
                if (result.retryable) panel.append(node('p', 'Check incomplete. Use Fact check to retry.'));
                if (result.summary) panel.append(node('p', result.summary));
                for (const claim of result.claims || []) {
                    const item = node('div', '', 'fact-check-claim');
                    const pos = ['supported', 'contradicted', 'mixed', 'unverified'].indexOf(claim.verdict);
                    item.append(node('strong', labels()[3 + (pos < 0 ? 3 : pos)]), node('p', claim.claim), node('p', claim.explanation));
                    for (const idx of claim.citations || []) {
                        const source = result.sources?.find(s => s.idx === idx);
                        if (!source) continue;
                        let url;
                        try { url = new URL(source.url); } catch { continue; }
                        if (!['https:', 'http:'].includes(url.protocol)) continue;
                        const link = node('a', `[${idx}] ${source.title || url.hostname}`);
                        link.href = url.href;
                        link.target = '_blank';
                        link.rel = 'noopener noreferrer';
                        item.append(link);
                    }
                    details.append(item);
                }
            }
            bubble.append(panel);
        });
    };
    window.factCheckReply = async idx => {
        const pair = window.chatHistory[idx];
        if (!pair?.[1] || window.isGenerating) return;
        if (checks.get(pair)?.loading) return;
        const answer = pair[1];
        const content = window.parseThought(answer).content;
        const state = {pair, answer, chat: window.currentChatId, controller: new AbortController(), loading: true};
        checks.set(pair, state);
        active.add(state);
        window.refreshFactChecks();
        const timeout = setTimeout(() => { state.timedOut = true; state.controller.abort(); }, 120000);
        try {
            if (content.length > 12000) throw new Error('This reply is too long to check (12,000-character limit).');
            const base = await window.getOpenAIClient();
            const res = await fetch(base + '/api/fact-check', {
                method: 'POST', signal: state.controller.signal,
                headers: {'Content-Type': 'application/json', ...(window.settings.apiKey ? {Authorization: `Bearer ${window.settings.apiKey.trim()}`} : {})},
                body: JSON.stringify({answer: content, question: pair[0].slice(0, 2000), language: ['en', 'zh', 'ja', 'zh-classical'].includes(window.settings.lang) ? window.settings.lang : 'en'})
            });
            if (!res.ok) throw new Error(res.status === 404 ? 'Fact check is not active on the backend yet.' : 'Unable to check sources. Please try again.');
            const result = await res.json();
            if (!Array.isArray(result.claims) || !Array.isArray(result.sources)) throw new Error('The fact check returned an incomplete result. Please retry.');
            if (!state.controller.signal.aborted) state.result = result;
        } catch (error) {
            if (state.timedOut) state.error = 'Fact check timed out. Please try again.';
            else if (error.name !== 'AbortError') state.error = error.message;
        } finally {
            clearTimeout(timeout);
            active.delete(state);
            state.loading = false;
            if (state.controller.signal.aborted && !state.timedOut && checks.get(pair) === state) checks.delete(pair);
            window.refreshFactChecks();
        }
    };
})();
