/* mise en page « nuit » : Yule, la plus longue nuit, du soir jusqu'à l'aube */
(function () {
  var ID = "835871259607826432";
  var b = document.getElementById("p" + ID); if (!b) return;
  var c = b.querySelector(".corps"); if (!c) return;
  var paras = Array.prototype.slice.call(c.querySelectorAll("p")).map(function (p) { return p.textContent.replace(/\s+/g, " ").trim(); });
  function trouve(d) { for (var i = 0; i < paras.length; i++) if (paras[i].indexOf(d) === 0) return paras[i]; return null; }
  var T = { salut: trouve("Gather round"), chapo: trouve("Monday is"), p1: trouve("The word is"), p2: trouve("Nobody really"), p3: trouve("Bede also"), p4: trouve("In Norway"), p5: trouve("A lot of it"), p6: trouve("Modern witches"), p7: trouve("If you want"), q: trouve("Are you doing") };
  for (var k in T) if (!T[k]) return;
  var ims = [];
  Array.prototype.forEach.call(b.querySelectorAll(".une img, .corps img"), function (im) { var s = im.currentSrc || im.src; if (!ims.some(function (x) { return x.s === s; })) ims.push({ s: s, a: im.getAttribute("alt") || "" }); });
  if (ims.length < 4) return;
  var I = { lindner: ims[0], arbo: ims[1], buche: ims[2], carte: ims[3] };
  var fiche = [];
  Array.prototype.forEach.call(c.querySelectorAll("p.npf_chat"), function (p) { var bb = p.querySelector("b"), t = p.textContent; if (bb) fiche.push([bb.textContent.replace(/:\s*$/, "").trim(), t.slice(bb.textContent.length).replace(/^\s*:?\s*/, "").trim()]); else { var i = t.indexOf(":"); if (i > 0) fiche.push([t.slice(0, i).trim(), t.slice(i + 1).trim()]); } });
  function e(s) { var d = document.createElement("div"); d.textContent = s; return d.innerHTML; }

  /* durée du jour à 50,6° nord, du 1er décembre au 31 janvier */
  function duree(n) { var lat = 50.63 * Math.PI / 180, de = 23.44 * Math.PI / 180 * Math.sin(2 * Math.PI * (284 + n) / 365), h0 = -0.833 * Math.PI / 180; return 2 * Math.acos((Math.sin(h0) - Math.sin(lat) * Math.sin(de)) / (Math.cos(lat) * Math.cos(de))) * 180 / Math.PI / 15; }
  var jours = []; for (var j = 0; j < 62; j++) { var n = 335 + j; jours.push({ n: n > 365 ? n - 365 : n, h: duree(n > 365 ? n - 365 : n), d: j }); }

  /* cadran de 24 heures : minuit en haut, midi en bas */
  function cadran() {
    var cx = 260, cy = 260, R = 230, s = '<svg class="yu-cadran" viewBox="-36 -36 592 592" aria-hidden="true">';
    function pt(h, r) { var a = (h / 24) * 2 * Math.PI - Math.PI / 2; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; }
    function arc(h1, h2, r1, r2) { var p1 = pt(h1, r2), p2 = pt(h2, r2), p3 = pt(h2, r1), p4 = pt(h1, r1), big = ((h2 - h1 + 24) % 24) > 12 ? 1 : 0; return "M" + p1 + " A" + r2 + " " + r2 + " 0 " + big + " 1 " + p2 + " L" + p3 + " A" + r1 + " " + r1 + " 0 " + big + " 0 " + p4 + "Z"; }
    var lever = 8.72, coucher = 16.70;
    s += '<defs><radialGradient id="yu-jour" cx="50%" cy="100%" r="80%"><stop offset="0" stop-color="#f3d58a"/><stop offset="1" stop-color="#b98a3c"/></radialGradient></defs>';
    s += '<circle cx="260" cy="260" r="246" fill="none" stroke="rgba(185,173,164,.25)"/>';
    s += '<path d="' + arc(coucher, lever, 150, 228) + '" fill="rgba(20,26,58,.85)" stroke="rgba(169,204,227,.35)" stroke-width=".8"/>';
    s += '<path d="' + arc(lever, coucher, 150, 228) + '" fill="url(#yu-jour)" opacity=".92"/>';
    for (var h = 0; h < 24; h += 0.25) { var maj = h % 1 === 0, p1 = pt(h, maj ? 232 : 236), p2 = pt(h, 242); s += '<line x1="' + p1[0].toFixed(1) + '" y1="' + p1[1].toFixed(1) + '" x2="' + p2[0].toFixed(1) + '" y2="' + p2[1].toFixed(1) + '" stroke="rgba(237,227,207,' + (maj ? .7 : .3) + ')" stroke-width="' + (maj ? 1 : .6) + '"/>'; }
    [[0, "XXIV"], [6, "VI"], [12, "XII"], [18, "XVIII"]].forEach(function (x) { var p = pt(x[0], 262); s += '<text x="' + p[0].toFixed(1) + '" y="' + (p[1] + 5).toFixed(1) + '" text-anchor="middle" font-family="Instrument Serif" font-size="15" letter-spacing="2" fill="#B9ADA4">' + x[1] + "</text>"; });
    /* soleil au midi, dessiné */
    var so = pt(12.7, 189); s += '<g transform="translate(' + so[0].toFixed(1) + "," + so[1].toFixed(1) + ')">'; for (var r = 0; r < 12; r++) { var a = r * Math.PI / 6; s += '<line x1="' + (Math.cos(a) * 13).toFixed(1) + '" y1="' + (Math.sin(a) * 13).toFixed(1) + '" x2="' + (Math.cos(a) * 19).toFixed(1) + '" y2="' + (Math.sin(a) * 19).toFixed(1) + '" stroke="#5a3e12" stroke-width="1.2"/>'; } s += '<circle r="9" fill="#5a3e12"/></g>';
    /* lune gibbeuse vers 22 h, comme ce soir-là */
    var lu = pt(22, 189); s += '<g transform="translate(' + lu[0].toFixed(1) + "," + lu[1].toFixed(1) + ')"><circle r="15" fill="#e9e4d4"/><ellipse cx="-5" rx="8" ry="15" fill="rgba(20,26,58,.92)"/><circle r="15" fill="none" stroke="rgba(233,228,212,.5)"/></g>';
    var pl = pt(lever, 120), pc = pt(coucher, 120);
    s += '<text x="' + pl[0].toFixed(1) + '" y="' + pl[1].toFixed(1) + '" text-anchor="middle" font-family="Instrument Serif" font-size="13" fill="#D9B45A">8.43</text>';
    s += '<text x="' + pc[0].toFixed(1) + '" y="' + pc[1].toFixed(1) + '" text-anchor="middle" font-family="Instrument Serif" font-size="13" fill="#D9B45A">16.42</text>';
    return s + "</svg>";
  }

  /* roue de l'année */
  function roue() {
    var S = [["Yule", "winter solstice"], ["Imbolc", "1 February"], ["Ostara", "spring equinox"], ["Beltane", "1 May"], ["Litha", "summer solstice"], ["Lughnasadh", "1 August"], ["Mabon", "autumn equinox"], ["Samhain", "31 October"]];
    var cx = 230, cy = 230, s = '<svg class="yu-roue" viewBox="-70 -10 600 490" aria-hidden="true">';
    s += '<circle cx="230" cy="230" r="170" fill="none" stroke="rgba(185,173,164,.35)"/><circle cx="230" cy="230" r="120" fill="none" stroke="rgba(185,173,164,.18)"/><circle cx="230" cy="230" r="44" fill="none" stroke="rgba(217,180,90,.5)"/>';
    S.forEach(function (x, i) {
      var a = Math.PI / 2 + i * Math.PI / 4, ca = Math.cos(a), sa = Math.sin(a);
      s += '<line x1="' + (cx + ca * 44).toFixed(1) + '" y1="' + (cy + sa * 44).toFixed(1) + '" x2="' + (cx + ca * 170).toFixed(1) + '" y2="' + (cy + sa * 170).toFixed(1) + '" stroke="rgba(185,173,164,' + (i ? .22 : .7) + ')" stroke-width="' + (i ? .8 : 1.2) + '"/>';
      var nx = cx + ca * 198, ny = cy + sa * 198, ici = i === 0;
      s += '<circle cx="' + (cx + ca * 170).toFixed(1) + '" cy="' + (cy + sa * 170).toFixed(1) + '" r="' + (ici ? 6 : 3) + '" fill="' + (ici ? "#F2A0B8" : "#B9ADA4") + '"' + (ici ? ' filter="url(#yu-lueur)"' : "") + "/>";
      s += '<text x="' + nx.toFixed(1) + '" y="' + (ny + (sa > .5 ? 14 : sa < -.5 ? -2 : 4)).toFixed(1) + '" text-anchor="' + (ca > .4 ? "start" : ca < -.4 ? "end" : "middle") + '" font-family="' + (ici ? "UnifrakturMaguntia" : "Instrument Serif") + '" font-size="' + (ici ? 24 : 16) + '" fill="' + (ici ? "#F2A0B8" : "#EDE3CF") + '">' + x[0] + "</text>";
      s += '<text x="' + nx.toFixed(1) + '" y="' + (ny + (sa > .5 ? 30 : sa < -.5 ? 14 : 20)).toFixed(1) + '" text-anchor="' + (ca > .4 ? "start" : ca < -.4 ? "end" : "middle") + '" font-family="Instrument Serif" font-size="10.5" letter-spacing="1.5" fill="#B9ADA4">' + x[1].toUpperCase() + "</text>";
    });
    s += '<defs><filter id="yu-lueur" x="-2" y="-2" width="5" height="5"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>';
    /* lune et soleil au centre */
    s += '<circle cx="222" cy="230" r="16" fill="#e9e4d4"/><circle cx="230" cy="226" r="15" fill="#0d1022"/>';
    return s + "</svg>";
  }

  /* courbe de la lumière */
  function lumiere() {
    var w = 620, h = 170, min = 7.8, max = 9.2, bw = w / jours.length, s = '<svg class="yu-graph" viewBox="0 0 ' + w + " " + (h + 40) + '" aria-hidden="true">';
    jours.forEach(function (x, i) {
      var bh = (x.h - min) / (max - min) * h + 8, sol = i === 20;
      s += '<rect x="' + (i * bw + 1).toFixed(1) + '" y="' + (h - bh + 10).toFixed(1) + '" width="' + (bw - 3).toFixed(1) + '" height="' + bh.toFixed(1) + '" rx="1.2" fill="' + (sol ? "#F2A0B8" : "rgba(217,180,90," + (i < 20 ? .45 : .85) + ")") + '"/>';
    });
    var xs = 20 * bw + bw / 2;
    s += '<line x1="' + xs + '" y1="0" x2="' + xs + '" y2="' + (h + 14) + '" stroke="#F2A0B8" stroke-width=".8" stroke-dasharray="2 3"/>';
    s += '<text x="' + (xs + 8) + '" y="14" font-family="Instrument Serif" font-size="15" fill="#F2A0B8">21 December, 7 h 58</text>';
    s += '<text x="0" y="' + (h + 34) + '" font-family="Instrument Serif" font-size="12" letter-spacing="2" fill="#B9ADA4">1 DEC</text><text x="' + w + '" y="' + (h + 34) + '" text-anchor="end" font-family="Instrument Serif" font-size="12" letter-spacing="2" fill="#B9ADA4">31 JAN</text><text x="' + (w / 2) + '" y="' + (h + 34) + '" text-anchor="middle" font-family="Instrument Serif" font-size="12" letter-spacing="2" fill="#B9ADA4">1 JAN</text>';
    return s + "</svg>";
  }

  function soleilLevant() {
    var s = '<svg class="yu-aube" viewBox="0 0 600 170" aria-hidden="true"><defs><radialGradient id="yu-sol" cx="50%" cy="100%" r="60%"><stop offset="0" stop-color="#fff1c9"/><stop offset=".6" stop-color="#f1c06b"/><stop offset="1" stop-color="#d98a5a"/></radialGradient></defs>';
    for (var r = 0; r < 25; r++) { var a = Math.PI + r * Math.PI / 24; s += '<line x1="' + (300 + Math.cos(a) * 104).toFixed(1) + '" y1="' + (170 + Math.sin(a) * 104).toFixed(1) + '" x2="' + (300 + Math.cos(a) * (r % 2 ? 150 : 180)).toFixed(1) + '" y2="' + (170 + Math.sin(a) * (r % 2 ? 150 : 180)).toFixed(1) + '" stroke="rgba(241,192,107,.55)" stroke-width="1"/>'; }
    return s + '<path d="M210 170 A90 90 0 0 1 390 170Z" fill="url(#yu-sol)"/><line x1="0" y1="169.5" x2="600" y2="169.5" stroke="rgba(237,227,207,.6)"/></svg>';
  }

  var css = [
    ".billet.yule{ --or:#D9B45A;--lune:#A9CCE3;position:relative;max-width:1120px;padding:0 0 0;margin-bottom:60px;border:0;overflow:hidden;font:16px/1.75 'Instrument Sans',sans-serif;color:var(--encre);background:linear-gradient(#05060f 0,#0b0f24 22%,#131a3a 48%,#1c1d43 64%,#3a2747 80%,#8a5a5c 92%,#d79a6c 100%)}",
    ".yule p{ margin:0 0 1em}.yule img{ display:block;max-width:100%;height:auto}",
    "@keyframes yu-scint{ 0%,100%{ opacity:.35}50%{ opacity:.85}}",
    ".yule .yu-etoiles{ position:absolute;left:0;right:0;top:0;height:70%;pointer-events:none;background-image:radial-gradient(1px 1px at 20px 30px,#fff,transparent),radial-gradient(1px 1px at 140px 90px,#cfd8ff,transparent),radial-gradient(1.5px 1.5px at 230px 210px,#fff,transparent),radial-gradient(1px 1px at 70px 260px,#ffe9c9,transparent),radial-gradient(1px 1px at 300px 150px,#fff,transparent);background-size:340px 340px;-webkit-mask:linear-gradient(#000 40%,transparent);mask:linear-gradient(#000 40%,transparent);animation:yu-scint 7s ease-in-out infinite}",
    ".yule .yu-in{ position:relative;padding:0 60px}",
    ".yule .yu-haut{ display:flex;justify-content:space-between;padding:30px 0 0;font:400 12px 'Instrument Serif',serif;letter-spacing:.38em;text-transform:uppercase;color:var(--doux)}",
    ".yule .yu-haut b{ font-weight:400;color:var(--rose)}",
    ".yule .yu-ouv{ position:relative;width:820px;max-width:100%;margin:44px auto 0;text-align:center}",
    ".yule .yu-tympan{ aspect-ratio:1110/640;background:url('https://upload.wikimedia.org/wikipedia/commons/6/6e/Les_Tr%C3%A8s_Riches_Heures_du_duc_de_Berry_d%C3%A9cembre.jpg') 50% 0/100% auto no-repeat;-webkit-mask:linear-gradient(#000 82%,transparent);mask:linear-gradient(#000 82%,transparent)}",
    ".yule .yu-date{ margin-top:-10px}",
    ".yule .yu-date .jour{ display:block;font:400 130px/.9 'Instrument Serif',serif;color:var(--lune);text-shadow:0 0 50px rgba(169,204,227,.3)}",
    ".yule .yu-date .mois{ display:block;margin-top:10px;font:400 18px 'Instrument Serif',serif;letter-spacing:.2em;color:var(--doux)}",
    ".yule .yu-centre-leg{ margin-top:18px}",
    ".yule .yu-cadran{ display:block;width:100%;height:auto}",
    ".yule .yu-centre{ position:absolute;left:0;right:0;top:50%;transform:translateY(-58%);text-align:center}",
    ".yule .yu-centre .jour{ display:block;font:400 118px/.9 'Instrument Serif',serif;color:var(--lune);text-shadow:0 0 50px rgba(169,204,227,.3)}",
    ".yule .yu-centre .mois{ display:block;margin-top:8px;font:400 13px 'Instrument Serif',serif;letter-spacing:.42em;color:var(--doux)}",
    ".yule .yu-legende-cadran{ text-align:center;margin-top:10px;font:400 14px 'Instrument Serif',serif;letter-spacing:.24em;text-transform:uppercase;color:var(--doux)}",
    ".yule .yu-legende-cadran b{ font-weight:400;color:var(--or)}",
    ".billet.yule h1.yu-titre{ font:400 104px/.95 'UnifrakturMaguntia',serif;text-align:center;margin:56px 0 0;color:var(--encre)}",
    ".yule .yu-sous{ text-align:center;margin-top:16px;font:400 15px 'Instrument Serif',serif;letter-spacing:.36em;text-transform:uppercase;color:var(--lune)}",
    ".yule .yu-ouverture{ max-width:640px;margin:80px auto 0;text-align:center}",
    ".yule .yu-salut{ font:400 44px 'Princess Sofia',cursive;color:var(--rose);margin:0 0 6px}",
    ".yule .yu-chapo{ font:400 34px/1.25 'Instrument Serif',serif;color:var(--encre)}",
    /* le mot */
    ".yule .yu-mot{ display:grid;grid-template-columns:1fr 1fr;gap:70px;margin:110px 0 0;align-items:start}",
    ".yule .yu-texte p{ color:#ddd3c2}",
    ".yule .yu-texte p:first-child::first-line{ font-variant:small-caps;letter-spacing:.05em;color:var(--encre)}",
    ".yule .yu-arbre{ position:relative;padding-left:26px;border-left:1px solid rgba(185,173,164,.28)}",
    ".yule .yu-arbre div{ position:relative;margin:0 0 22px}",
    ".yule .yu-arbre div::before{ content:'';position:absolute;left:-26px;top:.62em;width:18px;height:1px;background:rgba(185,173,164,.5)}",
    ".yule .yu-arbre b{ display:block;font:400 64px/1 'UnifrakturMaguntia',serif;color:var(--encre)}",
    ".yule .yu-arbre span{ font:400 12px 'Instrument Serif',serif;letter-spacing:.28em;text-transform:uppercase;color:var(--doux)}",
    ".yule .yu-arbre span i{ font-style:normal;color:var(--or);margin-right:10px}",
    ".yule .yu-arbre div:nth-child(2) b{ font-size:84px;color:var(--rose)}.yule .yu-arbre div:nth-child(5) b{ font-size:52px}",
    /* la chasse */
    ".yule .yu-chasse{ position:relative;margin:120px 0 0}",
    ".yule .yu-chasse img{ width:100%;-webkit-mask:linear-gradient(transparent,#000 14%,#000 80%,transparent);mask:linear-gradient(transparent,#000 14%,#000 80%,transparent)}",
    ".yule .yu-chasse .yu-sur{ position:absolute;right:60px;bottom:9%;width:360px;padding:26px 28px;background:rgba(5,6,15,.72);border-top:1px solid rgba(217,180,90,.6);backdrop-filter:blur(2px)}",
    ".yule .yu-chasse .yu-sur p{ margin:0 0 12px;color:#e8e0d2}",
    ".yule .yu-leg{ font:400 13px 'Instrument Serif',serif;letter-spacing:.08em;color:var(--doux)}",
    ".yule .yu-leg b{ font-weight:400;font-size:11px;letter-spacing:.24em;text-transform:uppercase;color:var(--rose);margin-right:8px}",
    /* modranecht */
    ".yule .yu-modra{ position:relative;margin:110px 0 0;min-height:300px}",
    ".yule .yu-modra .geant{ position:absolute;left:-10px;right:-10px;top:-30px;text-align:center;font:400 190px/1 'UnifrakturMaguntia',serif;color:rgba(169,204,227,.09);white-space:nowrap;pointer-events:none}",
    ".yule .yu-modra .pres{ position:relative;display:grid;grid-template-columns:5fr 6fr;gap:60px;align-items:center}",
    ".yule .yu-modra .trad{ font:400 52px/1 'Princess Sofia',cursive;color:var(--rose);text-align:right}",
    ".yule .yu-modra .trad small{ display:block;margin-top:12px;font:400 12px 'Instrument Serif',serif;letter-spacing:.3em;text-transform:uppercase;color:var(--doux)}",
    ".yule .yu-gravure{ margin:70px auto 0;max-width:760px}",
    ".yule .yu-gravure img{ filter:sepia(.35) contrast(1.05) brightness(.92);box-shadow:0 0 0 1px rgba(237,227,207,.25),0 0 0 8px rgba(5,6,15,.6),0 0 0 9px rgba(217,180,90,.35),0 30px 70px rgba(0,0,0,.6)}",
    ".yule .yu-gravure .yu-leg{ margin-top:16px;text-align:center}",
    /* les cartes sur la ficelle */
    ".yule .yu-cartes{ margin:120px 0 0;display:grid;grid-template-columns:1fr 1.15fr;gap:70px;align-items:center}",
    ".yule .yu-duo{ display:grid;grid-template-columns:.8fr 1.2fr;gap:22px;align-items:end}",
    ".yule .yu-duo img{ width:100%;box-shadow:0 0 0 1px rgba(237,227,207,.2),0 24px 50px rgba(0,0,0,.5)}",
    ".yule .yu-ficelle svg{ position:absolute;left:-30px;right:-30px;top:0;width:calc(100% + 60px);height:70px}",
    ".yule .yu-carte{ position:absolute;top:34px;background:#f4ecdb;padding:10px 10px 34px;box-shadow:0 20px 40px rgba(0,0,0,.55);transform-origin:50% 0}",
    ".yule .yu-carte::before{ content:'';position:absolute;left:50%;top:-14px;width:10px;height:26px;margin-left:-5px;background:linear-gradient(90deg,#9b7a4e,#c9a36b,#9b7a4e);border-radius:2px}",
    ".yule .yu-carte span{ position:absolute;left:0;right:0;bottom:9px;text-align:center;font:400 13px 'Princess Sofia',cursive;color:#7a2a2e}",
    ".yule .yu-carte.a{ left:0;width:46%;transform:rotate(-4deg)}.yule .yu-carte.b{ right:0;top:58px;width:58%;transform:rotate(3.5deg)}",
    /* la roue */
    ".yule .yu-cycle{ margin:120px 0 0;display:grid;grid-template-columns:1.1fr 1fr;gap:60px;align-items:center}",
    ".yule .yu-mois img{ width:100%;box-shadow:0 30px 70px rgba(0,0,0,.5)}",
    ".yule .yu-mois .yu-leg{ margin-top:14px}",
    ".yule .yu-ici{ font:400 12px 'Instrument Serif',serif;letter-spacing:.32em;text-transform:uppercase;color:var(--rose);margin-bottom:14px}",
    /* lumière */
    ".yule .yu-lum{ margin:110px auto 0;max-width:760px}",
    ".yule .yu-lum h3{ margin:0 0 18px;font:400 13px 'Instrument Serif',serif;letter-spacing:.34em;text-transform:uppercase;color:var(--doux);font-weight:400}",
    ".yule .yu-graph{ width:100%;height:auto}",
    /* fiche almanach */
    ".yule .yu-fiche{ margin:100px auto 0;max-width:520px;border-top:3px double rgba(237,227,207,.5);border-bottom:3px double rgba(237,227,207,.5);padding:18px 0}",
    ".yule .yu-fiche h3{ margin:0 0 8px;text-align:center;font:400 34px 'Princess Sofia',cursive;color:var(--rose);font-weight:400}",
    ".yule .yu-fiche div{ display:flex;align-items:baseline;gap:10px;padding:5px 0;font:400 17px 'Instrument Serif',serif;color:var(--encre)}",
    ".yule .yu-fiche div b{ font:400 17px 'Instrument Serif',serif;color:var(--rose)}",
    ".yule .yu-fiche div i{ flex:1;border-bottom:1px dotted rgba(185,173,164,.35)}",
    /* aube */
    ".yule .yu-fin{ margin:110px 0 0;padding-bottom:70px;text-align:center}",
    ".yule .yu-fin p.t{ max-width:560px;margin:0 auto 1em;font:400 24px/1.4 'Instrument Serif',serif;color:#fff3e4}",
    ".yule .yu-question{ font:400 50px/1.15 'Princess Sofia',cursive;color:#fff0f2;margin:40px 0 0;text-shadow:0 2px 20px rgba(120,40,60,.5)}",
    ".yule .yu-aube{ display:block;width:600px;max-width:100%;margin:40px auto 0}",
    ".yule .yu-pied{ position:relative;padding:20px 60px 46px;text-align:center}",
    ".yule .etiquettes,.yule .meta,.yule .folio,.yule .suite{ position:relative;text-align:center;justify-content:center;flex-wrap:wrap;display:flex;gap:6px 14px;margin:0 0 10px;padding:0;color:#2b1620}",
    ".yule .etiquettes a,.yule .meta a,.yule .meta,.yule .folio,.yule .folio b,.yule .suite a{ color:#2b1620 !important;border-color:rgba(43,22,32,.4) !important}",
    
    "@media (max-width:860px){",
    " .yule .yu-in{ padding:0 18px}",
    " .yule .yu-haut{ font-size:9px;letter-spacing:.2em}",
    " .yule .yu-date .jour{ font-size:80px}.yule .yu-date .mois{ font-size:13px}",
    " .yule .yu-legende-cadran{ font-size:11px;letter-spacing:.14em}",
    " .billet.yule h1.yu-titre{ font-size:56px;margin-top:40px}",
    " .yule .yu-sous{ font-size:11px;letter-spacing:.2em}",
    " .yule .yu-chapo{ font-size:26px}",
    " .yule .yu-mot,.yule .yu-cartes,.yule .yu-cycle,.yule .yu-modra .pres{ display:block}",
    " .yule .yu-arbre{ margin-top:40px}.yule .yu-arbre b{ font-size:44px}.yule .yu-arbre div:nth-child(2) b{ font-size:58px}",
    " .yule .yu-chasse .yu-sur{ position:static;width:auto;margin:0 18px}",
    " .yule .yu-modra .geant{ font-size:80px}",
    " .yule .yu-modra .trad{ text-align:left;font-size:40px;margin-bottom:24px}",
    " .yule .yu-duo{ margin-bottom:24px}.yule .yu-mois{ margin-bottom:24px}.yule .yu-pied{ padding:24px 18px 36px}",
    
    " .yule .yu-question{ font-size:38px}",
    "}"
  ].join("\n");

  function leg(n, x) { return '<div class="yu-leg"><b>pl. ' + n + "</b>" + e(x.a) + "</div>"; }
  var h =
    '<div class="yu-etoiles"></div><div class="yu-in">' +
    '<div class="yu-haut"><span>the witching hour</span><span><b>VIII</b> · the sky</span><span>the wheel of the year</span></div>' +
    '<div class="yu-ouv"><div class="yu-tympan" role="img" aria-label="The December sky, Les Très Riches Heures du duc de Berry"></div><div class="yu-date"><span class="jour">XXI</span><span class="mois">XII · MMXXVI</span></div><div class="yu-leg yu-centre-leg"><b>pl. i</b>the sky of December, Les Très Riches Heures du duc de Berry, 15th century</div></div>' +
    '<div class="yu-legende-cadran"><b>8</b> hours of light · <b>16</b> hours of dark</div>' +
    '<h1 class="yu-titre">the longest night</h1><div class="yu-sous">Yule · the winter solstice</div>' +
    '<div class="yu-ouverture"><p class="yu-salut">' + e(T.salut) + '</p><p class="yu-chapo">' + e(T.chapo) + "</p></div>" +
    '<div class="yu-mot"><div class="yu-texte"><p>' + e(T.p1) + "</p><p>" + e(T.p2) + '</p></div><div class="yu-arbre">' +
    [["giuli", "old english", "725"], ["jól", "old norse", ""], ["jul", "norway · sweden · denmark", ""], ["joulu", "finland", ""], ["Yule", "english", "today"]].map(function (x) { return "<div><b>" + x[0] + "</b><span>" + (x[2] ? "<i>" + x[2] + "</i>" : "") + x[1] + "</span></div>"; }).join("") + "</div></div></div>" +
    '<div class="yu-chasse"><img src="' + I.arbo.s + '" alt="' + e(I.arbo.a) + '"><div class="yu-sur"><p>' + e(T.p4) + "</p>" + leg("i", I.arbo) + "</div></div>" +
    '<div class="yu-in"><div class="yu-modra"><div class="geant">Modranecht</div><div class="pres"><div class="trad">mothers’ night<small>Bede, around 725</small></div><div class="yu-texte"><p>' + e(T.p3) + "</p></div></div></div>" +
    '<div class="yu-gravure"><img src="' + I.lindner.s + '" alt="' + e(I.lindner.a) + '">' + leg("ii", I.lindner) + "</div>" +
    '<div class="yu-cartes"><div class="yu-duo"><img src="' + I.buche.s + '" alt="' + e(I.buche.a) + '"><img src="' + I.carte.s + '" alt="' + e(I.carte.a) + '"></div>' +

    '<div class="yu-texte"><p>' + e(T.p5) + '</p><div class="yu-leg"><b>pl. iii</b>' + e(I.buche.a) + '</div><div class="yu-leg"><b>pl. iv</b>' + e(I.carte.a) + "</div></div></div>" +
    '<div class="yu-cycle"><div class="yu-mois"><img src="https://upload.wikimedia.org/wikipedia/commons/2/20/Labors_of_the_months_in_Tres_Riches_Heures_du_Duc_de_Berry1.jpg" alt="The twelve months of Les Très Riches Heures du duc de Berry"><div class="yu-leg"><b>pl. v</b>the whole year, month by month, Les Très Riches Heures</div></div><div class="yu-texte"><p>' + e(T.p6) + "</p></div></div>" +
    '<div class="yu-lum"><h3>hours of daylight in the north of France</h3>' + lumiere() + "</div>" +
    (fiche.length ? '<div class="yu-fiche"><h3>the file</h3>' + fiche.map(function (r) { return "<div><b>" + e(r[0]) + "</b><i></i>" + e(r[1]) + "</div>"; }).join("") + "</div>" : "") +
    '<div class="yu-fin"><p class="t">' + e(T.p7) + '</p><p class="yu-question">' + e(T.q) + "</p>" + "</div></div>";

  var garde = Array.prototype.filter.call(b.children, function (x) { return /etiquettes|meta|folio|suite/.test(x.className); });
  b.innerHTML = h; var pied = document.createElement("div"); pied.className = "yu-pied"; garde.forEach(function (x) { pied.appendChild(x); }); b.appendChild(pied);
  b.className = "billet yule";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
})();
