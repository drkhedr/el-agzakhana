// The developer's list of leaderboard names. It uses the same key as the messages, from the part of the link after #
const key = new URLSearchParams(location.hash.slice(1)).get('key') || '', $ = id => document.getElementById(id);
const LEVELS = { 0: 'Trainee', 1: 'Pharmacist', 2: 'Expert', inf: 'Infinity' };
const el = (tag, text, cls = '') => { const e = document.createElement(tag); e.textContent = text; e.className = cls; return e; }; // players' names are only ever set as text, never as HTML
const problem = e => { $('nstate').textContent = e.message === 'key' ? 'This page opens only with your private link.' : e.message === 'word' ? 'Type a word of at least two letters or digits.' : 'That didn’t work. Check your connection and try again.'; };
async function call(body) {
  const r = await fetch('/api/names', { method: body ? 'POST' : 'GET', headers: { Authorization: `Bearer ${key}`, ...(body && { 'Content-Type': 'application/json' }) }, body: body && JSON.stringify(body) });
  const d = await r.json().catch(() => ({})); if (!r.ok) throw new Error(d.error || 'fail'); return d;
}
// A button that changes something. `sure` is the text that asks for a second tap
function button(label, cls, body, sure) {
  const b = el('button', label, cls);
  b.onclick = async () => {
    if (sure && !b.classList.contains('sure')) { b.classList.add('sure'); b.textContent = sure; return; }
    b.disabled = true; try { draw(await call(body)); } catch (e) { b.disabled = false; problem(e); }
  };
  return b;
}
function draw({ players, blocked }) {
  $('nstate').textContent = players.length ? '' : 'Nobody is on the leaderboard.';
  $('players').replaceChildren(...players.map(p => {
    const li = el('li', ''), name = el('p', p.name, 'name'), row = el('div', '', 'row'); name.dir = 'auto';
    row.append(button('Delete', 'del', { action: 'delete', player: p.player }, 'Tap again to delete'), button('Delete and block', 'del', { action: 'block', player: p.player }, 'Tap again to block'));
    li.append(name, el('small', `${p.scores.map(([lv, v]) => `${LEVELS[lv]} ${v} EGP`).join(' · ')} · ${new Date(p.at).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' })}`), ...(p.hidden ? [el('small', 'Already hidden from players by the word filter', 'kind bug')] : []), row); return li;
  }));
  $('blocked').replaceChildren(...blocked.map(b => { const li = el('li', '', 'line'), s = el('span', b.label); s.dir = 'auto'; li.append(s, el('small', b.kind === 'word' ? 'Word' : 'Name'), button('Allow again', '', { action: 'unblock', kind: b.kind, value: b.value })); return li; }));
}
$('word').onsubmit = async e => { e.preventDefault(); try { draw(await call({ action: 'word', word: $('w').value })); $('w').value = ''; } catch (x) { problem(x); } };
// Two parts on one page, so that one private link opens both
const show = part => { for (const a of document.querySelectorAll('[data-part]')) { a.setAttribute('aria-current', a.dataset.part === part); $(a.dataset.part).hidden = a.dataset.part !== part; } };
for (const a of document.querySelectorAll('[data-part]')) a.onclick = e => { e.preventDefault(); show(a.dataset.part); };
show('messages');
try { if (!key) throw new Error('key'); draw(await call()); } catch (e) { problem(e); }
