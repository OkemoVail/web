// ─── Thought Parsing & Display ─────────────────────────────────

window.parseThought = (text) => {
    if (!text) return { thought: null, content: "" };
    const thoughtRegex = /(?:<|&lt;)(?:thought|think|\|begin_of_thought\||\|thought\|)(?:[\s\S]*?)(?:>|&gt;)([\s\S]*?)(?:(?:<|&lt;)(?:\/(?:thought|think)|\|end_of_thought\||\|thought\|)(?:>|&gt;)|$)/i;
    const match = text.match(thoughtRegex);
    if (match) {
        const thoughtContent = match[1].trim();
        const remainingText = text.replace(match[0], '').trim();
        return { thought: thoughtContent, content: remainingText };
    }
    return { thought: null, content: text };
};

window.toggleThought = (btn) => {
    const container = btn.closest('.thought-container');
    const content = container.querySelector('.thought-content');
    const expanded = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', String(expanded));
    content.classList.toggle('expanded', expanded);
    content.inert = !expanded;
};

// Status excerpts come from actual incoming reasoning, not canned stages.
window.syncThoughtStatus = (container, active, thought = '') => {
    const header = container.querySelector('.thought-header');
    const label = header.querySelector('span');
    if (!container._reasoningStarted && active) container._reasoningStarted = performance.now();
    header.setAttribute('data-reasoning-active', String(active));
    if (!active) {
        clearTimeout(container._reasoningTimer);
        container._reasoningTimer = null;
        const seconds = container._reasoningStarted ? Math.max(1, Math.round((performance.now() - container._reasoningStarted) / 1000)) : null;
        label.textContent = seconds ? `Thought for ${seconds}s` : 'Thought process';
        return;
    }
    const sentences = thought.replace(/<[^>]*>/g, '').split(/(?<=[.!?])\s+|\n+/).map(s => s.trim()).filter(Boolean);
    // Prefer complete sentences so token-by-token updates don't flicker.
    const complete = sentences.filter(s => /[.!?]$/.test(s));
    const excerpt = (complete.at(-1) || sentences[0] || '').replace(/\s+/g, ' ');
    if (excerpt) {
        const short = excerpt.length > 80 ? excerpt.slice(0, 77).replace(/\s+\S*$/, '') + '…' : excerpt;
        if (label.textContent !== short) label.textContent = short;
    } else label.textContent = 'Thinking…';
};

window.isInsideThought = (text) => {
    const thoughtTags = ['<thought>', '<think>', '<|begin_of_thought|>', '<|thought|>'];
    const endTags = ['</thought>', '</think>', '<|end_of_thought|>', '<|thought|>'];
    let lastStart = -1;
    let lastEnd = -1;
    thoughtTags.forEach(tag => {
        const idx = text.lastIndexOf(tag);
        if (idx > lastStart) lastStart = idx;
    });
    endTags.forEach(tag => {
        const idx = text.lastIndexOf(tag);
        if (idx > lastEnd) lastEnd = idx;
    });
    return lastStart > lastEnd;
};
