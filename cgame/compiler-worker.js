// Trusted compiler worker; submitted programs run in separate disposable workers.
importScripts('./vendor/shared.js', './vendor/bounded-wasm.js');
let modulesPromise;
const encoder = new TextEncoder();
const assets = name => new URL(`./vendor/${name}`, self.location.href);

async function read(name) {
  const response = await fetch(assets(name));
  if (!response.ok) throw new Error(`Could not download ${name}. Check your connection and try again.`);
  return response.arrayBuffer();
}

async function modules() {
  if (!modulesPromise) modulesPromise = (async () => {
    const [parts, lld, memfs, sysroot] = await Promise.all([
      Promise.all([read('clang.0.bin'), read('clang.1.bin')]),
      read('lld.wasm').then(bytes => WebAssembly.compile(boundedWasm(bytes, 2048))),
      read('memfs.wasm').then(bytes => WebAssembly.compile(boundedWasm(bytes, 1024))),
      read('sysroot.tar'),
    ]);
    const clangBytes = new Uint8Array(parts.reduce((n, part) => n + part.byteLength, 0));
    let offset = 0;
    for (const part of parts) { clangBytes.set(new Uint8Array(part), offset); offset += part.byteLength; }
    return {clang: await WebAssembly.compile(boundedWasm(clangBytes, 4096)), lld, memfs, sysroot};
  })();
  return modulesPromise;
}

self.onmessage = async ({data: {id, code}}) => {
  let compilerOutput = '';
  try {
    self.postMessage({id, stage: 'Loading browser compiler (about 53 MB on first run)…'});
    const tools = await modules();
    const api = new API({
      compileStreaming: async () => tools.memfs,
      readBuffer: async () => tools.sysroot,
      hostWrite: text => { if (compilerOutput.length + text.length > 16384) throw new Error('Compiler feedback exceeded 16 KiB.'); compilerOutput += text; },
    });
    await api.ready;
    // Do not show vendor setup logging as compiler warnings.
    compilerOutput = '';
    api.memfs.addFile('main.c', encoder.encode(code));
    self.postMessage({id, stage: 'Compiling your C17 program…'});
    try {
      const compiler = new API.App(tools.clang, api.memfs, 'clang', '-cc1', '-emit-obj',
        '-triple', 'wasm32-unknown-wasi', '-isysroot', '/',
        '-internal-isystem', '/include', '-internal-isystem', '/lib/clang/8.0.1/include',
        '-ferror-limit', '8', '-fmessage-length', '0', '-std=c17', '-Wall', '-Wextra', '-Wpedantic',
        '-O0', '-o', 'main.o', '-x', 'c', 'main.c');
      await compiler.ready;
      API.start(compiler);
      const linker = new API.App(tools.lld, api.memfs, 'wasm-ld', '--no-threads',
        '-z', 'stack-size=1048576', '--max-memory=67108864', '-Llib/wasm32-wasi',
        'lib/wasm32-wasi/crt1.o', 'main.o', '-lc', '-lm',
        'lib/clang/8.0.1/lib/wasi/libclang_rt.builtins-wasm32.a', '-o', 'main.wasm');
      await linker.ready;
      API.start(linker);
    } catch (error) {
      if (!compilerOutput) compilerOutput = `Compiler: ${error.message}`;
      self.postMessage({id, status: 'compile_error', compilerOutput});
      return;
    }
    const bytes = api.memfs.getFileContents('main.wasm').slice();
    if (bytes.length > 4194304) throw new Error('Compiled program exceeds 4 MiB.');
    self.postMessage({id, module: await WebAssembly.compile(bytes), memfsModule: tools.memfs, compilerOutput});
  } catch (error) { self.postMessage({id, error: error.message}); }
};
