// Separate, ephemeral assessments: never replace or save the original reply.
(() => {
    const checks = new WeakMap();
    const active = new Set();
    const labels = () => ({
        en: ['Fact check', 'Checking sources…', 'Cancel', 'Supported', 'Contradicted', 'Mixed', 'Unverified'],
        zh: ['事實查核', '正在查核來源…', '取消', '有證據支持', '與證據矛盾', '證據不一致', '未能核實'],
        ja: ['ファクトチェック', '出典を確認中…', 'キャンセル', '裏付けあり', '矛盾あり', '証拠が混在', '未確認']
    }[window.settings.lang] || ['Fact check', 'Checking sources…', 'Cancel', 'Supported', 'Contradicted', 'Mixed', 'Unverified']);
    window.factCheckButton = idx => `<button type="button" onclick="window.factCheckReply(${idx})" class="ai-action-btn fact-check-btn" title="${labels()[0]}" aria-label="${labels()[0]}"><i data-feather="shield" class="w-4 h-4"></i><span>${labels()[0]}</span></button>`;
    const node = (tag, text, className) => {
        const el = document.createElement(tag);
        if (text) el.textContent = text;
        if (className) el.className = className;
        return el;
    };
    window.refreshFactChecks = () => {
        for (const state of active) {
            if (state.chat !== window.currentChatId || !window.chatHistory.includes(state.pair) || state.pair[1] !== state.answer) state.controller.abort();
        }
        window.els.chatMsgs?.querySelectorAll('[data-fact-check-pair]').forEach(bubble => {
            bubble.querySelector('.fact-check-results')?.remove();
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
                panel.append(node('p', result.note, 'fact-check-note'));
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
                    panel.append(item);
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
                body: JSON.stringify({answer: content, question: pair[0].slice(0, 2000), language: ['en', 'zh', 'ja'].includes(window.settings.lang) ? window.settings.lang : 'en'})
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
