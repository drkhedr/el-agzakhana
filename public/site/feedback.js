// The feature request and bug report form. Texts are in the page, in <script type="application/json" id="tellText">
const T = JSON.parse(document.getElementById('tellText').textContent), form = document.getElementById('tell'), told = document.getElementById('told'), msg = form.elements.text;
const label = form.querySelector('.q'), dev = document.getElementById('dev'), send = form.querySelector('.btn');
const say = (key, bad) => { told.textContent = T[key]; told.className = bad ? 'bad' : ''; };
const kind = () => { const k = form.elements.kind.value; label.textContent = label.dataset[k]; dev.hidden = k !== 'bug'; };
form.addEventListener('change', kind); kind();
form.addEventListener('submit', async e => {
  e.preventDefault(); if (send.disabled) return;
  if (msg.value.trim().length < 5) { say('short', true); return msg.focus(); }
  send.disabled = true; say('sending');
  try {
    const r = await fetch('/api/feedback', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ kind: form.elements.kind.value, text: msg.value, website: form.elements.website.value, lang: document.documentElement.lang }) });
    const b = await r.json();
    if (b.ok) { msg.value = ''; say('ok'); } else say(b.error === 'slow' || b.error === 'full' ? b.error : 'fail', true);
  } catch { say('fail', true); }
  send.disabled = false;
});
