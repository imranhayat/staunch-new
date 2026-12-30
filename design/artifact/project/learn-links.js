/* Stand-in until the component is updated: each homepage "Learn more" opens its own industry page. */
(() => {
  const pages = { healthtech: '/industries/healthtech', proptech: '/industries/proptech', edtech: '/industries/edtech' };
  const sync = () => {
    for (const [id, href] of Object.entries(pages)) {
      for (const link of document.querySelectorAll(`section#${id} a[href$="#featured"]`)) link.setAttribute('href', href);
    }
  };
  new MutationObserver(sync).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['href'] });
  sync();
})();
