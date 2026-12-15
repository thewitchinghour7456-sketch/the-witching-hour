/* billet de bienvenue : le plan gravé d'un château se trace, ses murs se dressent en 3D, une bougie s'allume dans chaque pièce ; chaque pièce mène à sa salle */
(function () {
  var ID = "835828502407364608";
  var b = document.getElementById("p" + ID); if (!b || b.querySelector(".plan3d")) return;
  var me = document.currentScript && document.currentScript.src || "";
  var BASE = me.replace(/site\/bienvenue\.js.*$/, "");
  var PIECES = window.PIECES || [];
  function norm(x) { return x.replace(/[‘’]/g, "'").replace(/\s+/g, " ").trim(); }
  // le titre et le salut passent dans l'ouverture
  var h2 = b.querySelector("h2"); if (h2) h2.style.display = "none";
  var c = b.querySelector(".corps");
  if (c) Array.prototype.forEach.call(c.querySelectorAll("p, h1, .npf_quirky"), function (p) { if (/^Gather round, coven\.?$/.test(norm(p.textContent))) p.style.display = "none"; });

  var vs = document.createElement("script"); vs.src = BASE + "site/bienvenue-visite.js"; document.body.appendChild(vs);
  var css = document.createElement("style");
  css.textContent = [
    "body{overflow-x:hidden}",
    ".plan3d{position:relative;width:100vw;margin-left:calc(50% - 50vw);height:min(92vh,900px);min-height:560px;margin-top:-20px;margin-bottom:40px;overflow:hidden;background:#0b0708}",
    ".plan3d canvas{position:absolute;inset:0;display:block;width:100%!important;height:100%!important}",
    ".plan3d .ui{position:absolute;inset:0;pointer-events:none}",
    ".plan3d .t{position:absolute;left:48px;top:40px;opacity:0}",
    ".plan3d .t1{font:44px/1 'EB Garamond',serif;color:#EDE3CF}",
    ".plan3d .t2{font:clamp(60px,7.4vw,108px)/.95 'Princess Sofia',cursive;color:#F2A0B8}",
    ".plan3d .gr{font:28px 'Princess Sofia',cursive;color:#B9ADA4;margin-top:6px}",
    ".plan3d .leg{position:absolute;right:48px;top:50%;transform:translateY(-50%);width:280px;pointer-events:auto}",
    ".plan3d .leg a{display:block;opacity:0;padding:6px 0;border-bottom:1px solid rgba(237,227,207,.12);text-decoration:none;color:#EDE3CF}",
    ".plan3d .leg b{display:inline-block;width:52px;font:400 18px 'EB Garamond',serif;color:#F2A0B8;vertical-align:middle}",
    ".plan3d .leg span{font:32px/1.15 'Princess Sofia',cursive;vertical-align:middle;transition:color .3s}",
    ".plan3d .leg a:hover span,.plan3d .leg a.on span{color:#F2A0B8}",
    ".plan3d .pin{position:absolute;transform:translate(-50%,-50%);width:40px;height:40px;border-radius:50%;background:rgba(11,7,8,.85);border:1.5px solid #F2A0B8;color:#F2A0B8;font:18px/37px 'EB Garamond',serif;text-align:center;opacity:0;box-shadow:0 0 24px rgba(242,160,184,.45);text-decoration:none;pointer-events:auto;transition:background .3s,color .3s}",
    ".plan3d .pin:hover,.plan3d .pin.on{background:#F2A0B8;color:#0b0708}",
    ".plan3d .here{position:absolute;font:30px 'Princess Sofia',cursive;color:#F2A0B8;opacity:0;white-space:nowrap}",
    ".plan3d .here svg{position:absolute;left:-78px;top:-8px;width:76px;height:48px}",
    ".plan3d .scroll{position:absolute;left:50%;bottom:22px;transform:translateX(-50%);font:15px 'EB Garamond',serif;color:#7d716b;opacity:0}",
    ".plan3d .src{position:absolute;right:20px;bottom:14px;font:12px 'Instrument Sans',sans-serif;color:#5a504c}",
    "@media (max-width:760px){.plan3d{height:min(86vh,760px)}.plan3d .t{left:20px;top:24px}.plan3d .t1{font-size:30px}.plan3d .leg{display:none}.plan3d .pin{width:30px;height:30px;font-size:13px;line-height:27px}.plan3d .here{display:none}.plan3d .src{display:none}}"
  ].join("\n");
  document.head.appendChild(css);

  var hero = document.createElement("div"); hero.className = "plan3d";
  hero.innerHTML = '<div class="ui"><div class="t"><div class="t1">welcome to the</div><div class="t2">midnight coven</div><div class="gr">Gather round, coven.</div></div><div class="leg"></div><div class="pins"></div>' +
    '<div class="here"><svg viewBox="0 0 80 50"><path d="M76 28 C 54 30, 30 24, 6 12 M6 12 L 19 10 M6 12 L 13 23" fill="none" stroke="#F2A0B8" stroke-width="2" stroke-linecap="round"/></svg>you are here</div>' +
    '<div class="scroll">scroll to read the letter</div><div class="src">plan after a French château engraving, 19th c.</div></div>';
  b.insertBefore(hero, b.firstChild);
  var leg = hero.querySelector(".leg"), pinsEl = hero.querySelector(".pins");
  var ROOMS = PIECES.length ? PIECES.map(function (p) { return [p.num, p.piece, "/tagged/" + encodeURIComponent(p.piece)]; }) :
    [["I", "the grimoire"], ["II", "the tales"], ["III", "the arcana"], ["IV", "the altar"], ["V", "the kitchen"], ["VI", "the library"], ["VII", "the magic lantern"], ["VIII", "the sky"]].map(function (r) { return [r[0], r[1], "/tagged/" + r[1].replace(/ /g, "-")]; });
  ROOMS.forEach(function (r, i) {
    leg.insertAdjacentHTML("beforeend", '<a href="' + r[2] + '" data-i="' + i + '"><b>' + r[0] + '</b><span>' + r[1] + '</span></a>');
    pinsEl.insertAdjacentHTML("beforeend", '<a class="pin" href="' + r[2] + '" data-i="' + i + '" aria-label="' + r[1] + '">' + r[0] + '</a>');
  });
  var legEls = [].slice.call(leg.children), pinEls = [].slice.call(pinsEl.children);
  function lien(i, on) { legEls[i].classList.toggle("on", on); pinEls[i].classList.toggle("on", on); }
  legEls.concat(pinEls).forEach(function (e) { var i = +e.dataset.i; e.addEventListener("mouseenter", function () { lien(i, true); }); e.addEventListener("mouseleave", function () { lien(i, false); }); });

  import("https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js").then(function (THREE) {
    var P = function (x, y) { return new THREE.Vector3((x - 300) / 10, 0, (y - 205) / 10); };
    var ROOMPOS = [[213, 125], [375, 125], [105, 175], [485, 175], [213, 192], [375, 192], [213, 260], [375, 260], [153, 310], [453, 330]];
    var W = hero.clientWidth, H = hero.clientHeight, mobile = W < 760;
    var renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5)); renderer.setSize(W, H);
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.35;
    hero.insertBefore(renderer.domElement, hero.firstChild);
    var scene = new THREE.Scene();
    var cam = new THREE.PerspectiveCamera(36, W / H, .1, 400);
    function offs() { if (W >= 760) cam.setViewOffset(W, H, W * .13, -H * .13, W, H); else cam.clearViewOffset(); }
    offs();
    var tex = new THREE.TextureLoader().load(BASE + "images/bienvenue/plan_floor.webp"); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    var floorMat = new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: 0xffffff, emissiveIntensity: 1, roughness: .95, transparent: true, depthWrite: false });
    var floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 42), floorMat); floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, .5); floor.receiveShadow = true; scene.add(floor);
    var cv = document.createElement("canvas"); cv.width = 1024; cv.height = 4; var cx = cv.getContext("2d"); var gr = cx.createLinearGradient(0, 0, 1024, 0);
    gr.addColorStop(0, "#fff"); gr.addColorStop(.45, "#fff"); gr.addColorStop(.55, "#000"); gr.addColorStop(1, "#000"); cx.fillStyle = gr; cx.fillRect(0, 0, 1024, 4);
    var am = new THREE.CanvasTexture(cv); floorMat.alphaMap = am;
    var stone = new THREE.MeshStandardMaterial({ color: 0xe9dfcb, roughness: .82 }), low = new THREE.MeshStandardMaterial({ color: 0xd8ccb6, roughness: .9 });
    var walls = [], entrance = P(295, 380);
    function seg(x1, y1, x2, y2, h, th, mat) {
      h = h || 3.8; th = th || .62; mat = mat || stone;
      var a = P(x1, y1), q = P(x2, y2), len = a.distanceTo(q); if (len < .05) return;
      var m = new THREE.Mesh(new THREE.BoxGeometry(len + th * .6, h, th), mat);
      m.geometry.translate(0, h / 2, 0); m.position.copy(a).lerp(q, .5); m.rotation.y = -Math.atan2(q.z - a.z, q.x - a.x);
      m.castShadow = true; m.receiveShadow = true; m.scale.y = .001; scene.add(m); walls.push({ m: m, d: m.position.distanceTo(entrance) });
    }
    function door(x1, y1, x2, y2, gaps, h) {
      var horiz = y1 === y2, s = horiz ? x1 : y1, e = horiz ? x2 : y2; gaps = gaps.concat([[e + 999, 0]]);
      for (var i = 0; i < gaps.length; i++) { var gs = gaps[i][0] - gaps[i][1] / 2; if (gs > s) { if (horiz) seg(s, y1, Math.min(gs, e), y1, h); else seg(x1, s, x1, Math.min(gs, e), h); } s = gaps[i][0] + gaps[i][1] / 2; if (s >= e) break; }
    }
    var D = 16;
    door(160, 84, 428, 84, [[295, 22]]); door(160, 84, 160, 301, [[125, 10], [192, 10], [260, 10]]); door(428, 84, 428, 301, [[125, 10], [192, 10], [260, 10]]);
    door(160, 301, 428, 301, [[295, 30]]);
    door(267, 84, 267, 301, [[125, D], [192, D], [260, D]]); door(322, 84, 322, 301, [[125, D], [192, D], [260, D]]);
    door(160, 166, 267, 166, [[230, D]]); door(322, 166, 428, 166, [[360, D]]); door(160, 219, 267, 219, [[200, D]]); door(322, 219, 428, 219, [[390, D]]);
    seg(239, 84, 239, 125); seg(349, 84, 349, 125);
    door(405, 301, 405, 365, [[333, 14]]); seg(405, 365, 473, 365); seg(473, 270, 473, 365); seg(428, 270, 473, 270);
    seg(267, 301, 267, 333); seg(322, 301, 322, 333); door(200, 333, 405, 333, [[295, 30]], 3.4);
    function ring(cxx, cyy, r, h, a0, a1, n, th, mat, rx) {
      for (var i = 0; i < n; i++) { var t0 = a0 + (a1 - a0) * i / n, t1 = a0 + (a1 - a0) * (i + 1) / n; seg(cxx + (rx || r) * Math.cos(t0), cyy + r * Math.sin(t0), cxx + (rx || r) * Math.cos(t1), cyy + r * Math.sin(t1), h, th, mat); }
    }
    ring(145, 64, 24, 5.6, .4, Math.PI * 2 - .2, 18); ring(150, 316, 24, 5.6, .2, Math.PI * 2 - .4, 18);
    var dt = [[440, 34], [468, 62], [440, 90], [412, 62]]; for (var i = 0; i < 4; i++) seg(dt[i][0], dt[i][1], dt[(i + 1) % 4][0], dt[(i + 1) % 4][1], 5.6);
    ring(160, 192, 70, 1.3, Math.PI / 2, Math.PI * 1.5, 24, .4, low, 108); ring(428, 192, 70, 1.3, -Math.PI / 2, Math.PI / 2, 24, .4, low, 118);
    for (var k = 0; k < 9; k++) { var yy = 340 + k * 8; seg(262 - k * 3, yy, 330 + k * 3, yy, Math.max(.15, 1.6 - k * .17), .7, low); }
    var candles = ROOMPOS.map(function (p, i) {
      var pos = P(p[0], p[1]);
      var L = new THREE.PointLight(0xffa260, 0, 16, 1.6); L.position.set(pos.x, 2.4, pos.z); L.castShadow = false; scene.add(L);
      var fl = new THREE.Mesh(new THREE.SphereGeometry(.16, 12, 8), new THREE.MeshBasicMaterial({ color: 0xffd7a0, transparent: true, opacity: 0 })); fl.scale.y = 1.8; fl.position.set(pos.x, 1.3, pos.z); scene.add(fl);
      var st = new THREE.Mesh(new THREE.CylinderGeometry(.13, .15, 1.1, 10), new THREE.MeshStandardMaterial({ color: 0xf2ead8, roughness: .6 })); st.position.set(pos.x, .55, pos.z); st.scale.y = .001; scene.add(st);
      return { L: L, fl: fl, st: st, pos: pos };
    });
    var moon = new THREE.DirectionalLight(0xd8c4c8, 0); moon.position.set(-30, 50, -20); moon.castShadow = true; moon.shadow.mapSize.set(2048, 2048);
    Object.assign(moon.shadow.camera, { left: -40, right: 40, top: 40, bottom: -40 }); scene.add(moon);
    var amb = new THREE.HemisphereLight(0x50404a, 0x0b0708, 0); scene.add(amb);
    if (mobile) scene.rotation.y = Math.PI / 2;
    function ROT(v) { return v.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), scene.rotation.y); }
    var ease = function (t) { return t <= 0 ? 0 : t >= 1 ? 1 : 1 - Math.pow(1 - t, 3); }, cl = function (a, q, t) { return Math.min(1, Math.max(0, (t - a) / (q - a))); };
    var T = hero.querySelector(".t"), he = hero.querySelector(".here"), sc = hero.querySelector(".scroll");
    function frame(t) {
      am.offset.x = .5 - 1.05 * ease(cl(0, 1.8, t)); floorMat.emissiveIntensity = THREE.MathUtils.lerp(.9, .32, ease(cl(2.5, 5, t)));
      amb.intensity = 1.1 * ease(cl(0, 2, t)); moon.intensity = 1.5 * ease(cl(1, 3.5, t));
      walls.forEach(function (w) { w.m.scale.y = Math.max(.001, ease(cl(1.2 + w.d * .07, 2.6 + w.d * .07, t))); });
      var k = ease(cl(1.6, 5.2, t)), orbit = t > 5.2 ? (t - 5.2) * .035 : 0;
      var hf = 2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(18)) * cam.aspect);
      var dist = mobile ? 23 / Math.tan(hf / 2) : Math.max(80, 36 / Math.tan(hf / 2));
      var ang = -.25 + orbit, tilt = THREE.MathUtils.lerp(Math.PI / 2 - .0001, .78, k), r = THREE.MathUtils.lerp(dist, dist * .92, k), cz = mobile ? 0 : 4;
      cam.position.set(Math.sin(ang * k) * r * Math.cos(tilt), r * Math.sin(tilt), Math.cos(ang * k) * r * Math.cos(tilt) + cz); cam.lookAt(0, 0, cz);
      candles.forEach(function (c, i) {
        var on = ease(cl(4 + i * .28, 4.6 + i * .28, t)), f = 1 + .12 * Math.sin(t * 13 + i * 2) + .08 * Math.sin(t * 29 + i);
        c.L.intensity = 26 * on * f; c.fl.material.opacity = on; c.st.scale.y = Math.max(.001, ease(cl(3.2, 4, t)));
      });
      renderer.render(scene, cam);
      var ti = ease(cl(5.4, 6.4, t)); T.style.opacity = ti; T.style.transform = "translateY(" + 14 * (1 - ti) + "px)";
      legEls.forEach(function (e, i) { e.style.opacity = ease(cl(4.2 + i * .28, 4.8 + i * .28, t)); });
      candles.forEach(function (c, i) { var v = ROT(c.pos); v.y = 3.4; v.project(cam); var e = pinEls[i]; e.style.left = (v.x * .5 + .5) * W + "px"; e.style.top = (-v.y * .5 + .5) * H + "px"; e.style.opacity = ease(cl(4.2 + i * .28, 4.8 + i * .28, t)); });
      var h = ROT(P(392, 392)); h.project(cam); var hx = (h.x * .5 + .5) * W; if (hx + he.offsetWidth > W - 12) hx = W - 12 - he.offsetWidth;
      he.style.left = hx + "px"; he.style.top = (-h.y * .5 + .5) * H + "px"; he.style.opacity = ease(cl(6.6, 7.3, t));
      sc.style.opacity = ease(cl(7.4, 8, t)) * .9;
    }
    var calme = matchMedia("(prefers-reduced-motion: reduce)").matches;
    var t0 = null, vis = true, raf = 0;
    function loop(now) { if (t0 === null) t0 = now; frame(calme ? 8 : (now - t0) / 1000); raf = vis ? requestAnimationFrame(loop) : 0; }
    new IntersectionObserver(function (es) { vis = es[0].isIntersecting; if (vis && !raf) raf = requestAnimationFrame(loop); }).observe(hero);
    raf = requestAnimationFrame(loop);
    addEventListener("resize", function () { W = hero.clientWidth; H = hero.clientHeight; renderer.setSize(W, H); cam.aspect = W / H; offs(); cam.updateProjectionMatrix(); });
  });
})();
