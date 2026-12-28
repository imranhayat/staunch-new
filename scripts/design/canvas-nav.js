/* global __NAV_CONFIG__ */
// Runs inside every page artboard. A click on a link that points to another page of the app opens that page's artboard
// (same width) instead of changing the route inside this artboard. It follows the canvas rule for links between artboards:
// a plain <a href="Other.dc.html" data-dc-link> moves Play to that artboard; if the host does not handle it, the browser
// opens the artboard file itself. `__NAV_CONFIG__` is replaced by build-canvas.mjs.
// Pictures in the pages are marked loading="lazy" (they load when scrolled near). An artboard is often shown without any
// scrolling the browser can see (a canvas thumbnail), so those pictures stayed blank. Load them all.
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

  // The key of the page this path belongs to, or null when that page has no artboard on this canvas.
  function keyFor(pathname) {
    var path = pathname.replace(/\/+$/, '') || '/';
    var key = cfg.routes[path];
    if (!key) {
      var study = /^\/case-studies\/([^/]+)$/.exec(path);
      key = study ? 'CaseStudy_' + study[1].replace(/[^A-Za-z0-9]/g, '_') : null;
    }
    return key && cfg.keys.indexOf(key) > -1 ? key : null;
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
      if (!key) {
        // A page that is not part of this canvas: stay where we are instead of leaving the artboard.
        event.preventDefault();
        event.stopPropagation();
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
