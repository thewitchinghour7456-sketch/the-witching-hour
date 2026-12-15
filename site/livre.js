/* mise en page « livre » : planches et ornements d'Ivan Bilibin */
(function () {
  var W = "https://upload.wikimedia.org/wikipedia/commons/";
  var FIN1 = W + "e/ef/%D0%9F%D0%B5%D1%80%D1%8B%D1%88%D0%BA%D0%BE_%D0%A4%D0%B8%D0%BD%D0%B8%D1%81%D1%82%D0%B0_%D0%AF%D1%81%D0%BD%D0%B0-%D0%A1%D0%BE%D0%BA%D0%BE%D0%BB%D0%B0_1.jpg";
  var FIN3 = W + "7/76/%D0%9F%D0%B5%D1%80%D1%8B%D1%88%D0%BA%D0%BE_%D0%A4%D0%B8%D0%BD%D0%B8%D1%81%D1%82%D0%B0_%D0%AF%D1%81%D0%BD%D0%B0-%D0%A1%D0%BE%D0%BA%D0%BE%D0%BB%D0%B0_3.jpg";
  var FIN5 = W + "0/0b/%D0%9F%D0%B5%D1%80%D1%8B%D1%88%D0%BA%D0%BE_%D0%A4%D0%B8%D0%BD%D0%B8%D1%81%D1%82%D0%B0_%D0%AF%D1%81%D0%BD%D0%B0-%D0%A1%D0%BE%D0%BA%D0%BE%D0%BB%D0%B0_5.jpg";

  /* réglages billet par billet */
  var LIVRES = {
    "835830111636946944": {
      tete: W + "9/91/Ivan_Bilibin_026.jpg",
      fin: W + "d/d3/Ivan_Bilibin_082.jpg",
      bandeau: W + "2/21/Ivan_Bilibin_228.jpeg",
      sous: "on bony leg, the mortar, and the hut that turns",
      enlum: { u: W + "2/29/Initial_S_douce_pliny.jpg", w: 564, h: 559, x: 22, y: 22, cw: 527, ch: 511 },
      notes: [["The first time", "1755", "Lomonosov’s grammar"], ["The most famous", "1850s", "Afanasyev collects the tale"], ["The pictures most", "1899", "Bilibin’s Vasilisa"], ["Mussorgsky", "1874", "Pictures at an Exhibition"]]
    }
  };

  var bruit = "data:image/svg+xml;base64," + btoa("<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .35  0 0 0 0 .22  0 0 0 0 .1  0 0 0 .14 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>");

  var css = [
    ".billet.livre{ max-width:900px;position:relative;padding:44px 70px 50px;color:#2a1c1e;border-style:solid;border-width:39px 66px 73px 64px;border-image:url('" + FIN5 + "') 98 165 182 160 / 39px 66px 73px 64px round;outline:2px solid #C8963E;outline-offset:6px;box-shadow:0 40px 100px rgba(0,0,0,.6);background:radial-gradient(ellipse at 50% 40%,rgba(255,250,235,.55),rgba(255,250,235,0) 60%),radial-gradient(circle at 0 0,rgba(150,100,50,.22),transparent 22%),radial-gradient(circle at 100% 0,rgba(150,100,50,.18),transparent 20%),radial-gradient(circle at 0 100%,rgba(150,100,50,.2),transparent 24%),radial-gradient(circle at 100% 100%,rgba(150,100,50,.24),transparent 22%),radial-gradient(circle at 12% 63%,rgba(170,120,60,.08) 0,transparent 3%),radial-gradient(circle at 86% 31%,rgba(170,120,60,.07) 0,transparent 2.5%),url(\"" + bruit + "\"),#EBDFC4 !important}",
    ".billet.livre::before{ content:'';position:absolute;inset:8px;border:1px solid #B8262E;pointer-events:none}",
    ".billet.livre::after{ display:none}",
    ".tete-courante{ display:flex;justify-content:space-between;align-items:center;margin:-18px 0 22px;padding-bottom:8px;border-bottom:1px solid #B8262E;box-shadow:0 3px 0 -2px #C8963E;font:400 11px 'EB Garamond',serif;letter-spacing:.32em;text-transform:uppercase;color:#6b4a40}",
    ".tete-courante .tc-mil{ color:#B8262E}",
    ".livre-tete{ display:block;width:100%;max-width:640px;margin:10px auto 18px;border:1px solid #2a1c1e;outline:1px solid #C8963E;outline-offset:4px}",
    ".livre .une{ display:flex;flex-direction:column-reverse;align-items:center;margin:0 0 30px}",
    ".livre .une::before,.livre .une::after,.livre .une .coin{ display:none}",
    ".livre .une .planche{ order:-1;margin-top:16px}",
    ".livre .titre-une{ position:relative;padding:0 0 28px;inset:auto}",
    ".livre .titre-une h2,.livre .titre-une h2 a{ color:#2a1c1e;text-shadow:none;font-size:clamp(46px,6.6vw,84px)}",
    ".livre .rubrique{ background:#B8262E;color:#EFE4CC;border:0;padding:6px 18px}",
    ".livre .rubrique b{ color:#EFE4CC}",
    ".livre .sous-titre{ margin:12px 0 0;font:400 15px 'EB Garamond',serif;letter-spacing:.3em;text-transform:uppercase;color:#B8262E;text-align:center}",
    ".filet-losange{ display:flex;align-items:center;justify-content:center;gap:10px;margin:16px auto 0;width:340px;max-width:80%}",
    ".filet-losange i{ flex:1;height:5px;border-top:1px solid #2a1c1e;border-bottom:1px solid #C8963E}",
    ".filet-losange b{ width:9px;height:9px;background:#B8262E;transform:rotate(45deg);outline:1px solid #C8963E;outline-offset:2px}",
    ".tampon{ position:absolute;right:-2px;top:-22px;width:124px;color:#B8262E;opacity:.9;transform:rotate(-11deg);mix-blend-mode:multiply;filter:url(#encre)}",
    ".livre .corps{ max-width:520px;margin:0 0 0 calc(50% - 215px);color:#2a1c1e;columns:auto}",
    ".livre .corps p{ color:#2a1c1e}",
    ".livre .corps::after{ content:'';display:block;clear:both}",
    ".livre .corps .npf_quirky{ color:#B8262E;text-align:center;font-size:46px}",
    ".livre .corps p.chapo{ position:relative;color:#2a1c1e;text-align:center;font-size:26px;padding:0 40px}",
    ".livre .corps p.chapo::before,.livre .corps p.chapo::after{ content:'';position:absolute;top:.62em;width:7px;height:7px;background:#B8262E;transform:rotate(45deg);outline:1px solid #C8963E;outline-offset:2px}",
    ".livre .corps p.chapo::before{ left:0}.livre .corps p.chapo::after{ right:0}",
    ".livre .corps > p:not(.chapo):not(.npf_quirky):not(.npf_quote):not(.question-fin){ text-align:justify;hyphens:auto;-webkit-hyphens:auto}",
    ".livre .corps p.avec-lettrine{ display:block}",
    ".livre .corps p.avec-lettrine::first-line{ font-variant:small-caps;letter-spacing:.05em}",
    ".livre .corps .enlum{ float:left;width:176px;margin:5px 20px 4px 0;box-shadow:0 0 0 1px rgba(42,28,30,.35),0 1px 2px rgba(42,28,30,.25)}",
    ".livre .corps .npf_row{ margin:1.4em 0}",
    ".livre .corps .npf_row.g{ float:left;width:50%;margin:.35em 30px 1em -20px}",
    ".livre .corps .npf_row.d{ float:right;width:50%;margin:.35em -60px 1em 30px}",
    ".livre .corps .npf_row.large{ clear:both;display:flex;gap:14px;align-items:flex-start;margin:1.6em -40px 1.6em -100px}",
    ".livre .corps .npf_row.large > *{ flex:1;margin:0}",
    ".livre .corps figure{ margin:0}",
    ".livre .corps .npf_row img,.livre .une img{ width:auto;max-width:100%;height:auto;max-height:none;filter:none;padding:0;background:none;outline:0}",
    ".livre .corps .npf_row:not(.large) img{ border-style:solid;border-width:27px 26px 66px 27px;border-image:url('" + FIN3 + "') 140 97 250 98 / 27px 26px 66px 27px round}",
    ".livre .une img{ max-width:520px;border-style:solid;border-width:34px 33px 82px 34px;border-image:url('" + FIN3 + "') 140 97 250 98 / 34px 33px 82px 34px round}",
    ".cadre{ position:relative;display:block;width:fit-content;max-width:100%;margin:0 auto;padding:14px;background:#EFE4CC;box-shadow:inset 0 0 0 1px #B8262E,inset 0 0 0 4px #EFE4CC,inset 0 0 0 5px #C8963E,0 12px 28px rgba(42,28,30,.22)}",
    ".cadre img{ display:block}",
    ".cadre .co{ position:absolute;width:30px;height:30px;background:url('" + FIN1 + "') 10.7% 5.31%/3077% auto no-repeat;outline:1px solid #2a1c1e;box-shadow:0 0 0 3px #EFE4CC,0 0 0 4px #C8963E;z-index:2}",
    ".cadre .hg{ left:-9px;top:-9px}.cadre .hd{ right:-9px;top:-9px}.cadre .bg{ left:-9px;bottom:-9px}.cadre .bd{ right:-9px;bottom:-9px}",
    ".cadre .cimier{ position:absolute;left:50%;top:-30px;width:52px;height:52px;margin-left:-26px;background:url('" + FIN1 + "') 7.22% 22.4%/1000% auto no-repeat;outline:2px solid #2a1c1e;box-shadow:0 0 0 4px #EFE4CC,0 0 0 5px #C8963E,0 0 0 8px #EFE4CC,0 0 0 9px #B8262E;z-index:3}",
    ".cadre.petit{ padding:8px}.cadre.petit .co{ width:18px;height:18px}",
    ".cadre.petit .hg{ left:-6px;top:-6px}.cadre.petit .hd{ right:-6px;top:-6px}.cadre.petit .bg{ left:-6px;bottom:-6px}.cadre.petit .bd{ right:-6px;bottom:-6px}",
    ".cadre.petit .cimier{ display:none}",
    ".livre .une .cadre{ margin-top:40px}",
    ".livre .corps .npf_row.g .cadre,.livre .corps .npf_row.d .cadre{ margin-top:26px}",
    ".livre .legende{ display:none}",
    ".planche{ display:flex;gap:10px;justify-content:center;align-items:baseline;margin:12px auto 0;max-width:92%;font:400 13px/1.35 'EB Garamond',serif;color:#3a2a26;text-align:center}",
    ".planche b{ flex:none;font-weight:400;font-size:11px;letter-spacing:.24em;text-transform:uppercase;color:#B8262E}",
    ".livre .corps .npf_row.large .planche{ flex-direction:column;align-items:center;gap:2px;font-size:12px}",
    ".livre .fiche{ clear:both;margin:30px auto 26px 0;width:440px;max-width:100%;padding:22px 30px 20px;background:#F3EAD3;outline:0;border-style:solid;border-width:14px 14px 33px 14px;border-image:url('" + FIN3 + "') 140 97 250 98 / 14px 14px 33px 14px round;box-shadow:0 8px 20px rgba(42,28,30,.18)}",
    ".livre .fiche .fiche-titre{ font:400 30px 'UnifrakturMaguntia',serif;color:#B8262E;text-align:center;margin:0 0 10px;border-bottom:1px solid #C8963E;padding-bottom:6px}",
    ".livre .corps .fiche p.npf_chat{ display:flex;align-items:baseline;gap:8px;margin:7px 0;font:400 15px 'EB Garamond',serif;color:#2a1c1e;text-align:right}",
    ".livre .corps .fiche p.npf_chat b{ display:block;flex:none;font:400 11px 'EB Garamond',serif;letter-spacing:.22em;text-transform:uppercase;color:#6b4a40}",
    ".livre .corps .fiche p.npf_chat i{ flex:1;border-bottom:1px dotted #B8262E;transform:translateY(-4px)}",
    ".bande-lotus{ clear:both;height:61px;margin:34px -30px 0 -100px;background:url('" + FIN3 + "') 0 0/100% auto no-repeat}",
    ".inter{ clear:both;display:flex;align-items:center;gap:14px;margin:22px 0 18px;color:#2a1c1e}",
    ".inter.flotte{ clear:none;margin-top:26px}",
    ".bande-lotus.cachee{ display:none}",
    ".inter .n{ flex:none;color:#B8262E;font:400 30px 'EB Garamond',serif;padding-right:14px;border-right:1px solid #C8963E;margin-right:2px}",
    ".inter .tx{ font:400 17px 'EB Garamond',serif;letter-spacing:.26em;text-transform:uppercase}",
    ".inter::after{ content:'';flex:1;min-width:30px;height:5px;border-top:1px solid #2a1c1e;border-bottom:1px solid #C8963E}",
    ".livre .corps h2.inter-src{ display:none}",
    ".livre .corps p.a-note{ position:relative}",
    ".manchette{ position:absolute;top:.2em;left:-104px;width:78px;padding-right:12px;border-right:1px solid #B8262E;font:400 12px/1.3 'EB Garamond',serif;color:#6b4a40;text-align:right;hyphens:auto}",
    ".manchette b{ display:block;font:400 21px 'UnifrakturMaguntia',serif;color:#B8262E;margin-bottom:2px}",
    ".livre .corps .npf_quote{ clear:both;position:relative;margin:2.2em auto 2.2em -40px;width:580px;max-width:calc(100% + 40px);padding:0 !important;background:#EFE4CC !important;border:2px solid #B8262E !important;outline:1px solid #C8963E;outline-offset:5px;box-shadow:0 0 0 10px #EFE4CC,0 0 0 11px rgba(184,38,46,.4);text-align:center;text-transform:none;letter-spacing:0;font-size:inherit}",
    ".livre .npf_quote::before,.livre .npf_quote::after{ display:none}",
    ".livre .npf_quote .bande{ display:block;width:100%;margin:0;border-bottom:2px solid #B8262E}",
    ".livre .cit-rang{ display:grid;grid-template-columns:118px 1fr 118px;align-items:stretch}",
    ".livre .pil{ display:block;width:100%;align-self:center;aspect-ratio:358/735;background:url('" + FIN1 + "') no-repeat;background-size:calc(100% * 2000 / 358) auto}",
    ".livre .pil.g{ background-position:1.83% 66.7%;border-right:2px solid #B8262E}",
    ".livre .pil.d{ background-position:98.2% 66.7%;border-left:2px solid #B8262E}",
    ".livre .cit-mil{ display:flex;flex-direction:column;justify-content:center;align-items:center;padding:14px 10px;background:linear-gradient(#B8262E,#B8262E) top/100% 1px no-repeat,linear-gradient(#B8262E,#B8262E) 0 6px/100% 1px no-repeat}",
    ".livre .cit-mil::before{ content:'';width:60px;height:5px;border-top:1px solid #2a1c1e;border-bottom:1px solid #C8963E;margin-bottom:16px}",
    ".livre .npf_quote .t{ display:block;font:400 44px/1 'UnifrakturMaguntia',serif;color:#2a1c1e}",
    ".livre .npf_quote .s{ display:block;margin-top:10px;font:400 15px 'EB Garamond',serif;letter-spacing:.34em;text-transform:uppercase;color:#B8262E}",
    ".livre .npf_quote .src{ display:block;margin-top:14px;font:400 24px 'Princess Sofia',cursive;color:#B8262E}",
    ".livre .corps p.question-fin{ clear:both;text-align:center;font:400 34px/1.2 'Princess Sofia',cursive;color:#B8262E;margin:34px 0 6px}",
    ".livre .corps ul.sources-liste{ list-style:none;counter-reset:b;margin:0;padding:0}",
    ".livre .corps ul.sources-liste li{ counter-increment:b;position:relative;margin:0;padding:7px 0 7px 34px;border-bottom:1px dotted rgba(184,38,46,.5);font:400 15px/1.4 'EB Garamond',serif;color:#2a1c1e}",
    ".livre .corps ul.sources-liste li::before{ content:counter(b,upper-roman);position:absolute;left:0;top:8px;width:auto;height:auto;background:none;font-size:11px;letter-spacing:.1em;color:#B8262E}",
    ".livre .corps ul.sources-liste .aut{ font-variant:small-caps;letter-spacing:.06em}",
    ".livre .orn{ display:none}",
    ".livre-fin{ display:block;width:280px;max-width:70%;margin:30px auto 0;border:1px solid #2a1c1e;outline:1px solid #C8963E;outline-offset:4px}",
    ".livre .etiquettes{ text-align:center}",
    ".livre .etiquettes a{ display:inline-block;margin:3px;padding:3px 9px;border:1px solid #B8262E;outline:1px solid rgba(200,150,62,.6);outline-offset:2px;font:400 11px 'EB Garamond',serif;letter-spacing:.18em;text-transform:uppercase;color:#B8262E !important}",
    ".livre .meta,.livre .meta a{ text-align:center;font:400 11px 'EB Garamond',serif;letter-spacing:.3em;text-transform:uppercase;color:#6b4a40}",
    ".livre .folio{ color:#6b4a40}",
    ".livre .suite a{ color:#B8262E;border-bottom-color:#C8963E}",
    "@media (max-width:860px){",
    " .billet.livre{ padding:26px 18px 30px;border-width:20px 26px 36px 25px;border-image-width:20px 26px 36px 25px;outline-offset:3px}",
    " .tete-courante{ margin-top:-8px;font-size:9px;letter-spacing:.18em}.tete-courante span:last-child{ display:none}",
    " .tampon{ width:74px;top:-34px;right:-6px}",
    " .livre .corps{ max-width:none;margin:0}",
    " .livre .corps .npf_row.g,.livre .corps .npf_row.d{ float:none;width:auto;margin:1.4em 0}",
    " .livre .corps .npf_row.large{ margin:1.6em 0;gap:8px}",
    " .livre .corps .npf_row.large .planche span{ display:none}",
    " .livre .corps .enlum{ width:112px;margin-right:14px}",
    " .livre .une img{ max-width:100%}",
    " .livre .corps p.chapo{ font-size:21px;padding:0 24px}",
    " .manchette{ position:static;display:block;width:auto;margin:0 0 6px;padding:0;border:0;text-align:left}",
    " .manchette b{ display:inline;font-size:17px;margin-right:6px}",
    " .bande-lotus{ margin:26px 0 0;height:auto;aspect-ratio:1312/118}",
    " .livre .corps .npf_quote{ margin:2em 0;width:auto;max-width:none}",
    " .livre .cit-rang{ grid-template-columns:58px 1fr 58px}",
    " .livre .sous-titre{ font-size:12px;letter-spacing:.16em;padding:0 6px}",
    " .cadre.petit .co{ display:none}.cadre.petit{ padding:5px}",
    " .tampon{ top:-6px}",
    " .livre .npf_quote .t{ font-size:30px}",
    " .livre .fiche{ width:auto;padding:16px 16px 14px}",
    " .inter .tx{ font-size:14px;letter-spacing:.16em}",
    "}"
  ].join("\n");

  var ROM = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];
  function el(t, cl, h) { var e = document.createElement(t); if (cl) e.className = cl; if (h != null) e.innerHTML = h; return e; }
  function tx(s) { var d = document.createElement("div"); d.textContent = s; return d.innerHTML; }

  var faits = 0;
  document.querySelectorAll(".billet.livre").forEach(function (b) {
    var cfg = LIVRES[b.id.replace(/^p/, "")] || {};
    var c = b.querySelector(".corps"); if (!c) return;
    faits++;
    var tags = Array.prototype.map.call(b.querySelectorAll(".etiquettes a"), function (a) { return a.textContent.replace(/^#/, "").trim().toLowerCase().replace(/\s+/g, "-"); });
    var piece = (window.PIECES || []).filter(function (x) { return tags.indexOf(x.slug) >= 0; })[0];

    /* titre courant et bandeau de tête */
    if (piece) b.insertBefore(el("div", "tete-courante", "<span>the witching hour</span><span class='tc-mil'>" + piece.num + " · " + piece.piece + "</span><span>folio " + (window.PIECES.indexOf(piece) + 1) + "</span>"), b.firstChild);
    if (cfg.tete) { var hp = el("img", "livre-tete"); hp.src = cfg.tete; hp.alt = ""; b.insertBefore(hp, b.querySelector(".une")); }

    /* titre : sous-titre, filet, tampon */
    var tu = b.querySelector(".titre-une"), h2 = tu && tu.querySelector("h2");
    if (h2) {
      var after = h2;
      if (cfg.sous) { var st = el("p", "sous-titre"); st.textContent = cfg.sous; h2.after(st); after = st; }
      after.after(el("div", "filet-losange", "<i></i><b></b><i></i>"));
      if (piece) tu.insertAdjacentHTML("beforeend", "<svg class='tampon' viewBox='0 0 200 200' aria-hidden='true'><defs><path id='cerc-" + b.id + "' d='M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0'/></defs><circle cx='100' cy='100' r='92' fill='none' stroke='currentColor' stroke-width='3'/><circle cx='100' cy='100' r='84' fill='none' stroke='currentColor' stroke-width='1'/><circle cx='100' cy='100' r='52' fill='none' stroke='currentColor' stroke-width='1'/><text font-family='EB Garamond' font-size='17' letter-spacing='5' fill='currentColor'><textPath href='#cerc-" + b.id + "'>" + tx(piece.piece.toUpperCase()) + " · THE WITCHING HOUR ·</textPath></text><text x='100' y='116' text-anchor='middle' font-family='EB Garamond' font-size='46' fill='currentColor'>" + piece.num + "</text></svg>");
    }

    /* images : cadres, coins, cimier, planches numérotées */
    var np = 0;
    function cadre(img, petit) {
      var w = el("span", "cadre" + (petit ? " petit" : ""));
      img.parentNode.insertBefore(w, img); w.appendChild(img);
      w.insertAdjacentHTML("beforeend", "<i class='co hg'></i><i class='co hd'></i><i class='co bg'></i><i class='co bd'></i><i class='cimier'></i>");
      var a = (img.getAttribute("alt") || "").trim();
      if (a && !/^image$/i.test(a)) w.after(el("div", "planche", "<b>pl. " + ROM[np++] + "</b><span>" + tx(a) + "</span>"));
    }
    var une = b.querySelector(".une img"); if (une) cadre(une, false);
    var alt = 0;
    c.querySelectorAll(".npf_row").forEach(function (r) {
      var ims = r.querySelectorAll("img");
      if (ims.length > 1) r.classList.add("large");
      else if (!r.classList.contains("g") && !r.classList.contains("d")) r.classList.add(alt++ % 2 ? "d" : "g");
      ims.forEach(function (im) { cadre(im, ims.length > 1); });
    });

    /* enluminure */
    var l = c.querySelector(".lettrine");
    if (l && cfg.enlum) {
      var e = cfg.enlum, d = el("span", "enlum");
      d.setAttribute("role", "img"); d.setAttribute("aria-label", l.textContent);
      d.style.aspectRatio = e.cw + "/" + e.ch;
      d.style.background = "url('" + e.u + "') " + (e.x / (e.w - e.cw) * 100) + "% " + (e.y / (e.h - e.ch) * 100) + "%/" + (e.w / e.cw * 100) + "% auto no-repeat";
      l.replaceWith(d);
    }

    /* fiche */
    c.querySelectorAll(".fiche p.npf_chat").forEach(function (p) { var bb = p.querySelector("b"); if (bb) bb.after(el("i")); });

    /* intertitres numérotés, frise avant chaque partie */
    var nh = 0;
    c.querySelectorAll(":scope > h2").forEach(function (h) {
      var n = el("div", "inter", "<span class='n'>" + ROM[nh++] + "</span><span class='tx'></span>");
      n.querySelector(".tx").textContent = h.textContent;
      if (!h.classList.contains("sources")) { var bl = el("div", "bande-lotus"); h.before(bl); n.classList.add("a-regler"); }
      h.before(n); h.classList.add("inter-src");
    });

    /* listes de sources : auteur en petites capitales */
    c.querySelectorAll("ul.sources-liste li").forEach(function (li) {
      var t = li.innerHTML, i = li.textContent.indexOf(",");
      if (i > 0 && i < 40 && li.firstChild && li.firstChild.nodeType === 3) { var s = li.firstChild.nodeValue; var j = s.indexOf(","); if (j > 0) { li.firstChild.nodeValue = s.slice(j); li.insertBefore(el("span", "aut", tx(s.slice(0, j))), li.firstChild); } }
    });

    /* question de fin */
    var ps = c.querySelectorAll(":scope > p"), last = null;
    ps.forEach(function (p) { if (!p.className && /\?\s*$/.test(p.textContent) && p.textContent.length < 90) last = p; });
    if (last) last.className = "question-fin";

    /* citation entre deux piliers */
    c.querySelectorAll(".npf_quote").forEach(function (q) {
      var parts = q.innerHTML.split(/<br\s*\/?>/i), tmp = document.createElement("div");
      tmp.innerHTML = parts[0]; var t = tmp.textContent.trim().replace(/[.,;]$/, "");
      tmp.innerHTML = parts.slice(1).join(" "); var src = tmp.textContent.trim();
      var w = t.split(" "), cut = Math.max(1, Math.min(w.length - 1, Math.round(w.length * 0.5)));
      q.innerHTML = "";
      if (cfg.bandeau) { var bi = el("img", "bande"); bi.src = cfg.bandeau; bi.alt = ""; q.appendChild(bi); }
      var rg = el("div", "cit-rang", "<i class='pil g'></i><span class='cit-mil'></span><i class='pil d'></i>"), m = rg.querySelector(".cit-mil");
      var a1 = el("span", "t"); a1.textContent = w.slice(0, cut).join(" "); m.appendChild(a1);
      var a2 = el("span", "s"); a2.textContent = w.slice(cut).join(" "); m.appendChild(a2);
      if (src) { var a3 = el("span", "src"); a3.textContent = src; m.appendChild(a3); }
      q.appendChild(rg);
    });

    /* manchettes */
    (cfg.notes || []).forEach(function (n) {
      for (var k = 0; k < ps.length; k++) if (ps[k].textContent.indexOf(n[0]) === 0) { ps[k].classList.add("a-note"); ps[k].insertAdjacentHTML("afterbegin", "<span class='manchette' aria-hidden='true'><b>" + tx(n[1]) + "</b>" + tx(n[2]) + "</span>"); break; }
    });

    /* cul-de-lampe */
    if (cfg.fin) { var fi = el("img", "livre-fin"); fi.src = cfg.fin; fi.alt = ""; c.appendChild(fi); }
  });

  function regler() {
    document.querySelectorAll(".billet.livre .inter.a-regler").forEach(function (n) {
      var bl = n.previousElementSibling;
      if (window.matchMedia("(max-width:860px)").matches) { n.classList.remove("flotte"); bl.classList.remove("cachee"); return; }
      n.classList.add("flotte"); bl.classList.add("cachee");
      var top = n.getBoundingClientRect().top, gene = false;
      n.closest(".corps").querySelectorAll(".npf_row.g, .npf_row.d").forEach(function (f) { var r = f.getBoundingClientRect(); if (r.top < top && r.bottom - top > 140) gene = true; });
      if (!gene) { n.classList.remove("flotte"); bl.classList.remove("cachee"); }
    });
  }
  if (faits) {
    regler();
    if (document.readyState !== "complete") window.addEventListener("load", regler);
    if (document.fonts) document.fonts.ready.then(regler);
    var s = document.createElement("style"); s.textContent = css; document.head.appendChild(s);
    document.body.insertAdjacentHTML("beforeend", "<svg width='0' height='0' style='position:absolute' aria-hidden='true'><filter id='encre'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' result='t'/><feDisplacementMap in='SourceGraphic' in2='t' scale='3' result='d'/><feTurbulence type='fractalNoise' baseFrequency='.35' numOctaves='2' result='t2'/><feColorMatrix in='t2' type='matrix' values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.2 1.6' result='m'/><feComposite in='d' in2='m' operator='in'/></filter></svg>");
  }
})();
