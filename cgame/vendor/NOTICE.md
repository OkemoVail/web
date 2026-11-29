# Toolchain provenance

Clang, LLD, memfs, `shared.js`, and the sysroot originate from
[binji/wasm-clang](https://github.com/binji/wasm-clang), pinned at
`648c4a89997a351eef75cdaec3ef5b89d4937dec`.
Upstream describes this 2019 demo toolchain as **alpha demoware**; this browser
edition does not claim a current or fully implemented WASI toolchain.

- `LICENSE`: Apache License 2.0, including the WebAssembly Community Group's
  JavaScript/runtime work. Original source headers are preserved.
- `LICENSE.llvm`: Apache 2.0 with LLVM exceptions and LLVM third-party notices.
- `LICENSE.wasi-libc`, `LICENSE.wasi-MIT`, `COPYRIGHT.musl`, and
  `LICENSE.cloudlibc`: additional C library license notices, preserved from
  [wasi-libc](https://github.com/WebAssembly/wasi-libc). The upstream demo does
  not specify its wasi-libc commit; current upstream notices are included
  additionally, not presented as an exact reconstruction of the 2019 build.
- dlmalloc is public-domain/CC0 software; see the
  [upstream notice](https://github.com/WebAssembly/wasi-libc/blob/main/dlmalloc/src/malloc.c).
- Font licenses are bundled separately in `../fonts/`.

## C Quest modifications (2026-11-29)

Clang is byte-for-byte split into `clang.0.bin` and `clang.1.bin`. LLD and memfs
binaries are unchanged. `sysroot.tar` is repacked in GNU tar format to keep only
the C headers, C runtime, math-library stubs, and compiler builtin archives;
C++ and canvas libraries/examples are omitted.

`shared.js` exposes its App/MemFS primitives, delegates stdio to bounded UTF-8
runtime callbacks, excludes canvas imports from compiled programs, and fixes
WASI argument/environment output widths and pointer-array bounds. Its random
import returns success (it is not a cryptographic random-number API).
`bounded-wasm.js` adds linear-memory maxima to the pinned compiler/linker/memfs
modules at load time. The adjacent C Quest workers handle C17 compilation,
grading, stdin, output limits, and fresh per-test execution.

`manifest.json` records byte sizes and SHA-256 hashes for distributed vendor
assets. The repository Git commit and this manifest pin their contents; runtime
HTTP delivery still relies on the website's normal HTTPS trust.
