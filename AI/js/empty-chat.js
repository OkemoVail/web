// Empty conversations reuse the homepage field, not a second noise renderer.
(() => {
    'use strict';
    const main = document.querySelector('body[data-page="chat"] main');
    if (!main) return;
    const host = document.createElement('div');
    host.className = 'hp-background chat-empty-field';
    host.setAttribute('aria-hidden', 'true');
    host.innerHTML = '<span></span>';
    main.prepend(host);
    const pause = document.createElement('button');
    pause.id = 'chat-background-pause';
    pause.type = 'button';
    pause.innerHTML = '<svg class="chat-motion-pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14"/></svg><svg class="chat-motion-play" viewBox="0 0 24 24" aria-hidden="true"><path d="m8 5 11 7-11 7Z"/></svg>';
    pause.setAttribute('aria-label', 'Pause background');
    pause.setAttribute('aria-pressed', 'false');
    main.append(pause);
    const dock = document.getElementById('chat-composer-dock');
    let dockMotion, lastEmpty = document.body.classList.contains('chat-empty');
    let lastDockTop = dock.getBoundingClientRect().top;
    function placePause() {
        main.style.setProperty('--empty-composer-height', `${dock.offsetHeight}px`);
        pause.style.bottom = '12px';
        lastDockTop = dock.getBoundingClientRect().top;
    }
    new ResizeObserver(placePause).observe(dock);
    addEventListener('resize', placePause);
    addEventListener('workspace-layout', placePause);
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const forced = matchMedia('(forced-colors: active)');
    const connection = navigator.connection;
    let paused = false, failed = false, visible = true;
    function sync() {
        const empty = document.body.classList.contains('chat-empty');
        if (empty !== lastEmpty) {
            const before = lastDockTop;
            dockMotion?.cancel();
            const after = dock.getBoundingClientRect().top;
            if (!navigator.webdriver && !reduced.matches) {
                dockMotion = dock.animate([{transform:`translateY(${before-after}px)`}, {transform:'none'}],
                    {duration:360, easing:'cubic-bezier(.4,0,.2,1)'});
            }
            lastEmpty = empty; lastDockTop = after;
            dispatchEvent(new Event('workspace-layout'));
        }
        const constrained = navigator.webdriver || reduced.matches || forced.matches || connection?.saveData || failed;
        const running = empty && visible && !document.hidden && !document.body.classList.contains('code-pane-only') && !constrained && !paused;
        pause.hidden = !empty || !!constrained;
        const label = paused ? 'Resume background' : 'Pause background';
        pause.setAttribute('aria-label', label);
        pause.title = label;
        pause.setAttribute('aria-pressed', String(paused));
        document.dispatchEvent(new CustomEvent('homemotionchange', {detail: {running,
            low: navigator.deviceMemory <= 4 || navigator.hardwareConcurrency <= 4}}));
    }
    pause.addEventListener('click', () => { paused = !paused; sync(); });
    new MutationObserver(sync).observe(document.body, {attributes: true, attributeFilter: ['class']});
    reduced.addEventListener('change', () => { if (reduced.matches) dockMotion?.cancel(); sync(); });
    forced.addEventListener('change', sync);
    connection?.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    document.addEventListener('homenoisefailure', () => { failed = true; sync(); });
    addEventListener('pageshow', sync);
    addEventListener('pagehide', () => document.dispatchEvent(new CustomEvent('homemotionchange', {detail: {running: false}})));
    if ('IntersectionObserver' in window) new IntersectionObserver(entries => {
        visible = entries[entries.length - 1].isIntersecting; sync();
    }).observe(main);
    // The renderer script immediately follows this module in chat.html.
    document.addEventListener('DOMContentLoaded', sync);
})();
