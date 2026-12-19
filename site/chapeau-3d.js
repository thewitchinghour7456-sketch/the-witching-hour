/* the hat, the nose and the wart : la scène 3D (module, importmap du thème).
   Acte I : une loge de théâtre à la bougie, la coiffeuse et le chapeau sur un buste.
   On traverse le miroir. Acte II : un cabinet de curiosités de nuit, une vitrine par pièce du costume. */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

const stage = window.CH_STAGE, SECS = window.CH_SECS, IMG = window.CH_IMG;
if (stage && SECS) {
const mobile = matchMedia('(max-width:760px)').matches;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const R = new THREE.WebGLRenderer({ antialias: !mobile, powerPreference: 'high-performance' });
R.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.25 : 1.75));
R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.0; R.outputColorSpace = THREE.SRGBColorSpace;
stage.prepend(R.domElement);
const sc = new THREE.Scene();
sc.background = new THREE.Color(0x070405);
sc.fog = new THREE.FogExp2(0x070405, 0.05);
const pm = new THREE.PMREMGenerator(R); sc.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; sc.environmentIntensity = 0.18;
const cam = new THREE.PerspectiveCamera(40, 1, 0.03, 120);

const comp = new EffectComposer(R); comp.addPass(new RenderPass(sc, cam));
const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.7, 0.55, 0.82); comp.addPass(bloom); comp.addPass(new OutputPass());

const PH = 'https://dl.polyhaven.org/file/ph-assets/';
const tl = new THREE.TextureLoader(); tl.setCrossOrigin('anonymous');
const tex = (u, srgb, rep) => { const t = tl.load(u); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; if (rep) t.repeat.set(rep[0], rep[1]); t.anisotropy = 8; return t; };
const pbr = (id, rep, extra) => new THREE.MeshStandardMaterial(Object.assign({ map: tex(PH + 'Textures/jpg/1k/' + id + '/' + id + '_diff_1k.jpg', true, rep), normalMap: tex(PH + 'Textures/jpg/1k/' + id + '/' + id + '_nor_gl_1k.jpg', false, rep), roughnessMap: tex(PH + 'Textures/jpg/1k/' + id + '/' + id + '_rough_1k.jpg', false, rep) }, extra || {}));

// modèles Poly Haven (CC0), chargés depuis polyhaven.com
const map = {}; const mgr = new THREE.LoadingManager(); mgr.setURLModifier(u => map[u] || u);
const gl = new GLTFLoader(mgr);
async function model(id) {
  const j = await (await fetch('https://api.polyhaven.com/files/' + id)).json();
  const g = j.gltf['1k'].gltf, base = g.url.slice(0, g.url.lastIndexOf('/') + 1);
  for (const k in g.include) map[base + k] = g.include[k].url;
  const s = (await gl.loadAsync(g.url)).scene;
  s.traverse(o => { if (o.isMesh) { o.material.envMapIntensity = 0.5; } });
  return s;
}
// remet un objet à une taille donnée (axe 'x' ou 'y') et le pose au sol (y = 0)
function fit(o, size, axis = 'y') {
  const b = new THREE.Box3().setFromObject(o), s = b.getSize(V(0, 0, 0)); o.scale.multiplyScalar(size / s[axis]);
  const b2 = new THREE.Box3().setFromObject(o), c = b2.getCenter(V(0, 0, 0));
  o.position.x -= c.x; o.position.z -= c.z; o.position.y -= b2.min.y;
  const g = new THREE.Group(); g.add(o); return g;
}
const top = o => new THREE.Box3().setFromObject(o).max.y;

// ---------- le chapeau (feutre noir, pointe qui retombe un peu) ----------
function hat(h = 0.3, brim = 0.19, col = 0x141012, bend = 0.07) {
  const pts = [];
  pts.push(new THREE.Vector2(0.001, 0.004), new THREE.Vector2(brim, 0.0), new THREE.Vector2(brim * 1.02, 0.008), new THREE.Vector2(brim * 0.55, 0.014), new THREE.Vector2(brim * 0.42, 0.02));
  for (let i = 1; i <= 24; i++) { const u = i / 24; pts.push(new THREE.Vector2(brim * 0.42 * Math.pow(1 - u, 1.15) + 0.002, 0.02 + u * h)); }
  const g = new THREE.LatheGeometry(pts, 64); const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const y = p.getY(i), u = Math.max(0, (y - 0.06) / h); p.setX(i, p.getX(i) + Math.pow(u, 3) * bend); p.setY(i, y - Math.pow(u, 4) * bend * 0.6); }
  g.computeVertexNormals();
  const m = new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.92, sheen: 1, sheenColor: new THREE.Color(0x3a2a30), sheenRoughness: 0.6 });
  const mesh = new THREE.Mesh(g, m);
  // ruban
  const band = new THREE.Mesh(new THREE.CylinderGeometry(brim * 0.425, brim * 0.43, 0.028, 64, 1, true), new THREE.MeshStandardMaterial({ color: 0x4a0c18, roughness: 0.5, side: THREE.DoubleSide }));
  band.position.y = 0.036; mesh.add(band);
  return mesh;
}
// le capotain : haut, presque droit, plat sur le dessus
function capotain() {
  const pts = [new THREE.Vector2(0.001, 0.004), new THREE.Vector2(0.15, 0), new THREE.Vector2(0.152, 0.008), new THREE.Vector2(0.08, 0.014), new THREE.Vector2(0.078, 0.02), new THREE.Vector2(0.062, 0.2), new THREE.Vector2(0.058, 0.212), new THREE.Vector2(0.001, 0.214)];
  const g = new THREE.LatheGeometry(pts, 56); g.computeVertexNormals();
  return new THREE.Mesh(g, new THREE.MeshPhysicalMaterial({ color: 0x100d0e, roughness: 0.85, sheen: 1, sheenColor: new THREE.Color(0x2e2428) }));
}

// ---------- flamme de bougie ----------
const flameTex = (() => { const c = document.createElement('canvas'); c.width = 64; c.height = 128; const x = c.getContext('2d'); const g = x.createRadialGradient(32, 84, 2, 32, 74, 46); g.addColorStop(0, 'rgba(255,248,220,1)'); g.addColorStop(.25, 'rgba(255,200,110,.9)'); g.addColorStop(.6, 'rgba(255,120,40,.35)'); g.addColorStop(1, 'rgba(255,80,0,0)'); x.fillStyle = g; x.beginPath(); x.ellipse(32, 74, 16, 50, 0, 0, Math.PI * 2); x.fill(); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
const flames = [];
function flame(pos, s = 0.05) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: flameTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })); sp.scale.set(s * 0.5, s, 1); sp.position.copy(pos); sc.add(sp); flames.push(sp); return sp; }

// ---------- texte écrit à la main (canvas) ----------
function inkTex(lines, w = 1024, h = 512, font = "64px 'Homemade Apple'", color = '#F2A0B8', align = 'left', lh = 90, rot = -0.05) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d');
  x.translate(w / 2, h / 2); x.rotate(rot); x.translate(-w / 2, -h / 2);
  x.font = font; x.fillStyle = color; x.textAlign = align; x.textBaseline = 'middle';
  lines.forEach((l, i) => x.fillText(l, align === 'left' ? 30 : w / 2, h / 2 + (i - (lines.length - 1) / 2) * lh));
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function cartel(lines) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 256; const x = c.getContext('2d');
  x.fillStyle = '#e9dfcc'; x.fillRect(0, 0, 512, 256); x.fillStyle = '#2a1a1c';
  x.font = "500 18px 'EB Garamond'"; x.letterSpacing = '4px'; x.fillText(lines[0].toUpperCase(), 34, 58);
  x.font = "400 38px 'EB Garamond'"; x.fillText(lines[1], 34, 112);
  x.font = "400 24px 'EB Garamond'"; x.fillStyle = '#5a4648'; (lines[2] || '').split('|').forEach((l, i) => x.fillText(l, 34, 160 + i * 32));
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

// ================= ACTE I : LA LOGE =================
const LOGE = new THREE.Group(); sc.add(LOGE);
const floorL = new THREE.Mesh(new THREE.PlaneGeometry(9, 9), pbr('dark_wooden_planks', [4, 4], { color: 0x8a6a5a })); floorL.rotation.x = -Math.PI / 2; LOGE.add(floorL);
const wallM = pbr('decrepit_wallpaper', [3, 1.6], { color: 0x9c5a62 });
const back = new THREE.Mesh(new THREE.PlaneGeometry(9, 4.5), wallM); back.position.set(0, 2.25, -2.42); LOGE.add(back);
[-1, 1].forEach(s => { const w = new THREE.Mesh(new THREE.PlaneGeometry(9, 4.5), wallM); w.rotation.y = -s * Math.PI / 2; w.position.set(s * 3.2, 2.25, 0.5); LOGE.add(w); });
const amb = new THREE.HemisphereLight(0x5a3a40, 0x0a0506, 0.25); sc.add(amb);
const bulbsLights = [];
let mirrorC = V(0, 1.78, -2.3), mirrorSize = V(0.9, 1.1, 0.1);

// ================= ACTE II : LE CABINET =================
const G = V(100, 0, 0);
const CAB = new THREE.Group(); CAB.position.copy(G); sc.add(CAB);
const LEN = 42;
const floorC = new THREE.Mesh(new THREE.PlaneGeometry(6, LEN), pbr('herringbone_parquet', [3, 21], { color: 0x6a4a3e })); floorC.rotation.x = -Math.PI / 2; floorC.position.z = -LEN / 2 + 4; CAB.add(floorC);
const velM = new THREE.MeshStandardMaterial({ color: 0x3a0a14, roughness: 0.95 });
const woodM = pbr('dark_wood', [6, 1], { color: 0x6a4a40 });
[-1, 1].forEach(s => {
  const w = new THREE.Mesh(new THREE.PlaneGeometry(LEN, 5), velM); w.rotation.y = -s * Math.PI / 2; w.position.set(s * 3, 2.5, -LEN / 2 + 4); CAB.add(w);
  const wa = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.0, LEN), woodM); wa.position.set(s * 2.97, 0.5, -LEN / 2 + 4); CAB.add(wa);
});
const end = new THREE.Mesh(new THREE.PlaneGeometry(6, 5), velM); end.position.set(0, 2.5, -LEN + 4); CAB.add(end);
const ceil = new THREE.Mesh(new THREE.PlaneGeometry(6, LEN), new THREE.MeshStandardMaterial({ color: 0x080506 })); ceil.rotation.x = Math.PI / 2; ceil.position.set(0, 5, -LEN / 2 + 4); CAB.add(ceil);

// les vitrines : une par arrêt (k = 2 à 8)
const CASES = [
  { side: -1, imgs: [['durer', .62, 0], ['baldungX', .5, 1]], cart: ['case 1', 'before the hat', 'Dürer, c. 1500 · engraving|Baldung Grien, 1510 · woodcut'] },
  { side: 1, imgs: [['louse', .58, 0]], obj: 'capotain', cart: ['case 2', 'an old-fashioned hat', 'Mother Louse of Louse Hall · print|a capotain, England, c. 1620'] },
  { side: -1, imgs: [['goya', .62, 0], ['vuelo', .5, 1]], cart: ['case 3', 'the hat of shame', 'Goya, Caprichos 23, 1799|Goya, Witches’ Flight, 1797–98'] },
  { side: 1, imgs: [], cart: ['case 4', 'the nose', 'left empty on purpose'] },
  { side: -1, imgs: [['hopkins', .6, 0]], cart: ['case 5', 'the wart', 'Matthew Hopkins, The Discovery|of Witches, 1647 · woodcut'] },
  { side: 1, imgs: [['oz', .6, 0]], cart: ['case 6', 'the green', 'W. W. Denslow, The Wonderful|Wizard of Oz, 1900'] },
  { side: -1, imgs: [], obj: 'hat', cart: ['case 7', 'the hat, today', 'black felt, pink ribbon|ours now'] }
];
const EXTRA = {
  baldungX: { u: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/The_Witches%27_Sabbath_MET_DP826749.jpg/1280px-The_Witches%27_Sabbath_MET_DP826749.jpg', w: 2563, h: 3698 },
  vuelo: { u: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Francisco_de_Goya_-_Vuelo_de_brujas_%281798%29.jpg/1280px-Francisco_de_Goya_-_Vuelo_de_brujas_%281798%29.jpg', w: 2068, h: 2952 }
};
const caseAt = [];
const brass = new THREE.MeshStandardMaterial({ color: 0xb58a4a, metalness: 1, roughness: 0.35 });
const glass = new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.08, roughness: 0.02, metalness: 0, envMapIntensity: 1.2, depthWrite: false });
CASES.forEach((cs, i) => {
  const z = -2 - i * 5.2, x = cs.side * 1.55;
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = -cs.side * 0.35; CAB.add(g);
  const pl = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.95, 0.7), woodM); pl.position.y = 0.475; g.add(pl);
  const cap = new THREE.Mesh(new THREE.BoxGeometry(0.94, 0.04, 0.74), brass); cap.position.y = 0.97; g.add(cap);
  const box = new THREE.BoxGeometry(0.88, 0.8, 0.66);
  const gl8 = new THREE.Mesh(box, glass); gl8.position.y = 1.39; g.add(gl8);
  const ed = new THREE.LineSegments(new THREE.EdgesGeometry(box), new THREE.LineBasicMaterial({ color: 0xc09a5a, transparent: true, opacity: 0.8 })); ed.position.y = 1.39; g.add(ed);
  // gravures : papier légèrement courbé, sur un petit chevalet
  cs.imgs.forEach(([k, hgt, n]) => {
    const im = IMG[k] || EXTRA[k]; const ar = im.w / im.h, wd = hgt * ar;
    const geo = new THREE.PlaneGeometry(wd, hgt, 16, 1); const p = geo.attributes.position; for (let j = 0; j < p.count; j++) { const u = p.getX(j) / wd; p.setZ(j, -u * u * 0.06); } geo.computeVertexNormals();
    const t = tl.load(im.u); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: t, color: 0xb8ad9c, roughness: 1, side: THREE.DoubleSide }));
    m.position.set(n ? 0.2 : -0.08, 1.0 + hgt / 2 + 0.02, n ? -0.18 : 0.06); m.rotation.set(-0.12, n ? -0.25 : 0.08, 0); g.add(m);
  });
  if (cs.obj === 'capotain') { const h = capotain(); h.scale.setScalar(1.25); h.position.set(0.24, 1.0, 0.12); h.rotation.z = 0.06; g.add(h); }
  if (cs.obj === 'hat') { const h = hat(0.34, 0.22); h.position.set(0, 1.08, 0); h.rotation.set(0.05, 0.6, 0.08); g.add(h); const st = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.06, 0.08, 24), brass); st.position.y = 1.03; g.add(st); }
  if (!cs.imgs.length && !cs.obj) { const ink = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.35), new THREE.MeshBasicMaterial({ map: inkTex(['empty, on purpose'], 1024, 512, "70px 'Homemade Apple'"), transparent: true })); ink.position.set(0, 1.4, 0); g.add(ink); }
  const ct = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.21), new THREE.MeshStandardMaterial({ map: cartel(cs.cart), roughness: 0.8 })); ct.position.set(0, 0.72, 0.352); g.add(ct);
  const sp = new THREE.SpotLight(0xffd6a8, mobile ? 5 : 7, 7, 0.42, 0.7, 1.6); sp.position.set(x - cs.side * 0.3, 4.6, z + 0.6); const tg = new THREE.Object3D(); tg.position.set(x, 1.2, z); CAB.add(tg); sp.target = tg; CAB.add(sp);
  caseAt.push({ c: V(x, 1.3, z).add(G), side: cs.side });
});
// lumière de la salle
const hall = new THREE.PointLight(0xff9a6a, 3, 14, 1.6); hall.position.set(0, 3.8, -6); CAB.add(hall);

// ---------- chargement des objets de la loge ----------
const loading = stage.querySelector('.load');
Promise.all(['vintage_cabinet_01', 'ornate_mirror_01', 'marble_bust_01', 'brass_candleholders', 'lightbulb_01'].map(id => model(id).catch(() => null))).then(([cabinet, mirror, bust, candles, bulb]) => {
  let tableTop = 0.82;
  if (cabinet) { const c = fit(cabinet, 1.4, 'x'); c.position.set(0, 0, -2.08); LOGE.add(c); tableTop = top(c); }
  if (mirror) { const m = fit(mirror, 1.15, 'y'); m.position.set(0, tableTop + 0.12, -2.34); LOGE.add(m); const b = new THREE.Box3().setFromObject(m); mirrorC = b.getCenter(V(0, 0, 0)); mirrorSize = b.getSize(V(0, 0, 0)); }
  else { mirrorC = V(0, tableTop + 0.7, -2.3); }
  // ampoules autour du miroir, comme dans une vraie loge
  const bw = mirrorSize.x / 2 + 0.16, bh = mirrorSize.y / 2 + 0.12, pos = [];
  for (let i = 0; i < 5; i++) { const y = mirrorC.y - bh + i * (2 * bh / 4); pos.push(V(-bw, y, 0), V(bw, y, 0)); }
  for (let i = 1; i < 4; i++) pos.push(V(-bw + i * (2 * bw / 4), mirrorC.y + bh + 0.04, 0));
  const glow = new THREE.MeshStandardMaterial({ color: 0xffe4b8, emissive: 0xffc27a, emissiveIntensity: 3.2, roughness: 0.3 });
  pos.forEach(p => {
    let o;
    if (bulb) { o = bulb.clone(true); const b = new THREE.Box3().setFromObject(o); o.scale.multiplyScalar(0.11 / b.getSize(V(0, 0, 0)).y); o.traverse(m => { if (m.isMesh && /glass|bulb/i.test(m.material.name + m.name)) m.material = glow; }); o.rotation.x = Math.PI / 2; }
    else o = new THREE.Mesh(new THREE.SphereGeometry(0.035, 16, 12), glow);
    o.position.set(p.x, p.y, -2.24); LOGE.add(o);
    const s = new THREE.Mesh(new THREE.SphereGeometry(0.028, 12, 10), glow); s.position.set(p.x, p.y, -2.2); LOGE.add(s);
  });
  [[-bw, mirrorC.y], [bw, mirrorC.y], [0, mirrorC.y + bh]].forEach(([x, y]) => { const l = new THREE.PointLight(0xffc48a, mobile ? 2.2 : 3, 6, 1.7); l.position.set(x, y, -1.9); LOGE.add(l); bulbsLights.push(l); });
  // mot au rouge à lèvres sur le miroir
  const lip = new THREE.Mesh(new THREE.PlaneGeometry(mirrorSize.x * 0.8, mirrorSize.x * 0.4), new THREE.MeshBasicMaterial({ map: inkTex(['who wore it', 'first?'], 1024, 512, "78px 'Homemade Apple'", '#d9475f', 'center', 110, -0.08), transparent: true, opacity: 0.85, depthWrite: false }));
  lip.position.set(mirrorC.x + 0.05, mirrorC.y + mirrorSize.y * 0.12, mirrorC.z + 0.06); LOGE.add(lip);
  if (bust) { const b = fit(bust, 0.46, 'y'); b.position.set(-0.4, tableTop, -1.95); b.rotation.y = 0.35; LOGE.add(b); const bb = new THREE.Box3().setFromObject(b);
    // le haut du crâne : centre et rayon réels de la tête (pas le centre de la boîte du buste)
    b.updateMatrixWorld(true); const top = bb.max.y, cut = top - 0.075, hp = []; const w = new THREE.Vector3();
    b.traverse(o => { if (!o.isMesh) return; const a = o.geometry.attributes.position; for (let i = 0; i < a.count; i += 3) { w.fromBufferAttribute(a, i).applyMatrix4(o.matrixWorld); if (w.y > cut) hp.push(w.clone()); } });
    let cx = 0, cz = 0; hp.forEach(q => { cx += q.x; cz += q.z; }); cx /= hp.length || 1; cz /= hp.length || 1;
    let r = 0; hp.forEach(q => { r = Math.max(r, Math.hypot(q.x - cx, q.z - cz)); });
    const br = Math.min(0.19, Math.max(0.14, (r + 0.012) / 0.42)); const h = hat(0.28, br); console.log('twh-hat', r.toFixed(3), br.toFixed(3), hp.length, (top - bb.min.y).toFixed(3));
    const hp2 = LOGE.worldToLocal(V(cx, top - 0.05, cz)); h.position.copy(hp2); h.rotation.set(0.04, 0.4, -0.05); LOGE.add(h); }
  else { const h = hat(); h.position.set(-0.4, tableTop + 0.02, -1.95); LOGE.add(h); }
  if (candles) { const c = fit(candles, 0.34, 'y'); c.position.set(0.48, tableTop, -1.98); LOGE.add(c); const b = new THREE.Box3().setFromObject(c); const f = flame(V(b.getCenter(V(0, 0, 0)).x, b.max.y + 0.02, b.getCenter(V(0, 0, 0)).z), 0.055); const pl = new THREE.PointLight(0xff9a4a, 1.6, 3, 2); pl.position.copy(f.position); LOGE.add(pl); bulbsLights.push(pl); }
  // le petit pot de fard vert
  const jar = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.05, 40), new THREE.MeshPhysicalMaterial({ color: 0xeaeaea, transparent: true, opacity: 0.35, roughness: 0.05 })); jar.position.set(0.12, tableTop + 0.025, -1.82); LOGE.add(jar);
  const cream = new THREE.Mesh(new THREE.CylinderGeometry(0.041, 0.041, 0.036, 40), new THREE.MeshStandardMaterial({ color: 0x3f7a3c, roughness: 0.6 })); cream.position.set(0.12, tableTop + 0.019, -1.82); LOGE.add(cream);
  const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.012, 40), brass); lid.position.set(0.22, tableTop + 0.006, -1.78); lid.rotation.z = 0.05; LOGE.add(lid);
  tableY = tableTop;
  loading.style.opacity = 0;
});
let tableY = 0.82;

// ---------- les arrêts de caméra ----------
function keys() {
  const K = [];
  K[0] = { p: V(0.25, tableY + 0.78, 2.3), l: V(0, tableY + 0.6, -2.1) };
  K[1] = { p: V(-0.1, tableY + 0.55, 0.35), l: V(-0.32, tableY + 0.35, -2.0) };
  caseAt.forEach((c, i) => {
    const s = c.side; // vitrine à gauche (s=-1) : caméra un peu à droite
    K[i + 2] = { p: V(c.c.x - s * 1.75, 1.42, c.c.z + 1.7), l: V(c.c.x, 1.28, c.c.z) };
  });
  return K;
}
const M = () => ({ p: V(mirrorC.x, mirrorC.y, mirrorC.z + 0.35), l: V(mirrorC.x, mirrorC.y, mirrorC.z - 1) });
const ENTRY = { p: V(G.x, 1.55, 5), l: V(G.x, 1.4, -4) };
const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const noir = stage.querySelector('.noir'), bars = stage.querySelectorAll('.bar i');
function camAt(t) {
  const K = keys(), i = Math.max(0, Math.min(K.length - 1, Math.floor(t))), f = Math.min(1, Math.max(0, t - i));
  let a = K[i], b = K[Math.min(K.length - 1, i + 1)], dark = 0;
  if (i === 1) { // on traverse le miroir
    if (f < .5) { b = M(); const u = ease(f / .5); dark = Math.max(0, (u - .6) / .4); cam.position.lerpVectors(a.p, b.p, u); look.lerpVectors(a.l, b.l, u); }
    else { a = ENTRY; const u = ease((f - .5) / .5); dark = Math.max(0, 1 - u / .35); cam.position.lerpVectors(a.p, b.p, u); look.lerpVectors(a.l, b.l, u); }
  } else { const u = ease(f); cam.position.lerpVectors(a.p, b.p, u); look.lerpVectors(a.l, b.l, u); }
  noir.style.opacity = dark;
  bars.forEach((e, n) => e.classList.toggle('on', n <= Math.round(t)));
}
const look = V(0, 1, -2);
// position de lecture -> t
function progress() {
  const mid = innerHeight * 0.5, A = SECS.map(s => { const r = s.getBoundingClientRect(); return r.top + Math.min(r.height * 0.42, innerHeight * 0.75); });
  if (mid <= A[0]) return 0;
  for (let i = 0; i < A.length - 1; i++) if (mid < A[i + 1]) return i + (mid - A[i]) / (A[i + 1] - A[i]);
  return A.length - 1;
}
function size() { const w = stage.clientWidth, h = stage.clientHeight; R.setSize(w, h, false); comp.setSize(w, h); cam.aspect = w / h; cam.fov = w < h ? 58 : 40; cam.updateProjectionMatrix(); }
addEventListener('resize', size); size();
let vis = true, T = 0, t0 = performance.now();
new IntersectionObserver(es => { vis = es[0].isIntersecting; if (vis) requestAnimationFrame(loop); }, { threshold: 0 }).observe(stage.parentElement.querySelector('.ch-flow'));
const mouse = { x: 0, y: 0 }; addEventListener('pointermove', e => { mouse.x = e.clientX / innerWidth - .5; mouse.y = e.clientY / innerHeight - .5; });
function loop(now) {
  if (!vis) return;
  const dt = Math.min(0.05, (now - t0) / 1000); t0 = now; T += dt;
  const target = progress(); camAt(target);
  cam.position.x += mouse.x * 0.08; cam.position.y -= mouse.y * 0.05;
  cam.lookAt(look);
  flames.forEach((f, i) => { const k = 1 + Math.sin(T * 13 + i) * .06 + Math.sin(T * 7.3 + i * 2) * .05; f.scale.y = 0.055 * k; });
  bulbsLights.forEach((l, i) => { if (l.color.r > .99 && l.color.b < .4) l.intensity = 1.6 + Math.sin(T * 11 + i) * .25; });
  sc.fog.density = cam.position.x > 50 ? 0.045 : 0.06;
  comp.render();
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
}
