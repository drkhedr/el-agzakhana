// Player names. The game tidies a name with this file, and the leaderboard server checks it again.
export const NAME_MAX = 20;

// Patients already say "Dr.", so a title typed with the name is dropped
export const tidyName = s => String(s ?? '').normalize('NFKC').replace(/[^\p{L}\p{M}\p{N} .'\-]/gu, '').replace(/\s+/g, ' ').trim()
  .replace(/^(?:dr|doctor|prof)(?:\.\s*|\s+)/i, '').replace(/^(?:د\s*\.\s*|دكتوره?\s+|دكتورة\s+)/, '').slice(0, NAME_MAX).trim();

// To take a name off the leaderboard, add it here in lower case: matching names stop showing as soon as the site updates.
// ANY matches inside a longer name. WORD matches only a whole word, because the letters also appear in ordinary names.
const ANY = ['fuck', 'bitch', 'cunt', 'nigg', 'faggot', 'whore', 'porn', 'asshole', 'hitler', 'sharmout', 'sharmot', 'sharmut', 'kosomak', 'kosomk', 'kosomek', 'kusomak', 'khawal', 'metnak', 'motnak',
  'شرموط', 'متناك', 'منيوك', 'كسمك', 'كسامك', 'كس امك', 'كسختك', 'كس اختك', 'عرص', 'لبوه', 'ابن الكلب', 'ابن المتن', 'قحبه'];
const WORD = ['shit', 'shitty', 'nazi', 'ass', 'dick', 'cock', 'sex', 'sexy', 'rape', 'slut', 'fag', 'pussy', 'penis', 'kos', 'kuss', 'a7a', 'zeb', 'zebi', '3ars', 'ars', 'labwa', 'isis', 'خول', 'زاني', 'كس', 'زب', 'زبي', 'طيز', 'احا', 'نيك', 'سكس', 'داعش', 'وسخ', 'حمار', 'كلب', 'زفت'];

const plain = s => s.toLowerCase().normalize('NFKD').replace(/[\p{M}ـ'\-]/gu, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');
const leet = s => s.replace(/[013457]/g, d => ({ 0: 'o', 1: 'i', 3: 'e', 4: 'a', 5: 's', 7: 't' })[d]);
const once = s => s.replace(/(.)\1+/gu, '$1');

export function nameOk(name) {
  if (typeof name !== 'string' || name !== tidyName(name) || !/\p{L}/u.test(name)) return false;
  if (/\p{M}{3}/u.test(name) || (name.match(/\p{N}/gu) || []).length > 4 || /\.(com|net|org|co|me|io|eg)\b/i.test(name)) return false;
  const p = plain(name), forms = [p, leet(p)].flatMap(f => [f, once(f)]);
  return !forms.some(f => { const words = f.split(/[ .]+/), tight = words.join(''); return ANY.some(w => f.includes(w) || (w.length > 3 && (/^[a-z]/.test(w) || words.every(x => x.length < 2)) && tight.includes(w))) || WORD.some(w => words.includes(w) || tight === w); });
}
