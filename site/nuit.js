/* mise en page « jól » pour Yule : double page de magazine sur fond noir,
   d'après des mises en page de presse gothique (mot géant derrière l'image, gravures en blanc sur noir) */
(function () {
  var ID = "835871259607826432";
  var b = document.getElementById("p" + ID); if (!b) return;
  var c = b.querySelector(".corps"); if (!c) return;
  var paras = Array.prototype.slice.call(c.querySelectorAll("p")).map(function (p) { return p.textContent.replace(/\s+/g, " ").trim(); });
  function trouve(d) { for (var i = 0; i < paras.length; i++) if (paras[i].indexOf(d) === 0) return paras[i]; return null; }
  var T = { salut: trouve("Gather round"), chapo: trouve("Monday is"), p1: trouve("The word is"), p2: trouve("Nobody really"), p3: trouve("Bede also"), p4: trouve("In Norway"), p5: trouve("A lot of it"), p6: trouve("Modern witches"), p7: trouve("If you want"), q: trouve("Are you doing") };
  for (var k in T) if (!T[k]) return;
  var ims = [];
  Array.prototype.forEach.call(b.querySelectorAll(".une img, .corps img"), function (im) { if (!/Lindner|Wild Hunt|Yule log|God Jul/.test(im.getAttribute("alt") || "")) return; var s = im.currentSrc || im.src; if (!ims.some(function (x) { return x.s === s; })) ims.push({ s: s, a: im.getAttribute("alt") || "" }); });
  if (ims.length < 4) return;
  var I = { lindner: ims[0], arbo: ims[1], buche: ims[2], carte: ims[3] };
  var fiche = [];
  Array.prototype.forEach.call(c.querySelectorAll("p.npf_chat"), function (p) { var bb = p.querySelector("b"), t = p.textContent; if (bb) fiche.push([bb.textContent.replace(/:\s*$/, "").trim(), t.slice(bb.textContent.length).replace(/^\s*:?\s*/, "").trim()]); });
  function e(s) { var d = document.createElement("div"); d.textContent = s; return d.innerHTML; }
  function ini(s) { return '<span class="jo-ini">' + e(s.charAt(0)) + "</span>" + e(s.slice(1)); }
  var TR = "https://upload.wikimedia.org/wikipedia/commons/6/6e/Les_Tr%C3%A8s_Riches_Heures_du_duc_de_Berry_d%C3%A9cembre.jpg";
  var MO = "https://upload.wikimedia.org/wikipedia/commons/2/20/Labors_of_the_months_in_Tres_Riches_Heures_du_Duc_de_Berry1.jpg";

  var css = [
    ".billet.jol{ --lune:#A9CCE3;position:relative;max-width:1120px;margin-bottom:70px;padding:0;border:0;color:var(--encre);font:16px/1.7 'Instrument Sans',sans-serif;background:#0b0708}",
    ".jol p{ margin:0 0 1em}.jol img{ display:block;max-width:100%;height:auto}.jol figure{ margin:0}",
    ".jol .jo-folio{ display:flex;justify-content:space-between;align-items:baseline;padding:22px 0 12px;border-bottom:1px solid #EDE3CF;font:400 15px 'EB Garamond',serif;color:var(--encre)}",
    ".jol .jo-folio b{ font-weight:400;color:var(--rose)}",
    ".jol .jo-ouv{ position:relative;height:760px;overflow:hidden;border-bottom:1px solid #EDE3CF}",
    ".jol .jo-geant{ position:absolute;left:-14px;right:-14px;top:40px;text-align:center;font:400 560px/.8 'UnifrakturMaguntia',serif;color:#EDE3CF;white-space:nowrap}",
    ".jol .jo-gw{ position:absolute;left:50%;bottom:0;width:430px;margin-left:-215px}",
    ".jol .jo-gravure{ display:block;width:100%;filter:invert(1) contrast(1.15) brightness(1.05);mix-blend-mode:difference}",
    ".jol .jo-dw{ position:relative;display:block}.jol .jo-tympan .img{ position:relative}",
    ".jol svg.jo-encre{ position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible;pointer-events:none}",
    ".jol svg.jo-encre path{ fill:none;stroke-width:2.3;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke;stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset 1.1s ease}",
    ".jol .jo-trace svg.jo-encre path{ stroke-dashoffset:0}",
    ".jol .jo-note{ position:absolute;white-space:nowrap;font:400 27px/1 'Princess Sofia',cursive;pointer-events:none;opacity:0;transition:opacity .8s ease .6s}",
    ".jol .jo-trace .jo-note{ opacity:1}",
    ".billet.jol{ overflow-x:clip}",
    ".jol .jo-num{ position:absolute;left:0;top:34px;font:400 120px/.85 'EB Garamond',serif;color:var(--lune)}",
    ".jol .jo-num small{ display:block;font-size:22px;margin-top:10px;color:var(--doux)}",
    ".jol .jo-ouv-texte{ position:absolute;right:0;bottom:36px;width:300px;font-size:14px;line-height:1.6;color:#ddd3c2}",
    ".billet.jol .jo-ouv-texte h1{ margin:0 0 14px;font:400 46px/1 'UnifrakturMaguntia',serif;color:var(--encre)}",
    ".jol .jo-salut{ font:400 30px 'Princess Sofia',cursive;color:var(--rose);margin:0 0 6px}",
    ".jol .jo-ouv-leg{ position:absolute;left:0;bottom:36px;width:220px;font:400 13px/1.4 'EB Garamond',serif;color:var(--doux)}",
    ".jol .jo-ini{ float:left;font:400 64px/.8 'UnifrakturMaguntia',serif;color:var(--rose);margin:6px 10px 0 0}",
    ".jol .jo-page{ display:grid;grid-template-columns:repeat(12,1fr);gap:0 26px;padding:64px 0 0}",
    ".jol .jo-tympan{ grid-column:1/13;margin:0 0 40px}",
    ".jol .jo-tympan .img{ aspect-ratio:1110/640;background:url('" + TR + "') 50% 0/100% auto no-repeat}",
    ".jol .jo-col{ font-size:15px;color:#ddd3c2}",
    ".jol .c1{ grid-column:1/5}.jol .c2{ grid-column:5/9}.jol .c3{ grid-column:9/13}",
    ".jol .jo-leg{ font:400 13px/1.45 'EB Garamond',serif;color:var(--doux);margin-top:10px}",
    ".jol .jo-leg b{ font-weight:400;color:var(--rose);margin-right:6px}",
    ".jol .jo-mot{ font:400 15px/1.5 'EB Garamond',serif;color:var(--doux)}",
    ".jol .jo-mot div{ display:flex;align-items:baseline;gap:14px;border-bottom:1px solid #2e2427;padding:8px 0}",
    ".jol .jo-mot b{ font:400 38px/1 'UnifrakturMaguntia',serif;color:var(--encre);min-width:110px}",
    ".jol .jo-mot div:nth-child(2) b{ color:var(--rose)}",
    ".jol .jo-chasse{ position:relative;margin:80px 0 0;display:grid;grid-template-columns:3fr 1fr;gap:26px;align-items:end}",
    ".jol .jo-chasse .cap{ font:400 17px/1.3 'EB Garamond',serif;text-transform:uppercase;color:var(--encre)}",
    ".jol .jo-modra{ margin:90px 0 0;display:grid;grid-template-columns:repeat(12,1fr);gap:0 26px;align-items:start;border-top:1px solid #EDE3CF;padding-top:26px}",
    ".jol .jo-modra .g{ grid-column:1/8;font:400 118px/.85 'UnifrakturMaguntia',serif;color:var(--encre)}",
    ".jol .jo-modra .g span{ display:block;font:400 40px 'Princess Sofia',cursive;color:var(--rose);margin-top:16px}",
    ".jol .jo-modra .t{ grid-column:9/13;font-size:15px;color:#ddd3c2;padding-top:12px}",
    ".jol .jo-planche{ margin:80px 0 0;display:grid;grid-template-columns:repeat(12,1fr);gap:26px;align-items:start}",
    ".jol .jo-planche .a{ grid-column:1/8}.jol .jo-planche .b{ grid-column:8/13;padding-top:90px}",
    ".jol .jo-planche .b .duo{ display:grid;grid-template-columns:1fr 1.2fr;gap:14px;align-items:end}",
    ".jol .jo-planche .t{ font-size:15px;color:#ddd3c2;margin-top:26px}",
    ".jol .jo-annee{ margin:90px 0 0;display:grid;grid-template-columns:repeat(12,1fr);gap:26px;align-items:end;border-top:1px solid #EDE3CF;padding-top:26px}",
    ".jol .jo-annee .t{ grid-column:1/5;font-size:15px;color:#ddd3c2}",
    ".billet.jol .jo-annee .t h2{ display:block;margin:0 0 20px;font:400 54px/1 'UnifrakturMaguntia',serif;color:var(--encre);letter-spacing:0;text-transform:none}",
    ".billet.jol .jo-annee .t h2::after{ display:none}",
    ".jol .jo-annee .i{ grid-column:5/13}",
    ".jol .jo-fin{ margin:90px 0 0;display:grid;grid-template-columns:repeat(12,1fr);gap:26px;border-top:1px solid #EDE3CF;padding-top:26px}",
    ".jol .jo-fiche{ grid-column:1/6}",
    ".jol .jo-fiche h3{ margin:0 0 10px;font:400 34px 'Princess Sofia',cursive;color:var(--rose)}",
    ".jol .jo-fiche div{ display:flex;justify-content:space-between;gap:16px;border-bottom:1px solid #2e2427;padding:7px 0;font:400 17px 'EB Garamond',serif}",
    ".jol .jo-fiche div b{ font-weight:400;color:var(--rose)}",
    ".jol .jo-fin .t{ grid-column:7/13;font:400 21px/1.4 'EB Garamond',serif;color:var(--encre)}",
    ".jol .jo-question{ font:400 46px/1.15 'Princess Sofia',cursive;color:var(--rose);margin-top:30px}",
    ".jol .etiquettes,.jol .meta,.jol .folio,.jol .suite{ display:flex;flex-wrap:wrap;justify-content:center;gap:6px 14px;margin:30px 0 0;text-align:center}",
    "@media (max-width:860px){",
    " .billet.jol{ padding:0 16px}",
    " .jol .jo-ouv{ height:auto;padding-bottom:20px;display:flex;flex-direction:column}",
    " .jol .jo-num{ order:-1}",
    " .jol .jo-geant{ position:relative;top:0;font-size:200px;margin-top:30px}",
    " .jol .jo-gw{ position:relative;left:auto;width:70%;margin:-120px auto 0}",
    " .jol .jo-note{ font-size:19px}",
    " .jol .jo-num{ position:relative;top:0;font-size:64px;margin-top:20px}",
    " .jol .jo-ouv-texte,.jol .jo-ouv-leg{ position:relative;width:auto;right:auto;bottom:auto;margin-top:20px}",
    " .jol .jo-page,.jol .jo-modra,.jol .jo-planche,.jol .jo-annee,.jol .jo-fin,.jol .jo-chasse{ display:block}",
    " .jol .jo-col,.jol .jo-planche .b{ margin-top:24px;padding-top:0}",
    " .jol .jo-modra .g{ font-size:64px}",
    " .jol .jo-annee .i{ margin-top:24px}",
    " .jol .jo-fin .t{ margin-top:30px}",
    "}"
  ].join("\n");

  var h =
    '<div class="jo-folio"><span>the witching hour</span><span><b>VIII</b> the sky</span><span>no. 08, December</span></div>' +
    '<div class="jo-ouv"><div class="jo-geant" aria-hidden="true">jól</div>' +
    '<div class="jo-num">XXI<small>XII · MMXXVI</small></div>' +
    '<div class="jo-gw" data-d="roi"><img class="jo-gravure" src="' + I.buche.s + '" alt="' + e(I.buche.a) + '"></div>' +
    '<div class="jo-ouv-leg">' + e(I.buche.a) + "</div>" +
    '<div class="jo-ouv-texte"><p class="jo-salut">' + e(T.salut) + '</p><h1>the longest night</h1><p>' + e(T.chapo) + "</p></div></div>" +
    '<div class="jo-page"><figure class="jo-tympan"><div class="img" data-d="ciel" role="img" aria-label="The sky of December, Les Très Riches Heures du duc de Berry"></div><div class="jo-leg"><b>pl. i</b>The sky of December, with Sagittarius, Capricorn and the sun in its chariot. Les Très Riches Heures du duc de Berry, 15th century.</div></figure>' +
    '<div class="jo-col c1"><p>' + ini(T.p1) + "</p></div>" +
    '<div class="jo-col c2"><p>' + ini(T.p2) + "</p></div>" +
    '<div class="jo-col c3"><div class="jo-mot">' + [["giuli", "Old English, 725"], ["jól", "Old Norse"], ["jul", "Norway, Sweden, Denmark"], ["joulu", "Finland"], ["Yule", "English"]].map(function (x) { return "<div><b>" + x[0] + "</b>" + x[1] + "</div>"; }).join("") + "</div></div></div>" +
    '<div class="jo-chasse"><figure><span class="jo-dw" data-d="chasse"><img src="' + I.arbo.s + '" alt="' + e(I.arbo.a) + '"></span><div class="jo-leg"><b>pl. ii</b>' + e(I.arbo.a) + '</div></figure><div class="cap">' + e(T.p4) + "</div></div>" +
    '<div class="jo-modra"><div class="g">Modranecht<span>mothers’ night</span></div><div class="t"><p>' + ini(T.p3) + "</p></div></div>" +
    '<div class="jo-planche"><figure class="a"><span class="jo-dw" data-d="festin"><img src="' + I.lindner.s + '" alt="' + e(I.lindner.a) + '"></span><div class="jo-leg"><b>pl. iii</b>' + e(I.lindner.a) + "</div></figure>" +
    '<div class="b"><div class="duo"><span class="jo-dw" data-d="couronne"><img src="' + I.buche.s + '" alt=""></span><span class="jo-dw" data-d="bouc"><img src="' + I.carte.s + '" alt="' + e(I.carte.a) + '"></span></div><div class="jo-leg"><b>pl. iv</b>' + e(I.carte.a) + '</div><div class="t"><p>' + ini(T.p5) + "</p></div></div></div>" +
    '<div class="jo-annee"><div class="t"><h2>the wheel</h2><p>' + e(T.p6) + '</p></div><figure class="i"><span class="jo-dw" data-d="mois"><img src="' + MO + '" alt="The twelve months of Les Très Riches Heures du duc de Berry"></span><div class="jo-leg"><b>pl. v</b>The whole year, month by month, Les Très Riches Heures du duc de Berry.</div></figure></div>' +
    '<div class="jo-fin">' + (fiche.length ? '<div class="jo-fiche"><h3>the file</h3>' + fiche.map(function (r) { return "<div><b>" + e(r[0]) + "</b><span>" + e(r[1]) + "</span></div>"; }).join("") + "</div>" : "") +
    '<div class="t"><p>' + e(T.p7) + '</p><p class="jo-question">' + e(T.q) + "</p></div></div>";

  var garde = Array.prototype.filter.call(b.children, function (x) { return /etiquettes|meta|folio|suite/.test(x.className); });
  b.innerHTML = h; garde.forEach(function (x) { b.appendChild(x); });
  b.className = "billet jol";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);  /* annotations à l'encre, tracées à la main par-dessus les images */
  var ROSE = "#F2A0B8", CREME = "#EDE3CF";
  var DECO = {
    roi: { ink: ROSE, it: [["etoile", .44, .03, .035], ["etoile", .72, .02, .025], ["etoile", .83, .1, .03], ["lune", .3, .1, .04], ["fleche", -.12, .3, .36, .1, .25], ["note", -.28, .3, "the Yule king", -6], ["cercle", .78, .6, .14, .1], ["fleche", 1.12, .3, .9, .52, -.3], ["note", 1.2, .24, "wassail", 5]] },
    ciel: { ink: ROSE, it: [["cercle", .5, .66, .085, .085], ["fleche", .7, 1.08, .56, .76, .3], ["note", .78, 1.1, "the sun, as low as it goes", -3], ["etoile", .27, .09, .016], ["etoile", .74, .1, .014], ["lune", .96, .3, .018], ["cercle", .17, .58, .075, .06]] },
    chasse: { ink: CREME, it: [["cercle", .43, .86, .05, .05], ["note", .24, .76, "full moon, of course", -4], ["fleche", .3, .8, .38, .85, -.3], ["note", .8, .08, "stay inside", 4], ["fleche", .76, .14, .6, .33, .3], ["etoile", .08, .1, .02], ["etoile", .17, .05, .014], ["etoile", .27, .13, .017], ["lune", .93, .3, .025]] },
    festin: { ink: ROSE, it: [["cercle", .59, .6, .12, .1], ["note", .6, -.1, "the fire, all night", -3], ["fleche", .62, -.05, .6, .46, .15], ["etoile", .02, -.04, .03], ["lune", .97, -.04, .03], ["etoile", .9, .02, .018]] },
    couronne: { ink: ROSE, it: [["etoile", .3, .02, .06], ["etoile", .72, .0, .05], ["etoile", .52, -.07, .04]] },
    bouc: { ink: ROSE, it: [["note", .45, -.32, "the julbock", -5], ["fleche", .45, -.22, .42, .4, -.3], ["cercle", .4, .6, .22, .16]] },
    mois: { ink: ROSE, it: [["cercle", .875, .835, .14, .1], ["fleche", .7, 1.09, .8, .93, -.3], ["note", .62, 1.12, "we are here", -3], ["etoile", .02, -.03, .022], ["lune", .99, -.03, .024]] }
  };
  function rng(n) { return function () { n = (n * 16807) % 2147483647; return (n - 1) / 2147483646; }; }
  function f(v) { return v.toFixed(1); }
  function lisse(p) {
    var d = "M" + f(p[0][0]) + " " + f(p[0][1]);
    for (var i = 0; i < p.length - 1; i++) {
      var a = p[i - 1] || p[i], b0 = p[i], c1 = p[i + 1], d1 = p[i + 2] || c1;
      d += " C" + f(b0[0] + (c1[0] - a[0]) / 6) + " " + f(b0[1] + (c1[1] - a[1]) / 6) + " " + f(c1[0] - (d1[0] - b0[0]) / 6) + " " + f(c1[1] - (d1[1] - b0[1]) / 6) + " " + f(c1[0]) + " " + f(c1[1]);
    }
    return d;
  }
  function trace(cle, cible) {
    var D = DECO[cle]; if (!D || cible.querySelector("svg.jo-encre")) return;
    var W = 1000, H = Math.round(1000 * cible.offsetHeight / Math.max(1, cible.offsetWidth)), R = rng(cle.length * 7919 + 13);
    var j = function (v) { return (R() - .5) * v; }, paths = [];
    D.it.forEach(function (o) {
      var t = o[0];
      if (t === "cercle") {
        var cx = o[1] * W, cy = o[2] * H, rx = o[3] * W, ry = o[4] * W, a0 = -2 + j(1), n = 34, pts = [];
        for (var i = 0; i <= n; i++) { var a = a0 + i / n * Math.PI * 2 * 1.13, k = 1 + .05 * Math.sin(a * 2 + R()) + j(.04) + i / n * .08; pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]); }
        paths.push(lisse(pts));
      } else if (t === "fleche") {
        var x1 = o[1] * W, y1 = o[2] * H, x2 = o[3] * W, y2 = o[4] * H, dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy);
        var qx = (x1 + x2) / 2 - dy * o[5], qy = (y1 + y2) / 2 + dx * o[5];
        paths.push("M" + f(x1) + " " + f(y1) + " Q" + f(qx) + " " + f(qy) + " " + f(x2) + " " + f(y2));
        var ang = Math.atan2(y2 - qy, x2 - qx), h = Math.min(26, L * .2);
        [-.5, .5].forEach(function (s) { paths.push("M" + f(x2 - Math.cos(ang + s) * h) + " " + f(y2 - Math.sin(ang + s) * h) + " L" + f(x2) + " " + f(y2)); });
      } else if (t === "etoile") {
        var sx = o[1] * W, sy = o[2] * H, r = o[3] * W, p = [];
        [0, 2, 4, 1, 3, 0].forEach(function (q) { var a = -Math.PI / 2 + q * Math.PI * 2 / 5 + j(.15); p.push(f(sx + Math.cos(a) * r * (1 + j(.15))) + " " + f(sy + Math.sin(a) * r * (1 + j(.15)))); });
        paths.push("M" + p.join(" L"));
      } else if (t === "lune") {
        var mx = o[1] * W, my = o[2] * H, m = o[3] * W;
        paths.push("M" + f(mx + m * .3) + " " + f(my - m * .95) + " A" + f(m) + " " + f(m) + " 0 1 0 " + f(mx + m * .3) + " " + f(my + m * .95) + " A" + f(m * .72) + " " + f(m * .9) + " 0 0 1 " + f(mx + m * .3) + " " + f(my - m * .95));
      } else if (t === "note") {
        var sp = document.createElement("span"); sp.className = "jo-note"; sp.textContent = o[3];
        sp.style.cssText = "left:" + o[1] * 100 + "%;top:" + o[2] * 100 + "%;color:" + D.ink + ";transform:translate(-50%,-50%) rotate(" + o[4] + "deg)";
        cible.appendChild(sp);
      }
    });
    var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "jo-encre"); svg.setAttribute("viewBox", "0 0 " + W + " " + H); svg.setAttribute("preserveAspectRatio", "none"); svg.setAttribute("aria-hidden", "true");
    svg.innerHTML = paths.map(function (d, i) { return '<path pathLength="1" filter="url(#jo-rugueux)" stroke="' + D.ink + '" style="transition-delay:' + (i * .18).toFixed(2) + 's" d="' + d + '"/>'; }).join("");
    cible.appendChild(svg);
    if ("IntersectionObserver" in window) {
      var ob = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { cible.classList.add("jo-trace"); ob.disconnect(); } }); }, { threshold: .3 });
      ob.observe(cible);
    } else cible.classList.add("jo-trace");
  }
  var filtre = document.createElement("div");
  filtre.innerHTML = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="jo-rugueux"><feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="3"/></filter></svg>';
  b.appendChild(filtre.firstChild);
  Array.prototype.forEach.call(b.querySelectorAll("[data-d]"), function (el) {
    var im = el.querySelector("img");
    var go = function () { trace(el.getAttribute("data-d"), el); };
    if (!im || im.complete) setTimeout(go, 60); else im.addEventListener("load", go);
  });
})();
