// The developer's list of player messages. The key is in the part of the link after #, which browsers never send to a server with the page.
const key = new URLSearchParams(location.hash.slice(1)).get('key') || '', $ = id => document.getElementById(id);
const TABS = [['New', m => !m.done], ['Bugs', m => !m.done && m.kind === 'bug'], ['Features', m => !m.done && m.kind === 'idea'], ['Done', m => m.done]];
let list = [], tab = 0;
const call = async (method, body) => {
  const r = await fetch('/api/feedback', { method, headers: { Authorization: `Bearer ${key}`, ...(body && { 'Content-Type': 'application/json' }) }, body: body && JSON.stringify(body) });
  if (!r.ok) throw new Error(r.status === 401 ? 'key' : 'fail'); return r.json();
};
const el = (tag, text, cls = '') => { const e = document.createElement(tag); e.textContent = text; e.className = cls; return e; }; // players' text is only ever set as text, never as HTML
const problem = e => { $('state').textContent = e.message === 'key' ? 'This page opens only with your private link.' : 'That didn’t work. Check your connection and reload the page.'; };
function draw() {
  $('tabs').replaceChildren(...TABS.map(([name, f], i) => { const b = el('button', `${name} (${list.filter(f).length})`); b.setAttribute('aria-pressed', i === tab); b.onclick = () => { tab = i; draw(); }; return b; }));
  const shown = list.filter(TABS[tab][1]); $('state').textContent = shown.length ? '' : 'Nothing here.';
  $('list').replaceChildren(...shown.map(m => {
    const li = el('li', ''), head = el('small', ''), text = el('p', m.text), row = el('div', '', 'row'), done = el('button', m.done ? 'Move back to new' : 'Mark as done'), del = el('button', 'Delete', 'del');
    text.dir = 'auto';
    head.append(el('span', m.kind === 'bug' ? 'Bug' : 'Feature', `kind ${m.kind}`), ` · ${new Date(m.at).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' })} · ${m.lang === 'ar' ? 'Arabic' : 'English'} page`);
    done.onclick = async () => { done.disabled = true; try { await call('PATCH', { id: m.id, done: !m.done }); m.done = !m.done; draw(); } catch (e) { done.disabled = false; problem(e); } };
    del.onclick = async () => {
      if (!del.classList.contains('sure')) { del.classList.add('sure'); del.textContent = 'Tap again to delete'; return; }
      del.disabled = true; try { await call('DELETE', { id: m.id }); list = list.filter(x => x !== m); draw(); } catch (e) { del.disabled = false; problem(e); }
    };
    row.append(done, del); li.append(head, text, ...(m.device ? [el('small', m.device)] : []), row); return li;
  }));
}
try { if (!key) throw new Error('key'); ({ list } = await call('GET')); draw(); } catch (e) { problem(e); }
addEventListener('hashchange', () => { if (/key=/.test(location.hash)) location.reload(); });
