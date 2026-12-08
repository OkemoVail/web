// Chat-only compatibility bridge for existing menu callers. No glass renderer,
// pointer capture, deformation, backdrop sampling or material wrappers.
(() => {
    'use strict';
    const menus = new Map();
    // Textareas can match :focus-visible even after a mouse click. Track input
    // modality explicitly so only keyboard navigation outlines the composer.
    document.documentElement.dataset.chatInputModality = 'pointer';
    document.addEventListener('pointerdown', () => {
        document.documentElement.dataset.chatInputModality = 'pointer';
    }, true);
    document.addEventListener('keydown', event => {
        if (event.key === 'Tab') document.documentElement.dataset.chatInputModality = 'keyboard';
    }, true);
    function refresh(scope = document) {
        const groups = [...scope.querySelectorAll('[data-liquid-design-component="options"]')];
        if (scope.matches?.('[data-liquid-design-component="options"]')) groups.unshift(scope);
        groups.forEach(group => {
            if (menus.has(group)) return;
            const trigger = group.querySelector('[data-liquid-design-toggle]');
            const panel = trigger && document.getElementById(trigger.getAttribute('data-liquid-design-toggle'));
            if (!panel) return;
            const portaled = panel.id === 'settings-submenu';
            if (portaled) document.body.appendChild(panel);
            if (panel.classList.contains('chat-shortcut-menu')) {
                panel.querySelectorAll('[role="menuitem"]').forEach(item => { item.tabIndex = -1; });
            }
            const items = () => [...panel.querySelectorAll('button:not(:disabled),[role="menuitem"]:not(:disabled)')];
            group.dataset.morphPhase = 'settled';
            group.dataset.expanded = 'false';
            trigger.setAttribute('aria-expanded', 'false');
            panel.hidden = true;
            panel.inert = true;
            let motion;
            let desiredOpen = false;
            const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
            function settle() {
                motion?.cancel(); motion = null;
                panel.hidden = !desiredOpen;
                group.dataset.morphPhase = 'settled';
            }
            reducedMotion.addEventListener('change', settle);
            function placePanel() {
                panel.style.translate = '';
                if (portaled) {
                    const anchor = trigger.getBoundingClientRect();
                    const rect = panel.getBoundingClientRect();
                    const left = Math.max(12, Math.min(innerWidth - 12 - rect.width, anchor.left));
                    panel.style.left = `${left}px`;
                    panel.style.top = `${anchor.top - 8 - rect.height}px`;
                    panel.style.transformOrigin = 'bottom left';
                } else if (panel.id === 'chat-library-action-menu') {
                    const sidebar = document.getElementById('sidebar').getBoundingClientRect();
                    const anchor = group.getBoundingClientRect();
                    // Open beyond the library, not back across its chat rows.
                    // Narrow phones keep the sheet reachable inside the viewport.
                    panel.style.left = `${sidebar.right + 8 - anchor.left}px`;
                    panel.style.right = 'auto';
                    panel.style.transformOrigin = 'top left';
                } else if (panel.id === 'plus-menu') {
                    const shell = trigger.closest('#chat-composer-dock').getBoundingClientRect();
                    const anchor = group.getBoundingClientRect();
                    const viewport = window.visualViewport;
                    const top = (viewport?.offsetTop || 0) + 12;
                    const bottom = (viewport?.offsetTop || 0) + (viewport?.height || innerHeight) - 12;
                    const above = Math.max(0, shell.top - 12 - top);
                    const below = Math.max(0, bottom - shell.bottom - 12);
                    // Below the empty invitation avoids its greeting; above a
                    // populated dock avoids the writing field and Send control.
                    const down = document.body.classList.contains('chat-empty')
                        ? below >= panel.scrollHeight || below >= above
                        : above < panel.scrollHeight && below > above;
                    panel.style.maxHeight = `${down ? below : above}px`;
                    const height = panel.getBoundingClientRect().height;
                    panel.style.top = `${(down ? shell.bottom + 12 : shell.top - 12 - height) - anchor.top}px`;
                    panel.style.bottom = 'auto';
                    panel.style.transformOrigin = down ? 'top left' : 'bottom left';
                }
                const bounds = panel.getBoundingClientRect();
                const dx = Math.max(12 - bounds.left, Math.min(0, innerWidth - 12 - bounds.right));
                const dy = panel.id === 'plus-menu' ? 0 : Math.max(12 - bounds.top, Math.min(0, innerHeight - 12 - bounds.bottom));
                panel.style.translate = `${dx}px ${dy}px`;
            }
            const reposition = () => { if (desiredOpen) placePanel(); };
            addEventListener('resize', reposition);
            addEventListener('workspace-layout', reposition);
            window.visualViewport?.addEventListener('resize', reposition);
            window.visualViewport?.addEventListener('scroll', reposition);
            const composerObserver = panel.id === 'plus-menu' ? new ResizeObserver(reposition) : null;
            composerObserver?.observe(trigger.closest('#chat-composer-dock'));
            function setOpen(open, focus = false) {
                if (desiredOpen === open) return;
                desiredOpen = open;
                const painted = !panel.hidden ? getComputedStyle(panel) : null;
                const from = painted ? {opacity: painted.opacity, transform: painted.transform} : {opacity: 0, transform: 'translateY(-6px) scale(.98)'};
                motion?.cancel(); motion = null;
                if (open) menus.forEach(record => { if (record.group !== group) record.setOpen(false); });
                trigger.setAttribute('aria-expanded', String(open));
                group.dataset.expanded = String(open);
                group.dataset.morphPhase = open ? 'opening' : 'closing';
                panel.hidden = false;
                panel.inert = !open;
                if (open) {
                    // Existing callers place the anchor; clamp the actual plain
                    // sheet afterward, without a second transform on its host.
                    placePanel();
                    if (focus) items()[0]?.focus({preventScroll:true});
                }
                if (!navigator.webdriver && !reducedMotion.matches && panel.animate) {
                    const end = open ? {opacity: 1, transform: 'none'} : {opacity: 0, transform: 'translateY(-4px) scale(.985)'};
                    const current = panel.animate([from, end], {duration: open ? 200 : 140, easing: 'cubic-bezier(.4,0,.2,1)'});
                    motion = current;
                    current.onfinish = () => { if (motion === current) settle(); };
                } else settle();
            }
            trigger.addEventListener('click', () => setOpen(trigger.getAttribute('aria-expanded') !== 'true'));
            panel.addEventListener('click', event => {
                // A root-level shortcut is still a Settings interaction, not
                // an outside click that dismisses the dialog it just opened.
                if (portaled) event.stopPropagation();
                if (event.target.closest('button:not(:disabled)')) setOpen(false);
            });
            // Both shortcut menus close before their existing dialog actions run.
            if (portaled) panel.querySelectorAll('[onclick]').forEach(item => {
                const action = item.onclick;
                item.onclick = null;
                item.addEventListener('click', event => setTimeout(() => action.call(item, event), 0));
            });
            const navigate = event => {
                if (event.key === 'Escape') {
                    setOpen(false);
                    trigger.focus({preventScroll:true});
                    event.preventDefault();
                    return;
                }
                if (!['ArrowDown','ArrowUp','Home','End'].includes(event.key)) return;
                event.preventDefault();
                if (!desiredOpen) setOpen(true, true);
                const rows = items();
                const index = rows.indexOf(document.activeElement);
                const next = event.key === 'Home' ? 0 : event.key === 'End' ? rows.length - 1 : (index + (event.key === 'ArrowUp' ? -1 : 1) + rows.length) % rows.length;
                rows[next]?.focus({preventScroll:true});
            };
            group.addEventListener('keydown', navigate);
            if (portaled) panel.addEventListener('keydown', navigate);
            menus.set(group, {group, panel, setOpen, settle, dismiss() {
                if (!desiredOpen) return;
                setOpen(false);
                trigger.focus({preventScroll:true});
            }, cleanup() {
                composerObserver?.disconnect();
                removeEventListener('resize', reposition);
                removeEventListener('workspace-layout', reposition);
                window.visualViewport?.removeEventListener('resize', reposition);
                window.visualViewport?.removeEventListener('scroll', reposition);
                reducedMotion.removeEventListener('change', settle);
                if (portaled) {
                    panel.removeEventListener('keydown', navigate);
                    group.appendChild(panel);
                }
            }});
        });
    }
    document.addEventListener('pointerdown', event => {
        menus.forEach(record => { if (!record.group.contains(event.target) && !record.panel.contains(event.target)) record.setOpen(false); });
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') menus.forEach(record => record.dismiss());
    });
    // Existing chat modules use this interface to create/destroy dynamic menus.
    // It deliberately does not enhance ordinary buttons or editable surfaces.
    window.LiquidDesign = {
        refresh,
        repaint() {},
        destroy(scope) {
            menus.forEach((record, group) => {
                if (group === scope || scope.contains(group)) { record.setOpen(false); record.settle(); record.cleanup(); menus.delete(group); }
            });
        }
    };
    document.addEventListener('DOMContentLoaded', () => refresh());
})();
