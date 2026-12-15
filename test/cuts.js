// planche « les découpes » : contour vectoriel tracé sur l'alpha de chaque découpe
window.traceAlpha = (img, step = 3, eps = 2.2) => {
  const W = Math.ceil(img.naturalWidth / step), H = Math.ceil(img.naturalHeight / step);
  const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  g.drawImage(img, 0, 0, W, H); const d = g.getImageData(0, 0, W, H).data;
  const on = (x, y) => x >= 0 && y >= 0 && x < W && y < H && d[(y * W + x) * 4 + 3] > 90;
  // premier pixel plein
  let sx = -1, sy = -1; for (let y = 0; y < H && sx < 0; y++) for (let x = 0; x < W; x++) if (on(x, y)) { sx = x; sy = y; break; }
  if (sx < 0) return [];
  // Moore neighbour tracing
  const dirs = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];
  const pts = [[sx, sy]]; let cx = sx, cy = sy, back = 4, guard = 0;
  do {
    let found = false;
    for (let k = 1; k <= 8; k++) { const di = (back + k) % 8, nx = cx + dirs[di][0], ny = cy + dirs[di][1]; if (on(nx, ny)) { back = (di + 4) % 8; cx = nx; cy = ny; pts.push([cx, cy]); found = true; break; } }
    if (!found) break;
  } while ((cx !== sx || cy !== sy) && ++guard < 40000);
  // Ramer-Douglas-Peucker
  const rdp = (p, e) => { if (p.length < 3) return p; const [a, b] = [p[0], p[p.length - 1]]; let dm = 0, im = 0; const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    for (let i = 1; i < p.length - 1; i++) { const dd = Math.abs((b[0] - a[0]) * (a[1] - p[i][1]) - (a[0] - p[i][0]) * (b[1] - a[1])) / L; if (dd > dm) { dm = dd; im = i; } }
    return dm > e ? rdp(p.slice(0, im + 1), e).slice(0, -1).concat(rdp(p.slice(im), e)) : [a, b]; };
  let far = 0, fi = 0; pts.forEach((q, i) => { const dd = Math.hypot(q[0] - sx, q[1] - sy); if (dd > far) { far = dd; fi = i; } });
  const simp = rdp(pts.slice(0, fi + 1), eps).slice(0, -1).concat(rdp(pts.slice(fi), eps));
  return simp.map(([x, y]) => [x * step / img.naturalWidth, y * step / img.naturalHeight]);
};
window.cutSheet = (items, opt = {}) => {
  document.getElementById('cutsheet')?.remove();
  const acc = opt.acc || '#f2a6bc';
  const o = document.createElement('div'); o.id = 'cutsheet';
  o.style.cssText = 'position:fixed;left:0;top:0;width:1080px;height:1350px;z-index:999999;background:#0e0e10 radial-gradient(circle,rgba(255,255,255,.07) 1px,transparent 1.3px) 0 0/24px 24px;transform-origin:0 0;font-family:"EB Garamond",serif;color:#efe7da;overflow:hidden';
  o.innerHTML = `<div style="position:absolute;left:64px;top:52px;font:400 40px/1 'Princess Sofia'">the witching hour</div>
   <div style="position:absolute;right:64px;top:66px;font:500 15px/1 'EB Garamond';letter-spacing:.34em;text-transform:uppercase;color:#b9ad9f">${opt.room || ''}</div>
   <div style="position:absolute;left:64px;top:140px;font:400 84px/1 'Princess Sofia'">${opt.title || 'the cuts'}</div>
   <div style="position:absolute;left:64px;top:1255px;width:950px;font:400 25px/1.4 'Homemade Apple';color:${acc};transform:rotate(-1.5deg)">${opt.hand || ''}</div>`;
  const cols = opt.cols || 3, cw = (1080 - 128 - (cols - 1) * 40) / cols, ch = opt.ch || 470, top = opt.top || 280;
  items.forEach((it, i) => {
    const im = it.img, r = im.naturalWidth / im.naturalHeight;
    let w = cw - 40, h = w / r; if (h > ch - 80) { h = ch - 80; w = h * r; }
    const x0 = 64 + (i % cols) * (cw + 40), y0 = top + Math.floor(i / cols) * (ch + 20);
    const x = x0 + (cw - w) / 2, y = y0 + 34 + (ch - 80 - h) / 2;
    const P = traceAlpha(im).map(([u, v]) => [x + u * w, y + v * h]);
    const n = P.length; let path = '', hs = '', nd = '';
    P.forEach((p, k) => { path += (k ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); });
    P.forEach((p, k) => { if (k % 2) return; const a = P[(k - 1 + n) % n], b = P[(k + 1) % n], tx = (b[0] - a[0]) / 5, ty = (b[1] - a[1]) / 5;
      hs += `<line x1="${p[0] - tx}" y1="${p[1] - ty}" x2="${p[0] + tx}" y2="${p[1] + ty}"/><circle cx="${p[0] - tx}" cy="${p[1] - ty}" r="2.6"/><circle cx="${p[0] + tx}" cy="${p[1] + ty}" r="2.6"/>`; });
    P.forEach(p => nd += `<rect x="${p[0] - 3.5}" y="${p[1] - 3.5}" width="7" height="7"/>`);
    const cell = document.createElement('div');
    cell.innerHTML = `<div style="position:absolute;left:${x0}px;top:${y0}px;font:500 13px/1 'EB Garamond';letter-spacing:.22em;text-transform:uppercase;color:#cfc4b6"><b style="color:${acc};font-weight:500">${String(i + 1).padStart(2, '0')}</b> ${it.label} · ${n} points</div>
      <img src="${im.src}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;opacity:${opt.dim ?? .55}">
      <svg style="position:absolute;left:0;top:0;overflow:visible" width="1080" height="1350"><path d="${path}Z" fill="none" stroke="${acc}" stroke-width="1.6"/><g stroke="#8fd0ff" stroke-width="1" fill="#8fd0ff" opacity=".85">${hs}</g><g fill="#0e0e10" stroke="#fff" stroke-width="1.2">${nd}</g></svg>`;
    o.appendChild(cell);
  });
  document.body.appendChild(o); return items.length;
};
window.quad = q => { const o = document.getElementById('cutsheet') || document.getElementById('sheet'); const k = 2 * innerWidth / 1080; o.style.transform = q == null ? `scale(${innerWidth / 1080})` : `translate(${-(q % 2) * 540 * k}px,${-(q >> 1) * 675 * k}px) scale(${k})`; return 'ok'; };
// montre l'habillage : contour + marge de 18px autour de chaque découpe, et les lignes de texte qui l'épousent
window.showWrap = (acc = '#f2a6bc') => {
  document.getElementById('wrapov')?.remove();
  const sv = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); sv.id = 'wrapov';
  const H = document.documentElement.scrollHeight, W = document.documentElement.scrollWidth;
  sv.setAttribute('width', W); sv.setAttribute('height', H); sv.style.cssText = `position:absolute;left:0;top:0;z-index:99999;pointer-events:none;overflow:visible`;
  let s = '';
  document.querySelectorAll('.de-cut').forEach(d => {
    const im = d.querySelector('img'); if (!im) return; const b = im.getBoundingClientRect(); const ox = b.left + scrollX, oy = b.top + scrollY;
    const P = traceAlpha(im, 3, 1.6).map(([u, v]) => [ox + u * b.width, oy + v * b.height]);
    const dd = 'M' + P.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L') + 'Z';
    s += `<path d="${dd}" fill="none" stroke="${acc}" stroke-opacity=".22" stroke-width="36" stroke-linejoin="round"/><path d="${dd}" fill="none" stroke="${acc}" stroke-width="1.6" stroke-dasharray="6 5"/>`;
    P.forEach((p, k) => { if (k % 2 == 0) s += `<rect x="${p[0] - 3}" y="${p[1] - 3}" width="6" height="6" fill="#0e0e10" stroke="#fff" stroke-width="1"/>`; });
  });
  document.querySelectorAll('p').forEach(p => { const r = document.createRange(); r.selectNodeContents(p);
    const lines = {}; [...r.getClientRects()].forEach(q => { const k = Math.round(q.top); if (!lines[k]) lines[k] = [q.left, q.right, q.top, q.bottom]; else { lines[k][0] = Math.min(lines[k][0], q.left); lines[k][1] = Math.max(lines[k][1], q.right); } });
    Object.values(lines).forEach(([l, rr, t, bt]) => { if (rr - l < 20) return; s += `<rect x="${l + scrollX}" y="${t + scrollY}" width="${rr - l}" height="${bt - t}" fill="rgba(143,208,255,.07)" stroke="#8fd0ff" stroke-opacity=".55" stroke-width="1"/>`; }); });
  sv.innerHTML = s; document.body.appendChild(sv); return 'ok';
};
window.pquad = q => { const h = document.documentElement; if (q == null) { h.style.transform = ''; return 'ok'; } h.style.transformOrigin = `0 ${scrollY}px`; h.style.transform = `translate(${-(q % 2) * innerWidth}px,${-(q >> 1) * innerHeight}px) scale(2)`; return 'ok'; };
