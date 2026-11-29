# Browser edition validation

Verified on Linux, 2026-11-29, against the static site at
`http://127.0.0.1:8771/cgame/`. Tests use fresh nonpersistent Playwright
contexts, not a player's actual browser profile or local-server save.

## Results

- **Chromium, Firefox 150.0.2, WebKit 26.4:** the real UI completed all
  **40 missions**, including **30 compiled coding solutions and all 218
  campaign cases per engine**. Every knowledge check exercised an incorrect
  answer before the correct one. XP reached **4,475**, all eight ship systems
  restored, and completion/progress survived reload.
- **195 grouped browser checks passed** across the three engines. Coverage
  includes first-use lazy compiler loading, compiler errors, input, UTF-8 output
  split across writes, temporary-file isolation, traps, nonzero exit, infinite
  loop timeout, output flooding, recovery after compiler-asset HTTP failure,
  saved drafts, stale-output indicators, export, invalid imports, cancellation
  of progress reset, HTML escaping, and keyboard escape from the editor/dialog.
- Missions, Free lab, and Ship log fit **1440, 768, and 390px** viewports;
  every mission was checked at 390px. Mission/Lab/Log screens at all three
  widths and the field-guide dialog had **zero serious or critical axe
  WCAG 2 A/AA and 2.1 AA findings**. This automated scan is not a full
  accessibility or assistive-technology certification.
- **11 frontend logic tests passed** for progression/save validation and
  source escaping/tokenization.
- Additional Chromium checks passed: argument ABI, failed allocation beyond
  the 64 MiB program-memory cap, source/stdin input limits, concurrent-run
  rejection, and Python-compatible output whitespace normalization.
- Browser requests in the campaign harness were only same-origin GETs;
  source/stdin were not uploaded. Authored solutions exist only in the local
  trusted validation curriculum, not in the distributed campaign JSON.
- Vendor sizes/hashes checked; reassembled Clang and the LLD/memfs binaries
  match the pinned upstream files byte-for-byte. Every distributed file is
  below 25 MiB. Pruned sysroot has 212 regular files and no absolute or
  parent-traversal paths. Third-party compiler/library/font notices are bundled.
- Desktop Mission/Lab/Log and mobile Mission screenshots visually reviewed.
  The approved workstation design is retained, not replaced with website
  navigation or glass controls. The high-severity unslop scan found no flags.

## Reproduction

The website keeps regression harnesses local-only in its ignored `tests/`
folder. From the website repository root:

```sh
python3 -m http.server 8771 --bind 127.0.0.1
# In another terminal, with the original trusted curriculum available:
CGAME_URL=http://127.0.0.1:8771/cgame/ \
CGAME_CURRICULUM=/home/okemo/Projects/c-quest/content/curriculum.json \
CHROMIUM_PATH=/home/okemo/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome \
node tests/cgame-browser.mjs

node --test tests/cgame-state.test.mjs tests/cgame-editor.test.mjs
```

`CGAME_BROWSERS` selects a comma-separated engine list. The browser harness
also accepts `CGAME_TEST_PACKAGE` and `CGAME_AXE_PACKAGE` to locate the locally
installed Playwright assertions and axe packages. The explicit Chromium path
was necessary because the site's Playwright package and installed Chromium
revision differ; Firefox/WebKit used their normal installed engines.

## Boundaries

These are real desktop engine tests, not physical Safari/iPhone/iPad/Android
or low-memory performance measurements. Cold download speed, offline caching,
background-tab throttling, and production host policy are not certified.
The compiler is a vintage alpha toolchain, not current GCC/Clang or a complete
WASI implementation; no UBSan is provided. Output checks do not establish
memory safety or compliance with requested source structure.

Local static hosting is verified. Git publication and the site's actual live
deployment are separate operations; this document does not assert that the
production host has deployed the publishing branch. See `README.md` for the
asset and hosting requirements.
