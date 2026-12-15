/* Pain d'épices : partie interactive (module, utilise l'importmap du thème). */

import * as THREE from 'three';
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const ease = t => t * t * (3 - 2 * t);
const prog = (el) => { const r = el.getBoundingClientRect(); return clamp(-r.top / (r.height - innerHeight), 0, 1); };
const cache = {};
async function wm(titres, w) { const manque = titres.filter(t => !cache[t + '@' + w]); for (let i = 0; i < manque.length; i += 45) { const lot = manque.slice(i, i + 45); const j = await fetch('https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&prop=imageinfo&iiprop=url&iiurlwidth=' + w + '&titles=' + encodeURIComponent(lot.map(t => 'File:' + t).join('|'))).then(r => r.json()); const norm = {}; (j.query.normalized || []).forEach(n => norm[n.to] = n.from); Object.values(j.query.pages).forEach(p => { if (!p.imageinfo) return; const t = (norm[p.title] || p.title).replace(/^File:/, ''); const ii = p.imageinfo[0]; cache[t + '@' + w] = (ii.thumburl || ii.url).split('?')[0]; }); } return titres.map(t => cache[t + '@' + w]); }
(async () => { const im = [...document.querySelectorAll('img[data-wm]')]; const par = {}; im.forEach(e => (par[e.dataset.w || 500] ||= []).push(e)); for (const w in par) { const us = await wm(par[w].map(e => e.dataset.wm), w); par[w].forEach((e, i) => { e.crossOrigin = 'anonymous'; if (us[i]) e.src = us[i]; }); } })();

/* ---------- I. le moule de Bretten en relief : creux dans le bois, puis en relief comme le biscuit ---------- */
(async () => {
  const hero = document.getElementById('gb-hero'), st = hero.querySelector('.st');
  const R = new THREE.WebGLRenderer({ antialias: true }); R.setPixelRatio(Math.min(devicePixelRatio, 2)); R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.05; R.outputColorSpace = THREE.SRGBColorSpace; R.setClearColor(0x0b0708, 1); st.prepend(R.domElement);
  const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(34, 1, .1, 50);
  const [u] = await wm(['Städtische Museen Bretten Lebkuchemodel Vorderseite Inv.Nr. 89.343,1 1.jpg'], 1920);
  const im = new Image(); im.crossOrigin = 'anonymous'; im.src = u; await im.decode();
  // la planche seule, sans le fond noir de la photo
  const W = im.naturalWidth, H = im.naturalHeight, X = Math.round(W * .298), Y = Math.round(H * .095), w = Math.round(W * .372), h = Math.round(H * .85);
  const cw = 640, ch = Math.round(640 * h / w);
  const coul = document.createElement('canvas'); coul.width = cw; coul.height = ch; coul.getContext('2d').drawImage(im, X, Y, w, h, 0, 0, cw, ch);
  // carte de hauteur : clair = la surface du bois, sombre = le creux sculpté
  const hc = document.createElement('canvas'); hc.width = cw; hc.height = ch; const hg = hc.getContext('2d'); hg.filter = 'grayscale(1) blur(1.6px) contrast(1.5)'; hg.drawImage(coul, 0, 0);
  const hd = hg.getImageData(0, 0, cw, ch).data; const Hh = new Float32Array(cw * ch); for (let i = 0; i < cw * ch; i++) Hh[i] = hd[i * 4] / 255;
  // normales calculées depuis la hauteur, pour que la lumière rasante révèle le relief
  const nc = document.createElement('canvas'); nc.width = cw; nc.height = ch; const ng = nc.getContext('2d'); const nd = ng.createImageData(cw, ch);
  for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) { const g = (a, b) => Hh[clamp(b, 0, ch - 1) * cw + clamp(a, 0, cw - 1)]; const dx = (g(x + 1, y) - g(x - 1, y)) * 3.2, dy = (g(x, y + 1) - g(x, y - 1)) * 3.2; const l = Math.hypot(dx, dy, 1); const k = (y * cw + x) * 4; nd.data[k] = (-dx / l * .5 + .5) * 255; nd.data[k + 1] = (dy / l * .5 + .5) * 255; nd.data[k + 2] = (1 / l * .5 + .5) * 255; nd.data[k + 3] = 255; }
  ng.putImageData(nd, 0, 0);
  const tC = new THREE.CanvasTexture(coul); tC.colorSpace = THREE.SRGBColorSpace; tC.anisotropy = 8; const tH = new THREE.CanvasTexture(hc), tN = new THREE.CanvasTexture(nc);
  const PW = 2.2, PH = PW * ch / cw;
  const mat = new THREE.MeshStandardMaterial({ map: tC, displacementMap: tH, displacementScale: .06, displacementBias: -.03, normalMap: tN, normalScale: new THREE.Vector2(1.2, 1.2), roughness: .78, color: 0xffffff });
  const planche = new THREE.Mesh(new THREE.PlaneGeometry(PW, PH, 320, Math.round(320 * ch / cw)), mat); sc.add(planche);
  // bords de la planche : un peu d'épaisseur
  const bord = new THREE.Mesh(new THREE.BoxGeometry(PW, PH, .12), new THREE.MeshStandardMaterial({ color: 0x5a4330, roughness: .9 })); bord.position.z = -.065; planche.add(bord);
  sc.add(new THREE.HemisphereLight(0x6a5a4a, 0x0a0606, .22));
  const bougie = new THREE.PointLight(0xffb36a, 9, 9, 1.4); sc.add(bougie);
  const cle = new THREE.DirectionalLight(0xffe2c0, .5); cle.position.set(-2, 3, 3); sc.add(cle);
  const taille = () => { const W2 = st.clientWidth, H2 = st.clientHeight; R.setSize(W2, H2, false); cam.aspect = W2 / H2; cam.fov = W2 / H2 < .8 ? 52 : 34; cam.updateProjectionMatrix(); }; taille(); addEventListener('resize', taille);
  const tete = hero.querySelector('.tete'), m1 = hero.querySelector('.m1'), m2 = hero.querySelector('.m2');
  let vis = true; new IntersectionObserver(e => vis = e[0].isIntersecting).observe(hero);
  const cuit = new THREE.Color(0x9a5a2a), bois = new THREE.Color(0xffffff);
  R.setAnimationLoop(now => { if (!vis) return; const p = prog(hero);
    const a = ease(clamp(p / .45, 0, 1)), b = ease(clamp((p - .5) / .3, 0, 1));
    const etroit = cam.aspect < .8;
    planche.rotation.set(-.95 + a * .95, (etroit ? 0 : -.35) + a * (etroit ? 0 : .35) + Math.sin(now * .0003) * .03, 0);
    planche.position.set(etroit ? 0 : .75 - a * .2, -.1, 0);
    cam.position.set(0, .15, etroit ? 5.8 : 4.6 - a * .5); cam.lookAt(etroit ? 0 : .35, -.05, 0);
    // la bougie passe devant et rase le bois
    const t = now * .0005; bougie.position.set(Math.cos(t) * 1.6, Math.sin(t * 1.3) * 1.2, .55 + Math.sin(t * .7) * .15); bougie.intensity = 8 + Math.sin(now * .02) * .8;
    // on presse la pâte : le creux devient relief, le bois devient biscuit cuit
    mat.displacementScale = THREE.MathUtils.lerp(.06, -.06, b); mat.displacementBias = THREE.MathUtils.lerp(-.03, .03, b); mat.normalScale.set(THREE.MathUtils.lerp(1.2, -1.2, b), THREE.MathUtils.lerp(1.2, -1.2, b)); mat.color.lerpColors(bois, cuit, b * .8); mat.roughness = .78 - b * .35;
    tete.style.opacity = 1 - clamp((p - .1) / .1, 0, 1); m1.style.opacity = clamp((p - .25) / .06, 0, 1) * (1 - clamp((p - .46) / .05, 0, 1)); m2.style.opacity = clamp((p - .62) / .06, 0, 1);
    R.render(sc, cam); });
})();


/* ---------- moules détourés : on enlève le fond noir du studio ---------- */
(async () => { const els = [...document.querySelectorAll('[data-detoure]')]; const us = await wm(els.map(e => e.dataset.detoure), 1600);
  for (let n = 0; n < els.length; n++) { const im = new Image(); im.crossOrigin = 'anonymous'; im.src = us[n]; await im.decode(); const W = im.naturalWidth, H = im.naturalHeight, X = Math.round(W * .24), w = Math.round(W * .52);
    const c = document.createElement('canvas'); c.width = w; c.height = H; const g = c.getContext('2d'); g.drawImage(im, X, 0, w, H, 0, 0, w, H); const d = g.getImageData(0, 0, w, H), p = d.data;
    const ok = k => { const i = k * 4; return Math.max(p[i], p[i + 1], p[i + 2]) < 70; };
    const vu = new Uint8Array(w * H), q = []; for (let x = 0; x < w; x++) q.push(x, (H - 1) * w + x); for (let y = 0; y < H; y++) q.push(y * w, y * w + w - 1);
    while (q.length) { const k = q.pop(); if (vu[k] || !ok(k)) continue; vu[k] = 1; p[k * 4 + 3] = 0; const x = k % w; if (x > 0) q.push(k - 1); if (x < w - 1) q.push(k + 1); if (k >= w) q.push(k - w); if (k < w * H - w) q.push(k + w); }
    for (let k = 0; k < w * H; k++) if (!vu[k]) { const x = k % w; if ((x > 0 && vu[k - 1]) || (x < w - 1 && vu[k + 1]) || (k >= w && vu[k - w]) || (k < w * H - w && vu[k + w])) p[k * 4 + 3] = 90; }
    g.putImageData(d, 0, 0); els[n].src = c.toDataURL('image/png'); } })();

/* ---------- vrais Lebkuchen détourés : on enlève la planche à découper ---------- */
(async () => { const els = [...document.querySelectorAll('[data-biscuit]')]; const us = await wm(els.map(e => e.dataset.biscuit), 1600);
  for (let n = 0; n < els.length; n++) { const im = new Image(); im.crossOrigin = 'anonymous'; im.src = us[n]; await im.decode(); const w = im.naturalWidth, H = im.naturalHeight;
    const c = document.createElement('canvas'); c.width = w; c.height = H; const g = c.getContext('2d'); g.drawImage(im, 0, 0); const d = g.getImageData(0, 0, w, H), p = d.data;
    // le bois : orangé, assez clair ; le biscuit : brun très sombre ou glaçage blanc
    const ok = k => { const i = k * 4, r = p[i], gg = p[i + 1], b = p[i + 2]; return r > 105 && r - b > 45 && gg > b && (r + gg + b) / 3 < 225; };
    const vu = new Uint8Array(w * H), q = []; for (let x = 0; x < w; x++) q.push(x, (H - 1) * w + x); for (let y = 0; y < H; y++) q.push(y * w, y * w + w - 1);
    while (q.length) { const k = q.pop(); if (vu[k] || !ok(k)) continue; vu[k] = 1; p[k * 4 + 3] = 0; const x = k % w; if (x > 0) q.push(k - 1); if (x < w - 1) q.push(k + 1); if (k >= w) q.push(k - w); if (k < w * H - w) q.push(k + w); }
    // on ronge un pixel de bord pour enlever le halo orangé
    const a = new Uint8Array(w * H); for (let k = 0; k < w * H; k++) a[k] = p[k * 4 + 3] ? 1 : 0;
    for (let k = 0; k < w * H; k++) if (a[k]) { const x = k % w; if ((x > 0 && !a[k - 1]) || (x < w - 1 && !a[k + 1]) || (k >= w && !a[k - w]) || (k < w * H - w && !a[k + w])) p[k * 4 + 3] = 0; }
    g.putImageData(d, 0, 0); els[n].src = c.toDataURL('image/png'); } })();

/* ---------- miettes : de vrais morceaux de Lebkuchen détourés, semés autour du texte ---------- */
(async () => { const [u] = await wm(['Nürnberger Lebkuchen.jpg'], 960); const im = new Image(); im.crossOrigin = 'anonymous'; im.src = u; await im.decode();
  const W = im.naturalWidth, H = im.naturalHeight; const morceaux = [];
  // petits éclats pris dans la photo, détourés en forme irrégulière
  for (let k = 0; k < 6; k++) { const s = Math.round(W * (.06 + Math.random() * .05)); const x = Math.round(W * (.2 + Math.random() * .3)), y = Math.round(H * (.3 + Math.random() * .3)); const c = document.createElement('canvas'); c.width = c.height = s; const g = c.getContext('2d'); g.beginPath(); for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2, r = s * (.32 + Math.random() * .17); g.lineTo(s / 2 + Math.cos(a) * r, s / 2 + Math.sin(a) * r); } g.closePath(); g.clip(); g.drawImage(im, x, y, s, s, 0, 0, s, s); morceaux.push(c.toDataURL('image/png')); }
  document.querySelectorAll('.piste').forEach((p, j) => { for (let i = 0; i < 8; i++) { const e = new Image(); e.src = morceaux[(i + j) % morceaux.length]; e.alt = ''; const t = 8 + (i % 3) * 3 + Math.random() * 4; e.style.width = t + 'px'; e.style.left = (i * 33 + Math.random() * 8) + 'px'; e.style.top = (18 + Math.sin(i * .9 + j) * 12) + 'px'; e.style.transform = 'rotate(' + Math.round(Math.random() * 360) + 'deg)'; e.style.opacity = (.35 + i / 8 * .65).toFixed(2); p.appendChild(e); } });
  [['gb-intro', 4], ['gb-pain', 5], ['gb-comptine', 6], ['gb-sorciere', 4], ['gb-lebkuchen', 5], ['gb-apres', 5], ['gb-fin', 5]].forEach(([id, n]) => { const z = document.getElementById(id); if (!z) return; for (let i = 0; i < n; i++) { const e = new Image(); e.src = morceaux[(i + id.length) % morceaux.length]; e.className = 'miette'; e.alt = ''; const g = i % 2 === 0; const t = 14 + Math.random() * 26; e.style.width = t + 'px'; e.style[g ? 'left' : 'right'] = (2 + Math.random() * 8) + '%'; e.style.top = (8 + (i / n) * 80 + Math.random() * 6) + '%'; e.style.transform = 'rotate(' + Math.round(Math.random() * 360) + 'deg)'; z.appendChild(e); } }); })();

/* ---------- le four : la braise monte ---------- */
{ const f = document.getElementById('gb-four'), b = f.querySelector('.braise'); addEventListener('scroll', () => { const p = prog(f); b.style.opacity = ease(clamp(p / .7, 0, 1)); }, { passive: true }); }
