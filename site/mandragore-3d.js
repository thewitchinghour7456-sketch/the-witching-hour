/* La mandragore : partie interactive (module, utilise l'importmap du thème). */

import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const W0 = document.querySelector('.md-w');
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const prog = (el) => { const r = el.getBoundingClientRect(); return clamp(-r.top / (r.height - innerHeight), 0, 1); };

/* ---------- I. la racine : coupe de terre en 3D, la gravure de Bosse plantée dedans ---------- */
const hero = document.getElementById('md-hero'), st = hero.querySelector('.st');
const R = new THREE.WebGLRenderer({ antialias: true }); R.setPixelRatio(Math.min(devicePixelRatio, 2)); R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.05; R.outputColorSpace = THREE.SRGBColorSpace;
st.prepend(R.domElement);
const sc = new THREE.Scene(); sc.background = new THREE.Color(0x070605); sc.fog = new THREE.Fog(0x070605, 14, 34);
sc.environment = new THREE.PMREMGenerator(R).fromScene(new RoomEnvironment(), 0.04).texture; sc.environmentIntensity = 0.12;
const cam = new THREE.PerspectiveCamera(34, 1, 0.1, 80); cam.position.set(0, 0.6, 16);
const tl = new THREE.TextureLoader(); tl.setCrossOrigin('anonymous');
const ld = (u, srgb) => { const t = tl.load(u); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const PH = 'https://dl.polyhaven.org/file/ph-assets/Textures/jpg/2k/';
const tex = (id, rx, ry) => { const m = [ld(PH + id + '/' + id + '_diff_2k.jpg', true), ld(PH + id + '/' + id + '_nor_gl_2k.jpg'), ld(PH + id + '/' + id + '_rough_2k.jpg')]; m.forEach(t => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); }); return m; };
// la coupe : un vrai mur de terre fouillée (Poly Haven)
const [sd, sn, sr] = tex('excavated_soil_wall', 4, 1.4);
const coupe = new THREE.Mesh(new THREE.PlaneGeometry(44, 15), new THREE.MeshStandardMaterial({ map: sd, normalMap: sn, roughnessMap: sr, color: 0x8a7a68, normalScale: new THREE.Vector2(1.6, 1.6) }));
coupe.position.set(0, -7.5, -0.6); sc.add(coupe);
// le dessus du sol, feuilles mortes, qui fuit vers le fond
const [gd, gn, gr] = tex('forest_leaves_04', 8, 4);
const sol = new THREE.Mesh(new THREE.PlaneGeometry(44, 22), new THREE.MeshStandardMaterial({ map: gd, normalMap: gn, roughnessMap: gr, color: 0x6d6150 }));
sol.rotation.x = -Math.PI / 2; sol.position.set(0, 0, -11.6); sc.add(sol);
// la mandragore de Bosse (1676) : le papier devient transparent, les traits deviennent de l'os
const BOSSE = ld('https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Dodart%2C_Robert%2C_Bosse%2C_Mandragore%2C_1676.jpg/1280px-Dodart%2C_Robert%2C_Bosse%2C_Mandragore%2C_1676.jpg', true);
const plante = new THREE.Mesh(new THREE.PlaneGeometry(6.2, 8.72), new THREE.ShaderMaterial({ transparent: true, depthWrite: false,
  uniforms: { map: { value: BOSSE }, lum: { value: 1 }, sol: { value: 0 }, py: { value: 0 } },
  vertexShader: 'varying vec2 v;varying vec3 w;void main(){v=uv;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
  fragmentShader: 'uniform sampler2D map;uniform float lum;varying vec2 v;varying vec3 w;void main(){vec2 q=vec2(.04+v.x*.92,.06+v.y*.9);vec3 c=texture2D(map,q).rgb;float l=dot(c,vec3(.3,.59,.11));float a=1.-smoothstep(.2,.4,l);a*=a;float bord=smoothstep(0.,.05,v.x)*smoothstep(1.,.95,v.x)*smoothstep(0.,.04,v.y)*smoothstep(1.,.96,v.y);vec3 os=vec3(.93,.88,.78);float terre=w.y<0.?.78:1.;gl_FragColor=vec4(os*lum*terre,a*bord);}' }));
const Y0 = -0.2; plante.position.set(1.9, Y0, 0.05); sc.add(plante);
// vraies racines scannées qui sortent de la paroi
const gl = new GLTFLoader(); gl.setCrossOrigin('anonymous');
const racines = [];
const pose = async (id, p, r, s) => { try { const j = await fetch('https://api.polyhaven.com/files/' + id).then(x => x.json()); const gg = j.gltf['1k'].gltf; const base = gg.url.slice(0, gg.url.lastIndexOf('/') + 1); const mgr = new THREE.LoadingManager(); mgr.setURLModifier(u => { for (const k in gg.include) if (u === base + k || u.endsWith('/' + k)) return gg.include[k].url; return u; }); const L = new GLTFLoader(mgr); L.setCrossOrigin('anonymous'); const g = await L.loadAsync(gg.url); const o = g.scene; o.position.set(...p); o.rotation.set(...r); o.scale.setScalar(s); o.traverse(m => { if (m.isMesh) { m.material.envMapIntensity = .15; m.material.color.multiplyScalar(.7); } }); sc.add(o); racines.push(o); } catch (e) {} };
pose('root_cluster_01', [-8.2, -0.5, -0.45], [0.3, 0.4, 2.6], 1.3); pose('single_root', [-4.4, -3.4, -0.45], [1.2, 0.2, 2.2], 1.1); pose('root_cluster_02', [8.6, -0.8, -0.45], [0.2, -0.6, -2.4], 1.2); pose('single_root', [6.2, -4.6, -0.45], [1.4, -0.4, -1.1], 1.0);
// lumières : une lanterne froide au ras du sol, une lumière chaude rasante
const lune = new THREE.DirectionalLight(0xb9c9ff, 1.1); lune.position.set(-6, 9, 6); sc.add(lune);
const rase = new THREE.PointLight(0xffc98a, 60, 20, 1.6); rase.position.set(-2, 1.6, 3); sc.add(rase);
const vert = new THREE.PointLight(0x7fd093, 22, 14, 1.8); vert.position.set(3.2, -3.2, 2.4); sc.add(vert);
sc.add(new THREE.AmbientLight(0x2a2420, 0.6));
// la terre qui tombe quand la racine sort
const N = 900, gpos = new Float32Array(N * 3), gvel = new Float32Array(N * 3), gcol = new Float32Array(N * 3);
const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(gpos, 3)); pg.setAttribute('color', new THREE.BufferAttribute(gcol, 3));
for (let i = 0; i < N; i++) { gpos[i * 3 + 1] = -99; const k = .18 + Math.random() * .25; gcol[i * 3] = k * 1.1; gcol[i * 3 + 1] = k * .9; gcol[i * 3 + 2] = k * .7; }
const terre = new THREE.Points(pg, new THREE.PointsMaterial({ size: 0.07, vertexColors: true })); sc.add(terre);
let lache = false, tCri = -9;
const eclate = () => { for (let i = 0; i < N; i++) { gpos[i * 3] = plante.position.x + (Math.random() - .5) * 3.2; gpos[i * 3 + 1] = Math.random() * .4; gpos[i * 3 + 2] = (Math.random() - .3) * 1.4; gvel[i * 3] = (Math.random() - .5) * 3; gvel[i * 3 + 1] = 2 + Math.random() * 5; gvel[i * 3 + 2] = (Math.random() - .2) * 2; } };
function taille() { const w = st.clientWidth, h = st.clientHeight, a = w / h; R.setSize(w, h, false); cam.aspect = a; cam.fov = a < .8 ? 52 : 34; cam.updateProjectionMatrix(); plante.position.x = a < .8 ? 0 : (a < 1.5 ? 3.1 : 1.9); }
taille(); addEventListener('resize', taille);
const cri = hero.querySelector('.cri'), tete = hero.querySelector('.tete'), tire = hero.querySelector('.tire');
let prev = performance.now(), vis = true;
new IntersectionObserver(e => vis = e[0].isIntersecting).observe(hero);
R.setAnimationLoop(now => {
  const dt = Math.min(.05, (now - prev) / 1000); prev = now; if (!vis) return;
  const p = prog(hero), e = p < .62 ? Math.pow(p / .62, 1.6) : 1;
  plante.position.y = Y0 + e * 5.2 + (p > .62 ? Math.sin(now * .002) * .05 : 0);
  plante.rotation.z = Math.sin(now * .0011) * .015 + (p > .62 ? 0 : -e * .05);
  if (p > .6 && !lache) { lache = true; tCri = now; eclate(); } if (p < .5) lache = false;
  const k = clamp(1 - (now - tCri) / 900, 0, 1);
  cam.position.set(Math.sin(now * .09) * .12 * k, .6 + e * 1.8 + Math.cos(now * .11) * .12 * k, 16 - e * 1.5);
  cam.lookAt(0, -.9 + e * 2.6, 0);
  hero.classList.toggle('crie', k > 0);
  cri.style.opacity = p > .6 ? clamp((p - .6) / .08, 0, 1) * clamp((.96 - p) / .1, 0, 1) : 0;
  tete.style.opacity = 1 - clamp((p - .45) / .1, 0, 1); tire.style.opacity = 1 - clamp(p / .08, 0, 1);
  vert.intensity = 22 + Math.sin(now * .003) * 4;
  if (lache) { for (let i = 0; i < N; i++) { gvel[i * 3 + 1] -= 9.8 * dt; gpos[i * 3] += gvel[i * 3] * dt; gpos[i * 3 + 1] += gvel[i * 3 + 1] * dt; gpos[i * 3 + 2] += gvel[i * 3 + 2] * dt; if (gpos[i * 3 + 1] < -.05 && gvel[i * 3 + 1] < 0) { gpos[i * 3 + 1] = -.05; gvel[i * 3] *= .5; gvel[i * 3 + 1] = 0; gvel[i * 3 + 2] *= .5; } } pg.attributes.position.needsUpdate = true; }
  R.render(sc, cam);
});

/* ---------- III. trois cercles au défilement ---------- */
const cer = document.getElementById('md-cercles'), circ = [...cer.querySelectorAll('circle')], nbs = [...cer.querySelectorAll('.nb')], ouest = cer.querySelector('.ouest'), etapes = [...cer.querySelectorAll('.e')];
circ.forEach(c => { c.style.strokeDasharray = '1'; c.style.strokeDashoffset = '1'; });
/* ---------- V. le cri : chaque lettre tremble ---------- */
const bq = document.querySelector('#md-cri blockquote'); bq.innerHTML = bq.textContent.split(' ').map(m => '<span>' + m + '</span>').join(' ');
bq.querySelectorAll('span').forEach((s, i) => s.style.animationDelay = (-i * .037) + 's');
const criS = document.getElementById('md-cri');
new IntersectionObserver(e => criS.classList.toggle('vu', e[0].isIntersecting), { threshold: .45 }).observe(criS);
addEventListener('scroll', () => {
  if (getComputedStyle(cer.querySelector('.st')).position !== 'sticky') { circ.forEach(c => c.style.strokeDashoffset = 0); etapes.forEach(x => x.classList.add('on')); nbs.forEach(n => n.style.opacity = 1); ouest.style.opacity = 1; return; }
  const p = prog(cer);
  circ.forEach((c, i) => { const a = clamp((p - i * .11) / .1, 0, 1); c.style.strokeDashoffset = 1 - a; nbs[i].style.opacity = a > .95 ? 1 : 0; });
  ouest.style.opacity = p > .33 ? 1 : 0;
  etapes.forEach(x => x.classList.toggle('on', p >= +x.dataset.de && p < +x.dataset.a));
}, { passive: true });
dispatchEvent(new Event('scroll'));
/* ---------- VI. la bougie de l'Alraune ---------- */
const alr = document.getElementById('md-alraune');
alr.addEventListener('pointermove', e => { const r = alr.getBoundingClientRect(); alr.style.setProperty('--mx', (e.clientX - r.left) + 'px'); alr.style.setProperty('--my', (e.clientY - r.top) + 'px'); });
{ let t = 0; const tour = () => { if (!alr.matches(':hover')) { t += .006; const r = alr.getBoundingClientRect(); alr.style.setProperty('--mx', (r.width * (.5 + .32 * Math.sin(t))) + 'px'); alr.style.setProperty('--my', (r.height * (.42 + .12 * Math.sin(t * 1.7))) + 'px'); } requestAnimationFrame(tour); }; tour(); }
/* ---------- VII. flacons détourés ---------- */
for (const im of document.querySelectorAll('img[data-detour]')) {
  const go = () => { try { const Wd = Math.min(900, im.naturalWidth), Hd = Math.round(im.naturalHeight * Wd / im.naturalWidth); const cv = document.createElement('canvas'); cv.width = Wd; cv.height = Hd; const x = cv.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0, Wd, Hd); const d = x.getImageData(0, 0, Wd, Hd), p = d.data;
    let Rr = 0, G = 0, B = 0, n = 0; for (let u = 0; u < Wd; u += 3) for (const v of [0, 1, Hd - 2, Hd - 1]) { const i = v * Wd + u; Rr += p[i*4]; G += p[i*4+1]; B += p[i*4+2]; n++; } Rr /= n; G /= n; B /= n;
    const vu = new Uint8Array(Wd * Hd), pile = []; for (let u = 0; u < Wd; u++) pile.push(u, (Hd - 1) * Wd + u); for (let v = 0; v < Hd; v++) pile.push(v * Wd, v * Wd + Wd - 1);
    const tol = +im.dataset.detour * 3, pente = im.dataset.pente; while (pile.length) { const i = pile.pop(); if (vu[i]) continue; vu[i] = 1; const mx = Math.max(p[i*4], p[i*4+1], p[i*4+2]), sat = mx - Math.min(p[i*4], p[i*4+1], p[i*4+2]); const dd = Math.abs(p[i*4] - Rr) + Math.abs(p[i*4+1] - G) + Math.abs(p[i*4+2] - B); if (pente ? (sat > 26 || mx < 60) : dd > tol + 40) continue; p[i*4+3] = 0; const u = i % Wd, v = (i / Wd) | 0; if (u > 0) pile.push(i - 1); if (u < Wd - 1) pile.push(i + 1); if (v > 0) pile.push(i - Wd); if (v < Hd - 1) pile.push(i + Wd); }
    x.putImageData(d, 0, 0); cv.className = 'cut'; cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', im.alt); im.replaceWith(cv); } catch (e) {} };
  im.complete && im.naturalWidth ? go() : im.addEventListener('load', go);
}
