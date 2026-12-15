/* Sabbat de Berlioz : partie interactive (module, utilise l'importmap du thème). */

import * as THREE from 'three';
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const ease = t => t * t * (3 - 2 * t);
const prog = (el) => { const r = el.getBoundingClientRect(); return clamp(-r.top / (r.height - innerHeight), 0, 1); };
const W = document.querySelector('.sb-w');
const cache = {};
async function wm(titres, w) { const manque = titres.filter(t => !cache[t + '@' + w]); for (let i = 0; i < manque.length; i += 45) { const lot = manque.slice(i, i + 45); const j = await fetch('https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&prop=imageinfo&iiprop=url&iiurlwidth=' + w + '&titles=' + encodeURIComponent(lot.map(t => 'File:' + t).join('|'))).then(r => r.json()); const norm = {}; (j.query.normalized || []).forEach(n => norm[n.to] = n.from); Object.values(j.query.pages).forEach(p => { if (!p.imageinfo) return; const t = (norm[p.title] || p.title).replace(/^File:/, ''); const ii = p.imageinfo[0]; cache[t + '@' + w] = (ii.thumburl || ii.url).split('?')[0]; }); } return titres.map(t => cache[t + '@' + w]); }
const SP = n => "Symphonie fantastique. Première partie de l'Episode de la vie d'un artiste. Oeuvre lyrique... Exécutée pour la 1re fois au Conservatoire de Musique de Paris le 5 décembre 1830. Op. 14... - btv1b108624144 (" + String(n).padStart(2, '0') + " of 66).jpg";
const RATIO = 8700 / 5938;
// détourer : on enlève le papier blanc autour des figures (remplissage depuis les bords)
async function detoure(e) {
  try { await e.decode(); } catch (_) { return; }
  const w = e.naturalWidth, h = e.naturalHeight, c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(e, 0, 0);
  const d = g.getImageData(0, 0, w, h), a = d.data, vu = new Uint8Array(w * h), pile = [];
  const clair = i => { const r = a[i * 4], v = a[i * 4 + 1], b = a[i * 4 + 2]; return (r + v + b) / 3 > 168 && Math.max(r, v, b) - Math.min(r, v, b) < 60; };
  const sombre = i => (a[i * 4] + a[i * 4 + 1] + a[i * 4 + 2]) / 3 < 75;
  const voisins = (i, f) => { const x = i % w, y = (i / w) | 0; if (x > 0) f(i - 1); if (x < w - 1) f(i + 1); if (y > 0) f(i - w); if (y < h - 1) f(i + w); };
  // 1. le fond noir du scan autour de la feuille
  for (let x = 0; x < w; x++) pile.push(x, (h - 1) * w + x); for (let y = 0; y < h; y++) pile.push(y * w, y * w + w - 1);
  const graines = [], vu1 = new Uint8Array(w * h);
  while (pile.length) { const i = pile.pop(); if (vu1[i]) continue; vu1[i] = 1; if (sombre(i)) { a[i * 4 + 3] = 0; voisins(i, j => pile.push(j)); } else graines.push(i); }
  // 2. le papier clair, depuis le bord de la feuille
  for (const i of graines) pile.push(i);
  // et depuis l'intérieur du filet imprimé autour de l'image
  [.035, .06].forEach(m => { const x0 = Math.round(w * m), x1 = w - 1 - x0, y0 = Math.round(h * m), y1 = h - 1 - y0; for (let x = x0; x <= x1; x++) pile.push(y0 * w + x, y1 * w + x); for (let y = y0; y <= y1; y++) pile.push(y * w + x0, y * w + x1); });
  while (pile.length) { const i = pile.pop(); if (vu[i]) continue; vu[i] = 1; if (!clair(i)) continue; a[i * 4 + 3] = 0; voisins(i, j => pile.push(j)); }
  g.putImageData(d, 0, 0); e.removeAttribute('data-cut'); e.src = c.toDataURL('image/png');
}
// images
(async () => { const im = [...W.querySelectorAll('img[data-wm]')]; const par = {}; im.forEach(e => (par[e.dataset.w || 500] ||= []).push(e)); for (const w in par) { const us = await wm(par[w].map(e => e.dataset.wm), w); par[w].forEach((e, i) => { e.crossOrigin = 'anonymous'; if (us[i]) { e.src = us[i]; if (e.dataset.cut) detoure(e); } }); } })();
// découpes de la partition : data-sp = double page, data-r = x,y,l,h en fractions
(async () => { const el = [...W.querySelectorAll('.part[data-sp]')]; const par = {}; el.forEach(e => (par[e.dataset.w || 2400] ||= []).push(e)); for (const w in par) { const us = await wm(par[w].map(e => SP(+e.dataset.sp)), w); par[w].forEach((e, i) => { const [x, y, l, h] = e.dataset.r.split(',').map(Number); e.style.backgroundImage = 'url("' + us[i] + '")'; e.style.backgroundSize = (100 / l) + '% ' + (100 / h) + '%'; e.style.backgroundPosition = (l < 1 ? x / (1 - l) * 100 : 0) + '% ' + (h < 1 ? y / (1 - h) * 100 : 0) + '%'; if (!e.style.height && !e.parentElement.classList.contains('portee') && !e.closest('.page') && !e.closest('.fondpart')) e.style.aspectRatio = String((l * RATIO) / h); }); } })();

/* ---------- I. la vraie partition de 1845, ouverte, à la bougie : on tourne les pages ---------- */
(async () => {
  const hero = document.getElementById('sb-hero'), st = hero.querySelector('.st');
  const R = new THREE.WebGLRenderer({ antialias: true }); R.setPixelRatio(Math.min(devicePixelRatio, 2)); R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.0; R.outputColorSpace = THREE.SRGBColorSpace; R.setClearColor(0x09080a, 1); st.prepend(R.domElement);
  const sc = new THREE.Scene(); sc.fog = new THREE.Fog(0x09080a, 4, 9);
  const cam = new THREE.PerspectiveCamera(34, 1, .05, 40);
  const us = await wm([SP(46), SP(49), SP(52)], 2400);
  const tl = new THREE.TextureLoader(); tl.setCrossOrigin('anonymous');
  const tx = await Promise.all(us.map(u => new Promise(ok => tl.load(u, t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = R.capabilities.getMaxAnisotropy(); ok(t); }))));
  // chaque page = une moitié de la double page scannée, sans le bord noir du scan
  const moitie = (t, cote) => { const c = t.clone(); c.needsUpdate = true; c.repeat.set(.44, .9); c.offset.set(cote ? .505 : .055, .055); return c; };
  const PW = 1, PH = PW * (5938 * .9) / (8700 * .44), NX = 48;
  const bombe = d => .07 * Math.sin(Math.min(d / .28, 1) * Math.PI / 2); // le papier se soulève près de la reliure
  const papier = t => new THREE.MeshStandardMaterial({ map: t, roughness: .92, metalness: 0, side: THREE.FrontSide });
  function plan(cote) { const g = new THREE.PlaneGeometry(PW, PH, NX, 1); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i) + PW / 2; const X = cote ? x : x - PW; p.setX(i, X); p.setZ(i, bombe(Math.abs(X))); } g.computeVertexNormals(); return g; }
  const gauche = new THREE.Mesh(plan(false), papier(moitie(tx[0], 0))), droite = new THREE.Mesh(plan(true), papier(moitie(tx[1], 1)));
  sc.add(gauche, droite);
  // la page qui tourne : recto = page de droite actuelle, verso = page de gauche suivante
  const gT = new THREE.PlaneGeometry(PW, PH, NX, 1), gV = new THREE.PlaneGeometry(PW, PH, NX, 1);
  { const uv = gV.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, 1 - uv.getX(i)); }
  const recto = new THREE.Mesh(gT, new THREE.MeshStandardMaterial({ map: moitie(tx[0], 1), roughness: .92, side: THREE.FrontSide }));
  const verso = new THREE.Mesh(gV, new THREE.MeshStandardMaterial({ map: moitie(tx[1], 0), roughness: .92, side: THREE.BackSide }));
  sc.add(recto, verso);
  function tourner(p) { // p de 0 (à plat à droite) à 1 (à plat à gauche)
    const th = Math.PI * ease(p), lag = .9 * Math.sin(Math.PI * p);
    [gT, gV].forEach(g => { const pos = g.attributes.position; const col = NX + 1; let x = 0, z = bombe(0) + .004; const xs = [0], zs = [z]; for (let i = 1; i < col; i++) { const s = i / NX, a = th - lag * s * (1 - s * .35); const ds = PW / NX; x += Math.cos(a) * ds; z += Math.sin(a) * ds; const plat = Math.abs(Math.cos(a)); xs.push(x); zs.push(Math.max(z, bombe(Math.abs(x)) + .004 * plat + .002)); } for (let r = 0; r < 2; r++) for (let i = 0; i < col; i++) { const k = r * col + i; pos.setX(k, xs[i]); pos.setZ(k, zs[i]); } pos.needsUpdate = true; g.computeVertexNormals(); });
  }
  // la reliure et l'épaisseur du livre
  const cuir = new THREE.Mesh(new THREE.BoxGeometry(PW * 2 + .14, PH + .1, .05), new THREE.MeshStandardMaterial({ color: 0x1b120f, roughness: .7 })); cuir.position.z = -.06; sc.add(cuir);
  const tranche = new THREE.MeshStandardMaterial({ color: 0xcfc8bb, roughness: 1 });
  [-1, 1].forEach(s => { const b = new THREE.Mesh(new THREE.BoxGeometry(PW - .02, PH - .01, .045), tranche); b.position.set(s * (PW / 2 + .01), 0, -.024); sc.add(b); });
  // la bougie
  sc.add(new THREE.AmbientLight(0x2a1d18, .55));
  const bougie = new THREE.PointLight(0xffd2a0, 6, 6, 1.6); bougie.position.set(-1.35, .55, .95); sc.add(bougie);
  const lune = new THREE.DirectionalLight(0x8f9ab8, .35); lune.position.set(2, -1, 3); sc.add(lune);
  // poussière dans la lumière
  const N = 260, pg = new THREE.BufferGeometry(), pp = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) { pp[i * 3] = (Math.random() - .5) * 3.4; pp[i * 3 + 1] = (Math.random() - .5) * 2.4; pp[i * 3 + 2] = Math.random() * 1.6; }
  pg.setAttribute('position', new THREE.BufferAttribute(pp, 3));
  const pts = new THREE.Points(pg, new THREE.PointsMaterial({ color: 0xffd9a0, size: .008, transparent: true, opacity: .55, depthWrite: false })); sc.add(pts);
  const mots = [...hero.querySelectorAll('.mot')], tete = hero.querySelector('.tete'), defile = hero.querySelector('.defile');
  function taille() { const w = st.clientWidth, h = st.clientHeight; R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
  addEventListener('resize', taille); taille();
  let etat = -1;
  function frame(t) {
    const p = prog(hero), mob = innerWidth < 820;
    // deux pages tournées : 46 → 49, puis 49 → 52
    const t1 = clamp((p - .28) / .14, 0, 1), t2 = clamp((p - .62) / .14, 0, 1);
    const e = t2 > 0 ? 2 : (t1 > 0 ? 1 : 0);
    const tp = e === 2 ? t2 : t1;
    const deja = e === 2 || (e === 1 && t1 >= 1);
    const nouvel = (e === 2 ? (t2 >= 1 ? 3 : 2) : (t1 >= 1 ? 2 : 1)) * 10 + (tp > .5 ? 1 : 0);
    if (nouvel !== etat) { etat = nouvel;
      const A = e === 2 ? 1 : 0, B = A + 1; // double page de départ / d'arrivée du tour en cours
      gauche.material.map = moitie(tx[(tp >= 1 || (e === 2 && t2 >= 1)) ? B : A], 0);
      if (t1 < 1 && e < 2 && t1 <= 0) { gauche.material.map = moitie(tx[0], 0); droite.material.map = moitie(tx[0], 1); }
      else { droite.material.map = moitie(tx[B], 1); }
      if (e === 2 && t2 >= 1) { gauche.material.map = moitie(tx[2], 0); droite.material.map = moitie(tx[2], 1); }
      if (e === 1 && t1 >= 1 && t2 <= 0) { gauche.material.map = moitie(tx[1], 0); droite.material.map = moitie(tx[1], 1); }
      recto.material.map = moitie(tx[A], 1); verso.material.map = moitie(tx[B], 0);
      [gauche, droite, recto, verso].forEach(m => m.material.needsUpdate = true);
    }
    const tourne = tp > 0 && tp < 1;
    recto.visible = verso.visible = tourne; if (tourne) tourner(tp);
    // caméra : vue d'ensemble, puis on se penche sur chaque page
    const k = ease(clamp(p / .25, 0, 1));
    const cible = [[0, 0, 0], [-.55, .3, 0], [.5, .25, 0], [-.45, .2, 0]][Math.min(3, Math.floor(p / .25 + .0001) + (p < .25 ? 0 : 0))];
    const z0 = mob ? 4.6 : 3.1, z1 = mob ? 2.6 : 1.55;
    const zc = z0 + (z1 - z0) * k - (tourne ? -.35 * Math.sin(Math.PI * tp) : 0);
    const foc = p < .25 ? [(mob ? 0 : -.6) * (1 - k) - .5 * k, .32 * k] : (p < .55 ? [.45, .1] : (p < .76 ? [.45, .1] : [-.5, .32]));
    const fx = foc[0] * (tourne ? 1 - Math.sin(Math.PI * tp) : 1), fy = foc[1];
    cam.position.set(fx * .6 + Math.sin(t * .00017) * .03, fy - 1.25 * (zc / 3.1), zc);
    cam.lookAt(fx, fy + .05, 0);
    bougie.intensity = 6 + Math.sin(t * .011) * .6 + Math.sin(t * .027) * .4 + (Math.random() - .5) * .5;
    pts.rotation.z = t * .00002; pts.position.y = Math.sin(t * .0003) * .05;
    tete.style.opacity = p < .12 ? 1 : Math.max(0, 1 - (p - .12) / .06); st.style.setProperty('--ombre', tete.style.opacity);
    defile.style.opacity = p < .04 ? 1 : 0;
    mots[0].style.opacity = p > .16 && p < .3 ? 1 : 0;
    mots[1].style.opacity = p > .44 && p < .62 ? 1 : 0;
    mots[2].style.opacity = p > .78 && p < .97 ? 1 : 0;
    R.render(sc, cam);
  }
  let vis = true; new IntersectionObserver(es => vis = es[0].isIntersecting).observe(hero);
  (function boucle(t) { if (vis) frame(t); requestAnimationFrame(boucle); })(0);
})();

/* ---------- V. le texte du programme, ligne par ligne ---------- */
(() => {
  const s = document.getElementById('sb-texte'), ls = [...s.querySelectorAll('.lignes p')], ns = [...s.querySelectorAll('.note')], pg = s.querySelector('.page');
  function maj() { const p = prog(s); const n = Math.floor(p * (ls.length + .6)); ls.forEach((l, i) => l.classList.toggle('on', i <= n)); ns[0].classList.toggle('on', p > .05 && p < .45); ns[1].classList.toggle('on', p > .3 && p < .7); ns[2].classList.toggle('on', p > .6); pg.style.transform = 'scale(' + (1.04 + p * .14) + ') translateY(' + (-p * 4) + 'vh)'; }
  addEventListener('scroll', maj, { passive: true }); maj();
})();

/* ---------- l'ophicléide du Met, détouré : on enlève le fond gris de la photo ---------- */
(async () => {
  const c = document.getElementById('sb-ophi-c'); const [u] = await wm(['Bass Ophicleide in C MET DP249364.jpg'], 900);
  const im = new Image(); im.crossOrigin = 'anonymous'; im.src = u; await im.decode();
  const w = im.naturalWidth, h = im.naturalHeight; c.width = w; c.height = h; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0);
  const d = g.getImageData(0, 0, w, h), a = d.data, vu = new Uint8Array(w * h), pile = [];
  // le fond du studio est un dégradé gris lisse : on avance tant que la couleur change à peine d'un pixel à l'autre
  const neutre = i => { const r = a[i * 4], v = a[i * 4 + 1], b = a[i * 4 + 2]; return Math.max(r, v, b) - Math.min(r, v, b) < 30; };
  const proche = (i, j) => Math.abs(a[i * 4] - a[j * 4]) < 20 && Math.abs(a[i * 4 + 1] - a[j * 4 + 1]) < 20 && Math.abs(a[i * 4 + 2] - a[j * 4 + 2]) < 20;
  for (let x = 0; x < w; x++) { pile.push(x, -1, (h - 1) * w + x, -1); } for (let y = 0; y < h; y++) { pile.push(y * w, -1, y * w + w - 1, -1); }
  while (pile.length) { const de = pile.pop(), i = pile.pop(); if (vu[i]) continue; if (!neutre(i) || (de >= 0 && !proche(i, de))) continue; vu[i] = 1; const x = i % w, y = (i / w) | 0; if (x > 0) pile.push(i - 1, i); if (x < w - 1) pile.push(i + 1, i); if (y > 0) pile.push(i - w, i); if (y < h - 1) pile.push(i + w, i); }
  for (let i = 0; i < w * h; i++) if (vu[i] || i < w * Math.round(h * .03)) a[i * 4 + 3] = 0;
  // adoucir le bord
  for (let i = 0; i < w * h; i++) if (a[i * 4 + 3] && ((i % w > 0 && !a[(i - 1) * 4 + 3]) || (i % w < w - 1 && !a[(i + 1) * 4 + 3]))) a[i * 4 + 3] = 140;
  g.putImageData(d, 0, 0);
})();

/* ---------- les sons : col legno (Monteux 1950) et le mouvement entier (Markevitch 1962) ---------- */
async function son(titre) { const j = await fetch('https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&prop=videoinfo&viprop=url|derivatives&titles=' + encodeURIComponent('File:' + titre)).then(r => r.json()); const v = Object.values(j.query.pages)[0].videoinfo[0]; const a = document.createElement('audio'); const mp3 = (v.derivatives || []).find(d => /mpeg/.test(d.type)); if (mp3 && !a.canPlayType('audio/ogg; codecs="vorbis"')) return mp3.src; return v.url; }
const audios = [];
function lecteur(bouton, titre, barre, temps) {
  let a = null;
  bouton.addEventListener('click', async () => {
    if (!a) { a = new Audio(); a.preload = 'auto'; a.src = await son(titre); audios.push(a); a.addEventListener('ended', () => bouton.classList.remove('joue')); if (barre) a.addEventListener('timeupdate', () => { barre.style.setProperty('--p', (a.currentTime / (a.duration || 1) * 100) + '%'); const m = Math.floor(a.currentTime / 60), s = Math.floor(a.currentTime % 60); temps.textContent = m + ':' + String(s).padStart(2, '0') + ' · Markevitch, Orchestre Lamoureux, 1962'; }); }
    if (a.paused) { audios.forEach(x => { if (x !== a) x.pause(); }); document.querySelectorAll('.sb-bouton.joue').forEach(b => b.classList.remove('joue')); a.play(); bouton.classList.add('joue'); } else { a.pause(); bouton.classList.remove('joue'); }
  });
  if (barre) barre.addEventListener('click', e => { if (!a || !a.duration) return; const r = barre.getBoundingClientRect(); a.currentTime = (e.clientX - r.left) / r.width * a.duration; });
}
lecteur(document.getElementById('sb-os-b'), 'Berlioz Monteux Symphonie Fantastique 1950 col legno.flac');
lecteur(document.getElementById('sb-ec-b'), "Hector Berlioz - Symphonie fantastique, op. 14 - 5. Songe d'une nuit du Sabbat (Igor Markevitch, Orchestre Lamoureux, 1962).ogg", document.getElementById('sb-ec-barre'), document.getElementById('sb-ec-t'));

/* ---------- le galop de Faust glisse un peu au défilement ---------- */
(() => { const g = W.querySelector('.sb-galop img'); addEventListener('scroll', () => { const r = g.parentElement.getBoundingClientRect(); const p = clamp(1 - (r.top + r.height) / (innerHeight + r.height), 0, 1); g.style.setProperty('--x', ((p - .5) * -90) + 'px'); }, { passive: true }); })();
