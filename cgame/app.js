import {freshSave, loadSave, validateSave, STORAGE_KEY, isUnlocked, nextMission, totalXP, rankFor, streakDays, recordCompletion} from './state.js';
import {escapeHTML as e, highlightC, wireEditor} from './editor.js';
import {reference} from './reference.js';
import {api} from './compiler.js';

const $ = (selector, root = document) => root.querySelector(selector);
const app = $('#app');
const dialog = $('#dialog');
let curriculum, save, health, storageBlocked = false, editor;
let menuOpen = false, route, running = false;
const outputs = new Map();
let labOutput = null;
let saveGeneration = 0;
const concealedClues = new Set();
let toastTimer;
const defaultLab = '#include <stdio.h>\n\nint main(void) {\n    puts("Hello, Kestrel!");\n    return 0;\n}\n';

const icons = {
  missions: '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/>',
  ship: '<path d="m12 3 6 8-1 7-5-2-5 2-1-7 6-8Zm0 13v5M5 12l-2 6 4-1m12-5 2 6-4-1"/>',
  lab: '<path d="M9 3h6M10 3v6L4 19a1 1 0 0 0 1 2h14a1 1 0 0 0 1-2L14 9V3M7 15h10"/>',
  book: '<path d="M12 5v15M12 5C9 3 5 3 3 4v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-2-1-6-1-9 1Z"/>',
  arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  lock: '<rect x="6" y="10" width="12" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  play: '<path d="m8 4 12 8-12 8V4Z"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',
  hint: '<path d="M9 18h6m-5 3h4M9 15c0-2-3-3-3-7a6 6 0 0 1 12 0c0 4-3 5-3 7H9Z"/>',
};
function icon(name) { return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.arrow}</svg>`; }
const codeBlock = code => `<pre class="example"><code>${highlightC(code)}</code></pre>`;
const doneCount = () => curriculum.missions.filter(m => save.completed[m.id]).length;
const chapterMissions = id => curriculum.missions.filter(m => m.chapterId === id);
const chapterDone = id => chapterMissions(id).filter(m => save.completed[m.id]).length;
const current = () => curriculum.missions.find(m => m.id === route.id);
const chapterOf = mission => curriculum.chapters.find(c => c.id === mission?.chapterId);

function toast(text) {
  $('#toast').textContent = text;
  $('#toast').classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $('#toast').classList.remove('visible'), 5500);
}
function persist() {
  if (storageBlocked) return;
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(save)); }
  catch { storageBlocked = true; toast('Browser storage is unavailable or full. Export your progress from Ship log so it is not lost.'); }
}

function parseRoute() {
  const hash = location.hash.slice(1);
  if (hash === 'log' || hash === 'lab') return {view: hash};
  const id = hash.startsWith('mission/') ? decodeURIComponent(hash.slice(8)) : save.lastMission;
  if (id && isUnlocked(curriculum.missions, save, id)) return {view: 'missions', id};
  return {view: 'missions', id: nextMission(curriculum.missions, save).id};
}
function go(hash) {
  menuOpen = false;
  if (location.hash === `#${hash}`) { route = parseRoute(); render(); }
  else location.hash = hash;
}

// Each subsystem derives its state from the same completion data as the mission list.
function shipSchematic(compact = false) {
  const points = [[170, 67], [170, 291], [170, 118], [100, 207], [240, 207], [170, 169], [170, 222], [170, 338]];
  return `<svg class="ship-drawing ${compact ? 'compact' : ''}" viewBox="0 0 340 400" role="img" aria-label="Kestrel spacecraft schematic: ${curriculum.chapters.filter(c => chapterDone(c.id) === chapterMissions(c.id).length).length} of ${curriculum.chapters.length} systems restored">
    <path class="ship-outline" d="m170 26 34 54 7 52 49 47 25 77-53-17-12 48 12 60-34-13-28 24-28-24-34 13 12-60-12-48-53 17 25-77 49-47 7-52 34-54Z"/>
    <path class="ship-detail" d="M170 28v330M136 80h68M129 132h82M122 239h96M120 287h100M135 334h70M129 145l-36 105m118-105 36 105M142 357l-6 22m34-20v32m28-34 6 22"/>
    ${curriculum.chapters.map((c, i) => {
      const n = chapterDone(c.id), total = chapterMissions(c.id).length;
      const [x, y] = points[i] || [170, 60 + i * 35];
      const status = n === total ? 'restored' : n > 0 ? 'partial' : '';
      return `<g class="ship-system ${status}"><title>${e(c.system || c.title)}: ${n}/${total} missions</title><circle cx="${x}" cy="${y}" r="${compact ? 7 : 10}"/><path d="m${x - 3} ${y} 2 2 4-4"/></g>`;
    }).join('')}
  </svg>`;
}

function sidebar() {
  const count = doneCount(), total = curriculum.missions.length;
  const mission = current() || nextMission(curriculum.missions, save);
  const activeChapter = mission.chapterId;
  return `<aside class="sidebar ${menuOpen ? 'open' : ''}" aria-label="Game navigation">
    <a class="brand" href="#mission/${nextMission(curriculum.missions, save).id}"><img src="./mark.svg" width="36" height="36" alt=""><span>C Quest<small>Kestrel recovery program</small></span></a>
    <nav class="main-nav" aria-label="Workstation">
      <a href="#mission/${save.lastMission && isUnlocked(curriculum.missions, save, save.lastMission) ? save.lastMission : nextMission(curriculum.missions, save).id}" ${route.view === 'missions' ? 'aria-current="page"' : ''}>${icon('missions')}Missions</a>
      <a href="#log" ${route.view === 'log' ? 'aria-current="page"' : ''}>${icon('ship')}Ship log</a>
      <a href="#lab" ${route.view === 'lab' ? 'aria-current="page"' : ''}>${icon('lab')}Free lab</a>
    </nav>
    <div class="campaign-nav"><div class="nav-label">Recovery campaign <span>${count}/${total}</span></div>
    ${curriculum.chapters.map((c, i) => {
      const missions = chapterMissions(c.id), n = chapterDone(c.id), unlocked = missions.some(m => isUnlocked(curriculum.missions, save, m.id));
      const open = route.view === 'missions' && c.id === activeChapter;
      return `<details class="chapter-nav" ${open ? 'open' : ''}><summary><span class="chapter-status ${n === missions.length ? 'restored' : ''}">${n === missions.length ? icon('check') : !unlocked ? icon('lock') : `<span>${i + 1}</span>`}</span><span>${e(c.system || c.title)}</span><small>${n}/${missions.length}</small></summary>
        <div class="mission-links">${missions.map(m => {
          const available = isUnlocked(curriculum.missions, save, m.id), completed = Boolean(save.completed[m.id]);
          return available ? `<a href="#mission/${e(m.id)}" ${m.id === route.id ? 'aria-current="step"' : ''}><span class="mission-dot ${completed ? 'done' : ''}"></span><span>${e(m.title)}</span>${completed ? icon('check') : ''}</a>` : `<div class="locked-mission"><span class="mission-dot"></span><span>${e(m.title)}</span>${icon('lock')}</div>`;
        }).join('')}</div></details>`;
    }).join('')}</div>
    <div class="sidebar-ship">${shipSchematic(true)}<div><strong>Kestrel</strong><span>${count === total ? 'Ready for home' : 'Awaiting repairs'}</span></div><div class="small-progress"><span style="width:${count / total * 100}%"></span></div></div>
    <button class="reference-button" data-action="reference">${icon('book')} C field guide</button>
    <p class="local-note">Your browser. Your pace. No lives lost.</p>
  </aside>`;
}

function header() {
  const count = doneCount(), xp = totalXP(curriculum.missions, save);
  let breadcrumb = route.view === 'lab' ? 'Free lab' : route.view === 'log' ? 'Ship log' : chapterOf(current()).title;
  return `<header class="topbar"><button class="menu-button" data-action="menu" aria-label="${menuOpen ? 'Close' : 'Open'} navigation" aria-expanded="${menuOpen}">${icon(menuOpen ? 'close' : 'menu')}</button>
    <a class="mobile-brand" href="#mission/${nextMission(curriculum.missions, save).id}"><img src="./mark.svg" width="26" height="26" alt="">C Quest</a>
    <div class="breadcrumb"><span>Kestrel</span><span class="slash">/</span><strong>${e(breadcrumb)}</strong></div>
    <div class="header-progress"><span class="status-dot"></span><span>${health?.ok ? 'Browser C compiler' : 'Compiler unavailable'}</span></div>
    <div class="rank"><span>${rankFor(count, curriculum.missions.length)}</span><strong>${xp.toLocaleString()} XP</strong></div>
  </header>`;
}

function missionView() {
  const m = current(), c = chapterOf(m), completed = Boolean(save.completed[m.id]);
  const localIndex = chapterMissions(c.id).findIndex(x => x.id === m.id) + 1;
  return `<div class="title-row"><div><h1>${e(m.title)}</h1><p>${e(c.system || c.title)} repair · Mission ${localIndex} of ${chapterMissions(c.id).length} · ${m.type === 'quiz' ? 'Knowledge check' : 'Write real C'}</p></div><div class="mission-reward">${completed ? `${icon('check')} Completed` : `${m.xp} XP on completion`}</div><button class="secondary mobile-jump" data-action="jump-work">${m.type === 'quiz' ? 'Go to question' : 'Go to editor'}${icon('arrow')}</button></div>
    ${!health?.ok ? `<div class="notice">This browser cannot run the compiler. Enable WebAssembly and Web Workers, or try a recent desktop browser. You can still read lessons and complete knowledge checks. <button data-action="health" class="text-button">Check again</button></div>` : ''}
    <div class="mission-workspace">
      <section class="briefing" aria-label="Mission briefing">
        <div class="story"><h2>Bring Kestrel home.</h2><p>${e(m.story)}</p></div>
        <div class="objective"><h2>Your mission</h2><p>${e(m.objective)}</p></div>
        ${m.type === 'code' ? '<details class="mission-contract"><summary>Input & grading rules</summary><p>Numeric input tokens fit in their requested C type. Validate the narrower ranges stated in this mission. scanf is not a complete overflow-safe parser; trailing input follows the mission’s stated rules.</p><p>Write the shown spacing and newlines. Checks forgive trailing whitespace and final empty lines. They verify results, not whether you used the requested variables, functions, or memory-ownership design: practice those requirements too.</p><p>All checks are bundled with this browser game. Extra checks are concealed in the interface, not secret or tamper-proof.</p></details><details class="mission-contract"><summary>Browser compiler & limits</summary><p>Real Clang C17 compiles to WebAssembly on your device. First run downloads about 53 MB. No source or input is uploaded. Each check has 2 seconds to run; files live only in temporary memory.</p><p>This version has no undefined-behavior sanitizer. Invalid pointers and other C mistakes are not reliably diagnosed; passing checks does not prove memory safety. Recent desktop browsers are recommended.</p></details>' : ''}
        <div class="lessons"><h2>Before you begin</h2>${m.lesson.map(l => `<article><h3>${e(l.title)}</h3><p>${e(l.text)}</p>${l.code ? codeBlock(l.code) : ''}</article>`).join('')}</div>
        <div class="hints" id="hints"><h2>Need a nudge?</h2><p>Get one clue at a time. Hints don’t reduce your XP.</p>${hintMarkup(m)}
        </div>
        <div class="concepts">${m.concepts.map(x => `<span>${e(x)}</span>`).join('')}</div>
      </section>
      <div class="workbench">${m.type === 'code' ? codeWorkbench(m) : quizWorkbench(m)}<div id="completion">${completed ? completionMarkup(m, 0) : ''}</div></div>
    </div>`;
}

function hintMarkup(m) {
  const used = save.hints[m.id] || 0;
  const concealed = concealedClues.has(m.id);
  return `${concealed && used ? '<p class="muted">Revealed clues are hidden for this practice attempt.</p>' : m.hints.slice(0, used).map((h, i) => `<div class="hint"><strong>Clue ${i + 1}</strong><p>${e(h)}</p></div>`).join('')}
    ${used ? `<button class="text-button" data-action="toggle-clues">${concealed ? 'Show revealed clues' : 'Hide clues for practice'}</button>` : ''}
    ${used < m.hints.length ? `<button class="secondary" data-action="hint">${icon('hint')}${used ? 'Another clue' : 'Reveal first clue'}<span>${used}/${m.hints.length}</span></button>` : '<p class="muted">All clues revealed. Try translating them into code.</p>'}`;
}

function editorMarkup(label = 'C source code') {
  return `<div class="editor-shell"><div class="editor-title"><span class="file-label">main.c</span><span class="file-language">C17</span><span class="draft-status">${storageBlocked ? 'Not saved' : 'Draft saved locally'}</span></div>
    <div class="code-editor"><pre class="line-numbers" aria-hidden="true"></pre><pre class="code-highlight" aria-hidden="true"></pre><textarea id="code-input" aria-label="${label}" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off" maxlength="30000"></textarea></div>
    <div class="editor-footer"><span class="editor-help">Ctrl + Enter to run. Ctrl + M enables Tab indentation.</span><span class="cursor-position">Ln 1, Col 1</span></div></div>`;
}

function codeWorkbench(m) {
  const result = outputs.get(m.id);
  return `${editorMarkup()}<div class="run-toolbar"><button class="primary" data-action="run" ${running || !health?.ok ? 'disabled' : ''}>${icon('play')}${running ? 'Compiling & testing…' : 'Run & test'}</button><button class="text-button" data-action="reset-code">Reset code</button><button class="text-button download-code" data-action="download-code">${icon('download')}Save .c file</button></div>
    <section class="console" aria-labelledby="console-title"><div class="console-heading"><h2 id="console-title">Test console</h2><span>${m.tests?.length || 0} ${(m.tests?.length || 0) === 1 ? 'example' : 'examples'} + extra checks</span></div>${outputNotice(result, save.drafts[m.id] ?? m.starter)}<div id="output">${result ? resultMarkup(result) : initialTests(m)}</div></section>`;
}
function outputNotice(result, source, stdin) {
  const stale = result && (result.submittedSource !== source || (stdin !== undefined && result.submittedStdin !== stdin));
  return `<p class="output-notice" ${stale ? '' : 'hidden'}>${stale ? 'Draft or input changed. The feedback below is from the previous run; run again to check this version.' : ''}</p>`;
}
function initialTests(m) {
  return `<p class="console-intro">Write your repair, then run it against the ship’s checks. Each test starts a fresh program.</p>
    ${(m.tests || []).map(t => `<details class="test-case"><summary><span class="test-marker"></span>${e(t.name)}<span class="test-state">Not run</span></summary><div class="test-detail"><div><h3>Input (stdin)</h3><pre>${t.stdin ? e(t.stdin) : 'No input'}</pre></div><div><h3>Expected output</h3><pre>${e(t.expected)}</pre></div></div></details>`).join('')}`;
}
function resultMarkup(result) {
  const passed = result.status === 'passed', results = result.results || [];
  return `<div class="result-summary ${passed ? 'pass' : 'fail'}"><strong>${passed ? icon('check') + 'Checks passed' : result.status === 'compile_error' ? 'Fix the compiler error' : result.status === 'timeout' ? 'Program stopped: time limit' : result.status === 'unavailable' ? 'Compiler unavailable' : 'Keep going — check the feedback'}</strong><p>${e(result.message || (passed ? 'Your repair works on all test cases.' : 'Read the first error and try a small change.'))}</p></div>
    ${result.compilerOutput ? `<details class="compiler-feedback" ${result.status === 'compile_error' ? 'open' : ''}><summary>Compiler ${result.status === 'compile_error' ? 'errors' : 'messages'}</summary><pre>${e(result.compilerOutput)}</pre></details>` : ''}
    ${results.map(t => `<details class="test-case ${t.passed ? 'passed' : 'failed'}" ${!t.passed ? 'open' : ''}><summary><span class="test-marker">${t.passed ? icon('check') : ''}</span><span>${e(t.name)}${t.hidden ? ' · Extra check' : ''}</span><span class="test-state">${t.passed ? 'Passed' : 'Failed'}</span></summary><div class="test-detail">${!t.hidden && typeof t.expected === 'string' ? `<div><h3>Expected</h3><pre>${e(t.expected) || '(empty output)'}</pre></div>` : ''}<div><h3>Actual output</h3><pre>${e(t.actual || '') || '(empty output)'}</pre></div>${t.stderr ? `<div class="stderr"><h3>Runtime feedback</h3><pre>${e(t.stderr)}</pre></div>` : ''}${t.exitCode ? `<p class="muted">Program exit code: ${e(t.exitCode)}</p>` : ''}${t.hidden && !t.passed ? '<p class="muted">Try a boundary value or a different input. Your program must handle more than the examples.</p>' : ''}</div></details>`).join('')}`;
}

function quizWorkbench(m) {
  const answered = save.quizAnswers[m.id], result = outputs.get(m.id) || (answered !== undefined ? {correct: answered === m.answer} : null);
  return `<section class="quiz-panel"><div class="quiz-heading">${icon('book')}Knowledge check</div><h2>Your call</h2><p class="quiz-question">${e(m.question)}</p><p class="muted">Think it through before you choose. You can try again.</p><form id="quiz-form"><fieldset><legend class="sr-only">Choose your answer</legend>${m.options.map((option, i) => `<label class="quiz-option"><input type="radio" name="answer" value="${i}" ${answered === i ? 'checked' : ''}><span>${e(option)}</span></label>`).join('')}</fieldset><button type="submit" class="primary">Check answer ${icon('arrow')}</button></form><div id="quiz-feedback" aria-live="polite">${result ? quizFeedback(m, result.correct) : ''}</div></section>
    <div class="study-note"><h2>Build a mental model</h2><p>C rewards understanding what the machine actually does. Say your reasoning out loud, then check it against the explanation.</p><button class="text-button" data-action="reference">Open C field guide ${icon('arrow')}</button></div>`;
}
function quizFeedback(m, correct) { return `<div class="result-summary ${correct ? 'pass' : 'fail'}"><strong>${correct ? 'Exactly right.' : 'Not quite. Try another explanation.'}</strong><p>${e(correct ? m.explanation : 'Revisit the lesson and consider each option. Your progress and XP are safe.')}</p></div>`; }

function completionMarkup(m, earned) {
  const index = curriculum.missions.findIndex(x => x.id === m.id), next = curriculum.missions[index + 1];
  const chapter = chapterOf(m), repaired = chapterDone(chapter.id) === chapterMissions(chapter.id).length;
  return `<section class="completion-panel"><div class="completion-title">${icon('check')}<h2>${!next ? 'Kestrel is ready for home.' : repaired ? `${e(chapter.system || chapter.title)} restored.` : 'Repair accepted.'}</h2>${earned ? `<span>+${earned} XP</span>` : ''}</div><p>${e(m.debrief)}</p>${!next ? '<p>You finished the campaign—not the journey. Rebuild the final project in Free lab, change the requirements, and explain your pointers and ownership choices.</p>' : ''}<button class="primary" data-action="next" data-id="${next?.id || ''}">${next ? 'Next mission' : 'Open ship log'}${icon('arrow')}</button><span class="muted">${!next ? 'Your saved code is always replayable.' : 'Completed missions stay open for practice.'}</span></section>`;
}

function logView() {
  const count = doneCount(), total = curriculum.missions.length, xp = totalXP(curriculum.missions, save);
  const repaired = curriculum.chapters.filter(c => chapterDone(c.id) === chapterMissions(c.id).length).length;
  const n = nextMission(curriculum.missions, save);
  const completed = curriculum.missions.filter(m => save.completed[m.id]);
  const review = completed.filter(m => (save.hints[m.id] || 0) >= 2 || (save.attempts[m.id] || 0) >= 3).slice(-6).reverse();
  return `<div class="title-row"><div><h1>Ship log</h1><p>${count === total ? 'All systems restored. Keep your skills flight-ready.' : 'Every working program brings Kestrel closer to home.'}</p></div><button class="primary" data-action="resume">${count === total ? 'Revisit final mission' : 'Continue campaign'}${icon('arrow')}</button></div>
    <div class="log-grid"><section class="ship-panel"><div class="panel-heading"><h2>Kestrel systems</h2><span>${repaired}/${curriculum.chapters.length} restored</span></div>${shipSchematic()}<div class="ship-legend"><span><i class="legend-dot restored"></i>Restored</span><span><i class="legend-dot partial"></i>In repair</span><span><i class="legend-dot"></i>Offline</span></div><p class="muted">Survey vessel · Recovery route: your first C program to a working flight report.</p></section>
      <div class="log-details"><section class="stats-strip"><div><span>Missions completed</span><strong>${count}<small> / ${total}</small></strong></div><div><span>Experience earned</span><strong>${xp.toLocaleString()}<small> XP</small></strong></div><div><span>Practice streak</span><strong>${streakDays(save.activity)}<small> days</small></strong></div></section>
      <section class="systems-list"><div class="panel-heading"><h2>Recovery manifest</h2><span>${rankFor(count, total)}</span></div>${curriculum.chapters.map(c => { const num = chapterDone(c.id), list = chapterMissions(c.id), available = list.find(m => !save.completed[m.id] && isUnlocked(curriculum.missions, save, m.id)) || list.find(m => save.completed[m.id]); return `<div class="system-row"><div><strong>${e(c.system || c.title)}</strong><p>${e(c.title)}</p></div><div class="system-progress"><span>${num}/${list.length}</span><div class="small-progress"><span style="width:${num / list.length * 100}%"></span></div></div>${available ? `<a href="#mission/${e(available.id)}" class="text-button">${num === list.length ? 'Replay' : 'Repair'}${icon('arrow')}</a>` : `<span class="muted system-lock">${icon('lock')}Locked</span>`}</div>`; }).join('')}</section></div></div>
    <div class="log-bottom"><section class="review-panel"><h2>Make it stick</h2><p>${review.length ? 'These repairs took a few attempts or extra clues. Rebuild them without hints to strengthen the skill.' : count ? 'Good repairs. Pick a completed mission and rebuild it from memory—then explain why each line works.' : 'Your first task is waiting. Start with the signal system; you don’t need any C experience.'}</p>${(review.length ? review : completed.slice(-3).reverse()).map(m => `<a class="review-row" href="#mission/${e(m.id)}"><span>${e(m.title)}<small>${e(m.concepts.join(' · '))}</small></span>${icon('arrow')}</a>`).join('')}${!count ? `<a href="#mission/${n.id}" class="text-button">Start first mission ${icon('arrow')}</a>` : ''}</section>
      <section class="save-panel"><h2>Your progress, your device</h2><p>Drafts and completed missions are saved in this browser. Export a backup before clearing browser data or changing devices.</p>${storageBlocked ? '<p class="notice">Browser saving is unavailable. Export now to keep your work.</p>' : ''}<div class="button-row"><button class="secondary" data-action="export">${icon('download')}Export save</button><button class="secondary" data-action="import">Import save</button></div><button class="danger text-button" data-action="reset-progress">Reset campaign progress</button><p class="small muted">No account, tracking, subscriptions, or time-pressure mechanics.</p></section></div>`;
}

function labView() {
  return `<div class="title-row"><div><h1>Free lab</h1><p>A real C17 scratchpad. No missions, no scores—just experiment.</p></div><button class="secondary" data-action="reference">${icon('book')}Field guide</button></div>
    <p class="muted">Clang runs on your device; first run downloads about 53 MB. No source upload. Programs have a 2-second limit and no undefined-behavior sanitizer.</p>
    <div class="lab-grid"><div class="workbench">${editorMarkup('Free lab C source code')}<div class="run-toolbar"><button class="primary" data-action="run" ${running || !health?.ok ? 'disabled' : ''}>${icon('play')}${running ? 'Compiling & running…' : 'Compile & run'}</button><button class="text-button" data-action="download-code">${icon('download')}Save .c file</button><button class="text-button" data-action="reset-code">Reset</button></div>
    <section class="console"><div class="console-heading"><h2>Program output</h2><span>Clang · C17 · WebAssembly</span></div>${outputNotice(labOutput, save.lab?.code ?? defaultLab, save.lab?.stdin || '')}<div id="output">${labOutput ? labResultMarkup(labOutput) : '<p class="console-intro">Your program’s stdout and compiler feedback will appear here.</p>'}</div></section></div>
    <div class="lab-notes"><section class="input-panel"><h2>Program input</h2><label for="stdin">Standard input (stdin)</label><textarea id="stdin" spellcheck="false" maxlength="8000" placeholder="Example: 42&#10;Kestrel">${e(save.lab?.stdin || '')}</textarea><p class="muted">Enter input before running. This isn’t an interactive terminal: scanf and fgets read from these lines.</p></section><section class="lab-safety"><h2>A safe place to break things</h2><p>Code runs in a fresh isolated workspace with no network or access to your personal files. File exercises can create temporary files, which disappear after each run.</p><p>Long loops and runaway output are stopped. This is a learning sandbox, not a production security boundary.</p><button class="text-button" data-action="from-mission">Copy last mission draft ${icon('arrow')}</button></section><section class="practice-prompts"><h2>Try one change</h2><ul><li>Turn repeated code into a function.</li><li>Read three sensor values and find the largest.</li><li>Store records in a struct array.</li><li>Write a report to a temporary file, then read it back.</li></ul></section></div></div>`;
}
function labResultMarkup(result) {
  const r = result.results?.[0];
  const good = result.status === 'passed';
  return `<div class="result-summary ${good ? 'pass' : 'fail'}"><strong>${good ? 'Program finished' : 'Program needs attention'}</strong><p>${e(result.message || result.status)}</p></div>${result.compilerOutput ? `<details class="compiler-feedback" ${!good ? 'open' : ''}><summary>Compiler feedback</summary><pre>${e(result.compilerOutput)}</pre></details>` : ''}${r ? `<div class="lab-stdout"><h3>stdout</h3><pre>${e(r.actual || '') || '(no output)'}</pre>${r.stderr ? `<h3>stderr</h3><pre>${e(r.stderr)}</pre>` : ''}<p class="muted">Exit code: ${e(r.exitCode ?? '—')}</p></div>` : ''}`;
}

function render() {
  editor = null;
  if (route.view === 'missions') { save.lastMission = route.id; persist(); }
  document.title = `${route.view === 'missions' ? current().title : route.view === 'lab' ? 'Free lab' : 'Ship log'} — C Quest`;
  app.innerHTML = `<div class="app-shell">${sidebar()}<div class="main-shell">${header()}<main id="main" tabindex="-1" class="canvas">${route.view === 'log' ? logView() : route.view === 'lab' ? labView() : missionView()}<footer class="canvas-footer"><span>Learn C. Bring Kestrel home.</span><span>C17 · Built for practice, not perfection.</span></footer></main></div>${menuOpen ? '<button class="menu-scrim" aria-label="Close navigation" data-action="menu"></button>' : ''}</div>`;
  if ($('.code-editor')) {
    const lab = route.view === 'lab', id = route.id;
    editor = wireEditor($('.code-editor'), lab ? (save.lab?.code ?? defaultLab) : (save.drafts[id] ?? current().starter), value => {
      if (lab) save.lab = {code: value, stdin: $('#stdin')?.value || ''};
      else save.drafts[id] = value;
      persist();
      $('.draft-status').textContent = storageBlocked ? 'Not saved — export progress' : 'Draft saved locally';
      if ((lab ? labOutput : outputs.get(id)) && $('.output-notice')) {
        $('.output-notice').hidden = false;
        $('.output-notice').textContent = 'Draft changed. The feedback below is from the previous run; run again to check this version.';
      }
    }, runCode);
    $('#stdin')?.addEventListener('input', event => {
      save.lab = {code: editor.get(), stdin: event.target.value}; persist();
      if (labOutput) $('.output-notice').outerHTML = outputNotice(labOutput, editor.get(), event.target.value);
    });
  }
  $('#quiz-form')?.addEventListener('submit', checkQuiz);
}

async function runCode() {
  if (running || !editor || !health?.ok) return;
  const lab = route.view === 'lab', id = route.id, source = editor.get(), generation = saveGeneration;
  if (!source.trim()) { toast('Write a C program before running it.'); editor.focus(); return; }
  if (source.length > 30000) { toast('Recovered draft exceeds the 30,000-character editor limit. Download it, then shorten it before running.'); return; }
  const stdin = lab ? $('#stdin').value : undefined;
  if (new TextEncoder().encode(source).length > 32768) { toast('C source exceeds the compiler’s 32 KiB UTF-8 limit. Shorten it before running; your draft is kept.'); return; }
  if (lab && new TextEncoder().encode(stdin).length > 8192) { toast('Program input exceeds the 8 KiB UTF-8 limit. Shorten it before running; your input is kept.'); return; }
  running = true;
  if (!lab) save.attempts[id] = (save.attempts[id] || 0) + 1;
  persist();
  const button = $('[data-action="run"]');
  button.disabled = true;
  button.innerHTML = `${icon('play')}Compiling ${lab ? '& running' : '& testing'}…`;
  $('.output-notice').hidden = true;
   $('#output').innerHTML = '<p class="running-message" role="status">Starting the browser compiler… First run downloads about 53 MB.</p>';
  let result, earned = 0;
  try {
    result = await api(lab ? '/api/playground' : '/api/run', lab ? {code: source, stdin} : {missionId: id, code: source}, stage => {
      if (generation === saveGeneration && route.view === (lab ? 'lab' : 'missions') && (lab || route.id === id)) {
        const message = $('.running-message');
        if (message) message.textContent = stage;
      }
    });
    result.submittedSource = source; result.submittedStdin = stdin;
    if (generation === saveGeneration) {
      if (lab) labOutput = result;
      else { outputs.set(id, result); if (result.status === 'passed') { earned = recordCompletion(curriculum.missions, save, id); persist(); } }
    }
  } catch (error) {
    result = {status: 'unavailable', results: [], compilerOutput: '', submittedSource: source, submittedStdin: stdin, message: `Could not run the program. ${error.message}`};
    if (generation === saveGeneration) { if (lab) labOutput = result; else outputs.set(id, result); }
  } finally { running = false; }
  if (generation !== saveGeneration) { outputs.delete(id); render(); toast('The previous run finished, but your new campaign save was kept unchanged.'); return; }
  if (route.view === (lab ? 'lab' : 'missions') && (lab || route.id === id)) {
    // Update results without replacing the editor or disturbing the current draft/caret.
    $('#output').innerHTML = lab ? labResultMarkup(result) : resultMarkup(result);
    if (editor.get() !== source || (lab && $('#stdin').value !== stdin)) {
      $('.output-notice').hidden = false;
      $('.output-notice').textContent = 'You edited while this run was in progress. These results are for the submitted draft and input, not the current version.';
    }
    const run = $('[data-action="run"]');
    run.disabled = !health?.ok;
    run.innerHTML = `${icon('play')}${lab ? 'Compile & run' : 'Run & test'}`;
    if (!lab && result.status === 'passed') { $('#completion').innerHTML = completionMarkup(current(), earned); refreshChrome(); }
    toast(result.status === 'passed' ? lab ? 'Program finished.' : earned ? `Repair accepted. +${earned} XP. Next mission unlocked.` : 'Repair confirmed again. No duplicate XP.' : 'Feedback is ready in the test console.');
  } else { render(); if (earned) toast(`Repair accepted. +${earned} XP.`); }
}
function refreshChrome() {
  $('.sidebar').outerHTML = sidebar();
  $('.topbar').outerHTML = header();
  const m = current();
  if (m && $('.mission-reward')) $('.mission-reward').innerHTML = `${icon('check')}Completed`;
}
function checkQuiz(event) {
  event.preventDefault();
  const data = new FormData(event.target), raw = data.get('answer');
  if (raw === null) { toast('Choose an answer first.'); return; }
  const m = current(), choice = Number(raw), correct = choice === m.answer;
  save.quizAnswers[m.id] = choice;
  save.attempts[m.id] = (save.attempts[m.id] || 0) + 1;
  outputs.set(m.id, {correct});
  const earned = correct ? recordCompletion(curriculum.missions, save, m.id) : 0;
  persist();
  $('#quiz-feedback').innerHTML = quizFeedback(m, correct);
  if (correct) { $('#completion').innerHTML = completionMarkup(m, earned); refreshChrome(); toast(earned ? `Correct. +${earned} XP. Next mission unlocked.` : 'Correct again. Nicely reasoned.'); }
}

function openDialog(title, content, wide = false) {
  dialog.className = wide ? 'wide-dialog' : '';
  dialog.innerHTML = `<div class="dialog-heading"><h2 id="dialog-title">${title}</h2><button class="icon-button" data-action="close-dialog" aria-label="Close dialog">${icon('close')}</button></div><div class="dialog-body">${content}</div>`;
  dialog.showModal();
}
function openReference() {
  openDialog('C field guide', `<p class="muted">A quick reference, not a substitute for experiments. All examples use C17.</p><div class="reference-list">${reference.map(r => `<details><summary>${e(r.title)}</summary><p>${e(r.text)}</p>${codeBlock(r.code)}</details>`).join('')}</div><p class="small muted">Editor: Ctrl + Enter runs. Ctrl + M toggles Tab indentation; Escape restores normal Tab navigation.</p>`, true);
}
function download(name, content, type) {
  const url = URL.createObjectURL(new Blob([content], {type}));
  const a = document.createElement('a'); a.href = url; a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function confirmAction(title, description, action, label) {
  openDialog(title, `<p>${description}</p><div class="button-row"><button class="secondary" data-action="close-dialog">Cancel</button><button class="primary" id="confirm-action">${label}</button></div>`);
  $('#confirm-action').addEventListener('click', () => { dialog.close(); action(); });
}
function importSave() {
  openDialog('Import a campaign save', '<p>This replaces progress and drafts in this browser. Export your current save first if you want to keep it.</p><label class="file-picker" for="import-file">Choose a C Quest JSON save</label><input id="import-file" type="file" accept=".json,application/json"><p id="import-error" role="alert"></p>');
  $('#import-file').addEventListener('change', async event => {
    const file = event.target.files[0];
    const picker = event.target;
    if (!file) return;
    try {
      if (file.size > 12000000) throw new Error('Save files must be smaller than 12 MB.');
      const text = await file.text();
      if (!dialog.open || $('#import-file') !== picker) return;
      const imported = validateSave(JSON.parse(text), curriculum.missions);
      dialog.close();
      confirmAction('Replace current progress?', `Import ${Object.keys(imported.completed).length} completed missions and ${Object.keys(imported.drafts).length} code drafts? Your current browser save will be replaced.`, () => {
        saveGeneration++; save = imported; storageBlocked = false; outputs.clear(); labOutput = null; concealedClues.clear(); persist(); route = parseRoute(); render(); toast('Save imported. Welcome back to Kestrel.');
      }, 'Import & replace');
    } catch (error) { if ($('#import-file') === picker && $('#import-error')) $('#import-error').textContent = `Could not import: ${error.message}`; }
  });
}

document.addEventListener('click', async event => {
  if (event.target.closest('.skip-link')) {
    event.preventDefault(); $('#main')?.focus(); $('#main')?.scrollIntoView({block: 'start'}); return;
  }
  const control = event.target.closest('[data-action]');
  if (!control) return;
  const action = control.dataset.action;
  if (action === 'menu') { menuOpen = !menuOpen; render(); if (menuOpen) $('.main-nav a').focus(); }
  if (action === 'reference') openReference();
  if (action === 'jump-work') {
    const target = $('#code-input') || $('#quiz-form input');
    target?.scrollIntoView({block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
    target?.focus({preventScroll: true});
  }
  if (action === 'close-dialog') dialog.close();
  if (action === 'run') runCode();
  if (action === 'hint' || action === 'toggle-clues') {
    const m = current();
    if (action === 'hint') { concealedClues.delete(m.id); save.hints[m.id] = Math.min(m.hints.length, (save.hints[m.id] || 0) + 1); persist(); }
    else if (concealedClues.has(m.id)) concealedClues.delete(m.id); else concealedClues.add(m.id);
    $('#hints').innerHTML = `<h2>Need a nudge?</h2><p>Get one clue at a time. Hints don’t reduce your XP.</p>${hintMarkup(m)}`;
  }
  if (action === 'next') go(control.dataset.id ? `mission/${control.dataset.id}` : 'log');
  if (action === 'resume') go(`mission/${nextMission(curriculum.missions, save).id}`);
  if (action === 'export') { download('c-quest-save.json', JSON.stringify(save, null, 2), 'application/json'); toast('Save exported. Keep it somewhere safe.'); }
  if (action === 'import') importSave();
  if (action === 'reset-progress') {
    confirmAction('Reset C Quest progress?', 'This clears completed missions, XP, hints, and code drafts in this browser. Export a backup first if you want to keep them. It does not change any files on your computer.', () => {
      saveGeneration++; save = freshSave(); outputs.clear(); labOutput = null; concealedClues.clear(); storageBlocked = false; persist(); go(`mission/${curriculum.missions[0].id}`); toast('Campaign reset. A fresh start.');
    }, 'Reset campaign');
  }
  if (action === 'reset-code') {
    const lab = route.view === 'lab';
    confirmAction('Reset this code draft?', 'Replace the current draft with the starter program? Mission completion and XP are kept.', () => { editor?.set(lab ? defaultLab : current().starter); toast('Starter code restored.'); }, 'Reset code');
  }
  if (action === 'download-code') { if (editor) download(route.view === 'lab' ? 'kestrel-lab.c' : `${current().id}.c`, editor.get(), 'text/x-c'); }
  if (action === 'from-mission') {
    const m = curriculum.missions.find(x => x.id === save.lastMission);
    if (m?.type === 'code') confirmAction('Copy mission code into Free lab?', 'This replaces the current lab draft. The mission draft stays unchanged.', () => { editor.set(save.drafts[m.id] ?? m.starter); toast(`Copied ${m.title}.`); }, 'Copy into lab');
    else toast('Open a coding mission first, then return here to copy its draft.');
  }
  if (action === 'health') {
    try { health = await api('/api/health'); render(); toast(health.ok ? 'Browser supports the compiler. It loads on first run.' : 'Enable WebAssembly and Web Workers, or try a recent desktop browser.'); }
    catch { toast('Could not check browser support. Reload and try again.'); }
  }
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuOpen) { menuOpen = false; render(); $('.menu-button')?.focus(); }
  if (event.key === 'Tab' && menuOpen && !dialog.open) {
    const controls = [...document.querySelectorAll('.sidebar a, .sidebar summary, .sidebar button, .menu-button')].filter(x => x.getClientRects().length);
    const index = controls.indexOf(document.activeElement);
    if ((event.shiftKey && index <= 0) || (!event.shiftKey && index === controls.length - 1)) {
      event.preventDefault(); controls[event.shiftKey ? controls.length - 1 : 0]?.focus();
    }
  }
});
dialog.addEventListener('click', event => { if (event.target === dialog) { const r = dialog.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close(); } });
window.addEventListener('hashchange', () => {
  if (!curriculum) return;
  try { route = parseRoute(); } catch { route = {view: 'missions', id: nextMission(curriculum.missions, save).id}; }
  menuOpen = false; render(); window.scrollTo(0, 0); $('#main').focus({preventScroll: true});
});
window.addEventListener('storage', event => {
  if (event.key === STORAGE_KEY || event.key === null) {
    storageBlocked = true;
    if ($('.draft-status')) $('.draft-status').textContent = 'Saving paused — reload this tab';
    toast('Your save changed in another tab. Saving here is paused: reload before continuing, or export this tab’s work first.');
  }
});

async function boot() {
  try {
    const [data, status] = await Promise.all([api('/api/curriculum'), api('/api/health').catch(() => ({ok: false, message: 'Could not check the compiler. Try Check again.'}))]);
    if (!data.missions?.length || !data.chapters?.length) throw new Error('The campaign data is missing.');
    curriculum = data; health = status;
    const loaded = loadSave(curriculum.missions); save = loaded.save; storageBlocked = Boolean(loaded.error);
    try { route = parseRoute(); } catch { route = {view: 'missions', id: curriculum.missions[0].id}; }
    render();
    if (loaded.error) toast(loaded.error);
  } catch (error) {
    app.innerHTML = `<main class="boot"><img src="./mark.svg" width="48" height="48" alt=""><h1>C Quest couldn’t start</h1><p>${e(error.message)}</p><p>Check your connection and reload this page. The game needs JavaScript, WebAssembly, and Web Workers. Open it through the website, not directly as a file.</p><button class="primary" id="boot-retry">Try again</button></main>`;
    $('#boot-retry').addEventListener('click', boot);
  }
}
boot();
