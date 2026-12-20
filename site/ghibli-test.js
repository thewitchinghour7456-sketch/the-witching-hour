/* test de rendu : un coin de la chaumière, rendu peint (toon + filtre Kuwahara). Modèles et textures Poly Haven (CC0). */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const host = document.createElement('div');
host.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#000';
document.body.appendChild(host);
const R = new THREE.WebGLRenderer({ antialias: true });
R.setPixelRatio(1); R.setSize(innerWidth, innerHeight);
R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.05; R.outputColorSpace = THREE.SRGBColorSpace;
R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
host.appendChild(R.domElement);
const sc = new THREE.Scene();
const cam = new THREE.PerspectiveCamera(56, innerWidth / innerHeight, 0.05, 200);
cam.position.set(0.2, 1.3, 1.25);

const PH = 'https://dl.polyhaven.org/file/ph-assets/';
const tl = new THREE.TextureLoader(); tl.setCrossOrigin('anonymous');
const tx = (id, rep) => { const t = tl.load(PH + 'Textures/jpg/1k/' + id + '/' + id + '_diff_1k.jpg'); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); t.anisotropy = 8; return t; };

// dégradé en 4 paliers : ombres franches, comme un décor peint
const grad = new THREE.DataTexture(new Uint8Array([90, 90, 90, 255, 160, 160, 160, 255, 215, 215, 215, 255, 255, 255, 255, 255]), 4, 1);
grad.minFilter = grad.magFilter = THREE.NearestFilter; grad.needsUpdate = true;
const toon = (o) => o.traverse(m => {
  if (!m.isMesh) return; m.castShadow = m.receiveShadow = true;
  const mats = Array.isArray(m.material) ? m.material : [m.material];
  const nm = mats.map(a => new THREE.MeshToonMaterial({ map: a.map || null, color: a.color ? a.color.clone() : 0xffffff, gradientMap: grad, transparent: !!a.transparent, alphaTest: a.alphaTest || (a.alphaMap || a.transparent ? 0.4 : 0), alphaMap: a.alphaMap || null, side: a.side }));
  m.material = Array.isArray(m.material) ? nm : nm[0];
});
const mat = (t, c) => new THREE.MeshToonMaterial({ map: t, color: c || 0xffffff, gradientMap: grad });

// la pièce
const W = 5.2, D = 4.6, H = 2.4, z0 = -2.4;
const floorT = tx('old_wood_floor', [2.5, 2.2]), wallT = tx('white_plaster_rough_01', [2.5, 1.4]), beamT = tx('roof_planks', [2, 2]);
const floor = new THREE.Mesh(new THREE.PlaneGeometry(W, D), mat(floorT, 0xf6e4c8)); floor.rotation.x = -Math.PI / 2; floor.position.z = z0 + D / 2; floor.receiveShadow = true; sc.add(floor);
const ceil = new THREE.Mesh(new THREE.PlaneGeometry(W, D), mat(beamT, 0xb08a68)); ceil.rotation.x = Math.PI / 2; ceil.position.set(0, H, z0 + D / 2); sc.add(ceil);
const wallM = mat(wallT, 0xfbf5ea);
const box = (w, h, d, x, y, z, m) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = b.receiveShadow = true; sc.add(b); return b; };
// mur du fond avec une fenêtre (x 0.05..1.35, y 0.95..2.05)
const wx0 = 0.05, wx1 = 1.35, wy0 = 0.95, wy1 = 2.05, t = 0.25;
box(wx0 + W / 2, H, t, (-W / 2 + wx0) / 2, H / 2, z0, wallM);
box(W / 2 - wx1, H, t, (wx1 + W / 2) / 2, H / 2, z0, wallM);
box(wx1 - wx0, wy0, t, (wx0 + wx1) / 2, wy0 / 2, z0, wallM);
box(wx1 - wx0, H - wy1, t, (wx0 + wx1) / 2, (wy1 + H) / 2, z0, wallM);
const woodM = mat(beamT, 0x7a5236);
// cadre et croisillons
box(wx1 - wx0 + 0.08, 0.07, 0.3, (wx0 + wx1) / 2, wy0, z0 + 0.03, woodM);
box(wx1 - wx0 + 0.08, 0.06, 0.12, (wx0 + wx1) / 2, wy1, z0, woodM);
box(0.06, wy1 - wy0, 0.12, wx0, (wy0 + wy1) / 2, z0, woodM); box(0.06, wy1 - wy0, 0.12, wx1, (wy0 + wy1) / 2, z0, woodM);
box(0.04, wy1 - wy0, 0.06, (wx0 + wx1) / 2, (wy0 + wy1) / 2, z0, woodM); box(wx1 - wx0, 0.04, 0.06, (wx0 + wx1) / 2, (wy0 + wy1) / 2 + 0.12, z0, woodM);
// murs latéraux et poutres
box(t, H, D, -W / 2, H / 2, z0 + D / 2, wallM); box(t, H, D, W / 2, H / 2, z0 + D / 2, wallM);
for (let i = 0; i < 4; i++) box(W, 0.16, 0.18, 0, H - 0.08, z0 + 0.5 + i * 1.05, woodM);
box(0.18, 0.16, D, -0.9, H - 0.24, z0 + D / 2, woodM);

// lumières : soleil doré par la fenêtre, ombres teintées de bleu
const hemi = new THREE.HemisphereLight(0xc4d6ff, 0x7a6048, 1.25); sc.add(hemi);
const sun = new THREE.DirectionalLight(0xffd59a, 4.2); sun.position.set(2.6, 4.4, -7.5); sun.target.position.set(-0.3, 0.4, 0.2); sc.add(sun, sun.target);
sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 0.5, far: 20 }); sun.shadow.bias = -0.0006; sun.shadow.radius = 3;
const fire = new THREE.PointLight(0xff8a3c, 2.2, 4.5, 1.6); fire.position.set(1.95, 0.75, -1.2); sc.add(fire);
const fill = new THREE.PointLight(0xffe2b8, 0.9, 6); fill.position.set(-1.2, 2.0, 0.8); sc.add(fill);

// dehors : une colline fleurie
new RGBELoader().load(PH + 'HDRIs/hdr/2k/flower_hillside_2k.hdr', h => { h.mapping = THREE.EquirectangularReflectionMapping; sc.background = h; sc.backgroundIntensity = 1.25; sc.backgroundRotation = new THREE.Euler(0, 2.2, 0); });

// rayon de soleil et poussière
const rc = document.createElement('canvas'); rc.width = 64; rc.height = 256; const rx = rc.getContext('2d');
const rg = rx.createLinearGradient(0, 0, 0, 256); rg.addColorStop(0, 'rgba(255,236,190,.55)'); rg.addColorStop(1, 'rgba(255,236,190,0)'); rx.fillStyle = rg; rx.fillRect(0, 0, 64, 256);
const hg = rx.createLinearGradient(0, 0, 64, 0); hg.addColorStop(0, 'rgba(0,0,0,1)'); hg.addColorStop(.25, 'rgba(0,0,0,0)'); hg.addColorStop(.75, 'rgba(0,0,0,0)'); hg.addColorStop(1, 'rgba(0,0,0,1)'); rx.globalCompositeOperation = 'destination-out'; rx.fillStyle = hg; rx.fillRect(0, 0, 64, 256);
const rayT = new THREE.CanvasTexture(rc);
const rayM = new THREE.MeshBasicMaterial({ map: rayT, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, opacity: .28 });
for (let i = 0; i < 3; i++) { const r = new THREE.Mesh(new THREE.PlaneGeometry(1.1 - i * .2, 3.4), rayM); r.position.set(0.55 + i * .08, 1.05, -1.3); r.rotation.set(-0.95, 0.35 + i * .12, 0.1); sc.add(r); }
const N = 260, dp = new Float32Array(N * 3); for (let i = 0; i < N; i++) { dp[i * 3] = -0.2 + Math.random() * 1.6; dp[i * 3 + 1] = 0.3 + Math.random() * 1.8; dp[i * 3 + 2] = -2.2 + Math.random() * 2.2; }
const dc = document.createElement('canvas'); dc.width = dc.height = 32; const dx = dc.getContext('2d'); const dg = dx.createRadialGradient(16, 16, 0, 16, 16, 16); dg.addColorStop(0, 'rgba(255,240,210,1)'); dg.addColorStop(1, 'rgba(255,240,210,0)'); dx.fillStyle = dg; dx.fillRect(0, 0, 32, 32);
const dust = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(dp, 3)), new THREE.PointsMaterial({ size: 0.018, map: new THREE.CanvasTexture(dc), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: .8 }));
sc.add(dust);

// modèles
const map = {}; const mgr = new THREE.LoadingManager(); mgr.setURLModifier(u => map[u] || u);
const gl = new GLTFLoader(mgr);
async function model(id) {
  const j = await (await fetch('https://api.polyhaven.com/files/' + id)).json();
  const g = j.gltf['1k'].gltf, base = g.url.slice(0, g.url.lastIndexOf('/') + 1);
  for (const k in g.include) map[base + k] = g.include[k].url;
  return (await gl.loadAsync(g.url)).scene;
}
function fit(o, size, axis = 'y') {
  const b = new THREE.Box3().setFromObject(o), s = b.getSize(V(0, 0, 0)); o.scale.multiplyScalar(size / s[axis]);
  const b2 = new THREE.Box3().setFromObject(o), c = b2.getCenter(V(0, 0, 0));
  o.position.x -= c.x; o.position.z -= c.z; o.position.y -= b2.min.y;
  const g = new THREE.Group(); g.add(o); toon(g); return g;
}
const top = o => new THREE.Box3().setFromObject(o).max.y;
const put = (o, x, y, z, ry = 0) => { if (!o) return null; o.position.set(x, y, z); o.rotation.y = ry; sc.add(o); return o; };
const ids = ['painted_wooden_table', 'painted_wooden_cabinet', 'barrel_stove', 'Rockingchair_01', 'tea_set_01', 'brass_pot_01', 'jug_01', 'wooden_bowl_01', 'food_apple_01', 'decorative_book_set_01', 'vintage_oil_lamp', 'ceramic_vase_01', 'ceramic_vase_02', 'ceramic_vase_03', 'antique_ceramic_vase_01', 'wicker_basket_01', 'yellow_onion', 'pot_enamel_01', 'wooden_broom', 'fern_02', 'nettle_plant', 'potted_plant_01', 'mantel_clock_01', 'wooden_bookshelf_worn', 'carved_wooden_plate', 'brass_pan_01', 'wooden_stool_01'];
Promise.all(ids.map(id => model(id).catch(e => { console.warn('ghibli-test', id, e); return null; }))).then(M => {
  const m = Object.fromEntries(ids.map((id, i) => [id, M[i]]));
  const table = m.painted_wooden_table && put(fit(m.painted_wooden_table, 1.5, 'x'), 0.55, 0, -1.85);
  const ty = table ? top(table) : 0.78;
  if (m.tea_set_01) put(fit(m.tea_set_01, 0.42, 'x'), 0.25, ty, -1.8, 0.4);
  if (m.brass_pot_01) put(fit(m.brass_pot_01, 0.22), 0.95, ty, -2.0);
  if (m.jug_01) put(fit(m.jug_01, 0.26), 1.15, ty, -1.75, 1);
  if (m.wooden_bowl_01) { const b = put(fit(m.wooden_bowl_01, 0.3, 'x'), 0.7, ty, -1.6); if (m.food_apple_01) for (let i = 0; i < 4; i++) put(fit(m.food_apple_01.clone(), 0.075), 0.66 + (i % 2) * 0.07, ty + 0.04 + (i > 1 ? 0.05 : 0), -1.62 + (i % 3 - 1) * 0.05, i); }
  if (m.decorative_book_set_01) put(fit(m.decorative_book_set_01, 0.4, 'x'), -0.05, ty, -2.0, 0.15);
  if (m.vintage_oil_lamp) put(fit(m.vintage_oil_lamp, 0.36), 1.2, ty, -2.05);
  if (m.potted_plant_01) put(fit(m.potted_plant_01, 0.3), 0.35, 0.99, -2.33);
  if (m.ceramic_vase_01) put(fit(m.ceramic_vase_01, 0.22), 1.05, 0.99, -2.33);
  // buffet à gauche avec ses pots
  const cab = m.painted_wooden_cabinet && put(fit(m.painted_wooden_cabinet, 1.3, 'x'), -2.15, 0, -1.15, Math.PI / 2);
  const cy = cab ? top(cab) : 1.0;
  ['ceramic_vase_02', 'ceramic_vase_03', 'antique_ceramic_vase_01'].forEach((k, i) => { if (m[k]) put(fit(m[k], 0.22 + i * 0.04), -2.2, cy, -1.6 + i * 0.35, i); });
  if (m.mantel_clock_01) put(fit(m.mantel_clock_01, 0.26), -2.2, cy, -0.65, Math.PI / 2);
  if (m.wooden_bookshelf_worn) put(fit(m.wooden_bookshelf_worn, 1.9), -2.2, 0, 0.35, Math.PI / 2);
  // poêle et coin du feu à droite
  const st = m.barrel_stove && put(fit(m.barrel_stove, 0.95), 1.95, 0, -1.35, -Math.PI / 2);
  if (m.pot_enamel_01) put(fit(m.pot_enamel_01, 0.24), 1.95, st ? top(st) : 0.9, -1.35);
  if (m.wooden_broom) { const b = put(fit(m.wooden_broom, 1.35), 2.35, 0, -0.55); b.rotation.z = 0.12; }
  if (m.Rockingchair_01) put(fit(m.Rockingchair_01, 1.0), 1.25, 0, -0.35, -2.4);
  if (m.wicker_basket_01) { put(fit(m.wicker_basket_01, 0.42, 'x'), -0.95, 0, -1.6, 0.5); if (m.yellow_onion) for (let i = 0; i < 5; i++) put(fit(m.yellow_onion.clone(), 0.09), -1.0 + (i % 3) * 0.08, 0.22, -1.62 + (i % 2) * 0.08, i); }
  if (m.wooden_stool_01) put(fit(m.wooden_stool_01, 0.5), -0.55, 0, -1.25, 0.7);
  if (m.carved_wooden_plate) { const p = put(fit(m.carved_wooden_plate, 0.34, 'x'), -1.6, 1.75, z0 + 0.14); p.rotation.x = Math.PI / 2; }
  if (m.brass_pan_01) { const p = put(fit(m.brass_pan_01, 0.4, 'x'), 2.37, 1.55, -1.9, -Math.PI / 2); p.rotation.z = Math.PI / 2; }

  // étagères chargées de part et d'autre de la fenêtre
  const jars = ['ceramic_vase_01', 'ceramic_vase_02', 'ceramic_vase_03', 'antique_ceramic_vase_01', 'jug_01', 'brass_pot_01', 'pot_enamel_01'].filter(k => m[k]);
  const shelf = (x0, x1, y, z, rot) => {
    box(x1 - x0, 0.04, 0.26, (x0 + x1) / 2, y, z, woodM);
    let x = x0 + 0.08, k = 0;
    while (x < x1 - 0.08) { const src = m[jars[k % jars.length]]; const sz = 0.12 + ((k * 37) % 9) * 0.012; const o = fit(src.clone(), sz); o.position.set(x, y + 0.02, z + ((k % 2) ? 0.04 : -0.04)); o.rotation.y = k; sc.add(o); x += sz * 0.9 + 0.03; k++; }
  };
  [1.3, 1.72].forEach(y => { shelf(-1.55, -0.12, y, z0 + 0.25); shelf(1.52, 2.35, y, z0 + 0.25); });
  shelf(-1.55, -0.12, 0.98, z0 + 0.25);
  // casseroles et bouquets suspendus au-dessus du poêle
  if (m.brass_pan_01) for (let i = 0; i < 3; i++) { const p = fit(m.brass_pan_01.clone(), 0.28 + i * 0.05, 'x'); p.rotation.set(0, -Math.PI / 2, Math.PI / 2); p.position.set(2.42, 1.45 + i * 0.05, -0.9 + i * 0.32); sc.add(p); }
  // livres empilés par terre et sur le tabouret
  if (m.decorative_book_set_01) { put(fit(m.decorative_book_set_01.clone(), 0.36, 'x'), -0.55, 0.5, -1.25, 1.1); put(fit(m.decorative_book_set_01.clone(), 0.42, 'x'), -1.35, 0, -0.6, 0.4); }
  if (m.wicker_basket_01) put(fit(m.wicker_basket_01.clone(), 0.36, 'x'), 1.25, 0, -1.95, 1.2);
  if (m.potted_plant_01) { put(fit(m.potted_plant_01.clone(), 0.55), -1.75, 0, -2.0); }
  // herbes qui sèchent, accrochées tête en bas aux poutres
  const herbs = [];
  for (let i = 0; i < 18; i++) {
    const src = i % 2 ? m.nettle_plant : m.fern_02; if (!src) continue;
    const h = fit(src.clone(), 0.42 + (i % 3) * 0.08); h.rotation.x = Math.PI; h.position.set(-2.1 + (i % 9) * 0.5 + (i > 8 ? 0.25 : 0), H - 0.12, z0 + 0.5 + (i > 8 ? 1.05 : 0) + 0.02); h.rotation.y = i; sc.add(h); herbs.push(h);
    const s = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.12), woodM); s.position.set(h.position.x, H - 0.08, h.position.z); sc.add(s);
  }
  window.__herbs = herbs;
  document.title = 'ghibli-test ready';
});

// rendu peint : filtre de Kuwahara, puis léger étalonnage chaud
const Kuwahara = {
  uniforms: { tDiffuse: { value: null }, res: { value: new THREE.Vector2(innerWidth, innerHeight) }, r: { value: 4 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform vec2 res; uniform int r; varying vec2 vUv;
  void main(){ vec2 px=1.0/res; vec3 m[4]; vec3 s[4]; for(int k=0;k<4;k++){m[k]=vec3(0.);s[k]=vec3(0.);}
    for(int j=-6;j<=0;j++){ for(int i=-6;i<=0;i++){ if(-i>r||-j>r) continue;
      vec3 c; c=texture2D(tDiffuse,vUv+vec2(i,j)*px).rgb; m[0]+=c; s[0]+=c*c;
      c=texture2D(tDiffuse,vUv+vec2(-i,j)*px).rgb; m[1]+=c; s[1]+=c*c;
      c=texture2D(tDiffuse,vUv+vec2(i,-j)*px).rgb; m[2]+=c; s[2]+=c*c;
      c=texture2D(tDiffuse,vUv+vec2(-i,-j)*px).rgb; m[3]+=c; s[3]+=c*c; } }
    float n=float((r+1)*(r+1)); float best=1e9; vec3 col=vec3(0.);
    for(int k=0;k<4;k++){ vec3 mu=m[k]/n; vec3 v=abs(s[k]/n-mu*mu); float sv=v.r+v.g+v.b; if(sv<best){best=sv;col=mu;} }
    float l=dot(col,vec3(.299,.587,.114)); col=mix(vec3(l),col,1.18); col*=vec3(1.03,1.0,.95);
    gl_FragColor=vec4(col,1.0); }`
};
const comp = new EffectComposer(R); comp.addPass(new RenderPass(sc, cam));
comp.addPass(new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.35, 0.6, 0.85));
comp.addPass(new OutputPass());
const kw = new ShaderPass(Kuwahara); comp.addPass(kw);

const look = V(0.55, 1.08, -2.2); let t0 = performance.now();
window.__ghibliFrame = (sec) => {
  const tt = sec;
  cam.position.set(0.2 + Math.sin(tt * 0.15) * 0.1, 1.3 + Math.sin(tt * 0.21) * 0.03, 1.25); cam.lookAt(look);
  const a = dust.geometry.attributes.position; for (let i = 0; i < N; i++) { a.array[i * 3 + 1] += Math.sin(tt + i) * 0.0004; } a.needsUpdate = true;
  if (window.__herbs) window.__herbs.forEach((h, i) => h.rotation.z = Math.PI + Math.sin(tt * 0.8 + i) * 0.03);
  fire.intensity = 2.2 * (0.85 + 0.1 * Math.sin(tt * 9) + 0.05 * Math.sin(tt * 23));
  comp.render();
};
R.setAnimationLoop(() => window.__ghibliFrame((performance.now() - t0) / 1000));
addEventListener('resize', () => { R.setSize(innerWidth, innerHeight); comp.setSize(innerWidth, innerHeight); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); kw.uniforms.res.value.set(innerWidth, innerHeight); });
