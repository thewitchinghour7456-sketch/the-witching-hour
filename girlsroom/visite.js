// the girls' room — visite à 360° (panoramas rendus)
import * as THREE from 'three';

// positions des points de vue dans la pièce (mètres) : x vers la cheminée, y vers la fenêtre, z hauteur
const VIEWS = {
  salon: { img: 'pano1.jpg', pos: [-0.35, 1.25, 1.5], look: 10 },
  fenetre: { img: 'pano2.jpg', pos: [0.6, 3.0, 1.5], look: 290 },
};
const LINKS = { salon: ['fenetre'], fenetre: ['salon'] };

export function mount(host, base) {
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
    cur = k; spots.innerHTML = '';
    for (const n of LINKS[k]) { const s = document.createElement('button'); s.className = 'gr-spot'; s.setAttribute('aria-label', 'aller ' + n);
      s._v = dirTo(k, n); s.onclick = (e) => { e.stopPropagation(); go(n); }; spots.appendChild(s); load(n); }
    busy = false;
  }

  // regarder autour : glisser (souris ou doigt), molette ou pincement pour zoomer
  let drag = null, pinch = null; const el = renderer.domElement;
  el.style.touchAction = 'none'; el.style.cursor = 'grab';
  const pts = new Map();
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
      s.style.opacity = vis ? 1 : 0; s.style.pointerEvents = vis ? 'auto' : 'none';
      s.style.transform = `translate(${(v.x+1)/2*host.clientWidth}px, ${(1-v.y)/2*host.clientHeight}px) translate(-50%,-50%) scaleY(.55)`; }
  });
  go('salon', true);
}
