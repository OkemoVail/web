// Chat is the entry point; code opens only through an explicit action.
(() => {
    'use strict';
    const main = document.querySelector('body[data-page="chat"] > main');
    const panel = document.getElementById('canvas-container');
    if (!main || !panel) return;
    const workspace = document.createElement('section');
    workspace.id = 'lorne-workspace';
    workspace.setAttribute('aria-label', 'Conversation and Canvas');
    workspace.innerHTML = '<div class="workspace-panes"></div>';
    main.before(workspace);
    workspace.firstChild.append(main, panel);
    document.body.classList.add('chat-workspace', 'chat-code');
    const openButton = document.createElement('button');
    openButton.id = 'workspace-open-code';
    openButton.type = 'button';
    openButton.innerHTML = window.canvasGlyph + '<span>Canvas</span>';
    openButton.querySelector('span').textContent = 'Canvas';
    openButton.setAttribute('aria-label', 'Open Canvas');
    openButton.setAttribute('aria-controls', 'canvas-container');
    openButton.setAttribute('aria-expanded', 'false');
    document.getElementById('top-left-chat-title').append(openButton);
    const fallback = document.createElement('textarea');
    fallback.id = 'canvas-code-fallback';
    fallback.setAttribute('aria-label', 'Canvas document');
    fallback.spellcheck = false;
    document.getElementById('canvas-editor-container').prepend(fallback);
    const status = document.createElement('span');
    status.id = 'canvas-save-state';
    status.setAttribute('role', 'status');
    status.textContent = 'Local Canvas draft';
    panel.append(status);

    // Sandboxed Python Run & Verify-and-Fix controls inside Canvas
    const outputBox = document.createElement('div');
    outputBox.id = 'canvas-sandbox-output';
    outputBox.hidden = true;
    outputBox.style.cssText = 'border-top:1px solid var(--border,#e4e4e7);background:rgba(0,0,0,0.03);padding:10px 12px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;max-height:190px;overflow:auto;white-space:pre-wrap;line-height:1.45;';
    status.before(outputBox);

    const toolbarActions = panel.firstElementChild?.querySelector('div.flex');
    const runBtn = document.createElement('button');
    runBtn.id = 'canvas-run-python-btn';
    runBtn.type = 'button';
    runBtn.textContent = 'Run';
    runBtn.title = 'Run Python in sandbox';
    runBtn.style.cssText = 'padding:4px 9px;border-radius:6px;font-size:12px;font-weight:500;cursor:pointer;border:1px solid currentColor;opacity:0.85;background:transparent;';

    const fixBtn = document.createElement('button');
    fixBtn.id = 'canvas-verify-fix-btn';
    fixBtn.type = 'button';
    fixBtn.textContent = 'Verify & Fix';
    fixBtn.title = 'Run Python in sandbox and auto-fix errors with Lorne';
    fixBtn.style.cssText = 'padding:4px 9px;border-radius:6px;font-size:12px;font-weight:500;cursor:pointer;border:1px solid currentColor;opacity:0.85;background:transparent;margin-right:4px;';

    function isPythonCanvas() {
        const l = String(window.currentCanvasLang || '').toLowerCase();
        if (l === 'python' || l === 'py') return true;
        const c = String(window.currentCanvasCode || '');
        return /^\s*(def |class |import |from |print\()/m.test(c);
    }
    function syncSandboxButtons() {
        const show = isPythonCanvas();
        runBtn.hidden = !show;
        fixBtn.hidden = !show;
    }
    function showSandboxOutput(ok, header, body) {
        outputBox.hidden = false;
        outputBox.style.color = ok ? '#15803d' : '#b91c1c';
        outputBox.textContent = header + (body ? '\n' + body : '');
    }
    function applyCanvasCode(newCode) {
        window.currentCanvasCode = newCode;
        fallback.value = newCode;
        if (window.monacoEditorInstance && window.monacoEditorInstance.getValue() !== newCode) {
            window.monacoEditorInstance.setValue(newCode);
        }
        save();
    }
    async function callSandbox(endpoint, busyLabel) {
        const chatId = window.currentChatId;
        const code = window.currentCanvasCode || '';
        if (!code.trim()) {
            showSandboxOutput(false, 'Canvas is empty.', '');
            return;
        }
        runBtn.disabled = true;
        fixBtn.disabled = true;
        status.textContent = busyLabel;
        try {
            const baseUrl = window.getOpenAIClient ? await window.getOpenAIClient() : window.location.origin;
            const res = await fetch(baseUrl + endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ code, language: 'python' })
            });
            const data = await res.json();
            if (window.currentChatId !== chatId || window.currentCanvasCode !== code) return;
            if (endpoint.endsWith('/verify_fix')) {
                const run = data.run || {};
                if (data.repaired && typeof data.code === 'string') {
                    applyCanvasCode(data.code);
                    const out = (run.stdout || '').trim();
                    showSandboxOutput(true, `Fixed & verified (${run.elapsed_ms ?? 0}ms)`, out || '(no stdout)');
                    status.textContent = 'Auto-fixed & verified';
                } else if (data.ok) {
                    const out = (run.stdout || '').trim();
                    showSandboxOutput(true, `Passed (${run.elapsed_ms ?? 0}ms)`, out || '(no stdout)');
                    status.textContent = 'Verified OK';
                } else {
                    const err = (run.stderr || data.error || 'Execution failed').trim();
                    showSandboxOutput(false, `Failed after ${(data.attempts || []).length - 1} fix attempt(s)`, err);
                    status.textContent = 'Verification failed';
                }
            } else {
                const out = (data.stdout || '').trim();
                const err = (data.stderr || '').trim();
                if (data.ok) {
                    showSandboxOutput(true, `Passed (${data.elapsed_ms ?? 0}ms)`, out || '(no stdout)');
                    status.textContent = 'Run passed';
                } else {
                    showSandboxOutput(false, `Exit ${data.returncode ?? -1} (${data.elapsed_ms ?? 0}ms)`, [out, err].filter(Boolean).join('\n'));
                    status.textContent = 'Run failed';
                }
            }
        } catch (err) {
            if (window.currentChatId !== chatId) return;
            showSandboxOutput(false, 'Sandbox request failed', String(err));
            status.textContent = 'Sandbox unavailable';
        } finally {
            runBtn.disabled = false;
            fixBtn.disabled = false;
            window.monacoEditorInstance?.layout();
        }
    }
    runBtn.addEventListener('click', () => callSandbox('/api/code/run', 'Running Python...'));
    fixBtn.addEventListener('click', () => callSandbox('/api/code/verify_fix', 'Verifying & auto-fixing...'));
    if (toolbarActions) {
        toolbarActions.prepend(runBtn, fixBtn);
    }
    // Canvas belongs to a conversation, never the old browser-wide draft.
    // Leave that legacy storage key untouched rather than assigning it to a chat.
    const drafts = new Map();
    let modelUndo = null;
    const undoButton = document.createElement('button');
    undoButton.type = 'button';
    undoButton.id = 'canvas-undo-model-btn';
    undoButton.className = 'code-copy-btn code-open-canvas-btn';
    undoButton.textContent = 'Undo AI edit';
    undoButton.hidden = true;
    toolbarActions?.prepend(undoButton);
    undoButton.onclick = () => {
        if (!modelUndo) return;
        const draft = modelUndo;
        modelUndo = null; undoButton.hidden = true;
        window.ChatCodeWorkspace.open(draft.code, draft.language);
    };
    let restoring = false;
    fallback.value = window.currentCanvasCode;
    let opened = false;
    let previewTimer;
    let animations = [];
    let returnFocus = openButton;
    const aliases = {js:'javascript', ts:'typescript', py:'python', text:'plaintext', txt:'plaintext', md:'markdown', document:'markdown'};
    function save() {
        if (restoring) return;
        drafts.set(window.currentChatId, window.ChatCodeWorkspace.snapshot());
        const chatId = window.currentChatId;
        status.textContent = 'Saving Canvas…';
        Promise.resolve(window.save?.()).then(saved => {
            if (window.currentChatId === chatId) status.textContent = saved === false
                ? 'Not saved · download a copy' : 'Canvas saved with this chat';
        });
        syncSandboxButtons();
        clearTimeout(previewTimer);
        if (opened) previewTimer = setTimeout(() => window.updateCanvasPreview(), 180);
    }
    function motionAllowed() {
        return !navigator.webdriver && !matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    function layout(animate = false) {
        animations.forEach(a => a.cancel()); animations = [];
        // Reflow the panes, then move foreground anchors to their new positions.
        // Scaling the whole chat stretched every glyph/control during the split.
        const anchors = [...main.querySelectorAll('#top-left-chat-title button, #welcome-greeting, #chat-composer-dock, #chat-messages .user-msg-bubble, #chat-messages .ai-bubble-container')];
        const before = anchors.map(element => element.getBoundingClientRect());
        workspace.dataset.view = opened ? (innerWidth >= 1100 ? 'both' : 'code') : 'chat';
        panel.hidden = !opened;
        panel.inert = !opened;
        main.inert = opened && innerWidth < 1100;
        document.body.classList.toggle('code-pane-only', opened && innerWidth < 1100);
        openButton.setAttribute('aria-expanded', String(opened));
        openButton.setAttribute('aria-label', opened ? 'Close Canvas' : 'Open Canvas');
        // On narrow screens the chat header is hidden; keep the same toggle reachable.
        if (opened && innerWidth < 1100) panel.firstElementChild.prepend(openButton);
        else document.getElementById('top-left-chat-title').append(openButton);
        dispatchEvent(new Event('workspace-layout'));
        window.monacoEditorInstance?.layout();
        window.updateUI?.();
        if (animate && motionAllowed()) {
            anchors.forEach((element, index) => {
                const after = element.getBoundingClientRect();
                const from = before[index];
                if (!from.width || !after.width) return;
                const dx = (from.left + from.width / 2) - (after.left + after.width / 2);
                const dy = from.top - after.top;
                if (Math.abs(dx) + Math.abs(dy) < .5) return;
                animations.push(element.animate([
                    {transform:`translate(${dx}px, ${dy}px)`}, {transform:'none'}
                ], {duration:320, easing:'cubic-bezier(.4,0,.2,1)'}));
            });
            if (opened) animations.push(panel.animate([
                {opacity:0, transform:'translateX(24px)'}, {opacity:1, transform:'none'}
            ], {duration:320, easing:'cubic-bezier(.4,0,.2,1)'}));
            else if (innerWidth < 1100) animations.push(main.animate([{opacity:0,transform:'translateX(-12px)'},{opacity:1,transform:'none'}],{duration:240,easing:'ease-in-out'}));
            Promise.all(animations.map(a => a.finished)).then(() => dispatchEvent(new Event('workspace-layout'))).catch(() => {});
        }
    }
    function setLanguage(lang) {
        window.currentCanvasLang = aliases[lang] || lang || 'plaintext';
        const model = window.monacoEditorInstance?.getModel();
        if (model && window.monaco) monaco.editor.setModelLanguage(model, window.currentCanvasLang);
        syncSandboxButtons();
    }
    window.ChatCodeWorkspace = {
        snapshot() { return { code: window.currentCanvasCode, language: window.currentCanvasLang, open: opened }; },
        restore(chat) {
            window.ActionLight?.clear(panel);
            restoring = true;
            modelUndo = null; undoButton.hidden = true;
            clearTimeout(previewTimer);
            const saved = chat?.canvas || drafts.get(window.currentChatId);
            window.currentCanvasCode = typeof saved?.code === 'string' ? saved.code : '';
            setLanguage(saved?.language || 'plaintext');
            fallback.value = window.currentCanvasCode;
            window.monacoEditorInstance?.setValue(window.currentCanvasCode);
            opened = saved?.open === true;
            outputBox.hidden = true;
            const preview = document.getElementById('canvas-preview');
            preview.srcdoc = '';
            delete preview.dataset.previewSignature;
            layout();
            if (opened) {
                initMonacoEditor();
                window.updateCanvasPreview();
                document.getElementById('canvas-editor-container').classList.remove('hidden');
            }
            status.textContent = 'Canvas for this chat';
            restoring = false;
        },
        toggle() { if (opened) this.close(); else this.open(); },
        context() { return opened ? { code: window.currentCanvasCode, language: window.currentCanvasLang } : null; },
        applyModelDraft(code, language) {
            if (!modelUndo) modelUndo = this.snapshot();
            undoButton.hidden = false;
            this.open(code, language);
            status.textContent = 'AI edits applied · Undo available';
            window.ActionLight?.sweep(panel);
        },
        open(code, lang) {
            returnFocus = document.activeElement;
            if (typeof code === 'string') window.currentCanvasCode = code;
            setLanguage(lang || window.currentCanvasLang);
            fallback.value = window.currentCanvasCode;
            opened = true; layout(true);
            window.updateCanvasPreview();
            initMonacoEditor();
            if (window.monacoEditorInstance && window.monacoEditorInstance.getValue() !== window.currentCanvasCode) window.monacoEditorInstance.setValue(window.currentCanvasCode);
            document.getElementById('canvas-editor-container').classList.remove('hidden');
            save();
        },
        close() {
            window.ActionLight?.clear(panel);
            clearTimeout(previewTimer);
            document.getElementById('canvas-preview').srcdoc = '';
            delete document.getElementById('canvas-preview').dataset.previewSignature;
            opened = false; layout(true); save();
            (returnFocus?.isConnected && !returnFocus.closest('[inert]') ? returnFocus : openButton).focus({preventScroll:true});
        },
        edited: save,
        editorReady() { fallback.hidden = true; setLanguage(window.currentCanvasLang); }
    };
    fallback.addEventListener('input', () => { window.currentCanvasCode = fallback.value; save(); });
    openButton.addEventListener('click', () => window.ChatCodeWorkspace.toggle());
    panel.addEventListener('keydown', e => { if (e.key === 'Escape' && !window.monacoEditorInstance?.hasTextFocus()) window.closeCanvas(); });
    addEventListener('resize', () => layout());
    matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', () => layout());
    syncSandboxButtons();
    layout();
})();
