// ─── Content Features (KaTeX, canvas-pill code blocks) ────────

window.applyContentFeatures = (el) => {
    if (!el) return;
    // Plain fallback must stay text, not be reinterpreted as math/code/HTML by
    // downstream enhancements. Reasoning's separate safe renderer is unchanged.
    if (el.matches('.safe-markdown-plain') || el.querySelector('.safe-markdown-plain')) return;
    el.innerHTML = el.innerHTML.replace(/\$\$([\s\S]+?)\$\$/g, (_, f) => `<div class="katex-display">${katex.renderToString(f, { displayMode: true, throwOnError: false })}</div>`);

    // Pre-scan: if any code block looks like HTML (or any code while generating),
    // force-enable canvas so the toggle, plus indicator, and menu stay in sync.
    let hasHtmlCode = false;
    el.querySelectorAll('pre code').forEach(c => {
        const langClass = Array.from(c.classList).find(cn => cn.startsWith('language-'));
        const lng = langClass ? langClass.replace('language-', '').toLowerCase() : '';
        if (lng === 'html' || lng === 'xhtml' || /<\s*(html|!doctype|body|div|head)/i.test(c.innerText || '')) {
            hasHtmlCode = true;
        }
    });
    if (!window.ChatCodeWorkspace && hasHtmlCode && window.canvasEnabled === false) {
        window.canvasEnabled = true;
        try { localStorage.setItem('oaky_canvas_enabled', 'true'); } catch (e) {}
        if (window.updateUI) window.updateUI();
    }

    const canvasOn = window.ChatCodeWorkspace
        ? !!window.canvasEnabled || !!window.ChatCodeWorkspace.context()
        : window.canvasEnabled !== false;
    let firstCodeForCanvas = null;

    el.querySelectorAll('pre').forEach(pre => {
        if (pre.parentElement && pre.parentElement.classList.contains('code-window')) return;

        const codeEl = pre.querySelector('code');
        let lang = 'code';
        if (codeEl) {
            const langClass = Array.from(codeEl.classList).find(c => c.startsWith('language-'));
            if (langClass) lang = langClass.replace('language-', '');
        }
        const codeText = codeEl ? codeEl.textContent : pre.textContent;
        const trimmed = (codeText || '').trim();
        if (!trimmed) return;

        if (canvasOn) {
            if (firstCodeForCanvas === null) firstCodeForCanvas = trimmed;

            const isGenerating = !!window.isGenerating;
            const isDoc = lang === 'document' || lang === 'markdown' || lang === 'text' || lang === 'word';
            const title = lang === 'html' ? 'Simple Website'
                : isDoc ? 'Text Document'
                : lang === 'code' ? 'Code Artifact'
                : (lang.charAt(0).toUpperCase() + lang.slice(1)) + ' Snippet';

            const iconSvg = window.canvasGlyph || (isDoc && feather.icons['file-text']
                ? feather.icons['file-text'].toSvg({ class: 'w-5 h-5' })
                : (feather.icons.code)
                ? feather.icons.code.toSvg({ class: 'w-5 h-5' })
                : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>');

            const pill = document.createElement('button');
            pill.type = 'button';
            pill.className = 'canvas-pill' + (isGenerating ? ' generating' : '');
            pill.dataset.lang = lang;
            pill.setAttribute('aria-label', 'Open ' + title + ' in Canvas');
            
            const formattedTime = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) + ', ' + new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });

            pill.innerHTML = `
                <div class="canvas-pill-left-content">
                    <span class="canvas-pill-icon">${iconSvg}</span>
                    <span class="canvas-pill-text">
                        <span class="canvas-pill-title">${title}</span>
                        <span class="canvas-pill-sub">${isGenerating ? 'Generating…' : formattedTime}</span>
                    </span>
                </div>
                <span class="canvas-pill-open-btn" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18"><path d="M12 19V5M5 12l7-7 7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
            `;
            const captured = codeText;
            pill.addEventListener('click', () => {
                if (window.openCanvas) window.openCanvas(captured, lang);
                if (!pill.classList.contains('generating')) {
                    window.ActionWave?.play(pill, pill.querySelector('.canvas-pill-open-btn'), {
                        content: pill.querySelector('.canvas-pill-left-content')
                    });
                }
            });
            pre.replaceWith(pill);
            return;
        }

        // Fallback: classic code-window rendering when canvas is disabled
        const wrapper = document.createElement('div');
        wrapper.className = 'code-window';

        const header = document.createElement('div');
        header.className = 'code-header';
        header.innerHTML = `
            <div class="code-header-left">
                <div class="language-label">${lang}</div>
            </div>
            <div class="code-header-right"></div>
        `;

        const copyBtn = document.createElement('button');
        copyBtn.className = 'code-copy-btn';
        copyBtn.innerHTML = feather.icons.copy.toSvg({ class: 'w-4 h-4' });
        copyBtn.title = 'Copy code';
        copyBtn.onclick = () => {
            navigator.clipboard.writeText(codeText);
            window.getButtonContent(copyBtn).innerHTML = feather.icons.check.toSvg({ class: 'w-4 h-4' });
            copyBtn.classList.add('text-green-500');
            setTimeout(() => {
                window.getButtonContent(copyBtn).innerHTML = feather.icons.copy.toSvg({ class: 'w-4 h-4' });
                copyBtn.classList.remove('text-green-500');
            }, 2000);
        };

        header.querySelector('.code-header-right').appendChild(copyBtn);
        const openBtn = document.createElement('button');
        openBtn.type = 'button';
        openBtn.className = 'code-copy-btn code-open-canvas-btn';
        openBtn.innerHTML = (window.canvasGlyph || '') + '<span>Open in Canvas</span>';
        openBtn.setAttribute('aria-controls', 'canvas-container');
        openBtn.onclick = () => window.openCanvas(codeText, lang);
        header.querySelector('.code-header-right').appendChild(openBtn);

        pre.parentNode.insertBefore(wrapper, pre);
        wrapper.appendChild(header);
        wrapper.appendChild(pre);
    });

    // Auto-open canvas with the first detected code block while generating
    if (!window.ChatCodeWorkspace && canvasOn && firstCodeForCanvas && window.isGenerating && window.openCanvas) {
        window.openCanvas(firstCodeForCanvas);
    }
};
