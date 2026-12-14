// ─── Streaming & Typewriter Display ────────────────────────────

// Ephemeral activity comes from the server, not the manual Search toggle.
window.setSearchActivity = (active) => {
    window.searchActivityActive = !!active;
    const prose = window.els.chatMsgs.querySelector('.ai-row:last-child .prose-target');
    if (!prose) return;
    let placeholder = prose.querySelector('.thinking-container:not(.tool-activity)');
    if (!placeholder && active) {
        placeholder = document.createElement('div');
        placeholder.className = 'thinking-container';
        const label = document.createElement('span');
        label.className = 'thinking-text-gradient';
        placeholder.appendChild(label);
        prose.prepend(placeholder);
    }
    if (placeholder) {
        placeholder.setAttribute('role', 'status');
        placeholder.querySelector('span').textContent = active ? 'searching the web...' :
            (window.thinkingLabel ? window.thinkingLabel() : 'Thinking…');
    }
};

window.updateAssistantDisplay = (text, isFinal = false) => {
    const lastProse = window.els.chatMsgs.querySelector('.ai-row:last-child .prose-target');
    if (!lastProse) return;
    const thinkingPlaceholder = lastProse.querySelector('.thinking-container:not(.tool-activity)');
    if (thinkingPlaceholder) thinkingPlaceholder.remove();
    window.refreshToolActivity?.();

    if (isFinal) {
        // Rendering strips proposals only. Network completion owns independent
        // review, so typewriter finalization cannot bypass it or submit twice.
        const memoryResult = window.extractMemorySuggestions(text, window.chatHistory.at(-1)?.[0] || '');
        if (memoryResult.text !== text) {
            text = memoryResult.text;
            window.typedResponseText = text;
            if (window.chatHistory.length > 0) window.chatHistory[window.chatHistory.length - 1][1] = text;
        }

        const genHeader = lastProse.querySelector('.model-generating-header');
        if (genHeader) {
            genHeader.classList.add('done');
            setTimeout(() => genHeader.remove(), 420);
        }
    }

    const { thought, content } = window.parseThought(text);

    let thoughtContainer = lastProse.querySelector('.thought-container');
    if (thought) {
        if (!thoughtContainer) {
            const thoughtHtml = `
                <div class="thought-container">
                    <button type="button" class="thought-header" aria-expanded="false" onclick="window.toggleThought(this)">
                        <span>THINKING</span>
                        <i data-feather="chevron-down" class="w-3 h-3 chevron-icon"></i>
                    </button>
                    <div class="thought-content" inert>
                        <div class="thought-body"></div>
                    </div>
                </div>`;
            lastProse.insertAdjacentHTML('afterbegin', thoughtHtml);
            feather.replace({ 'stroke-width': 2, 'width': 16, 'height': 16 }, lastProse.querySelector('.thought-header'));
            thoughtContainer = lastProse.querySelector('.thought-container');
        }
        const body = thoughtContainer.querySelector('.thought-body');
        if (body) body.innerHTML = window.renderThought(thought);
        window.syncThoughtStatus(thoughtContainer, !isFinal && window.isInsideThought(text), thought);
    }

    let mainContentDiv = lastProse.querySelector('.main-response-content');
    if (!mainContentDiv) {
        mainContentDiv = document.createElement('div');
        mainContentDiv.className = 'main-response-content';
        lastProse.appendChild(mainContentDiv);
    }
    const visibleContent = content
        .replace(/<\/(?:think|thought)>/gi, '')
        .replace(/<(?:\/?(?:t(?:h(?:i(?:n(?:k)?)?)?)?|thought))?$/i, '')
        .replace(/<remember>[\s\S]*?<\/remember>/gi, '')
        .replace(/<remember>[^]*$/i, '')
        .trim();
    if (visibleContent) {
        const displayContent = !isFinal ? window.ensureClosedCodeBlocks(window.sanitizeText(visibleContent)) : window.sanitizeText(visibleContent);
        mainContentDiv.innerHTML = window.safeMarkdown(displayContent);
        window.applyContentFeatures(mainContentDiv);
    } else {
        mainContentDiv.replaceChildren();
    }
    if (isFinal) {
        const artifact = window.canvasReplyButton?.(window.chatHistory.length - 1);
        if (artifact && !lastProse.querySelector('.canvas-tool-artifact')) {
            const holder = document.createElement('div');
            holder.className = 'canvas-tool-artifact';
            holder.innerHTML = artifact;
            lastProse.appendChild(holder);
        }
    }
    window.els.chatCont.scrollTop = window.els.chatCont.scrollHeight;
};

window.startTypewriter = () => {
    if (window.typeInterval) return;
    const historyRef = window.chatHistory;
    window.typeInterval = setInterval(() => {
        // Self-clear if the user switched/edited chats mid-drain — this
        // interval belongs to the chat that started it.
        if (window.chatHistory !== historyRef) {
            clearInterval(window.typeInterval);
            window.typeInterval = null;
            return;
        }
        if (window.streamQueue.length === 0) {
            if (!window.isGenerating) {
                clearInterval(window.typeInterval);
                window.typeInterval = null;
                window.updateAssistantDisplay(window.typedResponseText, true);
                if (typeof window.finalizeLastAIMessage === 'function') {
                    try { window.finalizeLastAIMessage(); } catch (e) { console.error('finalizeLastAIMessage failed:', e); }
                }
            }
            return;
        }
        // Adaptive drain: floor = the classic typewriter speed; when the queue
        // outruns the floor, accelerate proportionally (backlog drains in ~6
        // ticks), capped at 50 chars/tick (1000 chars/s) so it never "dumps".
        const speedFloor = window.isInsideThought(window.typedResponseText) ? window.TYPE_SPEED_THOUGHT : window.TYPE_SPEED_MAIN;
        window.charAccu += Math.min(Math.max(speedFloor / 20, window.streamQueue.length / 6), 50);
        let charsAdded = 0;
        while (window.charAccu >= 1 && window.streamQueue.length > 0) {
            window.typedResponseText += window.streamQueue[0];
            window.streamQueue = window.streamQueue.substring(1);
            window.charAccu -= 1;
            charsAdded++;
        }
        if (charsAdded > 0) {
            if (window.chatHistory.length > 0) {
                window.chatHistory[window.chatHistory.length - 1][1] = window.typedResponseText;
            }
            window.updateAssistantDisplay(window.typedResponseText);
        }
    }, 50);
};
