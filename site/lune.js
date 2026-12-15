/* mise en page « lune » : Pamela Colman Smith, construite autour de la carte XVIII */
(function () {
  var ID = "835817889976238080";
  var b = document.getElementById("p" + ID);
  if (!b) return;
  var c = b.querySelector(".corps"); if (!c) return;

  /* textes du billet, repris tels quels */
  var paras = Array.prototype.slice.call(c.querySelectorAll("p")).map(function (p) { return p.textContent.replace(/\s+/g, " ").trim(); });
  function trouve(debut) { for (var i = 0; i < paras.length; i++) if (paras[i].indexOf(debut) === 0) return paras[i]; return null; }
  var T = { salut: trouve("Gather round"), chapo: trouve("If you own"), p1: trouve("Her name was"), p2: trouve("She studied"), p3: trouve("In 1909"), p4: trouve("Before her"), p5: trouve("If you look"), p6: trouve("She never made"), p7: trouve("For most of"), p8: trouve("Honestly"), q: trouve("So, Rider") };
  for (var k in T) if (!T[k]) return; /* si le texte a changé, on garde la mise en page par défaut */

  /* images du billet dans leur ordre d'origine */
  var srcs = [];
  Array.prototype.forEach.call(b.querySelectorAll(".une img, .corps img"), function (im) { var s = im.currentSrc || im.src; if (srcs.indexOf(s) < 0) srcs.push(s); });
  if (srcs.length < 5) return;
  var IM = { magicien: srcs[0], portrait: srcs[1], pretresse: srcs[2], lune: srcs[3], epees: srcs[4] };

  function e(s) { var d = document.createElement("div"); d.textContent = s; return d.innerHTML; }
  function lett(s) { return '<span class="ln-lett">' + e(s.charAt(0)) + "</span>" + e(s.slice(1)); }

  var css = [
    ".billet.lune{ --lune:#A9CCE3;--or:#D9B45A;position:relative;max-width:1120px;padding:0 50px 120px;margin-bottom:60px;border:0;overflow:hidden;font:16px/1.75 'Instrument Sans',sans-serif;color:var(--encre)}",
    ".lune p{ margin:0 0 1em}",
    ".lune img{ display:block;max-width:100%;height:auto}",
    "@keyframes ln-scint{ 0%,100%{ opacity:.25}50%{ opacity:.55}}",
    ".lune .ln-ciel{ position:absolute;inset:0;pointer-events:none;background-image:radial-gradient(1px 1px at 30px 40px,rgba(237,227,207,.7),transparent),radial-gradient(1px 1px at 170px 120px,rgba(169,204,227,.6),transparent),radial-gradient(1.4px 1.4px at 260px 260px,rgba(237,227,207,.8),transparent),radial-gradient(1px 1px at 90px 300px,rgba(242,160,184,.5),transparent);background-size:320px 320px;animation:ln-scint 6s ease-in-out infinite}",
    ".lune .ln-ruban{ position:absolute;top:0;right:60px;width:30px;height:180px;background:linear-gradient(90deg,#7d1d27,#a32b37 45%,#7d1d27);clip-path:polygon(0 0,100% 0,100% 100%,50% 86%,0 100%);z-index:3}",
    ".lune .ln-ruban::after{ content:'';position:absolute;left:6px;right:6px;top:0;bottom:24px;border-left:1px dashed rgba(255,220,200,.35);border-right:1px dashed rgba(255,220,200,.35)}",
    ".lune .ln-constel{ position:absolute;pointer-events:none;color:var(--lune);opacity:.55}",
    ".lune .ln-c1{ left:20px;top:560px;width:220px}.lune .ln-c2{ right:110px;top:150px;width:180px}",
    ".lune .ln-phases{ display:flex;justify-content:center;gap:22px;padding:34px 0 0}",
    ".lune .ln-phases i{ width:14px;height:14px;border-radius:50%;border:1px solid var(--lune);position:relative;overflow:hidden}",
    ".lune .ln-phases i::after{ content:'';position:absolute;inset:0;background:var(--lune);border-radius:50%}",
    ".lune .ln-phases i:nth-child(1)::after{ transform:translateX(100%)}.lune .ln-phases i:nth-child(2)::after{ transform:translateX(70%)}.lune .ln-phases i:nth-child(3)::after{ transform:translateX(45%)}.lune .ln-phases i:nth-child(4)::after{ transform:translateX(20%)}",
    ".lune .ln-phases i:nth-child(6)::after{ transform:translateX(-20%)}.lune .ln-phases i:nth-child(7)::after{ transform:translateX(-45%)}.lune .ln-phases i:nth-child(8)::after{ transform:translateX(-70%)}.lune .ln-phases i:nth-child(9)::after{ transform:translateX(-100%)}",
    ".lune .ln-phases i:nth-child(5){ box-shadow:0 0 14px 2px rgba(169,204,227,.6)}",
    ".lune .ln-rub{ text-align:center;margin-top:14px;font:400 12px 'EB Garamond',serif;letter-spacing:.42em;text-transform:uppercase;color:var(--doux)}",
    ".lune .ln-rub b{ font-weight:400;color:var(--rose)}",
    ".lune .ln-ouv{ display:grid;grid-template-columns:1fr 400px 1fr;align-items:center;gap:0 50px;margin-top:40px}",
    ".lune .ln-carte{ position:relative;transform:rotate(-2.5deg)}",
    ".lune .ln-carte::before{ content:'';position:absolute;inset:-120px;background:radial-gradient(circle at 50% 48%,rgba(217,180,90,.22),rgba(242,160,184,.06) 40%,transparent 66%);z-index:-1}",
    ".lune .ln-carte img{ border-radius:14px;box-shadow:0 0 0 1px rgba(237,227,207,.2),0 50px 90px rgba(0,0,0,.8)}",
    ".lune .ln-co{ position:absolute;width:44px;height:44px;border:1px solid var(--or);opacity:.8}",
    ".lune .ln-co::after{ content:'';position:absolute;width:6px;height:6px;background:var(--or);transform:rotate(45deg)}",
    ".lune .ln-hg{ left:-26px;top:-26px;border-right:0;border-bottom:0}.lune .ln-hg::after{ left:-4px;top:-4px}",
    ".lune .ln-hd{ right:-26px;top:-26px;border-left:0;border-bottom:0}.lune .ln-hd::after{ right:-4px;top:-4px}",
    ".lune .ln-bg{ left:-26px;bottom:-26px;border-right:0;border-top:0}.lune .ln-bg::after{ left:-4px;bottom:-4px}",
    ".lune .ln-bd{ right:-26px;bottom:-26px;border-left:0;border-top:0}.lune .ln-bd::after{ right:-4px;bottom:-4px}",
    ".lune .ln-cote{ font:400 13px/1.5 'EB Garamond',serif;letter-spacing:.22em;text-transform:uppercase;color:var(--doux)}",
    ".lune .ln-cote span{ display:block;font:400 150px/.85 'EB Garamond',serif;letter-spacing:0;color:var(--lune);margin-bottom:14px;text-shadow:0 0 40px rgba(169,204,227,.25)}",
    ".lune .ln-cote.g{ text-align:right}",
    ".billet.lune h1.ln-titre{ font:400 92px/.95 'UnifrakturMaguntia',serif;text-align:center;margin:70px 0 0;color:var(--encre)}",
    ".lune .ln-sous{ text-align:center;margin-top:20px;font:400 15px 'EB Garamond',serif;letter-spacing:.36em;text-transform:uppercase;color:var(--lune)}",
    ".lune .ln-croissant{ display:block;width:26px;height:26px;margin:28px auto 0;border-radius:50%;box-shadow:-6px 4px 0 0 var(--or);transform:rotate(-20deg)}",
    ".lune .ln-tranche{ position:relative;height:200px;margin:90px -50px 50px;background-repeat:no-repeat;background-size:100% auto;-webkit-mask:linear-gradient(90deg,transparent,#000 18%,#000 82%,transparent),linear-gradient(transparent,#000 20%,#000 80%,transparent);-webkit-mask-composite:source-in;mask:linear-gradient(90deg,transparent,#000 18%,#000 82%,transparent) intersect,linear-gradient(transparent,#000 20%,#000 80%,transparent);opacity:.92}",
    ".lune .ln-etiq{ display:flex;align-items:center;gap:16px;margin:-30px 0 40px;font:400 12px 'EB Garamond',serif;letter-spacing:.4em;text-transform:uppercase;color:var(--doux)}",
    ".lune .ln-etiq::before,.lune .ln-etiq::after{ content:'';flex:1;height:1px;background:linear-gradient(90deg,transparent,var(--filet) 30%,var(--filet) 70%,transparent)}",
    ".lune .ln-etiq b{ font-weight:400;color:var(--rose)}",
    ".lune .ln-etiq svg{ width:16px;height:16px;color:var(--or);flex:none}",
    ".lune .ln-sect{ display:grid;grid-template-columns:repeat(12,1fr);gap:0 28px}",
    ".billet.lune .ln-sect h2{ display:block;grid-column:1/5;font:400 54px/1 'UnifrakturMaguntia',serif;margin:0;color:var(--encre);letter-spacing:0;text-transform:none}",
    ".billet.lune .ln-sect h2::after{ display:none}",
    ".lune .ln-sect h2 small{ display:block;font:400 13px 'EB Garamond',serif;letter-spacing:.3em;text-transform:uppercase;color:var(--rose);margin-bottom:14px}",
    ".lune .ln-t{ grid-column:6/11;grid-row:1/5}",
    ".lune .ln-t > p{ color:#ddd3c2}",
    ".lune .ln-n{ grid-column:11/13;grid-row:1/5;font:400 14px/1.5 'EB Garamond',serif;color:var(--doux);border-left:1px solid var(--filet);padding-left:16px}",
    ".lune .ln-n p{ margin:0 0 22px}.lune .ln-n b{ display:block;font:400 26px 'EB Garamond',serif;color:var(--lune)}",
    ".lune .ln-n b::before{ content:'';display:inline-block;width:11px;height:11px;border-radius:50%;border:1px solid var(--lune);margin-right:10px;vertical-align:5px;box-sizing:border-box}",
    ".lune .ln-n b[data-g=c]::before{ box-shadow:inset -4px 0 0 var(--lune)}",
    ".lune .ln-n b[data-g=d]::before{ background:linear-gradient(90deg,transparent 50%,var(--lune) 50%)}",
    ".lune .ln-n b[data-g=g]::before{ box-shadow:inset 3px 0 0 var(--fond);background:var(--lune)}",
    ".lune .ln-n b[data-g=p]::before{ background:var(--lune);box-shadow:0 0 8px rgba(169,204,227,.6)}",
    ".lune .ln-n b[data-g=w]::before{ box-shadow:inset 4px 0 0 var(--lune)}",
    ".lune .ln-salut{ font:400 40px 'Princess Sofia',cursive;color:var(--rose);margin:0 0 4px}",
    ".lune .ln-chapo{ font:400 29px/1.28 'EB Garamond',serif;color:var(--encre)}",
    ".lune .ln-premier::first-line{ font-variant:small-caps;letter-spacing:.06em;color:var(--encre)}",
    ".lune .ln-lett{ float:left;font:400 86px/.78 'UnifrakturMaguntia',serif;color:var(--rose);margin:8px 12px 0 0;text-shadow:0 0 24px rgba(242,160,184,.4)}",
    ".lune .ln-portrait{ grid-column:1/5;margin-top:40px;position:relative}",
    ".lune .ln-portrait img{ filter:grayscale(1) sepia(.25) contrast(1.05);border-radius:200px 200px 6px 6px;box-shadow:0 0 0 1px rgba(237,227,207,.15)}",
    ".lune .ln-arche{ position:absolute;left:-12px;right:-12px;top:-12px;height:calc(100% - 22px);border:1px solid rgba(217,180,90,.45);border-radius:220px 220px 10px 10px;pointer-events:none}",
    ".lune .ln-astre{ position:absolute;width:3px;height:3px;border-radius:50%;background:#f3ead0;box-shadow:0 0 6px 2px rgba(243,234,208,.45)}.lune .ln-astre.p{ width:2px;height:2px}",
    ".lune .ln-etoile{ position:absolute;color:var(--or);font-size:14px;font-style:normal}",
    ".lune .ln-leg{ margin-top:10px;font:400 13px 'EB Garamond',serif;letter-spacing:.08em;color:var(--doux)}",
    ".lune .ln-leg b{ font-weight:400;letter-spacing:.24em;color:var(--rose);margin-right:8px;font-size:11px;text-transform:uppercase}",
    ".lune .ln-fiche{ grid-column:1/5;margin-top:34px;padding:34px 24px 22px;position:relative;border-radius:14px;border:1px solid rgba(217,180,90,.5);box-shadow:inset 0 0 0 5px var(--fond),inset 0 0 0 6px rgba(217,180,90,.25);background:linear-gradient(rgba(169,204,227,.05),transparent)}",
    ".lune .ln-fiche::before{ content:'0';position:absolute;top:10px;left:0;right:0;text-align:center;font:400 14px 'EB Garamond',serif;letter-spacing:.3em;color:var(--or)}",
    ".lune .ln-fiche::after{ content:'the artist';display:block;margin-top:14px;padding-top:8px;border-top:1px solid rgba(217,180,90,.35);text-align:center;font:400 12px 'EB Garamond',serif;letter-spacing:.4em;text-transform:uppercase;color:var(--or)}",
    ".lune .ln-fiche h3{ margin:0 0 10px;text-align:center;font:400 34px 'Princess Sofia',cursive;color:var(--rose)}",
    ".lune .ln-fiche div{ display:flex;align-items:baseline;gap:8px;padding:4px 0;font:400 15px 'EB Garamond',serif}",
    ".lune .ln-fiche div b{ font-weight:400;font-size:11px;letter-spacing:.24em;text-transform:uppercase;color:var(--doux)}",
    ".lune .ln-fiche div i{ flex:1;border-bottom:1px dotted rgba(185,173,164,.35)}",
    ".lune .ln-cit{ grid-column:1/13;margin:80px 0 70px;text-align:center}",
    ".lune .ln-lunep{ position:relative;width:90px;height:90px;margin:0 auto 40px;border-radius:50%;background:radial-gradient(circle at 38% 38%,#f3ead0,#d9c58e 60%,#a88f52);box-shadow:0 0 60px rgba(217,180,90,.35)}",
    ".lune .ln-lunep::after{ content:'';position:absolute;inset:-34px;border-radius:50%;background:repeating-conic-gradient(rgba(217,180,90,.5) 0 1.2deg,transparent 1.2deg 15deg);-webkit-mask:radial-gradient(circle,transparent 52%,#000 53%,#000 70%,transparent 71%);mask:radial-gradient(circle,transparent 52%,#000 53%,#000 70%,transparent 71%)}",
    ".lune .ln-cit q{ display:block;font:400 66px/1.05 'EB Garamond',serif;color:var(--encre);quotes:none;max-width:900px;margin:0 auto}",
    ".lune .ln-cit span{ display:block;margin-top:18px;font:400 28px 'Princess Sofia',cursive;color:var(--rose)}",
    ".lune .ln-tirage{ grid-column:1/13;position:relative;display:grid;grid-template-columns:repeat(3,250px);justify-content:center;gap:50px;margin:30px 0 20px}",
    ".lune .ln-tirage figure{ margin:0;text-align:center}",
    ".lune .ln-tirage img{ border-radius:12px;box-shadow:0 0 0 1px rgba(237,227,207,.18),0 30px 60px rgba(0,0,0,.7)}",
    ".lune .ln-tirage figure:nth-of-type(1){ transform:rotate(-3deg)}.lune .ln-tirage figure:nth-of-type(3){ transform:rotate(3deg)}",
    ".lune .ln-pos{ margin-top:18px;font:400 12px 'EB Garamond',serif;letter-spacing:.4em;text-transform:uppercase;color:var(--rose)}",
    ".lune .ln-nom{ font:400 26px 'UnifrakturMaguntia',serif;color:var(--encre);margin-top:4px}",
    ".lune .ln-fil{ position:absolute;left:12%;right:12%;top:-34px;height:60px;width:76%;pointer-events:none;color:var(--or)}",
    ".lune .ln-loupes{ grid-column:1/13;display:grid;grid-template-columns:repeat(12,1fr);gap:0 28px;margin:70px 0 10px;align-items:center}",
    ".lune .ln-loupe{ position:relative;grid-column:2/6;aspect-ratio:1}",
    ".lune .ln-verre{ position:absolute;inset:26px;border-radius:50%;background-repeat:no-repeat;box-shadow:inset 0 0 40px rgba(0,0,0,.45),0 0 0 1px var(--or),0 0 60px rgba(217,180,90,.15)}",
    ".lune .ln-loupe svg{ position:absolute;inset:0;width:100%;height:100%;color:var(--or)}",
    ".lune .ln-loupe-t{ grid-column:7/12}",
    ".lune .ln-loupe-t h4{ margin:0 0 12px;font:400 13px 'EB Garamond',serif;letter-spacing:.34em;text-transform:uppercase;color:var(--rose)}",
    ".lune .ln-loupe-t p{ font:400 30px/1.25 'EB Garamond',serif;color:var(--encre)}",
    ".lune .ln-question{ text-align:center;font:400 46px/1.2 'Princess Sofia',cursive;color:var(--rose);margin:60px 0 0}",
    ".lune .ln-sceau{ width:92px;height:92px;margin:46px auto 0;border-radius:50%;position:relative;background:radial-gradient(circle at 35% 30%,#c4454f,#8c1e29 55%,#5e1119);box-shadow:0 0 0 4px #7a1a24,0 0 0 7px rgba(122,26,36,.55),0 10px 20px rgba(0,0,0,.6);display:grid;place-items:center;transform:rotate(-8deg)}",
    ".lune .ln-sceau::before{ content:'';position:absolute;inset:9px;border-radius:50%;border:1px solid rgba(255,200,190,.35)}",
    ".lune .ln-sceau span{ font:400 26px 'UnifrakturMaguntia',serif;color:#f1c7c0;text-shadow:0 -1px 0 rgba(0,0,0,.4)}",
    ".lune .ln-sceau-leg{ text-align:center;margin-top:12px;font:400 11px 'EB Garamond',serif;letter-spacing:.34em;text-transform:uppercase;color:var(--doux)}",
    "@keyframes ln-flamme{ 0%,100%{ transform:scale(1) rotate(-1deg)}30%{ transform:scale(1.06,1.12) rotate(2deg)}60%{ transform:scale(.96,1.04) rotate(-2deg)}}",
    ".lune .ln-bougie{ display:block;margin:60px auto 0;width:4px;height:40px;background:linear-gradient(var(--encre),#bfb3a0);border-radius:2px;position:relative}",
    ".lune .ln-bougie::before{ content:'';position:absolute;left:-5px;top:-22px;width:14px;height:22px;border-radius:50%/60% 60% 40% 40%;background:radial-gradient(circle at 50% 70%,#fff4c2,#f1b24a 55%,rgba(241,120,40,0) 75%);box-shadow:0 0 40px 12px rgba(241,178,74,.25);animation:ln-flamme 1.6s ease-in-out infinite;transform-origin:50% 100%}",
    ".lune .etiquettes,.lune .meta,.lune .folio,.lune .suite{ position:relative;text-align:center;margin-top:30px}",
    ".lune .etiquettes a{ display:inline-block;margin:3px 6px;color:var(--doux)}",
    ".lune .etiquettes,.lune .meta{ display:flex;flex-wrap:wrap;justify-content:center}",
    "@media (max-width:860px){",
    " .billet.lune{ padding:0 18px 80px}",
    " .lune .ln-ruban{ right:16px;height:110px;width:22px}",
    " .lune .ln-constel{ display:none}",
    " .lune .ln-ouv{ grid-template-columns:1fr 1fr;gap:20px 18px}",
    " .lune .ln-carte{ grid-column:1/3;grid-row:1;width:72%;margin:20px auto 0}",
    " .lune .ln-cote{ grid-row:2;font-size:10px;letter-spacing:.14em}.lune .ln-cote span{ font-size:64px;margin-bottom:6px}",
    " .lune .ln-cote.g{ text-align:left}.lune .ln-cote:not(.g){ text-align:right}",
    " .billet.lune h1.ln-titre{ font-size:40px;margin-top:40px}",
    " .lune .ln-phases{ gap:11px;padding-top:24px}.lune .ln-phases i{ width:11px;height:11px}",
    " .lune .ln-rub{ font-size:10px;letter-spacing:.24em;padding:0 30px}",
    " .lune .ln-sous{ font-size:11px;letter-spacing:.2em}",
    " .lune .ln-tranche{ height:96px;margin:56px -18px 40px}",
    " .lune .ln-etiq{ letter-spacing:.24em}",
    " .lune .ln-sect{ display:block}",
    " .billet.lune .ln-sect h2{ font-size:40px;margin-bottom:22px}",
    " .lune .ln-n{ border-left:0;border-top:1px solid var(--filet);padding:16px 0 0;margin-top:10px;display:flex;gap:24px}",
    " .lune .ln-n b{ font-size:22px}",
    " .lune .ln-portrait{ width:80%;margin:40px auto 0}",
    " .lune .ln-cit q{ font-size:38px}",
    " .lune .ln-tirage{ grid-template-columns:repeat(3,1fr);gap:12px}",
    " .lune .ln-nom{ font-size:15px}.lune .ln-pos{ font-size:9px;letter-spacing:.18em}",
    " .lune .ln-fil{ display:none}",
    " .lune .ln-loupes{ display:block}.lune .ln-loupe{ width:80%;margin:0 auto 24px}",
    " .lune .ln-loupe-t p{ font-size:24px}",
    " .lune .ln-question{ font-size:34px}",
    "}"
  ].join("\n");

  function astrolabe() {
    var s = '<svg viewBox="0 0 400 400" aria-hidden="true"><circle cx="200" cy="200" r="196" fill="none" stroke="currentColor" stroke-width="1"/><circle cx="200" cy="200" r="182" fill="none" stroke="currentColor" stroke-width=".6" opacity=".6"/>';
    for (var k = 0; k < 72; k++) { var a = k * 5 * Math.PI / 180, r1 = k % 6 ? 186 : 180; s += '<line x1="' + (200 + Math.cos(a) * r1).toFixed(1) + '" y1="' + (200 + Math.sin(a) * r1).toFixed(1) + '" x2="' + (200 + Math.cos(a) * 196).toFixed(1) + '" y2="' + (200 + Math.sin(a) * 196).toFixed(1) + '" stroke="currentColor" stroke-width=".8"/>'; }
    ["☽", "", "☾", ""].forEach(function (g, i) { var a = (i * 90 - 90) * Math.PI / 180; if (!g) { s += '<circle cx="' + (200 + Math.cos(a) * 172).toFixed(1) + '" cy="' + (200 + Math.sin(a) * 172).toFixed(1) + '" r="2.4" fill="currentColor"/>'; return; } s += '<text x="' + (200 + Math.cos(a) * 172).toFixed(1) + '" y="' + (205 + Math.sin(a) * 172).toFixed(1) + '" font-size="14" text-anchor="middle" fill="currentColor">' + g + "</text>"; });
    return s + "</svg>";
  }
  function constel(cl, pts) {
    var s = '<svg class="ln-constel ' + cl + '" viewBox="0 0 220 160" aria-hidden="true"><polyline fill="none" stroke="currentColor" stroke-width=".7" stroke-dasharray="2 3" points="' + pts.map(function (p) { return p.join(","); }).join(" ") + '"/>';
    pts.forEach(function (p, i) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (i % 3 ? 1.8 : 2.8) + '" fill="currentColor"/>'; });
    return s + "</svg>";
  }
  var TRI = {
    air: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2L14.5 14H1.5Z M3.5 10H12.5" fill="none" stroke="currentColor" stroke-width="1"/></svg>',
    feu: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2L14.5 14H1.5Z" fill="none" stroke="currentColor" stroke-width="1"/></svg>',
    eau: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 14L14.5 2H1.5Z" fill="none" stroke="currentColor" stroke-width="1"/></svg>'
  };
  function etiq(n, nom, el) { return '<div class="ln-etiq">' + TRI[el] + n + ' · <b>' + nom + "</b>" + TRI[el] + "</div>"; }
  function tranche(pos) { return '<div class="ln-tranche" style="background-image:url(' + IM.lune + ');background-position:0 ' + pos + '"></div>'; }
  function note(g, an, txt) { return '<p><b data-g="' + g + '">' + an + "</b>" + txt + "</p>"; }

  var h =
    '<div class="ln-ciel"></div><div class="ln-ruban"></div>' +
    constel("ln-c1", [[10, 120], [50, 96], [92, 104], [130, 60], [170, 70], [206, 22]]) + constel("ln-c2", [[14, 30], [60, 52], [80, 100], [130, 112], [170, 80], [200, 130]]) +
    '<div class="ln-phases" aria-hidden="true">' + "<i></i>".repeat(9) + "</div>" +
    '<div class="ln-rub"><b>III</b> · the arcana · a room of the midnight coven</div>' +
    '<div class="ln-ouv"><div class="ln-cote g"><span>XVIII</span>the moon<br>card eighteen</div><div class="ln-carte"><img src="' + IM.lune + '" alt="The Moon, Pamela Colman Smith, 1909"><i class="ln-co ln-hg"></i><i class="ln-co ln-hd"></i><i class="ln-co ln-bg"></i><i class="ln-co ln-bd"></i></div><div class="ln-cote"><span>78</span>cards drawn<br>in six months</div></div>' +
    '<h1 class="ln-titre">the woman who drew<br>your tarot deck</h1><div class="ln-sous">on Pixie, the moon, and 78 cards</div><i class="ln-croissant"></i>' +
    tranche("36%") + etiq("i", "the woman", "air") +
    '<div class="ln-sect"><h2><small>part one</small>her friends called her Pixie</h2>' +
    '<div class="ln-t"><p class="ln-salut">' + e(T.salut) + '</p><p class="ln-chapo">' + e(T.chapo) + '</p><p class="ln-premier">' + lett(T.p1) + "</p><p>" + e(T.p2) + "</p></div>" +
    '<div class="ln-n">' + note("n", "1878", "born in London") + note("c", "1907", "her watercolours shown by Stieglitz in New York") + "</div>" +
    '<div class="ln-portrait"><i class="ln-arche"></i><i class="ln-astre" style="left:-24px;top:46px"></i><i class="ln-astre" style="right:-26px;top:96px"></i><i class="ln-astre p" style="right:-14px;top:30px"></i><i class="ln-etoile" style="left:50%;top:-34px;margin-left:-6px">☽</i><img src="' + IM.portrait + '" alt="Pamela Colman Smith, around 1912"><div class="ln-leg"><b>pl. i</b>Pixie, around 1912</div></div>' +
    '<div class="ln-fiche"><h3>the file</h3>' + [["name", "Pamela Colman Smith"], ["also called", "Pixie"], ["born", "London, 1878"], ["drew", "78 cards, 1909"], ["signature", "PCS"], ["died", "Bude, 1951"]].map(function (r) { return "<div><b>" + r[0] + "</b><i></i>" + r[1] + "</div>"; }).join("") + "</div></div>" +
    tranche("63%") + etiq("ii", "the cards", "feu") +
    '<div class="ln-sect"><h2><small>part two</small>78 cards in six months</h2>' +
    '<div class="ln-t"><p>' + e(T.p3) + "</p><p>" + e(T.p4) + "</p></div>" +
    '<div class="ln-n">' + note("d", "1909", "the deck is printed by Rider in London") + note("g", "22 + 56", "major and minor cards, all with a scene") + "</div>" +
    '<div class="ln-cit"><div class="ln-lunep"></div><q>“a big job for very little cash”</q><span>Pixie, in a letter to Stieglitz, 1909</span></div>' +
    '<div class="ln-tirage"><svg class="ln-fil" viewBox="0 0 600 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 50 Q150 0 300 22 T600 50" fill="none" stroke="currentColor" stroke-width=".8"/><circle cx="0" cy="50" r="3" fill="currentColor"/><circle cx="300" cy="22" r="3" fill="currentColor"/><circle cx="600" cy="50" r="3" fill="currentColor"/></svg>' +
    '<figure><img src="' + IM.magicien + '" alt="The Magician"><div class="ln-pos">the beginning</div><div class="ln-nom">the Magician</div></figure>' +
    '<figure><img src="' + IM.pretresse + '" alt="The High Priestess"><div class="ln-pos">the work</div><div class="ln-nom">the High Priestess</div></figure>' +
    '<figure><img src="' + IM.epees + '" alt="Three of Swords"><div class="ln-pos">the end</div><div class="ln-nom">Three of Swords</div></figure></div>' +
    '<div class="ln-loupes"><div class="ln-loupe">' + astrolabe() + '<div class="ln-verre" style="background-image:url(' + IM.epees + ');background-size:420% auto;background-position:97% 97%"></div></div><div class="ln-loupe-t"><h4>look closer</h4><p>' + e(T.p5) + '</p><div class="ln-leg"><b>pl. v</b>the corner of the Three of Swords</div></div></div></div>' +
    tranche("86%") + etiq("iii", "the name", "eau") +
    '<div class="ln-sect"><h2><small>part three</small>spinster of independent means</h2>' +
    '<div class="ln-t"><p>' + e(T.p6) + "</p><p>" + e(T.p7) + "</p><p>" + e(T.p8) + "</p></div>" +
    '<div class="ln-n">' + note("w", "1951", "dies in Bude, Cornwall") + note("p", "today", "the Waite-Smith tarot") + "</div></div>" +
    '<p class="ln-question">' + e(T.q) + "</p>" +
    '<div class="ln-sceau"><span>PCS</span></div><div class="ln-sceau-leg">sealed for the midnight coven</div><i class="ln-bougie"></i>';

  /* on remplace le contenu, on garde tags, date, liens de fin */
  var garde = Array.prototype.filter.call(b.children, function (x) { return /etiquettes|meta|folio|suite/.test(x.className); });
  b.innerHTML = h;
  garde.forEach(function (x) { b.appendChild(x); });
  b.className = "billet lune";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
})();
