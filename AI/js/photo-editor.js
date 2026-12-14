// One normalized crop drives the preview and exported avatar. Drafts never
// touch settings; Save exports a square so every avatar consumer agrees.
(() => {
    'use strict';
    const dialog = document.createElement('dialog');
    dialog.id = 'photo-editor';
    dialog.setAttribute('aria-labelledby', 'photo-editor-title');
    dialog.innerHTML = `<header><button type="button" id="photo-cancel">Cancel</button><h2 id="photo-editor-title">Edit photo</h2><button type="button" id="photo-save" disabled>Save</button></header>
        <div class="photo-editor-content"><p id="photo-help">Drag to position. Pinch or use the slider to zoom.</p>
        <div id="photo-crop" tabindex="0" role="group" aria-label="Photo position" aria-describedby="photo-help"><img alt="" draggable="false"><div class="photo-crop-mask" aria-hidden="true"></div></div>
        <div class="photo-zoom-row"><label for="photo-zoom">Zoom</label><output id="photo-zoom-value" for="photo-zoom">1.0×</output></div>
        <input id="photo-zoom" type="range" min="1" max="4" step="0.01" value="1" disabled>
        <div class="photo-editor-actions"><button type="button" id="photo-choose">Choose photo</button><button type="button" id="photo-reset" disabled>Reset</button></div>
        <p id="photo-error" role="status"></p></div>`;
    document.body.append(dialog);
    if (document.body.dataset.page === 'account') {
        // Account source selection lives only in the avatar menu.
        dialog.querySelector('#photo-choose').hidden = true;
        const form = document.createElement('form');
        form.id = 'photo-link-form'; form.hidden = true;
        form.innerHTML = `<label for="photo-link-url">Image URL</label><div class="photo-link-row"><input id="photo-link-url" type="url" required placeholder="https://example.com/photo.jpg" aria-describedby="photo-link-help"><button type="submit">Load image</button></div><p id="photo-link-help">Use a direct HTTPS image link. The host must allow loading images from other sites. Nothing is saved until you choose Save.</p>`;
        dialog.querySelector('#photo-error').before(form);
        form.onsubmit = async event => {
            event.preventDefault();
            let url;
            try {
                url = new URL(form.querySelector('input').value.trim());
                if (url.protocol !== 'https:' || url.username || url.password) throw new Error();
            } catch { showError('Enter a direct HTTPS image URL without a username or password.'); return; }
            cancelLink();
            const token = ++generation;
            const controller = new AbortController(); linkRequest = controller;
            const timeout = setTimeout(() => controller.abort(), 15000);
            const submit = form.querySelector('button'); submit.disabled = true;
            save.disabled = slider.disabled = reset.disabled = true;
            showError('Loading image…');
            try {
                const response = await fetch(url.href, {signal:controller.signal, credentials:'omit', referrerPolicy:'no-referrer'});
                if (!response.ok || !response.headers.get('content-type')?.toLowerCase().startsWith('image/')) throw new Error();
                const limit = 10 * 1024 * 1024;
                if (Number(response.headers.get('content-length')) > limit || !response.body) throw new Error();
                const reader = response.body.getReader(), chunks = []; let size = 0;
                while (true) {
                    const {done, value} = await reader.read(); if (done) break;
                    size += value.byteLength;
                    if (size > limit) { await reader.cancel(); throw new Error(); }
                    chunks.push(value);
                }
                const data = await new Promise((resolve, reject) => {
                    const file = new FileReader(); file.onload = () => resolve(file.result); file.onerror = reject;
                    file.readAsDataURL(new Blob(chunks, {type:response.headers.get('content-type')}));
                });
                if (token === generation && dialog.open) await load(data);
            } catch {
                if (token === generation && dialog.open) {
                    showError('This link could not be loaded. Use a direct image under 10 MB from a host that allows cross-site access, or upload the file instead.');
                    save.disabled = slider.disabled = reset.disabled = !draft;
                }
            } finally {
                clearTimeout(timeout);
                if (linkRequest === controller) { linkRequest = null; submit.disabled = false; }
            }
        };
    }
    // This root-level modal is outside Settings; its clicks aren't outside
    // dismissals of the underlying Settings panel.
    dialog.addEventListener('click', e => e.stopPropagation());
    const crop = dialog.querySelector('#photo-crop'), image = crop.querySelector('img');
    const slider = dialog.querySelector('#photo-zoom'), save = dialog.querySelector('#photo-save');
    const reset = dialog.querySelector('#photo-reset'), error = dialog.querySelector('#photo-error');
    const showError = source => {
        if (window.SiteLanguage) window.SiteLanguage.bind(error, source);
        else error.textContent = source;
    };
    window.SiteLanguage?.capture(dialog);
    let draft, source, generation = 0, returnFocus, lastEdit, editOptions;
    let linkRequest;
    function cancelLink() {
        linkRequest?.abort(); linkRequest = null;
        const submit = dialog.querySelector('#photo-link-form button');
        if (submit) submit.disabled = false;
    }
    const pointers = new Map();
    let gesture;
    function dimensions() {
        const base = Math.max(1 / image.naturalWidth, 1 / image.naturalHeight);
        return {w: image.naturalWidth * base * draft.zoom, h: image.naturalHeight * base * draft.zoom};
    }
    function paint() {
        if (!draft || !image.naturalWidth) return;
        const {w,h} = dimensions();
        draft.x = Math.max(-(w-1)/2, Math.min((w-1)/2, draft.x));
        draft.y = Math.max(-(h-1)/2, Math.min((h-1)/2, draft.y));
        image.style.width = `${w * 100}%`;
        image.style.height = `${h * 100}%`;
        image.style.transform = `translate(-50%, -50%) translate(${draft.x * crop.clientWidth}px, ${draft.y * crop.clientHeight}px)`;
        slider.value = draft.zoom;
        dialog.querySelector('output').textContent = `${draft.zoom.toFixed(1)}×`;
    }
    async function load(src, savedCrop, legacyCrop) {
        cancelLink();
        const token = ++generation;
        save.disabled = slider.disabled = reset.disabled = true;
        pointers.clear(); gesture = null; draft = null; showError('');
        // Decode in a separate image so a stale load cannot replace a newer one.
        const decoded = new Image(); decoded.src = src;
        try { await decoded.decode(); } catch {
            if (token === generation) showError('This photo could not be opened. Choose another image.');
            return;
        }
        if (token !== generation || !dialog.open) return;
        if (decoded.naturalWidth * decoded.naturalHeight > 40000000) {
            showError('This image is too large to edit. Choose one under 40 megapixels.');
            return;
        }
        source = decoded;
        image.src = src; await image.decode();
        if (token !== generation || !dialog.open) return;
        draft = savedCrop ? {...savedCrop} : {zoom:1,x:0,y:0};
        if (legacyCrop) {
            const base = Math.max(1 / image.naturalWidth, 1 / image.naturalHeight);
            draft = {zoom:Math.max(1,Math.min(4,280 / legacyCrop.size * legacyCrop.scale / (image.naturalHeight * base))),
                x:legacyCrop.x / legacyCrop.size,y:legacyCrop.y / legacyCrop.size};
        }
        paint(); save.disabled = slider.disabled = reset.disabled = false;
    }
    function open(options) {
        if (dialog.open) return;
        cancelLink();
        const linkForm = dialog.querySelector('#photo-link-form');
        if (linkForm) { linkForm.reset(); linkForm.hidden = options?.source !== 'link'; }
        editOptions = options || null;
        returnFocus = document.activeElement;
        dialog.showModal();
        const s = editOptions?.profile || window.settings;
        const hasOriginal = lastEdit?.result === s.userPic;
        if (s.userPic) load(hasOriginal ? lastEdit.original : s.userPic, hasOriginal ? lastEdit.crop : null,
            hasOriginal ? null : {size:s.pfpPreviewSize || 280,scale:s.pfpScale || 1,x:s.pfpX || 0,y:s.pfpY || 0});
        else { image.removeAttribute('src'); draft = null; save.disabled = slider.disabled = reset.disabled = true; }
        if (linkForm && !linkForm.hidden) linkForm.querySelector('input').focus();
        else if (document.body.dataset.page === 'account') dialog.querySelector('#photo-cancel').focus();
        else dialog.querySelector('#photo-choose').focus();
    }
    function close() { dialog.close(); }
    dialog.addEventListener('close', () => {
        if (dialog.open) return;
        generation++; pointers.clear(); gesture = null; draft = null; source = null;
        cancelLink();
        const linkForm = dialog.querySelector('#photo-link-form');
        if (linkForm) { linkForm.reset(); linkForm.hidden = true; }
        image.removeAttribute('src'); showError('');
        if (returnFocus?.isConnected) returnFocus.focus({preventScroll:true});
    });
    dialog.querySelector('#photo-cancel').onclick = close;
    dialog.querySelector('#photo-choose').onclick = () => document.getElementById('pfp-upload-settings').click();
    reset.onclick = () => { if (draft) { draft = {zoom:1,x:0,y:0}; paint(); } };
    slider.oninput = () => { if (draft) { draft.zoom = Number(slider.value); paint(); } };
    save.onclick = async () => {
        if (!draft || !source || save.disabled) return;
        const canvas = document.createElement('canvas'); canvas.width = canvas.height = 512;
        const context = canvas.getContext('2d');
        const {w,h} = dimensions();
        try {
            context.drawImage(source, (0.5+draft.x-w/2)*512, (0.5+draft.y-h/2)*512, w*512, h*512);
            const result = canvas.toDataURL('image/png');
            if (editOptions?.onSave) {
                const pendingEdit = {original:source.src,crop:{...draft},result};
                const saveGeneration = generation;
                save.disabled = true;
                try {
                    await editOptions.onSave({userPic:result, pfpX:0, pfpY:0, pfpScale:1, pfpPreviewSize:280});
                    lastEdit = pendingEdit;
                    if (dialog.open && generation === saveGeneration) close();
                } catch (failure) {
                    if (dialog.open && generation === saveGeneration) showError(failure.message || 'This photo could not be saved. Please try again.');
                } finally { if (dialog.open && generation === saveGeneration) save.disabled = false; }
                return;
            }
            const previous = {...window.settings};
            const storedSettings = localStorage.getItem('vail_settings_v4');
            const storedPhoto = localStorage.getItem('vail_user_pic');
            Object.assign(window.settings, {userPic:result,
                pfpX:0,pfpY:0,pfpScale:1,pfpPreviewSize:280});
            try {
                window.saveSettings();
                if (localStorage.getItem('vail_user_pic') !== result) throw new Error('Photo storage failed');
                const {userPic,...slim} = window.settings;
                if (localStorage.getItem('vail_settings_v4') !== JSON.stringify(slim)) throw new Error('Settings storage failed');
            } catch (e) {
                for (const key of ['userPic','pfpX','pfpY','pfpScale','pfpPreviewSize']) {
                    if (!Object.hasOwn(previous,key)) delete window.settings[key];
                }
                Object.assign(window.settings,previous);
                // saveSettings has a quota fallback that may partially write.
                // Restore exactly the prior local values, not a new fallback.
                for (const [key,value] of [['vail_settings_v4',storedSettings],['vail_user_pic',storedPhoto]]) {
                    try { if (value === null) localStorage.removeItem(key); else localStorage.setItem(key,value); } catch {}
                }
                throw e;
            }
            lastEdit = {original:source.src,crop:{...draft},result};
            window.updateProfileUI(); close();
        } catch { showError('This photo could not be saved. Try a smaller local image.'); }
        if (!dialog.open && typeof window.syncProfileToCloud === 'function') {
            // Local Save is complete; a separate sync failure must not imply
            // that the crop was discarded or leave an unhandled rejection.
            Promise.resolve().then(() => window.syncProfileToCloud()).catch(() => window.showToast?.('Photo saved locally. Cloud sync could not complete.'));
        }
    };
    function snapshot() {
        const points = [...pointers.values()];
        const center = points.length===2 ? {x:(points[0].x+points[1].x)/2,y:(points[0].y+points[1].y)/2} : points[0];
        if (!center || !draft) { gesture = null; return; }
        gesture = {center, draft:{...draft}, distance:points.length===2 ? Math.hypot(points[0].x-points[1].x,points[0].y-points[1].y) : 0};
    }
    crop.addEventListener('pointerdown', e => {
        if (!draft || (e.pointerType==='mouse' && e.button!==0) || pointers.size>=2) return;
        e.preventDefault(); crop.focus(); crop.setPointerCapture(e.pointerId);
        pointers.set(e.pointerId,{x:e.clientX,y:e.clientY}); snapshot();
    });
    crop.addEventListener('pointermove', e => {
        if (!pointers.has(e.pointerId) || !gesture) return;
        pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
        const points=[...pointers.values()];
        const center=points.length===2 ? {x:(points[0].x+points[1].x)/2,y:(points[0].y+points[1].y)/2} : points[0];
        let ratio=1;
        if (points.length===2 && gesture.distance>0) {
            const distance=Math.hypot(points[0].x-points[1].x,points[0].y-points[1].y);
            draft.zoom=Math.max(1,Math.min(4,gesture.draft.zoom*distance/gesture.distance));
            ratio=draft.zoom/gesture.draft.zoom;
        }
        const bounds=crop.getBoundingClientRect();
        const anchorX=(gesture.center.x-bounds.left)/bounds.width-.5;
        const anchorY=(gesture.center.y-bounds.top)/bounds.height-.5;
        draft.x=anchorX+(gesture.draft.x-anchorX)*ratio+(center.x-gesture.center.x)/bounds.width;
        draft.y=anchorY+(gesture.draft.y-anchorY)*ratio+(center.y-gesture.center.y)/bounds.height;
        paint();
    });
    for (const event of ['pointerup','pointercancel','lostpointercapture']) crop.addEventListener(event,e => { pointers.delete(e.pointerId); snapshot(); });
    crop.addEventListener('keydown', e => {
        if (!draft) return;
        const moves={ArrowLeft:[-.02,0],ArrowRight:[.02,0],ArrowUp:[0,-.02],ArrowDown:[0,.02]};
        if (!moves[e.key]) return;
        e.preventDefault(); draft.x+=moves[e.key][0]; draft.y+=moves[e.key][1]; paint();
    });
    new ResizeObserver(paint).observe(crop);
    window.PhotoEditor = {open, chooseFile(e) {
        const file=e.target.files?.[0]; e.target.value='';
        if (!file) return;
        cancelLink();
        if (!dialog.open) open();
        if (!file.type.startsWith('image/') || file.size>10*1024*1024) {
            showError('Choose an image smaller than 10 MB.'); return;
        }
        const reader=new FileReader();
        const token=++generation;
        save.disabled = slider.disabled = reset.disabled = true;
        reader.onload=()=>{if(token===generation && dialog.open) load(reader.result);};
        reader.onerror=()=>{if(token===generation) showError('This file could not be read.');};
        reader.readAsDataURL(file);
    }};
})();
