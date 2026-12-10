// ─── Thought Parsing & Display ─────────────────────────────────

window.parseThought = (text) => {
    if (!text) return { thought: null, content: "" };
    const thoughtRegex = /(?:<|&lt;)(?:thought|think|\|begin_of_thought\||\|thought\|)(?:[\s\S]*?)(?:>|&gt;)([\s\S]*?)(?:(?:<|&lt;)(?:\/(?:thought|think)|\|end_of_thought\||\|thought\|)(?:>|&gt;)|$)/i;
    const match = text.match(thoughtRegex);
    if (match) {
        const thoughtContent = match[1].trim();
        const remainingText = text.replace(match[0], '').trim();
        return { thought: thoughtContent, content: remainingText };
    }
    return { thought: null, content: text };
};

window.toggleThought = (btn) => {
    const container = btn.closest('.thought-container');
    const content = container.querySelector('.thought-content');
    const expanded = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', String(expanded));
    content.classList.toggle('expanded', expanded);
    content.inert = !expanded;
};

// Preserve the model's words; format Markdown without allowing raw HTML,
// remote images or executable links in the reasoning disclosure.
window.renderThought = (thought) => {
    const escaped = thought.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const template = document.createElement('template');
    template.innerHTML = marked.parse(escaped);
    template.content.querySelectorAll('img').forEach(img => img.replaceWith(document.createTextNode(img.alt)));
    template.content.querySelectorAll('a').forEach(link => {
        if (!/^https?:\/\//i.test(link.getAttribute('href') || '')) link.removeAttribute('href');
        else { link.target = '_blank'; link.rel = 'noopener noreferrer'; }
    });
    return template.innerHTML;
};

// Model-written activity summaries, never raw reasoning excerpts or canned stages.
window.syncThoughtStatus = (container, active, thought = '') => {
    const header = container.querySelector('.thought-header');
    const label = header.querySelector('span');
    if (!container._reasoningStarted && active) container._reasoningStarted = performance.now();
    header.setAttribute('data-reasoning-active', String(active));
    if (!active) {
        clearTimeout(container._reasoningTimer);
        container._reasoningTimer = null;
        container._statusController?.abort();
        const seconds = container._reasoningStarted ? Math.max(1, Math.round((performance.now() - container._reasoningStarted) / 1000)) : null;
        label.textContent = seconds ? `Thought for ${seconds}s` : 'Thought process';
        return;
    }
    container._latestReasoning = thought;
    if (container._reasoningTimer) return;
    const turn = window.chatHistory?.at(-1);
    const job = window.currentJobId;
    const language = ['en', 'zh', 'ja', 'zh-classical'].includes(window.settings.lang) ? window.settings.lang : 'en';
    if (window.thoughtStatusState?.turn !== turn || window.thoughtStatusState?.job !== job) {
        window.thoughtStatusState = { turn, job, attempts: 0, label: '', busy: false };
    }
    const state = window.thoughtStatusState;
    const activityLabel = state.labelLanguage === language ? state.label : '';
    label.textContent = activityLabel || window.thinkingLabel?.() || 'Thinking…';
    const current = () => container.isConnected && window.isGenerating &&
        window.chatHistory?.at(-1) === turn && window.currentJobId === job &&
        (['en', 'zh', 'ja', 'zh-classical'].includes(window.settings.lang) ? window.settings.lang : 'en') === language &&
        header.getAttribute('data-reasoning-active') === 'true';
    const tick = async () => {
        if (!current()) { container._reasoningTimer = null; return; }
        if (!state.busy && state.attempts < 4) {
            state.busy = true;
            state.attempts++;
            const controller = new AbortController();
            container._statusController = controller;
            const parentSignal = window.abortController?.signal;
            const abort = () => controller.abort();
            parentSignal?.addEventListener('abort', abort, { once: true });
            const timeout = setTimeout(abort, 5000);
            try {
                const baseUrl = await window.getOpenAIClient();
                if (!current() || parentSignal?.aborted || controller.signal.aborted) return;
                const response = await fetch(baseUrl + '/v1/chat/completions', {
                    method: 'POST', signal: controller.signal,
                    headers: { 'Content-Type': 'application/json',
                        'ngrok-skip-browser-warning': 'true', 'bypass-tunnel-reminder': 'true',
                        ...(window.settings.apiKey ? { Authorization: `Bearer ${window.settings.apiKey.trim()}` } : {}) },
                    body: JSON.stringify({ model: window.currentModel.id, task: 'thinking_status',
                        language,
                        personality: '', messages: [{ role: 'user', content: JSON.stringify({
                            task: String(turn?.[0] || '').slice(0, 600),
                            reasoning: container._latestReasoning.slice(-1600), previous: state.labelLanguage === language ? state.label : '' }) }],
                        max_tokens: 24, stream: false, use_thought: false, thinking_effort: 'off',
                        web_search: false, auto_web_search: false, use_canvas: false, deep_research: false })
                });
                if (!response.ok) return;
                const data = await response.json();
                const text = data.choices?.[0]?.message?.content;
                const clean = typeof text === 'string' ? text.trim().replace(/[.…。]+$/u, '') : '';
                if (current() && !controller.signal.aborted && clean.length <= 64 &&
                    /^[\p{L}\p{M}\p{N}][\p{L}\p{M}\p{N} '\u2019-]*$/u.test(clean) && clean.split(/\s+/).length <= 7) {
                    state.label = clean + '…';
                    state.labelLanguage = language;
                    label.textContent = state.label;
                }
            } catch (_) { /* Unavailable summaries keep the previous label, never raw excerpts. */ }
            finally {
                clearTimeout(timeout);
                parentSignal?.removeEventListener('abort', abort);
                state.busy = false;
                if (container._statusController === controller) container._statusController = null;
                container._reasoningTimer = current() && state.attempts < 4 ? setTimeout(tick, 4000) : null;
            }
        } else if (state.attempts < 4) {
            container._reasoningTimer = setTimeout(tick, 4000);
        }
    };
    if (state.attempts < 4) container._reasoningTimer = setTimeout(tick, 1000);
};

window.isInsideThought = (text) => {
    const thoughtTags = ['<thought>', '<think>', '<|begin_of_thought|>', '<|thought|>'];
    const endTags = ['</thought>', '</think>', '<|end_of_thought|>', '<|thought|>'];
    let lastStart = -1;
    let lastEnd = -1;
    thoughtTags.forEach(tag => {
        const idx = text.lastIndexOf(tag);
        if (idx > lastStart) lastStart = idx;
    });
    endTags.forEach(tag => {
        const idx = text.lastIndexOf(tag);
        if (idx > lastEnd) lastEnd = idx;
    });
    return lastStart > lastEnd;
};
