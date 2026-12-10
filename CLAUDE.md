# CLAUDE.md

Reference-layout correction (2026-12-10): user says sweep AND layout differ.
Prototype now uses cropped static pre-action reference frame as card surface,
not invented Canvas layout; both360x424 comparison cards share exact image/layout.
This is a raster study fixture, not rebuilt payment UI or app migration. Broadens
spectral crest32/52px and faster growth. Peak overlay reviewed: layout now aligns,
reference still stronger/longer defocus than prototype; sweep parity NOT established.
Only temporary demo assets and this note changed, no production publication/restart.

Motion displacement correction (2026-12-10): user still misses displacement.
Prototype SVG field was sized to filtered-content bounds rather than card bounds,
and scale18 yielded only~4px travel. Set filter/primitive userSpaceOnUse with
card-sized field offset into content coordinates; scale100 plus broad signed
compression/expansion profile, reduce blur4.5->2.2 to expose actual bending.
Reviewed250ms prototype-only screenshot: Canvas glyph baseline visibly bends,
rows distort across crest. Not just blur; no exact match claim. Chromium390/1440
finite cleanup/filter restoration/reduced-motion pass; overlay no page errors.
Prototype v4 only, production assets/cache tags unchanged; no publication/restart/
copy sync/data or microphone access.

Motion optical prototype (2026-12-10): user approves making reference-like
version. Replaced /tmp/opencode/action-light-demo/wave.js thin ring with bounded
Canvas2D broad conic-colour crest, faster~400ms top arrival/~650ms rim transition,
moving spectral perimeter and1.7s finite fade. SVG filter on demo content uses
120px-wide30Hz displacement map, transient blur and red/cyan offsets rather than
scaled backdrop-filter (previous mirror artifact removed). Aqua dominates with
muted blue/lilac/mint fringes. Overlay seek now drives exact prototype render(ms)
against extracted30fps reference frames. Peak screenshot reviewed; closer, not
pixel-identical/native-physics claim or physical-device/performance proof.
Chromium390/1100 replay/cleanup/reduced-motion/overlay/no-page-error pass.
Prototype only; production action-light.js/CSS/cache tags and app behavior unchanged.
No publication, restart, copied frontend sync, account writes or microphone access.

Motion overlay sequence inspection (2026-12-10): user requests agent check.
Scrubbed100/250/400/650/900/1250/1600ms and reviewed chronological screenshot
sheet. Reference already broad at100ms, rises through card by250–400ms, resolves
to perimeter by~650ms; local thin circular crest lags. Reference defocus and
colour-separated edges affect content behind/around wave, then resolve as success
appears; reference rim has uneven moving hotspots, not uniform opacity fade.
Prototype scaled backdrop blur also shows reflected/doubled Canvas ink near400ms,
an unwanted artifact, not faithful refraction. Differing content means raw overlay
cannot be a pixel similarity score; action alignment remains approximate. No
new animation edits or production changes in this inspection.

Motion overlay review (2026-12-10): user rejects second prototype as too simple
and requests recording overlay. /tmp/opencode/action-light-demo/overlay.html
aligns cropped card bounds and approximate action onset (recording1.10s), uses
30fps extracted contact-sheet frames for reliable local seeking, synchronized
paused prototype WAAPI timelines, time scrub and recording opacity slider.
At400ms reference crest reaches top while prototype crest is near middle;
reference broad colour dispersion/strong content defocus vs prototype thin
aqua ring/mostly sharp content. This is visual evidence of mismatch, not parity.
Overlay screenshot reviewed. App animation untouched; no publication/restart/
copied-frontend sync or data/microphone access.

Motion reference second trial (2026-12-10): inspected user-supplied Downloads/
ScreenRecording_12-08-2026 14-06-05_1.mov frame by frame. Reference expands a
curved halo from the action, briefly refracts/defocuses content, then settles
into a fading rim with coordinated result reveal; not a straight beam. User
approved trying it. Isolated /tmp/opencode/action-light-demo on loopback8776 now
compares the unchanged actual sweep with a 1.7s aqua/mint layered radial wave,
masked backdrop blur approximation, finite edge glow/rim and demo check reveal.
No physical displacement/chromatic text separation claim. Prototype only; app
animation and cache tags unchanged. Chromium390/1440 replay/cleanup/reduced-motion/
no-overflow/no-page-error checks pass, desktop screenshot reviewed. No publication,
backend restart, copied-frontend sync, saved-data writes or microphone access.
Earlier user-approved serving-only Search restart completed healthy at PID4158560,
unchanged GGUF SHA, training disabled, availability timer restored.

Search/tool coexistence (2026-12-09): browser Canvas/memory catalogs no longer
disable automatic Search. Backend capabilities acknowledge existing Astra index
and supported live feeds without inventing callable Search tools or granting
filesystem/shell/unrestricted network access. Routing uses original question and
history, not catalog wrappers/tool payloads; utility/auto opt-outs/no-search and
cancellation retained. Tool-result continuations suppress repeat retrieval and
carry bounded Search-only grounding as untrusted user data; sources/status remain
visible across rounds. No unrelated system instructions enter that side channel.
chat-actions cache tag tool-search-188; other integration/anniversary/action-light
versions unchanged. Backend43 isolated protocol regressions pass, frontend56
contracts pass/4 optional skips; Canvas and mixed/memory/error/Stop/switch/review/
Save browser suites each pass390/1440 light/dark on local8771 with mocked APIs.
Not live-model/retrieval quality or real-account proof. Local only; no publication,
serving restart, copied-frontend sync, account/index/Passport access. Activation
still needs separately approved serving-only restart.

Browser model tools (2026-12-09): existing Canvas read/create/edit and signed-in
memory_propose are supplied as OpenAI-compatible function schemas with fragmented
SSE assembly, model-facing tool results and six bounded follow-up rounds. Mixed
batches validate memory provenance before atomic Canvas edits; memory tool results
say saved:false/review pending/user Save required. Independent post-answer review
and one-use consent still gate explicit Save. Transient turn-keyed tool activity
survives full renders and cannot be overwritten by Search/Thinking cleanup.
Generation guards reject stopped/switched turns; Stop captures its cancellation
job ID before asynchronous URL resolution. Saved personality/language/chat data,
Canvas direct editing/Undo and action-light behavior retained; no voice tools or
token-usage display added, VOICE_READY remains false. Integration scripts use
chat-tools-187; anniversary/action-light cache versions unchanged. Backend19
isolated protocol tests pass; frontend55 contracts pass/4 optional skips including
malformed-stream rejection; changed JS syntax passes. Canvas four width/theme browser cases
and mixed/memory/invalid/Stop/switch/independent-review/explicit-Save four cases
pass on /AI/chat.html with mocked APIs/isolated storage. Not live-model adherence,
real-account persistence or publication proof. Local8771 /AI/chat still404 from
static server, /AI/chat.html works. No push, serving restart or frontend-copy
synchronization; new backend browser instructions require separately approved
serving-only activation. Unrelated dirty/untracked work preserved.

Motion reference implementation (2026-12-09): user selected Canvas AI edits,
Memories saving and voice features from the supplied recording. action-light.js
adds a finite 1.1s clipped aqua sweep; no permanent glass/glow. Canvas model
commit shows edits-applied status and retains Undo; close/chat restore cancels.
Memory consent Save verifies local persistence before Saved locally/checkmark
and sweep; quota omission rolls back the new in-memory entry without success.
Voice listening/speaking phases use finite sweeps; mute/stop/interrupt cancel.
VOICE_READY remains false: no microphone/release activation. Reduced motion,
hidden page, removed host and pagehide cancel decorations; no stored visuals.
CSS/workspace/voice/action-light cache tag action-light-186. Mocked browser
checks pass 390/1440 light/dark for Canvas/Undo, consent Save and voice-state
fixture (not real microphone/audio proof); screenshots reviewed. Canvas tools
four cases and Send spinner six cases pass; npm52 pass/4 optional skips.
Local only: no publication, backend restart or copied-frontend synchronization.

Send spinner repair (2026-12-09): real-click held-response Chromium regression
reproduces chat-composer-icon-in overriding the loading ring's infinite spin.
Excluded .send-spinner from the icon entrance selector; entrance fill now
backwards instead of pinning transforms. Existing hover/focus Stop behavior
and reduced-motion static ring retained; no generation/controller changes.
Chat CSS cache tag send-spin-185; anniversary controller remains184. Six
390/900/1440 light/dark mocked browser cases pass continuous rendered rotation,
UI refresh, hover Stop, reduced-motion reversal, completion/actual Stop cleanup.
Local only: no push, backend restart, frontend-copy sync or saved-data edits.

OLM anniversary publication (2026-12-08): user explicitly requests main push.
Four-file scoped commit d9f7120204570c31f99774410e20b0a23f820ee4 pushed
without force to origin/main; exact remote SHA confirmed by git ls-remote.
Publication worktree website-publish-182 clean; reviewed runtime files match
local implementation. Publication52 contracts pass/4 optional skips and six
390/900/1440 both-theme mocked browser cases pass; JS syntax/whitespace pass.
Unrelated original work/index retained. Live deployment not yet verified;
no backend restart or copied-frontend synchronization performed.

OLM anniversary clarification (2026-12-08): user wants the hidden phrase to
show a full-screen 1 year anniversary with fireworks, not only a composer badge.
Added native dialog with OLM / 1 year anniversary, original seven radial SVG
bursts, finite staggered scale/opacity animation and Continue chatting/Escape.
First activation shows it; reload/switch retain conversation mode without replay.
Closing/switch/pagehide/hidden/reduced-motion changes cancel motion; reduced
motion/webdriver keep still artwork. Existing chat/Canvas/personality untouched.
Assets olm-anniversary-184 for controller/CSS; npm51 pass/4 skips and six
390/900/1440 light/dark mocked browser cases pass full-screen geometry, fireworks,
focus, Continue/Escape, reduced motion, reload/isolation/personality. Screenshots
reviewed and user supplied matching captures; images alone imply no further
edit or publication approval. Changed JS syntax/scoped CR-aware whitespace pass.
Local only; no push, backend restart or frontend-copy synchronization performed.
Anniversary labels remain English; physical-device/Safari/live-model unverified.

OLM website push (2026-12-08): user requests git push. Scoped six-file commit
09722e924bb7f76d6316d45b2b0c577ffda7ef3d non-force pushed to origin/main;
git ls-remote confirms exact SHA. Publication worktree website-publish-182 clean;
five runtime files match reviewed local implementation, existing Settings contract
retained with updated CSS version.51 contracts pass/four optional skips; four
390/1440 light/dark mocked browser cases pass on publication8775. Changed JS
syntax/CR-aware whitespace pass. Original local work preserved. Live deployment
not verified; backend has no remote and remains unactivated (no restart/copy sync).

OLM throwback Easter egg (2026-12-08): user chooses typo-tolerant half-original-
phrase trigger (~60% similarity), lasting the conversation; accepts website/style
direction. Added bounded normalized sliding12-word edit-distance matching with
distinctive okemollm/glittery/storm anchors (75% each) to avoid short mentions.
Per-chat olmThrowback saved/restored/new/delete/switch isolated; composer stamp
and44px Exit disable during generation. Requests send boolean throwback_mode,
never change saved personality. Backend adds fixed playful/surreal style after
base prompt, before language override; identity/accuracy/code/serious topics kept,
title/status utilities excluded. Not original model restoration or private secret
(frontend code/flag inspectable). Assets olm-throwback-183. npm50 pass/4 skips,
backend48 fixture tests pass; four390/1440 light/dark mocked browser checks pass
send/reload/isolation/exit/personality/geometry. Screenshots reviewed; no live
model-style proof. Local only: no push, backend restart/frontend-copy sync,
training/weights/index/Passport/real-account access. Backend activation requires
separate serving-only restart approval. Badge labels currently English.

Website publication (2026-12-08): all accumulated website changes reconciled in
/tmp/opencode/website-publish-182 with latest main eccb526. Non-force main push
succeeded at d5bb8991a0dea81114ece77bfca7d22e01c7b1a7; git ls-remote confirms.
Original branch/index/product files preserved; settings/artifacts/caches/local
harnesses excluded. Published Mote installers/auth/release/package files and
independent memory-review bytes unchanged. Merge preserved language/Canvas/UI
intent; obsolete duplicated asset assertions corrected. Snapshot npm50 pass/4
skips, served8775 contracts51 pass/3 skips, live-data6 pass; Canvas4, reasoning6,
Classical6, ordinary-language6 and cross-page migration/transport/isolation browser
fixtures pass (mocked APIs). Changed JS syntax/CR-aware whitespace pass.
GitHub contract run48082040520 succeeded; Pages48082039363 queued at last check.
Immediate custom-domain /AI/chat still serves old language/thought assets and no
Classical selector: live deployment NOT verified. Prior real-model Classical
language/title/activity quality and untranslated-UI limitations remain. No new
backend restart/copy sync, training/weights/index/Passport/real-account access.

Classical backend activation (2026-12-08): user approves serving-only restart.
Confirmed serve_qwen.py, training disabled and unchanged GGUF SHA; paused/restored
availability timer and restarted aion-training.service only. PID1641649 healthy,
zh-classical OpenAPI loaded. Six credential-free/search-free live checks:
Low streamed math answers 文言文/646 with closed bounded reasoning; nonthinking
conflicting-language math instead answers English. Classical title is an explanatory
paragraph, activity returns two lines (client rejects), reasoning still rehearses
instructions in English. Japanese translation exception and English restoration
pass. Thus transport/instructions active, NOT reliable language/title/status quality.
Evidence /tmp/opencode/site-classical-live-182.json. No website publication/copy
sync, training/weights/index/tunnel restart or Passport/real-account access.

Website-wide Classical selection (2026-12-08): supersedes chat-only scope below.
中文 文言文 now shares vail_home_language across Home/Labs/Accounts/Astra/Word/
chat and migrates/removes legacy vail_chat_language_mode. Readable legacy choice
survives failed storage writes; menu choices still work in memory. Semantic locale
zh-Hant-HK, existing Chinese Home typography retained. Saved personality unchanged;
UI translation does not rewrite replies, document titles or editor content.
Astra answer/waiting/Perspectives, Word assistant and Fact-check forward
zh-classical; Perspectives rejects stale-language results and waiting lines reject
previous-request results. Cached reasoning activity labels are language-scoped.
Changed shared/Home/bridge/thought/Astra/Word/Fact-check asset tags site-classical-182.
npm49 pass/4 skips; served8771 contract50 pass/3 live skips; six Classical/six
ordinary-language/six reasoning browser fixtures pass. New site-classical-language
harness passes390/1440 migration/navigation/cross-tab/Fact-check/Word transport,
document isolation and write-blocked migration/selection. Mocked APIs only;
Word requested Japanese translation remains in request, not live obedience proof.
Unreviewed Classical copy falls back to Traditional Chinese; remaining English
dynamic UI/public pages mean complete whole-page Classical translation is NOT
established. Backend121 fixture regressions pass/1 known identity mismatch excluded.
No new-language serving restart, publication/copied-frontend sync, real account,
index/Passport/training/weights access. Activation requires separate approval.

Classical Chinese reply mode (2026-12-08): added 中文 文言文 in chat Settings,
wire identifier zh-classical, Traditional Chinese interface and local-only
vail_chat_language_mode persistence. Shared EN/HK/JA updates and asynchronous
profile restore cannot erase this register; explicitly choosing an ordinary
chat language clears it. No personality/profile writes on selection. Replies,
Canvas continuations, titles and activity requests carry the mode; generic idle
pending pools now distinguish JA/Classical too, with stale-language refill guard.
Bridge translation passes write only the active reply dictionary, preventing
Classical mode from corrupting English restoration. Assets classical-language-181.
npm49 pass/4 skips; six Chromium width/theme Classical selection/reload/shared-
locale isolation/title/layout fixtures pass. Screenshot loader removed only in
fixture before capture. Old lorne-languages harness times out selecting the now
hidden native fallback; not claimed passing. Backend114 isolated regressions
pass/1 existing identity test excluded. No live-model language quality proof,
serving restart, publication/copy sync, account/index/Passport/weights access.
New backend instructions need separate approved serving-only restart.

Mote Windows installer repair (2026-12-08): diagnosed five Windows failures
hidden by the pwsh-only CI check: `[RuntimeInformation]::OSArchitecture` is
unloaded in stock Windows PowerShell 5.1, the old `/devs/` command failed under
default `Restricted` ExecutionPolicy and left a stray `mote-install.ps1`, the
Python check hit the WindowsApps Microsoft Store stub, `%LOCALAPPDATA%\mote-code\bin`
was not added to `PATH`, and staging in `%TEMP%` risked cross-volume `Move-Item`
errors (plus slow PS 5.1 progress bar). Rewrote `devs/install.ps1` for PS 5.1 +
PS 7 (TLS 1.2/1.3, silent progress, `Is64BitOperatingSystem`/`PROCESSOR_ARCH*`,
multi-candidate Python check skipping `WindowsApps`, same-volume staging,
idempotent User + session `PATH` update, per-version overwrite guard allowing
upgrades over old `bin\mote.cmd`). Updated `/devs/` Windows one-liner in
`src/mote-devs.js` (`20261208-mote-win-install`) to use `powershell -NoProfile
-ExecutionPolicy Bypass` + UTF-8 `Net.WebClient.DownloadString` (works in both
PowerShell and `cmd.exe` despite `application/octet-stream` response header).
Pushed `eccb526` to `main`, Pages deployed (`48073774966`), and real CI smoke
tests (`48074055382`) passed across Windows PowerShell 5.1, PowerShell 7, live
`cmd.exe` one-liner, Ubuntu 24.04, macOS ARM64, and macOS Intel.

Thinking activity summaries (2026-12-08): user wants Gemini-like short phrases
generated by the model for the current task, NOT fixed Thinking… or copied
reasoning sentences. Supersedes periodic-excerpt note below. thought.js now
requests explicit thinking_status utility with bounded current prompt/latest
reasoning, blank utility personality, language en/zh/ja, no search/tools/chat
state. First request after1s of reasoning; subsequent requests4s after response,
max4 attempts per turn/job, one in flight,5s abort and late-result identity guards.
Completion/Stop cancels; invalid/offline response retains previous/pending label.
Existing generic pending-word pool is only fallback, not claimed task-generated.
Markdown layout and Canvas retained; model reasoning and saved personality not
changed. Backend server-owned utility added separately; needs approved serving
restart before real labels work. Assets thought-summary-180. npm48 pass/4 skips,
six both-theme width browser fixtures pass model-summary transport/periodic
updates/completion/late response/unsafe output/layout; backend69 isolated tests
pass. Fixture screenshots, not live-model quality/latency proof; extra same-model
inference may delay replies. No restart/publication/copy sync/account/index/
Passport access performed.

Thinking periodic clarification (2026-12-08): user rejects fixed Thinking…;
keep reasoning-derived header but sample latest excerpt every3s, not per token.
Initial excerpt immediate, completion clears timer/retains elapsed label; detached
disclosures stop their next tick. Markdown layout and model words unchanged.
thought/streaming assets thought-periodic-179; no backend/restart/publication.

Thinking layout correction (2026-12-08): user clarifies layout/changing status,
not model reasoning content. Removed this session's backend prompt addition.
Disclosure header stays Thinking… during reasoning instead of sentence excerpts;
elapsed completion label retained. Shared renderThought formats Markdown lists/
bold/paragraphs in full and streamed paths, escaping raw HTML and disabling
images/non-HTTP links. Compact heading/list rhythm, wrapping and explicit header
flex alignment; collapsed default/keyboard/reader expansion retained. Assets
thought-layout-178. npm48 pass/4 skips; six390/900/1440 both-theme Chromium
fixture cases pass nested list formatting, safe HTML/links, no overflow, fixed
header, streaming/keyboard/expansion. Backend58 isolated tests pass after rollback.
No model words/history/personality mutations, restart/copy sync/publication,
real accounts/index/Passport access or live-model claims.

Direct Canvas tools (2026-12-08): user requests model edits inside Canvas,
painting-and-brush glyph and Open in Canvas action instead of replacement code
in chat. Added browser-only canvas_read/create/edit tool transport with bounded
rounds, exact unique replacements, atomic batch validation, stale draft/chat/job
guards and Undo AI edit. Reply artifacts reopen their captured draft; model-mode
fenced fallback is compact rather than a full code dump. Existing preview/layout/
personality retained. Screenshot exposed a44px icon-only rule clipping the new
label; generalized labelled-action sizing and added actual label/icon containment
regression. Assets canvas-tools-177. npm48 pass/4 skips; isolated Chromium390/1440
both-theme mocked SSE edit/preview/undo/reopen and tool validation pass. Backend
17 isolated protocol tests pass. Not real-model tool adherence or live deployment
proof. Local only: no push, serving restart, copied frontend sync, account/index/
Passport access. Backend instruction activation requires separate approval.

Language light-mode face correction (2026-12-08): user screenshot clarifies
dark teal circle remains unwanted in light Account page; earlier white-glyph
change misunderstood target. Shared globe now white face/dark teal glyph in
light, dark teal face/white glyph in dark. Native fallback, animated material
and return clone consume shared face/ink tokens; Home/Labs unaffected.
Account cache tag light-face-176. Actual8771 Chromium light/dark opening and
Escape return checks pass computed face/SVG stroke. Local only/no push.

Local preview restored (2026-12-08): user reports127 unreachable. Confirmed
no8771 listener; restarted loopback-only tools/preview-site.py on8771 with
extensionless routes/no-store. Home/account/search/AI/chat all HTTP200.
Temporary24-hour background preview, not permanent service. Backend untouched.

Shared language white icon (2026-12-08): user requests white globe on other
pages. Shared native/animated trigger and return-clone ink now pure white,
with explicit label color shielding engine foreground overrides. Home/Labs
theme-aware controls and menu-row theme ink unchanged; forced colors retains
ButtonText. Relevant account/search/login/info stylesheet tags language-white-175.
Local only, no publication or backend changes. Primary8771 preview unavailable.

Weather icon refinement (2026-12-08): user reports odd tiny forecast glyphs.
Simplified sun/showers overlap and storm bolt geometry; forecast SVGs28px with
lighter1.4 stroke and6px text gap. Conditions/rain percentages unchanged.
Six renderer tests/eight width-theme browser fixtures pass; desktop render
reviewed. Assets icons-174. Local only, no publication/backend restart needed.

Forecast conditions activated (2026-12-08): user approves serving-only restart.
Confirmed serve_qwen.py/training disabled; paused/restored availability timer.
Health healthy/same checkpoint SHA, serve_only true/training_enabled false.
Actual local Hong Kong weather response includes daily condition descriptions.
Evidence /tmp/opencode/weather-conditions-173-live.json. Local8771 serves
conditions-173 renderer; public website publication not performed/verified.
No training/index/Passport/accounts/frontend-copy changes.

Forecast condition icons (2026-12-08): user rejects droplet icons for daily
forecast, wants sun/rain/sun-with-rain. Backend now passes already-requested
Open-Meteo daily weather-code descriptions; renderer maps reported conditions
to local SVGs (sun/cloud/rain/showers sun-rain/snow/fog/storm). Rain percentage
remains separate text; missing conditions show unknown, never inferred from
probability. Humidity retains its droplet. Six frontend/31 isolated backend
tests pass; width/theme fixture checks pass. Assets conditions-173. Local only;
requires approved serving restart for new daily fields and website publication.
No restart/copy sync/account/index/Passport access performed.

Weather forecast tomorrow-first (2026-12-08): user clarifies daily forecast
must exclude today, not relabel Tuesday as Wednesday. Canonical renderer filters
today/earlier before seven-row cap using fetch time in provider timezone, falling
back to local observation date; browser timezone never shifts forecast dates.
Existing seven-day feed yields six future days, without invented extra readings.
Desktop columns follow returned count; mobile rows retained. Assets tomorrow-172.
Regression reproduced inclusion before fix; timezone-boundary tests cover Hong
Kong/Los Angeles. Local only; no publication/backend restart/copy/index access.

Reply Sources (2026-12-08): reproduced icon/count-only source action for the
Hong Kong weather example. Both render and stream completion now visibly label
Sources; numbered plain-text citations link to exact server idx/HTTP(S) URL,
excluding code/math/existing links and never guessing missing sources. Retired
research.js override removed locally; shared dialog rejects unsafe URLs, escapes
metadata and supports Escape/Tab/focus return. Four phone/desktop light/dark
fixture checks cover completed/rerendered replies;48 contracts pass/4 skips.
Assets sources-170. Scoped publication snapshot excludes unrelated memory work.
No backend restart/account/index/Passport access. Scoped five-file ca5c192 pushed
main without force; publication44 contracts/4 skips and four browser fixtures
pass. Immediate public /AI/chat check still shows old icon/count-only action:
deployment not yet verified, do not claim live fix available.

Live reply publication (2026-12-07): user approves screenshot/source-dump and
live-answer fixes/push/restart. Scoped search seed no longer copies long live
description; current-weather structured context omits unrequested forecast while
search rows retain full seven days. Assets live-replies-169. Three renderer
checks and43 publication contracts/4 skips pass. Non-force main pushes dce9a56
and1abf6ef; unrelated ongoing semantic-memory work not published/overwritten.
Backend short source cards/structured facts, concise current-weather prompt and
pre/in/post guidance active after approved serving restart; same model healthy,
training off/watchdog restored. ESPN NBA range HTTP400 fixed by bounded daily
requests; real Lakers next-game lookup succeeds. Exact weather repro now short,
model-based/cited but still says local time rather than explicit HKT (strict
timezone check fails); not universal output quality proof. Final public browser
confirmed live-replies-169, short cited weather, pre-game/no-score sports and
eight clean layouts. Generated prose can still omit timestamps/delay caveats or
mix UTC dates with EST times; cards retain explicit metadata. No accounts,
Passport/index/training/weights/tunnel/copy sync work.

Independent semantic memory review (2026-12-07): user rejects disclosure regex
as brittle. Removed that gate; supersedes memory-disclosure-154. New
AI/js/memory-review.js independently evaluates proposed facts against user text
and bounded saved-memory context, with no reply-model eligibility claims supplied.
Any language/wording can qualify. One non-streaming, temperature-zero, no-search/
no-thought request only for an extractively supported candidate after answer
generation. Reply personality unchanged; review has blank style. Strict verdict
fields and exact evidence required; uncertainty/outage/invalid output fails closed.
10s abort, new-turn cancellation and token/chat/turn identity guards prevent stale
cards. One-use context-checked permit required at consent boundary; rendering
strips tags only and cannot independently create cards or duplicate review.
Manual entry and saved facts untouched. Adds inference work on candidate turns;
same model in a separate request is not an infallible classifier or distinct model.
Mocked tests validate review routing, novel wording/languages, decisions, failures,
cancellation and permits, NOT real-model classification accuracy. Assets review
155/actions157. Local only, no backend/service/GPU/account mutation/publication.

Live deployment verification (2026-12-07): real okemovail.com/search weather
and NBA API rows plus streamed AI complete. Eight390/1440 light/dark row checks
have no root overflow/page JS errors, one search/query, no pagination sentinel;
provider links/timestamps visible. Weather24.7C/overcast and four scheduled NBA
fixtures match feeds. Evidence: /tmp/opencode/live-answer-verification/.
AI gaps: weather omits timestamp/model-based caveat; NBA incorrectly says scores
stay null until games conclude and hedges pre-game as 'just beginning'. Local
NBA omits citation/timestamp; Lakers next-game feed unavailable, missing city/
league prompts for detail. No live/final-score/follow-up/all-league/physical-
device proof. Isolated browser blocks suggestions/Perspectives; actual feed/chat
responses not mocked. No runtime changes, publication/restart/copy sync or
account/Passport/index access; unrelated local work retained.

Memory trivia-card safeguard (2026-12-07): screenshot shows "what year is it
now" offered as memory. Reproduced with exact query/fact/evidence and incorrectly
eligible model flags: extractive evidence alone proved provenance, not personal
meaning. Added conservative first-person disclosure-form gate to decision
validation AND consent-card creation; current-year questions/tasks cannot create
cards even through direct legacy callers. Prompt asks for disclosure clause only
and explicitly excludes the current-date example. Supported EN/HK/JA forms are
heuristics, not complete semantic classification: ambiguous/unsupported disclosures
may be skipped; manual memory entry unchanged. Existing saved facts untouched.
Asset memory-disclosure-154. Regression covers actual send path for four year
questions, direct real card boundary, and existing valid disclosure flows.
Local only; no backend/model changes, real-account writes or publication.

Live weather/sports (2026-12-07): user approves Open-Meteo and ESPN public
scoreboard feeds for both AI answers and search; ordinary chat retrieval stays
on own index. Backend ../okemollm/live_data.py adds bounded fixed-URL feeds,
timestamps/status, seven-day forecasts, supported league schedules/scores,
cache/single-flight and unavailable/detail states without index fallback.
Canonical search adds safe text-only plain result renderer, source links and
no extra-page fetching for live rows; asset live-data-167. Search AI carries
live status/timestamps as untrusted user context because client systems are
filtered. Saved personality/account data unchanged.138 isolated backend tests,
44 frontend tests/4 optional skips and eight Chromium width/theme fixture
checks pass; real Hong Kong weather/NBA feed lookups succeed. Screenshots are
fixtures, not live forecasts/model-output proof. Open-Meteo commercial terms
and ESPN unsupported-feed permissions/SLA require review before deployment;
see ../okemollm/docs/live-data.md. No restart/publication/copy sync, real
account/model/index/Passport access. Backend activation needs separate approval.

Settings menu alignment & duplicate removal (2026-12-07): removed duplicate
`Memories`, `Personality`, and `Settings` entries (and extra separator) from
the top three-dot `#chat-title-menu` in `AI/js/chat-glass.js`, keeping
`Rename chat`, `Regenerate title`, `Good title`, `Bad title`, and `Toggle theme`.
Aligned the Settings shortcut sheet directly above the Settings gear
(`left = clamp(anchor.left)`, `top = anchor.top - 8 - height`) in
`AI/js/plain-controls.js` so it opens straight over the gear in both expanded
and collapsed sidebar states instead of shifted past the sidebar edge. Bumped
script tags to `20261207-settings-align-166`. Verified `tests/settings-outward.cjs`
across 320/390/768/1440 light/dark with real motion on local 8773 and snapshot
8774, reviewed expanded/collapsed/top-More screenshots, and ran 42/42 contract
tests. Pushed 4-file commit `a3c55ac` to `main`; deployment run `47849447190`
in progress.

Settings hover highlight and pointer cursor (2026-12-07): user clarified they
want the hover highlight and pointer (hand) cursor when hovering over the
Settings toggle and shortcut items (earlier messages "no mouse highlight" had
meant the missing hover/cursor rather than removing them). Restored 8% hover /
12% active background fill and `cursor: pointer` on `#settings-submenu-wrap >
button`, `#settings-submenu button`, `#chat-title-menu button`, and `#chat-new-button`
/ `#chat-title-more` in `src/site.css` (cache tag `20261207-settings-hover-165`),
keeping `user-select: none` and no gear scale pop/squish. Verified with
`tests/settings-outward.cjs` across 320/390/768/1440 light/dark with real
motion on local 8773 and scoped snapshot 8774, plus settled light/dark hover
screenshots and 42/42 contract tests. Pushed 3-file commit `8d03e09` to `main`
and started deployment watch for run 47846207319.

Settings/top More parity (2026-12-07): user requests Settings use the top
three-dot toggle with its own items. Both use existing plain Options controller;
shared chat-shortcut-menu surface now252px/18px/12px blur/84% theme fill/no
shadow,44px rows/16px side padding/18px icons. Settings retains gear, five
shortcuts, above/outward placement and pointer highlight/press suppression.
Shortcut rows tabIndex=-1 and deferred existing actions match top More.
Real-motion eight width/theme cases pass on local8773 and scoped snapshot8774,
including computed menu surface equality, five visible rows, geometry, selection,
Escape/focus and General dialog dispatch;42 contracts pass/4 skips. Hidden
top More trigger cannot be pointer-clicked behind phone drawer; surface equality
checks its computed style without activating it. Settled light/dark desktop
Settings screenshots reviewed (earlier captures caught closed animation).
Five-file scoped main push verified at
fcf7c2c5df239ed33d4028e555957800952f7cf8. Deployment47844149372 running;
immediate live test still served prior232px unblurred sheet, so new live parity
not yet verified. Watch launched; rerun exact live/AI/chat after completion.
No unrelated title/history changes, notes or preview tools published; no backend
restart/copy sync/account/index/Passport access.

Settings preview/press publication (2026-12-07): user reports preview empty
and approves scoped publication. Local real-motion menu contains five visible
rows; no empty-sheet symptom reproduced at chat.html. Clean8771/AI/chat404
is confirmed. Added loopback tools/preview-site.py with extensionless HTML
mapping/no-store, running8773; /AI/chat now200. Red-capable expanded Settings
harness catches legacy sb-icon-btn transform on press; scoped gear reset
removes hover pop/press squish/resting fill, keeps keyboard outline. All five
rows/General/above-gear/outward bounds/no text selection/keyboard/General
dispatch pass eight width/theme cases with webdriver guard disabled on local
8773 and Settings-only snapshot8774. Snapshot42 contracts pass/4 skips.
Only four Settings files pushed to main at
4e3fe051f3ddbe7ca2cf3b404e9a3a14b7af94ab; remote SHA verified. No history/title
changes, preview tool, notes, unrelated work or backend-copy changes published.
Immediate live regression still fails old press effect; deployment47842883586
in progress, watch started. Do not yet claim live fix verified. No account/
backend/Passport access or service changes.

Settings route diagnosis (2026-12-07): actual Chromium navigation to
https://okemovail.com/AI/chat returns200 and lands at ?chat=newchat;
served assets are site.css fact-icon-158, plain-controls menu-reverse-43,
menus sidebar-tablet-desktop-79. Actual shortcut text is tab_general.
Local8771/AI/chat returns404 while /AI/chat.html serves settings-above-162
and literal General. Thus previous local passing tests did not cover the
user's live route; Settings changes were never published. Remote main still
9f7f27df1e9801f44fcae13309c5609ac330c43d. HTTP Python fetches got403 but
Chromium reached the live page; no cache diagnosis or new CSS fix inferred.
Scoped Settings publication needs approval; no push/copy/backend changes made.

Settings above/no selection (2026-12-07): user requests no mouse selection
highlight, menu above gear and General not tab_general. Outward sheet now
ends12px above gear top; user-select:none and transparent tap highlight apply
to Settings shortcuts/gear only. General literal label retained. Keyboard
focus and handlers unchanged; assets settings-above-162. Eight isolated
Chromium width/theme checks pass above-gear/outward bounds, no selected text
during mouse drag, transparent hover, General label, arrows/Escape and General
dispatch. Drag fixture suppresses its release click to isolate selection from
normal activation. npm42 pass/4 skips. Local only; no Git push requested by
"push it above" (positioning), no backend/copy/account/Passport work.

Settings outward correction (2026-12-07): user clarifies intended target is
sidebar Settings, not chat-row menu. Settings shortcuts now portal to body,
fixed8px beyond sidebar right/bottom-aligned with gear; viewport clamp retains
phone reachability. Pointer row/gear fills and pointer focus outline removed;
keyboard outline/arrows/Escape retained. Portal participates in outside-click
checks and stops click bubbling so General does not immediately close its
newly opened dialog. Removed missing tab_general binding exposing raw key;
General remains English, consistent with partial dynamic-menu translation.
Assets settings-outward-161. Eight Chromium width/theme Settings geometry,
transparent hover, keyboard/focus and actual General dispatch cases pass;
eight history-menu cases still pass; npm42 pass/4 optional skips. Desktop
screenshots reviewed. Local8771 only; no publication/backend/copy/account/
Passport work. Earlier chat-row change remains local, not reverted.

History menu outward (2026-12-07): user requests extension outside sidebar,
no highlight or mouse-click overlay. Plain row menu now anchors8px beyond
sidebar right with viewport clamping on narrow phones. Removed duplicate
ellipsis DOM; hidden internal controller proxy is not a Tab target. Menu
pointer hover/press/focus tiles removed; keyboard outline, arrows and Escape
source-focus restoration retained. Prevented duplicate arrow handling between
menu and compatibility controller. Existing actions/title/personality untouched.
Assets history-outward-160. npm42 pass/4 optional skips; isolated Chromium
320/390/768/1440 both themes passes geometry, absent overlay/proxy visibility,
transparent hover, keyboard and Rename/Cancel dispatch. Desktop light/dark
screenshots reviewed. Phone viewport clamp can overlap drawer because full
outward200px sheet cannot fit; actions stay reachable. Local8771 only, no push,
backend restart/copy sync or real account/Passport access.

Chat title activated (2026-12-07): user approves backend serving-only restart.
Confirmed launcher/training disabled before/after; availability timer restored.
Health ok/newPID2879229; chat_title registered. Live nonsearch explicit Flask
title and legacy-browser Evening small talk pass, ordinary math646 retained.
No broad title-quality/language claim, existing-title rewrite, frontend-copy
sync, Git publication or account/index/Passport access. Reload8771 for updated
task/language transport; existing deployed naming prefix also supported.

Chat title fix (2026-12-07): actual canonical generateChatTitle request replay
through backend reproduces conversational Good evening! because lock_chat_request
discards client title system instructions. Added explicit chat_title task,
settings language and search/thinking opt-out; backend appends fixed server-owned
topic-only naming instructions without trusting arbitrary client systems. Narrow
legacy prompt-prefix compatibility covers existing canonical/copied browsers.
Cadence/manual locks/history/personality unchanged; assets chat-title-task-159.
124 mocked backend regressions,42 frontend tests/4 skips and six local title
harness groups pass;8771 serves updated title task. No live-model quality test,
restart/publication/copy sync or account/index/Passport access. Activation needs
separately approved serving-only restart. Existing titles not bulk rewritten.

Fact check icon pushed (2026-12-07): scoped five-file publication at
9f7f27df1e9801f44fcae13309c5609ac330c43d pushed without force to main;
remote SHA verified. Publication41 frontend tests/4 skips and six mocked
Chromium cases pass. Original unrelated local work preserved; live deployment
not verified. No backend/copy sync or real account/index/Passport access.

Fact check icon (2026-12-07): user selects stacked tick/line and cross/line
button and explicitly removes adjacent Fact check text. Replaced shield/label
with an outlined18px SVG in existing36px action target; localized tooltip and
accessible name retained. Green/red reply highlights and handler unchanged.
Assets fact-icon-158; local only, no push/backend/copy sync or drive access.

Inline highlighting pushed (2026-12-07): scoped five-file snapshot in
/tmp/opencode/website-publish-156 committed at
07aa2438b16dcb41d0b8dc46ba5542a9261cd072 and non-force pushed to main;
git ls-remote confirms exact remote SHA. Publication npm41 pass/4 skips and
six mocked Chromium highlighting cases pass against port8772. Unrelated local
work/settings/screenshots/caches excluded and preserved. Live deployment not
verified; no backend restart/copy sync, account/index/Passport access.

Fact check inline highlights (2026-12-07): user rejects separate-only assessment
and requests green correct/red incorrect reply text. Source-supported prose now
gets green fill/solid underline; contradicted gets red fill/wavy underline with
verdict tooltip. Mixed/unverified/uncited claims stay uncoloured. Exact normalized
rendered-text matching spans bold/link text without rewriting HTML/history;
code/reasoning/math/buttons excluded. Close/retry/stale reply clears marks;
rerender restores transient marks. Source explanations use collapsed disclosure.
Assets fact-highlight-157. npm41 pass/4 skips and six Chromium width/theme mocked
cases pass colours/formatting/text isolation/rerender/close/error/cancel. No real
verdict quality test, backend restart, publication or drive/account access.

Fact check backend activation (2026-12-07): user reports inactive route and asks
fix. Local/public404 reproduced; restarted confirmed serve-only backend after
pausing watchdog timer, restored timer. Public POST/api/fact-check now200 with
website Origin/browser UA, code-only smoke avoids real index access. Backend
health ok/training disabled,100 fixture regressions pass. No frontend edits/push,
index/Passport access or real sourced-verdict quality verification in this task.

Website push completed (2026-12-07): user selects all accumulated website changes
to main. Publication worktree /tmp/opencode/website-publish-156 merged latest
origin/main b2a7a82 with local delta; non-force push succeeded at
6e4427801ccdb43db8fb66e932f2b8402c1a4375 and git ls-remote confirms remote main.
Most accumulated Word/language/layout work was already on main; new delta adds
Fact check/search-language/code width and Mote tabs/blink. Preserved 0.1.2
installers/workflows/auth bytes and retained updated release facts in new layout.
Publication npm41 pass/4 skips; six Fact check/eight code-width/eight Mote browser
cases and changed JS syntax/whitespace pass, isolated API fixtures only. Local
settings/screenshots/caches/ignored harnesses excluded; original work preserved.
Live deployment not verified; backend Fact check activation still requires
separate serving-only restart approval. No backend copy sync or drive access.

Mote native release completion (2026-12-07): run47778485381 succeeded on
Linux x64,macOS ARM/Intel and Windows x64 including launcher/private-credential
smokes; all four packages and checksums published under mote-code-0.1.2.
Downloaded all release assets into /tmp/opencode and independently matched all
five archive SHA256 files. Scoped installer/version/auth-selection copy updates
pushed at b2a7a82ab978ee97a759bbe4e95f4dc71f60282c; remote main verified.
Website layout/blink and unrelated local edits remain unpublished. npm36 pass/
4 skips,bash syntax and whitespace checks pass. Custom-domain install.sh still
served0.1.1 immediately after push: live installer deployment not yet verified.
No real install/credentials/backend or upstream mutations. Existing installations
are still protected by installer refusal-to-overwrite guards.

Fact check (2026-12-07): user requests source-based reply verification. Added
labelled shield action beside Copy/Regenerate in full and completed-stream paths;
ephemeral per-reply panel with supported/contradicted/mixed/unverified, safe source
links, Cancel/Close, retries/errors and stale chat/reply guards. Original answers,
stored chats and saved personalities unchanged. New backend POST/api/fact-check
uses only own Astra index, bounded eight prose candidates/twelve deduped excerpts,
excludes fences/reasoning; missing evidence or failed/malformed assessment stays
unverified, never false. Existing API-key middleware retained. AI excerpt-based
assessment, not live-page/current truth proof; candidate extraction is heuristic.
100 backend fixture regressions pass; frontend40 pass/4 skips before final added
contract; six Chromium phone/desktop/theme fixtures pass safe text/links, rerender,
cancel/error, completion action and no overflow; previous eight code-width cases
pass. Screenshots are deliberate false-claim/HTML fixtures, not live model output.
Assets fact-check-156. No drive/model/account access, service restart, copy sync
or publication; backend activation still needs separate serving-only approval.

Mote 0.1.2 publication (2026-12-07): user explicitly selects a new native
release, including faster replies and current terminal improvements, while
website install-panel/blink refinements remain unpublished. Established release
destination is OkemoVail/web, not upstream Claw. Scoped source delta/release docs
and four-platform workflow pushed without force at
0f02b61d17b09f4641715ced2cefc2e7ab78eac3; remote main SHA verified.
New prerelease mote-code-0.1.2 has source/checksum (SHA256
e368939de1565c04f85743bca1f37bef260fe1956cf36efa39261a7449a06104).
Snapshot retains prior166-file source scope plus auth regression/release notes;
253 serialized CLI tests,18 isolated auth tests, Linux release build/package
smoke and publication npm36 pass/4 skips. Native run47778485381 dispatched;
all-platform package publication is still pending. Existing0.1.1 assets and
installer pointers preserved until all new native builds succeed. No upstream
push, backend restart, credential access/migration or local-install replacement.
Real-account/live tool use, physical clipboard and active-work selection remain
unverified; engine crate version0.1.16 differs from distribution0.1.2.

Reply code width (2026-12-07): user identifies inline reply code block, not
Canvas pane, and requests larger width toward user prompt with less padding.
Code-containing assistant replies now use conversation width minus8px;
ordinary prose keeps natural width. Code header sides/body padding16->12px,
existing appearance/Copy/Open in editor retained. CSS cache reply-code-width-155.
Eight isolated Chromium width/theme cases320/390/768/1440 pass rendered and
streamed geometry, local long-line scrolling/no root overflow, exact source,
editor handoff and plain reply width; npm40 pass/4 optional skips. Settled
390/1440 both-theme screenshots reviewed after fixture onboarding/preloader
teardown. No full-page audit or live-model claim; no backend changes/restart,
frontend-copy sync, account access or publication. Local8771 only.

Reply/search/language backend activation (2026-12-07): user approves restart;
confirmed serve_qwen.py and training disabled before/after serving-only restart.
Watchdog timer paused/restored; health ok and language field loaded. Live
nonsearch JA math gives correct646 in Japanese. One smoke case, not universal
human-style/language compliance or real retrieval proof. Local8771 frontend
already sends language/search events; public website is NOT published by this
restart, copied backend frontend not synced. Indexing/tunnel/weights untouched;
no drive or real-account access.

Conversational reply refinement (2026-12-07): user wants model replies to look
better and feel like human chat. Backend-only Qwen3 runtime change prefers
short paragraphs/plain sentences, natural contractions and useful-only markdown;
specific contextual responses instead of generic reassurance/repetition or
routine follow-up offers. No forced slang/emojis/familiarity; honesty retained.
Saved personalities and settings language unchanged.91 backend fixture tests
pass; live response quality unverified. No website runtime edits/publication,
serving restart, weights/profile change or drive access; activation needs approval.

Search activity/settings language (2026-12-07): chat sends validated en/zh/ja
settings language every turn; backend gives it precedence over personality/input
language without editing saved personalities. Existing pending area displays
exact "searching the web..." from server SSE before manual/automatic Astra
retrieval, then clears on completion/error/Stop. Thinking-word rotation cannot
overwrite search status; actual reasoning disclosure retained. Four script cache
tags bumped to search-language-154. npm40 pass/4 skips; served8771 check41 pass/
3 live-model skips; disposable Chromium390/1440 held-stream tests pass status,
JA transport and completion cleanup. Backend88 fixture tests pass. Earlier broad
runs were stopped after discovering provider tests could invoke the real index;
test_web_search now autouse-isolates that module. Actual drive reads in those
stopped runs unverified; no identity confirmation/intentional drive access here.
No serving restart, backend-frontend copy sync, publication or live language
adherence claim. Activation/publication require separate approval.

Mote blink correction (2026-12-07): user rejects float/wiggle and requests
blinking eyes only. Removed those animations/hover handlers. Hero now inlines
the same pixel geometry with grouped eyes; only eyes close briefly each5s.
Body stays still; reduced-motion/webdriver static, hidden/offscreen/pagehide
cancel with visible/preference/pageshow restoration. External SVG unchanged.
Local only, no publication or terminal changes.

Runtime style/date activation (2026-12-07): user approves backend serve-only
restart. Confirmed launcher/training disabled, paused/restored availability timer;
post-restart health ok. Actual backend .venv-linux pytest 25 pass. Five local
live replies answer tasks, return 2026-12-07 and respond casually to greeting.
Math still adds unrequested short steps; not perfect style adherence or proof
intermittent name-only symptom is eliminated. Saved personalities/training/
weights/Passport untouched; no website runtime changes or publication.

Natural chat style (2026-12-07): user requests more human/less AI-like replies.
Additive backend runtime change in ../okemollm/train.py reduces identity rehearsal
and asks natural tone-matched, answer-first prose without canned openings or
unnecessary explanation. Honesty and saved personalities retained. Eight isolated
prompt checks pass; live style improvement not yet verified. No website runtime
edit/push or service restart; activation needs serving-only restart approval.

Name-only reply report (2026-12-07): user says system prompt sometimes causes
name-only replies. Six credential-free loopback probes (ordinary math/science,
blank/named-short personality, prior identity replies, thinking off/Low) all
answered tasks; exact reported symptom not reproduced. Need actual triggering
message/reply and selected personality. No speculative prompt changes, restart,
saved-profile access or publication; date change still awaits activation.

Mote mascot motion (2026-12-07): user requests animation on website Mote.
Existing SVG unchanged; mascot does two gentle 8px float cycles on first visible
entry and a small +/-3deg hover wiggle. Finite WAAPI transform-only motion uses
site easing, cancels offscreen/pagehide/hidden and on live reduced-motion change;
webdriver/reduced-motion remain static. No timers/per-frame JS/terminal changes.
390/1440 live-motion browser checks pass float keyframes/rendered transform,
hover, reduced-motion cancellation/reload and no overflow; eight install/theme
checks still pass. Local only/unpublished.

Mote simple install (2026-12-07): user supplied tabbed terminal reference and
requests one command without Docs/Discord buttons. /devs installation now has
Windows and macOS/Linux tabs, one horizontally scrollable command, right copy
icon and aqua selected underline on a dark terminal surface. Removed duplicate
install/launch blocks; requirements, installer inspection, unsigned-package and
manual-download notices remain in a native disclosure. Windows one-line command
downloads and invokes the existing script without execution-policy bypass;
installers unchanged/not executed. Tabs support arrows/Home/End and accessible
selection; copying uses the selected command and resets feedback on tab change.
Eight Chromium width/theme cases pass both command copies, keyboard selection,
single install pre, fixed-right copy and no root overflow. Local only, no push,
release update, backend or credential changes.

Mote Services integration (2026-12-07): /devs now leads with Okemo Services
and coding with Lorne, uses established Satoshi350 heading/neutral surfaces/
aqua pill actions and sun/moon control, and links sibling tools/account.
Lorne footer includes Mote as fourth tool. Theme observes shared preference
and OS changes. Download copy distinguishes public0.1.1 terminal auth/native
selection from newer local browser-auth/app-selection preview; installers and
auth handlers unchanged. Rust welcome adds Services above Mote, model/account
and workspace, retaining mascot/greys and external-provider identity; help hint
now Plan/Build instead of duplicate model.252 CLI unit tests, release build,
36 website contracts (4 optional skips) and8 Chromium width/theme cases for
branding/theme/copy/no-overflow/Lorne link pass. Screenshots reviewed.
Inspector retains2 imagery/motion-floor failures and no-footage warning:
existing screenshot-free download manual retained, no filler/all-green claim.
Source/build only; installed launcher and public packages not updated, no push,
backend restart, real account or credential mutation. Browser harness is
/tmp/opencode/mote-services-check.cjs.

Mote inline activity (2026-12-07): user wants thinking directly beneath
submitted message. Activity now appended as ephemeral aqua transcript row,
trailing blanks removed before it; no footer spinner. Composer stays bottom;
activity scrolls with transcript and follows partial answers/tool output.
New adjacency regression; dashboard tests/build started, install pending.

Mote account metadata greys (2026-12-07): requested login/email hierarchy.
Wide welcome uses separator RGB105,login150,email190; model/mascot unchanged.
Clips text before ANSI generation. Five branding tests pass; release build
started, installation pending its completion. Narrow plain layout retained.

App-managed auto-copy (2026-12-07): user rejects shortcut/global Kitty setting.
Dashboard now captures mouse drag/release, highlights frozen visible text,
strips display ANSI, accounts for Unicode cell widths and sends selected text
via OSC52 clipboard write on release. Wheel scroll handled in app; mouse
capture disabled on normal exit. No clipboard reads/global config/new window.
250 Rust tests and actual release PTY SGR mouse drag->OSC52 pass. Installed
separate0.1.1-autocopy-preview; prior installs/credentials preserved. Physical
Kitty clipboard acceptance and selection during active model/tool work remain
unverified (idle composer event loop tested). Selection limited to visible rows.

Same-window correction (2026-12-07): user rejects automatic new Kitty window.
Removed automatic xterm-kitty routing in source/active installed launcher;
plain mote now execs engine in existing terminal. Explicit mote --kitty remains
opt-in. Native selection/inherited mouse-disable, F2 redraw pause and context
fix retained; Ctrl+Shift+C uses Kitty native copy (auto-copy depends on existing
Kitty config).17 auth tests pass including same-window/no-new-Kitty regression.

Mote context/Kitty (2026-12-07): user reports agent-context400 and direct
Kitty selection failure. Captured fixture actual CLI payload:57 tools,44k
system chars,64k requested output; live capabilities context16384. Most eager
context is35k Git diff. Okemo-only request transform omits eager diff with
explicit inspect-tools notice; all project/safety instructions/tool schemas
retained, max requested answer2048. Qwen tokenizer fixture context/catalog
14841->6493 tokens. No claim every project/result fits or live real chat fixed.
Direct no-arg xterm-kitty startup routes to scoped Mote Kitty window; recursion
marker, clipboard-on-select, explicit left mouse maps; dashboard disables
inherited mouse capture. F2 existing redraw pause. Kitty0.51.1 maps parse,17
auth tests,249 Rust tests/build pass. Physical selection unverified. Installed
separate0.1.1-context-kitty-preview; original versions/credentials preserved.
No backend restart/change, real credential use or public package release.

Mote logout/browser JSON fix (2026-12-07): /logout added to terminal commands,
completion/help, reuses existing account revocation/local removal helper and
stays open with model turns gated until /login. Failed revocation preserves
saved credentials and reports retry. Environment keys cleared in this process
only; parent-shell keys may reapply after restart. User reports expected value
line1 col1: reproduced browser child stdout preceding private login JSON.
Python redirect_stdout misses native child output; browser launch now redirects
FD1 to devnull and restores it in finally. Red/green real child-process test,
16 auth tests, optimized build and fixture logout/block/relogin PTY pass;
248 Rust tests passed for logout before final friendly JSON-error wording.
Installed separate 0.1.1-login-logout-preview and repointed local mote; older
installations/real credentials unchanged. No real account logout/handoff or
public package publication performed. Exact user trigger still unconfirmed.

Mote in-screen login (2026-12-07): /login now invokes Python browser-auth
helper through private captured stdout, opens existing Okemo Services/Mote
approval page and returns to same terminal session. Interactive no-arg startup
launches dashboard before probing saved/environment credentials; missing/failed
account validation offers /login and blocks model turns. No password prompt,
credential echo or saved-credential deletion. Explicit mote setup/provider and
noninteractive behavior retained. 12 Python auth tests, 248 Rust unit tests,
optimized build and fixture PTY startup/blocked-turn/login/status/exit pass.
Installed separate ~/.local/share/mote-code/0.1.1-login-preview and repointed
~/.local/bin/mote; browser-preview/original release preserved. No real account
handoff tested, website/backend change or public release-package update.

Runtime system date (2026-12-07): user asks today's date in the prompt.
Backend ignores client system messages, so implementation is additive in
../okemollm/train.py server_system_prompt, not saved website personality.
Server-local ISO date is refreshed per request across all prompt paths.
Four isolated actual-function rollover tests pass; full backend pytest missing.
Website baseline npm 36 pass/4 skips; no website runtime edits/publication or
service restart. Running backend still needs an approved serving-only restart.

Mote five-minute expiry (2026-12-07): user clarifies sign-in attempt only,
not idle/total authenticated-session logout. CLI already waited 300 seconds;
deadline now starts before browser launch and each callback checks it strictly,
rejecting callbacks at/after five minutes. Installed browser-preview launcher
patched identically; successful sessions/credentials/backend unchanged.
Nine stdlib auth tests pass including exact-deadline and browser-launch timing.
Browser page can remain open after expiry but cannot complete the expired CLI
attempt; restart with mote login. Public release packages not updated.
Prior viewport-centering GitHub Pages deployment 47725580819 succeeded.

Login viewport centering (2026-12-07): user still reports off-middle card.
Live Lorne/Astra at 1440x1800 reproduce center y=1237 rather than 900: the
in-flow language corner creates a second auto grid row. Mote direct approval
already centers. Shared login body now flex-centers its shell; language corner
is out of flow at top-right and footer sits below the card without shifting
its midpoint. Symmetric padding preserves reachable short-window content.
Google-style two-column layout and Services branding/auth handlers retained.
/tmp/opencode/login-center.cjs fails before and passes 36 route/theme/viewport
cases after; five Mote auth browser cases pass. Tall screenshot reviewed.
Scoped main commit 1dddca4 pushed without force; deployment pending.

Login alignment correction (2026-12-07): user rejects centered single-column
desktop and clarifies previous Google-style layout with vertical centering.
Restored 860px two-column desktop, left-aligned copy and separated actions;
card align-items:center aligns both column midpoints. Phone remains stacked.
Okemo Services branding retained on all three routes. 18 route/width/theme
checks pass including equal desktop column centers/no overflow; desktop Mote
and dark phone Lorne captures reviewed. Scoped 4c0096b pushed to main without
force; deployment not yet verified. Authentication logic/credentials unchanged.

Login centering (2026-12-07): user requests Okemo Services above the product
on every login page and centered alignment. Astra/Lorne/Mote approval now use
one 520px single-column card, centered intro/actions/footer, wrapping account
status and spaced approval pane; form labels/inputs retain readable left alignment.
Existing auth handlers and saved credentials unchanged. 24 width/theme/page
geometry checks pass (320/390/768/1440, light/dark); five mocked Mote handoff
cases pass; publication npm 36 pass/4 skips. Screenshots reviewed. Scoped
publication e476dd2 pushed without force atop latest main 58da634; deployment
verification pending. No newly reproduced functional browser-auth failure from
the supplied layout screenshot; real account exchange remains user-verification.
Fact check icon (2026-12-07): user requests stacked tick/line and cross/line
and no adjacent text. Existing button now uses18px outlined SVG in36px target,
retaining localized accessible name/tooltip, handler and green/red highlights.
Assets fact-icon-158. Local41 frontend tests and six mocked browser cases pass;
scoped publication requested, unrelated work excluded. No backend/copy sync,
real account/index/Passport access; live deployment not yet verified.

Fact check inline highlights (2026-12-07): source-supported reply prose uses
green fill/solid underline; contradicted uses red fill/wavy underline and verdict
tooltips. Mixed/unverified/uncited claims stay neutral. Original history, code,
reasoning and math remain unchanged; transient marks clear on Close/retry/stale
reply and restore on rerender. Sources/explanations are collapsed underneath.
Assets fact-highlight-157; local npm41 pass/4 skips, six mocked width/theme
browser cases and eight code-width regressions pass. Scoped publication request;
no backend restart, copy sync, real account/index/Passport access. Push and live
deployment must be confirmed separately.

Website publication (2026-12-07): user explicitly selects all accumulated website
changes to main. Fresh origin/main b2a7a82 merged with local website delta in
/tmp/opencode/website-publish-156; local permissions/screenshots/caches and ignored
browser harnesses excluded. Fact check action/panel, settings-language/search
status, wider inline code and Mote install tabs/eye blink included. Preserve
published 0.1.2 installer/workflow/package bytes; new download layout copy retains
current release/auth/selection facts rather than stale local 0.1.1 wording.
Publication snapshot npm41 pass/4 optional skips; six Fact check, eight code-width
and eight Mote install/theme Chromium cases pass using isolated mocked APIs at8772.
Changed JS syntax/whitespace checks pass; published installers/workflows unchanged.
Original working tree remains untouched. Backend fact-check route remains local:
no restart or frontend-copy sync authorized. Push/deployment not yet verified.

Memory inference follow-up (2026-12-07): exact send-path regression reproduced
"integrate 3x^2" producing "okemovail likes math" despite quoted task evidence.
Eligibility booleans plus substring evidence did not establish the fact itself.
Client now requires normalized fact/evidence equality; model must copy the
explicit personal disclosure verbatim, not infer or paraphrase it. Casual/multilingual
disclosures remain eligible without Remember/Save trigger words; Save still needs
approval. Existing saved data is not edited. Context selection reserves room for
rules; utils cache tag memory-extractive-153. Math/ownership/occupation/inferred
preference regressions added. User explicitly selects all accumulated website
changes to live main; publication snapshot starts at fresh origin/main and merges
local website changes, retaining newer Mote installers/workflows and adding browser
auth pages. Local permissions, screenshots, scratch and caches excluded. Local
8771 preview restored. Publication npm: 36 pass/4 optional skips; local served
contract: 36 pass/3 skips before final added inference-case test. Publication
Chromium phone/desktop SSE proves inferred math rejection and disclosure consent
without saving. UUID, Memories dark, reply actions, Word ruler and Mote auth pass.
Language harness expects retired Word picker; remaining nine routes pass with
that obsolete case omitted. Changed JS syntax/whitespace pass; newer published
Mote installer/workflow bytes unchanged. Push/deployment not yet verified.
Publication result: non-force main push succeeded at
58da634437ae90fabaf0a277bf76a409db004915; git ls-remote confirms it. Concurrent
Mote auth commits 2740d80/34b568e were merged, retaining clean-URL backend guard
and auth-2 cache tag. Final snapshot npm 36 pass/4 skips and phone/desktop memory
browser checks pass again. Live utils request returned HTTP 403; deployment
completion is not verified. Local working tree remains preserved on its branch.

Mote browser authentication (2026-12-07): added devs/auth.html + auth.js using
existing Satoshi/neutral/aqua login styling. Fixed Okemo API origin, validated
loopback/state/PKCE input, explicit account approval and same-origin AI/login
return. Only one-use PKCE code reaches callback; no session token in URLs.
AI login uses fixed backend for Mote returns and no-referrer; cache tag bumped.
Five isolated Chromium checks pass: 390/1440 both themes, no overflow, no silent
approval, valid handoff, invalid redirect rejection and signed-out return.
npm 34 pass/4 optional skips; CLI 7/backend isolated 17 pass. Screenshots use
fixture accounts. Local only: no real account writes, backend restart/migration,
website publication, new release or installed-launcher update. Published 0.1.1
still uses terminal sign-in until coordinated activation/package update.

Mote download (2026-12-06): user requests fourth Home tool, /devs and curl
installation. Added Mote Code tool/footer links and EN/HK/JA Home copy, two-column
desktop tool grid, standalone Satoshi/aqua /devs manual and copy command.
Linux x86-64 0.1.0 preview requires glibc >=2.39/Python 3; installer verifies
SHA-256/archive paths, needs no sudo, refuses existing installs and does not
authenticate. Binary, modified source and upstream MIT notice accompany release.
Credentials remain private plaintext; provider support is OpenAI-compatible,
Plan disables tools. No Windows/macOS/ARM binaries or live model tool accuracy
claim. Isolated installer/launcher tests, four auth tests, 248 serialized isolated
CLI tests and publication-snapshot npm 24 pass/4 optional skips pass. Chromium
320/390/768/1440 both themes verifies no root overflow, copy/theme/four tools;
no-JS command remains. Shared theme-transition contrast race fixed with scoped
immediate theme colors; final dark desktop/light phone captures reviewed.
Design intentionally remains a simple download manual without stock photos or
decorative motion; inspector imagery/motion floors are not claimed passing.
Publication uses a clean origin/main worktree to exclude unrelated local edits.
Push, release download and live domain verification must be recorded separately.

Globe theme follow-up (2026-12-06): user requests fix and push. Actual
non-webdriver Home reproduction catches a newer local charcoal/white override
that freezes the globe face across themes. Header globe and engine return clone
now use header theme fill/ink and explicit --liquid-design-color, preventing the
engine foreground from retaining initialization color. Regression now checks SVG
stroke with real animation enabled, rather than only button ancestor color.
Publish only this scoped Home/Labs CSS and cache tags (globe-theme-146), preserving
unrelated ongoing Word/chat/language edits; no backend/GPU/account mutations.
Exact staged CSS (excluding the unrelated local overrides) passes Home/Labs at
390/1440px for actual SVG stroke, face fill, dark reload and light reversal.
Existing header fill/accessibility rules retained; fix explicitly supplies theme
ink to the animation engine's foreground and return clone. Local harness ignored.

Word reference ruler (2026-12-06): user rejects extra page-settings toolbar,
supplies Google Docs ruler reference, requests heading document tags. Removed
that row and its update handler; paper size label opens retained Page setup.
Added centimetre ticks and blue left/right page-margin sliders: pointer capture
previews validated 0.1cm edits, release saves, cancellation restores, keyboard
arrows/Shift adjust 0.1/0.5cm with accessible values. These edit page margins,
not paragraph/first-line indents. H1/H2/H3 tags derive safely from actual editor
headings and navigate caret without modifying content; update on DOM edits.
Ruler/tags excluded from print. tests/word-ruler.cjs passes 390/1440 both themes
drag/keyboard/reload/heading navigation/B4 ISO/print isolation. Phone remains
responsive, not physical print-scale rendering; actual touch/Safari unverified.
Asset word-ruler-152; local only/unpublished. Prior flat rerun completed nine
cases before user interrupted final 1440-dark case; not claimed ten passing
for that interrupted run.

Word page setup (2026-12-06): user requests editable margins/paper, closer
to Google Docs. Document actions now opens native Page setup dialog for
A4/Letter/Legal/A3/A5, portrait/landscape and four cm margins. Apply validates
finite bounds and >=4cm writing space, saves per-document pageSetup without
discarding existing record fields; Cancel/Escape isolates drafts. Legacy/new
documents default A4/2cm. Desktop sheet follows physical proportions; phone
insets are capped for readable editing, not a scaled print preview. Validated
dimensions generate named @page size/margins for every printed page; app chrome
stays hidden and paper padding is removed in print. Editable @page margins
supersede zero-margin browser-header suppression below: users must disable
browser Headers and footers; website cannot universally force this setting.
tests/word-page-setup.cjs passes 390/1440 both themes for apply/reload/validation/
Cancel/Escape/no overflow/clean print and PDF generation; ten Word flat cases
still pass. Not full Google Docs pagination/rulers/font controls, physical
printer/Safari or independently verified multipage layout. New dialog labels
remain English under the existing partial-translation scope. Assets
word-page-setup-150; local only, no real document/account mutation/publication.

Word clean printing (2026-12-06): user requests no top/bottom remarks.
Print hides app header/ribbon/statistics/assistant/menus/toast; named Word
@page has zero margins to suppress browser margin headers where supported,
with 20mm internal document inset. White paper/black ink in either theme,
no placeholder or screen-height minimum; print transitions disabled to avoid
capturing an intermediate dark fill. tests/word-print.cjs passes both themes
computed print geometry/visibility/color and generates PDFs. Browser print
dialog Headers and footers remains browser-controlled, not universally forced
off by JS/CSS. Assets word-print-149; local only/unpublished, no real documents
printed or modified; physical printer/Safari/multipage output unverified.

Word inherits Home language (2026-12-06): user removes Word's translation
button and requests Home's language instead. Shared page translator still
captures Word labels/placeholder but skips creating its selector; existing
vail_home_language startup and storage-event synchronization remain active.
Other pages' selectors unchanged. Removed status-bar space reserved for globe.
tests/word-home-language.cjs passes 390/1440 saved JA startup, Home-origin
language-key changes through HK/EN/JA, reload, no picker and document/title
isolation (isolated browser state; storage changes emulate Home preference).
Word flat suite still passes five widths/both themes. Asset word-home-language-148;
local only, no publication or real document/account changes. Supersedes Word
globe retention in the preceding parity note.

Word tool parity (2026-12-06): user requests Word match the other tools.
Word now uses Astra's neutral Satoshi light/dark tokens, aqua selected/send
controls, 44px native toolbar actions and a flat rounded desktop document.
Removed Word's old glass adapter/runtime loads; shared SiteLanguage still loads
the unchanged Options engine solely for its globe animation. Added sun/moon
theme action using existing vail_theme; editor IDs, save/exports/AI logic remain.
tests/word-flat.cjs passes five widths (320/390/768/900/1440) both themes for
editing/Bold/save/reload, no overflow, native controls, theme reversal, menu
Escape and mocked assistant-error recovery. Word-only shared animation cases
pass 390/1440 actual non-webdriver opening/reverse/deferred locale/keyboard/
reduced motion. npm 34 pass/4 optional skips; JS syntax passes. Desktop light
and phone dark captures reviewed; fixture text only, no real document/account
or model writes. Legacy Word glass/focus harness retains obsolete glass and
server-root assumptions, not claimed passing. Assets word-flat-147, local only;
no publication/backend edits, physical Safari/touch or full translation claim.

Shared language animation (2026-12-06): user requests same animation as Home
on all existing page globe selectors. SiteLanguage now loads/reuses unchanged
portable Home Options engine, mounts matching 44px globe/216px blur-only sheet,
and keeps no-stretch trigger. Native selects stay as handler/data and failure
fallback; visible animated rows dispatch existing change only after reverse
settles, avoiding translated neighbour anchor shifts. Escape restores focus
after hidden trigger returns. Shared CSS overrides later-loaded engine demo
geometry/ink and expands inward on Astra results. Home/Labs unchanged.
tests/site-language-animation.cjs passes actual non-webdriver expand/collapse,
deferred JA copy, menu bounds, keyboard Escape/focus and reduced-motion for ten
routes at 390/1440. Globe locale/theme suite also passes; npm 34 pass/4 optional
skips. Asset language-animation-all-146. Local only/unpublished; no account
writes, engine source changes, new standalone-demo translations or chat Settings
segment conversion. Physical Safari/touch animation remains unverified.

Language globe all existing page selectors (2026-12-06): user corrects scope
to all pages, not Home only. Labs animated trigger shares charcoal/white recipe;
shared SiteLanguage wraps native selects with same 44px circle/22px globe,
preserving native keyboard/touch language menus and existing change handlers.
Late-created Word/legal/Goals/Research/Manage selectors mount explicitly.
Browser checks pass Home/Labs 390/1440 both themes and account/search/two login/
Word/Goals/Research/Manage/Privacy/Terms 390 both themes through EN/HK/JA/EN.
Existing chat Settings language segments and untranslated standalone demos not
converted into new translation interfaces. Assets language-globe-all-145;
local only, no publication/account writes or claim of full-site translation.

Home language globe parity (2026-12-06): user supplies charcoal circle/white
globe reference and requests consistent Home language button across languages.
Home closed material now #395354 with #f5f5f5 globe in both themes/all locales;
existing 44px circle/22px globe, dropdown theme, translations and controller
motion retained. Forced colors uses system button colors. Actual menu selection
regression passes EN/HK/JA/EN on 390/1440 both themes for fill/ink/dimensions
and selected locale. CSS asset home-language-globe-144. Home only, local only,
no publication or account/profile changes.

Sidebar dark colors (2026-12-06): user reports white Load More and unreadable
username. Isolated light-OS/dark-site browser reproduces near-white fill and
near-black username. Scoped history-load-more uses site surface/ink tokens
including hover/focus; sidebar-user-name uses primary ink without depending
on Tailwind OS variants. Layout/profile data/pagination handlers unchanged.
tests/sidebar-dark-colors.cjs passes 390/1440 dark/light/dark reversal and actual
Load More expansion to 25 fixture rows; npm 34 pass/4 optional skips. Assets
sidebar-dark-colors-143; local only, no publication or real account writes.

Deferred new-chat UUID (2026-12-06): user corrects initial URL behavior:
untouched chats use chat=newchat, no UUID/document until first submitted prompt.
State/reset/active-delete now use sentinel; save skips unsent sentinel (including
unsent Canvas workspace). Real nonempty send allocates UUID and updates URL,
then saves submitted history before model wait. Boot loads existing stored IDs
but missing documents return to newchat, superseding empty UUID retention below.
Browser regression passes no UUID on reset, actual send allocation, distinct IDs,
saved reload/switch/legacy URLs and q one-time handoff; isolated model-failure
fixture, no live account/model writes. npm 34 pass/4 skips. Assets
newchat-deferred-142; local only, no publication/backend changes.

Chat UUID refresh (2026-12-06): user requests unique chat UUIDs and refresh
returning to the active conversation. Existing createId already generates
UUIDs; missing URL sync was the gap. syncChatUrl replaces current URL's chat
parameter on save/load/new/active-delete/switch while preserving other params,
hash/history state. Boot restores existing documents by their unchanged IDs,
including legacy IDs; valid v4 IDs without documents retain empty-chat identity,
not fabricated saved messages. Landing q is removed once while retaining chat
UUID. Isolated IndexedDB/mocked API browser test passes unique IDs, empty/saved
reload, switching, legacy IDs, settings/hash and one-time q handoff. npm 34 pass/
4 skips after exact asset assertions updated; assets chat-uuid-141. Local only,
no publication/backend/real account changes or live cloud persistence proof.

Reply actions tighter (2026-12-06): user requests further tightening. Assistant
action targets now 36px rather than 44px with 16px glyphs, zero gaps and -10px
ink-aligned offset; minimum row width 144px. Sources retains its wider target.
CSS asset reply-actions-tight-140; local only, handlers/data unchanged.

Reply action spacing (2026-12-06): user flags spacing after bottom-row change.
Removed extra 6px top/4px inter-button gaps; -13px target offset aligns 18px
Copy glyph with reply ink while retaining nonoverlapping 44px targets. Row
minimum 176px prevents four actions wrapping merely because reply is short;
viewport cap retained. Expanded bottom-actions browser test verifies glyph
alignment, contiguous spacing and zero extra top gap at four widths/both
themes in rendered/completed-stream paths (waits for existing lane teardown).
Pass; CSS asset reply-actions-spacing-139. Local only, no publication/data edits.

Reply commands below AI text (2026-12-06): user requests Copy/Regenerate/
feedback move down like an AI chat, replacing assistant floating action menu.
chat-glass refresh now leaves assistant buttons beneath prose in normal flow
for both full render and streaming completion; user-message menus unchanged.
Scoped CSS shows always-visible neutral 44px icon actions, left-aligned with
wrapping, accessible labels and keyboard focus; redundant inline timestamp
hidden while existing date separators remain. Existing action handlers retained.
tests/reply-actions-bottom.cjs passes 320/390/900/1440 both themes for bottom
geometry, targets and actual button dispatch in both render paths (mock handlers,
isolated fixtures/API). npm 34 pass/4 skips; scoped whitespace clean. Assets
reply-actions-bottom-138. Local only, no publication or real chat/account writes.

Memories remaining light controls (2026-12-06): user screenshot identifies
empty-state bookmark and Close in dark chat. Earlier list regression covered
populated rows only; expanded test reproduces near-white empty/locked icon
under light OS/dark site. Generated memory-state-icon and modal memories-close
now have explicit scoped .dark fills/ink, including Close hover/focus; Close
also has an accessible label. Existing layout, accent Add/input and memory
handlers/data unchanged. tests/memories-dark.cjs passes 390/1440 dark/light/dark
for populated/empty/locked lists in Settings/modal and Close rest/hover, isolated
fixtures/mocked API only. npm: 34 pass/4 optional skips; scoped whitespace clean.
CSS asset memories-controls-dark-137. Local only, no publication/backend or
real account changes.

Semantic memory decisions (2026-12-06): user explicitly rejects phrase-gated
Remember/Save detection; supersedes memory-intent-135's explicit-request-only
policy below. Model now judges personal/durable/future-useful versus temporary,
trivia, inferred, quoted, sensitive and opted-out content in the normal reply.
Suggestions use structured JSON in remember tags with exact current-message
evidence and boolean eligibility fields. Client validates schema/evidence/bounds/
duplicates, not language-specific trigger words; plain/malformed tags fail closed.
Save remains explicit; existing stored data/personality/manual controls unchanged.
Save-only recovery remains bounded to one retry and never substitutes a canned
acknowledgment for a substantive task. Assets memory-semantic-136; mocked tests
prove contract/transport, not semantic classifier accuracy or live-model adherence.
No extra classifier call on normal sends, backend edits/restarts or publication.

Memory intent guard (2026-12-06): user reports ordinary phone comparisons
becoming memory suggestions and save-only replies replacing answers. Canonical
web frontend now opts suggestions in only for direct current-turn Remember/Save
requests; accepted facts match user wording, and common credential labels are
rejected. Saved context still reaches signed-in turns; existing saved facts,
manual memory controls and personalities remain untouched. Tag-only and plain
saving-question replies retry once on the same turn with original request
controls; repeated failure reports a missing answer without inventing content.
Explicit valid memory-only requests show approval instructions plus the card,
never a false saved claim. Assets memory-intent-135. Deterministic mocked SSE
regressions cover comparison rejection, grounding, opt-out, retry bounds and
explicit approval; no live-model adherence or persistence proof. Local only,
no copied-backend changes, service restart, publication or account mutation.

Mote download (2026-12-06): fourth Home tool and /devs installation manual.
Linux x86-64 preview requires glibc >=2.39 and Python 3. Installer verifies
checksum/archive paths, refuses overwrite, does not authenticate or need sudo.
Modified source/upstream MIT license accompany binary release. Four auth tests,
248 isolated serialized CLI tests, npm 24 pass/4 optional skips and Chromium
320/390/768/1440 both themes pass. Copy, no-JS command, bounded layout and four
Home tools checked. Immediate scoped theme switching fixes contrast race.
No live account/provider tool accuracy, Windows/macOS/ARM or full design-audit
claim. Simple manual intentionally omits stock images/decorative motion.
Only task-scoped changes copied into this clean origin/main publication tree.

GitHub contract diagnosis (2026-12-06): run 47609802321 failed because two
tests unconditionally read ../okemollm, absent on hosted runners (ENOENT).
The canonical preset assertion also had an outdated Cadence expectation;
actual approved prompts say Lorne Cadance 2.5. Tests now always exercise this
checkout and optionally include the separate copy via
`AION_PERSONALITY_COPY_DIR=../okemollm npm test`; explicitly requested missing
copies still fail. Identity expectations are copy-specific, and stale-refresh
migration asserts exact prompt equality. No runtime branding or saved/custom
personality changes. Node action deprecation warning was not the test failure.

Publication request (2026-12-06): user asks git push of accumulated website
changes. Fresh origin/main matches HEAD 9b40deb; include canonical website/
regression changes, exclude local permissions, screenshots, taste scratch and
Python caches. Browser Memories theme regression passes; npm 23 pass/1 known
Cadance-versus-Cadence expectation failure/4 skips. No branding changes to hide
that baseline. Git push and live deployment are separate verification steps.

Home Lorne page links (2026-12-06): user requests /AI/ rather than chat.html.
Home tools/footer Lorne anchors now target /AI/. Direct Ask composer submit
still targets chat with its query; Labs Chat entry unchanged. Local/unpublished.

Mobile wave depth (2026-12-06): user requests shallower/smoother mobile waves
on every page. Existing wave inventory is Home greeting/tools top+bottom and
Labs21 hero. All <=600px now 10px (was 20px Home tools and 32px current greeting/
Labs); original six-cycle SVG and desktop 32px unchanged. Greeting solid join
and mobile gradient extension match 10px to avoid a flat strip. Chromium
320/390/600/1440 both routes/themes verifies all depths and no root overflow.
Asset mobile-wave-134; local only/unpublished, no runtime/backend changes.

Labs21 dark controls (2026-12-06): user identifies /AI/ pale theme/language/
Chat and adds bottom Pause. Reproduced all four white fills under .dark:
shared header rules fell back to white because only Home owned theme tokens;
Pause had fixed white pseudo fill. Labs header now owns matching theme-aware
frost/ink tokens; Pause gets charcoal/light ink in dark with accessibility
fallbacks. Shapes/blur/runtime unchanged. Chromium 390/1440 dark/light/dark
checks pass all four actual fills and dark ink. Asset labs-dark-controls-133.
Local only/unpublished; no backend, saved data or service changes.

Memories dark list fix (2026-12-06): user screenshot shows white populated
list in dark modal. Reproduced light-OS/dark-site list at near-white oklch(.985).
List used Tailwind dark utilities rather than reliable site-owned theme rules.
Scoped modal/Settings list now #292929 dark/#f8f8f8 light, row text uses site
ink; dark badges/dividers explicit. No saved-memory or handler changes.
tests/memories-dark.cjs fails before and passes after at 390/1440 with dark/
light/dark reversal under light OS, isolated fixture/mocked API. npm baseline
23 pass/1 existing Cadance/Cadence failure/4 skips. Asset memories-dark-132;
local only/unpublished, no backend/service or real account changes.

Transparent aqua tool icons (2026-12-06): user clarifies no icon background.
Canvas/globe glyphs now Aqua Splash #85ced1 on transparent icon wrappers;
grey chip hover retained. Asset tool-icons-aqua-131. Local only/unpublished.

Search globe/grey hover (2026-12-06): user restores Search globe and wants
grey rather than aqua hover highlights. Search chip now has matching globe
tile; both chips keep blue icon tiles but hover/focus fills are #ededed/light,
#383838/dark. Immediate feedback avoids inherited slow background transition.
Compact <=350px spacing prevents restored globe overlapping Send. Chromium
four widths/both themes passes actual grey hover, globe presence/Send bounds.
Asset tool-chip-grey-130; local only/unpublished, no backend changes.

Canvas chip icon/highlight (2026-12-06): user retains light-blue Canvas icon
and requests hover highlight. Bottom Canvas chip now has layout glyph on Aqua
Splash #85ced1 tile/dark teal ink; enabled chips highlight on hover/keyboard
focus, existing X removal retained. CSS asset canvas-chip-highlight-129.
Mocked isolated Chromium 320/390/900/1440 both themes passes actual icon fill,
hover fill change, shared y/Send clearance and independent Canvas disable.
npm baseline retains existing Cadance/Cadence failure. Local only/unpublished.

Composer tool chips (2026-12-06): user requests bottom Canvas [x] Search [x].
Enabled modes now show labelled removable chips in that order between Add and
Send on expanded composer row; old inside-Add icon group hidden. Each chip
disables only its own mode through existing handlers; editor/draft unchanged.
Assets tool-chips-128. Isolated Chromium 320/390/900/1440px checks pass same-y,
input/Send noncollision and real independent chip clicks/hiding. APIs mocked;
no real chats/account mutation. npm baseline 23 pass/1 existing branding fail/
4 skips. Local only, no backend edits or publication.

Quiet Canvas toggle (2026-12-06): user requests removing the top Canvas mode
enabled notification. Removed enable/disable toast and legacy HTML auto-enable
toast only; mode state, updateUI, saving and selected composer marker retained.
Assets canvas-quiet-127. Actual toggle isolated VM check passes both directions,
two UI/save calls and zero toasts. npm baseline run before edits retains existing
Cadance/Cadence failure. Local only; no publication or backend changes.

Memory row buttons (2026-12-06): screenshot requests always-visible, same-y
Regenerate/Delete. Shared Settings/modal row now has a horizontal, vertically
centred action group, 44px targets/16px glyphs and accessible labels; hover-only
opacity/vertical stack removed. Existing card appearance and handlers retained.
CSS tag memory-actions-126. Chromium isolated fixture checks pass 320/390/900/
1440px in both themes: visible non-hover actions, equal y centres, target sizes
and bounds. APIs mocked, no real memory mutation. npm baseline retains existing
Cadance/Cadence failure; local only, no backend changes or publication.

Live chat 400 (2026-12-06): actual production Friend/Discord Friend requests
exceeded backend 5% instruction budget. Compact versions now 368/371 characters,
retaining casual tone and requested-design isolation. Canonical chat fallback
and exact legacy transport mapping updated; no custom/saved profile mutation.
Backend maps exact old Saga/Lorne preset copies in memory and serves compact
presets from /api/system_prompts; live older frontend works without publication.
Only serve-only aion-training.service restarted; training/tunnel/Passport untouched.
Live browser legacy and compact requests HTTP 200; backend 18 tests pass.
Frontend 23 pass/1 pre-existing Cadance/Cadence failure/4 skips. Local HTML change
not published, no commit/push. Base identity and 5% budget remain unchanged.

Astra mobile spacing (2026-12-06): user screenshot shows language/theme/PFP
consuming the results query field. At <=768px results header now has three
in-flow tracks: brand, full-width search, then language left/theme+account right,
with 12px gaps and unchanged 44px controls. Desktop/home header, typography,
search behavior and saved data retained. CSS tag astra-mobile-space-125.
Chromium spacing regression passes four widths x three locales x both themes,
including enlarged language text, query retention, suggestions bounds/Enter and
no root overflow. Existing ten width/theme Astra desk interaction cases and
helper/contracts pass; light phone and populated dark phone captures reviewed.
Mocked APIs/isolated state only, no physical-device/Safari/live search proof.
Local only; no backend/service/GPU/Passport changes or publication.

Memory efficiency (2026-12-05): canonical web chat now sends one bounded memory
context as user-level data on every signed-in turn, with concise suggestion rules
that reach the backend (client system messages are discarded). Small profiles
retain all unique facts; >8k-character profiles rank lexical matches then recency,
include whole facts within an 8k JSON budget and disclose partial coverage.
No embedding/model call added, stored facts/personality unchanged. Shared tag
extraction ignores reasoning/code examples, caps suggestions at one/1000 chars,
and strips incomplete tags. Consent/Save reject exact normalized duplicates;
pending identical cards are suppressed, Save remains explicit and account-gated.
Assets memory-efficiency-124. Node regressions added for bounds/dedup/extraction
and real Save; existing Cadance-versus-Cadence preset failure remains untouched.
No live model recall/semantic retrieval or browser/cloud persistence verification,
backend/frontend copy sync, service/GPU/Passport access or publication performed.

Local preview restart after publication (2026-12-05): prior background server
was cancelled when the harness restarted. User requests restart; confirmed no
8771 listener, restarted loopback-only Python static preview with a 24-hour
timeout and verified Home HTTP 200. No backend/GPU restart or further publication.

Website publication request (2026-12-05): user explicitly selects all accumulated
website changes to main, not only the latest header fix or current feature branch.
Exclude .claude/settings.local.json, .playwright-mcp/, .taste-skill/ and Python
caches; ignored local browser harnesses remain local. Fresh fetch confirms
origin/main equals the local base eb1d5c9. Re-run header, shared-language, Lorne,
legal/Word and account-storage browser checks pass. npm still 19 pass/1 recorded
Cadance-versus-Cadence expectation failure/4 skips; prompts unchanged. Commit/push
and live deployment must be verified separately; no backend/GPU/Passport work.

Home header theme correction (2026-12-05): user reports top buttons do not
follow light/dark. Reproduced hard-coded white 78% fill and dark teal theme
icon in both modes from the later header-opacity CSS override. Home header now
owns theme-aware white/charcoal frost and dark/light ink, including the closed
language material and hover/opaque accessibility fallback. Existing 12px blur,
44px shapes, bright gradient and language/theme animation remain unchanged;
Labs retains its existing values. Home CSS tag home-header-theme-123. Chromium
phone/desktop regression fails before and passes after for both control fills
and ink, actual theme click, dark reload and reversal. Local only/unpublished.

Shared website languages, in progress (2026-12-05): translation scope is all
website pages, not Accounts alone. New SiteLanguage shares vail_home_language
with accepted Home/Labs menus: EN, formal Hong Kong Traditional Chinese
(stored zh-Hant, semantic zh-Hant-HK), JA. Authored copy bindings preserve native
links, whitespace, user input/document text/names/chat titles and custom prompts;
no live user-content DOM translation. Lorne bridge resolves interface copy and
sets in-memory settings.lang without saveSettings/syncProfileToCloud on language
selection. Three language segments and cross-tab updates added; existing Home/
Labs motion controller retained. Accounts partial-delete status refresh no longer
overwrites newer request status on locale change. Shared photo editor binds labels
and failures; account script order now loads dictionaries before photo editor.
Privacy/Terms body copy translated with native link destinations and exact English
restoration checked. Word has partial toolbar/status translations and a selector;
document title/content are never translated. Asset site-languages-122, local only.

Actual verification: account-page four widths/both themes; storage, profile-editor,
Security, hub integration and Accounts/Astra/login language suites three widths/
both themes pass. Lorne language suite three widths/both themes passes actual
segments, restoration, cross-tab updates, prompt/name retention, unchanged stored
settings on selection and zero mocked cloud writes. Legal/Word language suite
passes three widths: both legal bodies, original hrefs/exact English restoration,
Word content/title/status isolation/no root overflow. JS syntax checks pass for
shared runtime, legal dictionary, Lorne bridge, Word and photo editor. Phone dark
Accounts HK capture reviewed (fixture name Save, not a real account). Tests use
isolated browser state and mocked APIs; no real-account writes, service/backend/
GPU/Passport changes, staging/commit/push or publication.

Coverage is NOT complete: Astra generated/live result UI and some labels, Lorne
dynamic menus/Memories/onboarding copy, authentication recovery messages, photo
cloud-sync toast, Word AI/editor menus, Goals/Research/Manage bodies and other
public pages/demos still need authored inventory and tests. Merely adding shared
scripts to a page does not establish whole-page translation. Research/blog/user
content must remain unmodified. Legal wording has no independent linguistic or
legal review. npm remains 19 pass/1 existing Cadance-versus-Cadence preset failure/
4 skips; custom prompts untouched. Full Word legacy suite still has its recorded
ENOENT harness blocker; current language checks are not full editor regression.
Backend DB/live authenticated persistence limitations remain as recorded below.

Account origin-page return (2026-12-05): user says Back to Astra is wrong
when entering through another page's PFP. Header now says Back, with a validated
same-origin next route supplied by Home/Astra/Lorne, preserving query/hash.
Falls back to same-origin referrer then Home for direct entry; rejects external
URLs and account-page loops. Explicit route survives account-section history
and reload, so Back does not merely traverse the last account tab. Lorne still
awaits save and blocks departure on false. Mocked hub suite passes three widths
both themes for Home/Astra/Lorne return and reload/section history. Asset
account-return-120; local only, no real account writes or publication.

Local preview restored (2026-12-05): user reports 127.0.0.1 down. Curl to
8771/account.html failed with connection refused and ss confirmed no listener.
Started only loopback Python static server rooted at this web directory on
8771; same curl now returns HTTP 200. Prior process exit cause unverified.
No backend/service/GPU changes or publication. Preview runs as a background
session command with a 24-hour timeout, not a permanent service.

Google Drive-style storage layout (2026-12-05): user rejects the prior storage
appearance and requests copying Google. Reviewed an accessible Google Drive
storage screenshot (MultCloud reference); authenticated Google One storage
redirects to sign-in. Storage now uses one full-width quota summary and plain
file list, compact search/sort/refresh toolbar, document icons and aqua selected
rows. Download/Delete/Clear selection appear when selected; separate Select all
and independent row checkboxes retained. Profile header and unrelated tool cards
are omitted on storage only; Memories remains on Overview. No fake per-chat
sizes, capacity, general uploads or trash added. Native progress uses actual
server usage; very small usage can be visually subpixel. Protected documents,
JSON exports, confirmation and session guards unchanged. Storage, profile-editor,
Security and hub integration suites pass three widths/both themes; account-page
passes four widths/both themes. Populated desktop/tablet light and selected phone
dark captures reviewed; fixtures only, no real account writes. JS syntax passes;
scoped whitespace check passes (unrelated .claude/settings.local.json retains
existing whitespace). Asset account-drive-layout-119. Local/uncommitted and
unpublished; no backend/service/GPU/Passport changes.

Storage bar and explicit selection (2026-12-05): user requests usage bars and
separate Select all so one chat does not select every chat. Added native aqua
progress with server-reported used/limit and percentage; absent capacity hides
bar rather than inventing a quota. Separate Select all (filtered results when
searching) and Clear selection buttons replace header checkbox. Row checkboxes
only affect their own ID. Asset account-storage-118; local only/unpublished.

Okemo Accounts storage manager (2026-12-05): Data & storage now manages
existing cloud chats directly: search, name/recent sort, visible-row selection,
JSON downloads and confirmed permanent deletion. Reserved __vail_profile__
(profile/photo/Memories/personality) is excluded. Not general file upload or a
full Drive replacement; no trash/undo, local/downloaded copies remain, and an
open Lorne tab may save a deleted chat again. Uses existing chat API contracts.
Session/backend guards prevent continuing actions under a changed account;
confirmation snapshots IDs, duplicate confirmation is blocked, partial deletion
keeps failed selections and reports confirmed count, usage refresh failure is
explicit. Storage operations temporarily block profile edits and sign-out.
Mocked storage suite passes 3 widths/both themes; profile-editor, Security,
account-page and hub integration suites pass. Phone dark confirmation and
desktop light captures reviewed; screenshots contain isolated fixtures, not real
accounts. No real account mutations, backend/service/GPU changes or publication.
Website remains local/uncommitted. Assets account-storage-117.

Security platform labels (2026-12-05): user requests just Mac/Windows/Linux/
Android/iOS, not browser names or Device details unavailable. Session list now
shows platform-only labels; current legacy session falls back to browser UA,
with touch-enabled desktop-UA iPad detected as iOS. Other missing metadata
remains Unknown device rather than inventing an OS. Backend auth fills missing
session UA on authenticated reconnect, preserving existing metadata. Frontend
asset account-device-platform-115. Local website remains unpublished.

Device-list availability fix (2026-12-05): actual local/public /accounts/sessions
returned 404: serving process predated the added Security routes. Restarted
only aion-training.service after confirming serve_qwen.py/serve-only engine;
separate GPU process 534695 remains untouched. Local route-registration check
passes; public sessions now returns expected unauthenticated 401/Missing token
with local-site Origin, not 404. Read-only DB schema check confirms user_agent
and last_seen_at columns; serving reports accounts_ready=true/training_enabled=false.
Mocked Security suite passes three widths/both themes. No real tokens read,
accounts signed out or saved profiles edited; authenticated live list and
all-device revocation remain user-verification pending. No website publication.

Account name autosave correction (2026-12-05): user rejects Save/Cancel and
boxed input. Name now edits as one transparent, square-edge underlined field,
same 24px typography, saving on blur/Enter (Escape exits through save too).
Unchanged name skips writes; blank/failed saves retain editable draft and
visible status. No navigation or name dialog. Account-local aqua accent and
neutral dialog/input tokens remove inherited pink focus/surface styling;
no account gradients added. Asset account-name-autosave-114. Local only.

Account avatar hover (2026-12-05): user requests a camera icon on PFP hover.
Enabled avatar shows a white outlined camera over a circular dim overlay on
hover/keyboard focus; pointer-inert decoration retains the existing photo
editor click target. Reduced motion disables its fade. Local only.

Account name in-place correction (2026-12-05): user wants the displayed name
itself to turn into an input, not a separate dialog/page. Name click now swaps
the profile heading for a focused/select-all input in the same profile row,
with Save/Enter and Cancel/Escape. Failed save retains the inline draft;
background refresh cannot replace it. Removed name dialog only; photo editor,
Security and existing cloud merge/save contract unchanged. Asset
account-inline-name-113. Local only, no publication or real account writes.

Okemo Accounts direct editing & Security (2026-12-05): click the displayed
name to open its focused name editor; click the avatar to crop/upload/remove
the photo. Removed the separate username row and permanent editing form;
Personal info retains email. Sign-in copy now says Okemo Services. Security
replaces Your session (old #session remains an alias), listing authenticated
browser sessions with current-instance marker and available activity times.
Device labels are user-agent estimates, not verified physical-device identity;
older sessions may lack details. Existing local-instance logout retained;
all-device logout requires confirmation and successful server response before
clearing only the matching auth token. Outage offers device-list retry, not
fabricated sessions or a false successful all-device revocation.
Local backend adds /sessions and /logout-all, user-agent/last-seen session
columns and account-scoped revocation of sessions/pending login challenges.
No tokens exposed in session-list responses. Backend DB tests added but blocked
by test database connection; no successful backend execution/live verification
claimed. Browser Security suite passes three widths/both themes, profile-editor
suite three widths/both themes, account views/history suite four widths/both
themes, hub integration three widths/both themes and existing Chromium chat
photo regression pass. Asset account-security-112. Local only, unpublished;
no real-account mutation, database setup/migration or service restart performed.

Okemo Accounts inline profile editing (2026-12-05): user explicitly rejects
opening Lorne chat to change name/PFP. /account.html now contains display-name
Save, Edit photo and Remove photo in Personal info/Overview; no profile-editor
link to chat. Reuses normalized photo-editor.js with an optional profile/onSave
adapter, keeping chat's original local-save path. Account Save reads the latest
reserved __vail_profile__ document, merges only edited fields and PUTs through
the existing title/payload contract; preserves cloud Memories, personality and
unknown fields rather than replacing them with stale local settings. Editing
requires verified /me and a readable optional profile (404 permits a new one).
Bounded requests, session guards, cloud-first local cache update, visible failed
save/retry and photo Cancel/draft isolation retained. No username/email/password
endpoint invented. Home/Astra verified account controls and Lorne profile/account
row route to the hub; Lorne awaits save and blocks leaving when it returns false,
instead of immediately logging out. Hash views include selected aria-current and
Back/Forward support. Memories still links to its existing Lorne editor; this
change centralizes name/photo editing, not a newly duplicated Memories editor.
Account profile-editor and hub integration suites pass three widths x both themes;
account routing/history/outage/retry/logout-isolation passes four widths x both
themes. Existing Chromium chat photo-editor regression passes. Signed-in phone,
tablet/desktop and crop-dialog captures reviewed; signed-out inspector retains
hero-void warning (minimal sign-in state), not an all-green audit. Asset tags
account-editor-111/account-hub-110. npm baseline retains prior Cadance/Cadence
expectation failure (19 pass, 1 fail, 4 skips); custom prompts untouched.
Local only: no publication, real-account mutation, backend/service change or
verified live cross-device persistence for this inline-editor change.

Home custom clear X (2026-12-05): user rejects browser blue search clear icon.
Added matching 20px outlined SVG X/44px button before Search/Ask, visible only
with text; clears input, dispatches input and restores focus. Native WebKit
clear suppressed only once JS controller initializes (no-JS native retained).
EN/HK/JA accessible labels/tooltips, reset/search/restored-page state supported.
Chromium 3 widths × 3 languages passes visibility/clear/focus/Enter Search and
44px target. CSS/home-flat/language assets home-clear-108; local only.

Home wave seam (2026-12-05): user screenshot shows thin white line at solid
teal/bottom wave join. Extended tools solid pseudo fill by 1px into both wave
bands to prevent fractional-layout/antialiasing gap; wave mask/profile untouched.
Chromium overlap checks and seam captures at 390/1440/2000px in both themes;
2000px light capture reviewed with no hairline. CSS home-wave-seam-107;
local only/no publication.

Home lab teaser removed (2026-12-05): user requests removing Still making
things / Models, experiments… / Explore Labs21 / Liquid Design block in all
languages. Removed that whole hp-curated-lab section from homepage markup.
Footer Labs21/Liquid Design navigation and actual pages retained; tools/waves
unchanged. Shared translator finds no removed bindings. Local only/no publish.

Home lower-section spacing (2026-12-05): user screenshot reports odd bottom
spacing in all locales. Reproduced greeting whitespace imbalance: original
56px top padding includes 32px wave, leaving only 24px above text vs 56 below.
Home-only padding now 72/40px desktop, 64/32px phone to balance clear space.
Tools top/bottom padding equalised and tightened (80px desktop/52px phone),
heading-to-products gap 40/28px, lab/footer gaps 48/32px. Waves, first-screen
boundary, copy and locale typography retained. tests/home-bottom-spacing.cjs
fails before and passes after: four widths × three locales × both themes,
balanced greeting clear space, equal tools padding, hero join/no overflow.
Desktop/phone Chinese captures reviewed. CSS home-bottom-spacing-106; local
only/no publication.

Home English phrase size parity (2026-12-05): user requests English follow
Chinese/Japanese changing text sizes too. EN shares 44px desktop, 34px phone,
32px short viewport and 24px short landscape; existing weight, tracking, ink
and English full stops retained. Greetings/other pages unchanged. Home CSS
tag home-en-size-105; local only/no publication.

Home Japanese phrase size parity (2026-12-05): user requests Japanese changing
text match Chinese size. JA now shares HK responsive sizes: 44px desktop,
34px phone, 32px short viewport, 24px short landscape. Japanese weight/spacing/
ink, Chinese styling, English and greetings unchanged. Home CSS tag
home-ja-size-104; local only/no publication.

Home Chinese phrase slightly thicker (2026-12-05): user requests a little
more weight. HK-only rotating phrase font-weight 250->300; smaller responsive
sizes, .1em spacing, pure black and no full stops retained. Other locales and
greeting unchanged. Home CSS tag home-hk-weight-103; local only.

Home rotating phrase punctuation (2026-12-05): user requests no full stop
only for Japanese/Traditional Chinese. Translation strips terminal dot from
hp-search-title bindings (rotating words and stable accessible label) in those
two locales; English stops, greetings and supporting copy stay unchanged.
Home language asset home-phrase-no-stop-102; local only/no publication.

Home HK phrase wider spacing (2026-12-05): user asks for larger spacing again.
Increased Traditional Chinese rotating phrase tracking .04em->.1em; size,
weight and pure black retained. Home CSS tag home-hk-spacing-101; local only.

Home HK phrase spacing (2026-12-05): user requests slightly larger text spacing
after HK phrase refinement. Set only Traditional Chinese hp-search-title letter
spacing to .04em (was 0); smaller sizes/250 weight/pure black retained. Other
languages and greeting unchanged. CSS tag home-hk-spacing-100; local only.

Home Traditional Chinese rotating phrase (2026-12-05): user requests lighter,
smaller and pure black. HK-only hp-search-title weight 350->250, ink #000 in
both themes, desktop 56->44px/phone 44->34px/short 40->32px/landscape 28->24px.
English/Japanese/greeting/copy/motion unchanged. Chromium five viewports × both
themes confirms computed sizes/weight/black and no overflow; phone capture
reviewed. Home CSS tag home-hk-phrase-99. Local only, no publication.

Account management page (2026-12-05): Home signed-in PFP now links to
/account.html instead of login. New native account-page.js reads verified /me
and optional reserved cloud profile, showing photo/name, username/email and
reported cloud storage usage, with links to Lorne and existing chat/folder
management. Explicit Sign out clears only auth token and requests existing
logout endpoint; local sign-out still succeeds when API is unavailable. Server
errors/expired sessions keep credentials and offer recovery; stale/token guards
and bounded requests retained. No profile/password editing or deletion controls
invented. Neutral Satoshi, scoped light/dark account styles, no glass shell.
tests/account-page.cjs passes four widths × both themes for PFP navigation,
safe text rendering, cloud profile, outage/retry, signed-out state and isolated
logout preserving settings/photo. Mobile light/dark captures reviewed; shown
names and <b>Test</b> are isolated test data, not a real account. npm baseline
still has prior Cadance/Cadence expectation failure. Asset account-page-98;
local only/no publication, real-account mutation or backend/service changes.

Home photo-only account (2026-12-05): signed-in header now shows only 44px
circular photo, no visible name/prefix. Verified account name remains accessible
and in tooltip. Reads reserved cloud profile for edited userPic/userName, with
/me fallback; explicit null photo or failed image shows neutral account icon.
Read-only GETs, no credential/profile writes. Signed-out Sign in to Astra kept.
Assets home-account-photo-97; local only. npm baseline remains 19 pass, one
pre-existing Cadance/Cadence prompt failure, four skips; prompts untouched.

Outage cause confirmed (2026-12-05): active separate shell PID 488750 explicitly
kill -9'd serving MainPID to free GPU for tools/train_lorne_8b_swe.py (PID
488786), then plans merge/conversion/benchmarks before restart via EXIT trap.
This explains 21:51:06 SIGKILL; not established OOM. User requests uptime.
Added user-service availability.conf: serve-only description, on-failure
restart after 15s, no restart-rate lockout, default.target install support.
Do not start competing GPU server or kill the separate training job without
user decision; current GPU free ~4.8GB. Existing serve-only launcher preserved.

Account server outage diagnosis (2026-12-05): live /api/accounts/me returns
Cloudflare HTTP 502. Local preview 8771 remains HTTP 200. Tunnel service is
running but logs connection refused to 127.0.0.1:8001, with no listener there.
aion-training.service actually runs tools/serve_qwen.py; it exited SIGKILL
at 21:51:06 HKT. Cause of kill unconfirmed (kernel journal has no entries in
checked window); do not claim OOM. No restart, backend edits, account mutation
or publication performed. Earlier Home account browser checks mocked API and
did not establish live login availability. Request approval before restarting
this historically training-labelled serving service.

Home account link (2026-12-05): user requests account next to language:
Logged in as [name], or Sign in to Astra. New read-only home-account.js verifies
existing vail_auth_token with /api/accounts/me, renders username/email safely
via textContent, aborts stale requests, follows focus/storage/restored page and
language changes. No token/account/profile writes; failed verification keeps
sign-in link. Existing Astra login receives same-origin Home return. Phone
hides only prefix visually, full accessible label/title retained; names ellipsize.
Assets home-account-96; local only/no publication.

Language menu direction (2026-12-05): user reports rightward expansion clips.
Home dropdown now right-anchored at all widths (left:auto/right:0), expanding
left from globe like existing Labs menu; controller animation/blur retained.
Home CSS tag language-left-95. Local only, no publication.

Gradient-to-wave (2026-12-05): user requests gradient extend behind moved wave.
Same Home background host/live canvases extend 32px past fullscreen hero;
below-content solid paint begins after wave band, replacing flat teal strip.
No duplicated renderer, fade or first-screen wave; assets gradient-wave-94.
Local only, no publication.

Wave correction (2026-12-05): user wants wave moved down, not removed.
Greeting's original six-cycle wave restored with top:0 inside below-fold
greeting (hero ends first); solid greeting fill begins 32px below it. Fullscreen
unfaded gradient retained. Local only.

Fullscreen Home gradient (2026-12-05): user requests no bottom fade and no
wave peeking into hero. Home host explicitly requests existing worker fullField
at every width, separate unfaded static fallback (build --full-field) leaves
Labs/chat artwork unchanged. Hero host clips overscanned blur, greeting wave
removed at join; supporting tools waves retained below fold. Local only/tag 92.

Search-first correction (2026-12-05): user explicitly retains Discover and
the rotating phrases above Search. Restored visible phrase and balanced tracks
so query stays centered; icon Search/Ask and below-fold greeting retained.

Search-first Home (2026-12-05): user requests hero just Search plus adjacent
Ask, icon buttons instead of text, less first-screen clutter until scrolling.
Home header retains brand/theme/language; Labs/GitHub remain below in footer.
Shared q input has native GET Search (default Enter) and Ask /AI/chat.html
formaction, no extra model request or storage mutation. Greeting moves below
first viewport; decorative rotating phrase hidden, existing background/Pause
retained. Icons have translated accessible labels/tooltips in EN/HK/JA.
Search opacity/blur unchanged; Home-only scope, local/unpublished. Tag search-first-91.

Header opacity (2026-12-05): user requests more opacity, same as Search.
Home/Labs header pills and closed language face now use 78% white (was 28%),
88% hover for header links. Blur-only 12px, shape and content unchanged.
Assets header-opacity-90; local only, no publication.

Header blur pills (2026-12-05): user rejects disconnected bare Home controls,
requests rounded pill backgrounds with blur only, no Liquid Glass. Home/Labs
header links/theme and closed language face use 28% white/12px backdrop blur,
no border/shadow/refraction/optics; language's existing no-stretch guard retained.
44px controls, content and other title bars unchanged. Assets header-blur-pills-89;
local only, no publication.

Blur-pill follow-up verification: corrected older Labs theme selector overriding
the new blur. Chromium Home/Labs × 390/1440px × light/dark now passes 999px
corners, 12px backdrop blur, 28% white fill, no shadow, language-face blur and
no horizontal overflow. Desktop Home screenshot reviewed. No publication.

Title bars (2026-12-05): user requests header-only cleanup across website,
keeping content intact, and explicitly removes the unused Version page.
Shared nav now mounts ordinary links/native mobile details menu and theme icon,
without glass enhancement; relevant document routes bypass the legacy shell.
Home/Labs header controls lose resting frost/fills; legal theme uses sun/moon.
Word/editor/manage title controls opt out of glass, keeping application actions.
Standalone glass demos and content remain unchanged. Version HTML, footer links,
Labs translation binding and shell route removed. Assets titlebars-88; local only.
Chromium shared-titlebar regression passes seven pages × three widths × both
themes, with real-browser shell guard disabled, menu bounds/Escape/theme and
profile isolation. Legal 16-case/no-JS suite and chat tablet/sidebar suite pass.
Word legacy harness cannot run: it resolves tests/word/index.html (ENOENT);
phone Word header reviewed separately, not a full editor regression claim.
npm retains the prior Cadance/Cadence preset failure (19 pass/1 fail/4 skips).

Model picker label (2026-12-05): user requests Cadance 2.5 without Lorne in
the header trigger and Model menu row. Picker-only display helper strips the
Lorne prefix; model ID/name state, assistant branding and prompts untouched.
chat-glass asset model-picker-name-86; local only, no publication.

Tools menu selected contrast (2026-12-05): user reports unreadable selected
Search/Canvas text. Selected rows previously used pale aqua text on aqua fill
in light mode. Both now use theme-primary ink over the existing accent tint;
icons inherit the same readable ink. UI asset tools-menu-contrast-85. Menu
spacing and behavior retained; local only, no publication.

Tools menu spacing (2026-12-05): user screenshot shows adjoining Search/Canvas
selected highlights and cramped outer spacing. Add menu now has equal 8px
padding, 4px row gaps and concentric 10px row corners inside 18px menu corners.
44px row targets, existing selection colours/handlers retained. CSS asset
tools-menu-insets-84; local only, no publication.

Canvas enabled indicator (2026-12-05): user requests small enabled marker next
to Add/upload and ordinary Search-style composer expansion. Existing Canvas
indicator now shows for per-chat model mode with Canvas enabled accessible
label; Add indicator group shows for Search or Canvas. Model Canvas selection
uses existing multiline composer bottom-control layout, without opening editor.
UI/main assets canvas-indicator-83; regression checks marker, bottom-row
geometry and deselection/compact restoration. Local only, no publication.

Canvas button roles (2026-12-05): user explicitly clarifies composer Canvas
only toggles model mode; top-right Canvas opens/closes editor immediately.
Separated composer menuitemcheckbox/canvasEnabled from editor open state.
use_canvas is true for model mode or open editor; closed editor sends no draft.
Mode remains per-chat, including tool selection before any message. Assets
canvas-controls-82. Regression covers both actual button handlers and model
request transport independently of editor context. No backend/publication.

Per-chat Canvas and Memories (2026-12-05): user requests independent Canvas
for each chat, re-enabled Memories and Astra's refreshed login branded Lorne.
Canvas code/language/open state now persist on chat documents; switching/new
chat/active deletion restores isolated state and clears old preview/output.
Canvas-only drafts save too; legacy browser-wide draft key remains untouched,
not assigned to all chats. Delayed sandbox results cannot overwrite a different
chat or changed draft. Memories context now reaches every signed-in turn as
labelled user context because backend discards client system messages; saved
personality remains unchanged. Model memory suggestions require explicit Save.
Manual add/delete/clear/regenerate dispatch existing cloud profile sync; empty
cloud memory arrays restore explicitly. New AI/login.html reuses Astra CSS and
shared auth/verification/profile refresh logic, with Lorne branding and safe
same-origin return to Memories. Chat save is awaited before login navigation.
Assets chat-memories-81. Isolated Chromium Canvas persistence/reload/isolation,
six login width/theme cases, mocked verification/token/return, external-return
rejection and Memories consent/add/delete/sync-dispatch checks pass. Existing
ten-width sidebar/tablet and three-width Canvas preview suites pass; Astra
contracts pass. npm: 18 pass/1 pre-existing Cadance-versus-Cadence failure/
4 optional skips; user-edited prompts untouched. Real account/cloud persistence,
live model recall, Safari and physical devices unverified. No backend edits,
real saved-data mutation, staging/commit/push or publication. Local only.

Tablet main-chat card (2026-12-05): user screenshot at Chrome responsive
1047x1061 identifies missing framed main, not sidebar state. Legacy <=1099px
workspace CSS removed main border/radius/padding even with desktop sidebar.
Main card/12px workspace insets now apply >=768px; full-bleed main only below
768px. Canvas shortcut/full-screen 1100px behavior retained. CSS tag
tablet-chat-card-80. Eight-width both-theme card geometry passes including
1047x1061; screenshot reviewed. Sidebar/resize suite passes; local persistent
suite now asserts card edges/radius/border and includes 1047px. Local only,
no profile/backend/publication changes. Expanded ten-width both-theme suite
passes. Historical Canvas/files suite fails at its phone hidden shortcut
spacing assertion (line 53); it expects the retired visible Canvas shortcut,
so full Canvas/files regression is not claimed passing here.

Tablet desktop sidebar (2026-12-05): user explicitly requests desktop sidebar
on smaller tablets, retaining mobile drawer only on phones. Sidebar CSS/state/
boot/smart mode/settings and chat/menu close paths now share 768px breakpoint.
Desktop >=768px clears stale drawer translate class and Tailwind independent
translate; 60px rail remains centred, expandable 228px sidebar remains in flow.
Phone <768px drawer and breakpoint resize restoration retained. Canvas's
separate 1100px full-screen/preview behavior unchanged. Tags tablet-desktop-79.
Nine-width both-theme rail/drawer open-close and desktop/tablet/phone resize
regression pass. Local only; no real saved-profile/backend/publication changes.

Tablet sidebar resize correction (2026-12-05): user says rail remains misaligned
in smaller tablet mode. Actual 1440px collapsed -> 900px resize reproduces
stale body.sidebar-collapsed, -90deg drawer toolbar and hidden history; fresh
width tests missed this. Rail morph CSS now begins at 1024px, matching JS.
Sidebar state clears rail class in drawer mode; breakpoint changes close the
drawer and restore prior desktop collapse choice on return. CSS/sidebar tags
sidebar-tablet-resize-78. Resize repro passes 900/768/390 and desktop return;
nine-width both-theme suite passes. Added persistent resize regression to the
local suite. Prior unrelated Cadance/Cadence npm failure remains untouched.
Local only; no backend, profile-data or publication changes.

Collapsed sidebar alignment (2026-12-05): user reports off-axis rail controls.
Chromium reproduces Search/Open +1px, avatar -1px and Settings +3px from the
60px rail centre; Settings retained a legacy 52px button inside its 48px slot.
Corrected collapsed toolbar/profile/footer anchors and scoped Settings to a
48px border-box flex-centred target. Expanded geometry/motion unchanged.
CSS tag sidebar-rail-align-77. Six desktop width/theme geometry cases and
nine-width/both-theme open/close/reopen suite pass; regression added to local
tests/chat-sidebar-tablet.cjs. Baseline npm has 17 pass/1 unrelated failure/
4 skips because existing edited prompts say Cadance but contract expects
Cadence; left that user work untouched. No saved-profile or backend changes.

Website main publication (2026-12-04): user explicitly requests all website
changes pushed to main and sets repo-local author okemovail /
okemothebiggestmeower@gmail.com. Commit da8d876 contains 173 website paths;
local agent settings, .playwright-mcp/.taste-skill artifacts and Python cache
remain untouched/unpublished. Merge of origin/main 34027a9 conflicts with
older branding/layout; newer committed versions already preserve Lorne/Cadence
branding and user-approved layouts, reasoning modes and greeting. Kept those
versions; updated obsolete branding tests for current version tags and layout.
Chat contracts 18 pass/4 optional skips, branding 6, Lamina 21 and real mobile
swipe/three-width Canvas preview pass. Push/deployment not yet verified here.

Sidebar New chat spacing (2026-12-04): user requests smaller New chat bottom
padding and less space from header controls. New chat wrapper now 5px top/
bottom (was 12px top/0 bottom); Your Folders heading margin-top 24->5px removes
the large effective lower gap. Horizontal 12px inset, 48px button target and
5px header insets retained. CSS tag sidebar-new-chat-gap-76; local only.

Sidebar header 5px correction (2026-12-04): user specifies 5px, superseding
12px header padding above. Header now 5px all sides/58px height for 48px
controls; expanded desktop toolbar top/right anchors also 5px. Collapsed
rail-specific anchors retained. CSS tag sidebar-header-5px-75; local only.

Sidebar header equal padding (2026-12-04): user requests equal header padding
from sidebar capture. Existing header had 12px top/sides but zero bottom;
now 12px on all four sides and 72px height accommodates its 48px controls.
Toolbar stays anchored 12px top/right; collapsed rail rules unchanged. CSS
tag sidebar-header-insets-74. Local only, no publication or saved-data change.

Mobile sidebar scrolling/Canvas shortcut (2026-12-04): user requests removing
mobile Canvas button and reports swipes moving chats into folders. Actual CDP
touch swipe reproduces immediate chat drag ghost (6px shared pointer threshold).
Touch now bypasses row drag; native pan-y scrolls sidebar/rows. Mouse/pen drag
retained; touch folder moves remain through explicit row menu. Hide workspace
Canvas shortcut below existing 1100px full-screen Canvas breakpoint, both chat
and editor toolbar; Add Canvas/Open in editor and Close remain. Touch regression
fails before and passes after: real swipe scrollTop >20, no ghost, no chat folder/
pin mutations, hidden shortcut. Three-width live-preview/reply opening and npm
18 pass/4 skips pass. Assets mobile-sidebar-scroll-73; local only, unpublished,
no real saved-chat mutation or physical-device/Safari verification.

Canvas live preview (2026-12-04): user supersedes earlier no-preview direction.
Canvas now keeps editor above an automatically updating sandboxed preview, with
180ms edit debounce and unchanged-source guard to avoid restarting interactive
pages. HTML renders (including full HTML documents in txt drafts), Markdown
renders as a document, other languages show escaped source without execution.
Opaque-origin allow-scripts iframe excludes same-origin/account access; CSP
blocks connections, nested frames, forms and base URL changes. Closing unloads
preview; theme pushes do not reload. Existing Python Run/Verify controls retained,
not newly validated. User also reports broken reply Open in editor button;
exact click failure not reproduced locally. TextContent captures literal source,
explicit button class/neutral rounded shape/aria-controls added. Real rendered
reply opening, HTML interaction/isolation, live edits, theme, Markdown/text/source
and geometry pass Chromium at 390/900/1440 with Monaco CDN blocked (fallback).
Existing three-width Canvas/files regression passes; npm 18 pass/4 optional skips.
Assets tagged canvas-live-preview-72. Local only, no publication/backend edits,
real-user saved-data mutation or Safari/physical-device verification.

Astra homepage copy removal (2026-12-04): user requests removing visible
“A little direction for the internet.” tagline and “Web results. Source-backed
answers. Your next rabbit hole.” hint. Removed both paragraphs only; search,
account/theme header, tour and metadata retained. Local only, unpublished.

Astra homepage account placement (2026-12-04): user supersedes homepage
search-row placement only: theme/PFP now top-right in 76px desktop/68px phone
header (24px/20px side inset). Existing same controls move into results header
beside search and back without recreation; homepage search centred at <=680px.
Asset tag astra-home-account-top-9. Ten targeted width/theme geometry/return
identity cases, ten full Astra desk cases, profile-sync regression and Astra
contracts pass. Phone dark/desktop light captures and matching user images
reviewed. No saved-data changes, backend edits or publication; local only.

Astra PFP sync repair (2026-12-04): Astra read only /accounts/me profile_pic,
but Lorne saves edited userPic in __vail_profile__ cloud document. Search and
login now load that same document through existing cloud-storage.js, with
account-photo fallback when unavailable and explicit null photo respected.
Refresh on focus, restored history and relevant storage events; version/token
guards reject stale responses. Asset tag astra-profile-sync-8. Mocked browser
regression fails before fix and passes both pages for cloud photo, replacement
and removal; eight login CSS cases and Astra contracts pass. npm personality
18 pass/4 optional skips before changes. No real account writes, backend edits
or publication; actual cross-device/cloud-save success not verified.

Astra search-row verification (2026-12-04): profile/theme centres match hero
and results search box centres at 320/390/768/1000/1440px in both themes;
all ten mocked browser cases and Astra helper/contracts pass. Removed top
Lorne/Images links, retained Images results tab. Search assets refreshed to
astra-search-row-7. Local only, unpublished. Background full-index pipeline
reported exit 56; completion/expanded corpus coverage is NOT established.

Astra login CSS repair (2026-12-04): stylesheet loads locally, but explicit
flex layout overrode native hidden on signed-in/verification panels, showing
all steps together. Added login-scoped hidden display guard and corrected
accent selector specificity so Next/Verify/Continue retain aqua fill/dark ink.
CSS tag astra-login-css-6. tests/astra-login-css.cjs fails before hidden fix,
passes eight width/theme cases afterward including mocked verification/Back,
hidden Resend, 48px fields, icon size and no overflow. Astra contracts pass;
dark phone capture and matching user image show corrected page. Local only,
no account mutation, backend change or publication; live login.html is 404.

Astra search-row account correction (2026-12-04): user clarifies account/theme
must share search box y-axis, and removes Lorne/Images header links. One account
control group moves between hero search row and results header without recreating
controls. Mobile results grid keeps logo above search and account/theme beside
search; Images tab retained. Local only, no publication.

Astra profile header (2026-12-04): user requests PFP at far right and light/dark
beside it. Replaced signed-out Sign in pill with circular accessible account
icon linked to existing login page; authenticated photo/initial uses the same
44px target, with initial fallback if photo fails. Theme remains directly left,
navigation gap 8px. Satoshi, teal, search/auth routing and saved data retained.
Asset tag astra-profile-bar-5. Local only, no publication.

Free search/index discussion (2026-12-04): user wants free provider or own
index, mentions 5TB storage. Official Brave pricing checked: Search $5/1000,
$5 monthly credit (~1000 searches), prepaid and credit card required; not
unlimited free. Common Crawl offers free corpus access, not ready-made keyword
search; full corpus petabytes. Recommend small curated local text index first,
bounded disk budget and explicit corpus scope. 5TB may refer to protected
Passport backups: no access/write/download authorized, clarify storage target
and actual free space before any index ingestion. No signup/billing/API key,
index build or downloads performed.

Astra rate-limit handling (2026-12-04): user asks to fix frequent limits.
Backend previously mapped provider 202/403 challenges to user 429 and retried
after 2s; now reports provider-unavailable 503, skips repeat challenge requests
for >=60s and respects numeric/date Retry-After. Identical concurrent search
requests share shielded work; existing warm result cache remains first.
Frontend no longer prefetches result pages on scroll: explicit Load more only,
and busy-provider copy does not blame user. Asset tag astra-request-care-3.
25 backend tests, Astra contracts and ten width/theme mocked browser cases
pass, including zero automatic extra-page requests. Serving-only restart;
public Sun repro now 503/Retry-After 60 (1.26s, repeat .41s), NOT restored
relevant results. Official search API recommended for reliable provider access;
none configured/purchased. Local website only, no publication or training restart.

Astra briefs/compass/relevance follow-up (2026-12-04): user reports broken
site brief and unrelated results; requested removal and compass-like logo.
Removed result disclosures/summary fetches and tour dependency, leaving direct
new-tab titles. Both logos/favicon now share an outlined compass, asset tag
20261204-astra-compass-2. Ten isolated mocked width/theme browser cases and
Astra contracts pass, including no brief requests and no AI request on search
failure. Clear previous source state when a new query starts. Exact live Sun
query returned Speedtest pages; fresh upstream Bing also returned unrelated
SERPs, DDG/Mojeek blocked. Backend rejects clearly off-topic ASCII pages before
caching and tries next source; public repro now returns 429 instead of bad
sources. This is a safety fix, NOT restored reliable search relevance. Serving
service alone restarted; training untouched. Website local/unpublished.

Astra search desk (2026-12-04): user approved full local redesign. Search now
uses neutral light/dark surfaces, Satoshi, compact aqua actions and plain SVG
branding, without loading Liquid Glass or decorative stars/gradient lettering.
Web results lead; Answer/Perspectives is beside them at >=1000px and below on
smaller screens. Theme control preserves vail_theme and follows device/cross-tab
changes; other saved settings are untouched. Functional IDs, suggestions, routing,
site briefs, Images preview, follow-ups, Stop, fullscreen and tour retained.
Assets tagged 20261204-astra-desk-1. Updated obsolete frontend design contracts;
new ignored tests/astra-desk.cjs uses isolated storage and mocked APIs at
320/390/768/1000/1440px in both themes. All ten browser cases pass, including
Stop on a held request; contracts and three-width chat Canvas/files regression
pass. npm personality contracts also pass (18 pass/4 optional skips).
Start-page design inspector reports no findings; populated/narrow/dark
screens reviewed separately. Not live search-quality, physical-device, Safari
or all-page accessibility proof. No staging, commit, push or publication.

Chat gradient faster (2026-12-04): user requests faster background motion.
Chat host advances noise time at 2x; homepage/Labs remain 1x. Frame cadence,
buffer limits, Pause/reduced-motion and palette unchanged. Chat runtime tag
chat-gradient-speed-71. Local only, no publication.

Search backend fixed (2026-12-04): follow-up to live relevance failure. Backend
now focuses chat search commands into topic queries and explicitly sets Bing
English market for ASCII queries; non-ASCII regional behavior unchanged.
19 backend search/Perspectives tests pass. Serving-only restart loaded fix;
original public chat request now retrieves official docs.python.org and answers
with correct source [6]. No frontend change/publication or training-job restart;
verified repro, not a guarantee that every query returns relevant sources.

Live Search verification (2026-12-04): user asks whether Search works. Public
API GET /api/search returned HTTP 200/results; actual signed-out chat POST
with web_search=true returned HTTP 200 and six sources, proving retrieval is
injected into model context. Quality failure: request to find official Python
documentation returned unrelated results about the word Find; model correctly
noted sources did not support docs.python.org URL. Search plumbing works, but
relevance is not reliable; do not claim fully working grounded search. No fix,
backend restart, user-chat mutation or publication performed by this check.

Attachment text inset (2026-12-04): user requests Ask anything move right.
Restored attached textarea 12px horizontal padding only; document stays at
12px outer inset and one-line compact height remains. Text now starts 24px
inside shell (25px including border). CSS tag attachment-text-inset-70.
Local only; no saved-data or publication change.

Attachment compact correction (2026-12-04): user wants document further left
and less unused height for one line. Visible attachment top/side inset reduced
24->12px; attached textarea horizontal padding zero so card/text align at 13px
including border. Attached writing height follows actual copy rather than the
tool-selected 88px floor (one line 48px); Search/Canvas without file keep their
expanded floor, bottom controls unchanged. CSS/main tags attachment-compact-69.
Real upload phone/desktop verifies aligned 13px inset, 48px one-line field and
growth with four lines; npm 18 pass/4 skips and three-width tools suite pass.
Local only, no publication or saved-data change.

Attachment flow/insets (2026-12-04): user requests content shift to make room,
not awkward placeholder padding. Expanded text retains 16px Satoshi and equal
top/left insets when no attachment. Visible upload row now uses 24px top/side
insets in normal flow; attached writing area removes duplicate outer top inset,
leaving 12px card-to-text gap. File card/text share left edge, bottom controls
retain 12px insets; existing native upload/removal/draft behavior unchanged.
CSS tag attachment-flow-68. Real HTML upload at 390/1440 verifies identical
card/text left bounds and 12px gap; phone capture reviewed. Local only.

Selected-tool expanded composer (2026-12-04): user asks photo understanding
and reference larger Shift+Enter-like writing palette when tools selected.
Explained current Qwen3-4B text-only image limitation; no vision/OCR install or
model switch. Composer reuses existing multiline layout when Search/file/open
Canvas active, min 88px writing field with existing bottom controls. updateUI
refreshes geometry; deselection returns compact if text fits, preserving draft
and keyboard shortcuts. main/UI tags tools-expanded-66. Chromium phone/desktop
Search/file expansion, deselection/draft retention and desktop capture pass;
three-width Canvas/files suite passes; npm 18 pass/4 skips. Local only.

Tools unavailable cursor (2026-12-04): user screenshot shows prohibited cursor
over enabled Search. Legacy #plus-menu button CSS unconditionally sets cursor:
not-allowed; changed enabled tools to pointer with neutral hover feedback,
reserving prohibited cursor for :disabled only. CSS tag tools-pointer-65.
Three-width real menu suite passes enabled/cursor for all tools, Search toggle
on/off and Canvas/files behavior. Actual click failure not reproduced locally;
this fixes the confirmed misleading unavailable cursor. Local/unpublished.

Delete confirmation motion (2026-12-04): user requests delete animation match
rename. Shared confirmation cards now have motion-only compact-dialog-motion:
220ms .98/8px transform and 140ms scrim fade, matching naming; exit teardown
220ms with inert overlay. Appearance/danger colours and callbacks unchanged.
Reduced motion skips transitions. CSS/modals tag delete-motion-64. Chromium
both-theme duration/inert Cancel/exit teardown checks pass, no chats deleted.
Local only, no publication.

Gradient frame restored (2026-12-04): user explicitly retains original border.
Removed this task's empty-desktop bottom-padding/border/corner overrides;
original 12px inset and rounded 1px pane border restored. Full-field desktop
noise mode remains: colours continue to bottom inside the frame without fade.
CSS tag chat-gradient-frame-63. Three-width Canvas/files/Search regression
passes, desktop now asserts original bottom frame geometry. Local only.

Desktop full-pattern correction (2026-12-04): user clarifies gradient fades
toward bottom, not merely pane gap. Worker explicitly blends noise into palette
base with vertical weight; prior geometry fix did not remove this. Scheduler
now sends fullField only for desktop >=1100px chat host; worker uses weight=1
there, preserving original homepage/Labs/mobile default pixels and bounded
640px buffers/timing. Chat runtime and worker tags chat-full-field-62. Worker
regression verifies varied bottom-row colours and exact original default after
full-field request; existing fidelity/buffer tests pass. Actual live Chromium
desktop request mode/capture reviewed and resize to mobile restores original
mode. Static fallback artwork still has its original fade. Local/unpublished.

Desktop gradient bottom (2026-12-04): user requests moving empty-chat gradient
extend to very bottom. Desktop >=1100px empty chat with Canvas closed removes
workspace bottom padding and main bottom border/corners so gradient reaches
viewport edge, retaining sidebar spacing/top/side insets. Populated/Canvas-open
and mobile layouts unchanged; noise runtime unchanged. CSS tag chat-gradient-
bottom-61. Chromium 1100/1440 both themes bottom bounds equal viewport, desktop
capture reviewed; three-width Canvas/files/Search suite passes. Persistent
desktop gradient-bottom assertion added. Local only, no publication.

Chat tools enabled (2026-12-04): user requests Files/Search/Canvas enabled,
Research removed. Add menu now has three enabled actions; Search toggles existing
web_search request routing with aria-checked and active indicator. Research row
removed and outgoing deep_research forced false so old saved flags cannot
reactivate it; saved chats/settings retained. Backend train.py already fetches
web results without account JWT; corrected stale frontend comment, no backend
edit/restart. UI/chat-actions tags tools-search-60. Three-width browser suite
passes real menu Search on/off, Canvas opening and existing file picker/draft/
download tests. npm 18 pass/4 optional skips, including search transport and
retired Research regression. Live search retrieval/model grounding not tested
in this change. Local only, no publication.

Folder drag/motion (2026-12-04): user requests drag-target highlight and tiny
open/close animations. Pointer drag path now marks nearest folder-header
drag-over, clears on leaving/pin target/finish/cancel; existing native highlight
retained. Folder toggle updates live DOM instead of rebuilding history, allowing
220ms reversible grid-row reveal and chevron rotation; open/closed glyph updated.
Closed contents inert; header Enter/Space and aria-expanded supported. Inner
wrapper preserves min-height collapse; reorder target/indicator/last-row logic
adapted to wrapper. Reduced motion skips transitions. Asset tags folder-motion-
drag-59. Chromium actual intermediate open/close height and pointer highlight
checks pass. Local only; no profile/chat content or publication change.

Tiny folder icons (2026-12-04): user requests icons beside folder text and
open/closed sidebar states. Shared inline 16px outlined folderGlyph in folders.js
used for Your Folders heading, move picker names, and actual sidebar folders;
folder.isOpen selects open versus closed geometry. Chevron retained separately.
Picker current marker class scoped so name retains normal text size/alignment.
CSS/folders/history tag folder-icons-58. Chromium DOM checks pass heading,
picker and distinct open/closed paths. Local only; no saved-state/publication.

Folder GUI/shared naming (2026-12-04): user requests graphical Move to folder,
create prompt when empty, and New folder exact same styling as rename chat.
Replaced native numbered prompt with compact root dialog: folder rows/current
marker, no-folder Chats destination, Create folder mode, empty-folder name form
and teal Create and move. Existing move persistence/unpin semantics retained;
pending actions disable buttons, failure stays visible and retry reuses created
folder to avoid duplicates. Compact naming CSS/class and retired-glass removal
now shared by chat/folder dialogs (folder Rename/Create labels retained).
Focus trap excludes hidden controls. CSS/modals/folders tag folder-picker-57.
Chromium 390/1440 both themes empty-create/move/unpin/root move and New folder
400px/44px/220ms parity pass; phone capture reviewed. npm 17 pass/4 skips.
No real user-chat/profile edits or publication; local only.

Rename quick/teal (2026-12-04): user requests faster pop-up and teal Save.
Chat naming only: entrance transform reduced .92/30px -> .98/8px, duration
500 -> token dur-2 220ms; overlay fade token dur-1 140ms, reduced-motion off.
Save uses approved Aqua Splash #85ced1/dark teal #143b38, hover #9ed8da.
CSS tag rename-quick-teal-56. Chromium light/dark computed duration/fill/ink
checks pass. Folder dialogs and naming handlers unchanged; local/unpublished.

Compact rename chat (2026-12-04): user approves changing supplied oversized
rename screenshot. Chat-only naming card now <=400px/24px padding/18px corners,
20px Satoshi heading, visible 44px outlined input, right-aligned 44px neutral
Cancel and black/light Save. Removed retired glass attributes only for chat
naming; folders untouched. Added Chat title accessible input label, existing
selected title/Enter/Escape/focus trap/rename callback retained. High-specificity
dark input reset needed shell-qualified selector to retain 44px field. CSS and
modals tag rename-chat-55. Chromium phone/desktop both themes field/card bounds
and Enter callback pass; settled phone capture reviewed. npm 17 pass/4 skips.
Local only, no saved-chat edits in user profile or publication.

Canvas txt-first (2026-12-04): user clarifies AI decides file format, new
Canvas begins .txt. Explicit plaintext global/init fallback, preserving saved
draft language; txt/md/document aliases normalized for editor/download. Backend
current language now descriptive not binding; model chooses task-appropriate
format unless user specifies. Asset tags canvas-txt-first-54. Three-width Canvas
download/toggle/file tests and backend context test pass. Serving-only service
restarted for instruction change; no training/data/website publication change.

Canvas title inset correction (2026-12-04): user identifies title top gap
larger than left. 20px title line centred in 44px toolbar targets adds 12px
vertical space, absent horizontally. Added 12px title-only left padding so
text starts 24px inside toolbar on both axes (25px including pane border).
CSS tag canvas-title-inset-53. Chromium 390/900/1440 Canvas suite passes;
desktop Range/text start versus title line-box top equality asserted. Glyph
ink includes font ascender bearings; this is line-box geometry, not raster proof.
No toolbar height, button target, theme, draft or publication change.

Menu separation/Canvas type (2026-12-04): user reports history menu blending
into sidebar and mismatched Canvas text. Root history menu now opaque white
light/#303030 dark with existing shadow-float; bg-white token was also #202020
like dark sidebar, so explicit page-local fill is necessary. Canvas heading
and toggle share Satoshi 14px/500/20px line-height and normal tracking.
CSS tag menu-canvas-type-52. Chromium 390/900/1440 history geometry/layer/
both-theme distinct-fill/shadow and Canvas behavior/type parity pass. Local only.

Canvas visible-inset follow-up (2026-12-04): equal button boxes missed
inline SVG baseline offset; toolbar icon buttons now flex-centre 20px glyphs
inside 44px targets. Broad icon-button width then squeezed mobile Canvas label
into 44px, exposing left-edge overflow in user captures. Canvas toggle now
explicit width:auto with 12px internal sides; icon-only actions stay 44px.
CSS tag canvas-icon-insets-50. Chromium 390/900/1440 checks actual glyph
top/right and mobile top/left equality, contained label, toggle/draft/download/
upload behavior; all pass. Cleared-loader mobile capture reviewed. Local only.

Canvas/files and true header spacing (2026-12-04): Code renamed Canvas;
same button toggles open/close, remains reachable in mobile editor toolbar.
User clarified no language dropdown, editor tabs or live preview: removed
these; Canvas retains editing/local draft, Download and Close. Requested format
comes from chat/code-fence language, plain text default. Opening alone never
overwrites draft; model suggestions remain explicitly opened by user. Active
draft is sent as canvas_context/use_canvas, closed Canvas sends neither.
Backend no longer forces all Canvas requests to HTML. Files picker enabled,
single <=10MB text/code/PDF/DOCX/image; attachment-only Send/voice routing fixed,
file names escaped, stale reads guarded, unreadable-file notice. PDF/DOCX
extractors installed; OCR package exists but tesseract binary absent, so current
text-only Qwen cannot read image pixels or OCR locally. Image notice states limit.
Hidden mobile header wrapper caused desktop extra gap; removed footprint and
equalized outer desktop workspace/header/editor toolbar insets to 12px. Model
button constrained to actual available width; existing theme/font preserved.
Removed redundant Canvas composer indicator that overlapped placeholder.
CSS/workspace/UI tags 48; other changed scripts 46. Chromium 390/900/1440
real toggle/draft/download/picker/escaped filename and measured edge spacing
passes; nine-width both-theme sidebar passes; npm 17 pass/4 optional skips.
Backend Canvas/personality 16 pass; serving-only service restarted, training
untouched. Live attachment+Canvas request answered MARIGOLD from text file,
without HTML. Cleared-loader phone/desktop captures reviewed. Local frontend
only/unpublished; backend updated for local site's existing API integration.

Header equal insets (2026-12-04): user requests matching model/Code top
and left/right padding. Workspace header now 12px on every side, replacing
desktop 12px/20px and phone 8px/12px. Both control paddings remain matching.
CSS tag header-insets-45. Chromium 390/900/1440 computed inset and button
padding equality checks pass. Local only; no saved data/publication change.

Composer icon/text gap (2026-12-04): user requests removing uneven space
between Add and reply placeholder. Compact field inline padding now zero,
column gap 4px; mirror chrome reserve updated 120->112px for narrower gaps.
44px Add/Send targets and multiline padding retained. CSS tag composer-gap-44.
Chromium 390/1440 computed compact padding/gap checks pass. Local only.

Menu reverse animation (2026-12-04): plain Options marked settled at the
start of close, causing history-menu observer to remove it before animation.
Bridge now marks opening/closing until actual settlement; inert exit remains
painted through reverse fade/slide. Plain-controls tag menu-reverse-43.
Chromium with webdriver guard explicitly disabled verifies closing phase,
live exit animation, inert panel and teardown after finish. Three-width
history menu geometry/dismissal suite passes. Local only, no publication.

History menu layering (2026-12-04): user screenshot shows dots above menu.
Hidden retired duplicate trigger overlay; hit-test then reproduced mobile
sidebar z-popover+2 above root menu z-popover. Menu anchor now z-popover+3
to clear drawer while remaining below scrim/dialog. CSS tag history-menu-layer-42.
Chromium 390/900/1440 tests verify actual topmost menu hit at source dots,
hidden duplicate overlay, geometry and Escape. Local only, no publication.

History menu anchor follow-up (2026-12-04): screenshot shows actual dots
present but open actions clipped at viewport right. Legacy anchor/panel CSS
requires data-lgp-component, absent with plain-controls; root cluster thus
fell into normal flow and panel shrank to trigger width. Added plain scoped
fixed anchor/absolute 200px panel with neutral fill, 18px radius and 44px rows.
Existing controller viewport clamp and handlers retained. CSS tag
history-menu-anchor-41. Chromium 390/900/1440 real row click now verifies
panel width/viewport bounds/row anchor and Escape teardown, in addition to
dot geometry. Local only; no saved data or publication change.

Model highlight shape (2026-12-04): user requests squarish model-row
highlight. Scoped model-menu option radius is now 8px, overriding legacy
pill styling; checkmark, hover fill and menu layout unchanged. CSS tag
model-highlight-40. Chromium phone light/dark actual open/hover computed
radius checks pass. Local only, no publication or saved-setting change.

Chat history dots (2026-12-04): user reports misplaced three-dot controls.
Sidebar rows now reserve a 44px trailing action column beside minmax(0,1fr)
titles; explicit centred button/SVG geometry replaces utility-wrapper padding.
Existing menu/drag handlers and vertical glyph retained. CSS/history tag
chat-dots-align-39. Chromium 390/900/1440 short/long title alignment checks
pass; npm 16 pass/4 optional skips. Local only, no saved data/publication change.

Settings Mode/Language controls (2026-12-04): user requests more pleasing
buttons in Appearance. Replaced utility/accent-button styling with scoped
neutral segmented tracks, 10px selected tiles, Satoshi 13px/500, 44px targets
and no teal resting ring/shadow. Theme/language sync uses aria-pressed instead
of replacing classes; existing handlers/persistence unchanged. Keyboard outline,
reduced-motion and forced-color selection retained. CSS/theme/i18n tag
settings-segments-38. Chromium phone/desktop both-theme actual selection and
geometry tests pass; npm 16 pass/4 skips. Dark phone/light desktop captures
reviewed. Unrelated dark accent-list ink remains outside this control task.
Local only; no profile clearing or publication.

Selected chat ink (2026-12-04): removed legacy accent-contrast !important
from selected history label; existing sidebar theme-aware primary ink now wins,
so dark selected titles are readable rather than black. Highlight/layout unchanged.
CSS tag selected-chat-ink-37. Isolated Chromium light/dark selected-title tests
pass; npm 16 pass/4 optional skips. Local only; no saved-chat or publication change.

Topic-aware thinking status (2026-12-04): user rejected canned status phases;
header now uses short excerpts from actual streamed reasoning, preferring latest
complete sentence, capped at 80 characters. Not a separate model-generated
summary; no extra inference. Active text subtly pulses, stops when reasoning
closes; completion shows elapsed client-display time (not server compute time).
Pointer outline removed, keyboard focus/reduced motion retained. New chats Auto.
Suppress partial/redundant think delimiters in answer display. Asset tag
thought-status-36. Chromium six width/theme cases and npm 16 contracts pass
before final delimiter cleanup. Saved personalities/chats unchanged, local only.

Reply thinking disclosure (2026-12-04): user clarified the requested THINKING
chevron is the reply's reasoning UI, NOT an effort selector; new chats stay
Auto. Removed this session's mistaken composer dropdown/default-Off changes.
Completed and streamed reasoning now start collapsed behind native THINKING
buttons with aria-expanded/inert, adjacent rotating chevron and reversible
grid-row reveal; Satoshi/neutral ink replaces serif/left-rule treatment.
Stream updates retain an explicitly opened section. Full render still defaults
to collapsed. Rendered reasoning escapes HTML, streaming uses innerText.
CSS/thought/streaming/render tag thought-disclosure-34. Chromium phone/tablet/
desktop both-theme disclosure/keyboard/stream tests pass; phone dark capture
reviewed. npm contracts pass; no live inference, saved-chat edits or publication.

Header dark/alignment (2026-12-04): user screenshot shows pale hamburger in
dark mode and model label below its centre. Removed legacy model-picker 10px
translate; empty-chat dark hamburger now charcoal 84% fill/light ink instead
of unconditional white fill. Gradient/model text colours unchanged. CSS tag
20261204-header-dark-align-32. Chromium nine-width/both-theme sidebar suite
passes header centres, dark button colours and prior motion/rounding checks;
npm 15 pass/4 optional skips. Local only; no profile data or publication changes.

Sidebar rounding/motion (2026-12-04): user requests rounded sidebar then
reports missing animation. Expanded workspace radius now 24px, desktop rail
30px. Reproduced tablet snap: >=768px desktop width transition overrides the
phone-only transform transition; Tailwind independent translate also doubles
the offscreen distance. All <1024px drawers now use one transform channel and
360ms site easing, with reduced-motion opt-out. Desktop width morph unchanged.
CSS tag 20261204-sidebar-motion-31. Chromium nine-width/both-theme regression
passes actual opening/closing intermediate geometry, radius, hit targets and
reopen; npm 15 pass/4 optional skips. Local only, no saved-data/publication change.

Sidebar breakpoint repair (2026-12-04): reproduced model/hamburger overlap
at 900px. Drawer header suppression/promotion stopped at 767px despite JS
using <1024px; now covers tablets too. Separate workspace <=1099px rules
also forced the desktop rail fixed and showed a hamburger at 1024–1099px,
covering its Open button. Sidebar positioning/hamburger now use 1024px;
the code-editor full-screen breakpoint remains 1100px. CSS tag
20261204-sidebar-tablet-29. Isolated Chromium nine-width/both-theme real
open/close/reopen checks pass, including 767/768/1023/1024/1099/1100 boundaries;
tablet dark capture reviewed. npm served-site checks 16 pass/3 inference skips.
No real profile/chat data edits, publication or physical-device/Safari claim.

Greeting wording (2026-12-04): replaced "Cookie and Lorne time?" with
"Lemonade and Lorne time?" so both words start with L. Main asset version
refreshed; no greeting behavior or saved settings changed. Local only.

Chat prompts (2026-12-04): built-in personality choices now expose Lorne Cadence
instead of Saga, including exact legacy-preset matching in the modal and outgoing
requests. Custom saved text and intentional blanks are untouched; no storage
clearing. Identity fallback and title/thinking-label prompts use Lorne Cadence;
stale server preset responses are normalized only when matching built-ins.
Backend /api/system_prompts exposes renamed choices too. Frontend contract plus
8771 served-byte check: 16 pass, 3 live-inference skips. Local only, unpublished.

Profile photo editor (2026-12-04): user rejects inline scaling and selects an
iOS-inspired Photo editor, not a Settings/workspace redesign. New chat-only
photo-editor.js opens a root native dialog (full-screen phone/centred desktop)
with fixed circular crop, drag, pinch/slider zoom, arrow-key position, Reset,
Choose photo and explicit Save/Cancel/Escape. Drafts stay in memory; Save exports
a 512px square PNG so sidebar/Settings share the same image. Legacy crop rendering
remains for existing photos; only explicit Save resets those crop fields. Original
image/crop can reopen during this page session; after reload editing starts from
the saved square, not the original. Limits: 10MB file/40MP decoded image; positions
clamp to prevent blank edges. Dialog clicks cannot dismiss underlying Settings.
Failed local Save stays open and restores prior in-memory keys (including absent
keys); exact prior storage values are restored where storage permits. Existing
saveSettings quota fallback is checked rather than treated as success. Cloud sync
is separate after local Save, with failure notice; actual sync unverified.
Chromium/Firefox three-width both-theme tests pass draft isolation, Cancel/Save,
synthetic pinch/cancellation, preview-export pixels, matching avatars, failed-save
rollback, same-session reopening, reload baseline, Reset and edge clamping;
Chromium additionally passes browser-injected touch pinch. Both engines' sidebar,
Ultra-gradient and controls suites pass; npm 12 pass/4 optional skips. Phone light
and desktop dark captures reviewed. Asset tag chat-photo-editor-27. Local only;
no real-profile edits/data clearing, staging, publication, Safari/physical-device
or live-inference claim. Inline tests/chat-avatar-crop.mjs is now historical.

Avatar crop parity (2026-12-04): user reports sidebar PFP not matching Settings
scale. Regression reproduces responsive mask versus hardcoded 280px mapping,
plus placeholder padding retained when switching to a photo. Photo renderer now
clears placeholder classes/padding and maps preview image/offsets using actual
mask width. ResizeObserver refreshes visible preview geometry; zoom/drag saves
pfpPreviewSize alongside existing crop values for local reload when mask hidden.
No crop values reset or account/cloud contract changed; cross-device saved
preview-size sync not claimed. Profile asset tag chat-avatar-crop-26.
Chromium/Firefox phone/desktop tests compare normalized real Settings/sidebar
image bounds, zoom, position, reset/rezoom, closed-settings rerender and reload;
npm 12 pass/4 optional skips. Local only; no publication or real-profile edits.

Avatar ring follow-up (2026-12-04): user still sees grey PFP surround.
Actual DOM shows 32px avatar inside 40px container whose Tailwind bg-zinc-300/
dark:bg-zinc-600 utilities override normal stylesheet background reset. Removed
only those wrapper fill classes from live markup; image/icon and target sizes
retained. Chrome/Firefox gradient/sidebar regression now asserts transparent
avatar container; npm 12 pass/4 optional skips. Asset tag chat-avatar-ring-25.
No profile data changes or publication.

Model menu contrast (2026-12-04): user reports model trigger outline and dark
dropdown unreadable text. Dropdown now owns theme-specific primary/secondary/
tertiary ink instead of inheriting empty header's dark teal. Model option,
effort heading/output and scale labels retain readable ink over blurred fill.
Trigger has no resting/pointer outline, border or fill; keyboard-modality
focus-visible retains 2px currentColor outline. CSS tag chat-model-contrast-24.
Chromium/Firefox sidebar/menu tests pass exact dark option/effort/output ink
and pointer outline absence; Chromium Ultra gradient regression still passes.
Local only; no publication or saved-data changes.

Ultra gradient correction (2026-12-04): user clarifies purple applies ONLY
to the gradient, not session surfaces; supersedes solid-purple note below.
Removed previous Ultra session tokens, neutralised retired main-only overrides
and hue-rotated chat's existing empty field 100deg, keeping live noise, Pause
and static fallback; populated chats remain neutral. Shared renderer unchanged.
Removed sidebar search/collapse and profile resting fills plus avatar wrapper
fill/border/shadow; actual avatar image and keyboard control focus retained.
CSS/empty tags chat-ultra-gradient-23. Chromium/Firefox both-theme phone/desktop
tests pass gradient-only filter, unchanged session colours, transparent controls,
effort reversal and personality retention; final desktop capture reviewed.
Local only; no publication or saved-data clearing.

Ultra purple session (2026-12-04): user requests the entire chat background
purple rather than teal when Ultra thinking is selected. Chat-only Ultra
tokens now give body, sidebar and conversation the same solid lavender (light)
or deep purple (dark), with readable themed controls and text. Hide the teal
empty field and retired Ultra sky; suspend its worker motion and hide Pause
while Ultra is active. Lower efforts restore existing empty teal/populated
neutral styles without changing shared Home renderer or site accent. CSS/empty
module tags chat-ultra-purple-22. Chromium/Firefox phone/desktop both-theme
tests pass actual slider selection, empty/populated canvas colours, reversal
and personality retention; npm 12 pass/3 optional skips. Matching captures
reviewed; no live inference, publication or browser-data clearing.

Sidebar/menu repairs (2026-12-04): user reports clipped Settings shortcuts,
broken sidebar opening (collapse fine), centred message actions and transparent
thinking-effort menu; requests left alignment and backdrop blur. Settings now
explicit absolute 232px upward sheet, bounded height and 20px icons; message
actions justify flex-start. Model menu overrides legacy transparent selector
with themed 84% fill/12px backdrop blur, opaque accessibility/unsupported
fallbacks and readable effort output. Desktop expanded min-width 228px was
clamping opening width immediately; both animated endpoints now min-width 60px,
collapse timing unchanged. Mobile workspace selector also overrode drawer width;
drawer now 300px/viewport bounded and full-content 100% instead of legacy 366px.
Chrome/Firefox regression passes actual Settings bounds, matching drawer/content
widths, opening intermediate widths, message alignment and model surface/slider.
Chromium controls and npm 12 pass/2 skips pass before final mobile width edits;
final targeted suites pass afterward. Final phone captures reviewed; CSS tag
chat-sidebar-menus-21. Declared Firefox blur verified, not raster parity.
No data clearing, publication or unrelated rollback.

Chat Add menu refinement (2026-12-04): user requests Claude-inspired tools
menu without composer overlap. Replaced legacy square tiles with four compact
44px icon/label rows, readable Soon status, neutral themed 18px surface and
Satoshi; all existing IDs/translations and disabled tools retained. Placement
uses the entire composer dock including consent notices: below empty invitation,
above populated dock, 12px gap, viewport height limit and horizontal clamping.
ResizeObserver follows multiline/notice changes; viewport/workspace events
reposition and teardown removes listeners. Escape dismisses even with focus
returned to typing. CSS/bridge tag chat-add-menu-20. Chromium/Firefox four-width
both-theme empty/populated/multiline/dock-clearance/disabled/Escape/personality
tests pass; Chromium controls and npm 12 pass/2 optional skips pass. Final phone
dark/desktop light captures reviewed and user supplied matching screenshots.
Local only, no publication. Existing response/consent overlap in desktop sample
is separate from Add placement; no broader message-layout fix claimed.

More menu subtle blur (2026-12-04): user requests a bit blurred. More alone
uses 12px backdrop blur and 84% themed fill; text and 12px row highlights
remain crisp. Unsupported CSS retains opaque surface; reduced transparency,
more contrast and forced colors remove blur. CSS tag chat-menu-blur-19.
Local only; no shared glass engine or publication.

More highlight radius (2026-12-04): user screenshot shows pill highlight
inside 18px menu. Removed legacy 999px row radius; rows now 12px, matching
18px menu minus 6px inset. CSS tag chat-menu-highlight-18; local only.

More menu surface/position fix (2026-12-04): screenshot exposes legacy
high-specificity transparent menu rule and missing top offset after replacing
glass controller. Actual #chat-more-glass #chat-title-menu now opaque themed
surface/18px border radius and consumes existing header-height+8px offset.
Chromium/Firefox phone/desktop both-theme tests verify nontransparent fill,
menu below trigger and viewport bounds. CSS tag chat-more-surface-17; local only.

Code foreground movement (2026-12-04): user reports Code items scale instead
of moving. Removed whole-main scaleX FLIP; header buttons, greeting, composer
and message surfaces now translate from prior centres into split layout with
no scale, editor retains slide/fade. Workspace tag chat-code-motion-16.
Chromium/Firefox desktop targeted animation keyframes assert real translate
and no foreground scale, open/close pass. Local only; no publication.

Chat two-line reverted (2026-12-04): user rejects latest two-line change.
Restored rows=1, prior field/shell heights and one-line expansion threshold.
Narrower 70% width, empty centring and send animation retained. CSS/main
cache versions refreshed; no unrelated rollback or publication.

Chat two-line composer (2026-12-04): user requests two lines after narrowing.
Textarea rows=2, baseline field 72px/shell 88px; measurement honours configured
baseline so two lines remain resting layout and longer copy expands. 70% width
and empty centring retained. CSS tag chat-two-lines-14/main versioned.
Chromium/Firefox phone/desktop baseline/third-line/clear reversal checks pass;
npm 12 pass/2 optional skips. Local only; no publication or saved-state change.

Chat composer narrower (2026-12-04): user selects narrower, not shorter.
Composer uses centred 70% chat-pane width at >=768px in empty/populated states;
phones retain existing side insets. Height, send and centre/bottom motion retained.
CSS tag chat-composer-width-13; local only, no publication.

Chat centred composer/send motion (2026-12-04): user requests middle composer
when nothing is talking, interpreted as empty conversation, and iMessage-like
send. Empty dock now centres in main with greeting above; first message uses
360ms dock FLIP to bottom, empty reset returns to middle. Pause stays bottom-right.
Send ghost now crisp composer-sized origin to bubble in 420ms with 2px settle,
no old blur/large squash; rerender cleanup observes target removal and reduced
motion cancels active ghost/dock. This is inspired motion, not native iOS parity.
CSS/empty/send tag chat-centered-send-12. Chromium/Firefox four-width targeted
centres/greeting separation/dock animation/bubble cleanup/retention checks pass;
Chromium controls/empty-motion and npm 12 pass/2 skips pass. Local only; no
live inference, physical-device, publication or saved-state change.

Chat pointer composer outline removed (2026-12-04): user requests no outline
when clicking bottom chat box. Textareas match focus-visible on pointer focus;
plain-controls now tracks pointer/Tab modality in memory and outer composer
outline applies only in keyboard modality. Typing after click stays outline-free;
Tab indicator and Send/Add focus retained. CSS/bridge tag chat-input-focus-11.
Chromium/Firefox both-theme pointer/type/Tab/pointer-reversal checks pass.
No saved-state change or publication.

Chat homepage-style Pause (2026-12-04): user requests Pause like home screen.
Replaced text rectangle with matching 14px play/pause glyph, 32px frosted
circle inside 44px target, 12px right edge/safe-area clearance above composer.
Existing height tracking and memory-only Pause retained; accessible action
label/title updates without replacing SVGs. CSS/module tag chat-pause-10.
Chromium/Firefox empty-motion suites pass including icon reversal/44px target,
actual Pause/resume, field layers, menu reversal and reduced motion. Local only.

Chat greeting layer fix (2026-12-04): user reports flashing greeting after
empty gradient. Regression finds field z-index:auto while content z-index:0:
alternating noise canvases' z-index:1 can escape their host above greeting.
Field now z-index:0/isolation:isolate; chat-container z-index:1 contains
foreground above both buffers. Renderer/motion/text unchanged; CSS tag
chat-greeting-layer-9. Layer assertion fails before fix; Chromium/Firefox live
empty-motion suites pass after with contained field, menus/Pause/retention.
User-browser visual confirmation pending; local only, no publication.

Chat menu/empty motion (2026-12-04): user clarifies More needs nicer animation
and requests existing moving gradient when conversation is empty. Plain Options
now uses subtle 200ms enter/140ms exit fade/slide/scale, painted-state reversal,
inert closing and immediate reduced-motion/webdriver settlement; no glass engine.
Chat-only empty-chat.js reuses unchanged Home noise renderer/worker and teal
artwork, stopping when messages exist, hidden/offscreen, code-only or constrained;
memory-only Pause/resume and static reduced-motion/Save-Data/failure fallbacks.
Empty header/greeting use dark teal over bright field in both themes; neutral
conversation/editor retained. Pause tracks composer height to avoid multiline
overlap. CSS/plain-controls/new module/Home renderer load tag chat-motion-8.
Chromium/Firefox targeted motion suite passes live bounded frames, menu enter/
exit/reversal, Pause/resume, populated removal, reduced motion and personality.
Both-engine control suites, Chromium flat-chat/coding suites and npm 12 pass/
2 optional skips pass. Phone dark capture reviewed; no physical-device/live
inference/performance/publication claim, saved preferences or git staging change.

Chat teal accents (2026-12-04): user clarifies pink-to-teal scope is chat and
its settings, not the website. Default accent and Velvet Petal preset replaced
with #85ced1 Aqua Splash; updateAccent maps only retired #c96478/#d97790
selections (case-insensitive) to teal using existing settings persistence.
Other custom colours/auto preset and personality prompts retained. Chat head
fallbacks now teal/neutral, chat-only shared accent fallbacks teal; female
identity badge uses teal/dark ink. Global site tokens and other pages untouched.
CSS/state/theme cache tag chat-teal-7. npm 12 pass/2 optional skips; Chromium
flat-chat functional and control suites pass. Chromium/Firefox targeted checks
pass fresh/saved-rose/reload/settings preset and custom blue/personality retention.
No artwork replacement, backend change, staging or publication.

Chat greeting enlarged (2026-12-04): user requests larger Hi Guest text.
Workspace greeting now clamp(36px, 4vw, 48px), previously 28px; existing
Satoshi 350, theme ink, copy and layout retained. Chat CSS tag chat-greeting-6.
Local only; no publication or saved-state change.

Chat update popup removed (2026-12-04): user explicitly requests removing the
update screen. Removed chat's changelog modal markup, changelog.js script load
and main.js startup check; versioned main.js URL. Sign-in/onboarding unchanged,
historical changelog module and other pages' updatenotes integrations retained.
No saved-state clearing, backend changes or publication.

Chat control refinement (2026-12-04): user reports header/composer look sloppy.
Kept existing layout, Satoshi, neutral themes and aqua Send. Removed legacy
New/More shared grey face and divider, made utility icons consistent 20px/1.6
stroke with 44px targets, added code glyph to Code, and removed Add's separate
filled circle/composer divider. Keyboard input focus now marks the outer shell,
not an inner textarea box; native keyboard indication remains visible. User
captures exposed 320px model/New overlap: narrow header has flexible model width
and icon-only Code (accessible name retained), all actions remain reachable.
Four-width both-theme Chrome/Firefox control tests pass real hit targets, center
alignment, no overlap/inner outline, menus, multiline reversal, editor and
personality retention. Six-width coding suites pass both engines before final
focus/narrow fix and Chromium afterward; flat-chat mocked functional suite and
npm tests pass afterward (12 pass/2 skips). Matching user screenshots reviewed.
Full inspector still 5 FAIL/2 WARN on legacy onboarding/update surfaces, title
and coverage; not an all-green audit. Latest screenshots show old auth artwork
and stale release copy, not a confirmed new request to restyle those surfaces.
No account/auth flow, release content, backend, publication or git-index change.
Asset tag chat-controls-5; baseline /tmp/opencode/chat-controls-polish/.

Chat coding desk (2026-12-04): user clarified coding rather than a writing
document, requested nicer animation, chat on every initial visit, and removal
of Lorne/Workspace bar and Chat/Document selectors. workspace.js now wraps the
existing chat and canvas with no extra header; Code and code-reply Open in editor
explicitly open the editor. All three legacy streaming/completion auto-open
paths are guarded; generated replies cannot silently overwrite an open draft.
Desktop chat/editor use the existing framed sheets; <1100px editor fills screen
and Close returns to chat. Reversible chat FLIP/panel slide-fade is guarded for
webdriver/reduced motion; root New/More placement updates after motion finishes.
Fixed reproduced editor-toolbar overlap and mobile header pointer-events leak;
code reply action is readable rather than clipped to an icon's width.
Existing Monaco loads on demand, chooses actual language, saves edits locally;
textarea fallback remains functional if CDN fails. One separate browser-local
lorne_code_draft_v1; old lorne_workspace_document_v1 untouched. HTML-only explicit
preview uses sandbox allow-scripts without same-origin/account storage access;
other languages edit/download only, no pretend execution backend or terminal.
Chrome/Firefox six-width both-theme suite passes default/reload, explicit reply
opening, fallback save/download, sandbox HTML, language restrictions, motion and
reduced motion, personality/old-draft retention. Real Chromium Monaco JavaScript
load/edit/save separately verified. Previous Chromium flat-chat mocked send/
settings/actions suite and npm personality 12 pass/2 optional skips. User matching
captures reviewed; sample code is isolated test data. Inspector still has legacy
onboarding/update-dialog typography/coverage findings, not an all-green audit.
No Safari/physical-device/live inference claim, staging/commit/push/publication.
Local asset tag chat-code-4; baseline /tmp/opencode/chat-code/.

Lorne chat/document workspace (2026-12-04): user requests ground-up workspace,
then selects editable document beside chat while keeping chat primary. Added
chat-only workspace.js and framed-sheet layout (draw seed 2091505307), retaining
Satoshi/neutral themes/aqua Send and existing chat machinery. Desktop chat and
document share aligned panes; <1100px switches Chat/Document views instead of
squeezing both. Plain-text title/draft saves under lorne_workspace_document_v1,
one browser-local draft (not per-chat/account or cloud synced). Add latest reply
appends explicitly with completed think blocks stripped; Ask Lorne stages the
document in the native composer without sending or replacing typed copy;
Download exports .txt. No automatic model editing, rich-text or backend change.
Six-width both-theme Chrome/Firefox workspace suite passes save/reload, explicit
context staging, append/download, pane alignment and personality retention.
Chromium previous flat-chat suite passes mocked sending/settings/feedback and
multiline reversal; npm test 12 pass/2 optional skips. Found/fixed global aside
mobile positioning leaking onto document and hidden-pane layout overlap.
Desktop/mobile final captures and user-supplied matching screenshots reviewed;
test Release notes content is isolated test data, not the user's browser draft.
Legacy onboarding/sidebar typography remains, no all-green design audit or
physical-device/Safari/live inference claim. Staged diff unchanged; no staging,
commit/push/publication. CSS/runtime tag chat-workspace-3; local 8771 only.

Chat flat controls/tablet centering (2026-12-04): user selected matching
Home/Labs21, then explicitly removed Liquid Glass and reported right alignment.
Chat now has Satoshi, neutral white/black canvas, Ask anything / 有甚麼想問的？
and 44px aqua rounded-square Send. No decorative hero field. Removed chat's
Liquid Design CSS/runtime/adapter loads; chat-only plain-controls.js preserves
existing dynamic Options callers with ordinary menus, keyboard/Escape/outside
dismissal and viewport clamping, without material wrappers or stretch physics.
Reproduced hidden tablet sidebar still reserving 292px at 768/966px; drawer CSS
and sidebar/chat-control state now consistently use <1024px, matching boot and
chat-management. Five-width both-theme Chrome/Firefox targeted checks pass zero
materials, centered mobile/tablet composer, multiline reversal, draft/personality
retention and mocked send/settings/message feedback. npm test: 12 pass, two
optional skips; served personality check also passed before final drawer edits.
Staged diff unchanged. Account onboarding retains legacy styling; its inspector
findings are not an all-green workspace audit. No live inference, Stop-specific
verification, physical-device/Safari or publication claim. Local preview:
http://127.0.0.1:8771/AI/chat.html . Asset tag chat-flat-2; local only.

Language selection animation anchor (2026-12-04): user reports intermittent
broken animation mostly after changing language. Live mobile Labs selection
reproduces Japanese header copy moving the globe anchor ~28px during collapse,
while Options uses its captured original return path. Shared translator now
queues selected copy until controller data-morph-phase=settled and expanded=false;
MutationObserver follows actual settlement rather than a guessed timer. Latest
selection/storage retained, no controller refresh or library change. Both-page
script tag language-selection-motion-24. Repeated five-selection desktop/phone
Home/Labs anchor/settled-globe/locale suite fails before and passes Chrome/Firefox;
Chromium four-width both-theme Home/Labs language suites pass. User browser
confirmation pending; local only, no publication.

Home theme icon transition (2026-12-04): user reports button itself still
does not transition smoothly. Prior flash guard disables descendant CSS
transitions while the root snapshot crossfades, flattening icon motion into
the page fade. Added a 22px hp-theme-icon wrapper named only during theme
capture, with independent short outgoing/incoming rotate/scale/opacity motion;
44px frosted button face remains in root capture and does not rotate. No
permanent backdrop-root name, Labs/header-order or palette change. CSS tag
home-theme-icon-23. Chromium targeted test asserts actual independent icon
animation; Chrome/Firefox reversal/geometry/input/reduced-motion tests pass,
and Chromium theme-flash/Home blur pixel regressions pass. User-browser
appearance confirmation pending; local only, no publication.

Home theme flash follow-up (2026-12-04): user reports flash and supplies
transition captures. Regression finds eight independent colour transitions
running during native theme capture; prior animation-presence checks missed
this race. Scoped data-home-theme-transition disables host/descendant/pseudo
CSS transitions only while the root snapshot owns the fade, capturing final
theme colours instead of competing fades. Normal interactions and unsupported
browser icon fade remain unchanged. CSS tag home-theme-flash-22. Chromium
desktop/phone both-direction regression now has no colour-transition race and
matching snapshot/settled search pixels; Chrome/Firefox smooth/reversal/input/
reduced-motion tests pass, as do Chromium Home/Labs field and Home blur pixels.
Local only, no publication; user's actual browser confirmation still pending.

Home seamless theme switch (2026-12-04): user reports light/dark does not
transform seamlessly. Reproduced instant display-swapped icons and no page
animation. Home now uses a short native root crossfade with opaque outgoing
snapshot, plus opacity-switched sun/moon in the same 44px control; unsupported
browsers retain icon fading. Background Pause no longer disables that icon
fade. Rapid clicks use desired theme rather than a pending captured DOM state;
stale transition cleanup cannot remove the current transition marker. Reduced
motion/forced colors/webdriver skip page animation; preference changes cancel
it. CSS/runtime tag home-theme-smooth-21. Chrome/Firefox targeted desktop/phone
tests pass actual fade, endpoints, geometry, reversal, input and reduced motion;
Chromium Home languages/navigation/midpoint gradient regressions pass. Labs21
unchanged; local only, no publication or physical-device/Safari claim.

Home control order (2026-12-04): user requests theme, language, Labs21,
GitHub left-to-right in Home header. Moved native markup/Tab order, kept Labs
header untouched. Mobile Labs hide now targets href rather than first child;
language panel left-aligned desktop/right-aligned phone to fit viewport.
CSS tag home-control-order-20. Local only, no publication.

Labs21 composer selected outline (2026-12-04): user requests removing selected
outlines after composer changes. Removed textarea focus outline/shadow and
focus-within border recolour; original neutral resting border stays. Send/link
keyboard focus retained; forced-colors border override retained. CSS tag
labs-input-focus-19. Local only, no publication.

Labs21 input padding/model label (2026-12-04): user reports pull-tab resize
handle and requests larger Ask anything padding and Cadence label. Native
textarea resize:none removes handle; border-box 48px writing row with 10px/8px
padding (was unpadded 36px). Cadence 2.5 label 13→16px, same weight. Native
multiline editing/scroll and GET retained; no new expansion control.
CSS tag labs-input-padding-18. Local only, no publication.

Labs21 centered invitation (2026-12-04): user asks heading/composer nearer
center with less space. Both now share centered 70% desktop / full phone frame;
heading centered, obsolete split intro grid removed, vertical gap 24px instead
of 48/32/28. Hero height/background/header, compact composer and native GET
unchanged. CSS tag labs-centered-17. Local only, no publication.

Labs21 squarish send (2026-12-04): user requests squarish send button.
Only .lab-send changes circular radius to 12px rounded square; 44px target,
aqua fill/arrow and theme/language circles unchanged. CSS tag labs-send-square-16.
Local only, no publication.

Labs21 composer width (2026-12-04): user requests roughly 70% width.
Conversation wrapper now 70% of hero content frame at >=768px, retains left
heading alignment; phones remain 100% for usable typing. Height/blur/input/GET
unchanged. CSS tag labs-composer-width-15. Local only, no upload/publication.

Labs21 compact composer/upload discussion (2026-12-04): user asks shorter
box and clarifies uploading files to model. Reduced writing field 58→36px,
padding 16→12px and gap 12→8px; retained 44px send, resize, blur and native GET.
CSS tag labs-composer-compact-14. Existing chat processUploadFile supports
single <=10MB attachments and sends attachment data_url/text_content; picker
action is currently disabled Coming soon. Backend processing/file-type support
not verified; no upload UI or file handoff added yet, no chat edits/publication.

Labs21 inviting blurred composer (2026-12-04): user requests blur, consistent
icon radius, Ask anything invitation. Placeholder now Ask anything / 有甚麼想問的？ /
何でも聞いてください. Plain rounded writing-box layout retained with 12px backdrop
blur, 78% white / 88% charcoal fill; opaque unsupported/accessibility fallbacks.
Send/theme/language keep circular 44px controls with consistent 1.6px rounded
SVG strokes. CSS/translation tag labs-composer-blur-13. Local only, no publication.

Labs21 reference writing box (2026-12-04): user requests Japanese 紹介Lorne.,
removes hero introduction and Continue in Lorne chat, and supplies plain rounded
composer reference. Removed both paragraphs in all locales. Native two-row q
textarea above compact Cadence 2.5/send row; 18px outlined plain white/charcoal
box, no composer blur, 44px aqua arrow submit. Reference Opus/attachment/voice
not copied as fake functionality. Existing native GET/Enter/Shift+Enter remain.
Japanese heading prefix 紹介 (no colon). CSS/translation tag labs-composer-12.
Local only, no chat redesign or publication.

Language menu dark ink fix (2026-12-04): user screenshot shows dark text on
charcoal menu. Reproduced on Home: menu inherits global --text-primary dark
ink despite dark control fill; Labs21 already uses correct local ink. Home
menu now uses --hp-control-ink like other frosted controls, including inherited
checkmarks. CSS tag language-dark-ink-11 on both pages. Local only.

Labs21 three languages + globe (2026-12-04): user expands translation scope
to Labs21 and requests globe or translate mark. Both Home/Labs use 22px globe
in existing 44px blurred/no-stretch Options control; shared vail_home_language
persists English/HK Traditional Chinese/Japanese, without chat profile changes.
src/labs21-language.js binds landing/notes/spec/footer copy and accessibility
labels; shared translator handles language state. Native q GET retained; dynamic
English notes cannot overwrite selected translations. Labs21 uses system CJK
fallbacks (existing HK subset lacks new copy), no downloaded fonts/native review.
Added Labs language snapshot pairing; 192px menu at <=350px avoids Japanese
header-label overflow. Render review caught mixed English intro children and
stale zero-opacity settled globe; intro binding and settled face rule fixed.
Both-engine four-width/both-theme language suites pass reload/menu/input/GET/
English restoration and actual face opacity. Home suites both engines pass;
Chromium existing Labs functional, transition, midpoint pixels and Home blur
pixels pass. Old Labs functional test now expects saved Chinese rather than
English. Asset tags labs-languages-10. Local only; no publication, chat changes,
whole-page performance, physical device or independently reviewed translation.

Homepage lighter Japanese follow-up (2026-12-04): user requests lighter again.
JA greeting and rotating phrases now weight 200 (previous 250/300); all other
locales/menu/geometry unchanged. CSS tag home-japanese-light-9. System Japanese
font face availability still limits rendered weight; no downloaded font or
independent raster-thinning claim. Local only, no publication.

Homepage thinner Japanese text (2026-12-04): user explicitly selects homepage
Japanese greeting/search phrases, not menu labels. JA greeting weight 300→250,
rotating phrases 350→300; sizes/copy/menu/English/HK unchanged. CSS tag
home-japanese-thin-8. Japanese system font's available faces determine actual
glyph weight; computed weights alone are not proof of a lighter CJK raster.
Local only, no publication.

Homepage constant language typography (2026-12-04): user reports changing
font weight. Live morph clone .lgc-exit inherits body Satoshi/400/synthetic
weights while actual trigger is Satoshi/HK/550/no synthesis. Scoped clone font
now matches real 16px/550/family/no-synthesis exactly; menu stays 17px/500 and
other page typography untouched. Live clone comparison fails before fix;
tests/home-language-weight.mjs covers opening/closing and three locales/both
themes. CSS tag home-language-weight-7. Local only, no publication.

Homepage visible language blur (2026-12-04): user reports absent blur after
transparent-control fix. Prior solid material hid backdrop; now neutral 78%
fill retains a visible face while exposing 12px blur. Removed trigger's second
background/backdrop filter (including interaction fills); shared material owns
the frost. No optics/stretch/controller changes. Opaque accessibility fallbacks
also set clear-fill token. Chromium actual stripe pixels verify closed/open in
both themes: sharp variation ~26–28, blurred 0–.134; previous opaque/duplicate
layers fail fixture visibility. Firefox raster blur remains unverified.
CSS tag home-language-visible-blur-6. Local only, no publication.

Homepage language transparent control fix (2026-12-04): user clarifies the
language control is transparent. Reproduced closed material rgba(0,0,0,0),
while open menu has neutral fill. Library clear-Options !important rule overrides
normal background; homepage-only --lgp-clear-fill now uses --hp-control-fill.
Keeps blur/choreography/no-stretch/no-optics; no shared library changes.
Regression asserts exact neutral closed fill initially and after each selection
in both themes, and fails before fix. CSS tag home-language-fill-5. Local only.

Homepage language return snapshot + Japanese greeting (2026-12-04): user
reports button gone during return animation and asks boku wa okemo desu.
Japanese greeting now 僕はOkemoです. Language transition identity now names
whole .hp-language-menu, not just trigger: controller paints separate sibling
material, which root hero mask otherwise removes during navigation. Regression
fails on old trigger-only capture, passes on complete control capture and settled
visibility; Chromium three-width/both-theme history suite passes. Both-engine
four-width language suites pass new greeting/reload/selection/keyboard. Tags
home-language-return-4 for translator/transition scripts. Local only, no publication;
settled disappearance was not reproduced locally, only missing capture layer.

Homepage language no stretching (2026-12-04): user explicitly removes stretch.
Language menu capture-phase pointerdown stops shared controller hold/pull gesture
without preventing native clicks; click/keyboard opening/closing motion and blur
remain. Language script tag home-language-no-stretch-3. Local only, no publication.

Homepage language blur-only menu (2026-12-04): user requests no Liquid Glass
appearance, only blur while retaining fancy animation. Keeps shared Options
controller choreography/keyboard, scoped neutral 12px blur/fill removes refraction,
adaptation, saturate/brightness boost, rim/outline, lens layer, touch glow and
colour spill. Accessibility preferences restore opaque/system material. CSS tag
home-language-blur-2. Chromium/Firefox four-width/both-theme language suites pass
including blur-only computed filter and absent rim/lens, selection/reload/input/
profile/keyboard/Escape/no-JS. Local only; no publication or pixel-blur parity claim.

Homepage Japanese + Liquid Glass language menu (2026-12-04): user requests
Japanese and actual Liquid Glass dropdown for Traditional Chinese/English/Japanese.
Homepage loads unchanged portable Liquid Design CSS/JS; only language Options
component is enhanced, no site adapter or other-page redesign. 44px trigger shows
EN/繁/日; three native-language menuitemradio rows mark selected choice. Shared
controller owns opening/reverse/keyboard/Escape/hold gestures; scoped geometry
removes library demo padding/min-height and right-aligns 216px menu within phone.
src/home-language.js adds full Japanese copy/50 phrases/metadata/control labels,
saved ja startup, cross-tab and blocked-storage in-memory fallback. English fresh
default and HK saved locale/font stay intact; Japanese uses system JP fallbacks,
not a downloaded or independently native-reviewed font/copy. No model/profile
language change. Existing input retained; trigger label updated inside engine
wrapper. Theme updates refresh only menu material. CSS/language tag home-japanese-1.
Chromium/Firefox four-width/both-theme actual material/menu bounds, three-language
switch/reload/English restore/input/profile/keyboard/Escape/no-JS tests pass.
Updated old startup test to choose menu rows; Chinese exact startup/toggle/locale
normalization suites pass both engines. Cross-tab/blocked storage pass Chromium;
Home/Labs transition and actual midpoint gradient pixels pass. Phone light/dark
and menu captures plus supplied matching screenshots reviewed. No publication,
staging/commit/push, device/performance/all-green claim. Previous two-language
toggle-specific harnesses need adaptation, not claimed as run. Baseline
/tmp/opencode/home-japanese/; existing staged work preserved.

Home/Labs21 white transition fix (2026-12-04): user reports gradient still
goes white; previous animation-settings tests did not catch rendered layering.
New tests/home-labs-field-pixels.mjs reproduces 0% teal in upper hero at frozen
280ms midpoint. Root snapshot's opaque body canvas covered extracted field.
Mask root snapshot above measured hero bottom and extract hero intro/greeting,
Pause and remaining Home header controls into separate snapshots; cleanup removes
temporary bound. Actual desktop/phone midpoint pixel checks pass both themes;
Chromium navigation/history/cleanup suite and Labs21 edges pass, Firefox fallback
suite passes. Midpoint captures plus supplied matching captures retain gradient;
overlapping text is transition crossfade, not claimed permanent settled appearance.
CSS/script tags home-labs-field-layer-3. Served bytes and existing noise/page
runtimes/staged diff verified; local only, no publication or device/all-green claim.

Home/Labs21 gradient continuity (2026-12-04): user asks to transition the
same gradient background. Outgoing field snapshot now stays fully opaque while
incoming field fades over it, both filling the interpolated group height; avoids
two-sided crossfade exposing the ground. Controls/content motion retained.
CSS tag home-labs-field-2; no noise/runtime changes. Chromium three-width/both-
theme navigation suite verifies no outgoing-field fade and incoming 0→1 fade,
shared composer geometry, Back/Forward and reduced-motion cleanup. Firefox
fallback navigation suite passes, not animated parity. Local only, no publication.

Home/Labs21 native transition + desktop greeting (2026-12-04): user requests
seamless Home ↔ Labs21 movement, buttons flowing and content moving down/expanding.
New synchronous src/home-labs-transition.js pairs teal field, brand, theme,
visible header action and Search/composer snapshots only during native navigation.
Scoped 560ms geometry/content motion reverses on Back; resting names are removed
so backdrop rendering stays unchanged. Reduced-motion/webdriver skip; unsupported
browsers retain ordinary links, no iframe/fetch router or replaced inputs.
User then requested desktop Hi, I’m Okemo. on one line after paragraph removal:
>=768px greeting now uses its full existing frame; normal mobile layout unchanged,
enlarged text can still wrap. CSS/script tag home-labs-transition-1.
Chromium three-width/both-theme tests verify actual snapshot names/composer
geometry animation, Back/Forward, cleanup, preferences and reduced motion;
Firefox verifies fallback navigation/history, not animated parity. Both-engine
Labs21 functional and home language-start suites pass; desktop greeting one-line
geometry verified at 768/900/1024/1440px. Transition captures and supplied desktop
greeting/mobile footer screenshots reviewed. No chat/noise runtime changes,
publication, staging, commit/push or Safari/device/performance/all-green claim.
Baseline /tmp/opencode/home-labs-transition/; prior staged work preserved.

Labs21 aqua header Chat (2026-12-04): user explicitly requests aqua teal for
top Chat too. Header Chat now matches Ask Lorne: #85ced1/#143b38, hover #9ed8da,
both themes. Dark theme control and dark composer stay unchanged. Forced colors
uses system button colours. CSS tag labs21-aqua-chat-9. Chromium/Firefox
four-width both-theme header suites pass exact aqua fills/ink and 44px geometry.
Local only; no runtime/other-page edits, staging/commit/push/deployment.

Labs21 dark header controls (2026-12-04): user now explicitly requests top
buttons dark too. Dark-mode theme and header Chat use #202020/#ededed, hover
#333; light controls and aqua composer Ask Lorne unchanged. Forced colors
restores ButtonFace/ButtonText. CSS tag labs21-dark-header-8; runtime unchanged.
Chromium/Firefox four-width both-theme suites assert both header fills/ink and
centred icons; five-size theme/reload/GET/no-JS/storage/enlarged-text suites pass.
Local dark phone capture reviewed. User screenshot still shows pale theme face
with light ink; user-browser refresh/appearance confirmation pending, not claimed
matched or diagnosed as caching. Local only; no other-page changes or publication.

Labs21 dark composer/button restoration (2026-12-04): user clarified white
means the whole composer, not action buttons; explicitly selected restoring
original button colours. Dark composer now #202020 with #ededed input ink and
#b5b5b5 placeholder/support text. Ask Lorne remains Aqua Splash/dark teal ink
and header Chat remains dark teal/white in both themes; removed prior dark-action
overrides, retaining original hover states. Light composer unchanged. Forced
colors restores system canvas/ink. CSS tag labs21-dark-composer-7. Chromium/
Firefox four-width both-theme header/colour suites and five-size theme/reload/
GET/storage/no-JS/enlarged-text suites pass. Dark phone capture and matching user
screenshot reviewed. Preview server expired at its 24h timeout during checks;
restarted same loopback-only 8771 static server. Baseline
/tmp/opencode/labs21-dark-composer/. No runtime/other-page changes, staging,
commit/push/deployment, Safari/device/performance or all-green claim.

Labs21 dark action fills (2026-12-04): user requested chat buttons dark in
dark mode. Header Chat and composer Ask Lorne now use #202020/white, #333
hover only in dark mode; light mode retains header dark teal and composer Aqua
Splash. Forced colors restores system ButtonFace/ButtonText. CSS cache tag
labs21-dark-actions-6; runtime/form/hero/other pages unchanged. Chromium/Firefox
four-width both-theme suites assert exact fills/ink; five-size theme/reload/GET/
storage/no-JS/enlarged-text suites pass. Local dark phone capture reviewed.
User screenshot still shows prior aqua composer button; actual user-browser
refresh confirmation pending, not claimed matched. Baseline
/tmp/opencode/labs21-dark-actions/. No staging/commit/push/deployment.

Labs21 header contrast/icon alignment (2026-12-03): user screenshot shows Chat
blending into teal and moon off-centre. Measured 24px SVG centre 3.8px above
44px button centre from inline baseline layout. Theme button now flex-centres
both icons with zero padding and explicit hidden-state rule. Header Chat only
uses solid #143b38/white (hover #20514d), retaining its 44px height; composer
Aqua Splash unchanged. Forced colors uses ButtonFace/ButtonText. CSS tag
labs21-header-ink-5; runtime unchanged. Chromium/Firefox four-width/both-theme
header suites assert exact icon centres and Chat ink/fill; five-size theme/GET/
storage/no-JS/enlarged-text suites pass. Final phone capture and matching user
screenshot reviewed; visible focus ring in capture is keyboard focus, not a new
resting border. Baseline /tmp/opencode/labs21-header-ink/. No other-page/runtime,
staging/commit/push/deployment or device/performance/all-green claims.

Labs21 edges/header cleanup (2026-12-03): user reported odd edges/scrollbar,
oversized top Chat, requested Labs21 header name and no top Research link.
Header brand now Labs21 (root-home route retained); top Research removed only.
Header theme/Chat use border-box 44px outer height; previous content-box sizing
allowed padding to enlarge controls. Root scrollbar hidden only for Labs21,
native document scrolling retained and forced colors restores visual chrome.
Reproduced blurred host fringe below the wave and then at viewport sides;
unfiltered clipped host with -24px overscanned blurred still/canvas layers removes
both while preserving wave SVG/profile and bounded 640px worker buffers.
CSS tag labs21-edges-4; runtime unchanged. Chromium/Firefox four-width/both-theme
edge/header/scroll suites, five-size GET/theme/storage/enlarged-text suites and
live Pause/resume/offscreen/reduced-motion suites pass. Desktop light/phone dark
join captures and matching user screenshots reviewed; no further edits inferred.
No full inspector rerun/all-green, Safari/device/performance or inference claim.
Baseline /tmp/opencode/labs21-edges/. No staging/commit/push/deployment; homepage,
chat, other page CSS/runtime and staged work preserved.

Labs21 homepage-style adaptation (2026-12-03): user explicitly selected matching
the homepage, superseding the restrained plain-white direction below. Labs21
now has the same bright teal still/live noise field, frosted composer/compact
header controls and six-cycle wave into neutral light/dark content. Existing
copy, Satoshi, research specs and native chat.html?q= handoff remain. Reuses
unchanged home-noise.js/worker; labs21.js owns memory-only Pause and visibility,
off-screen, reduced-motion/forced-colors/Save-Data/failure lifecycle events.
Fixed a reproduced reduced-motion/no-JS hidden-button CSS specificity leak with
.lab-motion[hidden]. CSS/runtime tag labs21-home-style-3. Chromium/Firefox
five-size/both-theme layout/GET/theme/storage/enlarged-text suites pass; motion
suites pass live dual buffers/640px cap, Pause/theme frame retention, resume,
offscreen and reduced-motion still fallback. npm test: 12 pass/2 optional skips.
Six inspector sheets, dark paused phone and matching user screenshot reviewed.
Inspector retains 3 FAIL/2 WARN (picture/motion floors, mobile research-link
eyebrow heuristic, requested glass and no footage); guarded inspector motion is
static, not evidence that live worker fails. No all-green audit, physical-device,
Safari, whole-page performance or live inference claim. Homepage/runtime and
non-Labs21 CSS plus staged diff preserved against /tmp/opencode/labs21-home-style/;
served sources verified. Local only, no staging/commit/push/deployment. Screenshot
alone does not authorize additional edits or publication.

Labs21 sharper refinement (2026-12-03): user rejected the plain-document feel
and selected Sharper and restrained, not the homepage flowing background.
Kept neutral light/dark canvas, existing copy/routes and native query handoff.
Hero now uses one-line larger thin/bold Meet Lorne. with adjacent introduction,
full-width slim outlined native composer (two textarea rows), tighter model/note
spacing and neutral research field with larger thin specifications. Aqua Splash
stays on compact actions only. Composer label remains accessible but visually
hidden; placeholder now What’s on your mind?. No runtime, film/imagery, new motion,
chat/homepage/Astra/Word/font or data changes. CSS tag labs21-sharp-2; runtime tag
unchanged. Chromium/Firefox five-size/both-theme Labs21 suites pass including
immediate theme ink/reload, keyboard GET/newlines, no-JS, storage/data failures and
enlarged text. All six inspector sheets and matching user captures reviewed.
Inspector retains 3 FAIL/3 WARN: picture/motion floors, mobile research-link
eyebrow heuristic, form-outline warning, no footage, ragged-ink off-centre warning;
not all-green or independently proven futuristic acceptance. Equal frame remains
120/120px at desktop. Baseline /tmp/opencode/labs21-sharp/. Local only, no staging,
commit, push or deployment. User screenshots alone authorize no further edits.

Labs21 content-first landing (2026-12-03): user explicitly selected replacing
the /AI/ film with Simple, content-first, expanding the prior landing exclusion
only; chat remains untouched. AI/index.html now has independent data-page=labs21,
Satoshi thin/bold Meet Lorne., native GET chat.html?q= composer, compact Research /
theme / Chat controls, model rows, two existing lab notes, Aqua Splash BDH research
field/specs and native footer links. New src/labs21.js owns theme only via vail_theme,
Enter submit / Shift+Enter newline and safe text-only existing blog loading; static
notes and native button submission work without JS. No new model/API/backend,
architecture capability, publication or performance claims. Existing research
claims/specs retained and labelled research. Film assets/scripts and historical
ai-home CSS retained on disk but not loaded. Homepage/Astra/Word/chat, fonts,
AI assets/blog JSON and previous staged diff preserved against
/tmp/opencode/labs21-flat/. CSS/runtime tag labs21-flat-1. Scope includes a Labs21
body transition:none fix: inherited colour fade briefly mismatched dark composer;
immediate theme ink now verified. Enlarged-text wrapping prevents 320px overflow.
tests/labs21-flat.mjs passes Chromium/Firefox five sizes/both themes, immediate
theme ink, reload/keyboard/profile isolation, native GET/Enter/newlines, no-JS,
blocked storage/blog failure and doubled text. npm test passes 12 with two optional
skips. All six final inspector sheets and dark phone plus matching user captures
reviewed; screenshots alone do not authorize further edits or publication.
Inspector retains 3 FAIL/1 WARN: picture/motion floors, mobile false-positive
eyebrow on research link before numerical specs, no footage. Do not add filler
or claim all-green audit; user chose no replacement imagery/decorative animation.
Safari/physical-device/live inference and whole-page performance unverified.
Local only; no staging, commit, push or deployment.

Homepage refresh typography hardening (2026-12-03): user supplied oversized
Chinese greeting/heavier glyph screenshot and confirmed http://127.0.0.1:8771/.
Reproduced that visual failure by normalizing root lang from zh-Hant-HK to
zh-Hant: exact-locale CSS fell back to 88px/350 greeting, 550 Search phrase
and system CJK font. Actual user-browser attribute mutation remains unconfirmed;
do not claim browser translation or cache was conclusively diagnosed. Added
site-owned data-home-language in the head and translator and replaced homepage
HK CSS selectors with that state, retaining semantic lang and all approved
sizes/weights/ink. CSS/translator cache tags home-language-refresh-44. Fresh
visits remain English, explicit saved Chinese remains Chinese. Regression in
tests/home-language-start.mjs fails before fix and passes both engines after:
lang normalization cannot change authored typography, reload matches toggle,
four sizes/both themes. Nine-size language suites also pass both engines with
GET/storage/enlarged-text/fallback/paused clocks. No font/artwork/motion/other-page
changes, storage clearing, staging/commit/push/deploy. Task baseline at
/tmp/opencode/home-language-refresh/. User-browser refresh confirmation pending.

Homepage refresh follow-up (2026-12-03): user reports the styling still does
not apply after refreshing. Re-ran tests/home-language-start.mjs in Chromium
and Firefox; isolated local saved-Chinese reload/toggle parity still passes.
This does not reproduce or resolve the user's actual browser failure. Existing
Chrome has no accessible CDP endpoint and playwright-cli is unavailable; actual
open-tab URL/cache/font state has not been inspected. Request exact address and
post-refresh screenshot before another speculative edit. No new site changes,
storage clearing, staging or publication for this follow-up.

Homepage language startup parity (2026-12-03): user requested English-first
defaults and saved Chinese startup matching toggled Chinese typography. Fresh
visits remain English regardless of browser locale; explicit saved zh-Hant is
still respected. Reproduced late locale setup by holding the deferred translator:
root stayed en until it ran. Head bootstrap now sets zh-Hant-HK for that saved
choice before CSS and preloads the exact existing HK font URL. Translator still
owns copy and uses the same startup/toggle path; no font/CSS/weight/copy/storage
write or runtime scheduler change. This addresses late Chinese styling/font
setup; a distinct settled reversed-weight state was not reproduced locally.
New ignored tests/home-language-start.mjs fails before fix, then passes Chromium
and Firefox: early saved-HK locale/preload, English-first with zh-HK browser locale,
exact settled startup/toggle font/weight/size/ink/tracking/geometry at four sizes
and both themes, exact English restoration. Existing nine-size language suites
also pass both engines including storage, native GET, fallback and paused clocks.
Only site edit is additive index.html head bootstrap; local only, no staging,
commit/push/deploy. Baseline/staged diff in /tmp/opencode/home-language-start/.
No Safari/device, live backend or all-green inspector claim.

Homepage Chinese Discover darker/thinner (2026-12-03): user requested rotating
Chinese Discover text more black and lighter in weight. HK .hp-search-title now
uses #383838 and weight 350 (was #505050 / 400), in both themes; English remains
550 with original ink. Greeting remains smaller/300/original theme ink. CSS tag
home-hk-discover-dark-light-43. Targeted eight-size and language nine-size suites
pass Chromium/Firefox both themes, including geometry, exact English restore,
native GET, enlarged text/font fallback and paused-word/canvas continuity.
Final desktop/phone captures and matching user screenshots reviewed. Served CSS /
HTML and staged diff verified; no staging/commit/push/deploy. No other text,
runtime, font/artwork, saved-state or page changes. Previous inspector remains
historical; no new all-green audit, physical-device or live-backend claim.

Homepage Chinese typography correction (2026-12-03): user requested further
reducing the whole Chinese greeting, then clarified grey belongs to Discover /
發現 above Search, NOT the greeting, and requested that phrase's weight lighter.
Supersedes the earlier grey-greeting direction. HK greeting keeps weight 300,
original theme-aware near-black/light ink, and now 48px desktop, 38px tablet,
30px at 601–767px, 26px phone / 24px <=350px, short split clamp(20px,2.8vw,38px).
Chinese .hp-search-title (all rotating phrases) is #505050, weight 400 rather
than 550 in both themes over the unchanged bright field. English phrase/greeting
colour, weight and size unchanged. Supporting sentence remains removed.
Stylesheet tag home-hk-discover-light-42. No runtime, font/artwork, clock/Search,
Pause, wave, tools, saved-state, dependency or other-page changes.
Chromium/Firefox eight-size both-theme targeted checks and nine-size language /
state/native GET/enlarged-text/font-fallback/paused-clock suites pass. Targeted
size tolerance is .02px for Firefox computed subpixel rounding, not a site change.
Final HK desktop/mobile light/dark captures and matching user screenshots reviewed;
no further written edit/publication request inferred from images. Served sources,
unrelated asset hashes and staged diff preserved against prior task baseline.
No staging/commit/push/deploy. Full inspector not rerun for this final correction;
prior 4 FAIL/3 WARN remains historical, not an all-green audit. Safari/physical
devices, Firefox actual frost and live backend remain unverified; pending adaptive
Firefox status unchanged.

Homepage greeting support removed (2026-12-03): user requested removing
這裏集合了我開發的對話、搜尋及寫作工具. and its English counterpart.
Removed the single visible greeting paragraph; both greeting headings remain,
including the smaller grey/weight-300 HK version. Kept existing CSS/grid/waves /
Search/Pause and tools unchanged; no hidden replacement paragraph. The same copy
remains only in search/social description metadata, now bound to description
rather than the removed visible intro key. Language tag greeting-copy-remove-39;
stylesheet remains hk-greeting-grey-38. Chromium/Firefox language nine-size,
HK greeting eight-size and fullscreen six-size/resize/enlarged-text/native GET
suites pass after removal. HK desktop/mobile light/dark captures and matching
user screenshots reviewed. No all-green design-audit or physical-device claim.
Exact removal/meta-key-only script diff, served bytes, 377 unrelated asset hashes
and staged diff preserved; no font/artwork/runtime/other-page/dependency changes.
Baseline /tmp/opencode/home-greeting-copy-remove/. No staging/commit/push/deploy.
Earlier inspector 4 FAIL/3 WARN remains historical; not rerun after this removal.
Safari/physical-device, Firefox raster frost, live backend and pending adaptive
Firefox verification limits remain unchanged.

Homepage softer Chinese greeting (2026-12-03): user requested a smaller bottom
Chinese greeting, slightly grey rather than black, then lighter font weight.
HK-only #intro-title now uses weight 300 (English remains 350), 64px desktop,
48px tablet, 36px at 601–767px, 32px phone / 28px <=350px and short split-layout
clamp(24px,3.6vw,48px). Light ink #505050, dark ink #b5b5b5; both exceed 4.5:1
against the existing white/black field. Forced colors explicitly keeps CanvasText.
Exact 你好，我是Okemo. and inline phrase wrapping retained. Supporting copy,
other Chinese text/weights, English, Search/clock/Pause, waves, tools join,
fonts/artwork/runtime and other pages unchanged. Stylesheet tag
home-hk-greeting-grey-38; language script unchanged. Existing variable font covers
weight 300 without synthetic weights or font rebuild/dependency changes.
New ignored tests/home-hk-greeting-grey.mjs passes Chromium/Firefox eight sizes /
both themes for smaller HK size/weight/grey, contrast, intact 我是Okemo., geometry
and exact English restoration; forced-colors checks run only in Chromium.
Nine-size language/state/storage/enlarged text/native GET/font fallback and real
paused-word/canvas continuity suites pass both engines after the weight change.
All six final inspector sheets plus HK desktop/phone light/dark and user-supplied
matching captures reviewed. Inspector retains 4 FAIL/3 WARN; source lint 0/0.
No unrelated restyle/filler or all-green audit claim. Baseline/hashes/staged diff
in /tmp/opencode/home-hk-greeting-grey/. No staging/commit/push/deploy. Safari /
physical-device, Firefox actual frost and live backend remain unverified; pending
adaptive Firefox status unchanged. Images alone authorize no further edits.

Homepage tighter tools join (2026-12-03): user requested less space between the
greeting and teal section, and removal of the paragraph beside What they’re here
for. Removed the tools section's 80px desktop / 48px phone top margin; its wave
now starts directly at the hero boundary. Kept the previous flow-root containment,
both wave shapes/depths, hero geometry and tools' internal padding. Removed only
the storyIntro paragraph and unused HK translation; made the remaining heading
wrapper block-level/full-width and removed its unused two-column/gap/prose rules.
Three product descriptions/links and greeting support copy remain unchanged.
Stylesheet/language tags home-tools-spacing-37; no font rebuild needed because
all remaining HK text is covered by the unchanged 221-character subset.
Chromium/Firefox four-width both-theme/language join checks pass: zero section
margin, direct boundary, absent intro paragraph and full-width neutral greeting
edge pixels. Five-width teal/waves/contrast/keyboard/enlarged text, nine-size
language/storage/GET/fallback, broad homepage and six-size fullscreen/resize/
enlarged-text/no-JS suites pass both engines. All six final inspector sheets and
user-supplied matching desktop/tablet/phone captures reviewed; images are not a
new edit/publication request or independent physical-device verification.
Inspector retains 4 FAIL/3 WARN; source HTML/runtime lint 0/0, HTML unslop 0.
No unrelated filler/redesign to suppress retained findings. Task baseline and
staged diff in /tmp/opencode/home-tools-spacing/. No renderer/clock/Search/Pause,
theme/language state, artwork/font/dependency or other-page changes; no staging,
commit/push/deploy. Astra remains selected but untouched. Pending adaptive Firefox
status, Safari/physical-device, Firefox raster frost and live-backend limits stay
unchanged; no new performance benchmark or all-green audit claim.

Homepage middle strip fix (2026-12-03): user reported a large line between the
greeting and tools, with desktop/phone screenshots. Reproduced an 80px desktop /
48px phone body-teal strip: after removing the directory, the tools section's
first-child top margin collapsed through .hp-bottom-content, moving its white /
black pseudo background below the hero boundary. Added homepage-only display:
flow-root to .hp-bottom-content. This contains that margin without moving the
tools section, changing wave shape/spacing or adding borders/overflow clipping.
Only site changes are that CSS rule/comment and stylesheet tag home-section-join-36.
New ignored tests/home-section-join.mjs fails before fix at bottomTop 980 versus
heroBottom 900, then passes Chromium/Firefox four widths/both themes/languages
with entire gap-row pixels exactly white/black and retained section spacing.
Both-engine teal/native links/contrast/enlarged text and fullscreen/resize/no-JS
GET suites pass. All six final inspector sheets plus join captures and user's
matching corrected screenshots reviewed. Inspector retains 4 FAIL/3 WARN, source
HTML/runtime lint 0/0; no broader redesign to suppress audit findings.
Baseline /tmp/opencode/home-section-line/ retains before sources/staged diff.
No renderer, motion, Search, copy/font, other-page, dependency or saved-state change;
no staging/commit/push/deploy. Existing adaptive Firefox pending status unchanged.
Safari/physical-device, Firefox pixel frost and live backend remain unverified.
Prevent recurrence by checking first-child margin containment and full-width
paint at section joins when removing/reordering sections, not just text/links.

Homepage single tools explanation (2026-12-03): user corrected the duplicated
What they’re here for. headings, clarifying that one section should replace the
other. Removed the short former Pick a tool. directory from index.html; retained
the complete teal wave-led explanation with its heading, introduction, three
product descriptions and native links. Removed only its four unused HK copy keys
from home-language.js and bumped that script tag to home-tools-replace-35.
No CSS/layout recipe, hero, Search, fifty-word clock, Pause/theme/language state,
renderer, fonts/artwork, other-page or dependency changes. Existing spacing remains.
Chromium/Firefox nine-size language/state/greeting/GET, broad homepage, six-size
fullscreen/resize/enlarged-text and five-width teal/links/contrast suites pass.
Updated local harnesses for one tool section; adaptive baseline comparison no
longer requires the intentionally removed directory. Did not rerun that full
adaptive suite here or resolve the previously pending Firefox run by assumption.
All six final inspector sheets and user-supplied matching captures reviewed;
one English/HK heading and one set of product headings remain. Inspector retains
4 FAIL/3 WARN (size-count warning gone); source lint 0/0, HTML unslop 0. No filler
or unrelated restyle to suppress remaining findings; not an all-green audit.
Remaining HK copy has coverage in the unchanged 221-character font subset.
Task baseline /tmp/opencode/home-tools-replace/ preserves original sources and
staged diff. No staging/commit/push/deployment; Astra/Lorne pages untouched.
Safari/physical-device, Firefox pixel frost, live backend and performance remain
unverified. User images alone are not a new written edit or publication request.

Homepage fifty phrases, clean Search and copy (2026-12-03): user confirmed fifty
rotating Search phrases and exact HK greeting 你好，我是Okemo., then requested no
Search outline on hover/click and corrected the greeting splitting 我/是.
Fifty English/HK pairs share a 200s CSS clock: 1s fade-in, 2s hold, 1s fade-out
per four-second slot. Stable accessible Discover/發現 and existing Pause/hidden/
off-screen/reduced-motion/failure/native GET behavior retained, no phrase timers.
Greeting uses two inline groups with a break opportunity after 你好，; 我是Okemo.
stays together at normal tested sizes. HK-only sizing is 46px at 601–767px,
32px <=350px and clamp(30px,4.7vw,60px) in <=750px-high split layouts to keep
Search centred. Enlarged text can still wrap/grow rather than overflow or clip.
Search border is transparent with its original space retained; hover only changes
fill. A memory-only pointer/Tab modality flag suppresses the native input's pointer
focus-visible ring; keyboard input and submit focus remain visibly outlined.
No saved-state writes, scheduler/palette/artwork/renderer/dependency changes.
User next requested replacing Pick a tool. with What they’re here for.; updated
directory title and HK 這些工具的用途., leaving the existing teal-story heading
unchanged (both sections now share that heading). No move/removal was requested.
HK subset is 221 characters/71,576 bytes; coverage, 100–900 axis, embedded OFL
and deterministic rebuild verified. CSS tag home-copy-wrap-33; language tag
home-tools-heading-34; home-flat tag search-clean-30; font tag search-50-29.
Chromium/Firefox tests pass all fifty English/HK opaque holds, genuine fades/200s
wraparound, retained animation IDs, seven-size phrase geometry, nine-size language/
greeting/storage/font/fallback, six-width clean Search/pointer/keyboard/native GET,
and eleven-size both-language Pause. Chromium touch focus also passes, not device
evidence. Broad homepage and Search frost suites pass both engines; actual raster
frost is confirmed only in Chromium. Latest adaptive full-cover suite passes
Chromium eleven sizes/Low/fallbacks; fresh full Firefox rerun was still pending
when this note was written, not claimed complete. All six final inspector sheets
plus English/HK narrow/dark captures reviewed; user sent matching captures without
another written edit/approval. Inspector retains 4 FAIL/4 WARN; scoped critique
capped 6.0, HTML/runtime lint 0/0 and HTML unslop 0. No filler to hide findings.
Non-home CSS, 384 baseline asset hashes outside task scope, renderer/build source,
served HTML/CSS/JS/font and complete staged diff verified against
/tmp/opencode/home-50-phrases/. No staging/commit/push/deployment; Astra untouched.
Safari/physical-device, Firefox pixel frost/paused-theme exact parity, live backend
and new performance benchmarks remain unverified.

Homepage dark palette rollback + adaptive map (2026-12-03): user rejected the
dark-colour gradient and requested reverting it, then said the restored version
looked good. Restored every site source, generator and historical dark artwork
exactly from /tmp/opencode/home-dark-gradient/baseline.json and dark-art-before;
rejected recolouring scheduler and asset preserved in its rollback/ folder.
Bright teal field in both themes, Aqua Splash Search and tiny Pause retained.
Broad Chromium/Firefox homepage and worker contracts pass after rollback;
long bright-pixel reruns were user-interrupted, not recorded as complete.
User next reported mobile field only filled the top half. Reproduced 390px-tall
canvas on 390x844 phone; mobile width-sized square override was the cause.
Moved .hp-background into the viewport-height .hp-curated-intro and kept its
full-width 100cqw paint. User rejected the first stretched fill as compressed;
final still background-size:cover / canvas object-fit:cover preserve equal-axis
scale and crop rather than deform the square procedural map. Hero's existing
100dvh/min-height flow owns current height, including short/enlarged text.
Foreground local layers keep Search above paint and greeting/Pause above the
Search balancing track. No renderer, timing, palette, artwork, font or dependency
change. Stylesheet tag adaptive-cover-28; runtime tags remain pre-dark values.
Chromium adaptive suite passes eleven live resizes/both themes, lower-region
actual colour pixels, paused buffer/raster retention, resume, geometry, Low
DPR3, reduced-motion/blocked-worker/no-JS fallback and native GET. Broad suites
pass Chromium/Firefox; five-size both-language Pause passes Chromium. Firefox
Pause rerun passed 390/320 before user interrupted it; earlier adaptive Firefox
run was not final cover version and must not be called final-cover verification.
All six final inspector sheets plus light/dark phones reviewed; unchanged
4 FAIL/4 WARN retained, source HTML/runtime lint 0/0 and HTML unslop 0.
User now explicitly says final appearance is perfect, not an all-green audit
or deployment request. Current next change is fifty rotating Search phrases and
Chinese greeting 你好，我是Okemo., clarified through two questions.
No staging, commit, push or deployment; Astra remains selected but untouched.

Homepage edge Pause + Aqua Splash (2026-12-03): user selected PANTONE 14-4812
Aqua Splash as the site's main accent going forward, then clarified Pause should
be a tiny play/pause control at the gradient's bottom-right. Pantone's official
2027 palette article (December 1, 2026) confirms the Color of the Year name;
#85CED1 is an sRGB web approximation, not a calibrated physical swatch.
New --brand-accent/ink/hover tokens establish the direction without changing
excluded Lorne/Aion or other pages. Only homepage Search consumes them so far,
with dark #143b38 ink in both themes; existing noise palette/artwork, teal tools
field and waves remain unchanged. Astra search is the user's selected next page
(supersedes pending selection below); its redesign is not yet implemented.
Moved the existing .hp-motion from footer into .hp-hero-greeting: 14px pause/play
glyph, 32px frosted circular face within a 44px hit target, 12px right/above-wave
clearance with safe-area support. It scrolls with the hero, not a fixed overlay.
The runtime only switches translated aria-label/title updates instead of replacing
button text, preserving both SVGs; aria-pressed remains the stable Pause toggle.
No new timing, preference writes, dependencies or motion scheduler changes.
Restored the Search balancing spacer; normal Search/header/greeting geometry
matches task baseline exactly. <=600px wide/<=450px high live views reserve an
extra 56px strip to avoid covering Search; already-short layouts may grow and
require scrolling rather than clipping copy. CSS/home-flat tag pause-gradient-25.
Ignored tests/home-pause-gradient.mjs passes Chromium/Firefox eleven sizes/both
themes/languages, edge geometry, tiny face/44px target, icon reversal, keyboard,
accent, enlarged greeting, reduced-motion reversal and no-JS native GET.
Language/actual word-canvas continuity, fullscreen/resize, button-frost, bright
smooth pixel and broad homepage suites pass both engines. Real pointer Pause/
Play after language switching keeps scrollY=0 at 390x844; Playwright sometimes
scrolls during its automated locator activation, so the pointer continuity test
uses native mouse coordinates without adding any site scrolling workaround.
All six final inspector sheets plus running desktop/mobile/dark HK/short-window
captures reviewed; user supplied matching captures without new written edits or
approval, not independent physical-device evidence. Inspector retains 4 FAIL/
4 WARN; scoped critique capped at 6.0. HTML/JS lint 0/0 and HTML unslop 0;
whole extracted homepage CSS lint retains 3 FAIL (existing input shadow resets)
and 9 WARN, CSS unslop 6 (three deliberately selected pill geometries). These
are not an all-green audit; no filler/redesign to silence retained findings.
Syntax, task whitespace, served bytes, all unrelated assets/non-home CSS and
complete staged diff preserved against /tmp/opencode/home-pause-gradient/.
No staging, commit, push or deployment. Firefox actual backdrop raster and exact
paused-theme pixel equality remain unverified (observed up to 3/255 variation);
Safari/physical-device, GPU/battery/field-INP and live backend remain unverified.

Website expansion follow-up (2026-12-03): user said the current homepage
“looks good enough” and requested moving to other pages inside the website.
This is acceptance of the current homepage appearance, not a new all-green
audit or publication request. Next-page selection is pending; recommend Astra
search, then Word, retaining task-appropriate app layouts with the approved
typography, compact controls and light/dark direction. Do not automatically
copy decorative homepage noise/waves into working screens. The previous
Lorne/Aion exclusion remains unless the user explicitly includes those pages.
No other-page edits, staging, commit, push or deployment yet.

Homepage header control order (2026-12-03): user requested swapping light/dark
with language, clarifying this means positions, not colour schemes or icons.
Moved existing .hp-language before .hp-theme in index.html: desktop Labs21 /
GitHub / language / theme; phone GitHub / language / theme. Native DOM/Tab order
matches the visual order; same 44px targets and 6–8px gap. No CSS/JS/cache-tag,
copy/font, palette, theme/icon/storage, Search or motion changes. Updated ignored
tests/home-language.mjs for reversed geometry and forward/reverse Tab order;
both-engine nine-size/both-theme language/keyboard/state/GET/fallback and actual
word/canvas continuity suites pass. Six inspector sheets plus Chinese desktop
and dark 320 phone reviewed; user supplied matching captures without further
written edits. Inspector retains 4 FAIL/4 WARN; scoped critique 6.0, lint 0/0,
unslop 0. No filler/redesign, device/Safari or new performance claim.
Only site change is button markup order; all runtime/CSS/fonts/artwork/preview/
shell, previous notes and staged diff preserved against
/tmp/opencode/home-controls-swap/. Served HTML/syntax/task whitespace verified.
No staging, commit, push or deployment.

Homepage formal Hong Kong Chinese (2026-12-03): user requested “formal
cantonese”, superseding the conversational register below. Homepage now uses
formal Hong Kong written Chinese: 我是 Okemo., 選擇工具., 與 Lorne 對話,
使用 Word 寫作, 持續開發新工具. Removed colloquial 揀/傾偈/寫嘢/整咗;
retained Hong Kong terms 這裏/搜尋網頁/私隱 and ASCII `.` full stops.
English, routes, locale zh-Hant-HK, stored zh-Hant, weights/layout/teal/frost/
waves and language/theme/Pause/noise state controller remain unchanged.
Rebuilt the checksum-pinned HK subset for the new authored text: 174 characters,
55,984 bytes with real 100–900 weight axis and embedded OFL. CSS/language/font
cache tag home-hk-formal-24; no new dependencies or system fonts.
Both-engine tests/home-language.mjs passes nine sizes/both themes, formal copy,
ASCII stops, real raster weights, exact English restore/Search geometry,
storage/profile/keyboard/GET/enlarged text and no-JS/missing-script/blocked-font
fallback, actual word fades and paused word/canvas continuity. Coverage/axis/
licence/deterministic rebuild pass. Six final English inspector sheets and HK
desktop/tablet/mobile/dark 320 renders reviewed; user supplied matching light
desktop/dark phone captures without further written edits, not independent
native-speaker or physical-device validation. Inspector retains 4 FAIL/4 WARN;
scoped critique 6.0, lint 0/0 and unslop 0. No filler or broader redesign.
Syntax/task whitespace and served bytes verified; prior runtime, preview/shell,
artwork/other fonts, English HTML/styles except cache tags, earlier notes and
complete staged diff preserved against /tmp/opencode/home-hk-formal/.
No staging/commit/push/deployment. No new full-regression/performance benchmark;
Safari, Firefox pixel frost and independent linguistic review remain unverified.

Homepage Hong Kong Chinese correction (2026-12-03): user requested more Hong
Kong wording, corrected font weights and ordinary `.` rather than `。`.
Supersedes the prior generic Traditional Chinese copy/system-font-only choice.
Homepage copy now uses conversational written Cantonese: 我係 Okemo.,
揀個工具., 傾偈/搜尋網頁/私隱. All full stops are ASCII; brand names/routes
and exact English restoration stay unchanged. DOM locale is zh-Hant-HK;
stored vail_home_language remains zh-Hant for existing saved preferences.
Self-hosted Fonts/home-hk-variable.woff2 is a 51,728-byte/163-character
Noto Sans HK subset with real 100–900 weight axis, OFL notice/source README
and reproducible checksum-pinned tools/build-home-hk-font.py. No system font
install, runtime Google Fonts connection or package dependency. CJK uses HK
glyphs without synthetic weights; Latin/ASCII stops stay Satoshi. Existing
350 greeting/550 rotating phrase/720 footer roles preserved; Chinese heading
tracking is 0. Chinese mobile 40px sizing, other sizes/layout/teal/frost/waves
and home-flat/noise runtime unchanged. CSS/language/font cache tag home-hk-23.
Ignored tests/home-language.mjs passes Chromium/Firefox nine sizes/both themes,
HK copy/ASCII stops/locale, exact Search geometry/English restore, 44px controls,
storage/profile/keyboard/GET/enlarged copy, no-JS/missing-script/blocked-font
fallback and actual Chinese word/Pause/canvas clock continuity. Actual 350/550/
720 raster ink differs monotonically in both engines; Chromium platform-font
inspection confirms custom Noto Sans HK glyphs, not the old CJK SC fallback.
Subset coverage/axis/embedded OFL and deterministic rebuild pass. Full homepage,
fullscreen/resize, rotating words, teal waves and button-frost suites pass both
engines. No new GPU/battery/device/field-INP benchmark; Firefox pixel frost and
Safari remain unverified. English before/final six inspector sheets and HK
desktop/tablet/mobile/dark 320 pages reviewed; user supplied matching captures
without new written edits/approval, not physical-device or native-speaker review.
Inspector remains 4 FAIL / 4 WARN; scoped critique 6.0, no filler/redesign.
Source lint 0/0, unslop 0; syntax/task whitespace and served bytes verified.
Prior non-home CSS, English content apart from toggle metadata/cache tags,
preview/shell/home-flat/noise/artwork/existing fonts and staged diff preserved
against /tmp/opencode/home-hk/. No staging, commit, push or deployment.

Homepage language toggle (2026-12-03): user requested a language control beside
the theme icon and selected English / Traditional Chinese, not Simplified.
Added 44px frosted .hp-language directly after sun/moon: 繁 in English switches
to zh-Hant, EN in Chinese switches back; destination-language accessible labels.
New src/home-language.js translates homepage copy, rotating words, Search,
footer, page title/descriptions and navigation/control labels in place.
Brand/product names and route destinations remain unchanged. The optional
HomeLanguage.text bridge supplies theme/Pause labels to src/home-flat.js;
language changes do not dispatch theme/motion events, replace native inputs,
clear typed queries, restart the decorative word clock or recreate canvases.
Explicit selection writes only vail_home_language; default English, cross-tab
sync, invalid-value English fallback and blocked-storage in-memory selection.
Chat settings/lang/personality, other pages and shell are untouched. Without
JS or the language script, English Search works and the language button stays
hidden. <=430px with the language control visible, retain linked avatar and
accessible brand name in a 44px target while visually hiding the wordmark;
no-JS retains the wordmark. Chinese-only mobile greeting is 40px to keep Search
centred and the first-screen boundary; English sizing unchanged. Traditional
Chinese uses system CJK fallbacks behind Satoshi, no downloaded font/dependency.
Homepage stylesheet/home-flat/language cache tag home-language-22; noise tags,
bright teal palette, blur, waves and two-buffer smooth/Pause runtime preserved.
Ignored tests/home-language.mjs passes Chromium/Firefox nine sizes/both themes,
44px adjacency/header noncollision, exact Search centre, full copy/a11y/meta,
exact English restoration, input/node retention, keyboard Enter/Space, saved
reload/cross-tab/clear, invalid/blocked storage, profile isolation, Chinese
native GET, doubled text and no-JS/missing-script fallback. Actual Chinese
fade/all words and paused word/canvas continuity, resume/reduced-motion pass.
Complete homepage, fullscreen/resize, rotating phrase, teal tools/waves and
button/search-frost suites pass both engines. Extended button suite includes
language for >=4.5:1 conservative contrast and opaque preferences. Actual
live-noise lifecycle/failure suites pass; controlled DPR3 5s windows observed
Balanced 17/17 frames, worker medians 33.8/27ms Chromium/Firefox; Low 9/9 frames,
22.1/22ms; no main-thread long tasks observed. Not GPU/compositor, battery,
physical-device or field-INP proof. Firefox actual frost remains unverified.
Six final English inspector sheets and Chinese desktop/tablet/mobile/dark 320
reviewed; user supplied matching captures without another written change or
approval, not device evidence. Inspector retains 4 FAIL / 4 WARN, frost count
10→11; critique capped 6.0. Do not add imagery/motion filler to hide findings.
Lint 0/0, unslop 0, syntax/task whitespace clean. Prior content (apart from
translation hooks/link-label spans), non-home CSS, preview, shell, worker,
artwork and staged diff preserved against /tmp/opencode/home-language/.
Served 8771 site assets match current files. No staging/commit/push/deployment.
Safari/physical hardware, native-speaker editorial review and live destination
language/backend behavior remain unverified; toggle scope is homepage only.

Homepage whole search box blur (2026-12-03): user requested some blur on the
search box. Homepage-only .hp-search now uses a 78% white/charcoal fill with
12px desktop / 8px phone backdrop blur, 88% fill on hover/focus. Native input,
icon and text remain crisp; the inset Search action retains its prior styling.
Same capsule dimensions/centering, focus outline, teal palette, theme paint,
rotating words, waves and smooth/Pause runtime. Unsupported CSS keeps the opaque
base field; reduced transparency/more contrast restore opaque theme fill and
forced colors uses Canvas with no blur. No dependencies, JS or layout changes.
Only src/site.css and index stylesheet tag search-blur-21 changed in the site.
Ignored tests/home-search-blur.mjs passes Chromium/Firefox four widths/both
themes for full capsule blur, crisp foreground, >=4.5:1 conservative input,
placeholder and nested button contrast, exact centering, keyboard/focus,
unsupported-CSS and opaque preferences, plus no-JS Enter/button native GET.
Chromium actual search stripe variation drops 27.883 to .017 in both themes.
Firefox actual raster blur remains UNVERIFIED: a minimal standalone form also
omits it. More-contrast fallback verified on Firefox reload; its prior live
emulation limitation remains, not worked around in page JS.
Homepage, fullscreen/resize, button-frost, rotating phrase, teal-wave and actual
live-noise lifecycle/failure suites pass both engines. Controlled DPR3 5s
windows observed Balanced 17/17 frames, worker medians 33.4/36ms Chromium/Firefox,
Low 9/9 frames, 21.7/24ms; no main-thread long tasks observed. These do not
measure blur GPU/compositor cost, physical devices, battery or field INP.
All six final inspector sheets and dark 1440/390/320 reviewed; user supplied
matching light/dark captures without further written edits/approval, not device
evidence. Inspector remains 4 FAIL / 4 WARN, glass count 9→10; critique capped
at 6.0, not an all-green design audit. No filler to hide retained findings.
Lint 0/0, unslop 0, syntax/task whitespace clean. Non-home CSS, HTML content
except stylesheet tag, all runtime/artwork/wave/preview/shell and complete staged
diff preserved against /tmp/opencode/home-search-blur/. Served 8771 bytes match.
No staging/commit/push/deploy. Safari/physical hardware remain unverified.

Homepage teal-led gradient (2026-12-03): user requested teal rather than pink
as the gradient accent. Homepage ground/theme chrome is now #83d3c9; the shared
bright worker palette uses teal, mint, aqua, seafoam, blue and lilac, with no
pink stops. Rebuilt only the used light still artwork (239,660 bytes); both
themes use it. Historical unused dark artwork stays unchanged. CSS token names
now reflect teal/aqua/seafoam; cache tag teal-gradient-20. This supersedes the
pink-led palette below, not the black dark-mode lower sections, white light-mode
lower sections, teal tools/both waves, compact header, native centred Search,
rotating words or button frost. Worker geometry and smooth/Pause scheduler are
byte-identical to the prior correction apart from palette and asset tag.
Ignored tests/home-teal-gradient.mjs verifies palette-only changes, original
markup and scheduler, exact bright theme equality and >60% teal/mint at times
0/8/24/60 (72.3/71.3/69.1/65.5%). Decoded still art is 72.6% teal/mint with
green > red at every pixel; all four artwork tests pass. Worker tests retain
determinism/evolution/opacity/buffer isolation and dense-reference fidelity
(.193/.074 mean, p99 3/1 of 255 for 96/144px at time 8; not all-time proof).
Chromium/Firefox homepage, bright/smooth, live lifecycle/failure, fullscreen,
teal-wave, rotating phrase and button-frost suites pass. Firefox paused-theme
filtered raster varies up to 4/255 despite static source/opacities; exact pixel
parity and actual Firefox button blur remain unverified. Controlled DPR3 5s
windows: Balanced 17/16 frames, worker medians 33.3/36ms Chromium/Firefox;
Low 9/9 frames, 21.7/22ms; no main-thread long tasks observed. Not a physical
device, GPU/compositor, battery or field-INP benchmark.
All six final inspector sheets and dark 1440/390/320 reviewed; user supplied
matching light/dark captures without another written edit/approval, not device
evidence. Inspector retains 4 FAIL / 4 WARN (grey-body no longer reported),
critique capped at 6.0; preserve selected composition, no filler to hide findings.
Lint 0/0, unslop 0, syntax/task whitespace clean. Non-home CSS, wave, preview,
shell, other artwork and entire staged diff preserved against
/tmp/opencode/home-teal-gradient/. Served 8771 files match current bytes.
No staging/commit/push/deploy. Safari/physical hardware remain unverified.

Homepage black dark bottom + bright smoother noise (2026-12-03): user requested
the lower white area be black, the gradient not darkened, and smoother movement.
Homepage dark mode now paints greeting/wave, directory, lab and footer true black
with light ink; light mode stays white. The existing teal tools field/both waves
are unchanged. Both themes use the same bright pink/lilac/blue/mint palette and
light still artwork; dark ink stays readable over the hero. Theme chrome colour
stays pink. This supersedes the earlier dark hero palette/always-white lower paint,
not the compact header, centred native Search, rotating phrase or button frost.
Two fixed 640px worker canvases alternate: only the hidden back buffer is painted,
then native linear opacity crossfades fill 250ms Balanced / 500ms Low intervals.
Scalar sampling remains 144/96px, bounded Catmull-Rom reconstruction and .025 time
scale unchanged. No per-frame JS, new dependencies, shader or DPR-sized raster.
Pause commits a static inline opacity and cancels the fade; resume continues its
remaining time, with stale-finish guard. Hidden/pagehide, reduced-motion, hardware,
Save-Data, downgrade, 2s watchdog and still fallbacks retained. Unsupported WAAPI
also falls back to still art. Cache tag bright-smooth-19.
Ignored tests/home-bright-smooth.mjs passes Chromium/Firefox four widths: actual
black last-row pixels, identical theme palette/artwork, readable hero and teal;
both tiers also show evolving intermediate pixels after seeded-field warm-up,
static Pause, resume/rapid reversal and 640px caps. Chromium paused-theme pixels
are identical. Firefox sometimes re-rasterises the filtered composite by up to
4/255 RGB (mean <.5) after a theme switch while dimensions/frame IDs/static
opacities remain exactly unchanged: do not claim exact Firefox pixel equality.
Worker tests verify dual-buffer isolation, exact light/dark equality, evolution,
determinism/opacity/palette bounds and genuine dense-reference errors (.278/.105
mean, p99 4/2 of 255 at time 8). Restore the single-buffer test capture before
dense-reference comparisons; otherwise the mock reads stale pixels and falsely
reports zero error. Full homepage, fullscreen/resize, teal, rotating phrase and
button-frost suites pass both engines; actual lifecycle/failure suites pass too.
Controlled DPR3 5s windows: Balanced 17/16 frames, worker medians 34/36ms
Chromium/Firefox; Low 9/9 frames, 22.4/22ms. No main-thread long tasks observed
in those windows; not compositor/GPU/battery/physical-device or field-INP proof.
All six final inspector sheets and dark 1440/390/320 captures reviewed; user
supplied matching light/dark captures without another written edit/approval,
not physical-device evidence. Inspector retains 4 FAIL / 5 WARN; final scoped
critique capped at 6.0, not an all-green/award-level audit. Preserve user-selected
composition; no filler/images/motion to suppress findings. Lint 0/0, unslop 0.
Non-home CSS, original content except asset tags/theme colour, wave, preview,
shell and entire staged diff preserved against /tmp/opencode/home-bright-smooth/.
Served 8771 HTML matches current files. No staging/commit/push/deployment.
WebKit still blocked by libwoff2dec.so.1.0.2; Safari/physical hardware unverified.

Homepage button blur (2026-12-03): user requested some blur on the homepage
buttons. Added scoped CSS backdrop frost to header links/theme, Search submit,
tool arrows, lab pills and Pause: 10px desktop / 6px phone, neutral 74% fill
(88% Search), denser hover/focus/press fills. Foreground, native search field,
avatar, prose links, layout, rotating words, waves and other pages unchanged.
No lens engine, panels, shadows, dependencies or JS changes. Unsupported CSS
keeps opaque base controls; reduced transparency, more contrast and forced
colors remove backdrop blur and restore opaque fill without transitions.
Cache tag button-blur-18. Ignored tests/home-button-blur.mjs passes four sizes
both themes in Chromium/Firefox for declared blur, crisp foreground, >=4.5:1
conservative black/white-backdrop contrast, hover/focus/keyboard, accessibility
fallback and no-JS native GET. Actual Chromium stripe detail drops from 33.000
to .068 mean horizontal variation. Firefox actual pixel blur is UNVERIFIED:
its local renderer omits blur on both the page and a minimal standalone button,
including headed and software-renderer probes. Do not claim Firefox pixel parity.
Firefox live emulated contrast updates matchMedia but not already-loaded CSS
even in a standalone color-only page; fallback verified on reload, Chromium
verified live reversals. Do not add site runtime workarounds for these fixtures.
Full homepage, rotating phrase, fullscreen and teal suites pass both engines.
All six final inspector sheets plus 320px dark reviewed; user supplied matching
renders without a new written edit/approval, not physical-device evidence.
Inspector retains 4 FAIL / 5 WARN (prior findings plus requested glass warning);
no broader redesign or filler to suppress them. Lint 0/0, unslop 0, whitespace
clean. Served 8771 HTML matches; content beyond cache tag, non-home CSS, every
runtime, wave, preview, shell and complete staged diff preserved against
/tmp/opencode/home-button-blur/. No staging/commit/push/deployment. WebKit launch
blocked by missing libwoff2dec.so.1.0.2; Safari/physical-device/GPU/battery and
field-INP unverified. Small blur bounds are not a measured GPU-cost guarantee.

Homepage Search phrase larger + full stops (2026-12-03): user requested full
stops, larger rotating text and more padding. Words and stable accessible copy
now read Discover. / Explore. / Uncover. Homepage-only title is 56px desktop
(was 36), 44px phone (was 32), with 8/4px block padding and 24/20px gaps above
Search. At <=600px height use 40px, 4px padding and 16px gap; <=450px retains
8px gap with a larger 28px word and no block padding so short landscape stays
clear of the header/greeting. Balanced intrinsic tracks retain exact viewport
Search center and first-screen boundary, including 844x390 -> 844x510 resize.
CSS cache tag search-larger-17; no JS/animation/renderer changes. Extended ignored
tests/home-search-cycle.mjs passes Chromium/Firefox seven sizes/both themes,
punctuation, sizes/padding/gaps, centering, doubled text, actual fade/all words,
Pause/off-screen/hidden/reduced-motion and no-JS GET. Fullscreen and complete
home-flat-main browser suites pass both engines. Reviewed all six final inspector
sheets plus dark 320px and live Explore. renders; user supplied matching renders
without a further written edit/approval, not physical-device evidence. Inspector
retains 4 FAIL / 4 WARN (prior floors/sparse/eyebrow findings plus size-count);
no filler or broader restyle to suppress them. Source lint 0/0, unslop 0,
whitespace clean. Served 8771 HTML confirmed; other HTML, non-home CSS, every
runtime, wave, preview, shell and entire staged diff match task-start snapshot
/tmp/opencode/home-search-larger/. No staging/commit/push/deploy. Local only;
Safari/physical-device/GPU/battery/field-INP unverified.

Homepage rotating Search phrase (2026-12-03): user requested an Explore
synonym above Search, then centered directly above it with fading and changing
words. Added Discover / Explore / Uncover in a single stacked text slot, using
Satoshi 550 at 36px desktop / 32px phone / 24px short landscape, with a direct
16/12/8px gap. Balanced intrinsic grid tracks keep Search centered on the actual
viewport; no absolute-position copy, layout animation, glass or new header links.
CSS-only 12s opacity cycle gives each word a fade-in, hold and fade-out. The
existing motion state pauses it with Pause background, hidden/pagehide, Save-Data,
webdriver or noise failure; IntersectionObserver freezes it off-screen. Reduced
motion and forced colors show static Discover; no-JS stays static and retains
native GET Search. Screen readers get one stable Discover rather than repetitive
announcements. No timers, per-frame JS, dependencies or saved-state writes added.
Only index markup/cache tags (search-cycle-16), homepage CSS and home-flat.js
changed, plus ignored local tests/home-search-cycle.mjs. Chromium/Firefox cycle
checks pass six sizes/both themes, direct centering/gaps, unchanged Search center,
enlarged text, actual fade/all three words, Pause/off-screen/hidden/reduced-motion,
no-JS native GET; Chromium additionally checks forced colors. Fullscreen, teal
and complete home-flat-main browser suites pass both engines. Final inspector
six sheets and desktop/mobile/light/dark/live-word renders reviewed. Existing
picture/motion-floor, sparse-desktop and mobile-eyebrow findings remain; do not
add filler or claim an all-green design audit. Source lint 0/0, unslop 0;
syntax/whitespace clean. Non-home CSS, all remaining HTML, noise runtime/worker,
wave, standalone preview, shell and complete staged diff preserved against
/tmp/opencode/home-search-discover/. No staging/commit/push/deployment. Local
8771 only; Safari/physical-device/GPU/battery/field-INP unverified.

Homepage revamp rolled back (2026-12-03): user rejected the frosted-panel
revamp because the header had too many links and the color field was obscured,
and explicitly requested the previous version. Restored index.html, the full
homepage CSS block, src/home-noise.js and src/home-flat.js exactly to the
pre-revamp snapshot in /tmp/opencode/home-revamp/baseline.json (teal-bottom-wave-12).
This restores the simple avatar/header, centered native Search, open iridescent
field, bottom greeting, plain tool rows, mirrored teal waves and white lower
sections in both themes, including the previous theme-specific background and
bounded worker renderer. No frosted hero panels, dock, extra header routes or
WebGL/CSS-drift engine remain. Rejected files saved under
/tmp/opencode/home-revamp/rollback/rejected-version.json. Served 8771 HTML matches
the snapshot; all non-home CSS, old worker, wave, standalone preview, shell and
complete staged diff preserved. Chromium/Firefox fullscreen suites pass six
sizes/both themes, resize, no-JS native GET and enlarged greeting; teal suites
pass five sizes/both themes, both waves, contrast, keyboard/native tool links
and enlarged text. Actual evolving/frozen pixels, DPR3 sample/output caps,
hidden-tab suspension, paused-theme recovery and failure/Save-Data fallback
pass both engines. Syntax and diff whitespace checks pass. All six final
inspector renders reviewed: inspector retains 4 FAIL / 3 WARN (picture/motion
floors, sparse desktop, false-positive mobile eyebrow links; grey-body,
no-footage, ragged-content off-centre). This is the requested exact rollback,
not a new design or all-green audit; do not add filler/images/motion to silence
it. User supplied matching desktop/tablet/phone/full-page renders without a
new written request or approval; not physical-device evidence. No staging,
commit, push or deployment; Safari/device/GPU/battery/field-INP unverified.

Homepage teal section bottom wave (2026-12-03): user requested the bottom of
the teal tools section use the same wave design as the top. Added a mirrored
full-width six-cycle wave via `.hp-tools-story-list::after` (`scaleY(-1)` on
the existing `hero-sine-wave.svg`, 32px desktop / 20px phone), stopped the
solid teal `::before` field at `bottom: var(--hp-story-wave)`, reserved bottom
wave padding so copy/links stay clear of the wave (including at 2x font size),
and hid the bottom wave under forced colors. No new HTML markup, assets, JS or
non-home CSS; only the stylesheet cache tag in `index.html` changed to
`20261203-teal-bottom-wave-12`. Extended `tests/home-teal-tools.mjs` to assert
bottom-wave fill, depth, full-width bounds, SVG mask, vertical mirror, copy
clearance of both waves and forced-colors hiding: Chromium and Firefox pass all
five sizes in both themes, doubled text, no-JS links and forced colors.
Independent pixel audit across all 20 full-page Chromium/Firefox renders
verifies solid teal edges, zero seam hairlines on both top and bottom wave
joins, actual top/bottom wave profiles, white transition into the lab section
and all-white footer last rows. White-bottom, fullscreen-hero, greeting-wave,
full homepage and live-noise suites all pass both engines. All six inspector
renders plus 320px/tablet dark renders reviewed; inspector retains the same
2 FAIL / 2 WARN (`empty-screens`, false-positive mobile `eyebrow` on preceding
tool links, `grey-body` on inherited pink, `off-centre` on ink extents).
Source lint 0/0, unslop 0. Original HTML apart from cache tag, non-home CSS,
runtime/wave/preview/shell and entire staged diff preserved against
`/tmp/opencode/home-teal-bottom-wave/`. No staging, commit, push or deployment;
Safari/physical-device/GPU/battery/field-INP unverified. Local only.

Homepage teal tools section (2026-12-03): user requested another wave-led
section in teal talking about the tools. Added .hp-tools-story between the
unchanged white directory and lab, with “What they’re here for.” and factual
Lorne/Astra/Word explanations plus three native links to their existing routes.
Solid #94d5cc field / #143b38 ink in both themes, matching six-cycle wave asset
(32px desktop / 20px phone), three text columns desktop/tablet and one on phones.
Full-width in-flow pseudo paint, no cards/screenshots/glass/dependencies/new JS.
Hero, Search, background renderer, white lab/footer, hidden scrollbar and saved
behavior unchanged. CSS cache tag teal-tools-11. New ignored local harness
tests/home-teal-tools.mjs passes Chromium/Firefox five sizes/both themes,
actual teal text >=7:1 contrast, full-width geometry, wave continuity, two-line
heading, copy noncollision, doubled computed text at four widths, focus/Tab,
theme reversals and isolated no-JS native links (destinations intercepted).
Three actual local tool routes HTTP 200; not live inference/backend proof.
Chromium forced-colors fallback passes. Firefox may reveal only part of a link
on Tab; native ArrowDown completes the reveal. Test allows <.1px fractional
layout rounding rather than changing the page for it. Added 8px link scroll
margin for focus-ring clearance in supporting engines. Twenty full-page renders
independently have solid teal extreme edges and entirely white last rows.
Fullscreen, greeting-wave and white-bottom suites pass both engines; full
homepage and actual evolving/frozen-pixel lifecycle suites pass both engines.
All six final inspector sheets plus 320px/tablet dark renders reviewed.
Inspector still has sparse-desktop FAIL; its new mobile eyebrow FAIL points
to trailing tool links from the preceding article, not actual kicker labels.
Its 6:1 grey-body warning samples inherited pink beneath pseudo paint: actual
teal contrast is 7.386:1. Off-centre warning measures ragged content extents;
frame/header/bottom/teal/footer wrappers are each 160/160px at 1440. Preserve
the user's layout and useful native links; do not hide these findings, add
filler, or claim all-green/award-level audit. Source lint 0/0, unslop 0.
User sent matching light/dark/phone/tablet/page renders without new written
edits or approval; these are not physical-device evidence. Original HTML apart
from the section/cache tag, non-home CSS, runtime/wave/preview/shell and entire
staged diff preserved against /tmp/opencode/home-teal-tools/. No staging,
commit/push/deployment. Safari/physical-device/GPU/battery/field-INP unverified.

Homepage border removed + continuous white bottom (2026-12-03): user rejected
the Arc border, supplied a bottom/footer reference and requested it continue
straight to the bottom. Supersedes the frame and hero-only white restrictions
below. Removed viewport ::after and all frame tokens; scrollbar stays visually
hidden without disabling document scrolling. Preserved centered Search,
full-screen hero, bottom greeting, six sine grooves, noise/blur/palette and all
runtime behavior. New .hp-bottom-content wrapper and footer own full-width
white in-flow paint through the final page row, with scoped dark text/neutral
controls in both themes. No fixed height, overflow clipping, glass or new JS.
Footer uses Tools / From the lab / Connect / Information groups (4 desktop,
2 phone columns), 12 existing-route links and copyright/Pause underneath;
safe-area bottom padding is now inside the white footer rather than outside.
Added overflow-wrap on footer headings/links after doubled-text test found a
real 320px overflow. Cache tag white-bottom-10. Chromium/Firefox dedicated
tests/home-white-bottom.mjs passes five sizes/both themes, theme reversals,
zero scrollbar gutter, continuous field geometry/contrast, wheel/keyboard,
footer focus, no-JS native GET/scrolling and enlarged footer text. All edge
pixels and complete last row of 20 scrolled renders are independently white.
Chromium injected touch and forced-color fallback pass (not device evidence).
Fullscreen six sizes/both themes/resize and wave five sizes/both themes plus
enlarged greeting tests pass. Full homepage and actual live-pixel lifecycle
suites pass both engines, including Pause/hidden/theme/storage/DPR3/failures.
All six final inspector sheets plus dark/320px/bottom renders reviewed.
Inspector retains empty-screens FAIL (now 3 sparse screens) and reports an
off-centre WARN from content extent; actual frame/header/bottom/footer/grid
wrappers independently measure equal 160px margins at 1440px. Do not change
the user-selected composition or invent filler to suppress those findings;
not an all-green design audit. Source lint 0/0, unslop 0. User sent matching
desktop/phone/tablet/page renders with no further written change or approval.
Non-home CSS, original hero markup apart from cache tag, directory/lab content,
noise/theme runtime, wave, standalone preview, shell and entire staged diff
preserved against /tmp/opencode/home-white-bottom/. Prior frame harness remains
historical, superseded by white-bottom test. No staging/commit/push/deploy;
Safari/physical-device/blur-GPU/battery/field-INP unverified. Local only.

Homepage Arc frame + hidden scrollbar (2026-12-03): user requested Arc-browser
styling and removal of the obstructing scroll/sidebar strip; homepage has no
sidebar. User selected Rounded frame rather than command-bar Search. Homepage
only: body ::after paints a fixed, pointer-inert plum viewport frame, 10px inset
/32px outer radius desktop, 6px/24px phone, darker plum in dark mode. Two solid
CSS alpha masks exclude the inner page; no glass, shadow, JS layout, new scroll
container or sidebar. Root scrollbar-width:none and scoped WebKit scrollbar
rule hide the visual scrollbar without overflow:hidden or disabling scrolling.
Forced colors restores native scrollbar and removes frame; print removes frame.
Existing Search center, first-screen height, six grooves, bottom greeting,
directory, blur/noise/palette/tiers/Pause and saved-state behavior unchanged.
CSS cache tag arc-frame-9. New local tests/home-arc-frame.mjs passes five sizes
both themes in Chromium/Firefox for zero scrollbar gutter, no sidebar, frame
geometry, wheel/keyboard scrolling, footer focus and no-JS native GET. Chromium
real injected touch swipe and forced-color fallback pass (not a device test).
Tests needed normalized mask serialization (Chrome repeats exclude per layer),
settled keyboard scroll, and no-JS checks without Firefox's stalled fonts.ready.
Full homepage suites pass both engines; fullscreen six sizes/both themes/resize
and wave five sizes/both themes/enlarged text pass. Actual live-pixel suites
pass evolution/freeze, DPR3, hidden, theme recovery and failure fallbacks.
All six inspector sheets plus short/dark/320px/scrolled renders reviewed.
Existing desktop empty-screens FAIL remains; lint 0/0, unslop 0. User supplied
matching renders without written further edits; not approval/device evidence.
Non-home CSS, index content except cache tag, preview, shell, wave, runtime JS
and complete staged diff match /tmp/opencode/home-arc-frame/baseline.json and
staged-before.diff. No staging/commit/push/deploy; no Safari/physical-device,
blur/GPU/battery/field-INP claim. Local only.

Homepage more grooves correction (2026-12-03): user clarified "i mea nmore
groovs": smaller means shorter wavelength, not lower amplitude. Supersedes
the halving below. Original hero-sine-wave.svg now has six complete smooth
cycles instead of two; restored 32px desktop / 20px phone wave bands. Full-width
white, bottom copy position, centered Search, blur/noise, directory and controls
unchanged. Updated wave asset cache tag grooves-2 and CSS tag more-grooves-8.
Chrome/Firefox wave contracts pass five sizes/both themes plus enlarged text;
fullscreen suites pass six sizes/both themes, resize and no-JS native GET.
All six final inspector sheets reviewed; desktop empty-screens FAIL remains.
Lint 0/0, unslop 0. User supplied matching desktop/phone/tablet/page screenshots
without an additional written change request; these do not establish approval
or physical-device verification. Renderer/preview/shell/content/non-home CSS
and complete staged diff preserved against /tmp/opencode/home-more-grooves/.
No Safari/performance remeasurement claim, staging, commit, push or deployment.
Local only.

Homepage smaller sine wave (2026-12-03): user requested a smaller wave.
Halved --hp-wave-height to 16px desktop / 10px phone, retaining two cycles,
full-width white, original mask, text position, centered Search and background
blur/noise. Only two homepage CSS values and index CSS cache tag changed
(smaller-sine-7); renderer/preview/shell/content/staged diff preserved against
/tmp/opencode/home-smaller-sine/. Chrome/Firefox wave contracts pass five sizes
both themes plus enlarged text; fullscreen suites pass six sizes both themes,
resize and no-JS native GET. All six final inspector sheets reviewed; retained
desktop empty-screens FAIL remains. Source lint 0/0; no Safari/physical-device
claim, staging, commit, push or deployment. Local only.

Homepage full-width sine bottom (2026-12-03): user corrected the text-only
white cutout to cover the entire bottom, then requested a sine-wave edge.
Supersedes the jagged h1 mask below. .hp-hero-greeting now owns an opaque white
full-viewport bottom field behind heading AND description in both themes, with
dark ink and a shallow original two-cycle images/home/hero-sine-wave.svg top.
Wave band is 32px desktop / 20px phone. Body inline-size container and 100cqw
exclude scrollbars; no horizontal overflow at tested widths. Normal greeting
position, centered Search and first-screen boundary stay unchanged. Intrinsic
wave-space padding keeps the white paint clear of Search with enlarged text;
heading overflow-wrap protects long enlarged words. White stops at the hero
boundary; directory, lab/footer and other pages retain their existing treatment.
Background blur, noise JS/palette/quality/rate, Pause and fallbacks unchanged.
Forced colors uses Canvas/CanvasText without wave. Cache tag sine-bottom-6.
Chromium/Firefox wave contracts pass five sizes/both themes plus enlarged text
at 320/390/1440px; fullscreen suites pass six sizes/both themes, resize and no-JS
native GET. Both final full homepage suites pass; live-pixel lifecycle suites
pass actual evolution/freeze, DPR3, hidden, theme recovery and failure fallbacks.
Smooth-raster suite passes; branding/personality 18 pass, 2 optional skips.
All six final inspector sheets and live desktop/light/dark phone renders reviewed.
Existing desktop empty-screens FAIL remains; not an all-green design audit.
Lint 0/0, unslop 0; Safari/physical mobile still unverified. Non-home CSS, preview,
shell, noise JS, index content apart from cache tag and entire staged diff match
/tmp/opencode/home-sine-bottom/baseline.json and staged-before.diff. Old unused
greeting-cutout.svg preserved. No staging/commit/push/deployment; local only.

Homepage blur + white greeting cutout (2026-12-03): user explicitly requested
some blur and a white background with jagged rounded edges for "Hi im okemo".
This supersedes the homepage's no-blur/no-decorative-shape restriction only for
these details, not the neutral controls, full-screen layout or other pages.
Homepage-only .hp-background filter is static blur(8px), 5px on phones; foreground
text/Search/navigation stay crisp. Worker quality, reconstruction, rate, palette,
Pause and fallbacks unchanged. The h1 has an opaque white ::before masked by
original images/home/greeting-cutout.svg: uneven softly rounded teeth, no glass,
shadow or new animation. Dark ink stays readable on white in both themes;
description stays outside. Paint-only 12/14px desktop and 10px phone insets retain
text sizing/bottom alignment and stay clear of Search, description and screen.
Forced colors uses CanvasText/Canvas and no mask. Cache tag blur-cutout-5.
Chromium/Firefox cutout contracts pass five sizes/both themes; fullscreen suite
passes six sizes/both themes, resize, no-JS native GET and enlarged-text flow.
Both complete homepage suites and actual evolving/frozen-pixel lifecycle suites
pass, including DPR3, hidden, paused-theme and worker/unsupported/slow/timeout/
Save-Data fallbacks. Smooth raster suite passes; branding/personality 18 pass,
2 optional skips. All six inspector sheets plus short/light/dark and live renders
reviewed; existing desktop empty-screens FAIL remains. Lint 0/0, unslop 0.
Controlled DPR3 5s windows: Low 10 frames, worker median ~21.5ms Chrome/~25ms
Firefox; Balanced 18 frames, ~32.1/~26ms; no main-thread long tasks observed.
These do not measure blur compositor/GPU cost, battery or physical low-end devices.
Safari/physical mobile unverified. Non-home CSS, preview, shell, noise/runtime JS,
all index content except CSS cache tag and staged diff preserved against
/tmp/opencode/home-blur-greeting/baseline.json and staged-before.diff.
No staging/commit/push/deployment; local-only preview.

Homepage bottom greeting + centered Search (2026-12-03): user requested
"Hi im okemo" aligned at the bottom and Search the web in the middle. This
supersedes the previous split hero/top-gap arrangement, not the full-screen
height, palette or noise renderer. Local index now says "Hi, I’m Okemo.";
the unchanged supporting sentence moves with it into .hp-hero-greeting.
Homepage-only CSS uses three intrinsic grid tracks (1fr auto 1fr), min-height
100dvh/100svh and negative header-height margin so Search centers on the actual
screen, not the space below navigation. Header stays in flow with local stacking.
Greeting rests at the bottom inset, copy beside it on desktop and below on phone.
Search is capped at 600px and keeps native GET, neutral capsule and Enter.
Intrinsic tracks allow enlarged text to grow without covering Search; no JS
measurement, fixed positioning or noise edits. Cache tag bottom-greeting-4.
Dedicated Chromium/Firefox checks pass six viewport sizes in both themes,
exact horizontal/vertical Search center, bottom greeting inset, visible content,
directory below fold, resize, no-JS native GET and enlarged-text noncollision.
Both existing homepage suites and smooth output suite pass; branding/personality
18 pass with 2 optional skips. All six inspector sheets plus live desktop/light/
dark phone renders reviewed. Existing desktop empty-screens FAIL remains; this
user-directed composition is not an all-green design audit. Source lint 0/0,
unslop 0. Safari and physical mobile chrome remain unverified. Non-home CSS,
noise/runtime JS, neutral preview, shell and entire staged diff preserved against
/tmp/opencode/home-bottom-greeting/baseline.json and staged-before.diff.
Homepage edits limited to greeting markup/copy placement and CSS cache tag;
directory/header content unchanged. No staging/commit/push/deployment.

Homepage full-screen hero (2026-12-03): user explicitly requested the hero be
the entire browser screen height. Local Home navigation + intro now occupy the
first viewport, with the directory starting at its bottom edge. Homepage-only
CSS uses --hp-header-height (104px desktop/84px phone) and intro min-height
calc(100dvh - var(--hp-header-height)), with 100svh fallback. Minimum rather than
fixed height preserves vertical flow for enlarged text. Existing top gap stays
on tall screens; <=600px-high viewports reduce padding to fit short/landscape
screens without clipping Search. No JS layout measurement or runtime/noise edits.
Only index stylesheet cache tag changes to 20261203-fullscreen-hero-3; typography,
links, directory and background renderer remain unchanged. New local-only
tests/home-fullscreen-hero.mjs reproduces old 590/900px hero boundary and passes
Chrome/Firefox light/dark 1440x900/1440x650/768x900/390x844/320x568/844x390, resize,
visible greeting/Search, below-fold directory, no-JS native GET and enlarged text.
Existing homepage suites pass both engines at 1440/768/390/320 light/dark;
smooth-output/top-gap suite passes. Final six inspector sheets and live light/
dark/mobile renders reviewed. Existing desktop empty-screens FAIL remains;
full-screen spacing is user-directed, not a broad density redesign or all-green
audit. Source lint/unslop clean. Safari/physical mobile browser chrome unverified.
Non-home CSS, homepage content except cache tag, runtime JS, preview, shell and
entire staged diff match /tmp/opencode/home-fullscreen-hero/baseline.json and
staged-before.diff. No staging/commit/push/deployment; local 8771 preview only.

Homepage noise smoothness + top gap (2026-12-03): user rejected the visibly
pixelated live noise and asked for space above the hero; supplied desktop/mobile
comparisons show chunky sampled color edges. This supersedes the 64/96px direct
colored-output rendering and prior hero top padding, not the approved palette,
type, controls or directory. `src/home-noise-worker.js` now samples two scalar
fields at 96px Low / 144px Balanced, reconstructs them with separable Catmull-Rom
interpolation into a fixed 640px output, clamps values before palette mapping,
and colors only afterward. No CSS blur, GPU/shaders, main-thread pixels or DPR
allocation; genuine temporal/domain-warp evolution remains, slowed to .025 time
scale. Scheduler waits 500ms Low / 250ms Balanced after acknowledgement (at most
2/4 updates per second). Three frames over 100ms downgrade Balanced; three Low
frames over 140ms fall back to still art; 2s watchdog and prior guards retained.
Desktop top hero padding now 120-176px, phone 80-112px; other padding, directory
and type remain. Cache tags smooth-noise-hero-2 / smooth-noise-2.
Chromium/Firefox responsive 1440/768/390/320 light/dark and live-pixel suites pass,
including pause, theme, hidden, DPR3, blocked/unsupported/slow/timeout/Save-Data.
New `tests/home-noise-smooth.mjs` covers actual top separation and 640px low-tier
output at 1440x900/1440x650/390x900/320x568. Worker tests additionally compare
96/144px reconstructions to direct 640px samples at time 8: light mean channel
errors .278/.105 of 255, p99 4/2; dark means .109/.041, p99 2/1. This is one
controlled reference fixture, not a guarantee of perfect fidelity at all times.
Latest controlled DPR3 browser runs: Low 10 frames/5s, worker median ~21ms Chrome
and ~18ms Firefox; Balanced 18 frames/5s, ~32/36ms. No main-thread long tasks
during those 5s windows; 6x main-thread throttle four input→next-rAF ~0.1-11.7ms.
Not physical low-end, worker-throttle, battery or field-INP measurements.
Static artwork 3 tests and 6 branding/12 personality checks pass (2 optional
skips). Final inspector and before/after/light/dark/mobile renders reviewed;
existing desktop empty-screens FAIL remains, source lint/unslop clean. No Safari
or physical-device verification, no live backend/search/inference claim.
Non-home CSS, preview, shell, generator, home-flat.js and staged diff preserved
against `/tmp/opencode/home-noise-smooth/`; no staging/commit/push/deployment.

Homepage live noise + hero spacing (2026-12-03): user likes the noise artwork,
requests actually evolving noise with low-end support and new hero spacing.
This supersedes the precomputed-only/no-runtime-canvas restriction for the local
main homepage, and explicitly permits changing hero spacing, not a site redesign.
Added `src/home-noise.js` scheduler and `src/home-noise-worker.js`: dependency-free
Worker/OffscreenCanvas2D, seeded smoothly interpolated 3D value noise, time-varying
domain warps and the same bounded light/dark palettes. This is genuine evolving
geometry, not drifting a bitmap, and not a physical fluid simulation. Two new JS
files total ~6.4 KB raw. No shaders/WebGL/GPU probes, blur, DPR-sized raster or
main-thread per-frame noise calculation. Balanced is 96x96 at at most 10 updates/s;
reported <=4 cores or <=4 GB selects 64x64 at at most 5 updates/s, not a frozen
low-end mode. Frame acknowledgement prevents queued work. Three costly frames
downgrade Balanced to Low; three costly Low frames or a 2s watchdog/worker failure
revert to the still artwork. Unsupported OffscreenCanvas/Worker, Save-Data,
webdriver, forced colors or reduced-motion keep a functional still homepage.
Pause freezes current pixels, hidden/pagehide stop scheduling, resume does not
catch up, paused theme changes hide stale canvas until a matching frame exists.
No-JS retains native search and static art; no new profile/personality writes.
Desktop hero uses centered split columns, 340-480px height and responsive vertical
padding; phone uses 32px internal gap and 40-64px top/48-72px bottom padding.
Type, directory rows, compact controls, avatar, links and palette remain unchanged.
Homepage cache tags live-noise-hero-1; worker/runtime live-noise-1.
Chromium/Firefox homepage suites pass at 1440/768/390/320 light/dark. Added tests
`tests/home-noise-worker.cjs` (evolving/deterministic/opaque/contrast-bounded pixels)
and `tests/home-live-noise.mjs` (actual changing/frozen rendered pixels, theme,
hidden-tab suspension, DPR3 resolution cap, blocked/unsupported/slow/timeout and
Save-Data fallback). Local DPR3 low-tier runs: 25 frames/5s in both engines,
worker median ~4.8ms Chromium/~5ms Firefox, no main-thread long tasks in that 5s
window; balanced ~44-46 frames/5s, median ~10-13ms. These are desktop controlled
checks, not a physical low-end device, whole-page battery or Core Web Vitals
benchmark. Chromium 6x main-thread CPU throttle input→next-rAF measured 0.1-2.6ms
for four edits; this does not throttle the worker or establish field INP.
Six branding/12 personality contracts pass (two optional checks skipped).
Final inspector + evolved light/dark/mobile renders reviewed; retained desktop
empty-screens FAIL remains, source lint/unslop are clean. Safari and physical
low-end hardware remain unverified. Search destinations intercepted, no backend
or live inference claim. Non-home CSS, preview, shell, generator and entire staged
diff match `/tmp/opencode/home-live-noise/` baseline. No staging/commit/push/deploy.

Homepage noise correction (2026-12-03): user says "its not a sqiure its a
random noise" after the iridescent-fold revision, then explicitly confirmed
irregular noise-driven color flow instead of the circular swirl. This supersedes
the radial-fold artwork below, not the approved layout, typography or palette.
`tools/build-home-iridescence.py` now uses seeded smooth value noise, three broad
scales and two domain-warp fields; no vortex center, polar coordinates, periodic
stripe carrier or grainy per-pixel static. Seed 173 is reproducible. Samples are
built at 640px and bilinearly resized to 1440px, with lossless WebPs ~283 KB light
and ~178 KB dark; interpolation stays within the existing contrast palette.
Same 36s CSS-only drift and static/no-JS/visibility/hardware/Pause guards remain;
this is a precomputed spatial-noise field, not continuously evolving live noise.
Only artwork/generator, isolated home CSS comment/asset versions and homepage
cache tags changed (noise-1). Local-only `tests/home-noise-artwork.py`: 3 pass for
smoothness, determinism, asymmetry and all decoded pixels' palette bounds.
Chromium/Firefox 1440/768/390/320 light/dark homepage suites pass actual artwork
decode, layout, neutral controls/contrast, theme/storage isolation, intercepted
native Search/Enter, no-JS, motion/Pause/reduced-motion/hidden-tab and fallbacks.
Chromium also passes forced colors and shell → native Home. Six branding and
12 personality contracts pass (two optional checks skipped); no live search or
inference claim. Final inspector sheets and dark/mobile/moving renders reviewed.
Existing desktop empty-screens FAIL remains; source lint/unslop scanner are clean,
not an all-green design audit. Safari and physical-device performance unverified.
Non-home CSS, preview, shell files, homepage behavior/test, staged homepage and
index content (apart from cache tags) match `/tmp/opencode/home-noise/baseline.json`
and its staged-index backup. No staging, commit, push or deployment performed.

Homepage iridescent reference (2026-12-03): user supplied a screenshot with a
pink/lilac/mint/blue liquid color field and asked for something like it. This
supersedes the teal-only background and the unselected neutral-corner proposal
below, for the local main homepage background only. Preserve directory A's
Satoshi typography/spacing, avatar, native Search, compact neutral controls and
other pages; do not copy the reference's serif typography, framing or content.
Implemented original code-generated iridescent folds, pink-led in light and
deep plum/lilac/teal in dark. `tools/build-home-iridescence.py` (Pillow build-time
only) reproducibly exports two 1440px lossless WebPs to `images/home/`, ~238 KB
light/~134 KB dark; no external art or product screenshots. One CSS background
layer drifts via transform over 36s, no canvas/shader/blur/blend/per-frame JS.
Phone uses a top-aligned width-sized field merging into the solid pink ground;
desktop uses cover. Existing Pause, visibility, reduced-motion/hardware/no-JS
guards retained. Homepage CSS/JS/artwork cache tags updated to folds-3.
Chromium and Firefox at 1440/768/390/320 light/dark pass actual artwork decoding,
layout/no-overflow, neutral control contrast, theme/keyboard/persistence, isolated
storage, intercepted native Search/Enter, no-JS and motion/pause/fallback checks.
Both themes pass >=4.5:1 text against conservative palette channel bounds;
every decoded artwork pixel was independently checked inside those bounds.
Chromium also verifies forced colors and goals shell → native Home; Safari
remains unverified due the previously recorded local WebKit library blocker.
Six branding and 12 personality contracts pass (two optional checks skipped).
Final renders reviewed; taste inspector still flags the existing sparse desktop
density failure. No all-green or award-level audit claim. Background is inspired
by the reference, not a pixel-identical clone or live fluid simulation.
Non-home CSS, standalone preview, shell files and staged homepage bytes match
task-start snapshot `/tmp/opencode/home-iridescent/`; unrelated work preserved.
No staging, commit, push or deployment for this revision.

Homepage gradient feedback (2026-12-03): user says the moving teal/blue gradient
does not look professional. Background direction is being reconsidered, not the
approved directory layout, typography, neutral controls or native search.
Recommend a mostly neutral canvas with a restrained, localized teal/blue wash
and slow drift rather than full-page pastel color and chaotic movement; this is
a proposal, not a selected replacement. Confirm whether to refine the gradient
or remove it before changing its established color/motion direction. No new
site edits, publication or broader redesign authorized by this feedback alone.

Homepage promotion and color (2026-12-03): user explicitly authorized replacing
the main homepage with preferred preview A, then chose a teal/blue gradient
background that moves chaotically and confirmed homepage first. Supersedes the
preview-only restriction for `index.html`, not for other site pages or deployment.
User supplied desktop/mobile captures as the layout reference: preserve Satoshi
350/720 contrast, spacing, Google-like native GET `/search/?q=` form, GitHub
avatar, plain product rows and compact neutral controls; no product images/glass.
Main Home uses `data-page="home-flat"`, isolated rules in `src/site.css` and
`src/home-flat.js`. The neutral standalone preview and its CSS remain unchanged.
Background has three independent CSS transform paths (two on narrow screens),
bounded pale teal/blue in light and deep teal/blue in dark, no blur/canvas/per-frame
JS. Native Pause background toggle is in the footer; motion pauses when hidden,
under reduced motion, Save-Data, <=4 reported cores/memory, webdriver or forced
colors. No-JS is still and hides nonfunctional theme/pause controls. Home retains
the site's `vail_theme` persistence with blocked-storage fallback, but never
writes profiles/personality, and pause is memory-only. `src/glass-shell.js`
exits to native Home rather than trying to iframe this glass-free page; the shell
script cache tag in `glass-shell.html` is bumped. Other pages keep their designs.
Local Chromium/Firefox at 1440/768/390/320 light/dark pass layout/no-overflow,
44px controls, theme mouse/Enter/Space/persistence, isolated profile retention,
intercepted native Search/Enter, no-JS submission, actual animated transforms,
pause/resume, reduced-motion/hidden-tab cancellation and hardware fallbacks.
Both themes' text passes >=4.5:1 against every background palette endpoint;
neutral controls pass >=4.5:1. Chromium also passes forced colors and existing
goals shell → native Home. WebKit launch blocked by missing libwoff2dec.so.1.0.2;
do not claim Safari. Tests: `node tests/home-flat-main.mjs --browser` (optional
`HOME_BROWSER=firefox`); six branding + 12 personality contracts still pass.
Taste inspector retains its existing desktop empty-screens/density failure;
do not claim an all-green design audit or alter the selected layout to hide it.
Task-start index and staged bytes saved in `/tmp/opencode/home-flat-main/`;
previous staged rename and unrelated local work preserved. Opened local main
`http://127.0.0.1:8771/` in existing Chrome. No staging, commit, push or deployment
performed for this homepage change; remote history remains divergent.

Flat UI direction discussion (2026-12-02): user no longer likes Liquid Glass
and wants to explore returning to flat design, prioritizing mobile usability,
performance, a modern feel and a deliberately human/non-template identity.
This is a design discussion, not approval for a site-wide migration or rollback.
Confirm scope and visual direction before changing production UI; preserve
existing local edits and the standalone Liquid Design library/docs.

Homepage preview scope (2026-12-02): user chose homepage first and requested
a Chrome tab, then clarified "not bold" and "keep it simple". Preview is
`home-prototype.html?variant=a|b|c` (directory, product screenshots, search-first)
with isolated `[data-page="home-preview"]` rules in `src/site.css`; production
`index.html` remains untouched. No glass scripts or saved-theme/profile writes.
This is throwaway design exploration, not approval to publish any variant.

Homepage A refinement (2026-12-02): user prefers A, but finds it ordinary and
too simple; requested contrasting bold/thin typography and a more composed,
award-level feel. Refine the preview, not production: Satoshi weight contrast,
an interactive real-product preview next to the directory, and a lab image.
Retain flat surfaces, mobile usability, no glass and no persistent writes.

Homepage correction (2026-12-02): user explicitly said "NO SCREENSHOTS".
This supersedes the product-preview/lab-image direction above. Remove all
product screenshots from every homepage preview variant and their carousel
logic; A stays a text-led, full-width directory with light/bold Satoshi contrast.
Do not introduce screenshots, mock dashboards or replacement image galleries.
Production homepage and standalone Liquid Design assets remain untouched.

Homepage direct search (2026-12-02): user requested a visible Search button
for searching the internet directly. A's introduction includes an accessible
native GET search form to `/search/` with `name="q"`, an editable field and
Search submit button. Enter submits too; no model call or saved-state write
is performed by the preview itself. Keep the screenshot-free direction.
Verified native query submission in Chromium at 1440/768/390/320px (destination
intercepted; not live backend verification), and with JavaScript disabled at
390px. Final preview source has no images/carousel; no horizontal overflow in
those checks. Current WebKit launch is blocked by missing `libwoff2dec.so.1.0.2`;
do not claim this preview was verified in Safari/WebKit.

Homepage pills/motion (2026-12-02): user requested pill shapes wherever practical
and animated buttons. Preview-only: search field/submit, header links, lab actions
and the text-led product actions use flat capsules; prose stays outside them.
CSS provides press scale and arrow/theme feedback; a finite 360ms click spring
has reduced-motion and webdriver guards. No glass, screenshots, saved writes,
production changes or shared design-system migration are authorized.
The layout switcher sits after content rather than over it, so it cannot
cover the product pills or lab heading on short/mobile viewports.

Homepage pill correction (2026-12-02): user rejected the oversized product
capsules as "weird" and supplied desktop/mobile captures of them. Supersedes
the giant tool-pill treatment above: restore plain, weight-led product rows
with compact 44px arrow controls; keep pills for Search and small navigation/
lab actions only. Remove the large rounded lab panel and calm activation to
a 240ms press/release without overshoot. Preview-only, still no screenshots,
glass, saved-state writes or production changes.

Homepage red tint discussion (2026-12-02): user asked "how about the red tint.."
after the quiet-control correction. Accent scope is not yet confirmed (small
controls versus page background); this is not approval for a new palette or
production migration. Keep the existing preview until that choice is clear.

Homepage red buttons (2026-12-02): user confirmed "red tinted buttons", not a
red canvas. Preview-only: muted red Search, pale red small navigation/lab/arrow
controls with dark red ink; dark mode uses subdued red surfaces and lighter ink.
Keep the neutral background, plain product names, compact geometry and quiet
240ms feedback. Layout switcher stays neutral. No production or glass changes.
Chromium light/dark checks at 1440/768/390/320px passed control text contrast
(>=4.5:1), neutral canvas/type, preserved localStorage, no overflow and native
Search/Enter routing (destination intercepted). The existing desktop density
inspector failure remains; tint does not constitute an all-green design audit.

Homepage neutral/highlight/avatar correction (2026-12-02): user rejected red
resting buttons; return to black/white and neutral grey, tinting only on hover,
keyboard focus or press. Search highlights muted red; small controls highlight
pale red. User requested their GitHub profile photo in the OkemoVail brand.
The supplied `github.com/okemovaikl` returns 404; verified `OkemoVail` via GitHub
API (id 179893130), matching the avatar already referenced by this site. Preview
uses that public avatar at 36px with empty alt (adjacent name) and no-referrer;
this explicitly permits a profile photo, not product screenshots or galleries.
Still preview-only, neutral canvas/type, compact controls, no saved writes.
User subsequently confirmed the intended account is `github.com/okemovail`.

Homepage Google-like search (2026-12-02): user requested the search box look
more like Google's. Preview uses one continuous neutral capsule with a leading
magnifying-glass icon, borderless native input and inset visible Search action.
No voice/image controls, Google branding or fake suggestions; keep native GET
`/search/?q=`, Enter and no-JS submission. Black/white rest, red button highlight
only; shared across A, C and the no-JS fallback, production untouched.
Chromium verified unified geometry and Search/Enter at 1440/768/390/320px
in both themes, plus no-JS Enter at 320px (destinations intercepted). Follow-up
A/C checks pass neutral rest, tinted keyboard focus/hover, Search contrast
>=4.5:1, preserved storage and no overflow. The desktop density inspector
failure remains; no Safari/WebKit verification for this revision.

Homepage red removed (2026-12-02): user requested removing the red tint.
Supersedes the red highlight preferences above: preview resting, hover, focus
and pressed states now use only neutral black/white/grey, including focus rings
and the inherited skuo accent. Search keeps one crisp ring without an extra
shared shadow. Keep the Google-like search, GitHub avatar, compact controls,
quiet animation and all existing preview-only scope restrictions unchanged.
Chromium light/dark at 1440/768/390/320px passed neutral rest/hover/focus/press
and focus-ring checks, control contrast >=4.5:1, preserved storage, no overflow,
reduced-motion cancellation and intercepted native Search/Enter routing.
The existing desktop density inspector failure remains; Safari/WebKit unverified.

Homepage theme icons (2026-12-02): user requested the light/dark button swap
between sun and moon. Preview shows moon in light mode (switch to dark), sun
in dark mode (switch to light); CSS follows the same root `.dark` state used
by the existing accessible action label. Keep the 44px neutral button, quiet
feedback and in-memory-only preference. Production navigation is unchanged.
Chromium initial light/dark at 1440/768/390/320px verifies one correct icon,
matching action label, centered 22px glyph in the 44px target, click/Enter/Space,
rapid reversal, layout switching, preserved storage and no overflow. Existing
desktop density inspector failure remains; no Safari/WebKit check for this change.

Website flat expansion request (2026-12-02): user requested carrying the
approved neutral homepage direction across the website, explicitly excluding
Aion for now, and discussing a human name "like Claude". Direction is flat
black/white/grey, compact controls, neutral feedback, Satoshi weight contrast
and sun/moon destination icons. Exact Aion exclusion (chat, landing, embedded
AI panels), preview-versus-production rollout and naming target/choice are
being clarified before broad edits. Shared CSS also styles chat: do not change
root tokens or shared navigation in a way that silently restyles excluded pages.
Preserve existing local work, standalone Liquid Design library/docs and C Quest
until any changed scope is explicit. No name, backend model id, personality,
publication or git push change has been approved. Initial name suggestions
were Elliot, Theo and Rory; these are proposals, not a selected rename.
User rejected those as too familiar and requested a more niche, less famous
human name. Next proposals: Ivo, Oren, Eamon and Celyn; no name selected and
no implementation rename authorized yet.
User rejected that second set too. Naming remains exploratory; no rename.
User selected Lorne as the human-facing name and now wants a separate model
name in the pattern "Claude Opus". Lorne is a naming decision only: prior
instruction not to touch Aion still applies; no UI/backend id/personality
rename or deployment is authorized. Model-name choice remains open.
User selected Cadence 2.5 as the model name: full public naming is
"Lorne Cadence 2.5" (Lorne assistant/brand; Cadence model; 2.5 version).
This establishes naming, not model capabilities or an implemented rename.
Do not touch Aion UI, backend ids, checkpoints or personality until separately
authorized; website rollout/exclusion clarification remains pending.
User subsequently authorized setting these names and requested git push.
Current task is public-label rename only: Lorne assistant, Cadence 2.5 model.
Keep SAGA/saga-0.7b API compatibility, checkpoints, saved personalities and
actual generation prompts unchanged; no capability or architecture upgrade
is implied. Site-wide flat redesign remains pending, not bundled into rename.
Stage only task-specific hunks, preserving earlier edits and preview-only work.
GitHub HTTPS push preflight failed: no credentials available in this session.
Rename applied locally across chat, AI landing, root links, Word and version
page; preview labels updated locally but excluded from publication. Separate
`window.ASSISTANT_NAME = 'Lorne'` from model `name: 'Cadence 2.5'`; IDs remain.
Six branding checks pass against both local files and isolated rename-only
snapshot. Local personality suite: 12 pass; served 8771 identity check: 13 pass
(live inference skipped). Chromium 1440/390px light/dark verifies en/zh reply
placeholders, model label, custom prompt retention, landing native GET handoff
and Word open/reset (API mocked; no live inference/production claim).
Reviewed rename-only contents for 15 files are staged without prior local fixes,
line-ending-only changes, preview, CSS, Liquid Design or package changes.
Commit failed because Git author name/email is unset. No commit or push created
for the rename; HTTPS authentication is also absent. Do not infer identity or
change global Git config. Request repo author identity and local authentication.
Direct GitHub upload follow-up (2026-12-03): user requested uploading directly
instead of configuring a local Git author. `/usr/bin/gh` is now installed but
`gh auth status` confirms no signed-in account. Started browser/device login;
user approval is pending. After authentication, a scoped GitHub API upload may
use the authenticated account's server-side author defaults; no local/global
Git identity change is needed. No rename commit, remote upload or deployment
has occurred. Preserve the reviewed 15-file staged rename and unrelated work.
Direct upload completed (2026-12-03): browser login succeeded as OkemoVail.
GitHub API resolved the origin repository to `OkemoVail/web`; remote branch
`chore/repo-cleanup` was still b360133 and differs from local HEAD in layout
and features. Ported naming onto that exact remote base rather than uploading
whole local files: retained the carousel, original film/styles and inline
thinking label; did not add the absent thinking-words module or publish the ten
unpublished local commits. Six branding checks pass for both local and remote
layouts; isolated remote-base Chromium 1440/390 light/dark covers chat labels,
API ID, en/zh reply placeholders, three-slide landing/link and Word open/reset
(API mocked; no inference/production claim). API created rename-only commit
`a21b42781abde28ea1b2046ce7ecd487d4253378` (14 files), advanced the existing
branch without force, and verified all uploaded bytes. GitHub used the signed-in
account's author defaults; no local/global Git identity was configured.
Fetched the remote update: local HEAD remains f96eed5 and task-specific staged
work/previews are preserved. Branches now diverge; reconcile deliberately before
any later push, never force-push over the remote rename. `main` and live website
deployment were not changed or verified. gh reported plaintext credential storage
because no secure credential store was available; do not print its token.

Live naming merge (2026-12-03): user requested "remerge to live website".
Confirmed GitHub Pages source is `main` and the production custom domain also
uses the Cloudflare Pages integration (`okemo`); the prior main SHA 1b890bd
matches GitHub Pages bytes and the custom domain's state.js. Cloudflare adds
analytics to served HTML, so raw HTML is not byte-identical. Applied the scoped
rename to main's newer film-led landing and existing thinking-words module;
kept its styles, film/media, API IDs, generation prompts and saved personalities.
Six main-snapshot branding checks and Chromium 1440/390 light/dark checks pass
(API mocked, GET destination intercepted); local personality suite stays 12 pass.
GitHub API created real two-parent merge commit
`34027a9a4286454134d37ada325625bafeb1ff0e` (parents 1b890bd and a21b427),
verified 15 changed files/bytes and advanced `main` without force. No local
branch, index, Git identity, previews, Liquid Design or cgame changes were
published. Fetched main's update; local HEAD/index remain preserved and divergent.
GitHub Pages and Cloudflare Pages builds started for 34027a9; deployment and
custom-domain label verification remain pending until explicitly recorded below.
Live verification completed (2026-12-03): GitHub Pages build/deploy and Cloudflare
Pages both report success for 34027a9. Actual `https://okemovail.com` Chromium
1440/390 light/dark checks show Lorne on Home/AI/Word, Cadence 2.5 in chat,
en/zh reply placeholders, preserved isolated saved personality, the existing
thinking module and film-led landing. All eight changed JS assets actually
served by the custom domain match the merged release bytes. API was mocked and
video requests blocked: this verifies deployed frontend branding, not live
inference, model adherence, media playback or Safari. A separate no-query check
of ordinary `/`, `/AI/`, `/AI/chat.html` (redirects to `/AI/chat`) and `/word/`
also passes names. Local staged work, previews and unpublished commits remain.
Local launch (2026-12-03): user requested launching a local web page. Started
a loopback-only static server for this working tree at `http://127.0.0.1:8771/`
and opened that homepage in the existing Chrome session; HTTP 200 confirmed.
This serves current local files (including unpublished edits), not a pristine
production snapshot. No backend was started and no site files were published.
Homepage visibility correction (2026-12-03): user reported the homepage changes
were not visible after local launch. The opened `/` serves `index.html`, not
the separately approved flat preview; HTTP checks reproduce that distinction.
Opened `http://127.0.0.1:8771/home-prototype.html?variant=a` in existing Chrome.
Chromium confirms visible refined directory, Lorne label, 999px-radius search,
theme control and no product images. No homepage migration or publication was
requested or performed; keep production `index.html` and preview scope separate.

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

Tailwind scans `./*.html`, `./AI/*.html`, and `./src/**/*.{html,js,jsx,ts,tsx}` (see `tailwind.config.js`). No bundler. Open HTML files directly in a browser; dependency-free chat personality regressions run with `npm test`.

### Chat personality contract (2026-12-02)

The reported failure was at `http://127.0.0.1:8771/AI/`, serving this repo,
not the copied frontend at `api.okemovail.com`. Always confirm the actual
page origin and served scripts before diagnosing or claiming a deployment.
`AI/index.html` hands its composer query to `AI/chat.html`.

Every chat turn must send the current saved `settings.systemPrompt` in the
explicit request `personality` field. The backend ignores legacy client
system messages; putting personality only there silently disables it.
An explicit blank stays blank. The backend now always keeps its Lorne Cadence
base identity and appends personality as style guidance, not as an identity
replacement (2026-12-04). Qwen remains the honestly disclosed underlying model.
Boot, login/cloud restore and server-preset refresh must not silently replace
a selected personality. Server presets may refresh the choices, not the saved selection.

Run `npm test` before changing/syncing chat, settings, profile or boot code.
`.github/workflows/chat-personality.yml` runs this contract on pushes and PRs
without model downloads, account access or emails. For the actual local site:

```bash
AION_PERSONALITY_SITE_URL=http://127.0.0.1:8771 npm run test:chat-personality
```

Optional live inference: add `AION_PERSONALITY_LIVE_URL=http://127.0.0.1:8001`.
That is a model smoke test, not proof of perfect personality adherence.
December 2 follow-up: 8771 files matched this repo, and five isolated
regression mutations were rejected. One optional live check failed the Saga
brevity limit despite receiving the correct personality; do not claim this
transport fix guarantees model obedience or loosen the check to hide drift.
Version changed scripts in `AI/chat.html` and update its version assertion
in `test-chat-personality.cjs`. Never overwrite the entire backend frontend
with this repo: its website tools, auth and latency changes differ. Port
changes additively and verify both origins. No publication/push is implied.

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
short status labels Saga writes (Claude-style "Pondering…").
`AI/js/thinking-words.js` (loaded after `streaming.js`). The first version
requested labels on every send; that competed with the reply for the same
model and made generation very slow, so NEVER request on the send path.
Now: `startThinkingWords()` (sync, in `sendMessage`) draws 3 labels from a
localStorage pool (`vail_thinking_words`, per language, max 30) topped up
with a built-in seed list, and aborts any in-flight refill.
`refillThinkingWords()` runs from `finalizeLastAIMessage` 1.5s after a reply
ends, only if nothing is generating, and asks Saga for 12 more (always when
the pool has <9, else 25% of the time). Labels are one word, letters only,
max 10 chars (longer ones are dropped, not cut). Each `chat-thinking-shimmer`
`animationiteration` swaps to the next label (rise + blur fade) for 3
passes, then holds the last. `render()` reads `window.thinkingLabel()`.

Desktop hamburger removed (2026-10-28, user): collapsing the sidebar on
desktop no longer shows `#menu-toggle-btn` in the conversation header; the
collapsed rail's own Open button reopens it. A `min-width: 768px` rule after
the `.chat-library-header` block in `src/site.css` hides it; mobile keeps it.
Cache version `site.css?v=20261028-no-desktop-hamburger`.

Mobile sidebar pill (2026-10-28, user): in the mobile drawer the
search/collapse pill lays its buttons out in flow (desktop positions them
absolutely), so with `padding: 0` the search button sat flush left (0px) and
collapse 8px from the right. A `max-width: 767px` rule next to the
`.sb-tools-dock > .chat-sidebar-actions` block gives the pill 4px padding,
matching desktop's 4px insets. Cache version `site.css?v=20261028-mobile-pill`.

Mobile composer pill (2026-10-28, user: "not a true pill on mobile"): the
mobile compact composer is ~61px tall but had `border-radius: 29px`, leaving
a short straight edge on each side. The `max-width: 767px` composer rule now
uses 31px (the engine clamps the glass to 30.5px = half height); multiline
keeps 20px. Drawer bottom row was already true pills (profile 24px on 48px,
Settings circle) and the 36px card is concentric with them (24px + 12.6px
inset). Cache version `site.css?v=20261028-mobile-radius`.

Liquid Design click flash (2026-10-25): clicking Liquid Design flashed because
browsers kept cached copies of `glass-shell.js`/`glass-shell-controls.js`
(`?v=20261014-word-stretch-6`) and the homepage `nav.js`
(`?v=20261022-no-scroll-tint`) from before the docs route existed. The old
shell did not know `/liquid-design/index.html`, so it tore down and did a full
page load (white/black flash), and the old Tools action still went to
`/design.html`. Fix: bumped those tags to `?v=20261025-liquid-docs` in
`glass-shell.html` and `index.html`. Rule: when changing shell routes or nav
links, bump these query versions too.

Send animation "rise and settle" (2026-10-28, user asked for a new one):
`AI/js/send-morph.js` no longer uses `motionGhost`'s sideways-whip arc. A
fixed clone of the new user bubble starts at the composer's right/bottom
edge (small, squashed, blurred, transparent), stretches tall as it lifts,
overshoots its slot by ~7px, squashes on landing and settles over 640ms.
Transform origin is the bubble's tail corner (bottom-right); transform,
opacity and filter only. A timeout removes the ghost if a render() replaces
the target mid-flight. Same reduced-motion/webdriver guards; tests must
override `navigator.webdriver` to see it. Astra still uses `motionGhost`.
Cache version `send-morph.js?v=20261028-rise`.


C Quest browser publication (2026-11-29): user requested a new `/cgame/`
folder and git push, explicitly choosing playable-in-browser hosting. Preserve
the independent Linux game at `/home/okemo/Projects/c-quest`. The browser port
uses self-hosted binji/wasm-clang at 648c4a89997a351eef75cdaec3ef5b89d4937dec,
Clang C17, worker compilation, and disposable per-test WASM/memfs execution.
First compile downloads ~53 MB; source/stdin stay on-device. Vendor Clang is
split below common 25 MiB asset limits. All extra grading inputs are static and
inspectable, not private. This vintage toolchain has no UBSan and incomplete
WASI; passing checks is not proof of memory safety. See cgame/README.md and
cgame/VALIDATION.md for actual verification and limits. The self-contained
game intentionally retains its previously approved workstation CSS and avoids
the site navigation/glass shell; do not restyle the main website for this port.
Local-only tests: tests/cgame-browser.mjs and tests/cgame-{state,editor}.test.mjs;
never use a real player's profile. Stage only cgame/ for this publication, not
this already-modified notes file or unrelated website edits. Current branch
chore/repo-cleanup already had nine unpublished commits before the new game.
Browser validation passed on 2026-11-29: Chromium, Firefox 150.0.2 and WebKit
26.4 each completed the real 40-mission UI campaign and all 218 coding cases,
reached 4,475 XP, and restored eight systems; 195 grouped runtime/UX/axe checks
and 11 frontend logic tests passed. Physical mobile performance remains untested.
Retry harness must explicitly navigate to signal-01 when sharing a completed
save; a new tab otherwise resumes the final mission by design. Local static
preview is 127.0.0.1:8771/cgame/ (8080 is a live-reload server and can destroy
test execution contexts). Actual production deployment branch is not confirmed;
do not equate a successful git push with live /cgame/ availability.
Scoped cgame-only commit created: f96eed53f62934e1a0b2dff7c4394b6f71b75ef2.
Push attempted but blocked by absent GitHub HTTPS credentials (cannot read
Username); no gh, SSH directory/agent, credential helper or GH/GITHUB token
is configured in this environment. Do not claim published: remote remains
b360133 on chore/repo-cleanup; https://okemovail.com/cgame/ still returned 404.
Use authenticated git push origin chore/repo-cleanup after user signs in;
do not request secrets in chat or change remotes/global identity speculatively.
