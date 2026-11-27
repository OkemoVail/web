# Portable Liquid Design

```html
<link rel="stylesheet" href="liquid-design/liquid-design.css">
<script defer src="liquid-design/liquid-design.js"></script>

<button data-liquid-design type="button">Click me</button>
```

Liquid Design is the public plugin name. Attributes use `data-liquid-design-*`,
appearance variables use `--liquid-design-*`, and the JavaScript API is
`LiquidDesign.refresh()` / `LiquidDesign.destroy()`.

Load `liquid-design.css`, then `liquid-design.js`. Mark standalone controls with
`data-liquid-design`, and call `LiquidDesign.refresh(scope)` for inserted content.
`LiquidDesign.destroy(scope)` releases listeners, springs and owned decorations.
Native link actions and editable `data-liquid-design="surface"` content remain
native. The engine is a browser approximation of Apple-inspired material.

## Shared refraction and device budgets

The default renderer uses Canvas2D with one shared Snell/SDF lens algorithm,
not Chromium-only SVG backdrop filters. Supply an actual rendered background:

```html
<div data-liquid-design-scene style="position:relative">
  <img data-liquid-design-backdrop-source src="backdrop.webp" alt=""
       style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">
  <button data-liquid-design>Refracting glass</button>
</div>
```

The source must be an `img`, `canvas` or `video` inside the scene. Alternatively,
use `LiquidDesign.setBackdrop(scene, source)`. Images must be readable through
same-origin access or CORS. After drawing into a canvas, call
`LiquidDesign.invalidateBackdrop(source)`. Playing video refreshes at the tier's
cadence (10 / ~15 / ~30 updates per second for Low / Balanced / High).

**This does not capture arbitrary DOM.** Text, overlays, CSS background layers,
and other content not drawn into the supplied source are not refracted. Without
a source, all browsers retain ordinary blur glass. Protected or unreadable
sources also fall back. Legacy arbitrary-page SVG refraction is available only
as an explicit Chromium enhancement: `data-liquid-design-renderer="native"`.
Use the shared renderer for browser-consistent scene lenses.

Set `data-liquid-design-quality="auto|low|balanced|high"` on `<html>` (live).
Automatic mode selects Low for Save-Data, reported device memory <=4 GB, or
<=4 logical processors, otherwise Balanced. Missing hints are not proof of
fast hardware. Raster dimensions are capped at 128 / 192 / 320 pixels on the
longest side; lens strength and spring interactions are unchanged. Rendering
is queued in small frame batches, offscreen lenses are skipped, hidden tabs
pause, unchanged images are not resampled, and the field cache is bounded.
`LiquidDesign.getRenderingInfo()` reports the selected tier and active lenses.
This is not a guarantee of smooth playback on every GPU/device.

Reduced transparency, increased contrast, and forced colors disable refraction
and retain readable solid controls. Test with
`node tests/test-liquid-design-renderer.mjs`; select available engines through
`LIQUID_BROWSERS=chromium,firefox,webkit`, and optionally `CHROMIUM_PATH`.
The user confirmed stripe-edge refraction and smooth hold/pull/release rebound
on physical iPad Safari. Device model/iPadOS and broader performance results
were not supplied; this is not a device-wide compatibility benchmark.

Local desktop verification (2026-11-27): the shared renderer's functional
contracts pass individually in Chromium, Firefox, and WebKit 26.4. The stripe
fixture differs from Chromium by up to 4/255 per channel in Firefox and 14/255
in WebKit. The combined test retains its stricter 4/255 assertion and currently
fails for WebKit; the shared algorithm is not pixel-identical across engines.

Shared lenses also sample a bounded set of their rendered pixels for label
legibility. When a neutral label crosses a high-contrast background, a 56%
light/dark support veil keeps it distinct; explicit semantic tints remain
author-owned. This is not a complete accessibility audit of arbitrary labels.
Two-dimensional control rotation is supported; source media should be an
unrotated, borderless element with normal object-fit/object-position sizing.
After changing renderer mode at runtime, call `LiquidDesign.refresh(scene)`.

Production pages additionally load `src/site.css` and
`src/liquid-design-site.js` after the plugin. The adapter automatically enhances
buttons and explicitly button-like links, repairs content replacement and prunes
removed controls. `LiquidDesignSite.destroy()` stops automatic enhancement and
restores controls; `LiquidDesignSite.refresh(scope)` restarts it.

Every production control uses `data-liquid-design-independent`, which overrides
both automatic sibling grouping and `data-liquid-design-group`. Each control owns
its material and rim, including during overlapping drags. Standalone opt-in groups
retain their existing behavior. Theme and semantic tint rules live in the shared
production section of `src/site.css`; application inline background-color updates
are transferred into an inherited glass tint instead of repainting a solid face.

Build the shipped script with `node liquid-design/build.mjs`. Sources are vendored
under `source/`; normal builds do not require the reference worktree. They contain
the approved component engine but no playground initialization/script. Explicit
nearby `data-liquid-color-source` objects retain the approved .24 strength,
85px inward falloff and 80px proximity.

Run `node test-liquid-glass-site.mjs` for the self-contained browser fixture.
`node test-liquid-glass-site.mjs --approved-portability` runs the reference
worktree's complete portability suite against this main-workspace bundle.
`LIQUID_BROWSER=webkit` selects WebKit for the self-contained test if installed.

## Approved portable material (2026-10-04)

The plugin now supplies the approved material without the site stylesheet:
64% near-white light veil, 18% charcoal dark veil, 12px backdrop blur, a .5px
quiet contour and 1.25px light/.75px dark reflected rim. Pointer-inert clipped
touch highlights paint above content. Restrained prismatic edges respond to the
existing contact spring. Editable and nested controls share the current material
scale exactly once; native typing, actions, and fixed layout hitboxes remain.
Existing `--liquid-design-*` overrides remain supported. Explicit
`data-liquid-design-theme="light|dark"` overrides the operating-system theme.

## Coordinated Options and Tools

Wrap an existing Options/Tools pair with `data-liquid-design-navigation`.
Put `data-liquid-design-move` on the positioned wrapper around Options. The host
still owns position and size. The plugin closes Tools when Options opens, moves
an overlapping menu below the Tools trigger with a 12px gap (click, keyboard,
and hold), and slides the Options wrapper off the left edge when expanded Tools
overlaps it. Closing Tools returns the wrapper over 560ms. Controls never shrink.
Reduced motion and automation resolve immediately. Destroy restores owned styles
and listeners. `--liquid-design-navigation-gap` customizes clearance;
`--liquid-design-menu-offset-y` is available for manually positioned menus.

The complete portable example is
`.worktrees/liquid-glass/liquid-design/example.html`; copy that entire
`liquid-design/` folder to use it on another website. Runtime needs only its CSS
and JS; `playground.js` is optional demo scenery.

Run `node test-liquid-glass-port.mjs` for standalone visual/interaction contracts.
Build and sync approved sources back into the original plugin with
`node liquid-design/build.mjs --export-portable`. The original worktree also
builds independently with `node tools/build-liquid-design-plugin.mjs`.
