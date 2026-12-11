#!/usr/bin/env node
// Measure elements of a web-rendered phone screen as fractions of the screen,
// and save a screenshot with the guides drawn over it, at each phone size.
//
// Usage:
//   node frame-check.mjs <url-or-html-file> --select "#price" --select ".cta" \
//     [--sizes 375x667,440x956] [--out ./frames] [--scheme light|dark]
//     [--font-scale 2] [--wait 500]
//
// One screen per run: run it once per screen of a flow.
// --platform android sets <html data-platform="android"> (Android insets, 48 px targets)
// and defaults --sizes to 360x800,412x915.
// --font-scale sets the root font size (2 = 200%), for type built in rem.
// Needs Node 22+ and Chrome or Chromium (set CHROME to its path if it is not found).
//
// Prints one JSON object per size. Per selector, as % of the screen: left, top,
// width, height, bottom, centerX, centerY; areaPx; fontSizePx; and, for an element
// with text, the box of the text itself (textLeft, textTop, textWidth, textHeight,
// textCenterX, textCenterY, textAreaPx): the line box of the glyphs, not the
// full-width block. Also topPx/bottomPx (to compare with the safe-area insets), color,
// background (the first layer under its center that paints one; 'image' for a gradient
// or picture, with contrast null) and their contrast ratio, and offscreen. Per size:
// overlaps, the pairs of measured elements whose boxes cross, and contains, the pairs
// where one sits inside the other (fine for a label in its card, a bug for two
// siblings). visibleFraction is the share of an element's height inside the screen.
// Images are saved at 2x. Files are named <screen>[-android]-<scheme>-text<scale>-<W>x<H>.
//
// The first --select is the subject. Per size, `audit` reviews the whole screen:
// subjectClearance (the nearest element to the subject, in px), gaps (vertical gaps
// between the measured elements, stacked top to bottom; onScale says whether a gap of
// 64 px or less is on the spacing scale, and larger gaps are open space), fontSizes, leftEdges
// (left edges of left-aligned text and controls), accentColors (saturated colors in
// text and fills, outside the subject), and smallTargets (tappable elements under 44 px). Mark simulated
// system UI (status bar, home indicator, keyboard, system alert) with a data-system
// attribute: the audit skips it and everything inside it. It skips data-chrome (a tab
// bar) for type, margins, and color too. Touch targets are 48 px with
// <html data-platform="android">, otherwise 44.

import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const usage = 'usage: node frame-check.mjs <url-or-html-file> --select <css> [--select <css> ...] [--platform ios|android] [--sizes 375x667,440x956] [--out dir] [--scheme light|dark] [--font-scale 2] [--wait ms]';
const fail = (msg) => { console.error(msg); process.exit(2); };

const argv = process.argv.slice(2);
const flags = { select: [] };
let target;
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (!a.startsWith('--')) { target = a; continue; }
  const name = a.slice(2);
  const value = argv[++i];
  if (value === undefined || value.startsWith('--')) fail(`--${name} needs a value\n${usage}`);
  if (name === 'select') flags.select.push(value);
  else flags[name] = value;
}
if (!target) fail(usage);
if (!flags.select.length) fail(`give at least one --select\n${usage}`);

const platform = flags.platform ?? 'ios';
if (!['ios', 'android'].includes(platform)) fail('--platform is ios or android');
const sizes = (flags.sizes ?? (platform === 'android' ? '360x800,412x915' : '375x667,440x956')).split(',').map((s) => {
  if (!/^\d+x\d+$/.test(s.trim())) fail(`bad size "${s}": use WIDTHxHEIGHT, e.g. 390x844`);
  return s.trim().split('x').map(Number);
});
const scheme = flags.scheme ?? 'light';
if (!['light', 'dark'].includes(scheme)) fail('--scheme is light or dark');
const fontScale = flags['font-scale'] ? Number(flags['font-scale']) : undefined;
if (fontScale !== undefined && !(fontScale > 0)) fail('--font-scale is a positive number, e.g. 2');
const wait = Number(flags.wait ?? 500);
const out = path.resolve(flags.out ?? './frames');
const url = /^[a-z]+:\/\//i.test(target) ? target : pathToFileURL(path.resolve(target)).href;
if (url.startsWith('file://') && !fs.existsSync(new URL(url))) fail(`no such file: ${target}`);
fs.mkdirSync(out, { recursive: true });

const chromePath = [
  process.env.CHROME,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter(Boolean).find((p) => fs.existsSync(p));
if (!chromePath) fail('Chrome not found: set CHROME to its path.');

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'frame-check-'));
const port = 9300 + Math.floor(Math.random() * 600);
const chrome = spawn(chromePath, [
  '--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`,
  '--no-first-run', '--hide-scrollbars', 'about:blank',
], { stdio: 'ignore' });
let ws;
let exitCode = 0;

const measure = (sels) => `(() => {
  const W = innerWidth, H = innerHeight, pct = (v, d) => +(v / d * 100).toFixed(1);
  const res = { screen: [W, H], elements: {}, overlaps: [], contains: [] };
  const boxes = [];
  const ctx = Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true });
  const rgba = (c) => { ctx.clearRect(0, 0, 1, 1); ctx.fillStyle = c; ctx.fillRect(0, 0, 1, 1); const d = ctx.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255]; };
  const lum = (c) => { const [r, g, b] = c.slice(0, 3).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  for (const s of ${JSON.stringify(sels)}) {
    let el;
    try { el = document.querySelector(s); } catch { res.elements[s] = 'invalid selector'; continue; }
    if (!el) { res.elements[s] = 'not found'; continue; }
    const b = el.getBoundingClientRect();
    if (!b.width || !b.height) { res.elements[s] = 'hidden'; continue; }
    boxes.push([s, b]);
    const cs = getComputedStyle(el);
    const r = { left: pct(b.left, W), top: pct(b.top, H), width: pct(b.width, W), height: pct(b.height, H),
      bottom: pct(b.bottom, H), centerX: pct(b.left + b.width / 2, W), centerY: pct(b.top + b.height / 2, H),
      topPx: Math.round(b.top), bottomPx: Math.round(b.bottom),
      areaPx: Math.round(b.width * b.height), fontSizePx: parseFloat(cs.fontSize),
      offscreen: b.top < 0 || b.left < 0 || b.bottom > H || b.right > W };
    // Clipped: partly hidden by a scrolling or overflow-hidden ancestor (fine inside a scroll region).
    for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) {
      const acs = getComputedStyle(a);
      if (acs.overflowY === 'visible' && acs.overflowX === 'visible') continue;
      const ab = a.getBoundingClientRect();
      if (b.top < ab.top - 1 || b.bottom > ab.bottom + 1 || b.left < ab.left - 1 || b.right > ab.right + 1) { r.clipped = true; break; }
    }
    // Background: the first layer under the element's center that paints one (a sibling
    // backdrop counts, not just ancestors). A gradient or image gives no single ratio.
    // Layers under its center, top-down, down to the first opaque one; translucent layers
    // (a scrim, a tint) are composited over it. A gradient or picture gives no single ratio.
    const layers = [];
    let bgImage = false;
    for (const e of document.elementsFromPoint(Math.min(Math.max(b.left + b.width / 2, 0), W - 1), Math.min(Math.max(b.top + b.height / 2, 0), H - 1))) {
      if (e !== el && el.contains(e)) continue;
      const ecs = getComputedStyle(e);
      if (ecs.backgroundImage !== 'none' || /^(img|video|canvas|svg|picture)$/i.test(e.tagName)) { bgImage = true; break; }
      const c = rgba(ecs.backgroundColor);
      if (c[3] > 0) layers.push(c);
      if (c[3] >= 0.99) break;
    }
    let bg = [255, 255, 255];
    for (const c of layers.reverse()) bg = bg.map((v, i) => c[i] * c[3] + v * (1 - c[3]));
    bg = bg.map(Math.round);
    const fg = rgba(cs.color);
    Object.assign(r, { color: cs.color, background: bgImage ? 'image' : 'rgb(' + bg.join(', ') + ')',
      contrast: bgImage ? null : Math.floor(ratio(fg, [...bg, 1]) * 100) / 100,
      visibleFraction: +((Math.min(b.bottom, H) - Math.max(b.top, 0)) / b.height).toFixed(2) });
    if (el.textContent.trim()) {
      const range = document.createRange(); range.selectNodeContents(el);
      const t = range.getBoundingClientRect();
      if (t.height) Object.assign(r, { textLeft: pct(t.left, W), textTop: pct(t.top, H), textWidth: pct(t.width, W),
        textHeight: pct(t.height, H), textCenterX: pct(t.left + t.width / 2, W), textCenterY: pct(t.top + t.height / 2, H),
        textAreaPx: Math.round(t.width * t.height), textTopPx: Math.round(t.top), textBottomPx: Math.round(t.bottom) });
    }
    res.elements[s] = r;
  }
  const inside = (a, b) => a.left >= b.left && a.right <= b.right && a.top >= b.top && a.bottom <= b.bottom;
  for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
    const [[s1, a], [s2, b]] = [boxes[i], boxes[j]];
    const hit = a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
    if (hit && !inside(a, b) && !inside(b, a)) res.overlaps.push([s1, s2]);
    else if (hit) res.contains.push(inside(b, a) ? [s1, s2] : [s2, s1]);
  }
  return JSON.stringify(res);
})()`;

const audit = (sels) => `(() => {
  const W = innerWidth, H = innerHeight;
  const sys = (e) => !!e.closest('[data-system]');
  const chrome = (e) => !!e.closest('[data-chrome]');
  const minTarget = document.documentElement.dataset.platform === 'android' ? 48 : 44;
  const visible = (e) => { const r = e.getBoundingClientRect(); const cs = getComputedStyle(e);
    return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && +cs.opacity > 0 && r.bottom > 0 && r.top < H && r.right > 0 && r.left < W; };
  const name = (e) => e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\\s+/).join('.') : '')
    + (e.textContent.trim() ? ' "' + e.textContent.trim().replace(/\\s+/g, ' ').slice(0, 24) + '"' : '');
  const all = [...document.body.querySelectorAll('*')].filter((e) => !sys(e) && visible(e));
  const ownText = (e) => [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
  const textBox = (e) => { const r = document.createRange(); r.selectNodeContents(e); return r.getBoundingClientRect(); };
  const res = {};

  // Clearance: the nearest painted element to the subject that is not inside it or around it.
  const subject = (() => { try { return document.querySelector(${JSON.stringify(sels[0])}); } catch { return null; } })();
  if (subject && visible(subject)) {
    const s = subject.getBoundingClientRect();
    const painted = (e) => { const cs = getComputedStyle(e); return ownText(e) || cs.backgroundImage !== 'none' || ['IMG', 'SVG', 'CANVAS', 'VIDEO', 'BUTTON', 'INPUT'].includes(e.tagName.toUpperCase())
      || (getComputedStyle(e).backgroundColor.match(/[\\d.]+/g) ?? [0, 0, 0, 0])[3] !== '0'; };
    let best = null;
    for (const e of all) {
      if (e === subject || subject.contains(e) || e.contains(subject) || !painted(e)) continue;
      const r = e.getBoundingClientRect();
      if (r.width * r.height > 0.6 * W * H) continue; // backdrops are ground
      const dx = Math.max(r.left - s.right, s.left - r.right, 0), dy = Math.max(r.top - s.bottom, s.top - r.bottom, 0);
      const d = Math.round(Math.hypot(dx, dy));
      if (!best || d < best.px) best = { px: d, nearest: name(e) };
    }
    res.subjectClearance = best;
  }

  // Gaps between the measured elements, top to bottom.
  const boxes = ${JSON.stringify(sels)}.map((q) => { try { const e = document.querySelector(q); return e && visible(e) ? [q, e.getBoundingClientRect()] : null; } catch { return null; } })
    .filter(Boolean).sort((a, b) => a[1].top - b[1].top);
  res.gaps = [];
  for (let i = 1; i < boxes.length; i++) { const g = Math.round(boxes[i][1].top - boxes[i - 1][1].bottom);
    if (g >= 0) res.gaps.push({ between: [boxes[i - 1][0], boxes[i][0]], px: g, onScale: [4, 8, 12, 16, 24, 32, 48, 64].some((v) => Math.abs(v - g) <= 1) || (g > 48 ? 'open space' : false) }); }

  // Type: distinct font sizes of visible text.
  const sizes = {};
  for (const e of all) if (ownText(e) && !chrome(e)) { const f = Math.round(parseFloat(getComputedStyle(e).fontSize) * 2) / 2; sizes[f] = (sizes[f] ?? 0) + 1; }
  res.fontSizes = Object.entries(sizes).map(([px, count]) => ({ px: +px, count })).sort((a, b) => b.px - a.px);

  // Margins: left edges of left-aligned text and controls, excluding full-bleed blocks.
  const edges = {};
  for (const e of all) {
    const cs = getComputedStyle(e);
    const isControl = ['BUTTON', 'INPUT', 'SELECT', 'TEXTAREA'].includes(e.tagName);
    if (chrome(e)) continue;
    if (!(ownText(e) || isControl) || ['center', 'right', 'end'].includes(cs.textAlign) && !isControl) continue;
    const r = isControl ? e.getBoundingClientRect() : textBox(e);
    if (r.left <= 0 || r.width >= W - 1) continue;
    if (Math.abs(r.left + r.width / 2 - W / 2) < 2) continue; // centered elements are exempt
    if (r.left > W / 2) continue; // trailing elements (a switch, a value, a link at the right) are exempt
    const x = Math.round(r.left); edges[x] = (edges[x] ?? 0) + 1;
  }
  res.leftEdges = Object.entries(edges).map(([px, count]) => ({ px: +px, count })).sort((a, b) => b.count - a.count);

  // Color: saturated colors used in text and fills, grouped by hue.
  const ctx = Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true });
  const rgb = (c) => { ctx.clearRect(0, 0, 1, 1); ctx.fillStyle = c; ctx.fillRect(0, 0, 1, 1); return [...ctx.getImageData(0, 0, 1, 1).data]; };
  const hsl = ([r, g, b]) => { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
    if (!d) return [0, 0, l]; const s = d / (1 - Math.abs(2 * l - 1)); let h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; return [(h * 60 + 360) % 360, s, l]; };
  const hues = {};
  const subj = (() => { try { return document.querySelector(${JSON.stringify(sels[0])}); } catch { return null; } })();
  for (const e of all) {
    if (subj && subj.contains(e)) continue; // the subject's own art is not an accent
    if (chrome(e)) continue;
    { const r = e.getBoundingClientRect(); if (r.width * r.height > 0.6 * W * H) continue; } // backdrops are the brand background
    const cs = getComputedStyle(e);
    for (const [c, use] of [[cs.color, 'text'], [cs.backgroundColor, 'fill']]) {
      if (use === 'text' && !ownText(e)) continue;
      const v = rgb(c); if (v[3] < 128) continue;
      const [h, sat, l] = hsl(v); if (sat < 0.35 || l < 0.12 || l > 0.92) continue;
      const k = Math.round(h / 30) * 30 % 360;
      hues[k] ??= { hue: k, example: 'rgb(' + v.slice(0, 3).join(', ') + ')', text: 0, fill: 0 }; hues[k][use]++;
    }
  }
  res.accentColors = Object.values(hues);

  // Touch targets.
  res.smallTargets = all.filter((e) => e.matches('button, a[href], input:not([type=hidden]), select, textarea, [role=button], [onclick], [data-tap]'))
    .map((e) => [e, e.getBoundingClientRect()]).filter(([, r]) => r.width < minTarget || r.height < minTarget)
    .map(([e, r]) => ({ element: name(e), size: Math.round(r.width) + 'x' + Math.round(r.height) }));
  return JSON.stringify(res);
})()`;

const overlay = `(() => {
  const o = document.createElement('div');
  o.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:2147483647';
  const line = (css) => { const l = document.createElement('div'); l.style.cssText = 'position:absolute;' + css; o.appendChild(l); };
  for (const f of [1/3, 2/3]) {
    line('top:0;bottom:0;left:calc(' + f * 100 + '% - 1px);border-left:2px dashed rgba(255,214,0,.95)');
    line('left:0;right:0;top:calc(' + f * 100 + '% - 1px);border-top:2px dashed rgba(255,214,0,.95)');
  }
  line('top:0;bottom:0;left:calc(50% - 1px);border-left:1px dotted rgba(255,64,129,.9)');
  line('left:0;right:0;top:calc(50% - 1px);border-top:1px dotted rgba(255,64,129,.9)');
  document.documentElement.appendChild(o);
})()`;

try {
  let tabs;
  for (let i = 0; i < 50 && !tabs; i++) {
    await sleep(200);
    tabs = await fetch(`http://127.0.0.1:${port}/json`).then((r) => r.json()).catch(() => undefined);
  }
  const page = tabs?.find((t) => t.type === 'page');
  if (!page) throw new Error('could not connect to Chrome');

  ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
  let id = 0;
  const pending = new Map();
  const events = [];
  ws.onmessage = (e) => {
    const m = JSON.parse(e.data);
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
    else if (m.method) events.push(m.method);
  };
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    pending.set(++id, (m) => (m.error ? reject(new Error(`${method}: ${m.error.message}`)) : resolve(m.result)));
    ws.send(JSON.stringify({ id, method, params }));
  });
  const evaluate = async (expression) => {
    const r = await send('Runtime.evaluate', { expression, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
    return r.result.value;
  };

  await send('Page.enable');
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: scheme }] });
  const name = (decodeURIComponent(path.basename(new URL(url).pathname)).replace(/\.[a-z]+$/i, '').replace(/[^a-z0-9_-]/gi, '_') || 'screen')
    + (platform === 'android' ? '-android' : '') + `-${scheme}-text${Math.round((fontScale ?? 1) * 100)}`;

  for (const [w, h] of sizes) {
    // mobile: false lays the page out at exactly w px even without a viewport meta tag.
    await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 2, mobile: false, screenWidth: w, screenHeight: h });
    events.length = 0;
    await send('Page.navigate', { url });
    for (let i = 0; i < 100 && !events.includes('Page.loadEventFired'); i++) await sleep(50);
    if (platform === 'android') await evaluate(`document.documentElement.dataset.platform = 'android'`);
    if (fontScale) await evaluate(`document.documentElement.style.fontSize = '${fontScale * 100}%'`);
    // Hit-testing must see every layer, scrims with pointer-events: none included.
    await evaluate(`(() => { const st = document.createElement('style'); st.id = 'frame-check-pe'; st.textContent = '*{pointer-events:auto!important}'; document.head.appendChild(st); })()`);
    await sleep(wait);
    const m = JSON.parse(await evaluate(measure(flags.select)));
    m.audit = JSON.parse(await evaluate(audit(flags.select)));
    if (m.screen[0] !== w || m.screen[1] !== h) {
      throw new Error(`page laid out at ${m.screen.join('x')}, not ${w}x${h}: measurements would be wrong`);
    }
    const shot = path.join(out, `${name}-${w}x${h}.png`);
    const guides = path.join(out, `${name}-${w}x${h}-guides.png`);
    fs.writeFileSync(shot, Buffer.from((await send('Page.captureScreenshot', { format: 'png' })).data, 'base64'));
    await evaluate(overlay);
    fs.writeFileSync(guides, Buffer.from((await send('Page.captureScreenshot', { format: 'png' })).data, 'base64'));
    console.log(JSON.stringify({ size: `${w}x${h}`, scheme, fontScale: fontScale ?? 1, ...m, screenshot: shot, guides }));
  }
} catch (e) {
  console.error(`frame-check: ${e.message}`);
  exitCode = 1;
} finally {
  try { ws?.close(); } catch {}
  await new Promise((r) => { if (chrome.exitCode !== null) return r(); chrome.once('exit', r); chrome.kill(); });
  try { fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch {}
  process.exit(exitCode);
}
