(function (root) {
  'use strict';
  // Scene-backed, software lens. Canvas2D is deliberate: every browser uses
  // the same bilinear sampler and SDF, without a WebGL context per button or
  // a screenshot of the document. Only explicit page-owned sources are read.
  var lenses = new Set(), scenes = new WeakMap(), fields = new Map(), queue = new Set();
  var frame = 0, videoFrame = 0, lastVideo = 0, unsubscribe = null, observer = null, running = false;
  var sources = new WeakMap(), sourceSerial = 0;
  // Separate queries: some engines reject a whole comma list when one newer
  // preference is unknown, silently losing the supported contrast setting.
  var preferences = ['(prefers-reduced-transparency: reduce)', '(prefers-contrast: more)', '(forced-colors: active)'].map(function (q) { return root.matchMedia(q); });
  function plain() { return preferences.some(function (q) { return q.matches; }); }
  var intersection = root.IntersectionObserver ? new root.IntersectionObserver(function (entries) {
    entries.forEach(function (e) { lenses.forEach(function (lens) { if (lens.material === e.target) { lens.visible = e.isIntersecting; if (lens.visible) enqueue(lens); } }); });
  }) : null;
  function sourceFor(material) {
    var scene = material.closest('[data-liquid-design-scene]');
    if (!scene) return null;
    var entry = scenes.get(scene);
    if (entry && entry.explicit) return scene.contains(entry.source) ? entry : null;
    var source = scene.querySelector('[data-liquid-design-backdrop-source]');
    if (!source || !/^(IMG|CANVAS|VIDEO)$/.test(source.tagName)) return null;
    if (!entry || entry.source !== source) { entry = { scene: scene, source: source, explicit: false, version: 0 }; scenes.set(scene, entry); }
    return entry;
  }
  function eligible(lens) {
    var el = lens.material, owner = el.closest('[data-liquid-design-renderer]');
    if (document.hidden || !el.isConnected || plain() || (owner && owner.getAttribute('data-liquid-design-renderer') === 'native')) return false;
    if (el.closest('[data-liquid-design-refraction="off"]')) return false;
    return document.documentElement.getAttribute('data-liquid-design-refraction') === 'on' || !navigator.webdriver;
  }
  function enqueue(lens) {
    if (lens.disposed || !lens.shape) return;
    if (!eligible(lens) || !sourceFor(lens.material)) { disable(lens); return; }
    if (intersection && !lens.visible) return;
    queue.add(lens);
    if (!frame) frame = root.requestAnimationFrame(drain);
  }
  function refresh() { lenses.forEach(enqueue); }
  function drain() {
    frame = 0;
    if (document.hidden) { queue.clear(); return; }
    var start = performance.now(), budget = root.LiquidDesignQuality.get().budget;
    for (var lens of queue) {
      queue.delete(lens);
      render(lens);
      if (performance.now() - start >= budget) break;
    }
    if (queue.size) frame = root.requestAnimationFrame(drain);
  }
  function videoTick(time) {
    videoFrame = 0;
    if (document.hidden) return;
    var active = false;
    lenses.forEach(function (lens) {
      var entry = sourceFor(lens.material);
      if (!entry || entry.source.tagName !== 'VIDEO' || entry.source.paused || !lens.visible || !eligible(lens)) return;
      active = true;
      if (time - lastVideo >= root.LiquidDesignQuality.get().videoGap) enqueue(lens);
    });
    if (time - lastVideo >= root.LiquidDesignQuality.get().videoGap) lastVideo = time;
    if (active) videoFrame = root.requestAnimationFrame(videoTick);
  }
  function onMedia(e) {
    var changed = new Set();
    lenses.forEach(function (lens) { var s = sourceFor(lens.material); if (s && s.source === e.target) { if (!changed.has(s)) { s.version++; changed.add(s); } lens.last = ''; enqueue(lens); } });
    if (!videoFrame && !document.hidden) videoFrame = root.requestAnimationFrame(videoTick);
  }
  function visibility() {
    if (document.hidden) {
      root.cancelAnimationFrame(frame); frame = 0; queue.clear(); root.cancelAnimationFrame(videoFrame); videoFrame = 0;
    } else { refresh(); onMedia({}); }
  }
  function preference() { lenses.forEach(function (lens) { if (plain()) disable(lens); else enqueue(lens); }); }
  function start() {
    if (running) return; running = true;
    root.addEventListener('scroll', refresh, { capture: true, passive: true }); root.addEventListener('resize', refresh);
    document.addEventListener('visibilitychange', visibility);
    ['load', 'loadeddata', 'seeked', 'play', 'pause'].forEach(function (name) { document.addEventListener(name, onMedia, true); });
    preferences.forEach(function (q) { q.addEventListener('change', preference); });
    observer = new MutationObserver(refresh);
    observer.observe(document.documentElement, { subtree: true, attributes: true, attributeFilter: ['data-liquid-design-renderer', 'data-liquid-design-refraction', 'data-liquid-design-scene', 'data-liquid-design-backdrop-source'] });
    unsubscribe = root.LiquidDesignQuality.subscribe(function () { fields.clear(); lenses.forEach(function (l) { l.last = ''; enqueue(l); }); });
  }
  function stop() {
    if (!running) return; running = false;
    root.removeEventListener('scroll', refresh, true); root.removeEventListener('resize', refresh);
    document.removeEventListener('visibilitychange', visibility);
    ['load', 'loadeddata', 'seeked', 'play', 'pause'].forEach(function (name) { document.removeEventListener(name, onMedia, true); });
    preferences.forEach(function (q) { q.removeEventListener('change', preference); }); if (unsubscribe) unsubscribe(); unsubscribe = null;
    if (observer) observer.disconnect(); observer = null;
    root.cancelAnimationFrame(frame); frame = 0; root.cancelAnimationFrame(videoFrame); videoFrame = 0;
    queue.clear(); fields.clear();
  }
  function disable(lens) {
    queue.delete(lens); lens.last = '';
    lens.material.style.removeProperty('--lgr-legibility-fill');
    if (lens.canvas) { lens.canvas.remove(); lens.canvas.width = 0; lens.canvas.height = 0; lens.canvas = null; }
    if (lens.veil) { lens.veil.remove(); lens.veil = null; }
    if (lens.material.getAttribute('data-lgp-refracting') === 'shared') lens.material.removeAttribute('data-lgp-refracting');
  }
  function sample(source, rect, capture, ctx, cs) {
    var iw = source.naturalWidth || source.videoWidth || source.width, ih = source.naturalHeight || source.videoHeight || source.height;
    if (!iw || !ih || (source.tagName === 'IMG' && !source.complete) || (source.tagName === 'VIDEO' && source.readyState < 2)) return false;
    var dw = rect.width, dh = rect.height, fit = cs.objectFit;
    if (fit === 'cover' || fit === 'contain') { var s = (fit === 'cover' ? Math.max : Math.min)(dw / iw, dh / ih); dw = iw * s; dh = ih * s; }
    else if (fit === 'none') { dw = iw; dh = ih; }
    else if (fit === 'scale-down') { var scale = Math.min(1, rect.width / iw, rect.height / ih); dw = iw * scale; dh = ih * scale; }
    var pos = cs.objectPosition.split(/\s+/);
    function offset(value, free) { return /%$/.test(value) ? parseFloat(value) * free / 100 : parseFloat(value) || 0; }
    var left = rect.left + offset(pos[0] || '50%', rect.width - dw), top = rect.top + offset(pos[1] || '50%', rect.height - dh);
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    ctx.save(); ctx.beginPath(); ctx.rect((rect.left - capture.x) * capture.sx, (rect.top - capture.y) * capture.sy, rect.width * capture.sx, rect.height * capture.sy); ctx.clip();
    try { ctx.drawImage(source, (left - capture.x) * capture.sx, (top - capture.y) * capture.sy, dw * capture.sx, dh * capture.sy); }
    finally { ctx.restore(); }
    return true;
  }
  function legibility(lens, pixels, w, h) {
    var cs = getComputedStyle(lens.material.parentElement), tint = cs.getPropertyValue('--liquid-design-tint').trim();
    var label = lens.material.parentElement.querySelector('.lgp-content, [data-liquid-button]');
    var ink = ((label ? getComputedStyle(label).color : cs.color).match(/[\d.]+/g) || []).map(Number);
    function channel(v) { v /= 255; return v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }
    function lum(r, g, b) { return .2126 * channel(r) + .7152 * channel(g) + .0722 * channel(b); }
    var L = lum(ink[0] || 0, ink[1] || 0, ink[2] || 0), worst = Infinity;
    // Read a bounded 80 points in the central label region from pixels already
    // in memory. DOM hit testing misses pointer-inert scene images/canvases.
    for (var y = 0; y < 5; y++) for (var x = 0; x < 16; x++) {
      var i = (Math.floor(h * (.3 + y * .1)) * w + Math.floor(w * (.25 + x / 30))) * 4;
      if (pixels[i + 3] < 240) continue;
      var B = lum(pixels[i], pixels[i + 1], pixels[i + 2]);
      worst = Math.min(worst, (Math.max(L, B) + .05) / (Math.min(L, B) + .05));
    }
    // Explicit semantic tints remain author-owned. The neutral support layer
    // is only for shared backgrounds; no glow or extra backdrop filter.
    var fill = (!tint || tint === 'transparent') && worst < 4.5 ? (L > .5 ? 'rgb(0 0 0 / .56)' : 'rgb(255 255 255 / .56)') : '';
    if (fill) lens.material.style.setProperty('--lgr-legibility-fill', fill);
    else lens.material.style.removeProperty('--lgr-legibility-fill');
  }
  function render(lens) {
    if (!eligible(lens)) { disable(lens); return; }
    var entry = sourceFor(lens.material);
    if (!entry) { disable(lens); return; }
    var rect = lens.material.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2 || rect.bottom <= 0 || rect.top >= innerHeight || rect.right <= 0 || rect.left >= innerWidth) { lens.visible = false; return; }
    lens.visible = true;
    var quality = root.LiquidDesignQuality.get(), shape = lens.shape;
    var localFrame = root.LiquidDesignFrame(lens.material);
    var angle = localFrame ? localFrame.angle * Math.PI / 180 : 0, cos = Math.cos(angle), sin = Math.sin(angle);
    var scale = Math.min(1, quality.max / Math.max(shape.w, shape.h));
    var cw = Math.max(2, Math.round(shape.w * scale)), ch = Math.max(2, Math.round(shape.h * scale));
    var sourceRect = entry.source.getBoundingClientRect();
    var sourceStyle = getComputedStyle(entry.source);
    if (!sourceRect.width || !sourceRect.height) { disable(lens); return; }
    if (!sources.has(entry.source)) sources.set(entry.source, ++sourceSerial);
    var key = [sources.get(entry.source), shape.key, cw, ch, rect.left.toFixed(1), rect.top.toFixed(1), rect.width.toFixed(1), rect.height.toFixed(1),
      sourceRect.left.toFixed(1), sourceRect.top.toFixed(1), sourceRect.width.toFixed(1), sourceRect.height.toFixed(1), entry.version,
      entry.source.currentSrc || '', sourceStyle.objectFit, sourceStyle.objectPosition, localFrame ? localFrame.angle.toFixed(2) : '', entry.source.tagName === 'VIDEO' ? entry.source.currentTime.toFixed(3) : ''].join(':');
    var strength = parseFloat(getComputedStyle(lens.material).getPropertyValue('--liquid-design-refraction'));
    strength = strength >= 0 ? Math.min(4, strength) : 1;
    key += ':' + strength;
    if (lens.last === key) { if (lens.image) legibility(lens, lens.image.data, cw, ch); return; }
    if (lens.failed === key) return;
    var short = Math.min.apply(null, shape.boxes.map(function (b) { return Math.min(b.w, b.h); }));
    // Native SVG's normalized channels cover +/- .5 of scale, not +/- 1.
    var bezel = Math.round(Math.min(26, Math.max(8, short * .28))), displacement = bezel * 1.8 * strength;
    var fieldKey = shape.key + ':' + cw + 'x' + ch, field = fields.get(fieldKey);
    if (!field) {
      field = root.LiquidDesignRefraction.fieldData(shape.w, shape.h, shape.boxes, shape.blend, bezel, cw, ch);
      fields.set(fieldKey, field); if (fields.size > 24) fields.delete(fields.keys().next().value);
    }
    var padX = Math.ceil(displacement * cw / shape.w) + 2, padY = Math.ceil(displacement * ch / shape.h) + 2;
    var input = lens.input || (lens.input = document.createElement('canvas'));
    var sw = cw + padX * 2, sh = ch + padY * 2;
    if (input.width !== sw) input.width = sw; if (input.height !== sh) input.height = sh;
    var sx = cw / rect.width, sy = ch / rect.height;
    var ctx = input.getContext('2d', { willReadFrequently: true });
    if (!ctx) { disable(lens); return; }
    try {
      if (!sample(entry.source, sourceRect, { x: rect.left - padX / sx, y: rect.top - padY / sy, sx: sx, sy: sy }, ctx, sourceStyle)) { disable(lens); return; }
      var source = ctx.getImageData(0, 0, sw, sh).data;
    } catch (e) {
      // Cross-origin without CORS, protected video, or lost canvas. Keep the
      // normal CSS material, never a stale image or an unreadable clear face.
      disable(lens); lens.failed = key; input.width = 0; input.height = 0; lens.input = null;
      lens.material.setAttribute('data-lgp-refraction-unavailable', ''); return;
    }
    if (!lens.canvas) {
      lens.canvas = document.createElement('canvas'); lens.canvas.className = 'lgr-backdrop'; lens.canvas.setAttribute('aria-hidden', 'true');
      lens.material.prepend(lens.canvas);
      lens.veil = document.createElement('span'); lens.veil.className = 'lgr-veil'; lens.veil.setAttribute('aria-hidden', 'true'); lens.canvas.after(lens.veil);
    }
    var canvas = lens.canvas; if (canvas.width !== cw) canvas.width = cw; if (canvas.height !== ch) canvas.height = ch;
    var output = canvas.getContext('2d');
    var image = lens.image;
    if (!image || image.width !== cw || image.height !== ch) image = lens.image = output.createImageData(cw, ch);
    var pixels = image.data; pixels.fill(0);
    var rotatedW = localFrame ? localFrame.width * localFrame.scale : rect.width;
    var rotatedH = localFrame ? localFrame.height * localFrame.scale : rect.height;
    // Bilinear sampling at displaced positions; the flat centre maps exactly
    // to the undisplaced source. Premultiplied alpha avoids dark image seams.
    for (var y = 0; y < ch; y++) for (var x = 0; x < cw; x++) {
      var i = y * cw + x, o = i * 4;
      if (!field.alpha[i]) continue;
      var u = x + field.dx[i] * displacement * cw / shape.w, v = y + field.dy[i] * displacement * ch / shape.h;
      if (localFrame) {
        var lx = ((u + .5) / cw - .5) * rotatedW, ly = ((v + .5) / ch - .5) * rotatedH;
        u = ((lx * cos - ly * sin) / rect.width + .5) * cw - .5;
        v = ((lx * sin + ly * cos) / rect.height + .5) * ch - .5;
      }
      u = Math.max(0, Math.min(sw - 1.001, u + padX));
      v = Math.max(0, Math.min(sh - 1.001, v + padY));
      var ix = Math.floor(u), iy = Math.floor(v), fx = u - ix, fy = v - iy;
      var i0 = (iy * sw + ix) * 4, i1 = i0 + 4, i2 = i0 + sw * 4, i3 = i2 + 4;
      var a0 = (1 - fx) * (1 - fy) * source[i0 + 3] / 255, a1 = fx * (1 - fy) * source[i1 + 3] / 255;
      var a2 = (1 - fx) * fy * source[i2 + 3] / 255, a3 = fx * fy * source[i3 + 3] / 255, a = a0 + a1 + a2 + a3;
      if (a > 0) for (var c = 0; c < 3; c++) {
        pixels[o + c] = (source[i0 + c] * a0 + source[i1 + c] * a1 + source[i2 + c] * a2 + source[i3 + c] * a3) / a;
      }
      pixels[o + 3] = a * field.alpha[i];
    }
    output.putImageData(image, 0, 0);
    legibility(lens, pixels, cw, ch);
    lens.last = key; lens.failed = ''; lens.count++;
    canvas.setAttribute('data-ready', 'true'); canvas.setAttribute('data-render-count', lens.count);
    lens.material.setAttribute('data-lgp-refracting', 'shared'); lens.material.removeAttribute('data-lgp-refraction-unavailable');
    if (entry.source.tagName === 'VIDEO' && !entry.source.paused && !videoFrame) videoFrame = root.requestAnimationFrame(videoTick);
  }
  function attach(material) {
    var lens = { material: material, shape: null, last: '', canvas: null, input: null, visible: false, disposed: false, count: 0 };
    lenses.add(lens); start(); if (intersection) intersection.observe(material);
    function update(w, h, boxes, blend) {
      if (!(w > 4 && h > 4) || !boxes.length) { lens.shape = null; disable(lens); return; }
      var shape = { w: w, h: h, boxes: boxes, blend: blend };
      shape.key = JSON.stringify(shape);
      lens.shape = shape; enqueue(lens);
    }
    return {
      update: function (w, h, rx, ry, baseW, baseH) {
        var bw = Math.round(baseW || w), bh = Math.round(baseH || h), r = Math.round(Math.min(rx * bw / w, ry * bh / h, bw / 2, bh / 2));
        update(bw, bh, [{ x: 0, y: 0, w: bw, h: bh, r: r }], 0);
      },
      updateShape: function (w, h, boxes, blend) {
        function snap(v) { return Math.round(v / 2) * 2; }
        update(snap(w), snap(h), boxes.map(function (b) { return { x: snap(b.x), y: snap(b.y), w: snap(b.w), h: snap(b.h), r: snap(Math.min(b.rx === undefined ? b.r || 0 : b.rx, b.ry === undefined ? b.r || 0 : b.ry, b.w / 2, b.h / 2)) }; }), blend);
      },
      disable: function () { disable(lens); },
      destroy: function () {
        lens.disposed = true; disable(lens); if (intersection) intersection.unobserve(material);
        if (lens.input) { lens.input.width = 0; lens.input.height = 0; lens.input = null; }
        lens.image = null; lenses.delete(lens); if (!lenses.size) stop();
      }
    };
  }
  root.LiquidDesignRenderer = {
    attach: attach,
    setBackdrop: function (scene, source) {
      if (!scene || !source || !/^(IMG|CANVAS|VIDEO)$/.test(source.tagName) || !scene.contains(source)) throw new TypeError('Backdrop must be an image, canvas or video inside its scene.');
      scene.setAttribute('data-liquid-design-scene', ''); scenes.set(scene, { scene: scene, source: source, explicit: true, version: 0 });
      lenses.forEach(function (l) { l.last = ''; }); refresh();
    },
    invalidate: function (source) {
      var touched = new Set();
      lenses.forEach(function (lens) { var entry = sourceFor(lens.material); if (entry && (!source || entry.source === source || entry.scene === source)) { if (!touched.has(entry)) { entry.version++; touched.add(entry); } lens.last = ''; enqueue(lens); } });
    },
    info: function () { return { renderer: 'shared', quality: root.LiquidDesignQuality.name(), maxLensPixels: root.LiquidDesignQuality.get().max, activeLenses: Array.from(lenses).filter(function (l) { return !!l.canvas; }).length, cachedFields: fields.size, queued: queue.size }; }
  };
})(window);
