// What a sale is worth on the leaderboard. The game and the leaderboard server (worker/) both use this file,
// so the server can work a total out again instead of trusting the number a browser sends.
import './checks.js';
import { KEEP, CASES, OTC, byId, same, packsNeeded } from './data.js';

const find = id => CASES.find(c => c.id === id) || OTC.find(c => c.id === id);
export const LEVELS = ['0', '1', '2', 'inf'];
const right = (it, id, q) => (id === it.p || (!KEEP[it.p] && same(byId[it.p], byId[id]))) && q === packsNeeded(it.sig, byId[id]);

// lines: [[product id, packs], ...]. Returns the value in EGP, or null when a line is not right for this patient
export function saleValue(caseId, lines) {
  const c = find(caseId); if (!c || !Array.isArray(lines) || !lines.length || lines.some(l => !Array.isArray(l) || !Object.hasOwn(byId, l[0]))) return null;
  if (c.say) return lines.length === 1 && lines[0][1] === 1 && !c.refer && c.ok.some(k => k === lines[0][0] || same(byId[k], byId[lines[0][0]])) ? byId[lines[0][0]].egp : null;
  // A contraindicated line only counts as the medicine the doctor changed it to
  const left = c.it.map((it, i) => c.bad?.k === i ? c.bad.fix : it); let v = 0;
  for (const [id, q] of lines) { const i = left.findIndex(it => right(it, id, q)); if (i < 0) return null; left.splice(i, 1); v += q * byId[id].egp; }
  return v;
}

// sales: [[case id, lines], ...] for one shift. Returns the shift's value, or null when such a shift is not possible
export function shiftValue(lv, sales) {
  if (!LEVELS.includes(lv) || !Array.isArray(sales) || !sales.length || sales.length > 500 || sales.some(s => !Array.isArray(s))) return null;
  if (lv !== 'inf') {
    const cs = sales.map(s => find(s[0])), otc = cs.filter(c => c?.say).length;
    if (cs.some(c => !c || c.lv !== +lv) || new Set(cs).size !== cs.length || otc > (lv === '0' ? 0 : 2) || cs.length - otc > (lv === '0' ? 5 : 3)) return null;
  }
  let v = 0; for (const [id, lines] of sales) { const x = saleValue(id, lines); if (x === null) return null; v += x; }
  return v;
}
