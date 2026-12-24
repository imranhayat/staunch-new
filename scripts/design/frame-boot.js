// Last script of the page drawn inside the width viewer's frame: draws the page and tells the viewer which one it is.
(function () {
  var key = window.__STAUNCH_PAGE__;
  var Page = window.Staunch.Pages[key] || window.Staunch.Pages.NotFound;
  window.ReactDOM.createRoot(document.getElementById('root')).render(
    window.React.createElement(Page),
  );
  window.parent.postMessage({ staunchPage: key }, '*');
})();
