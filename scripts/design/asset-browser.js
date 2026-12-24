// The asset browser: search and filter every picture in site-assets/, see where a page uses it, and check whether a file
// from your computer is already in the folder. Inlined by build-asset-map.mjs (Design System card) and build-canvas.mjs
// (canvas artboard) after `window.__ASSETS__ = { base, items, note }`; `base` is the URL of the site-assets folder.
(function () {
  var data = window.__ASSETS__;
  if (!data) return;
  // On the canvas the markup is drawn after this script runs; wait for the mount point.
  var tries = 0;
  (function wait() {
    var mount = document.getElementById('ab-root');
    if (mount) return start(mount);
    if (tries++ < 200) setTimeout(wait, 50);
  })();

  function start(root) {
    var PAGE_SIZE = 120;
    var shown = PAGE_SIZE;
    var picked = null;

    var css =
      '#ab{box-sizing:border-box;min-height:100vh;padding:20px;background:#0b0b0e;color:#e7e7ea;font:13px/1.35 system-ui,sans-serif}' +
      '#ab *{box-sizing:border-box}#ab h1{margin:0 0 4px;font-size:20px}#ab p{margin:0 0 12px;color:#9a9aa5}' +
      '#ab .row{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:12px}' +
      '#ab input[type=search],#ab select,#ab button{height:34px;border-radius:8px;border:1px solid #3a3a43;background:#101015;color:inherit;font:inherit;padding:0 10px}' +
      '#ab input[type=search]{flex:1;min-width:200px}#ab button{cursor:pointer}' +
      '#ab button.primary{background:#7137fb;border-color:#7137fb;font-weight:600}' +
      '#ab .check{margin-bottom:12px;padding:10px 12px;border:1px solid #2a2a31;border-radius:8px;background:#14141a;display:none}' +
      '#ab .check div{margin:3px 0}#ab .ok{color:#7ee2a8}#ab .warn{color:#ffd58a}#ab .new{color:#9ec5ff}' +
      '#ab .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}' +
      '#ab .card{border:1px solid #2a2a31;border-radius:8px;background:#14141a;padding:8px;cursor:pointer;text-align:left;height:auto;display:block;color:inherit}' +
      '#ab .card:hover,#ab .card.on{border-color:#7137fb}' +
      '#ab .thumb{height:96px;border-radius:6px;background:#fff linear-gradient(45deg,#e6e6ea 25%,transparent 25%,transparent 75%,#e6e6ea 75%);background-size:12px 12px;display:flex;align-items:center;justify-content:center;overflow:hidden}' +
      '#ab .thumb img,#ab .thumb video{max-width:100%;max-height:100%;object-fit:contain}' +
      '#ab .name{margin-top:6px;word-break:break-all;font-weight:600}#ab .dir{color:#9a9aa5;font-size:11px;word-break:break-all}' +
      '#ab .tag{display:inline-block;margin-top:4px;padding:1px 6px;border-radius:99px;background:#26262e;font-size:11px;color:#c9c9d1}' +
      '#ab .detail{position:sticky;bottom:0;margin-top:14px;padding:12px;border:1px solid #7137fb;border-radius:8px;background:#17171c;display:none}' +
      '#ab .detail div{margin:3px 0}';
    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    root.innerHTML =
      '<div id="ab"><h1>Assets</h1><p id="ab-note"></p>' +
      '<div class="row"><input id="ab-q" type="search" placeholder="Search by name or folder, e.g. hero or healthtech">' +
      '<select id="ab-top"></select><select id="ab-sub"></select><select id="ab-use">' +
      '<option value="">All files</option><option value="page">Seen on a page</option>' +
      '<option value="app">Used by the app, not seen at first view</option><option value="none">Not used by the app</option></select>' +
      '<button id="ab-browse" class="primary" type="button">Browse from files</button>' +
      '<input id="ab-file" type="file" multiple accept="image/*,video/*" style="display:none"></div>' +
      '<div id="ab-check" class="check"></div><div id="ab-count" style="margin:0 0 8px;color:#9a9aa5"></div>' +
      '<div id="ab-grid" class="grid"></div><div class="row" style="margin-top:12px"><button id="ab-more" type="button">Show more</button></div>' +
      '<div id="ab-detail" class="detail"></div></div>';
    var $ = function (id) {
      return document.getElementById(id);
    };
    $('ab-note').textContent = data.note || '';

    var tops = {};
    data.items.forEach(function (i) {
      tops[i.p.split('/')[0]] = 1;
    });
    $('ab-top').innerHTML =
      '<option value="">All folders</option>' +
      Object.keys(tops)
        .sort()
        .map(function (t) {
          return '<option>' + t + '</option>';
        })
        .join('');

    function fillSub() {
      var top = $('ab-top').value;
      var subs = {};
      data.items.forEach(function (i) {
        var parts = i.p.split('/');
        if (parts.length > 2 && (!top || parts[0] === top)) subs[parts[0] + '/' + parts[1]] = 1;
      });
      $('ab-sub').innerHTML =
        '<option value="">All subfolders</option>' +
        Object.keys(subs)
          .sort()
          .map(function (t) {
            return '<option>' + t + '</option>';
          })
          .join('');
    }
    function kb(n) {
      return n > 1048576
        ? (n / 1048576).toFixed(1) + ' MB'
        : Math.max(1, Math.round(n / 1024)) + ' KB';
    }
    function where(i) {
      return i.used.map(function (u) {
        return u.page + ' › ' + u.section;
      });
    }
    function copy(text, button) {
      var done = function () {
        var old = button.textContent;
        button.textContent = 'Copied';
        setTimeout(function () {
          button.textContent = old;
        }, 1400);
      };
      if (navigator.clipboard && navigator.clipboard.writeText)
        navigator.clipboard.writeText(text).then(done, done);
      else {
        var a = document.createElement('textarea');
        a.value = text;
        document.body.appendChild(a);
        a.select();
        try {
          document.execCommand('copy');
        } catch {
          /* ignore */
        }
        a.remove();
        done();
      }
    }

    function filtered() {
      var q = $('ab-q').value.trim().toLowerCase();
      var top = $('ab-top').value,
        sub = $('ab-sub').value,
        use = $('ab-use').value;
      return data.items.filter(function (i) {
        if (q && i.p.toLowerCase().indexOf(q) < 0) return false;
        if (top && i.p.split('/')[0] !== top) return false;
        if (sub && i.p.indexOf(sub + '/') !== 0) return false;
        if (use === 'page' && !i.used.length) return false;
        if (use === 'app' && (i.used.length || !i.ref)) return false;
        if (use === 'none' && (i.used.length || i.ref)) return false;
        return true;
      });
    }
    function thumb(i) {
      var src = data.base + i.p.split('/').map(encodeURIComponent).join('/');
      if (/\.(mp4|webm|mov)$/i.test(i.p))
        return '<video src="' + src + '" muted preload="metadata"></video>';
      return '<img loading="lazy" alt="" src="' + src + '">';
    }
    function render() {
      var list = filtered();
      $('ab-count').textContent = list.length + ' of ' + data.items.length + ' files';
      $('ab-grid').innerHTML = list
        .slice(0, shown)
        .map(function (i) {
          var slash = i.p.lastIndexOf('/');
          var tag = i.used.length
            ? 'on ' + i.used.length + ' place' + (i.used.length > 1 ? 's' : '')
            : i.ref
              ? 'used by the app'
              : 'not used';
          return (
            '<button type="button" class="card' +
            (picked === i.p ? ' on' : '') +
            '" data-p="' +
            i.p +
            '"><div class="thumb">' +
            thumb(i) +
            '</div>' +
            '<div class="name">' +
            i.p.slice(slash + 1) +
            '</div><div class="dir">' +
            i.p.slice(0, slash) +
            '</div><span class="tag">' +
            tag +
            ' · ' +
            kb(i.size) +
            '</span></button>'
          );
        })
        .join('');
      $('ab-more').style.display = list.length > shown ? '' : 'none';
    }
    function detail(path) {
      picked = path;
      var i = data.items.filter(function (x) {
        return x.p === path;
      })[0];
      var box = $('ab-detail');
      var places = where(i);
      box.style.display = 'block';
      box.innerHTML =
        '<div><b>' +
        i.p +
        '</b> · ' +
        kb(i.size) +
        '</div><div>' +
        (places.length
          ? 'Used on: ' + places.join(' · ')
          : i.ref
            ? 'Used by the app, not seen on a page at first view.'
            : 'Not used by the app.') +
        '</div>' +
        '<div class="row"><button id="ab-cp" type="button">Copy path</button><button id="ab-cc" class="primary" type="button">Copy for Claude</button></div>';
      $('ab-cp').onclick = function () {
        copy(i.p, this);
      };
      $('ab-cc').onclick = function () {
        copy(
          'Asset: ' +
            i.p +
            (places.length ? ' (used on ' + places.join('; ') + ')' : '') +
            '. Change: ',
          this,
        );
      };
      render();
    }

    function sha256(buffer) {
      return crypto.subtle.digest('SHA-256', buffer).then(function (d) {
        return Array.prototype.map
          .call(new Uint8Array(d), function (b) {
            return ('0' + b.toString(16)).slice(-2);
          })
          .join('');
      });
    }
    function check(files) {
      var box = $('ab-check');
      box.style.display = 'block';
      box.innerHTML =
        '<div>Checking ' + files.length + ' file' + (files.length > 1 ? 's' : '') + '…</div>';
      if (!window.crypto || !crypto.subtle) {
        box.innerHTML =
          '<div class="warn">This view cannot read files (no crypto). Search by name instead.</div>';
        return;
      }
      Promise.all(
        files.map(function (f) {
          return f
            .arrayBuffer()
            .then(sha256)
            .then(function (hash) {
              var same = data.items.filter(function (i) {
                return i.sha === hash;
              });
              var named = data.items.filter(function (i) {
                return i.p.slice(i.p.lastIndexOf('/') + 1) === f.name;
              });
              if (same.length)
                return (
                  '<div class="ok">' +
                  f.name +
                  ': already in the folder (identical file) at ' +
                  same
                    .map(function (i) {
                      return i.p;
                    })
                    .join(', ') +
                  '. Nothing to add.</div>'
                );
              if (named.length)
                return (
                  '<div class="warn">' +
                  f.name +
                  ': a file with this name exists at ' +
                  named
                    .map(function (i) {
                      return i.p;
                    })
                    .join(', ') +
                  ' but the content differs. Saving it there replaces it everywhere it is used.</div>'
                );
              return (
                '<div class="new">' +
                f.name +
                ' (' +
                kb(f.size) +
                '): not in the folder. Tell Claude which folder to add it to, or which existing file it replaces.</div>'
              );
            });
        }),
      ).then(
        function (rows) {
          box.innerHTML = rows.join('');
        },
        function (e) {
          box.innerHTML = '<div class="warn">Could not read the file: ' + e.message + '</div>';
        },
      );
    }

    $('ab-top').onchange = function () {
      fillSub();
      shown = PAGE_SIZE;
      render();
    };
    ['ab-sub', 'ab-use'].forEach(function (id) {
      $(id).onchange = function () {
        shown = PAGE_SIZE;
        render();
      };
    });
    $('ab-q').oninput = function () {
      shown = PAGE_SIZE;
      render();
    };
    $('ab-more').onclick = function () {
      shown += PAGE_SIZE;
      render();
    };
    $('ab-grid').onclick = function (e) {
      var c = e.target.closest && e.target.closest('.card');
      if (c) detail(c.getAttribute('data-p'));
    };
    $('ab-browse').onclick = function () {
      $('ab-file').click();
    };
    $('ab-file').onchange = function () {
      if (this.files.length) check(Array.prototype.slice.call(this.files));
    };
    document.addEventListener('dragover', function (e) {
      e.preventDefault();
    });
    document.addEventListener('drop', function (e) {
      if (e.dataTransfer && e.dataTransfer.files.length) {
        e.preventDefault();
        check(Array.prototype.slice.call(e.dataTransfer.files));
      }
    });
    fillSub();
    render();
  }
})();
