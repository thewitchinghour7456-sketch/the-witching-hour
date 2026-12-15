/* mise en page « bibliothèque » pour the witches of oz : le livre de 1900 en objet, une étagère de quatre dos de livres, la carte qu'on remet à l'endroit, une fiche de prêt */
(function () {
  var ID = "835877615147581441";
  var b = document.getElementById("p" + ID); if (!b) return;
  var c = b.querySelector(".corps"); if (!c) return;
  var paras = Array.prototype.slice.call(c.querySelectorAll("p")).map(function (p) { return p.textContent.replace(/\s+/g, " ").trim(); });
  function trouve(d) { for (var i = 0; i < paras.length; i++) if (paras[i].indexOf(d) === 0) return paras[i]; return null; }
  var T = { salut: trouve("Gather round"), chapo: trouve("Most of us met"), quatre: trouve("In the book there"), ouest: trouve("The Wicked Witch of the West"), fonte: trouve("That's how it ends"), glinda: trouve("And then there"), gage: trouve("Good witches"), livre: trouve("The book itself"), carte: trouve("Baum's publisher"), film: trouve("A lot of what we"), lire: trouve("The book is in"), q: trouve("Which witch") };
  for (var k in T) if (!T[k]) return;
  var ims = [];
  Array.prototype.forEach.call(b.querySelectorAll(".une img, .corps img"), function (im) { var s = im.currentSrc || im.src; if (!ims.some(function (x) { return x.s === s; })) ims.push({ s: s, a: im.getAttribute("alt") || "" }); });
  function im(mot) { for (var i = 0; i < ims.length; i++) if (ims[i].a.indexOf(mot) >= 0) return ims[i]; return null; }
  var I = { couv: im("first edition cover"), nord: im("of the North"), ouest: im("of the West"), fonte: im("melting"), est: im("of the East"), voeu: im("grants"), page: im("page of the 1900"), carte: im("map of Oz") };
  for (k in I) if (!I[k]) return;
  var C = "https://upload.wikimedia.org/wikipedia/commons/";
  var DET = { maison: C + "a/a7/Wizoz_house.jpg", singe: C + "a/ac/The_Wonderful_Wizard_of_Oz_Book_-_p177.jpg", soldats: C + "8/86/The_Wonderful_Wizard_of_Oz_Book_-_p175.jpg", parapluie: C + "4/49/The_Wonderful_Wizard_of_Oz_Book_-_p183.jpg", souliers: C + "1/1a/Dorothy_Gale_with_silver_shoes.jpg" };
  var GLINDA = C + "1/10/Glinda.jpg", GAGE = C + "6/6f/Matilda_Joslyn_Gage_cph.3b20693.jpg";
  var fiche = [];
  Array.prototype.forEach.call(c.querySelectorAll("p.npf_chat"), function (p) { var bb = p.querySelector("b"), t = p.textContent; if (bb) fiche.push([bb.textContent.replace(/:\s*$/, "").trim(), t.slice(bb.textContent.length).replace(/^\s*:?\s*/, "").trim()]); });
  function e(s) { var d = document.createElement("div"); d.textContent = s; return d.innerHTML; }
  function det(k, cls) { return '<img class="oz-det ' + cls + '" data-det="' + DET[k] + '" alt="" aria-hidden="true">'; }
  function ini(s) { return '<span class="oz-ini">' + e(s.charAt(0)) + "</span>" + e(s.slice(1)); }
  var film = e(T.film).replace("the shoes are silver", 'the shoes are <span class="oz-argent">silver</span>').replace("ruby red", '<span class="oz-rubis">ruby red</span>');

  var DOS = [
    { cle: "est", nom: "the witch of the east", pays: "the Munchkins, blue", coul: "#2f4f93", img: I.est, txt: "Crushed under Dorothy's house in the very first chapter. Her silver shoes are all that's left of her." },
    { cle: "nord", nom: "the witch of the north", pays: "the Gillikins, purple", coul: "#5d3d7e", img: I.nord, txt: "A little old woman in white. The kiss she leaves on Dorothy's forehead protects her all the way to the Emerald City and beyond." },
    { cle: "ouest", nom: "the witch of the west", pays: "the Winkies, yellow", coul: "#b38a1c", img: I.ouest, txt: T.ouest },
    { cle: "sud", nom: "the witch of the south", pays: "the Quadlings, red", coul: "#8f2622", img: { s: GLINDA, a: "Glinda, the Good Witch of the South, W. W. Denslow, 1900" }, txt: T.glinda }
  ];

  var css = [
    ".billet.biblio{ position:relative;max-width:1120px;margin-bottom:70px;padding:0;border:0;color:var(--encre);background:#0b0708;overflow-x:clip;font:400 19px/1.6 'Instrument Serif',serif}",
    ".biblio p{ margin:0 0 1em}.biblio img{ display:block;max-width:100%;height:auto}.biblio figure{ margin:0}",
    ".biblio .oz-leg{ font:400 13px/1.4 'Instrument Serif',serif;color:var(--doux);margin-top:8px}",
    ".biblio .oz-astuce{ font:400 26px/1 'Princess Sofia',cursive;color:var(--rose)}",
    ".biblio .oz-ini{ float:left;font:400 82px/.78 'UnifrakturMaguntia',serif;color:var(--rose);margin:6px 12px 0 0}",
    /* le livre de 1900, en objet */
    ".biblio .oz-ouv{ display:grid;grid-template-columns:5fr 7fr;gap:60px;align-items:center;padding:60px 0 40px}",
    ".biblio .oz-scene{ perspective:1600px;display:flex;justify-content:center;padding:30px 0}",
    ".biblio .oz-objet{ position:relative;width:300px;height:372px;transform-style:preserve-3d;transform:rotateY(-26deg) rotateX(7deg);transition:transform .25s ease-out;animation:oz-flotte 7s ease-in-out infinite}",
    "@keyframes oz-flotte{ 0%,100%{ translate:0 0} 50%{ translate:0 -10px}}",
    ".biblio .oz-face{ position:absolute;backface-visibility:hidden}",
    ".biblio .oz-avant{ inset:0;transform:translateZ(22px);box-shadow:inset 6px 0 10px rgba(0,0,0,.35)}",
    ".biblio .oz-avant img{ width:100%;height:100%;object-fit:cover}",
    ".biblio .oz-dos{ top:0;left:0;width:44px;height:100%;background:#6f8f4a;transform:rotateY(-90deg) translateZ(22px);display:flex;align-items:center;justify-content:center;box-shadow:inset -8px 0 14px rgba(0,0,0,.35)}",
    ".biblio .oz-dos span{ writing-mode:vertical-rl;transform:rotate(180deg);font:400 15px/1 'Instrument Serif',serif;color:#c63a32;white-space:nowrap}",
    ".biblio .oz-tranche{ top:4px;left:calc(100% - 44px);width:44px;height:calc(100% - 8px);background:#e8dfc6;background-image:repeating-linear-gradient(90deg,rgba(0,0,0,.07) 0 1px,transparent 1px 3px);transform:rotateY(90deg) translateZ(22px)}",
    ".biblio .oz-arriere{ inset:0;background:#5f7c3e;transform:rotateY(180deg) translateZ(22px)}",
    ".biblio .oz-ombre{ position:absolute;left:10%;right:0;bottom:-34px;height:26px;background:rgba(0,0,0,.6);filter:blur(16px);transform:translateZ(-40px)}",
    ".biblio .oz-salle{ font:400 17px 'Instrument Serif',serif;color:var(--doux);margin-bottom:22px}.biblio .oz-salle b{ font-weight:400;color:var(--rose)}",
    ".biblio .oz-salut{ font:400 34px 'Princess Sofia',cursive;color:var(--rose);margin:0 0 8px}",
    ".billet.biblio .oz-ouv h1{ margin:0 0 26px;font:400 104px/.9 'UnifrakturMaguntia',serif;color:var(--encre)}",
    ".biblio .oz-chapo{ font-size:24px;line-height:1.42;max-width:520px}",
    /* l'étagère */
    ".biblio .oz-etagere-zone{ margin-top:80px}",
    ".biblio .oz-intro{ max-width:720px;margin:0 auto 46px}",
    ".biblio .oz-etagere{ display:grid;grid-template-columns:auto 1fr;gap:44px;align-items:end}",
    ".biblio .oz-dos-rang{ display:flex;align-items:flex-end;gap:6px;padding:0 0 0 8px;border-bottom:10px solid #2b1d14;box-shadow:0 18px 26px rgba(0,0,0,.6)}",
    ".biblio .oz-tome{ appearance:none;border:0;cursor:pointer;width:62px;height:340px;padding:18px 0;display:flex;flex-direction:column;align-items:center;justify-content:space-between;color:#e8d9a8;transition:transform .45s cubic-bezier(.3,1.4,.5,1),filter .3s;box-shadow:inset 6px 0 10px rgba(255,255,255,.12),inset -8px 0 12px rgba(0,0,0,.4)}",
    ".biblio .oz-tome:nth-child(2){ height:360px}.biblio .oz-tome:nth-child(3){ height:384px}.biblio .oz-tome:nth-child(4){ height:350px}",
    ".biblio .oz-tome .t{ writing-mode:vertical-rl;transform:rotate(180deg);font:400 20px/1 'Instrument Serif',serif;white-space:nowrap}",
    ".biblio .oz-tome .n{ font:400 22px/1 'Instrument Serif',serif;border-top:1px solid rgba(232,217,168,.6);border-bottom:1px solid rgba(232,217,168,.6);padding:4px 0}",
    ".biblio .oz-tome:hover{ transform:translateY(-10px)}",
    ".biblio .oz-tome.ouvert{ transform:translateY(-34px) rotate(-3deg);filter:brightness(1.15)}",
    ".biblio .oz-tome:focus-visible{ outline:2px solid var(--rose);outline-offset:4px}",
    ".biblio .oz-feuillet{ display:grid;grid-template-columns:2fr 3fr;gap:34px;align-items:center;min-height:384px}",
    ".biblio .oz-feuillet img{ max-height:420px;width:auto;margin:0 auto;animation:oz-entre .6s ease}",
    ".biblio .oz-feuillet .oz-fond-blanc img{ background:#efe6cf;padding:14px}",
    ".biblio .oz-feuillet h3{ margin:0 0 6px;font:400 44px/1 'UnifrakturMaguntia',serif;color:var(--encre)}",
    ".biblio .oz-feuillet .pays{ font:400 26px 'Princess Sofia',cursive;margin-bottom:14px}",
    ".biblio .oz-feuillet p{ animation:oz-entre .6s ease}",
    "@keyframes oz-entre{ from{ opacity:0;transform:translateY(10px)} to{ opacity:1;transform:none}}",
    ".biblio .oz-det{ display:block;pointer-events:none;opacity:0;transition:opacity 1s ease}",
    ".biblio .oz-det.pret{ opacity:1}",
    ".biblio .oz-titre{ position:relative}",
    ".biblio .oz-maison{ position:absolute;right:30px;top:-46px;width:96px;animation:oz-tourne 6s ease-in-out infinite}",
    "@keyframes oz-tourne{ 0%,100%{ transform:rotate(-8deg) translateY(0)} 50%{ transform:rotate(7deg) translateY(-14px)}}",
    ".biblio .oz-etagere-zone{ position:relative}",
    ".biblio .oz-singe{ position:absolute;left:-20px;top:-70px;width:230px;animation:oz-vole 9s ease-in-out infinite}",
    "@keyframes oz-vole{ 0%,100%{ transform:translate(0,0) rotate(-3deg)} 50%{ transform:translate(26px,-18px) rotate(3deg)}}",
    ".biblio .oz-sous-etagere{ display:flex;align-items:center;justify-content:space-between;margin-top:20px}",
    ".biblio .oz-soldats{ width:300px}",
    ".biblio .oz-parapluie{ width:170px;margin:26px 0 0 auto}",
    ".biblio .oz-souliers{ width:190px;margin:20px 0 0 auto;transform:rotate(3deg)}",
    /* la fonte */
    ".biblio .oz-fonte{ display:grid;grid-template-columns:7fr 5fr;gap:44px;align-items:center;margin-top:72px}",
    ".biblio .oz-flaque{ position:relative;cursor:crosshair}",
    ".biblio .oz-flaque img{ width:100%;transition:filter .2s}",
    ".biblio .oz-flaque .oz-astuce{ position:absolute;right:12px;bottom:-34px}",
    /* Matilda Gage */
    ".biblio .oz-gage{ display:grid;grid-template-columns:4fr 8fr;gap:50px;align-items:center;margin-top:72px}",
    ".biblio .oz-gage figure img{ filter:sepia(.35) contrast(1.05);transform:rotate(-2.5deg);box-shadow:0 20px 40px rgba(0,0,0,.7)}",
    ".biblio .oz-citation{ margin:36px 0 0;font:400 36px/1.15 'Instrument Serif',serif;color:var(--encre);max-width:980px}",
    ".biblio .oz-citation em{ font-style:normal;color:var(--rose)}",
    ".biblio .oz-citation small{ display:block;margin-top:16px;font:400 16px 'Instrument Serif',serif;color:var(--doux)}",
    /* le texte imprimé par-dessus le dessin, comme dans l'édition de 1900 */
    ".biblio .oz-imprime{ position:relative;margin-top:60px;padding:70px 0 70px;display:grid;grid-template-columns:8fr 4fr;gap:40px;align-items:center}",
    ".biblio .oz-calque{ position:absolute;left:-30px;right:28%;top:-20px;bottom:-20px;background:url('" + "IMGNORD" + "') center/contain no-repeat;filter:invert(1) sepia(1) saturate(3) hue-rotate(160deg) brightness(.75);opacity:.42;mix-blend-mode:screen;pointer-events:none}",
    ".biblio .oz-imprime > p{ position:relative;font-size:27px;line-height:1.42;color:var(--encre)}",
    ".biblio .oz-imprime figure img{ transform:rotate(3deg);box-shadow:0 20px 40px rgba(0,0,0,.7)}",
    /* la carte qu'on remet à l'endroit */
    ".biblio .oz-carte{ display:grid;grid-template-columns:8fr 4fr;gap:40px;align-items:center;margin-top:72px}",
    ".biblio .oz-carte-img{ transition:transform 1.2s cubic-bezier(.6,0,.3,1);box-shadow:0 22px 44px rgba(0,0,0,.75)}",
    ".biblio .oz-carte-img.retourne{ transform:scaleX(-1)}",
    ".biblio .oz-bouton{ appearance:none;border:0;background:none;padding:0;margin-top:18px;cursor:pointer;font:400 28px/1 'Princess Sofia',cursive;color:var(--rose);border-bottom:1px solid currentColor}",
    /* le film */
    ".biblio .oz-film{ display:grid;grid-template-columns:5fr 7fr;gap:50px;align-items:center;margin-top:72px}",
    ".biblio .oz-film p{ font-size:22px}",
    ".biblio .oz-argent{ color:#cfd5da;text-shadow:0 0 10px rgba(207,213,218,.4)}",
    ".biblio .oz-rubis{ color:#c4142f}",
    ".biblio .oz-film figure img{ background:#efe6cf;padding:12px;transform:rotate(-2deg)}",
    /* la fiche de prêt */
    ".biblio .oz-fin{ display:grid;grid-template-columns:5fr 7fr;gap:60px;align-items:center;margin-top:80px}",
    ".biblio .oz-carton{ position:relative;background:#e9dfc4;color:#2a211b;padding:26px 28px 30px;transform:rotate(-2deg);box-shadow:0 26px 50px rgba(0,0,0,.75);font:400 16px/1.5 'Instrument Serif',serif}",
    ".biblio .oz-carton h4{ margin:0 0 4px;font:400 30px/1 'UnifrakturMaguntia',serif;color:#2a211b}",
    ".biblio .oz-carton .sous{ font:400 13px 'Instrument Sans',sans-serif;color:#6b5b4b;margin-bottom:14px}",
    ".biblio .oz-carton .ligne{ display:flex;justify-content:space-between;gap:12px;border-bottom:1px solid #b9ab8c;padding:5px 0}",
    ".biblio .oz-carton .ligne b{ font-weight:400;color:#8b2a24}",
    ".biblio .oz-prets{ margin-top:16px;border-top:2px solid #8b2a24}",
    ".biblio .oz-prets .ligne span:first-child{ font:600 13px 'Instrument Sans',sans-serif;color:#8b2a24;letter-spacing:.02em;transform:rotate(-2deg);display:inline-block;opacity:0;scale:1.6;transition:opacity .2s,scale .25s cubic-bezier(.3,1.6,.5,1)}",
    ".biblio .oz-carton.oz-vu .oz-prets .ligne span:first-child{ opacity:.85;scale:1}",
    ".biblio .oz-prets .ligne span:last-child{ font:400 22px 'Princess Sofia',cursive;color:#2b3b6b}",
    ".biblio .oz-question{ font:400 58px/1.1 'Princess Sofia',cursive;color:var(--rose)}",
    ".biblio .oz-lire{ font-size:22px;margin-bottom:30px}",
    ".biblio .etiquettes,.biblio .meta,.biblio .folio,.biblio .suite{ display:flex;flex-wrap:wrap;justify-content:center;gap:6px 14px;margin:40px 0 0;text-align:center;font-family:'Instrument Sans',sans-serif}",
    "@media (max-width:860px){",
    " .billet.biblio{ padding:0 16px}",
    " .biblio .oz-ouv,.biblio .oz-etagere,.biblio .oz-feuillet,.biblio .oz-fonte,.biblio .oz-gage,.biblio .oz-imprime,.biblio .oz-carte,.biblio .oz-film,.biblio .oz-fin{ display:block}",
    " .biblio .oz-objet{ width:220px;height:273px}",
    " .billet.biblio .oz-ouv h1{ font-size:62px;margin-top:30px}",
    " .biblio .oz-dos-rang{ justify-content:center;margin-bottom:30px}.biblio .oz-tome{ width:52px;height:240px!important}",
    " .biblio .oz-feuillet img{ max-height:300px;margin-bottom:20px}",
    " .biblio .oz-citation{ font-size:28px}",
    " .biblio .oz-imprime > p{ font-size:21px}.biblio .oz-calque{ left:0;right:0}",
    " .biblio .oz-fonte > *,.biblio .oz-gage > *,.biblio .oz-carte > *,.biblio .oz-film > *,.biblio .oz-fin > *{ margin-bottom:28px}",
    " .biblio .oz-question{ font-size:40px}",
    " .biblio .oz-singe{ position:relative;left:0;top:0;width:150px;margin-bottom:10px}.biblio .oz-maison{ width:70px;top:-10px}.biblio .oz-soldats{ width:180px}",
    "}"
  ].join("\n").replace("IMGNORD", I.nord.s);

  var h =
    '<div class="oz-ouv"><div class="oz-scene"><div class="oz-objet"><div class="oz-face oz-arriere"></div><div class="oz-face oz-tranche"></div><div class="oz-face oz-dos"><span>The Wonderful Wizard of Oz · Baum</span></div><div class="oz-face oz-avant"><img src="' + I.couv.s + '" alt="' + e(I.couv.a) + '"></div><div class="oz-ombre"></div></div></div>' +
      '<div class="oz-titre">' + det("maison", "oz-maison") + '<div class="oz-salle"><b>VI</b> the library</div><p class="oz-salut">' + e(T.salut) + '</p><h1>the witches of oz</h1><p class="oz-chapo">' + e(T.chapo) + "</p></div></div>" +
    '<section class="oz-etagere-zone">' + det("singe", "oz-singe") + '<p class="oz-intro">' + ini(T.quatre) + "</p>" +
      '<div class="oz-etagere"><div class="oz-dos-rang" role="tablist">' + DOS.map(function (d, i) { return '<button class="oz-tome' + (i === 2 ? " ouvert" : "") + '" role="tab" aria-selected="' + (i === 2) + '" data-i="' + i + '" style="background:' + d.coul + '"><span class="n">' + ["E", "N", "W", "S"][i] + '</span><span class="t">' + d.nom + '</span><span class="n">1900</span></button>'; }).join("") + '</div><div class="oz-feuillet" role="tabpanel"></div></div>' +
      '<div class="oz-sous-etagere"><div class="oz-astuce">pull a book off the shelf</div>' + det("soldats", "oz-soldats") + "</div></section>" +
    '<section class="oz-fonte"><div class="oz-flaque"><svg width="0" height="0" style="position:absolute"><filter id="oz-fond"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.09" numOctaves="2" seed="7" result="b"/><feDisplacementMap in="SourceGraphic" in2="b" scale="0" xChannelSelector="R" yChannelSelector="G"/></filter></svg><img src="' + I.fonte.s + '" alt="' + e(I.fonte.a) + '"><span class="oz-astuce">pour the water on her</span></div><div><p>' + ini(T.fonte) + '</p><div class="oz-leg">' + e(I.fonte.a) + "</div>" + det("parapluie", "oz-parapluie") + "</div></section>" +
    '<section class="oz-gage"><figure><img src="' + GAGE + '" alt="Matilda Joslyn Gage, Library of Congress"><div class="oz-leg" style="margin-top:22px">Matilda Joslyn Gage, Library of Congress</div></figure><div><p>' + ini(T.gage) + "</p>" +
      '<blockquote class="oz-citation">“The most stupendous system of organized robbery known has been that of <em>the church towards woman</em>.”<small>Matilda Joslyn Gage, Woman, Church and State, 1893</small></blockquote></div></section>' +
    '<section class="oz-imprime"><div class="oz-calque" aria-hidden="true"></div><p>' + e(T.livre) + '</p><figure><img src="' + I.page.s + '" alt="' + e(I.page.a) + '"><div class="oz-leg">' + e(I.page.a) + "</div></figure></section>" +
    '<section class="oz-carte"><figure><img class="oz-carte-img" src="' + I.carte.s + '" alt="' + e(I.carte.a) + '"><div class="oz-leg">' + e(I.carte.a) + '</div></figure><div><p>' + ini(T.carte) + '</p><button class="oz-bouton" type="button">turn it the right way</button></div></section>' +
    '<section class="oz-film"><figure><img src="' + I.voeu.s + '" alt="' + e(I.voeu.a) + '"><div class="oz-leg">' + e(I.voeu.a) + "</div></figure><div><p>" + film + "</p>" + det("souliers", "oz-souliers") + "</div></section>" +
    '<section class="oz-fin">' + (fiche.length ? '<div class="oz-carton"><h4>the witching hour library</h4><div class="sous">book card · room VI</div>' + fiche.map(function (r) { return '<div class="ligne"><b>' + e(r[0]) + "</b><span>" + e(r[1]) + "</span></div>"; }).join("") + '<div class="oz-prets">' + [["17 MAY 1900", "D. Gale"], ["AUG 1939", "Glinda"], ["1995", "E. Thropp"], ["TODAY", "you"]].map(function (x) { return '<div class="ligne"><span>' + x[0] + "</span><span>" + x[1] + "</span></div>"; }).join("") + "</div></div>" : "") +
      '<div><p class="oz-lire">' + e(T.lire) + '</p><p class="oz-question">' + e(T.q) + "</p></div></section>";

  var garde = Array.prototype.filter.call(b.children, function (x) { return /etiquettes|meta|folio|suite/.test(x.className); });
  b.innerHTML = h; garde.forEach(function (x) { b.appendChild(x); });
  b.className = "billet biblio";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);


  /* les petits dessins de Denslow : on enlève le papier blanc autour, pour qu'ils se posent directement sur le noir */
  Array.prototype.forEach.call(b.querySelectorAll("img.oz-det"), function (el) {
    var src = el.getAttribute("data-det"), im2 = new Image(); im2.crossOrigin = "anonymous";
    im2.onload = function () {
      try {
        var sc = Math.min(1, 700 / im2.naturalWidth), W = Math.round(im2.naturalWidth * sc), H = Math.round(im2.naturalHeight * sc);
        var cv = document.createElement("canvas"); cv.width = W; cv.height = H; var x = cv.getContext("2d"); x.drawImage(im2, 0, 0, W, H);
        var img = x.getImageData(0, 0, W, H), d = img.data, n = W * H, vu = new Uint8Array(n), file = new Int32Array(n), t = 0, q = 0;
        function blanc(i) { var r = d[i * 4], g = d[i * 4 + 1], bl = d[i * 4 + 2], mx = Math.max(r, g, bl), mn = Math.min(r, g, bl); return mn > 200 && mx - mn < 45; }
        for (var i = 0; i < n; i++) { var px = i % W, py = (i / W) | 0; if ((px === 0 || py === 0 || px === W - 1 || py === H - 1) && blanc(i)) { vu[i] = 1; file[t++] = i; } }
        while (q < t) { var j = file[q++], jx = j % W; [jx > 0 ? j - 1 : -1, jx < W - 1 ? j + 1 : -1, j - W, j + W].forEach(function (m) { if (m >= 0 && m < n && !vu[m] && blanc(m)) { vu[m] = 1; file[t++] = m; } }); }
        for (i = 0; i < n; i++) if (vu[i]) d[i * 4 + 3] = 0;
        x.putImageData(img, 0, 0); el.src = cv.toDataURL("image/png"); el.classList.add("pret");
      } catch (err) { el.src = src; el.classList.add("pret"); }
    };
    im2.onerror = function () { el.remove(); };
    im2.src = src;
  });
  /* le livre suit légèrement la souris */
  var obj = b.querySelector(".oz-objet"), scene = b.querySelector(".oz-ouv");
  if (obj && scene) {
    scene.addEventListener("pointermove", function (ev) { var r = scene.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width - .5, y = (ev.clientY - r.top) / r.height - .5; obj.style.transform = "rotateY(" + (-26 + x * 26) + "deg) rotateX(" + (7 - y * 12) + "deg)"; });
    scene.addEventListener("pointerleave", function () { obj.style.transform = ""; });
  }
  /* l'étagère : on tire un livre et sa sorcière apparaît */
  var tomes = b.querySelectorAll(".oz-tome"), feuillet = b.querySelector(".oz-feuillet");
  function montre(i) {
    var d = DOS[i];
    Array.prototype.forEach.call(tomes, function (t, j) { t.classList.toggle("ouvert", j === i); t.setAttribute("aria-selected", j === i); });
    feuillet.innerHTML = '<figure class="' + (d.cle === "nord" || d.cle === "est" || d.cle === "ouest" ? "oz-fond-blanc" : "") + '"><img src="' + d.img.s + '" alt="' + e(d.img.a) + '"><div class="oz-leg" style="text-align:center">' + e(d.img.a) + '</div></figure><div><h3>' + d.nom + '</h3><div class="pays" style="color:' + d.coul + ';filter:brightness(1.6)">' + d.pays + "</div><p>" + e(d.txt) + "</p></div>";
  }
  Array.prototype.forEach.call(tomes, function (t) { t.addEventListener("click", function () { montre(+t.getAttribute("data-i")); }); });
  montre(2);
  /* la sorcière fond quand on passe dessus */
  var flaque = b.querySelector(".oz-flaque"), dep = b.querySelector("#oz-fond feDisplacementMap"), fimg = flaque && flaque.querySelector("img");
  if (flaque && dep && fimg) {
    var cible = 0, val = 0;
    flaque.addEventListener("pointerenter", function () { cible = 70; fimg.style.filter = "url(#oz-fond)"; });
    flaque.addEventListener("pointerleave", function () { cible = 0; });
    (function boucle() { val += (cible - val) * .05; dep.setAttribute("scale", val.toFixed(1)); if (val < .5 && cible === 0) fimg.style.filter = ""; requestAnimationFrame(boucle); })();
  }
  /* la carte : on la remet à l'endroit */
  var bouton = b.querySelector(".oz-bouton"), carte = b.querySelector(".oz-carte-img");
  if (bouton && carte) bouton.addEventListener("click", function () { var r = carte.classList.toggle("retourne"); bouton.textContent = r ? "put it back the way Baum's publisher printed it" : "turn it the right way"; });
  /* les tampons de la fiche tombent un par un */
  var carton = b.querySelector(".oz-carton");
  if (carton) {
    Array.prototype.forEach.call(carton.querySelectorAll(".oz-prets .ligne span:first-child"), function (s, i) { s.style.transitionDelay = (i * .45) + "s"; });
    if ("IntersectionObserver" in window) { var ob = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { carton.classList.add("oz-vu"); ob.disconnect(); } }, { threshold: .4 }); ob.observe(carton); } else carton.classList.add("oz-vu");
  }
})();
