// WASM has only an in-memory filesystem and bounded stdio imports, never fetch,
// the DOM, browser storage, or an OS filesystem. Terminated after each test.
importScripts('./vendor/shared.js');
let app, actual = '', stderr = '', outputLimited = false;
const encoder = new TextEncoder();
const stdoutDecoder = new TextDecoder(), stderrDecoder = new TextDecoder();
let stdoutBytes = 0, stderrBytes = 0;
self.onmessage = async ({data}) => {
  if (data.start) {
    let exitCode = 0;
    try { API.start(app); }
    catch (error) { exitCode = Number.isInteger(error.code) ? error.code : -1; stderr += `\nRuntime: ${error.message}`; }
    actual += stdoutDecoder.decode(); stderr += stderrDecoder.decode();
    self.postMessage({actual, stderr, exitCode, outputLimited});
    return;
  }
  try {
    const fs = new API.MemFS({compileStreaming: async () => data.memfsModule, hostWrite: () => {}, memfsFilename: 'memfs'});
    await fs.ready;
    const input = encoder.encode(data.stdin);
    let position = 0;
    fs.host_write = function(fd, iovs, count, written) {
      this.hostMem_.check();
      const chunks = [];
      let size = 0;
      for (let i = 0; i < count; i++) {
        const ptr = this.hostMem_.read32(iovs + i * 8), length = this.hostMem_.read32(iovs + i * 8 + 4);
        if (size + length > 16384 || (fd === 2 ? stderrBytes : stdoutBytes) + size + length > 16384) {
          outputLimited = true; throw new Error('Output exceeds the 16 KiB limit.');
        }
        chunks.push(this.hostMem_.u8.slice(ptr, ptr + length)); size += length;
      }
      const bytes = new Uint8Array(size); let offset = 0;
      for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.length; }
      if (fd === 2) { stderrBytes += size; stderr += stderrDecoder.decode(bytes, {stream: true}); }
      else { stdoutBytes += size; actual += stdoutDecoder.decode(bytes, {stream: true}); }
      this.hostMem_.write32(written, size);
      return 0;
    };
    fs.host_read = function(fd, iovs, count, read) {
      this.hostMem_.check(); let size = 0;
      for (let i = 0; i < count; i++) {
        const ptr = this.hostMem_.read32(iovs + i * 8), length = this.hostMem_.read32(iovs + i * 8 + 4);
        const n = Math.min(length, input.length - position);
        this.hostMem_.write(ptr, input.subarray(position, position + n)); position += n; size += n;
      }
      this.hostMem_.write32(read, size); return 0;
    };
    // memfs imports bind host callbacks at construction; use delegating callbacks.
    // The vendor adapter's callback indirection picks these current implementations.
    fs.addDirectory('tmp'); fs.addDirectory('work');
    app = new API.App(data.module, fs, 'program');
    await app.ready;
    self.postMessage({ready: true});
  } catch (error) { self.postMessage({actual, stderr: `Runtime setup: ${error.message}`, exitCode: -1}); }
};
