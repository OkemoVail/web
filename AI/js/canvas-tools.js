// Canvas-only client tools. No filesystem, shell, network or preview execution.
(() => {
    'use strict';
    const MAX = 24000;
    const ARROW = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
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
