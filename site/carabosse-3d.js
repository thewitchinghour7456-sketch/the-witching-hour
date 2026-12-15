/* La fée Carabosse : les deux scènes en 3D (module, utilise l'importmap du thème).
   1. le ruban : tout le film en vingt photogrammes, sur une vraie bande perforée qui se déroule dans le noir
   2. le petit théâtre : la feuille de théâtre de papier du XIXe découpée en vraies pièces de carton,
      posée sur une table, rampe de lumière, rideaux, et le film qui joue en toile de fond */
import * as THREE from 'three';

const W0 = document.querySelector('.cb-w');
if (W0) {
const IMG = W0.getAttribute('data-i') || window.CB_IMG || '../images/carabosse/';
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const ease = (t) => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const prog = (el) => { const r = el.getBoundingClientRect(); return clamp(-r.top / (r.height - innerHeight), 0, 1); };
const vis = (el) => { const r = el.getBoundingClientRect(); return r.bottom > -50 && r.top < innerHeight + 50; };
const tl = new THREE.TextureLoader(); tl.setCrossOrigin('anonymous');
const ld = (u, srgb, cb) => { const t = tl.load(u, cb); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const PH = 'https://dl.polyhaven.org/file/ph-assets/Textures/jpg/2k/';
const phx = (id, rx, ry) => { const m = [ld(PH + id + '/' + id + '_diff_2k.jpg', true), ld(PH + id + '/' + id + '_nor_gl_2k.jpg'), ld(PH + id + '/' + id + '_rough_2k.jpg')]; m.forEach(t => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); }); return m; };
const mobile = () => innerWidth < 860;
let mx = 0, my = 0;
addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true });
function mkR(host) {
  const R = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  R.setPixelRatio(Math.min(devicePixelRatio, 1.75)); R.outputColorSpace = THREE.SRGBColorSpace;
  R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.0;
  R.domElement.className = 'gl3'; host.prepend(R.domElement); return R;
}
/* de la poussière qui flotte dans la lumière */
function poussiere(n, box, size, col) {
  const g = new THREE.BufferGeometry(), p = new Float32Array(n * 3), s = new Float32Array(n);
  for (let i = 0; i < n; i++) { p[i * 3] = (Math.random() - .5) * box.x; p[i * 3 + 1] = (Math.random() - .5) * box.y; p[i * 3 + 2] = (Math.random() - .5) * box.z; s[i] = Math.random(); }
  g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('seed', new THREE.BufferAttribute(s, 1));
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { t: { value: 0 }, c: { value: new THREE.Color(col) }, sz: { value: size * Math.min(devicePixelRatio, 1.75) } },
    vertexShader: 'attribute float seed;uniform float t,sz;varying float a;void main(){vec3 q=position;q.y+=sin(t*.25+seed*40.)*.35;q.x+=cos(t*.17+seed*23.)*.3;vec4 mv=modelViewMatrix*vec4(q,1.);gl_Position=projectionMatrix*mv;gl_PointSize=sz*(.4+seed)/-mv.z;a=.25+.75*abs(sin(t*.6+seed*9.));}',
    fragmentShader: 'uniform vec3 c;varying float a;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(c,a*smoothstep(.5,0.,d)*.55);}' });
  return new THREE.Points(g, m);
}

/* ================= 1. le ruban ================= */
const rub = document.getElementById('cb-ruban');
if (rub) {
  const st = rub.querySelector('.st'), R = mkR(st);
  const sc = new THREE.Scene(); sc.background = new THREE.Color(0x060506); sc.fog = new THREE.Fog(0x060506, 6, 22);
  const cam = new THREE.PerspectiveCamera(38, 1, .05, 60);
  // une courbe qui serpente dans le noir, la bande suit la courbe et se tord doucement
  const pts = []; for (let i = 0; i <= 14; i++) { const t = i / 14; pts.push(new THREE.Vector3(Math.sin(t * 5.2) * 2.2, Math.cos(t * 3.1) * .9 - t * .6, -t * 44)); }
  const cur = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
  const L = cur.getLength(), FW = 2.08, cell = FW * 288 / 300; // largeur de la bande, longueur d'une image
  const nFr = 20, len = nFr * cell, segs = 640;
  const tex = [ld(IMG + 'ribA.webp', true), ld(IMG + 'ribB.webp', true)];
  const s0 = (L - len) / 2;
  // en chaque point : P, la tangente T, la largeur w (le haut des images), et la face n
  function F(u) {
    const P = cur.getPointAt(u), T = cur.getTangentAt(u);
    const tw = Math.sin(u * 7.0) * .75 + u * 1.4; // la torsion
    const up = new THREE.Vector3(0, 1, 0).sub(T.clone().multiplyScalar(T.y)).normalize();
    const side = new THREE.Vector3().crossVectors(T, up).normalize();
    const w = up.clone().multiplyScalar(Math.cos(tw)).add(side.clone().multiplyScalar(Math.sin(tw)));
    return { P, T, w, n: new THREE.Vector3().crossVectors(T, w).normalize() };
  }
  function bande(half) {
    const pos = [], uv = [], idx = [], n = segs / 2;
    for (let i = 0; i <= n; i++) {
      const s = s0 + (half * n + i) / segs * len, u = s / L;
      const { P, w: nrm } = F(u);
      const a = P.clone().addScaledVector(nrm, FW / 2), b = P.clone().addScaledVector(nrm, -FW / 2);
      pos.push(a.x, a.y, a.z, b.x, b.y, b.z); const tu = i / n; uv.push(tu, 1, tu, 0);
      if (i < n) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    const m = new THREE.MeshStandardMaterial({ map: tex[half], emissiveMap: tex[half], emissive: 0xffffff, emissiveIntensity: .32, alphaTest: .5, side: THREE.DoubleSide, roughness: .28, metalness: 0 });
    return new THREE.Mesh(g, m);
  }
  sc.add(bande(0), bande(1));
  sc.add(new THREE.AmbientLight(0xffffff, .25));
  const lamp = new THREE.PointLight(0xffd7a0, 22, 14, 1.6); sc.add(lamp);
  const rim = new THREE.DirectionalLight(0x8fd8ff, .8); rim.position.set(-3, 4, 2); sc.add(rim);
  const pd = poussiere(500, new THREE.Vector3(8, 5, 46), 26, 0xffe2b0); pd.position.z = -22; sc.add(pd);
  function size() { const w = st.clientWidth, h = st.clientHeight; R.setSize(w, h, false); cam.aspect = w / h; cam.fov = mobile() ? 58 : 38; cam.updateProjectionMatrix(); }
  addEventListener('resize', size); size();
  const lab = rub.querySelector('.compte');
  rub.__draw = (now) => {
    const p = prog(rub), u = clamp((s0 + cell * .5 + ease(p) * (len - cell)) / L, 0, .999);
    const f = F(u), d = mobile() ? 6.8 : 5.4;
    cam.position.copy(f.P).addScaledVector(f.n, d).addScaledVector(f.T, -1.9 + mx * .5).addScaledVector(f.w, .62 - my * .4);
    cam.up.copy(f.w); cam.lookAt(f.P.clone().addScaledVector(f.T, .2).addScaledVector(f.w, .72));
    lamp.position.copy(f.P).addScaledVector(f.n, 2.2).addScaledVector(f.w, 1.2);
    pd.material.uniforms.t.value = now / 1000;
    if (lab) lab.textContent = String(Math.min(20, 1 + Math.floor(p * 20))).padStart(2, '0');
    R.render(sc, cam);
  };
}

/* ================= 2. le petit théâtre ================= */
const th = document.getElementById('cb-th');
if (th) {
  const st = th.querySelector('.st'), R = mkR(st);
  R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; R.toneMappingExposure = 1.08;
  th.classList.add('gl');
  const sc = new THREE.Scene(); sc.background = new THREE.Color(0x070506); sc.fog = new THREE.Fog(0x070506, 38, 80);
  const cam = new THREE.PerspectiveCamera(30, 1, .1, 100);
  const H = 10 / 1.174, X = u => (u / 100 - .5) * 10, Y = v => (.5 - v / 100) * H;
  // la feuille imprimée (domaine public) : on la découpe comme on découpait ces théâtres à la maison
  const feuille = ld('https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Papiertheater.jpg/1920px-Papiertheater.jpg', true);
  const papier = new THREE.MeshStandardMaterial({ map: feuille, roughness: .82, metalness: 0 });
  const tranche = new THREE.MeshStandardMaterial({ color: 0xe8dcc0, roughness: .95 });
  function piece(shape, z, d) {
    const g = new THREE.ExtrudeGeometry(shape, { depth: d || .05, bevelEnabled: false, curveSegments: 48 });
    const pa = g.attributes.position, uv = g.attributes.uv;
    for (let i = 0; i < pa.count; i++) { const x = pa.getX(i), y = pa.getY(i); uv.setXY(i, .02 + .70 * (x / 10 + .5), 1 - (.045 + .925 * (.5 - y / H))); }
    uv.needsUpdate = true;
    const m = new THREE.Mesh(g, [papier, tranche]); m.position.z = z; m.castShadow = true; m.receiveShadow = true; sc.add(m); return m;
  }
  const rect = (u0, v0, u1, v1) => { const s = new THREE.Shape(); s.moveTo(X(u0), Y(v1)); s.lineTo(X(u1), Y(v1)); s.lineTo(X(u1), Y(v0)); s.lineTo(X(u0), Y(v0)); s.closePath(); return s; };
  const haut = new THREE.Shape();
  haut.moveTo(X(.7), Y(29.2)); haut.lineTo(X(98.9), Y(29.2)); haut.lineTo(X(98.9), Y(13.7)); haut.lineTo(X(78.4), Y(13.7));
  haut.absellipse(X(46.1), Y(13.7), 3.23, .137 * H, 0, Math.PI, false); haut.lineTo(X(.7), Y(13.7)); haut.closePath();
  const P = new THREE.Group(); sc.add(P);
  [piece(haut, .26), piece(rect(3.4, 28.9, 24, 78.7), .1), piece(rect(75.6, 28.9, 96.3, 78.7), .1), piece(rect(1.1, 78.4, 97.9, 99.6), .38)].forEach(m => P.add(m));
  // la boîte de scène derrière l'ouverture
  const xo0 = X(23.4), xo1 = X(76.2), yTop = Y(28.4), yFl = Y(79);
  const [fd, fn, fr] = phx('old_planks_02', 2, 2);
  const plancher = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 5.4), new THREE.MeshStandardMaterial({ map: fd, normalMap: fn, roughnessMap: fr, color: 0x9a8a78 }));
  plancher.rotation.x = -Math.PI / 2; plancher.position.set(0, yFl + .01, -2.6); plancher.receiveShadow = true; P.add(plancher);
  const noir = new THREE.MeshStandardMaterial({ color: 0x0b0809, roughness: 1 });
  [[-3.6, 0], [3.6, 0]].forEach(([x]) => { const w = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 6), noir); w.rotation.y = x < 0 ? Math.PI / 2 : -Math.PI / 2; w.position.set(x, yFl + 3, -2.6); P.add(w); });
  const ciel = new THREE.Mesh(new THREE.PlaneGeometry(7.4, 1.2), noir); ciel.rotation.x = Math.PI / 2; ciel.position.set(0, yTop + .6, -2.6); P.add(ciel);
  // la toile de fond : le film lui-même
  const vid = th.querySelector('.fond video');
  // on recopie chaque image du film dans un canvas : plus sûr que la texture vidéo directe sur tous les navigateurs
  const vc = document.createElement('canvas'); vc.width = 720; vc.height = 540; const vx = vc.getContext('2d');
  const vt = new THREE.CanvasTexture(vc); vt.colorSpace = THREE.SRGBColorSpace;
  const fondM = new THREE.MeshBasicMaterial({ map: vt, toneMapped: false, fog: false, color: 0xe2dacf });
  const fond = new THREE.Mesh(new THREE.PlaneGeometry(7.0, 5.25), fondM); fond.position.set(0, yFl + 2.45, -5.1); P.add(fond);
  // les rideaux : le velours peint par Rigaud (Louvre), en pendrillons fixes et en rideau qui se ferme
  const dr = ld(IMG + '../fuseli/drape.jpg', true), drr = ld(IMG + '../fuseli/drape_r.jpg', true);
  const velours = (t) => new THREE.MeshStandardMaterial({ map: t, roughness: .7, side: THREE.DoubleSide });
  function plisse(w, h) { const g = new THREE.PlaneGeometry(w, h, 40, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { p.setZ(i, Math.sin(p.getX(i) / w * Math.PI * 9) * .06); } g.computeVertexNormals(); return g; }
  const pendG = new THREE.Mesh(plisse(1.2, 5.6), velours(dr)), pendD = new THREE.Mesh(plisse(1.2, 5.6), velours(drr));
  pendG.position.set(xo0 + .35, yFl + 2.75, -.55); pendD.position.set(xo1 - .35, yFl + 2.75, -.55); pendG.castShadow = pendD.castShadow = true; P.add(pendG, pendD);
  const lambr = new THREE.Mesh(plisse(6.4, .9), velours(dr)); lambr.position.set(0, yTop - .2, -.45); P.add(lambr);
  const rg = new THREE.Mesh(plisse(2.9, 4.9), velours(dr)), rd = new THREE.Mesh(plisse(2.9, 4.9), velours(drr));
  rg.position.set(-1.45, yFl + 2.45, -.9); rd.position.set(1.45, yFl + 2.45, -.9); rg.castShadow = rd.castShadow = true; P.add(rg, rd);
  // la table où le théâtre est posé
  const [td, tn, tr] = phx('wood_table_001', 3, 2);
  const table = new THREE.Mesh(new THREE.PlaneGeometry(40, 22), new THREE.MeshStandardMaterial({ map: td, normalMap: tn, roughnessMap: tr, color: 0x6e5a48 }));
  table.rotation.x = -Math.PI / 2; table.position.set(0, Y(99.6) - .002, -4); table.receiveShadow = true; sc.add(table);
  // la lumière : une rampe chaude en bas, une douche au-dessus, un peu de lune derrière
  sc.add(new THREE.AmbientLight(0xfff4e8, .22));
  const rampe = new THREE.SpotLight(0xffc27a, 160, 26, .66, .55, 1.5); rampe.position.set(0, Y(99.6) + .25, 4.2); rampe.target.position.set(0, yFl + 1.6, -2.5); rampe.castShadow = true; rampe.shadow.mapSize.set(1024, 1024); rampe.shadow.bias = -.0004; sc.add(rampe, rampe.target);
  const douche = new THREE.SpotLight(0xfff0d8, 260, 34, .42, .7, 1.4); douche.position.set(1.5, 9.5, 6); douche.target.position.set(0, 0, 0); douche.castShadow = true; douche.shadow.mapSize.set(1024, 1024); sc.add(douche, douche.target);
  const lune = new THREE.DirectionalLight(0x8ab8ff, .55); lune.position.set(-6, 5, -6); sc.add(lune);
  const scene = new THREE.PointLight(0xffd9a8, 10, 7, 1.4); scene.position.set(0, yFl + 2.2, -1.6); P.add(scene);
  // le cône de la douche, visible dans la poussière
  const cone = new THREE.Mesh(new THREE.ConeGeometry(3.6, 11, 48, 1, true), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    vertexShader: 'varying vec2 vu;void main(){vu=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'varying vec2 vu;void main(){float e=smoothstep(0.,.35,1.-abs(vu.x-.5)*2.);gl_FragColor=vec4(1.,.93,.8,(1.-vu.y)*.05*e+vu.y*.015);}' }));
  cone.position.set(1.05, 4.2, 3.5); cone.lookAt(douche.position.clone().multiplyScalar(2).sub(douche.target.position)); cone.rotateX(Math.PI / 2); sc.add(cone);
  const pd = poussiere(420, new THREE.Vector3(9, 9, 7), 34, 0xffe7c2); pd.position.set(.5, 2, 2); sc.add(pd);

  function size() { const w = st.clientWidth, h = st.clientHeight; R.setSize(w, h, false); cam.aspect = w / h;
    if (mobile()) { cam.fov = 40; cam.clearViewOffset(); cam.setViewOffset(w, h, 0, h * .24, w, h); } else { cam.fov = 30; cam.setViewOffset(w, h, -w * .17, 0, w, h); }
    cam.updateProjectionMatrix(); }
  addEventListener('resize', size); size();
  th.__draw = (now) => {
    const p = prog(th), t = now / 1000;
    // on arrive de côté, en hauteur, puis on se met face à la scène, on s'approche un peu à chaque tableau, et on recule à la fin
    const a = ease(clamp(p / .09, 0, 1)), b = ease(clamp((p - .93) / .07, 0, 1));
    const far = mobile() ? 44 : 22.5, near = mobile() ? 36 : 17.4;
    const z = THREE.MathUtils.lerp(far + 6, THREE.MathUtils.lerp(far, near, clamp((p - .09) / .84, 0, 1)), a) + b * 5;
    const x = THREE.MathUtils.lerp(-11, 0, a) + mx * 1.6 + Math.sin(t * .2) * .15;
    const y = THREE.MathUtils.lerp(6, .8, a) - my * .9 + b * 1.5;
    cam.position.set(x, y, z); cam.lookAt(0, -.2 + (1 - a) * .5 + clamp((p - .09) / .84, 0, 1) * .25, -1);
    // le rideau suit l'état du petit théâtre en HTML (fermé pendant qu'on change de tableau)
    const ferme = th.querySelector('.fond').classList.contains('ferme');
    const k = rg.userData.k = THREE.MathUtils.lerp(rg.userData.k ?? 1, ferme ? 0 : 1, .16);
    rg.position.x = -1.45 - k * 2.4; rd.position.x = 1.45 + k * 2.4; rg.scale.x = rd.scale.x = 1 - k * .45;
    rg.rotation.z = Math.sin(t * 1.3) * .006; rd.rotation.z = -Math.sin(t * 1.1) * .006;
    const fl = .92 + Math.sin(t * 13) * .03 + Math.sin(t * 7.3) * .04;
    rampe.intensity = 160 * fl; scene.intensity = 10 * fl;
    if (vid.readyState >= 2) { vx.drawImage(vid, 0, 0, 720, 540); vt.needsUpdate = true; }
    pd.material.uniforms.t.value = t;
    R.render(sc, cam);
  };
}

function boucle(now) {
  if (rub && vis(rub)) rub.__draw(now);
  if (th && vis(th)) th.__draw(now);
  requestAnimationFrame(boucle);
}
requestAnimationFrame(boucle);
}
