// A conversation-scoped tribute to the first OLM answer, not an old model.
(() => {
    'use strict';
    const phrase = 'i okemollm okemollm and glittery okemollm glittery glittery storm glittery storm okemollm glittery storm okemollm glittery storm okemollm';
    const tokens = text => String(text || '').toLowerCase().normalize('NFKC').match(/[a-z0-9]+/g) || [];
    const original = tokens(phrase);
    const half = Math.ceil(original.length / 2);
    function similarity(a, b) {
        let row = Array.from({length: b.length + 1}, (_, i) => i);
        for (let i = 0; i < a.length; i++) {
            const next = [i + 1];
            for (let j = 0; j < b.length; j++) {
                next.push(Math.min(next[j] + 1, row[j + 1] + 1, row[j] + (a[i] !== b[j])));
            }
            row = next;
        }
        return 1 - row[b.length] / Math.max(a.length, b.length, 1);
    }
    function matches(text) {
        // Bound work and require the distinctive vocabulary, not generic repetition.
        if (typeof text !== 'string' || text.length > 2000) return false;
        const words = tokens(text);
        if (words.length < half || words.length > 100) return false;
        for (let start = 0; start <= words.length - half; start++) {
            const sample = words.slice(start, start + half);
            if (!sample.some(w => similarity(w, 'okemollm') >= .75) ||
                !sample.some(w => similarity(w, 'glittery') >= .75) ||
                !sample.some(w => similarity(w, 'storm') >= .75)) continue;
            for (let offset = 0; offset <= original.length - half; offset++) {
                if (similarity(sample.join(' '), original.slice(offset, offset + half).join(' ')) >= .6) return true;
            }
        }
        return false;
    }
    let enabled = false;
    let badge;
    let celebration;
    let returnFocus;
    let fireworks = [];
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    function stopFireworks() {
        fireworks.forEach(animation => animation.cancel());
        fireworks = [];
    }
    function dismissCelebration() {
        if (!celebration?.open) return;
        stopFireworks();
        celebration.close();
    }
    function celebrate() {
        // Native modal focus/inert handling keeps chat and Canvas intact behind it.
        if (!document.body || !document.createElement) return;
        if (!celebration) {
            celebration = document.createElement('dialog');
            celebration.id = 'olm-anniversary';
            celebration.setAttribute('aria-labelledby', 'olm-anniversary-title');
            celebration.setAttribute('aria-describedby', 'olm-anniversary-note');
            celebration.innerHTML = '<div class="olm-anniversary-fireworks" aria-hidden="true"></div>' +
                '<div class="olm-anniversary-copy"><p class="olm-anniversary-name">OLM</p>' +
                '<h2 id="olm-anniversary-title">1 year anniversary</h2>' +
                '<p id="olm-anniversary-note">From a glittery storm to here.<br>Thanks for being part of it.</p>' +
                '<button type="button" class="skuo skuo-neutral" autofocus>Continue chatting</button></div>';
            const art = celebration.querySelector('.olm-anniversary-fireworks');
            // Original radial firework drawing: fixed geometry, no canvas or frame loop.
            const ns = 'http://www.w3.org/2000/svg';
            for (let burst = 0; burst < 7; burst++) {
                const svg = document.createElementNS(ns, 'svg');
                svg.setAttribute('viewBox', '-110 -110 220 220');
                svg.setAttribute('class', `olm-firework olm-firework-${burst}`);
                for (let ray = 0; ray < 24; ray++) {
                    const angle = ray * Math.PI / 12;
                    const line = document.createElementNS(ns, 'path');
                    const inner = ray % 2 ? 52 : 70;
                    const outer = ray % 2 ? 76 : 100;
                    line.setAttribute('d', `M ${Math.cos(angle) * inner} ${Math.sin(angle) * inner} L ${Math.cos(angle) * outer} ${Math.sin(angle) * outer}`);
                    svg.append(line);
                }
                art.append(svg);
            }
            celebration.querySelector('button').onclick = dismissCelebration;
            celebration.addEventListener('cancel', stopFireworks);
            celebration.addEventListener('close', () => {
                stopFireworks();
                if (returnFocus?.isConnected) returnFocus.focus({preventScroll: true});
                returnFocus = null;
            });
            document.body.append(celebration);
            document.addEventListener('visibilitychange', () => {
                if (document.hidden) stopFireworks();
            });
            window.addEventListener('pagehide', stopFireworks);
            reducedMotion?.addEventListener('change', stopFireworks);
        }
        if (celebration.open) return;
        returnFocus = document.activeElement;
        celebration.showModal();
        if (reducedMotion?.matches || window.navigator?.webdriver || document.hidden) return;
        celebration.querySelectorAll('.olm-firework').forEach((burst, index) => {
            if (!burst.animate) return;
            fireworks.push(burst.animate([
                {transform: 'scale(.12)', opacity: 0},
                {transform: 'scale(.45)', opacity: .8, offset: .2},
                {transform: 'scale(1)', opacity: .65, offset: .7},
                {transform: 'scale(1.08)', opacity: .28},
            ], {duration: 1800, delay: index * 340, iterations: 1, easing: 'ease-in-out'}));
        });
    }
    function paint() {
        if (!badge) {
            const dock = document.getElementById('chat-composer-dock');
            if (!dock) return;
            badge = document.createElement('div');
            badge.id = 'olm-throwback';
            const label = document.createElement('span');
            label.textContent = 'OLM throwback · glittery storm';
            const exit = document.createElement('button');
            exit.type = 'button';
            exit.className = 'skuo skuo-neutral';
            exit.textContent = 'Exit throwback';
            exit.onclick = () => { if (!window.isGenerating) set(false, true); };
            badge.append(label, exit);
            dock.prepend(badge);
        }
        badge.hidden = !enabled;
        badge.querySelector('button').disabled = !!window.isGenerating;
        document.body.classList.toggle('olm-throwback', enabled);
    }
    function set(value, persist = false) {
        enabled = value === true;
        if (!enabled) dismissCelebration();
        paint();
        if (persist) window.save?.();
    }
    window.OLMThrowback = {
        matches,
        active: () => enabled,
        observe(text) {
            if (!matches(text)) return;
            const firstActivation = !enabled;
            set(true);
            if (firstActivation) celebrate();
        },
        restore(chat) { dismissCelebration(); set(chat?.olmThrowback === true); },
        refresh: paint,
    };
})();
