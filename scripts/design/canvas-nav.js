/* global __NAV_CONFIG__ */
// Runs inside every page artboard and inside frame.html. A click on a link that points to another page of the app opens that page's artboard
// (same width) instead of changing the route inside this artboard. It follows the canvas rule for links between artboards:
// a plain <a href="Other.dc.html" data-dc-link> moves Play to that artboard; if the host does not handle it, the browser
// opens the artboard file itself. `__NAV_CONFIG__` is replaced by build-canvas.mjs.
// Pictures in the pages are marked loading="lazy" (they load when scrolled near). An artboard is often shown without any
// scrolling the browser can see (a canvas thumbnail, a scaled frame), so those pictures stayed blank. Load them all.
(function () {
  function eager(img) {
    if (img.loading === 'lazy') img.loading = 'eager';
  }
  function eagerIn(node) {
    if (node.nodeType !== 1) return;
    if (node.tagName === 'IMG') eager(node);
    else if (node.querySelectorAll) node.querySelectorAll('img').forEach(eager);
  }
  eagerIn(document.documentElement);
  new MutationObserver(function (records) {
    records.forEach(function (record) {
      if (record.type === 'attributes') eager(record.target);
      record.addedNodes.forEach(eagerIn);
    });
  }).observe(document.documentElement, {
    attributeFilter: ['loading'],
    attributes: true,
    childList: true,
    subtree: true,
  });
})();

(function () {
  var cfg = __NAV_CONFIG__;
  var width = window.__STAUNCH_WIDTH__ || 1440;

  var inFrame = !!window.__STAUNCH_FRAME__;

  function keyFor(pathname) {
    var path = pathname.replace(/\/+$/, '') || '/';
    var key = cfg.routes[path];
    if (!key) {
      var study = /^\/case-studies\/([^/]+)$/.exec(path);
      var studyKey = study && 'CaseStudy_' + study[1].replace(/[^A-Za-z0-9]/g, '_');
      if (studyKey && cfg.keys.indexOf(studyKey) > -1) key = studyKey;
    }
    if (!key) key = cfg.coming.indexOf(path) > -1 ? 'ComingSoon' : 'NotFound';
    return key;
  }

  function artboardFor(key) {
    return 'Page-' + key + '-' + width + '.dc.html';
  }

  document.addEventListener(
    'click',
    function (event) {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
        return;
      var link = event.target && event.target.closest && event.target.closest('a[href]');
      if (
        !link ||
        link.hasAttribute('data-dc-go') ||
        link.target === '_blank' ||
        link.hasAttribute('download')
      )
        return;
      var href = link.getAttribute('href');
      if (!href || href.charAt(0) !== '/' || href.charAt(1) === '/') return; // only paths inside the app
      var key = keyFor(href.split(/[?#]/)[0]);
      if (inFrame) {
        // Inside the width viewer: ask it to show the other page in the same frame (same width).
        if (window.__STAUNCH_PAGE__ === key) return;
        event.preventDefault();
        event.stopPropagation();
        window.parent.postMessage({ staunchGo: key }, '*');
        return;
      }
      var target = artboardFor(key);
      if (location.pathname.split('/').pop() === target) return; // same page: let the page scroll to its hash
      event.preventDefault();
      event.stopPropagation();
      var go = document.createElement('a');
      go.href = target;
      go.setAttribute('data-dc-link', '');
      go.setAttribute('data-dc-go', '');
      go.style.display = 'none';
      document.body.appendChild(go);
      go.click();
      go.remove();
    },
    true,
  );
})();
