// HTML is permitted only through a trusted, application-provisioned DOMPurify.
// Capture it before rendering untrusted content; DOM nodes named DOMPurify are
// not a sanitizer, and a later global replacement must not change this boundary.
(() => {
    const purify = Object.prototype.hasOwnProperty.call(window, 'DOMPurify') && window.DOMPurify;
    const sanitize = purify && purify.isSupported === true &&
        typeof purify.version === 'string' && typeof purify.sanitize === 'function'
        ? purify.sanitize.bind(purify) : null;

    window.safeMarkdown = value => {
        const text = String(value ?? '');
        if (sanitize && typeof window.marked?.parse === 'function') {
            try {
                const html = window.marked.parse(text);
                if (typeof html === 'string') {
                    const clean = sanitize(html, {USE_PROFILES: {html: true}});
                    if (typeof clean === 'string') return clean;
                }
            } catch (_) { /* Unsupported/failed parsing or sanitizing fails closed. */ }
        }
        // This is text encoding, not a homemade HTML sanitizer. Never parse
        // Markdown in fallback mode, including raw HTML and link destinations.
        const plain = document.createElement('span');
        plain.className = 'safe-markdown-plain';
        plain.style.whiteSpace = 'pre-wrap';
        plain.style.overflowWrap = 'anywhere';
        plain.textContent = text;
        return plain.outerHTML;
    };
})();
