(function (root) {
  'use strict';
  // Hints, not a GPU benchmark. Unknown hardware keeps the balanced tier.
  var html = document.documentElement, quality = '', listeners = new Set();
  var connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  function choose() {
    var requested = html.getAttribute('data-liquid-design-quality');
    if (/^(low|balanced|high)$/.test(requested || '')) return requested;
    if ((connection && connection.saveData) || (navigator.deviceMemory > 0 && navigator.deviceMemory <= 4) ||
      (navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 4)) return 'low';
    return 'balanced';
  }
  function refresh() {
    var next = choose();
    if (quality === next) return;
    quality = next; html.setAttribute('data-lgp-quality', quality);
    listeners.forEach(function (fn) { fn(); });
  }
  var profiles = {
    low: { max: 128, samples: 5, sampleGap: 180, imageMax: 96, budget: 3, videoGap: 100 },
    balanced: { max: 192, samples: 9, sampleGap: 120, imageMax: 160, budget: 4, videoGap: 66 },
    high: { max: 320, samples: 9, sampleGap: 120, imageMax: 160, budget: 5, videoGap: 33 }
  };
  refresh();
  new MutationObserver(refresh).observe(html, { attributes: true, attributeFilter: ['data-liquid-design-quality'] });
  if (connection && connection.addEventListener) connection.addEventListener('change', refresh);
  root.LiquidDesignQuality = {
    get: function () { return profiles[quality]; },
    name: function () { return quality; },
    subscribe: function (fn) { listeners.add(fn); return function () { listeners.delete(fn); }; }
  };
})(window);
