# CLAUDE.md

Liquid Design shared refraction (2026-11-26, user asked for lower-end efficiency
and consistent real refraction across browsers): `source/liquid-design-renderer.js`
uses Canvas2D with the existing Snell/SDF rim profile, queued visible-lens batches,
a bounded 24-field cache, and 128/192/320px Low/Balanced/High raster caps. Configure
`data-liquid-design-quality="auto|low|balanced|high"` on html; Auto uses Low for
Save-Data, reported memory <=4GB, or <=4 logical cores. It does not benchmark GPUs.
Shared rendering is the default; a page supplies img/canvas/video inside
`data-liquid-design-scene`, marked `data-liquid-design-backdrop-source`, or calls
`LiquidDesign.setBackdrop(scene, source)`. Canvas writes need
`LiquidDesign.invalidateBackdrop(source)`; video updates at tier-limited cadence.
This does NOT capture arbitrary HTML, CSS backgrounds or overlays; without a
readable supplied source all browsers use blur. Native arbitrary-DOM SVG
refraction is now an explicit Chromium-only `data-liquid-design-renderer="native"`
opt-in. Docs playground + stripe example are integrated; other pages need their
own scene integration, not claims of universal site-wide refraction. Plugin
motion repaints dirty groups instead of every group; backdrop sampling shares
per-pass geometry/style reads and uses five points on Low. Build with
`node liquid-design/build.mjs`; contracts: `node tests/test-liquid-design-renderer.mjs`
(`LIQUID_BROWSERS`, `CHROMIUM_PATH` select local runtimes). Linux WebKit runtime
dependencies were installed privately on 2026-11-27; physical Safari/iOS
verification remains pending.

Shared renderer verification (2026-11-26): lens pixels in Chromium/Firefox
match within 4/255 channel rounding for the stripe fixture. Lifecycle tests
cover invalidation, source replacement/CORS failure recovery, compound bridge,
rotation, offscreen return, low-memory Auto and contrast/forced-color fallback.
Shared control rotation samples in the local frame; media sources should be
unrotated, borderless and normally object-fit positioned. After changing
renderer mode at runtime, call `LiquidDesign.refresh(scene)`. Shared pixels
get a bounded central-label contrast check and, when needed, a 56% neutral
support veil (`--lgr-legibility-fill`); semantic tints remain author-owned.
This is not a universal label accessibility guarantee. Last controlled
Chromium fixture (24 lenses, 6x CPU throttle, 3 measured runs after warmup)
cut interaction script medians ~60-65% and geometry reads ~93-94% against
forced all-group repaint with the same renderer. Startup did not improve in
that comparison; not a whole-old-version or physical-device benchmark.
Tools native/shell, rotated chat rail, composer and native chat Options pass.
Broader site typography (`Arial` vs expected Satoshi) and shell chat Options
boot timeout also reproduce with HEAD's original CSS/JS, left untouched.

Local WebKit dependencies (2026-11-27, user requested installation): Arch's
system libraries do not match Playwright's Ubuntu ABI; sudo required a password.
Installed signed-index/SHA-256-verified Ubuntu Noble libicu74, libxml2 and
libflite1 libraries under
`~/.cache/ms-playwright/webkit-2287/runtime-deps/lib`, symlinked into both
minibrowser-wpe and minibrowser-gtk `sys/lib` directories. No system libraries
or browser launch scripts were replaced. Package versions/checksums are in
`runtime-deps/manifest.json`; this install is specific to WebKit revision 2287.
Normal Playwright launch now succeeds (WebKit 26.4), and the WebKit-only shared
renderer suite plus native/shell Tools interaction suite pass. Playground renders
shared lenses without horizontal overflow at 1280/390px. Combined engine suite
still fails its unchanged <=4/255 pixel tolerance: WebKit differs by up to 14/255
from Chromium in the stripe fixture (Firefox remains <=4/255). Do not claim
pixel-identical cross-browser output. The WebKit rail-lighting assertion also
fails against HEAD's original bundle, left untouched; physical Safari/iOS remain
unverified.

iPad Tailscale preview (2026-11-27): user reports an iPad on the same tailnet
and offered physical Safari testing; no device results received yet. Temporary
read-only preview proxy `/tmp/opencode/liquid-tailscale-preview.mjs` listens only
on this host's Tailscale IPv4 `100.83.78.112:8081`, forwarding an exact allowlist
of docs/example assets to the existing `127.0.0.1:8080` live preview. Repo-private
paths, backend routes and writes are not exposed. Open
`http://100.83.78.112:8081/liquid-design/index.html?__glass_native=1#playground`
in iPad Safari; native mode isolates the renderer from persistent-shell routing.
Local WebKit verified shared stripes and all page assets through that address;
remote iPad reachability and physical behavior remain user-verification pending.
User subsequently confirmed "good safari works" using the short
`http://100.83.78.112:8081` link. Physical iPad Safari preview access is confirmed
by user report; specific refraction, touch/rebound, quality and performance
results and device/iPadOS details have not yet been reported.
User then answered "yeah" to checking edge bending over Stripes and smooth
hold/pull/release stretching and rebound. Those behaviors are now confirmed by
user report on physical iPad Safari, not an instrumented/device-wide benchmark.
Device model/iPadOS, quality comparisons and broader performance remain unknown.

Liquid Design publishing (2026-11-27): user accepted the preview and requested
git push. Publish only this task's renderer/quality sources, generated runtime,
CSS, docs/demo assets and matching cache tags; preserve unrelated local edits
and line-ending changes. Push the current `chore/repo-cleanup` branch without
force; keep the documented WebKit 14/255 pixel-tolerance limitation.

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build

This project uses Tailwind CSS v4 via CLI. To rebuild the stylesheet:

```bash
npx @tailwindcss/cli -i src/input.css -o src/output.css --watch
```

Tailwind scans `./*.html`, `./AI/*.html`, and `./src/**/*.{html,js,jsx,ts,tsx}` (see `tailwind.config.js`). No bundler, no test suite. Open HTML files directly in a browser.

All hand-written styles, themes, and FA icons live in the single stylesheet `src/site.css` — edit it there. Page-local rules go in that page's `[data-page="..."]` section; shared components in §3. `src/feather-local.js` is the self-hosted feather-icons build (chat only).

Icons: Font Awesome glyphs are CSS mask rules in `src/site.css` §4 (generated by `tools/build-icons.mjs` — re-run it to add icons); feather-icons is self-hosted as `src/feather-local.js`. No icon CDNs remain.

## Architecture

This is a vanilla JS, no-framework AI chat frontend called **Oaky** (`AI/chat.html`). All JS is loaded as plain `<script>` tags at the bottom of `chat.html` in dependency order. There is no module system — every file attaches functions to `window.*`.

### CDN dependencies (loaded by `chat.html` at runtime)

`marked`, `KaTeX`, `anime.js`, Tailwind CDN, and the Google GSI client are loaded from CDN — there is no local npm bundle for these. Do not try to install them via npm. (`feather-icons` is NOT a CDN dep: it's self-hosted as `src/feather-local.js`, and Font Awesome is NOT a CDN dep either — glyphs are §4 CSS masks in `src/site.css` — see Build above.)

### JS load order (`AI/js/`)

The load order matters. Later files depend on earlier ones:

1. `state.js` — global mutable state (`window.chatHistory`, `window.settings`, `window.isGenerating`, `window.els`, etc.)
2. `utils.js` — shared helpers
3. `storage.js` — `window.StorageController` (IndexedDB-backed chat persistence)
4. `modals.js`, `i18n.js`, `theme.js` — UI scaffolding
5. `thought.js`, `content-features.js` — markdown/KaTeX rendering helpers
6. `api.js` — `window.getOpenAIClient()`, `window.getGradioClient()`, backend URL resolution (model definitions live in `state.js`)
7. `google-auth.js`, `profile.js`, `sidebar.js`, `folders.js`, `settings.js` — feature modules
8. `streaming.js` — SSE streaming logic
9. `chat-management.js`, `chat-actions.js` — `window.sendMessage()`, `window.handleAction()`
10. `feedback.js`, `history.js`, `menus.js`, `send-icon.js`, `research.js`, `changelog.js`
11. `render.js` — `window.render()` rebuilds the entire chat DOM from `window.chatHistory`
12. `ui.js` — `window.updateUI()` syncs button states to global flags
13. `mini-logo.js`, `loader.js` — cosmetic/preloader
14. `main.js` — `boot()` async IIFE that initializes storage, detects tunnel URL, then calls `window.initChatUI()`
15. `voice.js` — `window.VoiceMode`: full hands-free voice conversation. Records mic
  (MediaRecorder) → `POST /v1/audio/transcriptions` (Whisper) → `window.sendMessage()` →
  `POST /v1/audio/speech` (Kokoro-82M) → playback, looped. Loaded after `chat-actions.js`.
  Backend audio endpoints live in the separate `okemollm/` repo (`train.py`).

Note: `AI/updatenotes.js` (not inside `AI/js/`) is loaded separately. It defines `window.checkChangelog()` / `window.showChangelog()` and reads build numbers from `localStorage` and remote overrides.

### Key globals

| Global | Purpose |
|---|---|
| `window.chatHistory` | Array of `[userMsg, responseText, feedback]` tuples |
| `window.settings` | User preferences persisted to `localStorage` as `vail_settings_v4` (JSON) |
| `window.els` | Cached DOM element references (populated in `main.js:initChatUI`) |
| `window.isGenerating` | Boolean flag guarding send/stop logic |
| `window.currentModel` | Active model object `{ id, name, icon }` — currently only `window.MODELS.SAGA` |
| `window.StorageController` | IndexedDB abstraction for chat persistence |
| `window.streamQueue` | Buffered token string consumed by the typewriter interval |
| `window.typedResponseText` | Accumulated text rendered so far during streaming |
| `window.allChats` | All persisted chats loaded from IndexedDB at boot |
| `window.currentChatId` | UUID of the active chat session |
| `window.isWebSearch` | Boolean — web search mode active |
| `window.isThinkingEnabled` | Boolean — thought block generation enabled |
| `window.currentGenerationIsSearch` | Boolean — changes thought header label to "Surfing the web..." |

### Models

Defined in `state.js` as `window.MODELS`:
- `SAGA` — id `"saga-0.7b"`, name "Saga", the flagship and only model (renamed from Pisces/Octan 2026-07-03; Stuart was sunset earlier)

Switch with `window.selectModel('SAGA')`. The id is sent as the `model` field to the okemollm backend, matching `train.py`'s `ChatRequest` default and the `Saga_0.7B` checkpoint prefix.

### localStorage keys

| Key | Purpose |
|---|---|
| `vail_settings_v4` | Main settings JSON (temp, top_p, rep_pen, max_tokens, apiKey, accent, userName, sidebarMode, customAccents, folders, systemPrompt, etc.) |
| `vail_custom_backend_url` | Manual backend URL override; chat boot clears stale tunnel values |
| `vail_theme` | `'light'`, `'dark'`, or `'system'` |
| `astra_ai_mode` | `'on'`/`'off'` — Astra AI answer panel visibility (default on) |
| `google_access_token` | Google OAuth token |
| `google_drive_folder_id` | Google Drive sync folder |
| `vail_last_seen_build` | Last build number the user dismissed in the changelog modal |
| `vail_remote_build` | Build number fetched from server (overrides local `BUILD_NUMBER` in `updatenotes.js`) |
| `vail_remote_changelog` | JSON array of changelog strings fetched from server (overrides local `CHANGELOG.changes`) |

### Data flow for a message

1. User submits → `window.handleAction()` → `window.sendMessage()`
2. `sendMessage` pushes `[msg, null, null]` to `chatHistory`, calls `render()`, then streams from the OpenAI-compatible endpoint via SSE (`streaming.js`)
3. Tokens arrive → `window.streamQueue` → typewriter drainer (`setInterval` at 50ms) appends chars using `charAccu += speed / 20` where `TYPE_SPEED_MAIN = 80` (4 chars/tick) or `TYPE_SPEED_THOUGHT = 200` (10 chars/tick) inside `<think>` blocks
4. On completion → `render()` + `updateUI()` + `save()`

### Chat titles (auto, evolving — 2026-08-11)

Titles generate in Saga's full-chaotic voice (`TITLE_SYSTEM_PROMPT` in `chat-management.js`: puns/CAPS/dry jokes, topic-first, no emoji) from a whole-chat digest — `window.buildTitleDigest(history)` anchors the first user message + last 5 exchanges, think-stripped, 900-char budget. Title requests run at temperature 0.6 and every model request (titles AND chat) carries a fresh random `seed` from `window.randomSeed()` (`utils.js`) so runs never replay the same sampling stream. Cadence: titled after reply 1, then re-titled every ~4 replies via `window.chatTitleDue(chat, len)` (chat object carries `titleGenAt`). Locks: rename sets `chat.titleManual`; a title thumbs-up (`titleFeedback === 'good'`) also locks; both are bypassed only by manual Regenerate. The `_generatingTitle_<id>` flag suppresses concurrent fetches. Harness: `node test-titles.mjs` (unit suites) / `node test-titles.mjs --live [url]` (real backend). Spec/plan: `docs/superpowers/specs/2026-08-11-chaotic-evolving-titles-design.md`, `docs/superpowers/plans/2026-08-11-chaotic-evolving-titles.md`.

### Generation indicator (book page-flip)

While a response streams, `render.js` appends a `.book-flip-lane` under the last AI bubble: a stationary open-book SVG (same geometry as the Saga model icon, plus a third `.book-page` path — the right leaf) whose page flips over the spine via `scaleX(1 → -1)` around `transform-origin: 12px`, fades, and reappears; the whole book gently bobs. CSS lives in `chat.html` (`.book-flip-lane` / `.book-flipper` / `@keyframes book-page-flip`, `book-bob`). This replaced the old fish-swim animation 2026-07-03. (The `AI/index.html` hero also changed 2026-07-03: the water-tank blob + fish and the anime.js CDN dep were removed entirely, replaced by a 3D flipping storybook — `.book-scene`/`.book-wrap`/`.book` with leather `.book-cover`, ruled pages, and a `.book-leaf` that turns `rotateY` over the spine and rests; the turn is driven by the Web Animations API (`leaf.animate` + `turn.cancel()`), NOT a CSS animation: JS swaps the words and resets the leaf in one synchronous task so no stale frame can paint, and the leaf rests at `translateZ(0.8px)` so it never z-fights with the coplanar page beneath — both were real flash bugs fixed 2026-07-03.)

### Streaming & thought blocks

`streaming.js` calls `window.updateAssistantDisplay(text, isFinal)` which calls `window.parseThought(text)` to split `<think>...</think>` content from the main response. Thought content renders in a collapsible `.thought-container`; main content renders via `marked.parse()` into `.main-response-content`.

### Backend

The app talks to a self-hosted OpenAI-compatible backend at `https://api.okemovail.com`. Chat boot does not auto-discover or trust tunnel URLs and clears stale `vail_custom_backend_url` values left by the retired `/tunnel_url` flow. A deliberate backend override can still be entered through the Settings panel for the current session.

**Temp local backend (2026-08-11):** `backend/server.py` is a single-file FastAPI + mlx-lm server (Gemma 3 4B QAT 4-bit by default, `MODEL_ID` env to swap) that implements `/v1/chat/completions` (SSE + non-stream), keyless web search `/api/search` (source chain with silent failover — DDG lite scrape → Bing SERP (with `/ck/a` base64 redirect unwrap) → Mojeek; `s` offset param mapped per-source, response carries `source`, cache keys are `(source, q, s)`, cross-page dedup across all sources) + autocomplete `/api/suggest` + image search `/api/images` (keyless DDG: scrape the `vqd` token from the SERP, then call `i.js`) — all proxied/scraped from DuckDuckGo with a 10-min TTL cache — plus stubs for `/tunnel_url`, `/api/system_prompts`, `/feedback`, `/api/tokens`, `/cancel_job`. Run `./backend/run.sh` → `127.0.0.1:8001`; the existing cloudflared named tunnel exposes it as `api.okemovail.com`. Tests: `cd backend && .venv/bin/python -m pytest tests/ -v` (fake model — no download). Spec: `docs/superpowers/specs/2026-08-11-temp-mlx-backend-design.md`. No accounts/cloud storage/voice — the real backend remains the separate `OkemoLLM` repo. (2026-08-14: search/suggest/images were ported into okemollm's `train.py`, and okemollm now serves the full frontend — chat at `/`, Astra at `/search/`, dashboard at `/dashboard`.)

### Other pages

- `AI/manage.html` — chat/folder management UI
- `AI/editor.html` — blog post editor
- `AI/research.html` — research mode
- `AI/tos.html`, `AI/privacy.html`, `AI/goals.html`, `AI/version.html` — static info pages
- `AI/data/blogs.json` — static blog data
- `index.html` / `whitename.html` — root landing pages (`index.html` uses the Tailwind Play CDN; `whitename.html` has no Tailwind — both style via `src/site.css`). `okemollm/index.html` is a byte-identical deployed copy of `web/index.html` — keep them in sync when editing. 2026-08-15: landing copy was rewritten out of vibecoded marketing-speak into the site's own dry first-person voice (match the meta description's tone: "one-person corner of the internet… made of stardust ✦"); the work row was also fixed to say "Saga" (the Pisces rename had never been applied there), and the quotes section now uses Feynman + Torvalds instead of Jobs + Google. The `index.html` hero has no CTA buttons — they were replaced 2026-08-13 by `.hero-search`, a centered pill `<form action="/search/" method="get">` (native GET → Astra's `?q=` router, no JS). Its CSS lives in `src/site.css` under the `[data-page="home"]` section; note the input needs both a `:focus-visible` reset (the page's global `:focus-visible:not(.skuo)` outline) and a `.dark .hero-search input { box-shadow: none; }` reset (the `.dark input[type=text]` inset shadow in `src/site.css` §2 leaks in otherwise — same fix as Astra's `.dark .bar input`).
- `AI/index.html` — Oaky entry/landing page for the AI section (uses Tailwind CDN, not `src/output.css`)
- `Themes/Themes.html` — theme browser
- `search/index.html` — Okemo Astra: keyless Google-style web search. Results + autocomplete come from the temp backend (`/api/search` fails over DDG lite → Bing → Mojeek, keyless; `/api/suggest` proxies DDG autocomplete — no API key anywhere); every search also streams a dry-humor Saga answer grounded in the top 5 results, cited `[n]`. UI: "Google bones, cosmic playground skin" — breadcrumb URLs above accent titles, local privacy-safe domain monograms, rainbow-conic AI panel border, warm parchment canvas (`#fdf9f4` / `#1e1a18`, page-local), hero buttons below the bar incl. `✦ i'm feeling cosmic` (random draw from the 48-quip `COPY.placeholders` pool, 2026-08-19 — shared with the animated `.ph-ghost` placeholder overlay: quips fade/swipe every 4s and the cycle rests on the native "search the web…" placeholder for a double beat after every 3rd quip; focused inputs pause the ghost). Layout modes split at 768px: Google-classic left-rail results on desktop; mobile stacks the centered Astra logo above the full-width bar, then uses full-bleed divided result rows. Results page has accessible `All | ✦ Images` tabs with `?tab=images` URL state: the Images tab calls `/api/images` and renders a masonry grid with an accessible modal side-panel/bottom-sheet preview. The All tab uses a hybrid IntersectionObserver + persistent `Load more stars` button (30/page, 120 cap), result skeletons, actionable empty states, and temporary citation-target highlighting. AI panel: ChatGPT-style thread with provenance + top-5 source chips, follow-ups, stop, accessible fullscreen dialog, and first-token thinking-row handoff. Search suggestions are WAI-ARIA combobox/listboxes; tabs, live status, busy state, focus traps/restoration, and inert backgrounds are implemented in `astra.js`. `search/astra-helpers.js` exposes pure UMD/CommonJS helpers for local monograms, route normalization, citations, and safe Marked/plain-text rendering; run `node test-astra.mjs` for the dependency-free frontend contract suite. Deployment coupling and the WebKit conic-cover invariant remain unchanged. Intentional exceptions: no `src/nav.js` (chromeless by design), no Tailwind. Cosmic Clarity spec/plan: `docs/superpowers/specs/2026-08-20-astra-cosmic-clarity-design.md`, `docs/superpowers/plans/2026-08-20-astra-cosmic-clarity.md`.

  Astra branding uses the compact Font Awesome `fa-ferry` mask, not `fa-ship`: the `ship` path’s tall central sails read as an unintended hanging tail at logo size. Keep the hero and result-header marks aligned.

**Astra Perspectives (2026-08-22):** The AI panel has a persisted `Answer | Perspectives` radiogroup. Perspectives calls keyless `GET /api/perspectives?q=&n=30`, which fetches DDG, Bing, and Mojeek concurrently, deduplicates URLs while retaining engine tags, then asks the configured local model for structured consensus, contradictions, outliers, and source-map JSON. Citation numbers are bounded to the exact source-tagged rows rendered for that response. Requests have abort/token/query/tab guards; leaving All mode cancels analysis. The canonical implementation is in `search/index.html`, `search/astra.js`, `search/astra-helpers.js`, and the `[data-page="search"]` CSS section; the temp endpoint is in `backend/server.py`. The deployed `okemollm` repo contains an additive compatibility port because its served Astra copy is older and must not be wholesale overwritten. Current deployed model configuration is `Qwen/Qwen2.5-VL-7B-Instruct` despite the initial 9B assumption. Tests: `node test-astra.mjs`; `python -m pytest backend/tests/test_search.py -v`; deployed backend `python -m pytest tests/test_perspectives.py -v`.

**Astra website summaries (2026-08-29):** Desktop All results lead with a 640px web-results column and keep the AI Answer/Perspectives panel sticky on the right at `>=1000px`; mobile retains the stacked flow. Selecting a result anywhere except its direct new-tab title expands an inline Astra site brief in that row, backed by `GET /api/summary?url=`; one row is open at a time, repeat selection collapses it, and switching/searching aborts stale work. Loading, generated, retry, and Visit website states share a CSS grid-row reveal (`0fr` to `1fr`) without measured heights; webdriver marks `<html>` to disable that CSS transition deterministically. Every brief carries a solid `BETA` badge and a tinted warning that some websites block reading or yield incomplete summaries; the tour demonstration adds one short accent reveal animation, disabled for reduced motion and webdriver. The temp backend validates and IP-pins every outbound URL/redirect hop (preserving Host/SNI), rejects non-public targets, stops streamed downloads above 1 MB, extracts readable page text, caps model input, generates a 2-4 sentence summary, falls back to metadata, and caches successful responses. Canonical files: `search/index.html`, `search/astra.js`, `[data-page="search"]` in `src/site.css`, `backend/server.py`; contracts: `node test-astra.mjs` and `python -m pytest backend/tests/test_search.py -q`.

**Astra first-search tour (2026-08-29):** On the cookie-free hero, an inline prompt beneath Search/Cosmic offers `Sure`, `Next time`, and `No`. Sure and No set the one-year `astra_tour_seen` cookie; Next time hides only for the current page. Sure runs a random built-in query and starts a three-step accessible tour of the results bar, AI Answer/Perspectives, and result-row site summaries. The final Next stays disabled until the highlighted first result's real inline brief opens. After exit/completion, a small Replay tour control appears on the hero directly above the `made of stardust` footer; it ignores the cookie and starts with another random query. Desktop uses target-adjacent spotlight cards; mobile centers the hero prompt copy/actions, scrolls each target into view, and anchors a touch-sized guide sheet to the bottom. Movement respects reduced motion and webdriver. Contracts live in `test-astra.mjs`.

Starting now, if you learn something new, or I prompt you something new, note it down here.

Liquid Design refraction (2026-10-21): `liquid-design/source/liquid-design-refraction.js`
(in `build.mjs` before components) adds lens refraction to single rounded
glass shapes in both engines (plugin `lgp-material` and component
`lgc-material`, e.g. collapsed share/back/tools triggers). A canvas-generated
displacement map (rounded-rect SDF, smoothstep bend in a rim bezel only,
cached by resting size, max 512px, LRU 48) feeds an SVG `feDisplacementMap`
via `backdrop-filter: url(#lgr-N)` (one displacement pass; the RGB-fringe
three-pass variant was removed for performance, scale = 2.6x bezel).
Only Chromium supports `url()` in backdrop-filter; Safari/iOS keep blur glass.
Refracting material gets `data-lgp-refracting`: 14% veil
(`--liquid-design-refraction-veil`), 2px blur (`--liquid-design-refraction-blur`),
strength `--liquid-design-refraction`. Opt out with
`data-liquid-design-refraction="off"`; webdriver is off unless
`<html data-liquid-design-refraction="on">`.
Perf (2026-10-21): filter attributes are written only on change, strength is
read once per resting shape, and `liquid-design-backdrop.js` samples at most
every 120ms (1500ms idle poll, 5s scrim-scan cache, rescanned on resize).
Edge light (user asked to follow Apple, no highlights leaking onto the face):
every single rounded shape gets `data-lgp-lens`, whose `::before` is a masked
perimeter ring only (`--lgp-edge-width`, `--lgp-edge-light`, a 135deg gradient
brighter at top-left/bottom-right). It replaces the SVG rim/contrast/prism
strokes and the old specular/caustic face gradients, which were removed.
Blended or tailed contours (open menus, groups) keep the SVG path rim.

Lamina package sources (2026-10-16): this repository statically hosts the
official Bootstrap Profile at `/bootstrap/` and optional Customizations at
`/repo/`, intended for `https://repo.okemovail.com`. Their public descriptors
are `repository.json`. Do not add either machine-readable `index.json` until
independent production Ed25519 keys are provisioned and the generated envelope
passes `npm run test:lamina-repositories`; never publish a sample key,
placeholder signature, empty signature, or unsigned catalog.

Okemo Word compact ribbon (2026-10-14): `word/index.html` is a document-first
workspace based on the familiar desktop word-processor hierarchy without its
dense ribbon. Desktop has a 54px document-title row, one flat 48px Home ribbon,
a centered white page on a neutral canvas, and Oaky as an optional collaborator
on the right. There is no draft rail, floating toolbar, profile ornament, or
duplicate Oaky edge/FAB control. Word is included in the Liquid Design engine's
interactive child-page allowlist so its glass buttons stretch when held and
dragged inside `glass-shell.html`; keep the source and bundled plugin selectors
in sync. Mobile keeps the page edge-to-edge, makes the
toolbar horizontally scrollable, exposes New document in the action menu, and
opens Oaky below the two chrome rows. The final compact-ribbon override removes
the drafting grid, paper furniture, and oversized chrome; it lives at the end of
the Word section in `src/site.css`. Word opts out of all persistent shell
controls and does not load `nav.js`; its own document header is the only page
chrome. The application logic lives in `word/word.js`, not inline, so an HTML
parser cannot truncate it.
Page-local visual rules live at the end of the Word section in
`src/site.css`; regressions: `node test-word-focus.mjs`, plus
`node test-word-liquid-glass-integration.mjs` in Chromium and with
`WORD_GLASS_BROWSER=webkit`. The Word page includes one capture-phase stationary
touch-to-click bridge because WebKit may cancel synthesized clicks after Liquid
Glass pointer capture; moving more than 8px cancels activation. AI insertions use
Range DOM insertion rather than `execCommand('insertText')`, and `captureRange`
must ignore selections outside the editor so clicking Oaky cannot overwrite the
saved writing position.

Settings shortcut Liquid Options (2026-10-13): the sidebar footer gear and
its General/Profile/Personality/Memories/Storage menu are one native
`data-liquid-design-component="options"` opening upward. The component owns a
single Liquid Glass material that morphs between the 48px gear capsule and the
216px shortcut sheet; do not restore the old opaque Tailwind dropdown or
manual `.hidden` toggling. CSS is scoped to `#settings-submenu-wrap` in
`src/site.css`; regression: `node test-chat-settings-liquid-menu.mjs`.

New-folder Liquid Glass dialog (2026-10-13): the `Your Folders` folder-plus is
an independently enhanced 44px Liquid Design control. `showCustomPrompt` accepts
an optional action label, and folder create/rename use `Create`/`Rename` rather
than generic `Save`. Prompt/confirm cards are live Liquid Design surfaces with
static nested actions; folder prompts place a separate editable glass text field
above two equal-width glass action pills. The chat adapter allow-list in
`src/liquid-design-site.js` must include dynamically inserted modal surfaces and
their buttons, otherwise its chat guard intentionally skips them. Regression:
`node test-chat-folder-dialog.mjs` (set `FOLDER_DIALOG_SCREENSHOT=1` for Temp
desktop/mobile captures). The overlay uses the toast-level root stacking context:
the focused Liquid Design card can promote itself to `--z-chrome`, which is only
local to that overlay and must not let the chat header/sidebar paint above it.
Use a high-fill, 32px-blur frost on the card and a high-fill field so greeting
copy cannot remain legible through the dialog; keep the page behind it softly
blurred rather than increasing the scrim to an opaque gray.

Shared chat/folder naming (2026-10-13): folder create, folder rename, and chat
rename all call `showNamingDialog()` in `AI/js/modals.js`; do not reintroduce
native `prompt()` for chat titles. The shared card identifies its context with
`data-naming-dialog="folder|chat"`. Rename chat is available from both each
history row's three-dot Liquid Options menu (`AI/js/menus.js`) and the top
title-actions menu, but not as an inline heading button. The row sheet reverses into its ellipsis before the
dialog opens, avoiding competing overlay/focus layers. Regression coverage:
`node test-chat-folder-dialog.mjs` and `node test-chat-library-menu.mjs`.

Chat composer line-break morph (2026-10-12): the Claude reference recording at
`C:\Users\okemo\Videos\2026-10-10 22-52-28.mp4` establishes that the composer
is one compact row until copy wraps or contains a newline, then the same shell
grows upward into a writing palette: copy occupies a full-width top row, Add
and Send remain pinned along the bottom, and the corners tighten. Removing the
line reverses the geometry smoothly. `main.js` measures copy in a hidden mirror
at compact-field width (rather than using expanded textarea `scrollHeight`,
whose control-reserving padding caused runaway height and blocked contraction),
freezes the painted dimensions, and animates to explicit targets. The final
rules are in the composer block at the end of `src/site.css`; regression check:
`node test-chat-composer-transition.mjs`.
An empty value is an explicit canonical compact state, so clearing, sending,
resetting, or undoing to empty always returns the field and controls to their
original one-row positions regardless of stale measurements or animation state.
One rendered line is canonical compact state too. The mirror first measures a
real one-line baseline with the textarea's inherited typography and padding;
the palette opens only when measured copy exceeds that baseline, and contracts
to the original row as soon as the copy fits on one visual line again.

Chat sidebar template (2026-10-11): user supplied a placeholder-colored
wireframe (colors are NOT to be followed, only placement). Rounded sidebar
card; search/collapse toolbar pill pinned top-right (20px insets, 72px header);
one bottom row in `.sidebar-profile-dock` with the profile pill (40px avatar
flush-left + name, storage line hidden) on the left and a 48px Settings circle
on the right, both 48px tall, 20px side/bottom insets. Corner radii are
concentric with the reference: card 44px (= 20px inset + 24px control
half-height); toolbar is a 48px pill with its own 24px radius (it previously
rendered as a 0px-radius square glass box because the wrapper had no radius).
The collapsed 60px rail keeps its own 26px radius rule. Rules live in the
"Sidebar template (2026-10-11)" block at the end of the chat Settings section
of `src/site.css`. Pre-existing unrelated test failures at that time:
`test-chat-settings-layout.mjs` (hidden mobile `#menu-toggle-btn`),
`test-chat-liquid-glass.mjs` (message action material count),
`test-chat-demo-integration.mjs` (composer generation glint).

Chat sidebar cleanup (2026-10-11): user kept only the New chat row; the
Research and Try VoidAI sidebar links were removed from `AI/chat.html`
(the composer plus-menu "Research" entry is a "Coming soon" placeholder, so
chat no longer links to `research.html`). The chat list
has no date dividers (Today / Last 7 days / Dust Collecting). Pinned chats
were later moved into the dedicated Pinned section described below. With zero folders, `renderHistory` shows
`.folders-empty`: an outlined open empty-folder SVG, a bold "404" and "No
folders found" (CSS at the end of the sidebar template block in `src/site.css`,
hidden in the collapsed rail). New chat follows a Perplexity reference: a
36px soft filled circle (`.sb-new-chat-plus`, text color at 10%, 16% on hover)
holding an inline SVG plus, then the 16px/500 label; no accent bar, chevron
or row fill. The old pencil/message-square `nc-icon-*` swap was removed.
The sidebar header shows the logo mark only; the "Labs21" wordmark span was
removed (the button keeps `aria-label="Labs21 home"`). The logo button is a
48px rounded square (14px radius), same height and top edge as the toolbar
pill, left edge on the shared 20px line, 22px mark centered inside, so its
hover highlight is a square. Top rhythm: 20px inset, 48px header row, 12px to
New chat, 24px to "Your Folders". Sidebar alignment:
everything (logo, New chat circle, "Your Folders", "Chats",
chat titles, profile pill) starts 20px from the sidebar's inner left edge, and
trailing icons (toolbar, folder-plus, row kebabs, Settings) end 20px from the
right; chat-row hover fills extend 12px past the text. The "Chats" heading is
inserted by `chat-glass.js` directly before `#history-list`.

Chat pinning (2026-10-13): pinned chats render in a dedicated `Pinned`
section above the ordinary `Chats` list. Rows do not show pin icons or pin
buttons: pinning is spatial. Dragging a pinned row into the Chats list, a
folder, or another root drop target unpins it; dragging any chat into the
Pinned target pins it and removes its folder assignment.
The row gesture is pointer-driven (`onChatPointerDown` in `folders.js`), not
native HTML `draggable`: this keeps drag start reliable over nested row buttons
and supports mouse, pen, and touch in Chromium and WebKit. It uses a 6px start
threshold, a floating title preview, and suppresses the post-drag click so a
drop cannot also open the chat.
The `Drop here to pin` target opens with a 280ms layout-height/margin transition
(`.chat-pin-drop-zone.is-visible`) so the Chats heading and rows are physically
pushed downward. For an initially empty Pinned section, `__showPinDestination`
commits the collapsed geometry before adding the open classes on the next
animation frame; hiding is delayed until the reverse transition finishes.
Dropping does not tear down into a new layout in one frame: `history.js`
captures stable chat/heading geometry before `renderHistory()` and FLIP-animates
the replacement nodes afterward, while the floating title preview flies into
the destination row. Dropping a row back in its unchanged slot settles the
preview into that row rather than rebuilding the list.
Pinned chats do not consume ordinary chat pagination. Regression:
`node test-chat-pinning.mjs`.

Sidebar collapse click fix (2026-10-12): real mouse clicks on the sidebar
Collapse/Search buttons did nothing. `src/liquid-design-site.js` `enhance()`
overwrote `.chat-sidebar-actions`'s `data-liquid-design="surface"` with `""`,
so the engine treated the wrapper as a button: its pointerdown called
`setPointerCapture` on the div, which retargets the click to the div, and the
nested buttons' onclick never fired. The adapter now keeps an author-declared
`surface` value (the engine's nested-button guards only apply to surfaces).
Likely also the real cause of the earlier "static-actions broke mouse clicks"
note below. Checks: `node test-chat-sidebar-real-collapse.mjs`,
`node test-chat-glass-collapse-click.mjs`. Pre-existing, unrelated failures:
`test-chat-messaging.mjs` line 53 (`#menu-toggle-btn` has no box) and
`test-chat-liquid-glass.mjs` (message action material count).

Sidebar rail morph (2026-10-12, user wireframe; colors not to be followed):
expanded and collapsed (>=768px) share one set of absolutely placed controls,
so toggling is a CSS transition, not a scale-down/layout swap. The toolbar pill
(`.sb-tools-dock`) rotates -90deg about its centre from top-right to the rail
top, so Collapse/Open sits on top and Search below; its icons counter-rotate
to stay upright. The
profile pill (`.sb-profile-slot`) rotates -90deg about its avatar, so the
name reads upward above the avatar; the avatar counter-rotates to stay
upright. Settings moves from bottom-right to just above the profile, offset
by `--sb-profile-len` (published by `sidebar.js`). Logo, New chat and history
fade out. The desktop rail is not inert; Collapse doubles as Open (label
swaps). Mobile drawer behaviour is unchanged. CSS: the "Rail morph" block in
the chat section of `src/site.css`. Check: `node test-chat-sidebar-rail.mjs`.
The collapsed rail is a full capsule (`border-radius: 30px`, animated) with a
5px inset on every edge. The Search/Collapse pill is a static-action surface:
a press on its nested buttons is handed to the glass like a press in a field
(no capture while inside, so the button still clicks; past the edge the pill
stretches). Engine change in `liquid-design/source/liquid-design-live-demo.js`,
rebuilt with `node liquid-design/build.mjs`.

Rail pill stretch rotation (2026-10-12): the collapsed rail rotates the
Search/Collapse pill -90deg, but the engine measured and stretched in screen
space, so pulls deformed the wrong axis. `liquid-design-live-demo.js` now has
`LiquidDesignFrame(el)` (sums ancestor `rotate`/`transform` angles) and runs
pointer/geometry math in the track's unrotated local frame; the plugin's
`paint()` measures controls in that frame too. Upright controls take the old
path unchanged. Check: `node test-chat-sidebar-rail-stretch.mjs` (also
`LIQUID_BROWSER=webkit`) compares rotated vs upright stretch.

Rail glass lighting orientation (2026-10-12): while the toolbar/profile glass
rotates into the collapsed rail, its silhouette follows the controls but the
reflected rim and prismatic highlight stay page-upright. The plugin
counter-rotates both SVG gradients by `LiquidDesignFrame`'s signed angle.
`LiquidDesign.repaint(scope)` provides a paint-only path, and `sidebar.js` uses
it during the 420ms rail transition so the highlight does not briefly rotate
with the buttons between the initial and settled layouts. Contract:
`node test-chat-sidebar-rail.mjs`.

Chat glass touch freeze (2026-10-11): `liquid-design.css` gives
`[data-lgp-control="surface"]` `touch-action: auto`, so on touch the browser
claimed drags on the composer (`.input-box-wrap`) and `#sidebar` for panning
and fired `pointercancel` mid-gesture; the glass froze. Small buttons were
fine (`touch-action: none`). Fix in the chat section of `src/site.css`: those
surfaces and `#user-input` are `touch-action: none`; `#recents-scroll-area`,
`#folders-section` and `#user-input.is-scrollable` keep `pan-y`. `main.js`'s
`refreshInputLayout` toggles `.is-scrollable` when composer text overflows.
Touches that START on a sidebar row (Labs21, New chat, Research, VoidAI) still
don't stretch the sidebar: by engine design, editable surfaces ignore
pointerdown on nested button/a. `data-liquid-design-static-actions` would fix
that but broke mouse clicks on those rows in testing, so it is NOT applied.
Second cause, same day: the sidebar surface's pointerdown ran first and took
pointer capture from glass controls nested inside it (toolbar pill, profile
pill), so those controls never moved on their own; the whole sidebar
stretched instead. The engine (`liquid-design-live-demo.js`, plus the
bundle) now makes an editable surface ignore pointerdown whose nearest
`[data-lgp-control]` is a different control. Also: the shipped bundle had a
hand edit (chat `.chat-sidebar-actions` `blendRange` 0) missing from
`source/liquid-design-plugin.js`; it is now in source, so
`node liquid-design/build.mjs` reproduces the bundle exactly.

Chat profile Liquid Glass editing note (2026-10-13): the profile footer in
`AI/chat.html` must be edited in the live `#user-profile-section` markup. A
new profile glass surface requires a `data-liquid-design` attribute in the
HTML, matching page-scoped rules in `src/site.css`, and an allow-list entry in
`src/liquid-design-site.js`; the chat adapter intentionally skips most chat
descendants. When changing chat assets, bump the query versions in
`AI/chat.html` for the stylesheet, Liquid Design bundle, and site adapter so
cached browser copies cannot hide the change. Verify the live DOM contains the
new IDs/attributes before claiming the profile styling is visible.

Liquid Design API audit (2026-10-08): `tools/audit-liquid-design.mjs --check`
opens the shipped page inventory in native and persistent-shell navigation at
1280/390px, light/dark, and asserts the shared Satoshi typography, one
engine-owned material, homepage fill/blur/rim tokens, and Astra's editable
search surfaces. The audit data is written only to Temp. `src/liquid-design-site.js`
suppresses legacy host background transitions before the plugin clears a native
face, preventing a second interpolating fill during initialization. Astra's
`#hero-bar` and `#results-bar` explicitly use `data-liquid-design="surface"`;
all first-party shared CSS/plugin/adapter URLs use the `20261007-api-audit`
cache version. Some legacy standalone navigation suites still expect the
pre-existing old nav control topology and should be reconciled separately,
rather than weakening the material audit.

Message ellipsis outline clarification (2026-10-07): user clarified that removing
the outer glass meant the circular outline around the message ellipsis, not the
assistant reply surface. Restored the assistant bubble; settled closed message
Options controls hide only their outline SVG. Material, dots, gestures, and
opening/open/closing dropdown contours remain intact. Chat CSS URL refreshed.

Open assistant replies (2026-10-07): user requested removing the outer assistant
bubble surface shown around a reply. Assistant prose containers now have a
transparent background and no rounded outer contour; their padding, message
content and inner code/thought formatting retain existing layout. Message
ellipsis Liquid Glass and actual Options menu remain. Chat CSS URL refreshed.

Claude-reference sidebar/Settings density (2026-10-07): user approved borrowing
Claude's navigation proportions while retaining floating Liquid Glass. New chat
and secondary sidebar actions now use normal icon/label rows; account settings
and folder buttons are normal controls too. Sidebar collapse, floating surfaces,
composer and Options retain glass. Settings title lives in a 216px navigation
column, with the profile header hidden, a floating glass Close control, wider
960px desktop window and compact 21px content heading/52px setting rows.
Mobile retains category/detail routing and glass Back/Close. Asset URLs refreshed.

Desktop Settings Close blur tile (2026-10-07): user screenshot showed a square
grey backdrop patch outside the circular Close control. Reproduced in Chromium
despite correct circular path clipping. Independent material layers now also
receive their live rx/ry as border-radius, keeping backdrop capture rounded;
compound shapes retain path clipping. Rendered before/after Settings screenshots
confirm removal. Chat library URL refreshed; Settings layout checks assert the
rounded material boundary.

Sidebar/Settings layout (2026-10-07): user approved a compact library and grouped
Apple Settings-inspired hierarchy. Sidebar has a 64px header, aligned search,
44px quiet secondary navigation rows, and a compact anchored account footer.
Secondary sidebar links no longer receive independent glass from the site adapter.
Desktop Settings uses a 200px category column and grouped content rows; mobile
opens a category list, then a full-width detail view with Back and focus restoration.
Hidden mobile views are inert; direct openSettingsTab navigation still works.
Chat assets are versioned. Verify test-chat-settings-layout.mjs in Chromium/WebKit
and message/Options regression suites. Demo integration optics now reflect the
previously approved homepage material rather than the retired demo veil.

Actual message Options controller (2026-10-07): user approved replacing custom
message-menu WAAPI/gesture code with the same portable Options controller used
by homepage Socials. Root-level per-message clusters retain real action buttons,
anchor to noninteractive message slots, prune on rerender, and open upward via
data-liquid-design-menu-direction. Hold opens at the library's 260ms threshold;
drag tracks the shared selection pill and release invokes the selected action.
Shared selection now slides between rows in 180ms, including pointer capture and
keyboard focus, with reduced-motion fallback. Rows remain non-stretchable.
Chat asset versions refresh iPad caches. Verify with test-chat-options.mjs and
test-chat-messaging.mjs in Chromium/WebKit, native/shell desktop/mobile.

Compound menu selection guard (2026-10-07): iPad screenshot showed blue native
page selection behind the top-right title Options menu. Shared live runtime
only prevented default for editable surfaces, leaving compound Options and
independent buttons exposed to selection on initial press. All non-editor glass
presses now prevent default; actual editor paths return beforehand and retain
native caret/selection. Chat library URL is versioned. Messaging coverage verifies
initial Options row press cancellation in native/shell Chromium/WebKit.

Message dropdown row parity (2026-10-07): message actions now consume the portable
library's Options row recipe via liquid-design-menu-row: 17px/500 labels, 20px
icons, 16px side padding, 44px rows and pill-shaped inset hover/focus selection.
The selection fill is shared with Options (.12 dark ink in light, .2 white in
dark). Removed chat's 15px/18px/12px custom rows and whole-row hover fill;
menu settles at the library's 28px corner radius. Chat CSS/script URLs are versioned.

Chat/home glass parity (2026-10-07): user reported chat buttons visually differ
from index.html despite using the library. Chat-specific 38% white/charcoal veil
and softened rim overrides caused the mismatch. Chat now uses the homepage's
64% neutral light veil, 18% charcoal dark veil, .85/.62 light rims, .24/.12 dark
rims and theme-aware library prism/touch light. Browser checks compare actual
chat and homepage profile material fills, blur and rendered gradient stops in
both themes; chat stylesheet URL is versioned for iPad refresh.

Whole message-menu gestures (2026-10-07): static dropdown rows now opt their
shared portable surface into data-liquid-design-static-actions, so a press on
any row drives panel stretch/touch-light without independent row deformation.
Captured stationary releases invoke the original row handler; pulls suppress
activation and text selection. Message ellipsis now has zero resting opacity
on touch as well as desktop, revealing on message hover/focus or open state.
Chat asset URLs carry a menu-gestures version to refresh iPad Safari caches.
Chromium/WebKit messaging checks measure actual panel stretch/glow from a row
press, feedback click/pull behavior and zero unused-trigger opacity.

Chat library highlight (2026-10-07): user requested the developed Liquid Design
library's highlight. Chat's .14/.10 white touch-light overrides now consume the
library's theme-aware --lgp-touch-light (.68 light/.26 dark). Message ellipsis
buttons reach full opacity while hovered, focused, pressed or open, so unused-state
fading no longer dims active library highlights. Existing fade and static menu rows remain.

Message ellipsis glass (2026-10-07): user superseded the plain-trigger preference.
Message-level ellipsis triggers now explicitly initialize independent Liquid Glass
buttons, retaining their 44px hitboxes, unused-state fade and existing animated
action dropdown. Action rows remain non-stretchable.

Message menu closing/fade (2026-10-07): message dropdown dismissal now keeps the
glass visible but inert for a 450ms reversed shared trajectory, fades/defocuses
rows in 160ms, then fades the returning material before hiding and restoring
original action buttons. Reopening cancels stale close cleanup. Desktop ellipsis
triggers fade to zero outside message hover/focus/open state; touch retains a
quiet .3 opacity for discoverability. Messaging checks sample actual close bounds,
rapid reopen, eventual hiding and unused-trigger opacity in Chromium/WebKit.

Message dropdown/date refinement (2026-10-07): user requested the actual shared
dropdown opening choreography rather than simple scale-in. Message menus reuse
`LiquidDesign.menuFrame` (the Options trajectory) for 370ms material travel/pop
and a separate blurred-to-sharp row reveal; the ellipsis stays transparent and
rows remain non-stretchable. Chat dates are centered muted time separators at
the start, a local-calendar day change, or a >=30-minute pause, with Today /
Yesterday / weekday-date plus local time. Dates no longer appear in the action
dropdown. Existing timestamp-less exchanges omit separators rather than inventing
dates. Messaging coverage verifies day/pause grouping and rendered opening/reveal
states in native/shell desktop/mobile Chromium/WebKit.

Message dropdown opening correction (2026-10-07): engine-owned inline
transform:important overrode the menu host's WAAPI scale, leaving its rendered
width unchanged during opening. Opening motion now belongs to a separate fixed
wrapper; the inner menu retains engine-owned glass. Messaging tests sample
start/middle/end rendered widths rather than only the settled menu.

Message action dropdown (2026-10-07): user approved a plain transparent ellipsis
trigger with no glass background. Copy/Regenerate/feedback (user Copy/Edit) open
in one root-level Liquid Glass menu, animated out from the trigger. Action rows
are plain non-stretchable buttons; timestamp remains in the menu. Keyboard
navigation, Escape focus restoration, outside/scroll dismissal, viewport clamping
and drag-click suppression preserve real handlers. Glass non-editor pointerdown
prevents selection from the initial press; editable fields keep native selection.
`test-chat-messaging.mjs` covers native/shell desktop/mobile in Chromium/WebKit.

Glass text selection (2026-10-07): user requested preventing accidental label
selection during glass stretching. Portable glass surfaces now retain the
control's user-select:none instead of resetting the whole surface to auto;
inputs, textareas and editable content explicitly restore native text selection.
Chromium/WebKit checks cover surface labels, independent/compound buttons and
editable field selection.

Messaging refinement (2026-10-07): user requested sidebar glass buttons stretching
past the sidebar edge and a stronger messaging-app feel. Sidebar host now allows
visible overflow while its material keeps its own clip; history retains native
scroll containment and collapsed content stays hidden/inert. Chat messages use
natural-width bubbles, 8px user/16px assistant spacing, bottom-aligned short threads,
and a one-row 60px resting composer with native multiline growth. Message commands
are overlay toolbars revealed by hover, keyboard focus, or named Message actions
buttons for touch; they open above the bubble to stay clear of the composer.
Streaming completion initializes these triggers in-place. Verification:
`node test-chat-messaging.mjs` (also `LIQUID_BROWSER=webkit`), plus existing chat
integration and glass suites.

Chat demo production integration (2026-10-07): user approved adopting the internal
Chat elements preview in functioning `AI/chat.html`. Production glass uses the
demo's 38% neutral veil, softer white rims, restrained large-surface physics and
independent button springs within shared message-action materials. More uses the
portable Options controller in a root-level `#chat-more-glass` cluster. Its fixed
anchor follows a noninteractive header slot; Escape restores focus after settlement,
and actions open their real dialogs without closing-motion focus theft. Sidebar
contracts with the independent CSS `scale` property for 150ms, swaps expanded/60px
rail layout, then settles over 280ms; rapid reversal keeps the latest desired state.
Both desktop/mobile hidden libraries are inert. Empty Send uses guarded aria-disabled
to retain glass gestures; actual generation controls the clipped bottom rainbow lane
and aria-busy, clearing on completion, Stop or failure. Chat button touch-action
overrides the legacy manipulation rule. The engine's optional
`--liquid-design-front-z` preserves sidebar/menu popover stacking during contact.
User subsequently requested identical canvas color behind sidebar and floating
controls: body/main now share `--chat-canvas`, with the old inline elevated body/main
backgrounds removed. `test-chat-demo-integration.mjs` verifies native/shell desktop
and mobile in Chromium/WebKit, SSE send/stop, feedback, IndexedDB, Options/Settings,
error recovery, canvas equality and sidebar transition/reversal; the existing
`test-chat-liquid-glass.mjs` additionally covers tablet geometry and real touch.

Internal nested-glass outline correction (2026-10-06): the demo's broad
`.lgc-content svg` icon rule also matched nested material SVGs, giving sidebar
and Send contours a white currentColor stroke and icon sizing. It now excludes
`.lgc-outline`; material SVGs retain stroke:none and full material bounds.
Internal preview checks verify nested sidebar/Send material stroke isolation.

Softer white glass rims (2026-10-06): user requested reduced light rim
reflection. White perimeter gradient opacities are halved in the internal
demo and shared component/portable renderers. Nearby-color rim reflections,
prismatic color, and interior color diffusion retain their current strengths.

Diffused nearby-color glass (2026-10-06): user requested a small background
color wash as well as rim reflections. Shared production/internal-demo color
renderer now uses .12 peak face spill, a 120px inward footprint and 12px local
blur, clipped by the existing material. Native backdrop blur and .8 rim
reflection strength remain; this is supplemental color diffusion, not refraction.

Area-aware button bounce (2026-10-06): user requested bouncy buttons while
keeping large glass firm. Shared demo/production runtime interpolates damping
from .72 attack/.62 release for 52px-sized controls to .98/.98 for surfaces
with resting-area scale >=3. It retains velocity with no artificial release
kick. Internal preview regression verifies a small-button rest crossing and
settlement while retaining the sidebar anchoring and calm-release contracts.

Large-surface anchoring correction (2026-10-06): runtime center translation and
cross-axis squeeze previously bypassed the area-limited edge solver. A real
sidebar pull measured 8.3px translation and 52.9px height change. Both demo and
production live runtimes now divide center sensitivity/limits by resting-area
scale and cap cross-axis compression at 12px divided by that scale. The rebuilt
library and internal preview tests verify sidebar translation below 3px and
dimension changes below 4px during the tested 160px outward pull, while retaining
stretch, proportional glow, and calm release.

Calmer glass motion (2026-10-06): user approved a restrained profile after
finding the bounce excessive. Shared production/internal-demo motion uses .98
damping for material and touch-light springs; press contact is 8 divided by
resting-area scale instead of 32. Release preserves velocity without injecting
a kick or minimum bulge. Internal sidebar scales from .96 to 1 with no 106%
overshoot. Area-limited cursor stretch and proportional touch-glow size remain.
`test-internal-chat-preview.mjs` samples release geometry for visible undershoot
and settlement; this is an Apple-inspired tuning, not Apple's published physics.

Area-limited glass deformation (2026-10-06): shared library now divides maximum
facing-edge extension by max(1, sqrt(resting area / 52²)), in addition to the
existing area resistance and half-cursor pressure. Larger glass therefore has
less maximum deformation even with extreme pulls. Production and internal demo
physics share the rule; `test-glass-area-resistance.mjs` checks extreme pulls.

Glass area resistance (2026-10-06): shared deriveIpadFluidState divides pull
sensitivity by 1.35 × max(1, sqrt(resting area / 52²)); larger surfaces require more
pointer travel while retaining stretch caps. Updated production and internal
demo physics sources and rebuilt the plugin. Internal demo sidebar now uses a
scale-down/layout-swap/scale-up transition with reduced-motion fallback.
Checks: `node test-glass-area-resistance.mjs` and
`node test-internal-chat-preview.mjs`.

Area-aware touch glow (2026-10-06): internal demo and plugin component renderer
both size the touch highlight diameter as 184 × sqrt(rendered area) / 52,
including open menus. Larger panels receive broader highlights with the same
brightness profile; existing material clipping confines the glow. Resistance
has the 1.35 baseline multiplier requested by the user.

Cursor stretch reduction (2026-10-06): facing-edge stretch now feeds half of
the cursor's outside-boundary displacement into the rubber-band response in
both production and internal demo physics. Area resistance and maximum caps
remain; the same edge stretch therefore needs twice the cursor travel.

Messages-style chat layout (2026-10-06): user selected compact left/right
exchanges while retaining floating sidebar/internal rail, visible title,
top-right New/More, and the long rectangular composer. User bubbles are
right-aligned with an accent-tinted fill; assistant bubbles are left-aligned
elevated reading surfaces with asymmetric 20px corners. Exchanges use 12px
user/24px assistant spacing; glass actions sit 6px beneath their bubble and
feedback stays beside Copy/Regenerate. Code/tables retain local overflow.
Native/shell Chromium/WebKit contracts verify bubble fills, nearby actions,
spacing, themes, and existing input/sidebar/settings behavior.

Unified chat experience (2026-10-06): user approved light/dark versions of one
Apple-inspired design using the existing parchment/charcoal/rosewood palette.
Chat canvas and materials now consume site tokens; typography and markdown
spacing are normalized. Settings is a wider grouped-form dialog with desktop
category navigation and a horizontal mobile category row in both themes.
Personality/Memories sheets and custom dialogs share surface, type, spacing,
and button proportions. More groups actions with separators and includes Settings.
Settings/personality sheets and custom confirm/prompt support Escape and focus
handling; confirmation blocks repeated submit while pending. Browser coverage
includes settings category selection, mobile theme layout, Personality bounds,
dialog dismissal, and existing chat contracts in native/shell Chromium/WebKit.

Chat secondary-control glass (2026-10-06): user approved making remaining
sidebar commands and message actions consistent with Liquid Glass and Apple's
functional grouping. Research and Try VoidAI use engine-owned glass pills;
Copy/Regenerate, response feedback, and user Copy/Edit each share a compact
glass action group with 44px named buttons and timestamps outside. The helper
`refreshChatActionGlass(scope)` in `AI/js/chat-glass.js` is called by full render
and in-place streaming completion. History rows remain readable content.
The floating sidebar/internal rail, visible title, top-right New/More menu,
and roomy rectangular composer remain the approved layout. Regression checks
verify real material counts, refresh idempotence, names/targets, and native/shell
Chromium/WebKit behavior.

Floating chat layout correction (2026-10-06): user superseded the ChatGPT layout
with an inset floating sidebar and internal collapse/reopen control. Collapsed
sidebar retains a 60px floating rail, including on mobile; its hidden content
is inert on mobile. The title is visible at the conversation's top-left. New
chat and More remain at top-right; More exposes Personality, Memories, theme
and title actions even in empty chats. Composer is again a roomy two-row,
long rounded rectangle (24px radius), with native multiline growth. Tests in
`test-chat-liquid-glass.mjs` cover native/shell Chromium/WebKit, sidebar rail,
menu reachability, floating geometry, growth and keyboard-sized viewport.

ChatGPT-reference chat (2026-10-06): user approved adapting the supplied ChatGPT
iPad screenshot. This supersedes the inset Music layout below: full-height,
edge-aligned 280px library, black dark conversation canvas, a floating sidebar
toggle on all widths, and a shared New chat/More glass capsule at top-right.
Chat title stays accessible but visually hidden. Composer is a compact single-row
glass pill (Add, native textarea, Send), growing with multiline input up to 200px;
the old two-row layout and footer warning are no longer shown. Sidebar collapses
fully on desktop/tablet. Labs21 branding and rosewood accent remain. Geometry,
editing, growth, viewport, menus, rims and accessibility are covered by
`node test-chat-liquid-glass.mjs` in native/shell Chromium and WebKit.

iPadOS floating chat correction (2026-10-05): user explicitly rejected the
attached workspace and supplied an Apple Music iPad screenshot. This supersedes
the attached layout below. Sidebar is inset 12px with rounded glass edges;
heading stays plain content with an independent glass overflow control; the
roomy two-row composer floats 16px above the bottom over a continuous scrolling
canvas. A soft top scroll-edge fade protects heading legibility, and a more
opaque composer glass veil keeps text readable. ResizeObserver reserves actual
dock height in trailing message padding and centers the empty greeting; mobile
visualViewport adaptation is retained. Native/shell Chromium/WebKit coverage
in `test-chat-liquid-glass.mjs` checks floating insets, growth/trailing space,
keyboard-sized viewport, rims, menus, editing and accessibility.

Attached chat workspace (2026-10-05): user approved replacing the floating
Music-reference layout with an attached split pane. Desktop/tablet sidebar is
full-height with zero inset; header and roomy two-row composer reserve real
layout rows, and only the conversation scrolls. Mobile keeps the drawer and
integrates its trigger into the header. Header, composer, Add and menus use
engine-owned glass surfaces/rims; dark pane edges remain visible at rest.
`chat-glass.js` no longer measures dock bounds or inserts scroll-edge overlays;
it adapts mobile available height to visualViewport changes. Contracts in
`test-chat-liquid-glass.mjs` cover native/shell Chromium/WebKit at 1280, 960 and
390px, short windows, composer growth, simulated keyboard viewport, editing,
menus, stretch/rebound and accessibility preferences. Apple reference:
developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass.

Chat empty-state alignment (2026-10-05): user reported misplaced elements after
restoring the two-row composer. The old empty greeting used fixed asymmetric
padding and an extra spacer instead of centering in the free space. The dock
now uses equal left/right content anchors and auto margins, without a centering
transform. `chat-glass.js` measures heading/dock bounds with ResizeObserver so
the greeting centers between them as the pane or composer resizes. Tests cover
empty-state centers and footer/greeting bounds at 650px and 900px heights across
desktop/tablet/mobile in both native and shell modes.

Roomier chat composer restoration (2026-10-05): user disliked the compact
Music-player-style single-row composer and approved restoring the older
two-row chat box. The floating Liquid Glass dock retains its wide conversation
alignment; the full-width textarea sits above Add (bottom-left) and Send
(bottom-right), with 12px inner padding and a 52px minimum writing field.
Heading/sidebar retain the approved reference layout. The chat harness verifies
writing-row width, vertical separation, bottom control alignment and >=120px
composer height in native/shell desktop, tablet and mobile configurations.

Music-reference chat layout (2026-10-05): user supplied an Apple Music iPad
screenshot and approved adapting its inset sidebar, editorial content heading,
and floating bottom controls to chat. Chat has a 240px translucent inset library
from 768px upward (collapsible to its existing rail); smaller screens use the
drawer. Sidebar search precedes New chat. The title is a plain h1, with an
anchored overflow menu on all sizes; Memories, Personality and theme join the
existing title actions there. The old utility bar is hidden. Composer is an
absolutely anchored glass dock with Add/input/Send in one row, native multiline
growth, and a ResizeObserver reserving its actual height at the end of the
thread. Main content scrolls beneath it. Empty conversations show New chat.
Layout rules are in the chat section of `src/site.css`; `chat-glass.js` owns
menu/dock wiring. `test-chat-liquid-glass.mjs` covers native/shell at 1280, 960,
and 390px in Chromium/WebKit, heading/menu, tablet collapse, dock anchoring,
editing, touch stretch, themes and accessibility modes.

Apple-guided chat glass correction (2026-10-05): user requested Apple's actual
implementation guidance. Sources: developer.apple.com/documentation/
technologyoverviews/adopting-liquid-glass and swiftui/applying-liquid-glass-to-custom-views.
Chat now restricts automatic glass enhancement to its prominent Send/sidebar
controls; title and utility groups each share one material with plain icon buttons.
Message/history actions and secondary sidebar links are plain. The composer keeps
its native editable material and rosewood Send. Below 768px, title actions move
into a root-level anchored menu in `AI/js/chat-glass.js`, with arrow/Home/End
navigation, Escape/selection focus restoration, outside-close and viewport clamping.
A scroll-edge treatment obscures the thread beneath controls, not the controls;
material is more opaque for text legibility. Reduced-transparency/increased-contrast
settings use opaque surfaces without blur/prism; forced colors use system colors.
Hidden titles and collapsed utility actions are inert. `test-chat-liquid-glass.mjs`
covers shared material counts, mobile menu wiring/keyboard behavior, readability
stacking, contrast/reduced motion and existing editing/stretch/scrolling contracts.
The engine now observes changes to reduced-motion preferences live, clearing
active deformation when enabled rather than requiring a page reload.

Chat Liquid Glass refinement (2026-10-05): user approved improving the existing
chat layout with the homepage's glass material. Composer, title capsule and
utility capsule use independent engine-owned surfaces; the composer conic
border/glow and duplicate HTML backdrop blur were removed. Send/Add controls
are circular, title/utility/sidebar controls have 44px targets, and narrow
phones wrap title actions inside the material. Sidebar is quietly translucent;
messages retain their existing layout. Chat chrome/button stretch is enabled
in shell children, while title/utility container motion stays static. Shell
omits its fallback Back on chat because it covered the mobile sidebar button.
`node test-chat-liquid-glass.mjs` (also `LIQUID_BROWSER=webkit`) exercises
native/shell desktop/mobile, theme agreement, editing/selection, menus, fixed
hitboxes, stretch/rebound and scrolling; Chromium also injects real touch.

Homepage profile stretching (2026-10-05): `.hero-profile` on root Home now
bypasses the shell-child static-motion restriction, enabling the existing
directional hold/pull and spring-back interaction. `node test-home-profile-stretch.mjs`
(also `LIQUID_BROWSER=webkit`) covers shell/native desktop and mobile, fixed
layout hitboxes, rebound and cleared press highlights; Chromium mobile uses
real touch injection.

Firm page navigation and history Back (2026-10-05): the user requested quicker,
stiffer Back/Forward page movement and a Back button that returns to the actual
previous page, with root Home as the direct-entry fallback. Shell Back traverses
browser history rather than pushing its configured parent link; native Back uses
same-origin referrer history. Shell history index survives refresh through its
entry redirect. Page slides use a critically damped frequency of 34 while chrome
geometry retains 22. Intentional native view-transition skips consume the ready
rejection. `node test-site-history.mjs` (also `LIQUID_BROWSER=webkit`) covers
previous-page return, preserved Forward, shell refresh, direct-entry fallback,
and arrival within 2px at 300ms.

Rapid theme canvas consistency (2026-10-05): iPad recording
`Downloads/ScreenRecording_10-05-2026 09-49-18_1.MP4` shows grey side gutters
while the AI landing's central sections switch directly between light/dark.
The global body color/background transition was interpolating independently;
`body.home-base` now switches immediately with its content sections. This also
covers the shell body. `node test-theme-rapid-toggle.mjs` (also
`LIQUID_BROWSER=webkit`) checks nine 70ms-spaced real toggle clicks at
1376px/DPR2, canvas color and shell/child theme agreement in both navigation modes.

Social dropdown details (2026-10-05): Options labels use medium weight (500).
GitHub and YouTube rows have 20px monochrome SVG logos before their labels;
shell descriptors reuse the native Socials row glyphs and URLs. The GitHub
navigation target is now `https://github.com/okemovail`.

Dropdown foreground/selection (2026-10-05): Options menu rows explicitly use
`var(--text-primary)` in `src/site.css` so iPad Safari cannot default their text
to blue. Light-mode `.lgc-selection-pill` uses a dark translucent fill (12%);
dark-mode selection retains the plugin's white translucent fill.

iPad expanded Tools icon color (2026-10-05): shell action buttons explicitly
use `var(--text-primary)` in `src/site.css`, preventing iPad Safari's native
blue button foreground. Light mode is near-black; the existing dark-mode
foreground remains theme-aware. iPad-sized rendered/computed icon coverage
is in `test-tools-webkit.mjs`.

iPad Tools glyph artifacts (2026-10-05):
`Downloads/ScreenRecording_10-05-2026 09-19-50_1.MP4` shows saturated magenta
glyph-sized top/right seams while the briefcase, droplet and chevron defocus,
not material-corner leaks. Normal split/rejoin traced to HTML CSS blur, with
an additional nested shell chevron morph blur. Tools SVG glyphs now own local
`feGaussianBlur` on their ink; split, shell morph and held-overlap blur channels
share that path instead of filtering HTML foreground layers. Morph cancellation
clears stale blur, and component teardown restores original SVG ink. iPad-sized
1376px/DPR2 regressions cover reversals, local defocus/sharp settling, held overlap
and rendered icon ink/magenta checks in `test-tools-webkit.mjs`. Desktop WebKit
does not reproduce the physical iPad GPU seam; device confirmation is still needed.

iOS Tools artifacts/performance (2026-10-05): compound material now owns a local
CSS `path()` clip matching its live contour, avoiding cross-layer SVG fragment
loss in WebKit. Tools excludes hidden shell placeholder actions and snapshots
native hitboxes before foreground writes; occlusion skips disjoint lobes before
reading glyph layout. Mobile animation measurements fell from 22 (shell) / 17
(native) to 5 per frame, including trigger physics. `node test-tools-webkit.mjs`
(also `LIQUID_BROWSER=webkit`) covers rendered pink-leak corners with the SVG
fragment removed, real surface count, read budget, reversal, stretch and rebound.
This is desktop WebKit coverage; physical iOS performance still needs user confirmation.

AI info-page glass navigation (2026-10-05): Goals, Research, Privacy and Terms
now share the AI landing's `NAV_CONFIG.variant = 'pages'`: glass Back to Labs21
on the left; circular hamburger, independent theme toggle and logo-first Chat
pill on the right. Their `home-base` class adopts the same material and navigation
insets; page-menu sizing rules are shared across that class. The Terms footer
returns to `/AI/index.html`. `node test-ai-info-glass.mjs` (also
`LIQUID_BROWSER=webkit`) covers native/shell mobile and desktop controls, theme
switching, menu reachability, route continuity and the footer return.

Rounded AI button material (2026-10-04): user screenshot showed a rectangular
pink fill behind the rounded Start here rim. Independent glass material now
uses the same explicit local `path()` clip as its live foreground contour,
avoiding a dependency on cross-layer SVG fragment resolution. The rendered
corner regression in `test-ai-home-stretch.mjs` removes that fragment to verify
transparent corners while retaining stretch/rebound in Chromium and WebKit.

AI landing in-page stretch (2026-10-04): user requested stretching for buttons
inside `/AI/index.html` content too. The independent plugin controls on
`[data-page="ai-home"]` now bypass the shell-child static-motion restriction,
including card CTAs, intro playback, carousel arrows and video-player buttons.
Reduced motion and webdriver guards remain active. `node test-ai-home-stretch.mjs`
(also `LIQUID_BROWSER=webkit`) verifies desktop/mobile pulls, rebound, real
Chromium touch and ordinary CTA navigation.

Rim-first nearby-color reflection (2026-10-04): user requested the stardust
reflection primarily on the facing glass rim, with roughly 70% less supplemental
color on the blurred interior. `liquid-design/source/liquid-design-colors.js`
now paints source-local SVG radial-gradient strokes on the live material contour
for both independent and compound controls, alongside the quieter face spill.
Native backdrop blur is retained. `node test-glass-color-reflection.mjs` (also
`LIQUID_BROWSER=webkit`) checks rendered rim/face balance, facing-edge preference,
stretch contour alignment and removal when the source leaves its range.

Native search scroll ownership (2026-10-04): supersedes the persistent-search
replica/anchor approach below. User still observed lag because child compositor
scrolling can precede parent JavaScript scroll-event synchronization. Search now
renders in its actual child document (`.hero-search`, `#hero-bar`, `#results-bar`),
with no fixed shell replica or cross-page morph. `glass-shell-search.js` only
enables native search touch routing; the plugin permits stretch on these child
search surfaces while other in-page buttons retain their static-motion behavior.
Native Home GET submission carries the query to Astra; input DOM identity is no
longer shared across documents. `test-native-search-scroll.mjs` (also exposed as
`test-glass-search-scroll.mjs`) verifies scrolling without parent synchronization,
stretch/release, centered labels, native submit and actual mobile touch gestures.
Persistent navigation and recording regression suites use child search controls.

Search navigation behavior (2026-10-04): user explicitly retained stretching
but removed cross-page search morph animations. `glass-shell-search.js` snaps
to the destination slot without geometry springs or entrance/exit fades, and
includes the owning iframe's offset so the search travels with page slides.
`glass-shell.js` updates that anchor on every page-slide frame. The retained
native input still survives navigation; touch/stretch/rebound are unchanged.
`test-glass-search-scroll.mjs` checks per-frame Home→Astra alignment and absence
of independent search animations in Chromium/WebKit.

Mobile search gestures and centering (2026-10-04): shell search/input use
`touch-action: none` to retain the pointer stream. Quick vertical swipes forward
scrolling, while horizontal pulls and holds of at least 180ms reserve liquid
stretch (submit gestures always stretch). Search buttons declare centered flex
layout on the host before plugin initialization, so its foreground wrapper
inherits flex rather than inline-block baseline alignment (previously ~2px high).
`test-glass-search-scroll.mjs` measures label centers in Chromium/WebKit and uses
Chromium touch injection for horizontal/held vertical pulls, rebound and swipes.

Search submit presentation (2026-10-04): user approved a Google-reference-inspired
right-hand pink pill containing a magnifying glass followed by bold Search,
without voice/image/AI controls. Native homepage and persistent shell use
`.search-submit-label` (700 weight, 18px decorative SVG, 8px gap) in `src/site.css`.
The icon is inside the submit button, not beside the input. Scroll anchoring,
native editing and liquid stretch remain covered by `test-glass-search-scroll.mjs`.

Search press-light release (2026-10-04): native input gestures do not capture
the mouse until an outside pull. Scrolling under a held input can therefore
deliver mouse release to the child page and leave the parent highlight active.
`src/glass-navigation.js` forwards child pointer-up/cancel to
`GlassShellSearch.releaseGesture()` so the original surface completes its
release spring. `test-glass-search-scroll.mjs` covers release inside the input,
outside pulls, and release in child content after scrolling, in Chromium/WebKit.

Search content anchoring (2026-10-04): the persistent search is page content,
not freely deformable floating chrome. Same-slot scroll/layout changes in
`src/glass-shell-search.js` shift its geometry immediately rather than
retargeting the navigation spring. Wheel and vertical touch gestures over the
shell search forward to its owning child page; input text remains native.
The search and submit retain their liquid pull/stretch appearance; only their
layout anchor follows page scrolling immediately (user clarification).
`node test-glass-search-scroll.mjs` (also `LIQUID_BROWSER=webkit`) checks live
scroll/reversal alignment, wheel forwarding, touch forwarding and anchored stretch;
`test-persistent-glass.mjs` verifies retained input/navigation continuity.

Light-mode refresh icon correction (2026-10-04): `glass-shell.html` now sets
`data-liquid-design-theme` alongside its early resolved `.dark` state, before
the glass engine loads. Without that explicit theme, a saved light preference
over OS dark mode rendered persistent Socials/Tools icons white after refresh.
`node test-glass-theme-refresh.mjs` (also `LIQUID_BROWSER=webkit`) covers initial
load and refresh for saved light/dark and system preferences in shell/native modes.

Socials dropdown breakpoint (2026-10-04): below 430px, the top-left dropdown
opens 12px below the Labs21 navigation row; at 430px and wider, its top edge
aligns with Labs21's top inset. Native `src/nav.js` and persistent
`src/glass-shell-controls.js` apply placement before click, keyboard and
hold-to-open measurement. `test-glass-recording.mjs` covers both navigation
modes at 429, 430, 768 and 1280px, including held material deformation.

Return-navigation menu flash (2026-10-04, `Videos/2026-10-04 20-38-37.mp4`):
Options/Tools controller teardown restores initialization-time inline styles,
which displaced the hamburger by 49px on the return to Home before the spring
animation began. `src/glass-shell-controls.js` reapplies live shell geometry
immediately after teardown, before the incoming controller measures its layout.
`test-glass-navigation-performance.mjs` checks first-frame handoff alignment in
Chromium and WebKit alongside persistent button identity.

Expanded Tools rim consistency (2026-10-04): user subsequently requested the
same top reflection on the sun, Liquid Design and Selected work actions as on
the chevron. Every dark expanded shell Tools lobe now has its own local contour
reflection; collapsed controls and other navigation groups retain their settings.
Rendered pixel regressions cover all four controls in `test-glass-recording.mjs`.

Expanded Tools rim correction (2026-10-04): user clarified the missing top
reflection affects only the expanded chevron; keep other controls' rim settings.
The shell's dark expanded Tools trigger has a lobe-local top reflection path,
following its live contour. Theme Tools action uses the full eight-ray sun.
`test-glass-recording.mjs` checks the icon and rendered chevron top-edge pixels.

Navigation latency and direction correction (2026-10-04): Home and AI landing
use locally compiled `src/output.css`, with their palette aliases in
`src/input.css`, removing the parser-blocking Tailwind Play CDN. Shell Lumen
starts after `glasspagesettled` and uses the existing video cinematic to avoid
synchronous WebGL probes/compilation stalling live glass; native pages retain
adaptive WebGL. Page visit order controls in-page return direction (previous
on the left, new on the right), alongside browser history direction. Tools
chevrons and shared menu/leading identities use pop-first face morphs; changing
Tools/Options controllers retains the button node. Regression:
`node test-glass-navigation-performance.mjs` plus recording/persistent suites.

Persistent button morph sequence (2026-10-04): user approved pop first with
the old icon still sharp, then blur into the destination icon and settle.
`src/glass-shell-controls.js` applies an 8% wrapper pop over 400ms, begins
defocus at 120ms, swaps at 220ms, and sharpens over 180ms. Interrupted or
retiring controls cancel stale swaps; reduced motion switches immediately.
`test-glass-recording.mjs` verifies the ordered phases and latest-target wins.

Recorded shell regressions (2026-10-04, `Videos/2026-10-04 19-40-40.mp4`):
programmatic destination focus must not give `main`/`h1` a page-sized accent
outline; persistent search needs its own focus reset and an enhanced accent
submit button. Preserve homepage Tools (More/Close chevron, horizontal actions,
logo after Labs21) separately from AI Options and Socials identities. Compound
shell wrappers must remain absolutely positioned; plugin-relative positioning
otherwise adds normal-flow offsets. Clamp Options menus before pointer/keyboard
opening, slide Socials clear of overlapping Tools, and handle same-page hash
links without replacing the child document. Regression: `node
test-glass-recording.mjs` (also `LIQUID_BROWSER=webkit`), alongside
`node test-persistent-glass.mjs` for held gestures and interrupted navigation.

Persistent glass direction (2026-10-04): after comparing
`Videos/2026-10-04 18-30-22.mp4` with the Apple Notes reference, the user approved
a persistent live-material navigation layer. Snapshot pairing cannot preserve
native pointer capture or controller spring velocity across document teardown.
Design: `docs/superpowers/specs/2026-10-04-persistent-glass-navigation-design.md`.
Acceptance must exercise held gestures and interrupted navigation, not just names
or endpoint screenshots. Architecture details await written-spec review.

Persistent glass matching (2026-10-04): user wants explicit correspondence,
with fade-out when no matching destination glass exists rather than forced
shrinking/merging. `data-glass-key` assigns a stable identity; `data-glass-to`
on outgoing controls targets a destination identity. Shared navigation defaults
to its semantic roles. New unmatched controls fade in; absent controls fade out.

Persistent shell implementation (2026-10-04): live HTTP pages enter
`glass-shell.html` before app initialization, restoring the public URL with
History API. `__glass_page=1` is the explicit same-origin child bridge mode;
`__glass_native=1` bypasses the shell for direct-page diagnostics. Webdriver uses
direct pages unless its guard is explicitly disabled by live tests.
`src/glass-shell.js` owns routing and spring-driven page slides;
`src/glass-shell-controls.js` owns persistent keyed navigation nodes and menus;
`src/glass-shell-search.js` owns one native search input across Home/Astra.
Page globals initialize inside separate frames; outgoing Lumen is disposed.
Run `node test-persistent-glass.mjs` (also `LIQUID_BROWSER=webkit`) for actual
held pointer continuity, input identity, menu reversals, child-content blur,
history, stale-load cancellation, theme and unmatched fade behavior.

Persistent glass refinement (2026-10-04): shell controls, menus and search use
Satoshi explicitly. In-page child controls keep their native glass appearance
but disable drag/stretch physics; floating shell controls retain live gestures.
Page slides, control geometry and search share `src/glass-shell-motion.js`, an
analytic critically damped elapsed-time response, so slow frames cannot cause
chrome to trail the page. Retargeting preserves current position/velocity.
The Apple Notes recording is the visible timing reference; exact native physics
cannot be established from the recording alone.

Glass continuity (2026-10-04): navigation and search transition identities are
assigned only during `pageswap`/`pagereveal` using `.glass-navigation-transition`.
Permanent `view-transition-name` on a glass ancestor creates a backdrop root and
blocks its descendants from blurring the page (verified with rendered stripe
contrast). Navigation controls pair individually as `site-nav-primary`,
`site-nav-menu`, `site-nav-theme`, and `site-nav-leading`; never name the entire
navigation screenshot. Legacy nav capsules use the real native glass surface too.
Cross-page links retain their current geometry for capture; in-page Tools links
still retract. Regression: `node test-liquid-glass-continuity.mjs` (also
`LIQUID_BROWSER=webkit`; Windows WebKit can lack native blur rasterization).

Apple continuity reference (2026-10-04): user supplied
`Downloads/ScreenRecording_10-04-2026 18-11-34_1.MP4` (6 seconds, iOS Notes).
The bottom toolbar stretches into a search field while its contents briefly
defocus; the separate compose control persists and the page slides beneath.
Cross-page glass keeps the old snapshot visible under the incoming blurred-to-
sharp face, avoiding a two-sided fade that thins out the material mid-transition.

Recorded continuity correction (2026-10-04): user supplied
`Videos/2026-10-04 18-19-12.mp4`, exposing an orphan homepage search snapshot,
whole-nav scaling and replayed content reveals. `src/glass-navigation.js` must
load synchronously in the head: deferred adapter initialization is too late for
`pagereveal`. Navigation pages use `<link rel="expect" blocking="render"
href="#site-navigation-ready">` to prevent capture before nav injection;
`src/nav.js` mounts immediately once body exists. Pair search only between root
home and Astra, and complete reveal states before destination capture. The
continuity harness includes actual homepage↔AI navigation and midpoint frames.

AI landing homepage-base adaptation (2026-10-04): `AI/index.html` shares the root
homepage's `.home-base` typography, material appearance, compact inset lists,
footer, and horizontal Liquid Design Tools/Socials navigation. Keep the complete
Lumen intro and both video carousel slides. AI-specific layout stays in the
`[data-page="ai-home"]` section of `src/site.css`. Tools supports optional
`toolsWork` and `toolsSecondary` links; Labs21's primary action opens Chat,
and its secondary Tools action returns to the root homepage.

AI landing navigation correction (2026-10-04): top-left is a native glass back
link to `/index.html`. More beside Chat uses the Liquid Design Options menu
with Goals, Research, Privacy, Terms, and theme actions (`NAV_CONFIG.variant =
'pages'`). Labeled menu rows keep all five actions accessible on narrow phones.

AI landing navigation refinement (2026-10-04): the right-hand controls are
hamburger menu, independent theme toggle, then Chat. The hamburger contains
only Goals, Research, Privacy, and Terms; theme stays visible outside the menu.

AI landing control details (2026-10-04): hamburger trigger is circular
(`border-radius: 50%`); the Chat pill places the Labs21 logo before its text.
The menu trigger retains its hamburger glyph when open and closed; the liquid
surface morph returns to the circular hamburger button, never an X icon.

Liquid Design naming (2026-10-04): the public plugin is now `liquid-design/`,
with `liquid-design.css`, `liquid-design.js`, `data-liquid-design-*` attributes,
`--liquid-design-*` appearance variables and `LiquidDesign.refresh()/destroy()`.
The production adapter is `src/liquid-design-site.js` / `LiquidDesignSite`.
Build/export using `node liquid-design/build.mjs --export-portable`; the original
worktree retains its `.worktrees/liquid-glass` Git location but its portable folder
is `liquid-design/` and builder is `tools/build-liquid-design-plugin.mjs`.
Existing historical test filenames remain `test-liquid-glass-*.mjs`; their
fixtures and asset references use the new public names.

Portable glass update (2026-10-04): approved production engine sources and material
defaults are exported into `.worktrees/liquid-glass/src/` and its standalone
`liquid-glass/` folder using `node liquid-glass/build.mjs --export-portable`.
The standalone bundle includes optional `data-liquid-glass-navigation` pairing
and `data-liquid-glass-move` slide-away wrappers, collision-aware Options menu
offsets including hold-open, and native surface/nested-control fixes. Runtime
needs only plugin CSS/JS. Verify with `node test-liquid-glass-port.mjs` (also
LIQUID_BROWSER=webkit) and the original worktree's `test-liquid-glass-plugin.mjs`.

Homepage “stardust” lettering uses a purple deep-space texture clipped inside
the native text (brighter lavender in dark mode), preserving the page palette.
Homepage glass opts into restrained violet/blue prismatic perimeter reflections;
the plugin ties intensity/orientation to existing touch and deformation springs.
This is a stylized optical edge effect, not physical diffraction simulation.
Stardust stars are dense, tiny and dim; the text span has .08em paint padding
to prevent final-glyph clipping. The added synthetic interior light wash was
removed at the user's request. Stardust is an explicit purple color source for
the plugin's nearby-color spill; the search surface uses a 160px proximity range
to softly reflect that nearby heading, with the default 80px elsewhere retained.

### Homepage pillars (2026-10-21) — supersedes the 2026-10-19 hero/work below

User asked for a C2MTL-poster-style front page (flat abstract shapes, hot
magenta/orange/cobalt/violet). Root `index.html` hero is now four full-height
poster pillars, `.pillars > a.pillar--{aion,astra,word,labs}`, linking to
`/AI/chat.html`, `/search/`, `/word/index.html`, `/AI/index.html`. Art is
subagent-drawn SVG in `images/pillars/{aion,astra,word,labs21}.svg` (400x1000
viewBox, calm dark bottom 20% for labels). Hover/focus widens a pillar
(`flex-grow: 2.4`) and reveals a white "Learn more" pill; mobile (<768px)
stacks 240px bands with Learn more always visible and a stronger label scrim.
A visually hidden h1 names the four services. The Work rows, Next up, quotes
and the hero search were removed; the footer + `OKEMOVAIL` `.home-mark` stays
as the bottom. Old markup backed up only in Temp. CSS: "Homepage pillars
(2026-10-21)" block at the end of `src/site.css`. "AION" is the user's name
for the AI pillar (the model is still Saga elsewhere).
Revision same day (user, second C2MTL reference): pillars are full bleed
(100svh, no gaps, no rounding) and the name/tag/Learn more appear ONLY on
hover/focus, top-left of the pillar with a top scrim. A large white
`.pillars-mark` "OKEMOVAIL" sits bottom-left over the art (the old footer
`.home-mark` was removed). Mobile: four equal bands filling the screen, names
always visible, tag/Learn more hidden, LABS21's name lifted to the top of its
band so it clears the wordmark. CSS: "Pillars, full bleed" block after the
pillars block.
Second revision same day: OKEMOVAIL `.pillars-mark` is white type in a solid
black box flush to the bottom-left corner. At >=1024px `.home-pillars` is a
`minmax(0,1fr) minmax(0,1fr)` grid: pillars left half, `.home-now` right half
(art `images/pillars/now.svg`, stacked red-orange discs on cobalt) with a
black "Now building" box bottom-right (OkemoAI Labs, Liquid Design, Saga).
The `minmax(0, …)` matters: plain `1fr` let the no-wrap pillar names push the
left column past 50%. Below 1024px the Now panel stacks under the pillars.
Third revision same day: a hovered/focused pillar shows ONLY its name plus a
giant white rightward arrow (`.pillar-arrow` SVG; "Learn more" kept as
visually hidden text), vertically centred over a flat dark tint. Tagline is
in the DOM but hidden. "Now building" box is larger, vertically centred in
the right panel and flush to its right edge. Mobile bands show name left and
a 40px arrow right.
Fourth revision same day: display type (pillar names, OKEMOVAIL mark,
"Now building", footer "o.") is Fraunces from Google Fonts (variable, SOFT
100, weights 800-900); body stays Satoshi. Arrow uses round caps/joins. Hover
tint is a multiply-blended plum so the hot colours deepen rather than go
brown. All five SVGs were redrawn denser/more chaotic under one shared system
(fixed 10-colour palette, circles/half/quarter circles, thick rings, hard
stripes, dot grids, one wavy band, one huge hero shape each, max one lime
accent). Footer `.home-foot` replaces `.home-close`: "o." mark, four link
columns, dotted rule, legal left + "Connect:" right (reference-style).
Mobile bands use uniform padding so all four are equal height.
Fifth revision same day (user: "represent the different products, not random
shapes"): all five SVGs redrawn with product motifs in the same palette/style.
AION = chat bubbles + typing dots + Saga open book + thought rings; ASTRA =
magnifying lens over a ringed planet + search pill + result rows + stars;
WORD = tilted cream page with text-line bars, lime cursor, format capsule,
ruler, pen nib; LABS21 = cream-outlined flask with bubbling liquid, neural-net
nodes, test tubes, atom; now.svg = stacked discs + stretchy glass pills
(Liquid Design) + Saga progress bar/loss curve/book + gears + hazard stripe.
Hero motifs sit in x100-300 / y~350-650 so they survive the narrow desktop
crop and the mobile band crop.
Sixth revision same day (user: "more pointy serif"): display font is now
Playfair Display 700-900 (Google Fonts), replacing Fraunces, with
`font-variant-numeric: lining-nums` so LABS21's "21" sits on the cap line.
Mobile bands get a left-to-right dark scrim + soft text shadow because
Playfair's hairlines disappear on the busy art.

### Homepage rebuild (2026-10-19) — supersedes the 2026-10-03 layout below

Root `index.html` was rebuilt to pass the taste skill (`lint.mjs` 0/0,
`inspect.mjs` 0 FAIL; accepted WARNs: glass = house Liquid Glass controls,
palette-cream = existing parchment, no-footage) and the Vercel Web Interface
Guidelines. Structure: solid "Made of stardust." h1 (no gradient texture, no
eyebrow, no `data-liquid-color-source`), a lead sentence beside the
`.hero-profile` glass button, the native Astra GET form (`type="search"`);
`#work` "Things I've made" on a full-bleed flat accent-mixed band (rosewood
tint light / deep plum dark) with alternating screenshot rows for Saga, Astra,
Okemo Word, Liquid Design using `images/work/*.webp` + `-dark.webp` (swapped
by `.dark`); an accent "Next up: OkemoAI Labs" field; quotes on
`--bg-elevated`; footer links + © and a giant `OKEMOVAIL` wordmark cut to its
top half (`.home-mark`, container-query sized edge to edge, aria-hidden).
Motion is CSS scroll-driven (`animation-timeline: view()`), off for reduced
motion. No hairlines, monospace, index numbers or emoji in meta. GitHub is
`github.com/okemovail`. CSS: "Homepage rebuild (2026-10-19)" block in the
PAGE: HOME section of `src/site.css`. `okemollm/index.html` was already out of
sync and was not updated. `test-glass-home.mjs` still targets the old
`.work-row` list/stardust markup and needs rewriting. The stardust and
Selected-work notes below are historical.

### Homepage Liquid Design redesign (2026-10-03)

The root `index.html` landing page follows Apple content-first hierarchy with the
existing parchment/rosewood and dark-mode palette. Use the shipped Liquid Glass
engine and site adapter for its controls, not CSS-only imitation glass. The hero
leads with “Made of stardust.” and native Astra GET search. A **Liquid Design**
framework-showcase link is the fourth Selected work row and points to
`/design.html` (superseding the former separate strip beneath three projects).
The section count is 04 projects. These are editorial content rows, following
Apple's Lists and tables / Materials guidance, not glass controls. References:
The approved screenshot presentation (2026-10-04) is a compact inset list:
one rounded content container, titles on the left, short muted details on the
right and quiet trailing chevrons, with equal inset separators. No project
icons or stacked descriptions. Dark mode uses the reference's charcoal
surface (#1c1c1e); light mode keeps the existing site palette. Labs carries
Coming soon as its right-hand detail and has no navigation chevron.
No numbered columns or duplicate action labels. Keep native row links.
`docs/research/2026-10-04-apple-selected-work-lists.md`.
Homepage appearance lives in the home section of `src/site.css`;
scroll reveals use `src/motion.js` for reduced-motion/webdriver and no-JS safety.
The homepage opts into `NAV_CONFIG.variant = 'tools'` in `src/nav.js`: use the
portable example's actual Tools split/rejoin component for Work, Liquid Design,
and theme actions. The trigger stays at the right of a fixed mobile-safe footprint.
The homepage Tools nav resets inherited capsule padding to zero so its top and
right viewport insets match (24px desktop, 16px at widths up to 400px).
Tools navigation has a left chevron for More and a right chevron for Close.
A pink Labs21 link with its logo on the right targets `/AI/index.html`. The
icon-only left-chevron trigger sits directly to its left, switching to a right
chevron when open (accessible More/Close names). Actions expand leftward on all
screen sizes. Mobile uses 44px controls, 6px action gaps and a compact Labs21
pill with bold Labs21 text. Tools actions expand horizontally in the same row
on mobile too; the user explicitly rejected downward expansion.
Homepage Socials lives in a separate root-level nav at the top-left, aligned
with the top-right navigation (24px insets; 16px at up to 400px). Its circular
connected-nodes button uses the engine's Options dropdown for GitHub and
YouTube, with keyboard navigation, Escape focus restoration and outside-close.
Controls retain their normal sizes and Labs21 keeps its bold text. Opening
Socials closes Tools; if its 200px dropdown would overlap the opposite chevron,
the menu moves below that row with a 12px gap. Expanded Tools remains horizontal;
if it overlaps the Socials circle, that circle slides off the left edge of the
viewport, then returns when Tools closes. Never shrink controls
The Socials container owns a transform transition using --dur-4/--ease-smooth;
the circle must visibly travel left and back, rather than disappear instantly.
or hide labels to resolve collisions. Layout is set before the glass engine
measures its opening path; the menu offset is passed into the engine controller.
Pointer-down prepares that menu offset before hold-to-open starts, so long presses
use the same below-chevron placement as clicks and keyboard activation.
At desktop widths (>=1024px), both floating navigation groups sit 32px from
the top and align with the 1024px main-content edges, with at least 48px side
insets. Mobile retains its existing viewport insets.
Selected work rows are 52px tall with 12px vertical padding.
The user removed the two-line “A one-person corner…” hero description.
Production glass theme is explicitly synchronized by `src/liquid-glass-site.js`
from the page's root `.dark` class; a saved light theme must override OS dark
preference. Compound Tools controls bypass independent adapter enhancement.
Homepage light glass uses a uniform near-white translucent veil (64%), with no
vertical shading: the reference's darker upper area came from backdrop content.
Keep 12px backdrop blur and a faint dark contour beneath the bright rim so it
remains visible over white. Its white foreground touch light peaks at 68%.
The homepage grey contour is only .5px; the 1.25px white rim is more prominent
at the top (85%) and bottom (62%) in light mode, with subdued side reflections.
Dark-mode edges follow the user's quieter reference: .75px white rim, 24% top
and 12% bottom opacity, with very subdued intermediate reflections.
Touch highlights live in clipped, pointer-inert
foreground layers above text; fill/blur remain below. The profile picture is a
native glass button with hold/pull/stretch/rebound and a fixed layout hitbox.
Dark homepage glass uses an 18% charcoal veil with the same 12px blur, following
the user's transparent Apple reference while retaining blurred background detail.
The Tools trigger is labeled **More** when closed and **Close** when expanded.
Foreground highlights use explicit local `path()` clipping from the same current
material contour, including during press/pull and hash navigation.
The complete homepage search pill opts into `data-liquid-glass="surface"`,
not just its submit button. Its native input and GET submission remain intact;
the engine owns blur, perimeter, restrained stretch and foreground highlights.
Editable plugin surfaces keep a full-size foreground wrapper so native input
text/placeholders share material X/Y scaling. No extra pink focus box is painted
around the homepage search surface; submit-button keyboard focus remains visible.
Nested plugin controls convert viewport measurements back to their group's local
CSS space before painting. Parent surface stretch must affect child material,
rim, touch light and label exactly once, including independent child presses.
Homepage scroll edge (2026-10-19): at 390px, scrolled content (e.g. the
"Selected work" heading) collided with the transparent floating glass nav.
`src/nav.js` (variant `tools` only) injects `.home-scroll-edge`: a flat
`var(--bg)` band (no gradient, no backdrop blur) at `--z-chrome`, under the
`--z-nav` controls, sized by `--home-nav-edge` (72/80/88/96px across the nav's
400/600/default/1024px breakpoints = inset + control + 12px). It fades in once
`scrollY > 2`. `html` gets `scroll-padding-top` so anchor/focus targets land
below it. In the persistent shell the band lives in the child document
(beneath the shell's `#glass-shell-chrome`), so it works in both modes. CSS is
the "Homepage scroll edge" block at the end of `src/site.css`. User revision
same day: the top bar stays transparent; the band is no longer canvas-coloured
but a solid black tint (`--home-scroll-tint` .24 light / .72 dark) shaped by a
mask that fades it from opaque at the top edge to transparent 32px below the
nav row (mask, not a painted colour gradient). Pre-existing
failures at that time, unrelated: `test-glass-recording.mjs` (More click
timeout after Escape), `test-glass-home.mjs` (expects github.com/ar12c, but
Socials now targets okemovail), and `test-z-index.mjs` ("chat overlays").

### Liquid-glass interaction correction (2026-09-29)

The planned liquid-glass lab must not drag controls directly or deform diagonally. During a drag, resolve the current dominant signed axis dynamically to exactly one of up, down, left, or right; direction may switch during the same gesture, with a small crossover hysteresis to avoid flicker. The rendered material center may move, but very stiffly at only 5-8% of pointer displacement (6% baseline). Most travel must appear as facing-edge stretch, and native button content moves no more than half of the material-center offset. The outer track and DOM layout remain fixed.

### Lumen 1.9 AI landing hero (design approved 2026-09-08)

The planned `AI/index.html` hero introduces one provisional model named **Lumen 1.9** through an eight-second NASA-cinematic Solar → Terra → Luna journey. Capable devices use adaptive Three.js with locally hosted NASA-derived textures; low-end devices use a matching pre-rendered fallback, while reduced-motion and webdriver receive the final poster immediately. The sequence ends on the asymmetric "Mission title" composition (Terra upper-right, Lumen copy lower-left), holds until the user deliberately selects one of the two existing video slides, and provides Skip intro followed by Replay. This is landing-page branding only and does not rename Saga in chat or backend data. Approved design: `docs/superpowers/specs/2026-09-08-lumen-solar-system-hero-design.md`.

## Stacking layers

As of 2026-08-20, root-level floating UI uses one semantic z-index scale in
`src/site.css`: `--z-content` (0), `--z-chrome` (100), `--z-nav` (200),
`--z-popover` (300), `--z-scrim` (400), `--z-dialog` (500), `--z-toast` (600),
and `--z-preloader` (700). Use these tokens for fixed/sticky page-level layers;
do not add arbitrary large values or Tailwind `z-*` utilities for new overlays.
Small numeric values remain valid for local ordering inside an intentional
component stacking context (illustration leaves, pseudo-element covers, code
headers, etc.). A child's z-index cannot escape an ancestor stacking context:
fullscreen/dialog elements must be direct root participants, or their ancestors
must not set `z-index`, `transform`, `filter`, `contain: paint`, or similar traps.
Regression harness: `node test-z-index.mjs`.

### Okemo Word Focus Canvas

`word/index.html` uses the Focus Canvas layout: a slim document bar, always-visible floating `.format-capsule`, centered editorial `.editor-paper`, and Oaky collapsed by default behind `#ai-edge-tab`. At `<=1024px` Oaky overlays instead of squeezing the document; at `<=768px` the sheet is edge-to-edge and Oaky is full-screen. Word page styles remain in the `[data-page="word"]` section of `src/site.css`; retain all existing editor/formatting IDs because the inline script and `test-word-focus.mjs` depend on them. Use semantic z-index tokens and reserve `--shadow-float` for the capsule, menus, status chip, and other genuinely floating layers. Run `node test-word-focus.mjs` and `node test-z-index.mjs` after Word changes.

## Flat design language (site-wide)

**As of 2026-08-19 the site is FLAT** (spec `docs/superpowers/specs/2026-08-15-flat-design-language-design.md`,
plan `docs/superpowers/plans/2026-08-15-flat-design-language.md`). This replaced
the 2026-07-01 "refined" semi-skeuomorphic surface (whisper gradients, hairline
inset highlights, lift shadows, accent glows — all gone; the glossy/wet-glass
look before it was retired 2026-07-01). All pages link `src/site.css` (see
§2–§3 there for tokens + shared components). The language:

- **Solid fills, 1px borders, zero depth on resting surfaces.** No gradients
  on controls, no inset highlights, no drop/inset shadows, no accent glows,
  no backdrop blurs on panels, no hover lifts. Hierarchy by **color, not
  depth**: `.skuo-accent` = solid accent fill (white text); everything else
  grey via `--skuo-neutral`.
- **One functional depth budget:** `--shadow-float`
  (`0 12px 32px -12px rgba(0,0,0,0.28)` light / `0.6` dark, declared on
  `:root`/`.dark`) is reserved *exclusively* for layers that physically float
  above the page — the nav capsule (`.ov-nav__bar` + `.chat-capsule` +
  `.header-island`), modals, dropdowns/menus, popovers, toasts, the settings
  panel, Astra's `.suggest`. Never on resting controls.
- **Motion stays; lifting goes.** Hover = fill shift only
  (`--chrome-fill-hover`, dark lightens instead of darkening). Press =
  `--chrome-fill-active` + `scale(0.97)` (`0.94` for `.skuo-icon`) on
  `var(--ease-soft)`. `:focus-visible` keeps a crisp flat ring
  (`0 0 0 3px color-mix(--skuo-accent, transparent 55%)`) — an a11y
  indicator, not depth.
- Buttons do **not** recolor to accent on press (removed 2026-07-01).
- Modal/scrim **dims stay** (opacity is not depth); scrim blurs are gone.
- Decorative **color** effects are not depth and stay: chat's animated conic
  `.input-box-wrap` (incl. its is-generating glow), Astra's rainbow-conic AI
  panel + gradient wordmark, star fields, the book-flip indicator, the
  AI-landing 3D storybook (an illustration, not UI chrome), the voice overlay
  orb glows (status visualizations), text gradients.

The system classes: `.skuo` (grey neutral base), `.skuo-accent`, `.skuo-neutral`,
`.skuo-icon`, `.skuo-pill`; `ui-` namespace components (badges, seg, opt, etc.)
share the same flat recipe.

**IMPORTANT — the `--chrome-*` recipe is declared ON THE CONSUMER ELEMENTS, not
`:root`.** It embeds `var(--skuo-surface)`/`var(--skuo-glow)`; those are only set
on the control elements. A custom property declared at `:root` substitutes its
nested `var()`s once, in root scope (where `--skuo-surface` is unset → grey
fallback), and inherits that *frozen* value down — so a `:root` recipe makes
EVERY control grey regardless of `.skuo-accent` (real bug, fixed 2026-07-01).
The recipe lives on a selector list of all consumers (`.skuo, .skuomorphic-btn,
.skuomorphic-button, .ui-badge, .ui-badge--tiny, .ui-opt input, .ui-seg
button.on`, plus a `.dark` copy). The names were kept; the values are flat:
`--chrome-fill: var(--skuo-surface, …)` (solid color, consumed via
`background-color`, NOT `background-image`), `--chrome-fill-hover`/`--active` =
`color-mix` darken 5%/10% (lighten 8%/13% in dark), all `--chrome-shadow*` =
`none`. `--skuo-glow` is retired to `transparent` everywhere (kept declared so
stray consumers don't break); the vestigial `.skuo::before` sheen
pseudo-element was deleted outright.
**To add a new control that uses `var(--chrome-*)`, add its selector to that
list.** To make any button match: set `--skuo-surface` (grey via
`--skuo-neutral`, or `var(--skuo-accent)`) and apply
`background-color: var(--chrome-fill); border: 1px solid var(--chrome-border);`
with `:hover` → `--chrome-fill-hover`, `:active` → `--chrome-fill-active` +
`scale(0.97)`.

- **Neutral** surface = `var(--skuo-neutral)` — plain grey (`--bg-elevated` light,
  `color-mix(--bg-elevated, white 6%)` dark), dark text. "Important things
  accent, everything else grey."
- **Inputs:** white fields (`--bg-white`; = `--bg-elevated` in dark), 1px
  `--border-strong`, NO recessed inner shadow; focus = accent border + flat
  ring (`transparent 78%` mix). Element-attribute specificity, never
  `!important`.
- **Cards (`.card`)** and resting panels (chat sidebar, `.Cadance-card`,
  editor/version `.editor-paper`/`.manage-paper`, word `.editor-paper`):
  border-defined flat — no shadow, no inset highlight, no blur.
- **Selected state = solid accent** (`.ui-seg button.on`, chat
  `.history-item-active`, `.Cadance-theme-*` — no gradient, no glow; the
  theme-icon selection keeps a 3px accent ring).

Notes for future button work:
- `.skuomorphic-btn` (chat) is treated as **neutral** by the shared file.
  `.skuomorphic-button` is intentionally NOT aliased to accent in the shared
  file (info pages use it as a neutral pill).
- `.discord` brand button stays solid `#5865F2` (`.skuo discord`).
- `whitename.html` has no buttons.
- `design.html` is the public showcase; `design-lab.html` is the flat design
  sheet (renders the real shared classes; its page-scoped override block in
  `src/site.css` pins the 2026-08-19 recipe as a historical reference).
- History: pre-flat specs `2026-06-30-skeuomorphic-buttons-design.md`,
  `2026-06-30-chrome-button-design-language.md`.

## Unified inputs, cards, and the showcase page

`src/site.css` (§2) also unifies form inputs and cards:
- **Inputs:** bare `input[type=text|email|search|password|number|url|tel]`, `textarea`, and `select` get a flat white field + 1px border + accent focus ring, styled globally at *element-attribute specificity* so any page-level class/id rule (chat input bar, word `#doc-title`/`#ai-input`, editor) overrides automatically. Never add `!important` to these rules.
- **Cards:** opt-in via the `.card` class (border-defined flat surface, dark-mode aware — no shadow, no inset highlight); `.card-pad` adds internal padding. Nothing is styled as a card unless it has `.card`.

Reusable components beyond buttons/inputs/cards live in `src/site.css` under the **`ui-` namespace** (opt-in, themeable, dark-mode aware): `.ui-badge` (+ `--accent`/`--tiny`), `.ui-crumb`, `.ui-accordion` (on `<details>`), `.ui-bullet`, `.ui-opt` (checkbox/radio rows, `.is-disabled`), `.ui-field` (input with leading `.lead` icon), `.ui-info`, `.ui-seg` (segmented control), `.ui-cell`. Inner element selectors are scoped under their `ui-` parent (e.g. `.ui-cell .av`) so plain names never style anything globally. The `ui-` prefix was verified collision-free across all pages — edit a rule here and it updates that component on every page that uses the class.

`design.html` (repo root) is the public showcase — buttons, inputs, cards, and color-token swatches rendered live from `src/site.css`, with its own `.dark`/`vail_theme` toggle. It's linked from `index.html` (desktop nav, mobile menu, footer). Keep it in sync when adding new shared components.

Design/plan docs: `docs/superpowers/specs/2026-06-30-unified-design-system-showcase-design.md` and `docs/superpowers/plans/2026-06-30-unified-design-system-showcase.md`.

## Universal adoption — one file controls every control

As of 2026-07-01 every page consumes the shared classes **directly**; page-local
button/card/input *appearance* classes were removed. Inline `<style>` blocks now
hold only **layout** for controls (size, position, flex/grid, responsive
show/hide, child-element rules). To restyle any button/card/input/badge
site-wide, edit `src/site.css` (§2 tokens / §3 components / page sections) alone.

What changed:
- Page-local button classes deleted in favor of `.skuo` (+ `.skuo-accent` /
  `.skuo-neutral` / `.skuo-icon` / `.skuo-pill`): landing
  `.g-cta`/`.btn-ink`/`.btn-line`/`.g-icon`, editor `.toolbar-btn`/`.control-btn`,
  word `.hdr-btn`/`.tb-btn`/`.qa-chip`/`.export-item`/`.ai-clear-btn`/`.ai-mobile-close`,
  version `.btn-primary`, AI-landing/info `.skuomorphic-button`. The per-page
  `--chrome-*` "glossy override" blocks were all removed.
- `.skuomorphic-card` (per-page) replaced everywhere by shared `.card`.
- Active/pressed states (editor & word toolbars, chat settings tabs, word AI
  toggle) now toggle the **`skuo-accent`** class via JS instead of a page-local
  active rule (editor's old active rule was dead and was not resurrected).
- **`.discord`** brand button is now a shared modifier in `src/site.css` §3
  (use `class="skuo discord"`); the per-page copies were deleted.
- Chat modal buttons use `.skuo`: confirm = `skuo skuo-accent`, cancel =
  `skuo skuo-neutral`, danger = `skuo` + the kept red `.modal-btn-danger` fill.

Intentional exceptions (deliberately NOT `.skuo`, kept page-local):
- `.modal-btn-danger` (semantic red) and `manage.html`'s red delete icon button.
- Chat bespoke surfaces: `.input-box-wrap` (animated conic-gradient input bar —
  its corner radius is derived from the send button: `calc(8px + 10px)` =
  `#send-btn` radius + `#input-inner` vertical padding, so the corners nest
  concentrically around the button, 2026-08-15),
  `.sb-search-input`, `.Cadance-card` (flat border-defined panel — the blur was
  removed 2026-08-19), `.mem-consent-card`
  (accent-tinted notice).
- `word/#doc-title` (deliberately borderless inline title field).

When adding a control to any page, use the shared class — do not author new
button/card appearance in a page's `<style>`.

Spec/plan: `docs/superpowers/specs/2026-06-30-universal-design-system-adoption-design.md`,
`docs/superpowers/plans/2026-06-30-universal-design-system-adoption.md`.

## Universal floating nav — one component on every page

As of 2026-07-01 every page shows the same floating nav capsule
(originally only on `index.html`; the surface went flat — solid + border +
`--shadow-float`, no glass/blur — 2026-08-19). It is a single self-injecting component —
edit it in **one** place:
- **`src/nav.js`** — reads an optional `window.NAV_CONFIG` (set BEFORE the
  script tag), builds the nav DOM, and injects `<nav class="ov-nav">` as the
  first child of `<body>`. It wires the chevron collapse/expand + pop
  animation, scroll-morph (`.scrolled`), the theme toggle, mobile re-collapse,
  and a resize/orientationchange recompute (the **mobile-clipping fix**:
  `.ov-nav__bar` is capped at `max-width: calc(100vw - 2rem)` and the link
  group scrolls rather than overflowing). Idempotent via `window.__ovNavInjected`.
- **`.ov-nav*` block in `src/site.css` §3** — all nav styling.

Rules:
- The injected markup uses **only** `.ov-nav*` + the shared `.skuo*` classes —
  **no Tailwind utilities** — so it renders identically on the compiled-
  `output.css` pages (`design.html`, `Themes/Themes.html`, `word/index.html`)
  as on the Tailwind-CDN pages.
- Per-page links: set `window.NAV_CONFIG = { links:[{label,href}], primary:{label,href,icon:'labs21'}|null, showThemeToggle }`.
  Omitted fields use defaults (Home · Design · GitHub · YouTube + Labs21 pill +
  theme toggle). Link `href`s are **absolute from site root**; a divider is
  auto-inserted before the first external (`http`) link; external links get
  `target=_blank rel=noopener`. The `<script src>`/`<link>` paths are the only
  depth-relative bit (`src/nav.js` at root, `../src/nav.js` one level deep).
- Theme: the nav's toggle writes `vail_theme` + toggles `.dark`. Each page still
  keeps its own early inline anti-FOUC theme script in `<head>` — do not remove.
- App pages keep their app-functional controls; only duplicate nav chrome was
  removed (editor Back + theme toggle; word `.ow-logo` + `#theme-btn` and the
  dead `toggleTheme`/`updateThemeBtn`; version Back + theme toggle + `toggleTheme`;
  manage/Themes/design headers). App-page collision handling: editor header is
  `justify-end` + `padding-right`, `.ow-header` gets `padding-right`, and chat's
  `#top-right-actions` cluster is stacked below the nav (`top:4.5rem`).

Spec/plan: `docs/superpowers/specs/2026-07-01-universal-floating-nav-design.md`,
`docs/superpowers/plans/2026-07-01-universal-floating-nav.md`.

Chat's floating chrome was remade 2026-07-04 in the capsule language:
- **`.chat-capsule`** (chat.html) = the `.ov-nav__bar` surface recipe as a
  reusable class (light + dark) — since 2026-08-19 that recipe is FLAT: solid
  `--bg-white`/`--bg-elevated` fill, 1px `--border-strong`, `--shadow-float`
  (it's floating chrome, so it spends the one depth budget). It **replaced
  chat's `.header-island`**, whose CSS was deleted from chat.html (the
  editor/manage/version `.header-island` rules live in the `src/site.css` page
  sections and share the same flat float recipe).
- **`#top-left-chat-title`** (chat title + rename/regen + title feedback) =
  `.chat-capsule` + a compact id-scoped block: 2.1rem round buttons, 1rem
  glyphs, 0.1rem gaps, 0.3rem padding (≈2.7rem tall), divider via shared
  `.ov-nav__div`, no whole-bar hover pop (it's a reading surface). The
  transition owns opacity (JS show/hide toggles `opacity-0`/`opacity-100`).
  (The title-regen capsule shimmer — `#top-left-chat-title.shimmer-active`,
  plus the sidebar `.title-shimmer` text sweep and `.shimmer-active` itself —
  was **removed 2026-08-14**: it fired right as answers completed and read as
  a flash. Titles now update silently; manual regenerate feedback is just the
  button's icon spin.) The old
  `header-island skuomorphic-btn` classes were dropped from it.
- **`#menu-toggle-btn`** (mobile sidebar-open) = standalone 2.7rem round
  `.chat-capsule`, height-matched to the title bar beside it.
- **`#top-right-actions`** now uses the same compact metrics as the title bar
  (2.1rem controls, 1.05rem glyphs, 0.1rem gaps, 0.3rem padding — the
  collapsed-state `#tra-actions` margin pull is `-0.1rem` to cancel one gap),
  so all three floating capsules read ~2.7rem tall. `.sb-icon-btn` (sidebar
  header) deliberately stays 2.5rem — bigger tap targets, not part of the bars.

Sidebar history rows (`.history-btn-container`) share the New-chat button's
motion (2026-07-04): hover = `scale(1.015)` (the `translateY(-1px)` lift was
dropped 2026-08-19 with the flat language), held
press = `scale(0.96)`, both on `var(--ease-soft)` (the motion tokens live in
`src/site.css` §2 — the old hard-overshoot `cubic-bezier(0.34, 1.56, 0.64, 1)`
was retuned site-wide 2026-08-14, `--ease-soft` lost its overshoot in a second
pass the same day, and both easings became Apple-style ease-in-out
2026-08-15) — release eases back. Gotcha: the row
select animation (`chat-item-selected`, tagged by `renderHistory()` in
`history.js`) must use `animation-fill-mode: backwards`,
NOT `both` — a forwards fill keeps overriding `transform` after the animation
ends and silently kills the row's hover/press transforms. (The `chat-item-in`
new-chat bounce was **removed 2026-08-14** — new sidebar rows just appear.)

**Seamless message list (2026-08-14):** chat rows carry NO entrance
animations — `.user-msg-bubble` lost its `chat-fadeIn` and `render()` no
longer tags `.user-row`/`.ai-row` with `animate-fade-in` — because `render()`
rebuilds the whole list, so per-row fades replayed on every message on every
re-render (the "flash"). Completion settles via `finalizeLastAIMessage()`
only: the book-flip lane fades out (`.done`, 0.3s) and the actions row
appears unanimated. New typed sends get their motion solely from the
send-morph ghost (`send-morph.js`) — the same model as Astra's AI panel.

## Motion system (site-wide)

One motion language ("premium but fun", spec/plan 2026-08-14): tokens in
`src/site.css` §2 — `--ease-smooth` (workhorse), `--ease-soft` (gentler curve
for presses/entrances), `--dur-1..4`, `--stagger`, `--rise`. Every new
transition/animation consumes the tokens; transform/opacity only.
Second pass, same day (2026-08-14): `--ease-soft` lost its overshoot, and
`motionGhost` flies a curved arc instead of a straight line. The flight was
**finalized 2026-08-15** after a 10-variant bake-off (`motion-demo.html` §7,
"arc lab" — kept as the playground for future flight tweaks): the winner is
**variant 9, "sideways whip"** — a quadratic bezier bowed perpendicular to
the from→to line (45% of the distance, capped at 140px, toward screen-right
on vertical flights), timed with easeOutCubic (`1−(1−t)³`) so the ghost
snaps off the line fast and glides in long, 480ms. Frames are pre-eased and
linearly interpolated, so the flight is one smooth curve with no per-keyframe
velocity bumps. (This is the one deliberate non-ease-in-out in the system —
the whip's character comes from the ease-out snap.)
Third pass (2026-08-15): both easings became **Apple-style ease-in-out** —
`--ease-smooth: cubic-bezier(0.65, 0, 0.35, 1)` (symmetric S-curve),
`--ease-soft: cubic-bezier(0.4, 0, 0.2, 1)` (gentle in-out) — and every
hardcoded ease-out curve was converted to the tokens: the expo
`cubic-bezier(0.16, 1, 0.3, 1)` (34× site.css + chat.html + modals.js +
settings.js), the old smooth `cubic-bezier(0.22, 1, 0.36, 1)` (modal-btn +
motion.js ghost), and the chat page's `ease-out`/`ease-in` keyword one-offs
(sidebar text/history fades, slideDown, chat-fadeIn, mem-consent-out). Still
deliberately untouched: continuous `linear`/`ease-in-out` infinite loops
(spins, bobs, shimmers, twinkle), the AI-landing book page-turn's two-phase
WAAPI easings (accelerate-in/decelerate-out per keyframe), and raw `ease`
micro color-fades (already the in-out family). Generation indicators now also
share one entrance — `@keyframes gen-in` (bottom→top rise + fade, `--dur-3`
`--ease-smooth backwards`): chat's `.book-flip-lane` and Astra's `.ai-thinking`.
Astra turns TYPE character-by-character as tokens stream (2026-08-19
`makeTypewriter`, superseding the 2026-08-15 whole-render-on-completion);
`hideThinking()` fires on the first token so typing starts immediately.

- `src/motion.js` (loaded by AI/index.html, search/index.html, AI/chat.html):
  `[data-reveal]` scroll entrances (gated behind `html.motion-ready` — content
  is never hidden without JS) and `window.motionGhost(targetEl, fromRect, onDone)`,
  the FLIP ghost behind the iMessage-style send morph.
- Cross-page view transitions (`@view-transition { navigation: auto }` in §3):
  content cross-fades/rises; `.ov-nav__bar` holds steady (`view-transition-name:
  site-nav`); theme toggle is a circular reveal (nav.js + `--theme-x/y` +
  `.theme-reveal-active`). Firefox: plain navigation (progressive enhancement).
- iMessage send morph: chat (`AI/js/send-morph.js`, wired in `sendMessage` —
  typed sends only; regen/attachments plain) and Astra's AI-panel composer
  (in `askFollowUp`). Homepage pill ⇄ Astra bars pair via `view-transition-name:
  site-search`.
- Hard invariants: everything bails under `prefers-reduced-motion` AND
  `navigator.webdriver` (keeps the Playwright snapshot harness deterministic —
  new JS-driven motion MUST keep both guards). Entrance animations that touch
  transform use `backwards` fill (never `both`/`forwards` — a forwards fill
  pins transform forever and kills hover/press transforms); `[data-reveal]`
  is print-safe via a `@media print` reveal-all rule.

New chat click fix (2026-10-12): the sidebar New chat row often did nothing on
real clicks. `src/liquid-design-site.js` had `.sb-new-chat-btn` in its chat
glass allow-list, so it became an independent glass button; the plugin's click
guard (`liquid-design-plugin.js`) swallows any click whose press moved >2px as
a "drag", which a normal hand click easily does. Webdriver runs skipped the
physics, so tests passed. The row is a plain button again (it already renders
as the soft-circle Perplexity row). Check: `node test-chat-glass-collapse-click.mjs`.

Repo cleanup (2026-10-21): the root `test-*.mjs` Playwright/contract harnesses
are local-only and gitignored (still on disk; run them as before). Only
`test-lamina-repositories.mjs` stays tracked because CI runs it. Also
untracked/ignored: `.superpowers/` agent reports, `tools/snapshots/`,
`.DS_Store`, `zz-*` probes, `*-review.md`/`*-report.md`, `.pytest_cache/`.
The `zz-nc-*` screenshots, four root review reports and `voidai/claude.svg`
were deleted (recoverable from git history).

Tests folder (2026-10-24): all local harnesses (`test-*.mjs`, `test.mjs`,
`test_localhost.mjs`) now live in `tests/`, which is gitignored as a whole.
Run them as `node tests/<name>.mjs` (older notes in this file say
`node test-x.mjs`; prefix `tests/`). Each file's first line `process.chdir`s
to the repo root, and server roots / `new URL('../…', import.meta.url)` point
one level up, so they work from any cwd. `test-lamina-repositories.mjs` stays
at the root and tracked because `npm run test:lamina-repositories` and CI use it.

Homepage pillars, monochrome (2026-10-21, user: "still looks AI generated"):
every panel is now ONE hue built from 3-5 flat tones of it, no gradients:
AION red `#e8352b`, ASTRA cobalt `#2340ff`, WORD saffron `#ffb800`, LABS21
green `#1f9d55`, Now panel pink `#ff5fa2` (also its CSS fallback colour).
Product motifs are kept (bubbles, page, flask, pills/gear); ASTRA is a telescope on a tripod sighting a ringed planet (replaced the magnifying glass). Desktop shows only about the middle 45% of each panel (x~110-290 of 400), so keep hero motifs inside it. The
hover tint and mobile scrim became neutral black so they don't shift hues.

Liquid Design faked optics (2026-10-21): user chose "fake it everywhere"
over real refraction (SVG `backdrop-filter: url()` is Chromium-only; iOS is
all WebKit). The glass look is pure CSS in `liquid-design/liquid-design.css`,
so the per-frame physics cost is unchanged: backdrop vibrancy
(`saturate(var(--liquid-design-saturate, --lgp-saturate))` 1.7 light / 1.5
dark, plus `brightness`) and a `::before` lens layer on `.lgp-material` /
`.lgc-material` (top specular band + corner hotspot, bottom caustic, inner
lens glow, thickness shade, red/blue side dispersion fringe). Extents are in
fixed px so large surfaces stay clear over text. Tokens: `--lgp-specular`,
`--lgp-caustic`, `--lgp-lens-edge`, `--lgp-lens-shade`, `--lgp-fringe-warm/cool`;
`--liquid-design-optics` (0-1) scales or disables it per page. Hidden under
reduced transparency, more contrast and forced colors. CSS-only change, so no
`build.mjs` rebuild; all page links were bumped to `?v=20261021-optics`.

Liquid Design refraction + backdrop adaptation (2026-10-21): single rounded
glass shapes get Chromium-only lens refraction
(`liquid-design/source/liquid-design-refraction.js`, SVG displacement map in
`backdrop-filter`; bezel up to 26px, scale 1.7x bezel) and a CSS perimeter
edge ring (`data-lgp-lens` `::before`). The ring's light is vertical (180deg:
bright top and bottom, faint sides), not 45deg, per user. New
`liquid-design-backdrop.js` samples five points under each glass host
(page colours, same-origin `<img>` and CSS background images, same-origin
iframes) and sets `data-lgp-backdrop="dark|light"` plus `data-lgp-ink` only
when the theme ink would clash (skipped on tinted glass like Labs21). CSS at
the end of `liquid-design.css` flips ink, lifts the veil over dark backdrops
and adds a grey contour over light ones. Re-samples on scroll/resize/
transitionend and a 700ms poll. Disabled under webdriver unless
`data-liquid-design-adapt="on"`; opt out per subtree with `="off"`. Inside the
build bundle use bare `setInterval`, not `root.setInterval` (the sandboxed
window throws Illegal invocation). The sampler also sets `--lgp-backdrop-color`
(average of the five samples); the material fill is mixed from it (lifted 42%
toward white at 26% alpha over dark, darkened 18% at 30% alpha over light,
veil 100%), easing over 320ms. Debug view: `<html data-liquid-design-refraction-debug>` paints each lens's
displacement map on its glass (exposed as `--lgp-refraction-map`). Cache
version `20261021-adapt4`. Map profile (user: "copy Apple", not a dome): squircle
rim height (1-(1-x)^4)^(1/4) refracted by Snell n=1.5, precomputed into a
256-step PROFILE table; bend peaks just inside the rim and eases out to zero
so the centre is untouched. Bezel = 22% of short side (6-20px), scale 2.2x.
All glass now refracts (2026-10-21), not only single shapes: `updateShape(w,h,boxes,blend)`
builds the map from a union SDF of every lobe (polynomial smooth-min when the
contour is blended), using the SDF gradient as the outward normal. Used by
plugin groups (button rows, toolbars) and component menus; tailed lobes still
skip refraction. Compound maps rebuild at most every 90ms while morphing.
Compound shapes keep the SVG path rim; only single shapes use the CSS ring.
Adaptation fades (user asked, 2026-10-21): ink, fill, rim and contour all
crossfade over `--lgp-adapt-duration` (480ms, `--lgp-adapt-ease`); rim
brightness and contour strength are `@property` numbers (`--lgp-rim-lift`,
`--lgp-contour`) so the gradient and shadow interpolate. The first reading on
load is instant (no fade-in from the wrong shade). Reduced motion sets the
duration to 0.
Consistency pass (user: outlines inconsistent, top shadow should turn the
whole row white): one set of edge numbers (`--lgp-edge-top/upper/mid/lower/
bottom`) drives both the CSS ring and the SVG rim stops; tools trigger rim
hidden; component rim erode = `--lgp-edge-width`. Sampler is now a 3x3 grid,
ink chosen by worst-case WCAG contrast, pooled per cluster of pinned
controls on one line within 48px (`data-liquid-design-adapt-group` to force a
group). Pointer-events-none fixed scrims (e.g. `.home-scroll-edge`) are
composited over samples incl. vertical gradient masks; a dark scrim forces
white ink for the cluster. Mark custom scrims `data-liquid-design-scrim`.
Cache version `20261021-adapt11`.

Clear glass buttons (2026-10-21, user): every glass button has no fill/veil,
only blur (refraction blur 2px), refraction and the edge ring. Rule at the end
of `liquid-design.css` clears `.lgp-material` on `[data-lgp-control="button"]`,
`[data-lgp-group]`, Tools, and closed Options triggers (`:not(:has([aria-expanded="true"]))`;
the open menu fades its fill back for legibility). Surfaces (fields, sidebar,
composer) keep their fill. Only buttons that set `--liquid-design-tint` keep
colour (Labs21 pill, New chat accent, Search submit, Discord/danger); the Add
button's faint 5%/7% accent tint was removed. Reduced transparency / more
contrast restores the fill. Clear buttons also drop the saturate/brightness
boost (it tinted warm canvases yellow). Surface hosts that are also groups (chat sidebar, composer) are excluded via
`:not([data-lgp-control="surface"])`. Chat sidebar search/collapse pill and profile button are cleared in site.css.
Cache version `20261021-adapt21`.

Chat sidebar glass (2026-10-21, user): only the sidebar lagged. Its buttons sat
on the sidebar's own refracting glass, so each was a backdrop filter nested in
another. `aside#sidebar` carries `data-liquid-design-refraction="off"
data-liquid-design-adapt="off"` (panel and children: plain blur, no refraction
or backdrop sampling), and site.css drops `backdrop-filter` on its controls
(open menus keep blur). The
title bar, top-right actions and composer keep refraction (an earlier opt-out
there was reverted). Cache version `20261021-adapt22`.

Stronger refraction (2026-10-22, user: "increase glass diffraction"): rim
bezel widened to 28% of the short side (8-26px, was 22% / 6-20px) and
displacement scale raised to 3.6x bezel (was 2.6x) in
`liquid-design/source/liquid-design-refraction.js`; bundle rebuilt. Per-page
tuning still via `--liquid-design-refraction` (multiplier, default 1).
Cache version `20261022-diffract`.

Homepage scroll tint removed (2026-10-22, user): the black transparent band
(`.home-scroll-edge`) that `src/nav.js` injected under the floating nav on
scroll is gone (JS and CSS). `--home-nav-edge` and `scroll-padding-top` stay
because layout uses them. Cache versions `nav.js?v=20261022-no-scroll-tint`,
`site.css?v=20261022-no-scroll-tint`.

Sidebar fake liquid glass (2026-10-22, user): `#sidebar` is a plain `<aside>`
(not engine glass, no `.lgp-material` child). It has the previous-generation
fake glass back: 78% `--chat-library` fill, `blur(24px) saturate(1.4)`, and a
static `::after` lens (top-left hotspot, top specular band, bottom caustic,
inset rim brighter at top). Content sits above it at
z-index 1. Off under reduced transparency / more contrast / forced colors.
Block: "Sidebar fake liquid glass" at the end of `src/site.css`. Cache
version `site.css?v=20261022-sidebar-glass`.

Plus menu fixes (2026-10-22, user): (1) the Plus Options menu never animated
open because every row in `#plus-menu` is `disabled` ("Coming soon"), so the
controller's `items` list (`button:not(:disabled)`) was empty and
`menuRadius()` threw on `items[0].offsetHeight` mid-open. The options
controller in `liquid-design/source/liquid-design-components.js` now falls
back to `--liquid-design-menu-radius` and guards focus/keyboard paths when a
menu has no enabled rows; bundle rebuilt. (2) The "+" shifted 5px left in any
thinking mode: `ui.js` showed the empty `#plus-active-icon` span when thinking
was on, adding a flex gap. Thinking no longer toggles it (only search,
research, canvas do). Cache version `20261022-plus-menu` (engine + `ui.js`).

Glass adaptation latency (2026-10-24, user: "reaction to the material changing
colour is really slow"): `liquid-design-backdrop.js` now samples on the next
frame (bypassing the 120ms throttle) for discrete changes: a MutationObserver
on `<html>`/`<body>` `class`/`data-theme`/`data-liquid-design-theme`, plus
`transitionrun` and `transitionend` of page elements (glass's own transitions
are ignored). Scroll keeps the throttle. The crossfade is now 220ms with a
fast-start ease-out `cubic-bezier(.2, 0, 0, 1)` (was 480ms ease-in-out), so it
visibly starts at once. Measured ~60ms from theme toggle to new reading.
Cache version `20261024-adapt-fast`.

Chat sidebar glass restored (2026-10-24, user): `.chat-sidebar-actions`
(search + collapse pill), `#chat-search-panel` and `.sb-profile-btn` carry
`data-liquid-design="surface" data-liquid-design-independent` again (removed
in edac209); the pill and profile stay clear (no veil). Dark-mode
`#sidebar::after` corner hotspot is transparent and the top specular is .05
(was .14 / .09), which read as a glow top-left. Cache version
`site.css?v=20261024-profile-ink`. As clear glass, `.sb-profile-btn[data-lg-site][data-lgp-control]` uses `color: var(--text-primary)` (it inherited `--accent-contrast`, white, from the old accent-filled pill, so light-mode text was invisible). The header pill (`.sb-tools-dock > .chat-sidebar-actions`) is `overflow: visible` (was hidden), so its glass is not cut off when it stretches past the pill on press/drag.

Clear buttons over light backdrops (2026-10-24, user: "cannot really see the
glass as a button"): fully clear buttons vanished over light art (pink
pillars), leaving only a faint ring. When the sampler reports
`data-lgp-backdrop="light"`, clear buttons/groups/Tools/closed Options now get
`--lgp-clear-fill` (white 24%) and a .75px contour at 30% instead of 16%. Over
dark backdrops they stay fully clear. Cache version `20261024-clear-visible`.

AI landing, assistant style (2026-10-24, user: "like anthropic or chatgpt"):
`AI/index.html` supersedes the poster/carousel layouts. It opens on a centred
"Stay curious." greeting with a real composer (`form.ah-composer` GET to
`chat.html?q=`; Enter sends, Shift+Enter newline, chips fill the box). Then:
Lumen 1.9 film beside its copy (the `#lumen-copy` end card is hidden here),
"Latest from the lab" cards filled from `data/blogs.json` (static fallback),
Saga/Lumen model cards, BDH specs, closing prompt, column footer. `main.js`
sends `?q=` once after `initChatUI()` and strips it with `replaceState`.
Controls carry `data-lg-plain`, which `src/liquid-design-site.js` skips (no
glass). CSS: `.ah-*` in the AI-HOME section of `src/site.css`.

AI landing, Earthrise (2026-10-25, user: poster design and the old Lumen
solar/terra/luna film "looked very AI"; chose "Earthrise shot" + "Dark,
film-led"): supersedes the assistant and poster layouts above. The page is
dark in both themes (it redefines --bg/--text-* on the page root). Hero is the
Lumen film full bleed with kicker, "Lumen 1.9" title, lead and the composer
bottom-left (still GET `chat.html?q=`, ids `ah-q`/`ah-posts` and all lumen
ids kept). Below: Models rows, Lab notes rows, Behind the model + spec grid,
shared `.home-foot`. Satoshi only, no Playfair. Classes are `.lv-*` in the
AI-HOME section of `src/site.css`; `.lx-*` removed. Cache tag `?v=earthrise`
on lumen media/scripts, `site.css?v=20261025-earthrise`.
Aion 2 hero (2026-10-25, user: Earthrise "i dont like this animation",
"keep this as pro as possible", no character): the hero is now Aion 2
("An AI that talks back."), the Models row Lumen 1.9 -> Aion 2. The film in
`AI/js/lumen-scene.js` is one InstancedMesh of graphite blocks (shader-driven
heights): two voices ripple across the field (0-4.4s), the waves settle and
the blocks under a Satoshi 900 "2" rise in AION red (#c8302a), camera moves
from a low pass to a raised three-quarter view. Field edges fade to black
(superellipse on grid bounds). Timeline phases `speak` / `form` / `reveal`;
layout per tier in `lumen-timeline.json`. Held frame: the video seeks to
duration - 1 frame and the frame loop no longer re-syncs a held video (seeking
to exactly `duration` showed black). Fallback video + posters: run
`node tools/lumen-render.mjs` with a static server on 127.0.0.1:8080 (PORT
env overrides) serving the repo root; it renders `tools/lumen-probe.html`.
Cache tag `?v=aion2`, `site.css?v=20261025-aion2`. Ids stay `lumen-*`.

Aion 2 "more fun" pass (2026-10-25, user picked typing-dots rhythm, bouncier
build, cursor ripples): the two voices tap the three-dot typing rhythm (12
travelling rings); the "2" is a second instanced mesh of caps that drop from
above top-to-bottom, bounce twice and squash on landing, and the last landing
sends a shockwave. Live WebGL only: pointer moves/presses on the hero section
add ripples (8 slots, scene runs its own rAF while one is alive). Gotcha:
`new THREE.Vector4()` defaults w=1, so empty ripple slots must be
`Vector4(0,0,0,0)` or they render as live rings. Held video is no longer
seeked (python http.server has no Range support, so seeks fell back to 0s =
black); CSS hides `[data-state="held"]` video and the poster (final frame)
shows. `.lv-hero-copy` is pointer-events:none (children auto) so Replay and
the film get clicks. Media encode: crf 30 veryslow, posters webp q72.
Cache tag `?v=aion2-fun`.

Liquid Design docs (2026-10-25): `liquid-design/index.html` is the framework
docs page (`data-page="liquid-docs"`, three columns, live examples, playground;
CSS in the `PAGE: LIQUID-DOCS` section of `src/site.css`). The nav "Design" tab
is now "Liquid Design" pointing there (`src/nav.js`, `glass-shell-controls.js`,
`glass-shell.js` routes, homepage footer); `design.html` is unlinked but kept.
`liquid-docs` is on the plugin's shell-child stretch allow-list, otherwise its
example buttons are static inside `glass-shell.html`. Engine fixes the same day:
explicit groups join lobes up to 24px apart (`--liquid-design-group-blend`);
multi-lobe component outlines also set an SVG alpha `mask-image` because
Chromium leaks backdrop-filter past a multi-lobe `clip-path: path()` (the Tools
opening flash); moving compound refraction maps rebuild coarse (160px) every
frame and sharp after 90ms still; Options menus pass `staticActionSurface`,
`deformationScale: 1`, `areaScaleLimit: 1.2` and `pullFromPress: true` so open
sheets stretch while still clicks still choose a row.

Chat welcome greeting (2026-10-28, user): `#welcome-greeting` was white in
light mode because its Tailwind `dark:text-[#f0f0f0]` follows the OS scheme,
not the site's `.dark` class. The rule in the chat section of `src/site.css`
now sets `color: var(--text-primary)` and a serif font: Newsreader 400
(user's pick as the closest free match to Claude's proprietary serif; loaded
with its optical-size axis in `chat.html`'s Google Fonts link, Georgia
fallback). Cache version `site.css?v=20261028-greeting-newsreader`.

Model-written thinking label (2026-10-28, user): the pending
`.thinking-text-gradient` label ("Saga is thinking") is replaced by three
short status labels Saga writes per message (Claude-style "Pondering…").
`AI/js/thinking-words.js` (loaded after `streaming.js`) fires a small
parallel non-stream request from `sendMessage` (`startThinkingWords`), cleans
each label to letters only (max 3 words / 24 chars), and on each
`chat-thinking-shimmer` `animationiteration` swaps to the next label (rise +
blur fade) for 3 passes, then holds the last. `render()` reads
`window.thinkingLabel()` so re-renders keep the current label. Fallback stays
"Saga is thinking" when the request fails or is late; stale answers are
dropped by `currentJobId`.

Liquid Design click flash (2026-10-25): clicking Liquid Design flashed because
browsers kept cached copies of `glass-shell.js`/`glass-shell-controls.js`
(`?v=20261014-word-stretch-6`) and the homepage `nav.js`
(`?v=20261022-no-scroll-tint`) from before the docs route existed. The old
shell did not know `/liquid-design/index.html`, so it tore down and did a full
page load (white/black flash), and the old Tools action still went to
`/design.html`. Fix: bumped those tags to `?v=20261025-liquid-docs` in
`glass-shell.html` and `index.html`. Rule: when changing shell routes or nav
links, bump these query versions too.
