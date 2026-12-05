// Legal documents use the existing site theme, without the glass navigation shell.
(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    let choice = 'system';
    try { choice = localStorage.getItem('vail_theme') || 'system'; } catch {}
    function apply() {
        const dark = choice === 'dark' || (choice !== 'light' && media.matches);
        document.documentElement.classList.toggle('dark', dark);
        const button = document.querySelector('.legal-theme');
        if (button) {
            button.innerHTML = dark
                ? '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4L19 5"/></svg>'
                : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 13.1A8.5 8.5 0 0 1 10.9 3.5a8.5 8.5 0 1 0 9.6 9.6Z"/></svg>';
            const label = dark ? 'Switch to light mode' : 'Switch to dark mode';
            if (window.SiteLanguage) window.SiteLanguage.bind(button, label, {}, 'aria-label');
            else button.setAttribute('aria-label', label);
        }
    }
    apply();
    media.addEventListener('change', apply);
    window.addEventListener('storage', event => {
        if (event.key === 'vail_theme' || event.key === null) {
            try { choice = localStorage.getItem('vail_theme') || 'system'; } catch {}
            apply();
        }
    });
    document.addEventListener('DOMContentLoaded', () => {
        const button = document.querySelector('.legal-theme');
        if (!button) return;
        button.hidden = false;
        apply();
        button.addEventListener('click', () => {
            choice = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
            try { localStorage.setItem('vail_theme', choice); } catch {}
            apply();
        });
    });
})();
