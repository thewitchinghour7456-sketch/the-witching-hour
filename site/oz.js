/* mise en page « argent » pour the witches of oz : noir et argent, les dessins de 1900 en lignes argentées sur des disques gris comme des pleines lunes, des objets posés en biais ; la seule couleur est le rouge des souliers du film */
(function () {
  var ID = "835880640083820544";
  var b = document.getElementById("p" + ID); if (!b) return;
  var c = b.querySelector(".corps"); if (!c) return;
  var paras = Array.prototype.slice.call(c.querySelectorAll("p")).map(function (p) { return p.textContent.replace(/\s+/g, " ").trim(); });
  var RETOUCHES = [[", which I’ve always found very satisfying.", "."], [" Fans have been arguing about it for a century.", ""], [" It’s short, it’s stranger than the film, and the witches are much better.", " It’s short and stranger than the film."]];
  paras = paras.map(function (t) { RETOUCHES.forEach(function (r) { t = t.split(r[0]).join(r[1]); }); return t; });
  function norm(x) { return x.replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"'); }
  function trouve(d) { for (var i = 0; i < paras.length; i++) if (norm(paras[i]).indexOf(norm(d)) === 0) return paras[i]; return null; }
  var T = { salut: trouve("Gather round"), chapo: trouve("Most of us met"), quatre: trouve("In the book there"), ouest: trouve("The Wicked Witch of the West"), fonte: trouve("That's how it ends"), glinda: trouve("And then there"), gage: trouve("Good witches"), livre: trouve("The book itself"), carte: trouve("Baum's publisher"), film: trouve("A lot of what we"), lire: trouve("The book is in"), q: trouve("Which witch") };
  for (var k in T) if (!T[k]) return;
  var ims = [];
  Array.prototype.forEach.call(b.querySelectorAll(".une img, .corps img"), function (im) { var s = im.currentSrc || im.src; if (!ims.some(function (x) { return x.s === s; })) ims.push({ s: s, a: im.getAttribute("alt") || "" }); });
  function im(mot) { for (var i = 0; i < ims.length; i++) if (norm(ims[i].a).indexOf(norm(mot)) >= 0) return ims[i]; return null; }
  var I = { couv: im("first edition cover"), nord: im("of the North"), ouest: im("of the West"), fonte: im("melting"), est: im("of the East"), voeu: im("grants"), page: im("page of the 1900"), carte: im("map of Oz") };
  for (k in I) if (!I[k]) return;
  var C = "https://upload.wikimedia.org/wikipedia/commons/";
  var X = { dorothy: C + "1/1a/Dorothy_Gale_with_silver_shoes.jpg", glinda: C + "1/10/Glinda.jpg", gage: C + "6/6f/Matilda_Joslyn_Gage_cph.3b20693.jpg", pieds: C + "8/89/Wizoz_feet.png", course: C + "thumb/2/26/The_Wonderful_Wizard_of_Oz_Book_-_p309b.jpg/960px-The_Wonderful_Wizard_of_Oz_Book_-_p309b.jpg", trone: C + "thumb/9/9d/The_Wonderful_Wizard_of_Oz_Book_-_p157.jpg/960px-The_Wonderful_Wizard_of_Oz_Book_-_p157.jpg", foret: C + "thumb/3/3e/The_Wonderful_Wizard_of_Oz_Book_-_p61.png/960px-The_Wonderful_Wizard_of_Oz_Book_-_p61.png", o179: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/P179-Banking-Under-Difficulties-ornament.tif/lossy-page1-330px-P179-Banking-Under-Difficulties-ornament.tif.jpg", o73: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/P73-Banking-Under-Difficulties-ornament.tif/lossy-page1-330px-P73-Banking-Under-Difficulties-ornament.tif.jpg", o17: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/P17-Banking-Under-Difficulties-ornament.tif/lossy-page1-330px-P17-Banking-Under-Difficulties-ornament.tif.jpg", losange: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Fleuron_Lemerre_001.png/330px-Fleuron_Lemerre_001.png", chouette: "https://upload.wikimedia.org/wikipedia/commons/7/73/Pacotilha_poetica_typographic_ornament_20.png", affiche: C + "8/87/Fred_R._Hamlin%27s_musical_extravaganza%2C_The_wizard_of_Oz_LCCN2014636751.jpg", maison: C + "a/a7/Wizoz_house.jpg", singe: C + "a/ac/The_Wonderful_Wizard_of_Oz_Book_-_p177.jpg" };
  var fiche = [];
  Array.prototype.forEach.call(c.querySelectorAll("p.npf_chat"), function (p) { var bb = p.querySelector("b"), t = p.textContent; if (bb) fiche.push([bb.textContent.replace(/:\s*$/, "").trim(), t.slice(bb.textContent.length).replace(/^\s*:?\s*/, "").trim()]); });
  function e(s) { var d = document.createElement("div"); d.textContent = s; return d.innerHTML; }
  function ini(s) { return '<span class="ag-ini">' + e(s.charAt(0)) + "</span>" + e(s.slice(1)); }
  function trait(src, cls, alt) { return '<img class="ag-trait ' + (cls || "") + '" src="' + src + '" alt="' + e(alt || "") + '">'; }
  function lune(src, alt, nom, sous, cls) { return '<figure class="ag-lune ' + (cls || "") + '"><div class="disque">' + trait(src, "ag-net", alt) + '</div><figcaption><b>' + nom + "</b>" + sous + "</figcaption></figure>"; }
  var nuancier = '<div class="ag-nuancier">' + [["Munchkins","blue","#9a9a9a","#3b5fa8"],["Winkies","yellow","#c9c9c9","#e2c23a"],["Gillikins","purple","#6f6f6f","#7a4a9c"],["Quadlings","red","#555","#b52a2a"]].map(function (x) { return '<div class="ag-puce" style="--g:' + x[2] + ';--c:' + x[3] + '"><i></i><span><b>' + x[1] + "</b>" + x[0] + "</span></div>"; }).join("") + '</div><div class="ag-nuancier-note">everything here is silver, touch them to see the colours</div>';
  function orn(src) { return '<div class="ag-orn">' + trait(src, "ag-net", "") + "</div>"; }
  var BAUM = ["Now the Wicked Witch of the West had but one eye, yet that was as powerful as a telescope, and could see everywhere.", "\u201cSee what you have done!\u201d she screamed. \u201cIn a minute I shall melt away.\u201d", "All you have to do is to knock the heels together three times and command the shoes to carry you wherever you wish to go.", "Aunt Em had just come out of the house to water the cabbages when she looked up and saw Dorothy running toward her."];
  var mur = ""; for (var m = 0; m < 9; m++) mur += BAUM.join(" ") + " ";
  function etoiles(n, seed) { var h = ""; for (var i = 0; i < n; i++) { var x = (seed * 37 + i * 53) % 100, y = (seed * 17 + i * 29) % 46, t = 12 + ((i * 7 + seed) % 4) * 7; h += '<svg class="ag-etoile" viewBox="0 0 24 24" style="left:' + x + '%;top:' + y + '%;width:' + t + 'px;animation-delay:' + (i % 5) * .7 + 's"><path d="M12 1l3.1 7.3 7.9.7-6 5.2 1.8 7.8L12 17.9 5.2 22l1.8-7.8-6-5.2 7.9-.7z"/></svg>'; } return '<div class="ag-ciel">' + h + "</div>"; }
  var bouts = '<div class="ag-bouts" aria-hidden="true"><span class="b1">Oz</span><span class="b2">silver</span><span class="b3">WITCH</span><span class="b4">1900</span><span class="b5">ruby</span><span class="b6">Wicked</span><span class="b7">chapter XII</span></div>';
  function note(txt, cls, w, h, d) { return '<span class="ag-note ' + cls + '"><span class="mot">' + txt + '</span><svg class="fl" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + " " + h + '"><path pathLength="1" d="' + d + '"/></svg></span>'; }
  var notes = {
    parapluie: note("the umbrella. keep it in mind", "n-parapluie", 60, 250, "M30 245 C 8 180, 52 80, 25 8 M25 8 l -8 12 M25 8 l 9 11"),
    zero: note("my favourite number on this page", "n-zero", 90, 70, "M84 62 C 70 40, 40 30, 10 10 M10 10 l 15 2 M10 10 l 4 14"),
    regard: note("look at that stare", "n-regard", 60, 300, "M30 295 C 8 220, 50 100, 26 8 M26 8 l -8 12 M26 8 l 9 11"),
    est: note("east is on the left. don't ask", "n-est", 150, 80, "M144 70 C 110 72, 60 60, 12 20 M12 20 l 14 3 M12 20 l 3 14"),
    affiche: note("the Tin Man got the poster, not the witch", "n-affiche", 60, 170, "M30 165 C 10 120, 48 60, 26 8 M26 8 l -8 12 M26 8 l 9 11"),
    trone: note("her throne", "n-trone", 80, 60, "M8 8 C 30 20, 50 34, 70 52 M70 52 l -14 -2 M70 52 l -3 -14")
  };
  var film = e(T.film).replace("the shoes are silver", 'the shoes are <span class="ag-argent">silver</span>').replace("ruby red", '<span class="ag-rubis">ruby red</span>');

  var css = [
    ".billet.argent{ --ag:#cdd2d6;position:relative;max-width:1120px;margin-bottom:70px;padding:0;border:0;color:var(--encre);background:#0b0708;overflow-x:clip;font:400 19px/1.6 'EB Garamond',serif}",
    ".argent p{ margin:0 0 1em}.argent img{ display:block;max-width:100%;height:auto}.argent figure{ margin:0}",
    ".argent .ag-leg{ font:400 13px/1.4 'EB Garamond',serif;color:var(--doux);margin-top:10px}",
    ".argent .ag-ini{ float:left;font:400 84px/.78 'UnifrakturMaguntia',serif;color:var(--ag);margin:6px 12px 0 0}",
    ".argent .ag-main{ font:400 28px/1 'Princess Sofia',cursive;color:var(--rose)}",
    /* les dessins de 1900 passés en lignes d'argent : on inverse le papier blanc en noir et le trait noir en argent */
    ".argent .ag-trait{ filter:grayscale(1) invert(1) contrast(1.15) brightness(1.05);mix-blend-mode:screen}",
    ".argent .ag-net{ filter:grayscale(1) invert(1) contrast(2.3) brightness(.95)!important;mix-blend-mode:screen!important}",
    ".argent .ag-gris{ filter:grayscale(1) contrast(1.05)}",
    ".argent .ag-biais-g{ transform:rotate(-4deg)}.argent .ag-biais-d{ transform:rotate(3.5deg)}",
    ".argent .ag-ombre{ box-shadow:0 26px 50px rgba(0,0,0,.8)}",
    /* ouverture */
    ".argent .ag-ouv{ position:relative;height:900px}",
    ".argent .ag-mot{ position:absolute;left:0;top:50px;font:400 clamp(160px,27vw,360px)/.8 'EB Garamond',serif;color:var(--ag);letter-spacing:-.02em;white-space:nowrap}",
    ".argent .ag-reflet{ position:absolute;left:0;top:calc(50px + .822em);font:400 clamp(160px,27vw,360px)/.8 'EB Garamond',serif;color:var(--ag);letter-spacing:-.02em;white-space:nowrap;transform:scaleY(-1);opacity:.13;-webkit-mask:linear-gradient(to top,#000,transparent 70%);mask:linear-gradient(to top,#000,transparent 70%)}",
    ".argent .ag-dorothy{ position:absolute;right:30px;top:110px;width:min(470px,38vw)}",
    ".argent .ag-ouv .t{ position:absolute;left:40px;top:520px;width:560px}",
    ".argent .ag-salle{ font:400 17px 'EB Garamond',serif;color:var(--doux);margin-bottom:10px}.argent .ag-salle b{ font-weight:400;color:var(--rose)}",
    ".argent .ag-salut{ font:400 32px 'Princess Sofia',cursive;color:var(--rose);margin:0 0 6px}",
    ".billet.argent .ag-ouv h1{ margin:0 0 18px;font:400 72px/.95 'UnifrakturMaguntia',serif;color:var(--encre)}",
    ".billet.argent .ag-ouv h1 span{ color:var(--ag)}",
    ".argent .ag-chapo{ font-size:22px;line-height:1.45}",
    ".argent .ag-billet.ag-billet1{ position:absolute;right:70px;bottom:40px;width:270px}",
    /* le billet en biais */
    ".argent .ag-billet{ position:relative;background:#d9d6cf;color:#1d1a18;padding:16px 22px 18px;font:500 12px/1.5 'Instrument Sans',sans-serif;box-shadow:0 22px 44px rgba(0,0,0,.75)}",
    ".argent .ag-billet::before,.argent .ag-billet::after{ content:'';position:absolute;top:50%;width:18px;height:18px;margin-top:-9px;border-radius:50%;background:#0b0708}",
    ".argent .ag-billet::before{ left:-9px}.argent .ag-billet::after{ right:-9px}",
    ".argent .ag-billet big{ display:block;font:400 34px/1 'UnifrakturMaguntia',serif;margin:6px 0 4px}",
    ".argent .ag-billet .num{ position:absolute;right:16px;top:14px;font:400 15px 'EB Garamond',serif;color:#8b2a24}",
    /* les quatre lunes */
    ".argent .ag-intro{ display:grid;grid-template-columns:5fr 7fr;gap:50px;align-items:center;margin-top:30px}",
    ".argent .ag-maison{ width:220px;margin:0 auto;animation:ag-tourne 7s ease-in-out infinite}",
    "@keyframes ag-tourne{ 0%,100%{ transform:rotate(-7deg) translateY(0)} 50%{ transform:rotate(6deg) translateY(-14px)}}",
    ".argent .ag-lunes{ display:grid;grid-template-columns:repeat(4,1fr);gap:26px;margin:80px 0 0;align-items:start}",
    ".argent .ag-lune .disque{ position:relative;aspect-ratio:1;border-radius:50%;background:#3a3b3d;overflow:hidden;display:flex;align-items:center;justify-content:center;transition:background .5s,transform .5s cubic-bezier(.3,1.4,.5,1);box-shadow:0 0 0 1px rgba(205,210,214,.15)}",
    ".argent .ag-lune .disque img{ max-height:86%;max-width:80%;mix-blend-mode:normal;filter:grayscale(1) contrast(1.2)}",
    ".argent .ag-lune .disque .ag-trait{ mix-blend-mode:lighten;filter:grayscale(1) invert(1) contrast(1.25)}",
    ".argent .ag-lune.ag-large .disque .ag-trait{ max-width:none;height:118%;object-fit:cover;object-position:8% 50%;width:auto;transform:translateX(26%)}",
    ".argent .ag-lune.ag-plaque .disque .ag-trait{ filter:grayscale(1) contrast(1.1);mix-blend-mode:normal;max-height:100%;max-width:100%;width:100%;height:100%;object-fit:cover}",
    ".argent .ag-lune:hover .disque{ background:#55575a;transform:scale(1.04)}",
    ".argent .ag-lune:nth-child(1){ margin-top:40px}.argent .ag-lune:nth-child(2){ margin-top:0}.argent .ag-lune:nth-child(3){ margin-top:56px}.argent .ag-lune:nth-child(4){ margin-top:16px}",
    ".argent .ag-lune figcaption{ margin-top:14px;text-align:center;font:400 15px 'EB Garamond',serif;color:var(--doux)}",
    ".argent .ag-lune figcaption b{ display:block;font:400 26px/1.1 'EB Garamond',serif;color:var(--ag);margin-bottom:2px}",
    /* l'ouest, la fonte */
    ".argent .ag-ouest{ display:grid;grid-template-columns:4fr 8fr;gap:60px;align-items:center;margin-top:100px}",
    ".argent .ag-ouest .grand{ font:400 30px/1.35 'EB Garamond',serif;color:var(--encre)}",
    ".argent .ag-ouest img{ max-height:620px;margin:0 auto}",
    ".argent .ag-fonte{ display:grid;grid-template-columns:7fr 5fr;gap:50px;align-items:center;margin-top:90px}",
    ".argent .ag-fonte img{ width:100%}",
    /* glinda */
    ".argent .ag-glinda{ display:grid;grid-template-columns:6fr 5fr;gap:40px;align-items:start;margin-top:90px}",
    ".argent .ag-singe{ width:100%}",
    ".argent .ag-lune.ag-plein .disque .ag-trait{ max-width:none;max-height:none;width:100%;height:100%;object-fit:cover;filter:grayscale(1) contrast(1.3)!important;mix-blend-mode:luminosity!important;opacity:.9}",
    ".argent .ag-talons{ margin-top:50px}",
    ".argent .ag-talons p{ font:400 30px/1.2 'EB Garamond',serif;color:var(--ag)}",
    ".argent .ag-talons small{ display:block;margin-top:8px;font-size:14px;color:var(--doux)}",
    ".argent .ag-talons .clics{ display:flex;gap:26px;margin-top:20px}",
    ".argent .ag-talons .clics span{ font:400 54px/1 'EB Garamond',serif;color:#3a3b3d;transition:color .2s}",
    ".argent .ag-talons.va .clics span{ animation:ag-clic 3.6s infinite}",
    ".argent .ag-talons.va .clics span:nth-child(2){ animation-delay:.45s}.argent .ag-talons.va .clics span:nth-child(3){ animation-delay:.9s}",
    "@keyframes ag-clic{ 0%,4%{ color:#3a3b3d;transform:none} 6%{ color:var(--ag);text-shadow:0 0 16px rgba(205,210,214,.6);transform:translateY(-4px)} 30%,100%{ color:#3a3b3d;text-shadow:none;transform:none}}",
    ".argent .ag-course{ width:300px;margin:40px 0 0 auto}",
    ".argent .ag-trone{ width:260px;margin:50px 0 0 60px}",
    ".argent .ag-foret{ width:230px;margin:40px 0 0}",
    ".argent .ag-fin .ag-colophon .ligne{ display:flex;justify-content:space-between;gap:14px;padding:7px 0;border-bottom:1px solid rgba(205,210,214,.18)!important;font:400 17px 'EB Garamond',serif;color:var(--ag)}",
    ".argent .ag-fin .ag-colophon .ligne b{ font-weight:400;color:var(--doux)}",
    ".argent .ag-orn{ display:flex;justify-content:center;margin:70px 0 -40px}",
    ".argent .ag-orn img{ width:180px}",
    ".argent .ag-fondu{ display:flex;gap:2px;margin-top:34px;font:400 120px/.8 'EB Garamond',serif;color:var(--ag)}",
    ".argent .ag-fondu span{ display:inline-block;transition:transform 2.2s cubic-bezier(.5,0,.5,1),opacity 2.2s}",
    ".argent .ag-fondu.va span:nth-child(4){ transform:translateY(10px) scaleY(1.08)}.argent .ag-fondu.va span:nth-child(5){ transform:translateY(26px) scaleY(1.2);opacity:.75}.argent .ag-fondu.va span:nth-child(6){ transform:translateY(48px) scaleY(1.4);opacity:.45;filter:blur(1px)}",
    ".argent .ag-lettre{ position:relative;margin-top:30px;height:420px}",
    ".argent .ag-lettre span.g{ position:absolute;left:0;top:-30px;font:400 440px/1 'UnifrakturMaguntia',serif;color:transparent;-webkit-text-stroke:1px rgba(205,210,214,.55)}",
    ".argent .ag-lettre .ag-trone{ position:absolute;left:150px;top:40px;margin:0;width:260px}",
    ".argent .ag-mur-fig{ position:relative}",
    ".argent .ag-mur{ position:absolute;left:-70px;top:-90px;width:560px;height:calc(100% + 180px);overflow:hidden;font:400 14px/1.55 'EB Garamond',serif;color:var(--ag);opacity:.34;text-align:justify;-webkit-mask:radial-gradient(ellipse at 45% 50%,#000 40%,transparent 72%);mask:radial-gradient(ellipse at 45% 50%,#000 40%,transparent 72%)}",
    ".argent .ag-photo{ position:relative;z-index:1}",
    ".argent .ag-ciel{ position:absolute;inset:0;z-index:2;pointer-events:none}",
    ".argent .ag-etoile{ position:absolute;fill:#e9e6dc;filter:drop-shadow(0 0 4px rgba(255,255,255,.45));animation:ag-scintille 4s ease-in-out infinite}",
    "@keyframes ag-scintille{ 0%,100%{ opacity:.95} 50%{ opacity:.45}}",
    ".argent .ag-bouts{ position:relative;height:170px;margin-bottom:26px}",
    ".argent .ag-bouts span{ position:absolute;background:#d9d6cf;color:#1d1a18;padding:2px 8px 4px;line-height:1;box-shadow:0 8px 18px rgba(0,0,0,.7);clip-path:polygon(0 4%,8% 0,30% 6%,55% 1%,78% 5%,100% 0,98% 50%,100% 96%,70% 100%,45% 95%,20% 100%,2% 96%)}",
    ".argent .ag-bouts .b1{ left:0;top:10px;font:400 70px 'UnifrakturMaguntia',serif;transform:rotate(-3deg)}",
    ".argent .ag-bouts .b2{ left:120px;top:0;font:400 46px 'EB Garamond',serif;background:#0b0708;color:var(--ag);border:1px solid rgba(205,210,214,.4);transform:rotate(2deg)}",
    ".argent .ag-bouts .b3{ left:270px;top:24px;font:600 30px 'Instrument Sans',sans-serif;letter-spacing:.04em;transform:rotate(-1.5deg)}",
    ".argent .ag-bouts .b4{ left:150px;top:86px;font:400 54px 'EB Garamond',serif;transform:rotate(1deg)}",
    ".argent .ag-bouts .b5{ left:300px;top:96px;font:400 40px 'EB Garamond',serif;background:#c4142f;color:#f3e9e4;transform:rotate(-4deg)}",
    ".argent .ag-bouts .b6{ left:20px;top:110px;font:400 34px 'UnifrakturMaguntia',serif;transform:rotate(2.5deg)}",
    ".argent .ag-bouts .b7{ left:410px;top:20px;font:500 14px 'Instrument Sans',sans-serif;transform:rotate(3deg)}",
    ".argent .ag-nuit{ display:flex;align-items:center;gap:16px;margin-top:20px}",
    ".argent .ag-hibou{ width:70px}",
    ".argent .ag-nuit span{ font:400 26px 'Princess Sofia',cursive;color:var(--doux)}",
    ".argent .ag-rel{ position:relative}",
    ".argent .ag-note{ position:absolute;z-index:4;pointer-events:none}",
    ".argent .ag-note .mot{ display:block;font:400 25px/1.1 'Princess Sofia',cursive;color:var(--rose);white-space:nowrap;opacity:0;transform:translateY(6px);transition:opacity .8s .5s,transform .8s .5s}",
    ".argent .ag-note .fl{ position:absolute;overflow:visible}",
    ".argent .ag-note .fl path{ fill:none;stroke:var(--rose);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset 1.1s ease-out;filter:url(#ag-encre)}",
    ".argent .ag-note.vu .mot{ opacity:1;transform:none}.argent .ag-note.vu .fl path{ stroke-dashoffset:0}",
    ".argent .ag-lettre .ag-note{ z-index:3}",
    ".argent .n-parapluie{ right:-10px;bottom:-96px}.argent .n-parapluie .fl{ left:-14px;top:-256px}",
    ".argent .n-zero{ left:240px;top:118px}.argent .n-zero .fl{ left:-76px;top:-66px}",
    ".argent .n-regard{ left:210px;bottom:-112px}.argent .n-regard .fl{ left:20px;top:-300px}",
    ".argent .n-est{ left:30px;bottom:-62px}.argent .n-est .fl{ display:none}",
    ".argent .n-affiche{ left:130px;bottom:-104px}.argent .n-affiche .fl{ left:110px;top:-170px}",
    ".argent .n-trone{ left:340px;top:30px}.argent .n-trone .fl{ left:-90px;top:30px;transform:scaleX(-1)}",
    /* gage */
    ".argent .ag-gage{ display:grid;grid-template-columns:4fr 8fr;gap:60px;align-items:center;margin-top:110px}",
    ".argent .ag-citation{ margin:30px 0 0;font:400 38px/1.15 'EB Garamond',serif;color:var(--ag)}",
    ".argent .ag-citation small{ display:block;margin-top:14px;font:400 15px 'EB Garamond',serif;color:var(--doux)}",
    /* le livre de 1900 */
    ".argent .ag-livre{ position:relative;display:grid;grid-template-columns:4fr 5fr 3fr;gap:40px;align-items:center;margin-top:110px}",
    ".argent .ag-livre .grand{ font:400 25px/1.45 'EB Garamond',serif}",
    /* la carte */
    ".argent .ag-compte{ display:flex;gap:34px;margin-top:40px}",
    ".argent .ag-compte span{ font:400 15px 'EB Garamond',serif;color:var(--doux)}",
    ".argent .ag-compte b{ display:block;font:400 96px/.9 'EB Garamond',serif;color:var(--ag);margin-bottom:6px}",
    ".argent .ag-compte span:last-child b{ color:transparent;-webkit-text-stroke:1px var(--ag)}",
    ".argent .ag-nuancier{ display:flex;gap:10px;margin-top:26px}",
    ".argent .ag-puce{ flex:1;cursor:default}",
    ".argent .ag-puce i{ display:block;height:64px;background:var(--g);transition:background .6s}",
    ".argent .ag-puce:hover i,.argent .ag-puce:active i{ background:var(--c)}",
    ".argent .ag-puce span{ display:block;margin-top:6px;font:400 13px/1.3 'EB Garamond',serif;color:var(--doux)}",
    ".argent .ag-puce span b{ display:block;font-weight:400;color:var(--encre);font-size:15px}",
    ".argent .ag-nuancier-note{ margin-top:10px;font:400 22px 'Princess Sofia',cursive;color:var(--rose)}",
    ".argent .ag-carte .ag-leg{ margin-top:22px}",
    ".argent .ag-carte{ display:grid;grid-template-columns:8fr 4fr;gap:50px;align-items:center;margin-top:100px}",
    ".argent .ag-carte-img{ transition:transform 1.2s cubic-bezier(.6,0,.3,1)}",
    ".argent .ag-carte-img.retourne{ transform:scaleX(-1)}",
    ".argent .ag-bouton{ appearance:none;border:0;background:none;padding:0;margin-top:16px;cursor:pointer;font:400 28px/1.1 'Princess Sofia',cursive;color:var(--rose);border-bottom:1px solid currentColor;text-align:left}",
    /* le film, la seule couleur */
    ".argent .ag-film{ display:grid;grid-template-columns:5fr 7fr;gap:60px;align-items:center;margin-top:110px}",
    ".argent .ag-film p{ font-size:24px;line-height:1.45}",
    ".argent .ag-argent{ color:var(--ag);text-shadow:0 0 14px rgba(205,210,214,.45)}",
    ".argent .ag-rubis{ color:#c4142f}",
    ".argent .ag-pieds{ width:330px;margin:24px 0 0 auto;-webkit-mask:radial-gradient(ellipse at 55% 55%,#000 45%,transparent 72%);mask:radial-gradient(ellipse at 55% 55%,#000 45%,transparent 72%)}",
    /* fin */
    ".argent .ag-fin{ display:grid;grid-template-columns:5fr 7fr;gap:70px;align-items:center;margin-top:120px}",
    ".argent .ag-fin .ag-billet{ padding:22px 28px 24px}",
    ".argent .ag-fin .ligne{ display:flex;justify-content:space-between;gap:14px;border-bottom:1px dashed #9a958c;padding:5px 0;font:400 15px 'EB Garamond',serif}",
    ".argent .ag-fin .ligne b{ font-weight:400;color:#8b2a24}",
    ".argent .ag-question{ font:400 58px/1.1 'Princess Sofia',cursive;color:var(--rose)}",
    ".argent .etiquettes,.argent .meta,.argent .folio,.argent .suite{ display:flex;flex-wrap:wrap;justify-content:center;gap:6px 14px;margin:40px 0 0;text-align:center;font-family:'Instrument Sans',sans-serif}",
    "@media (max-width:860px){",
    " .billet.argent{ padding:0 16px}",
    " .argent .ag-ouv{ height:auto}.argent .ag-mot,.argent .ag-reflet{ position:relative;left:0;font-size:130px}.argent .ag-reflet{ top:0;margin-top:-40px}.argent .ag-mot{ top:0;margin-top:30px}",
    " .argent .ag-dorothy{ position:relative;right:auto;top:auto;width:80%;margin:0 auto}",
    " .argent .ag-ouv .t,.argent .ag-billet.ag-billet1{ position:relative;left:auto;top:auto;right:auto;bottom:auto;width:auto;margin-top:24px}",
    " .billet.argent .ag-ouv h1{ font-size:46px}",
    " .argent .ag-intro,.argent .ag-ouest,.argent .ag-fonte,.argent .ag-glinda,.argent .ag-gage,.argent .ag-livre,.argent .ag-carte,.argent .ag-film,.argent .ag-fin{ display:block}",
    " .argent .ag-intro > *,.argent .ag-ouest > *,.argent .ag-fonte > *,.argent .ag-glinda > *,.argent .ag-gage > *,.argent .ag-livre > *,.argent .ag-carte > *,.argent .ag-film > *,.argent .ag-fin > *{ margin-bottom:28px}",
    " .argent .ag-talons p{ font-size:24px}.argent .ag-talons .clics span{ font-size:38px}",
    " .argent .ag-maison{ width:150px}.argent .ag-ouest > img{ max-height:340px}.argent .ag-reflet{ margin-top:-20px}",
    " .argent .ag-fondu{ font-size:72px;margin-bottom:56px}.argent .ag-pieds{ width:220px}.argent .ag-lettre{ height:300px}.argent .ag-lettre span.g{ font-size:300px}.argent .ag-lettre .ag-trone{ left:90px;width:190px}.argent .ag-mur{ left:-16px;width:calc(100% + 32px)}.argent .ag-bouts{ transform:scale(.72);transform-origin:0 0;height:130px}",
    " .argent .ag-note{ position:relative;left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;display:block;margin:10px 0}.argent .ag-note .fl{ display:none}.argent .ag-note .mot{ white-space:normal;font-size:22px}",
    " .argent .ag-compte{ gap:20px}.argent .ag-compte b{ font-size:64px}",
    " .argent .ag-lunes{ grid-template-columns:1fr 1fr}.argent .ag-lune{ margin-top:0!important}",
    " .argent .ag-citation{ font-size:28px}.argent .ag-question{ font-size:40px}",
    "}"
  ].join("\n");

  var h =
    '<div class="ag-ouv"><div class="ag-mot" aria-hidden="true">silver</div><div class="ag-reflet" aria-hidden="true">silver</div>' +
      trait(X.dorothy, "ag-dorothy", "Dorothy and her silver shoes, W. W. Denslow, 1900") +
      '<div class="t"><div class="ag-salle"><b>VI</b> the library</div><p class="ag-salut">' + e(T.salut) + '</p><h1>the witches of oz,<br><span>and the shoes</span></h1><p class="ag-chapo">' + e(T.chapo) + "</p></div>" + '</div>' +
    '<section class="ag-intro">' + trait(X.maison, "ag-maison ag-net", "Dorothy's house in the cyclone, W. W. Denslow, 1900") + "<p>" + ini(T.quatre) + "</p></section>" +
    '<div class="ag-lunes">' +
      lune(I.est.s, I.est.a, "east", "under the house") + lune(I.nord.s, I.nord.a, "north", "a kiss on the forehead", "ag-large") + lune(I.ouest.s, I.ouest.a, "west", "one eye, a telescope") + lune(C + "c/c9/The_Wonderful_Wizard_of_Oz%2C_010.png", "Glinda, the Good Witch of the South, W. W. Denslow, 1900", "south", "Glinda, the red country", "ag-plein") +
    "</div>" +
    '<section class="ag-ouest">' + trait(I.ouest.s, "ag-net", I.ouest.a) + '<div><p class="grand">' + e(T.ouest) + "</p>" + trait(X.singe, "ag-singe ag-net", "A Winged Monkey, W. W. Denslow, 1900") + "</div></section>" +
    orn(X.o179) +
    '<section class="ag-fonte"><figure class="ag-rel">' + notes.parapluie + '<img class="ag-gris ag-ombre" src="' + I.fonte.s + '" alt="' + e(I.fonte.a) + '"><div class="ag-leg">' + e(I.fonte.a) + '</div><div class="ag-fondu" aria-hidden="true"><span>m</span><span>e</span><span>l</span><span>t</span><span>e</span><span>d</span></div></figure><div><p>' + ini(T.fonte) + '</p><div class="ag-compte ag-rel">' + notes.zero + '<span><b>2</b>silver shoes</span><span><b>1</b>bucket</span><span><b>0</b>witches left</span></div>' + trait(X.course, "ag-course ag-net", "Dorothy running with Toto, one shoe left behind, W. W. Denslow, 1900") + '</div></section>' +
    '<section class="ag-glinda"><div><p>' + ini(T.glinda) + '</p><div class="ag-talons"><p>\u201cAll you have to do is to knock the heels together three times.\u201d<small>Glinda, chapter 23</small></p><div class="clics"><span>click</span><span>click</span><span>click</span></div></div><div class="ag-lettre"><span class="g">G</span>' + notes.trone + '' + trait(X.trone, "ag-trone ag-net", "The throne room, W. W. Denslow, 1900") + '</div></div><figure><img class="ag-gris ag-ombre" src="' + X.glinda + '" alt="Glinda, the Good Witch of the South, W. W. Denslow, 1900"><div class="ag-leg">Glinda, W. W. Denslow, 1900</div></figure></section>' +
    orn(X.o73) +
    '<section class="ag-gage"><figure class="ag-mur-fig"><div class="ag-mur" aria-hidden="true">' + e(mur) + '</div><div class="ag-photo">' + notes.regard + etoiles(9, 3) + '<img class="ag-gris ag-ombre" src="' + X.gage + '" alt="Matilda Joslyn Gage, Library of Congress"></div><div class="ag-leg" style="margin-top:16px">Matilda Joslyn Gage, Library of Congress</div></figure><div><p>' + ini(T.gage) + '</p><blockquote class="ag-citation">“The most stupendous system of organized robbery known has been that of the church towards woman.”<small>Matilda Joslyn Gage, Woman, Church and State, 1893</small></blockquote></div></section>' +
    '<section class="ag-livre"><figure><img class="ag-gris ag-ombre" src="' + I.couv.s + '" alt="' + e(I.couv.a) + '"><div class="ag-leg">' + e(I.couv.a) + '</div></figure><div><p class="grand">' + e(T.livre) + '</p>' + nuancier + '</div><figure><img class="ag-gris ag-ombre" src="' + I.page.s + '" alt="' + e(I.page.a) + '"><div class="ag-leg">' + e(I.page.a) + "</div></figure></section>" +
    '<section class="ag-carte"><figure class="ag-rel">' + notes.est + '<img class="ag-carte-img ag-gris ag-ombre" src="' + I.carte.s + '" alt="' + e(I.carte.a) + '"><div class="ag-leg">' + e(I.carte.a) + '</div></figure><div><p>' + ini(T.carte) + '</p><button class="ag-bouton" type="button">turn it the right way</button>' + trait(X.foret, "ag-foret ag-net", "A forest in Oz, W. W. Denslow, 1900") + '</div></section>' +
    orn(X.o17) +
    '<section class="ag-film"><figure class="ag-rel">' + notes.affiche + '<div class="ag-photo">' + etoiles(11, 8) + '<img class="ag-gris ag-ombre" src="' + X.affiche + '" alt="A poster for the stage show of The Wizard of Oz, 1903, Library of Congress"></div><div class="ag-leg">The Wizard of Oz on stage, a poster from 1903</div></figure><div>' + bouts + '<p>' + film + "</p>" + trait(X.pieds, "ag-pieds ag-net", "Dorothy's feet and Toto, W. W. Denslow, 1900") + "</div></section>" +
    orn(X.losange) +
    '<section class="ag-fin">' + (fiche.length ? '<div class="ag-colophon">' + fiche.map(function (r) { return '<div class="ligne"><b>' + e(r[0]) + "</b><span>" + e(r[1]) + "</span></div>"; }).join("") + "</div>" : "") +
      '<div><p style="font-size:22px">' + e(T.lire) + '</p><p class="ag-question">' + e(T.q) + '</p><div class="ag-nuit">' + trait(X.chouette, "ag-net ag-hibou", "") + '<span>who, who</span></div></div></section>';

  h += '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="ag-encre"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="2.2"/></filter></svg>';
  var garde = Array.prototype.filter.call(b.children, function (x) { return /etiquettes|meta|folio|suite/.test(x.className); });
  b.innerHTML = h; garde.forEach(function (x) { b.appendChild(x); });
  b.className = "billet argent";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  var ns = b.querySelectorAll(".ag-note");
  if ("IntersectionObserver" in window) { var io = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("vu"); io.unobserve(x.target); } }); }, { threshold: .8 }); Array.prototype.forEach.call(ns, function (n) { io.observe(n); }); } else Array.prototype.forEach.call(ns, function (n) { n.classList.add("vu"); });
  var fon = b.querySelector(".ag-fondu");
  if (fon && "IntersectionObserver" in window) new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) fon.classList.add("va"); }); }, { threshold: .6 }).observe(fon); else if (fon) fon.classList.add("va");
  var tal = b.querySelector(".ag-talons");
  if (tal && "IntersectionObserver" in window) new IntersectionObserver(function (en) { en.forEach(function (x) { tal.classList.toggle("va", x.isIntersecting); }); }).observe(tal); else if (tal) tal.classList.add("va");
  var bouton = b.querySelector(".ag-bouton"), carte = b.querySelector(".ag-carte-img");
  if (bouton && carte) bouton.addEventListener("click", function () { var r = carte.classList.toggle("retourne"); bouton.textContent = r ? "put it back the way it was printed" : "turn it the right way"; });
})();
