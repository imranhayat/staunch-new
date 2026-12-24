// Runs in each "responsive" page artboard. Draws a toolbar (width presets, slider, number box, "Copy for Claude")
// and the page in an iframe (frame.html) that is exactly the chosen width wide, scaled down to fit the window.
// The toolbar always shows page + width, and "Copy for Claude" puts that on the clipboard, so a designer can paste the
// screen they are looking at into the chat. `window.__STAUNCH_VIEWER__ = { page, titles }` is set by the artboard.
(function () {
  var cfg = window.__STAUNCH_VIEWER__ || { page: 'Landing', titles: {} };
  var MIN = 320;
  var MAX = 1920;
  var PRESETS = [320, 360, 375, 390, 414, 480, 600, 768, 820, 1024, 1280, 1366, 1440, 1536, 1920];
  var STORE = 'staunch-viewer-width';
  var BAR = 52;
  var TOP = 50; // room for the bar claude.ai shows over the top edge of an artifact

  var css =
    '#sv{position:fixed;inset:0;padding-top:' +
    TOP +
    'px;display:flex;flex-direction:column;background:#0b0b0e;color:#e7e7ea;font:13px/1.2 system-ui,sans-serif}' +
    '#sv *{box-sizing:border-box}' +
    '#sv-bar{height:' +
    BAR +
    'px;flex:none;display:flex;align-items:center;gap:12px;padding:0 16px;background:#17171c;border-bottom:1px solid #2a2a31}' +
    '#sv-label{font-weight:600;white-space:nowrap}' +
    '#sv-label small{font-weight:400;color:#9a9aa5;margin-left:8px}' +
    '#sv-bar select,#sv-bar input[type=number],#sv-bar button{height:32px;border-radius:8px;border:1px solid #3a3a43;background:#101015;color:inherit;font:inherit;padding:0 10px}' +
    '#sv-bar input[type=number]{width:84px}' +
    '#sv-bar input[type=range]{flex:1;min-width:120px;max-width:420px;accent-color:#7137fb}' +
    '#sv-bar button{cursor:pointer;background:#7137fb;border-color:#7137fb;font-weight:600}' +
    '#sv-bar button:hover{background:#5a26d6}' +
    '#sv-gap{flex:1}' +
    '#sv-stage{flex:1;overflow:hidden;padding:16px;display:flex;justify-content:center;align-items:flex-start}' +
    '#sv-wrap{transform-origin:top left;flex:none;background:#fff;box-shadow:0 8px 40px #0008}' +
    '#sv-frame{display:block;border:0;background:#fff}';

  function clamp(n) {
    n = Math.round(Number(n));
    if (!isFinite(n)) n = 390;
    return Math.min(MAX, Math.max(MIN, n));
  }
  function load() {
    try {
      return clamp(localStorage.getItem(STORE) || 390);
    } catch {
      return 390;
    }
  }
  function save(w) {
    try {
      localStorage.setItem(STORE, String(w));
    } catch {
      // storage or clipboard unavailable: ignore
    }
  }

  function build(root) {
    var width = load();
    var page = cfg.page;
    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);
    root.innerHTML =
      '<div id="sv"><div id="sv-bar"><div id="sv-label"></div>' +
      '<select id="sv-preset" aria-label="Width preset"></select>' +
      '<input id="sv-range" type="range" min="' +
      MIN +
      '" max="' +
      MAX +
      '" step="1" aria-label="Width">' +
      '<input id="sv-num" type="number" min="' +
      MIN +
      '" max="' +
      MAX +
      '" aria-label="Width in pixels"><span>px</span>' +
      '<div id="sv-gap"></div><button id="sv-copy" type="button">Copy for Claude</button></div>' +
      '<div id="sv-stage"><div id="sv-wrap"><iframe id="sv-frame" title="Page preview"></iframe></div></div></div>';
    var $ = function (id) {
      return document.getElementById(id);
    };
    var label = $('sv-label'),
      preset = $('sv-preset'),
      range = $('sv-range'),
      num = $('sv-num');
    var stage = $('sv-stage'),
      wrap = $('sv-wrap'),
      frame = $('sv-frame'),
      copy = $('sv-copy');
    PRESETS.forEach(function (p) {
      var o = document.createElement('option');
      o.value = String(p);
      o.textContent = p + 'px';
      preset.appendChild(o);
    });
    var custom = document.createElement('option');
    custom.value = '';
    custom.textContent = 'Custom';
    preset.appendChild(custom);

    function titleOf() {
      return cfg.titles[page] || page;
    }
    function contextText() {
      return 'Screen: ' + titleOf() + ' page (' + page + '), ' + width + 'px wide. Change: ';
    }
    function layout() {
      var availW = stage.clientWidth - 32;
      var availH = stage.clientHeight - 32;
      var scale = Math.min(1, availW / width);
      wrap.style.transform = 'scale(' + scale + ')';
      wrap.style.width = width + 'px';
      wrap.style.height = Math.floor(availH / scale) + 'px';
      wrap.style.marginRight = -Math.round(width * (1 - scale)) + 'px';
      frame.style.width = width + 'px';
      frame.style.height = Math.floor(availH / scale) + 'px';
      label.innerHTML =
        titleOf() +
        ' · ' +
        width +
        'px' +
        (scale < 1 ? '<small>shown at ' + Math.round(scale * 100) + '%</small>' : '');
    }
    function setWidth(w) {
      width = clamp(w);
      save(width);
      range.value = String(width);
      num.value = String(width);
      preset.value = PRESETS.indexOf(width) > -1 ? String(width) : '';
      layout();
    }
    function setPage(key) {
      page = key;
      document.title = titleOf() + ' · ' + width + 'px';
      layout();
    }
    preset.addEventListener('change', function () {
      if (preset.value) setWidth(preset.value);
    });
    range.addEventListener('input', function () {
      setWidth(range.value);
    });
    num.addEventListener('change', function () {
      setWidth(num.value);
    });
    copy.addEventListener('click', function () {
      var text = contextText();
      var done = function () {
        copy.textContent = 'Copied';
        setTimeout(function () {
          copy.textContent = 'Copy for Claude';
        }, 1500);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () {
          fallbackCopy(text);
          done();
        });
      } else {
        fallbackCopy(text);
        done();
      }
    });
    function fallbackCopy(text) {
      var area = document.createElement('textarea');
      area.value = text;
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand('copy');
      } catch {
        // storage or clipboard unavailable: ignore
      }
      area.remove();
    }
    // The page is drawn in an iframe built from srcdoc (no second HTML file to serve): frame-pre.js, the bundle and
    // frame-boot.js come from ds/staunch/ through <base>. If nothing was drawn after a few seconds, say why.
    var base = 'ds/staunch/';
    try {
      // Absolute when the page has a real base URL; an artboard shown from srcdoc has none, so keep it relative.
      base = new URL('ds/staunch/', document.baseURI).href;
    } catch {
      base = 'ds/staunch/';
    }
    var note = document.createElement('div');
    note.style.cssText =
      'position:absolute;left:24px;right:24px;top:' +
      (TOP + BAR + 18) +
      'px;padding:12px 16px;border-radius:8px;background:#3a1218;color:#ffd6db;display:none;z-index:2;white-space:pre-wrap';
    document.getElementById('sv').appendChild(note);
    var timer = 0;
    function frameHtml(key) {
      var scripts = [
        'frame-pre.js',
        'vendor/react.js',
        'vendor/react-dom.js',
        'components/bundle.js',
        'canvas-nav.js',
        'frame-boot.js',
      ];
      return (
        '<!doctype html><html lang="en" data-theme="light"><head><meta charset="utf-8">' +
        '<meta name="viewport" content="width=device-width,initial-scale=1"><base href="' +
        base +
        '">' +
        '<meta name="staunch-page" content="' +
        key +
        '">' +
        '<link rel="stylesheet" href="tokens.css"><link rel="stylesheet" href="components/bundle.css">' +
        '<link rel="stylesheet" href="overrides.css"></head><body style="margin:0"><div id="root"></div>' +
        scripts
          .map(function (src) {
            return '<script src="' + src + '"></' + 'script>';
          })
          .join('') +
        '</body></html>'
      );
    }
    function showPage(key) {
      clearTimeout(timer);
      note.style.display = 'none';
      frame.srcdoc = frameHtml(key);
      timer = setTimeout(function () {
        var drawn = false;
        var errors = [];
        try {
          drawn = frame.contentDocument.getElementById('root').childElementCount > 0;
          errors = frame.contentWindow.__svErrors || [];
        } catch (error) {
          errors = ['frame not readable: ' + error.message];
        }
        if (drawn) return;
        note.textContent =
          'The page did not draw. ' +
          (errors.length
            ? errors.slice(0, 4).join('\n')
            : 'No script error was reported; scripts in the frame may be blocked.');
        note.style.display = 'block';
      }, 6000);
    }
    window.addEventListener('resize', layout);
    window.addEventListener('message', function (event) {
      if (event.source !== frame.contentWindow || !event.data) return;
      if (event.data.staunchPage) setPage(event.data.staunchPage);
      if (event.data.staunchGo) {
        setPage(event.data.staunchGo);
        showPage(event.data.staunchGo);
      }
    });
    setWidth(width);
    setPage(page);
    showPage(page);
  }

  // The artboard markup is drawn after this script runs; wait for the mount point.
  var tries = 0;
  (function wait() {
    var root = document.getElementById('sv-root');
    if (root) {
      try {
        return build(root);
      } catch (error) {
        root.style.cssText =
          'padding:16px;color:#ffd6db;background:#3a1218;font:13px system-ui;white-space:pre-wrap';
        root.textContent = 'The width viewer could not start: ' + error.message;
        return;
      }
    }
    if (tries++ < 200) setTimeout(wait, 50);
  })();
})();
