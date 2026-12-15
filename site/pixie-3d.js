/* Pixie : partie interactive (module, utilise l'importmap du thème). */

import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const ease = t => t * t * (3 - 2 * t);
const prog = (el) => { const r = el.getBoundingClientRect(); return clamp(-r.top / (r.height - innerHeight), 0, 1); };

/* ---------- les images : on demande à Wikimedia Commons les bonnes adresses ---------- */
const MAJ = ['00 Fool', '01 Magician', '02 High Priestess', '03 Empress', '04 Emperor', '05 Hierophant', '06 Lovers', '07 Chariot', '08 Strength', '09 Hermit', '10 Wheel of Fortune', '11 Justice', '12 Hanged Man', '13 Death', '14 Temperance', '15 Devil', '16 Tower', '17 Star', '18 Moon', '19 Sun', '20 Judgement', '21 World'].map(n => 'RWS Tarot ' + n + '.jpg');
const MIN = []; for (const s of ['Cups', 'Wands', 'Swords', 'Pents']) for (let i = 1; i <= 14; i++) MIN.push(s + String(i).padStart(2, '0') + '.jpg');
const cache = {};
async function wm(titres, w) { const manque = titres.filter(t => !cache[t + '@' + w]); for (let i = 0; i < manque.length; i += 45) { const lot = manque.slice(i, i + 45); const j = await fetch('https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&prop=imageinfo&iiprop=url&iiurlwidth=' + w + '&titles=' + encodeURIComponent(lot.map(t => 'File:' + t).join('|'))).then(r => r.json()); const norm = {}; (j.query.normalized || []).forEach(n => norm[n.to] = n.from); Object.values(j.query.pages).forEach(p => { if (!p.imageinfo) return; const t = (norm[p.title] || p.title).replace(/^File:/, ''); const ii = p.imageinfo[0]; cache[t + '@' + w] = (ii.thumburl || ii.url).split('?')[0]; }); } return titres.map(t => cache[t + '@' + w]); }
// toutes les <img data-wm>
(async () => { const im = [...document.querySelectorAll('img[data-wm]')]; const par = {}; im.forEach(e => (par[e.dataset.w || 500] ||= []).push(e)); for (const w in par) { const us = await wm(par[w].map(e => e.dataset.wm), w); par[w].forEach((e, i) => { e.crossOrigin = 'anonymous'; if (us[i]) e.src = us[i]; }); } })();


/* ---------- découpes : ses dessins au trait, les étiquettes de cartes, les étoiles ---------- */
const ldi = u => new Promise((r, j) => { const i = new Image(); i.crossOrigin = 'anonymous'; i.onload = () => r(i); i.onerror = j; i.src = u; });
const toile = (im, x, y, w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.drawImage(im, x, y, w, h, 0, 0, w, h); return [c, g]; };
(async () => {
  // dessins au trait : le noir devient la ligne, couleur crème
  for (const e of document.querySelectorAll('img[data-trait]')) { await new Promise(r => { if (e.src && e.complete && e.naturalWidth) r(); else e.addEventListener('load', r, { once: true }); }); const im = await ldi(e.src); const [c, g] = toile(im, 0, 0, im.naturalWidth, im.naturalHeight); const d = g.getImageData(0, 0, c.width, c.height), p = d.data; for (let i = 0; i < p.length; i += 4) { const l = (p[i] + p[i + 1] + p[i + 2]) / 3; p[i] = 239; p[i + 1] = 224; p[i + 2] = 196; p[i + 3] = 255 * Math.min(1, Math.max(0, (200 - l) / 120)); } g.putImageData(d, 0, 0); e.removeAttribute('data-wm'); e.src = c.toDataURL('image/png'); }
})();
(async () => {
  // étiquettes : on retrouve le bandeau du nom en bas de la carte
  const bs = [...document.querySelectorAll('img[data-banniere]')]; const us = await wm(bs.map(b => b.dataset.banniere), 640);
  for (let k = 0; k < bs.length; k++) { try { const im = await ldi(us[k]); const W = im.naturalWidth, H = im.naturalHeight; const [c, g] = toile(im, 0, 0, W, H); const p = g.getImageData(0, 0, W, H).data; const sombre = (x, y) => { const i = (y * W + x) * 4; return p[i] + p[i + 1] + p[i + 2] < 300; };
    const ligne = y => { let n = 0; for (let x = Math.round(W * .15); x < W * .85; x++) if (sombre(x, y)) n++; return n / (W * .7); };
    const L = []; for (let y = H - 4; y > H * .78; y--) if (ligne(y) > .6) L.push(y);
    const bas = L[0]; let haut = null; for (const y of L) if (bas - y > H * .035) { haut = y; break; } if (bas == null || haut == null) continue;
    const ym = Math.round((bas + haut) / 2); let x0 = Math.round(W * .15), x1 = Math.round(W * .85); while (x0 > 0 && !(sombre(x0, haut) && sombre(x0, ym) && sombre(x0, bas))) x0--; while (x1 < W - 1 && !(sombre(x1, haut) && sombre(x1, ym) && sombre(x1, bas))) x1++;
    const [c2] = toile(im, x0 - 1, haut - 1, x1 - x0 + 3, bas - haut + 3); bs[k].src = c2.toDataURL('image/jpeg', .92); } catch (e) {} }
})();
(async () => {
  // étoiles : la grande étoile jaune de The Star, sans le ciel
  const u = (await wm(['RWS Tarot 17 Star.jpg'], 640))[0]; const im = await ldi(u); const W = im.naturalWidth, H = im.naturalHeight; const x = Math.round(W * .26), y = Math.round(H * .03), w = Math.round(W * .48), h = Math.round(H * .24);
  const [c, g] = toile(im, x, y, w, h); const d = g.getImageData(0, 0, w, h), p = d.data; for (let i = 0; i < p.length; i += 4) { const r = p[i], gg = p[i + 1], b = p[i + 2]; const jaune = r > 170 && gg > 140 && b < 150 && r - b > 70; p[i + 3] = jaune ? 255 : 0; } g.putImageData(d, 0, 0); const src = c.toDataURL('image/png');
  document.querySelectorAll('[data-etoiles]').forEach(z => { const n = +z.dataset.etoiles; for (let i = 0; i < n; i++) { const s = new Image(); s.src = src; s.alt = ''; const t = 18 + Math.random() * 46; s.style.width = t + 'px'; const g2 = Math.random() < .5; s.style.left = (g2 ? 2 + Math.random() * 14 : 84 + Math.random() * 13) + '%'; s.style.top = (5 + Math.random() * 88) + '%'; s.style.animationDelay = (-Math.random() * 3) + 's'; s.style.animationDuration = (2 + Math.random() * 3) + 's'; z.appendChild(s); } });
})();

/* ---------- I. la table : les 22 arcanes majeurs étalés, retournés, la Lune qui se lève ---------- */
const hero = document.getElementById('px-hero'), st = hero.querySelector('.st');
const R = new THREE.WebGLRenderer({ antialias: true }); R.setPixelRatio(Math.min(devicePixelRatio, 2)); R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.05; R.outputColorSpace = THREE.SRGBColorSpace; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
st.prepend(R.domElement);
const sc = new THREE.Scene(); sc.background = new THREE.Color(0x0b0708); sc.fog = new THREE.Fog(0x0b0708, 9, 22);
sc.environment = new THREE.PMREMGenerator(R).fromScene(new RoomEnvironment(), 0.04).texture; sc.environmentIntensity = .12;
const cam = new THREE.PerspectiveCamera(40, 1, .1, 60);
const tl = new THREE.TextureLoader(); tl.setCrossOrigin('anonymous');
const ld = (u, srgb) => { const t = tl.load(u); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
// le velours de la table
const V = 'https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/velour_velvet/velour_velvet_';
const vd = ld(V + 'diff_1k.jpg', true), vn = ld(V + 'nor_gl_1k.jpg'), vr = ld(V + 'rough_1k.jpg'); [vd, vn, vr].forEach(t => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(6, 6); });
const table = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.MeshStandardMaterial({ map: vd, normalMap: vn, roughnessMap: vr, color: 0x4a1f2a })); table.rotation.x = -Math.PI / 2; table.receiveShadow = true; sc.add(table);
// lumières : une lampe au-dessus, deux bougies
sc.add(new THREE.HemisphereLight(0x5a4040, 0x0a0a14, .5));
const spot = new THREE.SpotLight(0xfff0d8, 60, 18, .55, .6, 1.4); spot.position.set(.5, 8, 2.5); spot.target.position.set(0, 0, .3); spot.castShadow = true; spot.shadow.mapSize.set(2048, 2048); spot.shadow.bias = -.0004; sc.add(spot, spot.target);
const bougies = [[-4.6, 1.3, -3.2], [4.8, 1.3, -2.9]].map(p => { const l = new THREE.PointLight(0xffa64d, 9, 9, 1.6); l.position.set(...p); sc.add(l); return l; });
const gl = new GLTFLoader(); gl.setCrossOrigin('anonymous');
const poussT = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,240,210,1)'); g.addColorStop(1, 'rgba(255,240,210,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
const NP = 260, pg = new THREE.BufferGeometry(), pp = new Float32Array(NP * 3), pb = []; for (let i = 0; i < NP; i++) pb.push([(Math.random() - .5) * 5, Math.random() * 5, (Math.random() - .5) * 4 + .5, Math.random() * 6]);
pg.setAttribute('position', new THREE.BufferAttribute(pp, 3));
const pouss = new THREE.Points(pg, new THREE.PointsMaterial({ map: poussT, size: .035, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: .55 })); sc.add(pouss);
async function ph(id) { const j = await fetch('https://api.polyhaven.com/files/' + id).then(r => r.json()); const g = j.gltf['1k'].gltf; const base = g.url.slice(0, g.url.lastIndexOf('/') + 1); const mgr = new THREE.LoadingManager(); mgr.setURLModifier(u => { for (const k in g.include) if (u === base + k || u.endsWith('/' + k)) return g.include[k].url; return u; }); const L = new GLTFLoader(mgr); L.setCrossOrigin('anonymous'); return (await L.loadAsync(g.url)).scene; }
ph('brass_candleholders').then(m => { const b = new THREE.Box3().setFromObject(m), s = b.getSize(new THREE.Vector3()); const k = 1.5 / s.y; [[-4.6, -3.2, .3], [4.8, -2.9, -.4]].forEach(([x, z, r]) => { const o = m.clone(); o.scale.setScalar(k); o.position.set(x, -b.min.y * k, z); o.rotation.y = r; o.traverse(c => { if (c.isMesh) c.castShadow = true; }); sc.add(o); }); }).catch(() => {});
// les cartes
const CW = .72, CH = CW * 1919 / 1111;
const geo = new THREE.BoxGeometry(CW, CH, .006);
const bord = new THREE.MeshStandardMaterial({ color: 0xe8e0cc, roughness: .8 });
const cartes = [];
(async () => {
  const [faces, dos] = await Promise.all([wm(MAJ, 500), wm(['Jean Dodal Tarot reverse.jpg'], 300)]);
  const tDos = ld(dos[0], true);
  const N = MAJ.length;
  faces.forEach((u, i) => {
    const mats = [bord, bord, bord, bord, new THREE.MeshStandardMaterial({ map: ld(u, true), roughness: .62 }), new THREE.MeshStandardMaterial({ map: tDos, roughness: .7 })];
    const m = new THREE.Mesh(geo, mats); m.castShadow = true; m.receiveShadow = true;
    const g = new THREE.Group(); g.add(m); sc.add(g);
    // pile de départ, éventail d'arrivée
    const a = (-62 + 124 * i / (N - 1)) * Math.PI / 180, rr = 3.3;
    g.userData = { m, i, pile: new THREE.Vector3((Math.random() - .5) * .06, .003 + i * .007, .9 + (Math.random() - .5) * .06), pileR: (Math.random() - .5) * .25, eventail: new THREE.Vector3(Math.sin(a) * rr, .003, 2.6 - Math.cos(a) * rr), eventailR: -a };
    cartes.push(g);
  });
})();
function taille() { const w = st.clientWidth, h = st.clientHeight; R.setSize(w, h, false); cam.aspect = w / h; cam.fov = w / h < .8 ? 62 : 40; cam.updateProjectionMatrix(); }
taille(); addEventListener('resize', taille);
const tete = hero.querySelector('.tete'), m1 = hero.querySelector('.m1'), m2 = hero.querySelector('.m2');
let vis = true; new IntersectionObserver(e => vis = e[0].isIntersecting).observe(hero);
const qCam = new THREE.Quaternion(), devant = new THREE.Vector3(), qPose = new THREE.Quaternion(), tmp = new THREE.Object3D();
R.setAnimationLoop(now => { if (!vis) return;
  const p = prog(hero);
  // caméra : au-dessus de la table, puis elle descend doucement
  const cz = THREE.MathUtils.lerp(5.6, 4.4, ease(clamp(p / .6, 0, 1)));
  cam.position.set(Math.sin(now * .0002) * .15, THREE.MathUtils.lerp(5.4, 3.6, ease(clamp(p / .6, 0, 1))), cz); cam.lookAt(0, 0, -.35);
  cam.updateMatrixWorld(); cam.getWorldQuaternion(qCam); devant.set(0, .32, -2.9).applyQuaternion(qCam).add(cam.position);
  const N = cartes.length;
  cartes.forEach(g => { const d = g.userData, i = d.i;
    const tA = ease(clamp((p - .03 - i * .004) / .16, 0, 1));          // pile → éventail
    const tB = ease(clamp((p - .24 - i * .012) / .09, 0, 1));          // retournement
    g.position.lerpVectors(d.pile, d.eventail, tA); g.rotation.set(0, THREE.MathUtils.lerp(d.pileR, d.eventailR, tA), 0);
    g.position.y += Math.sin(tB * Math.PI) * .35 + tA * (1 - tA) * .25;
    d.m.rotation.set(Math.PI / 2 - tB * Math.PI, 0, 0); // dos visible puis face
    if (i === 18) { const tC = ease(clamp((p - .66) / .22, 0, 1)); if (tC > 0) { g.position.lerp(devant, tC); qPose.setFromEuler(new THREE.Euler(0, d.eventailR, 0)); g.quaternion.copy(qPose).slerp(qCam, tC); d.m.rotation.set(THREE.MathUtils.lerp(-Math.PI / 2, 0, tC), 0, 0); } }
  });
  for (let i = 0; i < NP; i++) { const b = pb[i], t = now * .00015 + b[3]; pp[i * 3] = b[0] + Math.sin(t * 1.7) * .3; pp[i * 3 + 1] = (b[1] + now * .00008) % 5; pp[i * 3 + 2] = b[2] + Math.cos(t * 1.3) * .3; } pg.attributes.position.needsUpdate = true;
  spot.intensity = 60 - clamp((p - .66) / .2, 0, 1) * 35;
  bougies.forEach((l, k) => l.intensity = 8 + Math.sin(now * .011 + k * 3) * 1.2 + Math.sin(now * .027 + k) * .8);
  tete.style.opacity = 1 - clamp((p - .1) / .1, 0, 1);
  m1.style.opacity = clamp((p - .3) / .06, 0, 1) * (1 - clamp((p - .56) / .06, 0, 1));
  m2.style.opacity = clamp((p - .86) / .06, 0, 1);
  R.render(sc, cam);
});

/* ---------- cartes mineures qui flottent dans les marges ---------- */
(async () => { const us = await wm(MIN, 300); let k = 0; const tous = [];
  document.querySelectorAll('[data-volants]').forEach((z, zi) => { const n = +z.dataset.volants; for (let i = 0; i < n; i++) { const im = new Image(); im.crossOrigin = 'anonymous'; im.src = us[(k++ * 7 + zi * 3) % us.length]; im.alt = ''; const g = i % 2 === 0; im.style.left = g ? (1 + Math.random() * 7) + '%' : 'auto'; im.style.right = g ? 'auto' : (1 + Math.random() * 7) + '%'; im.style.top = (6 + (i / n) * 80 + Math.random() * 6) + '%'; im.dataset.r = (Math.random() * 30 - 15).toFixed(1); im.dataset.v = (.08 + Math.random() * .18).toFixed(3); z.appendChild(im); tous.push(im); } });
  const bouge = () => { const h = innerHeight; tous.forEach(im => { const r = im.parentNode.getBoundingClientRect(); if (r.bottom < -200 || r.top > h + 200) return; const t = (r.top + r.height / 2 - h / 2); im.style.transform = 'translateY(' + (t * -im.dataset.v) + 'px) rotate(' + (+im.dataset.r + t * .01) + 'deg)'; }); };
  addEventListener('scroll', bouge, { passive: true }); bouge(); })();



/* ---------- étoiles découpées dans The Star (1909) ---------- */
(async () => { const [u] = await wm(['RWS Tarot 17 Star.jpg'], 1280); const im = new Image(); im.crossOrigin = 'anonymous'; im.src = u; await im.decode();
  const W = im.naturalWidth, H = im.naturalHeight; const cut = (x, y, w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.drawImage(im, x, y, w, h, 0, 0, w, h); const d = g.getImageData(0, 0, w, h), p = d.data;
    // on enlève le ciel pâle relié au bord, on garde l'étoile jaune et son trait
    const ok = k => { const i = k * 4, mx = Math.max(p[i], p[i + 1], p[i + 2]), mn = Math.min(p[i], p[i + 1], p[i + 2]); return mx > 150 && (p[i + 2] >= p[i] - 12); };
    const vu = new Uint8Array(w * h), q = []; for (let a = 0; a < w; a++) q.push(a, (h - 1) * w + a); for (let b = 0; b < h; b++) q.push(b * w, b * w + w - 1);
    while (q.length) { const k = q.pop(); if (vu[k] || !ok(k)) continue; vu[k] = 1; p[k * 4 + 3] = 0; const a = k % w; if (a > 0) q.push(k - 1); if (a < w - 1) q.push(k + 1); if (k >= w) q.push(k - w); if (k < w * h - w) q.push(k + w); }
    g.putImageData(d, 0, 0); return c.toDataURL('image/png'); };
  const grande = cut(Math.round(W * .29), Math.round(H * .085), Math.round(W * .42), Math.round(W * .42));
  const zones = [['px-elle', 4], ['px-sheaf', 3], ['px-musique', 4], ['px-poses', 3], ['px-loupe', 3], ['px-argent', 4], ['px-fin', 4]];
  zones.forEach(([id, n]) => { const z = document.getElementById(id); if (!z) return; for (let i = 0; i < n; i++) { const e = new Image(); e.src = grande; e.alt = ''; e.className = 'astre'; const g = i % 2 === 0; const t = 30 + Math.random() * 60; e.style.width = t + 'px'; e.style[g ? 'left' : 'right'] = (9 + Math.random() * 6) + '%'; e.style.top = (8 + (i / n) * 80 + Math.random() * 8) + '%'; e.style.animationDelay = (Math.random() * 3).toFixed(2) + 's'; z.appendChild(e); } }); })();

/* ---------- intermèdes : un détail de carte en grand, en parallaxe ---------- */
(async () => { const is = [...document.querySelectorAll('[data-inter]')]; const us = await wm(is.map(e => e.dataset.inter), 1280);
  is.forEach((e, i) => { const d = e.querySelector('.img'); d.style.backgroundImage = 'url("' + us[i] + '")'; d.style.backgroundPosition = e.dataset.pos; d.style.backgroundSize = '160% auto'; });
  const f = () => is.forEach(e => { const r = e.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; const t = (r.top + r.height / 2 - innerHeight / 2) / innerHeight; e.querySelector('.img').style.transform = 'translateY(' + (t * -12) + '%) scale(' + (1.05 + Math.abs(t) * .05) + ')'; });
  addEventListener('scroll', f, { passive: true }); f(); })();

/* ---------- le mur des 78 ---------- */
(async () => { const m = document.getElementById('px-mur'), g = m.querySelector('[data-78]'), b = m.querySelector('.compte b'); const tous = [...MAJ, ...MIN]; const us = await wm(tous, 300);
  // ordre mélangé mais toujours le même
  const ordre = tous.map((t, i) => i).sort((a, c) => ((a * 37) % 78) - ((c * 37) % 78));
  const ims = ordre.map(i => { const im = new Image(); im.crossOrigin = 'anonymous'; im.src = us[i]; im.alt = ''; g.appendChild(im); return im; });
  const rang = ims.map((_, k) => k).sort((a, c) => Math.sin(a * 91.7) - Math.sin(c * 91.7));
  // assez de colonnes et de cartes pour couvrir l'écran entier, sans vide autour
  const remplit = () => { const W = innerWidth, H = innerHeight; const c = Math.max(5, Math.min(16, Math.round(Math.sqrt(78 * 1.73 * W / H) * 1.05))); g.style.setProperty('--c', c); const lignes = Math.ceil((H * 1.35) / ((W * 1.18 / c) * 1.73)) + 1; const total = Math.max(78, c * lignes); while (ims.length < total) { const im = new Image(); im.crossOrigin = 'anonymous'; im.src = us[ims.length % us.length]; im.alt = ''; g.appendChild(im); ims.push(im); rang.push(ims.length - 1); } };
  remplit(); addEventListener('resize', remplit);
  const f = () => { const p = prog(m); const n = Math.round(clamp(p / .85, 0, 1) * 78); const k = Math.round(clamp(p / .85, 0, 1) * ims.length); b.textContent = Math.max(1, n); rang.forEach((q, j) => ims[q].classList.toggle('on', j < k)); };
  addEventListener('scroll', f, { passive: true }); f(); })();

/* ---------- sa vie en cartes : elles se retournent en descendant ---------- */
(async () => { const cs = [...document.querySelectorAll('.px-c')]; const us = await wm(cs.map(c => c.dataset.carte), 640); const dos = (await wm(['Jean Dodal Tarot reverse.jpg'], 300))[0];
  cs.forEach((c, i) => { c.querySelector('.face img').src = us[i]; c.querySelector('[data-dos]').style.backgroundImage = 'url("' + dos + '")'; });
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const i = cs.indexOf(e.target); setTimeout(() => e.target.classList.add('on'), (i % 4) * 220); io.unobserve(e.target); } }), { threshold: .45 });
  cs.forEach(c => io.observe(c)); })();

/* ---------- avant / après ---------- */
document.querySelectorAll('[data-glisse]').forEach(g => { let x = 50, on = false, auto = true; const set = v => { x = clamp(v, 0, 100); g.style.setProperty('--x', x + '%'); };
  const ev = e => { const r = g.getBoundingClientRect(); set((e.clientX - r.left) / r.width * 100); };
  g.addEventListener('pointerdown', e => { on = true; auto = false; g.setPointerCapture(e.pointerId); ev(e); }); g.addEventListener('pointermove', e => { if (on || e.pointerType === 'mouse') { auto = false; ev(e); } }); g.addEventListener('pointerup', () => on = false);
  const t0 = performance.now(); const a = () => { if (!auto) return; set(50 + Math.sin((performance.now() - t0) * .0012) * 32); requestAnimationFrame(a); }; a(); });


/* ---------- les cartes réagissent à la souris comme des objets ---------- */
if (matchMedia('(pointer:fine)').matches) document.querySelectorAll('.objet, .px-choix img, .px-c .flip').forEach(o => { const p = o.closest('.px-c') || o; p.addEventListener('pointermove', e => { const r = p.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; (o.classList.contains('flip') ? o : o).style.transform = (o.classList.contains('flip') && !p.classList.contains('on') ? 'rotateY(180deg) ' : '') + 'perspective(900px) rotateY(' + (x * 14) + 'deg) rotateX(' + (-y * 14) + 'deg)'; }); p.addEventListener('pointerleave', () => o.style.transform = ''); });

/* ---------- la loupe ---------- */
{ const g = document.querySelector('[data-loupe]'), L = document.querySelector('.px-lentille'), Z = 3.2;
  if (matchMedia('(pointer:fine)').matches) {
    g.addEventListener('pointermove', e => { const im = e.target.closest('img'); if (!im || !im.complete) { L.style.display = 'none'; return; } const r = im.getBoundingClientRect(); const x = e.clientX - r.left, y = e.clientY - r.top; L.style.display = 'block'; L.style.left = e.clientX + 'px'; L.style.top = e.clientY + 'px'; L.style.backgroundImage = 'url("' + im.src + '")'; L.style.backgroundSize = (r.width * Z) + 'px ' + (r.height * Z) + 'px'; L.style.backgroundPosition = (-x * Z + 110) + 'px ' + (-y * Z + 110) + 'px'; });
    g.addEventListener('pointerleave', () => L.style.display = 'none'); } }

/* ---------- la Lune en trois bandes ---------- */
{ const s = document.getElementById('px-lune'), b = [...s.querySelectorAll('.px-bandes div')]; wm(['RWS Tarot 18 Moon.jpg'], 1280).then(u => b.forEach(d => d.style.backgroundImage = 'url("' + u[0] + '")'));
  const f = () => { const p = prog(s); const o = 1 - ease(clamp(p / .6, 0, 1)); b[0].style.transform = 'translate(' + (-o * 60) + 'px,' + (-o * 70) + 'px) rotate(' + (-o * 6) + 'deg)'; b[1].style.transform = 'translate(' + (o * 70) + 'px,0) rotate(' + (o * 3) + 'deg)'; b[2].style.transform = 'translate(' + (-o * 40) + 'px,' + (o * 80) + 'px) rotate(' + (o * 5) + 'deg)'; };
  addEventListener('scroll', f, { passive: true }); f(); }

/* ---------- Rider-Waite ou Waite-Smith ---------- */
{ const rep = document.querySelector('.px-reponse .hand'); document.querySelectorAll('.px-choix button').forEach(b => b.addEventListener('click', () => { document.querySelectorAll('.px-choix button').forEach(x => x.classList.toggle('choisi', x === b)); rep.textContent = b.dataset.rep === 'Waite-Smith' ? 'yes. her name on the box. Pixie would be proud' : 'fair, it is what everyone says. but say her name sometimes'; rep.style.opacity = 1; })); }
