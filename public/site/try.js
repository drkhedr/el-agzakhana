// The "read one yourself" prescriptions. Texts are in the page, in <script type="application/json" id="rx">
const T = JSON.parse(document.getElementById('rx').textContent), box = document.getElementById('quiz'), pic = document.getElementById('paper');
let n = 0;
function draw() {
  const q = T.list[n]; pic.src = q.img; pic.alt = q.alt; box.textContent = '';
  const h = document.createElement('h3'), list = document.createElement('div'), why = document.createElement('p'); h.textContent = T.ask; list.className = 'ans'; why.className = 'why'; why.setAttribute('role', 'status');
  q.options.forEach((text, i) => {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = text; list.append(b);
    b.onclick = () => {
      [...list.children].forEach((x, k) => { x.disabled = true; if (k === q.right || k === i) { x.className = k === q.right ? 'yes' : 'no'; const m = document.createElement('b'); m.textContent = k === q.right ? T.yes : T.no; x.prepend(m); } });
      why.textContent = q.why;
      if (n < T.list.length - 1) { const m = document.createElement('button'); m.type = 'button'; m.className = 'more'; m.textContent = T.more; m.onclick = () => { n++; draw(); box.querySelector('button').focus({ preventScroll: true }); }; box.append(m); m.focus({ preventScroll: true }); }
      else { const a = document.createElement('a'); a.className = 'btn'; a.href = T.play; a.textContent = T.go; a.style.justifySelf = 'start'; box.append(a); }
    };
  });
  box.append(h, list, why);
}
draw();
