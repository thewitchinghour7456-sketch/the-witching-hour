/* Baba Yaga : partie interactive (module, utilise l'importmap du thème). */

import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const prog = (el) => { const r = el.getBoundingClientRect(); return clamp(-r.top / (r.height - innerHeight), 0, 1); };

/* ---------- I. la forêt : sapins de Poly Haven, brouillard, la cabane de Bilibin dans la clairière ---------- */
const hero = document.getElementById('by-hero'), st = hero.querySelector('.st');
const R = new THREE.WebGLRenderer({ antialias: true }); R.setPixelRatio(Math.min(devicePixelRatio, 2)); R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.1; R.outputColorSpace = THREE.SRGBColorSpace;
st.prepend(R.domElement);
const sc = new THREE.Scene(); const NUIT = new THREE.Color(0x0a1512); sc.background = NUIT; sc.fog = new THREE.FogExp2(0x0a1512, 0.045);
sc.environment = new THREE.PMREMGenerator(R).fromScene(new RoomEnvironment(), 0.04).texture; sc.environmentIntensity = 0.08;
const cam = new THREE.PerspectiveCamera(46, 1, 0.1, 120); cam.position.set(0, 1.7, 30);
const tl = new THREE.TextureLoader(); tl.setCrossOrigin('anonymous');
const ld = (u, srgb) => { const t = tl.load(u); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const PH = 'https://dl.polyhaven.org/file/ph-assets/Textures/jpg/2k/forest_leaves_02/forest_leaves_02_';
const sd = ld(PH + 'diffuse_2k.jpg', true), sn = ld(PH + 'nor_gl_2k.jpg'); [sd, sn].forEach(t => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(14, 30); });
const sol = new THREE.Mesh(new THREE.PlaneGeometry(60, 120), new THREE.MeshStandardMaterial({ map: sd, normalMap: sn, color: 0x56604d, roughness: 1 }));
sol.rotation.x = -Math.PI / 2; sol.position.z = -20; sc.add(sol);
// la planche de Bilibin, sans bordure, plantée au fond de la clairière
const PL = ld('https://64.media.tumblr.com/4b849cefa7b03cda6f0779337863481e/68abba92e59a0df7-7e/s1280x1920/339c0a817ef6fbea1aef44e444ad351f6b37df46.jpg', true);
const pw = 8.6, ph = pw * (1475 / 1090);
const plan = new THREE.Mesh(new THREE.PlaneGeometry(pw, ph), new THREE.ShaderMaterial({ uniforms: { map: { value: PL }, lum: { value: .35 } },
  vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: 'uniform sampler2D map;uniform float lum;varying vec2 v;void main(){vec2 q=vec2(95./1280.+v.x*(1090./1280.),75./1620.+v.y*(1475./1620.));vec3 c=texture2D(map,q).rgb;float b=smoothstep(0.,.06,v.x)*smoothstep(1.,.94,v.x)*smoothstep(0.,.05,v.y)*smoothstep(1.,.95,v.y);gl_FragColor=vec4(c*lum,b);}', transparent: true }));
const PZ = -18; plan.position.set(0, ph / 2 - .2, PZ); sc.add(plan);
// les yeux des crânes de la palissade : positions prises sur la planche
const YEUX = [[168, 380], [282, 368], [130, 425], [245, 438], [325, 465], [450, 440], [612, 400], [700, 460], [818, 498], [530, 300]];
const halo = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,250,220,1)'); g.addColorStop(.25, 'rgba(255,214,130,.8)'); g.addColorStop(1, 'rgba(255,170,80,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
const yeux = YEUX.map(([u, v], i) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: halo, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, color: i === 9 ? 0xff7a50 : 0xffffff })); const x = ((u - 95) / 1090 - .5) * pw, y = (1 - (v - 75) / 1475) * ph - .2; s.position.set(x, y, PZ + .05); s.scale.setScalar(i === 8 ? 1.3 : i === 9 ? 1.6 : .7); s.userData.ph = Math.random() * 6; sc.add(s); return s; });
const lampe = new THREE.PointLight(0xffb070, 0, 16, 1.6); lampe.position.set(0, 4, PZ + 2.5); sc.add(lampe);
// la lumière des crânes déborde de la planche sur les troncs autour de la clairière
const feux = [[-3.2, 3.6], [3.4, 3.2], [0, 6.5]].map(([x, y]) => { const l = new THREE.PointLight(0xff9a50, 0, 13, 1.5); l.position.set(x, y, PZ + 1.2); sc.add(l); return l; });
// brume : des nappes douces qui dérivent au ras du sol
const brumeT = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); for (let i = 0; i < 26; i++) { const px = 40 + Math.random() * 176, py = 70 + Math.random() * 116, r = 30 + Math.random() * 60, g = x.createRadialGradient(px, py, 0, px, py, r); g.addColorStop(0, 'rgba(255,255,255,.16)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); } const t = new THREE.CanvasTexture(c); return t; })();
const brume = []; for (let i = 0; i < 28; i++) { const m = new THREE.SpriteMaterial({ map: brumeT, color: 0x4d6159, transparent: true, depthWrite: false, opacity: .1 + Math.random() * .12 }); const s = new THREE.Sprite(m); const w = 7 + Math.random() * 9; s.scale.set(w, w * .45, 1); s.position.set((Math.random() - .5) * 18, .2 + Math.random() * .9, 26 - Math.random() * 52); s.userData.v = (Math.random() - .5) * .25; sc.add(s); brume.push(s); }
// lucioles
const NL = 140, lg = new THREE.BufferGeometry(), lp = new Float32Array(NL * 3), lb = []; for (let i = 0; i < NL; i++) { lb.push([(Math.random() - .5) * 12, .3 + Math.random() * 3.4, 24 - Math.random() * 48, Math.random() * 6]); }
lg.setAttribute('position', new THREE.BufferAttribute(lp, 3));
const luc = new THREE.Points(lg, new THREE.PointsMaterial({ map: halo, size: .22, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, color: 0xffd08a, opacity: .9 })); sc.add(luc);
// lune froide et une lanterne qui avance avec nous
const lune = new THREE.DirectionalLight(0x9fb4d8, .9); lune.position.set(-8, 14, 10); sc.add(lune);
const torche = new THREE.PointLight(0xffc890, 8, 11, 1.7); sc.add(torche);
sc.add(new THREE.HemisphereLight(0x2a3a44, 0x0a0f0a, .5));
// les arbres
const gl = new GLTFLoader(); gl.setCrossOrigin('anonymous');
const charge = async (id) => { const j = await fetch('https://api.polyhaven.com/files/' + id).then(x => x.json()); const g = j.gltf['1k'].gltf; const base = g.url.slice(0, g.url.lastIndexOf('/') + 1); const mgr = new THREE.LoadingManager(); mgr.setURLModifier(u => { for (const k in g.include) if (u === base + k || u.endsWith('/' + k)) return g.include[k].url; return u; }); const L = new GLTFLoader(mgr); L.setCrossOrigin('anonymous'); return (await L.loadAsync(g.url)).scene; };
const rnd = (a, b) => a + Math.random() * (b - a);
(async () => { try {
  const [t1, t2, fougere, souche, souche2, buisson, branches, buisson2] = await Promise.all(['dead_tree_trunk', 'dead_tree_trunk_02', 'fern_02', 'tree_stump_01', 'tree_stump_02', 'shrub_04', 'dry_branches_medium_01', 'shrub_03'].map(charge));
  // chaque modèle dans un groupe : base au sol, centré, ramené à une hauteur donnée
  const prep = (m, debout) => { m.traverse(k => { if (k.isMesh) { k.material = k.material.clone(); k.material.color.multiplyScalar(.6); } }); if (debout) m.rotation.z = Math.PI / 2; const g = new THREE.Group(); g.add(m); m.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(m), c = b.getCenter(new THREE.Vector3()); m.position.set(-c.x, -b.min.y, -c.z); g.userData.h = b.max.y - b.min.y; return g; };
  const arbre = prep(t1, true), tronc = prep(t2), fg = prep(fougere), s1 = prep(souche), s2 = prep(souche2), b1 = prep(buisson), b2 = prep(buisson2), br = prep(branches);
  const pose = (m, x, z, h, r) => { const o = m.clone(); o.scale.setScalar(h / m.userData.h); o.position.set(x, 0, z); o.rotation.y = r; sc.add(o); return o; };
  // une allée de grands troncs nus, serrée, qui s'ouvre sur la clairière
  for (let z = 27; z > -34; z -= 1.7) { for (const cote of [-1, 1]) {
    const clair = z < PZ + 5 && z > PZ - 5;
    pose(arbre, cote * (rnd(2.4, 5) + (clair ? 4.5 : 0)), z + rnd(-.7, .7), rnd(11, 17), rnd(0, 6.3));
    pose(arbre, cote * rnd(5.5, 12), z + rnd(-1, 1), rnd(12, 18), rnd(0, 6.3));
    if (Math.random() < .6) pose(arbre, cote * rnd(12, 20), z + rnd(-1, 1), rnd(13, 19), rnd(0, 6.3));
    pose(fg, cote * rnd(1.3, 4), z + rnd(-1, 1), rnd(.45, .8), rnd(0, 6.3));
    if (Math.random() < .5) pose(Math.random() < .5 ? b1 : b2, cote * rnd(1.8, 5), z + rnd(-1, 1), rnd(.5, 1), rnd(0, 6.3));
    if (Math.random() < .2) pose(Math.random() < .5 ? s1 : s2, cote * rnd(1.8, 4), z, rnd(.45, .7), rnd(0, 6.3));
    if (Math.random() < .3) pose(br, cote * rnd(1, 3), z, rnd(.25, .4), rnd(0, 6.3));
    if (Math.random() < .12) pose(tronc, cote * rnd(2.5, 6), z, rnd(.7, 1), rnd(0, 6.3));
  } }
  window.__byn = sc.children.length;
} catch (e) { console.log('BYERR', e && e.message); } })();
window.__bysc = sc;
function taille() { const w = st.clientWidth, h = st.clientHeight; R.setSize(w, h, false); cam.aspect = w / h; cam.fov = w / h < .8 ? 62 : 46; cam.updateProjectionMatrix(); }
taille(); addEventListener('resize', taille);
const tete = hero.querySelector('.tete'), marche = hero.querySelector('.marche'), formule = hero.querySelector('.formule');
let vis = true; new IntersectionObserver(e => vis = e[0].isIntersecting).observe(hero);
R.setAnimationLoop(now => { if (!vis) return;
  const p = prog(hero), e = 1 - Math.pow(1 - Math.min(1, p / .82), 2);
  const z = 30 - e * (30 - (PZ + 12.5)); cam.position.set(Math.sin(now * .0006) * .25, 1.7 + Math.sin(now * .0021) * .04, z); cam.lookAt(0, 2.2 + e * 2.6, z - 10);
  torche.position.set(.6, 2.2, z - 1.5);
  const k = clamp((p - .55) / .3, 0, 1); plan.material.uniforms.lum.value = .35 + k * .75; lampe.intensity = k * 30;
  yeux.forEach(s => { s.material.opacity = (.25 + k * .75) * (.75 + .25 * Math.sin(now * .004 + s.userData.ph)); });
  feux.forEach((l, i) => l.intensity = (6 + k * 34) * (.85 + .15 * Math.sin(now * .006 + i * 2)));
  brume.forEach(b => { b.position.x += b.userData.v * .016; if (b.position.x > 10) b.position.x = -10; if (b.position.x < -10) b.position.x = 10; });
  for (let i = 0; i < NL; i++) { const b = lb[i], t = now * .0004 + b[3]; lp[i * 3] = b[0] + Math.sin(t * 1.3) * .6; lp[i * 3 + 1] = b[1] + Math.sin(t * 2.1) * .35; lp[i * 3 + 2] = b[2] + Math.cos(t) * .5; }
  lg.attributes.position.needsUpdate = true; luc.material.opacity = .45 + .45 * Math.abs(Math.sin(now * .0013));
  tete.style.opacity = 1 - clamp((p - .2) / .15, 0, 1); marche.style.opacity = 1 - clamp(p / .1, 0, 1);
  formule.style.opacity = clamp((p - .8) / .08, 0, 1);
  R.render(sc, cam);
});


/* ---------- décor : découpé dans les vraies planches ---------- */
{ const T = 'https://64.media.tumblr.com/';
  const U = { a0: T + '39d5ba2af7baf3466586d1f63ece57ed/68abba92e59a0df7-f1/s1280x1920/4f790894bdc9f231344efd83057db1a63fd2fd42.jpg', red: T + '732205f8d52bade06a4e2a149b874e23/68abba92e59a0df7-52/s1280x1920/41690b2cd436e6418f5b6ca56f60243497f75306.jpg', black: T + 'f31cd76d913dc777d50dd6f764f7df12/68abba92e59a0df7-0e/s1280x1920/fdb3a3d237069eb1e8c59caae10f457783912a11.jpg', white: T + '1582c5a606a74aa7b0c3c4126128ceed/68abba92e59a0df7-e0/s1280x1920/3bfece30014537f8c36e225890d2fa9593f0939a.jpg', cover: 'https://upload.wikimedia.org/wikipedia/commons/0/08/Ivan_Bilibin_023.jpg' };
  const ld = u => new Promise((r, j) => { const i = new Image(); i.crossOrigin = 'anonymous'; i.onload = () => r(i); i.onerror = j; i.src = u; });
  const tr = (im, x, y, w, h, rot) => { const c = document.createElement('canvas'); if (rot) { c.width = h; c.height = w; const g = c.getContext('2d'); g.translate(h, 0); g.rotate(Math.PI / 2); g.drawImage(im, x, y, w, h, 0, 0, w, h); } else { c.width = w; c.height = h; c.getContext('2d').drawImage(im, x, y, w, h, 0, 0, w, h); } return c; };
  const url = c => 'url(' + c.toDataURL('image/jpeg', .88) + ')';
  const blanc = (im, x, y, w, h) => { const c = tr(im, x, y, w, h), g = c.getContext('2d'), d = g.getImageData(0, 0, w, h), p = d.data; for (let i = 0; i < p.length; i += 4) { const l = (p[i] + p[i + 1] + p[i + 2]) / 3, s = Math.max(p[i], p[i + 1], p[i + 2]) - Math.min(p[i], p[i + 1], p[i + 2]); const a = l > 236 && s < 22 ? 0 : (l > 214 && s < 30 ? (236 - l) / 22 : 1); p[i + 3] = 255 * a; } g.putImageData(d, 0, 0); return c.toDataURL('image/png'); };
  (async () => { try {
    const [a0, red, black, white, cover] = await Promise.all([U.a0, U.red, U.black, U.white, U.cover].map(ld));
    const bandes = { black: url(tr(black, 74, 160, 120, 1250)), white: url(tr(white, 72, 160, 112, 1200)), red: url(tr(red, 0, 170, 140, 1280)) };
    document.querySelectorAll('[data-bande]').forEach(e => e.style.backgroundImage = bandes[e.dataset.bande]);
    const frise = url(tr(a0, 0, 120, 92, 1400, true));
    document.querySelectorAll('[data-frise]').forEach(e => e.style.backgroundImage = frise);
    const tref = url(tr(red, 0, 1655, 1264, 255));
    document.querySelectorAll('[data-trefles]').forEach(e => e.style.backgroundImage = tref);
    const W = cover.naturalWidth, H = cover.naturalHeight;
    const og = blanc(cover, 0, Math.round(H * .585), Math.round(W * .31), Math.round(H * .415)), od = blanc(cover, Math.round(W * .69), Math.round(H * .585), Math.round(W * .31), Math.round(H * .415));
    document.querySelectorAll('[data-oiseau]').forEach(e => e.src = e.dataset.oiseau === 'g' ? og : od);
    const lt = blanc(cover, Math.round(W * .372), Math.round(H * .6), Math.round(W * .256), Math.round(H * .4));
    document.querySelectorAll('[data-lettrage]').forEach(e => e.src = lt);
    const fb = { black: url(tr(black, 205, 200, 880, 1160)), white: url(tr(white, 200, 190, 870, 1180)) };
    document.querySelectorAll('[data-fondbil]').forEach(e => e.style.backgroundImage = fb[e.dataset.fondbil]);
    document.querySelectorAll('[data-pano]').forEach(e => e.style.backgroundImage = url(tr(black, 205, 230, 880, 520)));
    const a5 = await ld(T + '4b849cefa7b03cda6f0779337863481e/68abba92e59a0df7-7e/s1280x1920/339c0a817ef6fbea1aef44e444ad351f6b37df46.jpg');
    const src = { a0, white, black, red, a5 };
    document.querySelectorAll('[data-detail]').forEach(e => { const [k, v] = e.dataset.detail.split(':'); const [x, y, w, h] = v.split(',').map(Number); e.src = tr(src[k], x, y, w, h).toDataURL('image/jpeg', .9); });
    // les crânes de la palissade s'allument
    document.querySelectorAll('.by-palissade').forEach(p => [[168, 380], [282, 368], [130, 425], [245, 438], [325, 465], [450, 440], [612, 400]].forEach(([x, y], i) => { const g = document.createElement('i'); g.style.left = ((x - 95) / 600 * 100) + '%'; g.style.top = ((y - 310) / 200 * 100) + '%'; g.style.animationDelay = (i * .37) + 's'; p.appendChild(g); }));
    // le mortier : on retire le mur du musée autour
    for (const e of document.querySelectorAll('img[data-detourne]')) { const im = await ld(e.dataset.src); const X = 400, Y = 150, w = 470, h = 1890; const c = tr(im, X, Y, w, h), g = c.getContext('2d'), d = g.getImageData(0, 0, w, h), p = d.data;
      const ok = k => { const i = k * 4, mx = Math.max(p[i], p[i + 1], p[i + 2]), mn = Math.min(p[i], p[i + 1], p[i + 2]); return mx - mn < 42 && mx > 100; };
      const vu = new Uint8Array(w * h), q = []; for (let x = 0; x < w; x++) q.push(x, (h - 1) * w + x); for (let y = 0; y < h; y++) q.push(y * w, y * w + w - 1);
      while (q.length) { const k = q.pop(); if (vu[k] || !ok(k)) continue; vu[k] = 1; p[k * 4 + 3] = 0; const x = k % w; if (x > 0) q.push(k - 1); if (x < w - 1) q.push(k + 1); if (k >= w) q.push(k - w); if (k < w * h - w) q.push(k + w); }
      for (let k = 0; k < w * h; k++) if (!vu[k]) { const x = k % w; if ((x > 0 && vu[k - 1]) || (x < w - 1 && vu[k + 1]) || (k >= w && vu[k - w]) || (k < w * h - w && vu[k + w])) p[k * 4 + 3] = 110; }
      g.putImageData(d, 0, 0); e.src = c.toDataURL('image/png'); }
    document.querySelectorAll('[data-dos]').forEach(e => e.style.backgroundImage = url(tr(white, 640, 120, 560, 883)));
    const tw = await ld('https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Towel%2C_hand_%28AM_9426-4%29.jpg/1280px-Towel%2C_hand_%28AM_9426-4%29.jpg');
    { const b = tr(tw, 0, 470, 1280, 400), m = document.createElement('canvas'); m.width = 2560; m.height = 400; const g = m.getContext('2d'); g.drawImage(b, 0, 0); g.translate(2560, 0); g.scale(-1, 1); g.drawImage(b, 0, 0); document.querySelectorAll('[data-serviette]').forEach(e => e.style.backgroundImage = url(m)); }
    for (const e of document.querySelectorAll('img[data-blanc]')) { const im = await ld(e.src); const w = im.naturalWidth, h = im.naturalHeight, c = tr(im, 0, 0, w, h), g = c.getContext('2d'), d = g.getImageData(0, 0, w, h), p = d.data;
      // remplissage depuis les bords : on n'enlève que le papier relié au bord, les fleurs blanches à l'intérieur restent
      const ok = k => { const i = k * 4, mx = Math.max(p[i], p[i + 1], p[i + 2]), mn = Math.min(p[i], p[i + 1], p[i + 2]); return mx - mn < 34 && mx > 120; };
      const vu = new Uint8Array(w * h), q = []; for (let x = 0; x < w; x++) q.push(x, (h - 1) * w + x); for (let y = 0; y < h; y++) q.push(y * w, y * w + w - 1);
      while (q.length) { const k = q.pop(); if (vu[k] || !ok(k)) continue; vu[k] = 1; p[k * 4 + 3] = 0; const x = k % w; if (x > 0) q.push(k - 1); if (x < w - 1) q.push(k + 1); if (k >= w) q.push(k - w); if (k < w * h - w) q.push(k + w); }
      for (let k = 0; k < w * h; k++) if (!vu[k]) { const x = k % w; if ((x > 0 && vu[k - 1]) || (x < w - 1 && vu[k + 1]) || (k >= w && vu[k - w]) || (k < w * h - w && vu[k + w])) p[k * 4 + 3] = 120; }
      g.putImageData(d, 0, 0); e.src = c.toDataURL('image/png'); }
  } catch (e) { console.log('BYDECOR', e && e.message); } })(); }

/* ---------- IV. les trois cavaliers : jour, soleil, nuit ---------- */
const cav = document.getElementById('by-cav'), lots = [...cav.querySelectorAll('.lot'), ...cav.querySelectorAll('.orn')], pls = [...cav.querySelectorAll('.planche')], txt = cav.querySelector('.by-cav-t');
const C = [[227, 230, 225], [227, 230, 225], [122, 18, 22], [6, 6, 6]];
const mix = (a, b, t) => a.map((x, i) => Math.round(x + (b[i] - x) * t));
addEventListener('scroll', () => {
  const p = prog(cav);
  let c; if (p < .18) c = C[0]; else if (p < .43) c = mix(C[1], C[2], clamp((p - .33) / .1, 0, 1)); else if (p < .68) c = mix(C[2], C[3], clamp((p - .58) / .1, 0, 1)); else c = C[3];
  cav.style.backgroundColor = 'rgb(' + c + ')';
  txt.style.color = (c[0] + c[1] + c[2]) / 3 > 140 ? '#111' : '#f1ece4';
  lots.forEach(l => l.classList.toggle('on', p >= +l.dataset.de && p < +l.dataset.a));
  pls.forEach(l => l.classList.toggle('on', p >= +l.dataset.de && p < +l.dataset.a));
}, { passive: true });
dispatchEvent(new Event('scroll'));


/* ---------- des yeux qui s'allument dans le noir, dans les marges ---------- */
{ const zones = ['by-ouv', 'by-nom', 'by-ambi', 'by-question', 'by-bilibin', 'by-ailleurs'].map(i => document.getElementById(i));
  const yeux = []; zones.forEach(z => { for (let k = 0; k < 4; k++) { const y = document.createElement('span'); y.className = 'yx'; z.appendChild(y); yeux.push(y); } });
  const place = y => { const z = y.parentNode, w = z.clientWidth, h = z.clientHeight, g = Math.random() < .5; const m = Math.max(6, (w - 1080) / 2 - 165), x = 135 + Math.random() * m; y.style.left = (g ? x : w - x - 26) + 'px'; y.style.top = (80 + Math.random() * (h - 160)) + 'px'; y.style.transform = 'scale(' + (.6 + Math.random() * .6) + ') rotate(' + (Math.random() * 10 - 5) + 'deg)'; };
  const cycle = y => { place(y); setTimeout(() => { y.classList.add('on'); setTimeout(() => { y.style.opacity = .1; setTimeout(() => y.style.opacity = '', 140); }, 1600 + Math.random() * 1500); setTimeout(() => { y.classList.remove('on'); setTimeout(() => cycle(y), 1500 + Math.random() * 4000); }, 3500 + Math.random() * 3000); }, 200); };
  if (innerWidth > 700) yeux.forEach((y, i) => setTimeout(() => cycle(y), i * 700 + Math.random() * 2000)); }

/* ---------- la cabane se retourne quand on descend ---------- */
{ const c = document.querySelector('.by-tourne .faces'); addEventListener('scroll', () => { const r = c.getBoundingClientRect(); const t = clamp((innerHeight * .95 - r.top) / (innerHeight * .7), 0, 1); c.style.transform = 'rotateY(' + (180 - 180 * (t * t * (3 - 2 * t))) + 'deg)'; }, { passive: true }); }

/* ---------- panorama en parallaxe ---------- */
{ const p = document.querySelector('.by-pano'), im = p.querySelector('.img'); addEventListener('scroll', () => { const r = p.getBoundingClientRect(); const t = (r.top + r.height / 2 - innerHeight / 2) / innerHeight; im.style.transform = 'translateY(' + (t * -5) + '%)'; }, { passive: true }); }

/* ---------- braises : la belle-mère brûle, la page aussi ---------- */
{ const q = document.getElementById('by-question'), cv = q.querySelector('.braises'), g = cv.getContext('2d'), rg = q.querySelector('.rougeoie'); const P = []; let on = false;
  new IntersectionObserver(e => on = e[0].isIntersecting).observe(q);
  const tick = () => { requestAnimationFrame(tick); if (!on) return; const w = cv.width = q.clientWidth, h = cv.height = q.clientHeight; const r = q.getBoundingClientRect(); const t = clamp((innerHeight - r.top) / (r.height + innerHeight * .3), 0, 1); rg.style.opacity = t * 1.1;
    for (let i = 0; i < 3 * t; i++) P.push({ x: Math.random() * w, y: h + 10, vx: (Math.random() - .5) * .6, vy: -(0.6 + Math.random() * 1.8), r: .8 + Math.random() * 2.2, a: 1 });
    g.globalCompositeOperation = 'lighter';
    for (let i = P.length - 1; i >= 0; i--) { const p = P[i]; p.x += p.vx + Math.sin(p.y * .02) * .3; p.y += p.vy; p.a -= .004; if (p.a <= 0 || p.y < -10) { P.splice(i, 1); continue; } const gr = g.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4); gr.addColorStop(0, 'rgba(255,200,120,' + p.a + ')'); gr.addColorStop(.3, 'rgba(240,110,50,' + p.a * .6 + ')'); gr.addColorStop(1, 'rgba(200,50,20,0)'); g.fillStyle = gr; g.fillRect(p.x - p.r * 4, p.y - p.r * 4, p.r * 8, p.r * 8); } };
  tick(); }

/* ---------- V. les yeux du crâne sur son bâton ---------- */
{ const q = document.getElementById('by-question'), cr = q.querySelector('.crane'); const place = () => { const r = cr.getBoundingClientRect(), qr = q.getBoundingClientRect(); [[.455, .475], [.52, .47]].forEach((v, i) => { let y = q.querySelectorAll('.yeux')[i]; if (!y) { y = document.createElement('span'); y.className = 'yeux'; q.appendChild(y); } y.style.left = (r.left - qr.left + r.width * v[0]) + 'px'; y.style.top = (r.top - qr.top + r.height * v[1]) + 'px'; }); }; addEventListener('resize', place); setTimeout(place, 300); place(); }
