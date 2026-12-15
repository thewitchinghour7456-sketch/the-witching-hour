/* The Body : partie 3D (module, utilise l'importmap du thème). */

import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

/* ---------- HERO : le titre en strass ---------- */
await document.fonts.load("200px UnifrakturMaguntia");
const hero = document.getElementById('tb-hero');
const R = new THREE.WebGLRenderer({ antialias: true }); R.setPixelRatio(Math.min(devicePixelRatio, 2));
R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 0.9;
hero.prepend(R.domElement);
const sc = new THREE.Scene();
const pm = new THREE.PMREMGenerator(R); sc.environment = pm.fromScene(new RoomEnvironment(), 0.02).texture;
const cam = new THREE.PerspectiveCamera(30, 1, 0.1, 100); cam.position.set(0, 0, 22);
const tl = new THREE.TextureLoader(); tl.setCrossOrigin('anonymous');
const ld = u => { const t = tl.load(u); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
// vraie dentelle de Valenciennes (LACMA, domaine public) : le fond sombre de la photo devient transparent
const DENT = ld('https://upload.wikimedia.org/wikipedia/commons/7/76/Border_of_Valenciennes_Lace_LACMA_54.104.130_%281_of_2%29.jpg'); DENT.wrapS = THREE.RepeatWrapping;
const dentelle = (tint, rep, op) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide,
  uniforms: { map: { value: DENT }, tint: { value: new THREE.Color(tint) }, rep: { value: rep }, op: { value: op }, t: { value: 0 } },
  vertexShader: 'varying vec2 v;uniform float t;void main(){v=uv;vec3 p=position;p.z+=sin(p.x*1.3+t*.9)*.08*(1.-uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',
  fragmentShader: 'uniform sampler2D map;uniform vec3 tint;uniform float rep;uniform float op;varying vec2 v;void main(){vec3 c=texture2D(map,vec2(v.x*rep,v.y)).rgb;float l=dot(c,vec3(.3,.59,.11));float a=smoothstep(.15,.36,l);gl_FragColor=vec4(tint*(.6+.9*l),a*op);}' });


// velours : plan plissé au shader
const VV = 'https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/velour_velvet/velour_velvet_';
const vmap = ld(VV + 'diff_1k.jpg'), vnor = tl.load(VV + 'nor_gl_1k.jpg'), vrou = tl.load(VV + 'rough_1k.jpg');
[vmap, vnor, vrou].forEach(t => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(9, 6); });
const velours = new THREE.Mesh(new THREE.PlaneGeometry(80, 50, 1, 1), new THREE.MeshStandardMaterial({ map: vmap, normalMap: vnor, roughnessMap: vrou, color: 0x7a1428, sheen: 1, envMapIntensity: 0.15 }));
velours.position.z = -6; sc.add(velours);
const lv = new THREE.PointLight(0xff9db4, 40, 26, 1.4); lv.position.set(0, 0, 2); sc.add(lv);

// échantillonner les lettres
const cv = document.createElement('canvas'); cv.width = 1600; cv.height = 500; const x = cv.getContext('2d');
x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '300px UnifrakturMaguntia'; x.fillText('the afflicted', 800, 240);
const d = x.getImageData(0, 0, 1600, 500).data; const pts = []; const st = 8;
for (let j = 0; j < 500; j += st) for (let i = ((j / st) % 2) * st / 2; i < 1600; i += st) { if (Math.random() < 0.04) continue; if (d[(j * 1600 + (i | 0)) * 4] > 140) pts.push([(i - 800) / 92, -(j - 240) / 92 + 0.7]); }
// le chaton : table plate + culasse en pointe, 8 facettes
const prof = [[0.001, -0.42], [0.5, 0], [0.5, 0.05], [0.27, 0.2], [0.001, 0.2]].map(a => new THREE.Vector2(a[0], a[1]));
const chaton = new THREE.LatheGeometry(prof, 12).toNonIndexed(); chaton.rotateX(Math.PI / 2); chaton.computeVertexNormals();
const strassM = new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 1, roughness: 0.05, iridescence: 0.8, iridescenceIOR: 1.8, flatShading: true, envMapIntensity: 1.8 });
const im = new THREE.InstancedMesh(chaton, strassM, pts.length); const o = new THREE.Object3D(); const rnd = [];
pts.forEach((p, k) => { const s = 0.13 + Math.random() * 0.025; o.position.set(p[0], p[1], 0); o.rotation.set((Math.random() - .5) * .6, (Math.random() - .5) * .6, Math.random() * 6.28); o.scale.setScalar(0.098 + Math.random() * 0.012); o.updateMatrix(); im.setMatrixAt(k, o.matrix); rnd.push(o.rotation.clone()); });
sc.add(im);
// les putti de la Madonne Sixtine (Raphaël, 1512) derrière le titre, comme les cartons de la série : strass sur peinture de la Renaissance
const putti = new THREE.Mesh(new THREE.PlaneGeometry(19, 13.2), new THREE.ShaderMaterial({ transparent: true, depthWrite: false,
  uniforms: { map: { value: ld('https://upload.wikimedia.org/wikipedia/commons/e/e9/Sanzio%2C_Raffaello_-_Putti_%28Madonna_Sistina%29_-_1512-1513.jpg') }, t: { value: 0 } },
  vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: 'uniform sampler2D map;varying vec2 v;void main(){vec3 c=texture2D(map,v).rgb;c=pow(c,vec3(1.25))*vec3(1.,.72,.76)*.78;c*=mix(.5,1.,smoothstep(.75,.35,v.y));vec2 q=(v-.5)*vec2(1.,1.25);float m=smoothstep(.62,.18,length(q));gl_FragColor=vec4(c,m*.92);}' }));
putti.position.set(0, -1.7, -4.5); sc.add(putti);
// la dentelle rose tendue en haut, festons vers le bas
const bandeau = new THREE.Mesh(new THREE.PlaneGeometry(26, 2.1, 80, 4), dentelle(0xffb3c9, 3.4, 1)); bandeau.position.set(0, 5.35, 0.5); sc.add(bandeau);
// croix en strass, comme sur les survêtements de velours bordeaux de la série
const croixP = []; for (let k = -3; k <= 4; k++) croixP.push([0, -k * 0.24]); for (const k of [-2, -1, 1, 2]) croixP.push([k * 0.24, 0.48]);
const croix = [-7.6, 7.6].map((xx, n) => { const m = new THREE.InstancedMesh(chaton, strassM, croixP.length); croixP.forEach((c, k) => { o.position.set(c[0], c[1], 0); o.rotation.set(0, 0, Math.random() * 6); o.scale.setScalar(0.2); o.updateMatrix(); m.setMatrixAt(k, o.matrix); });
  const g = new THREE.Group(); g.add(m); g.position.set(xx, 3.1, 1.2); sc.add(g);
  const fil = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 1.9), new THREE.MeshStandardMaterial({ color: 0xc9c2cc, metalness: 1, roughness: .3 })); fil.position.set(xx, 4.95, 1.2); sc.add(fil); g.userData.fil = fil; return g; });
const spot = new THREE.PointLight(0xffe8f0, 14, 30); spot.position.set(0, 4, 8); sc.add(spot);
const spot2 = new THREE.PointLight(0xffd2a0, 5, 30); spot2.position.set(-8, -3, 6); sc.add(spot2);
const cp = new EffectComposer(R); cp.addPass(new RenderPass(sc, cam));
const bloom = new UnrealBloomPass(new THREE.Vector2(512, 512), 0.28, 0.25, 0.95); cp.addPass(bloom); cp.addPass(new OutputPass());
window.__tb = { strassM, bloom, spot, spot2, R, im, velours };
const mouse = new THREE.Vector2(); addEventListener('pointermove', e => { mouse.set(e.clientX / innerWidth - .5, e.clientY / innerHeight - .5); });
function taille() { const w = hero.clientWidth, h = hero.clientHeight, a = w / h; R.setSize(w, h, false); cp.setSize(w, h); cam.aspect = a; cam.position.z = Math.min(64, Math.max(22, 36.4 / a)); cam.updateProjectionMatrix();
  const t15 = Math.tan(Math.PI / 12), hb = t15 * (cam.position.z - 0.5); bandeau.position.y = hb - 0.85; bandeau.scale.x = Math.max(1, 2.2 * hb * a / 26);
  croix.forEach(g => { const hc = t15 * (cam.position.z - 1.2); g.position.y = hc - 2.4; g.position.x = Math.sign(g.position.x) * Math.min(7.6, hc * a - 1.2); g.userData.fil.position.set(g.position.x, g.position.y + 1.85, 1.2); });
  putti.scale.setScalar(Math.max(1, (t15 * (cam.position.z + 4.5)) / 6.6)); velours.scale.setScalar(Math.max(1, cam.position.z / 22)); }
taille(); addEventListener('resize', taille);
let t0 = performance.now();
R.setAnimationLoop(() => {
  const t = (performance.now() - t0) / 1000;
  cam.position.x += (mouse.x * 3 - cam.position.x) * .05; cam.position.y += (-mouse.y * 2 - cam.position.y) * .05; cam.lookAt(0, 0.3, 0);
  spot.position.set(Math.sin(t * .5) * 9 + mouse.x * 14, 3 - mouse.y * 8, 7);
  lv.position.set(mouse.x * 26, -mouse.y * 16, 0.5);
  putti.position.x = -cam.position.x * .25; bandeau.material.uniforms.t.value = t; croix.forEach((g, n) => { g.rotation.y = Math.sin(t * .7 + n * 2) * .9; g.rotation.z = Math.sin(t * .9 + n) * .05; });
  cp.render();
});

/* ---------- NEF : l'allée de la chapelle ---------- */
const nef = document.getElementById('tb-nef'), stk = nef.querySelector('.st');
const R2 = new THREE.WebGLRenderer({ antialias: true }); R2.setPixelRatio(Math.min(devicePixelRatio, 1.5));
R2.toneMapping = THREE.ACESFilmicToneMapping; R2.toneMappingExposure = 1.0; R2.shadowMap.enabled = true; stk.appendChild(R2.domElement);
const s2 = new THREE.Scene(); s2.background = new THREE.Color(0x07030405); s2.fog = new THREE.FogExp2(0x0a0406, 0.045);
s2.environment = sc.environment;
const c2 = new THREE.PerspectiveCamera(48, 1, 0.05, 120);
const sol = new THREE.Mesh(new THREE.PlaneGeometry(14, 80), new THREE.MeshStandardMaterial({ color: 0x1a0d0b, roughness: 0.28, metalness: 0.1 })); sol.rotation.x = -Math.PI / 2; sol.position.z = -30; sol.receiveShadow = true; s2.add(sol);
const allee = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 80), new THREE.MeshStandardMaterial({ color: 0x4a0a16, roughness: 0.9 })); allee.rotation.x = -Math.PI / 2; allee.position.set(0, 0.005, -30); s2.add(allee);
const murM = new THREE.MeshStandardMaterial({ color: 0x150b0b, roughness: 0.95 });
[-7, 7].forEach(xx => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.4, 14, 80), murM); m.position.set(xx, 7, -30); s2.add(m); });
// vitraux : vraies verrières (chapelle Saint-Fiacre du Faouët, photos CC BY-SA), en lancette, et rais de lumière qui s'effacent
const VIT = ['https://upload.wikimedia.org/wikipedia/commons/2/2d/Le_Faou%C3%ABt_%2856%29_Chapelle_Saint-Fiacre_Vitrail_de_Saint-Fiacre_06.JPG',
  'https://upload.wikimedia.org/wikipedia/commons/b/b9/Le_Faou%C3%ABt_%2856%29_Chapelle_Saint-Fiacre_Vitrail_de_Saint-Fiacre_08.JPG',
  'https://upload.wikimedia.org/wikipedia/commons/4/4b/Le_Faou%C3%ABt_%2856%29_Chapelle_Saint-Fiacre_Vitrail_de_Saint-Fiacre_07.JPG'].map(u => { const t = tl.load(u); t.colorSpace = THREE.SRGBColorSpace; return t; });
const lanc = new THREE.Shape(); const lw = 0.75, lh = 3.2; lanc.moveTo(-lw, -lh); lanc.lineTo(lw, -lh); lanc.lineTo(lw, lh - 1.1); lanc.quadraticCurveTo(lw, lh - 0.2, 0, lh + 0.4); lanc.quadraticCurveTo(-lw, lh - 0.2, -lw, lh - 1.1); lanc.closePath();
const lancG = new THREE.ShapeGeometry(lanc, 16); { const uv = lancG.attributes.uv, pz = lancG.attributes.position; for (let k = 0; k < uv.count; k++) uv.setXY(k, (pz.getX(k) + lw) / (2 * lw), (pz.getY(k) + lh) / (2 * lh + 0.4)); }
const raisMat = c => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { c: { value: new THREE.Color(c) }, k: { value: 1 } },
  vertexShader: 'varying vec2 v;varying vec3 n;varying vec3 w;void main(){v=uv;n=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);w=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}',
  fragmentShader: 'uniform vec3 c;uniform float k;varying vec2 v;varying vec3 n;varying vec3 w;void main(){float e=pow(abs(dot(n,w)),2.5);float a=smoothstep(0.,.35,v.y)*smoothstep(1.,.75,v.y);gl_FragColor=vec4(c*e*a*.13*k,1.);}' });
const rais = [];
for (let k = 0; k < 6; k++) { const side = k % 2 ? 1 : -1, zz = -5 - k * 7.5, col = [0xff7fa0, 0x8aa0ff, 0xffc98a][k % 3];
  const v = new THREE.Mesh(lancG, new THREE.MeshBasicMaterial({ map: VIT[k % 3], color: 0xbbbbbb })); v.position.set(side * 6.78, 8.2, zz); v.rotation.y = -side * Math.PI / 2; s2.add(v);
  const r = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 0.7, 13, 24, 1, true), raisMat(col)); r.userData.c0 = new THREE.Color(col); rais.push(r); r.position.set(side * 3.4, 4.6, zz); r.rotation.z = side * -0.62; s2.add(r); }
// les tableaux de St. Mark's, accrochés entre les vitraux
const TAB = [['https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/PeinturesMus%C3%A9eFabre126_Zurbaran_Ste_Agathe.jpg/1280px-PeinturesMus%C3%A9eFabre126_Zurbaran_Ste_Agathe.jpg', 1930 / 3764],
  ['https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Guido_Reni_-_Saint_Sebastian_-_Google_Art_Project_%28430907%29.jpg/1280px-Guido_Reni_-_Saint_Sebastian_-_Google_Art_Project_%28430907%29.jpg', 2425 / 3276],
  ['https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Agnus_Dei_Zurbar%C3%A1n.jpg/1280px-Agnus_Dei_Zurbar%C3%A1n.jpg', 3050 / 1822],
  ['https://upload.wikimedia.org/wikipedia/commons/f/f8/Titian_-_Adam_and_Eve_-_WGA22816.jpg', 1002 / 1304],
  ['https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Vaccaro%2C_Andrea-Martyre_de_sainte_Agathe-1635-40-Montpellier%2C_mus%C3%A9e_Fabre.jpg/1280px-Vaccaro%2C_Andrea-Martyre_de_sainte_Agathe-1635-40-Montpellier%2C_mus%C3%A9e_Fabre.jpg', 1600 / 1224],
  ['https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Henry_Fuseli_%281741%E2%80%931825%29%2C_The_Nightmare%2C_1781.jpg/1280px-Henry_Fuseli_%281741%E2%80%931825%29%2C_The_Nightmare%2C_1781.jpg', 2000 / 1602],
  ['https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Gustav_Klimt_-_Dame_mit_F%C3%A4cher.jpeg/1280px-Gustav_Klimt_-_Dame_mit_F%C3%A4cher.jpeg', 1]];
const cadreM = new THREE.MeshStandardMaterial({ color: 0xa9844a, metalness: 1, roughness: 0.32 });
TAB.forEach(([u, ar], k) => { const side = k % 2 ? -1 : 1, zz = -8.75 - k * 6; const h = ar < 1 ? 2.6 : 1.9, w = h * ar;
  const g = new THREE.Group(); g.position.set(side * 6.74, 3.9, zz); g.rotation.y = -side * Math.PI / 2; s2.add(g);
  g.add(new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: ld(u), color: 0x8c7d78 })));
  [[0, h / 2 + .07, w + .28, .14], [0, -h / 2 - .07, w + .28, .14], [w / 2 + .07, 0, .14, h], [-w / 2 - .07, 0, .14, h]].forEach(a => { const m = new THREE.Mesh(new THREE.BoxGeometry(a[2], a[3], .09), cadreM); m.position.set(a[0], a[1], .03); g.add(m); });
  const L = new THREE.SpotLight(0xffe2c0, 14, 6, 0.6, 0.8); L.position.set(side * 5.2, 6.2, zz); L.target = g; s2.add(L); });
const amb = new THREE.HemisphereLight(0x553040, 0x100508, 0.6); s2.add(amb);
const bougies = [];
const loader = new GLTFLoader();
async function ph(id) { const j = await fetch('https://api.polyhaven.com/files/' + id).then(r => r.json()); const g = j.gltf['1k'].gltf; const base = g.url.slice(0, g.url.lastIndexOf('/') + 1);
  const mgr = new THREE.LoadingManager(); mgr.setURLModifier(u => { for (const k in g.include) if (u === base + k || u.endsWith('/' + k)) return g.include[k].url; return u; });
  return (await new GLTFLoader(mgr).loadAsync(g.url)).scene; }
const [banc, chandelier] = await Promise.all([ph('painted_wooden_bench'), ph('brass_candleholders')]);
const bb = new THREE.Box3().setFromObject(banc), bs = bb.getSize(new THREE.Vector3());
banc.traverse(m => { if (m.isMesh) { m.castShadow = m.receiveShadow = true; m.material = m.material.clone(); m.material.color.multiplyScalar(0.35); } });
for (let k = 0; k < 8; k++) for (const side of [-1, 1]) { const b = banc.clone(true); const sx = 3.1 / Math.max(bs.x, bs.z); b.scale.setScalar(sx); b.rotation.y = bs.x > bs.z ? 0 : Math.PI / 2; b.position.set(side * 2.75, 0, -4 - k * 4.2); s2.add(b); }
const cb = new THREE.Box3().setFromObject(chandelier), cs = cb.getSize(new THREE.Vector3());
for (let k = 0; k < 8; k++) for (const side of [-1, 1]) { const c = chandelier.clone(true); c.scale.setScalar(1.35 / cs.y); c.position.set(side * 1.3, 0, -6 - k * 4.2); s2.add(c);
  const L = new THREE.PointLight(0xffa64d, 3.2, 6, 1.6); L.position.set(side * 1.3, 1.5, -6 - k * 4.2); s2.add(L); bougies.push(L);
}
for (const xx of [-1.45, 1.45]) { const c = chandelier.clone(true); c.scale.setScalar(0.9 / cs.y); c.position.set(xx, 1.09, -43.2); s2.add(c); const L = new THREE.PointLight(0xffa64d, 4, 5, 1.6); L.position.set(xx, 2.1, -43); s2.add(L); bougies.push(L); }
const dentelles = [];
const autel = new THREE.Group(); autel.position.set(0, 0, -43.2); s2.add(autel);
{ const m = new THREE.Mesh(new THREE.BoxGeometry(3.6, 1.05, 1.2), new THREE.MeshStandardMaterial({ color: 0x2b1a1d, roughness: 0.25, metalness: 0.05 })); m.position.set(0, 0.525, 0); autel.add(m); }
{ const m = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.04, 1.34), new THREE.MeshStandardMaterial({ color: 0xefe7da, roughness: 0.9 })); m.position.set(0, 1.07, 0); autel.add(m); }
{ const m = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 1.0), new THREE.MeshStandardMaterial({ color: 0x4a0716, roughness: 0.95 })); m.position.set(0, 0.52, 0.605); autel.add(m); }
{ const fr = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 0.62, 60, 2), dentelle(0xffc2d4, 2.2, 0.95)); fr.position.set(0, 0.77, 0.675); autel.add(fr); dentelles.push(fr); }
// le chapelet en cristal posé sur la nappe, qui pend devant l'autel
{ const perle = new THREE.IcosahedronGeometry(0.022, 1); const cristal = new THREE.MeshPhysicalMaterial({ color: 0xffeef3, metalness: 0.2, roughness: 0.04, clearcoat: 1, iridescence: 1, iridescenceIOR: 1.7, emissive: 0x3a1822, flatShading: true, envMapIntensity: 2.2 }); const pts = [];
  for (let k = 0; k <= 40; k++) { const u = k / 40; const x = -0.62 + u * 1.24; pts.push([x, 1.09 - 0.34 * (1 - Math.pow(x / 0.62, 2)), 0.69]); }
  for (let k = 1; k <= 14; k++) { const u = k / 14; pts.push([-0.62 + u * 0.3, 1.11, 0.69 - u * 0.45]); pts.push([0.62 - u * 0.3, 1.11, 0.69 - u * 0.45]); }
  for (let k = 1; k <= 6; k++) pts.push([0, 0.75 - k * 0.055, 0.7]);
  const ch = new THREE.InstancedMesh(perle, cristal, pts.length); pts.forEach((c, k) => { o.position.set(c[0], c[1], c[2]); o.rotation.set(k, k * 2, 0); o.scale.setScalar(k % 11 === 10 ? 1.5 : 1); o.updateMatrix(); ch.setMatrixAt(k, o.matrix); }); autel.add(ch);
  const cx = new THREE.InstancedMesh(chaton, cristal, croixP.length); croixP.forEach((c, k) => { o.position.set(c[0] * 0.32, c[1] * 0.32 + 0.26, 0.71); o.rotation.set(0, 0, k); o.scale.setScalar(0.06); o.updateMatrix(); cx.setMatrixAt(k, o.matrix); }); autel.add(cx); }
// le retable : La Fille de Jephté (Debat-Ponsan, 1876), référence directe de la série
const tab = ld('https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/%C3%89douard_Debat-Ponsan_The_daughter_of_jephthah.jpg/1280px-%C3%89douard_Debat-Ponsan_The_daughter_of_jephthah.jpg');
const TW = 6.4, TH = 6.4 * 1812 / 2758; const ret = new THREE.Group(); ret.position.set(0, 4.3, -46.6); s2.add(ret);
ret.add(new THREE.Mesh(new THREE.PlaneGeometry(TW, TH), new THREE.MeshStandardMaterial({ map: tab, roughness: 0.6 })));
const orM = new THREE.MeshStandardMaterial({ color: 0xb08a4a, metalness: 1, roughness: 0.35 });
[[0, TH / 2 + 0.12, TW + 0.48, 0.24], [0, -TH / 2 - 0.12, TW + 0.48, 0.24], [TW / 2 + 0.12, 0, 0.24, TH], [-TW / 2 - 0.12, 0, 0.24, TH]].forEach(a => { const m = new THREE.Mesh(new THREE.BoxGeometry(a[2], a[3], 0.16), orM); m.position.set(a[0], a[1], 0.04); ret.add(m); });
const sp2 = new THREE.SpotLight(0xffe6c8, 220, 20, 0.45, 0.6); sp2.position.set(0, 9, -39); sp2.target = ret; s2.add(sp2);
const sp = new THREE.SpotLight(0xfff0e0, 60, 12, 0.3, 0.6); sp.position.set(0, 6, -40.5); sp.target.position.set(0, 1, -43.2); s2.add(sp.target); s2.add(sp);
// images pieuses : le recto est une vraie image de dentelle (Spitzenbild, XIXe, domaine public), le verso une gravure du cas historique
const RECTO = ['https://upload.wikimedia.org/wikipedia/commons/9/94/Spitzenbild_-_Mank_-_Marienbild_-_19_Jhdt.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/2/2e/Spitzenbild_-_Hl_Anna_mit_Maria.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/7/76/Spitzenbild_-_Mutter_Gottes_Herzogspital_M%C3%BCnchen.jpg',
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Spitzenbild_-_St_Theresia.jpg/1280px-Spitzenbild_-_St_Theresia.jpg'];
const VERSO = ['https://upload.wikimedia.org/wikipedia/commons/c/c9/Three_epileptic_women_each_supported_by_two_men._Engraving_b_Wellcome_L0000386.jpg',
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Ex%C3%A9cution_d%27Urbain_Grandier_%28d%C3%A9tail%29.jpg/1280px-Ex%C3%A9cution_d%27Urbain_Grandier_%28d%C3%A9tail%29.jpg',
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Salem_witch2.jpg/1280px-Salem_witch2.jpg',
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Une_le%C3%A7on_clinique_%C3%A0_la_Salp%C3%AAtri%C3%A8re.jpg/1280px-Une_le%C3%A7on_clinique_%C3%A0_la_Salp%C3%AAtri%C3%A8re.jpg'];
const cartes = RECTO.map((u, k) => { const g = new THREE.Group(); const W = 1.3, H = 1.3 * 1.45;
  const f = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshStandardMaterial({ map: ld(u), roughness: 0.75 })); g.add(f);
  const vt = ld(VERSO[k]); const bk = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshStandardMaterial({ map: vt, roughness: 0.8 })); bk.rotation.y = Math.PI; bk.position.z = -0.004; g.add(bk);
  vt.matrixAutoUpdate = false; vt.onUpdate = () => { const ia = vt.image.width / vt.image.height, ca = W / H; if (ia > ca) { vt.repeat.set(ca / ia, 1); vt.offset.set((1 - ca / ia) / 2, 0); } else { vt.repeat.set(1, ia / ca); vt.offset.set(0, (1 - ia / ca) / 2); } vt.updateMatrix(); };
  const halo = new THREE.PointLight(0xfff1e0, 1.6, 3.5, 1.5); halo.position.set(0, 0.2, 1.2); g.add(halo);
  g.position.set(k % 2 ? 0.55 : -0.55, 1.95, -6 - k * 6.7); s2.add(g); return g; });
// des croix en strass suspendues au-dessus de l'allée, qui tournent lentement
const strassNef = new THREE.MeshPhysicalMaterial({ color: 0xfff4f8, metalness: 0.5, roughness: 0.06, iridescence: 1, iridescenceIOR: 1.8, emissive: 0x6a3a4c, flatShading: true, envMapIntensity: 2.4 });
const croixNef = []; for (let k = 0; k < 7; k++) { const m = new THREE.InstancedMesh(chaton, strassNef, croixP.length); croixP.forEach((c, j) => { o.position.set(c[0], c[1], 0); o.rotation.set(0, 0, j); o.scale.setScalar(0.2); o.updateMatrix(); m.setMatrixAt(j, o.matrix); });
  const g = new THREE.Group(); g.add(m); g.scale.setScalar(0.55); g.position.set((k % 2 ? 1 : -1) * (0.9 + (k % 3) * 0.35), 3.3 + (k % 3) * 0.4, -5 - k * 5.6); s2.add(g);
  const fil = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 6), new THREE.MeshBasicMaterial({ color: 0x8a7f86 })); fil.position.set(g.position.x, g.position.y + 3.25, g.position.z); s2.add(fil);
  const lu = new THREE.PointLight(0xffe0ec, 0.8, 2.5, 2); lu.position.set(g.position.x, g.position.y - 0.3, g.position.z + 0.6); s2.add(lu); croixNef.push(g); }
function t2() { const w = stk.clientWidth, h = stk.clientHeight; R2.setSize(w, h, false); c2.aspect = w / h; c2.updateProjectionMatrix(); } t2(); addEventListener('resize', t2);
R2.setAnimationLoop(() => {
  const t = performance.now() / 1000; const r = nef.getBoundingClientRect(); const p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
  const z = 4 - p * 42; c2.position.set(Math.sin(p * 9) * 0.12 + mouse.x * 0.5, 1.85 - mouse.y * 0.25, z); c2.lookAt(mouse.x * 2, 1.75 + Math.max(0, p - .7) * 4, z - 8);
  const rv = THREE.MathUtils.smoothstep(p, 0.68, 0.73) * (1 - THREE.MathUtils.smoothstep(p, 0.84, 0.88)); const bt = t * 128 / 60, pl = Math.pow(0.5 + 0.5 * Math.cos(bt * Math.PI * 2), 6);
  rais.forEach((r, i) => { const u = r.material.uniforms; u.k.value = 1 + rv * (0.6 + 3.2 * (i % 2 === Math.floor(bt) % 2 ? pl : pl * .25)); u.c.value.copy(r.userData.c0).lerp(new THREE.Color(i % 2 ? 0xff2d8a : 0x6a5cff), rv * .8); });
  dentelles.forEach(d => d.material.uniforms.t.value = t);
  croixNef.forEach((g, i) => g.rotation.y = t * 0.5 + i);
  bougies.forEach((L, i) => L.intensity = 3.2 * (0.85 + 0.15 * Math.sin(t * 9 + i * 1.7) * Math.sin(t * 13.3 + i)));
  cartes.forEach((g, k) => { const dz = z - g.position.z; const f = 1 - THREE.MathUtils.smoothstep(dz, 2.5, 6.5); g.rotation.y = f * Math.PI * (k % 2 ? -1 : 1) + Math.sin(t * .6 + k) * .06; g.rotation.z = Math.sin(t * .4 + k) * .03; g.position.y = 1.95 + Math.sin(t * .8 + k) * .06; });
  if (r.bottom > 0 && r.top < innerHeight) R2.render(s2, c2);
});

// titres de section en strass, rendus une fois hors écran
{ const R3 = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); R3.setPixelRatio(2); R3.toneMapping = THREE.ACESFilmicToneMapping;
  const s3 = new THREE.Scene(); const pm3 = new THREE.PMREMGenerator(R3); s3.environment = pm3.fromScene(new RoomEnvironment(), 0.02).texture;
  const L1 = new THREE.DirectionalLight(0xffeef4, 4.5); s3.add(L1); s3.add(L1.target); const L2 = new THREE.DirectionalLight(0xffd6e0, 2.2); s3.add(L2); s3.add(L2.target);
  const mat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 0.55, roughness: 0.16, iridescence: 1, iridescenceIOR: 1.8, flatShading: true, envMapIntensity: 2.4, emissive: 0x4c4754 });
  for (const h of document.querySelectorAll('h2[data-strass]')) { const txt = h.textContent.trim();
    const c = document.createElement('canvas'), x = c.getContext('2d'); x.font = '200px UnifrakturMaguntia'; const W = Math.ceil(x.measureText(txt).width + 60); c.width = W; c.height = 300;
    x.font = '200px UnifrakturMaguntia'; x.fillStyle = '#fff'; x.textBaseline = 'middle'; x.fillText(txt, 30, 150);
    const d = x.getImageData(0, 0, W, 300).data, P = []; const st = 6; for (let j = 0; j < 300; j += st) for (let i = ((j / st) % 2) * st / 2; i < W; i += st) if (d[(j * W + (i | 0)) * 4] > 140) P.push([i, j]);
    const vif = new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 0.3, roughness: 0.1, emissive: 0xfff4fa, emissiveIntensity: 0.9, flatShading: true }); const brill = new THREE.InstancedMesh(chaton, vif, P.length); let nb = 0;
    const im3 = new THREE.InstancedMesh(chaton, mat, P.length); P.forEach((q, k) => { o.position.set(q[0], -q[1], 0); o.rotation.set((Math.random() - .5) * .7, (Math.random() - .5) * .7, Math.random() * 6.3); o.scale.setScalar(5.6 + Math.random() * .7); o.updateMatrix(); if (Math.random() < .07) { brill.setMatrixAt(nb++, o.matrix); im3.setMatrixAt(k, new THREE.Matrix4().makeScale(0, 0, 0)); } else im3.setMatrixAt(k, o.matrix); }); brill.count = nb; s3.add(im3); s3.add(brill);
    const cam3 = new THREE.OrthographicCamera(0, W, 0, -300, -100, 100); L1.position.set(W * .3, 120, 300); L1.target.position.set(W * .5, -150, 0); L2.position.set(W * .9, -420, 200); L2.target.position.set(W * .5, -150, 0);
    R3.setSize(W, 300, false); R3.setClearColor(0x000000, 0); R3.render(s3, cam3);
    const img = new Image(); img.src = R3.domElement.toDataURL('image/png'); img.alt = txt; h.textContent = ''; h.appendChild(img); s3.remove(im3); s3.remove(brill); im3.dispose(); brill.dispose(); }
  // croix en strass pour la fin de l'article (mêmes chatons que le titre)
  for (const el of document.querySelectorAll('[data-croix]')) {
    const W = 236, H = 250, sz = +(el.dataset.croix || 1); const P = croixP.map(c => [70 + (c[0] + .48) * 100, 40 + (.72 - c[1]) * 100]);
    const vif = new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 0.3, roughness: 0.1, emissive: 0xfff4fa, emissiveIntensity: 0.9, flatShading: true });
    const im3 = new THREE.InstancedMesh(chaton, mat, P.length), br = new THREE.InstancedMesh(chaton, vif, P.length); let nb = 0;
    P.forEach((q, k) => { o.position.set(q[0], -q[1], 0); o.rotation.set((Math.random() - .5) * .8, (Math.random() - .5) * .8, Math.random() * 6.3); o.scale.setScalar(21 + Math.random() * 2); o.updateMatrix(); if (Math.random() < .18) { br.setMatrixAt(nb++, o.matrix); im3.setMatrixAt(k, new THREE.Matrix4().makeScale(0, 0, 0)); } else im3.setMatrixAt(k, o.matrix); }); br.count = nb;
    s3.add(im3); s3.add(br); const cam3 = new THREE.OrthographicCamera(0, W, 0, -H, -100, 100);
    L1.position.set(W * .2, 60, 300); L1.target.position.set(W * .5, -H / 2, 0); L2.position.set(W, -H, 200); L2.target.position.set(W * .5, -H / 2, 0);
    R3.setSize(W, H, false); R3.setClearColor(0x000000, 0); R3.render(s3, cam3);
    const img = new Image(); img.src = R3.domElement.toDataURL('image/png'); img.alt = ''; el.appendChild(img); s3.remove(im3); s3.remove(br); im3.dispose(); br.dispose(); }
  R3.dispose(); }
const blocs = [...nef.querySelectorAll('.bl')];
function place() { const H = nef.offsetHeight - innerHeight; blocs.forEach(b => { b.style.top = (+b.dataset.p * H + innerHeight * 0.18) + 'px'; }); }
place(); addEventListener('resize', place);

/* hauteur du mood board : on s'arrête sous la dernière image */
{ const pl = document.querySelector('#moodboard .planche');
  const cale = () => { if (!pl || getComputedStyle(pl).display === 'grid') { if (pl) pl.style.height = ''; return; } let m = 0; const t = pl.getBoundingClientRect().top; for (const f of pl.querySelectorAll('figure')) { const r = f.getBoundingClientRect(); m = Math.max(m, r.bottom - t); } if (m > 0) pl.style.height = Math.ceil(m + 30) + 'px'; };
  if (pl) { pl.querySelectorAll('img').forEach((i) => i.complete || i.addEventListener('load', cale)); addEventListener('resize', cale); cale(); setTimeout(cale, 1500); } }

/* objets du 2004 : on retire le fond gris des photos (remplissage depuis les bords) */
for (const im of document.querySelectorAll('img[data-detour]')) {
  const go = () => { try {
    const W = Math.min(900, im.naturalWidth), H = Math.round(im.naturalHeight * W / im.naturalWidth);
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const x = cv.getContext('2d', { willReadFrequently: true });
    x.drawImage(im, 0, 0, W, H); const d = x.getImageData(0, 0, W, H), p = d.data, tol = +im.dataset.detour;
    if (im.dataset.cle === 'sat') { for (let i = 0; i < W * H; i++) { const r = p[i*4], g = p[i*4+1], bl = p[i*4+2], sat = Math.max(r, g, bl) - Math.min(r, g, bl); p[i*4+3] = Math.round(255 * Math.min(1, Math.max(0, (sat - 22) / 38))); } x.putImageData(d, 0, 0); cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', im.alt); im.replaceWith(cv); cv.parentElement.classList.add('cut'); return; }
    if (im.dataset.cle === 'sombre') { for (let i = 0; i < W * H; i++) { const l = .3 * p[i*4] + .59 * p[i*4+1] + .11 * p[i*4+2]; p[i*4+3] = Math.round(255 * Math.min(1, Math.max(0, (128 - l) / 55))); } x.putImageData(d, 0, 0); cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', im.alt); im.replaceWith(cv); cv.parentElement.classList.add('cut'); return; }
    if (im.dataset.cle) { let R = 0, G = 0, B = 0, n = 0; const bord = (i) => { R += p[i*4]; G += p[i*4+1]; B += p[i*4+2]; n++; }; for (let u = 0; u < W; u += 2) { bord(u); bord((H - 1) * W + u); } for (let v = 0; v < H; v += 2) { bord(v * W); bord(v * W + W - 1); } R /= n; G /= n; B /= n; for (let i = 0; i < W * H; i++) { const dd = Math.abs(p[i*4] - R) + Math.abs(p[i*4+1] - G) + Math.abs(p[i*4+2] - B); const t = Math.min(1, Math.max(0, (dd - 18) / 50)); p[i*4+3] = Math.round(255 * t); } x.putImageData(d, 0, 0); cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', im.alt); im.replaceWith(cv); cv.parentElement.classList.add('cut'); return; }
    const vu = new Uint8Array(W * H), pile = [];
    const ok = (i, r, g, b) => Math.abs(p[i*4] - r) + Math.abs(p[i*4+1] - g) + Math.abs(p[i*4+2] - b) < tol * 3 && Math.max(p[i*4], p[i*4+1], p[i*4+2]) - Math.min(p[i*4], p[i*4+1], p[i*4+2]) < 28;
    for (let u = 0; u < W; u++) { pile.push(u, (H - 1) * W + u); } for (let v = 0; v < H; v++) { pile.push(v * W, v * W + W - 1); }
    while (pile.length) { const i = pile.pop(); if (vu[i]) continue; vu[i] = 1; const r = p[i*4], g = p[i*4+1], b = p[i*4+2];
      if (Math.max(r, g, b) - Math.min(r, g, b) > 28 || r + g + b < 300) { vu[i] = 2; continue; }
      p[i*4+3] = 0; const u = i % W, v = (i / W) | 0;
      if (u > 0 && !vu[i-1] && ok(i-1, r, g, b)) pile.push(i-1); if (u < W-1 && !vu[i+1] && ok(i+1, r, g, b)) pile.push(i+1);
      if (v > 0 && !vu[i-W] && ok(i-W, r, g, b)) pile.push(i-W); if (v < H-1 && !vu[i+W] && ok(i+W, r, g, b)) pile.push(i+W); }
    for (let i = 0; i < W * H; i++) { if (p[i*4+3] === 0) continue; const u = i % W, v = (i / W) | 0; let n = 0;
      if (u > 0 && p[(i-1)*4+3] === 0) n++; if (u < W-1 && p[(i+1)*4+3] === 0) n++; if (v > 0 && p[(i-W)*4+3] === 0) n++; if (v < H-1 && p[(i+W)*4+3] === 0) n++;
      if (n) p[i*4+3] = 255 - n * 50; }
    x.putImageData(d, 0, 0); cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', im.alt); im.replaceWith(cv); cv.parentElement.classList.add('cut');
  } catch (e) {} };
  im.complete && im.naturalWidth ? go() : im.addEventListener('load', go);
}
