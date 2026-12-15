/* IX the gallery : la maison du sourd. On entre dans la pièce du rez-de-chaussée de la Quinta del Sordo, reconstruite en 3D avec les Peintures noires à leur place. */
(function () {
  var me = document.currentScript && document.currentScript.src || "";
  var ID = (me.match(/[?&]id=(\d+)/) || [])[1] || window.GOYA_ID || "835927329437073408";
  var b = document.getElementById("p" + ID); if (!b || b.querySelector(".g-hero")) return;
  var BASE = me.replace(/site\/goya\.js.*$/, ""), IMG = BASE + "images/goya/";
  var c = b.querySelector(".corps"); if (c) c.style.display = "none";
  var h2 = b.querySelector("h2"); if (h2) h2.style.display = "none";
  var une = b.querySelector(":scope > .une"); if (une) une.style.display = "none";
  for (var an = b; an && an !== document.body; an = an.parentElement) { var ov = getComputedStyle(an); if (/(hidden|auto|scroll)/.test(ov.overflowX + ov.overflowY)) { an.style.overflow = "visible"; an.style.overflowX = "clip"; } }

  var F = "https://cdn.jsdelivr.net/npm/@fontsource/";
  var FP = [["Libre Caslon Text", "libre-caslon-text/files/libre-caslon-text-latin-400-normal.woff2", "400"], ["Cormorant Garamond", "cormorant-garamond/files/cormorant-garamond-latin-300-normal.woff2", "300"], ["Cormorant Garamond", "cormorant-garamond/files/cormorant-garamond-latin-500-normal.woff2", "500"], ["Homemade Apple", "homemade-apple/files/homemade-apple-latin-400-normal.woff2", "400"]].map(function (f) { try { var ff = new FontFace(f[0], "url(" + F + f[1] + ")", {weight: f[2]}); return ff.load().then(function (x) { document.fonts.add(x); }, function () {}); } catch (e) { return Promise.resolve(); } });

  var INK = "#0b0708", IV = "#EDE3CF", PK = "#F2A0B8", GR = "#8a7d76";
  var css = document.createElement("style");
  css.textContent = [
    "#p" + ID + " > .une{display:none!important}",
    ".g-w{position:relative;width:100vw;margin-left:calc(50% - 50vw);background:" + INK + ";color:" + IV + ";font-family:'Libre Caslon Text',serif;box-sizing:border-box}",
    ".g-w *{box-sizing:border-box}",
    ".g-w .hand{font-family:'Homemade Apple',cursive;color:" + PK + "}",
    ".g-w .sc{font:500 12px/1.4 'Cormorant Garamond',serif;letter-spacing:.32em;text-transform:uppercase;color:" + GR + "}",
    ".g-w .grain{position:absolute;inset:0;pointer-events:none;opacity:.22;mix-blend-mode:overlay;background-image:url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")}",
    ".g-w .rv{opacity:0;transform:translateY(24px);transition:opacity 1.4s ease,transform 1.4s cubic-bezier(.2,.7,.2,1)}",
    ".g-w.vu .rv{opacity:1;transform:none}",
    // HERO
    ".g-hero{height:max(100vh,760px);overflow:hidden}",
    ".g-hero .sat{position:absolute;right:0;top:-6%;height:118%;width:min(64vw,980px);background:url(" + IMG + "saturn_hd.jpg) 50% 12%/cover;-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 38%),linear-gradient(0deg,transparent 0,#000 30%);-webkit-mask-composite:source-in;mask-image:linear-gradient(90deg,transparent 0,#000 38%);transform:scale(1.04);transition:transform 9s ease-out}",
    ".g-hero.vu .sat{transform:none}",
    ".g-hero .hd{position:absolute;left:48px;right:48px;top:30px;display:flex;justify-content:space-between}",
    ".g-hero .num{position:absolute;left:44px;top:12vh;font:300 min(30vh,280px)/.8 'Cormorant Garamond',serif;color:transparent;-webkit-text-stroke:1px rgba(237,227,207,.28)}",
    ".g-hero h1{position:absolute;left:44px;top:30vh;margin:0;font:300 min(15vh,150px)/.84 'Cormorant Garamond',serif;letter-spacing:-.02em;color:" + IV + ";z-index:2}",
    ".g-hero h1 span{display:block;padding-left:min(13vw,190px)}",
    ".g-hero .lede{position:absolute;left:48px;bottom:13vh;width:min(400px,38vw);font-size:17px;line-height:1.65;z-index:2}",
    ".g-hero .meta{position:absolute;left:48px;bottom:5vh;display:flex;gap:42px}",
    ".g-hero .n1{position:absolute;right:min(33vw,480px);top:12vh;font-size:21px;transform:rotate(-6deg);z-index:2}",
    ".g-hero .n1:after{content:'';position:absolute;right:-64px;top:24px;width:58px;height:1px;background:" + PK + ";transform:rotate(18deg);transform-origin:left}",
    ".g-hero .cue{position:absolute;right:48px;bottom:5vh;font:300 22px 'Cormorant Garamond',serif}",
    // WALK
    ".g-walk{height:calc(var(--n)*70vh + 100vh)}",
    ".g-walk .st{position:sticky;top:0;height:100vh;overflow:hidden}",
    ".g-walk canvas{position:absolute;inset:0;width:100%!important;height:100%!important;display:block}",
    ".g-walk .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 45%,transparent 45%,rgba(11,7,8,.75) 100%)}",
    ".g-walk .side{position:absolute;top:0;bottom:0;width:44vw;pointer-events:none}",
    ".g-walk .side.l{left:0;background:linear-gradient(90deg,rgba(11,7,8,.92),rgba(11,7,8,.55) 60%,transparent)}",
    ".g-walk .side.r{right:0;background:linear-gradient(270deg,rgba(11,7,8,.92),rgba(11,7,8,.55) 60%,transparent)}",
    ".g-walk .side{opacity:0;transition:opacity .9s}",
    ".g-walk .side.on{opacity:1}",
    ".g-walk .stop{position:absolute;top:50%;width:min(420px,36vw);transform:translateY(-44%);opacity:0;transition:opacity .9s,transform .9s;pointer-events:none}",
    ".g-walk .stop.on{opacity:1;transform:translateY(-50%)}",
    ".g-walk .stop.l{left:56px}.g-walk .stop.r{right:56px}",
    ".g-walk .stop .k{font:300 64px/1 'Cormorant Garamond',serif;color:" + PK + ";display:block;margin-bottom:4px}",
    ".g-walk .stop h3{margin:0 0 14px;font:300 40px/1 'Cormorant Garamond',serif;color:" + IV + "}",
    ".g-walk .stop p{margin:0;font-size:18px;line-height:1.65;color:" + IV + "}",
    ".g-walk .stop .hand{display:block;margin-top:18px;font-size:16px;transform:rotate(-3deg)}",
    ".g-walk .wh{position:absolute;left:48px;right:48px;top:30px;display:flex;justify-content:space-between;pointer-events:none}",
    ".g-walk .bar{position:absolute;left:48px;right:48px;bottom:34px;display:flex;gap:6px;pointer-events:none}",
    ".g-walk .bar i{flex:1;height:1px;background:rgba(237,227,207,.18)}",
    ".g-walk .bar i.on{background:" + PK + "}",
    ".g-walk .skip{position:absolute;right:48px;bottom:52px;font:300 18px 'Cormorant Garamond',serif;color:" + GR + ";text-decoration:none;cursor:pointer}",
    // GOAT
    ".g-goat{height:340vh}",
    ".g-goat .st{position:sticky;top:0;height:100vh;overflow:hidden;background:" + INK + "}",
    ".g-goat .tt{position:absolute;left:48px;top:7vh;z-index:3;pointer-events:none}",
    ".g-goat .tt b{display:block;font:300 min(12vh,120px)/.85 'Cormorant Garamond',serif;color:" + IV + ";font-weight:300}",
    ".g-goat .tt b span{color:" + PK + "}",
    ".g-goat .strip{position:absolute;left:0;top:22vh;height:64vh;will-change:transform}",
    ".g-goat .strip img{height:100%;display:block}",
    ".g-goat .an{position:absolute;font-size:17px;line-height:1.5;white-space:nowrap}",
    ".g-goat .an:before{content:'';position:absolute;width:1px;background:" + PK + ";left:12px}",
    ".g-goat .an.dn:before{top:34px;height:var(--l)}",
    ".g-goat .an.up:before{bottom:34px;height:var(--l)}",
    ".g-goat .an.rt{transform:translateX(-100%)}.g-goat .an.rt:before{left:auto;right:12px}",
    ".g-goat .cap{position:absolute;right:48px;top:7vh;width:min(440px,36vw);z-index:3;text-align:left}",
    ".g-goat .cap p{margin:0 0 10px;font-size:16px;line-height:1.6}",
    // 1798
    ".g-then{overflow:hidden;padding:16vh 48px 18vh;display:grid;grid-template-columns:1fr 1.1fr;gap:6vw;align-items:center}",
    ".g-then .big{font:300 min(26vh,250px)/.8 'Cormorant Garamond',serif;color:" + IV + ";white-space:nowrap}",
    ".g-then .big small{font-size:.32em;color:" + GR + ";margin-left:10px}",
    ".g-then .big.v{color:transparent;-webkit-text-stroke:1px " + PK + "}",
    ".g-then .pic{position:relative;justify-self:center}",
    ".g-then .pic img{width:min(330px,28vw);display:block;box-shadow:0 30px 80px rgba(0,0,0,.6)}",
    ".g-then .pic .hand{position:absolute;right:calc(100% + 22px);top:10%;font-size:15px;line-height:1.7;width:190px;text-align:right;transform:rotate(-4deg)}",
    ".g-then p{font-size:18px;line-height:1.7;max-width:500px;margin:26px 0 0}",
    // 1874
    ".g-1874{padding:12vh 48px 16vh;overflow:hidden}",
    ".g-1874 .yr{position:absolute;right:30px;top:-6vh;font:300 min(40vh,380px)/.8 'Cormorant Garamond',serif;color:transparent;-webkit-text-stroke:1px rgba(237,227,207,.22);pointer-events:none}",
    ".g-1874 .row{position:relative;display:flex;gap:4vw;align-items:flex-end}",
    ".g-1874 .ph img{display:block;height:min(68vh,620px)}",
    ".g-1874 .ph.a img{filter:sepia(.35) contrast(1.1)}",
    ".g-1874 .ph .sc{display:block;margin-top:12px}",
    ".g-1874 .ph.b{margin-bottom:9vh}",
    ".g-1874 .ph.b img{height:min(48vh,440px)}",
    ".g-1874 .tx{max-width:400px;padding-bottom:2vh}",
    ".g-1874 .tx h3{margin:0 0 16px;font:300 44px/1 'Cormorant Garamond',serif}",
    ".g-1874 .tx p{font-size:18px;line-height:1.7;margin:0 0 16px}",
    ".g-1874 .n2{position:absolute;left:min(25vw,330px);top:4vh;font-size:16px;transform:rotate(-5deg)}",
    // UPSTAIRS
    ".g-up{padding:10vh 48px 14vh;overflow:hidden}",
    ".g-up h2{margin:0 0 6vh;font:300 min(16vh,160px)/.85 'Cormorant Garamond',serif;color:" + IV + "}",
    ".g-up h2 span{color:transparent;-webkit-text-stroke:1px " + IV + "}",
    ".g-up .gr2{display:grid;grid-template-columns:repeat(12,1fr);gap:28px 3vw;align-items:start}",
    ".g-up figure{margin:0}",
    ".g-up figure img{width:100%;display:block}",
    ".g-up figcaption{display:flex;gap:14px;margin-top:10px;font-size:14px;line-height:1.4}",
    ".g-up figcaption b{font:300 26px/1 'Cormorant Garamond',serif;color:" + PK + ";font-weight:300}",
    ".g-up .p{font-size:18px;line-height:1.7}",
    ".g-cred{padding:6vh 48px 10vh;font-size:12px;line-height:1.7;color:" + GR + ";max-width:900px}",
    "@media (max-width:1180px) and (min-width:761px){ .g-goat .cap{top:auto;bottom:4vh;width:min(560px,62vw)} .g-goat .strip{top:24vh;height:52vh} }",
    "@media (max-width:760px){",
    " .g-hero .sat{width:100vw;opacity:.75;-webkit-mask-image:linear-gradient(0deg,transparent 0,#000 55%);mask-image:linear-gradient(0deg,transparent 0,#000 55%)}",
    " .g-hero h1{left:22px;top:auto;bottom:34vh;font-size:15vw}.g-hero h1 span{padding-left:10vw}",
    " .g-hero .num{left:20px;top:10vh;font-size:40vw}",
    " .g-hero .lede{left:22px;width:auto;right:22px;bottom:13vh;font-size:16px}",
    " .g-hero .meta{left:22px;gap:20px}.g-hero .cue,.g-hero .n1{display:none}.g-hero .hd{left:22px;right:22px}",
    " .g-walk .side{width:100vw;top:auto;height:56vh;background:linear-gradient(0deg,rgba(11,7,8,.95),rgba(11,7,8,.7) 65%,transparent)!important;left:0}",
    " .g-walk .stop{left:22px!important;right:22px!important;width:auto;top:auto;bottom:64px;transform:translateY(12px)}.g-walk .stop.on{transform:none}",
    " .g-walk .stop p{font-size:16px}.g-walk .stop h3{font-size:32px}.g-walk .stop .k{font-size:44px}",
    " .g-walk .wh{left:22px;right:22px}.g-walk .bar{left:22px;right:22px;bottom:26px}.g-walk .skip{right:22px;top:56px;bottom:auto}",
    " .g-goat .tt{left:22px;top:8vh}.g-goat .tt b{font-size:13vw}.g-goat .tt b span{white-space:nowrap}.g-goat .strip{top:27vh;height:40vh}.g-goat .cap{left:22px;right:22px;width:auto;top:auto;bottom:3vh}.g-goat .cap p{font-size:14px}.g-goat .an{font-size:12px}",
    " .g-walk .wh span:last-child{display:none}.g-walk .skip{top:52px}",
    " .g-then .big{font-size:24vw}.g-then .big small{font-size:.22em}",
    " .g-then{grid-template-columns:1fr;padding:12vh 22px}.g-then .pic img{width:62vw}.g-then .pic .hand{left:auto;right:-10px;top:auto;bottom:-46px;width:auto}",
    " .g-1874{padding:10vh 22px}.g-1874 .row{flex-wrap:wrap}.g-1874 .ph img{height:auto;width:56vw}.g-1874 .ph.b img{width:34vw;height:auto}.g-1874 .ph.b{margin-bottom:0}.g-1874 .n2{left:auto;right:22px;top:2vh}",
    " .g-up{padding:10vh 22px}.g-up .gr2>*{grid-column:1/-1!important;margin-top:0!important}",
    " .g-cred{padding:6vh 22px 10vh}",
    "}"
  ].join("\n");
  document.head.appendChild(css);

  function el(cls, html) { var d = document.createElement("section"); d.className = "g-w " + cls; d.innerHTML = html; return d; }
  var host = document.createElement("div"); host.className = "g-all";
  b.insertBefore(host, b.querySelector(".etiquettes"));

  // ——— HERO
  var hero = el("g-hero", '<div class="sat"></div><div class="grain"></div>' +
    '<div class="hd"><span class="sc">the witching hour</span><span class="sc">IX — the gallery</span></div>' +
    '<div class="num rv">IX</div>' +
    '<h1 class="rv">the house<span>of the deaf man</span></h1>' +
    '<div class="n1 hand rv">he lived with this on his wall</div>' +
    '<p class="lede rv">Fourteen paintings Goya made straight onto the walls of his own house, between about 1820 and 1823. He never gave them titles, and never showed them to anyone.</p>' +
    '<div class="meta"><span class="sc">Quinta del Sordo, Madrid</span><span class="sc">now in the Museo del Prado</span></div>' +
    '<div class="cue rv">come in ↓</div>');
  host.appendChild(hero);

  // ——— WALK
  var STOPS = [
    {k: "i", t: "the room downstairs", s: "r", p: "February 1819. Goya buys a farmhouse on the other bank of the Manzanares, just outside Madrid. He is seventy-two, and has been deaf for more than twenty-five years. People already call the place the Quinta del Sordo, the deaf man’s house, after the man who owned it before him, who was deaf too.", h: "this is the ground floor, more or less as it was"},
    {k: "ii", t: "the coven", s: "r", p: "On the left wall, between the two windows, he paints a witches’ sabbath. A huge black he-goat, seen from behind, preaches to a crowd of women packed together in the dark. Their faces are lit from below and most of them look half mad.", h: "four metres of witches"},
    {k: "iii", t: "the pilgrimage", s: "l", p: "Opposite, a pilgrimage to the hermitage of San Isidro. In 1788 he had painted the same feast as a sunny picnic on the meadow. Here it is night, and the pilgrims come towards you singing, mouths wide open, while a man in front plays the guitar."},
    {k: "iv", t: "saturn", s: "l", p: "On the far wall, on the left, Saturn eating one of his children, because he had been told that one of them would take his throne.", h: "the most famous wall in Spain"},
    {k: "v", t: "judith", s: "l", p: "To the right, Judith lifting her sword over Holofernes, while an old woman prays in the shadow. Two killings side by side at the end of the room: a god eating his son, a widow cutting off a general’s head."},
    {k: "vi", t: "leocadia", s: "r", p: "Turn around. Next to the door, a woman in black leans on a mound of earth that is often read as a grave. She is usually identified as Leocadia Weiss, who kept house for Goya and lived with him at the quinta, with her daughter Rosario.", h: "the only calm face in the room"},
    {k: "vii", t: "two old men", s: "l", p: "And beside her, an old man leaning on a stick, with a second figure shouting into his ear. Goya, at that point, could not hear anything at all."}
  ];
  var walk = el("g-walk", '<div class="st"><canvas></canvas><div class="vig"></div><div class="grain"></div><div class="side l"></div><div class="side r"></div>' +
    STOPS.map(function (s, i) { return '<div class="stop ' + s.s + '" data-i="' + i + '"><span class="k">' + s.k + '</span><h3>' + s.t + '</h3><p>' + s.p + '</p>' + (s.h ? '<span class="hand">' + s.h + '</span>' : '') + '</div>'; }).join("") +
    '<div class="wh"><span class="sc">planta baja · the ground floor</span><span class="sc">c. 1820 – 1823</span></div>' +
    '<div class="bar">' + STOPS.map(function () { return "<i></i>"; }).join("") + '</div><a class="skip">skip the room ↓</a></div>');
  walk.style.setProperty("--n", STOPS.length);
  host.appendChild(walk);

  // ——— GOAT
  var goat = el("g-goat", '<div class="st"><div class="grain"></div>' +
    '<div class="tt"><span class="sc">el aquelarre · the witches’ sabbath</span><b>the great <span>he-goat</span></b></div>' +
    '<div class="strip"><img src="' + IMG + 'aquelarre.jpg" alt="Goya, The Witches’ Sabbath (The Great He-Goat), c. 1821–1823, Museo del Prado">' +
    '<div class="an hand up" style="left:13%;top:103%;--l:150px">the goat, back turned to us</div>' +
    '<div class="an hand up" style="left:30%;top:111%;--l:70px">a woman in a white hood</div>' +
    '<div class="an hand up" style="left:47%;top:103%;--l:330px">every face turned to him</div>' +
    '<div class="an hand up rt" style="left:87%;top:103%;--l:190px">she sits apart, hands in a muff</div></div>' +
    '<div class="cap"><p>Seen up close it barely holds together: faces made of three strokes, a crowd that turns into a dark mass towards the back. He painted it in oil straight on the plaster, fast, for himself.</p><span class="sc">c. 1821–1823 · 140 × 438 cm</span></div></div>');
  host.appendChild(goat);

  // ——— 1798
  var then = el("g-then", '<div><div class="big rv">30 <small>cm wide</small></div><div class="big v rv">438 <small>cm wide</small></div>' +
    '<p class="rv">He had painted the sabbath before. In 1798, for the country house of the Duke and Duchess of Osuna, he made a small picture of a goat crowned with oak leaves under a crescent moon, with bats in the sky and a woman holding up a baby to him. Bright colours, almost a joke. More than twenty years later he painted the same scene again on his own wall, nearly fifteen times wider, and nothing in it is funny any more.</p></div>' +
    '<div class="pic rv"><img src="' + IMG + 'sabbath1798.jpg" alt="Goya, Witches’ Sabbath, 1798, Museo Lázaro Galdiano"><span class="hand">1798, the same goat,<br>with a wreath</span><span class="sc" style="display:block;margin-top:12px">Museo Lázaro Galdiano, Madrid</span></div>');
  host.appendChild(then);

  // ——— 1874
  var t74 = el("g-1874", '<div class="yr">1874</div><div class="grain"></div><div class="n2 hand rv">look, the wallpaper of the room</div><div class="row">' +
    '<div class="ph a rv"><img src="' + IMG + 'laurent_dog.jpg" alt="J. Laurent, photograph of The Dog in the Quinta del Sordo, 1874"><span class="sc">J. Laurent, 1874, on the wall</span></div>' +
    '<div class="ph b rv"><img src="' + IMG + 'dog.jpg" alt="Goya, The Dog, c. 1820–1823, Museo del Prado"><span class="sc">the dog, today</span></div>' +
    '<div class="tx rv"><h3>off the walls</h3><p>Goya left for Bordeaux in 1824 and died there in 1828. The paintings stayed on the walls for another half century.</p><p>In 1873 the house was bought by a banker, Baron Émile d’Erlanger, who had them lifted off the plaster and transferred onto canvas by Salvador Martínez Cubells, the Prado’s restorer. Just before, the photographer J. Laurent recorded them where they were.</p><p>Erlanger showed them at the Paris World’s Fair of 1878. Nobody bought them, and in 1881 he gave them to the Spanish state.</p></div></div>');
  host.appendChild(t74);

  // ——— UPSTAIRS
  var up = el("g-up", '<h2 class="rv">and <span>upstairs</span></h2><div class="gr2">' +
    '<figure class="rv" style="grid-column:1/8"><img src="' + IMG + 'asmodea.jpg" alt="Goya, Asmodea"><figcaption><b>viii</b><span>Asmodea. Two figures float over a hill while soldiers take aim from below.</span></figcaption></figure>' +
    '<div class="p rv" style="grid-column:9/13;margin-top:8vh">The room above held seven more: two people flying, three fates, two men clubbing each other, men reading, women laughing at a man, a procession, and a dog.</div>' +
    '<figure class="rv" style="grid-column:6/13;margin-top:6vh"><img src="' + IMG + 'atropos.jpg" alt="Goya, Atropos (The Fates)"><figcaption><b>ix</b><span>Atropos. The fates, flying, one of them holding the scissors.</span></figcaption></figure>' +
    '<figure class="rv" style="grid-column:1/8;margin-top:6vh"><img src="' + IMG + 'duelo.jpg" alt="Goya, Fight with Cudgels"><figcaption><b>x</b><span>Fight with Cudgels. Two men sunk to the knees, still hitting each other.</span></figcaption></figure>' +
    '<div class="p hand rv" style="grid-column:9/13;margin-top:22vh;font-size:16px;line-height:1.9;transform:rotate(-4deg)">and the dog, you’ve already met him</div>' +
    '</div>');
  host.appendChild(up);

  var cred = el("g-cred", 'Images: Francisco de Goya, the Black Paintings, c. 1820–1823, Museo del Prado (public domain, via Wikimedia Commons). Witches’ Sabbath, 1798, Museo Lázaro Galdiano (public domain). J. Laurent, The Dog photographed in the Quinta del Sordo, 1874, Archivo Ruiz Vernacci, IPCE, Ministerio de Cultura (CC BY-SA 2.5 ES). The room is a reconstruction; its size and the windows are approximate, the place of each painting follows the descriptions of the house.');
  host.appendChild(cred);

  // reveals
  [hero, then, t74, up].forEach(function (s) { new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) s.classList.add("vu"); }); }, {threshold: .18}).observe(s); });
  walk.querySelector(".skip").onclick = function () { window.scrollTo({top: goat.getBoundingClientRect().top + scrollY, behavior: "smooth"}); };

  // goat pan
  var strip = goat.querySelector(".strip");
  function pan() {
    var r = goat.getBoundingClientRect(), f = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
    var w = strip.offsetWidth, room = w - innerWidth + 96;
    strip.style.transform = "translateX(" + (48 - f * Math.max(0, room)) + "px)";
  }
  addEventListener("scroll", pan, {passive: true}); addEventListener("resize", pan); strip.querySelector("img").onload = pan; pan();

  // ——— 3D room
  Promise.all([import("https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js")].concat(FP)).then(function (arr) {
    var THREE = arr[0], cv = walk.querySelector("canvas"), st = walk.querySelector(".st");
    var L = 10, W = 5.4, H = 4.3;
    var r = new THREE.WebGLRenderer({canvas: cv, antialias: true});
    r.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.05;
    var scene = new THREE.Scene(); scene.background = new THREE.Color(0x0b0708); scene.fog = new THREE.Fog(0x0b0708, 7, 16);
    function cnv(fn) { var c = document.createElement("canvas"); c.width = c.height = 512; fn(c.getContext("2d")); var t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; return t; }
    var plaster = cnv(function (g) { g.fillStyle = "#5a4f47"; g.fillRect(0, 0, 512, 512); for (var i = 0; i < 9000; i++) { var v = 60 + Math.random() * 50; g.fillStyle = "rgba(" + (v + 20) + "," + (v + 10) + "," + v + "," + Math.random() * .16 + ")"; var s = 2 + Math.random() * 14; g.fillRect(Math.random() * 512, Math.random() * 512, s, s * .6); } });
    var tiles = cnv(function (g) { g.fillStyle = "#1a120e"; g.fillRect(0, 0, 512, 512); for (var y = 0; y < 4; y++) for (var x = 0; x < 4; x++) { var v = 52 + Math.random() * 22; g.fillStyle = "rgb(" + (v + 22) + "," + v * .78 + "," + v * .62 + ")"; g.fillRect(x * 128 + 3, y * 128 + 3, 122, 122); for (var k = 0; k < 260; k++) { var a = Math.random() * .12; g.fillStyle = Math.random() < .5 ? "rgba(0,0,0," + a + ")" : "rgba(160,130,110," + a * .6 + ")"; var s = 1 + Math.random() * 9; g.fillRect(x * 128 + 3 + Math.random() * 118, y * 128 + 3 + Math.random() * 118, s, s); } } });
    tiles.repeat.set(W / 1.3, L / 1.3);
    function wallMat(rx, ry) { var t = plaster.clone(); t.needsUpdate = true; t.repeat.set(rx, ry); return new THREE.MeshStandardMaterial({map: t, roughness: .95, color: 0x9c9088}); }
    function add(geo, mat, pos, ry) { var m = new THREE.Mesh(geo, mat); m.position.set(pos[0], pos[1], pos[2]); m.rotation.y = ry || 0; scene.add(m); return m; }
    var winZ = [-1.7, -8.3], winW = 1.1, winB = 1.1, winT = 3.2;
    function longWall(x, rot) {
      var mat = wallMat(3, 1.4), sgn = x < 0 ? -1 : 1;
      var cuts = [0, winZ[0] + winW / 2, winZ[0] - winW / 2, winZ[1] + winW / 2, winZ[1] - winW / 2, -L];
      for (var i = 0; i < cuts.length - 1; i++) {
        var z0 = cuts[i], z1 = cuts[i + 1], len = z0 - z1, zc = (z0 + z1) / 2;
        if (i % 2 === 0) add(new THREE.PlaneGeometry(len, H), mat, [x, H / 2, zc], rot);
        else {
          add(new THREE.PlaneGeometry(len, winB), mat, [x, winB / 2, zc], rot);
          add(new THREE.PlaneGeometry(len, H - winT), mat, [x, winT + (H - winT) / 2, zc], rot);
          add(new THREE.PlaneGeometry(len, winT - winB), new THREE.MeshBasicMaterial({color: 0x1d2230}), [x + sgn * .35, (winB + winT) / 2, zc], rot);
          var jamb = new THREE.MeshStandardMaterial({color: 0x3a312b, roughness: 1});
          [-1, 1].forEach(function (s) { add(new THREE.PlaneGeometry(.35, winT - winB), jamb, [x + sgn * .175, (winB + winT) / 2, zc + s * len / 2], rot - s * sgn * Math.PI / 2); });
        }
      }
    }
    longWall(-W / 2, Math.PI / 2); longWall(W / 2, -Math.PI / 2);
    add(new THREE.PlaneGeometry(W, H), wallMat(1.6, 1.4), [0, H / 2, -L], 0);
    add(new THREE.PlaneGeometry(W, H), wallMat(1.6, 1.4), [0, H / 2, 0], Math.PI);
    var fl = new THREE.Mesh(new THREE.PlaneGeometry(W, L), new THREE.MeshStandardMaterial({map: tiles, roughness: .55, color: 0xb8a89c})); fl.rotation.x = -Math.PI / 2; fl.position.set(0, 0, -L / 2); scene.add(fl);
    var ce = new THREE.Mesh(new THREE.PlaneGeometry(W, L), new THREE.MeshStandardMaterial({color: 0x1c1512, roughness: 1})); ce.rotation.x = Math.PI / 2; ce.position.set(0, H, -L / 2); scene.add(ce);
    var beam = new THREE.MeshStandardMaterial({color: 0x24170f, roughness: 1});
    for (var z = -.6; z > -L; z -= 1.1) add(new THREE.BoxGeometry(W, .18, .16), beam, [0, H - .09, z]);
    var loader = new THREE.TextureLoader();
    function painting(f, w, h, pos, ry) { var t = loader.load(IMG + f, draw); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; add(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({map: t, roughness: .75}), pos, ry); }
    var y = 1.75;
    painting("aquelarre.jpg", 4.38, 1.40, [-W / 2 + .01, y, -5], Math.PI / 2);
    painting("romeria.jpg", 4.38, 1.40, [W / 2 - .01, y, -5], -Math.PI / 2);
    painting("saturn_hd.jpg", .81, 1.43, [-1.25, y + .05, -L + .01], 0);
    painting("judith.jpg", .81, 1.43, [1.25, y + .05, -L + .01], 0);
    painting("leocadia.jpg", 1.32, 1.47, [-1.25, y + .05, -.01], Math.PI);
    painting("twoold.jpg", .66, 1.42, [1.25, y + .05, -.01], Math.PI);
    scene.add(new THREE.AmbientLight(0x8a7d76, .35));
    var cand = [[-1.4, -5], [1.4, -5], [-1.1, -8.6], [1.1, -8.6], [0, -1.4]].map(function (p) { var l = new THREE.PointLight(0xffc89a, 6, 8, 1.7); l.position.set(p[0], 2.2, p[1]); scene.add(l); return l; });
    var moon = new THREE.DirectionalLight(0x9aa6c8, .35); moon.position.set(3, 4, -2); scene.add(moon);
    var cam = new THREE.PerspectiveCamera(55, 1, .05, 40);

    // camera stops: [position, target]
    var K = [
      [[.3, 1.6, -.5], [-.6, 1.75, -10]],
      [[.9, 1.65, -3.3], [-2.7, 1.72, -5.4]],
      [[-.9, 1.65, -3.5], [2.7, 1.72, -5.6]],
      [[-.55, 1.62, -7.3], [-1.25, 1.8, -10]],
      [[.55, 1.62, -7.3], [1.25, 1.8, -10]],
      [[-.9, 1.62, -2.6], [-1.25, 1.78, 0]],
      [[.75, 1.62, -2.6], [1.25, 1.78, 0]]
    ];
    function V(a) { return new THREE.Vector3(a[0], a[1], a[2]); }
    var cp = new THREE.CatmullRomCurve3(K.map(function (k) { return V(k[0]); }), false, "centripetal");
    var ct = new THREE.CatmullRomCurve3(K.map(function (k) { return V(k[1]); }), false, "centripetal");
    var stops = walk.querySelectorAll(".stop"), bars = walk.querySelectorAll(".bar i"), sides = walk.querySelectorAll(".side");
    var N = K.length, last = -1, vis = false, cur = 0, goal = 0;
    function size() { var w = st.clientWidth, h = st.clientHeight; r.setSize(w, h, false); cam.aspect = w / h; cam.fov = w < 760 ? 70 : 55; cam.updateProjectionMatrix(); draw(); }
    function ease(x) { return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
    function target() {
      var rr = walk.getBoundingClientRect(), f = Math.min(1, Math.max(0, -rr.top / (rr.height - innerHeight)));
      // hold at each stop, move between them
      var x = f * (N - 1), i = Math.floor(x), fr = x - i, hold = .38;
      var m = fr < hold ? 0 : ease((fr - hold) / (1 - hold));
      return Math.min(N - 1, i + m);
    }
    function draw() {
      var u = cur / (N - 1);
      cam.position.copy(cp.getPoint(u)); cam.lookAt(ct.getPoint(u));
      r.render(scene, cam);
      var k = Math.round(cur);
      if (k !== last) { last = k; stops.forEach(function (s, i) { s.classList.toggle("on", i === k); }); bars.forEach(function (bb, i) { bb.classList.toggle("on", i <= k); }); sides[0].classList.toggle("on", STOPS[k].s === "l"); sides[1].classList.toggle("on", STOPS[k].s === "r"); }
    }
    var t0 = performance.now();
    function loop(t) {
      if (!vis) return;
      goal = target(); cur += (goal - cur) * .12; if (Math.abs(goal - cur) < .0005) cur = goal;
      var s = (t - t0) / 1000;
      cand.forEach(function (l, i) { l.intensity = 6 + Math.sin(s * 7.3 + i * 2.1) * .25 + Math.sin(s * 13.1 + i) * .18; });
      draw(); requestAnimationFrame(loop);
    }
    new IntersectionObserver(function (es) { vis = es[0].isIntersecting; if (vis) requestAnimationFrame(loop); }, {threshold: 0}).observe(walk);
    addEventListener("resize", size); size();
    cur = goal = target(); draw();
  });
})();
