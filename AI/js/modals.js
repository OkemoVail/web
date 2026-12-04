// ─── Modals (confirm, prompt, toast) ───────────────────────────
let chatDialogSequence = 0;
function prepareChatDialog(overlay, close) {
    const card = overlay.querySelector('.custom-modal-card');
    const title = overlay.querySelector('.custom-modal-title');
    title.id = `chat-dialog-title-${++chatDialogSequence}`;
    card.setAttribute('role', 'dialog');
    card.setAttribute('aria-modal', 'true');
    card.setAttribute('aria-labelledby', title.id);
    const previous = document.activeElement;
    overlay.addEventListener('keydown', event => {
        if (event.key === 'Escape') { event.preventDefault(); close(); }
        if (event.key === 'Tab') {
            const controls = Array.from(card.querySelectorAll('button:not(:disabled),input')).filter(element => element.getClientRects().length);
            const first = controls[0], last = controls[controls.length - 1];
            if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
            else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
        }
    });
    return () => { if (previous?.isConnected) previous.focus({ preventScroll: true }); };
}

window.showToast = (message, duration = 4000) => {
    if (typeof window.showInputNotice === 'function') {
        window.showInputNotice(message);
        return;
    }
    // Fallback for when the input stack isn't available yet (e.g. early boot)
    const toast = document.createElement('div');
    toast.style.cssText = [
        'position:fixed', 'bottom:24px', 'right:24px', 'z-index:var(--z-toast)',
        'display:flex', 'align-items:center', 'gap:10px', 'padding:10px 14px',
        'border-radius:14px', 'background:var(--input-bg,#f4f4f5)',
        'border:1px solid color-mix(in srgb,var(--accent-color,#3b82f6) 30%,transparent)',
        'font-size:13px', 'font-weight:500', 'color:#71717a',
        'box-shadow:0 4px 24px rgba(0,0,0,0.10)', 'max-width:320px',
        'pointer-events:auto', 'opacity:0', 'transform:translateY(8px)',
        'transition:opacity 0.22s var(--ease-smooth),transform 0.22s var(--ease-smooth)',
    ].join(';');
    const dismiss = () => { toast.style.opacity = '0'; toast.style.transform = 'translateY(8px)'; setTimeout(() => toast.remove(), 250); };
    toast.innerHTML = `<span style="flex:1;min-width:0;">${message}</span><button style="flex-shrink:0;background:none;border:none;cursor:pointer;padding:2px 0 2px 4px;color:#a1a1aa;" title="Dismiss"><i data-feather="x" style="width:14px;height:14px;"></i></button>`;
    toast.querySelector('button').addEventListener('click', dismiss);
    document.body.appendChild(toast);
    if (window.feather) feather.replace({ 'stroke-width': 2.5 });
    requestAnimationFrame(() => requestAnimationFrame(() => { toast.style.opacity = '1'; toast.style.transform = 'translateY(0)'; }));
    let timer = setTimeout(dismiss, duration);
    toast.addEventListener('mouseenter', () => clearTimeout(timer));
    toast.addEventListener('mouseleave', () => { timer = setTimeout(dismiss, 1500); });
};

window.showCustomConfirm = (title, message, onConfirm, isDanger = false) => {
    const overlay = document.createElement('div');
    overlay.className = 'custom-modal-overlay';
    overlay.innerHTML = `
        <div class="custom-modal-card compact-dialog-motion" data-liquid-design="surface" data-liquid-design-independent data-liquid-design-static-actions>
            <div class="custom-modal-title">${title}</div>
            <div class="custom-modal-message">${message}</div>
            <div class="custom-modal-actions">
                <button class="modal-btn modal-btn-cancel skuo skuo-neutral" data-liquid-design data-liquid-design-independent>Cancel</button>
                <button class="modal-btn modal-btn-primary ${isDanger ? 'modal-btn-danger skuo' : 'modal-btn-confirm skuo skuo-accent'}" data-liquid-design data-liquid-design-independent ${isDanger ? 'data-action="delete"' : ''}>Confirm</button>
            </div>
        </div>
    `;
    document.body.appendChild(overlay);

    setTimeout(() => overlay.classList.add('is-active'), 10);

    const close = () => {
        overlay.classList.remove('is-active');
        overlay.inert = true;
        setTimeout(() => overlay.remove(), 220);
        restoreFocus();
    };
    const restoreFocus = prepareChatDialog(overlay, close);
    overlay.querySelector('.modal-btn-cancel').focus();

    overlay.querySelector('.modal-btn-cancel').onclick = close;
    overlay.querySelector('.modal-btn-primary').onclick = async () => {
        const button = overlay.querySelector('.modal-btn-primary');
        if (button.disabled) return;
        button.disabled = true;
        try { await onConfirm(); close(); }
        finally { button.disabled = false; }
    };
    overlay.onclick = (e) => { if (e.target === overlay) close(); };
};

window.showNamingDialog = ({ kind = 'item', title, placeholder, value = '', confirmLabel = 'Save', onConfirm }) => {
    // Naming is one shared interaction for chats and folders. Remove a stale
    // naming overlay first so repeated menu actions can never stack dialogs.
    document.querySelector('.custom-prompt-overlay')?.remove();
    const overlay = document.createElement('div');
    overlay.className = 'custom-modal-overlay custom-prompt-overlay';
    overlay.innerHTML = `
        <div class="custom-modal-card custom-prompt-card" data-naming-dialog="${kind}" data-liquid-design="surface" data-liquid-design-independent data-liquid-design-static-actions>
            <div class="custom-modal-title"></div>
            <div class="custom-modal-input-shell" data-liquid-design="surface" data-liquid-design-independent>
                <input type="text" class="custom-modal-input" autocomplete="off">
            </div>
            <div class="custom-modal-actions">
                <button class="modal-btn modal-btn-cancel skuo skuo-neutral" data-liquid-design data-liquid-design-independent>Cancel</button>
                <button class="modal-btn modal-btn-primary modal-btn-confirm skuo skuo-accent" data-liquid-design data-liquid-design-independent></button>
            </div>
        </div>
    `;
    overlay.querySelector('.custom-modal-title').textContent = title;
    overlay.querySelector('.modal-btn-primary').textContent = kind === 'chat' ? 'Save' : confirmLabel;
    if (kind === 'chat' || kind === 'folder') {
        overlay.querySelector('.custom-modal-card').classList.add('compact-naming-card');
        overlay.querySelectorAll('[data-liquid-design]').forEach(element => {
            element.removeAttribute('data-liquid-design');
            element.removeAttribute('data-liquid-design-independent');
            element.removeAttribute('data-liquid-design-static-actions');
        });
    }
    document.body.appendChild(overlay);

    const input = overlay.querySelector('.custom-modal-input');
    input.placeholder = placeholder;
    input.setAttribute('aria-label', kind === 'chat' ? 'Chat title' : title);
    input.value = value;
    setTimeout(() => {
        overlay.classList.add('is-active');
        input.focus();
        input.select();
    }, 10);

    const close = () => {
        overlay.classList.remove('is-active');
        setTimeout(() => overlay.remove(), 300);
        restoreFocus();
    };
    const restoreFocus = prepareChatDialog(overlay, close);

    const handleConfirm = async () => {
        const rawVal = input.value.trim();
        if (!rawVal) return;
        const val = rawVal.replace(/[\r\n]+/g, ' ').trim();
        const button = overlay.querySelector('.modal-btn-primary');
        if (button.disabled) return;
        button.disabled = true;
        try {
            await onConfirm(val);
            close();
        } catch (error) {
            console.error('Naming action failed', error);
            button.disabled = false;
        }
    };

    overlay.querySelector('.modal-btn-cancel').onclick = close;
    overlay.querySelector('.modal-btn-primary').onclick = handleConfirm;
    input.onkeydown = (e) => { if (e.key === 'Enter') handleConfirm(); if (e.key === 'Escape') close(); };
    overlay.onclick = (e) => { if (e.target === overlay) close(); };
};

// Compatibility for any older callers while all naming features converge on
// showNamingDialog().
window.showCustomPrompt = (title, placeholder, defaultValue, onConfirm, confirmLabel = 'Save') => {
    window.showNamingDialog({ title, placeholder, value: defaultValue, onConfirm, confirmLabel });
};
