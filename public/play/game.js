import { PRODUCTS, KEEP, same, equals, BAYS, CASES, OTC, QS, CASH, GUIDE, TX, byId, FORMS, strAr, sigText, sigOptions, unitsNeeded, packsNeeded } from './data.js';
import { drawRx, FONTS, seeded } from './textures.js';
import { SAFEQ, safeQs, WHY } from './checks.js';
import { saleValue } from './sales.js';
import { NAME_MAX, tidyName, nameOk } from './names.js';
import { ONLINE, SITE, ticket, board, postShift, leaveBoard } from './board.js';

const $ = s => document.querySelector(s), sheet = $('#sheet'), bar = $('#bar'), say = $('#say'), dlg = $('#dlg'), KEY = 'egpharm1';
let store = {}; try { store = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch { } };
const asked = new URLSearchParams(location.search).get('lang'); if (asked === 'ar' || asked === 'en') store.lang = asked;
let lang = store.lang || (/^ar/.test(navigator.language) ? 'ar' : 'en'), world = null, ready = 0, failed = false, scene = 'menu', G = null, held = null, rxCanvas = null;
const L = () => lang === 'ar' ? 1 : 0, t = k => TX[k][L()], pick = a => a[L()];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const ltr = s => `<bdi>${esc(s)}</bdi>`, str = s => lang === 'ar' ? strAr(s) : s, brand = p => lang === 'ar' ? p.a : p.b;
const brandOf = n => { const p = Object.values(byId).find(q => q.b === n); return lang === 'ar' ? `${n} (${p.a})` : n; };
const pname = p => `${ltr(p.b)} ${ltr(str(p.s))}`, packN = p => p.f === 'inh' ? `${p.n} ${FORMS.inh[lang]}` : `${p.n} ${FORMS[p.f][lang]}`;
const I = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const IC = { ok: I('<path d="M4 12.5l5 5L20 6.500"/>'), no: I('<path d="M6 6l12 12M18 6L6 18"/>'), left: I('<path d="M15 5l-7 7 7 7"/>'), right: I('<path d="M9 5l7 7-7 7"/>'), snd: I('<path d="M4 9.500v5h4l5 4v-13l-5 4zM17 9a4 4 0 010 6"/>'), mute: I('<path d="M4 9.500v5h4l5 4v-13l-5 4zM17 9.500l5 5M22 9.500l-5 5"/>'), book: I('<path d="M12 6c-2-1.500-5-2-8-1.700v13.500c3-.3 6 .2 8 1.700 2-1.500 5-2 8-1.700V4.300C17 4 14 4.500 12 6zM12 6v13.500"/>'), exit: I('<path d="M4 11.500L12 5l8 6.500M6.500 10v9h11v-9"/>') };

// Sound: short synthesised notes, started by a tap
let ac; const note = (f, at = 0, d = .16, v = .07, type = 'sine') => { if (store.mute || !ac) return; const o = ac.createOscillator(), g = ac.createGain(), s = ac.currentTime + at; o.type = type; o.frequency.value = f; g.gain.setValueAtTime(v, s); g.gain.exponentialRampToValueAtTime(.0001, s + d); o.connect(g).connect(ac.destination); o.start(s); o.stop(s + d); };
const sfx = { tap: () => note(520, 0, .07, .04), door: () => { note(1318, 0, .6); note(1047, .16, .8); }, good: () => { note(659, 0); note(880, .11, .3); }, bad: () => { note(220, 0, .22, .09, 'triangle'); note(185, .13, .3, .09, 'triangle'); }, box: () => note(150, 0, .12, .16, 'triangle'), ring: () => { for (const a of [0, .1, .5, .6]) note(880, a, .09, .05, 'square'); } };
addEventListener('pointerdown', () => { try { ac ||= new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); } catch { } }, true);

const talk = (s, ms = 4200) => { say.textContent = s; say.classList.add('on'); clearTimeout(talk.t); talk.t = setTimeout(() => say.classList.remove('on'), ms); };
// Patients use the player's name. Arabic also changes "doctor" and the verbs, so the player picks the form; until then the lines avoid both
const nm = () => `\u2068${store.name}\u2069`, drName = () => `${t('dr')} ${nm()}`;
const line = k => { const [plain, named] = TX.say[k], a = L(); if (!store.name || (a && !store.dr)) return plain[a]; return named[a].replace('{n}', nm()).replace(/\{([^|}]*)\|([^}]*)\}/g, (_, m, f) => store.dr === 'f' ? f : m); };
const hush = () => say.classList.remove('on');
const ALL = [...CASES, ...OTC], money = v => `<bdi>${v}</bdi> ${t('egp')}`;
const cs = () => { const c = ALL.find(c => c.id === G.ids[G.i]); return G.inf?.names[G.i] ? { ...c, name: G.inf.names[G.i] } : c; };
// Who walks in: a parent brings a child of 3 or older, but describes a baby at home
const kindOf = c => c.who === 'man' && c.age > 47 ? 'older' : c.who === 'woman' && c.age < 42 ? 'lady' : c.who !== 'mother' ? c.who : c.age < 3 ? 'baby' : c.kid || 'girl';
const isOut = id => G.inf ? G.inf.outs.includes(id) : G.out?.[G.ids[G.i]] === id;
const shuffle = (a, r = Math.random) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

const touring = () => scene.startsWith('tour');
function show(html, cls = '') {
  document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'; document.title = t('title');
  sheet.className = cls; sheet.innerHTML = html; sheet.scrollTop = 0; document.body.className = cls === 'read' ? 'rd' : cls === 'card' ? 'fl' : '';
  bar.innerHTML = `<span${scene === 'menu' ? ' class="tag"' : ''}>${scene === 'menu' ? `<img src="brand/mark.svg" alt=""><bdi>${lang === 'ar' ? 'لعبة صيدلة' : 'Pharmacy game'}</bdi>` : touring() ? t('tourBar') : G.inf ? (scene === 'end' ? t('inf') : scene === 'quiet' || scene === 'task' ? t('quiet') : G.inf.rush ? t('rush') : `${t('served')} <bdi>${G.res.filter(Boolean).length}</bdi>`) : scene === 'end' ? pick(TX.levels[G.lv]) : `${t('patient')} ${G.i + 1} ${t('of')} ${G.ids.length}`}</span>`
    + `<button data-a="guide" aria-label="${t('guide')}">${IC.book}</button><button data-a="mute" aria-label="${t('sound')}" aria-pressed="${!store.mute}">${store.mute ? IC.mute : IC.snd}</button>`
    + (scene !== 'hold' ? `<button data-a="lang" lang="${lang === 'ar' ? 'en' : 'ar'}">${lang === 'ar' ? 'EN' : 'عربي'}</button>` : '')
    + (scene !== 'menu' ? `<button data-a="home" aria-label="${t(touring() ? 'tourEnd' : 'home')}">${IC.exit}</button>` : '');
  insets();
}
function insets() {
  if (!world) return; const b = sheet.getBoundingClientRect();
  if (sheet.className === 'card' && b.width < innerWidth * .8) return world.inset(0, 0);
  if (b.width < innerWidth * .8) world.inset(0, b.width); else world.inset(sheet.className === 'read' ? innerHeight * .4 : b.height - 18, 0);
}
addEventListener('resize', () => requestAnimationFrame(insets));

// Shift total: everything sold. Only the right medicine in the right quantity, given safely, counts for the leaderboard
const sold = () => G.res.reduce((a, r) => a + (r?.pay?.total || 0), 0), counted = () => G.res.reduce((a, r) => a + (r?.sale?.v || 0), 0);
const soFar = () => `<div class="bill"><div><span>${t('soFar')}</span><b>${money(sold())}</b></div></div>`;
const sale = (id, safe, lines) => { const v = safe && lines.length ? saleValue(id, lines) : null; return v ? { id, lines, v } : null; };
const lvKey = () => G.inf ? 'inf' : String(G.lv), lvName = k => k === 'inf' ? t('inf') : pick(TX.levels[k]);
function totals() {
  const all = sold(), good = counted(), P = G.post, off = !ONLINE ? `${t('onlySite')} <a href="${SITE}" target="_blank" rel="noopener"><bdi>${SITE.slice(8, -1)}</bdi></a>` : !G.tk ? t('noNet') : '';
  return `<div class="bill tot"><div><span>${t('shiftT')}</span><b>${money(all)}</b></div>${good < all ? `<div><span>${t('notC')}</span><b>${money(all - good)}</b></div><div><span>${t('forB')}</span><b>${money(good)}</b></div>` : ''}</div>
    ${P?.ok ? `<div class="note ok" role="status"><b>${t('posted')}</b>${P.rank ? `${t('place')} <bdi>${P.rank}</bdi>, ${esc(lvName(lvKey()))}`.replace(',', lang === 'ar' ? '،' : ',') : t('low')}</div><button class="alt" data-a="board" data-v="${lvKey()}">${t('topPl')}</button>`
      : !good ? `<p class="note">${t('noCount')}</p>` : off ? `<p class="note">${off}</p>`
        : `<div class="post"><p>${store.name ? `${t('seen')} <b>${esc(drName())}</b>` : t('needN')}</p>${P?.err ? `<div class="note no" role="alert">${t(P.err)}</div>` : ''}<div class="row"><button class="alt" data-a="name">${t(store.name ? 'chName' : 'addName')}</button>${store.name ? `<button class="main" data-a="post" ${P?.wait ? 'disabled' : ''}>${t(P?.wait ? 'posting' : 'post')}</button>` : ''}</div></div>`}`;
}

const views = {
  menu() {
    const best = store.best || {};
    show(`<h1 class="logo"><img src="brand/logo-${lang}.svg" class="${lang}" alt="${t('title')}"></h1><p>${t('intro')}</p>${failed ? `<p class="note no">${t('noGl')}</p>` : world ? '' : `<div><small id="ld">${t('loading')}</small><div class="load"><i style="width:${ready * 100}%"></i></div></div>`}
    <div class="lv">${TX.levels.map((l, i) => `<button data-a="start" data-v="${i}" ${world ? '' : 'disabled'}><b>${pick(l)}</b><i>${pick(TX.levelNotes[i])}</i><em>${best[i] != null ? `${best[i]}%` : t('ready')}</em></button>`).join('')}<button data-a="start" data-v="inf" ${world ? '' : 'disabled'}><b>${t('inf')}</b><i>${t('infNote')}</i><em>${best.inf ? `<bdi>${best.inf}</bdi>` : t('ready')}</em></button><button data-a="tour" class="tour" ${world ? '' : 'disabled'}><b>${t('tour')}</b><i>${t('tourNote')}</i><em>${t('tourGo')}</em></button></div><div class="row me"><button class="alt" data-a="name"><small>${t('youAre')}</small><b>${store.name ? esc(drName()) : t('addName')}</b></button><button class="alt" data-a="board"><small>${t('allPl')}</small><b>${t('topPl')}</b></button></div><button class="lawbar" data-a="law"><b>${t('law')}</b><span>${t('own')}. <u>${t('lawMore')}</u></span></button><nav class="site"><a href="${t('site')}#new" target="_blank" rel="noopener">${t('news')}</a><a href="${t('site')}#feedback" target="_blank" rel="noopener">${t('tell')}</a></nav><small class="dev">${t('dev')} <a href="https://drkhedr.com" target="_blank" rel="noopener"><bdi>drkhedr.com</bdi></a></small><claude-share></claude-share>`);
  },
  // Pharmacy tour: no patients, no score
  tour() { show(`<div><h2>${t('tourT')}</h2><small>${t('tourDo')}</small></div><div class="row"><button class="alt" data-a="find">${t('findMed')}</button><button class="main" data-a="tourBay" data-v="0">${t('toShelf')}</button></div>`, 'mini'); },
  tourShelf() {
    const b = world.bay;
    show(`${shelfNav()}<small>${t('tourTap')} <bdi>${onBayOf(b).length}</bdi> ${t('medsHere')}</small><div class="row"><button class="alt" data-a="tourLook">${t('lookRound')}</button><button class="alt" data-a="find">${t('findMed')}</button></div>`, 'mini');
  },
  tourDrug() {
    const p = byId[tourId], list = onBayOf(p.bay), sib = PRODUCTS.filter(q => q.id !== p.id && q.g === p.g && !same(p, q)), eq = equals(p.id), row = (k, v) => `<div><dt>${t(k)}</dt><dd>${v}</dd></div>`, link = q => `<button data-a="see" data-v="${q.id}">${pname(q)}</button>`;
    show(`<div class="nav keep"><button data-a="seeNext" data-v="-1" aria-label="${t('prevMed')}">${IC.left}</button><div class="who"><h2>${pname(p)}</h2><small><bdi lang="ar">${esc(p.a)}</bdi></small></div><button data-a="seeNext" data-v="1" aria-label="${t('nextMed')}">${IC.right}</button></div>
      <dl class="facts">${row('active', `${esc(lang === 'ar' ? p.ga : p.g)}${lang === 'ar' ? `<br>${ltr(p.g)}` : ''}`)}${row('packF', packN(p))}${row('shelf', esc(BAYS[p.bay][lang]))}${row('price', money(p.egp))}</dl>
      ${eq.length ? `<div class="links"><small>${t('eqs')}</small>${eq.map(link).join('')}</div>` : ''}${sib.length ? `<div class="links"><small>${t('others')}</small>${sib.map(link).join('')}</div>` : ''}${eq.length && KEEP[p.id] ? `<p class="note">${esc(pick(KEEP[p.id]))}</p>` : ''}
      <button class="main" data-a="tourBack">${t('backShelf')}</button><small>${t('priceNote')} <bdi>${list.indexOf(p) + 1}/${list.length}</bdi></small>`, 'mini drug');
  },
  meet() {
    const c = cs(), o = !!c.say; show(`<div class="head"><div><h2>${esc(pick(c.name))}</h2><small>${o ? t('noRx') : `${c.ag ? pick(c.ag) : `${c.age} ${t('yrs')}`}، ${esc(pick(c.dx))}`}</small></div></div><button class="main" data-a="${o ? 'ask' : 'read'}">${t(o ? 'askBtn' : 'take')}</button>`.replace('،', lang === 'ar' ? '،' : ','), 'card');
  },
  read() {
    const c = cs(), s = G.s, it = c.it[s.k], r = s.read[s.k], step = r.name == null ? 0 : r.str == null ? 1 : r.sig == null ? 2 : 3, done = step === 3, o = s.opts[s.k];
    const cls = (v, ok) => G.lv === 0 && v != null ? (v === ok ? 'ok' : 'no') : '';
    const crumbs = [r.name != null && `<button data-a="undo" data-v="0" class="${cls(r.sc[0], 'x' + byId[it.p].b)}">${ltr(brandOf(r.name.slice(1)))}</button>`, r.str != null && `<button data-a="undo" data-v="1" class="${cls(r.sc[1], byId[it.p].s)}">${ltr(str(r.str))}</button>`, r.sig != null && `<button data-a="undo" data-v="2" class="${cls(r.sc[2], o.true)}">${esc(sigText(o.sig[r.sig], lang))}</button>`].filter(Boolean).join('');
    const q = ['qName', 'qStr', 'qSig'][step];
    const list = step === 0 ? o.name.map(n => `<button data-a="ans" data-v="x${n}">${ltr(brandOf(n))}</button>`) : step === 1 ? [...o.str.map(n => `<button data-a="ans" data-v="${n}">${ltr(str(n))}</button>`)] : step === 2 ? o.sig.map((n, i) => `<button data-a="ans" data-v="${i}">${esc(sigText(n, lang))}</button>`) : [];
    const last = s.k === c.it.length - 1;
    show(`<div class="paper" tabindex="0" role="button" data-a="zoom" aria-label="${t('zoom')}"></div>
      <div style="display:grid;gap:10px"><div class="head"><h2>${c.it.length > 1 ? `${t('med')} ${s.k + 1}/${c.it.length}. ` : ''}${done ? '' : t(q)}</h2></div>${crumbs ? `<div class="crumbs">${crumbs}</div>` : ''}${s.msg ? `<div class="note ${s.msg[0]}">${s.msg[1]}</div>` : ''}
      ${done ? `<button class="main" data-a="${!last ? 'nextItem' : s.chk ? 'safe' : 'shelf'}">${t(!last ? 'next' : s.chk ? 'toSafe' : 'toShelf')}</button>` : `<div class="opts ${step === 2 ? 'one' : ''}">${list.join('')}${G.lv === 2 ? `<button class="call" data-a="call">${t('callRead')}</button>` : ''}</div>`}${step === 0 ? `<small>${t('zoom')}</small>` : ''}</div>`, 'read');
    sheet.querySelector('.paper').append(rxCanvas);
  },
  safe() {
    const c = cs(), s = G.s, k = s.chk, qs = safeQs(c), left = qs.filter(i => !k.asked.includes(i)), name = i => `${ltr(brandOf(s.read[i].name.slice(1)))} ${ltr(str(s.read[i].str))}`;
    const doc = k.msg ? `<div class="note ${k.done ? 'ok' : ''}" role="status"><b>${t('drSays')}</b>${k.msg()}</div>` : '', rx = `<button class="alt" data-a="rx">${t('viewRx')}</button>`;
    if (k.step) return show(`<div><h2>${t(k.step === 1 ? 'whichMed' : 'whyMed')}</h2>${k.step === 2 ? `<small>${name(k.med)}</small>` : ''}</div><div class="opts one">${k.step === 1 ? c.it.map((_, i) => `<button data-a="sMed" data-v="${i}">${name(i)}</button>`).join('') : Object.entries(WHY).map(([v, l]) => `<button data-a="sWhy" data-v="${v}">${esc(pick(l))}</button>`).join('')}</div><div class="row"><button class="alt" data-a="sBack">${t('cancel')}</button>${rx}</div>`);
    if (k.done) return show(`${doc}${k.fixed ? orderNote() : ''}<div class="row">${rx}<button class="main" data-a="shelf">${t('toShelf')}</button></div>`);
    show(`<div class="head"><div><h2>${t('safeT')}</h2><small>${t('safeN')}</small></div></div>${doc}${k.asked.length ? `<div class="chat said">${k.asked.map(i => `<div><small>${esc(pick(SAFEQ[i]))}</small><b>${esc(pick(c.sa[i]))}</b></div>`).join('')}</div>` : ''}
      ${left.length ? `<div class="opts one">${left.map(i => `<button data-a="sq" data-v="${i}">${esc(pick(SAFEQ[i]))}</button>`).join('')}</div>` : ''}<div class="two"><button class="alt" data-a="sCall">${t('callChange')}</button><button class="main" data-a="asIs">${t('asWritten')}</button></div><div class="row">${rx}</div>`);
  },
  ask() {
    const c = cs(), s = G.s, left = 4 - s.asked.length, said = s.asked.map(i => `<div><small>${esc(pick(QS[i]))}</small><b>${esc(pick(c.a[i]))}</b></div>`).join('');
    show(`<div class="chat"><div><small>${esc(pick(c.name))}</small><b>${esc(pick(c.say))}</b></div>${said}</div>
      ${s.decide || !left ? `<h2>${t('decide')}</h2><div class="opts one"><button data-a="reco">${t('recommend')}</button><button data-a="refer" data-v="gp">${t('gp')}</button><button data-a="refer" data-v="er">${t('er')}</button></div>`
        : `<div><h2>${t('askTitle')}</h2><small><bdi>${left}</bdi> ${t('askLeft')}</small></div><div class="opts one">${QS.map((q, i) => s.asked.includes(i) ? '' : `<button data-a="q1" data-v="${i}">${esc(pick(q))}</button>`).join('')}</div>${s.asked.length ? `<button class="main" data-a="decide">${t('decide')}</button>` : ''}`}`);
  },
  advise() {
    const c = cs(), s = G.s;
    show(`<div><small>${pname(byId[s.given[0].id])}</small><h2>${t('advise')}</h2></div><div class="opts one">${s.order.map(i => `<button data-a="adv" data-v="${i}">${esc(pick(c.adv[i]))}</button>`).join('')}</div>`);
  },
  pay() {
    const p = G.s.pay, chip = (v, a, x = '') => `<button class="cash ${v === 1 ? 'coin' : ''}" data-a="${a}" data-v="${v}" style="background:${CASH.find(c => c[0] === v)[1]}" ${x}><bdi>${v}</bdi></button>`, sum = p.hand.reduce((a, b) => a + b, 0), msg = p.msg ? `<div class="note no" role="alert">${p.msg()}</div>` : '';
    if (p.step === 0) show(`<div><h2>${t('payT')}</h2><small>${t('receipt')}</small></div><div class="bill">${p.lines.map(l => `<div><span>${pname(byId[l.id])}</span><b><bdi>${l.q} × ${byId[l.id].egp}</bdi></b></div>`).join('')}</div>${msg}
      <output class="amt"><bdi>${p.typed || '0'}</bdi> <small>${t('egp')}</small></output><div class="keys">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(k => `<button data-a="key" data-v="${k}">${k}</button>`).join('')}<button data-a="key" data-v="c">${t('clear')}</button><button data-a="key" data-v="0">0</button><button data-a="key" data-v="b" aria-label="${t('back')}">⌫</button></div>
      <button class="main" data-a="total" ${p.typed ? '' : 'disabled'}>${t('enter')}</button>`);
    else show(`<div class="bill"><div><span>${t('pTot')}</span><b>${money(p.total)}</b></div><div><span>${t('paid')}</span><b>${money(p.cash)}</b></div></div><h2>${t('payC')}</h2>${msg}
      <div class="hand"><div><span>${t('hand2')}</span><b>${money(sum)}</b></div><p>${p.hand.length ? p.hand.map((v, i) => chip(v, 'untill', `data-i="${i}"`)).join('') : `<small>${t('emptyH')}</small>`}</p></div>
      <div class="till">${CASH.map(([v]) => chip(v, 'till')).join('')}</div><button class="main" data-a="give" ${sum ? '' : 'disabled'}>${t('giveC')}</button>`);
  },
  pick() {
    const c = cs(), s = G.s, b = world.bay; hush();
    show(`${c.say ? `<div class="row"><small style="flex:1">${esc(pick(c.say))}</small><button class="alt" data-a="toAsk">${t('backAsk')}</button></div>` : `<div class="tabs">${s.it.map((it, i) => { const r = it.was ? { name: 'x' + byId[it.p].b, str: byId[it.p].s } : s.read[i], g = s.given[i]; return `<button data-a="tab" data-v="${i}" class="${i === s.k ? 'on' : ''} ${g ? 'done' : ''}"><b>${ltr(brandOf(r.name.slice(1)).split(' (')[0])} ${ltr(str(r.str))}</b>${esc(sigText(it.was ? it.sig : s.opts[i].sig[r.sig], lang))}</button>`; }).join('')}</div>`}
      <div class="nav keep"><button data-a="bay" data-v="-1" aria-label="${t('prev')}" ${b === 0 ? 'disabled style="opacity:.35"' : ''}>${IC.left}</button><button class="bay" data-a="bays" dir="auto">${pick([BAYS[b].en, BAYS[b].ar])}</button><button data-a="bay" data-v="1" aria-label="${t('nextS')}" ${b === BAYS.length - 1 ? 'disabled style="opacity:.35"' : ''}>${IC.right}</button></div>
      ${c.say ? '' : `<div class="row"><button class="alt" data-a="rx">${t('viewRx')}</button><small>${t('swipe')}</small></div>`}`, 'mini');
  },
  out() {
    const s = G.s, p = byId[s.out], call = s.outCall, keep = KEEP[p.id];
    show(`<div><h2>${pname(p)} ${t('oosT')}</h2>${G.lv < 2 ? `<small>${t('active')}: ${esc(lang === 'ar' ? p.ga : p.g)}</small>` : ''}</div>
      <p class="note">${call ? `<b>${t('drSays')}</b>${t(keep ? 'drKeep' : 'drSwap')}` : t('oosDo')}</p><div class="row">${call || cs().say ? '' : `<button class="alt" data-a="callOos">${t('callOos')}</button>`}<button class="main" data-a="${call && keep ? 'aside' : 'put'}">${t(call && keep ? 'setAside' : 'viewShelf')}</button></div>`, 'mini');
  },
  hold() {
    const p = byId[held.id];
    show(`<div><h2>${pname(p)}</h2><small>${esc(lang === 'ar' ? p.ga : p.g)}. ${packN(p)}. ${t('turn')}.</small></div>
      <div class="row"><b style="flex:1">${t('price')}: ${money(p.egp)}</b></div>${cs().say ? '' : `<div class="qty"><b>${t('packs')}</b><div><button data-a="q" data-v="-1" aria-label="-">&minus;</button><output>${held.q}</output><button data-a="q" data-v="1" aria-label="+">+</button></div></div>`}
      <div class="row"><button class="alt" data-a="put">${t('put')}</button><button class="main" data-a="add">${t('add')}</button></div>`, 'mini');
  },
  check() {
    const s = G.s;
    show(`<div><h2>${t('check')}</h2><small>${t('checkNote')}</small></div>${s.given.map((g, i) => `<div class="item"><div><b>${pname(byId[g.id || g.aside])}</b><br><small>${g.id ? `${g.q} × ${packN(byId[g.id])}` : t('aside')}</small></div><button class="alt" data-a="change" data-v="${i}">${t('change')}</button></div>`).join('')}
      <div class="row"><button class="alt" data-a="rx">${t('viewRx')}</button><button class="main" data-a="hand">${t(s.given.some(g => g.id) ? 'toPay' : 'finish2')}</button></div>`);
  },
  result() {
    const c = cs(), res = G.res[G.i], pts = res.pts, K = res.chk, row = (ok, k, good, bad) => `<div class="${ok ? 'g' : 'r'}">${ok ? IC.ok : IC.no}<span>${t(k)}: ${ok ? `<strong>${good}</strong>` : `<strong>${bad}</strong>${good ? `${lang === 'ar' ? '،' : ','} ${t('should')} <strong>${good}</strong>` : ''}`}</span></div>`;
    const P = res.pay, paid = P ? `<div class="sc"><h2>${t('payB')}</h2>${row(P.ok[0], 'pTot', money(P.total), money(P.first))}${row(P.ok[1], 'pChg', money(P.cash - P.total), money(P.gave))}<small>${t('priceNote')}</small></div>` : '';
    if (c.say) { const miss = c.must.filter(i => !res.asked.includes(i)), dec = d => t(d === 'otc' ? 'recommend' : d), g = res.g && byId[res.g], why = g && !res.ok[2] && c.no?.[g.id];
      return show(`<div class="head"><h2>${t(res.safe ? pts === 100 ? 'perfect' : 'ok' : 'badOtc')}</h2><span class="pts"><bdi>${pts}%</bdi></span></div><div class="sc">${miss.length ? `<div class="r">${IC.no}<span>${t('missed')}: <strong>${miss.map(i => esc(pick(QS[i]))).join(' ')}</strong></span></div>` : row(true, 'oAsk', t('allAsked'))}${row(res.ok[1], 'oDec', dec(res.ok[1] ? res.dec : c.refer || 'otc'), dec(res.dec))}${g ? row(res.ok[2], 'oProd', res.ok[2] ? pname(g) : c.ok ? c.ok.map(i => pname(byId[i])).join(lang === 'ar' ? ' أو ' : ' or ') : '', pname(g)) : ''}${res.adv != null ? row(res.ok[3], 'oAdv', esc(pick(c.adv[0])), esc(pick(c.adv[res.adv]))) : ''}</div>
        ${g && !res.ok[2] ? `<p class="note no">${esc(why ? pick(why) : t('unsuit'))}</p>` : ''}<p class="note">${esc(pick(c.t))}</p>${paid}${soFar()}<button class="main" data-a="next">${t(G.inf ? 'next' : G.i + 1 < G.ids.length ? 'nextP' : 'finish')}</button>`); }
    show(`<div class="head"><h2>${t(res.safe ? pts === 100 ? 'perfect' : 'ok' : 'bad')}</h2><span class="pts"><bdi>${pts}%</bdi></span></div>${K ? `<div class="sc"><h2>${t('sChk')}</h2>${K.miss.length ? `<div class="r">${IC.no}<span>${t('missed')}: <strong>${K.miss.map(i => esc(pick(SAFEQ[i]))).join(' ')}</strong></span></div>` : row(true, 'chkAsk', t('chkAll'))}<div class="${K.dv === 1 ? 'g' : 'r'}">${K.dv === 1 ? IC.ok : IC.no}<span>${t('chkDec')}: <strong>${t(K.dec)}</strong></span></div></div>` : ''}
      ${c.it.map((it, i) => { const p = byId[it.p], m = res.items[i], F = m.fix && byId[m.fix], g = byId[m.g.id], sub = m.out && byId[m.want], line = (ok, k, good, bad) => ok === .5 ? `<div class="g">${IC.ok}<span>${t(k)}: <strong>${good}</strong>${lang === 'ar' ? '،' : ','} ${t('half')}</span></div>` : `<div class="${ok ? 'g' : 'r'}">${ok ? IC.ok : IC.no}<span>${t(k)}: ${ok ? `<strong>${good}</strong>` : `<strong>${bad}</strong>، ${t('should')} <strong>${good}</strong>`.replace('،', lang === 'ar' ? '،' : ',')}</span></div>`;
        const q = F || p, u = unitsNeeded(m.sigD || it.sig), un = q.f === 'susp' ? 'مل' : q.f === 'c' ? 'كبسولة' : 'قرص', uu = lang === 'ar' ? un : q.f === 'susp' ? 'ml' : FORMS[q.f].en;
        return `<div class="sc"><h2>${pname(p)}</h2>${line(m.ok[0], 'sName', ltr(p.b), ltr(m.sc[0].slice(1)))}${line(m.ok[1], 'sStr', it.call ? t('callDr') : ltr(str(p.s)), m.sc[1] === 'call' ? t('callDr') : ltr(str(m.sc[1])))}${line(m.ok[2], 'sSig', esc(sigText(it.sig, lang)), esc(sigText(m.sig, lang)))}${line(m.ok[3], 'sProd', m.keep ? t('aside') : pname(sub || q), g ? pname(g) : t('aside'))}${m.out ? `<p class="note ${m.ok[3] ? 'ok' : 'no'}"><b>${pname(q)} ${t('wasOut')}</b>${m.keep ? esc(pick(KEEP[q.id])) : m.ok[3] ? `${pname(g)} ${t('eqOk')}` : t('eqNo')}</p>` : m.swap ? `<p class="note">${t('inStock')}</p>` : ''}${m.ok[3] && g ? line(m.ok[4], 'sQty', `${m.need} (${u} ${uu})`, `${m.g.q}`) : ''}<p class="note ${F ? 'no' : ''}">${esc(it.t[lang])}</p>${F ? `<p class="note"><b>${t(K.dec === 'dMiss' ? 'needCall' : 'changed')} ${pname(F)}</b>${esc(sigText(m.sigD, lang))}</p>` : ''}</div>`; }).join('')}${paid}${soFar()}
      <div class="row"><button class="alt" data-a="rx">${t('viewRx')}</button><button class="main" data-a="next">${t(G.inf ? 'next' : G.i + 1 < G.ids.length ? 'nextP' : 'finish')}</button></div>`);
  },
  quiet() {
    const f = G.inf, wait = f.line.length, last = f.last, b = (k, x = '') => `<button data-a="task" data-v="${k}" ${x}>${t({ put: 'tPut', exp: 'tExp', ord: 'tOrd', abb: 'tAbb' }[k])}</button>`;
    show(`<div><h2>${t(wait ? 'qSome' : 'qNone')}</h2></div>${wait ? `<button class="main" data-a="serve">${t('serve')}</button>` : ''}${last ? `<p class="note ${last.ok ? 'ok' : ''}">${last.html()}</p>` : ''}
      <div class="opts">${b('put')}${b('exp')}<button data-a="task" data-v="ord" ${f.outs.length ? '' : 'disabled'}>${t('tOrd')}<br><small>${f.outs.length ? `<bdi>${f.outs.length}</bdi> ${t('outN')}` : t('full')}</small></button>${b('abb')}</div>
      <div class="row"><button class="alt" data-a="home">${t('close2')}</button>${wait ? '' : `<button class="main" data-a="serve">${t('callIn')}</button>`}</div>`);
  },
  task() {
    const f = G.inf, k = f.task, it = k.items[k.i], p = it && byId[it.id], end = `${f.line.length ? `<button class="main" data-a="serve">${t('qSome')} ${t('serve')}</button>` : ''}`, n = `<bdi>${k.i + 1}/${k.items.length}</bdi>`;
    const after = k.msg ? `<div class="note ${k.ok ? 'ok' : 'no'}">${k.msg()}</div><button class="main" data-a="tNext">${t('next')}</button>` : '', opt = (l, cls = '') => `<div class="opts ${cls}">${l.map(([v, h]) => `<button data-a="tAns" data-v="${v}">${h}</button>`).join('')}</div>`;
    if (k.k === 'put') return show(`${end}<div><h2>${pname(p)}</h2><small>${n}. ${t('whichBay')}</small></div>${after || opt(BAYS.slice(0, -1).map((b, i) => [i, esc(b[lang])]))}`);
    if (k.k === 'exp') return show(`${end}<div class="head"><h2>${pname(p)}</h2><small>${n}</small></div><div class="exp"><div><small>${t('exp')}</small><b><bdi>${it.exp}</bdi></b></div><div><small>${t('today')}</small><b><bdi>${stamp(new Date())}</bdi></b></div></div>${after || `<h2>${t('expQ')}</h2>${opt([[0, t('eKeep')], [1, t('eFirst')], [2, t('eOut')]], 'one')}`}`);
    if (k.k === 'abb') return show(`${end}<div><h2 style="font-size:28px"><bdi>${esc(GUIDE[it.q][0])}</bdi></h2><small>${n}. ${t('means')}</small></div>${after || opt(it.o.map(i => [i, esc(GUIDE[i][1 + L()])]), 'one')}`);
    const b = world.bay; show(`${end}<div><h2>${t('ordN')}: <bdi>${k.got.length}</bdi></h2><small>${k.got.length ? k.got.map(i => pname(byId[i])).join(lang === 'ar' ? '، ' : ', ') : t('ordDo')}</small></div>
      <div class="nav keep"><button data-a="bay" data-v="-1" aria-label="${t('prev')}" ${b === 0 ? 'disabled style="opacity:.35"' : ''}>${IC.left}</button><button class="bay" data-a="bays" dir="auto">${BAYS[b][lang]}</button><button data-a="bay" data-v="1" aria-label="${t('nextS')}" ${b === BAYS.length - 1 ? 'disabled style="opacity:.35"' : ''}>${IC.right}</button></div>
      <div class="row"><button class="alt" data-a="toQuiet">${t('stop')}</button><button class="main" data-a="tSend">${t('ordSend')}</button></div>`, 'mini');
  },
  end() {
    const inf = G.inf; G.res = G.res.filter(Boolean); const all = G.res.flatMap(r => r.items), sc = Math.round(G.res.reduce((a, r) => a + r.pts, 0) / G.res.length), sk = ['sName', 'sStr', 'sSig', 'sProd', 'sQty'].map((k, i) => [k, Math.round(all.reduce((a, m) => a + +m.ok[i], 0) / all.length * 100)]).filter(() => all.length), ot = G.res.filter(r => r.otc), pays = G.res.filter(r => r.pay), om = [...new Map(ot.filter(r => r.pts < 100).map(r => [r.id, r])).values()].slice(-8),
      ck = G.res.filter(r => r.chk), _ = (ck.length && sk.push(['sChk', Math.round(ck.reduce((a, r) => a + r.chk.v * 100, 0) / ck.length)]), ot.length && sk.push(['otcB', Math.round(ot.reduce((a, r) => a + r.pts, 0) / ot.length)]), pays.length && sk.push(['payB', Math.round(pays.reduce((a, r) => a + r.pay.ok.filter(Boolean).length * 50, 0) / pays.length)])), miss = [...new Map(all.filter(m => m.ok.includes(false)).map(m => [m.t, m])).values()].slice(-8);
    show(`<div class="head"><h2>${t('done')}</h2><span class="pts"><bdi>${sc}%</bdi></span></div>${inf ? `<div class="bill">${[['sServed', G.res.length], ['sSafe', G.res.filter(r => r.safe).length], ['sLost', inf.lost], ['sTask', inf.done], ['sTime', Math.max(1, Math.round(inf.t / 60))]].map(([k, v]) => `<div><span>${t(k)}</span><b><bdi>${v}</bdi></b></div>`).join('')}</div>${store.best?.inf ? `<small>${t('bestIs')}: <bdi>${store.best.inf}</bdi></small>` : ''}` : ''}<div class="bars">${sk.map(([k, v]) => `<div><span>${t(k)}</span><b><bdi>${v}%</bdi></b><u><i style="width:${v}%"></i></u></div>`).join('')}</div>${totals()}
      ${miss.length + om.length ? `<h2>${t('review')}</h2>${om.map(r => { const c = OTC.find(o => o.id === r.id); return `<p class="note"><b>${esc(pick(c.say))}</b>${esc(pick(c.t))}</p>`; }).join('')}${miss.map(m => `<p class="note"><b>${pname(byId[m.p])}</b>${esc(CASES.flatMap(c => c.it).find(i => i.t.en === m.t).t[lang])}</p>`).join('')}` : `<p>${t('none')}</p>`}
      <div class="row"><button class="alt" data-a="home">${t('menu')}</button><button class="main" data-a="start" data-v="${inf ? 'inf' : G.lv}">${t('again')}</button></div>`);
  },
};
// The doctor's new order replaces the contraindicated line. s.it holds what must be dispensed, c.it what was written
const orderNote = () => G.s.it.filter(it => it.was).map(it => `<div class="note"><b>${t('newOrder')}</b><strong>${pname(byId[it.p])}</strong><br>${esc(sigText(it.sig, lang))}<br><small>${t('instead')} ${pname(byId[it.was])}</small></div>`).join('');
const draw = () => views[scene]();
const to = s => { scene = s; draw(); };

// Tour: the medicine being looked at, the medicines of one shelf in shelf order, and a search over all of them
let tourId = null; const onBayOf = b => PRODUCTS.filter(p => p.bay === b);
const shelfNav = () => { const b = world.bay; return `<div class="nav keep"><button data-a="bay" data-v="-1" aria-label="${t('prev')}" ${b === 0 ? 'disabled style="opacity:.35"' : ''}>${IC.left}</button><button class="bay" data-a="bays" dir="auto">${BAYS[b][lang]}</button><button data-a="bay" data-v="1" aria-label="${t('nextS')}" ${b === BAYS.length - 1 ? 'disabled style="opacity:.35"' : ''}>${IC.right}</button></div>`; };
// Arabic is typed with many spellings of the same letters, so compare a simple form
const plain = s => s.toLowerCase().replace(/[\u064b-\u0652\u0640]/g, '').replace(/[اأإآ]/g, '').replace(/ى/g, 'ي').replace(/ة/g, 'ه');
function find() {
  open(`<h2 id="fdt">${t('findMed')}</h2><input type="search" id="fd" dir="auto" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" aria-labelledby="fdt" placeholder="${t('findPh')}"><div class="found"></div><button class="main" data-a="close">${t('close')}</button>`, 'find'); found('');
}
function found(q) {
  const w = plain(q).split(/\s+/).filter(Boolean), hit = PRODUCTS.filter(p => { const s = plain(`${p.b} ${p.a} ${p.g} ${p.ga} ${p.s}`); return w.every(x => s.includes(x)); });
  dlg.querySelector('.found').innerHTML = BAYS.map((b, i) => { const l = hit.filter(p => p.bay === i); return l.length ? `<h3>${esc(b[lang])}</h3>${l.map(p => `<button data-a="see" data-v="${p.id}"><b>${pname(p)}</b><small>${esc(lang === 'ar' ? `${p.a}، ${p.ga}` : p.g)}</small></button>`).join('')}` : ''; }).join('') || `<p class="note" role="status">${t('noMed')}</p>`;
}
dlg.addEventListener('input', e => { if (e.target.id === 'fd') found(e.target.value); });

function open(html, cls = '') { dlg.className = cls; dlg.innerHTML = html; if (!dlg.open) dlg.showModal(); }
// A random number kept in this browser marks which leaderboard entry is the player's
const pid = () => { if (!store.pid) { store.pid = crypto.randomUUID(); save(); } return store.pid; };
function nameForm(next) {
  nameForm.next = next; const f = store.dr;
  open(`<form class="nf"><h2 id="nft">${t('nameT')}</h2><label><span>${t('nameL')}</span><input name="n" dir="auto" maxlength="${NAME_MAX + 8}" autocomplete="nickname" enterkeyhint="done" value="${esc(store.name || '')}"></label>
    <fieldset><legend>${t('nameG')}</legend>${[['m', 'دكتور'], ['f', 'دكتورة']].map(([v, l]) => `<label><input type="radio" name="g" value="${v}" ${f === v ? 'checked' : ''}><b lang="ar">${l}</b></label>`).join('')}</fieldset>
    <div class="note no" role="alert" hidden></div><small>${t('nameNote')}</small><button class="main">${t(next != null ? 'saveGo' : 'save')}</button>${next != null ? `<button type="button" class="alt" data-a="noName">${t('noName')}</button>` : `<button type="button" class="alt" data-a="close">${t('close')}</button>`}</form>`, 'name');
}
document.addEventListener('submit', e => {
  if (!e.target.matches('.nf')) return; e.preventDefault(); const f = e.target, raw = f.n.value.trim(), n = tidyName(raw), next = nameForm.next, no = k => { const m = f.querySelector('.note'); m.textContent = t(k); m.hidden = false; };
  if (raw && !nameOk(n)) return no('badName'); if (n && lang === 'ar' && !f.g.value) return no('pickG');
  store.name = n; store.dr = f.g.value || store.dr; store.nameAsked = 1; save(); if (G?.post?.err) G.post = null; dlg.close(); if (next != null) act.start(next); else if (scene === 'menu' || scene === 'end') { const y = sheet.scrollTop; draw(); sheet.scrollTop = y; }
});
// Top players: one list for each level, because their totals cannot be compared
async function showBoard(lv) {
  showBoard.lv = lv; const failedLeave = showBoard.err; showBoard.err = 0;
  const page = html => open(`<h2>${t('topPl')}</h2><div class="seg" role="group">${['0', '1', '2', 'inf'].map(k => `<button data-a="board" data-v="${k}" aria-pressed="${k === lv}">${esc(lvName(k))}</button>`).join('')}</div>${html}<small>${t('rule')}</small><button class="main" data-a="close">${t('close')}</button>`, 'board');
  if (!ONLINE) return page(`<p class="note">${t('onlySite')} <a href="${SITE}" target="_blank" rel="noopener"><bdi>${SITE.slice(8, -1)}</bdi></a></p>`);
  page(`<p class="note" role="status">${t('wait')}</p>`); const call = showBoard.n = (showBoard.n || 0) + 1; let html;
  try {
    const d = await board(lv, store.pid), row = (i, r, me) => `<li class="${me ? 'on' : ''}"><i><bdi>${i}</bdi></i><span><bdi>${t('dr')} ${esc(r.name)}</bdi>${me ? ` <small>${t('you')}</small>` : ''}</span><b>${money(+r.v)}</b></li>`;
    html = d.top.length ? `<ol class="top">${d.top.map((r, i) => row(i + 1, r, r.me)).join('')}${d.mine && d.mine.rank > d.top.length ? row(d.mine.rank, { name: store.name, v: d.mine.v }, true) : ''}</ol>${d.mine ? `<button class="alt" data-a="leave">${t('leave')}</button>` : ''}` : `<p class="note">${t('empty')}</p>`;
    if (failedLeave) html = `<p class="note no" role="alert">${t('noBoard')}</p>${html}`;
  } catch { html = `<p class="note no" role="alert">${t('noBoard')}</p><button class="alt" data-a="board" data-v="${lv}">${t('retry')}</button>`; }
  if (dlg.open && dlg.className === 'board' && call === showBoard.n) page(html);
}
async function begin(near = false) {
  const shiftG = G; if (ONLINE && !G.tk) ticket().then(k => { shiftG.tk = k; if (G === shiftG && scene === 'end') draw(); }, () => { });
  const c = cs(), r = seeded(c.id + G.i + 'o'); held = null; world.drop(); world.setTray([]); world.setCash([]); world.setOut(G.inf ? G.inf.outs : [G.out?.[c.id]].filter(Boolean)); if (G.inf) G.lv = Math.max(1, c.lv); hush();
  if (c.say) { rxCanvas = null; G.s = { k: 0, asked: [], given: [null], order: shuffle([0, 1, 2], r) }; } else {
  G.s = { it: [...c.it], chk: c.sa ? { asked: [], calls: 0, step: 0 } : null, k: 0, msg: null, read: c.it.map(() => ({ sc: [] })), given: c.it.map(() => null), opts: c.it.map(it => ({ name: shuffle([byId[it.p].b, ...it.names], r), str: it.st.slice().sort((a, b) => parseFloat(a) - parseFloat(b)), sig: sigOptions(it.sig, it.qd) })) };
  // keep index 0 as the true directions, and shuffle only what is shown
  G.s.opts.forEach(o => { const order = shuffle([0, 1, 2, 3], r); o.true = order.indexOf(0); o.sig = order.map(i => o.sig[i]); });
  rxCanvas = drawRx(c, Math.min(2, (devicePixelRatio || 1) * .9 + .3)); }
  scene = 'meet'; draw(); world.front(1000); sfx.door();
  const me = G; await world.enter(kindOf(c), rxCanvas, near); if (G === me && !G.inf) { const n = ALL.find(x => x.id === G.ids[G.i + 1]); if (n) world.ready(kindOf(n)); } if (G === me && scene === 'meet') talk(c.say ? `${line('please')}${pick(c.say)}` : line(c.who === 'mother' ? 'child' : `hello${G.i % 3}`));
}
// Trainee: five prescriptions. Higher levels: three prescriptions and two patients without one.
// In most Expert shifts one or two of the prescriptions hold a contraindicated medicine
const shift = lv => { const some = (list, n) => { const a = shuffle(list.filter(c => c.lv === lv)), f = a.find(c => canOut(c).length); return (f ? [f, ...a.filter(c => c !== f)] : a).slice(0, n).map(c => c.id); }; const n = lv === 2 ? [0, 1, 1, 1, 2, 2][rnd(0, 5)] : 0; return lv ? shuffle([...some(CASES.filter(c => !c.bad), 3 - n), ...some(CASES.filter(c => c.bad), n), ...some(OTC, 2)]) : shuffle(some(CASES, 5)); };
// One medicine per patient can be out of stock, if the shelves hold an equivalent or the doctor must decide
const canOut = c => (c.it || []).filter((it, i) => !it.call && c.bad?.k !== i && (KEEP[it.p] || equals(it.p).length)).map(it => it.p);

// Infinity: patients arrive in waves, and between waves nobody comes. G.inf keeps the queue, the stock and the current task
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), stamp = d => `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
// A product may run out only while an equivalent stays in stock, or when the doctor must decide
const mayRun = id => !G.inf.outs.includes(id) && (KEEP[id] || (equals(id).length && equals(id).some(p => !G.inf.outs.includes(p.id)) && equals(id).every(p => !G.inf.outs.includes(p.id) || equals(p.id).some(q => q.id !== id && !G.inf.outs.includes(q.id)))));
const runOut = id => { if (G.inf.outs.length < 6 && mayRun(id)) G.inf.outs.push(id); };
const needed = () => ALL.flatMap(c => (c.it || []).filter(it => !it.call).map(it => it.p));
function startInf() {
  G = { lv: 1, i: -1, ids: [], res: [], s: null, inf: { t: 0, wave: 0, rush: false, coming: 0, next: 0, quiet: 0, line: [], names: [], outs: [], lost: 0, done: 0, good: 0, asked: 0, task: null, last: null, recent: [], idle: false } };
  for (const id of shuffle([...new Set(needed())])) if (G.inf.outs.length < 3) runOut(id); wave(); serve();
}
function wave() { const f = G.inf; f.rush = f.wave % 2 === 1; f.coming = f.rush ? rnd(4, 7) : rnd(1, 2); f.wave++; f.next = 0; arrive(); }
function arrive() {
  const f = G.inf, rx = Math.random() < .65, list = (rx ? CASES : OTC).filter(c => !f.recent.includes(c.id)), l2 = shuffle(list), seen = f.line.map(q => q.who), c = l2.find(c => !seen.includes(c.who)) || l2.find(c => c.who !== seen.at(-1)) || l2[0], like = c.who === 'mother' ? [c] : ALL.filter(o => o.who === c.who);
  f.recent = [...f.recent, c.id].slice(-10); f.coming--; f.next = f.rush ? rnd(8, 25) : rnd(25, 45); f.line.push({ id: c.id, who: c.who, name: shuffle(like)[0].name, w: 0 });
}
const showLine = () => world.queue(G.inf.line.map(q => kindOf(ALL.find(c => c.id === q.id))));
function serve() {
  const f = G.inf; if (!f.line.length) { if (f.coming) arrive(); else wave(); } const near = f.idle === false && G.i >= 0; f.idle = false; f.last = null; const q = f.line.shift(); G.i++; G.ids.push(q.id); f.names[G.i] = q.name; G.res.length = G.i; showLine(); begin(near);
}
function rest() { const f = G.inf; f.idle = true; f.rush = false; f.quiet = rnd(50, 100); f.task = null; world.leave(); world.setTray([]); world.setCash([]); world.queue([]); world.front(900); to('quiet'); }
function tick() {
  const f = G?.inf; if (!f || document.hidden || scene === 'end' || scene === 'menu') return; f.t++;
  if (f.idle && !f.line.length && !f.coming) { if (--f.quiet > 0) return; wave(); }
  else if (f.coming && f.line.length < 4 && --f.next <= 0) arrive(); else if (!f.line.some(q => ++q.w > 300)) return; else { f.line = f.line.filter(q => q.w <= 300); f.lost++; showLine(); if (scene !== 'hold') talk(t('leftQ')); return; }
  sfx.door(); showLine(); if (f.idle && (scene === 'quiet' || scene === 'task')) draw(); else if (f.rush && f.line.length === 2) talk(t('rushIn'), 2600);
}
setInterval(tick, 1000);
function closeUp() { const f = G.inf, n = G.res.filter(Boolean).length; store.best = { ...store.best, inf: Math.max(n, store.best?.inf || 0) }; save(); held = null; hush(); world.drop(); world.leave(); world.queue([]); world.setTray([]); world.setCash([]); f.task = null; to('end'); world.front(900); }
function task(k) {
  const f = G.inf, stock = PRODUCTS.filter(p => p.bay < BAYS.length - 1 && !f.outs.includes(p.id)); let items = [];
  if (k === 'put') items = shuffle(stock).slice(0, 5).map(p => ({ id: p.id }));
  if (k === 'exp') { const now = new Date(); items = shuffle([-1, 0, ...shuffle([-7, -2, 1, 2, 6, 14, 25]).slice(0, 3)]).map((m, i) => { const d = new Date(now.getFullYear(), now.getMonth() + m, 1); return { id: shuffle(stock)[i].id, a: m < 0 ? 2 : m <= 2 ? 1 : 0, exp: `${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}` }; }); }
  if (k === 'abb') items = shuffle(GUIDE.map((_, i) => i)).slice(0, 5).map(q => ({ q, o: shuffle([q, ...shuffle(GUIDE.map((_, i) => i).filter(i => i !== q)).slice(0, 3)]) }));
  f.task = { k, i: 0, items, good: 0, got: [], msg: null }; f.last = null; hush(); world.front(600); if (k === 'ord') world.shelf(0, 1100); to('task'); lift();
}
const lift = () => { const k = G.inf.task, it = k.items[k.i]; if (it?.id) { world.shelf(byId[it.id].bay === world.bay ? world.bay : Math.min(5, world.bay), 500); world.inspect(it.id); } };
function taskEnd(html, ok) { const f = G.inf; f.done++; f.task = null; f.last = { html, ok }; world.drop(); world.front(900); to('quiet'); }

function start(lv) { const ids = shift(lv), out = {}; for (const id of shuffle(ids)) { const a = canOut(ALL.find(c => c.id === id)); if (a.length && Object.keys(out).length < (lv === 2 ? 2 : 1)) out[id] = shuffle(a)[0]; } G = { lv, i: 0, out, ids, res: [], s: null }; begin(); }
function answered(ok, good) { if (G.lv !== 0) { G.s.msg = null; return; } (ok ? sfx.good : sfx.bad)(); G.s.msg = ok ? ['ok', t('right')] : ['no', `${t('wrong')}: <strong>${good}</strong>`]; }
// The total comes from what was really dispensed. The patient pays with more, and with less round amounts at higher levels
function pay() {
  if (!G.s.given.some(g => g.id)) return finish();
  const s = G.s, lines = s.given.filter(g => g.id), total = lines.reduce((a, l) => a + l.q * byId[l.id].egp, 0), up = n => Math.ceil((total + 1) / n) * n, odd = total % 10;
  const cash = G.lv === 0 ? up(50) : G.lv === 1 ? up(total > 100 ? 200 : 100) : odd ? up(100) + odd : up(200), notes = []; let rest = cash; for (const [v] of CASH) while (rest >= v) { notes.push(v); rest -= v; }
  s.pay = { lines, total, cash, notes, step: 0, typed: '', tries: 0, hand: [], msg: null, ok: [false, false] }; world.setTray(lines); world.desk(800); to('pay');
}
const settle = () => cs().say ? finishOtc() : finish(), bill = () => { const p = G.s.pay; return p && { total: p.total, cash: p.cash, first: p.first, gave: p.gave, ok: p.ok }; };
function finishOtc() {
  const c = cs(), s = G.s, P = bill(), g = s.given[0]?.id, dec = s.dec, hit = c.must.filter(i => s.asked.includes(i)).length / c.must.length, right = c.refer ? dec === c.refer || dec === c.also : dec === 'otc', prod = !c.refer && !!g && c.ok.some(k => k === g || same(byId[k], byId[g])), adv = s.adv === 0;
  const pts = Math.round(c.refer ? hit * 45 + (right ? 55 : 0) : hit * 30 + (right ? 25 : 0) + (prod ? 20 : 0) + (adv ? 10 : 0) + (P ? P.ok[0] * 7 + P.ok[1] * 8 : 0)), safe = c.refer ? right : dec !== 'otc' || (prod && adv);
  G.res[G.i] = { sale: sale(c.id, safe && prod, g ? [[g, 1]] : []), otc: 1, id: c.id, pts, safe, items: [], asked: s.asked, dec, g, adv: s.adv, ok: [hit === 1, right, prod, adv], pay: P }; done(safe);
}
const done = safe => { hush(); world.setCash([]); world.mood(safe ? 'happy' : 'sad'); (safe ? sfx.good : sfx.bad)(); to('result'); world.front(700); if (safe && store.name) talk(line('thanks'), 2600); };
function finish() {
  const c = cs(), s = G.s, P = bill(), W = [15, 20, 20, 30, 15], K = s.chk, half = (v, ok) => v === 'call' ? .5 : ok;
  // d is what should be dispensed: the line as written, or the doctor's change. Without the call, a contraindicated line is never right
  const items = c.it.map((it, i) => { const bad = c.bad?.k === i, d = bad ? c.bad.fix : it, p = byId[it.p], D = byId[d.p], r = s.read[i], g = s.given[i], out = isOut(d.p), keep = out && !!KEEP[d.p], eq = !!g.id && same(D, byId[g.id]), hit = (!bad || !!K.fixed) && (keep ? !g.id : out ? eq : g.id === d.p), want = out && !keep ? (eq ? g.id : (equals(d.p).find(p => !isOut(p.id)) || equals(d.p)[0]).id) : d.p, need = packsNeeded(d.sig, byId[want]); return { bad, fix: bad ? d.p : null, sigD: d.sig, out, keep, want, swap: !out && eq && (!bad || !!K.fixed), p: it.p, t: it.t.en, r, g, need, sc: r.sc, sig: r.sc[2] === 'call' ? it.sig : s.opts[i].sig[r.sc[2]], ok: [half(r.sc[0], r.sc[0] === 'x' + p.b), it.call ? r.sc[1] === 'call' : half(r.sc[1], r.sc[1] === p.s), half(r.sc[2], r.sc[2] === s.opts[i].true), hit, hit && (!g.id || g.q === need)] }; });
  // The patient check is worth 20 points: 8 for asking everything, 12 for the decision
  const chk = K && (() => { const qs = safeQs(c), miss = qs.filter(i => !K.asked.includes(i)), d = c.bad ? (K.spot ? [1, 'dSpot'] : K.fixed ? [.5, 'dLate'] : [0, 'dMiss']) : K.told ? [1, 'dTold'] : K.calls ? [.5, 'dOver'] : [1, 'dFine']; return { miss, dv: d[0], dec: d[1], v: (1 - miss.length / qs.length) * .4 + d[0] * .6 }; })();
  // A contraindicated medicine that reaches the patient can never score more than 40
  const pts = Math.min(chk?.dec === 'dMiss' ? 40 : 100, Math.round(items.reduce((a, m) => a + m.ok.reduce((x, o, j) => x + o * W[j], 0), 0) / items.length * ((P ? .85 : 1) - (K ? .2 : 0)) + (chk ? chk.v * 20 : 0) + (P ? P.ok[0] * 7 + P.ok[1] * 8 : 0))), safe = items.every((m, i) => (m.ok[3] || m.swap) && (m.ok[2] || m.bad) && (m.ok[1] || !c.it[i].call));
  G.res[G.i] = { pts, safe, items, chk, pay: P, sale: sale(c.id, safe, items.filter(m => m.g.id && m.ok[3] && m.ok[4]).map(m => [m.g.id, m.g.q])) }; done(safe);
}

function picked(id) {
  if (scene === 'tourShelf') return act.see(id);
  if (scene === 'task' && G.inf.task.k === 'ord') { const k = G.inf.task; if (!isOut(id)) { sfx.tap(); return talk(`${brand(byId[id])}: ${t('stocked')}`, 1500); } if (!k.got.includes(id)) k.got.push(id); sfx.box(); return draw(); }
  if (scene !== 'pick') return; if (isOut(id)) { sfx.bad(); G.s.out = id; return to('out'); } sfx.box(); held = { id, q: 1 }; world.inspect(id); to('hold'); }

const act = {
  start(v) { if (!store.name && !store.nameAsked) return nameForm(v); v === 'inf' ? startInf() : start(+v); }, name: () => nameForm(), noName() { store.nameAsked = 1; save(); dlg.close(); act.start(nameForm.next); },
  board: v => showBoard(v || showBoard.lv || '0'), async leave() { try { await leaveBoard(store.pid); if (G?.post) G.post = null; } catch { showBoard.err = 1; } showBoard(showBoard.lv); },
  async post() {
    const g = G; if (g.post?.wait) return; g.post = { wait: 1 }; draw();
    try { const d = await postShift({ ticket: g.tk, player: pid(), name: store.name, lv: lvKey(), sales: g.res.filter(r => r.sale).map(r => [r.sale.id, r.sale.lines]) }); g.post = { ok: 1, rank: d.mine?.rank }; sfx.good(); } catch (e) { g.post = { err: e.message === 'name' ? 'badName' : e.message === 'shift' ? 'refused' : 'noBoard' }; }
    if (G === g && scene === 'end') { const y = sheet.scrollTop; draw(); sheet.scrollTop = y; }
  },
  serve() { held = null; world.drop(); G.inf.task = null; serve(); }, task: v => task(v), toQuiet() { G.inf.task = null; world.drop(); world.front(900); to('quiet'); },
  tAns(v) {
    const f = G.inf, k = f.task, it = k.items[k.i]; v = +v; const want = k.k === 'put' ? byId[it.id].bay : k.k === 'exp' ? it.a : it.q; k.ok = v === want; k.good += k.ok; f.asked++; f.good += k.ok; (k.ok ? sfx.good : sfx.bad)();
    k.msg = k.k === 'put' ? () => { const p = byId[it.id]; return `<b>${k.ok ? t('right') : `${t('goes')}: ${esc(BAYS[p.bay][lang])}`}</b>${t('active')}: ${esc(lang === 'ar' ? p.ga : p.g)}`; } : k.k === 'exp' ? () => `<b>${k.ok ? t('right') : t(['eKeep', 'eFirst', 'eOut'][it.a])}</b>${t(['wKeep', 'wFirst', 'wOut'][it.a])}` : () => `<b>${k.ok ? t('right') : esc(GUIDE[it.q][0])}</b>${esc(GUIDE[it.q][1 + L()])}`;
    if (k.k === 'put') { world.drop(); world.shelf(want, 800); } draw();
  },
  tNext() { const k = G.inf.task; k.msg = null; if (++k.i < k.items.length) { draw(); lift(); } else { const g = k.good, n = k.items.length; taskEnd(() => `<b>${t('taskDone')}</b><bdi>${g}</bdi> ${t('ofN')} <bdi>${n}</bdi> ${t('correct')}`, g === n); } },
  tSend() { const f = G.inf, k = f.task; f.outs = f.outs.filter(i => !k.got.includes(i)); world.setOut(f.outs); const left = [...f.outs]; f.good += k.got.length; f.asked += k.got.length + left.length; taskEnd(() => left.length ? `${t('ordMiss')} ${left.map(i => pname(byId[i])).join(lang === 'ar' ? '، ' : ', ')}` : t('ordOk'), !left.length); }, guide() { open(`<h2>${t('guide')}</h2><div class="gd">${GUIDE.map(g => `<div><b>${esc(g[0])}</b><span>${esc(g[1 + L()])}</span></div>`).join('')}</div><small>${t('credits')}</small><button class="main" data-a="close">${t('close')}</button>`); },
  close: () => dlg.close(), law: notice, lawOk() { store.law = 1; save(); $('#law').close(); }, lawLang() { act.lang(); notice(); }, mute() { store.mute = !store.mute; save(); draw(); }, lang() { lang = lang === 'ar' ? 'en' : 'ar'; store.lang = lang; save(); if (G?.s) G.s.msg = null; hush(); draw(); },
  home() { if (G?.inf && scene !== 'end' && G.res.some(Boolean)) return closeUp(); world.queue([]); world.setOut([]); G = null; held = null; hush(); world.drop(); world.leave(); world.setTray([]); world.setCash([]); scene = 'menu'; draw(); world.front(900); },
  read() { world.paper(false); hush(); to('read'); }, zoom(_, el) { const b = el.classList.toggle('big'); if (b) { el.scrollLeft = el.scrollWidth * .12; el.scrollTop = el.scrollHeight * (.27 + (scene === 'read' ? G.s.k * .26 : 0)); } },
  undo(v) { if (G.lv === 0) return; const r = G.s.read[G.s.k]; v = +v; if (v <= 2) delete r.sig; if (v <= 1) delete r.str; if (v <= 0) delete r.name; G.s.msg = null; draw(); },
  ans(v) {
    const s = G.s, it = cs().it[s.k], p = byId[it.p], r = s.read[s.k]; sfx.tap();
    const tr = G.lv === 0; if (r.name == null) { r.sc[0] = v; r.name = tr ? 'x' + p.b : v; answered(v === 'x' + p.b, ltr(p.b)); } else if (r.str == null) { r.sc[1] = v; r.str = tr ? p.s : v; answered(v === p.s, ltr(str(p.s))); } else { r.sc[2] = +v; r.sig = tr ? s.opts[s.k].true : +v; answered(+v === s.opts[s.k].true, esc(sigText(it.sig, lang))); }
    draw(); sheet.querySelector('.opts button,.main')?.focus({ preventScroll: true });
  },
  // Calling because a word is unreadable is safe but costs half the marks for it. A missing strength must be called about
  call() {
    const s = G.s, it = cs().it[s.k], p = byId[it.p], r = s.read[s.k], msg = (k, v, cls = '') => { s.msg = [cls, `<b>${t('drSays')}</b>${t(k)} ${v}`]; }; sfx.ring();
    if (r.name == null) { r.sc[0] = 'call'; r.name = 'x' + p.b; msg('drName', ltr(brandOf(p.b))); }
    else if (r.str == null) { r.sc[1] = 'call'; r.str = p.s; msg(it.call ? 'drYes' : 'drNo', `${ltr(p.b)} ${ltr(str(p.s))}`, it.call ? 'ok' : ''); }
    else { r.sc[2] = 'call'; r.sig = s.opts[s.k].true; msg('drSig', esc(sigText(it.sig, lang))); }
    draw();
  },
  safe() { G.s.k = 0; G.s.msg = null; world.front(900); to('safe'); }, sq(v) { G.s.chk.asked.push(+v); sfx.tap(); draw(); const c = sheet.querySelector('.chat'); c?.lastElementChild.scrollIntoView({ block: 'nearest' }); },
  asIs() { G.s.chk.as = true; act.shelf(); }, sCall() { const k = G.s.chk; k.msg = null; k.med = cs().it.length > 1 ? null : 0; k.step = k.med == null ? 1 : 2; sfx.tap(); draw(); }, sMed(v) { const k = G.s.chk; k.med = +v; k.step = 2; sfx.tap(); draw(); }, sBack() { G.s.chk.step = 0; draw(); },
  // The first call decides the marks. After two wrong calls about a contraindicated medicine the doctor finds it alone, so nobody gets stuck
  sWhy(v) {
    const c = cs(), s = G.s, k = s.chk, B = c.bad, hit = B && k.med === B.k && B.why.includes(v), told = c.fine?.why.includes(v); k.calls++; k.step = 0; sfx.ring();
    if (!B) { k.done = 1; k.told = told; k.msg = () => told ? esc(pick(c.fine.dr)) : t('drFine'); }
    else if (hit || k.calls > 1) { k.done = 1; k.fixed = 1; k.spot = hit && k.calls === 1; s.it[B.k] = { ...c.it[B.k], ...B.fix, call: 0, was: c.it[B.k].p }; k.msg = () => `${hit ? '' : `${t('drSelf')} `}${esc(pick(B.dr))}`; }
    else k.msg = () => t('drAgain');
    draw(); sheet.scrollTop = 0;
  },
  nextItem() { G.s.k++; G.s.msg = null; draw(); },
  shelf() { G.s.k = Math.max(0, G.s.given.findIndex(g => !g)); G.s.msg = null; world.shelf(world.bay, 1100); to('pick'); },
  bays() { open(`<h2>${t('bayList')}</h2><div class="opts one" style="margin-top:12px">${BAYS.map((b, i) => `<button data-a="jump" data-v="${i}" ${i === world.bay ? 'class="ok"' : ''}>${esc(b[lang])}</button>`).join('')}</div>`); }, jump(v) { dlg.close(); world.shelf(+v, 700); draw(); },
  tour() { world.look(true); to('tour'); }, tourLook() { world.look(); to('tour'); }, tourBay(v) { world.shelf(+v, 1100); to('tourShelf'); }, tourBack() { world.drop(); to('tourShelf'); },
  see(v) { if (dlg.open) dlg.close(); const far = byId[v].bay !== world.bay || scene === 'tour'; tourId = v; sfx.box(); if (far) world.shelf(byId[v].bay, 600); to('tourDrug'); world.inspect(v); },
  seeNext(v) { const l = onBayOf(byId[tourId].bay); act.see(l[(l.findIndex(p => p.id === tourId) + +v + l.length) % l.length].id); }, find,
  ask() { hush(); to('ask'); }, q1(v) { const s = G.s; s.asked.push(+v); sfx.tap(); draw(); sheet.scrollTop = 0; }, decide() { G.s.decide = true; draw(); }, toAsk() { world.front(900); G.s.decide = true; to('ask'); },
  reco() { G.s.dec = 'otc'; world.shelf(BAYS.length - 1, 1100); to('pick'); }, refer(v) { G.s.dec = v; finishOtc(); }, adv(v) { G.s.adv = +v; sfx.tap(); pay(); },
  key(v) { const p = G.s.pay; p.typed = v === 'c' ? '' : v === 'b' ? p.typed.slice(0, -1) : (p.typed + v).replace(/^0+/, '').slice(0, 5); p.msg = null; sfx.tap(); draw(); },
  total() {
    const p = G.s.pay, v = +p.typed, ok = v === p.total; if (!p.typed) return; if (!p.tries++) { p.first = v; p.ok[0] = ok; } (ok ? sfx.good : sfx.bad)();
    if (!ok && p.tries < 2) { p.typed = ''; p.msg = () => t('again2'); return draw(); }
    p.step = 1; p.tries = 0; p.msg = ok ? null : () => `${t('real')} <strong>${money(p.total)}</strong>`; world.setCash(p.notes); talk(line('here'), 1800); draw();
  },
  till(v) { const p = G.s.pay; if (p.hand.length < 24) p.hand.push(+v); p.hand.sort((a, b) => b - a); p.msg = null; sfx.tap(); draw(); }, untill(_, el) { G.s.pay.hand.splice(+el.dataset.i, 1); sfx.tap(); draw(); },
  give() { const p = G.s.pay, v = p.hand.reduce((a, b) => a + b, 0), ok = v === p.cash - p.total; if (!p.tries++) { p.gave = v; p.ok[1] = ok; } if (!ok && G.lv === 0 && p.tries < 2) { sfx.bad(); p.hand = []; p.msg = () => `${t('tryA')} ${t('hintC')}`; return draw(); } settle(); },
  tab(v) { G.s.k = +v; draw(); }, bay(v) { const b = Math.max(0, Math.min(BAYS.length - 1, world.bay + +v)); world.shelf(b, 450); draw(); },
  rx() { open(`<div class="paper" tabindex="0" role="button" data-a="zoom" aria-label="${t('zoom')}"></div>${G.s?.it ? orderNote() : ''}<button class="main" data-a="close">${t('close')}</button>`, 'rx'); dlg.querySelector('.paper').append(drawRx(cs(), 1.6)); },
  q(v) { held.q = Math.max(1, Math.min(9, held.q + +v)); sfx.tap(); sheet.querySelector('output').textContent = held.q; }, put() { held = null; world.drop(); to('pick'); }, callOos() { G.s.outCall = true; sfx.ring(); draw(); },
  aside() { const s = G.s, k = s.it.findIndex(it => it.p === s.out); s.k = k < 0 ? s.k : k; held = { id: null, q: 0, aside: s.out }; act.add(); },
  add() { const s = G.s; s.given[s.k] = held; held = null; world.drop(); sfx.box(); if (cs().say) { world.setTray(s.given); if (cs().refer) return finishOtc(); world.front(900); return to('advise'); } const n = s.given.findIndex(g => !g); world.setTray(s.given.filter(g => g?.id)); if (n < 0) { world.desk(1000); to('check'); } else { s.k = n; to('pick'); } },
  change(v) { G.s.k = +v; world.shelf(byId[G.s.given[+v].id || G.s.given[+v].aside].bay, 1000); to('pick'); },
  hand: pay, next() { if (G.inf) { for (const g of G.s.given) if (g?.id && Math.random() < .35) runOut(g.id); return G.inf.line.length || G.inf.coming ? serve() : rest(); } if (G.i + 1 < G.ids.length) { G.i++; begin(); } else { const sc = Math.round(G.res.reduce((a, r) => a + r.pts, 0) / G.res.length); store.best = { ...store.best, [G.lv]: Math.max(sc, store.best?.[G.lv] || 0) }; save(); world.leave(); world.setTray([]); to('end'); } },
};
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) act[b.dataset.a](b.dataset.v, b); else if (e.target === dlg) dlg.close(); });
addEventListener('keydown', e => {
  if (dlg.open || $('#law').open) return; const z = e.target.closest?.('.paper'); if (z && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); act.zoom(0, z); }
  if ((scene === 'pick' || (scene === 'task' && G.inf.task.k === 'ord')) && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) act.bay(e.key === 'ArrowLeft' ? -1 : 1);
  if (scene === 'pay' && G.s.pay.step === 0) { if (/^[0-9]$/.test(e.key)) act.key(e.key); else if (e.key === 'Backspace') act.key('b'); else if (e.key === 'Enter' && !e.target.closest?.('button')) act.total(); }
  if (scene === 'tourShelf' && /^Arrow(Left|Right)$/.test(e.key)) act.bay(e.key === 'ArrowLeft' ? -1 : 1);
  if (scene === 'tourDrug') { if (e.key === 'Escape') act.tourBack(); else if (/^Arrow(Left|Right)$/.test(e.key)) act.seeNext(e.key === 'ArrowLeft' ? -1 : 1); }
  if ((scene === 'hold' || scene === 'out') && e.key === 'Escape') act.put(); if (scene === 'read' && /^[1-5]$/.test(e.key)) sheet.querySelectorAll('.opts button')[e.key - 1]?.click();
});

// A new version reloads the page: keep the shift
const hot = window.claude?.hot; hot?.snapshot?.(() => ({ G: G && scene !== 'menu' ? { lv: G.lv, i: G.i, ids: G.ids, out: G.out, res: G.res, tk: G.tk, post: G.post?.ok && G.post, inf: G.inf && { ...G.inf, task: null, last: null } } : null, end: scene === 'end' }));
const kept = new Promise(r => { if (hot?.ready) { hot.ready(d => r(d || {})); setTimeout(() => r({}), 2500); } else r(hot?.data || {}); });

// The learning-only notice covers the game until the player accepts it, and stays one tap away on the menu
function notice() {
  const d = $('#law'); d.innerHTML = `<button class="alt" data-a="lawLang" lang="${lang === 'ar' ? 'en' : 'ar'}">${lang === 'ar' ? 'English' : 'عربي'}</button><h1>${t('law')}</h1><p><b>${t('law2')}</b></p><p>${t('law1')}</p><div><h2>${t('own')}</h2><p>${t('own1')}</p></div><button class="main" data-a="lawOk">${t('lawOk')}</button>`;
  if (!d.open) d.showModal(); d.scrollTop = 0;
}
$('#law').addEventListener('cancel', e => { if (!store.law) e.preventDefault(); });

draw(); if (!store.law) notice();
(async () => {
  try {
    const progress = p => { ready = p; const i = $('.load i'); if (i) i.style.width = p * 100 + '%'; };
    const fonts = Promise.race([Promise.all([...FONTS.map(f => document.fonts.load(`40px "${f}"`, /Ruqaa/.test(f) ? 'قرص' : 'Tab')), ...[400, 600, 700, 800].flatMap(w => [document.fonts.load(`${w} 40px Alexandria`, 'Ab'), document.fonts.load(`${w} 40px Alexandria`, 'صيدلية')])]), new Promise(r => setTimeout(r, 6000))]).catch(() => { });
    const { createWorld } = await import('./world.js'); await fonts; progress(.1);
    const q = matchMedia('(pointer:fine)').matches && innerWidth > 820 && !window.__low;
    world = await createWorld($('#view'), { high: q, progress, onBay: () => (scene === 'pick' || (scene === 'task' && G.inf.task.k === 'ord') || scene === 'tourShelf') && draw(), onPick: picked, onShelf: b => { if (scene === 'tour') { sfx.tap(); act.tourBay(b); } } });
    const d = await kept; if (d.G?.ids?.every(i => ALL.some(c => c.id === i))) { G = { ...d.G, s: null }; if (d.end) scene = 'end'; else { G.res.length = Math.min(G.res.length, G.i); if (G.inf) { showLine(); if (G.inf.idle || G.i < 0) { world.setOut(G.inf.outs); scene = 'quiet'; return draw(); } } return begin(); } }
  } catch (e) { console.error(e); failed = true; }
  draw();
})();
window.__game = { get world() { return world; }, get G() { return G; }, get scene() { return scene; }, act, pick: picked, tick };
