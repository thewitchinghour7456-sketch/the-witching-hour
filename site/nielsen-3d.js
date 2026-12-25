/* the man who drew the sabbath : les deux scènes 3D (module, importmap du thème).
   1. Ouverture : on avance dans la nuit d'East of the Sun, ses planches de 1914 suspendues dans le ciel, la neige tombe,
      et on finit face à la fille et l'ours blanc sous la grande lune bleue.
   2. Le mont Chauve : la vraie ligne de montagnes d'une planche de 1914, et les esprits qui montent du village jusqu'au sommet. */
import * as THREE from 'three';

const K = window.KN;
if (K && K.stage) {
  const IMG = K.base + 'images/nielsen/';
  const mobile = matchMedia('(max-width:760px)').matches;
  const R = new THREE.WebGLRenderer({ antialias: !mobile, alpha: true });
  R.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.25 : 1.75));
  R.outputColorSpace = THREE.SRGBColorSpace;
  R.setClearColor(0x000000, 0);
  K.stage.appendChild(R.domElement);
  const TL = new THREE.TextureLoader();
  const tex = (n, cb) => TL.load(IMG + n, t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; cb && cb(t); });

  // points ronds et doux
  const dot = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
    const r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.35, 'rgba(255,255,255,.55)'); r.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = r; g.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c); return t;
  })();

  /* ---------- 1. ouverture ---------- */
  const A = new THREE.Scene();
  const camA = new THREE.PerspectiveCamera(mobile ? 62 : 48, 1, .1, 200);
  // étoiles
  {
    const n = 2600, g = new THREE.BufferGeometry(), p = new Float32Array(n * 3), s = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const r = 40 + Math.random() * 60, th = Math.random() * Math.PI * 2, ph = Math.acos(Math.random() * 1.6 - .6);
      p[i * 3] = r * Math.sin(ph) * Math.cos(th); p[i * 3 + 1] = r * Math.cos(ph) * .8 + 6; p[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th) - 30;
    }
    g.setAttribute('position', new THREE.BufferAttribute(p, 3));
    A.add(new THREE.Points(g, new THREE.PointsMaterial({ map: dot, size: .55, transparent: true, depthWrite: false, color: 0xdfe6ff, opacity: .9, blending: THREE.AdditiveBlending })));
  }
  // les planches suspendues : [image, x, y, z, rotY, hauteur]
  const PL = [
    ['bear.jpg', -4.4, 1.0, -10, .28, 3.2], ['wind.jpg', 4.6, 1.2, -13, -.3, 3.6], ['princesses.jpg', -4.6, -.2, -16.5, .34, 3.6],
    ['flight.jpg', 4.4, .2, -19, -.26, 3.4], ['moonlady.jpg', -4.2, .6, -24, .3, 3.6], ['pinkwind.jpg', 4.6, -.1, -28, -.32, 3.5]
  ];
  const plates = [];
  PL.forEach(([n, x, y, z, ry, h]) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, side: THREE.DoubleSide }));
    m.position.set(x, y + 1.3, z); m.rotation.y = ry; m.userData = { y: y + 1.3, ph: Math.random() * 6 };
    tex(n, t => { m.material.map = t; m.scale.set(h * t.image.width / t.image.height, h, 1); m.material.needsUpdate = true; m.userData.ok = 1; });
    A.add(m); plates.push(m);
    // les personnages détourés sortent de la planche
    const cn = { 'wind.jpg': 'cut_wind.png', 'pinkwind.jpg': 'cut_pinkwind.png', 'moonlady.jpg': 'cut_moonlady.png', 'princesses.jpg': 'cut_princesses.png' }[n];
    if (cn) {
      const c = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }));
      c.rotation.y = ry; m.userData.cut = c; A.add(c);
      tex(cn, t => { c.material.map = t; c.scale.set(h * t.image.width / t.image.height, h, 1); c.material.needsUpdate = true; });
    }
  });
  // la planche finale, face caméra
  const fin = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0 }));
  fin.position.set(0, .15, -38);
  tex('blue.jpg', t => { fin.material.map = t; const h = 7.4; fin.scale.set(h * t.image.width / t.image.height, h, 1); fin.material.needsUpdate = true; fin.userData.ok = 1; });
  A.add(fin);
  // neige
  const SN = mobile ? 700 : 1600;
  const sg = new THREE.BufferGeometry(), sp = new Float32Array(SN * 3), sv = new Float32Array(SN);
  for (let i = 0; i < SN; i++) { sp[i * 3] = (Math.random() - .5) * 26; sp[i * 3 + 1] = Math.random() * 14 - 5; sp[i * 3 + 2] = -Math.random() * 46 + 6; sv[i] = .25 + Math.random() * .6; }
  sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
  const snow = new THREE.Points(sg, new THREE.PointsMaterial({ map: dot, size: .09, transparent: true, depthWrite: false, color: 0xffffff, opacity: .85 }));
  A.add(snow);

  /* ---------- 2. le mont Chauve ---------- */
  const B = new THREE.Scene();
  const camB = new THREE.OrthographicCamera(-1, 1, 1, -1, -10, 10);
  // étoiles froides
  {
    const n = 900, g = new THREE.BufferGeometry(), p = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { p[i * 3] = (Math.random() - .5) * 4; p[i * 3 + 1] = Math.random() * 2 - .6; p[i * 3 + 2] = -2; }
    g.setAttribute('position', new THREE.BufferAttribute(p, 3));
    B.add(new THREE.Points(g, new THREE.PointsMaterial({ map: dot, size: 2.4, sizeAttenuation: false, transparent: true, color: 0x9fb0d8, opacity: .6, depthWrite: false })));
  }
  // lueur pâle derrière le sommet
  const halo = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: dot, transparent: true, opacity: 0, color: 0x8fa3d6, depthWrite: false, blending: THREE.AdditiveBlending }));
  halo.position.z = -1.5; B.add(halo);
  // la montagne (planche de 1914, détourée)
  const mount = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false }));
  const base = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: 0x050507 }));
  mount.position.z = 0; base.position.z = 0; B.add(mount); B.add(base);
  let mountAR = 1570 / 402;
  tex('mountain.png', t => { mount.material.map = t; mount.material.needsUpdate = true; mountAR = t.image.width / t.image.height; layoutB(); });
  // sommet principal de la planche : à 36 % de la largeur, à 9 % sous le haut de l'image
  const PEAK = { u: .355, v: .09 };
  // esprits : chacun laisse une traînée de points qui s'éteignent
  const GN = mobile ? 240 : 480, TR = 16;
  const gg = new THREE.BufferGeometry(), gp = new Float32Array(GN * TR * 3), gc = new Float32Array(GN * TR * 3), gd = [];
  for (let i = 0; i < GN; i++) gd.push({ x0: (Math.random() - .5) * 2.4, t0: Math.random(), sp: .035 + Math.random() * .05, sw: .03 + Math.random() * .07, ph: Math.random() * 6.28, r: .05 + Math.random() * .22, lum: .5 + Math.random() * .5 });
  gg.setAttribute('position', new THREE.BufferAttribute(gp, 3));
  gg.setAttribute('color', new THREE.BufferAttribute(gc, 3));
  const gm = new THREE.PointsMaterial({ map: dot, size: mobile ? 7 : 10, sizeAttenuation: false, transparent: true, depthWrite: false, vertexColors: true, opacity: 0, blending: THREE.AdditiveBlending });
  const ghosts = new THREE.Points(gg, gm); ghosts.position.z = .5; ghosts.frustumCulled = false; B.add(ghosts);
  const ghostAt = (g, k, tt, o) => {
    const sx = g.x0 * (W / Hh) * .95, sy = -1.15;
    const ex = 1 - Math.pow(1 - k, 2.2);
    const ang = g.ph + k * 9 + tt * .6, rad = g.r * (.35 + .65 * (1 - Math.abs(k - .5) * 2)) * (k > .82 ? 1.6 : 1);
    o[0] = sx + (peak.x - sx) * ex + Math.cos(ang) * rad + Math.sin(tt * 1.1 + g.ph) * g.sw * (1 - k);
    o[1] = sy + (peak.y + .28 - sy) * k + Math.sin(ang) * rad * .35;
  };
  let W = 1, Hh = 1, mw = 1, mh = 1, my = 0, peak = { x: 0, y: 0 };
  function layoutB() {
    const a = W / Hh; camB.left = -a; camB.right = a; camB.top = 1; camB.bottom = -1; camB.updateProjectionMatrix();
    mw = 2 * a * 1.02; mh = mw / mountAR;
    my = -1 + mh * .5 + .02;
    if (mh > 1.1) { mh = 1.1; mw = mh * mountAR; }
    mount.scale.set(mw, mh, 1); mount.position.set(0, my, 0);
    base.scale.set(mw, 1, 1); base.position.set(0, my - mh / 2 - .5 + .002, 0);
    peak = { x: -mw / 2 + PEAK.u * mw, y: my + mh / 2 - PEAK.v * mh };
    halo.scale.set(2.6, 2.6, 1); halo.position.set(peak.x, peak.y + .1, -1.5);
  }

  function size() {
    W = innerWidth; Hh = innerHeight; R.setSize(W, Hh, false);
    camA.aspect = W / Hh; camA.updateProjectionMatrix(); layoutB();
  }
  addEventListener('resize', size); size();

  const clk = new THREE.Clock(); let t = 0;
  function loop() {
    requestAnimationFrame(loop);
    const dt = Math.min(clk.getDelta(), .05); t += dt;
    if (!K.mode) return;
    if (K.mode === 'hero') {
      const p = K.hp, e = p * p * (3 - 2 * p);
      camA.position.set(Math.sin(t * .15) * .25, .3 + Math.sin(t * .2) * .08, 6 - e * 37);
      camA.lookAt(0, .2, camA.position.z - 10);
      plates.forEach((m, i) => {
        if (!m.userData.ok) return;
        const d = camA.position.z - m.position.z;
        m.material.opacity = Math.min(1, Math.max(0, (34 - d) / 10)) * Math.min(1, Math.max(0, (d - .5) / 2.5));
        m.position.y = m.userData.y + Math.sin(t * .4 + m.userData.ph) * .08;
        m.rotation.z = Math.sin(t * .3 + m.userData.ph) * .015;
        const c = m.userData.cut;
        if (c && c.material.map) {
          const pop = .55 + Math.sin(t * .5 + m.userData.ph) * .08;
          c.position.set(m.position.x + Math.sin(m.rotation.y) * pop, m.position.y + .02, m.position.z + Math.cos(m.rotation.y) * pop);
          c.rotation.z = m.rotation.z * 1.6; c.material.opacity = m.material.opacity;
        }
      });
      if (fin.userData.ok) fin.material.opacity = Math.min(1, Math.max(0, (p - .45) * 2.2));
      const a = sg.attributes.position.array;
      for (let i = 0; i < SN; i++) {
        a[i * 3 + 1] -= sv[i] * dt; a[i * 3] += Math.sin(t * .7 + i) * dt * .12;
        if (a[i * 3 + 1] < -5) { a[i * 3 + 1] = 9; a[i * 3 + 2] = camA.position.z - Math.random() * 40 + 2; }
      }
      sg.attributes.position.needsUpdate = true;
      R.render(A, camA);
    } else {
      const p = K.bp;
      // les esprits sortent du village (en bas) et tournent en montant vers le sommet
      const amt = Math.min(1, p * 1.8), fall = Math.min(1, Math.max(0, (p - .74) / .2)), out = 1 - fall * .85;
      gm.opacity = .9 * Math.min(1, amt * 2) * out;
      halo.material.opacity = (.25 + .35 * amt) * out;
      const a = gg.attributes.position.array, cc = gg.attributes.color.array, o = [0, 0];
      for (let i = 0; i < GN; i++) {
        const g = gd[i], k0 = (g.t0 + t * g.sp) % 1;
        for (let j = 0; j < TR; j++) {
          const n = (i * TR + j) * 3, k = k0 - j * .006;
          if (k0 > amt || k < 0) { a[n] = 99; a[n + 1] = 99; continue; }
          ghostAt(g, k * (1 - fall * fall), t - j * .025, o);
          a[n] = o[0]; a[n + 1] = o[1]; a[n + 2] = 0;
          const f = g.lum * (1 - j / TR) * (.35 + .65 * k) * Math.min(1, (1 - k0) * 8);
          cc[n] = .82 * f; cc[n + 1] = .88 * f; cc[n + 2] = 1 * f;
        }
      }
      gg.attributes.color.needsUpdate = true;
      gg.attributes.position.needsUpdate = true;
      R.render(B, camB);
    }
  }
  loop();
}
