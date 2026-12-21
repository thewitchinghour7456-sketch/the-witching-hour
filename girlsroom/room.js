// the girls' room — 3D bedroom
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';

const PH = 'https://api.polyhaven.com/files/';
const ffetch = (u) => fetch(u).then(r => r.json());

export async function mount(host, opts = {}) {
  const IMG = opts.images || {};
  const W = () => host.clientWidth, H = () => host.clientHeight;
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(W(), H());
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.3;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#f3d2c4');
  const camera = new THREE.PerspectiveCamera(52, W() / H(), 0.05, 200);
  camera.position.set(0, 1.55, 2.0);

  const tl = new THREE.TextureLoader(); tl.setCrossOrigin('anonymous');
  const gltf = new GLTFLoader(); gltf.setCrossOrigin('anonymous');
  const maxAniso = renderer.capabilities.getMaxAnisotropy();

  // ---------- textures ----------
  async function phTex(id, rep = [1, 1], res = '1k') {
    const f = await ffetch(PH + id);
    const pick = (k) => f[k] && f[k][res] && (f[k][res].jpg || f[k][res].png);
    const load = (o, srgb) => new Promise(res2 => { if (!o) return res2(null); tl.load(o.url, t => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); t.anisotropy = maxAniso; if (srgb) t.colorSpace = THREE.SRGBColorSpace; res2(t) }, undefined, () => res2(null)) });
    const [map, normalMap, roughnessMap] = await Promise.all([load(pick('Diffuse'), true), load(pick('nor_gl'), false), load(pick('Rough'), false)]);
    return { map, normalMap, roughnessMap };
  }
  async function phModel(id) {
    const f = await ffetch(PH + id);
    const g = f.gltf['1k'] || f.gltf['2k'];
    const inc = g.gltf.include || {}; const map = {}; for (const k in inc) map[k.split('/').pop()] = inc[k].url;
    const mgr = new THREE.LoadingManager(); mgr.setURLModifier(u => { const b = decodeURIComponent(u.split('?')[0].split('/').pop()); return map[b] || u });
    const ld = new GLTFLoader(mgr); ld.setCrossOrigin('anonymous');
    return new Promise((res, rej) => ld.load(g.gltf.url, d => { d.scene.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; if (o.material.map) o.material.map.anisotropy = maxAniso } }); res(d.scene) }, undefined, rej));
  }

  // ---------- room shell ----------
  const RX = 2.4, RZ = 2.2, RH = 2.7;
  const room = new THREE.Group(); scene.add(room);
  const wallMat = new THREE.MeshStandardMaterial({ color: '#f0cdcf', roughness: .92 });
  const trimMat = new THREE.MeshStandardMaterial({ color: '#fbf3ee', roughness: .6 });
  const floorMat = new THREE.MeshStandardMaterial({ color: '#c9a07c', roughness: .7 });
  const ceilMat = new THREE.MeshStandardMaterial({ color: '#fbefe9', roughness: .95 });
  const box = (w, h, d, m, x, y, z, cast = false) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.receiveShadow = true; b.castShadow = cast; room.add(b); return b };
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(RX * 2, RZ * 2), floorMat); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; room.add(floor);
  const ceil = new THREE.Mesh(new THREE.PlaneGeometry(RX * 2, RZ * 2), ceilMat); ceil.rotation.x = Math.PI / 2; ceil.position.y = RH; room.add(ceil);
  // window in back wall
  const WX = 0.55, WW = 1.25, WY0 = 0.82, WY1 = 2.25, T = 0.12;
  box(RX + WX - WW / 2, RH, T, wallMat, (-RX + WX - WW / 2) / 2, RH / 2, -RZ, true);              // left of window
  box(RX - WX - WW / 2, RH, T, wallMat, (RX + WX + WW / 2) / 2, RH / 2, -RZ, true);               // right of window
  box(WW, WY0, T, wallMat, WX, WY0 / 2, -RZ, true);                                               // below
  box(WW, RH - WY1, T, wallMat, WX, (RH + WY1) / 2, -RZ, true);                                   // above
  box(T, RH, RZ * 2, wallMat, -RX, RH / 2, 0, true); box(T, RH, RZ * 2, wallMat, RX, RH / 2, 0, true); box(RX * 2, RH, T, wallMat, 0, RH / 2, RZ, true);
  // skirting + window frame
  [[-RX + .02, 0, 0, .03, .14, RZ * 2], [RX - .02, 0, 0, .03, .14, RZ * 2]].forEach(([x, , , w, h, d]) => box(w, h, d, trimMat, x, h / 2, 0));
  box(RX * 2, .14, .03, trimMat, 0, .07, -RZ + .07);
  const fr = .07; box(WW + fr * 2, fr, .16, trimMat, WX, WY0 - fr / 2 + .01, -RZ + .02, true); box(WW + fr * 2, fr, .16, trimMat, WX, WY1 + fr / 2, -RZ + .02, true);
  box(fr, WY1 - WY0, .16, trimMat, WX - WW / 2 - fr / 2, (WY0 + WY1) / 2, -RZ + .02); box(fr, WY1 - WY0, .16, trimMat, WX + WW / 2 + fr / 2, (WY0 + WY1) / 2, -RZ + .02);
  box(.04, WY1 - WY0, .05, trimMat, WX, (WY0 + WY1) / 2, -RZ, true); box(WW, .04, .05, trimMat, WX, (WY0 + WY1) / 2 + .15, -RZ, true);
  box(WW + .3, .04, .22, trimMat, WX, WY0 - .02, -RZ + .1); // sill

  // ---------- light ----------
  const hemi = new THREE.HemisphereLight('#ffe8dc', '#b98a7a', 1.0); scene.add(hemi);
  const sun = new THREE.DirectionalLight('#ffb878', 6);
  sun.position.set(5.0, 4.2, -6.0); sun.target.position.set(-1.0, 0.6, -1.0);
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0004; sun.shadow.normalBias = .02;
  Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: .5, far: 20 });
  scene.add(sun, sun.target);
  const bounce = new THREE.PointLight('#ffb89a', .9, 6, 2); bounce.position.set(-0.4, 0.6, -0.6); scene.add(bounce);
  RectAreaLightUniformsLib.init();
  const winLight = new THREE.RectAreaLight('#ffe2c8', 5, WW, WY1 - WY0); winLight.position.set(WX, (WY0 + WY1) / 2, -RZ + .08); winLight.lookAt(WX, 1.2, 1); scene.add(winLight);

  // environment / view through the window
  let envTex = null; const rgbe = new RGBELoader(); rgbe.setCrossOrigin('anonymous');
  ffetch(PH + (opts.hdri || 'evening_field')).then(f => rgbe.load(f.hdri['1k'].hdr.url, t => {
    t.mapping = THREE.EquirectangularReflectionMapping;
    const pm = new THREE.PMREMGenerator(renderer); envTex = pm.fromEquirectangular(t).texture;
    const sky = new THREE.Mesh(new THREE.SphereGeometry(60, 48, 24), new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide, toneMapped: true }));
    sky.rotation.y = opts.skyRot ?? 1.2; sky.material.color.setScalar(2.4); scene.add(sky); scene.background = null;
  }));

  // light shafts (soft beams through the window)
  function beamTex() { const c = document.createElement('canvas'); c.width = 64; c.height = 256; const g = c.getContext('2d'); const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, 'rgba(255,220,170,.55)'); gr.addColorStop(1, 'rgba(255,220,170,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 256); const gx = g.createLinearGradient(0, 0, 64, 0); gx.addColorStop(0, 'rgba(0,0,0,1)'); gx.addColorStop(.5, 'rgba(0,0,0,0)'); gx.addColorStop(1, 'rgba(0,0,0,1)'); g.globalCompositeOperation = 'destination-out'; g.fillStyle = gx; g.fillRect(0, 0, 64, 256); return new THREE.CanvasTexture(c) }
  const btex = beamTex(); const beams = new THREE.Group(); scene.add(beams);
  for (let i = 0; i < 7; i++) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(.35 + Math.random() * .3, 3.4), new THREE.MeshBasicMaterial({ map: btex, transparent: true, opacity: .16 + Math.random() * .1, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
    const x = WX - WW / 2 + .1 + i / 6 * (WW - .2), y = WY0 + .25 + Math.random() * (WY1 - WY0 - .5);
    m.position.set(x, y, -RZ + .1);
    const dir = new THREE.Vector3().subVectors(sun.target.position, sun.position).normalize();
    m.geometry.translate(0, -1.7, 0); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), dir); m.rotateY(Math.random() * Math.PI);
    beams.add(m);
  }
  // dust
  const N = 420, dpos = new Float32Array(N * 3), dseed = new Float32Array(N);
  for (let i = 0; i < N; i++) { dpos[i * 3] = WX - .9 + Math.random() * 2.4; dpos[i * 3 + 1] = .2 + Math.random() * 2.2; dpos[i * 3 + 2] = -RZ + .2 + Math.random() * 2.6; dseed[i] = Math.random() * 100 }
  const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(dpos, 3));
  const dsprite = (() => { const c = document.createElement('canvas'); c.width = c.height = 32; const g = c.getContext('2d'); const r = g.createRadialGradient(16, 16, 0, 16, 16, 16); r.addColorStop(0, 'rgba(255,240,215,1)'); r.addColorStop(1, 'rgba(255,240,215,0)'); g.fillStyle = r; g.fillRect(0, 0, 32, 32); return new THREE.CanvasTexture(c) })();
  const dust = new THREE.Points(dg, new THREE.PointsMaterial({ size: .012, map: dsprite, transparent: true, opacity: .75, depthWrite: false, blending: THREE.AdditiveBlending })); scene.add(dust);

  // curtains (sheer, swaying)
  const curtains = [];
  const curtMat = new THREE.MeshStandardMaterial({ color: '#fff3ef', roughness: .9, transparent: true, opacity: .62, side: THREE.DoubleSide, emissive: '#ffd9b8', emissiveIntensity: .25 });
  [[-1, WX - WW / 2 - .12], [1, WX + WW / 2 + .12]].forEach(([s, x]) => {
    const g = new THREE.PlaneGeometry(.55, 2.05, 18, 24); const p = g.attributes.position; const base = p.array.slice();
    const m = new THREE.Mesh(g, curtMat); m.position.set(x, 1.47, -RZ + .2); m.castShadow = true; scene.add(m); curtains.push({ m, base, s });
  });
  box(WW + 1.2, .03, .03, trimMat, WX, 2.52, -RZ + .2);

  // ---------- furniture ----------
  const P = [];
  const put = (id, x, y, z, ry = 0, s = 1, cb) => P.push(phModel(id).then(o => { o.position.set(x, y, z); o.rotation.y = ry; o.scale.setScalar(s); scene.add(o); cb && cb(o); return o }).catch(e => console.warn('model', id, e)));
  const onTop = (o, base) => { /* place o on top of base bbox */ const b = new THREE.Box3().setFromObject(base); o.position.y = b.max.y; };
  const groups = {};
  put('old_bed_frame', -1.25, 0, -1.15, 0, 1, o => groups.bed = o);
  put('painted_wooden_nightstand', -0.05, 0, -1.92, 0, 1, o => groups.night = o);
  put('vintage_wooden_drawer_01', RX - .32, 0, -0.35, -Math.PI / 2, 1, o => groups.dresser = o);
  put('ornate_mirror_01', RX - .07, 1.55, -0.35, -Math.PI / 2, 1, o => groups.mirror = o);
  put('ArmChair_01', 1.75, 0, -1.45, -0.7, 1, o => groups.chair = o);
  put('vintage_suitcase', -1.3, 0, 0.35, 0.25);
  put('wicker_basket_02', 1.15, 0, -1.85, 0.3);
  put('potted_plant_02', -0.65, 0, -1.95, 0);
  put('painted_wooden_cabinet', -RX + .35, 0, 1.25, Math.PI / 2, 1, o => groups.wardrobe = o);
  put('Ottoman_01', 0.9, 0, 0.75, 0.4);
  put('brass_candleholders', WX - .35, WY0, -RZ + .12, 0, 1);
  put('ceramic_vase_02', WX + .35, WY0, -RZ + .12, 0, 1);
  put('throw_pillows_01', -1.25, 0.55, -1.75, 0, 1, o => groups.pillows = o);

  await Promise.all(P);
  // small objects placed on top of furniture once sizes are known
  const top = (o) => new THREE.Box3().setFromObject(o).max.y;
  const Q = [];
  if (groups.night) { const y = top(groups.night); Q.push(phModel('alarm_clock_01').then(o => { o.position.set(-0.1, y, -1.9); o.rotation.y = .5; scene.add(o) }), phModel('portable_cassette_player').then(o => { o.position.set(0.08, y, -1.95); o.rotation.y = -.3; scene.add(o) })) }
  if (groups.dresser) { const y = top(groups.dresser); Q.push(phModel('standing_picture_frame_01').then(o => { o.position.set(RX - .3, y, -0.75); o.rotation.y = -Math.PI / 2 - .3; scene.add(o); framePic(o, IMG.f1 || 'img/p_reading.webp') }), phModel('standing_picture_frame_02').then(o => { o.position.set(RX - .28, y, 0.05); o.rotation.y = Math.PI + .25; scene.add(o); framePic(o, IMG.f2 || 'img/val3.webp') }), phModel('antique_ceramic_vase_01').then(o => { o.position.set(RX - .3, y, -0.4); scene.add(o) })) }
  Q.push(phModel('hanging_picture_frame_01').then(o => { o.position.set(-RX + .07, 1.75, -0.6); o.rotation.y = Math.PI / 2; scene.add(o); framePic(o, IMG.h1 || 'img/p_roses.webp') }));
  Q.push(phModel('hanging_picture_frame_02').then(o => { o.position.set(-RX + .07, 1.55, 0.05); o.rotation.y = Math.PI / 2; scene.add(o); framePic(o, IMG.h2 || 'img/p_face.webp') }));
  await Promise.all(Q);

  // bed linen: mattress + duvet if the frame has none
  if (groups.bed) {
    const b = new THREE.Box3().setFromObject(groups.bed); const sz = b.getSize(new THREE.Vector3()), c = b.getCenter(new THREE.Vector3());
    const lin = await phTex('rough_linen', [2, 3]);
    const sheet = new THREE.MeshStandardMaterial({ color: '#fff7f2', roughness: .95, ...lin }); sheet.map && (sheet.map = null);
    const mat = new THREE.Mesh(new THREE.BoxGeometry(sz.x * .86, .2, sz.z * .82), sheet); mat.position.set(c.x, b.min.y + sz.y * .42, c.z + .03); mat.castShadow = mat.receiveShadow = true; scene.add(mat);
    // soft duvet with folds
    const dgeo = new THREE.PlaneGeometry(sz.x * .95, sz.z * .62, 40, 40); const dp = dgeo.attributes.position;
    for (let i = 0; i < dp.count; i++) { const x = dp.getX(i), y = dp.getY(i); dp.setZ(i, .03 * Math.sin(x * 9 + y * 3) + .02 * Math.sin(y * 13) + (Math.abs(x) > sz.x * .42 ? -(Math.abs(x) - sz.x * .42) * 2.2 : 0)) }
    dgeo.computeVertexNormals();
    const fl = await phTex('floral_jacquard', [3, 2]); const duvet = new THREE.Mesh(dgeo, new THREE.MeshStandardMaterial({ color: '#f4c9cf', roughness: .95, map: null, normalMap: fl.normalMap || lin.normalMap, side: THREE.DoubleSide }));
    duvet.rotation.x = -Math.PI / 2; duvet.position.set(c.x, mat.position.y + .11, c.z + sz.z * .17); duvet.castShadow = duvet.receiveShadow = true; scene.add(duvet);
    if (groups.pillows) { groups.pillows.position.set(c.x, mat.position.y + .1, b.min.z + .25) }
  }
  // floor + walls textures
  phTex(opts.floor || 'old_wood_floor', [3, 3]).then(t => { Object.assign(floorMat, t); floorMat.color.set('#ffffff'); floorMat.needsUpdate = true });
  phTex('painted_plaster_wall', [2, 1.2]).then(t => { wallMat.normalMap = t.normalMap; wallMat.roughnessMap = t.roughnessMap; wallMat.needsUpdate = true });
  // rug
  phTex('curly_teddy_natural', [3, 2]).then(t => { const r = new THREE.Mesh(new THREE.CircleGeometry(.95, 64), new THREE.MeshStandardMaterial({ color: '#f2c3cb', roughness: 1, ...t, map: t.map })); r.material.color.set('#f6cbd2'); r.rotation.x = -Math.PI / 2; r.scale.set(1.35, 1, 1); r.position.set(0.25, .005, 0.1); r.receiveShadow = true; scene.add(r) });

  function framePic(o, url) {
    if (!url) return; let best = null, area = 0;
    o.traverse(m => { if (m.isMesh) { const n = (m.name + ' ' + (m.material.name || '')).toLowerCase(); const bb = new THREE.Box3().setFromObject(m).getSize(new THREE.Vector3()); const a = Math.max(bb.x * bb.y, bb.y * bb.z, bb.x * bb.z); if (/pic|photo|image|canvas|art|glass|inner/.test(n) && a > area) { best = m; area = a } } });
    if (!best) return; tl.load((url.startsWith('http') ? '' : (opts.base || '')) + url, t => { t.colorSpace = THREE.SRGBColorSpace; best.material = new THREE.MeshStandardMaterial({ map: t, roughness: .5 }) });
  }


  // ---------- taped photos + valentines on the wall by the bed ----------
  const base = opts.base || '';
  const taped = opts.taped || [
    ['p_face', -RX + .07, 1.62, -1.55, .30, -.06], ['p_reading', -RX + .07, 1.30, -1.25, .26, .05], ['val3', -RX + .07, 1.70, -1.15, .20, .1],
    ['p_roses', -RX + .07, 1.92, -1.62, .22, .04], ['val1', -RX + .07, 1.38, -1.72, .18, -.12], ['p_bush', -RX + .07, 1.98, -1.22, .24, -.04],
    ['val2', -RX + .07, 1.12, -1.50, .16, .14], ['p_cape', -1.65, 1.78, -RZ + .07, .26, .05], ['val4', -1.25, 1.95, -RZ + .07, .17, -.1], ['p_mirror', -0.85, 1.72, -RZ + .07, .24, -.05]];
  const tapeMat = new THREE.MeshStandardMaterial({ color: '#f4ecd8', roughness: .9, transparent: true, opacity: .8 });
  taped.forEach(([n, x, y, z, w, r]) => tl.load(base + 'img/' + n + '.webp', t => {
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = maxAniso; const a = t.image.height / t.image.width;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w * a), new THREE.MeshStandardMaterial({ map: t, roughness: .55, side: THREE.DoubleSide, alphaTest: .05, transparent: n.startsWith('val') }));
    const g = new THREE.Group(); g.add(m); g.position.set(x, y, z);
    if (Math.abs(x + RX - .07) < .01) g.rotation.y = Math.PI / 2; g.rotateZ(r); m.receiveShadow = true;
    if (!n.startsWith('val')) { const tp = new THREE.Mesh(new THREE.PlaneGeometry(.07, .025), tapeMat); tp.position.set(0, w * a / 2, .002); tp.rotation.z = .2; g.add(tp) }
    scene.add(g);
  }));
  // fairy lights over the bed
  const bulbs = new THREE.Group(); scene.add(bulbs);
  const bulbMat = new THREE.MeshBasicMaterial({ color: '#ffd9a0' });
  const pA = new THREE.Vector3(-RX + .05, 2.35, -RZ + .05), pB = new THREE.Vector3(-RX + .05, 2.25, 0.3), pC = new THREE.Vector3(0.0, 2.38, -RZ + .05);
  [[pA, pB], [pA, pC]].forEach(([a, b]) => { const n = 22; const pts = []; for (let i = 0; i <= n; i++) { const t = i / n; const p = a.clone().lerp(b, t); p.y -= Math.sin(t * Math.PI) * .22; pts.push(p); if (i % 2 == 1) { const s = new THREE.Mesh(new THREE.SphereGeometry(.014, 10, 8), bulbMat); s.position.copy(p); s.position.y -= .02; bulbs.add(s) } }
    const c = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, .002, 4), new THREE.MeshBasicMaterial({ color: '#3b3330' })); bulbs.add(c) });
  const fairy = new THREE.PointLight('#ffc98a', .8, 2.5, 2); fairy.position.set(-1.6, 2.1, -1.3); scene.add(fairy);

  // mirror reflection of the room
  setTimeout(() => { if (!groups.mirror) return; const rt = new THREE.WebGLCubeRenderTarget(256); rt.texture.type = THREE.HalfFloatType; const cc = new THREE.CubeCamera(.05, 20, rt); cc.position.set(RX - .4, 1.5, -0.35); scene.add(cc); groups.mirror.visible = false; cc.update(renderer, scene); groups.mirror.visible = true; groups.mirror.traverse(m => { if (m.isMesh) { m.material.envMap = rt.texture; m.material.envMapIntensity = 1.2; m.material.needsUpdate = true } }) }, opts.mirrorDelay ?? 5000);

  // ---------- camera path ----------
  const K = opts.keys || [
    { p: [0.2, 1.6, 2.05], t: [0.0, 1.15, -1.2] },
    { p: [-0.35, 1.35, 0.55], t: [-1.3, 0.75, -1.3] },
    { p: [0.9, 1.5, 0.35], t: [2.4, 1.35, -0.35] },
    { p: [0.35, 1.45, -0.55], t: [0.55, 1.45, -2.3] },
    { p: [-0.6, 1.55, 0.6], t: [-2.4, 1.6, -0.3] },
    { p: [0.2, 1.6, 2.05], t: [0.0, 1.15, -1.2] }];
  const v3 = a => new THREE.Vector3(...a);
  const curP = new THREE.CatmullRomCurve3(K.map(k => v3(k.p)), false, 'centripetal'), curT = new THREE.CatmullRomCurve3(K.map(k => v3(k.t)), false, 'centripetal');
  let f = 0, target = 0, mx = 0, my = 0, tmx = 0, tmy = 0;
  host.addEventListener('pointermove', e => { const b = host.getBoundingClientRect(); tmx = (e.clientX - b.left) / b.width - .5; tmy = (e.clientY - b.top) / b.height - .5 });
  const look = new THREE.Vector3();
  function place() {
    const p = curP.getPoint(f), t = curT.getPoint(f); camera.position.copy(p);
    mx += (tmx - mx) * .05; my += (tmy - my) * .05;
    look.copy(t); look.x += mx * .5; look.y -= my * .3; camera.lookAt(look);
  }
  const clock = new THREE.Clock(); let running = true;
  function frame() {
    if (!running) return; const tt = clock.getElapsedTime();
    f += (target - f) * .06; place();
    const a = dg.attributes.position.array; for (let i = 0; i < N; i++) { a[i * 3 + 1] += Math.sin(tt * .3 + dseed[i]) * .0004 + .00008; a[i * 3] += Math.cos(tt * .2 + dseed[i]) * .0003; if (a[i * 3 + 1] > 2.5) a[i * 3 + 1] = .2 } dg.attributes.position.needsUpdate = true;
    curtains.forEach(({ m, base, s }) => { const p = m.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const x = base[i * 3], y = base[i * 3 + 1]; p.setZ(i, .04 * Math.sin(x * 14 + tt * .7) * (1.05 - y / 2) + .02 * Math.sin(y * 3 + tt * .9 + s)) } p.needsUpdate = true; m.geometry.computeVertexNormals() });
    beams.children.forEach((b, i) => b.material.opacity = .14 + .06 * Math.sin(tt * .35 + i));
    renderer.render(scene, camera); opts.onFrame && opts.onFrame(camera, renderer);
    requestAnimationFrame(frame);
  }
  addEventListener('resize', () => { renderer.setSize(W(), H()); camera.aspect = W() / H(); camera.updateProjectionMatrix() });
  frame();
  return { scene, camera, renderer, set(v) { target = v }, jump(v) { target = f = v; place() }, render() { place(); renderer.render(scene, camera) }, stop() { running = false }, groups, THREE };
}
