/* the girls who ate the apple : la nature morte (module, importmap du thème).
   Une corniche de pierre, un velours, des fruits, un gobelet de laiton et une bougie, éclairés comme un tableau hollandais.
   Pendant la lecture, les fruits pourrissent (taches, moisissure, peau qui se ride), puis la lumière bascule dans le rose du film. */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

const stage = window.FF_STAGE, SECS = window.FF_SECS;
if (stage && SECS) {
const mobile = matchMedia('(max-width:760px)').matches;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const R = new THREE.WebGLRenderer({ antialias: !mobile, powerPreference: 'high-performance' });
R.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.25 : 1.75));
R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.05; R.outputColorSpace = THREE.SRGBColorSpace;
R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
stage.prepend(R.domElement);
const sc = new THREE.Scene();
const BG0 = new THREE.Color(0x060404), BG1 = new THREE.Color(0x2a0d18);
sc.background = BG0.clone();
sc.fog = new THREE.FogExp2(0x060404, 0.12);
const pm = new THREE.PMREMGenerator(R); sc.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; sc.environmentIntensity = 0.22;
const cam = new THREE.PerspectiveCamera(34, 1, 0.02, 60);
const comp = new EffectComposer(R); comp.addPass(new RenderPass(sc, cam));
const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.35, 0.6, 0.92); comp.addPass(bloom); comp.addPass(new OutputPass());

const PH = 'https://dl.polyhaven.org/file/ph-assets/';
const tl = new THREE.TextureLoader(); tl.setCrossOrigin('anonymous');
const tex = (u, srgb, rep) => { const t = tl.load(u); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; if (rep) t.repeat.set(rep[0], rep[1]); t.anisotropy = 8; return t; };
const pbr = (id, rep, extra) => new THREE.MeshStandardMaterial(Object.assign({ map: tex(PH + 'Textures/jpg/1k/' + id + '/' + id + '_diff_1k.jpg', true, rep), normalMap: tex(PH + 'Textures/jpg/1k/' + id + '/' + id + '_nor_gl_1k.jpg', false, rep), roughnessMap: tex(PH + 'Textures/jpg/1k/' + id + '/' + id + '_rough_1k.jpg', false, rep) }, extra || {}));
const map = {}; const mgr = new THREE.LoadingManager(); mgr.setURLModifier(u => map[u] || u);
const gl = new GLTFLoader(mgr);
const gl2 = new GLTFLoader(); gl2.setMeshoptDecoder(MeshoptDecoder);
const MB = 'https://cdn.jsdelivr.net/gh/thewitchinghour7456-sketch/the-witching-hour@7bbb81f25bca1edd42a44a3ab970763f3a8f0fda/' + (mobile ? 'fruits-sm/' : 'fruits/');
async function sk(n) { const s = (await gl2.loadAsync(MB + n + '/' + n + '.gltf')).scene; s.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; if (o.material) o.material.envMapIntensity = 0.6; } }); return s; }
function pick(root, word) { let f = null; root.traverse(o => { if (!f && o.isMesh && o.name.indexOf(word) === 0) f = o; }); if (!f) return null; const m = new THREE.Mesh(f.geometry, f.material); m.castShadow = m.receiveShadow = true; return m; }
async function model(id) {
  const j = await (await fetch('https://api.polyhaven.com/files/' + id)).json();
  const g = j.gltf['1k'].gltf, base = g.url.slice(0, g.url.lastIndexOf('/') + 1);
  for (const k in g.include) map[base + k] = g.include[k].url;
  const s = (await gl.loadAsync(g.url)).scene;
  s.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; o.material.envMapIntensity = 0.6; } });
  return s;
}
function fit(o, size, axis = 'y') {
  const b = new THREE.Box3().setFromObject(o), s = b.getSize(V(0, 0, 0)); o.scale.multiplyScalar(size / (axis === 'm' ? Math.max(s.x, s.y, s.z) : s[axis]));
  const b2 = new THREE.Box3().setFromObject(o), c = b2.getCenter(V(0, 0, 0));
  o.position.x -= c.x; o.position.z -= c.z; o.position.y -= b2.min.y;
  const g = new THREE.Group(); g.add(o); return g;
}

// ---------- la pourriture : un même shader greffé sur tous les fruits ----------
const U = { uRot: { value: 0 }, uPink: { value: 0 } };
const NOISE = `
float h3(vec3 p){p=fract(p*0.3183099+.1);p*=17.0;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),
mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){return n3(p)*.55+n3(p*2.1)*.28+n3(p*4.3)*.17;}`;
const fruitMats = [];
function rot(mat, seed, amp) {
  mat = mat.clone(); fruitMats.push(mat);
  mat.onBeforeCompile = s => {
    s.uniforms.uRot = U.uRot; s.uniforms.uSeed = { value: seed }; s.uniforms.uAmp = { value: amp };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uRot; uniform float uSeed; uniform float uAmp; varying vec3 vRp;' + NOISE)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vec3 wp0=(modelMatrix*vec4(position,1.)).xyz; vRp=wp0;
        float wr=fb(wp0*60.+uSeed); transformed-=normal*uAmp*uRot*(.35+wr*.9);`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uRot; uniform float uSeed; varying vec3 vRp;' + NOISE)
      .replace('#include <color_fragment>', `#include <color_fragment>
        float nn=fb(vRp*28.+uSeed);
        float th=.95-uRot*.5;
        float spot=smoothstep(th,th+.07,nn);
        float bruise=smoothstep(th-.22,th,nn)*.7;
        vec3 brown=mix(vec3(.13,.06,.025),vec3(.3,.17,.06),fb(vRp*140.+uSeed));
        diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.62,.5,.42),bruise*uRot);
        diffuseColor.rgb=mix(diffuseColor.rgb,brown,spot);
        float mold=smoothstep(.55,.75,fb(vRp*45.+uSeed*3.))*smoothstep(.55,1.,uRot)*smoothstep(th+.03,th+.2,nn);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.62,.66,.56),mold*.7);`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
        roughnessFactor=mix(roughnessFactor,1.,smoothstep(0.,1.,uRot)*.7);`);
  };
  mat.customProgramCacheKey = () => 'rot' + seed;
  return mat;
}
function rotify(o, seed, amp) { o.traverse(m => { if (m.isMesh) m.material = rot(m.material, seed + m.id * 0.37, amp); }); return o; }

// ---------- le décor ----------
const TOP = 0.9; // dessus de la corniche
const stone = pbr('dark_wood', [1.2, 0.6], { color: 0x5a463a, roughness: 0.7 });
const ledge = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.9, 0.8), stone); ledge.position.set(0, TOP - 0.45, -0.1); ledge.receiveShadow = true; sc.add(ledge);
const wall = new THREE.Mesh(new THREE.PlaneGeometry(14, 8), new THREE.MeshStandardMaterial({ color: 0x0b0807, roughness: 1 })); wall.position.set(0, 2, -1.2); wall.receiveShadow = true; sc.add(wall);
// le velours : posé sur la corniche à gauche, retombe en plis devant
const velvet = new THREE.MeshPhysicalMaterial({ color: 0x3c0711, roughness: 1, sheen: 0.25, sheenColor: new THREE.Color(0x5a1022), sheenRoughness: 0.3, side: THREE.DoubleSide, envMapIntensity: 0.1 });
{
  const g = new THREE.PlaneGeometry(1.25, 1.3, 90, 90), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i); // y de +0.65 (fond) à -0.65 (bas du pli)
    const u = (0.65 - y); // distance depuis le fond
    let X = x, Y, Z;
    const lay = 0.8; // longueur posée sur le dessus
    if (u < lay) { Y = TOP + 0.004 + Math.sin(x * 9) * 0.006 * (u / lay); Z = -0.48 + u; }
    else { const d = u - lay; const bend = Math.min(1, d / 0.08); Y = TOP + 0.004 - d * (0.95 + 0.05 * bend); Z = -0.48 + lay + 0.03 * Math.sin(Math.min(d, 0.08) / 0.08 * Math.PI / 2) + Math.sin(x * 14 + d * 3) * 0.022 * Math.min(1, d * 6); }
    p.setXYZ(i, X - 0.35, Y, Z);
  }
  g.computeVertexNormals();
  const m = new THREE.Mesh(g, velvet); m.receiveShadow = true; m.castShadow = true; sc.add(m);
}

// ---------- la lumière : une fenêtre en haut à gauche, comme chez Claesz ou Heda ----------
const key = new THREE.SpotLight(0xffd9b0, mobile ? 26 : 34, 9, 0.5, 0.65, 1.4);
key.position.set(-2.2, 3.1, 1.6); key.target.position.set(0.1, TOP, -0.15); sc.add(key, key.target);
key.castShadow = true; key.shadow.mapSize.set(mobile ? 1024 : 2048, mobile ? 1024 : 2048); key.shadow.bias = -0.0004; key.shadow.radius = 5;
const fill = new THREE.PointLight(0x6a4a3a, 0.6, 6, 2); fill.position.set(1.8, 1.6, 2); sc.add(fill);
const rim = new THREE.PointLight(0xffb070, 0.0, 3, 2); sc.add(rim);
const pinkA = new THREE.PointLight(0xff4d86, 0, 5, 1.6); pinkA.position.set(1.4, 1.5, 0.9); sc.add(pinkA);
const pinkB = new THREE.PointLight(0xff8fb4, 0, 5, 1.6); pinkB.position.set(-1.3, 1.2, 1.4); sc.add(pinkB);
const KEY0 = new THREE.Color(0xffd9b0), KEY1 = new THREE.Color(0xff9cc0);

// flamme
const flameTex = (() => { const c = document.createElement('canvas'); c.width = 64; c.height = 128; const x = c.getContext('2d'); const g = x.createRadialGradient(32, 84, 2, 32, 74, 46); g.addColorStop(0, 'rgba(255,248,220,1)'); g.addColorStop(.25, 'rgba(255,200,110,.9)'); g.addColorStop(.6, 'rgba(255,120,40,.35)'); g.addColorStop(1, 'rgba(255,80,0,0)'); x.fillStyle = g; x.beginPath(); x.ellipse(32, 74, 16, 50, 0, 0, Math.PI * 2); x.fill(); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
const flames = [];


// ---------- guirlandes lumineuses au mur (le sous-sol de la pièce) et pentagramme néon (la nuit) ----------
const bulbs = [];
{
  const bm = new THREE.MeshBasicMaterial({ color: 0xffd9a0 });
  [[-1.1, 0.9, 0.12, -1.14], [-0.4, 1.25, 0.15, -1.15]].forEach(([x0, x1, sag, z], k) => {
    const y0 = TOP + 0.62 + k * 0.1, N = 26;
    for (let i = 0; i <= N; i++) { const u = i / N, x = x0 + (x1 - x0) * u, y = y0 - Math.sin(u * Math.PI) * sag; const b = new THREE.Mesh(new THREE.SphereGeometry(0.009, 8, 6), bm.clone()); b.position.set(x, y, z); sc.add(b); bulbs.push(b); }
    const cv = new THREE.CatmullRomCurve3(Array.from({ length: 12 }, (_, i) => { const u = i / 11; return V(x0 + (x1 - x0) * u, y0 - Math.sin(u * Math.PI) * sag + 0.004, z - 0.005); }));
    sc.add(new THREE.Mesh(new THREE.TubeGeometry(cv, 60, 0.0018, 4), new THREE.MeshBasicMaterial({ color: 0x1a120c })));
  });
}
const neon = new THREE.Group(); neon.position.set(0.05, TOP + 0.36, -1.15);
{
  const R = 0.2, pts = []; for (let i = 0; i < 5; i++) { const a = Math.PI / 2 + i * 4 * Math.PI / 5; pts.push(V(Math.cos(a) * R, Math.sin(a) * R, 0)); } pts.push(pts[0].clone());
  const nm = new THREE.MeshBasicMaterial({ color: 0xff4d8a, transparent: true, opacity: 0 });
  for (let i = 0; i < 5; i++) { const c = new THREE.LineCurve3(pts[i], pts[i + 1]); neon.add(new THREE.Mesh(new THREE.TubeGeometry(c, 2, 0.0045, 6), nm)); }
  const ring = new THREE.Mesh(new THREE.TorusGeometry(R * 1.08, 0.0045, 6, 96), nm); neon.add(ring);
  neon.userData.m = nm; sc.add(neon);
}
const neonL = new THREE.PointLight(0xff4d8a, 0, 2.2, 1.6); neonL.position.set(0.05, TOP + 0.36, -1.0); sc.add(neonL);

// ---------- les fruits faits à la main (figues, cerises, citrouille, perles) ----------
function fig(col = 0x3b1a33) {
  const pts = []; for (let i = 0; i <= 20; i++) { const u = i / 20, a = u * Math.PI; let r = Math.sin(a) * (0.6 + 0.4 * Math.pow(1 - u, 0.6)) * 0.032; if (u > .82) r *= 1 - (u - .82) * 3.2; pts.push(new THREE.Vector2(Math.max(r, 0.002), u * 0.07)); }
  const g = new THREE.LatheGeometry(pts, 40); const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), y = p.getY(i), a = Math.atan2(z, x); const k = 1 + Math.sin(a * 9) * 0.015 + Math.sin(a * 3 + y * 40) * 0.02; p.setX(i, x * k); p.setZ(i, z * k); }
  g.computeVertexNormals();
  const m = new THREE.Mesh(g, rot(new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.45, sheen: .8, sheenColor: new THREE.Color(0x7a4a6a), clearcoat: .2 }), Math.random() * 50, 0.003));
  const st = new THREE.Mesh(new THREE.CylinderGeometry(0.0025, 0.004, 0.018, 8), new THREE.MeshStandardMaterial({ color: 0x4a3a22, roughness: .9 })); st.position.y = 0.074; m.add(st);
  m.castShadow = m.receiveShadow = true; return m;
}
function halfFig() {
  // une figue coupée : la chair rose et les graines vers la lumière
  const g = new THREE.SphereGeometry(0.03, 40, 24, 0, Math.PI); g.scale(1, 1.18, 1);
  const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d');
  const gr = x.createRadialGradient(128, 128, 10, 128, 128, 128); gr.addColorStop(0, '#f7e4d0'); gr.addColorStop(.35, '#e88a8f'); gr.addColorStop(.72, '#b8304a'); gr.addColorStop(.86, '#f2dccb'); gr.addColorStop(.92, '#5a2848'); gr.addColorStop(1, '#2a1020'); x.fillStyle = gr; x.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 420; i++) { const a = Math.random() * 6.283, r = 20 + Math.random() * 70; x.fillStyle = 'rgba(' + (200 + Math.random() * 40 | 0) + ',190,120,.9)'; x.beginPath(); x.ellipse(128 + Math.cos(a) * r, 128 + Math.sin(a) * r * 1.1, 1.6, 2.6, a, 0, 6.283); x.fill(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const face = new THREE.Mesh(new THREE.CircleGeometry(0.03, 48), rot(new THREE.MeshPhysicalMaterial({ map: t, roughness: .35, clearcoat: .6 }), 7.7, 0.002)); face.scale.y = 1.18;
  const skin = new THREE.Mesh(g, rot(new THREE.MeshPhysicalMaterial({ color: 0x3b1a33, roughness: .45, sheen: .8, sheenColor: new THREE.Color(0x7a4a6a), side: THREE.DoubleSide }), 8.1, 0.003));
  skin.rotation.y = Math.PI; const o = new THREE.Group(); o.add(skin, face); o.traverse(m => { if (m.isMesh) { m.castShadow = m.receiveShadow = true; } }); return o;
}
function cherries(n = 3) {
  const o = new THREE.Group(); const mat = rot(new THREE.MeshPhysicalMaterial({ color: 0x7a0614, roughness: .18, clearcoat: 1, clearcoatRoughness: .08 }), 3.3, 0.0025);
  const stm = new THREE.MeshStandardMaterial({ color: 0x3e4a1e, roughness: .8 });
  const top = V(0.012, 0.07, -0.008);
  for (let i = 0; i < n; i++) {
    const a = (i / n) * 6.283 + .4, end = V(Math.cos(a) * 0.035, 0.012, Math.sin(a) * 0.03);
    const cv = new THREE.QuadraticBezierCurve3(top, V(end.x * 0.9, 0.06, end.z * 0.9), V(end.x, end.y + 0.012, end.z));
    o.add(new THREE.Mesh(new THREE.TubeGeometry(cv, 16, 0.0012, 5), stm));
    const ch = new THREE.Mesh(new THREE.SphereGeometry(0.0125, 28, 20), mat); ch.scale.set(1, .92, 1.04); ch.position.copy(end); o.add(ch);
  }
  o.traverse(m => { if (m.isMesh) { m.castShadow = m.receiveShadow = true; } }); return o;
}
function pumpkin() {
  const pts = []; for (let i = 0; i <= 24; i++) { const u = i / 24, a = u * Math.PI; pts.push(new THREE.Vector2(Math.max(0.002, Math.sin(a) * 0.075), (1 - Math.cos(a)) * 0.032)); }
  const g = new THREE.LatheGeometry(pts, 96); const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), y = p.getY(i), a = Math.atan2(z, x); const k = 1 - Math.pow(Math.abs(Math.cos(a * 5)), 6) * 0.12; p.setX(i, x * k); p.setZ(i, z * k); if (Math.hypot(x, z) < 0.02) p.setY(i, y + (y > 0.03 ? -0.012 : 0.006)); }
  g.computeVertexNormals();
  const m = new THREE.Mesh(g, rot(new THREE.MeshStandardMaterial({ color: 0xc8611c, roughness: .55 }), 5.5, 0.004));
  const st = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.01, 0.03, 10), new THREE.MeshStandardMaterial({ color: 0x5a4a28, roughness: .95 })); st.position.y = 0.068; st.rotation.z = .3; m.add(st);
  m.castShadow = m.receiveShadow = true; return m;
}
function pearls() {
  // un rang de perles qui part du plat et retombe par-dessus le bord
  const cv = new THREE.CatmullRomCurve3([V(-0.02, TOP + 0.16, -0.12), V(0.06, TOP + 0.05, -0.02), V(0.16, TOP + 0.004, 0.12), V(0.12, TOP + 0.003, 0.26), V(0.2, TOP - 0.004, 0.3), V(0.23, TOP - 0.12, 0.305), V(0.19, TOP - 0.22, 0.31)]);
  const L = cv.getLength(), N = Math.floor(L / 0.0105);
  const im = new THREE.InstancedMesh(new THREE.SphereGeometry(0.0048, 16, 12), new THREE.MeshPhysicalMaterial({ color: 0x9e9488, roughness: .3, clearcoat: .5 }), N);
  const d = new THREE.Object3D(); for (let i = 0; i < N; i++) { d.position.copy(cv.getPointAt(i / N)); d.updateMatrix(); im.setMatrixAt(i, d.matrix); }
  im.castShadow = true; return im;
}

// ---------- on dresse la table (modèles Sketchfab : photogrammétrie, musées) ----------
const loading = stage.querySelector('.load');
Promise.all(['pack', 'pome', 'fig', 'cherries', 'grapes', 'grapefruit', 'pearls', 'tazza', 'candle'].map(n => sk(n).catch(() => null))).then(([pack, pome, fig, cher, grapes, gfruit, pearls, tazza, candle]) => {
  let dish = TOP + 0.16;
  if (tazza) { const t = fit(tazza, 0.21); t.position.set(-0.06, TOP, -0.22); sc.add(t); dish = new THREE.Box3().setFromObject(t).max.y - 0.012; }
  const put = (o, size, x, y, z, ry = 0, axis = 'y', seed = 1, amp = 0.004, rx = 0, rz = 0) => { if (!o) return null; const g = rotify(fit(o, size, axis), seed, amp); g.position.set(x, y, z); g.rotation.set(rx, ry, rz); sc.add(g); return g; };
  // sur la coupe
  put(grapes, 0.16, -0.46, TOP + 0.035, 0.1, 0.9, 'y', 2.4, 0.003, -1.45, 0.1);
  put(pome, 0.1, -0.02, dish - 0.01, -0.25, 1.2, 'y', 2.2, 0.005);
  if (pack) { put(pick(pack, 'Apple'), 0.085, -0.1, dish - 0.012, -0.14, 2.0, 'y', 1.3, 0.004); }
  // sur le velours et la table
  if (pack) {
    put(pick(pack, 'Apple'), 0.085, 0.13, TOP, 0.05, 2.6, 'y', 1.1, 0.004);
    put(pick(pack, 'Peach'), 0.075, 0.3, TOP, -0.12, 0.4, 'm', 3.1, 0.004);
    put(pick(pack, 'Cut_Yellow_Peach'), 0.07, 0.24, TOP, 0.06, 2.4, 'm', 3.7, 0.003);
    put(pick(pack, 'Red_Pear'), 0.1, 0.4, TOP, -0.04, 0.8, 'm', 4.4, 0.004);
    put(pick(pack, 'Pumpkin'), 0.13, 0.56, TOP, -0.24, 0.5, 'm', 5.5, 0.005);
  }
  put(fig, 0.065, -0.22, TOP, 0.17, 0.6, 'y', 7.7, 0.003);
  if (fig) { put(fig.clone(true), 0.06, -0.3, TOP, 0.06, 2.6, 'y', 8.1, 0.003); }
  put(cher, 0.07, 0.36, TOP, 0.2, -0.5, 'y', 3.3, 0.0025);
  put(gfruit, 0.1, -0.36, TOP, -0.06, 0.3, 'y', 6.6, 0.004);
  
  if (pearls) { pearls.traverse(o => { if (o.isMesh) { o.material.clearcoat = 0.35; o.material.envMapIntensity = 0.25; o.material.color.multiplyScalar(0.72); o.material.roughness = 0.35; } }); const p = fit(pearls, 0.16, 'x'); p.rotation.x = -Math.PI / 2; p.position.set(0.05, TOP + 0.004, 0.15); sc.add(p); }
  // les gobelets arrivent après, sans bloquer la table (et pas sur téléphone)
  if (!mobile) model('brass_goblets').then(goblets => { const g = fit(goblets, 0.27); g.position.set(-0.52, TOP, -0.36); g.rotation.y = 0.5; sc.add(g); }).catch(() => { });
  if (candle) {
    const c = fit(candle, 0.44); c.position.set(0.7, TOP, -0.44); c.rotation.y = -0.3; sc.add(c); c.updateMatrixWorld(true);
    // des bougies dans les bobèches : on cherche les sommets les plus hauts du chandelier
    const pts = []; c.traverse(o => { if (o.isMesh) { const pa = o.geometry.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < pa.count; i += 7) { v.fromBufferAttribute(pa, i).applyMatrix4(o.matrixWorld); pts.push(v.clone()); } } });
    pts.sort((a, b) => b.y - a.y); const tops = [];
    for (const v of pts) { if (tops.length >= 5) break; if (tops.every(t => Math.hypot(t.x - v.x, t.z - v.z) > 0.05)) tops.push(v); }
    const wax = new THREE.MeshStandardMaterial({ color: 0xefe6d6, roughness: 0.6, emissive: 0x3a2410, emissiveIntensity: 0.25 });
    tops.forEach((t, i) => { const h = 0.11 + (i % 2) * 0.02; const cy = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.01, h, 16), wax); cy.position.set(t.x, t.y + h / 2 - 0.006, t.z); cy.castShadow = true; sc.add(cy); const f = new THREE.Sprite(new THREE.SpriteMaterial({ map: flameTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })); f.scale.set(0.014, 0.03, 1); f.position.set(t.x, t.y + h + 0.012, t.z); sc.add(f); flames.push(f); });
    if (tops.length) { rim.position.set(tops[0].x, tops[0].y + 0.15, tops[0].z); rim.intensity = 1.4; }
  }
  loading.style.opacity = 0;
});

// ---------- caméra ----------
const K = [
  { p: V(0.08, TOP + 0.24, 1.12), l: V(0.06, TOP + 0.09, -0.12) },         // 0 la nature morte entière
  { p: V(-0.62, TOP + 0.22, 0.85), l: V(0.05, TOP + 0.08, -0.1) },         // 1 le marché
  { p: V(-0.2, TOP + 0.5, 0.95), l: V(-0.1, TOP + 0.08, -0.15) },          // 2 la cave (vue plongeante)
  { p: V(0.3, TOP + 0.14, 0.5), l: V(0.0, TOP + 0.08, -0.08) },            // 3 la pomme et la figue
  { p: V(-0.62, TOP + 0.36, 0.62), l: V(-0.06, TOP + 0.15, -0.2) },        // 4 la grenade sur la coupe
  { p: V(0.58, TOP + 0.06, 0.62), l: V(0.3, TOP + 0.02, 0.18) },           // 5 les cerises
  { p: V(-0.5, TOP + 0.1, 0.55), l: V(-0.2, TOP + 0.04, 0.1) },            // 6 vanité : les figues, le raisin
  { p: V(-0.15, TOP + 0.26, 0.95), l: V(0.15, TOP + 0.16, -0.5) },          // 7 verdict, tout pourrit
  { p: V(0.02, TOP + 0.32, 1.45), l: V(0.03, TOP + 0.2, -0.6) }            // 8 fin, dans le rose
];
const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const look = V(0, 1, 0);
function camAt(t) { const i = Math.max(0, Math.min(K.length - 1, Math.floor(t))), f = Math.min(1, Math.max(0, t - i)), a = K[i], b = K[Math.min(K.length - 1, i + 1)], u = ease(f); cam.position.lerpVectors(a.p, b.p, u); look.lerpVectors(a.l, b.l, u); }
function progress() {
  const mid = innerHeight * 0.5, A = SECS.map(s => { const r = s.getBoundingClientRect(); return r.top + Math.min(r.height * 0.42, innerHeight * 0.75); });
  if (mid <= A[0]) return 0;
  for (let i = 0; i < A.length - 1; i++) if (mid < A[i + 1]) return i + (mid - A[i]) / (A[i + 1] - A[i]);
  return A.length - 1;
}
const sm = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
const STATES = ['fresh, Dallas, 2026', 'ripe', 'overripe', 'bruised', 'rotting', 'rotten, in a pink haze'];
function size() { const w = stage.clientWidth, h = stage.clientHeight; R.setSize(w, h, false); comp.setSize(w, h); cam.aspect = w / h; cam.fov = w < h ? 54 : 34; cam.updateProjectionMatrix(); }
addEventListener('resize', size); size();
let vis = true, T = 0, t0 = performance.now(), sm_t = 0;
new IntersectionObserver(es => { vis = es[0].isIntersecting; if (vis) requestAnimationFrame(loop); }, { threshold: 0 }).observe(stage.parentElement);
const mouse = { x: 0, y: 0 }; addEventListener('pointermove', e => { mouse.x = e.clientX / innerWidth - .5; mouse.y = e.clientY / innerHeight - .5; });
const fogC = new THREE.Color(); const cartelEl = stage.querySelector('.cartel');
function loop(now) {
  if (!vis) return;
  const dt = Math.min(0.05, (now - t0) / 1000); t0 = now; T += dt;
  const target = progress(); sm_t += (target - sm_t) * Math.min(1, dt * 6); camAt(sm_t);
  cam.position.x += mouse.x * 0.05; cam.position.y -= mouse.y * 0.03; cam.lookAt(look);
  // la pourriture avance avec la lecture, le rose arrive à la fin
  const rotv = sm(2.4, 7.0, sm_t), pink = sm(7.0, 8, sm_t);
  U.uRot.value = rotv; U.uPink.value = pink;
  key.color.lerpColors(KEY0, KEY1, pink); key.intensity = (mobile ? 26 : 34) * (1 - pink * 0.35);
  pinkA.intensity = pink * 3.2; pinkB.intensity = pink * 2.2;
  const nOn = sm(5.6, 6.6, sm_t); neon.userData.m.opacity = nOn * (0.92 + Math.sin(T * 9) * 0.04 + (Math.sin(T * 1.7) > 0.97 ? -0.5 : 0)); neonL.intensity = nOn * 2.4;
  bulbs.forEach((b, i) => { const k = 0.75 + 0.25 * Math.sin(T * 2.2 + i * 1.7); b.material.color.setRGB(1 * k, (0.85 - pink * 0.4) * k, (0.62 - pink * 0.2) * k); });
  sc.background.lerpColors(BG0, BG1, pink * 0.8); fogC.lerpColors(BG0, BG1, pink); sc.fog.color.copy(fogC); sc.fog.density = 0.12 + pink * 0.18;
  velvet.sheenColor.setRGB(0.35 + pink * 0.5, 0.06 + pink * 0.25, 0.13 + pink * 0.35);
  bloom.strength = 0.35 + pink * 0.15; R.toneMappingExposure = 1.05 + pink * 0.12;
  window.FF_STATE && window.FF_STATE(STATES[Math.min(STATES.length - 1, Math.round(rotv * 4) + (pink > .5 ? 1 : 0))]);
  flames.forEach((f, i) => { f.scale.y = 0.03 * (1 + Math.sin(T * 13 + i) * .07 + Math.sin(T * 7.3 + i * 2) * .05); }); if (flames.length) rim.intensity = 1.3 + Math.sin(T * 11) * .15;
  if (cartelEl) cartelEl.style.opacity = sm(0.4, 0.8, sm_t);
  if (!(window.FF_COVER && window.FF_COVER())) comp.render();
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
}
