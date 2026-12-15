// planches de processus : texte flouté, colonne, étapes du tracé
window.blurText = on => {
  let st = document.getElementById('blurst');
  if (!st) { st = document.createElement('style'); st.id = 'blurst'; document.head.appendChild(st); }
  st.textContent = on ? `.de-page p,.de-rel,.de-page figcaption,.de-page [class*=leg],.de-page h2,.de-page h3,.de-fiche,.de-fiche *{filter:blur(3.2px);opacity:.75}
   .de-page p .de-marge,.de-page p .de-ini{filter:none;opacity:1}` : '';
  return 'ok';
};
window.colSheet = (acc = '#f2a6bc') => {
  document.getElementById('colov')?.remove();
  const p = [...document.querySelectorAll('p')].find(e => /oldest picture/.test(e.textContent));
  const pr = p.getBoundingClientRect(), L = pr.left, W = pr.width, top = pr.top + scrollY - 40, H = 1500;
  const m = document.querySelector('.de-marge').getBoundingClientRect();
  const ini = document.querySelector('.de-ini').getBoundingClientRect();
  const lh = parseFloat(getComputedStyle(p).lineHeight);
  const sv = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); sv.id = 'colov';
  sv.setAttribute('width', innerWidth); sv.setAttribute('height', document.documentElement.scrollHeight);
  sv.style.cssText = 'position:absolute;left:0;top:0;z-index:99999;pointer-events:none;overflow:visible;font-family:ui-monospace,Menlo,monospace';
  const B = '#8fd0ff'; let s = '';
  // grille de lignes de base
  for (let y = pr.top + scrollY; y < top + H; y += lh) s += `<line x1="${L - 10}" x2="${L + W + 10}" y1="${y + lh * .72}" y2="${y + lh * .72}" stroke="${B}" stroke-opacity=".22"/>`;
  // colonnes
  s += `<rect x="${L}" y="${top}" width="${W}" height="${H}" fill="${B}" fill-opacity=".04" stroke="${B}" stroke-opacity=".7" stroke-dasharray="7 5"/>`;
  s += `<rect x="${m.left}" y="${top}" width="${m.width}" height="${H}" fill="${acc}" fill-opacity=".05" stroke="${acc}" stroke-opacity=".7" stroke-dasharray="7 5"/>`;
  s += `<rect x="${L + W + 40}" y="${top}" width="${m.width}" height="${H}" fill="${acc}" fill-opacity=".05" stroke="${acc}" stroke-opacity=".7" stroke-dasharray="7 5"/>`;
  // cotes
  const cote = (x1, x2, y, t, c) => `<line x1="${x1}" x2="${x2}" y1="${y}" y2="${y}" stroke="${c}"/><line x1="${x1}" x2="${x1}" y1="${y - 7}" y2="${y + 7}" stroke="${c}"/><line x1="${x2}" x2="${x2}" y1="${y - 7}" y2="${y + 7}" stroke="${c}"/><rect x="${(x1 + x2) / 2 - t.length * 4.6 - 8}" y="${y - 12}" width="${t.length * 9.2 + 16}" height="24" fill="#0e0e10"/><text x="${(x1 + x2) / 2}" y="${y + 5}" fill="${c}" font-size="15" text-anchor="middle">${t}</text>`;
  s += cote(L, L + W, top - 22, `${Math.round(W)} px`, B);
  s += cote(m.left, m.right, top - 22, `${Math.round(m.width)} px`, acc);
  s += cote(m.right, L, top + 60, `${Math.round(L - m.right)}`, '#cfc4b6');
  // lettrine
  s += `<rect x="${ini.left - 4}" y="${ini.top + scrollY - 4}" width="${ini.width + 8}" height="${ini.height + 8}" fill="none" stroke="${acc}" stroke-width="1.4"/>`;
  [[ini.left - 4, ini.top - 4], [ini.right + 4, ini.top - 4], [ini.left - 4, ini.bottom + 4], [ini.right + 4, ini.bottom + 4]].forEach(([x, y]) => s += `<rect x="${x - 4}" y="${y + scrollY - 4}" width="8" height="8" fill="#0e0e10" stroke="#fff"/>`);
  // étiquettes
  const lab = (x, y, a, b, c) => s += `<text x="${x}" y="${y}" fill="${c}" font-size="15">${a}</text><text x="${x}" y="${y + 20}" fill="#cfc4b6" font-size="13">${b}</text>`;
  lab(L + W + 52, top + 40, 'EB Garamond', `${getComputedStyle(p).fontSize} / ${lh}px`, B);
  lab(ini.right + 18, ini.top + scrollY - 18, 'UnifrakturMaguntia 118 px', 'drop cap, 3 lines', acc);
  lab(m.left, top + 120, 'Princess Sofia', '26 px', acc);
  sv.innerHTML = s; document.body.appendChild(sv); return 'ok';
};
// une découpe en quatre étapes
window.traceSteps = (img, opt = {}) => {
  document.getElementById('sheet')?.remove();
  const acc = '#f2a6bc', B = '#8fd0ff';
  const o = document.createElement('div'); o.id = 'sheet';
  o.style.cssText = 'position:fixed;left:0;top:0;width:1080px;height:1350px;z-index:999999;background:#0e0e10 radial-gradient(circle,rgba(255,255,255,.07) 1px,transparent 1.3px) 0 0/24px 24px;transform-origin:0 0;font-family:"EB Garamond",serif;color:#efe7da;overflow:hidden';
  o.innerHTML = `<div style="position:absolute;left:64px;top:52px;font:400 40px/1 'Princess Sofia'">the witching hour</div>
   <div style="position:absolute;right:64px;top:66px;font:500 15px/1 'EB Garamond';letter-spacing:.34em;text-transform:uppercase;color:#b9ad9f">${opt.room || ''}</div>
   <div style="position:absolute;left:64px;top:140px;font:400 84px/1 'Princess Sofia'">${opt.title || 'the trace'}</div>`;
  const cw = 456, ch = 470, top = 270, r = img.naturalWidth / img.naturalHeight;
  let w = cw - 60, h = w / r; if (h > ch - 90) { h = ch - 90; w = h * r; }
  // contour brut
  const step = 3, Wd = Math.ceil(img.naturalWidth / step), Hd = Math.ceil(img.naturalHeight / step);
  const cv = document.createElement('canvas'); cv.width = Wd; cv.height = Hd; const g = cv.getContext('2d'); g.drawImage(img, 0, 0, Wd, Hd);
  const d = g.getImageData(0, 0, Wd, Hd).data;
  const raw = traceAlpha(img, step, 0.01), simp = traceAlpha(img, step, 2.2);
  const panels = [['the pixels', 'alpha channel, one square every 9 px'], ['every edge', `${raw.length} points`], ['simplified', `${simp.length} points`], ['the curve', 'nodes and handles']];
  panels.forEach(([t, sub], i) => {
    const x0 = 64 + (i % 2) * (cw + 40), y0 = top + Math.floor(i / 2) * (ch + 20);
    const x = x0 + (cw - w) / 2, y = y0 + 40 + (ch - 90 - h) / 2;
    let s = '';
    if (i === 0) {
      const k = 3, sx = w / (Wd / k), sy = h / (Hd / k);
      for (let yy = 0; yy < Hd; yy += k) for (let xx = 0; xx < Wd; xx += k) { const a = d[(yy * Wd + xx) * 4 + 3]; if (a > 90) s += `<rect x="${x + xx / k * sx}" y="${y + yy / k * sy}" width="${sx - 1}" height="${sy - 1}" fill="${acc}" fill-opacity=".75"/>`; else if ((xx / k + yy / k) % 2 === 0) s += `<rect x="${x + xx / k * sx}" y="${y + yy / k * sy}" width="${sx - 1}" height="${sy - 1}" fill="#fff" fill-opacity=".035"/>`; }
    } else {
      const P = (i === 1 ? raw : simp).map(([u, v]) => [x + u * w, y + v * h]);
      const path = 'M' + P.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L') + 'Z';
      if (i === 3) s += `<image href="${img.src}" x="${x}" y="${y}" width="${w}" height="${h}" opacity=".6"/>`;
      s += `<path d="${path}" fill="none" stroke="${acc}" stroke-width="${i === 1 ? 1 : 1.6}"/>`;
      if (i === 1) P.forEach(p => s += `<circle cx="${p[0]}" cy="${p[1]}" r="1.3" fill="#fff" fill-opacity=".8"/>`);
      if (i >= 2) { const n = P.length; if (i === 3) P.forEach((p, k) => { if (k % 2) return; const a = P[(k - 1 + n) % n], b = P[(k + 1) % n], tx = (b[0] - a[0]) / 5, ty = (b[1] - a[1]) / 5; s += `<g stroke="${B}" fill="${B}"><line x1="${p[0] - tx}" y1="${p[1] - ty}" x2="${p[0] + tx}" y2="${p[1] + ty}"/><circle cx="${p[0] - tx}" cy="${p[1] - ty}" r="2.6"/><circle cx="${p[0] + tx}" cy="${p[1] + ty}" r="2.6"/></g>`; });
        P.forEach(p => s += `<rect x="${p[0] - 3.5}" y="${p[1] - 3.5}" width="7" height="7" fill="#0e0e10" stroke="#fff" stroke-width="1.2"/>`); }
    }
    const cell = document.createElement('div');
    cell.innerHTML = `<div style="position:absolute;left:${x0}px;top:${y0}px;font:500 13px/1 'EB Garamond';letter-spacing:.22em;text-transform:uppercase;color:#cfc4b6"><b style="color:${acc};font-weight:500">${String(i + 1).padStart(2, '0')}</b> ${t} · <span style="color:#9d9286">${sub}</span></div>
      <svg style="position:absolute;left:0;top:0;overflow:visible" width="1080" height="1350">${s}</svg>`;
    o.appendChild(cell);
  });
  o.insertAdjacentHTML('beforeend', `<div style="position:absolute;left:64px;top:1262px;width:950px;font:400 25px/1.4 'Homemade Apple';color:${acc};transform:rotate(-1.5deg)">${opt.hand || ''}</div>`);
  document.body.appendChild(o); return [raw.length, simp.length];
};
