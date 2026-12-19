/* the music room : i put a spell on you.
   Une chanson, trois sorts. Face A (Screamin' Jay Hawkins, 1956), face B (Nina Simone, 1965), titre bonus (Hocus Pocus, 1993).
   Derrière le texte, une scène 3D : le cercueil qui s'ouvre, puis un tourne-disque Philips avec le vrai 45 tours Okeh. */
(function () {
  var me = document.currentScript && document.currentScript.src || "";
  var b = document.querySelector("article.billet");
  if (!b || b.querySelector(".sp-w")) return;
  var BASE = me.replace(/site\/spell\.js.*$/, "");
  ["h2", ".corps", ":scope > .une"].forEach(function (s) { var e = b.querySelector(s); if (e) e.style.display = "none"; });
  for (var an = b; an && an !== document.body; an = an.parentElement) { var ov = getComputedStyle(an); if (/(hidden|auto|scroll)/.test(ov.overflowX + ov.overflowY)) { an.style.overflow = "visible"; an.style.overflowX = "clip"; } }

  var F = "https://cdn.jsdelivr.net/npm/@fontsource/";
  [["EB Garamond", "eb-garamond/files/eb-garamond-latin-400-normal.woff2", "400"], ["EB Garamond", "eb-garamond/files/eb-garamond-latin-500-normal.woff2", "500"], ["Princess Sofia", "princess-sofia/files/princess-sofia-latin-400-normal.woff2", "400"], ["Homemade Apple", "homemade-apple/files/homemade-apple-latin-400-normal.woff2", "400"], ["Big Shoulders Display", "big-shoulders-display/files/big-shoulders-display-latin-900-normal.woff2", "900"], ["Archivo", "archivo/files/archivo-latin-500-normal.woff2", "500"], ["Archivo", "archivo/files/archivo-latin-800-normal.woff2", "800"]].forEach(function (f) { try { var ff = new FontFace(f[0], "url(" + F + f[1] + ")", { weight: f[2] }); ff.load().then(function (x) { document.fonts.add(x); }); } catch (e) { } });

  var P = "https://i.pinimg.com/736x/";
  var I = {
    stage: "35/da/ad/35daadab220f6eb2d0f5486608c2e428.jpg", club: "dd/c9/b3/ddc9b369feaa21f365675e4a8ab025ad.jpg",
    crowd: "f9/24/8f/f9248f23d75d8df27936bb7c8619fbfb.jpg", band: "d4/e9/08/d4e9080e34aabd508bab8c8d5a2e53d2.jpg",
    hand: "20/23/68/20236817383fbc5f2362342f9c990c37.jpg", crates: "dc/67/ec/dc67ec3ffee2102ae9dcda397330653f.jpg", shop: "86/9f/34/869f342fda71b663a9a94ecf6fd91586.jpg",
    skull1: "40/58/f7/4058f747abebd46c8294a5643edaf741.jpg", skull2: "af/d3/b6/afd3b6ef99b1938276b6d46d88ff70af.jpg", skull3: "78/90/92/789092548ab38296d6cd5af1a5db9e90.jpg",
    keys1: "d5/70/b3/d570b30c68ae9852620396b8022a71e4.jpg", keys2: "1e/31/11/1e31119b4081a1a6991f0f05c2dcab34.jpg", keys3: "10/eb/be/10ebbe0e9cfbfff151448d67abf79b9d.jpg", parlour: "ad/ed/6f/aded6f6ed00c0b26bb64cc82373f6111.jpg",
    juke1: "12/44/00/1244006399e81611c5cb912766a2036f.jpg", juke2: "31/fc/ba/31fcba6ce908c14d69905bdedb8ade9c.jpg", diner: "47/88/24/4788241dcba5c2abf52efc4c6713bc65.jpg",
    philips: "c5/c9/b2/c5c9b2e8ab3f6517a9fc9659144132f2.jpg"
  };
  var LAB = ["96/ea/6a/96ea6a69f10fa9480e46287c589a58c0", "1e/83/15/1e8315529c4be7fd24aa2cc5b45d9e76", "40/ed/ff/40edffe5eb4c1f686d23b0fa2197708d", "49/7e/35/497e3531d6abd80910a59b44d8d985c9", "34/18/91/3418918a6126e9ac0a3997ba008b0dad", "24/a6/07/24a6076267f6ad0306803463a544c10f", "6e/9f/f1/6e9ff1a3e6c3cf260138d806a6d2d596", "39/35/61/393561c819d5b36ce0c83b579d379980", "12/74/06/12740682f3aefd386e1465b54d4f6c2c", "3e/be/e7/3ebee795ed62fb06ac8e21d0e97ba3e3", "35/9a/ce/359ace429e022551d364f591eb9756c3", "ac/25/79/ac2579afffef64bc0ecd2fb619f4b501", "1b/cf/f1/1bcff19d2f15bd06dab6408e38cf8c49", "35/c5/d1/35c5d1ae2676ba3b9066e36ae0857588", "ea/d9/3c/ead93c927c148c3a7aabf00cbac2b0e5", "2a/81/49/2a8149acfc112d4f1172e4ab01d37ed7", "47/a3/ac/47a3acd95692dbb31fa8c976dcc4ac0e", "c7/f5/7b/c7f57b873a2882b36df49632ca34c1f8", "c5/43/5d/c5435d2d3935751aebccad6a9049da9e", "7d/14/4c/7d144c0250fef6ba98a83c1e90409bc1", "98/f4/21/98f421f28ac58a4af7dc6203cd1ace2c", "fe/ea/9e/feea9e02a926c0be31414ef973827b36", "b1/d5/18/b1d518a6d2de5e7bb33b27afe251075d", "d4/52/77/d4527704a07941103180beda92893c3b"].map(function (x) { return P + x + ".jpg"; });
  var IMG = { okeh: BASE + "spell/okeh-label.webp" };
  Object.keys(I).forEach(function (k) { IMG[k] = P + I[k]; });

  var INK = "#0b0708", IV = "#EDE3CF", PK = "#F2A0B8", RED = "#E2412A", OR = "#F08A2C", BL = "#2346D8", BL2 = "#6E8CFF", ICE = "#C9D6FF", WALL = "#D9D7D1", BK = "#141414", GR = "#a09088";
  var BIG = "'Big Shoulders Display',Impact,sans-serif", GRO = "'Archivo',Helvetica,sans-serif";
  var css = document.createElement("style");
  css.textContent = [
    "article.billet > .une{display:none!important}",
    ".sp-w{position:relative;width:100vw;margin-left:calc(50% - 50vw);background:" + INK + ";color:" + IV + ";font:400 20px/1.62 'EB Garamond',serif;box-sizing:border-box;overflow-x:clip}",
    ".sp-w *{box-sizing:border-box}.sp-w p{margin:0 0 1em}",
    ".sp-stage{position:sticky;top:0;height:100vh;margin-bottom:-100vh;overflow:hidden;z-index:0}",
    ".sp-stage canvas{position:absolute;inset:0;width:100%!important;height:100%!important;display:block}",
    ".sp-stage .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 55%,transparent 40%,rgba(11,7,8,.85) 100%)}",
    ".sp-stage .grain{position:absolute;inset:-50%;pointer-events:none;opacity:.13;mix-blend-mode:overlay;background-image:url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\");animation:spg 1.2s steps(6) infinite}",
    "@keyframes spg{0%{transform:translate(0,0)}20%{transform:translate(-3%,2%)}40%{transform:translate(2%,-3%)}60%{transform:translate(-2%,-1%)}80%{transform:translate(3%,1%)}}",
    ".sp-sec{position:relative;z-index:1;padding:12vh 6vw 8vh;background:" + INK + "}",
    ".sp-hero{background:transparent!important;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;text-align:center;padding-bottom:9vh;min-height:130vh}",
    ".sp-hero h1{margin:0;font:400 clamp(64px,11vw,170px)/.9 'Princess Sofia',cursive;color:" + PK + ";text-shadow:0 0 40px rgba(242,160,184,.35),0 6px 30px rgba(0,0,0,.9)}",
    ".sp-hand{font-family:'Homemade Apple',cursive;color:" + PK + ";font-size:22px;line-height:1.5}",
    ".sp-hero .sp-hand{margin-top:22px;font-size:clamp(18px,2vw,26px);color:" + IV + "}",
    ".sp-hero .room{margin-top:18px;font:400 18px 'EB Garamond',serif;color:" + GR + "}",
    ".sp-inter{background:transparent!important;min-height:260vh;padding:0}.sp-inter .sp-hand{position:sticky;display:block;text-align:center;color:" + IV + ";font-size:clamp(20px,2.4vw,30px);text-shadow:0 2px 14px rgba(0,0,0,.95)}.sp-inter .n1{top:12vh;margin-top:40vh}.sp-inter .n2{top:80vh;margin-top:120vh;color:" + PK + "}",
    ".sp-col{max-width:600px;position:relative}",
    // bichromie + trame : la photo passe en noir et blanc puis se fond dans la couleur du fond
    ".duo{position:relative;background:var(--d);overflow:hidden;isolation:isolate}.duo img{display:block;width:100%;height:100%;object-fit:cover;filter:grayscale(1) contrast(1.35) brightness(1.08);mix-blend-mode:multiply}",
    ".duo::after{content:'';position:absolute;inset:0;pointer-events:none;background-image:radial-gradient(rgba(0,0,0,.55) .9px,transparent 1.5px);background-size:5px 5px;mix-blend-mode:multiply;opacity:.45}",
    ".sp-note{position:absolute;font-family:'Homemade Apple',cursive;font-size:21px;line-height:1.3;transform:rotate(-4deg);z-index:3}",
    ".sp-play{margin:0 0 34px}.sp-play .sp-hand{display:block;font-size:17px;margin:0 0 6px 4px;transform:rotate(-2deg);transform-origin:left}.sp-play iframe{display:block;border-radius:12px}",
    "@keyframes spspin{to{transform:rotate(360deg)}}",
    // face A : collage rouge et noir
    ".sp-a{--d:" + RED + ";background:#0d0606}",
    ".sp-mast{position:relative;height:118vh;margin:-12vh -6vw 10vh;overflow:hidden}",
    ".sp-mast>.duo{position:absolute;inset:0}",
    ".sp-mast .big{position:absolute;left:-1.5vw;top:3vh;z-index:2;font:900 26vw/.78 " + BIG + ";color:" + OR + ";letter-spacing:-.01em;white-space:nowrap;mix-blend-mode:screen}",
    ".sp-mast .big2{position:absolute;left:4vw;top:calc(3vh + 21vw);z-index:2;font:900 10.5vw/.8 " + BIG + ";color:" + IV + ";white-space:nowrap}",
    ".sp-mast .meta{position:absolute;left:5vw;bottom:7vh;z-index:2;font:500 17px/1.45 " + GRO + ";color:" + IV + ";max-width:330px}",
    ".sp-mast .meta b{display:block;font:800 34px/1 " + GRO + ";color:" + OR + ";margin-bottom:8px}",
    ".sp-okeh{position:absolute;right:6vw;bottom:-9vw;width:30vw;max-width:440px;aspect-ratio:1;border-radius:50%;z-index:3;animation:spspin 3.6s linear infinite;box-shadow:0 0 0 3.2vw #0a0a0a,0 0 0 calc(3.2vw + 1px) #333,0 30px 80px rgba(0,0,0,.8)}",
    ".sp-split{display:grid;grid-template-columns:minmax(0,600px) minmax(0,1fr);gap:6vw;align-items:start}",
    ".sp-pile{position:sticky;top:10vh;height:80vh}.sp-pile .duo{position:absolute}",
    ".sp-pile .p1{left:0;top:0;width:68%;height:62%}.sp-pile .p2{right:0;top:38%;width:58%;height:58%;z-index:2;box-shadow:-20px 20px 0 #0d0606}",
    ".sp-pile .sp-note{left:4%;bottom:2%;color:" + OR + "}",
    ".sp-quote{margin:14vh -2vw 4vh;font:900 clamp(64px,11.5vw,190px)/.82 " + BIG + ";color:" + OR + ";text-transform:uppercase}",
    ".sp-quote em{font-style:normal;color:" + RED + "}",
    ".sp-quote+.who{font:500 17px " + GRO + ";color:" + IV + ";margin:0 0 12vh;opacity:.8}",
    ".sp-a h3{margin:0 0 .3em;font:900 clamp(70px,9vw,140px)/.85 " + BIG + ";color:" + RED + ";text-transform:uppercase}",
    ".sp-skulls{position:relative;height:96vh;margin:12vh 0}.sp-skulls .duo{position:absolute}",
    ".sp-skulls .s1{left:0;top:8%;width:34%;height:70%}.sp-skulls .s2{left:28%;top:0;width:30%;height:56%;z-index:2}.sp-skulls .s3{right:6%;top:26%;width:40%;height:70%}",
    ".sp-skulls .henry{position:absolute;left:38%;bottom:0;z-index:4;font:900 clamp(90px,15vw,240px)/.8 " + BIG + ";color:" + OR + ";mix-blend-mode:screen}",
    ".sp-band{height:86vh;margin:10vh -6vw 0}",
    // face B : monochrome bleu
    ".sp-b{--d:" + BL2 + ";background:" + BL + ";color:#fff}",
    ".sp-b .sp-hand{color:#fff}",
    ".sp-b .duo{background:#0f2290}.sp-b .duo img{mix-blend-mode:screen;filter:grayscale(1) contrast(1.2) brightness(1.3)}.sp-b .duo::after{mix-blend-mode:normal;background-image:radial-gradient(rgba(10,25,120,.5) .9px,transparent 1.5px)}",
    ".lift img{filter:grayscale(1) contrast(1.25) brightness(1.9)!important}",
    ".sp-mastb{position:relative;margin:-12vh -6vw 8vh;height:112vh;overflow:hidden}",
    ".sp-mastb .duo{position:absolute;right:0;top:0;width:62%;height:100%}",
    ".sp-mastb .big{position:absolute;left:-1vw;bottom:-4vw;z-index:2;font:800 33vw/.78 " + GRO + ";letter-spacing:-.05em;color:#fff}",
    ".sp-mastb .meta{position:absolute;left:5vw;top:14vh;z-index:2;font:500 17px/1.45 " + GRO + ";max-width:300px;color:#fff}",
    ".sp-mastb .meta b{display:block;font:800 34px/1 " + GRO + ";margin-bottom:8px}",
    ".sp-tracks{margin:6vh 0 12vh;font:500 clamp(26px,3.3vw,52px)/1.18 " + GRO + ";letter-spacing:-.02em;color:" + ICE + "}",
    ".sp-tracks span{white-space:nowrap}.sp-tracks span:after{content:'  ';white-space:pre}.sp-tracks sup{font-size:.36em;vertical-align:.95em;margin-right:.25em;opacity:.7}",
    ".sp-tracks .on{color:#fff;font-weight:800}",
    ".sp-tracks .sp-hand{display:block;font-size:19px;color:#fff;margin:0 0 10px}",
    ".sp-sleeve{width:100%;transform:rotate(3deg);box-shadow:0 30px 60px rgba(0,20,90,.5)}",
    ".sp-keys{position:relative;height:88vh;margin:12vh 0}.sp-keys .duo{position:absolute}.sp-keys .k1{left:0;top:0;width:48%;height:88%}.sp-keys .k2{right:0;top:14%;width:44%;height:86%}",
    ".sp-keys .sp-note{right:8%;top:2%;color:#fff}",
    ".sp-parlour{height:82vh;margin:10vh -6vw -8vh}",
    // titre bonus et mur d'étiquettes
    ".sp-c{background:" + WALL + ";color:" + BK + "}",
    ".sp-c .sp-hand{color:" + BK + "}",
    ".sp-c .big{margin:0 -1vw 6vh;font:900 clamp(110px,22vw,360px)/.8 " + BIG + ";color:" + BK + ";text-transform:uppercase}",
    ".sp-c .big small{display:block;font:500 18px/1.4 " + GRO + ";text-transform:none;margin:22px 0 0 1vw}",
    ".sp-juke{display:grid;grid-template-columns:1fr 1.25fr;gap:18px;margin:10vh 0}.sp-juke img{width:100%;aspect-ratio:3/4;object-fit:cover;display:block}.sp-juke img+img{aspect-ratio:4/4;margin-top:16vh}",
    ".sp-end{padding-top:10vh}",
    ".sp-end .ask{font:900 clamp(80px,13vw,220px)/.82 " + BIG + ";text-transform:uppercase;margin:0 0 8vh}",
    ".sp-end .ask span{color:" + BL + "}.sp-end .ask i{font-style:normal;color:" + RED + "}",
    ".sp-wall{display:grid;grid-template-columns:repeat(5,1fr);gap:2.4vw;margin:0 -2vw}",
    ".sp-wall div{aspect-ratio:1;border-radius:50%;overflow:hidden;background:#111;box-shadow:0 0 0 1.2vw #161616,0 18px 34px rgba(0,0,0,.35);animation:spspin var(--t) linear infinite}",
    ".sp-wall img{width:100%;height:100%;object-fit:cover;transform:scale(1.12);display:block}",
    ".sp-end .sp-hand{margin:9vh 0 0;font-size:24px}",
    ".sp-src{max-width:760px;margin:10vh 0 0;font:400 16px/1.6 'EB Garamond',serif;color:#555}",
    "@media(max-width:760px){.sp-w{font-size:18px}.sp-sec{padding:10vh 5vw 6vh}.sp-split{grid-template-columns:1fr}.sp-pile{position:relative;top:0;height:90vw;margin:6vh 0}.sp-mast{height:100vh}.sp-mast .big{font-size:27vw}.sp-okeh{width:44vw;bottom:-14vw}.sp-skulls{height:120vw}.sp-keys{height:110vw}.sp-band,.sp-parlour{height:60vh}.sp-wall{grid-template-columns:repeat(3,1fr);gap:5vw}.sp-wall div:nth-child(n+16){display:none}.sp-juke{grid-template-columns:1fr 1fr}.sp-hero{min-height:115vh}.sp-mastb .duo{width:100%;opacity:.9}}"
  ].join("\n");
  document.head.appendChild(css);

  function p(t) { return "<p>" + t + "</p>"; }
  function duo(src, cls, st) { return '<div class="duo ' + (cls || "") + '"' + (st ? ' style="' + st + '"' : '') + '><img src="' + src + '" alt="" loading="lazy"></div>'; }
  function play(id, n) { return '<div class="sp-play"><span class="sp-hand">' + n + '</span><iframe src="https://open.spotify.com/embed/track/' + id + '?utm_source=generator&theme=0" width="100%" height="80" frameborder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe></div>'; }
  var H = "";
  H += '<div class="sp-stage"><div class="vig"></div><div class="grain"></div></div>';
  H += '<section class="sp-sec sp-hero" id="sp0"><h1>i put a spell on you</h1><div class="sp-hand">one song, three spells</div><div class="room">the music room</div></section>';
  H += '<section class="sp-sec" id="sp1"><div class="sp-col" style="margin:0 auto">' +
    p("Gather round, coven.") +
    p("Most of you probably know this song from Hocus Pocus, Winifred on stage and the whole town dancing. It didn’t start with witches though.") +
    p("It was first recorded in 1956 by a man who wanted to be an opera singer. Nine years later Nina Simone sang it, and in 1993 three witches in Salem did. It’s the same song every time, but not the same person holding the spell.") +
    '</div></section>';
  H += '<section class="sp-sec sp-a" id="sp2">' +
    '<div class="sp-mast">' + duo(IMG.crowd) + '<div class="big">SCREAMIN’</div><div class="big2">JAY HAWKINS</div>' +
    '<div class="meta"><b>side A</b>the man in the coffin<br>New York, September 12, 1956<br>Okeh 4-7072</div>' +
    '<img class="sp-okeh" src="' + IMG.okeh + '" alt="the 1956 Okeh 45 of I Put a Spell on You"></div>' +
    '<div class="sp-split"><div class="sp-col">' +
    play("3sLhMSePzxSrmxluIqeoAZ", "put it on while you read") +
    p("Jalacy Hawkins was born in Cleveland in 1929. He studied classical piano as a kid, and what he really wanted was to be an opera singer. His idol was Paul Robeson. Keep that in mind, because nothing about what happens next sounds like opera.") +
    p("He wrote I Put a Spell on You about a girl who’d decided to put him down. He’d already recorded it once, in late 1955, as a slow blues ballad for a small label called Grand. That version sat on a shelf for decades.") +
    p("Then on September 12, 1956, he went into a studio in New York for Okeh, a label that belonged to Columbia. The producer, Arnold Maxin, didn’t want a ballad. So he brought food and drink for the whole band, and by the time the tape was rolling everyone was wasted. Hawkins said later that he didn’t even remember making the record. What came out was two and a half minutes of screaming, moaning and grunting over a slow, heavy beat. He barely recognised his own song when he heard it.") +
    p("Radio did not love it. A lot of stations banned it outright because of the noises at the end, which people found way too sexual (and some called “cannibalistic”, which tells you a lot about how they saw a Black man screaming on a record in 1956). Okeh put out a cut version without the grunts. The bans mostly stayed anyway. The NAACP was worried too, about what his act would say about Black Americans.") +
    p("And then it sold. It never made the Billboard charts, but it reportedly went over a million copies.") +
    p("The label had stuck a name on him: Screamin’ Jay Hawkins. He hated it. In a 1973 interview he said that if it had been up to him, he wouldn’t be Screamin’ Jay at all.") +
    '</div><div class="sp-pile">' + duo(IMG.club, "p1") + duo(IMG.hand, "p2") + '<span class="sp-note">everyone was wasted, apparently</span></div></div>' +
    '</section>';
  H += '<section class="sp-sec sp-a" id="sp3"><div class="sp-col">' +
    '<h3>the coffin</h3>' +
    p("The DJ Alan Freed, the man who basically sold rock and roll to white teenagers, heard the record and had an idea. He offered Hawkins money to make his entrance coming out of a coffin. The usual figure is $300, some people say it was more.") +
    p("Hawkins said no at first. His answer is my favourite line in this whole story.") +
    '</div><div class="sp-quote">No black dude gets in a <em>coffin</em> alive</div><div class="who">Screamin’ Jay Hawkins, turning down Alan Freed</div><div class="sp-col" style="margin-left:auto">' +
    p("He did it anyway. Smoke, a long cape, the lid opening, and him rising out of it singing. Over the years the act got bigger. Rubber snakes, fireworks, a bone through the nose, and a skull on a stick that smoked cigarettes. The skull had a name, Henry.") +
    '</div><div class="sp-skulls">' + duo(IMG.skull1, "s1 lift") + duo(IMG.skull2, "s2") + duo(IMG.skull3, "s3 lift") + '<div class="henry">HENRY</div></div><div class="sp-col">' +
    p("It was one of the very first shock rock acts. Alice Cooper, Arthur Brown and pretty much every goth who ever wore a cape on stage owe him something. But it also trapped him. He told the writer Nick Tosches he’d been forced to live the life of a monster, with mothers picketing outside his shows so their daughters wouldn’t see him. The opera singer became a horror prop, and the voodoo was a costume someone else had picked out for him.") +
    p("honestly, it makes me a bit sad. The guy wanted to sing like Paul Robeson and spent forty years getting out of a box.") +
    '</div>' + duo(IMG.band, "sp-band") + '</section>';
  H += '<section class="sp-sec sp-inter" id="spx"><div class="sp-hand n1">side A, two minutes twenty-five</div><div class="sp-hand n2">now flip it</div></section>';
  var TR = ["A1|I Put a Spell on You|on", "A2|Tomorrow Is My Turn", "A3|Ne me quitte pas", "A4|Marriage Is for Old Folks", "A5|July Tree", "A6|Gimme Some", "B1|Feeling Good", "B2|One September Day", "B3|Blues on Purpose", "B4|Beautiful Land", "B5|You’ve Got to Learn", "B6|Take Care of Business"];
  H += '<section class="sp-sec sp-b" id="sp4">' +
    '<div class="sp-mastb">' + duo(IMG.keys1) + '<div class="meta"><b>side B</b>the woman at the piano<br>New York, January 1965<br>Philips, June 1965</div><div class="big">Nina</div></div>' +
    '<div class="sp-split"><div class="sp-col">' +
    play("0sjxRg1VlYfx4YG7uxurrq", "now hers") +
    p("Nina Simone first heard the song when Hawkins released it. Almost ten years later she recorded it for her album on Philips, which came out in June 1965 with the song as the title track. In the liner notes she called it “the kind of a song that no one can ignore”.") +
    p("Her version is the opposite of his. No screaming, no grunts, no Henry. Strings, horns, her voice low and steady, and that piano. Hawkins sounds like he’s cursing someone. Simone sounds like she’s already won. It’s not a threat anymore, it’s a declaration. The spell is hers and she knows exactly what she’s doing with it.") +
    '</div><div style="padding-top:12vh"><img class="sp-sleeve" src="' + IMG.philips + '" alt="a Nina Simone 45 in its Philips sleeve" loading="lazy"></div></div>' +
    '<div class="sp-tracks"><span class="sp-hand">the album, side A then side B</span>' + TR.map(function (t) { var x = t.split("|"); return '<span' + (x[2] ? ' class="on"' : '') + '><sup>' + x[0] + '</sup>' + x[1] + '</span>'; }).join(" ") + '</div>' +
    '<div class="sp-col" style="margin-left:auto">' +
    p("It reached number 23 on the R&B chart in the US and charted in the UK too, and it became one of her biggest singles. Years later, when she wrote her autobiography, she called it I Put a Spell on You. Out of everything she sang, that’s the title she picked for her own life.") +
    p("That’s the part I love. A song about controlling someone, sung by a woman who spent her whole career being told what kind of singer she was supposed to be, and refusing.") +
    '</div><div class="sp-keys">' + duo(IMG.keys2, "k1") + duo(IMG.parlour, "k2") + '</div></section>';
  H += '<section class="sp-sec sp-c" id="sp5">' +
    '<div class="big">bonus<small>1993, the witch on stage</small></div>' +
    '<div class="sp-split"><div class="sp-col">' +
    p("And then the witches finally got it.") +
    p("In Hocus Pocus, Winifred Sanderson gets on stage at the town Halloween party in Salem and sings it to a room full of grown-ups, who can’t stop dancing. It’s the one moment in the film where the spell isn’t a metaphor at all. She’s literally bewitching them with a song.") +
    p("Fun fact, that scene almost didn’t exist. David Kirschner, whose story the film is based on, hated the idea of stopping an adventure film for a musical number. Now it’s the scene everyone remembers, and drag queens all over the world have been doing it every Halloween since.") +
    p("So in one song you get a man playing a sorcerer because a DJ paid him to, a woman taking the spell back for herself, and a witch who just goes ahead and casts it.") +
    p("The song got covered by everyone in between (Creedence played it at Woodstock, Annie Lennox did a gorgeous version in 2014), but those are the three spells that count for me.") +
    '</div><div class="sp-juke" style="margin-top:0"><img src="' + IMG.juke1 + '" alt="" loading="lazy"><img src="' + IMG.juke2 + '" alt="" loading="lazy"></div></div></section>';
  var W = [IMG.okeh].concat(LAB); W.splice(13, 0, IMG.okeh); W = W.slice(1);
  H += '<section class="sp-sec sp-c sp-end" id="sp6"><div class="ask">the <i>scream</i><br>or the <span>piano?</span></div>' +
    '<div class="sp-wall">' + W.slice(0, 25).map(function (u, i) { return '<div style="--t:' + (5 + (i * 7) % 9) + 's;animation-direction:' + (i % 3 ? 'normal' : 'reverse') + '"><img src="' + u + '" alt="" loading="lazy"></div>'; }).join("") + '</div>' +
    '<div class="sp-hand">which side are you, coven</div>' +
    '<div class="sp-src">sources · Discography of American Historical Recordings (UCSB), Columbia matrix CO56603 · Nick Tosches, interview with Screamin’ Jay Hawkins (High Times) · Encyclopedia.com, Contemporary Musicians · Encyclopedia of Cleveland History (Case Western Reserve) · ninasimone.com, liner notes of I Put a Spell on You · AllMusic & Pitchfork on the 1965 album · Bustle, Hocus Pocus oral history · Rolling Stone, Hocus Pocus and the drag community · Salon & KCRW on Screamin’ Jay Hawkins</div></section>';

  var w = document.createElement("div"); w.className = "sp-w"; w.innerHTML = H;
  var et = b.querySelector(".etiquettes"); if (et) b.insertBefore(w, et); else b.appendChild(w);

  window.SP_SECS = ["#sp0", "#sp1", "#sp2", "#sp3", "#spx", "#sp4", "#sp5", "#sp6"].map(function (q) { return w.querySelector(q); });
  window.SP_STAGE = w.querySelector(".sp-stage");
  window.SP_BASE = BASE;
  var m = document.createElement("script"); m.type = "module"; m.src = BASE + "site/spell-3d.js"; document.body.appendChild(m);
})();
