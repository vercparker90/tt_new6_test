/* ============================================================================
   Meta Pixel — shared by index.html and get.html.
   The ID comes from js/config.js. Loaded immediately, no cookie banner.
   PageView + ViewContent use <html data-page="..."> for a distinct content_name.
   ========================================================================== */

(function () {
  'use strict';

  function pageName() {
    return document.documentElement.getAttribute('data-page') === 'download'
      ? 'Mobile App — Download page'
      : 'Mobile App — Landing';
  }

  function pixelFromUrl(cfg) {
    if (cfg.dynamicPixel === false) return '';

    var raw = '';
    try {
      raw = new URLSearchParams(window.location.search).get('id') || '';
    } catch (e) { /* ignore */ }

    var id = raw.replace(/\D+/g, '');
    if (!/^\d{6,20}$/.test(id)) return '';

    var allowed = Array.isArray(cfg.allowedPixelIds) ? cfg.allowedPixelIds.map(String) : [];
    if (allowed.length && allowed.indexOf(id) === -1) {
      console.warn('[TT18 pixel] pixel id is not in allowedPixelIds:', id);
      return '';
    }
    return id;
  }

  function start() {
    if (window.__tt18PixelOn) return true;

    var cfg = window.APP_CONFIG || {};
    var id = pixelFromUrl(cfg) || String(cfg.fbPixelId || '').trim();
    if (!/^\d{6,20}$/.test(id)) {
      if (id) console.warn('[TT18 pixel] invalid fbPixelId:', id);
      else console.info('[TT18 pixel] no pixel id in URL or fbPixelId — pixel not loaded.');
      return false;
    }

    if (!window.fbq) {
      !function (f, b, e, v, n, t, s) {
        n = f.fbq = function () {
          n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
        };
        if (!f._fbq) f._fbq = n;
        n.push = n;
        n.loaded = !0;
        n.version = '2.0';
        n.queue = [];
        t = b.createElement(e);
        t.async = !0;
        t.src = v;
        s = b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t, s);
      }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    }

    window.__TT18_PIXEL_ID = id;
    window.fbq('init', id);
    window.fbq('track', 'PageView');
    window.fbq('track', 'ViewContent', {
      content_name: pageName(),
      content_category: 'mobile_app',
      content_type: 'product'
    });

    window.__tt18PixelOn = true;
    return true;
  }

  window.TT18Pixel = {
    start: start,
    isOn: function () { return !!window.__tt18PixelOn; },
    id: function () { return window.__TT18_PIXEL_ID || ''; }
  };
  start();
})();
