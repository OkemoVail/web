# C Quest — browser edition

40 missions across eight spacecraft systems, plus hints, quizzes, a C field
guide, saved drafts, a ship log, and a Free lab. Open `/cgame/` through an
HTTP(S) static website. No Python server, native GCC, account, API key, external
compiler service, or cross-origin-isolation headers are required.

## Real C, on your device

The first **Run & test** downloads approximately 53 MB of self-hosted Clang,
LLD, WASI filesystem, and C library assets. Compiler modules are reused while
the page remains open; browser HTTP caching may reduce subsequent downloads.
The campaign UI loads without downloading the compiler. Recent desktop
Chromium, Firefox, and Safari/WebKit are recommended. Mobile layout is
supported, but physical phones/tablets and low-memory performance are not
certified.

Compilation runs in a Web Worker. Every test executes the resulting
WebAssembly in a new disposable worker with its own in-memory filesystem.
C source and stdin are **not uploaded**. Submitted WASM receives only WASI
imports, not JavaScript, network, DOM, browser storage, or personal-file
capabilities. A bounded learning environment is not a hardened security
product; the vintage compiler/runtime and browser engine remain dependencies.

## Limits and differences from the local edition

- Clang 8-era C17 targeting 32-bit WASI, not native GCC. C++ is not supported.
- 32 KiB UTF-8 source, 8 KiB stdin, 16 KiB each of stdout/stderr.
- 2 seconds per test after runtime initialization; worker initialization gets
  15 seconds. Compiler loading gets 120 seconds, compilation gets 30 seconds.
  Background browser throttling can make these wall-clock limits stricter.
- Program linear memory: 64 MiB maximum; stack: 1 MiB. In-memory filesystem:
  64 MiB maximum. Compiler/linker linear memory is capped separately at
  256/128 MiB. These are WASM memory limits, **not total browser memory limits**.
- No undefined-behavior sanitizer. WASM traps catch some failures, not every
  invalid pointer, array access, signed overflow, or use-after-free. Passing
  output tests does not prove memory safety or the requested code structure.
- Files are temporary; no operating-system commands, sockets, threading,
  interactive terminal, or complete WASI implementation. Time/poll imports
  are unsupported. Enter all stdin before running.
- Grading matches the local edition's normalized output contract: trailing
  whitespace per line and final empty lines are ignored. Every test must
  exit successfully; timeout, trap, nonzero exit, and excessive output fail.
- Extra checks are concealed by the UI, **not private**: static campaign data
  includes all inputs/expected outputs. Reference solutions are not shipped.
  Saves and client-side grading are intentionally not tamper-proof.

## Progress

Progress and drafts use `c-quest.save.v1` in localStorage, scoped to the site
origin. Existing local-server progress is not automatically transferred.
Use **Ship log → Export save / Import save** to move it. Export before clearing
site data or changing devices. Never test using a real player's browser profile.

## Static hosting

Publish this entire directory unchanged, including `vendor/` and `fonts/`.
Serve `.js` as JavaScript, `.json` as JSON, and `.wasm` as `application/wasm`.
Compiler binary chunks and the tar archive can be `application/octet-stream`;
the adapter uses ArrayBuffers, not MIME-sensitive streaming compilation.
Keep normal directory-index/trailing-slash handling so `/cgame` redirects to
`/cgame/`. Do not redirect missing vendor files to the site's HTML entry page.

Clang is split into 16 MiB and 14 MiB chunks to stay below the common 25 MiB
static-asset limit; LLD is about 19.5 MB. No Git LFS or runtime CDN is used.
Deployment still depends on the website host publishing the correct Git branch.

For local preview, serve the site root on loopback, then visit `/cgame/`:

```sh
python3 -m http.server 8771 --bind 127.0.0.1
```

Local-only regressions live in the repository's ignored
`tests/cgame-browser.mjs`. Set `CGAME_URL` to the preview URL and
`CGAME_CURRICULUM` to the original trusted curriculum. Results and limitations
are recorded in `VALIDATION.md`.

## Attribution

See `vendor/NOTICE.md`, the preserved third-party licenses, and `fonts/`.
The original Linux game in `/home/okemo/Projects/c-quest` is independent and
unchanged by this browser port.
