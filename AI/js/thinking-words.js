// ─── Thinking Words (model-written pending label) ──────────────
// While a reply is pending, the shimmer label reads short status words
// (Claude-style "Pondering…"). Saga writes them, but never on the send path:
// a request there competes with the reply for the same model and slows
// generation. Instead Saga refills a small pool while idle, after a reply has
// finished; each send draws three labels from the pool with no request. Each
// shimmer pass swaps to the next label at the pass boundary, where the
// highlight is off the text, for three passes; the last label then stays.

const THINKING_FALLBACK = 'Lorne is thinking';
const THINKING_PASSES = 3;
const THINKING_MAX_CHARS = 10;
const THINKING_POOL_MIN = 9;
const THINKING_POOL_MAX = 30;
const THINKING_POOL_KEY = 'vail_thinking_words';

// Starter pool, used until Saga has written its own.
const THINKING_SEED = {
    en: ['Pondering', 'Musing', 'Brewing', 'Untangling', 'Mulling', 'Sketching',
         'Tinkering', 'Wondering', 'Piecing', 'Stargazing', 'Simmering', 'Noodling'],
    zh: ['思考中', '琢磨中', '醞釀中', '整理思緒', '構思中', '推敲中', '沉思中', '翻找中', '拼湊中'],
    ja: ['考え中', '検討中', '整理中', '構想中', '確認中'],
    'zh-classical': ['思之', '推求', '參詳', '斟酌', '尋繹']
};

const THINKING_SYSTEM_PROMPT = `You are Lorne Cadance 2.5 writing tiny status labels shown while you work on a reply.
Write 12 different labels. Each is ONE word of at most 10 letters, an -ing verb, playful but clear, like: Pondering, Brewing, Untangling.
Output the labels separated by commas, nothing else.`;

const THINKING_SYSTEM_PROMPT_ZH = `你是 Lorne Cadance 2.5，正在為「思考中」狀態寫極短的標籤。
寫 12 個不同的標籤，每個最多 4 個繁體中文字，俏皮但清楚，例如：琢磨中、醞釀中、整理思緒。
只輸出以逗號分隔的標籤，不要其他文字。`;

window.thinkingWords = { words: [], index: 0, passes: 0 };

const thinkingLang = () => (['en', 'zh', 'ja', 'zh-classical'].includes(window.settings?.lang) ? window.settings.lang : 'en');

// Letters and marks only (no spaces, so one word): the label is injected into
// render()'s HTML, so nothing markup-shaped may survive. Over-long labels are
// dropped rather than cut mid-word.
const cleanThinkingLabel = (raw) => {
    const word = (raw || '').replace(/[^\p{L}\p{M}]/gu, '');
    if (!word || word.length > THINKING_MAX_CHARS) return '';
    return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
};

window.parseThinkingWords = (raw) => (raw || '')
    .replace(/<think>[\s\S]*?<\/think>/gi, '')
    .replace(/<[^>]*>/g, '')
    .split(/[,\n、，]+/)
    .map(cleanThinkingLabel)
    .filter(Boolean);

const readPool = () => {
    try {
        const pool = JSON.parse(localStorage.getItem(THINKING_POOL_KEY) || '{}')[thinkingLang()];
        if (Array.isArray(pool)) return pool.map(cleanThinkingLabel).filter(Boolean);
    } catch (e) { /* storage unavailable: use the seed */ }
    return [];
};

const writePool = (words, language) => {
    try {
        const all = JSON.parse(localStorage.getItem(THINKING_POOL_KEY) || '{}');
        all[language] = words.slice(-THINKING_POOL_MAX);
        localStorage.setItem(THINKING_POOL_KEY, JSON.stringify(all));
    } catch (e) { /* storage unavailable: the pool just isn't kept */ }
};

window.thinkingLabel = () => {
    const s = window.thinkingWords;
    const word = s.words[Math.min(s.index, s.words.length - 1)];
    return word ? word + '…' : THINKING_FALLBACK;
};

const setThinkingText = (el, text) => {
    if (!el || el.textContent === text) return;
    el.textContent = text;
    // A short rise + fade so the swap reads as a change, not a jump.
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && !navigator.webdriver) {
        el.animate(
            [{ opacity: 0, transform: 'translateY(3px)', filter: 'blur(2px)' },
             { opacity: 1, transform: 'none', filter: 'none' }],
            { duration: 260, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' }
        );
    }
};

let refillController = null;

// Called by sendMessage before render(). Synchronous: no request.
window.startThinkingWords = () => {
    // A refill still in flight would compete with this reply; drop it.
    if (refillController) { refillController.abort(); refillController = null; }
    // Prefer Saga's own words; the seed only fills any gap.
    const shuffle = (list) => list.slice().sort(() => Math.random() - 0.5);
    const ordered = [...new Set([...shuffle(readPool()), ...shuffle(THINKING_SEED[thinkingLang()])])];
    window.thinkingWords = { words: ordered.slice(0, THINKING_PASSES), index: 0, passes: 0 };
};

// Called once a reply has fully finished. Waits a moment, then asks Saga for
// fresh labels only if nothing is generating.
window.refillThinkingWords = () => {
    setTimeout(async () => {
        if (window.isGenerating || refillController) return;
        if (readPool().length >= THINKING_POOL_MIN && Math.random() > 0.25) return;
        refillController = new AbortController();
        const { signal } = refillController;
        const language = thinkingLang();
        const prompt = language === 'en' ? THINKING_SYSTEM_PROMPT : language === 'zh' ? THINKING_SYSTEM_PROMPT_ZH :
            'Write 12 distinct tiny pending-work labels in the selected language, each at most 4 characters. Output only comma-separated labels.';
        try {
            const baseUrl = await window.getOpenAIClient();
            if (window.isGenerating || signal.aborted) return;
            const response = await fetch(baseUrl + '/v1/chat/completions', {
                method: 'POST',
                signal,
                headers: {
                    'Content-Type': 'application/json',
                    'ngrok-skip-browser-warning': 'true',
                    'bypass-tunnel-reminder': 'true',
                    ...(window.settings.apiKey ? { 'Authorization': `Bearer ${window.settings.apiKey.trim()}` } : {})
                },
                body: JSON.stringify({
                    model: window.currentModel.id,
                    language,
                    personality: '',
                    web_search: false,
                    auto_web_search: false,
                    messages: [
                        { role: 'user', content: prompt }
                    ],
                    temperature: 0.9,
                    seed: window.randomSeed(),
                    max_tokens: 60,
                    stream: false,
                    use_thought: false,
                    think: false,
                    thinking: false
                })
            });
            if (!response.ok) return;
            const data = await response.json();
            const fresh = window.parseThinkingWords(data.choices?.[0]?.message?.content);
            if (fresh.length && !signal.aborted && language === thinkingLang()) writePool([...new Set([...readPool(), ...fresh])], language);
        } catch (e) {
            // Aborted or offline: the existing pool stays.
        } finally {
            if (refillController && refillController.signal === signal) refillController = null;
        }
    }, 1500);
};

// One listener for every render(): render rebuilds the span, so state lives
// on window and each pass boundary advances it.
document.addEventListener('animationiteration', (e) => {
    if (window.searchActivityActive) return;
    if (e.animationName !== 'chat-thinking-shimmer') return;
    const el = e.target;
    if (!el.closest?.('.thinking-container')) return;
    const s = window.thinkingWords;
    s.passes++;
    if (s.passes >= THINKING_PASSES || s.index >= s.words.length - 1) return;
    s.index++;
    setThinkingText(el, window.thinkingLabel());
});
