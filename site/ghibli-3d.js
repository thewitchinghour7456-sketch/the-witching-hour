/* the witch and the wizard : la chaumière au fond des bois.
   Rendu peint (ombres en paliers, filtre de Kuwahara), modèles et textures Poly Haven (CC0).
   Les étiquettes et petits papiers sont rendus nets par-dessus le filtre (masque). */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { GroundProjectedSkybox } from 'three/addons/objects/GroundProjectedSkybox.js';

export function mount(host, opts = {}) {
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const mobile = innerWidth < 760;
  const R = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  R.setPixelRatio(1); R.setSize(host.clientWidth, host.clientHeight);
  R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.12; R.outputColorSpace = THREE.SRGBColorSpace;
  R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
  host.appendChild(R.domElement);
  const sc = new THREE.Scene();
  const fogCol = new THREE.Color(0x9db29a);
  sc.fog = new THREE.FogExp2(fogCol, 0.03);
  const cam = new THREE.PerspectiveCamera(mobile ? 64 : 54, host.clientWidth / host.clientHeight, 0.05, 300);

  const PH = 'https://dl.polyhaven.org/file/ph-assets/';
  const SKYH = opts.skyh || 2.2, SKYY = opts.skyy == null ? 2.2 : opts.skyy;
  const tl = new THREE.TextureLoader(); tl.setCrossOrigin('anonymous');
  const tx = (id, rep) => { const t = tl.load(PH + 'Textures/jpg/1k/' + id + '/' + id + '_diff_1k.jpg'); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); t.anisotropy = 8; return t; };
  const mkCanvasTex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const tt = new THREE.CanvasTexture(c); tt.colorSpace = THREE.SRGBColorSpace; return tt; };
  const grad = new THREE.DataTexture(new Uint8Array([95, 95, 95, 255, 165, 165, 165, 255, 220, 220, 220, 255, 255, 255, 255, 255]), 4, 1);
  grad.minFilter = grad.magFilter = THREE.NearestFilter; grad.needsUpdate = true;
  const mat = (t, c) => new THREE.MeshToonMaterial({ map: t || null, color: c == null ? 0xffffff : c, gradientMap: grad });
  const toon = (o) => o.traverse(m => {
    if (!m.isMesh) return; m.castShadow = m.receiveShadow = true;
    const conv = a => new THREE.MeshToonMaterial({ map: a.map || null, color: a.color ? a.color.clone() : 0xffffff, gradientMap: grad, alphaMap: a.alphaMap || null, alphaTest: (a.alphaTest || (a.transparent || a.alphaMap ? 0.45 : 0)), side: a.side });
    m.material = Array.isArray(m.material) ? m.material.map(conv) : conv(m.material);
  });

  // ---------- la chaumière ----------
  const W = 5.2, H = 2.4, z0 = -2.4, zf = 2.2, t = 0.26, RIDGE = 4.0;
  const wallT = tx('worn_mossy_plasterwall', [2.2, 1.2]), wallIn = tx('white_plaster_rough_01', [2.4, 1.2]), floorT = tx('old_wood_floor', [2.6, 2.4]);
  const beamT = tx('roof_planks', [1, 3]), thatchT = tx('thatch_roof_angled', [3, 2]), stoneT = tx('mossy_stone_wall', [1, 2]);
  const groundT = tx('forest_ground_04', [70, 70]), pathT = tx('stony_dirt_path', [1, 6]);
  const wallM = mat(wallIn, 0xfff9ee), wallOut = mat(wallT, 0xf1ead8), woodM = mat(beamT, 0x8a5c3c), darkWood = mat(beamT, 0x5a3a26);
  const box = (w, h, d, x, y, z, m, p = sc) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = b.receiveShadow = true; p.add(b); return b; };
  // sol de la forêt et chemin
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShadowMaterial({ opacity: 0.32, color: 0x1d2a3a })); ground.rotation.x = -Math.PI / 2; ground.position.y = 0.001; ground.receiveShadow = true; sc.add(ground);
  const fadeT = mkCanvasTex(256, 256, (x) => { const g = x.createRadialGradient(128, 128, 40, 128, 128, 128); g.addColorStop(0, '#fff'); g.addColorStop(1, '#000'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); }); fadeT.colorSpace = THREE.NoColorSpace;
  const patch = new THREE.Mesh(new THREE.CircleGeometry(11, 48), new THREE.MeshToonMaterial({ map: tx('forest_ground_04', [6, 6]), color: 0xcfd6ae, gradientMap: grad, alphaMap: fadeT, transparent: true, depthWrite: false })); patch.rotation.x = -Math.PI / 2; patch.position.set(0, 0.0015, 3.5); patch.receiveShadow = true; sc.add(patch);
  const path = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 14), mat(pathT, 0xe8dcc0)); path.rotation.x = -Math.PI / 2; path.position.set(-1.3, 0.002, zf + 7.1); path.receiveShadow = true; sc.add(path);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(W, zf - z0), mat(floorT, 0xf3dfc2)); floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0.01, (z0 + zf) / 2); floor.receiveShadow = true; sc.add(floor);
  // murs : intérieur clair, extérieur moussu (deux couches)
  const wallPair = (w, h, x, y, z, ry) => { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; box(w, h, t * 0.5, 0, 0, -t * 0.25, wallM, g); box(w, h, t * 0.5, 0, 0, t * 0.25, wallOut, g); sc.add(g); return g; };
  // fond (fenêtre x 0.05..1.35, y 0.95..2.05)
  const wx0 = 0.05, wx1 = 1.35, wy0 = 0.95, wy1 = 2.05;
  wallPair(wx0 + W / 2, H, (-W / 2 + wx0) / 2, H / 2, z0, Math.PI); wallPair(W / 2 - wx1, H, (wx1 + W / 2) / 2, H / 2, z0, Math.PI);
  wallPair(wx1 - wx0, wy0, (wx0 + wx1) / 2, wy0 / 2, z0, Math.PI); wallPair(wx1 - wx0, H - wy1, (wx0 + wx1) / 2, (wy1 + H) / 2, z0, Math.PI);
  // façade (porte x -1.75..-0.85, h 1.95 ; petite fenêtre x 0.6..1.5, y 1.0..1.8)
  const dx0 = -1.75, dx1 = -0.85, dh = 1.95, fx0 = 0.6, fx1 = 1.5, fy0 = 1.0, fy1 = 1.8;
  wallPair(dx0 + W / 2, H, (-W / 2 + dx0) / 2, H / 2, zf, 0);
  wallPair(dx1 - dx0, H - dh, (dx0 + dx1) / 2, (dh + H) / 2, zf, 0);
  wallPair(fx0 - dx1, H, (dx1 + fx0) / 2, H / 2, zf, 0);
  wallPair(fx1 - fx0, fy0, (fx0 + fx1) / 2, fy0 / 2, zf, 0); wallPair(fx1 - fx0, H - fy1, (fx0 + fx1) / 2, (fy1 + H) / 2, zf, 0);
  wallPair(W / 2 - fx1, H, (fx1 + W / 2) / 2, H / 2, zf, 0);
  // côtés
  wallPair(zf - z0, H, -W / 2, H / 2, (z0 + zf) / 2, -Math.PI / 2); wallPair(zf - z0, H, W / 2, H / 2, (z0 + zf) / 2, Math.PI / 2);
  // pignons
  const gable = (x, ry) => { const s = new THREE.Shape(); const hz = (zf - z0) / 2; s.moveTo(-hz, 0); s.lineTo(hz, 0); s.lineTo(0, RIDGE - H); s.closePath(); const g = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: t, bevelEnabled: false }), wallOut); g.rotation.y = ry; g.position.set(x, H, (z0 + zf) / 2); g.castShadow = g.receiveShadow = true; sc.add(g); const gi = g.clone(); gi.material = wallM; gi.scale.set(0.999, 0.999, 0.3); sc.add(gi); };
  gable(-W / 2 - t / 2, Math.PI / 2); gable(W / 2 - t / 2, Math.PI / 2);
  // toit de chaume
  const ov = 0.65, slopeLen = Math.hypot((zf - z0) / 2 + ov, RIDGE - H + 0.35), ang = Math.atan2(RIDGE - H + 0.35, (zf - z0) / 2 + ov);
  const thM = mat(thatchT, 0xe9d7a8);
  [1, -1].forEach(s => { const r = box(W + 1.1, 0.42, slopeLen, 0, 0, 0, thM); r.position.set(0, (RIDGE + H - 0.35) / 2 + 0.12, (z0 + zf) / 2 + s * ((zf - z0) / 4 + ov / 2)); r.rotation.x = s * ang; });
  box(W + 1.2, 0.3, 0.5, 0, RIDGE + 0.12, (z0 + zf) / 2, thM);
  // poutres intérieures
  for (let i = 0; i < 4; i++) box(W, 0.16, 0.18, 0, H - 0.06, z0 + 0.55 + i * 1.2, darkWood);
  // cheminée en pierre
  box(0.7, RIDGE + 0.9, 0.8, W / 2 + 0.48, (RIDGE + 0.9) / 2, -1.3, mat(stoneT, 0xd8d2c0));
  // porte sur charnière
  const doorPivot = new THREE.Group(); doorPivot.position.set(dx0, 0, zf); sc.add(doorPivot);
  const doorM = mat(tx('distressed_painted_planks', [1, 1]), 0x6f8f6a);
  box(dx1 - dx0 - 0.02, dh - 0.02, 0.06, (dx1 - dx0) / 2, dh / 2, 0, doorM, doorPivot);
  box(0.05, 0.05, 0.08, (dx1 - dx0) - 0.12, dh * 0.5, 0.06, mat(null, 0x3a2a20), doorPivot);
  // encadrements
  box(dx1 - dx0 + 0.16, 0.12, t + 0.06, (dx0 + dx1) / 2, dh + 0.06, zf, woodM);
  [[wx0, wx1, wy0, wy1, z0], [fx0, fx1, fy0, fy1, zf]].forEach(([a, b, c, d, z]) => {
    box(b - a + 0.1, 0.07, t + 0.14, (a + b) / 2, c, z, woodM); box(b - a + 0.1, 0.06, t + 0.02, (a + b) / 2, d, z, woodM);
    box(0.06, d - c, t + 0.02, a, (c + d) / 2, z, woodM); box(0.06, d - c, t + 0.02, b, (c + d) / 2, z, woodM);
    box(0.035, d - c, 0.05, (a + b) / 2, (c + d) / 2, z, woodM); box(b - a, 0.035, 0.05, (a + b) / 2, (c + d) / 2 + 0.1, z, woodM);
  });

  // ---------- lumières ----------
  const hemi = new THREE.HemisphereLight(0xd6e2ff, 0x8a7a66, 1.6); sc.add(hemi);
  const sun = new THREE.DirectionalLight(0xffdca8, 3.6); sc.add(sun, sun.target);
  sun.castShadow = true; sun.shadow.mapSize.set(mobile ? 1024 : 2048, mobile ? 1024 : 2048);
  Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 0.5, far: 40 }); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.02; sun.shadow.radius = 3;
  const fire = new THREE.PointLight(0xff8a3c, 2.4, 5, 1.6); fire.position.set(1.95, 0.7, -1.15); sc.add(fire);
  const amb = new THREE.AmbientLight(0xf4f2ee, 0.0); sc.add(amb);
  const fill = new THREE.PointLight(0xffe4bd, 1.6, 7); fill.position.set(-1.2, 1.9, 0.8); sc.add(fill);
  const lantern = new THREE.PointLight(0xffb36a, 1.6, 4, 1.8); lantern.position.set(-2.05, 1.75, zf + 0.35); sc.add(lantern);
  new RGBELoader().load(PH + 'HDRIs/hdr/2k/mossy_forest_2k.hdr', h => { h.mapping = THREE.EquirectangularReflectionMapping; sc.background = h; sc.backgroundIntensity = 0.85; const sky = new GroundProjectedSkybox(h); sky.scale.setScalar(70); sky.height = SKYH; sky.radius = 70; sky.position.y = SKYY; sky.material.fog = false; sky.material.color = new THREE.Color(0.85, 0.85, 0.85); sc.add(sky); FX.push(sky); API.sky = sky; });

  // rayons et poussière près de la fenêtre du fond
  const rayT = mkCanvasTex(64, 256, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(255,236,190,.55)'); g.addColorStop(1, 'rgba(255,236,190,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); const g2 = x.createLinearGradient(0, 0, w, 0); g2.addColorStop(0, '#000'); g2.addColorStop(.25, 'rgba(0,0,0,0)'); g2.addColorStop(.75, 'rgba(0,0,0,0)'); g2.addColorStop(1, '#000'); x.globalCompositeOperation = 'destination-out'; x.fillStyle = g2; x.fillRect(0, 0, w, h); });
  const rayM = new THREE.MeshBasicMaterial({ map: rayT, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, opacity: .26, fog: false });
  const rays = []; for (let i = 0; i < 3; i++) { const r = new THREE.Mesh(new THREE.PlaneGeometry(1.0 - i * .18, 3.2), rayM); r.position.set(0.6 + i * .08, 1.05, -1.35); r.rotation.set(-0.95, 0.35 + i * .12, 0.1); sc.add(r); rays.push(r); }
  const N = 300, dp = new Float32Array(N * 3); for (let i = 0; i < N; i++) { dp[i * 3] = -0.4 + Math.random() * 2.2; dp[i * 3 + 1] = 0.2 + Math.random() * 2.0; dp[i * 3 + 2] = -2.2 + Math.random() * 3.6; }
  const dust = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(dp, 3)), new THREE.PointsMaterial({ size: 0.016, map: mkCanvasTex(32, 32, (x) => { const g = x.createRadialGradient(16, 16, 0, 16, 16, 16); g.addColorStop(0, 'rgba(255,242,214,1)'); g.addColorStop(1, 'rgba(255,242,214,0)'); x.fillStyle = g; x.fillRect(0, 0, 32, 32); }), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: .8, fog: false }));
  sc.add(dust);
  // fumée de la cheminée
  const smokeT = mkCanvasTex(64, 64, (x) => { const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(235,235,230,.55)'); g.addColorStop(1, 'rgba(235,235,230,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); });
  const smoke = []; for (let i = 0; i < 14; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: smokeT, transparent: true, depthWrite: false, opacity: .5 })); s.userData.o = i / 14; sc.add(s); smoke.push(s); }

  // ---------- étiquettes à la main (nettes, hors filtre) ----------
  const TAGS = new THREE.Group(); sc.add(TAGS);
  const HAND = "'Nanum Pen Script','Bradley Hand',cursive";
  function tag(lines, w, pos, rot, o = {}) {
    const px = 512, ratio = o.ratio || 0.55, ph = Math.round(px * ratio);
    const tt = mkCanvasTex(px, ph, (x) => {
      x.fillStyle = o.paper || '#efe5cf'; x.beginPath();
      if (o.shape === 'tag') { x.moveTo(40, 0); x.lineTo(px, 0); x.lineTo(px, ph); x.lineTo(40, ph); x.lineTo(0, ph / 2); x.closePath(); } else x.rect(0, 0, px, ph);
      x.fill();
      x.globalAlpha = .08; for (let i = 0; i < 900; i++) { x.fillStyle = Math.random() > .5 ? '#7a5a30' : '#fff'; x.fillRect(Math.random() * px, Math.random() * ph, 2, 2); } x.globalAlpha = 1;
      if (o.shape === 'tag') { x.fillStyle = '#3b2c20'; x.beginPath(); x.arc(46, ph / 2, 10, 0, 7); x.fill(); }
      x.fillStyle = o.ink || '#1f160f'; x.textAlign = 'center'; x.textBaseline = 'middle';
      const fs = (o.fs || 92) * 1.75; const L = Array.isArray(lines) ? lines : [lines];
      x.lineWidth = 2.2; x.strokeStyle = o.ink || '#1f160f'; L.forEach((l, i) => { x.font = (o.kanji && i === 0 ? fs * 0.9 + "px 'Hiragino Mincho ProN','Yu Mincho',serif" : fs + 'px ' + HAND); const sz = x.measureText(l).width; if (sz > px * 0.86) x.font = x.font.replace(/^[0-9.]+px/, (fs * px * 0.86 / sz) + 'px'); x.strokeText(l, px / 2 + (o.shape === 'tag' ? 18 : 0), ph / 2 + (i - (L.length - 1) / 2) * fs * 0.95); x.fillText(l, px / 2 + (o.shape === 'tag' ? 18 : 0), ph / 2 + (i - (L.length - 1) / 2) * fs * 0.95); });
    });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w * ratio), new THREE.MeshBasicMaterial({ map: tt, color: o.lum || 0xd9d0bf, side: THREE.DoubleSide, transparent: true }));
    m.position.copy(pos); m.rotation.set(rot[0], rot[1], rot[2]); m.layers.enable(1); m.castShadow = true; TAGS.add(m); return m;
  }

  // ---------- modèles ----------
  const BLANK = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mN8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg==';
  const urlMap = {}; const mgr = new THREE.LoadingManager(); mgr.setURLModifier(u => urlMap[u] || u);
  const gl = new GLTFLoader(mgr);
  async function model(id) { const j = await (await fetch('https://api.polyhaven.com/files/' + id)).json(); const g = j.gltf['1k'].gltf, base = g.url.slice(0, g.url.lastIndexOf('/') + 1); for (const k in g.include) urlMap[base + k] = /_(nor|rough|arm|ao|disp|metal|spec|bump)[_.]/i.test(k) ? BLANK : g.include[k].url; return (await gl.loadAsync(g.url)).scene; }
  function fit(o, size, axis = 'y') { const b = new THREE.Box3().setFromObject(o), s = b.getSize(V(0, 0, 0)); o.scale.multiplyScalar(size / s[axis]); const b2 = new THREE.Box3().setFromObject(o), c = b2.getCenter(V(0, 0, 0)); o.position.x -= c.x; o.position.z -= c.z; o.position.y -= b2.min.y; const g = new THREE.Group(); g.add(o); toon(g); return g; }
  const top = o => new THREE.Box3().setFromObject(o).max.y;
  const put = (o, x, y, z, ry = 0) => { if (!o) return null; o.position.set(x, y, z); o.rotation.y = ry; sc.add(o); return o; };
  const ids = ['painted_wooden_table', 'painted_wooden_cabinet', 'barrel_stove', 'Rockingchair_01', 'tea_set_01', 'brass_pot_01', 'jug_01', 'wooden_bowl_01', 'food_apple_01', 'book_encyclopedia_set_01', 'vintage_oil_lamp', 'ceramic_vase_01', 'ceramic_vase_02', 'ceramic_vase_03', 'antique_ceramic_vase_01', 'wicker_basket_01', 'yellow_onion', 'pot_enamel_01', 'wooden_broom', 'fern_02', 'nettle_plant', 'mantel_clock_01', 'wooden_bookshelf_worn', 'carved_wooden_plate', 'brass_pan_01', 'wooden_stool_01', 'spinning_wheel_01', 'throw_pillows_01', 'shrub_03', 'shrub_02', 'shrub_04', 'tree_stump_01', 'wooden_axe_02', 'wooden_bucket_01', 'wooden_lantern_01', 'rock_moss_set_01', 'grass_medium_01', 'flower_heliophila', 'flower_ursinia', 'moss_01'];
  let loaded = 0;
  const m = {}; const cl = k => m[k] ? m[k].clone() : null;
  const EXT = ['shrub_03', 'shrub_02', 'shrub_04', 'grass_medium_01', 'fern_02', 'rock_moss_set_01', 'tree_stump_01', 'wooden_axe_02', 'wooden_bucket_01', 'wooden_lantern_01'];
  const INT = ids.filter(id => EXT.indexOf(id) < 0);
  const loadSet = list => Promise.all(list.map(id => model(id).then(s => { m[id] = s; loaded++; }).catch(e => console.warn('ghibli', id, e))));
  const fontReady = (async () => { try { const ff = new FontFace('Nanum Pen Script', 'url(https://cdn.jsdelivr.net/npm/@fontsource/nanum-pen-script/files/nanum-pen-script-latin-400-normal.woff2)'); await ff.load(); document.fonts.add(ff); } catch (e) {} })();
  Promise.all([loadSet(EXT), fontReady]).then(() => {
    // dehors : la forêt
    const rnd = (a => () => (a = (a * 16807) % 2147483647) / 2147483647)(7);
    for (let i = 0; i < 90; i++) {
      const a = rnd() * Math.PI * 2, r = i < 50 ? 7 + rnd() * 24 : 30 + rnd() * 60; const x = Math.cos(a) * r, z = Math.sin(a) * r;
      if (Math.abs(x + 1.3) < 3.2 && z > 1 && z < 20) continue;
      const src = rnd() > .45 ? 'fir_tree_01' : 'pine_tree_01'; if (!m[src]) continue;
      put(fit(cl(src), 7 + rnd() * 9), x, 0, z, rnd() * 6);
    }
    [['shrub_03', -3.3, 1.2], ['shrub_02', 3.2, 2.6], ['shrub_04', 2.9, -0.5], ['shrub_03', -3.1, -1.8], ['shrub_02', 0.4, 3.1], ['shrub_04', -2.6, 3.4], ['shrub_03', 1.9, 3.0], ['shrub_02', -4.2, 5.5], ['shrub_04', 3.8, 6.2], ['shrub_03', -0.2, -3.4]].forEach(([k, x, z], i) => m[k] && put(fit(cl(k), 0.9 + (i % 3) * 0.3), x, 0, z, i));
    for (let i = 0; i < 22; i++) { const k = i % 3 ? 'grass_medium_01' : 'fern_02'; if (!m[k]) continue; const x = -6 + rnd() * 12, z = 2.6 + rnd() * 10; if (Math.abs(x + 1.3) < 0.9) continue; put(fit(cl(k), k === 'fern_02' ? 0.22 + rnd() * 0.18 : 0.3 + rnd() * 0.3), x, 0, z, rnd() * 6); }
    if (m.rock_moss_set_01) put(fit(cl('rock_moss_set_01'), 2.2, 'x'), 1.4, 0, 6.5, 0.4);
    if (m.tree_stump_01) { const s = put(fit(cl('tree_stump_01'), 0.55), 1.2, 0, 4.0, 1); if (m.wooden_axe_02) { const ax = put(fit(cl('wooden_axe_02'), 0.7), 1.25, top(s) - 0.02, 4.0, 0.6); ax.rotation.z = 1.2; } }
    if (m.wooden_bucket_01) put(fit(cl('wooden_bucket_01'), 0.38), -2.35, 0, zf + 0.55, 0.3);
    if (m.wooden_lantern_01) put(fit(cl('wooden_lantern_01'), 0.4), -2.05, 1.55, zf + 0.35);
    // panneau du chemin
    box(0.06, 1.0, 0.06, -0.35, 0.5, 5.4, darkWood);
    tag(['no pigs allowed'], 0.837, V(-0.35, 0.92, 5.44), [0, -0.15, 0.04], { paper: '#d9c7a0', fs: 96, ratio: 0.38 });

    API.ready = true; if (opts.onReady) opts.onReady();
    return loadSet(INT);
  }).then(() => {
    // dedans
    const table = m.painted_wooden_table && put(fit(m.painted_wooden_table, 1.5, 'x'), 0.55, 0, -1.85);
    const ty = table ? top(table) : 0.78;
    if (m.tea_set_01) put(fit(m.tea_set_01, 0.42, 'x'), 0.25, ty, -1.82, 0.4);
    tag(['tea for Zeniba'], 0.203, V(0.12, ty + 0.012, -1.62), [-Math.PI / 2, 0, 0.25], { shape: 'tag', ratio: 0.36 });
    if (m.wooden_bowl_01) { put(fit(m.wooden_bowl_01, 0.3, 'x'), 0.78, ty, -1.6); if (m.food_apple_01) for (let i = 0; i < 4; i++) put(fit(cl('food_apple_01'), 0.075), 0.74 + (i % 2) * 0.07, ty + 0.04 + (i > 1 ? 0.05 : 0), -1.62 + (i % 3 - 1) * 0.05, i); }
    // la tarte au hareng et à la citrouille
    const pie = new THREE.Group(); const crust = mat(null, 0xc88a4a); const dish = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.13, 0.05, 32), crust); dish.position.y = 0.025; pie.add(dish);
    const top2 = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.012, 32), mat(null, 0xd89a52)); top2.position.y = 0.052; pie.add(top2);
    for (let i = 0; i < 2; i++) { const f = new THREE.Mesh(new THREE.ConeGeometry(0.02, 0.09, 4), mat(null, 0xb87a40)); f.rotation.z = Math.PI / 2; f.scale.set(1, 1, 0.35); f.position.set(-0.03 + i * 0.07, 0.062, 0.02 - i * 0.04); f.rotation.y = i * 1.2; pie.add(f); }
    toon(pie); pie.position.set(1.12, ty, -1.95); sc.add(pie);
    tag(['for Granny', "(her favourite)"], 0.176, V(1.2, ty + 0.012, -1.74), [-Math.PI / 2, 0, -0.3], { ratio: 0.6, fs: 80 });
    // livres de Le Guin et Pratchett, billet de train, lettre
    if (m.book_encyclopedia_set_01) put(fit(cl('book_encyclopedia_set_01'), 0.36, 'x'), -0.05, ty, -2.02, 0.15);
    tag(['A Wizard of Earthsea', 'Le Guin, 1968'], 0.230, V(-0.1, ty + 0.012, -1.62), [-Math.PI / 2, 0, 0.12], { ratio: 0.5, fs: 64 });
    tag(['Equal Rites', 'Pratchett, 1987'], 0.189, V(0.16, ty + 0.012, -1.48), [-Math.PI / 2, 0, -0.2], { ratio: 0.5, fs: 66 });
    tag(['one way', 'Swamp Bottom', '6th stop'], 0.149, V(0.48, ty + 0.012, -1.44), [-Math.PI / 2, 0, 0.5], { paper: '#cfe0d6', ratio: 0.6, fs: 70 });
    if (m.vintage_oil_lamp) put(fit(cl('vintage_oil_lamp'), 0.36), 1.22, ty, -2.1);
    // fleurs bleues et jaunes à la fenêtre
    if (m.jug_01) { const j = put(fit(cl('jug_01'), 0.22), 0.95, 0.99, -2.32); ['flower_heliophila', 'flower_ursinia', 'flower_heliophila'].forEach((k, i) => { if (m[k]) { const f = fit(cl(k), 0.22); f.position.set(0.95 + (i - 1) * 0.03, 1.12, -2.32); f.rotation.set(0, i * 2, (i - 1) * 0.25); sc.add(f); } }); }
    if (m.nettle_plant) put(fit(cl('nettle_plant'), 0.3), 0.3, 0.99, -2.33);
    // buffet et grands bocaux (chapitre des mots)
    const cab = m.painted_wooden_cabinet && put(fit(m.painted_wooden_cabinet, 1.3, 'x'), -2.18, 0, -1.25, Math.PI / 2);
    const cy = cab ? top(cab) : 1.0;
    if (m.ceramic_vase_02) put(fit(cl('ceramic_vase_02'), 0.3), -2.22, cy, -1.6, 0.3);
    if (m.antique_ceramic_vase_01) put(fit(cl('antique_ceramic_vase_01'), 0.3), -2.22, cy, -0.95, 2);
    tag(['魔女', 'majo'], 0.297, V(-2.08, cy + 0.12, -1.6), [0, Math.PI / 2, 0.03], { shape: 'tag', kanji: true, ratio: 0.55, fs: 78 });
    tag(['魔法使い', 'mahōtsukai'], 0.324, V(-2.08, cy + 0.12, -0.95), [0, Math.PI / 2, -0.03], { shape: 'tag', kanji: true, ratio: 0.55, fs: 70 });
    if (m.mantel_clock_01) put(fit(cl('mantel_clock_01'), 0.24), -2.22, cy, -1.28, Math.PI / 2);
    // étagères chargées
    const jars = ['ceramic_vase_01', 'ceramic_vase_02', 'ceramic_vase_03', 'antique_ceramic_vase_01', 'jug_01', 'brass_pot_01', 'pot_enamel_01'].filter(k => m[k]);
    const jarTags = ["Kiki's mum's remedy", 'turnip seeds', 'bath tokens', 'nettle', 'dried lavender', 'for sleep', 'moonwort'];
    let jt = 0;
    const shelf = (x0, x1, y, z) => { box(x1 - x0, 0.04, 0.26, (x0 + x1) / 2, y, z, woodM); let x = x0 + 0.08, k = 0; while (x < x1 - 0.08) { const sz = 0.12 + ((k * 37) % 9) * 0.012; const o = fit(cl(jars[k % jars.length]), sz); o.position.set(x, y + 0.02, z + ((k % 2) ? 0.03 : -0.03)); o.rotation.y = k; sc.add(o); if (k % 3 === 1 && jt < jarTags.length) { tag(jarTags[jt++], 0.176, V(x, y + 0.02 + sz * 0.45, z + 0.115), [0, 0, (k % 2 ? 0.06 : -0.05)], { shape: 'tag', ratio: 0.42, fs: 74 }); } x += sz * 0.9 + 0.035; k++; } };
    [1.3, 1.72].forEach(y => { shelf(-1.6, -0.15, y, z0 + 0.27); shelf(1.55, 2.38, y, z0 + 0.27); });
    shelf(-1.6, -0.15, 0.98, z0 + 0.27);
    // coin de Kiki près de la porte : balai, nœud rouge, carte
    if (m.wooden_broom) { const b = put(fit(cl('wooden_broom'), 1.45), -2.3, 0, 1.55); b.rotation.z = 0.16; b.rotation.y = 0.3; }
    const bow = new THREE.Group(); const red = mat(null, 0xd63a3a);
    [-1, 1].forEach(s => { const l = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.016, 8, 24), red); l.scale.set(1.25, 0.75, 0.5); l.position.x = s * 0.055; l.rotation.z = s * 0.25; bow.add(l); const tl2 = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.11, 0.006), red); tl2.position.set(s * 0.025, -0.07, 0); tl2.rotation.z = s * 0.35; bow.add(tl2); });
    const knot = new THREE.Mesh(new THREE.SphereGeometry(0.022, 12, 8), red); bow.add(knot); toon(bow); bow.position.set(-2.44, 1.55, 1.25); bow.rotation.y = Math.PI / 2; sc.add(bow);
    tag(["Kiki's Delivery Service", 'anything, anywhere', 'by broom'], 0.324, V(-2.455, 1.32, 0.9), [0, Math.PI / 2, -0.04], { paper: '#f3e9d6', ratio: 0.6, fs: 64 });
    // la bibliothèque à gauche (Terremer)
    // la bibliothèque : planches au mur, pleines de livres
    { const sx = -2.33, z1 = -0.4, z2 = 0.6; [0.32, 0.74, 1.16, 1.58].forEach((y, r) => { box(0.3, 0.035, z2 - z1, sx + 0.02, y, (z1 + z2) / 2, woodM); if (m.book_encyclopedia_set_01) { let z = z1 + 0.02; let c = 0; while (z < z2 - 0.12) { const w = 0.3 + ((r * 3 + c) % 3) * 0.05; const bk = fit(cl('book_encyclopedia_set_01'), w, 'x'); bk.rotation.y = Math.PI / 2; bk.position.set(sx + 0.02, y + 0.018, z + w / 2); sc.add(bk); z += w + 0.03; c++; } } }); box(0.3, 1.75, 0.04, sx + 0.02, 0.88, z1 - 0.02, woodM); box(0.3, 1.75, 0.04, sx + 0.02, 0.88, z2 + 0.02, woodM); }
    tag(['Tehanu', 'Le Guin, 1990'], 0.270, V(-2.14, 1.0, 0.1), [0, Math.PI / 2, 0.05], { ratio: 0.5, fs: 78 });
    tag(['to Madame Suliman', 'Royal Palace, Kingsbury'], 0.297, V(-2.14, 0.58, 0.25), [0, Math.PI / 2, -0.06], { paper: '#e9dcc0', ratio: 0.55, fs: 64 });
    if (m.wicker_basket_01) { put(fit(cl('wicker_basket_01'), 0.36, 'x'), -2.05, 0, 1.25, 0.3); tag(['deliveries', 'bakery → clock tower'], 0.189, V(-1.9, 0.33, 1.3), [-1.1, 0.5, 0], { shape: 'tag', ratio: 0.45, fs: 70 }); }
    if (m.spinning_wheel_01) put(fit(cl('spinning_wheel_01'), 1.0), 1.95, 0, 1.45, -2.2);
    // coin du feu
    const st = m.barrel_stove && put(fit(m.barrel_stove, 0.95), 1.95, 0, -1.3, -Math.PI / 2);
    const sty = st ? top(st) : 0.9;
    if (m.pot_enamel_01) put(fit(cl('pot_enamel_01'), 0.24), 1.95, sty, -1.3);
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.0, 16), mat(null, 0x2e2a28)); pipe.position.set(1.95, sty + 0.5, -1.3); sc.add(pipe); const pipe2 = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.7, 16), mat(null, 0x2e2a28)); pipe2.rotation.z = Math.PI / 2; pipe2.position.set(2.25, sty + 1.0, -1.3); sc.add(pipe2);
    const logs = new THREE.Group(); const bark = mat(tx('tree_bark_03', [1, 1]), 0xb89c80); for (let i = 0; i < 9; i++) { const lg = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.5, 10), bark); lg.rotation.z = Math.PI / 2; lg.position.set(0, 0.06 + Math.floor(i / 4) * 0.1, (i % 4) * 0.115 - 0.17); logs.add(lg); } toon(logs); logs.position.set(2.2, 0, -0.45); sc.add(logs);
    tag(["Calcifer's logs", 'dry ones only!!'], 0.270, V(2.2, 0.37, -0.44), [-Math.PI / 2, 0, 1.3], { shape: 'tag', ratio: 0.48, fs: 76 });
    const sootM = mat(null, 0x161210); for (let i = 0; i < 7; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.025 + (i % 3) * 0.008, 10, 8), sootM); s.position.set(1.55 + (i % 4) * 0.05, 0.02, -1.0 + Math.floor(i / 4) * 0.06); sc.add(s); }
    tag(['bacon', 'eggs', 'bread', '(+ something for C.)'], 0.216, V(2.465, 1.3, -0.95), [0, -Math.PI / 2, 0.05], { ratio: 1.0, fs: 74 });
    if (m.Rockingchair_01) put(fit(cl('Rockingchair_01'), 1.0), 1.2, 0, -0.25, -2.4);
    if (m.throw_pillows_01) put(fit(cl('throw_pillows_01'), 0.36, 'x'), 1.24, 0.42, -0.22, -2.4);
    // le tricot de Zeniba et l'élastique violet
    if (m.wooden_stool_01) { const s = put(fit(cl('wooden_stool_01'), 0.45), 0.55, 0, -0.55, 0.7); const sy = top(s);
      const ball = new THREE.Mesh(new THREE.SphereGeometry(0.07, 20, 14), mat(tx('knitted_fleece', [1, 1]), 0x9a7bc4)); ball.position.set(0.5, sy + 0.07, -0.55); sc.add(ball);
      const knit = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.012, 0.14), mat(tx('knitted_fleece', [2, 2]), 0xb6a2d8)); knit.position.set(0.62, sy + 0.008, -0.5); knit.rotation.y = 0.4; sc.add(knit);
      const tie = new THREE.Mesh(new THREE.TorusGeometry(0.022, 0.006, 8, 24), new THREE.MeshToonMaterial({ color: 0xb48cff, gradientMap: grad, emissive: 0x3a1a6a })); tie.rotation.x = Math.PI / 2; tie.position.set(0.66, sy + 0.022, -0.48); sc.add(tie);
      tag(['made by everyone'], 0.176, V(0.7, sy + 0.016, -0.6), [-Math.PI / 2, 0, -0.4], { shape: 'tag', ratio: 0.4, fs: 80 });
      [-1, 1].forEach(s2 => { const n = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.26, 6), mat(null, 0xd8c8a0)); n.rotation.z = Math.PI / 2 + s2 * 0.25; n.rotation.y = 0.4; n.position.set(0.62, sy + 0.02, -0.5); sc.add(n); }); }
    if (m.wicker_basket_01) { put(fit(cl('wicker_basket_01'), 0.42, 'x'), -0.95, 0, -1.6, 0.5); if (m.yellow_onion) for (let i = 0; i < 5; i++) put(fit(cl('yellow_onion'), 0.09), -1.0 + (i % 3) * 0.08, 0.22, -1.62 + (i % 2) * 0.08, i); }
    if (m.carved_wooden_plate) { const p = put(fit(cl('carved_wooden_plate'), 0.34, 'x'), -1.0, 1.95, z0 + 0.15); p.rotation.x = Math.PI / 2; }
    if (m.brass_pan_01) for (let i = 0; i < 3; i++) { const p = fit(cl('brass_pan_01'), 0.26 + i * 0.05, 'x'); p.rotation.set(0, -Math.PI / 2, Math.PI / 2); p.position.set(2.44, 1.5 + i * 0.05, 0.1 + i * 0.3); sc.add(p); }
    if (m.moss_01) [[1.6, 2.5], [-2.9, 0.4], [2.8, -1.6]].forEach(([x, z], i) => put(fit(cl('moss_01'), 0.8, 'x'), x, 0, z, i));
    // herbes qui sèchent sous les poutres
    const herbs = []; for (let i = 0; i < 20; i++) { const src = i % 2 ? m.nettle_plant : m.fern_02; if (!src) continue; const h = fit(src.clone(), 0.42 + (i % 3) * 0.1); h.rotation.x = Math.PI; h.position.set(-2.2 + (i % 10) * 0.48, H - 0.12, z0 + 0.55 + (i > 9 ? 1.2 : 0) + 0.02); h.rotation.y = i; sc.add(h); herbs.push(h); const s = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.12), darkWood); s.position.set(h.position.x, H - 0.06, h.position.z); sc.add(s); }
    for (let i = 0; i < 9; i++) { const src = i % 2 ? m.fern_02 : m.nettle_plant; if (!src) continue; const h = fit(src.clone(), 0.35 + (i % 3) * 0.08); h.rotation.x = Math.PI; h.position.set(-2.0 + i * 0.5, H - 0.12, z0 + 2.95); h.rotation.y = i * 2; sc.add(h); herbs.push(h); }
    const rugM = mat(tx('quatrefoil_jacquard_fabric', [2, 3]), 0xa88f74); const rug = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 1.4), rugM); rug.rotation.x = -Math.PI / 2; rug.position.set(0.7, 0.014, -0.4); rug.receiveShadow = true; sc.add(rug);
    const rug2 = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.8), mat(tx('fabric_pattern_07', [1, 1]), 0xc9b898)); rug2.rotation.set(-Math.PI / 2, 0, 0.3); rug2.position.set(-1.2, 0.016, 0.9); sc.add(rug2);
    [[-1.7, 0, -2.1, 0.5], [2.3, 0, 0.75, 0.45], [-0.4, 0, 1.9, 0.4], [1.5, 0.99, -2.32, 0.22], [-2.3, cy, -1.95, 0.25]].forEach(([x, y, z, sz], i) => { const k = i % 2 ? 'fern_02' : 'nettle_plant'; if (m[k]) put(fit(cl(k), sz), x, y, z, i); });
    if (m.book_encyclopedia_set_01) [[-0.35, 0, -1.25], [1.45, 0, -1.95]].forEach(([x, y, z], i) => { for (let j = 0; j < 3; j++) { const bk = fit(cl('book_encyclopedia_set_01'), 0.3, 'x'); bk.rotation.set(0, i + j * 0.4, Math.PI / 2); bk.position.set(x, y + 0.05 + j * 0.06, z); sc.add(bk); } });
    API.herbs = herbs; API.done = true;
  });

  // ---------- rendu peint ----------
  const maskRT = new THREE.WebGLRenderTarget(host.clientWidth, host.clientHeight);
  const blackM = new THREE.MeshBasicMaterial({ color: 0x000000 }), whiteM = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide });
  const Kuwahara = {
    uniforms: { tDiffuse: { value: null }, tMask: { value: maskRT.texture }, res: { value: new THREE.Vector2(host.clientWidth, host.clientHeight) }, r: { value: mobile ? 3 : 4 }, warm: { value: 0 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
    fragmentShader: `uniform sampler2D tDiffuse; uniform sampler2D tMask; uniform vec2 res; uniform int r; uniform float warm; varying vec2 vUv;
    void main(){ vec3 orig=texture2D(tDiffuse,vUv).rgb; float mk=texture2D(tMask,vUv).r;
      vec2 px=1.0/res; vec3 m[4]; vec3 s[4]; for(int k=0;k<4;k++){m[k]=vec3(0.);s[k]=vec3(0.);}
      for(int j=-5;j<=0;j++){ for(int i=-5;i<=0;i++){ if(-i>r||-j>r) continue;
        vec3 c; c=texture2D(tDiffuse,vUv+vec2(i,j)*px).rgb; m[0]+=c; s[0]+=c*c;
        c=texture2D(tDiffuse,vUv+vec2(-i,j)*px).rgb; m[1]+=c; s[1]+=c*c;
        c=texture2D(tDiffuse,vUv+vec2(i,-j)*px).rgb; m[2]+=c; s[2]+=c*c;
        c=texture2D(tDiffuse,vUv+vec2(-i,-j)*px).rgb; m[3]+=c; s[3]+=c*c; } }
      float n=float((r+1)*(r+1)); float best=1e9; vec3 col=vec3(0.);
      for(int k=0;k<4;k++){ vec3 mu=m[k]/n; vec3 v=abs(s[k]/n-mu*mu); float sv=v.r+v.g+v.b; if(sv<best){best=sv;col=mu;} }
      col=mix(col,orig,smoothstep(0.3,0.7,mk));
      float l=dot(col,vec3(.299,.587,.114)); col=mix(vec3(l),col,1.12);
      col*=mix(vec3(1.0,1.0,0.98),vec3(1.06,0.98,0.88),warm);
      vec2 q=vUv-.5; col*=1.0-dot(q,q)*0.55;
      gl_FragColor=vec4(col,1.0); }`
  };
  const comp = new EffectComposer(R); comp.addPass(new RenderPass(sc, cam));
  comp.addPass(new UnrealBloomPass(new THREE.Vector2(host.clientWidth, host.clientHeight), 0.32, 0.6, 0.86));
  comp.addPass(new OutputPass());
  const kw = new ShaderPass(Kuwahara); comp.addPass(kw);

  // ---------- trajet de la caméra ----------
  // [position, regard] pour chaque étape ; l'article en a 10 (titre, entrée, i..vii, fin)
  const K = [
    [V(-1.0, 1.7, 13.5), V(-0.6, 1.9, 2.2)],     // 0 la forêt, la chaumière au loin
    [V(-1.25, 1.55, 5.2), V(-1.3, 1.25, 1.6)],    // 1 devant la porte
    [V(-1.0, 1.45, 1.35), V(0.4, 1.1, -2.3)],     // 2 on est entré
    [V(0.15, 1.22, -0.55), V(0.25, 0.8, -1.85)],  // 3 i  la table, les livres
    [V(-1.2, 1.5, -0.9), V(-2.4, 1.25, -1.25)],   // 4 ii les bocaux et les mots
    [V(-0.7, 1.35, 0.3), V(-2.4, 0.95, 1.45)],    // 5 iii le coin de Kiki
    [V(0.75, 1.2, 0.45), V(1.7, 0.6, -1.1)],      // 6 iv le coin du feu
    [V(0.7, 1.5, -1.0), V(0.72, 1.55, -6)],       // 7 v  la fenêtre
    [V(-0.75, 1.35, 0.75), V(-2.25, 1.05, 0.1)],   // 8 vi Terremer
    [V(0.3, 1.62, 1.85), V(0.3, 0.95, -2.2)]      // 9 vii la pièce entière
  ];
  const API = { ready: false, f: 0, target: 0, herbs: null, steps: K.length };
  const ease = x => x * x * (3 - 2 * x);
  const P = V(0, 0, 0), L = V(0, 0, 0), sunDir = V(0, 0, 0);
  const c0 = new THREE.Color(0xffd9a3), c1 = new THREE.Color(0xff9a5a);
  let last = performance.now(), T = 0;
  function frame() {
    const now = performance.now(), dt = Math.min(0.05, (now - last) / 1000); last = now; T += dt;
    API.f += (API.target - API.f) * Math.min(1, dt * 3.2);
    const f = Math.max(0, Math.min(K.length - 1, API.f)), i = Math.min(K.length - 2, Math.floor(f)), u = ease(f - i);
    P.lerpVectors(K[i][0], K[i + 1][0], u); L.lerpVectors(K[i][1], K[i + 1][1], u);
    P.x += Math.sin(T * 0.17) * 0.05; P.y += Math.sin(T * 0.23) * 0.02;
    cam.position.copy(P); cam.lookAt(L);
    // la porte s'ouvre entre l'étape 1 et 2
    doorPivot.rotation.y = -1.85 * ease(Math.max(0, Math.min(1, (f - 1.0) / 0.6)));
    // lumière : matin doré dehors, puis fin d'après-midi, puis soir
    const k = f / (K.length - 1);
    const bl = ease(Math.max(0, Math.min(1, (f - 1.4) / 1.0))); sun.position.set(-7 + bl * (10.5 - k * 3), 10 - bl * 2 - k * 3.5, 12 - bl * 23 + k * 2); sun.target.position.set(0, 0, 0);
    sun.color.copy(c0).lerp(c1, k); sun.intensity = 3.6 - k * 1.2;
    sc.fog.density = 0.03 * (1 - Math.min(1, f / 2)) + 0.004;
    amb.intensity = 0.55 * Math.min(1, Math.max(0, f - 1.5));
    kw.uniforms.warm.value = k * 0.5;
    fire.intensity = (1.6 + k * 1.6) * (0.85 + 0.1 * Math.sin(T * 9) + 0.05 * Math.sin(T * 23));
    rayM.opacity = 0.26 * (1 - k * 0.6);
    const a = dust.geometry.attributes.position; for (let n = 0; n < N; n++) a.array[n * 3 + 1] += Math.sin(T + n) * 0.0004; a.needsUpdate = true;
    if (API.herbs) API.herbs.forEach((h, n) => h.rotation.z = Math.PI + Math.sin(T * 0.8 + n) * 0.03);
    smoke.forEach(s => { const p = (s.userData.o + T * 0.06) % 1; s.position.set(W / 2 + 0.48 + p * 0.8, RIDGE + 1.0 + p * 3.2, -1.3 - p * 0.4); s.scale.setScalar(0.4 + p * 1.6); s.material.opacity = 0.45 * (1 - p); });
    // masque des étiquettes
    const bg = sc.background, fog = sc.fog;
    sc.background = null; sc.fog = null; sc.overrideMaterial = blackM; FX.forEach(o => o.visible = false);
    R.setRenderTarget(maskRT); R.setClearColor(0x000000, 1); R.clear(); R.render(sc, cam);
    const ac = R.autoClear; R.autoClear = false; sc.overrideMaterial = whiteM; cam.layers.set(1); R.render(sc, cam); cam.layers.enableAll(); R.autoClear = ac;
    sc.overrideMaterial = null; sc.background = bg; sc.fog = fog; FX.forEach(o => o.visible = true); R.setRenderTarget(null);
    comp.render();
  }
  const FX = [dust, ...rays, ...smoke];
  R.setAnimationLoop(frame);
  function resize() { const w = host.clientWidth, h = host.clientHeight; R.setSize(w, h); comp.setSize(w, h); maskRT.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); kw.uniforms.res.value.set(w, h); }
  addEventListener('resize', resize);
  API.set = v => { API.target = v; };
  API.loaded = () => loaded / ids.length;
  return API;
}
