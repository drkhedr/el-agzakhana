// Realistic patients: Microsoft Rocketbox avatars (MIT), loaded one at a time and shared by their copies
import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const CAST = {
  man: ['male_adult_15', 'business_male_06', 'male_adult_07'], older: ['male_adult_13', 'business_male_07', 'male_adult_03'], lady: ['female_adult_06', 'female_adult_07'], woman: ['female_adult_02', 'female_adult_06'], elder: ['male_adult_05', 'male_adult_03'],
  young: ['female_adult_11', 'female_adult_07'], mother: ['female_adult_10'], girl: ['female_child_02'], boy: ['male_child_01'],
};
// Models ship as base64 inside .json, because public links do not serve binary files
export const bytes = async path => { const r = await fetch(new URL(path, import.meta.url)); if (!r.ok) throw new Error(path); return Uint8Array.from(atob((await r.json()).b64), c => c.charCodeAt(0)).buffer; };
// Textures go through plain images: the page may not fetch() blob: addresses
const files = new Map(), gltf = new GLTFLoader().register(parser => { parser.textureLoader = new T.TextureLoader(); return { name: 'plain_images' }; });
export const model = id => { if (!files.has(id)) files.set(id, bytes(`./models/${id}.json`).then(b => gltf.parseAsync(b, '')).catch(e => { files.delete(id); throw e; })); return files.get(id); };

let clips;
const moves = () => clips ||= bytes('./models/moves.json').then(b => {
  const len = new DataView(b).getUint32(0, true), head = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, len))), raw = new Int16Array(b, 4 + len), out = {};
  for (const sex in head) { out[sex] = {}; for (const name in head[sex]) { const c = head[sex][name]; let o = c.o; out[sex][name] = new T.AnimationClip(name, c.d, c.b.map(([bone, n]) => { const v = new Float32Array(n * 4); for (let i = 0; i < v.length; i++) v[i] = raw[o++] / 32767; return new T.QuaternionKeyframeTrack(bone.replace(/ /g, '_') + '.quaternion', Float32Array.from({ length: n }, (_, i) => n < 2 ? 0 : i / (n - 1) * c.d), v); })); } }
  return out;
});

async function body(id) {
  const [g, m] = await Promise.all([model(id), moves()]), root = g.scene, sex = /female/.test(id) ? 'female' : 'male', faces = [];
  root.traverse(o => {
    if (!o.isMesh) return; o.frustumCulled = false; o.castShadow = true; o.receiveShadow = true; const k = o.material;
    if (k.map) k.map.anisotropy = 4; k.metalness = 0; k.envMapIntensity = .9;
    if (k.transparent) { k.transparent = false; k.alphaTest = .4; k.side = T.DoubleSide; k.depthWrite = true; o.castShadow = false; }
    if (o.morphTargetDictionary) faces.push(o);
  });
  const mixer = new T.AnimationMixer(root), act = {}, set = m[sex]; for (const n in set) { act[n] = mixer.clipAction(set[n]); if (n === 'talk' || n === 'idle_look_around') act[n].setLoop(T.LoopPingPong, Infinity); }
  let now = null; const play = (n, fade = .35) => { const a = act[n]; if (!a || a === now) return; a.reset().play(); if (now && fade) { a.crossFadeFrom(now, fade, false); } else if (now) now.stop(); now = a; };
  const want = {}, have = {}, face = (n, v) => { want[n] = v; };
  play('idle_breathe', 0); mixer.update(Math.random() * 2); let blink = 1 + Math.random() * 3;
  const apply = () => { for (const o of faces) for (const n in o.morphTargetDictionary) { const v = have[n.replace(/^AK_\d+_/, '')]; if (v !== undefined) o.morphTargetInfluences[o.morphTargetDictionary[n]] = v; } };
  return { root, play, mood(x) { face('MouthSmileLeft', x === 'happy' ? .55 : .06); face('MouthSmileRight', x === 'happy' ? .5 : .06); face('MouthFrownLeft', x === 'sad' ? .6 : 0); face('MouthFrownRight', x === 'sad' ? .6 : 0); face('BrowInnerUp', x === 'sad' ? .8 : x === 'happy' ? .25 : 0); },
    update(dt) { mixer.update(dt); blink -= dt; const shut = blink < 0 ? 1 - Math.abs(blink + .08) / .08 : 0; if (blink < -.16) blink = 2 + Math.random() * 3.5; want.EyeBlinkLeft = want.EyeBlinkRight = Math.max(0, shut); for (const n in want) { const f = /Blink/.test(n) ? 1 : Math.min(1, dt * 5); have[n] = (have[n] || 0) + (want[n] - (have[n] || 0)) * f; } apply(); } };
}

// One entry per avatar, so a queue shows different people
const ready = new Map();
export function cast(kind, busy = []) {
  const child = kind === 'girl' || kind === 'boy', main = child || kind === 'baby' ? 'mother' : kind, ids = CAST[main] || CAST.man, free = ids.filter(i => !busy.includes(i)), pool = free.length ? free : Object.values(CAST).slice(0, 6).flat().filter(i => !busy.includes(i));
  const id = pool[Math.floor(Math.random() * pool.length)] || ids[0], key = child ? `${id}+${kind}` : id;
  return { id, key, load() {
    if (!ready.has(key)) ready.set(key, (async () => {
      const g = new T.Group(), parts = [await body(id)]; g.add(parts[0].root);
      if (child) { const k = await body(CAST[kind][0]); k.root.position.set(.46, 0, .1); k.root.rotation.y = -.12; k.root.scale.setScalar(.92); g.add(k.root); parts.push(k); }
      g.visible = false; g.userData = { id, parts, play: (n, f) => parts.forEach(p => p.play(n, f)), mood: m => parts.forEach(p => p.mood(m)), update: dt => parts.forEach(p => p.update(dt)) }; return g;
    })().catch(e => { ready.delete(key); throw e; }));
    return ready.get(key);
  } };
}
