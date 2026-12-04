/* ═══════════════════════════════════════════════════════════════════════
   AI/js/send-morph.js — composer-to-bubble send animation.
   After render() inserts the just-sent user bubble, a fixed-position clone
   of it lifts out of the composer with crisp text and a small settling
   movement, rather than blur or exaggerated squash. The tail corner
   (bottom-right) is the transform origin, so the bubble grows from where
   it was sent. The clone is fixed so the scroll container cannot clip it
   while it crosses from the composer into the list.
   Skipped under prefers-reduced-motion and navigator.webdriver.
   Loaded after ../src/motion.js, before js/chat-actions.js.
   ═══════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
   var DURATION = 420;
   var activeFinish;

  /* Morph the most recently rendered user bubble from fromRect.
     Returns true if the morph played; false = caller should do its
     normal (plain) scroll/settle. */
  window.motionMorphLastUserBubble = function (fromRect) {
    if (!fromRect || reduceQuery.matches || navigator.webdriver) return false;
    if (activeFinish) activeFinish();
    var bubbles = document.querySelectorAll('#chat-messages .user-msg-bubble');
    var target = bubbles[bubbles.length - 1];
    if (!target || typeof target.animate !== 'function') return false;

    // Settle the scroll instantly so the target rect is its FINAL position
    // (a smooth scroll would move the target mid-flight).
    if (window.els && window.els.chatCont) window.els.chatCont.scrollTop = window.els.chatCont.scrollHeight;

    var to = target.getBoundingClientRect();
    if (!to.width || !to.height) return false;

    var ghost = target.cloneNode(true);
    ghost.setAttribute('aria-hidden', 'true');
    ghost.classList.add('motion-ghost', 'send-rise-ghost');
    Object.assign(ghost.style, {
      position: 'fixed', margin: '0', maxWidth: 'none',
      left: to.left + 'px', top: to.top + 'px',
      width: to.width + 'px', height: to.height + 'px',
      boxSizing: 'border-box', transformOrigin: '100% 100%',
      animation: 'none', transition: 'none', pointerEvents: 'none'
    });
    document.body.appendChild(ghost);
    target.style.visibility = 'hidden';

    // Start with the bubble's tail corner on the composer's right/bottom
    // edge, clamped so a short bubble never starts outside the viewport.
    var dx = Math.min(fromRect.right - to.right, window.innerWidth - to.right);
    var dy = fromRect.bottom - to.bottom;
    var t = function (x, y, sx, sy) {
      return 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) scale(' + sx + ',' + sy + ')';
    };

    var anim = ghost.animate([
      { offset: 0, transform: t(dx, dy, Math.min(1, fromRect.width/to.width), Math.min(1, fromRect.height/to.height)), opacity: .85, easing: 'cubic-bezier(.2,0,.2,1)' },
      { offset: .82, transform: t(0, -2, 1, 1), opacity: 1, easing: 'cubic-bezier(.4,0,.2,1)' },
      { offset: 1, transform: 'none', opacity: 1 }
    ], { duration: DURATION, fill: 'forwards' });

    var settled = false;
    function finish() {
      if (settled) return;
      settled = true;
      ghost.remove();
      anim.cancel();
      target.style.visibility = '';
      observer.disconnect();
      if (activeFinish === finish) activeFinish = null;
    }
    anim.onfinish = finish;
    anim.oncancel = finish;
    var observer = new MutationObserver(function () { if (!target.isConnected) finish(); });
    observer.observe(document.getElementById('chat-messages'), {childList:true, subtree:true});
    activeFinish = finish;
    // A render() rebuild mid-flight replaces target; never leave a ghost behind.
    setTimeout(finish, DURATION + 200);
    return true;
  };
  reduceQuery.addEventListener('change', function () { if (reduceQuery.matches && activeFinish) activeFinish(); });
})();
