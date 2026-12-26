// Lists text and controls covered by a floating element at the current scroll position.
// Playwright: await page.evaluate(fs.readFileSync('<path>/covered-text.js', 'utf8'))
// Run it at the top, at every quarter screen, at the very end, and with each menu or dialog open.
// Full-width bars count only at the top or end of the page, where scrolling can't free the text.
// Full-width layers taller than 40% of the window (scenes, scrims, sheets) are skipped: check those by eye.
// It reads open shadow roots, not iframes or closed ones. It doesn't find clipped text: look for that by eye.
(() => {
  const roots = [document];
  for (const root of roots) for (const el of root.querySelectorAll('*')) if (el.shadowRoot) roots.push(el.shadowRoot);
  const up = (el) => el.assignedSlot || el.parentElement || el.getRootNode().host;
  const chain = (el) => { const list = []; for (; el; el = up(el)) list.push(el); return list; };
  const visible = (el) => el.checkVisibility({ opacityProperty: true, visibilityProperty: true });
  const alpha = (c) => c !== 'transparent' && !/(^rgba\(.*,\s*|\/\s*)0(\.0+)?\)$/.test(c);
  const painted = (el) => {
    const s = getComputedStyle(el);
    return visible(el) && (alpha(s.backgroundColor) || s.backgroundImage !== 'none' || s.backdropFilter !== 'none'
      || /^(img|video|canvas|iframe|svg)$/i.test(el.tagName));
  };
  const scene = (el) => {
    const box = el.getBoundingClientRect();
    return box.width >= innerWidth * 0.9 && box.height >= innerHeight * 0.4;
  };
  const stack = (root, x, y) => root.elementsFromPoint(x, y).filter((el) => el.getRootNode() === root)
    .flatMap((el) => (el.shadowRoot ? [...stack(el.shadowRoot, x, y), el] : [el]));
  // Let the hit test see elements that ignore the pointer.
  const styles = roots.map((root) => {
    const style = document.createElement('style');
    style.textContent = '*{pointer-events:auto!important}';
    return (root.head || root).appendChild(style);
  });
  const modal = [...document.querySelectorAll('dialog:modal,[aria-modal="true"]')].filter(visible).pop();
  const page = document.scrollingElement;
  const atTop = page.scrollTop < 2, atEnd = page.scrollTop + innerHeight > page.scrollHeight - 2;
  const targets = [];
  for (const root of roots) {
    const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) {
      const node = walk.currentNode, el = node.parentElement || root.host;
      if (!node.data.trim() || !el || /^(script|style|noscript)$/i.test(el.tagName)) continue;
      const range = document.createRange();
      range.selectNodeContents(node);
      targets.push([el, node.data, [...range.getClientRects()]]);
    }
    for (const el of root.querySelectorAll('input,select,textarea,button,a')) {
      targets.push([el, el.getAttribute('aria-label') || el.placeholder || el.innerText || el.tagName, [el.getBoundingClientRect()]]);
    }
  }
  const hits = new Set();
  for (const [el, text, rects] of targets) {
    if (!visible(el)) continue;
    const own = chain(el);
    if (modal && !own.includes(modal)) continue;
    for (const r of rects) for (const fx of [0.05, 0.5, 0.95]) for (const fy of [0.2, 0.5, 0.8]) {
      const list = stack(document, r.left + r.width * fx, r.top + r.height * fy);
      const at = list.indexOf(el);
      for (const top of list.slice(0, Math.max(at, 0))) {
        if (own.includes(top) || !painted(top) || scene(top)) continue;
        const above = chain(top);
        if (above.includes(el)) continue;
        const layer = above.find((a) => !own.includes(a) && /fixed|sticky|absolute/.test(getComputedStyle(a).position));
        if (!layer) continue;
        const floats = above.some((a) => /fixed|sticky/.test(getComputedStyle(a).position));
        const bar = above.find((a) => a !== document.body && a !== document.documentElement
          && painted(a) && a.getBoundingClientRect().width >= innerWidth * 0.9);
        const box = bar && bar.getBoundingClientRect();
        if (floats && bar && !(box.top < innerHeight / 2 ? atTop : atEnd)) continue;
        const name = layer.dataset.component || layer.id || layer.getAttribute('class') || layer.tagName.toLowerCase();
        hits.add(`${name} covers "${text.trim().replace(/\s+/g, ' ').slice(0, 50)}"`);
      }
    }
  }
  styles.forEach((style) => style.remove());
  return [...hits];
})()
