/* Build 16: hierarchical contents and separate mobile disclosure controls. */
(() => {
  const desktop = matchMedia('(min-width: 761px) and (hover: hover) and (pointer: fine)');
  document.querySelectorAll('.toc-entry').forEach(entry => {
    const contents = entry.closest('.reference-toc');
    let overContents = false;
    const button = entry.querySelector(':scope > .toc-parent');
    const list = button && document.getElementById(button.getAttribute('aria-controls'));
    if (!list) return;
    let pinned = false, inside = false, blocked = false;
    let openTimer, closeTimer, pinTimer;
    const isOpen = () => button.getAttribute('aria-expanded') === 'true';
    const setOpen = open => { button.setAttribute('aria-expanded', String(open)); list.hidden = !open; };
    const clear = () => { clearTimeout(openTimer); clearTimeout(closeTimer); clearTimeout(pinTimer); };
    const scheduleClose = () => {
      clearTimeout(closeTimer);
      if (!pinned && !inside && !overContents) closeTimer = setTimeout(() => {
        if (!pinned && !inside && !overContents && !list.contains(document.activeElement)) setOpen(false);
      }, 3000);
    };
    contents.addEventListener('pointerenter', e => {
      if (!desktop.matches || e.pointerType === 'touch') return;
      overContents = true;
      clearTimeout(closeTimer);
    });
    contents.addEventListener('pointerleave', () => {
      overContents = false;
      if (desktop.matches) scheduleClose();
    });
    entry.addEventListener('pointerenter', e => {
      if (!desktop.matches || e.pointerType === 'touch') return;
      inside = true; clear();
      if (pinned || blocked) return;
      openTimer = setTimeout(() => { if (inside && !blocked) setOpen(true); }, 200);
      pinTimer = setTimeout(() => { if (inside && !blocked && isOpen()) pinned = true; }, 5000);
    });
    entry.addEventListener('pointerleave', () => {
      inside = false; blocked = false; clear();
      if (desktop.matches) scheduleClose();
    });
    entry.addEventListener('focusout', () => { if (desktop.matches) scheduleClose(); });
    button.addEventListener('click', () => {
      clear();
      if (desktop.matches && isOpen() && !pinned) { pinned = true; return; }
      if (isOpen()) { pinned = false; blocked = inside; setOpen(false); }
      else { pinned = true; blocked = false; setOpen(true); }
    });
    desktop.addEventListener('change', () => { clear(); inside = false; overContents = false; blocked = false; if (!pinned) setOpen(false); });
  });
  document.querySelectorAll('.menu-disclosure').forEach(button => {
    const list = document.getElementById(button.getAttribute('aria-controls'));
    if (!list) return;
    button.addEventListener('click', () => {
      const open = button.getAttribute('aria-expanded') !== 'true';
      button.setAttribute('aria-expanded', String(open));
      button.setAttribute('aria-label', button.getAttribute('aria-label').replace(/^(Expand|Collapse)/, open ? 'Collapse' : 'Expand'));
      list.hidden = !open;
    });
  });
})();

/* Local UI only; no storage, telemetry, or network calls. */
(() => {
  const control = document.querySelector('.back-control');
  const mobile = document.querySelector('.mobile-nav');
  const update = () => {
    if (!control) return;
    const root = document.documentElement;
    const remaining = root.scrollHeight - window.innerHeight - window.scrollY;
    control.classList.toggle('at-bottom', remaining <= 48 && root.scrollHeight > window.innerHeight + 48);
  };
  const updateActive = () => {
    const links = document.querySelectorAll('.subnav a');
    if (!links.length) return;
    let current = links[0];
    for (const link of links) {
      const target = document.getElementById(link.hash.slice(1));
      if (target && target.getBoundingClientRect().top < 160) current = link;
    }
    links.forEach(link => link.classList.remove('active'));
    document.querySelectorAll('.mobile-nav .menu-section li a').forEach(link => {
      let url;
      try { url = new URL(link.getAttribute('href'), document.baseURI); } catch { return; }
      const samePage = url.pathname === location.pathname;
      if (samePage && current && url.hash === current.hash) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };
  const alignBack = () => {
    if (!control) return;
    if (window.innerWidth <= 760) {
      control.style.setProperty('--column-right', `16px`);
      return;
    }
    const column = document.querySelector('.document, .features');
    if (!column) return;
    const zoom = parseFloat(getComputedStyle(document.body).zoom) || 1;
    const rect = column.getBoundingClientRect();
    const pad = parseFloat(getComputedStyle(column).paddingRight) || 0;
    const width = (parseFloat(getComputedStyle(control).minWidth) || 64) * zoom;
    const gutter = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--back-gutter')) || 10;
    const whiteSpace = document.documentElement.clientWidth - (rect.right - pad * zoom);
    const right = Math.max(0, whiteSpace - width);
    control.style.setProperty('--column-right', `${right / zoom}px`);
  };
  const alignGrid = () => {
    const scene = document.querySelector('.install-desktop-art');
    if (!scene) return;
    const zoom = parseFloat(getComputedStyle(document.body).zoom) || 1;
    scene.style.setProperty('--grid-viewport', `${document.documentElement.clientWidth / zoom}px`);
  };
  const refresh = () => { alignGrid(); alignBack(); update(); updateActive(); };
  window.addEventListener('scroll', refresh, {passive:true});
  window.addEventListener('resize', () => { if (mobile && window.innerWidth > 760) mobile.open = false; refresh(); }, {passive:true});
  window.addEventListener('load', refresh, {once:true});
  document.addEventListener('toggle', refresh, true);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && mobile?.open) { mobile.open = false; mobile.querySelector('summary').focus(); } });
  mobile?.addEventListener('click', e => { const link = e.target.closest('a'); if (link && link.getAttribute('href')?.includes('#')) mobile.open = false; });
  const revealAnchor = () => {
    let id; try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
    if (!id || id === 'top') return;
    const target = document.getElementById(id); if (!target) return;
    let parent = target;
    while (parent) { if (parent.tagName === 'DETAILS') parent.open = true; parent = parent.parentElement; }
    target.scrollIntoView({block:'start'});
  };
  document.addEventListener('click', e => { const link = e.target.closest('.toc a[href^="#"]'); if (link && link.hash === location.hash) { e.preventDefault(); revealAnchor(); } });
  window.addEventListener('hashchange', revealAnchor);
  if (location.hash) revealAnchor();
  refresh();
})();

