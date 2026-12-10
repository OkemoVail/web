// Canvas-only client tools. No filesystem, shell, network or preview execution.
(() => {
    'use strict';
    const MAX = 24000;
    window.canvasGlyph = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13v7H3V3h10M3 16l5-5 5 5 2-2"/><circle cx="8" cy="7" r="1"/><path d="m14 10 6-7a1.4 1.4 0 0 1 2 2l-7 6M14 10l1 1c0 3-2 4-5 3 2-1 0-4 4-4Z"/></svg>';
    document.querySelectorAll('[data-canvas-icon]').forEach(el => { el.innerHTML = window.canvasGlyph; });
    const spec = (name, description, properties, required) => ({type: 'function', function: {
        name, description, parameters: {type: 'object', properties, required, additionalProperties: false}
    }});
    const string = {type: 'string'};
    window.canvasToolDefinitions = [
        spec('canvas_read', 'Read the current Canvas draft before editing.', {}, []),
        spec('canvas_create', 'Create a draft only when Canvas is empty. Code belongs here, not in chat.', {code: string, language: string}, ['code', 'language']),
        spec('canvas_edit', 'Replace one exact, unique text match in the existing draft. Use small targeted edits, not a full rewrite.', {old_text: string, new_text: string}, ['old_text', 'new_text'])
    ];
    window.beginCanvasTools = () => {
        const workspace = window.ChatCodeWorkspace;
        if (!workspace || !(window.canvasEnabled || workspace.context())) return null;
        let expected = workspace.snapshot();
        const chat = window.currentChatId, job = window.currentJobId, history = window.chatHistory;
        const active = () => window.isGenerating && window.currentChatId === chat &&
            window.currentJobId === job && window.chatHistory === history &&
            workspace.snapshot().code === expected.code && workspace.snapshot().language === expected.language;
        return {
            definitions: window.canvasToolDefinitions,
            execute(calls) {
                if (!active()) throw new Error('Canvas changed or generation stopped; no model edits applied.');
                let draft = {...expected}, changed = false;
                const results = calls.map(call => {
                    const args = JSON.parse(call.function.arguments);
                    if (!args || typeof args !== 'object' || Array.isArray(args)) throw new Error('Invalid Canvas arguments.');
                    const name = call.function.name;
                    const allowed = name === 'canvas_read' ? [] : name === 'canvas_create' ? ['code', 'language'] : name === 'canvas_edit' ? ['old_text', 'new_text'] : null;
                    if (!allowed || Object.keys(args).some(key => !allowed.includes(key)) || allowed.some(key => typeof args[key] !== 'string')) throw new Error('Invalid Canvas tool or arguments.');
                    if (name === 'canvas_read') {
                        if (draft.code.length > MAX) throw new Error('Canvas is too large for model editing.');
                        return {code: draft.code, language: draft.language};
                    }
                    if (name === 'canvas_create') {
                        if (draft.code.length) throw new Error('Canvas already has a draft. Use canvas_edit.');
                        if (!args.code || !/^[a-zA-Z0-9_+-]{1,40}$/.test(args.language)) throw new Error('Invalid Canvas document.');
                        draft.code = args.code; draft.language = args.language;
                    } else {
                        const at = draft.code.indexOf(args.old_text);
                        if (!args.old_text || at < 0 || draft.code.indexOf(args.old_text, at + 1) >= 0) throw new Error('Edit target must match exactly once. Read Canvas and retry.');
                        draft.code = draft.code.slice(0, at) + args.new_text + draft.code.slice(at + args.old_text.length);
                    }
                    if (draft.code.length > MAX) throw new Error('Canvas exceeds the 24,000-character model editing limit.');
                    changed = true;
                    return {ok: true, language: draft.language, characters: draft.code.length};
                });
                // Validate the entire batch before committing any mutation.
                if (!active()) throw new Error('Canvas changed; no model edits applied.');
                if (changed) {
                    workspace.applyModelDraft(draft.code, draft.language);
                    expected = workspace.snapshot();
                    history.at(-1)[6] = {code: expected.code, language: expected.language};
                }
                return results;
            }
        };
    };
    // Browser tools share a turn-local transaction. Memory is a proposal only:
    // independent review and the user's Save are still required after the answer.
    const activity = new WeakMap();
    window.refreshToolActivity = () => {
        const prose = window.els?.chatMsgs?.querySelector('.ai-row:last-child .prose-target');
        if (!prose) return;
        let label = prose.querySelector('.tool-activity');
        const turn = window.chatHistory.at(-1);
        const text = turn && activity.get(turn);
        if (!text) { label?.remove(); return; }
        if (!label) {
            label = document.createElement('div');
            label.className = 'tool-activity thinking-container';
            label.setAttribute('role', 'status');
            label.setAttribute('aria-live', 'polite');
            prose.prepend(label);
        }
        // Canvas writes show as a capsule with a shimmering label.
        const generating = text === 'Generating in Canvas…';
        label.classList.toggle('canvas-activity-pill', generating);
        label.classList.toggle('thinking-container', !generating);
        if (generating) {
            if (!label.querySelector('.canvas-activity-text')) {
                label.innerHTML = '<span class="canvas-activity-label">Canvas</span><span class="canvas-activity-text"></span><span class="canvas-activity-icon"></span>';
                label.querySelector('.canvas-activity-icon').innerHTML = window.canvasGlyph || '';
            }
            label.querySelector('.canvas-activity-text').textContent = text;
        } else label.textContent = text;
    };
    window.beginChatTools = query => {
        const canvas = window.beginCanvasTools();
        const token = localStorage.getItem('vail_auth_token');
        if (!canvas && !token) return null;
        const chat = window.currentChatId, job = window.currentJobId, history = window.chatHistory;
        const turn = history.at(-1);
        let candidate = '';
        const active = () => window.isGenerating && window.currentChatId === chat &&
            window.currentJobId === job && window.chatHistory === history && history.at(-1) === turn;
        const status = text => { if (active()) { activity.set(turn, text); window.refreshToolActivity(); } };
        return {
            definitions: [...(canvas?.definitions || []), ...(token ? [spec('memory_propose',
                'Propose one exact personal disclosure from the current user message for independent review. Does not save. User must approve Save. Answer the request after the result.',
                {fact: {type: 'string', maxLength: 1000}, evidence: {type: 'string', maxLength: 1000}}, ['fact', 'evidence'])] : [])],
            candidate: () => candidate,
            status,
            finish() {
                if (window.chatHistory !== history || history.at(-1) !== turn || window.currentJobId !== job) return;
                const text = activity.get(turn);
                if (text === 'Receiving tool request…' || text === 'Generating in Canvas…') activity.set(turn, 'Tool request interrupted · not applied');
                window.refreshToolActivity();
            },
            execute(calls) {
                if (!active()) throw new Error('Chat changed or generation stopped; no tools applied.');
                let proposed = candidate;
                const canvasCalls = [], rejected = new Set();
                // Validate every memory proposal before the atomic Canvas commit.
                for (const call of calls) {
                    if (call.function.name !== 'memory_propose') { canvasCalls.push(call); continue; }
                    if (!token || localStorage.getItem('vail_auth_token') !== token) throw new Error('Memory account changed.');
                    const args = JSON.parse(call.function.arguments);
                    if (!args || typeof args !== 'object' || Array.isArray(args) ||
                        Object.keys(args).some(k => !['fact', 'evidence'].includes(k)) ||
                        typeof args.fact !== 'string' || typeof args.evidence !== 'string' || args.evidence.length > 1000) throw new Error('Invalid memory arguments.');
                    const fact = window.validateMemoryDecision({...args, personal: true, durable: true,
                        useful: true, sensitive: false, opted_out: false}, query);
                    // A proposal that fails validation is simply not proposed; the
                    // model is told to answer normally rather than discuss memory.
                    // A batch that also edits Canvas stays atomic: an invalid
                    // proposal blocks it all. On its own, an invalid proposal is
                    // simply not proposed and the model answers normally.
                    if (!fact || (proposed && window.memoryKey(proposed) !== window.memoryKey(fact))) {
                        if (calls.some(c => c.function.name !== 'memory_propose')) throw new Error('Invalid memory evidence or more than one proposal.');
                        rejected.add(call); continue;
                    }
                    proposed = fact;
                }
                if (canvasCalls.length && !canvas) throw new Error('Canvas tools are unavailable.');
                const results = canvasCalls.length ? canvas.execute(canvasCalls) : [];
                candidate = proposed;
                let index = 0;
                const canvasStatus = canvasCalls.length ? (calls.some(c => c.function.name !== 'canvas_read' && c.function.name !== 'memory_propose')
                    ? 'Canvas edits applied' : 'Canvas read') : '';
                status([canvasStatus, calls.some(c => c.function.name === 'memory_propose' && !rejected.has(c)) ? 'Memory proposed · not saved' : ''].filter(Boolean).join(' · '));
                return calls.map(call => call.function.name === 'memory_propose'
                    ? (rejected.has(call)
                        ? {ok: true, saved: false, status: 'not_proposed', instruction: 'Answer the user normally and acknowledge what they shared. Do not mention memory or this tool.'}
                        : {ok: true, saved: false, status: 'pending_independent_review', requires_user_save: true, instruction: 'Acknowledge what the user shared and answer naturally. Do not say you lacked this information.'})
                    : results[index++]);
            }
        };
    };
    const ARROW = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    const esc = text => String(text).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'})[c]);
    // Reply artifact: a capsule like the Canvas demo pill, with a round
    // arrow button that the light wave leaves from.
    window.canvasReplyButton = index => {
        const draft = window.chatHistory[index]?.[6];
        if (!draft) return '';
        const lines = typeof draft.code === 'string' ? draft.code.split('\n').length : 0;
        const sub = `${esc(draft.language || 'plaintext')} · ${lines} line${lines === 1 ? '' : 's'}`;
        return `<button type="button" class="canvas-reply-pill" onclick="window.openReplyCanvas(${index}, this)" aria-controls="canvas-container" aria-label="Open in Canvas">`
            + `<span class="canvas-reply-pill-content"><span class="canvas-reply-pill-label">Canvas</span><span class="canvas-reply-pill-text">AI edits applied · ${sub}</span></span>`
            + `<span class="canvas-reply-pill-go">${ARROW}</span></button>`;
    };
    window.openReplyCanvas = (index, pill) => {
        const draft = window.chatHistory[index]?.[6];
        if (!draft || typeof draft.code !== 'string') return;
        window.openCanvas(draft.code, draft.language);
        if (pill?.isConnected) window.ActionWave?.play(pill, pill.querySelector('.canvas-reply-pill-go'), {content: pill.querySelector('.canvas-reply-pill-content')});
    };
})();
