// About us, "Our story" below 900px: the six chapter books sit around the heading, as on desktop.
// Tap a book to read its chapter. The styles are in overrides.css ("Our story ring").
(() => {
  const mark = () => {
    const list = document.querySelector('#story ol');
    if (!list || list.dataset.storyRing !== undefined) return;
    const items = [...list.children];
    if (!items.length) return;
    const open = (chosen) => items.forEach((li) => {
      const on = li === chosen;
      li.toggleAttribute('data-open', on);
      li.firstElementChild.setAttribute('aria-pressed', String(on));
    });
    items.forEach((li) => {
      const book = li.firstElementChild;
      book.removeAttribute('aria-hidden');
      book.setAttribute('role', 'button');
      book.tabIndex = 0;
      book.setAttribute('aria-label', li.querySelector('p').textContent + ': ' + li.querySelector('h3').textContent);
      book.addEventListener('click', () => open(li));
      book.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(li); }
      });
    });
    list.dataset.storyRing = '';
    open(items[0]);
  };
  new MutationObserver(mark).observe(document.documentElement, { childList: true, subtree: true });
  mark();
})();
