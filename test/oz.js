// planches de processus pour the witches of oz
(() => {
const ACC = '#f2a6bc', B = '#8fd0ff', AG = '#cdd2d6', ROOM = 'nº 12 · the library';
if (!document.getElementById('hxfonts')) { const st = document.createElement('style'); st.id = 'hxfonts'; st.textContent = "@font-face{font-family:'Homemade Apple';src:url(https://cdn.jsdelivr.net/npm/@fontsource/homemade-apple/files/homemade-apple-latin-400-normal.woff2)}#sheet img{max-width:none!important;max-height:none!important}"; document.head.appendChild(st); }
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
const mono = (x, y, t, c = B, extra = '') => `<div style="position:absolute;left:${x}px;top:${y}px;font:400 13px/1.45 ui-monospace,Menlo,monospace;color:${c};white-space:pre;${extra}">${t}</div>`;
window.quad = q => { const o = document.getElementById('sheet'); const k = 2 * innerWidth / 1080; o.style.transform = q == null ? `scale(${innerWidth / 1080})` : `translate(${-(q % 2) * 540 * k}px,${-(q >> 1) * 675 * k}px) scale(${k})`; return 'ok'; };
// ——— les lunes
window.ozLunes = () => {
  const L = [...document.querySelectorAll('.ag-lune')];
  const o = frame('the moons', 'the 1900 drawings turned silver and set on grey moons, never quite in a line');
  let h = '';
  const d = 210, gap = 37, offs = [40, 0, 56, 16], y0 = 330;
  h += lab(64, 300, 1, 'the row', '4 columns, offset');
  L.forEach((l, i) => {
    const x = 64 + i * (d + gap), y = y0 + offs[i];
    const im = l.querySelector('img'), cls = l.className;
    let st = 'filter:grayscale(1) invert(1) contrast(1.25);mix-blend-mode:lighten;max-height:86%;max-width:80%';
    if (/ag-plein/.test(cls)) st = 'width:100%;height:100%;object-fit:cover;filter:grayscale(1) contrast(1.3);mix-blend-mode:luminosity;opacity:.9';
    if (/ag-large/.test(cls)) st = 'height:118%;width:auto;object-fit:cover;object-position:8% 50%;transform:translateX(26%);filter:grayscale(1) invert(1) contrast(1.25);mix-blend-mode:lighten';
    h += `<div style="position:absolute;left:${x}px;top:${y}px;width:${d}px;height:${d}px;border-radius:50%;background:#3a3b3d;overflow:hidden;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 1px rgba(205,210,214,.25)"><img src="${im.src}" style="${st}"></div>`;
    h += `<svg style="position:absolute;left:0;top:0;overflow:visible" width="1080" height="1350"><rect x="${x}" y="${y0 - 6}" width="${d}" height="${d + 70}" fill="none" stroke="${B}" stroke-opacity=".45" stroke-dasharray="5 4"/><circle cx="${x + d / 2}" cy="${y + d / 2}" r="${d / 2}" fill="none" stroke="${ACC}" stroke-dasharray="4 4"/><line x1="${x + d / 2 - 8}" x2="${x + d / 2 + 8}" y1="${y + d / 2}" y2="${y + d / 2}" stroke="#fff"/><line y1="${y + d / 2 - 8}" y2="${y + d / 2 + 8}" x1="${x + d / 2}" x2="${x + d / 2}" stroke="#fff"/>
      ${offs[i] ? `<line x1="${x + d - 14}" x2="${x + d - 14}" y1="${y0}" y2="${y}" stroke="${ACC}"/><line x1="${x + d - 20}" x2="${x + d - 8}" y1="${y0}" y2="${y0}" stroke="${ACC}"/><line x1="${x + d - 20}" x2="${x + d - 8}" y1="${y}" y2="${y}" stroke="${ACC}"/>` : ''}</svg>`;
    h += mono(x + d - (offs[i] ? 50 : 30), y0 + Math.max(2, offs[i] / 2 - 8), offs[i] + '', ACC);
  });
  // anatomie d'une lune
  const im0 = L[0].querySelector('img').src, y2 = 680, cw = 296;
  h += lab(64, y2, 2, 'one moon', 'three layers');
  const cells = [['the drawing', 'w. w. denslow, 1900', `background:#efe9dd`, 'filter:grayscale(1) contrast(1.2)', ''], ['the negative', 'invert + contrast 1.25', `background:repeating-conic-gradient(#1b1a1e 0 25%,#141317 0 50%) 0 0/18px 18px`, 'filter:grayscale(1) invert(1) contrast(1.25)', ''], ['on the moon', 'lighten on #3a3b3d', `background:#3a3b3d;border-radius:50%`, 'filter:grayscale(1) invert(1) contrast(1.25);mix-blend-mode:lighten', '']];
  cells.forEach(([t, s, bg, f], i) => { const x = 64 + i * (cw + 32), y = y2 + 30;
    h += `<div style="position:absolute;left:${x}px;top:${y}px;font:400 15px 'EB Garamond';color:#cfc4b6">${t} <span style="color:#9d9286">· ${s}</span></div><div style="position:absolute;left:${x}px;top:${y + 26}px;width:${cw}px;height:${cw}px;${bg};overflow:hidden;display:flex;align-items:center;justify-content:center;outline:1px dashed rgba(143,208,255,.35)"><img src="${im0}" style="max-height:86%;max-width:80%;${f}"></div>`; });
  h += mono(64, y2 + 30 + 26 + cw + 14, 'disk 1:1 · border-radius 50% · #3a3b3d · hover lighter #55575a and scale 1.04', '#cfc4b6');
  o.insertAdjacentHTML('beforeend', h); return L.length;
};
// ——— nuancier
window.ozNuancier = () => {
  const o = frame('the silver chart', 'the four countries of Oz each had their colour in the book, here they all turn silver, except the shoes');
  const C = [['Munchkins', 'east', 'blue', '#3b5fa8', '#9a9a9a'], ['Winkies', 'west', 'yellow', '#e2c23a', '#c9c9c9'], ['Gillikins', 'north', 'purple', '#7a4a9c', '#6f6f6f'], ['Quadlings', 'south', 'red', '#b52a2a', '#555555']];
  let h = lab(64, 300, 1, 'colour to silver', 'one grey for each country');
  const cw = 214, gx = 32;
  C.forEach(([n, d, c, hx, g], i) => { const x = 64 + i * (cw + gx), y = 330;
    h += `<div style="position:absolute;left:${x}px;top:${y}px;width:${cw}px;height:240px;background:${hx}"></div><div style="position:absolute;left:${x}px;top:${y + 240}px;width:${cw}px;height:60px;background:linear-gradient(${hx},${g})"></div><div style="position:absolute;left:${x}px;top:${y + 300}px;width:${cw}px;height:240px;background:${g}"></div>`;
    h += `<div style="position:absolute;left:${x}px;top:${y + 556}px;font:400 30px/1 'EB Garamond';color:#efe7da">${n}</div><div style="position:absolute;left:${x}px;top:${y + 592}px;font:400 15px 'EB Garamond';color:#9d9286">${d} · ${c}</div>`;
    h += mono(x + 12, y + 12, hx, '#fff') + mono(x + 12, y + 312, g, '#fff');
    // luminance
    const lum = v => { const r = parseInt(v.slice(1, 3), 16), gg = parseInt(v.slice(3, 5), 16), b = parseInt(v.slice(5, 7), 16); return Math.round((.2126 * r + .7152 * gg + .0722 * b) / 2.55); };
    h += mono(x + 12, y + 210, 'L ' + lum(hx) + '%', 'rgba(255,255,255,.75)') + mono(x + 12, y + 510, 'L ' + lum(g) + '%', 'rgba(255,255,255,.75)'); });
  const y3 = 1000;
  h += lab(64, y3, 2, 'the only colour left', 'the shoes, from the 1939 film');
  h += `<div style="position:absolute;left:64px;top:${y3 + 30}px;width:952px;height:150px;display:flex;gap:0">${['#cdd2d6', '#a9afb4', '#6f6f6f', '#3a3b3d', '#0b0708'].map(v => `<div style="flex:1;background:${v};position:relative">${mono(10, 10, v, v > '#7' ? '#0b0708' : '#fff')}</div>`).join('')}<div style="flex:1.6;background:#9b1b30;position:relative">${mono(10, 10, '#9b1b30 ruby', '#fff')}</div></div>`;
  o.insertAdjacentHTML('beforeend', h); return 'ok';
};
// ——— flèches
window.ozFleches = () => {
  const N = [...document.querySelectorAll('.ag-note')];
  const o = frame('the arrows', 'every little arrow is one curve and two strokes for the tip, a bit of noise makes it look like ink');
  let h = '';
  const cw = 296, ch = 400;
  N.slice(0, 6).forEach((n, i) => {
    const sv = n.querySelector('svg'), vb = sv.getAttribute('viewBox').split(' ').map(Number), dd = sv.querySelector('path').getAttribute('d');
    const x = 64 + (i % 3) * (cw + 32), y = 300 + Math.floor(i / 3) * (ch + 50);
    const k = Math.min((cw - 60) / vb[2], (ch - 110) / vb[3]), ox = x + (cw - vb[2] * k) / 2, oy = y + 70 + (ch - 110 - vb[3] * k) / 2;
    const m = dd.match(/M([\d.]+) ([\d.]+) C ([\d.]+) ([\d.]+), ([\d.]+) ([\d.]+), ([\d.]+) ([\d.]+)/).slice(1).map(Number);
    const P = (a, b) => [ox + a * k, oy + b * k];
    const [p0, c1, c2, p3] = [P(m[0], m[1]), P(m[2], m[3]), P(m[4], m[5]), P(m[6], m[7])];
    h += lab(x, y, i + 1, n.querySelector('.mot').textContent.slice(0, 26));
    h += `<div style="position:absolute;left:${x}px;top:${y + 24}px;width:${cw}px;height:${ch - 30}px;outline:1px dashed rgba(143,208,255,.3)"></div>`;
    h += `<svg style="position:absolute;left:0;top:0;overflow:visible" width="1080" height="1350"><g transform="translate(${ox},${oy}) scale(${k})"><path d="${dd}" fill="none" stroke="${ACC}" stroke-width="${1.6 / k * 2.2}" stroke-linecap="round" filter="url(#ozenc)"/></g>
      <line x1="${p0[0]}" y1="${p0[1]}" x2="${c1[0]}" y2="${c1[1]}" stroke="${B}"/><line x1="${p3[0]}" y1="${p3[1]}" x2="${c2[0]}" y2="${c2[1]}" stroke="${B}"/>
      <circle cx="${c1[0]}" cy="${c1[1]}" r="4.5" fill="${B}"/><circle cx="${c2[0]}" cy="${c2[1]}" r="4.5" fill="${B}"/>
      ${[p0, p3].map(p => `<rect x="${p[0] - 5}" y="${p[1] - 5}" width="10" height="10" fill="#0e0e10" stroke="#fff" stroke-width="1.3"/>`).join('')}</svg>`;
    h += mono(x + 8, y + ch - 36, dd.split(' M')[0].replace('M', 'M ').slice(0, 34), '#9d9286', 'font-size:11px');
  });
  h += `<svg width="0" height="0" style="position:absolute"><filter id="ozenc"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="2.2"/></filter></svg>`;
  o.insertAdjacentHTML('beforeend', h); return N.length;
};
// ——— fondu + clic
window.ozFondu = () => {
  const o = frame('melted', 'the last three letters sink like the witch in her bucket, and the clicks light up one after the other');
  let h = lab(64, 300, 1, 'melted', '2.2 s, one letter at a time');
  const ease = t => { let lo = 0, hi = 1, u = t; const x1 = .5, y1 = 0, x2 = .5, y2 = 1; for (let i = 0; i < 40; i++) { u = (lo + hi) / 2; const x = 3 * (1 - u) ** 2 * u * x1 + 3 * (1 - u) * u * u * x2 + u ** 3; if (x < t) lo = u; else hi = u; } return 3 * (1 - u) ** 2 * u * y1 + 3 * (1 - u) * u * u * y2 + u ** 3; };
  const T = [[10, 1.08, 1, 0], [26, 1.2, .75, 0], [48, 1.4, .45, 1]];
  [0, .35, .65, 1].forEach((p, r) => { const y = 340 + r * 150, e = ease(p);
    h += mono(64, y + 40, (2.2 * p).toFixed(1) + ' s', '#9d9286');
    h += `<div style="position:absolute;left:150px;top:${y}px;display:flex;gap:2px;font:400 110px/.8 'EB Garamond';color:${AG}">${'melted'.split('').map((c, i) => { if (i < 3) return `<span>${c}</span>`; const [ty, sy, op, bl] = T[i - 3]; return `<span style="display:inline-block;transform:translateY(${ty * e}px) scaleY(${1 + (sy - 1) * e});transform-origin:50% 0;opacity:${1 - (1 - op) * e};filter:blur(${bl * e}px)">${c}</span>`; }).join('')}</div>`;
    h += `<svg style="position:absolute;left:0;top:0;overflow:visible" width="1080" height="1350"><line x1="150" x2="520" y1="${y + 88}" y2="${y + 88}" stroke="${B}" stroke-opacity=".5" stroke-dasharray="4 4"/></svg>`; });
  h += mono(600, 350, 't   +10 px  scaleY 1.08\ne   +26 px  scaleY 1.2   opacity .75\nd   +48 px  scaleY 1.4   opacity .45  blur 1\n\ncubic-bezier(.5, 0, .5, 1)', '#cfc4b6');
  // clic
  const gy = 960, GW = 952, GH = 150; h += lab(64, gy, 2, 'click click click', '3.6 s loop, 0.45 s apart');
  let s = `<rect x="64" y="${gy + 30}" width="${GW}" height="${GH}" fill="rgba(143,208,255,.04)" stroke="${B}" stroke-opacity=".45" stroke-dasharray="5 4"/>`;
  [0, .45, .9].forEach((dl, k) => { let d = ''; for (let j = 0; j <= 400; j++) { const t = j / 400 * 3.6, u = ((t - dl) % 3.6 + 3.6) % 3.6 / 3.6; let v = 0; if (u >= .04 && u < .06) v = (u - .04) / .02; else if (u >= .06 && u < .3) v = 1 - (u - .06) / .24; d += (j ? 'L' : 'M') + (64 + t / 3.6 * GW) + ' ' + (gy + 30 + GH - 10 - v * (GH - 40) - k * 4); } s += `<path d="${d}" fill="none" stroke="${[ACC, AG, B][k]}" stroke-width="2"/>`; });
  h += `<svg style="position:absolute;left:0;top:0;overflow:visible" width="1080" height="1350">${s}</svg>` + mono(64, gy + 30 + GH + 8, '0 s', '#9d9286') + mono(64 + GW - 40, gy + 30 + GH + 8, '3.6 s', '#9d9286') + mono(300, gy + 30 + GH + 8, 'glow #cdd2d6 then back to #3a3b3d, up 4 px', '#cfc4b6');
  o.insertAdjacentHTML('beforeend', h); return 'ok';
};
})();
