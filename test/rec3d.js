// enregistre les étapes 3D (fil de fer, volume, papier, lumière) le long d'un même chemin de scroll
(() => {
const sleep = ms => new Promise(r => setTimeout(r, ms));
window.rec3d = async ({ from = 0, to, dur = 9000, bps = 24e6, name = 'etapes', passes = ['wire', 'clay', 'flat', 'final'], hemi = 1.4 } = {}) => {
  const { THREE, R, sc } = window.__sb; const cv = R.domElement;
  const orig = new Map(), vis = new Map(); sc.traverse(o => { vis.set(o, o.visible); if (o.material) orig.set(o, o.material); });
  const wire = new THREE.MeshBasicMaterial({ color: 0xf2a6bc, wireframe: true, transparent: true, opacity: window.__wo || .45, fog: false });
  const cache = new Map();
  const clayOf = x => { if (x.map && (x.alphaTest > 0 || x.transparent)) { const m = new THREE.MeshStandardMaterial({ map: x.map, color: 0xbdb6aa, roughness: .9, alphaTest: x.alphaTest || .4, side: x.side }); m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('diffuseColor *= sampledDiffuseColor;', 'diffuseColor.a *= sampledDiffuseColor.a;'); }; return m; } return new THREE.MeshStandardMaterial({ color: 0xbdb6aa, roughness: .9, side: x.side }); };
  const flatOf = x => x.isShaderMaterial ? x : x.map ? new THREE.MeshBasicMaterial({ map: x.map, transparent: x.transparent, opacity: x.opacity, alphaTest: x.alphaTest || 0, side: x.side }) : new THREE.MeshBasicMaterial({ color: x.color || 0x888888, side: x.side });
  const get = (x, p) => { const k = x.uuid + p; if (!cache.has(k)) cache.set(k, p === 'clay' ? clayOf(x) : flatOf(x)); return cache.get(k); };
  const light = new THREE.HemisphereLight(0xf3eee6, 0x2a2622, hemi);
  const clayAll = new THREE.MeshStandardMaterial({ color: 0xbdb6aa, roughness: .9, side: THREE.DoubleSide });
  const pass = p => { sc.remove(light); if (p === 'clay') sc.add(light);
    sc.overrideMaterial = p === 'wire' ? wire : p === 'clay' ? clayAll : null;
    vis.forEach((v, o) => { if (o.isPoints || o.isSprite) o.visible = (p === 'final' || p === 'flat') && v; }); };
  window._pass = pass;
  const st = cv.captureStream(30); const mime = MediaRecorder.isTypeSupported('video/mp4;codecs=avc1') ? 'video/mp4;codecs=avc1' : 'video/webm;codecs=vp9';
  const mr = new MediaRecorder(st, { mimeType: mime, videoBitsPerSecond: bps }); const ch = []; mr.ondataavailable = e => e.data.size && ch.push(e.data);
  const t0 = performance.now(); mr.start(250); const marks = [];
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  for (const p of passes) {
    pass(p); scrollTo(0, from); dispatchEvent(new Event('scroll')); await sleep(900);
    marks.push([p, +((performance.now() - t0) / 1000).toFixed(3)]);
    const s = performance.now(); await new Promise(ok => { const f = () => { const k = Math.min(1, (performance.now() - s) / dur); scrollTo(0, from + (to - from) * ease(k)); dispatchEvent(new Event('scroll')); if (k < 1) requestAnimationFrame(f); else ok(); }; requestAnimationFrame(f); });
    await sleep(300);
  }
  pass('final'); mr.stop(); await new Promise(r => mr.onstop = r);
  const b = new Blob(ch, { type: mime }); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name + (mime.includes('mp4') ? '.mp4' : '.webm');
  a.textContent = 'save ' + a.download + ' (' + (b.size / 1e6).toFixed(1) + ' MB)'; a.id = 'dl3d';
  a.style.cssText = 'position:fixed;left:30px;top:30px;z-index:99999;background:#f2a6bc;color:#000;font:600 28px sans-serif;padding:24px 36px;border-radius:8px';
  document.body.appendChild(a); window._marks = marks; return { marks, mb: (b.size / 1e6).toFixed(1), mime };
};
})();
// version image par image : chaque image est rendue puis captée, la vitesse réelle n'a plus d'importance
window.rec3dF = async ({ from = 0, to, n = 270, settle = 2, bps = 30e6, name = 'etapes', passes = ['wire', 'clay', 'final'], pr = 1, hemi = 1.4 } = {}) => {
  const { R } = window.__sb; R.setPixelRatio(pr); dispatchEvent(new Event('resize'));
  await window.rec3d.__prep?.();
  const cv = R.domElement; const st = cv.captureStream(0); const tr = st.getVideoTracks()[0];
  const mime = MediaRecorder.isTypeSupported('video/mp4;codecs=avc1') ? 'video/mp4;codecs=avc1' : 'video/webm;codecs=vp9';
  const mr = new MediaRecorder(st, { mimeType: mime, videoBitsPerSecond: bps }); const ch = []; mr.ondataavailable = e => e.data.size && ch.push(e.data);
  // réutilise la logique des passes
  if (!window._pass) { const r = window.rec3d; await r({ from, to, dur: 1, passes: [] }).catch(() => 0); document.getElementById('dl3d')?.remove(); }
  const raf = () => new Promise(r => requestAnimationFrame(() => r()));
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  mr.start(); window._prog = 0; const tot = passes.length * n;
  for (const [pi, p] of passes.entries()) {
    _pass(p); scrollTo(0, from); dispatchEvent(new Event('scroll'));
    for (let k = 0; k < 20; k++) await raf();
    for (let i = 0; i < n; i++) {
      scrollTo(0, from + (to - from) * ease(i / (n - 1))); dispatchEvent(new Event('scroll'));
      for (let k = 0; k < settle; k++) await raf();
      tr.requestFrame(); window._prog = (pi * n + i + 1) / tot;
    }
  }
  _pass('final'); await raf(); mr.stop(); await new Promise(r => mr.onstop = r);
  const b = new Blob(ch, { type: mime }); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name + (mime.includes('mp4') ? '.mp4' : '.webm');
  a.textContent = 'save ' + a.download + ' (' + (b.size / 1e6).toFixed(1) + ' MB)'; a.id = 'dl3d';
  a.style.cssText = 'position:fixed;left:30px;top:30px;z-index:99999;background:#f2a6bc;color:#000;font:600 28px sans-serif;padding:24px 36px;border-radius:8px';
  document.body.appendChild(a); return { n, passes, mb: (b.size / 1e6).toFixed(1), mime };
};
