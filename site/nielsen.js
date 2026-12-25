/* the man who drew the sabbath : Kay Nielsen.
   Toute la page est une seule nuit, du soir à l'aube. Une horloge avance avec la lecture,
   le fond passe du bleu d'East of the Sun au vert noir de la forêt, au noir du mont Chauve, puis à l'aube.
   Seules ses planches de 1914 (rééd. 1922) et 1925 sont montrées. Aucune image Disney. */
(function () {
  var me = document.currentScript && document.currentScript.src || "";
  var b = document.querySelector("article.billet");
  if (!b || b.querySelector(".kn-w")) return;
  var BASE = me.replace(/site\/nielsen\.js.*$/, "");
  var IMG = BASE + "images/nielsen/";
  ["h2", ".corps", ":scope > .une"].forEach(function (s) { var e = b.querySelector(s); if (e) e.style.display = "none"; });
  for (var an = b; an && an !== document.body; an = an.parentElement) { var ov = getComputedStyle(an); if (/(hidden|auto|scroll)/.test(ov.overflowX + ov.overflowY)) { an.style.overflow = "visible"; an.style.overflowX = "clip"; } }

  var F = "https://cdn.jsdelivr.net/npm/@fontsource/";
  [["EB Garamond", "eb-garamond/files/eb-garamond-latin-400-normal.woff2", "400"], ["EB Garamond", "eb-garamond/files/eb-garamond-latin-500-normal.woff2", "500"], ["Princess Sofia", "princess-sofia/files/princess-sofia-latin-400-normal.woff2", "400"], ["Homemade Apple", "homemade-apple/files/homemade-apple-latin-400-normal.woff2", "400"], ["Instrument Serif", "instrument-serif/files/instrument-serif-latin-400-normal.woff2", "400"]].forEach(function (f) { try { var ff = new FontFace(f[0], "url(" + F + f[1] + ")", { weight: f[2] }); ff.load().then(function (x) { document.fonts.add(x); }); } catch (e) { } });

  var IV = "#EDE3CF", PK = "#F2A0B8", GOLD = "#C9A45C", INK = "#22171a";
  // couleurs de la nuit, prises dans les planches
  var NIGHT = [
    [0.00, [14, 24, 56]],    // bleu d'East of the Sun
    [0.30, [10, 17, 40]],
    [0.40, [12, 20, 15]],    // forêt
    [0.55, [12, 18, 14]],
    [0.60, [17, 21, 33]],    // mont Chauve, nuit de lune
    [0.83, [17, 21, 33]],
    [0.88, [245, 226, 226]], // aube
    [1.00, [247, 234, 232]]
  ];
  var H = "font-family:'Homemade Apple',cursive";
  var css = document.createElement("style");
  css.textContent = [
    "article.billet > .une{display:none!important}",
    ".kn-w{position:relative;width:100vw;margin-left:calc(50% - 50vw);color:" + IV + ";font:400 20px/1.65 'EB Garamond',serif;box-sizing:border-box;overflow-x:clip;background:rgb(14,24,56);transition:color .8s}",
    ".kn-w *{box-sizing:border-box}.kn-w p{margin:0 0 1em}",
    ".kn-w.dawn{color:" + INK + "}",
    ".kn-sky{position:fixed;inset:0;z-index:0;pointer-events:none;background:rgb(14,24,56)}",
    ".kn-stage{position:fixed;inset:0;z-index:1;pointer-events:none;opacity:0;transition:opacity .6s}",
    ".kn-stage canvas{position:absolute;inset:0;width:100%!important;height:100%!important;display:block}",
    ".kn-stage.on{opacity:1}",
    ".kn-grain{position:fixed;inset:-50%;z-index:2;pointer-events:none;opacity:.10;mix-blend-mode:overlay;background-image:url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\");animation:kng 1.2s steps(5) infinite}",
    "@keyframes kng{0%{transform:translate(0,0)}25%{transform:translate(-3%,2%)}50%{transform:translate(2%,-3%)}75%{transform:translate(-2%,1%)}}",
    ".kn-w section{position:relative;z-index:3}",
    ".kn-hand{" + H + ";color:" + PK + ";font-size:21px;line-height:1.45}",
    ".kn-w.dawn .kn-hand{color:#b4475f}",
    // l'horloge de la nuit
    ".kn-clock{position:fixed;right:3vw;bottom:3.4vh;text-align:right;text-shadow:0 2px 18px rgba(0,0,0,.6);z-index:6;pointer-events:none;opacity:0;transition:opacity .5s,color .8s;color:" + IV + "}",
    ".kn-clock.on{opacity:1}",
    ".kn-clock .t{font:400 clamp(44px,5.2vw,76px)/.9 'Instrument Serif',serif;letter-spacing:-.01em}",
    ".kn-clock .t small{font:400 .38em 'EB Garamond',serif;margin-left:.25em;letter-spacing:0}",
    ".kn-clock .l{" + H + ";font-size:17px;color:" + PK + ";margin-top:8px;transform:rotate(-3deg);transform-origin:right;min-height:1.4em;transition:opacity .4s}",
    ".kn-w.dawn~.kn-clock,.kn-clock.dawn{color:" + INK + "}.kn-clock.dawn .l{color:#b4475f}",
    // ouverture
    ".kn-hero{min-height:330vh;padding:0}",
    ".kn-title{position:sticky;top:0;height:100vh;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;text-align:center;padding:0 5vw 11vh}",
    ".kn-title h1{margin:0;font:400 clamp(60px,10.5vw,168px)/.88 'Princess Sofia',cursive;color:" + PK + ";text-shadow:0 0 40px rgba(242,160,184,.3),0 6px 34px rgba(0,0,0,.95)}",
    ".kn-title .sub{margin-top:20px;font:400 clamp(18px,1.7vw,23px)/1.4 'EB Garamond',serif;color:" + IV + ";text-shadow:0 2px 18px rgba(0,0,0,.95);max-width:640px}",
    ".kn-title .kn-hand{margin-top:14px;color:" + IV + ";font-size:clamp(16px,1.6vw,21px);text-shadow:0 2px 14px rgba(0,0,0,.95)}",
    ".kn-title .room{margin-top:16px;font-size:17px;color:#9aa3c4}",
    ".kn-title .down{margin-top:26px;font-size:15px;color:#9aa3c4;letter-spacing:.04em}",
    // texte
    ".kn-sec{padding:16vh 7vw 10vh}",
    ".kn-col{max-width:620px}",
    ".kn-col.r{margin-left:auto}",
    ".kn-w .kn-h{margin:0 0 .5em!important;font:400 clamp(52px,6.6vw,104px)/.95 'Princess Sofia',cursive!important;color:" + PK + "!important;text-transform:none!important;letter-spacing:0!important}",
    ".kn-w.dawn .kn-h{color:#b4475f!important}",
    ".kn-gather{font:400 clamp(30px,3.2vw,44px)/1.2 'EB Garamond',serif;margin:0 0 .6em!important}",
    ".kn-lettrine{float:left;font:400 5.4em/.74 'Princess Sofia',cursive;color:" + GOLD + ";margin:.08em .12em 0 -.04em}",
    ".kn-w figure{margin:0;position:relative}",
    ".kn-w figure img{display:block;width:100%;height:auto;box-shadow:0 30px 60px -20px rgba(0,0,0,.7)}",
    ".kn-cap{margin-top:12px;font:400 16px/1.4 'EB Garamond',serif;color:#9aa3c4}",
    ".kn-w.dawn .kn-cap{color:#7a6560}",
    ".kn-orn{display:block;width:min(560px,80vw);margin:9vh auto;opacity:.85}",
    // backstage
    ".kn-back{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.92fr);gap:6vw;align-items:start}",
    ".kn-back .plate{position:sticky;top:8vh}",
    ".kn-back svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}",
    ".kn-back svg path{fill:none;stroke:" + PK + ";stroke-width:4;stroke-linecap:round;stroke-linejoin:round}",
    ".kn-back svg text{" + H + ";fill:" + PK + ";font-size:34px}",
    ".kn-years{display:flex;gap:5vw;margin:2.2em 0 1.6em;flex-wrap:wrap}",
    ".kn-years div{font:400 clamp(64px,7vw,108px)/.9 'Instrument Serif',serif;color:" + IV + "}",
    ".kn-years span{display:block;" + H + ";font-size:19px;color:" + PK + ";margin-top:10px;transform:rotate(-3deg);transform-origin:left}",
    // la frise horizontale des planches de 1914
    ".kn-strip{position:relative;height:420vh}",
    ".kn-strip .pin{position:sticky;top:0;height:100vh;overflow:hidden;display:flex;align-items:center}",
    ".kn-strip .row{display:flex;gap:5vw;align-items:center;padding:0 12vw 0 38vw;will-change:transform}",
    ".kn-strip .row figure{flex:0 0 auto;height:74vh}",
    ".kn-strip .row figure:nth-child(even){height:62vh;margin-top:10vh}",
    ".kn-strip .row img{height:100%;width:auto}",
    ".kn-strip .lead{position:absolute;left:7vw;top:50%;transform:translateY(-50%);width:26vw;z-index:2}",
    ".kn-strip .lead .n{font:400 clamp(120px,15vw,240px)/.8 'Instrument Serif',serif;color:" + GOLD + "}",
    ".kn-strip .lead .kn-hand{display:block;margin-top:14px;transform:rotate(-3deg);transform-origin:left}",
    ".kn-nose{position:relative;display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1fr);gap:6vw;align-items:center}",
    ".kn-nose .meas{position:absolute;left:4%;right:8%;top:-6%;pointer-events:none}",
    ".kn-inf{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5vw;margin-top:16vh;align-items:start}",
    ".kn-inf .pair{position:relative;padding-bottom:12vh}.kn-inf .p1{margin-top:14vh}.kn-inf .p2{margin-top:5vh}",
    ".kn-inf .src img{filter:saturate(.9)}",
    ".kn-inf .det{position:absolute;right:-8%;bottom:0;width:58%;height:auto;box-shadow:0 30px 60px -18px rgba(0,0,0,.85);transform:rotate(3deg)}",
    ".kn-inf .p1 .det{transform:rotate(-2deg)}",
    ".kn-inf .kn-hand{position:absolute;left:0;bottom:-4vh;width:46%;font-size:18px;transform:rotate(-3deg)}.kn-inf .kn-hand span{color:" + IV + "}",
    ".kn-sea img{filter:url(#kn-ripple)}",
    ".kn-spot{max-width:460px;margin:5vh auto 0;position:relative;z-index:3}.kn-spot .kn-hand{display:block;margin:0 0 8px 6px;font-size:18px;transform:rotate(-2deg)}.kn-spot iframe{display:block;border-radius:12px;border:0;width:100%}",
    ".kn-strip .pin{perspective:1400px}.kn-strip .row figure{transform-style:preserve-3d;transition:none}",
    ".kn-war{padding:24vh 7vw;text-align:center}.kn-war p{max-width:640px;margin:0 auto 1em;font-size:22px}",
    // forêt de 1925
    ".kn-forest{position:relative;height:120vh;overflow:hidden;margin:0}",
    ".kn-forest i{position:absolute;top:-15%;height:130%;background-size:auto 100%;background-repeat:no-repeat;will-change:transform}",
    ".kn-forest .h{position:absolute;left:7vw;bottom:8vh;z-index:2;text-shadow:0 4px 30px rgba(0,0,0,.95)}",
    ".kn-grid25{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:3vw;align-items:start;margin-top:8vh}",
    ".kn-grid25 .a{grid-column:1/7}.kn-grid25 .c{grid-column:2/6;margin-top:6vh}.kn-grid25 .d{grid-column:7/12;margin-top:20vh}",
    ".kn-grid25 .txt{grid-column:7/13;align-self:center}",
    // mont Chauve
    ".kn-bald{position:relative;min-height:430vh;padding:0}",
    ".kn-bald .h{padding:18vh 6vw 0;text-align:center;position:relative;z-index:2}",
    ".kn-w .kn-bald .h .kn-h{font-size:clamp(64px,9vw,150px)!important}",
    ".kn-bald .txt{position:relative;max-width:560px;margin:0 7vw 0 auto;padding:40vh 6vw 30vh;text-shadow:0 2px 16px #000,0 0 30px #000;font-size:22px}",
    ".kn-bald .txt p{margin:0 0 55vh}",
    ".kn-bells{min-height:90vh;display:flex;align-items:center;justify-content:center;text-align:center;padding:0 7vw}",
    ".kn-bells p{font:400 clamp(30px,3.6vw,54px)/1.25 'EB Garamond',serif;max-width:900px;margin:0}",
    // aube
    ".kn-dawn{padding:12vh 7vw 14vh}",
    ".kn-mer{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.75fr);gap:6vw;align-items:center;margin:4vh 0 12vh}",
    ".kn-end{max-width:760px;margin:16vh auto 0;text-align:center}",
    ".kn-end .q{font:400 clamp(38px,4.6vw,72px)/1.1 'Princess Sofia',cursive;color:#b4475f;margin:.4em 0 .8em}",
    ".kn-src{max-width:760px;margin:12vh auto 0;font-size:16px;line-height:1.55;color:#7a6560}",
    "@media (max-width:760px){.kn-inf{grid-template-columns:1fr}.kn-inf .pair{margin:0 0 10vh!important}.kn-back,.kn-nose,.kn-mer{grid-template-columns:1fr}.kn-back .plate{position:relative;top:0}.kn-grid25{display:block}.kn-grid25>*{margin:0 0 6vh!important}.kn-strip .lead{width:60vw;top:14vh;transform:none}.kn-strip .row{padding-left:70vw}.kn-strip .row figure{height:56vh}.kn-strip .row figure:nth-child(even){height:48vh}.kn-clock .l{display:none}.kn-clock{right:4vw;bottom:2vh}.kn-clock .t{font-size:34px}.kn-strip .lead{top:7vh}}"
  ].join("\n");
  document.head.appendChild(css);

  function fig(src, cap, cls) { return "<figure" + (cls ? " class='" + cls + "'" : "") + "><img loading='lazy' src='" + IMG + src + ".jpg' alt=''>" + (cap ? "<figcaption class='kn-cap'>" + cap + "</figcaption>" : "") + "</figure>"; }

  var w = document.createElement("div"); w.className = "kn-w";
  var STRIP = ["bear", "wind", "princesses", "flight", "pinkwind", "ride", "lindworm", "six", "trolls", "moonlady"];
  w.innerHTML =
    "<svg width='0' height='0' style='position:absolute'><filter id='kn-ripple'><feTurbulence type='fractalNoise' baseFrequency='0.006 0.035' numOctaves='2' seed='3'><animate attributeName='baseFrequency' dur='9s' values='0.006 0.035;0.008 0.03;0.006 0.035' repeatCount='indefinite'/></feTurbulence><feDisplacementMap in='SourceGraphic' scale='9'/></filter></svg><div class='kn-sky'></div><div class='kn-stage'></div><div class='kn-grain'></div>" +

    "<section class='kn-hero'><div class='kn-title'>" +
    "<h1>the man who drew the sabbath</h1>" +
    "<p class='sub'>Kay Nielsen, the troll princess, the witch's oven and Bald Mountain</p>" +
    "<p class='kn-hand'>one night, from dusk to dawn</p>" +
    "<p class='room'>IX · the gallery</p>" +
    "</div></section>" +

    "<section class='kn-sec'><div class='kn-col'>" +
    "<p class='kn-gather'>Gather round, coven.</p>" +
    "<p><span class='kn-lettrine'>I</span>f you've ever stopped on a Pinterest pin of a girl riding a white bear across a snowy night, all thin lines and huge black skies, you've met Kay Nielsen without knowing his name. Same if Fantasia gave you nightmares as a kid. Same guy. And honestly his life is as much of a fairy tale as his drawings, just not the happy kind.</p>" +
    "</div></section>" +

    "<section class='kn-sec'><div class='kn-back'><div>" +
    "<h2 class='kn-h'>a boy raised backstage</h2>" +
    "<p>Kay Rasmus Nielsen was born in Copenhagen on 12 March 1886. Both his parents were actors, and he later said he grew up in a \u201ctense atmosphere of art\u201d. You can see it in everything he made: his pages always look like a stage, with a backdrop, a spotlight and someone making an entrance.</p>" +
    "<div class='kn-years'><div>1904<span>Paris</span></div><div>1911<span>London</span></div></div>" +
    "<p>From 1904 to 1911 he studied painting in Paris, at the Acad\u00e9mie Julian and the Acad\u00e9mie Colarossi. Then he moved to London, which at the time was the capital of the gift book: big luxurious fairy-tale books, printed with colour plates and given as presents.</p>" +
    "</div><div class='plate'><figure class='ann'>" +
    "<img src='" + IMG + "chandelier.jpg' alt=''>" +
    "<svg viewBox='0 0 1095 1500' preserveAspectRatio='none'>" +
    "<path class='d' d='M760 40 C640 30 590 120 640 190 C690 250 860 240 900 170 C935 105 870 40 760 40 Z'/>" +
    "<path class='d' d='M560 120 C470 125 410 150 360 200'/><text x='150' y='120'>the spotlight</text>" +
    "<text x='470' y='900'>the backdrop</text><path class='d' d='M600 930 C640 990 700 1010 760 1000'/>" +
    "<text x='760' y='1080'>the entrance</text><path class='d' d='M930 1110 C960 1150 950 1190 900 1230'/><path class='d' d='M900 1230 L912 1192 M900 1230 L938 1222'/>" +
    "</svg></figure><p class='kn-cap'>East of the Sun and West of the Moon, 1914</p></div></div></section>" +

    "<section class='kn-sec' style='padding-bottom:4vh'><div class='kn-col'>" +
    "<h2 class='kn-h'>the troll princess and her nose</h2>" +
    "<p>His first book came out in 1913, In Powder and Crinoline. The second, in 1914, is the one everyone still talks about: East of the Sun and West of the Moon, Norwegian tales collected by Asbj\u00f8rnsen and Moe, published by Hodder &amp; Stoughton with 25 colour plates.</p>" +
    "</div></section>" +

    "<section class='kn-strip'><div class='pin'><div class='lead'><div class='n'>25</div><span class='kn-hand'>colour plates in 1914. here are ten of them</span></div><div class='row'>" +
    STRIP.map(function (s) { return fig(s); }).join("") +
    "</div></div></section>" +

    "<section class='kn-sec'><div class='kn-nose'><div>" + fig("cave", "his trolls: thick, slow and all nose") + "</div><div>" +
    "<p>In the title story, a girl has to travel to a castle \u201ceast of the sun and west of the moon\u201d to save a prince who's been turned into a white bear. If she fails, he has to marry a troll princess, and in the tale that princess has a nose three ells long. Yes, the long nose again (if you read our article on the hat, the nose and the wart, you know why that detail matters).</p>" +
    "<p class='kn-hand' style='margin:-.2em 0 1.2em;transform:rotate(-2deg)'>three ells \u2248 1.9 metres of nose</p>" +
    "<p>What I love is how Nielsen draws them. The heroine is a tiny thin silhouette, almost Japanese, lost in an enormous landscape. The trolls are thick, slow, heavy-footed, with huge noses. Critics have pointed out his influences, from Aubrey Beardsley to Japanese woodcuts and the Ballets Russes, and you can feel all of it at once.</p>" +
    "</div></div>" +
    "<div class='kn-inf'>" +
    [["infl_beardsley", "Aubrey Beardsley, The Climax, 1893", "det_line", "", "the black, the white, the long thin line"],
     ["infl_hiroshige", "Hiroshige, Night Snow at Kambara, 1833", "det_snow", "", "the snow, the night, tiny people"],
     ["infl_bakst", "L\u00e9on Bakst, a costume for The Firebird, 1913", "det_costume", "", "the costumes, all pattern"]].map(function (x, i) {
      return "<div class='pair p" + i + "'><figure class='src'><img loading='lazy' src='" + IMG + x[0] + ".jpg' alt=''><figcaption class='kn-cap'>" + x[1] + "</figcaption></figure>" +
        "<img class='det' loading='lazy' src='" + IMG + x[2] + ".jpg' alt=''>" +
        "<p class='kn-hand'>" + x[4] + "<br><span>\u2192 Nielsen, 1914</span></p></div>";
    }).join("") + "</div></section>" +

    "<section class='kn-war'><p>Then the First World War hit, the market for luxury books collapsed, and Nielsen went home to Copenhagen, where he designed sets and costumes for the theatre.</p></section>" +

    "<section class='kn-forest' data-f='1'>" +
    [0, 1, 2, 3, 4, 5, 6].map(function (k) { return "<i data-k='" + k + "'></i>"; }).join("") +
    "<h2 class='kn-h h'>the witch's house, 1925</h2></section>" +

    "<section class='kn-sec' style='padding-top:10vh'><div class='kn-grid25'>" +
    "<div class='a'>" + fig("hg_front", "Hansel and Gretel and Other Stories, 1925, frontispiece") + "</div>" +
    "<div class='txt'><p>He came back to fairy tales in the twenties, still with Hodder &amp; Stoughton: Hans Andersen in 1924, then Hansel and Gretel and Other Stories by the Brothers Grimm in 1925, with 12 colour plates and more than twenty black and white drawings.</p>" +
    "<p>His Hansel and Gretel is the opposite of the cosy gingerbread version. The forest is a wall of trunks, the colours are cold, and the witch's house looks more like a strange building than a cake. If you read our Hansel and Gretel article in the kitchen, you know the witch in the Grimms is way darker than the cute old lady we grew up with. Nielsen draws that version.</p></div>" +
    "<div class='c'>" + fig("hg_p223", "one of the black and white drawings") + "</div>" +
    "<div class='d'>" + fig("hg_p206", "a colour plate from the same book") + "</div>" +
    "</div><img class='kn-orn' src='" + IMG + "hg_ix_orn.png' alt=''></section>" +

    "<section class='kn-bald'><div class='h'><h2 class='kn-h'>Bald Mountain</h2>" +
    "<div class='kn-spot'><span class='kn-hand'>press play, then keep scrolling</span><iframe src='https://open.spotify.com/embed/album/08pImvr45Ow8FDnQfy3yu8?utm_source=generator&theme=0' height='152' allow='autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture' loading='lazy'></iframe></div>" +
    "</div><div class='txt'>" +
    "<p>In the thirties Nielsen moved to California and worked on sets for theatre and film. Then the story-artist Joe Grant recommended him to Walt Disney, and that's how he ended up designing the scariest part of Fantasia (1940): Night on Bald Mountain, followed by Ave Maria.</p>" +
    "<p>And here's the part that makes him one of us. The music is Mussorgsky's Night on Bald Mountain, a piece written about a witches' sabbath on St John's Night.</p>" +
    "<p>So when you watch that sequence, the huge dark creature on top of the mountain, the ghosts and spirits pouring out of the village graveyard and swirling up to him, you're watching a sabbath designed by Kay Nielsen.</p>" +
    "</div></section>" +

    "<section class='kn-bells'><p>Then the bells ring, dawn comes, and everything melts into the procession of Ave Maria. Same artist for the night and the morning.</p></section>" +

    "<section class='kn-dawn'>" +
    "<div class='kn-mer'><div><p>He also worked on ideas for an adaptation of Andersen's The Little Mermaid. His mermaid was thin, sad, mysterious, nothing like a cartoon. The project was shelved.</p></div><div>" + fig("wave", "the sea in East of the Sun, 1914", "kn-sea") + "</div></div>" +
    "<div class='kn-col'><h2 class='kn-h'>the end, no happily ever after</h2>" +
    "<p>Disney let him go in 1941. His style, opulent and decorative, wasn't what the studio wanted anymore. He went back to Denmark, found nothing, and came back to Los Angeles, where friends found him a few murals to paint in schools and churches. A heavy smoker, he had a cough that never left. He died on 21 June 1957, aged 71, with almost no money.</p>" +
    "<p>His funeral was held in front of one of his own murals, at the First Congregational Church of Los Angeles. His wife Ulla died a year later.</p>" +
    "<p>And then, a little plot twist. In the 1980s Disney artists went back to the archives and found his Little Mermaid sketches. They inspired the team so much that the 1989 film credits him for \u201cvisual development\u201d. Thirty-two years after his death.</p></div>" +
    "<div class='kn-col r' style='margin-top:12vh'><h2 class='kn-h'>why he belongs in the witching hour</h2>" +
    "<p>Because nobody drew the dark side of fairy tales like him. The cold forests, the troll princess, the witch's oven, a whole mountain turning into a sabbath. He was forgotten for decades and only came back because people kept passing his images around. A bit like witches, honestly.</p></div>" +
    "<img class='kn-orn' style='opacity:1;width:min(420px,70vw)' src='" + IMG + "hg_title_gold.png' alt=''><div class='kn-end' style='margin-top:6vh'><p>So tell me:</p><p class='q'>did Night on Bald Mountain scare you as a kid too, or was it just me?</p></div>" +
    "<p class='kn-src'>Sources: Society of Illustrators, Kay Nielsen biography; University of Illinois Rare Book &amp; Manuscript Library, East of the Sun and West of the Moon; State Library Victoria, \u201cIllustrated children's books: Kay Nielsen (1886\u20131957)\u201d; The Huntington, \u201cA Hollywood master remembered\u201d; D23 (Disney), \u201cNielsen, Kay\u201d; The Paris Review, \u201cKay Nielsen, Disney, and the sanitization of the modern fairy tale\u201d (2018); Altadena Heritage, \u201cKay Nielsen\u201d; The Metropolitan Museum of Art, Hansel &amp; Gretel and Other Stories (1925) record. Plates from the 1914 edition of East of the Sun and West of the Moon (1922 reprint) and from Hansel and Gretel and Other Stories (1925).</p>" +
    "</section>";
  b.appendChild(w);
  var clock = document.createElement("div"); clock.className = "kn-clock"; clock.innerHTML = "<div class='t'></div><div class='l'></div>"; document.body.appendChild(clock);

  // forêt : bandes verticales de la planche, chacune à sa vitesse
  var forest = w.querySelector(".kn-forest"), strips = forest.querySelectorAll("i");
  strips.forEach(function (s, k) {
    var n = strips.length, wv = 100 / n;
    s.style.left = (k * wv - .2) + "%"; s.style.width = (wv + .4) + "%";
    s.style.backgroundImage = "url(" + IMG + "forest.jpg)";
    s.style.backgroundSize = (n * 100) + "% auto";
    s.style.backgroundPosition = (k / (n - 1) * 100) + "% 50%";
    s.dataset.v = [0.10, 0.22, 0.05, 0.30, 0.14, 0.26, 0.08][k];
  });

  var sky = w.querySelector(".kn-sky"), stage = w.querySelector(".kn-stage");
  var strip = w.querySelector(".kn-strip"), row = strip.querySelector(".row"), lead = strip.querySelector(".lead"), figs = row.querySelectorAll("figure");
  var bald = w.querySelector(".kn-bald"), hero = w.querySelector(".kn-hero"), bells = w.querySelector(".kn-bells");
  var title = w.querySelector(".kn-title");

  function lerp(a, b, t) { return a + (b - a) * t; }
  function col(p) {
    for (var i = 1; i < NIGHT.length; i++) if (p <= NIGHT[i][0]) {
      var a = NIGHT[i - 1], c = NIGHT[i], t = (p - a[0]) / Math.max(1e-6, c[0] - a[0]);
      return [0, 1, 2].map(function (j) { return Math.round(lerp(a[1][j], c[1][j], t)); });
    }
    return NIGHT[NIGHT.length - 1][1];
  }
  function prog(el) { var r = el.getBoundingClientRect(), h = innerHeight; return Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - h))); }
  // 21 h 00 -> 6 h 10, minuit au mont Chauve, cloches à l'aube
  function fmt(min) {
    min = Math.round(min) % 1440; var h = Math.floor(min / 60), m = min % 60, am = h < 12;
    var hh = h % 12; if (hh === 0) hh = 12;
    return hh + ":" + (m < 10 ? "0" : "") + m + "<small>" + (am ? "am" : "pm") + "</small>";
  }
  var lastLab = "";
  window.KN = { stage: stage, base: BASE, hero: hero, bald: bald, p: 0, hp: 0, bp: 0 };

  function frame() {
    var wr = w.getBoundingClientRect(), h = innerHeight;
    var p = Math.min(1, Math.max(0, -wr.top / Math.max(1, wr.height - h)));
    // repères : début du mont Chauve et cloches, pour caler minuit et l'aube
    var br = bald.getBoundingClientRect(), be = bells.getBoundingClientRect();
    var tot = wr.height - h;
    var pBald = (br.top - wr.top) / tot, pBells = (be.top - wr.top - h * .3) / tot;
    var NN = NIGHT; NN[4][0] = Math.max(.45, pBald - .02); NN[2][0] = Math.min(NN[4][0] - .05, NN[2][0]); NN[5][0] = pBells; NN[6][0] = pBells + .05;
    var c = col(p), cs = "rgb(" + c.join(",") + ")";
    sky.style.background = cs; w.style.background = cs;
    var dawn = p > NN[5][0] + .02;
    w.classList.toggle("dawn", dawn); clock.classList.toggle("dawn", dawn);

    // heure : 21:00 au début, minuit au milieu du mont Chauve, 5:50 aux cloches, 6:30 à la fin
    var mMid = pBald + (bald.offsetHeight / tot) * .45, min;
    if (p < mMid) min = lerp(21 * 60, 24 * 60, p / mMid);
    else if (p < pBells) min = lerp(24 * 60, 24 * 60 + 5 * 60 + 50, (p - mMid) / Math.max(1e-4, pBells - mMid));
    else min = lerp(24 * 60 + 5 * 60 + 50, 24 * 60 + 6 * 60 + 30, (p - pBells) / Math.max(1e-4, 1 - pBells));
    clock.querySelector(".t").innerHTML = fmt(min);
    var lab = min >= 23 * 60 + 52 && min <= 24 * 60 + 15 ? "the witching hour" : (min >= 24 * 60 + 5 * 60 + 45 && min < 24 * 60 + 6 * 60 + 5 ? "the bells" : (min >= 24 * 60 + 6 * 60 + 5 ? "dawn" : ""));
    if (lab !== lastLab) { clock.querySelector(".l").textContent = lab; lastLab = lab; }
    clock.classList.toggle("on", wr.top < -h * .6 && wr.bottom > h);

    // ouverture 3D et mont Chauve 3D
    var hp = prog(hero), bp = prog(bald);
    var hr = hero.getBoundingClientRect();
    KN.hp = hp; KN.bp = bp; KN.p = p;
    KN.mode = hr.bottom > h * .2 ? "hero" : (br.top < h && br.bottom > 0 ? "bald" : "");
    stage.classList.toggle("on", !!KN.mode);
    title.style.opacity = hp < .08 ? 1 : Math.max(0, 1 - (hp - .08) * 5);

    // frise horizontale
    var sr0 = strip.getBoundingClientRect();
    var sp = prog(strip), max = row.scrollWidth - innerWidth;
    row.style.transform = "translateX(" + (-sp * max) + "px)";
    lead.style.opacity = Math.max(0, 1 - sp * 9);
    if (sr0.top < h && sr0.bottom > 0) figs.forEach(function (f) { var r = f.getBoundingClientRect(), c = (r.left + r.width / 2) / innerWidth - .5; f.style.transform = "perspective(1200px) rotateY(" + (-c * 38) + "deg) translateZ(" + (-Math.abs(c) * 160) + "px)"; });
    // forêt
    var fr = forest.getBoundingClientRect();
    if (fr.bottom > 0 && fr.top < h) {
      var fp = (h - fr.top) / (h + fr.height);
      strips.forEach(function (s) { s.style.transform = "translateY(" + ((fp - .5) * -s.dataset.v * 60) + "%)"; });
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  var m = document.createElement("script"); m.type = "module"; m.src = BASE + "site/nielsen-3d.js"; document.body.appendChild(m);
})();
