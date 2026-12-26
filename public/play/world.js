// The 3D pharmacy. The player stands at z = 0: customers are towards -z, the medicine wall is towards +z.
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { bytes, cast, model } from './people.js';
import * as X from './textures.js';
import { PRODUCTS, BAYS, byId, CASH } from './data.js';

const BAY = 1.36, N = BAYS.length, HALF = N * BAY / 2, ROWS = [1.92, 1.52, 1.12, .72], WALL = 1.86;
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
export const bayX = i => ((N - 1) / 2 - i) * BAY;

export async function createWorld(el, { high, onPick, onBay, onShelf, progress }) {
  const R = new T.WebGLRenderer({ canvas: el, antialias: true, powerPreference: 'high-performance' });
  R.toneMapping = T.NeutralToneMapping; R.toneMappingExposure = .84; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.shadowMap.autoUpdate = false;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let dpr = Math.min(devicePixelRatio || 1, 2), shown = dpr; R.setPixelRatio(dpr);
  const S = new T.Scene(), cam = new T.PerspectiveCamera(50, 1, .05, 40); cam.rotation.order = 'YXZ'; S.add(cam);
  const pm = new T.PMREMGenerator(R); S.background = new T.Color('#c99c80');
  const file = f => new URL(`./tex/${f}`, import.meta.url).href, photos = {}, img = async (n, rx = 1, ry = 1, color = true) => { const t = await new T.TextureLoader().loadAsync(file(n)); if (color) t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8; return t; };
  await Promise.all([['street', 'street.jpg'], ['wood', 'wood.jpg'], ['woodN', 'wood_n.jpg', 0], ['woodR', 'wood_r.jpg', 0], ['floor', 'floor.jpg'], ['floorN', 'floor_n.jpg', 0], ['floorR', 'floor_r.jpg', 0], ['stone', 'stone.jpg'], ['sign', 'sign.png']].map(async ([k, f, c = 1]) => { photos[k] = await img(f, 1, 1, !!c); }));
  photos.wood.colorSpace = T.SRGBColorSpace; const faceL = new T.SpotLight('#f4f7ff', 5, 4, .55, 1, 1.2); faceL.position.set(-.7, 2.1, .2); faceL.target.position.set(0, 1.4, -1.6); S.add(faceL, faceL.target);
  { const b = await bytes('./tex/room.json'), t = new T.DataTexture(new Uint16Array(b), 128, 64, T.RGBAFormat, T.HalfFloatType); t.mapping = T.EquirectangularReflectionMapping; t.magFilter = t.minFilter = T.LinearFilter; t.needsUpdate = true; S.environment = pm.fromEquirectangular(t).texture; S.environmentIntensity = .8; }
  const pause = () => new Promise(r => setTimeout(r));

  const tex = (c, rx = 1, ry = 1) => { const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8; return t; };
  const M = (color, roughness = .7, metalness = 0, x = {}) => new T.MeshStandardMaterial({ color, roughness, metalness, ...x });
  const mesh = (geo, mat, x = 0, y = 0, z = 0, o = S, sh = 3) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = !!(sh & 1); m.receiveShadow = !!(sh & 2); o.add(m); return m; };
  // Photo materials keep their real size on every box, with the grain along the longer side
  const box = (w, h, d, mat, x, y, z, o, sh, r = .004) => {
    const geo = new RoundedBoxGeometry(w, h, d, 2, Math.min(r, h / 2.1, d / 2.1, w / 2.1)), k = mat.userData.scale; if (k) { const uv = geo.attributes.uv, n = uv.count / 6, ou = seed = (seed + .37) % 1, ov = ou * 7 % 1; for (let i = 0; i < uv.count; i++) { const f = Math.floor(i / n), [a, b] = f < 2 ? [d, h] : f < 4 ? [w, d] : [w, h], u = uv.getX(i) * a * k, v = uv.getY(i) * b * k; b > a ? uv.setXY(i, v + ou, u + ov) : uv.setXY(i, u + ou, v + ov); } }
    return mesh(geo, mat, x, y, z, o, sh);
  };
  const walnut = M('#d6d4d6', 1, 0, { map: photos.wood, normalMap: photos.woodN, roughnessMap: photos.woodR, normalScale: new T.Vector2(.6, .6) }), walnutV = walnut; walnut.userData.scale = .9; let seed = 0;
  const plaster = tex(X.plaster(), 5, 2), brass = M('#c79a4b', .3, 1), cream = M('#d9dad8', .92, 0, { bumpMap: plaster, bumpScale: .6 }), dark = M('#15191a', .38), white = M('#f2f0ea', .6), teal = M('#1b3a9c', .36);
  const lit = (c, k = 1) => new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k), toneMapped: true });
  const plane = (w, h, mat, x, y, z, ry = 0, o = S) => { const m = mesh(new T.PlaneGeometry(w, h), mat, x, y, z, o, 2); m.rotation.y = ry; return m; };
  progress(.15); await pause();

  // Room
  const floor = plane(9.9, 9, M('#fff', .62, 0, { map: photos.floor, normalMap: photos.floorN, roughnessMap: photos.floorR, normalScale: new T.Vector2(.5, .5) }), 0, 0, -2.2); floor.rotation.x = -Math.PI / 2; for (const k of ['floor', 'floorN', 'floorR']) photos[k].repeat.set(5, 4.5);
  const ceil = plane(9.9, 9, M('#f1e9d9', .95), 0, 3, -2.2); ceil.rotation.x = Math.PI / 2;
  for (const s of [-1, 1]) { plane(5.7, 3, cream, s * 3.4, 1.5, -3.85, -s * Math.PI / 2); plane(1.55, 3, cream, s * 4.17, 1.5, -1); plane(3.3, 3, cream, s * 4.94, 1.5, .65, -s * Math.PI / 2); }
  plane(9.9, 3, cream, 0, 1.5, 2.25, Math.PI);
  for (const x of [-1.8, 0, 1.8]) for (const z of [-4.2, -.6]) { box(.66, .02, .66, white, x, 2.992, z, S, 0); mesh(new T.PlaneGeometry(.58, .58), lit('#f3f6ff', 3), x, 2.98, z, S, 0).rotation.x = Math.PI / 2; }
  // Street and shop front
  mesh(new T.PlaneGeometry(13, 6.5), new T.MeshBasicMaterial({ map: photos.street, color: new T.Color(1.55, 1.5, 1.45) }), .4, 1.95, -9.2, S, 0);
  const pave = plane(12, 3, M('#8d8177', .95), 0, -.01, -7.8); pave.rotation.x = -Math.PI / 2;
  for (const x of [-3.35, -1.75, .35, 1.65, 3.35]) box(.1, 2.5, .12, walnutV, x, 1.25, -6.3);
  box(6.9, .12, .14, walnut, 0, 2.45, -6.3); box(6.9, .5, .1, walnut, 0, 2.77, -6.3); { const s = plane(4, .508, new T.MeshBasicMaterial({ map: photos.sign, color: '#d8d8d8' }), 0, 2.77, -6.235); s.renderOrder = 1; } box(2.0, .5, .14, teal, -2.5, .25, -6.3); box(1.7, .5, .14, teal, 2.5, .25, -6.3);
  const lat = tex(X.lattice(), 9, .55); for (const dz of [0, .012, .024]) plane(6.8, .42, M('#4a2b1c', .55, 0, { alphaMap: lat, alphaTest: .5, side: T.DoubleSide }), 0, 2.2, -6.27 + dz);
  const glass = new T.MeshPhysicalMaterial({ color: '#dff0ec', transparent: true, opacity: .1, roughness: .04, metalness: 0, depthWrite: false });
  plane(6.7, 2, glass, 0, 1.45, -6.28); mesh(new T.CylinderGeometry(.015, .015, .7, 12), brass, .5, 1.15, -6.2);
  const cross = new T.Group(); const neon = lit('#22d08a', 1.7); for (const [w, h] of [[.42, .13], [.13, .42]]) mesh(new RoundedBoxGeometry(w, h, .05, 2, .02), neon, 0, 0, 0, cross, 0); cross.position.set(-2.55, 1.72, -6.1); S.add(cross);
  // Side display shelving with bottles and boxes
  const bottle = new T.LatheGeometry([[0, 0], [.045, 0], [.05, .01], [.05, .13], [.042, .15], [.02, .165], [.02, .185], [.026, .185], [.026, .215], [0, .215]].map(a => new T.Vector2(...a)), 14);
  const jar = new T.LatheGeometry([[0, 0], [.05, 0], [.055, .01], [.055, .08], [.058, .08], [.058, .115], [0, .118]].map(a => new T.Vector2(...a)), 16), carton = new RoundedBoxGeometry(.1, .17, .07, 2, .006);
  const rr = X.seeded('goods');
  for (const side of [-1, 1]) {
    box(.34, 2.2, 3.7, walnutV, side * 3.24, 1.1, -3.9, S, 2); plane(3.6, 2.1, M('#fff', .9, 0, { map: tex(X.glow('#fbf7ee', '#cfc6b8')) }), side * 3.065, 1.12, -3.9, -side * Math.PI / 2);
    for (let k = 0; k < 5; k++) { box(.34, .025, 3.6, walnut, side * 2.92, .28 + k * .4, -3.9); box(.014, .008, 3.5, lit('#fff1da', 2.2), side * 2.79, .264 + k * .4, -3.9, S, 0); }
    for (const z of [-5.74, -3.9, -2.06]) box(.34, 2.2, .03, walnut, side * 2.92, 1.1, z);
  }
  // Chairs and plant near the door: Khronos sample models (CC0 and CC BY 4.0)
  const put = (id, x, z, h, ry, tint) => model(id).then(g => { const o = g.scene.clone(true); const extra = []; o.traverse(m => { if (m.isLight) extra.push(m); }); extra.forEach(m => m.removeFromParent()); o.updateMatrixWorld(true); const b = new T.Box3().setFromObject(o), k = h / (b.max.y - b.min.y), c = b.getCenter(new T.Vector3()); o.traverse(m => { if (m.isMesh) { m.castShadow = m.receiveShadow = true; if (tint && /fabric/i.test(m.material.name + m.name)) { m.material = m.material.clone(); m.material.color.set(tint); } if (m.material.alphaTest || m.material.transparent) { m.material.transparent = false; m.material.alphaTest = .5; } } }); const w = new T.Group(); o.position.set(-c.x, -b.min.y, -c.z); w.add(o); w.scale.setScalar(k); w.position.set(x, 0, z); w.rotation.y = ry; S.add(w); R.shadowMap.needsUpdate = true; }).catch(() => { });
  const props = [put('chair', -2.05, -5.35, .78, .45, '#3d6b63'), put('chair', -1.02, -5.5, .78, .1, '#3d6b63'), put('plant', 2.1, -5.55, 1.05, .4)];
  // Pierced brass lanterns: a cut metal shell around a glowing core
  const lc = X.canvas(512, 256), lg = lc.getContext('2d'); lg.fillStyle = '#fff'; lg.fillRect(0, 0, 512, 256); lg.fillStyle = '#000'; for (let i = 0; i < 32; i++) for (let j = 1; j < 15; j++) { lg.save(); lg.translate(i * 16 + (j % 2) * 8, j * 16 + 8); lg.rotate(Math.PI / 4); lg.fillRect(-4.300, -4.300, 8.600, 8.600); lg.restore(); }
  const shell = M('#b98a3e', .32, 1, { alphaMap: tex(lc), alphaTest: .5, side: T.DoubleSide });
  for (const [x, y, z, s] of [[-.95, 2.35, -2.5, .15], [.95, 2.35, -2.5, .15], [0, 2.7, -3.4, .18]]) { mesh(new T.CylinderGeometry(.005, .005, 3 - y, 6), brass, x, (3 + y) / 2, z, S, 0); const l = mesh(new T.SphereGeometry(s, 48, 28), shell, x, y, z, S, 0); l.scale.y = 1.15; const core = mesh(new T.SphereGeometry(s * .86, 24, 16), lit('#ffcf87', 2.2), x, y, z, S, 0); core.scale.y = 1.15; mesh(new T.ConeGeometry(s * .42, s * .5, 32), brass, x, y + s * 1.3, z, S, 0); mesh(new T.SphereGeometry(s * .1, 16, 12), brass, x, y - s * 1.22, z, S, 0); }
  progress(.35); await pause();

  // Counter
  const stone = M('#d2d2d0', .16, 0, { map: photos.stone }); stone.userData.scale = .55;
  box(3.9, .05, .72, stone, 0, 1.0, -.92, S, 3, .015); box(3.8, .97, .56, walnut, 0, .485, -.94); for (const x of [-1.26, 0, 1.26]) { box(1.2, .84, .02, walnut, x, .5, -.655); mesh(new T.CapsuleGeometry(.008, .22, 6, 12), brass, x, .82, -.63).rotation.z = Math.PI / 2; } box(3.9, .03, .03, brass, 0, .96, -.585);
  const tray = new T.Group(); tray.position.set(0, 1.027, -.86); S.add(tray); box(.86, .012, .34, brass, 0, .006, 0, tray); for (const [w, d, x, z] of [[.86, .012, 0, .17], [.86, .012, 0, -.17], [.012, .34, .43, 0], [.012, .34, -.43, 0]]) box(w, .03, d, brass, x, .018, z, tray);
  const items = new T.Group(), cash = new T.Group(); tray.add(items); S.add(cash); const noteMat = {};
  const till = new T.Group(); till.position.set(1.25, 1.025, -.85); till.rotation.y = -.5; S.add(till); box(.24, .02, .18, dark, 0, .01, 0, till); box(.05, .2, .04, dark, 0, .12, 0, till); const scr = box(.44, .3, .03, dark, 0, .34, 0, till); scr.rotation.x = -.12; const sc = plane(.4, .26, new T.MeshBasicMaterial({ map: tex(X.sign('El Agzakhana', 'الأجزخانة', 400, 260, '#0f1f5c', '#cfe0ff')) }), 0, .342, .02, 0, till); sc.rotation.x = -.12;
  const mort = mesh(new T.LatheGeometry([[0, 0], [.075, 0], [.075, .02], [.045, .035], [.05, .05], [.1, .1], [.108, .17], [.095, .17], [.085, .11], [0, .07]].map(a => new T.Vector2(...a)), 36), brass, -1.0, 1.025, -.9); const pest = mesh(new T.CapsuleGeometry(.014, .2, 6, 14), brass, -.96, 1.19, -.9); pest.rotation.z = -.6;

  // Medicine wall
  const wall = new T.Group(); S.add(wall); const backTex = tex(X.glow());
  for (let i = 0; i < N; i++) {
    const x = bayX(i);
    box(BAY - .04, .56, .5, walnutV, x, .29, 2.0, wall); for (const k of [-1, 1]) { box(BAY / 2 - .07, .46, .02, walnut, x + k * BAY / 4, .3, 1.745, wall); mesh(new T.SphereGeometry(.018, 14, 10), brass, x + k * .08, .3, 1.725, wall); }
    const sg = plane(BAY - .12, .19, new T.MeshBasicMaterial({ map: tex(X.sign(BAYS[i].en, BAYS[i].ar)), color: '#e6e6e6' }), x, 2.42, 1.832, Math.PI, wall); box(BAY - .06, .25, .3, teal, x, 2.42, 1.99, wall);
    for (const y of ROWS) { plane(BAY - .05, .4, M('#fff', .9, 0, { map: backTex }), x, y + .2, 2.2, Math.PI, wall); }
  }
  for (let i = 0; i <= N; i++) box(.05, 2.55, .42, walnutV, HALF - i * BAY, 1.275, 2.02, wall);
  for (const y of [...ROWS, 2.29]) { box(BAY * N, .025, .38, walnut, 0, y - .0125, 2.0, wall); box(BAY * N, .03, .012, brass, 0, y - .012, 1.805, wall, 0); if (y > .8) box(BAY * N - .1, .01, .02, lit('#ffe6b8', 1.7), 0, y - .032, 1.84, wall, 0); }
  box(BAY * N + .1, .07, .46, walnut, 0, 2.58, 2.0, wall);

  // Medicine packs, one draw call per product
  const packGeo = p => { const [w, h, d] = X.packSize(p), { fw, fh, th } = X.packUV(p), geo = new RoundedBoxGeometry(w, h, d, 2, .006), uv = geo.attributes.uv, n = uv.count / 6;
    for (let i = 0; i < uv.count; i++) { const f = Math.floor(i / n); let u = uv.getX(i), v = 1 - uv.getY(i); if (f > 3) { u = u * fw; v = v * fh; } else if (f > 1) { u = 2 + u * (fw - 4); v = fh + 3 + v * (th - 6); } else { u = u * 100; v = fh + th + 2 + v * Math.min(80, 508 - fh - th); } uv.setXY(i, u / 512, 1 - v / 512); }
    geo.clearGroups(); return geo; };
  const packTex = (p, s) => { const t = new T.CanvasTexture(X.drawPack(p, s)); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; t.onUpdate = () => { t.image.width = t.image.height = 0; }; return t; }; // The painting is freed once the graphics chip has it: 81 of them would hold about 85 MB
  // Read the pack pictures from a slightly sharper level than usual, so small print stays crisp
  const crisp = m => { m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', T.ShaderChunk.map_fragment.replace('texture2D( map, vMapUv )', 'texture2D( map, vMapUv, -.7 )')); }; return m; };
  const packs = {}, pickables = [], count = BAYS.map(() => 0); let n = 0;
  const shade = mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: tex(X.blob()), transparent: true, depthWrite: false }), 0, -9, 0, S, 0); shade.rotation.x = -Math.PI / 2;
  for (const p of PRODUCTS) {
    const i = count[p.bay]++, [w, h, d] = X.packSize(p), x = bayX(p.bay) + .43 - (i % 3) * .43, y = ROWS[Math.floor(i / 3)] + h / 2, geo = packGeo(p), mat = crisp(M('#fff', .62, 0, { map: packTex(p, 1), envMapIntensity: .5 }));
    const copies = ['susp', 'syr', 'nas', 'drops', 'inh'].includes(p.f) ? [[.102, 0, 0], [-.102, .01, .02], [0, .19, 0]] : [[0, 0, 0], [.015, d + .012, .02], [-.012, 2 * d + .02, -.03]], im = new T.InstancedMesh(geo, mat, copies.length), o = new T.Object3D();
    copies.forEach(([dx, dz, ry], k) => { o.position.set(x + dx, y, WALL + d / 2 + dz); o.rotation.set(0, Math.PI + ry + (i % 2 ? .03 : -.02), 0); o.updateMatrix(); im.setMatrixAt(k, o.matrix); });
    im.castShadow = im.receiveShadow = true; im.computeBoundingSphere(); im.userData.id = p.id; S.add(im); pickables.push(im); packs[p.id] = { geo, mat, x: x + copies[0][0], y, z: WALL + d / 2, im, slot: i };
    if (++n % 5 === 0) { progress(.35 + .5 * n / PRODUCTS.length); await pause(); }
  }

  const amber = M('#3a1a05', .07), slots = []; count.forEach((c, b) => { for (let i = c; i < 12; i++) for (const k of [-.12, 0, .12]) slots.push([bayX(b) + .43 - (i % 3) * .43 + k, ROWS[Math.floor(i / 3)], WALL + .12 + (k ? .05 : 0)]); });
  const am = new T.InstancedMesh(bottle, amber, slots.length), a4 = new T.Matrix4(); slots.forEach(([x, y, z], i) => am.setMatrixAt(i, a4.makeTranslation(x, y, z))); am.castShadow = am.receiveShadow = true; S.add(am); const lab = new T.InstancedMesh(new T.CylinderGeometry(.0508, .0508, .06, 24, 1, true), M('#efe7d2', .8), slots.length); slots.forEach(([x, y, z], i) => lab.setMatrixAt(i, a4.makeTranslation(x, y + .068, z))); lab.receiveShadow = true; S.add(lab);
  // Side shelves: the same cartons, stacked in runs
  { const runs = {}, ids = PRODUCTS.filter(p => !['susp', 'syr', 'nas', 'drops', 'inh', 'gel'].includes(p.f)).map(p => p.id).filter((_, i) => i % 3 === 0), o = new T.Object3D(); let q = 0;
    for (const side of [-1, 1]) for (let k = 0; k < 5; k++) for (const [z0, z1] of [[-5.68, -3.98], [-3.84, -2.12]]) { let z = z0 + .1; while (z < z1 - .1) { const id = ids[q++ % ids.length], [w, h, d] = X.packSize(byId[id]), n = 1 + Math.floor(rr() * 3), high = h < .2 && rr() > .5 ? 2 : 1; z += w * .26; if (z + w * .26 > z1) break; for (let a = 0; a < high; a++) for (let c = 0; c < n; c++) { o.position.set(side * (2.86 + c * .075), .294 + k * .4 + h * .268 + a * h * .535, z); o.rotation.y = -side * Math.PI / 2 + (rr() - .5) * .05; o.scale.setScalar(.52); o.updateMatrix(); (runs[id] ||= []).push(o.matrix.clone()); } z += w * .26 + .02; } }
    for (const id in runs) { const im = new T.InstancedMesh(packs[id].geo, packs[id].mat, runs[id].length); runs[id].forEach((m, i) => im.setMatrixAt(i, m)); im.receiveShadow = true; im.castShadow = true; S.add(im); } }

  // Lights
  S.add(new T.HemisphereLight('#f3f6ff', '#a39c94', .95));
  const spot = (x, y, z, tx, ty, tz, i, ang, size) => { const l = new T.SpotLight('#fff9f0', i, 9, ang, .6, 1.4); l.position.set(x, y, z); l.target.position.set(tx, ty, tz); l.castShadow = true; l.shadow.mapSize.set(size, size); l.shadow.bias = -.0004; l.shadow.normalBias = .02; l.shadow.radius = 5; l.shadow.camera.near = .4; l.shadow.camera.far = 8; S.add(l, l.target); return l; };
  spot(1.1, 2.9, .5, 0, 1.0, -1.7, 13, .85, 1024); const shelfL = spot(0, 2.85, -1.1, 0, 1.25, 2, 17, .98, high ? 2048 : 1536);
  const sunL = new T.DirectionalLight('#ffe2c6', .5); sunL.position.set(3, 3.4, -9); sunL.target.position.set(0, 0, -2); S.add(sunL, sunL.target);

  // People
  const people = new Set(), next = new Map(); let who = null, line = [], turn = 0; const spots2 = [[.82, -2.85], [-.86, -3.25], [.45, -4.05], [-1.3, -4.6]], tweens = new Set(), busy = () => [who, ...line].filter(Boolean).map(g => g.userData.id);
  const bring = async c => { const g = await c.load(); if (!people.has(g)) { people.add(g); S.add(g); } return g; };
  const tween = (ms, f) => new Promise(done => tweens.add({ t: 0, ms: calm ? 1 : ms, f, done }));
  progress(.95); await pause();

  // Camera
  const sheetOf = new T.Group(); S.add(sheetOf); const rxMat = M('#fff', .85, 0, { side: T.DoubleSide });
  const V = { x: 0, y: 1.6, z: .5, yaw: 0, pitch: -.08, fov: 50 }; let mode = 'front', turned = Math.PI, tilt = -.03, bay = 0, inset = { b: 0, r: 0 }, goal = inset, W = 1, Hh = 1, drag = 0, sway = 0, swayT = 0;
  const target = () => {
    if (mode === 'look') return { x: 0, y: 1.6, z: -2.75, yaw: turned, pitch: tilt, fov: Math.min(100, 2 * Math.atan(Math.max(.5, .42 / (W / Math.max(240, Hh - goal.b))) * Hh / Math.max(240, Hh - goal.b)) * 180 / Math.PI) };
    const w = Math.max(240, W - goal.r), h = Math.max(240, Hh - goal.b), a = w / h;
    if (mode === 'shelf') { const fov = a < .8 ? 72 : 56, t = Math.tan(fov * Math.PI / 360), free = Math.max(.5, (h - 150) / h), d = Math.max((BAY + .06) / 2 / (t * a), 2.06 / 2 / (t * free)), full = 2 * Math.atan(t * Hh / h) * 180 / Math.PI; const z = Math.max(-.5, WALL - d), half = (WALL - z) * t * a, lim = Math.max(0, HALF + .05 - half); return { x: Math.max(-lim, Math.min(lim, bayX(bay))), y: a < .8 ? 1.58 : 1.54, z, yaw: Math.PI, pitch: 0, fov: full }; }
    const t = Math.max(Math.tan(24 * Math.PI / 180), .37 / a), full = 2 * Math.atan(Math.min(t, 1) * Hh / h) * 180 / Math.PI;
    return { x: 0, y: 1.62, z: .5, yaw: 0, pitch: mode === 'desk' && a >= .8 ? -.2 : -.13, fov: Math.min(full, 105) };
  };
  const apply = () => { cam.position.set(V.x + drag, V.y, V.z); cam.rotation.set(V.pitch, V.yaw + sway * .05, 0); cam.fov = V.fov; cam.aspect = W / Hh; if (inset.b || inset.r) cam.setViewOffset(W, Hh, inset.r / 2, inset.b / 2, W, Hh); else cam.clearViewOffset(); cam.updateProjectionMatrix(); };
  let enterId = 0, moveId = 0; const go = (ms = 900) => { const id = ++moveId, a = { ...V, x: V.x + drag }, b = target(); drag = 0; return tween(ms, k => { if (id !== moveId) return; const e = ease(k); for (const q in b) V[q] = a[q] + (b[q] - a[q]) * e; }); };
  const near = to => { V.yaw = to + Math.atan2(Math.sin(V.yaw - to), Math.cos(V.yaw - to)); }; // turn the short way round
  const resize = () => { seen = ''; W = el.clientWidth || 1; Hh = el.clientHeight || 1; R.setSize(W, Hh, false); comp?.setSize(W, Hh); go(1); };

  // Richer picture on computers
  let comp = null, bloom = null;
  if (high) try {
    const [{ EffectComposer }, { RenderPass }, { UnrealBloomPass }, { GTAOPass }, { OutputPass }] = await Promise.all(['EffectComposer', 'RenderPass', 'UnrealBloomPass', 'GTAOPass', 'OutputPass'].map(f => import(`three/addons/postprocessing/${f}.js`)));
    comp = new EffectComposer(R, new T.WebGLRenderTarget(8, 8, { type: T.HalfFloatType, samples: 4 })); comp.setPixelRatio(dpr); comp.addPass(new RenderPass(S, cam)); const ao = new GTAOPass(S, cam, 8, 8); ao.updateGtaoMaterial({ radius: .22, distanceExponent: 1.4, thickness: .6, scale: 1.1 }); ao.blendIntensity = .9; comp.addPass(ao); comp.addPass(bloom = new UnrealBloomPass(new T.Vector2(8, 8), .2, .45, 1.15)); comp.addPass(new OutputPass());
  } catch (e) { comp = null; }

  // Reflections and soft light from the finished room itself
  const reflect = () => { const rt = new T.WebGLCubeRenderTarget(256, { type: T.HalfFloatType }), cc = new T.CubeCamera(.1, 30, rt), seen = [...people].filter(g => g.visible); seen.forEach(g => { g.visible = false; }); cc.position.set(0, 1.55, -.35); S.add(cc); R.shadowMap.needsUpdate = true; cc.update(R, S); S.remove(cc); const t = pm.fromCubemap(rt.texture).texture; rt.dispose(); seen.forEach(g => { g.visible = true; }); S.environment = t; S.environmentIntensity = .7; };

  // Held pack
  let held = null; const hold = new T.Group(); cam.add(hold); const heldLight = new T.PointLight('#fff4e2', 0, 2, 1.2); heldLight.position.set(.25, .3, .1); cam.add(heldLight);
  const holdPos = () => { const h = Hh - inset.b, w = W - inset.r, t = Math.tan(cam.fov * Math.PI / 360) * h / Hh, d = held ? Math.max(held.size[0] * (w > 600 ? 1.6 : 1.18) / (2 * t * w / h), held.size[1] * 2 / (2 * t)) : .6; return new T.Vector3(0, 0, -d); };
  async function inspect(id) {
    drop(); const p = byId[id], k = packs[id], m = new T.Mesh(k.geo, M('#fff', .6, 0, { map: packTex(p, X.packSize(p)[1] > X.packSize(p)[0] ? 3 : 2), envMapIntensity: .5 })); crisp(m.material); 
    held = { m, size: X.packSize(p), ry: .32, rx: .1 }; hold.add(m); hold.rotation.set(0, 0, 0); cam.updateMatrixWorld(); const from = cam.worldToLocal(new T.Vector3(k.x, k.y, k.z)), h = held; heldLight.intensity = .5;
    await tween(520, t => { if (held !== h) return; const e = ease(t); m.position.lerpVectors(from, holdPos(), e); m.rotation.set(h.rx * e, h.ry * e, 0); }); if (held === h) h.live = true;
  }
  function drop() { if (held) { hold.remove(held.m); held.m.material.map.dispose(); held.m.material.dispose(); held = null; heldLight.intensity = 0; } }
  function setTray(list) {
    items.clear(); const n = list.length; list.forEach(({ id, q }, i) => { const p = byId[id], [w, h, d] = X.packSize(p), cx = (i - (n - 1) / 2) * .41; for (let k = 0; k < Math.min(q, 4); k++) { const m = mesh(packs[id].geo, packs[id].mat, cx + k * .012, .015 + h / 2, .06 - k * (d + .004), items); m.rotation.y = k * .02 - .04; } }); R.shadowMap.needsUpdate = true;
  }

  // A shelf card in place of a product that is out of stock
  const cards = [], cardGeo = new T.PlaneGeometry(.36, .2), cardMat = new T.MeshBasicMaterial({ map: tex(X.sign('Out of stock', 'ناقص', 360, 200, '#8c1f3f', '#ffd9d0')) }); let outs = [];
  function setOut(ids) { for (const id of outs) packs[id].im.visible = true; outs = [...ids]; cards.forEach(c => { c.visible = false; }); outs.forEach((id, i) => { const k = packs[id], p = byId[id], card = cards[i] ||= mesh(cardGeo, cardMat, 0, 0, 0, S, 0); card.rotation.y = Math.PI; card.visible = true; k.im.visible = false; card.position.set(bayX(p.bay) + .43 - k.slot % 3 * .43, ROWS[Math.floor(k.slot / 3)] + .11, WALL + .02); }); R.shadowMap.needsUpdate = true; }

  // Money the patient puts on the counter, beside the tray
  function setCash(list) {
    cash.clear(); const nn = list.filter(v => v > 1).length; list.forEach((v, i) => { const coin = v === 1, m = noteMat[v] ||= new T.MeshBasicMaterial({ map: tex(X.drawNote(v, CASH.find(c => c[0] === v)[1])), transparent: coin }), o = mesh(new T.PlaneGeometry(coin ? .045 : .2, coin ? .045 : .094), m, coin ? .36 + (i - nn) * .05 : (i - (nn - 1) / 2) * Math.min(.21, .5 / nn), 1.075 + i * .002, -.62 + (coin ? .02 : 0), cash, 0); o.rotation.set(-Math.PI / 2 + .5, 0, coin ? 0 : (i % 2 ? -.07 : .06)); });
  }

  // Input
  let down = null, hover = null; const ray = new T.Raycaster(), pt = new T.Vector2();
  const hit = e => { const b = el.getBoundingClientRect(); pt.set((e.clientX - b.left) / b.width * 2 - 1, -(e.clientY - b.top) / b.height * 2 + 1); cam.updateMatrixWorld(); ray.setFromCamera(pt, cam); return ray.intersectObjects(pickables)[0]?.object.userData.id; };
  el.addEventListener('pointerdown', e => { down = { x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY, moved: 0 }; try { el.setPointerCapture(e.pointerId); } catch { } });
  el.addEventListener('pointermove', e => {
    if (!down) { if (e.pointerType === 'mouse') { swayT = -(e.clientX / W - .5); const id = mode === 'shelf' && !held ? hit(e) : null; if (id !== hover) { if (hover) packs[hover].mat.emissive.set(0); if (id) packs[id].mat.emissive.set('#2a1d0c'); hover = id; el.style.cursor = id ? 'pointer' : ''; } } return; }
    const dx = e.clientX - down.lx, dy = e.clientY - down.ly; down.lx = e.clientX; down.ly = e.clientY; down.moved += Math.abs(dx) + Math.abs(dy);
    if (held?.live) { held.m.rotation.y += dx * .012; held.m.rotation.x = Math.max(-.9, Math.min(.9, held.m.rotation.x + dy * .008)); }
    else if (mode === 'look') { const k = 2 * Math.tan(cam.fov * Math.PI / 360) / Hh; if (down.moved > 8) { moveId++; V.yaw = turned = V.yaw + dx * k; V.pitch = tilt = Math.max(-.6, Math.min(.5, V.pitch + dy * k)); } }
    else if (mode === 'shelf' && down.moved > 8) drag = Math.max(bayX(N - 1) - V.x - .3, Math.min(bayX(0) - V.x + .3, drag + dx * (WALL - V.z) * 2 * Math.tan(cam.fov * Math.PI / 360) / Hh));
  });
  const up = e => { if (!down) return; const d = down; down = null; if (e.type === 'pointercancel') { if (mode === 'shelf') go(300); return; } if (mode === 'look') { if (d.moved <= 10) { hit(e); const { origin: o, direction: v } = ray.ray, k = (WALL - o.z) / v.z, x = o.x + v.x * k, y = o.y + v.y * k; if (k > 0 && Math.abs(x) < HALF && y > .6 && y < 2.6) onShelf(Math.max(0, Math.min(N - 1, Math.round((N - 1) / 2 - x / BAY)))); } return; } if (mode !== 'shelf' || held) return; if (d.moved <= 10) { const id = hit(e); if (id) onPick(id); } else { const dx = e.clientX - d.x, near = Math.round((N - 1) / 2 - (V.x + drag) / BAY); let b = W - goal.r > 700 ? bay : near; if (b === bay && Math.abs(dx) > 45) b = bay + (dx < 0 ? 1 : -1); bay = Math.max(0, Math.min(N - 1, b)); onBay(bay); go(420); } };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);

  // Loop
  let last = performance.now(), slow = 0, frames = 0, clock = 0, run = true, lite = false, seen = '';
  // The shelves are drawn at the full sharpness of the screen, and only when something moves, so this costs less than a constant moving picture.
  // A slow device keeps the sharp picture too: it only drops to the lower one while the view is moving.
  const still = () => mode === 'shelf' || mode === 'look', sharp = () => Math.max(dpr, Math.min(Math.max(devicePixelRatio || 1, 1.5), 3, Math.sqrt(4.7e6 / (W * Hh))));
  const density = v => { if (Math.abs(v - shown) < .01) return; shown = v; R.setPixelRatio(v); comp?.setPixelRatio(v); };
  function frame(now, force) {
    const raw = (now - last) / 1000, dt = Math.min(.05, raw); last = now; clock += dt;
    for (const t of tweens) { t.t += dt * 1000; const k = Math.min(1, t.t / t.ms); t.f(k); if (k === 1) { tweens.delete(t); t.done(); } }
    sway += (swayT - sway) * .05; if (held?.live && !down && !calm && !lite) { held.m.rotation.y += Math.cos(clock * 1.1) * .0012; } if (held?.live) held.m.position.copy(holdPos());
    if (!still()) for (const g of people) if (g.visible) g.userData.update(calm ? 0 : dt);
    const lx = mode === 'shelf' ? V.x + drag : 0; if (Math.abs(lx - shelfL.position.x) > .06) { shelfL.position.x = shelfL.target.position.x = lx; R.shadowMap.needsUpdate = true; }
    shelfL.intensity += ((held ? 6 : 17) - shelfL.intensity) * .15;
    const now2 = still() && [V.x + drag, V.y, V.z, V.yaw, V.pitch, V.fov, sway, inset.b, inset.r, W, Hh, shelfL.intensity, held?.m.rotation.x, held?.m.rotation.y, held?.m.position.x, held?.m.position.z].map(v => (v || 0).toFixed(4)).join() + hover + !!held;
    const same = now2 && now2 === seen && !tweens.size && !R.shadowMap.needsUpdate, was = shown; density(!now2 ? dpr : lite && !same ? dpr : sharp());
    if (force || !same || was !== shown) { apply(); if (bloom) bloom.enabled = !still(); /* the glow of white cardboard washes out the print */ comp ? comp.render() : R.render(S, cam); } seen = now2;
    if (!force && ++frames > 8) { slow = slow * .95 + (raw > .11 && raw < 3 ? .2 : raw > .036 ? .05 : 0); if (slow > .6) { slow = 0; frames = 0; seen = ''; if (comp) { comp.dispose(); comp = null; } else if (still()) lite = true; else if (dpr > 1) dpr = Math.max(1, dpr - .5); } } // 30 frames a second is normal in an iPhone's Low Power Mode
  }
  const loop = now => { if (run && !document.hidden) frame(now); requestAnimationFrame(loop); };
  document.addEventListener('visibilitychange', () => { seen = ''; }); // The browser may drop the picture while the page is hidden
  el.addEventListener('webglcontextrestored', () => { for (const p of PRODUCTS) { const t = packs[p.id].mat.map; t.image = X.drawPack(p, 1); t.needsUpdate = true; } drop(); reflect(); seen = ''; });
  reflect(); new ResizeObserver(resize).observe(el); resize(); R.shadowMap.needsUpdate = true; if (!window.__still) requestAnimationFrame(loop);

  return {
    // For tests: advance animations by ms and draw one frame
    async step(ms) { for (let t = 0; t < ms; t += 50) { for (const w of tweens) { w.t += 50; const k = Math.min(1, w.t / w.ms); w.f(k); if (k === 1) { tweens.delete(w); w.done(); } } await null; await pause(); } R.shadowMap.needsUpdate = true; last = performance.now(); frame(last, true); },
    front: ms => { mode = 'front'; near(0); return go(ms); }, desk: ms => { mode = 'desk'; near(0); return go(ms); }, shelf: (i, ms) => { mode = 'shelf'; near(Math.PI); bay = i; return go(ms); },
    // Tour: stand in the middle of the shop and look around freely. The first time, walk in from the door
    look(enter, ms = 1000) { mode = 'look'; turned = Math.PI; tilt = -.03; if (enter) { near(Math.PI); Object.assign(V, target(), { z: -5.3 }); ms = 2400; } else near(turned); return go(ms); },
    inset(b, r) { if (Math.abs(b - goal.b) + Math.abs(r - goal.r) < 2) return; const a = inset, g = goal = { b, r }; go(450); tween(450, k => { const e = ease(k); if (goal === g) inset = { b: a.b + (b - a.b) * e, r: a.r + (r - a.r) * e }; }); },
    // People waiting behind the patient at the counter
    async queue(kinds) {
      const id = ++turn, taken = who ? [who.userData.id] : [], keep = line; const next = []; for (const k of kinds.slice(0, 4)) { const old = keep.find(g => g.userData.kind === k && !next.some(n => n.old === g)); const c = old ? null : cast(k, [...taken, ...keep.map(g => g.userData.id)]); if (c) taken.push(c.id); next.push({ k, old, c }); }
      const got = (await Promise.all(next.map(n => n.old || bring(n.c).catch(() => null)))).map((g, i) => { if (g) g.userData.kind = next[i].k; return g; }); if (id !== turn) return;
      line.forEach(g => { if (g !== who) g.visible = false; }); line = [...new Set(got.filter(g => g && g !== who))]; line.forEach((g, i) => { g.visible = true; g.userData.play(i % 2 ? 'idle_look_around' : 'idle_breathe'); g.userData.mood('calm'); g.position.set(spots2[i][0], 0, spots2[i][1]); g.rotation.y = -spots2[i][0] * .25; }); R.shadowMap.needsUpdate = true;
    },
    // rx: a drawn prescription to lay on the counter, or null
    async enter(kind, rx = null, near = false) {
      const my = enterId = enterId + 1, first = near && line.find(g => g.userData.kind === kind); if (who) who.visible = false; who = null; sheetOf.clear(); setCash([]);
      let g = first; if (first) line = line.filter(l => l !== first); else { const c = next.get(kind); next.delete(kind); g = await bring(c && !busy().includes(c.id) ? c : cast(kind, busy())).catch(() => null); } if (my !== enterId || !g) return; who = g; g.userData.kind = kind; g.visible = true; g.userData.mood('calm'); g.userData.play('walk', .2);
      const x0 = near ? spots2[0][0] : .9, z0 = near ? spots2[0][1] : -4.9; let still = false; await tween(near ? 1100 : 2300, k => { if (who !== g) return; const e = 1 - Math.pow(1 - k, 1.5); g.position.set(x0 * (1 - e), 0, z0 + (-1.55 - z0) * e); g.rotation.y = -.25 * (1 - e); if (k > .82 && !still) { still = true; g.userData.play('idle_breathe', .4); } R.shadowMap.needsUpdate = true; });
      if (who !== g) return; g.userData.play('talk', .5); setTimeout(() => { if (who === g) g.userData.play('idle_breathe', .8); }, 4200);
      if (rx) { rxMat.map?.dispose(); rxMat.map = tex(rx); rxMat.needsUpdate = true; const w = .3, geo = new T.PlaneGeometry(w, w * rx.height / rx.width, 12, 8), p = geo.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, .006 * Math.sin(p.getX(i) * 14 + 1) * Math.cos(p.getY(i) * 9) + .006 + Math.max(0, Math.abs(p.getX(i)) - .1) * .1); geo.computeVertexNormals(); const m = mesh(geo, rxMat, .02, 1.045, -.85, sheetOf); m.rotation.set(-Math.PI / 2, 0, .07); R.shadowMap.needsUpdate = true; }
    },
    // Fetch the next patient early, so nobody waits at the door
    ready(kind) { if (kind && !next.has(kind)) { const c = cast(kind, busy()); next.set(kind, c); c.load().catch(() => { }); } }, props: Promise.all(props),
    paper(v) { sheetOf.visible = true; if (!v) sheetOf.clear(); R.shadowMap.needsUpdate = true; }, mood(m) { if (who) { who.userData.mood(m); } }, leave() { enterId++; if (who) who.visible = false; who = null; sheetOf.clear(); R.shadowMap.needsUpdate = true; },
    inspect, drop, setTray, setCash, setOut, get bay() { return bay; }, debug: { R, S, cam, V, packs },
  };
}
