// planches de processus pour Häxan
(() => {
const ACC = '#f2a6bc', B = '#8fd0ff', ROOM = 'nº 09 · the magic lantern';
if (!document.getElementById('hxfonts')) { const st = document.createElement('style'); st.id = 'hxfonts'; st.textContent = "@font-face{font-family:'Homemade Apple';src:url(https://cdn.jsdelivr.net/npm/@fontsource/homemade-apple/files/homemade-apple-latin-400-normal.woff2)}@font-face{font-family:'Princess Sofia';src:url(https://cdn.jsdelivr.net/npm/@fontsource/princess-sofia/files/princess-sofia-latin-400-normal.woff2)}"; document.head.appendChild(st); }
const frame = (title, hand) => {
  document.getElementById('sheet')?.remove();
  const o = document.createElement('div'); o.id = 'sheet';
  o.style.cssText = 'position:fixed;left:0;top:0;width:1080px;height:1350px;z-index:999999;background:#0e0e10 radial-gradient(circle,rgba(255,255,255,.07) 1px,transparent 1.3px) 0 0/24px 24px;transform-origin:0 0;font-family:"EB Garamond",serif;color:#efe7da;overflow:hidden';
  o.innerHTML = `<div style="position:absolute;left:64px;top:52px;font:400 40px/1 'Princess Sofia'">the witching hour</div>
   <div style="position:absolute;right:64px;top:66px;font:500 15px/1 'EB Garamond';letter-spacing:.34em;text-transform:uppercase;color:#b9ad9f">${ROOM}</div>
   <div style="position:absolute;left:64px;top:140px;font:400 84px/1 'Princess Sofia'">${title}</div>
   <div style="position:absolute;left:64px;top:1262px;width:950px;font:400 25px/1.4 'Homemade Apple';color:${ACC};transform:rotate(-1.5deg)">${hand || ''}</div>`;
  document.body.appendChild(o); return o;
};
const lab = (x, y, n, t, sub) => `<div style="position:absolute;left:${x}px;top:${y}px;font:500 13px/1 'EB Garamond';letter-spacing:.22em;text-transform:uppercase;color:#cfc4b6;white-space:nowrap"><b style="color:${ACC};font-weight:500">${String(n).padStart(2, '0')}</b> ${t}${sub ? ` · <span style="color:#9d9286">${sub}</span>` : ''}</div>`;
const mono = (x, y, t, c = B) => `<div style="position:absolute;left:${x}px;top:${y}px;font:400 13px/1.35 ui-monospace,Menlo,monospace;color:${c}">${t}</div>`;
// cubic-bezier
const bez = (x1, y1, x2, y2) => t => { let lo = 0, hi = 1, u = t; for (let i = 0; i < 40; i++) { u = (lo + hi) / 2; const x = 3 * (1 - u) ** 2 * u * x1 + 3 * (1 - u) * u * u * x2 + u ** 3; if (x < t) lo = u; else hi = u; } return 3 * (1 - u) ** 2 * u * y1 + 3 * (1 - u) * u * u * y2 + u ** 3; };
window.hxIris = () => {
  const src = document.querySelector('.hx-ouv .hx-iris img').src;
  const o = frame('the iris', 'it opens in 2.4 seconds, slowly and then all at once, like the old silent films');
  const e = bez(.6, .05, .3, 1), ts = [.2, .35, .5, .65, 1];
  const cw = 296, ch = 226, gx = 36, gy = 92; let h = '';
  ts.forEach((t, i) => {
    const x = 64 + (i % 3) * (cw + gx), y = 300 + Math.floor(i / 3) * (ch + gy), s = 400 * e(t);
    h += lab(x, y, i + 1, (2.4 * t).toFixed(2) + ' s', 'mask ' + Math.round(s) + '%');
    h += `<div style="position:absolute;left:${x}px;top:${y + 30}px;width:${cw}px;height:${ch}px;background:#000;outline:1px dashed rgba(143,208,255,.45);overflow:hidden">
      <div style="position:absolute;inset:0;background:url(${src}) center/cover;filter:contrast(1.06) brightness(.98);-webkit-mask:radial-gradient(circle,#000 34%,transparent 35.5%) center/${s}% ${s}% no-repeat;mask:radial-gradient(circle,#000 34%,transparent 35.5%) center/${s}% ${s}% no-repeat"></div>
      <div style="position:absolute;left:50%;top:50%;width:${.7 * Math.hypot(cw * s / 200, ch * s / 200)}px;height:${.7 * Math.hypot(cw * s / 200, ch * s / 200)}px;transform:translate(-50%,-50%);border:1px solid ${ACC};border-radius:50%;opacity:${t < 1 ? .9 : 0}"></div>
      <div style="position:absolute;left:50%;top:50%;width:7px;height:7px;margin:-3.5px;border:1px solid #fff;background:#0e0e10"></div></div>`;
  });
  // courbe
  const x0 = 64 + 2 * (cw + gx), y0 = 300 + ch + gy, W = cw, H = ch; let d = '';
  for (let i = 0; i <= 60; i++) { const t = i / 60; d += (i ? 'L' : 'M') + (x0 + t * W).toFixed(1) + ' ' + (y0 + 30 + H - e(t) * H).toFixed(1); }
  const P = (u, v) => [x0 + u * W, y0 + 30 + H - v * H];
  const [a, b, c, dd] = [P(0, 0), P(.6, .05), P(.3, 1), P(1, 1)];
  h += lab(x0, y0, 6, 'the curve', 'cubic-bezier');
  h += `<svg style="position:absolute;left:0;top:0;overflow:visible" width="1080" height="1350">
   <rect x="${x0}" y="${y0 + 30}" width="${W}" height="${H}" fill="rgba(143,208,255,.04)" stroke="${B}" stroke-opacity=".45" stroke-dasharray="5 4"/>
   ${[.25, .5, .75].map(g => `<line x1="${x0 + g * W}" x2="${x0 + g * W}" y1="${y0 + 30}" y2="${y0 + 30 + H}" stroke="#fff" stroke-opacity=".07"/><line y1="${y0 + 30 + g * H}" y2="${y0 + 30 + g * H}" x1="${x0}" x2="${x0 + W}" stroke="#fff" stroke-opacity=".07"/>`).join('')}
   <line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${B}"/><line x1="${dd[0]}" y1="${dd[1]}" x2="${c[0]}" y2="${c[1]}" stroke="${B}"/>
   <circle cx="${b[0]}" cy="${b[1]}" r="5" fill="${B}"/><circle cx="${c[0]}" cy="${c[1]}" r="5" fill="${B}"/>
   <path d="${d}" fill="none" stroke="${ACC}" stroke-width="2"/>
   ${ts.map(t => { const p = P(t, e(t)); return `<rect x="${p[0] - 4}" y="${p[1] - 4}" width="8" height="8" fill="#0e0e10" stroke="#fff"/>`; }).join('')}
  </svg>` + mono(x0, y0 + 30 + H + 12, '.6, .05, .3, 1');
  // le scintillement
  const fy = 300 + 2 * (ch + gy), fx = 64, FW = 952, FH = 150;
  const K = [[0, 1], [.07, .9], [.09, 1], [.41, .96], [.43, 1], [.77, .92], [.78, 1], [1, 1]];
  const FX = t => fx + t * FW, FY = v => fy + 30 + (1 - v) / .12 * FH;
  let sd = 'M' + FX(0) + ' ' + FY(1); K.slice(1).forEach(([t, v], i) => { sd += 'L' + FX(t) + ' ' + FY(K[i][1]) + 'L' + FX(t) + ' ' + FY(v); });
  h += lab(fx, fy, 7, 'the flicker', 'opacity, 5 s loop, steps');
  h += `<svg style="position:absolute;left:0;top:0;overflow:visible" width="1080" height="1350"><rect x="${fx}" y="${fy + 30}" width="${FW}" height="${FH}" fill="rgba(143,208,255,.04)" stroke="${B}" stroke-opacity=".45" stroke-dasharray="5 4"/>
   ${[0, .25, .5, .75, 1].map(g => `<line x1="${FX(g)}" x2="${FX(g)}" y1="${fy + 30}" y2="${fy + 30 + FH}" stroke="#fff" stroke-opacity=".08"/>`).join('')}
   <path d="${sd}" fill="none" stroke="${ACC}" stroke-width="2"/>${K.slice(1, -1).map(([t, v]) => `<rect x="${FX(t) - 4}" y="${FY(v) - 4}" width="8" height="8" fill="#0e0e10" stroke="#fff"/>`).join('')}</svg>`;
  K.slice(1, -1).forEach(([t, v]) => { if (v < 1) h += mono(FX(t) + 8, FY(v) + 6, Math.round(t * 100) + '%  ' + v); });
  h += mono(fx, fy + 30 + FH + 10, '0 s') + mono(fx + FW - 24, fy + 30 + FH + 10, '5 s');
  o.insertAdjacentHTML('beforeend', h); return 'ok';
};
window.hxBois = () => {
  const imgs = [...document.querySelectorAll('.hx-bois img')];
  const pick = [imgs[2], imgs[3]];
  const o = frame('the woodcuts', 'the 1608 prints turned into negatives so they glow on the black page like a projection');
  const cw = 296, ch = 300; let h = '';
  const steps = [['the print', 'Compendium Maleficarum', 'none', 'normal', 1], ['the negative', 'invert', 'grayscale(1) invert(1) contrast(1.1)', 'normal', 1], ['on the page', 'screen', 'grayscale(1) invert(1) contrast(1.1)', 'screen', .88]];
  pick.forEach((im, r) => steps.forEach(([t, sub, f, bl, op], c) => {
    const x = 64 + c * (cw + 36), y = 290 + r * (ch + 92);
    if (r === 0) h += lab(x, y, c + 1, t, sub);
    h += `<div style="position:absolute;left:${x}px;top:${y + 30}px;width:${cw}px;height:${ch}px;background:${c === 2 ? '#0b0708' : '#16141a'};display:flex;align-items:center;justify-content:center;outline:1px dashed rgba(143,208,255,.35)">
      <img src="${im.src}" style="max-width:${cw - 24}px;max-height:${ch - 24}px;filter:${f};mix-blend-mode:${bl};opacity:${op}"></div>`;
    if (r === 1) h += mono(x, y + 30 + ch + 12, c === 0 ? 'filter: none' : c === 1 ? 'grayscale(1) invert(1)<br>contrast(1.1)' : 'mix-blend-mode: screen<br>opacity: .88');
  }));
  o.insertAdjacentHTML('beforeend', h); return 'ok';
};
window.hxLanterne = () => {
  const src = document.querySelector('.hx-lanterne-zone img').src;
  const o = frame('the lantern', 'the whole picture is dark until you move over it, the light follows the mouse');
  const cw = 456, ch = 349; let h = '';
  const pos = [[30, 55], [62, 40], [80, 62]];
  const ov = (x, y) => `radial-gradient(circle at ${x}% ${y}%,rgba(11,7,8,0) 0,rgba(11,7,8,0) 60px,rgba(11,7,8,.55) 100px,rgba(11,7,8,.96) 153px)`;
  pos.forEach(([px, py], i) => {
    const x = 64 + (i % 2) * (cw + 40), y = 290 + Math.floor(i / 2) * (ch + 90);
    h += lab(x, y, i + 1, 'x ' + px + '%  y ' + py + '%');
    h += `<div style="position:absolute;left:${x}px;top:${y + 30}px;width:${cw}px;height:${ch}px;background:url(${src}) center/cover;outline:1px dashed rgba(143,208,255,.45)"><div style="position:absolute;inset:0;background:${ov(px, py)}"></div>
     <div style="position:absolute;left:${px}%;top:${py}%;width:0;height:0"><div style="position:absolute;left:-60px;top:-60px;width:120px;height:120px;border:1px dashed ${ACC};border-radius:50%"></div><div style="position:absolute;left:-102px;top:-102px;width:204px;height:204px;border:1px dashed ${B};border-radius:50%;opacity:.6"></div>
     <div style="position:absolute;left:-4px;top:-4px;width:8px;height:8px;border:1px solid #fff;background:#0e0e10"></div></div></div>`;
  });
  // profil du dégradé
  const x0 = 64 + cw + 40, y0 = 290 + ch + 90, W = cw, H = ch;
  const st = [[0, 0], [90, 0], [150, .55], [230, .96], [300, .96]];
  const X = r => x0 + r / 300 * W, Y = a => y0 + 30 + H - 20 - a * (H - 60);
  h += lab(x0, y0, 4, 'the dark', 'radial gradient');
  h += `<svg style="position:absolute;left:0;top:0;overflow:visible" width="1080" height="1350">
   <defs><linearGradient id="lg"><stop offset="0" stop-color="#0b0708" stop-opacity="0"/><stop offset=".3" stop-color="#0b0708" stop-opacity="0"/><stop offset=".5" stop-color="#0b0708" stop-opacity=".55"/><stop offset=".77" stop-color="#0b0708" stop-opacity=".96"/><stop offset="1" stop-color="#0b0708" stop-opacity=".96"/></linearGradient></defs>
   <rect x="${x0}" y="${y0 + 30}" width="${W}" height="${H}" fill="rgba(143,208,255,.04)" stroke="${B}" stroke-opacity=".45" stroke-dasharray="5 4"/>
   <rect x="${x0}" y="${y0 + H - 6}" width="${W}" height="30" fill="#e9dfcc"/><rect x="${x0}" y="${y0 + H - 6}" width="${W}" height="30" fill="url(#lg)"/>
   <path d="M${st.map(([r, a]) => X(r) + ' ' + Y(a)).join('L')}" fill="none" stroke="${ACC}" stroke-width="2"/>
   ${st.slice(0, 4).map(([r, a]) => `<rect x="${X(r) - 4}" y="${Y(a) - 4}" width="8" height="8" fill="#0e0e10" stroke="#fff"/>`).join('')}
  </svg>` + st.slice(1, 4).map(([r, a]) => mono(X(r) - 20, Y(a) - 34, r + 'px<br>' + a)).join('');
  o.insertAdjacentHTML('beforeend', h); return 'ok';
};
window.hxMarks = () => {
  const cases = [...document.querySelectorAll('.hx-planche .hx-case')].filter(c => c.querySelector('svg'));
  const o = frame('the marks', 'the red pencil is a path with a bit of noise on it, then it draws itself when you scroll');
  const cw = 296, ch = 222; let h = '';
  const cols = [['the path', 'clean', 0, false], ['the pencil', 'noise 2.6', 0, true], ['drawing', '40%', .6, true], ['done', '', 0, true]];
  // 3 rangées x 3 colonnes : path propre / grain / tracé à moitié ; le 4e état est implicite dans la 2e
  cases.slice(0, 3).forEach((c, r) => {
    const img = c.querySelector('img').src, svg = c.querySelector('svg');
    [[0, 'the path', 'clean', 0, false], [1, 'the pencil', 'turbulence + displacement', 0, true], [2, 'drawing in', 'dashoffset .55', .55, true]].forEach(([k, t, sub, off, rough]) => {
      const x = 64 + k * (cw + 36), y = 290 + r * (ch + 92);
      if (r === 0) h += lab(x, y, k + 1, t, k === 1 ? 'noise' : sub);
      let s = svg.outerHTML.replace(/id="hx-gras(\d+)"/, `id="hxg$1_${r}_${k}"`).replace(/url\(#hx-gras(\d+)\)/g, `url(#hxg$1_${r}_${k})`);
      if (!rough) s = s.replace(/filter="url\([^)]*\)"/g, '');
      const nodes = k === 0 ? [...svg.querySelectorAll('path')].map(p => { const L = p.getTotalLength(), n = 14; return Array.from({ length: n + 1 }, (_, i) => p.getPointAtLength(L * i / n)); }).flat() : [];
      h += `<div style="position:absolute;left:${x}px;top:${y + 30}px;width:${cw}px;height:${ch}px;outline:1px dashed rgba(143,208,255,.35)">
        <img src="${img}" style="width:100%;height:100%;object-fit:cover;filter:grayscale(1) contrast(1.05);opacity:${k === 0 ? .45 : 1}">
        <div class="mk" data-off="${off}" style="position:absolute;inset:-12px">${s}</div>
        ${k === 0 ? `<svg viewBox="0 0 120 100" preserveAspectRatio="none" style="position:absolute;inset:-12px;width:calc(100% + 24px);height:calc(100% + 24px);overflow:visible">${nodes.map(p => `<rect x="${p.x - .9}" y="${p.y - 1.1}" width="1.8" height="2.2" fill="#0e0e10" stroke="#fff" stroke-width=".35"/>`).join('')}</svg>` : ''}</div>`;
    });
  });
  o.insertAdjacentHTML('beforeend', h);
  o.querySelectorAll('.mk').forEach(m => { const off = +m.dataset.off; m.querySelector('svg').style.cssText = 'position:absolute;inset:0;width:100%;height:100%;overflow:visible'; m.querySelectorAll('path').forEach(p => { p.style.cssText = `fill:none;stroke:#d6402f;stroke-width:3.2;stroke-linecap:round;stroke-linejoin:round;opacity:.9;stroke-dasharray:1;stroke-dashoffset:${off};transition:none`; }); });
  o.insertAdjacentHTML('beforeend', mono(64, 290 + 3 * (ch + 92) - 40, 'feTurbulence 1.4 · feDisplacementMap 2.6 · stroke 3.2 · #d6402f', '#cfc4b6'));
  return cases.length;
};
window.quad = q => { const o = document.getElementById('sheet'); const k = 2 * innerWidth / 1080; o.style.transform = q == null ? `scale(${innerWidth / 1080})` : `translate(${-(q % 2) * 540 * k}px,${-(q >> 1) * 675 * k}px) scale(${k})`; return 'ok'; };
})();
