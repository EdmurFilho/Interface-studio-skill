// Lists text and controls covered by a floating element at the current scroll position.
// Playwright: await page.evaluate(fs.readFileSync('<path>/covered-text.js', 'utf8'))
// Scroll down in steps of a quarter screen and run it at each step. An empty list means nothing is covered.
// Full-width bars (90% of the window or wider) are ignored: check those by eye.
(() => {
  const hits = new Set();
  const visible = (el) => el.checkVisibility({ opacityProperty: true, visibilityProperty: true });
  const floats = [...document.querySelectorAll('body *')].filter((el) => {
    const box = el.getBoundingClientRect();
    return ['fixed', 'sticky'].includes(getComputedStyle(el).position)
      && visible(el) && box.width && box.height && box.width < innerWidth * 0.9;
  });
  for (const el of document.querySelectorAll('h1,h2,h3,h4,h5,h6,p,li,td,th,label,a,button,input,select,svg text')) {
    const box = el.getBoundingClientRect();
    if (!box.width || !box.height || !visible(el)) continue;
    for (const x of [0.05, 0.5, 0.95]) {
      for (const y of [0.2, 0.5, 0.8]) {
        const top = document.elementFromPoint(box.left + box.width * x, box.top + box.height * y);
        const cover = top && floats.find((f) => f.contains(top) && !f.contains(el) && !el.contains(f));
        if (cover) {
          const name = cover.dataset.component || cover.id || cover.tagName.toLowerCase();
          const text = (el.innerText || el.textContent || el.getAttribute('aria-label') || el.tagName).trim().slice(0, 50);
          hits.add(`${name} covers "${text}"`);
        }
      }
    }
  }
  return [...hits];
})()
