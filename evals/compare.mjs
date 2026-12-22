#!/usr/bin/env node
// Builds a blind A/B page from two finished runs.
//   node compare.mjs <name> <old: file or URL> <new: file or URL>   takes screenshots, shuffles, writes out/<name>/index.html
//   node compare.mjs --reveal <name>                                says which side was which
// Needs Node 20+ and Playwright's Chromium. Set PLAYWRIGHT_CMD to use an installed Playwright instead of npx.
import { spawnSync } from 'node:child_process';
import { randomInt } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), 'out');
const fail = (message) => { console.error(message); process.exit(1); };
const args = process.argv.slice(2);
const name = args[0] === '--reveal' ? args[1] : args[0];
if (!name || !/^[\w-]+$/.test(name)) fail('Usage: node compare.mjs <name> <old> <new>   or   node compare.mjs --reveal <name>\nThe name may use letters, digits, - and _.');
const dir = join(root, name);
const keyFile = join(dir, 'key.json');

if (args[0] === '--reveal') {
  if (!existsSync(keyFile)) fail(`No comparison called "${name}".`);
  const key = JSON.parse(readFileSync(keyFile, 'utf8'));
  console.log(`Left: ${key.left}\nRight: ${key.right}`);
  process.exit(0);
}

if (args.length !== 3) fail('Give a name, the old result and the new result.');
if (existsSync(keyFile)) fail(`"${name}" already exists. Use another name, so an earlier result isn't overwritten.`);
const toUrl = (target) => {
  if (/^https?:\/\//.test(target)) return target;
  const path = resolve(target);
  if (!existsSync(path)) fail(`Not found: ${path}`);
  return pathToFileURL(path).href;
};
const runs = { old: toUrl(args[1]), new: toUrl(args[2]) };
const [left, right] = randomInt(2) ? ['old', 'new'] : ['new', 'old'];
const shots = [
  ['desktop', 'Desktop, first screen', '1280,800', false],
  ['mobile', 'Phone, first screen', '390,844', false],
  ['desktop-full', 'Desktop, whole page', '1280,800', true],
  ['mobile-full', 'Phone, whole page', '390,844', true],
];
const command = process.env.PLAYWRIGHT_CMD || 'npx -y playwright@latest';

mkdirSync(dir, { recursive: true });
for (const [side, version] of [['left', left], ['right', right]]) {
  for (const [id, , size, full] of shots) {
    const file = join(dir, `${id}-${side}.png`);
    const line = `${command} screenshot --viewport-size=${size} --wait-for-timeout=1500 ${full ? '--full-page ' : ''}"${runs[version]}" "${file}"`;
    const result = spawnSync(line, { shell: true, encoding: 'utf8' });
    if (result.status !== 0 || !existsSync(file)) fail(`Screenshot failed for one of the runs.\n${result.stderr || result.stdout}`);
  }
}

const rows = shots.map(([id, title]) => `<h2>${title}</h2><div class="pair">${['left', 'right'].map((side) =>
  `<figure><figcaption>${side === 'left' ? 'Left' : 'Right'}</figcaption><img src="${id}-${side}.png" alt="${title}, ${side}"></figure>`).join('')}</div>`).join('\n');
writeFileSync(join(dir, 'index.html'), `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Blind comparison: ${name}</title>
<style>body{font:16px/1.5 system-ui,sans-serif;margin:32px;color:#222;background:#eee}.pair{display:grid;grid-template-columns:1fr 1fr;gap:24px;align-items:start}figure{margin:0}figcaption{font-weight:600;margin-bottom:8px}img{max-width:100%;border:1px solid #bbb;background:#fff}</style>
<h1>Blind comparison: ${name}</h1>
<p>Answer Left, Right or Tie before you reveal anything:</p>
<ol><li>Which would you ship?</li><li>Which belongs more to this brand, and would look wrong for another?</li><li>Which is easier to use?</li></ol>
${rows}</html>\n`);
writeFileSync(keyFile, JSON.stringify({ left, right }, null, 2) + '\n');
console.log(`Open ${join(dir, 'index.html')}\nAfter you've picked: node compare.mjs --reveal ${name}`);
