// Reference-inspired, finite feedback. Never changes application state.
(() => {
    'use strict';
    const live = new Map();
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    function clear(host) {
        const entry = live.get(host);
        if (!entry) return;
        live.delete(host);
        entry.animations.forEach(animation => animation.cancel());
        entry.layer.remove();
        if (entry.positioned) host.classList.remove('action-light-host');
    }
    function sweep(host, kind = 'success') {
        if (!host?.isConnected || document.hidden || reduced.matches || navigator.webdriver) return;
        clear(host);
        const positioned = getComputedStyle(host).position === 'static';
        if (positioned) host.classList.add('action-light-host');
        const layer = document.createElement('span');
        layer.className = 'action-light-layer';
        layer.dataset.kind = kind;
        layer.setAttribute('aria-hidden', 'true');
        const beam = document.createElement('span');
        beam.className = 'action-light-beam';
        layer.append(beam);
        host.append(layer);
        const animations = [
            layer.animate([{opacity: 0}, {opacity: 1, offset: .2}, {opacity: 1, offset: .65}, {opacity: 0}], {duration: 1100, easing: 'linear'}),
            beam.animate([{transform: 'translateX(-110%) rotate(-18deg)'}, {transform: 'translateX(210%) rotate(-18deg)'}], {duration: 1100, easing: 'cubic-bezier(.4,0,.2,1)'})
        ];
        live.set(host, {layer, animations, positioned});
        Promise.all(animations.map(animation => animation.finished)).then(() => {
            if (live.get(host)?.layer === layer) clear(host);
        }).catch(() => {});
    }
    const clearAll = () => [...live.keys()].forEach(clear);
    reduced.addEventListener('change', clearAll);
    addEventListener('pagehide', clearAll);
    document.addEventListener('visibilitychange', () => { if (document.hidden) clearAll(); });
    new MutationObserver(() => {
        for (const host of live.keys()) if (!host.isConnected || host.hidden || host.inert) clear(host);
    }).observe(document.body, {childList: true, subtree: true, attributes: true, attributeFilter: ['hidden', 'inert']});
    window.ActionLight = {sweep, clear};
})();
