// Everything here is painted in code: medicine packs, wood, marble, tiles, the street and the prescriptions.
import { FORMS, strAr } from './data.js';

export const canvas = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h });
const rnd = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
export const seeded = s => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 2147483647; return rnd(h + 1); };
const UI = '"Alexandria","Segoe UI",Tahoma,sans-serif';

function fit(g, text, max, size, weight) {
  do { g.font = `${weight} ${size}px ${UI}`; size -= 1; } while (g.measureText(text).width > max && size > 8);
}

// Layout of a 512-unit pack texture: front on top, then a strip for the top face, then a strip for the sides.
const SHELF = 1.16;
export function packSize(p) { return (p.f === 'susp' || p.f === 'drops' || p.f === 'syr' ? [.17, .27, .15] : p.f === 'nas' ? [.17, .23, .13] : p.f === 'gel' ? [.36, .13, .11] : p.f === 'sach' ? [.27, .22, .1] : p.f === 'inh' ? [.2, .25, .12] : p.f === 'amp' ? [.3, .19, .12] : p.n >= 100 ? [.34, .23, .15] : p.n <= 5 ? [.27, .18, .07] : [.34, .205, .1]).map((v, i, a) => v * Math.min(SHELF, .4 / a[0])); }
export const packUV = p => {
  const [w, h, d] = packSize(p), k = w >= h ? 512 / w : 400 / h;
  return { fw: w * k, fh: h * k, th: Math.min(100, d * k), k };
};
export function drawPack(p, scale = 1) {
  const c = canvas(512 * scale, 512 * scale), g = c.getContext('2d'); g.scale(scale, scale);
  const { fw: W, fh: H, th } = packUV(p), tall = H > W;
  g.fillStyle = p.bg; g.fillRect(0, 0, 512, 512);
  g.save(); g.beginPath(); g.rect(0, 0, W, H); g.clip();
  // pattern
  g.fillStyle = p.ink;
  if (p.pat === 0) { g.beginPath(); g.moveTo(W * .8, 0); g.lineTo(W, 0); g.lineTo(W, H); g.lineTo(W * .86, H); g.closePath(); g.fill(); g.fillStyle = p.acc; g.beginPath(); g.moveTo(W * .755, 0); g.lineTo(W * .8, 0); g.lineTo(W * .86, H); g.lineTo(W * .815, H); g.fill(); }
  if (p.pat === 1) { g.fillRect(0, H * .72, W, H * .28); g.fillStyle = p.acc; g.fillRect(0, H * .67, W, H * .05); g.globalAlpha = .13; g.beginPath(); g.arc(W * .92, H * .3, H * .42, 0, 7); g.fill(); g.globalAlpha = 1; }
  if (p.pat === 2) { g.beginPath(); g.moveTo(0, H); g.lineTo(0, H * .78); g.bezierCurveTo(W * .35, H * .55, W * .6, H * 1.02, W, H * .62); g.lineTo(W, H); g.fill(); g.strokeStyle = p.acc; g.lineWidth = H * .045; g.beginPath(); g.moveTo(-9, H * .74); g.bezierCurveTo(W * .35, H * .5, W * .6, H * .98, W + 9, H * .57); g.stroke(); }
  if (p.pat === 3) { g.fillRect(0, 0, W * .07, H); g.fillStyle = p.acc; g.fillRect(W * .07, 0, W * .025, H); for (let i = 0; i < 5; i++) { g.globalAlpha = .18 + i * .12; g.beginPath(); g.arc(W * (.72 + i * .07), H * .9, H * (.3 - i * .035), 0, 7); g.fill(); } g.globalAlpha = 1; }
  if (p.pat === 4) { g.fillRect(0, 0, W, H * .07); g.fillStyle = p.acc; g.fillRect(0, H * .07, W, H * .03); for (let i = 0; i < 14; i++) { g.globalAlpha = .25; g.save(); g.translate(W * (.55 + (i % 5) * .11), H * (.62 + Math.floor(i / 5) * .16)); g.rotate(.6); g.beginPath(); g.roundRect(-W * .032, -H * .022, W * .064, H * .044, 9); g.fill(); g.restore(); } g.globalAlpha = 1; }
  // words, as large as the front allows: on a phone the whole front is only about 110 points wide
  const x = W * (p.pat === 3 ? .125 : .05), max = W * (p.pat === 0 ? .69 : p.pat === 3 ? .84 : .9), u = tall ? W / 270 : H / 308, top = p.pat === 4 ? H * .1 : H * .02, gap = tall ? 1.15 : 1;
  g.textBaseline = 'alphabetic'; g.textAlign = 'left'; g.direction = 'ltr'; g.fillStyle = p.ink;
  const big = (tall ? 62 : 84) * u, wide = (s, z) => { g.font = `800 ${z}px ${UI}`; return g.measureText(s).width; }, words = p.b.split(' '), k = Math.ceil(words.length / 2);
  // A long name goes on two lines instead of shrinking
  const lines = words.length > 1 && wide(p.b, big) > max * 1.55 ? [words.slice(0, k).join(' '), words.slice(k).join(' ')] : [p.b], z = Math.min(big * (lines.length > 1 ? .68 : 1), ...lines.map(l => big * max / wide(l, big)));
  let y = top + Math.max(z, lines.length > 1 ? 0 : 58 * u) * .92; g.font = `800 ${z}px ${UI}`;
  lines.forEach((l, i) => { if (i) y += z * .98; g.fillText(l, x, y); });
  fit(g, p.a, max, (lines.length > 1 ? 34 : 44) * u, 700); y += (lines.length > 1 ? 40 : 50) * u * gap; g.fillText(p.a, x, y);
  fit(g, p.g, max, 28 * u, 600); y += (lines.length > 1 ? 32 : 37) * u * gap; g.fillText(p.g, x, y);
  // strength plate, and the pack size beside it, or under it on tall boxes
  const pk = `${p.n} ${FORMS[p.f].en}`, [num, unit] = [`${p.n}`, FORMS[p.f].en.split(',')[0]], sz = tall ? 54 : 70; fit(g, p.s, tall ? max : W * (p.pat === 0 ? .7 : .6), sz * u, 800);
  const sm = g.measureText(p.s), sh = (tall ? 66 : 80) * u, sy = tall ? H * .7 : H * .955 - sh;
  g.fillStyle = p.acc; g.beginPath(); g.roundRect(x - 6 * u, sy, sm.width + 26 * u, sh, 11 * u); g.fill();
  const lum = parseInt(p.acc.slice(1, 3), 16) * .3 + parseInt(p.acc.slice(3, 5), 16) * .59 + parseInt(p.acc.slice(5, 7), 16) * .11;
  g.fillStyle = lum > 128 ? '#141414' : '#fff'; g.textBaseline = 'middle'; g.fillText(p.s, x + 7 * u, sy + sh * .53); g.textBaseline = 'alphabetic';
  g.fillStyle = p.pat === 1 || p.pat === 2 ? '#fff' : p.ink;
  if (tall) { fit(g, pk, max, 28 * u, 700); g.fillText(pk, x, H * .955); }
  else if (p.pat === 0) { g.textAlign = 'right'; g.fillStyle = '#fff'; fit(g, num, W * .11, 40 * u, 800); g.fillText(num, W * .98, H * .84); fit(g, unit, W * .125, 24 * u, 700); g.fillText(unit, W * .985, H * .93); }
  else { g.textAlign = 'right'; fit(g, num, W * .25, 44 * u, 800); g.fillText(num, W * .96, H * .85); fit(g, unit, W * .27, 26 * u, 700); g.fillText(unit, W * .96, H * .94); }
  g.restore();
  // top strip and sides
  g.fillStyle = p.ink; g.fillRect(0, H, W, th); g.fillStyle = '#fff'; g.textAlign = 'left'; g.textBaseline = 'middle';
  fit(g, `${p.b}  ${p.s}`, W * .9, th * .56, 800); g.fillText(`${p.b}  ${p.s}`, W * .05, H + th * .54);
  g.fillStyle = p.bg; g.fillRect(0, H + th, 512, 512); g.fillStyle = p.ink; g.fillRect(0, H + th, 512, 8);
  return c;
}

export function wood(base = [96, 58, 36], seed = 'w') {
  const c = canvas(512, 512), g = c.getContext('2d'), r = seeded(seed);
  g.fillStyle = `rgb(${base})`; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 420; i++) {
    const y = r() * 512, v = (r() - .5) * 46; g.strokeStyle = `rgba(${base.map(b => Math.max(0, b + v) | 0)},${.15 + r() * .35})`; g.lineWidth = .6 + r() * 2.6;
    g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(150, y + (r() - .5) * 26, 350, y + (r() - .5) * 26, 512, y); g.stroke();
  }
  return c;
}
export function marble() {
  const c = canvas(1024, 512), g = c.getContext('2d'), r = seeded('marble');
  g.fillStyle = '#eeebe4'; g.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < 46; i++) {
    let x = r() * 1024, y = r() * 512, a = .5 + r() * .6; g.strokeStyle = `rgba(120,122,120,${.05 + r() * .2})`; g.lineWidth = .5 + r() * (r() > .85 ? 9 : 2.4); g.beginPath(); g.moveTo(x, y);
    for (let k = 0; k < 26; k++) { a += (r() - .5) * .7; x += Math.cos(a) * 24; y += Math.sin(a) * 24; g.lineTo(x, y); } g.stroke();
  }
  return c;
}
// Cairo-style cement tile, eight-point star
export function tile() {
  const c = canvas(512, 512), g = c.getContext('2d'), r = seeded('tile');
  g.fillStyle = '#e9e1cf'; g.fillRect(0, 0, 512, 512);
  const star = (x, y, R, col) => { g.fillStyle = col; for (const o of [0, Math.PI / 4]) { g.save(); g.translate(x, y); g.rotate(o); g.fillRect(-R, -R, 2 * R, 2 * R); g.restore(); } };
  star(256, 256, 118, '#17514c'); star(256, 256, 92, '#e9e1cf'); star(256, 256, 66, '#a4463a'); star(256, 256, 34, '#e3b45a');
  for (const [x, y] of [[0, 0], [512, 0], [0, 512], [512, 512]]) { star(x, y, 100, '#c99c4b'); star(x, y, 74, '#e9e1cf'); star(x, y, 48, '#17514c'); }
  g.strokeStyle = 'rgba(70,60,45,.55)'; g.lineWidth = 3; g.strokeRect(0, 0, 512, 512);
  for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${r() > .5 ? '255,255,255' : '40,30,20'},${r() * .06})`; g.fillRect(r() * 512, r() * 512, 1 + r() * 4, 1 + r() * 4); }
  return c;
}
// Turned-wood lattice (mashrabiya) with see-through gaps
export function lattice() {
  const c = canvas(256, 256), g = c.getContext('2d'); g.strokeStyle = '#fff'; g.fillStyle = '#fff'; g.lineWidth = 9;
  for (let i = 0; i <= 4; i++) { const p = i * 64; g.beginPath(); g.moveTo(p, 0); g.lineTo(p, 256); g.moveTo(0, p); g.lineTo(256, p); g.stroke(); }
  for (let i = 0; i <= 4; i++) for (let j = 0; j <= 4; j++) { g.beginPath(); g.arc(i * 64, j * 64, 17, 0, 7); g.fill(); }
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.beginPath(); g.arc(i * 64 + 32, j * 64 + 32, 9, 0, 7); g.fill(); g.lineWidth = 3; g.beginPath(); g.moveTo(i * 64, j * 64); g.lineTo(i * 64 + 64, j * 64 + 64); g.moveTo(i * 64 + 64, j * 64); g.lineTo(i * 64, j * 64 + 64); g.stroke(); }
  return c;
}
export function street() {
  const c = canvas(2048, 1024), g = c.getContext('2d'), r = seeded('cairo');
  const s = g.createLinearGradient(0, 0, 0, 760); s.addColorStop(0, '#5f86ad'); s.addColorStop(.45, '#e9b58c'); s.addColorStop(.8, '#ffd9a0'); s.addColorStop(1, '#ffe7bd'); g.fillStyle = s; g.fillRect(0, 0, 2048, 1024);
  const sun = g.createRadialGradient(1350, 600, 10, 1350, 600, 420); sun.addColorStop(0, 'rgba(255,246,214,1)'); sun.addColorStop(.12, 'rgba(255,226,160,.9)'); sun.addColorStop(1, 'rgba(255,200,130,0)'); g.fillStyle = sun; g.fillRect(0, 0, 2048, 1024);
  const layer = (col, base, hmin, hmax, win) => { let x = -40; while (x < 2080) { const w = 70 + r() * 130, h = hmin + r() * (hmax - hmin); g.fillStyle = col; g.fillRect(x, base - h, w, 1024); if (r() > .5) g.fillRect(x + w * .3, base - h - 22, 26, 24); for (let a = x + 12; a < x + w - 14; a += 24) for (let b = base - h + 16; b < base - 20; b += 34) if (r() > .35) { g.fillStyle = r() > .6 ? win : 'rgba(60,40,40,.25)'; g.fillRect(a, b, 11, 16); } x += w + (r() > .7 ? 24 : 2); } };
  layer('#d9a68b', 760, 90, 220, 'rgba(255,236,190,.55)');
  const minaret = (x, b, k, col) => { g.fillStyle = col; g.fillRect(x - 17 * k, b - 330 * k, 34 * k, 330 * k); g.fillRect(x - 27 * k, b - 235 * k, 54 * k, 12 * k); g.fillRect(x - 25 * k, b - 335 * k, 50 * k, 12 * k); g.fillRect(x - 11 * k, b - 400 * k, 22 * k, 70 * k); g.beginPath(); g.ellipse(x, b - 408 * k, 15 * k, 26 * k, 0, 0, 7); g.fill(); g.fillRect(x - 1.5 * k, b - 465 * k, 3 * k, 40 * k); g.beginPath(); g.arc(x, b - 468 * k, 6 * k, 0, 7); g.fill(); };
  const dome = (x, b, k, col) => { g.fillStyle = col; g.fillRect(x - 90 * k, b - 90 * k, 180 * k, 120 * k); g.beginPath(); g.moveTo(x - 78 * k, b - 90 * k); g.bezierCurveTo(x - 88 * k, b - 190 * k, x - 20 * k, b - 210 * k, x, b - 240 * k); g.bezierCurveTo(x + 20 * k, b - 210 * k, x + 88 * k, b - 190 * k, x + 78 * k, b - 90 * k); g.fill(); g.fillRect(x - 2 * k, b - 270 * k, 4 * k, 34 * k); };
  dome(940, 760, 1.25, '#b77c6d'); minaret(760, 770, 1.3, '#b77c6d'); minaret(1110, 770, 1.1, '#b77c6d');
  layer('#9c6759', 860, 80, 250, 'rgba(255,214,140,.9)');
  const palm = (x, b, k) => { g.strokeStyle = '#4b3a33'; g.lineWidth = 13 * k; g.beginPath(); g.moveTo(x, b); g.quadraticCurveTo(x + 14 * k, b - 150 * k, x, b - 290 * k); g.stroke(); g.strokeStyle = '#3f5540'; for (let i = 0; i < 15; i++) { const a = i / 15 * Math.PI * 2; g.lineWidth = 8 * k; g.beginPath(); g.moveTo(x, b - 290 * k); g.quadraticCurveTo(x + Math.cos(a) * 70 * k, b - 340 * k + Math.sin(a) * 40 * k, x + Math.cos(a) * 128 * k, b - 270 * k + Math.sin(a) * 60 * k); g.stroke(); } };
  palm(430, 960, 1.35); palm(1640, 960, 1.2);
  const road = g.createLinearGradient(0, 850, 0, 1024); road.addColorStop(0, '#a88570'); road.addColorStop(1, '#6d5a54'); g.fillStyle = road; g.fillRect(0, 880, 2048, 144);
  g.fillStyle = '#d8cbb6'; g.fillRect(0, 872, 2048, 12);
  for (const [x, col] of [[180, '#f4f4f0'], [1230, '#b93a32']]) { g.fillStyle = col; g.beginPath(); g.roundRect(x, 880, 260, 62, 18); g.fill(); g.beginPath(); g.roundRect(x + 45, 838, 160, 62, 24); g.fill(); g.fillStyle = '#33404a'; g.beginPath(); g.roundRect(x + 58, 848, 134, 34, 12); g.fill(); g.fillStyle = '#1e1c1c'; for (const w of [58, 204]) { g.beginPath(); g.arc(x + w, 944, 25, 0, 7); g.fill(); } }
  const o = canvas(1024, 512), h = o.getContext('2d'); h.filter = 'blur(1.6px)'; h.drawImage(c, 0, 0, 1024, 512); return o;
}
export function sign(en, ar, w = 1024, h = 160, bg = '#1b3a9c', fg = '#f6f9ff') {
  const c = canvas(w, h), g = c.getContext('2d'); g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = fg; g.textBaseline = 'middle';
  if (ar && en) { g.textAlign = 'center'; fit(g, ar, w * .92, h * .42, 700); g.fillText(ar, w / 2, h * .32); fit(g, en, w * .92, h * .28, 600); g.fillText(en, w / 2, h * .74); }
  else { g.textAlign = 'center'; fit(g, en || ar, w * .9, h * .72, 700); g.fillText(en || ar, w / 2, h * .54); }
  return c;
}
export function glow(top = '#fff1d2', bot = '#8f7a5c') { const c = canvas(16, 256), g = c.getContext('2d'), l = g.createLinearGradient(0, 0, 0, 256); l.addColorStop(0, top); l.addColorStop(.5, '#cbb48d'); l.addColorStop(1, bot); g.fillStyle = l; g.fillRect(0, 0, 16, 256); return c; }
export function blob() { const c = canvas(128, 128), g = c.getContext('2d'), l = g.createRadialGradient(64, 64, 6, 64, 64, 64); l.addColorStop(0, 'rgba(0,0,0,.62)'); l.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = l; g.fillRect(0, 0, 128, 128); return c; }

// ---------- prescriptions ----------
const HANDS = [['Patrick Hand', 'Kalam'], ['Caveat', 'Nothing You Could Do', 'Reenie Beanie'], ['Homemade Apple', 'La Belle Aurore', 'Kristi', 'Mr De Haviland', 'Herr Von Muellerhoff']];
const SIZE = { 'Patrick Hand': 62, Kalam: 56, Caveat: 74, 'Nothing You Could Do': 56, 'Reenie Beanie': 82, 'Homemade Apple': 46, 'La Belle Aurore': 68, Kristi: 78, 'Mr De Haviland': 88, 'Herr Von Muellerhoff': 82, 'Aref Ruqaa': 52, 'Mrs Saint Delafield': 90 };
export const FONTS = [...HANDS.flat(), 'Aref Ruqaa', 'Mrs Saint Delafield'];

function write(g, text, x, y, font, max, mess, ink, r, rtl) {
  let size = SIZE[font]; const m = canvas(1, 1).getContext('2d'); m.font = `${size}px "${font}"`;
  let w = m.measureText(text).width; if (w > max) { size *= max / w; w = max; }
  const pad = Math.ceil(size * 1.3), o = canvas(Math.ceil(w + pad * 2), Math.ceil(size * 3)), h = o.getContext('2d');
  h.font = `${size}px "${font}"`; h.fillStyle = ink; h.textBaseline = 'alphabetic'; if (rtl) h.direction = 'rtl'; h.textAlign = 'left';
  h.fillText(text, pad, size * 1.9); if (mess < 2) { h.globalAlpha = .55; h.fillText(text, pad + .8, size * 1.9 + .5); }
  const a = r() * 6, b = r() * 6, X = rtl ? x + max - w : x;
  g.save(); g.translate(X, y); g.rotate((r() - .6) * .012 * (mess + 1));
  for (let i = 0; i < o.width; i += 2) { const dy = Math.sin(i * .011 + a) * 1.7 * mess + Math.sin(i * .037 + b) * .8 * mess, k = 1 + Math.sin(i * .017 + b) * .03 * mess; g.globalAlpha = .84 + .16 * Math.sin(i * .05 + a); g.drawImage(o, i, 0, 2, o.height, i - pad, -size * 1.9 * k + dy, 2.4, o.height * k); }
  g.restore();
}
// Expert handwriting: long words shrink into a scribble after their first letters, letters bump and lean, and the line climbs or drops.
// Numbers, decimal points and short abbreviations keep their full shape, because a player must be able to read them and never guess.
const THIN = { 'Mr De Haviland': 1.5, 'Herr Von Muellerhoff': 1.5, 'La Belle Aurore': .5, Kristi: .3 };
function scrawl(g, text, x, y, font, max, ink, r, bad) {
  const m = canvas(1, 1).getContext('2d'); let size = SIZE[font] * (.95 + r() * .12), at = 0; m.font = `${size}px "${font}"`;
  const glyphs = [];
  for (const word of text.match(/\S+\s*/g)) {
    const core = word.trim(), long = /^[A-Za-z]{5,}$/.test(core), end = core.length - 1, tilt = (r() - .5) * .05; let used = 0;
    for (let i = 0; i <= end; i++) {
      const to = m.measureText(word.slice(0, i + 1)).width, w = to - used, fade = long ? Math.max(0, i - 1) / (end - 1) : 0, letter = /[a-z]/i.test(core[i]);
      if (core[i] === '/') { glyphs.push({ slash: size * .4, x: at }); at += size * .46; used = to; continue; }
      glyphs.push({ c: core[i], x: at, sx: 1 - fade * bad * .4, sy: (1 - fade * bad) * (letter && i ? .92 + r() * .16 : 1), dy: letter ? (r() - .5) * size * .1 : 0, a: tilt + (letter ? (r() - .5) * .2 : 0) + fade * .1, dot: core[i] === '.' && /\d/.test(core[i + 1] || '') });
      at += w * (1 - fade * bad * .5) * (letter && i ? .95 : 1); used = to;
    }
    if (long && r() > .3) { const tail = 16 + r() * 34; glyphs.push({ tail, x: at }); at += tail * .7; }
    at += Math.max(size * .26, m.measureText(' ').width * (.75 + r() * .3));
  }
  const k = Math.min(1, max / at), climb = (r() - .6) * .075, a = r() * 6;
  g.save(); g.translate(x, y); g.rotate(climb); g.scale(k, k); g.fillStyle = g.strokeStyle = ink; g.lineCap = g.lineJoin = 'round'; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.font = `${size}px "${font}"`;
  for (const q of glyphs) {
    const wave = Math.sin(q.x * .012 + a) * 4; g.globalAlpha = .86 + .14 * Math.sin(q.x * .05 + a);
    if (q.tail) { g.lineWidth = 2.2; g.beginPath(); g.moveTo(q.x - 5, wave - 3); g.quadraticCurveTo(q.x + q.tail * .4, wave + 5, q.x + q.tail, wave - 5); g.stroke(); continue; }
    if (q.slash) { g.lineWidth = Math.max(2.4, size * .035); g.beginPath(); g.moveTo(q.x, wave + size * .12); g.lineTo(q.x + q.slash, wave - size * .62); g.stroke(); continue; }
    if (q.dot) { g.beginPath(); g.arc(q.x + m.measureText('.').width / 2, wave - size * .03, size * .055, 0, 7); g.fill(); continue; }
    g.save(); g.translate(q.x, wave + q.dy); g.rotate(q.a); g.scale(q.sx, q.sy); g.fillText(q.c, 0, 0); if (THIN[font]) { g.lineWidth = THIN[font]; g.strokeText(q.c, 0, 0); }
    g.restore();
  }
  g.restore();
}
export function drawRx(cs, scale = 1) {
  const W = 1000, H = 880, c = canvas(W * scale, H * scale), g = c.getContext('2d'), r = seeded(cs.id + 'x'); g.scale(scale, scale);
  const tint = ['#17514c', '#7a2742', '#274b7a', '#6b4a1f'][Math.floor(r() * 4)];
  g.fillStyle = '#fbf8ef'; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(120,100,70,${r() * .05})`; g.fillRect(r() * W, r() * H, 2 + r() * 5, 1); }
  g.strokeStyle = tint; g.lineWidth = 3; g.strokeRect(22, 22, W - 44, H - 44);
  g.fillStyle = tint; g.font = `700 32px ${UI}`; g.textAlign = 'left'; g.fillText(cs.dx[0] + ' clinic'.repeat(!/clinic/i.test(cs.dx[0])), 52, 80);
  g.textAlign = 'right'; g.fillText((/عيادة/.test(cs.dx[1]) ? '' : 'عيادة ') + cs.dx[1], W - 52, 80);
  g.font = `400 21px ${UI}`; g.fillStyle = '#6a6459'; g.textAlign = 'left'; g.fillText('Training sample, not a real prescription', 52, 116); g.textAlign = 'right'; g.fillText('نموذج تدريبي وليس روشتة حقيقية', W - 52, 116);
  g.fillStyle = tint; g.fillRect(52, 136, W - 104, 3);
  const ink = ['#1b2f7a', '#1a1a22', '#21408f'][Math.floor(r() * 3)], hands = HANDS[cs.lv], font = hands[Math.floor(r() * hands.length)], mess = [.5, 1.3, 1.7][cs.lv];
  g.font = `400 22px ${UI}`; g.fillStyle = '#6a6459'; g.textAlign = 'left'; g.fillText('Name', 52, 186); g.fillText('Age', 690, 186);
  write(g, cs.name[0], 140, 188, 'Patrick Hand', 500, .4, ink, r); write(g, cs.ag ? cs.ag[0] : `${cs.age}`, 752, 188, 'Patrick Hand', 160, .4, ink, r);
  g.fillStyle = tint; g.font = 'italic 700 92px Georgia, "Times New Roman", serif'; g.fillText('R', 52, 304); g.lineWidth = 7; g.strokeStyle = tint; g.beginPath(); g.moveTo(88, 262); g.lineTo(136, 322); g.moveTo(134, 270); g.lineTo(92, 322); g.stroke();
  if (cs.hx) { g.font = `400 22px ${UI}`; g.fillStyle = '#6a6459'; g.fillText('Notes', 190, 236); g.save(); g.translate(262, 238); g.scale(.72, .72); write(g, cs.hx, 0, 0, 'Patrick Hand', 900, .4, ink, r); g.restore(); }
  let y = cs.hx ? 322 : 312; const gap = cs.it.length > 1 ? 232 : 250;
  cs.it.forEach((it, i) => {
    if (cs.lv === 2) { scrawl(g, it.h, 180, y + 8, font, 720, ink, r, .66); scrawl(g, it.s, 215, y + 106, font, 715, ink, r, .5); y += gap; return; }
    write(g, it.h, 180, y, font, 720, mess, ink, r);
    if (it.arw) write(g, it.s, 200, y + 98, 'Aref Ruqaa', 720, mess * .7, ink, r, true); else write(g, it.s, 220, y + 96, font, 710, mess, ink, r);
    y += gap;
  });
  write(g, ['K. Demo', 'S. Sample', 'M. Tadrib'][Math.floor(r() * 3)], 640, 826, 'Mrs Saint Delafield', 260, 1.2, ink, r);
  g.save(); g.translate(330, 790); g.rotate(-.16); g.globalAlpha = .4; g.strokeStyle = g.fillStyle = '#38489a'; g.lineWidth = 3; g.strokeRect(-150, -30, 300, 60); g.font = `600 24px ${UI}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('TRAINING  تدريب', 0, 2); g.restore();
  for (let i = 0; i < 260; i++) { g.strokeStyle = `rgba(${r() > .5 ? '255,255,255' : '110,90,60'},${.03 + r() * .06})`; g.lineWidth = .7; const x = r() * W, y0 = r() * H, q = r() * 6.3; g.beginPath(); g.moveTo(x, y0); g.quadraticCurveTo(x + Math.cos(q) * 12, y0 + Math.sin(q) * 12, x + Math.cos(q + .6) * 26, y0 + Math.sin(q + .6) * 26); g.stroke(); }
  const fold = (x0, y0, x1, y1) => { const s = 14, k = g.createLinearGradient(x0 - (x1 === x0 ? s : 0), y0 - (y1 === y0 ? s : 0), x0 + (x1 === x0 ? s : 0), y0 + (y1 === y0 ? s : 0)); k.addColorStop(0, 'rgba(90,70,45,0)'); k.addColorStop(.46, 'rgba(90,70,45,.16)'); k.addColorStop(.5, 'rgba(255,255,255,.7)'); k.addColorStop(.56, 'rgba(255,255,255,.12)'); k.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = k; x1 === x0 ? g.fillRect(x0 - s, 0, 2 * s, H) : g.fillRect(0, y0 - s, W, 2 * s); };
  fold(W * .5, 0, W * .5, H); fold(0, H * .5, W, H * .5);
  const v = g.createLinearGradient(0, 0, W, H); v.addColorStop(0, 'rgba(255,255,255,.25)'); v.addColorStop(.5, 'rgba(255,255,255,0)'); v.addColorStop(.52, 'rgba(90,70,40,.06)'); v.addColorStop(1, 'rgba(90,70,40,.1)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  return c;
}

// Play money for training: plain colours and numbers, on purpose not like real banknotes
export function drawNote(v, color) {
  const coin = v === 1, c = canvas(coin ? 128 : 320, coin ? 128 : 150), g = c.getContext('2d'), w = c.width, h = c.height;
  g.fillStyle = color; if (coin) { g.beginPath(); g.arc(64, 64, 62, 0, 7); g.fill(); } else { g.fillRect(0, 0, w, h); g.strokeStyle = '#ffffff55'; g.lineWidth = 3; for (let i = -2; i < 9; i++) { g.beginPath(); g.moveTo(i * 44, h); g.lineTo(i * 44 + 66, 0); g.stroke(); } g.strokeStyle = '#fff'; g.lineWidth = 5; g.strokeRect(9, 9, w - 18, h - 18); }
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '800 78px Alexandria, sans-serif'; g.fillText(v, w / 2, h / 2 + 5); return c;
}

// Fine plaster grain for walls
export function plaster() { const c = canvas(256, 256), g = c.getContext('2d'), d = g.createImageData(256, 256), r = seeded('plaster'); for (let i = 0; i < 65536; i++) { const v = 128 + (r() - .5) * 70; d.data[i * 4] = d.data[i * 4 + 1] = d.data[i * 4 + 2] = v; d.data[i * 4 + 3] = 255; } g.putImageData(d, 0, 0); g.globalAlpha = .5; g.drawImage(c, 0, 0, 64, 64, 0, 0, 256, 256); return c; }
