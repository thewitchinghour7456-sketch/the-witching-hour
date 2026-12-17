/* mise en page « découpage » pour the first broom : une page de livre, les figures découpées aux ciseaux dans les images anciennes, le texte qui suit leur contour */
(function () {
  var ID = "835875162255654912";
  var b = document.getElementById("p" + ID); if (!b) return;
  var c = b.querySelector(".corps"); if (!c) return;
  var paras = Array.prototype.slice.call(c.querySelectorAll("p")).map(function (p) { return p.textContent.replace(/\s+/g, " ").trim(); });
  var RETOUCHES = [["Before brooms were for flying they were for sweeping. Somehow both stuck. This one is about where it started, and it’s earlier than you’d think.", "Before brooms were for flying they were for sweeping. This one is about where the flying broom started."], ["The funny part is that Le Franc didn’t believe it.", "Le Franc didn’t believe it."], ["He wasn’t just anyone either, he was a doctor", "He was a doctor"], [" It’s one of the simplest things you can do.", ""]];
  paras = paras.map(function (t) { RETOUCHES.forEach(function (r) { t = t.split(r[0]).join(r[1]); }); return t; });
  function norm(x) { return x.replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"'); }
  function trouve(d) { for (var i = 0; i < paras.length; i++) if (norm(paras[i]).indexOf(norm(d)) === 0) return paras[i]; return null; }
  var T = { salut: trouve("Gather round"), chapo: trouve("Before brooms"), p1: trouve("The oldest picture"), p2: trouve("Above them"), p3: trouve("Le Franc didn"), p4: trouve("The same manuscript"), p5: trouve("Two years later"), p6: trouve("Why a broom"), p7: trouve("Goya drew"), p8: trouve("A lot of witches today"), q: trouve("Do you have") };
  for (var k in T) if (!T[k]) return;
  var ims = [];
  Array.prototype.forEach.call(b.querySelectorAll(".une img, .corps img"), function (im) { var s = im.currentSrc || im.src; if (!ims.some(function (x) { return x.s === s; })) ims.push({ s: s, a: im.getAttribute("alt") || "" }); });
  if (ims.length < 2) return;
  var VAUD = "https://upload.wikimedia.org/wikipedia/commons/e/e5/Champion_des_dames_Vaudoises.JPG";
  var fiche = [];
  Array.prototype.forEach.call(c.querySelectorAll("p.npf_chat"), function (p) { var bb = p.querySelector("b"), t = p.textContent; if (bb) fiche.push([bb.textContent.replace(/:\s*$/, "").trim(), t.slice(bb.textContent.length).replace(/^\s*:?\s*/, "").trim()]); });
  function e(s) { var d = document.createElement("div"); d.textContent = s; return d.innerHTML; }

  /* contours relevés à la main sur chaque image (en pixels de l'image affichée à 680 px de haut) */
  var CUTS = {
    balai: { src: VAUD, iw: 502, ih: 680, box: [40, 85, 270, 365], cle: { pmin: 198, ps: 34 }, alt: "A woman flying on a broom, Le Champion des Dames, 1451",
      pts: [[58,118],[72,110],[100,150],[118,120],[150,98],[175,90],[197,100],[202,122],[192,142],[212,150],[236,165],[242,186],[226,202],[216,240],[222,274],[228,290],[262,313],[269,340],[242,362],[205,347],[165,342],[150,336],[122,302],[80,302],[44,296],[48,284],[100,280],[96,250],[110,200],[100,176],[62,136]] },
    baton: { src: VAUD, iw: 502, ih: 680, box: [40, 365, 278, 652], cle: { pmin: 198, ps: 34 }, alt: "A woman flying on a stick, Le Champion des Dames, 1451",
      pts: [[44,524],[95,513],[110,490],[120,452],[118,412],[134,370],[166,372],[186,395],[182,420],[206,440],[230,478],[270,483],[277,496],[240,506],[226,540],[221,580],[211,610],[212,622],[192,642],[164,642],[158,616],[135,580],[115,545],[100,532],[50,542]] },
    inscr: { src: VAUD, iw: 502, ih: 680, box: [50, 34, 258, 82], cle: { pmin: 192, ps: 40, brut: true }, alt: "Des vaudoises, written above the two women",
      pts: [[52,46],[255,36],[257,72],[56,80]] },
    initiale: { src: VAUD, iw: 502, ih: 680, box: [254, 18, 422, 154], cle: { pmin: 198, ps: 34 }, alt: "An illuminated initial from the same page",
      pts: [[262,40],[300,24],[400,20],[420,40],[414,95],[396,142],[350,152],[300,142],[262,120],[257,70]] },
    judith: { src: ims[0].s, iw: 671, ih: 680, box: [112, 100, 382, 590], cle: { pmin: 182, ps: 42, herbe: true }, alt: "Judith with the head of Holofernes, from the same manuscript, 1451",
      pts: [[358,104],[378,110],[340,240],[352,262],[370,300],[368,350],[350,370],[345,420],[352,500],[360,545],[345,578],[300,588],[245,582],[205,572],[210,520],[225,450],[232,385],[195,385],[150,402],[116,382],[118,330],[150,302],[190,316],[218,300],[240,270],[248,240],[230,215],[212,175],[235,160],[268,162],[290,175],[300,205],[318,215],[335,180]] },
    lys1: { src: ims[0].s, iw: 671, ih: 680, box: [6, 6, 70, 60], cle: { pmin: 160, ps: 55, brut: true }, alt: "",
      pts: [[6,6],[70,6],[70,60],[6,60]] },
    lys2: { src: ims[0].s, iw: 671, ih: 680, box: [622, 626, 671, 680], cle: { pmin: 160, ps: 55, brut: true }, alt: "",
      pts: [[622,626],[671,626],[671,680],[622,680]] },
    jeanne: { src: ims[0].s, iw: 671, ih: 680, box: [393, 92, 693, 632], cle: { pmin: 182, ps: 42, herbe: true }, alt: "Joan of Arc, from the same manuscript, 1451",
      pts: [[395,95],[412,98],[440,280],[462,355],[498,330],[495,240],[500,205],[525,188],[575,188],[600,212],[598,245],[615,270],[632,330],[630,410],[660,440],[688,470],[690,560],[668,615],[625,620],[580,590],[555,575],[553,605],[530,628],[488,628],[515,598],[520,585],[505,590],[475,470],[452,385],[440,365]] },
    goya: { src: ims[1].s, iw: 482, ih: 680, box: [88, 172, 412, 530], alt: "The old witch and the young one on the broom, Goya, Linda maestra!, 1799",
      pts: [[92,442],[140,405],[130,350],[120,300],[100,268],[98,250],[130,232],[160,215],[190,195],[215,180],[250,175],[278,195],[298,215],[305,245],[330,245],[345,215],[380,203],[408,222],[398,250],[360,255],[335,270],[320,300],[340,335],[338,358],[300,360],[285,400],[260,430],[245,470],[212,475],[205,445],[198,470],[190,520],[168,527],[160,490],[155,440],[142,420],[100,450]] },
    chouette: { src: ims[1].s, iw: 482, ih: 680, box: [268, 38, 438, 122], alt: "The owl, Goya, Linda maestra!, 1799",
      pts: [[272,80],[320,70],[340,58],[362,60],[400,52],[434,40],[422,80],[392,100],[370,119],[345,111],[310,100],[275,92]] }
  };
  function decoupe(cle, cls) {
    var C = CUTS[cle], x0 = C.box[0], y0 = C.box[1], w = C.box[2] - x0, h = C.box[3] - y0;
    var cx = 0, cy = 0; C.pts.forEach(function (p) { cx += p[0]; cy += p[1]; }); cx /= C.pts.length; cy /= C.pts.length;
    var poly = "polygon(" + C.pts.map(function (p) { var x = cx + (p[0] - cx) * 1.04, y = cy + (p[1] - cy) * 1.04; return ((x - x0) / w * 100).toFixed(2) + "% " + ((y - y0) / h * 100).toFixed(2) + "%"; }).join(",") + ")";
    return '<div class="de-cut ' + cls + '" data-cle="' + cle + '" role="img" aria-label="' + e(C.alt) + '" style="aspect-ratio:' + w + "/" + h + ";shape-outside:" + poly + '"><div class="de-papier" style="clip-path:' + poly + '"><img src="' + C.src + '" alt="" style="width:' + (C.iw / w * 100).toFixed(3) + "%;left:" + (-x0 / w * 100).toFixed(3) + "%;top:" + (-y0 / h * 100).toFixed(3) + '%"></div></div>';
  }
  function lettrine(s) { return '<span class="de-ini">' + e(s.charAt(0)) + "</span>" + e(s.slice(1)); }
  function marge(txt) { return '<span class="de-marge">' + txt + "</span>"; }

  var css = [
    ".billet.decoupe{ position:relative;max-width:1120px;margin-bottom:70px;padding:0;border:0;color:var(--encre);background:#0b0708;overflow-x:clip}",
    ".decoupe .de-page{ max-width:620px;margin:0 auto;font:400 20px/1.55 'EB Garamond',serif;color:#e9dfcc}",
    ".decoupe p{ margin:0 0 1.1em;position:relative}",
    ".decoupe .de-cut{ position:relative;shape-margin:18px;filter:drop-shadow(0 0 .7px #EDE3CF) drop-shadow(0 0 .7px #EDE3CF) drop-shadow(0 0 .6px #EDE3CF) drop-shadow(0 14px 22px rgba(0,0,0,.7))}",
    ".decoupe .de-papier{ position:absolute;inset:0;overflow:hidden}",
    ".decoupe .de-papier img{ position:absolute;max-width:none;height:auto;display:block}",
    /* page de titre */
    ".decoupe .de-titre{ position:relative;text-align:center;padding:70px 0 40px;min-height:640px}",
    ".decoupe .de-salle{ font:400 18px 'EB Garamond',serif;color:var(--doux)}",
    ".decoupe .de-salle b{ font-weight:400;color:var(--rose)}",
    ".billet.decoupe .de-titre h1{ position:relative;z-index:1;margin:430px 0 0;font:400 150px/.86 'UnifrakturMaguntia',serif;color:var(--encre)}",
    ".decoupe .de-vol{ position:absolute;left:50%;top:105px;width:300px;margin-left:-110px;transform:rotate(-9deg);z-index:2}",
    ".decoupe .de-salut{ font:400 34px 'Princess Sofia',cursive;color:var(--rose);margin:40px 0 8px}",
    ".decoupe .de-chapo{ max-width:520px;margin:0 auto;font:400 24px/1.4 'EB Garamond',serif;color:var(--encre)}",
    ".decoupe .de-sep{ text-align:center;margin:56px 0;color:var(--rose);font:400 26px 'EB Garamond',serif;letter-spacing:.6em}",
    ".decoupe .de-ini{ float:left;font:400 118px/.78 'UnifrakturMaguntia',serif;color:var(--rose);margin:8px 14px 0 0}",
    ".decoupe .de-marge{ position:absolute;left:-210px;top:4px;width:170px;text-align:right;font:400 26px/1.1 'Princess Sofia',cursive;color:var(--rose)}",
    ".decoupe .de-marge.d{ left:auto;right:-210px;text-align:left}",
    ".decoupe .de-baton{ float:right;width:250px;margin:0 -170px 10px 24px}",
    ".decoupe .de-jeanne{ float:left;width:300px;margin:0 26px 10px -200px}",
    ".decoupe .de-chouette{ float:left;width:190px;margin:6px 22px 6px -190px}",
    ".decoupe .de-estampe{ float:right;width:330px;margin:6px -210px 14px 30px;transform:rotate(2deg);box-shadow:0 16px 30px rgba(0,0,0,.7)}",
    ".decoupe .de-estampe img{ display:block;width:100%}",
    ".decoupe .de-rouge{ color:var(--rose)}",
    ".decoupe .de-inscr{ position:absolute!important;left:-250px;top:18px;width:210px;transform:rotate(-7deg);shape-outside:none!important}",
    ".decoupe .de-judith{ float:right;width:230px;margin:30px -215px 10px 22px}",
    ".decoupe .de-pourquoi{ position:relative}.decoupe .de-rel{ position:relative}",
    ".decoupe .de-leg.de-milieu{ clear:none;margin:34px 0 50px}",
    ".decoupe .de-initiale{ position:absolute!important;left:-30px;top:-40px;width:150px;transform:rotate(-5deg);shape-outside:none!important}",
    ".decoupe .de-colophon{ position:relative}",
    ".decoupe .de-lys{ position:absolute!important;top:6px;width:54px;shape-outside:none!important}",
    ".decoupe .de-lys.g{ left:-90px;transform:rotate(-12deg)}.decoupe .de-lys.d{ right:-90px;transform:rotate(10deg)}",
    ".decoupe .de-pourquoi{ clear:both;text-align:center;font:400 64px/1 'Princess Sofia',cursive;color:var(--rose);margin:70px 0 30px}",
    ".decoupe .de-leg{ clear:both;font:400 14px/1.45 'EB Garamond',serif;color:var(--doux);text-align:center;margin:0 0 50px}",
    ".decoupe .de-colophon{ clear:both;text-align:center;margin:70px auto 0;max-width:420px}",
    ".decoupe .de-colophon h4{ margin:0 0 18px;font:400 46px/1 'UnifrakturMaguntia',serif;color:var(--encre)}",
    ".decoupe .de-colophon div{ font:400 18px/1.7 'EB Garamond',serif;color:var(--encre)}",
    ".decoupe .de-colophon div b{ font-weight:400;color:var(--rose)}",
    ".decoupe .de-question{ clear:both;text-align:center;font:400 54px/1.15 'Princess Sofia',cursive;color:var(--rose);margin:60px 0 0}",
    ".decoupe .etiquettes,.decoupe .meta,.decoupe .folio,.decoupe .suite{ display:flex;flex-wrap:wrap;justify-content:center;gap:6px 14px;margin:30px 0 0;text-align:center;font-family:'Instrument Sans',sans-serif}",
    "@media (max-width:1100px){ .decoupe .de-marge{ position:static;display:block;width:auto;text-align:left;margin-bottom:6px} .decoupe .de-marge.d{ text-align:left} }",
    "@media (max-width:860px){",
    " .billet.decoupe{ padding:0 18px}",
    " .decoupe .de-page{ font-size:18px}",
    " .decoupe .de-titre{ min-height:0;padding-top:40px}",
    " .billet.decoupe .de-titre h1{ font-size:76px;margin-top:240px}",
    " .decoupe .de-vol{ width:210px;top:60px;margin-left:-100px}",
    " .decoupe .de-page .de-cut{ float:none;shape-outside:none!important;margin:10px auto 22px}",
    " .decoupe .de-baton{ width:52%}",
    " .decoupe .de-jeanne{ width:60%}",
    " .decoupe .de-inscr{ position:relative!important;left:auto;top:auto;margin:0 0 10px;width:58%}",
    " .decoupe .de-judith{ width:55%}",
    " .decoupe .de-initiale{ width:96px;left:-6px;top:-30px}",
    " .decoupe .de-lys.g{ left:-6px}.decoupe .de-lys.d{ right:-6px}",
    " .decoupe .de-chouette{ width:36%;margin-left:0}",
    " .decoupe .de-estampe{ width:52%;margin-right:0}",
    " .decoupe .de-ini{ font-size:84px}",
    " .decoupe .de-pourquoi{ font-size:46px}",
    " .decoupe .de-question{ font-size:38px}",
    "}"
  ].join("\n");

  var h =
    '<div class="de-titre"><div class="de-salle"><b>IV</b> the altar</div>' + decoupe("balai", "de-vol") +
    '<h1>the first<br>broom</h1><p class="de-salut">' + e(T.salut) + '</p><p class="de-chapo">' + e(T.chapo) + "</p></div>" +
    '<div class="de-sep">· · ·</div>' +
    '<div class="de-page">' +
      decoupe("baton", "de-baton") +
      "<p>" + marge("Arras, 1451") + lettrine(T.p1) + "</p>" +
      '<div class="de-rel">' + decoupe("inscr", "de-inscr") + "<p>" + e(T.p2) + "</p></div>" +
      "<p>" + e(T.p3).replace("no common sense", '<span class="de-rouge">no common sense</span>') + "</p>" +
      decoupe("jeanne", "de-jeanne") +
      "<p>" + marge("Joan, 1451").replace('class="de-marge"', 'class="de-marge d"') + e(T.p4) + "</p>" +
      decoupe("judith", "de-judith") + "<p>" + marge("1453", "d").replace('class="de-marge"', 'class="de-marge d"') + e(T.p5) + "</p>" +
      '<p class="de-leg de-milieu">Joan of Arc and Judith, cut out of the same manuscript. The woman on the stick and the word above her, cut out of the margin with the broom.</p>' +
      '<div class="de-pourquoi">' + decoupe("initiale", "de-initiale") + 'why a broom?</div>' +
      "<p>" + e(T.p6.replace(/^Why a broom\?\s*/, "")) + "</p>" +
      '<figure class="de-estampe"><img src="' + ims[1].s + '" alt="' + e(ims[1].a) + '"></figure>' +
      "<p>" + marge("Madrid, 1799").replace('class="de-marge"', 'class="de-marge"') + e(T.p7) + "</p>" +
      "<p>" + marge("now") + e(T.p8) + "</p>" +
      '<p class="de-leg">Linda maestra!, Francisco de Goya, Los Caprichos no. 68, 1799.</p>' +
      (fiche.length ? '<div class="de-colophon">' + decoupe("lys1", "de-lys g") + decoupe("lys2", "de-lys d") + '<h4>the besom</h4>' + fiche.map(function (r) { return "<div><b>" + e(r[0]) + "</b>&nbsp;&nbsp;" + e(r[1]) + "</div>"; }).join("") + "</div>" : "") +
      '<p class="de-question">' + e(T.q) + "</p>" +
    "</div>";

  var garde = Array.prototype.filter.call(b.children, function (x) { return /etiquettes|meta|folio|suite/.test(x.className); });
  b.innerHTML = h; garde.forEach(function (x) { b.appendChild(x); });
  b.className = "billet decoupe";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  /* les découpes : on enlève le parchemin (et l'herbe pour Jeanne) qui touche le bord du contour, pour que la figure soit découpée au plus près */
  function affine(el) {
    var C = CUTS[el.getAttribute("data-cle")]; if (!C || !C.cle) return;
    var im = new Image(); im.crossOrigin = "anonymous";
    im.onload = function () {
      try {
        var k = im.naturalWidth / C.iw, x0 = C.box[0], y0 = C.box[1], w = C.box[2] - x0, h = C.box[3] - y0;
        var sc = Math.min(1, 800 / (w * k)), W = Math.round(w * k * sc), H = Math.round(h * k * sc);
        var cv = document.createElement("canvas"); cv.width = W; cv.height = H;
        var x = cv.getContext("2d"); x.drawImage(im, x0 * k, y0 * k, w * k, h * k, 0, 0, W, H);
        var mc = document.createElement("canvas"); mc.width = W; mc.height = H; var mx = mc.getContext("2d");
        var cx = 0, cy = 0; C.pts.forEach(function (p) { cx += p[0]; cy += p[1]; }); cx /= C.pts.length; cy /= C.pts.length;
        mx.beginPath(); C.pts.forEach(function (p, i) { var px = (cx + (p[0] - cx) * 1.04 - x0) / w * W, py = (cy + (p[1] - cy) * 1.04 - y0) / h * H; if (i) mx.lineTo(px, py); else mx.moveTo(px, py); }); mx.closePath(); mx.fillStyle = "#000"; mx.fill();
        var dedans = mx.getImageData(0, 0, W, H).data, img = x.getImageData(0, 0, W, H), d = img.data, n = W * H;
        var parti = new Uint8Array(n), file = new Int32Array(n), t = 0, q = 0, P = C.cle;
        function fond(i) {
          var r = d[i * 4], g = d[i * 4 + 1], bl = d[i * 4 + 2], mx2 = Math.max(r, g, bl), mn = Math.min(r, g, bl);
          if (mn > P.pmin && mx2 - mn < P.ps) return true;
          if (P.herbe && g >= r && g > bl + 14 && mx2 < 205) return true;
          return false;
        }
        for (var i = 0; i < n; i++) if (dedans[i * 4 + 3] < 128) { parti[i] = 1; file[t++] = i; }
        for (i = 0; i < n; i++) { var bx = i % W, by = (i / W) | 0; if ((bx === 0 || by === 0 || bx === W - 1 || by === H - 1) && !parti[i] && fond(i)) { parti[i] = 1; file[t++] = i; } }
        while (q < t) {
          var j = file[q++], xx = j % W, yy = (j / W) | 0;
          if (xx > 0) v(j - 1); if (xx < W - 1) v(j + 1); if (yy > 0) v(j - W); if (yy < H - 1) v(j + W);
        }
        function v(m) { if (!parti[m] && fond(m)) { parti[m] = 1; file[t++] = m; } }
        /* ouverture morphologique : on retire les poussières de parchemin restées autour de la figure */
        var A = new Uint8Array(n); for (i = 0; i < n; i++) A[i] = parti[i] ? 0 : 1;
        function passe(src, rr, garder) {
          var tmp = new Uint8Array(n), out = new Uint8Array(n), xx, yy, sum, z, full = 2 * rr + 1;
          for (yy = 0; yy < H; yy++) for (xx = 0; xx < W; xx++) { sum = 0; for (z = -rr; z <= rr; z++) { var xz = xx + z; sum += (xz >= 0 && xz < W) ? src[yy * W + xz] : 0; } tmp[yy * W + xx] = sum; }
          for (yy = 0; yy < H; yy++) for (xx = 0; xx < W; xx++) { sum = 0; for (z = -rr; z <= rr; z++) { var yz = yy + z; sum += (yz >= 0 && yz < H) ? tmp[yz * W + xx] : 0; } out[yy * W + xx] = garder ? (sum >= full * full ? 1 : 0) : (sum > 0 ? 1 : 0); }
          return out;
        }
        var R = P.brut ? 1 : Math.max(2, Math.round(W / 220));
        A = passe(passe(A, R, true), R, false);
        /* on ne garde que les grands morceaux : les éclats détachés (bouts de lance, bords du cadre) partent */
        var lab = new Int32Array(n), tailles = [0], pile = new Int32Array(n);
        for (i = 0; i < n; i++) if (A[i] && !lab[i]) {
          var id = tailles.length, sp = 0, cpt = 0; pile[sp++] = i; lab[i] = id;
          while (sp) { var u = pile[--sp], ux = u % W; cpt++;
            if (ux > 0 && A[u - 1] && !lab[u - 1]) { lab[u - 1] = id; pile[sp++] = u - 1; }
            if (ux < W - 1 && A[u + 1] && !lab[u + 1]) { lab[u + 1] = id; pile[sp++] = u + 1; }
            if (u >= W && A[u - W] && !lab[u - W]) { lab[u - W] = id; pile[sp++] = u - W; }
            if (u < n - W && A[u + W] && !lab[u + W]) { lab[u + W] = id; pile[sp++] = u + W; } }
          tailles.push(cpt);
        }
        var maxi = Math.max.apply(null, tailles), seuil = P.brut ? 12 : maxi * .12;
        for (i = 0; i < n; i++) if (A[i] && tailles[lab[i]] < seuil) A[i] = 0;
        for (i = 0; i < n; i++) if (!A[i]) d[i * 4 + 3] = 0;
        x.putImageData(img, 0, 0);
        var url = cv.toDataURL("image/png");
        var pap = el.querySelector(".de-papier"), pi = pap.querySelector("img");
        pap.style.clipPath = "none"; pi.src = url; pi.style.cssText = "width:100%;left:0;top:0";
        el.style.shapeOutside = "url(" + url + ")"; el.style.shapeImageThreshold = "0.3";
      } catch (err) {}
    };
    im.src = C.src;
  }
  Array.prototype.forEach.call(b.querySelectorAll(".de-cut[data-cle]"), affine);
})();
