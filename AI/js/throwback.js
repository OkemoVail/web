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
        paint();
        if (persist) window.save?.();
    }
    window.OLMThrowback = {
        matches,
        active: () => enabled,
        observe(text) { if (matches(text)) set(true); },
        restore(chat) { set(chat?.olmThrowback === true); },
        refresh: paint,
    };
})();
