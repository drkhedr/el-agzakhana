// Player names: how they are cleaned, and which are refused. The game uses this file while the player types, and the
// leaderboard server (worker/leaderboard.js) uses it again on everything it receives, because a browser can send anything.
export const NAME_MAX = 20;

// Only Latin and Arabic letters, digits, spaces and . ' - are kept. That removes HTML, emoji, invisible and direction-changing
// characters, and letters from other alphabets that look like Latin ones. A title is dropped, because patients already say "Dr."
const NOT_ALLOWED = /[^A-Za-zÀ-ÖØ-öø-ɏ\u0621-\u063a\u0641-\u0652\u0670پچژڤکگی0-9٠-٩ .'\-]/g;
export const tidyName = s => String(s ?? '').slice(0, 200).normalize('NFKC').replace(/[\u2018\u2019]/g, "'").replace(/\s/g, ' ').replace(NOT_ALLOWED, '').replace(/([ .'\-])[ .'\-]*\1/g, '$1').trim()
  .replace(/^(?:(?:dr|doctor|prof)(?:\.\s*|\s+))+/i, '').replace(/^(?:د\s*\.\s*|دكتور[ةه]?\s+)+/, '').slice(0, NAME_MAX).trim();

// The blocked words. Repeated letters, digits used as letters (sh1t) and split words (s h i t) are caught without listing them.
// A split word counts only when a piece is one or two letters long, so "أنس كساب" is fine and "شر موطة" is not.
// Spelling: [_] is the space between two full words, [ou] is one of these letters, and ? after a letter or a [group] means that it may be missing.
// Arabic is written without hamza on alef, with ه for ة and ي for ى.

// Blocked anywhere in a name, so they must not appear inside ordinary names
const ANYWHERE = `
  fuck phuck fck motherf bitch biatch cunt nigger nigga fagg?ot whore pornh asshole dickhead blowjob handjob cumshot bullshit pedophil paedophil hitler xnxx xvideo
  sh[ae]?rm[ou][ou]?[td] shar[ae]m[ei][ei]?t k[ou]s[ou]?mm?[aei]?k k[ou]s[ou]?mm?[ou]h?a? k[ou]s[ou]?(kh|5)t m[eio]?tnak m[ae]?ny[ou][ou]?k man[iy][ou][ou]?k m[aeou]?3arr?[ae]?s 2o7b ga7b qa7b 
  شرموط شرميط شراميط متناك متناق منيوك كسا?مك كسا?مه كسا?ختك كسا?بوك معرص تعريص قحبه قحاب لبوه طيز سكس مومس عاهره هتلر
  نيكك نيكمك انيكم متنيك يابنال ابن[_]المتن ابن[_]الكلب بنت[_]الكلب ولاد[_]الكلب ابن[_]الوسخ بنت[_]الوسخ ابن[_]الحرام ابن[_]الشر`;

// Blocked only as a whole word, because the letters also appear in ordinary names (خول in خولة, nazi in Nazih, ass in Bassem)
const WHOLE = `
  ass arse dick dicks cock cocks sex sexy seks rape rapist slut sluts fag fags pussy penis vagina boobs tits cum milf hentai porn porno xxx anal anus dildo horny nude nudes shit shitty shyt shet fuk fuq bastard wanker retard nazi
  k[ou]s k[ou]ss k[ou]s[ou]m khawal khawalat 5awal 5awl khwal 3ars 3arsa 3rs a7a a7eh a7eeh t[eiy][ei]?z 6[ei][ei]?z z[eo]b z[eo]bb?[iy] z[eo]br z[eo]br[iy] labwa lbwa neek nayek anikak aneekak kalb 7[ou]mar 7mar khara khra 5ara 5ra wes5 wes5a weskha da3esh daesh
  خول خولات عرص كس كسك كسم كسمين زب زبي زبك زبر زوبر نيك انيك نايك نياك ينيك احا احيه خرا خره وسخ وسخه كلب كلبه حمار حماره حيوان خنزير زفت زاني زانيه شاذ مخنث داعش ارهابي غبي حقير حقيره`;

const SEP = "[ .'\\-]", plain = s => s.toLowerCase().normalize('NFKD').replace(/[\p{M}ـ]/gu, '').replace(/[٠-٩]/g, d => d.charCodeAt(0) - 1632)
  .replace(/[أإآٱ]/g, 'ا').replace(/[ىیئ]/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ک/g, 'ك').replace(/پ/g, 'ب').replace(/ڤ/g, 'ف').replace(/[چگ]/g, 'ج').replace(/ژ/g, 'ز');
const LEET = { 0: 'o', 1: 'i', 3: 'e', 4: 'a', 5: 's', 7: 't', 8: 'b', 9: 'g' }, leet = s => s.replace(/[01345789]/g, d => LEET[d]);

// One word becomes a pattern in which every letter may be repeated, with `gap` allowed between letters
function pattern(word, gap) {
  const atoms = word.match(/(?:\[[^\]]+\]|\([^)]+\)|.)\??/gu), runs = [];
  for (const a of atoms) { const last = runs.at(-1); if (last?.a === a && !a.endsWith('?') && a.length === 1) last.n++; else runs.push({ a, n: 1 }); }
  return runs.map(({ a, n }, i) => { const may = a.endsWith('?'), x = may ? a.slice(0, -1) : a; return `(?:${i ? gap : ''}${Array(n).fill(x).join(gap)}(?:${gap}${x})*)${may ? '?' : ''}`; }).join('');
}
const list = s => s.trim().split(/\s+/), START = '(?:^|[ _.\'\\-])(?:ال|يا)?', END = '(?=$|[ _.\'\\-])';
// A whole word is found written normally, or with something between all of its letters
const whole = w => `${START}(?:${pattern(w, '')}|${pattern(w, `${SEP}+`)})${END}`;
const BLOCKED = new RegExp([...list(ANYWHERE).map(w => pattern(w, `(?:${SEP}|\\d(?=[ء-ي]))*`)), ...list(WHOLE).map(whole)].join('|'), 'u');

const forms = s => { const p = plain(s).replace(/([^ .'\-]{3})[ .'\-]+(?=[^ .'\-]{3})/g, '$1_'); return [...new Set([p, leet(p)])]; };
export const isRude = name => forms(name).some(f => BLOCKED.test(f));
// Words that the developer adds on the private page. They are matched as whole words
export const wordKey = s => plain(tidyName(s)).replace(/[.'\-]/g, ' ').replace(/\s+/g, ' ').trim();
export const hasWord = (name, key) => forms(name).some(f => new RegExp(whole(key.replace(/ /g, '')), 'u').test(f) || ` ${f.replace(/[_.'\-]/g, ' ')} `.includes(` ${key} `));

export function nameOk(name) {
  if (typeof name !== 'string' || name !== tidyName(name) || (name.match(/\p{L}/gu) || []).length < 2) return false;
  if (/\p{M}{3}/u.test(name) || (name.match(/\p{N}/gu) || []).length > 4 || /\.(com|net|org|co|me|io|eg)\b|\bwww\b/i.test(name)) return false;
  return !isRude(name);
}
