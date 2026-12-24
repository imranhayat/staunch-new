// First script of the page drawn inside the width viewer's frame (see width-viewer.js). Reads which page to draw from
// <meta name="staunch-page">, sets the globals the bundle reads, and records script errors for the viewer.
(function () {
  var meta = document.querySelector('meta[name="staunch-page"]');
  window.__STAUNCH_PAGE__ = meta ? meta.content : 'Landing';
  window.__STAUNCH_FRAME__ = true;
  try {
    window.__STAUNCH_ASSETS__ = new URL('site-assets/', document.baseURI).href;
  } catch {
    window.__STAUNCH_ASSETS__ = 'site-assets/';
  }
  document.documentElement.dataset.page = window.__STAUNCH_PAGE__;
  window.__svErrors = [];
  window.addEventListener(
    'error',
    function (event) {
      var target = event.target;
      window.__svErrors.push(
        target && target.src
          ? 'failed to load ' + target.src
          : event.message + ' (' + event.lineno + ')',
      );
    },
    true,
  );
})();
