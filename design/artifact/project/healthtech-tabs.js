/* Stand-in until the component is updated: on phones the "Customized for your business logic" tabs
   change on tap or arrow only, and the card content slides sideways. No scroll pinning.
   It copies the built card and drives the copy, leaving the built component hidden. */
(() => {
  const CSS = `
  .st-copy{display:none}
  @media (max-width:767.98px){
    #healthtech-showcase.st-on>div:first-child{height:auto!important}
    #healthtech-showcase.st-on>div:first-child>div{position:static!important}
    #healthtech-showcase.st-on>div:first-child>div>div{transform:none!important;margin-bottom:0!important}
    #healthtech-showcase.st-on :has(+ .st-copy){display:none!important}
    .st-copy{display:flex}
    .st-row{display:flex;align-items:center;justify-content:center;gap:2px}
    .st-arrow{width:24px;height:48px;flex:none;border:0;border-radius:var(--radius-md,8px);padding:0;background:var(--color-white);color:var(--color-neutral-850);font-size:24px;line-height:1;cursor:pointer}
    .st-arrow:focus-visible{outline:2px solid var(--color-primary)}
    .st-grid{clip-path:inset(-32px 0 0 0 round 32px);grid-template-columns:minmax(0,1fr)!important}
    .st-grid>[role=tabpanel]{opacity:1!important;visibility:hidden;min-width:0;grid-template-columns:minmax(0,1fr)}
    .st-grid>[role=tabpanel].st-show{visibility:visible}
    .st-grid>[role=tabpanel].st-move{transition:transform .5s cubic-bezier(.22,.8,.28,1)!important}
    .st-copy [role=tab][aria-selected=true]>span{background:radial-gradient(circle,var(--color-primary) 70%,transparent 71%) center/160% 160% no-repeat var(--color-white)!important;color:var(--color-white)!important;animation:st-fill .4s ease-out}
    .st-grid>svg{animation:none}
    .st-grid>svg.st-pop{animation:st-pop .3s ease-out}
  }
  @keyframes st-fill{from{background-size:0 0}to{background-size:160% 160%}}
  @keyframes st-pop{from{opacity:0}to{opacity:1}}
  @media (prefers-reduced-motion:reduce){.st-grid>[role=tabpanel].st-move{transition:none!important}.st-copy [role=tab]>span,.st-grid>svg{animation:none!important}}`;

  const swap = (root, from, to) => root.querySelectorAll('.' + window.CSS.escape(from)).forEach(el => { el.classList.remove(from); el.classList.add(to); });

  const build = () => {
    const section = document.getElementById('healthtech-showcase');
    if (!section || section.querySelector('.st-copy')) return;
    const list = section.querySelector('[role="tablist"]');
    if (!list || !section.querySelector('[role="tabpanel"]')) return;
    if (!document.getElementById('st-style')) {
      const style = document.createElement('style');
      style.id = 'st-style';
      style.textContent = CSS;
      document.head.append(style);
    }
    const source = list.parentElement;
    const copy = source.cloneNode(true);
    copy.classList.add('st-copy');
    /* undo the tighter spacing the pinned state uses */
    if (copy.hasAttribute('data-pinned')) {
      copy.removeAttribute('data-pinned');
      copy.classList.remove('pt-4', 'pb-2.5');
      copy.classList.add('pt-16', 'pb-6');
    }
    swap(copy, 'gap-3', 'gap-6'); swap(copy, 'gap-2.5', 'gap-6'); swap(copy, 'p-4', 'p-6');
    swap(copy, 'mt-2.5', 'mt-6'); swap(copy, 'mt-1.5', 'mt-4');
    copy.querySelectorAll('[id]').forEach(el => { el.id += '-phone'; });
    copy.querySelectorAll('[aria-controls],[aria-labelledby]').forEach(el => {
      for (const a of ['aria-controls', 'aria-labelledby']) if (el.hasAttribute(a)) el.setAttribute(a, el.getAttribute(a) + '-phone');
    });

    const tablist = copy.querySelector('[role="tablist"]');
    const tabs = [...copy.querySelectorAll('[role="tab"]')];
    const panels = [...copy.querySelectorAll('[role="tabpanel"]')];
    const grid = panels[0].parentElement;
    const notch = grid.querySelector(':scope > svg');
    grid.classList.add('st-grid');
    [...notch.classList].filter(c => /translate|transition|duration/.test(c)).forEach(c => notch.classList.remove(c));
    panels.forEach(p => p.classList.remove('max-md:hidden', 'opacity-0', 'pointer-events-none', 'transition-opacity', 'duration-400', 'ease-out'));

    const row = document.createElement('div');
    row.className = 'st-row';
    tablist.before(row);
    const arrow = (label, glyph, step) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'st-arrow';
      button.setAttribute('aria-label', label);
      button.textContent = glyph;
      button.addEventListener('click', () => show((current + step + tabs.length) % tabs.length, step));
      return button;
    };
    row.append(arrow('Previous platform', '\u2039', -1), tablist, arrow('Next platform', '\u203a', 1));

    let current = Math.max(0, tabs.findIndex(t => t.getAttribute('aria-selected') === 'true'));
    let timer = 0;
    const offset = side => `translateX(calc(${side * 100}% + ${side * 48}px))`;
    const placeNotch = () => {
      const tab = tabs[current].getBoundingClientRect();
      const box = grid.getBoundingClientRect();
      if (!box.width) return;
      notch.style.left = `${tab.left + tab.width / 2 - box.left}px`;
      notch.style.transform = 'translateX(-50%)';
    };
    const mark = () => {
      tabs.forEach((tab, i) => {
        const on = i === current;
        tab.setAttribute('aria-selected', String(on));
        tab.tabIndex = on ? 0 : -1;
        const span = tab.firstElementChild;
        span.classList.toggle('bg-primary', on);
        span.classList.toggle('text-white', on);
        span.classList.toggle('bg-neutral-250', !on);
        span.classList.toggle('text-neutral-850', !on);
      });
      panels.forEach((p, i) => { p.setAttribute('aria-hidden', String(i !== current)); p.inert = i !== current; });
      placeNotch();
    };
    const settle = () => panels.forEach((p, i) => {
      p.classList.remove('st-move');
      p.classList.toggle('st-show', i === current);
      p.style.transform = '';
    });
    const show = (next, direction) => {
      if (next === current) return;
      const way = direction || Math.sign(next - current);
      const from = panels[current];
      const to = panels[next];
      clearTimeout(timer);
      settle();
      to.classList.add('st-show');
      to.style.transform = offset(way);
      void to.offsetWidth;
      from.classList.add('st-move');
      to.classList.add('st-move');
      from.style.transform = offset(-way);
      to.style.transform = 'translateX(0)';
      current = next;
      mark();
      notch.classList.remove('st-pop'); void notch.getBoundingClientRect(); notch.classList.add('st-pop');
      timer = setTimeout(settle, 550);
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => show(i));
      tab.addEventListener('keydown', e => {
        const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
        if (!step) return;
        e.preventDefault();
        show((current + step + tabs.length) % tabs.length, step);
        tabs[current].focus();
      });
    });
    source.after(copy);
    section.classList.add('st-on');
    settle();
    mark();
    new ResizeObserver(placeNotch).observe(grid);
  };
  new MutationObserver(build).observe(document.documentElement, { childList: true, subtree: true });
  build();
})();
