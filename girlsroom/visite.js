// the girls' room — visite à 360° (panoramas rendus)
import * as THREE from 'three';

// positions des points de vue dans la pièce (mètres) : x vers la cheminée, y vers la fenêtre, z hauteur
const VIEWS = {
  salon: { img: 'pano1.jpg', pos: [-0.35, 1.25, 1.5], look: 10 },
  fenetre: { img: 'pano2.jpg', pos: [0.6, 3.0, 1.5], look: 290 },
  entree: { img: 'pano3.jpg', pos: [1.0, 0.55, 1.5], look: 0 },
  canape: { img: 'pano4.jpg', pos: [-1.05, 3.3, 1.5], look: 110 },
};
const LINKS = { salon: ['fenetre', 'entree', 'canape'], fenetre: ['salon', 'canape'], entree: ['salon'], canape: ['salon', 'fenetre'] };
// les tableaux accrochés dans la pièce (domaine public)
const ART = [
  { pos: [-2.2, 1.05, 1.75], who: 'Berthe Morisot', what: 'The Cradle', when: '1872', where: "Musée d'Orsay, Paris" },
  { pos: [-2.2, 2.0, 1.85], who: 'Rachel Ruysch', what: 'Flowers in a Vase', when: 'c. 1685', where: 'National Gallery, London' },
  { pos: [-2.2, 1.55, 1.25], who: 'Adélaïde Labille-Guiard', what: 'Self-Portrait with Two Pupils', when: '1785', where: 'The Metropolitan Museum of Art, New York' },
  { pos: [0.78, 4.2, 1.9], who: 'Clara Peeters', what: 'Still Life with Cheeses, Almonds and Pretzels', when: 'c. 1615', where: 'Mauritshuis, The Hague' },
  { pos: [1.6, 4.2, 1.7], who: 'Mary Cassatt', what: 'Little Girl in a Blue Armchair', when: '1878', where: 'National Gallery of Art, Washington' },
  { pos: [2.15, 2.3, 1.85], who: 'Élisabeth Vigée Le Brun', what: 'Self-Portrait in a Straw Hat', when: 'after 1782', where: 'National Gallery, London' },
  { pos: [-0.8, 0.0, 1.6], who: 'Artemisia Gentileschi', what: 'Self-Portrait as the Allegory of Painting', when: 'c. 1638–39', where: 'Royal Collection, Windsor' },
];
const CSS = `#tour canvas{display:block}
.gr-spots{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.gr-spot{position:absolute;left:0;top:0;width:64px;height:64px;border-radius:50%;border:2px solid rgba(255,248,244,.9);background:rgba(255,240,236,.18);cursor:pointer;transition:opacity .3s,background .2s;animation:grp 2.4s infinite;padding:0}
.gr-spot:hover{background:rgba(255,240,236,.45)}
@keyframes grp{0%{box-shadow:0 0 0 0 rgba(255,240,236,.45)}80%,100%{box-shadow:0 0 0 18px rgba(255,240,236,0)}}
.gr-art{position:absolute;left:0;top:0;width:15px;height:15px;border-radius:50%;background:rgba(255,248,244,.85);border:0;padding:0;cursor:pointer;box-shadow:0 0 0 5px rgba(255,248,244,.22);transition:opacity .3s}
.gr-art:hover{box-shadow:0 0 0 8px rgba(255,248,244,.3)}
.gr-cap{position:absolute;left:0;top:0;width:min(250px,60vw);pointer-events:none;color:#fff8f4;font:400 16px/1.3 "EB Garamond",Georgia,serif;text-shadow:0 1px 10px rgba(40,10,20,.7),0 0 2px rgba(40,10,20,.6);opacity:0;transition:opacity .35s}
.gr-cap.on{opacity:1}.gr-cap b{display:block;font-weight:400;font-size:19px}.gr-cap span{display:block;opacity:.85}`;

export function mount(host, base) {
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  host.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 100);

  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false,
    uniforms: { a: { value: null }, b: { value: null }, mixv: { value: 0 } },
    vertexShader: 'varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `uniform sampler2D a; uniform sampler2D b; uniform float mixv; varying vec3 d;
      vec2 eq(vec3 v){ v = normalize(v); float dx = v.x, dy = -v.z, dz = v.y;
        return vec2(.5 + atan(dx, dy)/6.2831853, .5 + asin(clamp(dz,-1.,1.))/3.1415927); }
      void main(){ vec2 uv = eq(d); vec4 ca = texture2D(a, uv); vec4 cb = texture2D(b, uv);
        gl_FragColor = mix(ca, cb, mixv);
#include <colorspace_fragment>
      }`,
  });
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(10, 96, 48), mat));

  const tl = new THREE.TextureLoader(); tl.setCrossOrigin('anonymous');
  const cache = {};
  const load = (k) => cache[k] || (cache[k] = new Promise(r => tl.load(base + VIEWS[k].img, t => {
    t.colorSpace = THREE.SRGBColorSpace; t.minFilter = THREE.LinearFilter; t.generateMipmaps = false;
    t.anisotropy = renderer.capabilities.getMaxAnisotropy(); r(t);
  })));

  // points de passage : un petit rond doux posé au sol
  const spots = document.createElement('div'); spots.className = 'gr-spots'; host.appendChild(spots);
  let cur = null, lon = 0, lat = -6, busy = false; const F0 = () => host.clientWidth < host.clientHeight ? 100 : 75; let fov = F0();
  const dirTo = (from, to) => { const p = VIEWS[from].pos, q = VIEWS[to].pos;
    return new THREE.Vector3(q[0]-p[0], 0.05 - p[2], -(q[1]-p[1])).normalize().multiplyScalar(5); };
  const dirArt = (from, q) => { const p = VIEWS[from].pos; return new THREE.Vector3(q[0]-p[0], q[2]-p[2], -(q[1]-p[1])).normalize().multiplyScalar(5); };
  let openCap = null;

  async function go(k, first) {
    if (busy || k === cur) return; busy = true;
    const t = await load(k);
    if (first) { mat.uniforms.a.value = t; mat.uniforms.b.value = t; lon = VIEWS[k].look; }
    else {
      mat.uniforms.b.value = t; const t0 = performance.now(); spots.innerHTML = '';
      await new Promise(r => { const step = () => { const f = Math.min(1, (performance.now()-t0)/900);
        mat.uniforms.mixv.value = f*f*(3-2*f); fov = F0() - 8*Math.sin(f*Math.PI); f < 1 ? requestAnimationFrame(step) : r(); }; step(); });
      mat.uniforms.a.value = t; mat.uniforms.mixv.value = 0;
    }
    cur = k; spots.innerHTML = ''; openCap = null;
    for (const n of LINKS[k]) { const s = document.createElement('button'); s.className = 'gr-spot'; s.setAttribute('aria-label', 'aller ' + n);
      s._v = dirTo(k, n); s.onclick = (e) => { e.stopPropagation(); go(n); }; spots.appendChild(s); load(n); }
    for (const a of ART) {
      const d = document.createElement('button'); d.className = 'gr-art'; d.setAttribute('aria-label', a.who + ', ' + a.what);
      const c = document.createElement('div'); c.className = 'gr-cap';
      c.innerHTML = '<b></b><span></span><span></span>'; c.children[0].textContent = a.who; c.children[1].textContent = a.what + ', ' + a.when; c.children[2].textContent = a.where;
      d._v = dirArt(k, a.pos); c._v = d._v; c._art = true; d._flat = true;
      d.onclick = (e) => { e.stopPropagation(); if (openCap && openCap !== c) openCap.classList.remove('on'); c.classList.toggle('on'); openCap = c.classList.contains('on') ? c : null; };
      spots.appendChild(d); spots.appendChild(c);
    }
    busy = false;
  }

  // regarder autour : glisser (souris ou doigt), molette ou pincement pour zoomer
  let drag = null, pinch = null; const el = renderer.domElement;
  el.style.touchAction = 'none'; el.style.cursor = 'grab';
  const pts = new Map();
  el.addEventListener('click', () => { if (openCap) { openCap.classList.remove('on'); openCap = null; } });
  el.addEventListener('pointerdown', e => { pts.set(e.pointerId, e); el.setPointerCapture(e.pointerId); el.style.cursor = 'grabbing';
    drag = { x: e.clientX, y: e.clientY, lon, lat }; });
  el.addEventListener('pointermove', e => { if (!pts.has(e.pointerId)) return; pts.set(e.pointerId, e);
    if (pts.size === 2) { const [p1, p2] = [...pts.values()]; const dd = Math.hypot(p1.clientX-p2.clientX, p1.clientY-p2.clientY);
      if (pinch) fov = THREE.MathUtils.clamp(pinch.f * pinch.d / dd, 35, 110); else pinch = { d: dd, f: fov }; return; }
    if (drag) { const k = fov / el.clientHeight; lon = drag.lon - (e.clientX - drag.x) * k; lat = THREE.MathUtils.clamp(drag.lat + (e.clientY - drag.y) * k, -80, 80); } });
  const up = e => { pts.delete(e.pointerId); if (pts.size < 2) pinch = null; if (!pts.size) { drag = null; el.style.cursor = 'grab'; } };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  el.addEventListener('wheel', e => { e.preventDefault(); fov = THREE.MathUtils.clamp(fov + e.deltaY * 0.03, 35, 110); }, { passive: false });

  const resize = () => { const w = host.clientWidth, h = host.clientHeight; renderer.setSize(w, h); camera.aspect = w / h;
    if (w < h) camera.aspect = w / h; };
  addEventListener('resize', resize); resize();
  let idle = 0;
  const v = new THREE.Vector3();
  renderer.setAnimationLoop((t) => {
    if (!drag && !busy) { idle += 1; if (idle > 240) lon += 0.012; } else idle = 0;
    camera.fov = fov; camera.updateProjectionMatrix();
    const phi = THREE.MathUtils.degToRad(90 - lat), th = THREE.MathUtils.degToRad(lon);
    camera.lookAt(Math.sin(phi) * Math.sin(th), Math.cos(phi), -Math.sin(phi) * Math.cos(th));
    renderer.render(scene, camera);
    for (const s of spots.children) { v.copy(s._v).project(camera);
      const vis = v.z < 1 && Math.abs(v.x) < 1.1 && Math.abs(v.y) < 1.1;
      if (!s._art) { s.style.opacity = vis ? 1 : 0; s.style.pointerEvents = vis ? 'auto' : 'none'; }
      const X = (v.x+1)/2*host.clientWidth, Y = (1-v.y)/2*host.clientHeight;
      if (s._art) { const cw = s.offsetWidth || 250; const cx = X + 18 + cw > host.clientWidth - 8 ? X - 18 - cw : X + 18; s.style.textAlign = cx < X ? 'right' : 'left'; s.style.transform = `translate(${Math.max(8, cx)}px, ${Y - 10}px)`; if (!vis) s.classList.remove('on'); continue; }
      s.style.transform = `translate(${X}px, ${Y}px) translate(-50%,-50%)` + (s._flat ? '' : ' scaleY(.55)'); }
  });
  go('salon', true);
}
