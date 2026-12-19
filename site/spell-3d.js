/* i put a spell on you : la scène 3D (module, importmap du thème).
   Le cercueil de Screamin' Jay Hawkins s'ouvre dans la fumée, puis le tourne-disque Philips joue le vrai 45 tours Okeh de 1956.
   Face B : le bras se lève, la lumière passe à la bougie, le disque repart plus doucement. */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

const stage = window.SP_STAGE, SECS = window.SP_SECS, BASE = window.SP_BASE;
window.__sp = {};
if (stage && SECS) {
  const mobile = matchMedia('(max-width:760px)').matches;
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const R = new THREE.WebGLRenderer({ antialias: !mobile, powerPreference: 'high-performance' });
  R.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.25 : 1.75));
  R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.0; R.outputColorSpace = THREE.SRGBColorSpace;
  R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
  stage.prepend(R.domElement);

  const sc = new THREE.Scene();
  sc.background = new THREE.Color(0x0b0708);
  sc.fog = new THREE.FogExp2(0x0b0708, 0.22);
  const pm = new THREE.PMREMGenerator(R);
  sc.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  const cam = new THREE.PerspectiveCamera(mobile ? 42 : 32, 1, 0.01, 50);

  // sol : velours sombre
  const floor = new THREE.Mesh(new THREE.CircleGeometry(6, 64), new THREE.MeshStandardMaterial({ color: 0x1a0d10, roughness: 0.95 }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; sc.add(floor);

  // lumières
  const amb = new THREE.HemisphereLight(0x5a3a48, 0x080506, 0.7); sc.add(amb);
  const key = new THREE.SpotLight(0xffd9a8, 18, 6, 0.42, 0.7, 1.6);
  key.position.set(0.9, 1.9, 1.1); key.castShadow = true; key.shadow.mapSize.set(mobile ? 1024 : 2048, mobile ? 1024 : 2048); key.shadow.bias = -0.0004;
  sc.add(key); sc.add(key.target);
  const rimP = new THREE.PointLight(0x9b4fd0, 0, 4, 1.6); rimP.position.set(-1.0, 0.8, -0.8); sc.add(rimP);   // violet Okeh
  const rimG = new THREE.PointLight(0xd8b060, 0, 4, 1.6); rimG.position.set(1.1, 0.5, -0.6); sc.add(rimG);    // or Okeh
  const inside = new THREE.PointLight(0xffb070, 0, 2.2, 1.4); sc.add(inside);                                     // lumière dans le cercueil
  const flame = new THREE.PointLight(0xffa04a, 0, 2.2, 1.5); sc.add(flame);                                       // bougies, face B

  const gl = new GLTFLoader(); gl.setMeshoptDecoder(MeshoptDecoder);
  const M = BASE + 'spell/';
  const load = n => gl.loadAsync(M + n + '/' + n + '.gltf').then(g => { g.scene.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; if (o.material) o.material.envMapIntensity = 0.5; } }); return g.scene; });
  const find = (root, w) => { let f = null; root.traverse(o => { if (!f && o.name && o.name.indexOf(w) >= 0) f = o; }); return f; };

  // fumée : quelques nappes douces qui montent du cercueil
  const sm = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,240,230,.55)'); r.addColorStop(.5, 'rgba(255,230,220,.18)'); r.addColorStop(1, 'rgba(255,230,220,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const smoke = [];
  for (let i = 0; i < (mobile ? 14 : 26); i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: sm, transparent: true, depthWrite: false, opacity: 0, color: 0xd9c8d0 })); s.userData = { ph: Math.random(), sp: 0.04 + Math.random() * 0.05, x: (Math.random() - .5) * 0.5, z: (Math.random() - .5) * 0.25, s: 0.35 + Math.random() * 0.5 }; sc.add(s); smoke.push(s); }

  // ---------- le cercueil, debout comme sur scène ----------
  const coffinG = new THREE.Group(); sc.add(coffinG);
  let lidPivot = null;
  load('coffin').then(s => {
    // le modèle contient deux cercueils : on garde le premier (lid + coffin)
    const kill = []; s.traverse(o => { if (o.isMesh && /^(lid1|coffin2)/.test(o.name)) kill.push(o); }); kill.forEach(o => o.removeFromParent());
    s.updateMatrixWorld(true);
    const box0 = new THREE.Box3(); ['lid_', 'coffin_'].forEach(n => { s.traverse(o => { if (o.isMesh && o.name.indexOf(n) === 0) box0.expandByObject(o); }); });
    const c0 = box0.getCenter(V(0, 0, 0)), sz = box0.getSize(V(0, 0, 0));
    const holder = new THREE.Group(); holder.add(s); s.position.sub(c0);
    holder.rotation.order = 'YZX'; holder.rotation.z = Math.PI / 2; holder.rotation.y = Math.PI / 2;
    const k = 1.15 / sz.x; holder.scale.setScalar(k);
    const flip = new THREE.Group(); flip.rotation.z = Math.PI; flip.add(holder); coffinG.add(flip); flip.updateMatrixWorld(true);
    const bb = new THREE.Box3().setFromObject(flip); flip.position.y -= bb.min.y; flip.updateMatrixWorld(true);
    const lid = find(s, 'lid_');
    if (lid) {
      const lb = new THREE.Box3().setFromObject(lid);
      lidPivot = new THREE.Group(); lidPivot.position.set(lb.min.x, 0, lb.max.z); coffinG.add(lidPivot); lidPivot.updateMatrixWorld(true);
      lidPivot.attach(lid);
    }
    const cb = new THREE.Box3().setFromObject(flip);
    inside.position.set(0, (cb.min.y + cb.max.y) / 2, cb.max.z - 0.06);
    coffinG.userData.h = cb.max.y;
  });

  // ---------- le tourne-disque Philips et le 45 tours Okeh ----------
  const deck = new THREE.Group(); deck.visible = false; sc.add(deck);
  let platter = null, arm = null, disc = null;
  const tl = new THREE.TextureLoader(); tl.setCrossOrigin('anonymous');
  const lab = tl.load(M + 'okeh-label.webp'); lab.colorSpace = THREE.SRGBColorSpace; lab.anisotropy = 8;
  const grooves = (() => { const c = document.createElement('canvas'); c.width = c.height = 1024; const g = c.getContext('2d'); g.fillStyle = '#808080'; g.fillRect(0, 0, 1024, 1024); for (let r = 220; r < 512; r += 1.6) { g.strokeStyle = 'rgba(' + (Math.random() < .5 ? '60,60,60' : '170,170,170') + ',.55)'; g.lineWidth = .8; g.beginPath(); g.arc(512, 512, r, 0, 7); g.stroke(); } const t = new THREE.CanvasTexture(c); return t; })();
  load('record').then(s => {
    const k = 2.2; s.scale.setScalar(k); deck.add(s); s.updateMatrixWorld(true);
    platter = find(s, 'Platter'); arm = find(s, 'Tonearm_#');
    const pv = find(s, 'Tonearm_Pivot');
    const pb = new THREE.Box3().setFromObject(platter), pc = pb.getCenter(V(0, 0, 0)), pr = (pb.max.x - pb.min.x) / 2;
    // le disque : un vrai 45 tours (17,5 cm, grand trou central) posé sur le plateau
    const r45 = pr * 0.97, rl = r45 * 0.5, rh = rl * 0.43;
    disc = new THREE.Group(); disc.position.set(pc.x, pb.max.y + 0.002, pc.z);
    const vin = new THREE.Mesh(new THREE.RingGeometry(rl * 0.99, r45, 128, 1), new THREE.MeshStandardMaterial({ color: 0x0c0b0c, roughness: 0.32, metalness: 0.15, roughnessMap: grooves, bumpMap: grooves, bumpScale: 0.6, side: THREE.DoubleSide }));
    vin.rotation.x = -Math.PI / 2; vin.castShadow = vin.receiveShadow = true;
    const label = new THREE.Mesh(new THREE.CircleGeometry(rl, 96), new THREE.MeshStandardMaterial({ map: lab, transparent: true, alphaTest: 0.5, roughness: 0.75, side: THREE.DoubleSide }));
    label.rotation.x = -Math.PI / 2; label.position.y = 0.0004;
    const edge = new THREE.Mesh(new THREE.CylinderGeometry(r45, r45, 0.0022, 128, 1, true), new THREE.MeshStandardMaterial({ color: 0x0c0b0c, roughness: 0.4 }));
    edge.position.y = -0.0011;
    disc.add(vin, label, edge); deck.add(disc);
    // le bras pivote autour de son axe
    if (arm && pv) { const vb = new THREE.Box3().setFromObject(pv), c = vb.getCenter(V(0, 0, 0)); const g = new THREE.Group(); g.position.copy(c); deck.add(g); g.updateMatrixWorld(true); g.attach(arm); arm = g; }
    const db = new THREE.Box3().setFromObject(deck); deck.userData.c = db.getCenter(V(0, 0, 0)); deck.userData.disc = disc.position.clone();
  });

  // ---------- bougies de la face B ----------
  const candles = new THREE.Group(); candles.visible = false; sc.add(candles);
  const flames = [];
  load('candle').then(s => {
    const b = new THREE.Box3().setFromObject(s), h = b.max.y - b.min.y; const k = 0.2 / h; s.scale.setScalar(k);
    s.traverse(o => { if (o.isMesh && /flame/.test(o.name)) { o.castShadow = false; o.material = o.material.clone(); o.material.emissive = new THREE.Color(0xffa040); o.material.emissiveIntensity = 3; flames.push(o); } });
    [[0.25, 0, -0.48, 1], [-0.62, 0, -0.52, 0.8], [-0.05, 0, -0.8, 0.65]].forEach(p => { const c = s.clone(); c.position.set(p[0], -b.min.y * k * p[3], p[2]); c.scale.multiplyScalar(p[3]); candles.add(c); });
  });

  // post-traitement : un léger halo sur les lumières
  const comp = new EffectComposer(R); comp.addPass(new RenderPass(sc, cam));
  const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.35, 0.5, 0.93); comp.addPass(bloom); comp.addPass(new OutputPass());

  function size() { const w = stage.clientWidth, h = stage.clientHeight; R.setSize(w, h, false); comp.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); }
  addEventListener('resize', size); size();

  // progression : 0 cercueil · 1 intro · 2 face A · 3 le cercueil · 4 face B · 5 bonus · 6 fin
  function prog() { const vh = innerHeight; let f = 0; SECS.forEach((s, i) => { if (!s) return; const r = s.getBoundingClientRect(); if (r.top <= vh * 0.5) f = Math.max(f, i + Math.min(1, (vh * 0.5 - r.top) / Math.max(1, r.height))); }); return f; }
  const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm3 = x => x * x * (3 - 2 * x), seg = (f, a, b) => sm3(cl((f - a) / (b - a)));
  const lerp = THREE.MathUtils.lerp;

  // caméra : position et cible selon la progression (aligné sur le côté libre du texte sur ordinateur)
  const side = mobile ? 0 : 1;
  const D = [-0.2, 0.2, -0.03], s1 = mobile ? 0 : 1;
  const at = (dx, dy, dz) => [D[0] + dx, D[1] + dy, D[2] + dz];
  const shots = [
    [0, [0, 0.72, 2.6], [0, 0.6, 0]],                                 // le cercueil fermé
    [0.9, [0, 0.64, 2.05], [0, 0.58, 0]],                             // il s'ouvre
    [1.7, at(0.15, 0.6, 0.8), at(-0.28 * s1, -0.02, 0)],              // le tourne-disque, à droite du texte
    [2.5, at(0.05, 0.44, 0.56), at(-0.2 * s1, 0, 0)],                 // face A
    [3.4, at(-0.08, 0.3, 0.34), at(0.13 * s1, 0, 0)],                 // gros plan sur l'étiquette Okeh, à gauche du texte
    [4.4, at(0.35, 0.5, 0.78), at(-0.26 * s1, 0.02, -0.08)],          // face B, les bougies derrière
    [5.4, at(-0.5, 0.75, 1.3), at(0.3 * s1, 0, -0.05)],               // bonus : on recule
    [6.4, [0, 1.3, 2.6], [0, 0.2, 0]]
  ];
  function shot(f) { let i = 0; while (i < shots.length - 2 && f > shots[i + 1][0]) i++; const a = shots[i], b = shots[i + 1], t = sm3(cl((f - a[0]) / (b[0] - a[0]))); return [V(...a[1]).lerp(V(...b[1]), t), V(...a[2]).lerp(V(...b[2]), t)]; }

  let F = 0, spin = 0, last = performance.now();
  const ck = new THREE.Clock();
  function tick(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now; const T = ck.getElapsedTime();
    F += (prog() - F) * 0.08;

    // cercueil : le couvercle s'ouvre (0,15 → 0,85), puis tout descend dans l'ombre
    const open = seg(F, 0.15, 0.85);
    if (lidPivot) lidPivot.rotation.y = -open * 1.9;
    inside.intensity = open * 6 * (0.9 + 0.1 * Math.sin(T * 9));
    const gone = seg(F, 1.05, 1.7);
    coffinG.position.set(0, -gone * 1.4, -gone * 0.6); coffinG.visible = gone < 0.999;
    smoke.forEach((s, i) => { const u = s.userData; const t = (T * u.sp + u.ph) % 1; s.position.set(u.x + Math.sin(T * .3 + i) * .05, 0.25 + t * 1.2, 0.25 + u.z); s.scale.setScalar(u.s * (0.6 + t)); s.material.opacity = open * (1 - gone) * Math.sin(t * Math.PI) * 0.16; });

    // tourne-disque : monte de l'ombre, joue face A, s'arrête, repart face B
    const show = seg(F, 1.0, 1.7); deck.visible = show > 0.001; deck.position.y = -0.5 * (1 - show);
    const sideB = seg(F, 3.9, 4.2), resume = seg(F, 4.5, 4.9);
    const rpm = (1 - sideB) * 0.75 + resume * 0.55;          // tours par seconde
    spin += rpm * dt * Math.PI * 2; if (disc) disc.rotation.y = -spin;
        if (arm) { const lift = sideB * (1 - resume); arm.rotation.y = lerp(-0.3, 0.0, lift) * show; arm.rotation.x = -lift * 0.12; }

    // lumière : violet et or d'Okeh pour la face A, bougies pour la face B
    const a = seg(F, 1.3, 2.2) * (1 - sideB);
    rimP.intensity = a * 5; rimG.intensity = a * 3.2;
    candles.visible = sideB > 0.01; candles.position.y = -0.3 * (1 - sideB);
    const fl = sideB * (2.6 + Math.sin(T * 11) * 0.35 + Math.sin(T * 23) * 0.2); flame.intensity = fl; flame.position.set(-0.1, 0.45, -0.5);
    flames.forEach(o => o.scale.y = 1 + Math.sin(T * 13 + o.id) * 0.08);
    key.intensity = lerp(30, 12, sideB); key.color.setHSL(lerp(0.09, 0.07, sideB), lerp(0.55, 0.85, sideB), 0.75);
    key.target.position.set(0, 0.15, 0);
    sc.fog.density = lerp(0.22, 0.16, seg(F, 1, 2));

    const [p, t] = shot(F);
    cam.position.copy(p).add(V(Math.sin(T * 0.21) * 0.02, Math.sin(T * 0.17) * 0.015, 0)); cam.lookAt(t);
    comp.render();
    window.__sp.F = F; window.__sp.sc = sc; window.__sp.cam = cam; window.__sp.T3 = THREE; window.__sp.cg = coffinG; window.__sp.deck = deck; window.__sp.ok = !!(lidPivot && disc);
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
