/* Lifecycle/scheduling only; all noise computation lives off the main thread. */
(() => {
  'use strict';
  const root=document.documentElement;
  const host=document.querySelector('.hp-background');
  const script=document.currentScript;
  const workerURL=new URL('home-noise-worker.js?v=20261204-chat-full-field-62',script.src);
  let worker, canvases=[], timer, watchdog, animation, pausedFade, ready, busy=false, active=false, failed=false;
  let front=-1, target=0;
  let time=0, last=0, id=0, slow=0, frames=0, tier='balanced';
  function stop() {
    active=false;
    clearTimeout(timer);
    if (animation) {
      const canvas=animation.effect.target;
      const opacity=getComputedStyle(canvas).opacity;
      const timing=animation.effect.getComputedTiming();
      pausedFade={buffer:canvases.indexOf(canvas),opacity,
        duration:Math.max(0,timing.duration-Number(animation.currentTime))};
      // A static inline hold also survives a theme repaint without re-sampling
      // a stale compositor animation. Resume continues only the remaining fade.
      canvas.style.opacity=opacity;
      animation.cancel(); animation=null;
    }
    last=0;
  }
  function fail() {
    stop(); clearTimeout(watchdog);
    worker?.terminate(); worker=null;
    animation?.cancel(); animation=null;
    canvases.forEach(canvas=>canvas.remove()); canvases=[]; ready=null; pausedFade=null;
    failed=true; busy=false;
    root.dataset.homeNoise='static';
    document.dispatchEvent(new Event('homenoisefailure'));
  }
  function fade(next,opacity,duration) {
    const canvas=canvases[next];
    const transition=canvas.animate([{opacity},{opacity:1}],{duration,easing:'linear',fill:'forwards'});
    animation=transition;
    transition.onfinish=() => {
      if (animation!==transition) return;
      canvases[front].style.opacity='0'; canvas.style.opacity='1';
      front=next;
      transition.cancel(); animation=null;
      if (active) draw();
    };
  }
  function present() {
    if (!active || !ready || animation || pausedFade) return;
    const next=ready.buffer; ready=null;
    const canvas=canvases[next];
    canvas.style.visibility='visible';
    if (front<0) {
      front=next; canvas.style.opacity='1';
      timer=setTimeout(draw,tier==='low'?500:250);
      return;
    }
    canvas.style.zIndex='1'; canvases[front].style.zIndex='0';
    fade(next,0,tier==='low'?500:250);
  }
  function init() {
    if (!window.Worker || !HTMLCanvasElement.prototype.transferControlToOffscreen) return fail();
    try {
      if (!Element.prototype.animate) return fail();
      const offscreens=[0,1].map(() => {
        const canvas=document.createElement('canvas');
        canvas.className='hp-noise-canvas'; canvas.setAttribute('aria-hidden','true');
        canvas.style.visibility='hidden'; canvas.style.opacity='0';
        host.append(canvas); canvases.push(canvas);
        return canvas.transferControlToOffscreen();
      });
      worker=new Worker(workerURL);
      worker.onerror=fail;
      worker.onmessage=({data}) => {
        if (data.id !== id || failed) return;
        clearTimeout(watchdog); busy=false;
        root.dataset.homeNoise='live';
        frames++;
        canvases.forEach(canvas => {
          canvas.dataset.frames=String(frames);
          canvas.dataset.size=String(data.size);
          canvas.dataset.output=String(data.output);
          canvas.dataset.renderMs=data.ms.toFixed(2);
        });
        if (data.ms > (tier==='low'?140:100)) slow++; else slow=0;
        if (slow>=3) {
          if (tier==='low') return fail();
          tier='low'; slow=0;
        }
        root.dataset.homeNoiseQuality=tier;
        ready={buffer:data.buffer ?? target};
        present();
      };
      worker.postMessage({type:'init',canvases:offscreens},offscreens);
    } catch (_) { fail(); }
  }
  function draw() {
    if (!active || busy || animation || pausedFade || ready || failed) return;
    const now=performance.now();
    if (last) time+=Math.min((now-last)/1000,.8) * (host.classList.contains('chat-empty-field') ? 2 : 1);
    last=now; busy=true;
    target=front===0?1:0;
    const fullField=host.hasAttribute('data-home-full-field') ||
      (host.classList.contains('chat-empty-field') && matchMedia('(min-width: 1100px)').matches);
    worker.postMessage({id:++id,size:tier==='low'?96:144,time,buffer:target,theme:'light',fullField});
    watchdog=setTimeout(fail,2000);
  }
  function sync(event) {
    const state=event?.detail;
    if (!state || failed) return;
    if (!state.running) { stop(); return; }
    // A requested low tier is sticky; measured slow frames can also lower it.
    if (state.low) tier='low';
    if (!worker) init();
    if (failed || active) return;
    active=true; last=0;
    if (pausedFade) {
      const held=pausedFade; pausedFade=null;
      fade(held.buffer,held.opacity,held.duration);
    }
    else if (ready) present();
    else if (!busy) draw();
  }
  document.addEventListener('homemotionchange',sync);
  addEventListener('pagehide',stop);
  // The same bright field is used in both themes; switching never replaces or
  // darkens a live/frozen frame. Two 640px buffers fade natively, no frame loop.
})();
