/* mise en page « lanterne » pour Häxan : une projection de film muet, des cartons, des ouvertures à l'iris, un générique qui défile */
(function () {
  var ID = "835876991713640448";
  var b = document.getElementById("p" + ID); if (!b) return;
  var c = b.querySelector(".corps"); if (!c) return;
  var paras = Array.prototype.slice.call(c.querySelectorAll("p")).map(function (p) { return p.textContent.replace(/\s+/g, " ").trim(); });
  var RETOUCHES = [[" In 1922 nobody had seen anything like it.", ""], [" Either way it’s the kind of detail that makes the film feel less like a costume drama and more like something you shouldn’t be watching. When she looks into the camera you believe her completely, and that’s a lot of what makes the middle of the film so hard to shake off.", ""], [" Most of the possessed nuns are played straight, which makes it worse.", " Most of the possessed nuns are played straight."], [", and a hundred years later it’s still one of the strangest films ever made about us.", "."]];
  paras = paras.map(function (t) { RETOUCHES.forEach(function (r) { t = t.split(r[0]).join(r[1]); }); return t; });
  function norm(x) { return x.replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"'); }
  function trouve(d) { for (var i = 0; i < paras.length; i++) if (norm(paras[i]).indexOf(norm(d)) === 0) return paras[i]; return null; }
  var T = { salut: trouve("Gather round"), chapo: trouve("In September 1922"), livre: trouve("It started"), cours: trouve("The film starts"), horreur: trouve("Then it turns"), diable: trouve("Christensen played"), maren: trouve("The old weaver"), clara: trouve("Clara Pontoppidan"), censure: trouve("It was too much"), fin: trouve("The last part"), burroughs: trouve("In 1968"), voir: trouve("The film is in"), q: trouve("Have you seen") };
  for (var k in T) if (!T[k]) return;
  var ims = [];
  Array.prototype.forEach.call(b.querySelectorAll(".une img, .corps img"), function (im) { var s = im.currentSrc || im.src; if (!ims.some(function (x) { return x.s === s; })) ims.push({ s: s, a: im.getAttribute("alt") || "" }); });
  function im(mot) { for (var i = 0; i < ims.length; i++) if (norm(ims[i].a).indexOf(norm(mot)) >= 0) return ims[i]; return null; }
  var I = { dieu: im("God presiding"), diable: im("as the devil"), tisseuse: im("weaver"), nonne: im("nun"), telegramme: im("telegram"), cercle: im("magic circle"), accusees: im("accused"), sabbat: im("sabbath") };
  for (k in I) if (!I[k]) return;
  var BOIS = {malleus: "https://upload.wikimedia.org/wikipedia/commons/5/5d/J._Sprenger_and_H._Institutoris%2C_Malleus_maleficarum._Wellcome_L0000980.jpg",vol: "https://upload.wikimedia.org/wikipedia/commons/d/d3/Compendium_Maleficarum_061.jpg",danse: "https://upload.wikimedia.org/wikipedia/commons/f/f6/Compendium_Maleficarum_063.jpg",trone: "https://upload.wikimedia.org/wikipedia/commons/c/ce/Compendium_Maleficarum_126.jpg",lit: "https://upload.wikimedia.org/wikipedia/commons/5/5d/Compendium_Maleficarum_111.jpg",nuit: "https://upload.wikimedia.org/wikipedia/commons/9/9f/Compendium_Maleficarum_112.jpg"};
  var BANDE = ["https://upload.wikimedia.org/wikipedia/commons/5/51/H%C3%A4xan_%281922_film%29_-_Tempted_by_Satan.jpg","https://upload.wikimedia.org/wikipedia/commons/2/22/H%C3%A4xan_%281922_film%29_-_Party_with_the_beasts.jpg","https://upload.wikimedia.org/wikipedia/commons/8/8f/H%C3%A4xan_%281922_film%29_-_The_troubled_woman_and_the_goldsmith.jpg","https://upload.wikimedia.org/wikipedia/commons/8/86/H%C3%A4xan_%281922_film%29_-_Justice_among_monks.jpg","https://upload.wikimedia.org/wikipedia/commons/e/e0/H%C3%A4xan_%281922_film%29_-_Oscar_Stribolt_as_the_fat_monk.jpg","https://upload.wikimedia.org/wikipedia/commons/5/57/H%C3%A4xan_%281922_film%29_-_A_woman_pleading_for_help.jpg","https://upload.wikimedia.org/wikipedia/commons/2/21/H%C3%A4xan_%281922_film%29_-_Two_women_of_the_Middle_Ages.jpg","https://upload.wikimedia.org/wikipedia/commons/6/68/H%C3%A4xan_%281922_film%29_-_Recreating_the_Middle_Ages.jpg","https://upload.wikimedia.org/wikipedia/commons/0/0c/H%C3%A4xan_%281922_film%29_-_The_devil_and_a_monk.jpg"];
  var fiche = [];
  Array.prototype.forEach.call(c.querySelectorAll("p.npf_chat"), function (p) { var bb = p.querySelector("b"), t = p.textContent; if (bb) fiche.push([bb.textContent.replace(/:\s*$/, "").trim(), t.slice(bb.textContent.length).replace(/^\s*:?\s*/, "").trim()]); });
  function e(s) { var d = document.createElement("div"); d.textContent = s; return d.innerHTML; }
  function plan(x, cls, leg) { return '<figure class="hx-plan ' + (cls || "") + '"><div class="hx-iris"><img src="' + x.s + '" alt="' + e(x.a) + '"></div>' + (leg ? '<figcaption>' + leg + "</figcaption>" : "") + "</figure>"; }
  function carton(txt, cls) { return '<div class="hx-carton ' + (cls || "") + '"><p>' + txt + "</p></div>"; }
  function bois(k, leg, cls) { return '<figure class="hx-bois ' + (cls || "") + '"><img src="' + BOIS[k] + '" alt="">' + (leg ? "<figcaption>" + leg + "</figcaption>" : "") + "</figure>"; }
  function lettre(s) { return '<span class="hx-ini">' + e(s.charAt(0)) + "</span>" + e(s.slice(1)); }
  /* les mots que la censure recouvre d'une barre noire, avant de les rendre */
  var censure = e(T.censure);
  ["the torture", "the nudity", "the way the film treats the Church", "banned"].forEach(function (m, i) { censure = censure.replace(m, '<span class="hx-barre" style="--d:' + (i * .5) + 's">' + m + "</span>"); });

  var css = [
    ".billet.lanterne{ position:relative;max-width:1120px;margin-bottom:70px;padding:0;border:0;color:var(--encre);background:#0b0708;overflow-x:clip}",
    ".lanterne p{ margin:0}.lanterne img{ display:block;max-width:100%;height:auto}.lanterne figure{ margin:0}",
    "@keyframes hx-scintille{ 0%,100%{ opacity:1} 7%{ opacity:.9} 9%{ opacity:1} 41%{ opacity:.96} 43%{ opacity:1} 77%{ opacity:.92} 78%{ opacity:1}}",
    "@keyframes hx-iris{ from{ -webkit-mask-size:0% 0%;mask-size:0% 0%} to{ -webkit-mask-size:400% 400%;mask-size:400% 400%}}",
    "@keyframes hx-defile{ from{ transform:translateY(0)} to{ transform:translateY(-50%)}}",
    "@keyframes hx-apparait{ from{ opacity:0;transform:translateY(8px)} to{ opacity:1;transform:none}}",
    /* ouverture */
    ".lanterne .hx-ouv{ position:relative;padding:40px 0 0;text-align:center}",
    ".lanterne .hx-ecran{ position:relative;max-width:900px;margin:0 auto;aspect-ratio:2000/1530;background:#000}",
    ".lanterne .hx-iris{ position:relative;overflow:hidden;-webkit-mask:radial-gradient(circle,#000 34%,transparent 35.5%) center/0% 0% no-repeat;mask:radial-gradient(circle,#000 34%,transparent 35.5%) center/0% 0% no-repeat}",
    ".lanterne .hx-vu .hx-iris{ animation:hx-iris 2.4s cubic-bezier(.6,.05,.3,1) forwards}",
    ".lanterne .hx-iris img{ width:100%;filter:contrast(1.06) brightness(.98);animation:hx-scintille 5s steps(1) infinite}",
    ".lanterne .hx-ecran .hx-iris,.lanterne .hx-ecran .hx-iris img{ height:100%;object-fit:cover}",
    ".billet.lanterne .hx-ouv h1{ position:relative;margin:-110px 0 0;font:400 230px/.8 'UnifrakturMaguntia',serif;color:var(--encre);text-shadow:0 0 40px #0b0708;opacity:0;animation:hx-apparait 1.2s ease 1.6s forwards}",
    ".lanterne .hx-annee{ font:400 34px 'EB Garamond',serif;color:var(--lune,#A9CCE3);margin-top:14px}",
    ".lanterne .hx-salle{ font:400 17px 'EB Garamond',serif;color:var(--doux);margin-bottom:16px}.lanterne .hx-salle b{ font-weight:400;color:var(--rose)}",
    ".lanterne .hx-salut{ font:400 34px 'Princess Sofia',cursive;color:var(--rose);margin:34px 0 10px}",
    /* cartons, comme les intertitres d'un film muet */
    ".lanterne .hx-carton{ display:flex;align-items:center;justify-content:flex-start;padding:0;text-align:left}",
    ".lanterne .hx-carton p{ font:400 19px/1.55 'EB Garamond',serif;color:#e9dfcc;max-width:540px}",
    ".lanterne .hx-carton.s12{ justify-content:center}.lanterne .hx-carton.s12 p{ max-width:720px}",
    ".lanterne .hx-carton.grand p{ font-size:25px;line-height:1.42;max-width:640px}",
    ".lanterne .hx-carton.cite p{ font:400 46px/1.08 'EB Garamond',serif;color:var(--encre);max-width:900px}",
    ".lanterne .hx-carton.cite em{ font-style:normal;color:var(--rose)}",
    ".lanterne .hx-maren{ display:grid;grid-template-columns:5fr 7fr;gap:40px;align-items:center}",
    ".lanterne .hx-maren h3{ margin:0 0 24px;font:400 58px/1 'Princess Sofia',cursive;color:var(--rose)}",
    ".lanterne .hx-maren p{ font:400 20px/1.55 'EB Garamond',serif;color:#e9dfcc}",
    ".lanterne .s3{ grid-column:span 3}",
    ".lanterne .hx-bois{ align-self:center}",
    ".lanterne .hx-bois.bas{ align-self:end}",
    ".lanterne .hx-bois img{ width:100%;filter:grayscale(1) invert(1) contrast(1.1);mix-blend-mode:screen;opacity:0;transform:translateY(14px);transition:opacity 1.4s ease,transform 1.4s ease}",
    ".lanterne .hx-bois.hx-vu img{ opacity:.88;transform:none;animation:hx-scintille 6s steps(1) 1.4s infinite}",
    ".lanterne .hx-bois figcaption{ font:400 13px/1.4 'EB Garamond',serif;color:var(--doux);margin-top:8px}",
    ".lanterne .hx-pile{ display:flex;flex-direction:column;justify-content:center;gap:28px}",
    ".lanterne .hx-fin{ display:grid;grid-template-columns:1fr 560px 1fr;gap:30px;align-items:center;margin-top:90px}",
    ".lanterne .hx-fin .hx-generique{ margin:0}",
    /* la lanterne : la scène reste dans le noir, on l'éclaire avec la souris */
    ".lanterne .hx-lanterne-zone .hx-iris{ cursor:none}",
    ".lanterne .hx-nuit{ position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at var(--x,50%) var(--y,45%),rgba(11,7,8,0) 0,rgba(11,7,8,0) 90px,rgba(11,7,8,.55) 150px,rgba(11,7,8,.96) 230px)}",
    ".lanterne .hx-astuce{ display:block;margin-top:6px;font:400 26px 'Princess Sofia',cursive;color:var(--rose)}",
    /* la planche contact du monteur */
    ".lanterne .hx-planche{ margin:90px 0 0;background:#050304;padding:18px 22px;transform:rotate(-1deg);box-shadow:0 24px 50px rgba(0,0,0,.8)}",
    ".lanterne .hx-rang{ padding:10px 0 14px}",
    ".lanterne .hx-bord{ display:block;font:500 10px/1 'Instrument Sans',sans-serif;letter-spacing:.3em;color:#c9a14a;opacity:.8;margin:0 0 8px}",
    ".lanterne .hx-images{ display:grid;grid-template-columns:repeat(3,1fr);gap:10px}",
    ".lanterne .hx-case{ position:relative}",
    ".lanterne .hx-case img{ width:100%;aspect-ratio:4/3;object-fit:cover;filter:grayscale(1) contrast(1.05)}",
    ".lanterne .hx-case i{ position:absolute;right:6px;bottom:4px;font:500 10px 'Instrument Sans',sans-serif;font-style:normal;color:#c9a14a}",
    ".lanterne .hx-case svg{ position:absolute;inset:-12px;width:calc(100% + 24px);height:calc(100% + 24px);overflow:visible;pointer-events:none}",
    ".lanterne .hx-case svg path{ fill:none;stroke:#d6402f;stroke-width:3.2;stroke-linecap:round;stroke-linejoin:round;opacity:.9;stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset 1s ease}",
    ".lanterne .hx-planche.hx-vu .hx-case svg path{ stroke-dashoffset:0}",
    /* grands chiffres de chapitre */
    ".lanterne .hx-mos > [data-n]{ position:relative}",
    ".lanterne .hx-mos > [data-n]::before{ content:attr(data-n);position:absolute;z-index:0;top:-58px;left:-14px;font:400 150px/1 'EB Garamond',serif;color:transparent;-webkit-text-stroke:1px rgba(169,204,227,.55);pointer-events:none}",
    ".lanterne .hx-mos > [data-n] > *{ position:relative;z-index:1}",
    ".lanterne .hx-chapo{ max-width:760px;margin:0 auto;justify-content:center;text-align:center}",
    ".lanterne .hx-l{ justify-content:flex-start}.lanterne .hx-l p{ text-align:left}",
    ".lanterne .hx-ini{ float:left;font:400 76px/.78 'UnifrakturMaguntia',serif;color:var(--rose);margin:6px 12px 0 0}",
    ".lanterne .hx-plan .hx-iris img{ transition:transform 6s ease}.lanterne .hx-plan:hover .hx-iris img{ transform:scale(1.05)}",
    /* la pellicule qui défile */
    ".lanterne .hx-bande{ position:relative;margin:80px -40px 0;overflow:hidden;padding:18px 0;border-top:1px solid #2e2427;border-bottom:1px solid #2e2427}",
    ".lanterne .hx-bande-in{ display:flex;gap:14px;width:max-content;animation:hx-glisse 70s linear infinite}",
    ".lanterne .hx-bande:hover .hx-bande-in{ animation-play-state:paused}",
    ".lanterne .hx-bande img{ height:170px;width:auto;filter:grayscale(1) contrast(1.05);opacity:.9;transition:opacity .4s}",
    ".lanterne .hx-bande img:hover{ opacity:1}",
    "@keyframes hx-glisse{ from{ transform:translateX(0)} to{ transform:translateX(-50%)}}",
    /* la mosaïque */
    ".lanterne .hx-mos{ display:grid;grid-template-columns:repeat(12,1fr);gap:26px;margin-top:80px;align-items:stretch}",
    ".lanterne .s12{ grid-column:span 12}.lanterne .s8{ grid-column:span 8}.lanterne .s7{ grid-column:span 7}.lanterne .s6{ grid-column:span 6}.lanterne .s5{ grid-column:span 5}.lanterne .s4{ grid-column:span 4}",
    ".lanterne .hx-plan figcaption{ font:400 13px/1.4 'EB Garamond',serif;color:var(--doux);margin-top:8px}",
    ".lanterne .hx-plan figcaption b{ font-weight:400;color:var(--rose);margin-right:6px}",
    ".lanterne .hx-plan .hx-iris{ background:#000}",
    ".lanterne .hx-ital{ align-self:center}",
    /* le texte qui prend la forme de l'iris */
    ".lanterne .hx-rond{ position:relative;margin:0 auto;text-align:center;font:400 19px/1.5 'EB Garamond',serif;color:#e9dfcc;overflow:hidden}",
    ".lanterne .hx-rond .g,.lanterne .hx-rond .d{ width:50%;height:100%}",
    ".lanterne .hx-rond .g{ float:left}.lanterne .hx-rond .d{ float:right}",
    ".lanterne .hx-rond-zone{ display:flex;align-items:center;justify-content:center}",
    /* la censure */
    ".lanterne .hx-barre{ position:relative;-webkit-box-decoration-break:clone;box-decoration-break:clone}",
    ".lanterne .hx-barre::after{ content:'';position:absolute;left:-3px;right:-3px;top:.12em;bottom:.02em;background:#000;transform-origin:left;transform:scaleX(0)}",
    ".lanterne .hx-vu .hx-barre::after{ animation:hx-caviar 3.2s ease var(--d) forwards}",
    "@keyframes hx-caviar{ 0%{ transform:scaleX(0);transform-origin:left} 30%{ transform:scaleX(1);transform-origin:left} 70%{ transform:scaleX(1);transform-origin:right} 100%{ transform:scaleX(0);transform-origin:right}}",
    ".lanterne .hx-telegramme{ transform:rotate(-3deg);box-shadow:0 18px 34px rgba(0,0,0,.7)}",
    ".lanterne .hx-telegramme .hx-iris{ -webkit-mask:none;mask:none}",
    /* générique */
    ".lanterne .hx-generique{ position:relative;height:300px;overflow:hidden;margin:90px auto 0;max-width:560px;-webkit-mask:linear-gradient(transparent,#000 22%,#000 78%,transparent);mask:linear-gradient(transparent,#000 22%,#000 78%,transparent)}",
    ".lanterne .hx-roule{ animation:hx-defile 26s linear infinite}",
    ".lanterne .hx-generique:hover .hx-roule{ animation-play-state:paused}",
    ".lanterne .hx-bloc{ padding:40px 0;text-align:center}",
    ".lanterne .hx-bloc div{ margin:0 0 22px}",
    ".lanterne .hx-bloc b{ display:block;font:400 15px 'EB Garamond',serif;color:var(--rose);font-weight:400}",
    ".lanterne .hx-bloc span{ display:block;font:400 27px/1.2 'EB Garamond',serif;color:var(--encre)}",
    ".lanterne .hx-bloc h4{ margin:0 0 30px;font:400 64px/1 'UnifrakturMaguntia',serif;color:var(--encre)}",
    ".lanterne .hx-question{ text-align:center;font:400 54px/1.15 'Princess Sofia',cursive;color:var(--rose);margin:70px 0 0}",
    ".lanterne .etiquettes,.lanterne .meta,.lanterne .folio,.lanterne .suite{ display:flex;flex-wrap:wrap;justify-content:center;gap:6px 14px;margin:30px 0 0;text-align:center}",
    "@media (prefers-reduced-motion:reduce){ .lanterne .hx-iris{ -webkit-mask:none!important;mask:none!important;animation:none!important} .lanterne .hx-iris img,.lanterne .hx-roule{ animation:none!important} .billet.lanterne .hx-ouv h1{ opacity:1;animation:none} }",
    "@media (max-width:860px){",
    " .billet.lanterne{ padding:0 16px}",
    " .billet.lanterne .hx-ouv h1{ font-size:110px;margin-top:-50px}",
    " .lanterne .hx-mos{ display:block}.lanterne .hx-mos > *{ margin-bottom:24px}",
    " .lanterne .hx-carton{ padding:24px}.lanterne .hx-carton.grand p{ font-size:20px}",
    " .lanterne .hx-maren{ display:block}.lanterne .hx-maren h3{ font-size:40px;margin-top:20px}.lanterne .hx-carton.cite p{ font-size:30px}",
    " .lanterne .hx-question{ font-size:38px}",
    " .lanterne .hx-fin{ display:block}.lanterne .hx-fin .hx-bois{ width:60%;margin:20px auto}",
    " .lanterne .hx-planche{ padding:12px;margin-top:50px}.lanterne .hx-images{ gap:6px}.lanterne .hx-mos > [data-n]::before{ font-size:90px;top:-34px}",
    "}"
  ].join("\n");

  var h =
    '<div class="hx-ouv"><div class="hx-salle"><b>VII</b> the magic lantern</div>' +
      '<div class="hx-ecran hx-plan">' + '<div class="hx-iris"><img src="' + I.diable.s + '" alt="' + e(I.diable.a) + '"></div></div>' +
      "<h1>Häxan</h1>" + '<div class="hx-annee">1922</div>' +
      '<p class="hx-salut">' + e(T.salut) + "</p>" + carton(e(T.chapo), "grand nu hx-chapo") + "</div>" +
    '<div class="hx-mos">' +
      bois("malleus", "A title page of the Malleus Maleficarum", "s3") + carton(e(T.livre), "s6 grand") + bois("danse", "From the Compendium Maleficarum, 1608", "s3 bas") +
      plan(I.dieu, "s7", "<b>i</b>The heavens, from the lecture that opens the film") + carton(lettre(T.cours), "s5 hx-l") +
      '<div class="s5 hx-pile">' + carton(e(T.horreur), "") + bois("trone", "From the Compendium Maleficarum, 1608", "") + "</div>" + plan(I.accusees, "s7", "<b>ii</b>" + e(I.accusees.a)) +
      carton('Every condemned witch gave away <em>ten others</em>.', "s12 cite") +
      '<figure class="hx-plan s8 hx-lanterne-zone"><div class="hx-iris"><img src="' + I.sabbat.s + '" alt="' + e(I.sabbat.a) + '"><div class="hx-nuit"></div></div><figcaption><b>iii</b>' + e(I.sabbat.a) + '<span class="hx-astuce">hold the lantern over it</span></figcaption></figure>' + carton(lettre(T.diable), "s4 hx-l") +
      '<div class="s12 hx-maren">' + plan(I.tisseuse, "", "<b>iv</b>" + e(I.tisseuse.a)) + '<div class="hx-maren-t"><h3>she had seen him by her bed</h3><p>' + lettre(T.maren) + "</p></div></div>" +
      plan(I.nonne, "s6", "<b>v</b>" + e(I.nonne.a)) + carton(lettre(T.clara), "s6 hx-l") +
      '<div class="s4 hx-ital">' + plan(I.telegramme, "hx-telegramme", "") + '<div style="margin-top:22px;font:400 13px/1.4 EB Garamond,serif;color:var(--doux)"><b style="font-weight:400;color:var(--rose);margin-right:6px">vi</b>' + e(I.telegramme.a) + "</div></div>" + carton(censure, "s8 grand hx-censure") +
      carton(e(T.fin), "s7 grand") + plan(I.cercle, "s5 hx-ital", "<b>vii</b>" + e(I.cercle.a)) +
      carton(e(T.burroughs), "s7 grand") + bois("vol", "From the Compendium Maleficarum, 1608", "s5") +
      carton(e(T.voir), "s12") +
    "</div>" +
    '<div class="hx-planche" aria-hidden="true">' + [0, 1, 2].map(function (r) { return '<div class="hx-rang"><span class="hx-bord">NITRATE FILM \u00a0 ' + (14 + r) + 'A \u00a0 \u25B8 \u00a0 ' + (15 + r) + '</span><div class="hx-images">' + BANDE.slice(r * 3, r * 3 + 3).map(function (u, i) { return '<div class="hx-case"><img src="' + u + '" alt="" loading="lazy"><i>' + (r * 6 + i * 2 + 7) + '</i></div>'; }).join("") + "</div></div>"; }).join("") + "</div>" +
    '<div class="hx-fin">' + bois("lit", "", "g") + (fiche.length ? '<div class="hx-generique"><div class="hx-roule">' + [0, 1].map(function () { return '<div class="hx-bloc"><h4>Häxan</h4>' + fiche.map(function (r) { return "<div><b>" + e(r[0]) + "</b><span>" + e(r[1]) + "</span></div>"; }).join("") + "</div>"; }).join("") + "</div></div>" : "") + bois("nuit", "", "d") + "</div>" +
    '<p class="hx-question">' + e(T.q) + "</p>";

  var garde = Array.prototype.filter.call(b.children, function (x) { return /etiquettes|meta|folio|suite/.test(x.className); });
  b.innerHTML = h; garde.forEach(function (x) { b.appendChild(x); });
  b.className = "billet lanterne";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  var mos = b.querySelector(".hx-mos");
  if (mos) { var kids = mos.children, nums = { 1: "01", 4: "02", 7: "03", 9: "04", 12: "05", 14: "06", 16: "07" }; Object.keys(nums).forEach(function (i) { if (kids[i]) kids[i].setAttribute("data-n", nums[i]); }); }
  /* le faisceau de la lanterne suit la souris, et se promène tout seul quand personne ne la tient */
  var zone = b.querySelector(".hx-lanterne-zone .hx-iris"), nuit = b.querySelector(".hx-nuit");
  if (zone && nuit) {
    var tenue = false, t0 = Date.now();
    zone.addEventListener("pointermove", function (ev) { var r = zone.getBoundingClientRect(); tenue = true; nuit.style.setProperty("--x", (ev.clientX - r.left) + "px"); nuit.style.setProperty("--y", (ev.clientY - r.top) + "px"); });
    zone.addEventListener("pointerleave", function () { tenue = false; });
    (function balade() { if (!tenue) { var t = (Date.now() - t0) / 1000, w = zone.offsetWidth, h = zone.offsetHeight; nuit.style.setProperty("--x", (w * (.5 + .32 * Math.sin(t * .45))) + "px"); nuit.style.setProperty("--y", (h * (.45 + .22 * Math.sin(t * .7 + 1))) + "px"); } requestAnimationFrame(balade); })();
  }
  /* crayon gras du monteur sur deux images choisies et une écartée */
  var cases = b.querySelectorAll(".hx-case");
  function trait(d) { return '<path pathLength="1" d="' + d + '"/>'; }
  [[1, "rond"], [5, "croix"], [7, "rond"]].forEach(function (m) {
    var cs = cases[m[0]]; if (!cs) return;
    var d = m[1] === "rond" ? "M58 12 C 86 4, 114 24, 109 52 C 106 80, 76 97, 44 92 C 14 87, 2 62, 11 36 C 17 19, 37 7, 63 9 C 74 10, 82 13, 88 18" : "M16 20 C 40 38, 70 60, 104 84 M 98 14 C 76 34, 50 58, 22 88";
    cs.insertAdjacentHTML("beforeend", '<svg viewBox="0 0 120 100" preserveAspectRatio="none"><filter id="hx-gras' + m[0] + '" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="2" seed="' + m[0] + '"/><feDisplacementMap in="SourceGraphic" scale="2.6"/></filter><g filter="url(#hx-gras' + m[0] + ')">' + trait(d) + "</g></svg>");
  });

  /* chaque plan s'ouvre à l'iris quand on arrive dessus */
  var cibles = b.querySelectorAll(".hx-plan, .hx-censure, .hx-ouv, .hx-bois, .hx-planche");
  if ("IntersectionObserver" in window) {
    var ob = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("hx-vu"); ob.unobserve(x.target); } }); }, { threshold: .25 });
    Array.prototype.forEach.call(cibles, function (x) { ob.observe(x); });
  } else Array.prototype.forEach.call(cibles, function (x) { x.classList.add("hx-vu"); });
})();
