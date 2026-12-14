// ─── Main Render Function ──────────────────────────────────────

window.render = () => {
    if (!window.els.chatMsgs) return;

    if (window.chatHistory.length === 0) {
        document.body.classList.add("chat-empty");
        if (window.els.welcome) window.els.welcome.style.display = 'flex';
        const greeting = window.__currentRandomGreeting || "How can I help you today?";
        if (window.els.greeting) window.els.greeting.innerText = greeting;
        window.els.chatMsgs.innerHTML = "";
        window.refreshFactChecks?.();
        window.updateChatTitleDisplay(null);
        return;
    }

    document.body.classList.remove("chat-empty");
    if (window.els.welcome) window.els.welcome.style.display = 'none';
    window.els.chatMsgs.innerHTML = "";

    let previousDate = null;
    window.chatHistory.forEach((pair, pairIdx) => {
        const [userMsg, responseText, feedback, timestamp, attachment, sources] = pair;
        const date = timestamp ? new Date(timestamp) : null;
        if (date && Number.isFinite(date.getTime())) {
            if (!previousDate || date.toDateString() !== previousDate.toDateString() || date - previousDate >= 30 * 60000) {
                const separator = document.createElement('time');
                separator.className = 'chat-date-separator';
                separator.dateTime = date.toISOString();
                separator.textContent = window.chatDateLabel(timestamp);
                window.els.chatMsgs.appendChild(separator);
            }
            previousDate = date;
        }

        // 1. Render USER Row
        // No entrance animation on rows — render() rebuilds the whole list, so
        // a per-row fade replays on EVERY message whenever anything re-renders
        // (the flash this removes). New turns get their motion from the
        // send-morph ghost instead (same seamless model as Astra's ai-panel).
        const userRow = document.createElement('div');
        userRow.className = 'user-row group';

        let attachmentHtml = '';
        const attachmentName = attachment ? String(attachment.name || '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])) : '';
        if (attachment && attachment.dataUrl) {
            if (attachment.isImage) {
                attachmentHtml = `
                    <div class="msg-attachment image-attachment mb-1 inline-block relative group/att">
                        <img src="${attachment.dataUrl}" alt="${attachmentName}"
                             onclick="window.openAttachmentFull(${pairIdx})"
                             class="max-w-[220px] max-h-[220px] rounded-lg object-cover cursor-zoom-in border border-zinc-200 dark:border-zinc-700">
                        <div class="absolute top-1 right-1 flex gap-1 opacity-0 group-hover/att:opacity-100 transition-opacity">
                            <button onclick="window.copyAttachment(${pairIdx})" title="Copy image" class="bg-black/60 hover:bg-black/80 text-white rounded-md p-1 cursor-pointer"><i data-feather="copy" class="w-3 h-3"></i></button>
                            <button onclick="window.downloadAttachment(${pairIdx})" title="Download" class="bg-black/60 hover:bg-black/80 text-white rounded-md p-1 cursor-pointer"><i data-feather="download" class="w-3 h-3"></i></button>
                        </div>
                    </div>`;
            } else {
                attachmentHtml = `
                    <div class="msg-attachment file-attachment mb-1 inline-flex items-center gap-2 px-2 py-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs">
                        <span class="w-8 h-8 rounded bg-zinc-200 dark:bg-zinc-700 flex items-center justify-center"><i data-feather="file-text" class="w-4 h-4"></i></span>
                        <span class="flex flex-col leading-tight">
                            <span class="max-w-[180px] truncate font-medium">${attachmentName}</span>
                            <span class="text-[10px] text-zinc-500 dark:text-zinc-400">${((attachment.size||0)/1024).toFixed(1)} KB</span>
                        </span>
                        <button onclick="window.copyAttachment(${pairIdx})" title="Copy text" class="ml-1 text-zinc-500 hover:text-zinc-900 dark:hover:text-white cursor-pointer"><i data-feather="copy" class="w-3.5 h-3.5"></i></button>
                        <button onclick="window.downloadAttachment(${pairIdx})" title="Download" class="text-zinc-500 hover:text-zinc-900 dark:hover:text-white cursor-pointer"><i data-feather="download" class="w-3.5 h-3.5"></i></button>
                    </div>`;
            }
        }

        userRow.innerHTML = `
            <div class="user-bubble-container">
                <div class="user-msg-bubble">
                    ${attachmentHtml}
                    <div class="prose-target">${window.safeMarkdown(userMsg)}</div>
                </div>
                <div class="user-msg-actions">
                    <span class="msg-timestamp">${window.formatDate(timestamp)}</span>
                    <button onclick="window.copyUserMsg(${pairIdx}, this)" title="Copy" class="user-msg-action-btn"><i data-feather="copy"></i></button>
                    <button onclick="window.editMsg(${pairIdx})" title="Edit" class="user-msg-action-btn"><i data-feather="edit-2"></i></button>
                </div>
            </div>
        `;
        window.els.chatMsgs.appendChild(userRow);

        // 2. Render AI Row (if exists or generating)
        const isLast = pairIdx === window.chatHistory.length - 1;
        if (responseText !== null || (isLast && window.isGenerating)) {
            const aiRow = document.createElement('div');
            aiRow.className = 'ai-row';
            
            let contentHtml = "";
            const _modelName = window.currentModel ? window.currentModel.name : '';

            // New unified thinking indicator — shimmer-gradient text reading
            // "Lorne is thinking". Shown before any tokens arrive (replaces
            // the old "Thinking…" placeholder + duplicate generating header).
            if (responseText === null && isLast && window.isGenerating) {
                const label = window.searchActivityActive ? 'searching the web...' :
                    (window.thinkingLabel ? window.thinkingLabel() : 'Lorne is thinking');
                contentHtml = `<div class="thinking-container" role="status"><span class="thinking-text-gradient">${label}</span></div>`;
            } else if (responseText) {
                const { thought, content } = window.parseThought(responseText);
                if (thought) {
                    contentHtml += `
                        <div class="thought-container">
                            <button type="button" class="thought-header" aria-expanded="false" data-reasoning-active="${isLast && window.isGenerating && window.isInsideThought(responseText)}" onclick="window.toggleThought(this)">
                                <span>${isLast && window.isGenerating && window.isInsideThought(responseText) ? 'Thinking…' : 'Thought process'}</span>
                                <i data-feather="chevron-down" class="w-3 h-3 transition-transform duration-200 chevron-icon" style="transform: rotate(0deg)"></i>
                            </button>
                            <div class="thought-content" inert>
                                <div class="thought-body">${window.renderThought(thought)}</div>
                            </div>
                        </div>`;
                }
                contentHtml += `<div class="main-response-content">${window.safeMarkdown(window.sanitizeText(content.replace(/<\/(?:think|thought)>/gi, '')))}</div>`;
            }

            contentHtml += window.canvasReplyButton?.(pairIdx) || '';
            aiRow.innerHTML = `
                <div class="ai-bubble-container group" data-fact-check-pair="${pairIdx}">
                    <div class="prose-target">${contentHtml}</div>
                    ${(responseText && (!isLast || !window.isGenerating)) ? `
                    <div class="ai-msg-actions">
                        <div class="ai-actions-left">
                            <button onclick="window.copyMsg(${pairIdx}, this)" class="ai-action-btn" title="Copy"><i data-feather="copy" class="w-4 h-4"></i></button>
                            <button onclick="window.regenMsg(${pairIdx})" class="ai-action-btn" title="Regenerate"><i data-feather="rotate-cw" class="w-4 h-4"></i></button>
                            ${window.factCheckButton?.(pairIdx) || ''}
                            ${window.sourcesButton(pairIdx)}
                        </div>
                        <div class="ai-actions-right">
                            <button onclick="window.sendFeedback(${pairIdx}, 'good', this)" class="ai-action-btn feedback-btn" style="${feedback === 'good' ? 'color:#22c55e' : ''}" title="Good response"><i data-feather="thumbs-up" class="w-4 h-4"></i></button>
                            <button onclick="window.sendFeedback(${pairIdx}, 'bad', this)" class="ai-action-btn feedback-btn" style="${feedback === 'bad' ? 'color:#ef4444' : ''}" title="Bad response"><i data-feather="thumbs-down" class="w-4 h-4"></i></button>
                            <span class="msg-timestamp ai-timestamp">${window.formatDate(timestamp)}</span>
                        </div>
                    </div>` : ''}
                    ${(isLast && window.isGenerating) ? `<div class="book-flip-lane"><div class="book-flipper"><svg viewBox="0 0 24 24"><path d="M12 6 C10 4.5,6.5 4.5,4.5 6 L4.5 18.5 C6.5 17,10 17,12 18.5 C14 17,17.5 17,19.5 18.5 L19.5 6 C17.5 4.5,14 4.5,12 6 Z"/><path d="M12 6 L12 18.5"/><path class="book-page" d="M12 6 C14 4.5,17.5 4.5,19.5 6 L19.5 18.5 C17.5 17,14 17,12 18.5 Z"/></svg></div></div>` : ''}
                </div>
            `;
            window.els.chatMsgs.appendChild(aiRow);
            if (isLast && window.isGenerating && responseText) {
                const disclosure = aiRow.querySelector('.thought-container');
                if (disclosure) window.syncThoughtStatus(disclosure, window.isInsideThought(responseText), window.parseThought(responseText).thought || '');
            }
            window.applyContentFeatures(aiRow);
            window.linkReplySources(aiRow, pairIdx);
        }
    });

    window.refreshFactChecks?.();
    window.refreshToolActivity?.();
    feather.replace({ 'stroke-width': 2, 'width': 16, 'height': 16 });
    window.refreshChatActionGlass?.(window.els.chatMsgs);
    if (!window.isGenerating) {
        window.els.chatCont.scrollTop = window.els.chatCont.scrollHeight;
    }

    const currentTitle = window.allChats[window.currentChatId]?.title;
    window.updateChatTitleDisplay(currentTitle);
};

window.formatTokenCount = (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
};
