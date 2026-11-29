// C Quest's static-site adapter. No source or stdin is sent over the network.
const encoder = new TextEncoder();
let campaignPromise, compilerWorker, pendingCompile, sequence = 0, busy = false;
const activeRuntimes = new Set();

async function campaign() {
  if (!campaignPromise) campaignPromise = fetch(new URL('./curriculum.json', import.meta.url))
    .then(response => { if (!response.ok) throw new Error('Could not load the campaign.'); return response.json(); })
    .catch(error => { campaignPromise = null; throw error; });
  return campaignPromise;
}

export function normalizeOutput(value) {
  // Match Python str.rstrip's whitespace set, not JS's FEFF-inclusive \s.
  return value.replace(/\r\n/g, '\n').split('\n').map(line => line.replace(/[\u0009-\u000d\u001c-\u0020\u0085\u00a0\u1680\u2000-\u200a\u2028\u2029\u202f\u205f\u3000]+$/u, '')).join('\n').replace(/\n+$/, '');
}

function compile(code, onProgress) {
  if (!compilerWorker) {
    compilerWorker = new Worker(new URL('./compiler-worker.js', import.meta.url));
  }
  return new Promise((resolve, reject) => {
    const id = ++sequence;
    // Includes first-use downloads and browser compilation of the toolchain.
    const timer = setTimeout(() => finish(new Error('Compiler loading took too long. Check your connection and try again.')), 120000);
    let stageTimer, finished = false;
    function finish(error, result) {
      if (finished) return;
      finished = true;
      clearTimeout(timer); clearTimeout(stageTimer); pendingCompile = null;
      if (error) { compilerWorker?.terminate(); compilerWorker = null; reject(error); }
      else resolve(result);
    }
    pendingCompile = finish;
    compilerWorker.onerror = () => finish(new Error('The browser compiler stopped. Try again, or use a device with more free memory.'));
    compilerWorker.onmessage = ({data}) => {
      if (data.id !== id) return;
      if (data.stage) {
        onProgress?.(data.stage);
        if (data.stage === 'Compiling your C17 program…') stageTimer = setTimeout(() => finish(new Error('Compilation exceeded 30 seconds. Shorten the program and try again.')), 30000);
      } else if (data.error) finish(new Error(data.error));
      else finish(null, data);
    };
    compilerWorker.postMessage({id, code});
  });
}

function execute(module, memfsModule, stdin) {
  return new Promise(resolve => {
    const worker = new Worker(new URL('./runtime-worker.js', import.meta.url));
    let finished = false;
    let timer = setTimeout(() => finish({actual: '', stderr: 'The runtime could not start within 15 seconds.', exitCode: -1, timedOut: true}), 15000);
    function finish(result) { if (finished) return; finished = true; clearTimeout(timer); worker.terminate(); activeRuntimes.delete(cancel); resolve(result); }
    const cancel = () => finish({actual: '', stderr: 'Page closed.', exitCode: -1});
    activeRuntimes.add(cancel);
    worker.onerror = () => finish({actual: '', stderr: 'The browser runtime stopped. It may have run out of memory.', exitCode: -1});
    worker.onmessage = ({data}) => {
      if (data.ready) {
        clearTimeout(timer);
        timer = setTimeout(() => finish({actual: '', stderr: 'Program stopped after the 2-second execution limit.', exitCode: -1, timedOut: true}), 2000);
        worker.postMessage({start: true});
      } else finish(data);
    };
    worker.postMessage({module, memfsModule, stdin});
  });
}

export async function api(path, body, onProgress) {
  if (path === '/api/curriculum') {
    const data = await campaign();
    return {...data, missions: data.missions.map(m => ({...m, tests: m.tests?.filter(t => !t.hidden)}))};
  }
  if (path === '/api/health') return {
    ok: typeof WebAssembly === 'object' && typeof Worker === 'function',
    message: 'C17 runs inside your browser. First run downloads about 53 MB of compiler files. No source upload; no runtime sanitizer. Files exist only in temporary browser memory.',
  };
  if (path !== '/api/run' && path !== '/api/playground') throw new Error('Unknown game operation.');
  if (busy) throw new Error('A program is already running.');
  if (typeof body?.code !== 'string' || !body.code.trim() || encoder.encode(body.code).length > 32768) throw new Error('Source must contain 1–32 KiB of UTF-8 C code.');
  if (typeof (body.stdin ?? '') !== 'string' || encoder.encode(body.stdin ?? '').length > 8192) throw new Error('Input must be at most 8 KiB of UTF-8 text.');
  const lab = path === '/api/playground';
  busy = true;
  try {
    const mission = lab ? null : (await campaign()).missions.find(m => m.id === body.missionId && m.type === 'code');
    if (!lab && !mission) throw new Error('Coding mission not found.');
    const compiled = await compile(body.code, onProgress);
    if (compiled.status === 'compile_error') return {status: 'compile_error', results: [], compilerOutput: compiled.compilerOutput, message: 'Read the first compiler error, then try a small change.'};
    const tests = lab ? [{name: 'Free lab', stdin: body.stdin || ''}] : mission.tests;
    const results = [];
    for (const [i, test] of tests.entries()) {
      onProgress?.(`Running check ${i + 1} of ${tests.length}…`);
      const run = await execute(compiled.module, compiled.memfsModule, test.stdin || '');
      const passed = run.exitCode === 0 && !run.timedOut && !run.outputLimited && (lab || normalizeOutput(run.actual) === normalizeOutput(test.expected));
      results.push({...run, name: test.name, hidden: Boolean(test.hidden), passed, ...(!test.hidden && !lab ? {expected: test.expected} : {})});
    }
    const passed = results.every(r => r.passed);
    return {status: passed ? 'passed' : results.some(r => r.timedOut) ? 'timeout' : 'failed', results, compilerOutput: compiled.compilerOutput,
      message: passed ? lab ? 'Program finished in browser memory.' : 'Your repair works on all test cases.' : 'Compare the feedback with your code. Each check starts a fresh program.'};
  } finally { busy = false; }
}

window.addEventListener('pagehide', () => {
  compilerWorker?.terminate(); compilerWorker = null; pendingCompile?.(new Error('Page closed.'));
  for (const cancel of activeRuntimes) cancel();
});
