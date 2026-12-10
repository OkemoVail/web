// Refractive light wave for pill-shaped controls (memory Save, Canvas pills).
// Fully procedural: every pixel of light and every displacement vector is
// computed here; no recorded frames, images or textures drive it.
// ActionWave.play(host, origin, {content, swap}) sweeps a curved front from
// `origin` (a button inside `host`) across `host`, bending and frosting
// `content` behind it. `swap(el)` (optional) edits a copy of `content`, which
// is revealed only where the light has passed. Returns false (and applies the
// swap at once) when motion is reduced, so callers can skip waiting.
(() => {
    'use strict';
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const forced = matchMedia('(forced-colors: active)');
    const DURATION = 1700;
    const LIGHT_SCALE = .5, FIELD_SCALE = .25;
    const DISPLACE = 128, FRINGE = 3, BLUR = 2.5;
    const CARD = 424;
    const TAU = Math.PI * 2;
    const live = new Map();
    let raf = 0, ids = 0;

    const style = document.createElement('style');
    style.textContent = '.action-wave-host{position:relative;isolation:isolate;overflow:hidden}'
        + '.action-wave-layer{position:absolute;inset:0;width:100%;height:100%;border-radius:inherit;pointer-events:none;z-index:3}'
        + '.action-wave-origin{position:relative;z-index:4}';
    document.head.append(style);

    const clamp = (n, a = 0, b = 1) => Math.max(a, Math.min(b, n));
    const smooth = n => { n = clamp(n); return n * n * (3 - 2 * n); };
    const mix = (a, b, k) => a + (b - a) * k;
    function wobble(a, t, p) {
        return Math.sin(a * 3 + t * 1.7 + p) * .42 + Math.sin(a * 5 - t * 2.3 + p * 1.9) * .3
            + Math.sin(a * 8 + t * 2.9 + p * .7) * .18 + Math.sin(a * 13 - t * 3.7 + p * 2.6) * .1;
    }
    // Hues of the home page's iridescent field: mint, teal, aqua, a pale
    // crest, sky, lavender.
    const RING_STOPS = [[0, 150, 232, 198], [.17, 96, 212, 196], [.33, 112, 204, 224],
        [.47, 232, 250, 246], [.6, 150, 196, 236], [.78, 168, 172, 240], [1, 142, 136, 226]];
    const EDGE_STOPS = [[0, 168, 172, 240], [TAU / 6, 122, 214, 204], [TAU / 3, 176, 226, 206],
        [TAU / 2, 132, 206, 220], [TAU * 2 / 3, 164, 228, 212], [TAU * 5 / 6, 154, 190, 236], [TAU, 168, 172, 240]];
    function lut(stops, size, span) {
        const out = new Float32Array(size * 3);
        for (let i = 0; i < size; i++) {
            const p = i / (size - 1) * span;
            let k = 1;
            while (k < stops.length - 1 && stops[k][0] < p) k++;
            const a = stops[k - 1], b = stops[k], f = smooth((p - a[0]) / (b[0] - a[0]));
            for (let c = 0; c < 3; c++) out[i * 3 + c] = mix(a[c + 1], b[c + 1], f);
        }
        return out;
    }
    const RING = lut(RING_STOPS, 256, 1), EDGE = lut(EDGE_STOPS, 256, TAU);
    const edgeIndex = a => (Math.round(((a % TAU) + TAU) % TAU / TAU * 255)) & 255;

    // "Along" runs from the origin's left edge toward the far end (mirrored
    // past its right edge); the dome curves across the height.
    function geometry(w, h, gw, gh, o, radius) {
        const n = gw * gh, F = Float32Array, U = Uint8Array;
        const g = {gw, gh, n, vy: new F(n), dir: new Int8Array(n), cx: new F(n), pr: new F(n), pd: new F(n), oc: new F(n), os: new F(n),
            ob: new U(n), e: new F(n), eo: new F(n), cb: new U(n), nx: new F(n), ny: new F(n), rim: new U(n), inner: new U(n)};
        const X = h / 2, R = X * 1.47, capX = R - Math.sqrt(R * R - X * X);
        const hx = w / 2 - radius, hy = h / 2 - radius;
        for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) {
            const k = j * gw + i, x = (i + .5) / gw * w, y = (j + .5) / gh * h;
            const cx = Math.min(Math.abs(y - h / 2), R * .98), root = Math.sqrt(R * R - cx * cx);
            if (x > o.right) { g.vy[k] = x - o.right; g.dir[k] = -1; } else { g.vy[k] = Math.max(0, o.left - x); g.dir[k] = 1; }
            g.cx[k] = y - h / 2;
            g.pr[k] = (R - root) / capX;
            g.pd[k] = Math.sign(y - h / 2) * cx / root / capX;
            const u = x / w;
            g.oc[k] = Math.cos(u * TAU); g.os[k] = (y - h / 2) / (h / 2);
            g.ob[k] = edgeIndex(4.71 + (y / h - .5) * 1.6);
            const px = x - w / 2, py = y - h / 2, qx = Math.abs(px) - hx, qy = Math.abs(py) - hy;
            g.e[k] = -(Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - radius);
            g.eo[k] = (1 - Math.hypot(px / (w / 2), py / (h / 2))) * h / 2;
            let nx, ny;
            if (qx > 0 && qy > 0) { const l = Math.hypot(qx, qy); nx = qx / l; ny = qy / l; } else if (qx > qy) { nx = 1; ny = 0; } else { nx = 0; ny = 1; }
            g.nx[k] = nx * Math.sign(px || 1); g.ny[k] = ny * Math.sign(py || 1);
            const ac = .4 + u * Math.PI * 1.2;
            g.cb[k] = g.rim[k] = edgeIndex(ac);
            g.inner[k] = edgeIndex(ac + 1.05);
        }
        return g;
    }

    function curves(t, L, S, H) {
        const V = 2.15, V2 = 1.2, RAMP = .04, EASE_AT = .3, EASE = .16, x = Math.max(0, t - .02);
        let rise;
        if (x < RAMP) rise = V * x * x / (2 * RAMP);
        else if (x < EASE_AT) rise = V * (x - RAMP / 2);
        else { const d = x - EASE_AT, de = Math.min(d, EASE); rise = V * (EASE_AT - RAMP / 2) + V2 * d + (V - V2) * (de - de * de / (2 * EASE)); }
        const k = clamp(H / 240, .2, 1);
        return {
            front: L * rise,
            sag: S * .2 * smooth((t - .03) / .26) * (1 - .3 * smooth((t - .45) / .2)),
            ringOn: smooth((t - .01) / .15) * (1 - smooth((t - .5) / .26)),
            ringWidth: 40 + 26 * smooth(t / .3),
            edgeWidth: k * (10 + 34 * (1 - smooth((t - .42) / .6))),
            edgeOn: smooth((t - .09) / .22) * (.6 + .4 * (1 - smooth((t - .45) / .5))) * (1 - smooth((t - .85) / 1.2)),
            clearBand: mix(H * .4, -H * .26, smooth((t - .4) / .5)),
            soft: 1 - smooth((t - .38) / .2),
            settle: 1 - smooth((t - .75) / .3),
            blurPx: mix(BLUR, BLUR * 1.7, smooth((t - .42) / .15)),
            frontAmp: 5 + 12 * smooth((t - .18) / .25),
            pinch: smooth(t / .05) * (1 - smooth((t - .147) / .07)),
            lift: .083 * smooth((t - .026) / .17),
            hy: smooth((t - .15) / .2) * (.048 * (1 - smooth((t - .362) / .203)) + .0098 * (1 - smooth((t - .609) / .356))),
            hx: smooth((t - .3) / .25) * .045 * (1 - smooth((t - .56) / .36))
        };
    }
    function frameNoise(t) {
        const front = new Float32Array(256), edge = new Float32Array(256), blob = new Float32Array(256);
        for (let i = 0; i < 256; i++) {
            const a = i / 256 * TAU;
            front[i] = wobble(a, t, .3); edge[i] = wobble(a, t * .8, 2.1);
            blob[i] = Math.sin(a * 2 + t * 1.1 + 1.3) * .55 + Math.sin(a * 3 - t * 1.6 + 4.2) * .35 + Math.sin(a * 5 + t * 2.2) * .15;
        }
        return {front, edge, blob};
    }

    function buildFilter(s, id) {
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('aria-hidden', 'true');
        svg.style.cssText = 'position:absolute;width:0;height:0;pointer-events:none';
        const b = s.content.getBoundingClientRect();
        svg.innerHTML = `<defs><filter id="${id}" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse"
            x="-80" y="-40" width="${b.width + 160}" height="${b.height + 80}" color-interpolation-filters="sRGB">
          <feImage x="${-s.cx0}" y="${-s.cy0}" width="${s.w}" height="${s.h}" preserveAspectRatio="none" result="field"/>
          <feDisplacementMap in="SourceGraphic" in2="field" scale="0" xChannelSelector="R" yChannelSelector="G" result="bent"/>
          <feGaussianBlur in="bent" stdDeviation="0" result="soft"/>
          <feColorMatrix in="field" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 1 0 0" result="mask"/>
          <feComposite in="soft" in2="mask" operator="in" result="blurpart"/>
          <feComposite in="bent" in2="mask" operator="out" result="clearpart"/>
          <feComposite in="clearpart" in2="blurpart" operator="arithmetic" k2="1" k3="1" result="mixed"/>
          <feDisplacementMap in="mixed" in2="field" scale="0" xChannelSelector="R" yChannelSelector="G" result="warm"/>
          <feColorMatrix in="warm" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="red"/>
          <feDisplacementMap in="mixed" in2="field" scale="0" xChannelSelector="R" yChannelSelector="G" result="cool"/>
          <feColorMatrix in="cool" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0" result="cyan"/>
          <feBlend in="red" in2="cyan" mode="screen"/>
        </filter></defs>`;
        return svg;
    }

    function paintLight(s, t, c, noise) {
        const g = s.light, data = s.image.data, dark = s.dark;
        const drift = Math.sin(t * 1.3) * .5, cd = Math.cos(drift), sd = Math.sin(drift);
        // Frosted tint: darkens on dark surfaces, milky on light ones.
        const tr = dark ? 20 : 255, tg = dark ? 30 : 255, tb = dark ? 40 : 255, ta = dark ? .26 : .34;
        for (let k = 0; k < g.n; k++) {
            const front = c.front + noise.front[g.ob[k]] * c.frontAmp, sl = c.sag * g.pd[k];
            const delta = (g.vy[k] + c.sag * g.pr[k] - front) / Math.sqrt(1 + sl * sl), e = g.e[k];
            let lr = 0, lg = 0, lb = 0, la = 0;
            if (c.ringOn > 0 && delta > -c.ringWidth * 2.6 && delta < c.ringWidth * 1.8) {
                const sN = delta / c.ringWidth;
                const body = sN > 0 ? Math.exp(-sN * sN * 1.1) : Math.exp(-sN * sN * .42);
                const tilt = .13 * (g.os[k] * cd + g.oc[k] * sd) + .1 * g.oc[k];
                const li = (clamp(.47 - sN * .34 + tilt) * 255 | 0) * 3;
                const crest = Math.exp(-delta * delta / 160) * .26, a = c.ringOn * Math.min(1, body * .72);
                lr = RING[li] * a + 240 * crest * c.ringOn; lg = RING[li + 1] * a + 255 * crest * c.ringOn; lb = RING[li + 2] * a + 250 * crest * c.ringOn;
                la = a + crest * c.ringOn * .6;
            }
            const passed = smooth((10 - delta) / 50), ew = c.edgeWidth * (1 + .75 * noise.blob[g.cb[k]]);
            if (c.edgeOn > 0 && passed > 0 && e < c.edgeWidth * 4.5) {
                const depth = Math.max(0, e + noise.edge[g.cb[k]] * ew * .7) / Math.max(4, ew);
                const glow = Math.exp(-depth * depth * 1.25), rim = Math.exp(-Math.max(0, e) / 2.2), strength = c.edgeOn * passed;
                const ri = g.rim[k] * 3, ii = g.inner[k] * 3, m = clamp(depth * .9), ga = strength * glow * .5, ra = strength * rim * .5;
                lr += mix(EDGE[ri], EDGE[ii], m) * ga + (EDGE[ri] * .75 + 60) * ra;
                lg += mix(EDGE[ri + 1], EDGE[ii + 1], m) * ga + (EDGE[ri + 1] * .75 + 60) * ra;
                lb += mix(EDGE[ri + 2], EDGE[ii + 2], m) * ga + (EDGE[ri + 2] * .75 + 60) * ra;
                la += ga + ra;
            }
            const inside = smooth((-delta + 10) / 60);
            const frosted = inside * Math.max(smooth((c.clearBand + noise.blob[g.cb[k]] * s.h * .05 - g.eo[k]) / 12), c.soft) * c.settle;
            la = Math.min(1, la);
            const keep = ta * frosted * (1 - la), alpha = la + keep, i = k * 4;
            if (alpha < .004) { data[i + 3] = 0; continue; }
            let r = (lr + tr * keep) / alpha, gg = (lg + tg * keep) / alpha, bb = (lb + tb * keep) / alpha;
            const peak = Math.max(r, gg, bb);
            if (peak > 235) { const f = (235 + (peak - 235) * .15) / peak; r *= f; gg *= f; bb *= f; }
            data[i] = Math.min(255, r); data[i + 1] = Math.min(255, gg); data[i + 2] = Math.min(255, bb); data[i + 3] = alpha * 255;
        }
        s.ctx.putImageData(s.image, 0, 0);
    }

    function paintField(s, c, noise) {
        const g = s.field, data = s.fieldImage.data, scale = 255 / DISPLACE, L = s.Lw;
        for (let k = 0; k < g.n; k++) {
            const e = g.e[k], front = c.front + noise.front[g.ob[k]] * c.frontAmp, sl = c.sag * g.pd[k];
            const delta = (g.vy[k] + c.sag * g.pr[k] - front) / Math.sqrt(1 + sl * sl);
            const back = smooth(-delta / (s.L * .25)), fore = 1 - back;
            const da = Math.max(0, delta) / s.L, hv = Math.max(0, g.vy[k]) / s.L;
            const low = Math.max(0, 1 - hv / .75), cxk = g.cx[k];
            const up = L * c.lift * Math.exp(-da / .07) * fore;
            const spread = .08 * (c.lift / .083) * Math.exp(-da / .07) * fore * fore;
            const along = .006 * L * c.pinch - up - c.hy * L * Math.pow(hv, .47) * back;
            const across = -.042 * cxk * Math.pow(low, 1.5) * c.pinch + cxk * (spread + c.hx * Math.pow(low, 1.2) * back);
            let ox = -g.dir[k] * along, oy = -across, mask = 0;
            if (c.pinch > 0) { const side = Math.min(1, Math.abs(cxk) / (s.h * .5)); mask = c.pinch * low * low * side * side * .9; }
            const ew = c.edgeWidth * (1 + .75 * noise.blob[g.cb[k]]), contour = e + noise.edge[g.cb[k]] * ew * .7;
            const passed = smooth((10 - delta) / 50);
            const lip = Math.exp(-Math.pow((contour - ew) / (ew * .7 + 6), 2)) * passed * c.settle;
            ox += g.nx[k] * lip * 2; oy += g.ny[k] * lip * 2;
            const frosted = smooth((-delta + 10) / 60) * Math.max(smooth((c.clearBand + noise.blob[g.cb[k]] * s.h * .05 - g.eo[k]) / 12), c.soft) * c.settle;
            const ahead = Math.exp(-(Math.max(0, delta) ** 2) / 900 - (Math.min(0, delta) ** 2) / 3600) * c.ringOn * .8;
            mask = Math.max(mask, frosted, ahead, lip * .6);
            const i = k * 4;
            data[i] = clamp(128 + ox * scale, 0, 255); data[i + 1] = clamp(128 + oy * scale, 0, 255);
            data[i + 2] = 255 * clamp(mask); data[i + 3] = 255;
        }
        s.mapctx.putImageData(s.fieldImage, 0, 0);
        s.feImage.setAttribute('href', s.map.toDataURL());
    }

    function setMask(el, value) {
        el.style.maskImage = el.style.webkitMaskImage = value;
    }
    function clear(host, commit = true) {
        const s = live.get(host);
        if (!s) return;
        live.delete(host);
        s.layer.remove(); s.svg.remove(); s.next?.remove();
        s.content.style.removeProperty('filter');
        setMask(s.content, '');
        s.content.removeAttribute('aria-hidden');
        for (const p of ['box-shadow', 'filter']) s.origin.style.removeProperty(p);
        s.origin.classList.remove('action-wave-origin');
        if (s.addedHost) host.classList.remove('action-wave-host');
        if (commit && s.swap && !s.swapped) s.swap(s.content);
        s.resolve();
    }

    function render(now) {
        for (const [host, s] of live) {
            if (!host.isConnected) { clear(host); continue; }
            const t = (now - s.start) / 1000;
            if (t * 1000 >= DURATION) { clear(host); continue; }
            const c = curves(t, s.L, s.S, s.h), noise = frameNoise(t);
            if (s.swap && !s.swapped) {
                // Reveal edge sits just behind the bright crest.
                const edge = s.left - (c.front - c.ringWidth * .5) - s.cx0;
                if (edge < -40) { s.swapped = true; s.swap(s.content); s.next.remove(); s.next = null; setMask(s.content, ''); }
                else {
                    const a = `${edge - 18}px`, b = `${edge + 18}px`;
                    setMask(s.next, `linear-gradient(to right, transparent ${a}, #000 ${b})`);
                    setMask(s.content, `linear-gradient(to right, #000 ${a}, transparent ${b})`);
                }
            }
            paintLight(s, t, c, noise);
            const g = smooth(t / .07) * (1 - smooth((t - .12) / .4));
            s.origin.style.boxShadow = `inset ${6 * g}px 0 ${14 * g}px rgb(240 255 250 / ${.55 * g}), 0 0 ${22 * g}px ${3 * g}px rgb(150 222 214 / ${.45 * g})`;
            s.origin.style.filter = `brightness(${1 + .12 * g})`;
            if (c.settle > 0) {
                s.content.style.filter = s.url;
                if (s.next) s.next.style.filter = s.url;
                s.displace[0].setAttribute('scale', String(DISPLACE * smooth(c.settle / .2)));
                s.displace[1].setAttribute('scale', String(FRINGE * c.settle));
                s.displace[2].setAttribute('scale', String(-FRINGE * c.settle));
                s.blur.setAttribute('stdDeviation', String(c.blurPx * c.settle));
                const frame = Math.floor(now / 16.667);
                if (frame !== s.lastField) { s.lastField = frame; paintField(s, c, noise); }
            } else {
                s.content.style.filter = '';
                if (s.next) s.next.style.filter = '';
            }
        }
        raf = live.size ? requestAnimationFrame(render) : 0;
    }

    function play(host, origin, {content = host.firstElementChild, swap = null} = {}) {
        if (!host?.isConnected || !origin || !content) return Promise.resolve(false);
        clear(host);
        if (reduced.matches || forced.matches || document.hidden) { swap?.(content); return Promise.resolve(false); }
        const addedHost = !host.classList.contains('action-wave-host');
        host.classList.add('action-wave-host');
        origin.classList.add('action-wave-origin');
        const w = host.clientWidth, h = host.clientHeight;
        if (w < 40 || h < 16) { clear(host); swap?.(content); return Promise.resolve(false); }
        const hb = host.getBoundingClientRect(), ob = origin.getBoundingClientRect(), cb = content.getBoundingClientRect();
        const left = ob.left - hb.left - host.clientLeft, right = ob.right - hb.left - host.clientLeft;
        const radius = Math.min(h / 2, w / 2, parseFloat(getComputedStyle(host).borderTopLeftRadius) || 0);
        const map = document.createElement('canvas');
        map.width = Math.ceil(w * FIELD_SCALE); map.height = Math.ceil(h * FIELD_SCALE);
        const layer = document.createElement('canvas');
        layer.className = 'action-wave-layer';
        layer.width = Math.ceil(w * LIGHT_SCALE); layer.height = Math.ceil(h * LIGHT_SCALE);
        layer.setAttribute('aria-hidden', 'true');
        const ctx = layer.getContext('2d'), mapctx = map.getContext('2d');
        const L = Math.max(left, 1), o = {left, right};
        const s = {
            host, origin, content, swap, swapped: false, start: performance.now(), lastField: -1, addedHost,
            w, h, L, S: h * 1.4, Lw: Math.min(L, CARD) * .55, left,
            cx0: cb.left - hb.left - host.clientLeft, cy0: cb.top - hb.top - host.clientTop,
            dark: !!host.closest('.dark'),
            layer, ctx, image: ctx.createImageData(layer.width, layer.height),
            map, mapctx, fieldImage: mapctx.createImageData(map.width, map.height),
            light: geometry(w, h, layer.width, layer.height, o, radius),
            field: geometry(w, h, map.width, map.height, o, radius)
        };
        const id = `action-wave-${++ids}`;
        s.svg = buildFilter(s, id);
        s.url = `url(#${id})`;
        s.feImage = s.svg.querySelector('feImage');
        s.displace = [...s.svg.querySelectorAll('feDisplacementMap')];
        s.blur = s.svg.querySelector('feGaussianBlur');
        host.append(s.svg, layer);
        if (swap) {
            const next = content.cloneNode(true);
            next.setAttribute('aria-hidden', 'true');
            next.style.cssText += `;position:absolute;left:${s.cx0}px;top:${s.cy0}px;width:${cb.width}px;height:${cb.height}px;margin:0;pointer-events:none`;
            swap(next);
            setMask(next, 'linear-gradient(transparent, transparent)');
            content.after(next);
            s.next = next;
        }
        const done = new Promise(resolve => { s.resolve = () => resolve(true); });
        live.set(host, s);
        if (!raf) raf = requestAnimationFrame(render);
        return done;
    }

    const clearAll = () => [...live.keys()].forEach(host => clear(host));
    reduced.addEventListener('change', clearAll);
    forced.addEventListener('change', clearAll);
    addEventListener('pagehide', clearAll);
    document.addEventListener('visibilitychange', () => { if (document.hidden) clearAll(); });
    window.ActionWave = {play, clear};
})();
