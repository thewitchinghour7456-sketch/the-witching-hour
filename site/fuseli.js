/* IX the gallery : The Nightmare, Henry Fuseli, 1781. On entre dans le tableau par zooms successifs, on apprend d'où vient le mot, puis la toile se retourne. */
(function () {
  var me = document.currentScript && document.currentScript.src || "";
  var ID = (me.match(/[?&]id=(\d+)/) || [])[1] || window.FUSELI_ID || "835931265746239488";
  var b = document.getElementById("p" + ID); if (!b || b.querySelector(".f-hero")) return;
  var BASE = me.replace(/site\/fuseli\.js.*$/, ""), IMG = BASE + "images/fuseli/";
  var c = b.querySelector(".corps"); if (c) c.style.display = "none";
  var h2 = b.querySelector("h2"); if (h2) h2.style.display = "none";
  var une = b.querySelector(":scope > .une"); if (une) une.style.display = "none";
  for (var an = b; an && an !== document.body; an = an.parentElement) { var ov = getComputedStyle(an); if (/(hidden|auto|scroll)/.test(ov.overflowX + ov.overflowY)) { an.style.overflow = "visible"; an.style.overflowX = "clip"; } }

  var F = "https://cdn.jsdelivr.net/npm/@fontsource/";
  [["Libre Caslon Text", "libre-caslon-text/files/libre-caslon-text-latin-400-normal.woff2", "400"], ["Cormorant Garamond", "cormorant-garamond/files/cormorant-garamond-latin-300-normal.woff2", "300"], ["Cormorant Garamond", "cormorant-garamond/files/cormorant-garamond-latin-500-normal.woff2", "500"], ["Homemade Apple", "homemade-apple/files/homemade-apple-latin-400-normal.woff2", "400"], ["IM Fell English", "im-fell-english/files/im-fell-english-latin-400-normal.woff2", "400"], ["IM Fell English SC", "im-fell-english-sc/files/im-fell-english-sc-latin-400-normal.woff2", "400"]].forEach(function (f) { try { new FontFace(f[0], "url(" + F + f[1] + ")", {weight: f[2]}).load().then(function (x) { document.fonts.add(x); }, function () {}); } catch (e) {} });

  var INK = "#0b0708", IV = "#EDE3CF", PK = "#F2A0B8", GR = "#8a7d76", RED = "#8e2a1e";
  var css = document.createElement("style");
  css.textContent = [
    "#p" + ID + " > .une{display:none!important}",
    ".f-w{position:relative;width:100vw;margin-left:calc(50% - 50vw);background:" + INK + ";color:" + IV + ";font-family:'Libre Caslon Text',serif;box-sizing:border-box}",
    ".f-w *{box-sizing:border-box}",
    ".f-w .hand{font-family:'Homemade Apple',cursive;color:" + PK + "}",
    ".f-w .sc{font:400 15px/1.4 'IM Fell English SC',serif;letter-spacing:.14em;color:" + GR + "}",
    ".f-w h1,.f-w h2,.f-w h3,.f-w blockquote,.f-morph .wd,.f-word .big,.f-tour .stop .k{font-family:'IM Fell English',serif!important;font-weight:400!important}",
    ".f-w .grain{position:absolute;inset:0;pointer-events:none;opacity:.22;mix-blend-mode:overlay;background-image:url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")}",
    ".f-w .rv{opacity:0;transform:translateY(24px);transition:opacity 1.4s ease,transform 1.4s cubic-bezier(.2,.7,.2,1)}",
    ".f-w.vu .rv{opacity:1;transform:none}",
    ".f-w p{margin:0}",
    // STAGE (the curtain rises on the painting)
    ".f-hero{height:240vh}",
    ".f-hero .st{position:sticky;top:0;height:100vh;overflow:hidden;background:" + INK + "}",
    ".f-hero .pic{position:absolute;inset:0;background:url(" + IMG + "nightmare.jpg) 62% 30%/cover;filter:brightness(calc(.35 + var(--o,0) * .45));transform:scale(calc(1.12 - var(--o,0) * .12))}",
    ".f-hero .shade{position:absolute;inset:0;background:linear-gradient(90deg,rgba(11,7,8,.92) 0,rgba(11,7,8,.5) 42%,transparent 70%),linear-gradient(0deg,rgba(11,7,8,.85),transparent 40%);opacity:var(--o,0)}",
    ".f-hero .cur{position:absolute;top:0;bottom:0;width:52%;background:url(" + IMG + "drape.jpg) center top/cover;box-shadow:0 0 80px 30px rgba(0,0,0,.65);will-change:transform;z-index:3}",
    ".f-hero .cur:after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,rgba(0,0,0,.55),transparent 18%,transparent 80%,rgba(0,0,0,.6))}",
    ".f-hero .cur.l{left:0;transform-origin:0 0}.f-hero .cur.r{right:0;transform-origin:100% 0}.f-hero .cur.r{background-image:url(" + IMG + "drape_r.jpg)}",
    ".f-hero .val{position:absolute;left:-2%;right:-2%;top:0;height:26vh;display:flex;z-index:5;-webkit-mask-image:linear-gradient(180deg,#000 72%,transparent);mask-image:linear-gradient(180deg,#000 72%,transparent);filter:drop-shadow(0 18px 24px rgba(0,0,0,.7))}",
    ".f-hero .val i{flex:1;background:url(" + IMG + "swag.jpg) center top/cover}.f-hero .val i:nth-child(2){transform:scaleX(-1)}",
    ".f-hero .bill{position:absolute;left:50%;top:56%;transform:translate(-50%,-50%);z-index:4;text-align:center;color:#e9c98b;text-shadow:0 2px 18px rgba(0,0,0,.8);width:min(90vw,760px);transition:opacity .6s}",
    ".f-hero .bill .a{font:400 16px/1.5 'IM Fell English SC',serif;letter-spacing:.18em}",
    ".f-hero .bill .b{font:400 min(4vw,34px)/1.2 'IM Fell English',serif;margin:10px 0}",
    ".f-hero .bill .c{font:400 min(13vw,150px)/.9 'IM Fell English',serif;letter-spacing:-.01em;margin:22px 0 14px;color:#f3dcae}",
    ".f-hero .bill .d{font:400 min(4.4vw,38px)/1.2 'IM Fell English',serif}",
    ".f-hero .bill .hand{display:block;margin-top:30px;font-size:17px;color:" + PK + ";text-shadow:0 2px 10px #000}",
    ".f-hero .fl{position:absolute;left:0;right:0;bottom:0;height:34vh;z-index:6;pointer-events:none;background:radial-gradient(ellipse 60% 100% at 50% 100%,rgba(255,170,90,.32),transparent 70%);mix-blend-mode:screen;animation:fflick 3.2s infinite alternate}",
    "@keyframes fflick{0%{opacity:.75}30%{opacity:.95}55%{opacity:.8}80%{opacity:1}100%{opacity:.85}}",
    ".f-hero .after{opacity:var(--o2,0);transition:none}",
    ".f-hero .hd{position:absolute;left:48px;right:48px;top:30px;display:flex;justify-content:space-between;z-index:7}",
    ".f-hero h1{position:absolute;left:44px;top:24vh;margin:0;font:400 min(17vh,170px)/.82 'IM Fell English',serif;letter-spacing:-.02em}",
    ".f-hero h1 span{display:block;padding-left:min(9vw,140px);color:" + PK + "}",
    ".f-hero .lede{position:absolute;left:48px;bottom:14vh;width:min(420px,40vw);font-size:17px;line-height:1.65}",
    ".f-hero .meta{position:absolute;left:48px;bottom:5vh;display:flex;gap:42px}",
    ".f-hero .n1{position:absolute;right:9vw;bottom:24vh;font-size:21px;transform:rotate(-5deg)}",
    // TOUR
    ".f-tour{height:calc(var(--n)*80vh + 100vh)}",
    ".f-tour .st{position:sticky;top:0;height:100vh;overflow:hidden;background:" + INK + "}",
    ".f-tour .cv{position:absolute;left:0;top:0;transform-origin:0 0;will-change:transform}",
    ".f-tour .cv img{display:block;width:2400px;height:1927px;max-width:none}",
    ".f-tour .cv .ly{position:absolute;display:block;max-width:none;will-change:transform,opacity}",
    ".f-tour .fl{position:absolute;left:0;right:0;bottom:0;height:30vh;pointer-events:none;background:radial-gradient(ellipse 70% 100% at 50% 100%,rgba(255,170,90,.18),transparent 70%);mix-blend-mode:screen;animation:fflick 3.2s infinite alternate}",
    ".f-tour .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 50%,transparent 40%,rgba(11,7,8,.8) 100%)}",
    ".f-tour .side{position:absolute;top:0;bottom:0;width:46vw;pointer-events:none;opacity:0;transition:opacity .9s}",
    ".f-tour .side.l{left:0;background:linear-gradient(90deg,rgba(11,7,8,.94),rgba(11,7,8,.6) 60%,transparent)}",
    ".f-tour .side.r{right:0;background:linear-gradient(270deg,rgba(11,7,8,.94),rgba(11,7,8,.6) 60%,transparent)}",
    ".f-tour .side.on{opacity:1}",
    ".f-tour .stop{position:absolute;top:50%;width:min(420px,36vw);transform:translateY(-44%);opacity:0;transition:opacity .9s,transform .9s;pointer-events:none}",
    ".f-tour .stop.on{opacity:1;transform:translateY(-50%)}",
    ".f-tour .stop.l{left:56px}.f-tour .stop.r{right:56px}",
    ".f-tour .stop .k{font:300 64px/1 'Cormorant Garamond',serif;color:" + PK + ";display:block;margin-bottom:4px}",
    ".f-tour .stop h3{margin:0 0 14px;font:300 40px/1 'Cormorant Garamond',serif;color:" + IV + "}",
    ".f-tour .stop p{font-size:18px;line-height:1.65}",
    ".f-tour .stop .hand{display:block;margin-top:18px;font-size:16px;transform:rotate(-3deg)}",
    ".f-tour .wh{position:absolute;left:48px;right:48px;top:30px;display:flex;justify-content:space-between;pointer-events:none}",
    ".f-tour .skip{position:absolute;right:48px;bottom:40px;font:300 18px 'Cormorant Garamond',serif;color:" + GR + ";cursor:pointer}",
    // WORD
    ".f-word{padding:18vh 48px 16vh;overflow:hidden}",
    ".f-word .big{font:300 min(30vh,300px)/.78 'Cormorant Garamond',serif;letter-spacing:-.03em;white-space:nowrap}",
    ".f-word .big span{color:" + PK + "}",
    ".f-word .row{display:grid;grid-template-columns:1fr 1.15fr;gap:7vw;margin-top:9vh;align-items:start}",
    ".f-word .row p{font-size:18px;line-height:1.75;max-width:520px;margin-bottom:18px}",
    ".f-word ol{list-style:none;margin:0;padding:0}",
    ".f-word li{display:grid;grid-template-columns:150px 1fr;align-items:baseline;padding:14px 0}",
    ".f-word li b{font:300 46px/1 'Cormorant Garamond',serif;font-weight:300;color:" + IV + "}",
    ".f-word li .sc{grid-column:1}",
    ".f-word li em{font-style:normal;font-size:16px;color:" + GR + "}",
    ".f-word .fr{margin-top:8vh;display:flex;gap:28px;align-items:baseline}",
    ".f-word .fr b{font:300 72px/1 'Cormorant Garamond',serif;font-weight:300;color:" + PK + "}",
    // BOND
    ".f-bond{padding:12vh 48px 14vh;overflow:hidden}",
    ".f-bond .g{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:5vw;align-items:center;max-width:1300px;margin:0 auto}",
    ".f-bond .det{height:min(70vh,640px);background:url(" + IMG + "nightmare.jpg) 96% 92%/420% auto no-repeat}",
    ".f-bond blockquote{margin:0;font:300 min(5.2vw,54px)/1.15 'Cormorant Garamond',serif;text-align:left}",
    ".f-bond blockquote span{color:" + PK + "}",
    ".f-bond .who{margin:34px 0 0;display:flex;justify-content:space-between;align-items:baseline;gap:30px}",
    ".f-bond .who .hand{font-size:17px;transform:rotate(-3deg)}",
    // SLEEP
    ".f-sleep{padding:14vh 48px 16vh;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:6vw;align-items:center;overflow:hidden}",
    ".f-sleep .num{font:300 min(24vh,230px)/.8 'Cormorant Garamond',serif;color:transparent;-webkit-text-stroke:1px " + PK + ";white-space:nowrap}",
    ".f-sleep .num small{white-space:normal;max-width:560px;line-height:1.5;font-size:.1em;-webkit-text-stroke:0;color:" + GR + ";letter-spacing:.2em;text-transform:uppercase;display:block;margin-top:24px;font-weight:500}",
    ".f-sleep .inc{height:min(64vh,600px);background:url(" + IMG + "nightmare.jpg) 63% 12%/330% auto no-repeat}",
    ".f-sleep .inc+.num{position:absolute;left:-10px;bottom:-6vh}",
    ".f-sleep .n4{position:absolute;right:4%;top:6%;font-size:17px;transform:rotate(-5deg)}",
    ".f-sleep p{font-size:18px;line-height:1.75;max-width:520px;margin-bottom:18px}",
    ".f-sleep h3{margin:0 0 20px;font:300 46px/1 'Cormorant Garamond',serif}",
    ".f-sleep .det{position:relative;height:min(62vh,560px);background:url(" + IMG + "nightmare.jpg) 66% 16%/360% auto no-repeat}",
    ".f-sleep .det .hand{position:absolute;left:-30px;bottom:-34px;font-size:17px;transform:rotate(-4deg)}",
    // 1782
    ".f-show{padding:12vh 48px 16vh;overflow:hidden}",
    ".f-show .yr{position:absolute;right:30px;top:auto;bottom:-8vh;font:300 min(40vh,380px)/.8 'Cormorant Garamond',serif;color:transparent;-webkit-text-stroke:1px rgba(237,227,207,.2);pointer-events:none}",
    ".f-show h2{margin:0 0 6vh;font:300 min(13vh,128px)/.86 'Cormorant Garamond',serif;font-weight:300}",
    ".f-show h2 span{color:" + PK + "}",
    ".f-show .g{display:grid;grid-template-columns:1fr 1.2fr;gap:6vw;align-items:start}",
    ".f-show p{font-size:18px;line-height:1.75;margin-bottom:18px;max-width:520px}",
    ".f-show .pr{position:relative}",
    ".f-show .pr img{width:100%;display:block;filter:sepia(.25)}",
    ".f-show .pr .an{position:absolute;font-size:16px;white-space:nowrap}",
    ".f-show .pr .an:before{content:'';position:absolute;left:14px;bottom:30px;width:1px;height:var(--l);background:" + PK + "}",
    ".f-show .pr .sc{display:block;margin-top:56px}",
    // 1790
    ".f-ver{padding:6vh 48px 14vh;display:grid;grid-template-columns:.8fr 1fr;gap:6vw;align-items:center;overflow:hidden}",
    ".f-ver img{width:100%;display:block}",
    ".f-ver h3{margin:0 0 20px;font:300 46px/1 'Cormorant Garamond',serif}",
    ".f-ver p{font-size:18px;line-height:1.75;max-width:500px;margin-bottom:18px}",
    // FLIP
    ".f-flip{height:300vh}",
    ".f-flip .st{position:sticky;top:0;height:100vh;overflow:hidden;background:" + INK + ";perspective:1800px}",
    ".f-flip .card{position:absolute;left:50%;top:50%;width:min(62vw,96vh);aspect-ratio:2400/1927;transform-style:preserve-3d;will-change:transform}",
    ".f-flip .face{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;box-shadow:0 40px 120px rgba(0,0,0,.7)}",
    ".f-flip .front{background:url(" + IMG + "nightmare.jpg) center/cover;transform:translateZ(9px)}",
    ".f-flip .edge{position:absolute;background:linear-gradient(90deg,#b9a27a,#d8c39b 50%,#a48d66)}",
    ".f-flip .edge.l,.f-flip .edge.r{top:0;bottom:0;width:18px;left:50%;margin-left:-9px}",
    ".f-flip .edge.l{transform:translateX(calc(-1 * var(--hw))) rotateY(-90deg)}.f-flip .edge.r{transform:translateX(var(--hw)) rotateY(90deg)}",
    ".f-flip .edge.t,.f-flip .edge.bo{left:0;right:0;height:18px;top:50%;margin-top:-9px;background:linear-gradient(0deg,#b9a27a,#d8c39b 50%,#a48d66)}",
    ".f-flip .edge.t{transform:translateY(calc(-1 * var(--hh))) rotateX(90deg)}.f-flip .edge.bo{transform:translateY(var(--hh)) rotateX(-90deg)}",
    ".f-flip .back{transform:rotateY(180deg) translateZ(9px);overflow:hidden;background:#3a2a1c}",
    ".f-flip .back i{position:absolute;left:50%;top:50%;width:80.3%;height:124.5%;background:url(" + IMG + "back.jpg) center/100% 100%;transform:translate(-50%,-50%) rotate(90deg)}",
    ".f-flip .t{position:absolute;left:56px;width:min(400px,30vw);top:50%;transform:translateY(-50%);transition:opacity .8s}",
    ".f-flip .t h3{margin:0 0 16px;font:300 46px/1 'Cormorant Garamond',serif}",
    ".f-flip .t p{font-size:17px;line-height:1.7;margin-bottom:14px}",
    ".f-flip .t2{left:auto;right:56px}",
    ".f-flip .n3{position:absolute;right:8vw;top:12vh;font-size:18px;transform:rotate(-5deg);transition:opacity .8s}",
    ".f-cred{padding:6vh 48px 10vh;font-size:12px;line-height:1.7;color:" + GR + ";max-width:900px}",
    ".f-morph{height:380vh}",
    ".f-morph .st{position:sticky;top:0;height:100vh;overflow:hidden;background:" + INK + ";display:flex;flex-direction:column;align-items:center;justify-content:center}",
    ".f-morph .st>.sc:not(.lb){position:absolute;top:30px;left:48px;z-index:2}",
    ".f-morph .bgp{position:absolute;inset:-4%;background:url(" + IMG + "nightmare.jpg) 50% 30%/cover;filter:brightness(.2) blur(3px);transform:scale(calc(1 + var(--m,0) * .15))}",
    ".f-morph .wd,.f-morph .lb,.f-morph .mn{position:relative;z-index:2}",
    ".f-morph .wd{font:300 min(34vh,26vw)/.9 'Cormorant Garamond',serif;letter-spacing:-.03em;white-space:nowrap;transition:filter .5s,opacity .5s,transform .5s}",
    ".f-morph .wd.out{filter:blur(18px);opacity:0;transform:scale(.96)}",
    ".f-morph .lb{margin-top:28px;font-size:14px;color:" + PK + "}",
    ".f-morph .mn{position:absolute;right:9vw;bottom:14vh;font-size:20px;transform:rotate(-5deg);opacity:0;transition:opacity .8s}",
    ".f-life{padding:14vh 48px 14vh;display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1fr);gap:6vw;align-items:center;overflow:hidden}",
    ".f-life .pt{position:relative}.f-life .pt img{width:100%;display:block}",
    ".f-life .pt .hand{position:absolute;right:-20px;bottom:-36px;font-size:16px;transform:rotate(-4deg)}",
    ".f-life .yr{font:300 min(22vh,210px)/.8 'Cormorant Garamond',serif;color:transparent;-webkit-text-stroke:1px " + PK + ";margin-bottom:4vh}",
    ".f-life h3{margin:0 0 20px;font:300 46px/1 'Cormorant Garamond',serif}",
    ".f-life p{font-size:18px;line-height:1.75;max-width:540px;margin-bottom:18px}",
    ".f-world{padding:12vh 48px 14vh;overflow:hidden}",
    ".f-world h2{margin:0 0 2vh;font:300 min(12vh,118px)/.88 'Cormorant Garamond',serif;font-weight:300}",
    ".f-world h2 span{color:" + PK + "}",
    ".f-world .in{font-size:18px;line-height:1.75;max-width:620px;margin-bottom:8vh}",
    ".f-world .gr{display:grid;grid-template-columns:repeat(4,1fr);gap:6vh 3vw}",
    ".f-world .gr div b{display:block;font:300 44px/1 'Cormorant Garamond',serif;font-weight:300;color:" + IV + ";margin-bottom:10px}",
    ".f-world .gr div:nth-child(3n+2) b{color:" + PK + "}",
    ".f-world .gr em{font-style:normal;font-size:15px;line-height:1.5;color:" + GR + "}",
    ".f-mary{padding:12vh 48px 14vh;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.75fr);gap:6vw;align-items:center;overflow:hidden}",
    ".f-mary h3{margin:0 0 20px;font:300 46px/1 'Cormorant Garamond',serif}",
    ".f-mary p{font-size:18px;line-height:1.75;max-width:560px;margin-bottom:18px}",
    ".f-mary blockquote{margin:4vh 0 2vh;font:300 min(4vw,40px)/1.2 'Cormorant Garamond',serif;max-width:640px}",
    ".f-mary blockquote span{color:" + PK + "}",
    ".f-mary .pi{position:relative}.f-mary .pi img{width:100%;display:block;filter:sepia(.3)}",
    ".f-mary .pi .hand{position:absolute;left:-30px;top:8%;font-size:16px;transform:rotate(-5deg)}",
    ".f-show .q{margin-top:5vh;padding-top:0;font:300 28px/1.3 'Cormorant Garamond',serif;max-width:520px}",
    ".f-show .q small{display:block;margin-top:12px;font:500 12px 'Cormorant Garamond',serif;letter-spacing:.32em;text-transform:uppercase;color:" + GR + "}",
    ".f-fin{height:200vh}",
    ".f-fin .st{position:sticky;top:0;height:100vh;overflow:hidden;background:" + INK + "}",
    ".f-fin .pic2{position:absolute;inset:0;background:url(" + IMG + "back.jpg) center/contain no-repeat;filter:brightness(.6)}",
    ".f-fin .cur{position:absolute;top:0;bottom:0;width:52%;background:url(" + IMG + "drape.jpg) center top/cover;box-shadow:0 0 80px 30px rgba(0,0,0,.65);will-change:transform}",
    ".f-fin .cur:after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,rgba(0,0,0,.55),transparent 18%,transparent 80%,rgba(0,0,0,.6))}",
    ".f-fin .cur.l{left:0}.f-fin .cur.r{right:0;background-image:url(" + IMG + "drape_r.jpg)}",
    ".f-fin .bill{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);text-align:center;color:#e9c98b;text-shadow:0 2px 18px rgba(0,0,0,.8);opacity:0}",
    ".f-fin .bill .a{font:400 16px 'IM Fell English SC',serif;letter-spacing:.18em}.f-fin .bill .c{font:400 min(18vw,190px)/.9 'IM Fell English',serif;color:#f3dcae;margin:16px 0}.f-fin .bill .d{font:400 30px 'IM Fell English',serif}.f-fin .bill .hand{display:block;margin-top:26px;font-size:17px;color:" + PK + "}",
    "@media (max-width:1180px) and (min-width:761px){ .f-flip .t{width:30vw} .f-flip .card{width:52vw} }",
    "@media (max-aspect-ratio:1/1) and (min-width:761px){ .f-flip .card{width:78vw;top:36%} .f-flip .t{left:48px;right:48px;width:auto;top:auto;bottom:5vh;transform:none} .f-flip .n3{top:6vh} }",
    "@media (max-width:760px){",
    " .f-hero .val{height:16vh}.f-hero .bill .b{font-size:20px}.f-hero .pic{background-position:72% 30%}.f-hero .shade{background:linear-gradient(0deg,rgba(11,7,8,.95) 30%,rgba(11,7,8,.3) 70%)}",
    " .f-hero h1{left:22px;top:auto;bottom:36vh;font-size:21vw}.f-hero h1 span{padding-left:12vw}",
    " .f-hero .lede{left:22px;right:22px;width:auto;bottom:12vh;font-size:16px}.f-hero .meta{left:22px;gap:20px}.f-hero .cue,.f-hero .n1{display:none}.f-hero .hd{left:22px;right:22px}",
    " .f-tour .side{width:100vw;top:auto;height:58vh;background:linear-gradient(0deg,rgba(11,7,8,.96),rgba(11,7,8,.7) 65%,transparent)!important;left:0}",
    " .f-tour .stop{left:22px!important;right:22px!important;width:auto;top:auto;bottom:60px;transform:translateY(12px)}.f-tour .stop.on{transform:none}",
    " .f-tour .stop p{font-size:16px}.f-tour .stop h3{font-size:32px}.f-tour .stop .k{font-size:44px}.f-tour .wh{left:22px;right:22px}.f-tour .wh span:last-child{display:none}.f-tour .skip{right:22px;top:52px;bottom:auto}",
    " .f-word{padding:12vh 22px}.f-word .big{font-size:24vw}.f-word .row{grid-template-columns:1fr}.f-word li{grid-template-columns:110px 1fr}.f-word li b{font-size:34px}",
    " .f-bond{padding:10vh 22px}.f-bond .g{grid-template-columns:1fr}.f-bond .det{height:46vh}.f-bond blockquote{font-size:8vw}.f-bond .who{display:block}",
    " .f-sleep{grid-template-columns:1fr;padding:10vh 22px}.f-sleep .num{font-size:40vw}.f-sleep .det{height:50vh}",
    " .f-show{padding:10vh 22px}.f-show .g{grid-template-columns:1fr}.f-show .pr .an{font-size:12px}",
    " .f-ver{grid-template-columns:1fr;padding:6vh 22px 10vh}",
    " .f-flip .card{width:84vw;top:40%}.f-flip .t{left:22px;right:22px;width:auto;top:auto;bottom:6vh;transform:none}.f-flip .t p{font-size:15px}.f-flip .t h3{font-size:34px}.f-flip .n3{top:9vh;right:22px}",
    " .f-cred{padding:6vh 22px 10vh}",
    " .f-life,.f-mary{grid-template-columns:1fr;padding:10vh 22px}.f-world{padding:10vh 22px}.f-world .gr{grid-template-columns:1fr 1fr}.f-world .gr div b{font-size:30px}.f-mary blockquote{font-size:7vw}",
    "}"
  ].join("\n");
  document.head.appendChild(css);

  function el(cls, html) { var d = document.createElement("section"); d.className = "f-w " + cls; d.innerHTML = html; return d; }
  var host = document.createElement("div"); b.insertBefore(host, b.querySelector(".etiquettes"));

  var hero = el("f-hero", '<div class="st"><div class="pic"></div><div class="shade"></div><div class="grain"></div>' +
    '<div class="after"><h1>the night<span>mare</span></h1><div class="n1 hand">she isn’t dead, she’s dreaming</div>' +
    '<p class="lede">In 1782 a painting of a sleeping woman, a goblin and a horse caused a scandal in London. It gave its name to the bad dreams we still have today, and it kept a secret on its back for almost two hundred years.</p>' +
    '<div class="meta"><span class="sc">Henry Fuseli, 1781</span><span class="sc">Detroit Institute of Arts</span></div></div>' +
    '<div class="cur l"></div><div class="cur r"></div><div class="val"><i></i><i></i></div>' +
    '<div class="bill"><div class="a">Somerset House, London</div><div class="b">at the Exhibition of the Royal Academy, 1782</div><div class="a">No. 64</div><div class="c">The Night Mare</div><div class="d">by Mr. Fuseli</div><span class="hand">scroll to raise the curtain</span></div>' +
    '<div class="fl"></div><div class="hd"><span class="sc">the witching hour</span><span class="sc">IX, the gallery</span></div></div>');
  host.appendChild(hero);

  // zoom tour: [x, y, zoom] in fractions of the painting, and the side the text sits on
  var STOPS = [
    {v: [.5, .5, 1], s: "r", k: "i", t: "she falls asleep", p: "A young woman has gone to sleep on her back, in a white nightdress, in a room hung with red curtains. Nothing is wrong yet. Keep scrolling.", h: "quiet, for now"},
    {v: [.62, .32, 1.35], s: "l", k: "ii", t: "then the weight", p: "Something settles on her chest. A small, heavy demon, chin in his hand. People who lived through it described a weight that started at the feet and ended on the chest, and the impossibility of moving.", h: "he wasn’t there a second ago"},
    {v: [.29, .22, 2.4], s: "r", k: "iii", t: "the horse", p: "Then a horse’s head pushes through the curtains, with blank white eyes. A chalk study for the painting has no horse at all, so Fuseli may have added it late, as a pun on the word.", h: "eyes with no pupils"},
    {v: [.84, .64, 2.7], s: "l", k: "iv", t: "the sleeper", p: "Her head and arm hang over the edge of the bed, the back of her hand almost touching the floor. She sleeps on her back, the position people then believed brought on nightmares.", h: "wrist bent, fingers loose"},
    {v: [.66, .22, 2.7], s: "l", k: "v", t: "the incubus", p: "He stares straight at us, not at her. The word incubus comes from the Latin incubare, to lie upon. He is the one who gives the painting its name, not the horse.", h: "he looks at you"},
    {v: [.5, .5, 1], s: "r", k: "vi", t: "all at once", p: "Henry Fuseli was Swiss, born in Zurich in 1741, and trained to be a minister before he turned to painting. This canvas, about a metre by a metre and a quarter, made him famous. It shows the sleeper and her dream in the same picture, and you cannot tell where one stops."}
  ];
  var tour = el("f-tour", '<div class="st"><div class="cv"><img src="' + IMG + 'empty.jpg" alt="Henry Fuseli, The Nightmare, 1781, Detroit Institute of Arts"><img class="ly lh" src="' + IMG + 'horse.webp" alt="" style="left:457px;top:222px;width:376px;height:412px"><img class="ly li" src="' + IMG + 'incubus.webp" alt="" style="left:1230px;top:70px;width:638px;height:809px"></div><div class="vig"></div><div class="grain"></div><div class="side l"></div><div class="side r"></div>' +
    STOPS.map(function (s, i) { return '<div class="stop ' + s.s + '"><span class="k">' + s.k + '</span><h3>' + s.t + '</h3><p>' + s.p + '</p>' + (s.h ? '<span class="hand">' + s.h + '</span>' : '') + '</div>'; }).join("") +
    '<div class="fl"></div><div class="wh"><span class="sc">act i, a closer look</span><span class="sc">101.6 × 127 cm</span></div><a class="skip">skip ↓</a></div>');
  tour.style.setProperty("--n", STOPS.length);
  host.appendChild(tour);

  var life = el("f-life", '<div class="grain"></div><div class="pt rv"><img src="' + IMG + 'northcote.jpg" alt="James Northcote, portrait of Henry Fuseli, National Portrait Gallery, London"><span class="hand">painted by James Northcote</span></div>' +
    '<div class="rv"><div class="yr">1741</div><h3>who painted it</h3><p>Johann Heinrich Füssli was born in Zurich in 1741, the son of a portrait painter who wanted him in the church. He was ordained as a minister in 1761 and preached his first sermon. A year later, with his childhood friend Johann Kaspar Lavater, he published a pamphlet accusing a corrupt magistrate, Felix Grebel, and Zurich became too dangerous for him. He left in 1763, reached England the next year and changed his name to Fuseli.</p><p>In 1770 he went to Rome to teach himself to paint and stayed eight years. He would lie on his back in the Sistine Chapel to study Michelangelo’s ceiling. A fever in Venice in 1772 left him with white hair and trembling hands. On his way back to London in 1778 he stopped in Zurich and fell in love with Anna Landolt. Three years later he painted The Nightmare.</p></div>');
  host.appendChild(life);
  var morph = el("f-morph", '<div class="st"><div class="bgp"></div><div class="grain"></div><div class="sc">where the word comes from</div><div class="wd"></div><div class="lb sc"></div><div class="mn hand">a creature, not a horse</div></div>');
  host.appendChild(morph);
  var word = el("f-word", '<div class="grain"></div><div class="sc rv">so, who was she</div><div class="big rv">the <span>mara</span></div>' +
    '<div class="row"><div class="rv"><p>The mare in nightmare has nothing to do with horses. It was a creature. In Old English and Old Norse, a mara slipped into bedrooms at night and sat on sleepers, giving them bad dreams. You felt a weight that could start at your feet but always ended up on your chest, and you could not move.</p><p>To get rid of it, people said you could tuck your thumb inside your fist, or promise it a present, which it would come back to collect the next day.</p></div>' +
    '<div class="rv" style="position:relative;height:min(56vh,520px);background:url(' + IMG + 'nightmare.jpg) 27% 18%/420% auto no-repeat"><span class="hand" style="position:absolute;left:-18px;bottom:-34px;font-size:17px;transform:rotate(-4deg)">not this one</span></div></div>' +
    '');
  host.appendChild(word);

  var bond = el("f-bond", '<div class="grain"></div><div class="g"><div><blockquote class="rv">“The Night-mare generally seizes people sleeping on their backs, and often begins with frightful dreams, which are soon succeeded by a difficult respiration, <span>a violent oppression on the breast</span>, and a total privation of voluntary motion.”</blockquote>' +
    '<div class="who rv"><span class="sc">John Bond, An Essay on the Incubus, or Night-mare, London, 1753</span><span class="hand">a doctor who had them himself</span></div></div><div class="det rv"></div></div>');
  host.appendChild(bond);

  var sleep = el("f-sleep", '<div class="grain"></div><div class="rv" style="position:relative"><div class="inc"></div><div class="num">1 in 5<small>people, at most, will feel it</small></div><span class="hand n4">the weight on the chest</span></div>' +
    '<div class="rv"><h3>what the mara really was</h3><p>When we dream, the body switches off most of its muscles so we don’t act the dream out. Sometimes the mind wakes up before the body does. You are awake, eyes open, and you cannot move or speak. Many people also feel a weight on their chest, or someone in the room.</p><p>This is sleep paralysis. It is harmless and it passes in a few seconds or minutes, but for centuries it was explained by a demon or a witch sitting on the sleeper. Historians think it affects somewhere between five and twenty percent of people.</p></div>');
  host.appendChild(sleep);
  var world = el("f-world", '<div class="grain"></div><h2 class="rv">same night, <span>other visitors</span></h2><p class="in rv">Everywhere people have lived through sleep paralysis, they have given it a face. The weight on the chest is almost always there, only the visitor changes.</p><div class="gr rv">' +
    [["the Old Hag", "Newfoundland, Canada. A witch who sits on sleepers so they cannot cry out."], ["kanashibari", "Japan. The word means being bound, as if by metal."], ["ghost oppression", "China. A ghost pressing down on the sleeper."], ["a jinn", "Egypt. The attack is blamed on a jinn."], ["Pandafeche", "Abruzzo, Italy. A witch, a ghost or a huge cat."], ["Karabasan", "Turkey. The dark presser."], ["Pisadeira", "Brazil. An old woman who steps on the stomachs of people who go to bed full."], ["Hexendrücken", "Germany. Literally, witch pressing."]].map(function (r) { return '<div><b>' + r[0] + '</b><em>' + r[1] + '</em></div>'; }).join("") + '</div>');
  host.appendChild(world);

  var show = el("f-show", '<div class="yr">1782</div><div class="grain"></div><h2 class="rv">a <span>shocking</span> success</h2><div class="g">' +
    '<div class="rv"><p>Fuseli showed the painting at the Royal Academy in London in 1782. Horace Walpole, the writer, summed it up in one word: shocking. Everyone wanted to see it.</p><p>Fuseli sold the canvas for twenty guineas. In 1783 a print was made of it by Thomas Burke, and the publisher made more than five hundred pounds from it. Copies went everywhere. More than a century later, one hung in Sigmund Freud’s apartment in Vienna.</p><p>The picture was so well known that cartoonists used it as a template. In 1784 Thomas Rowlandson put the politician Charles James Fox in the woman’s place, during the Westminster election. Poets wrote about it too. In 1789 Erasmus Darwin, Charles Darwin’s grandfather, described it in verse:</p><div class="q">“Back o’er her pillow sinks her blushing head,<br>Her snow-white limbs hang helpless from the bed”<small>Erasmus Darwin, The Botanic Garden, 1789</small></div></div>' +
    '<div class="pr rv"><img src="' + IMG + 'rowlandson.jpg" alt="Thomas Rowlandson, The Covent Garden Night Mare, 1784"><span class="an hand" style="left:26%;top:93%;--l:120px">Fox, in her pose</span><span class="an hand" style="left:76%;top:93%;--l:150px">dice, for his gambling</span><span class="sc">Thomas Rowlandson, The Covent Garden Night Mare, 1784</span></div></div>');
  host.appendChild(show);

  var ver = el("f-ver", '<img class="rv" src="' + IMG + 'nightmare1790.jpg" alt="Henry Fuseli, The Nightmare, 1790–1791, Frankfurter Goethe-Museum">' +
    '<div class="rv"><h3>he painted it again</h3><p>Because it sold so well, Fuseli made several more versions. The best known, from 1790 and 1791, is in the Goethe museum in Frankfurt. It is upright instead of wide, paler, the woman’s head falls to the left, and the horse has come right into the room.</p><span class="sc">Frankfurter Goethe-Museum</span></div>');
  host.appendChild(ver);

  var mary = el("f-mary", '<div class="grain"></div><div class="rv"><h3>the daughter of a woman who loved him</h3><p>In 1788 the writer Mary Wollstonecraft met Fuseli and fell passionately in love with him. He was married. In 1792 she suggested to his wife that the three of them could live together, and that was the end of it.</p><p>Five years later Wollstonecraft died after giving birth to a daughter, Mary. That daughter wrote Frankenstein, published in 1818. Many readers see The Nightmare in one of its last scenes, when Victor finds his bride dead on their wedding night:</p><blockquote>“She was there, lifeless and inanimate, <span>thrown across the bed, her head hanging down</span>, and her pale and distorted features half covered by her hair.”</blockquote><span class="sc">Mary Shelley, Frankenstein, 1818</span></div>' +
    '<div class="pi rv"><img src="' + IMG + 'frankenstein1831.jpg" alt="Frontispiece to Frankenstein, 1831 edition"><span class="hand">the 1831 edition</span></div>');
  host.appendChild(mary);
  var flip = el("f-flip", '<div class="st"><div class="grain"></div><div class="card"><div class="edge l"></div><div class="edge r"></div><div class="edge t"></div><div class="edge bo"></div><div class="face front"></div><div class="face back"><i></i></div></div>' +
    '<div class="t t1"><h3>turn it around</h3><p>In the 1950s, after the Detroit Institute of Arts bought the painting, a conservator removed a piece of canvas glued onto its back.</p></div>' +
    '<div class="t t2"><h3>she was on the back</h3><p>Underneath was an unfinished portrait of a young woman, painted with the canvas held the other way up.</p><p>Nobody knows who she is. One idea is Anna Landolt, the niece of Fuseli’s friend Lavater. He fell in love with her in Zurich, but she was engaged to someone else, and some art historians think the sleeping woman is her, and the demon is him.</p></div>' +
    '<div class="n3 hand">painted sideways</div></div>');
  host.appendChild(flip);

  var fin = el("f-fin", '<div class="st"><div class="pic2"></div><div class="cur l"></div><div class="cur r"></div><div class="bill"><div class="a">the witching hour</div><div class="c">Finis</div><div class="d">IX, the gallery</div><span class="hand">thank you for staying up so late</span></div></div>');
  host.appendChild(fin);
  host.appendChild(el("f-cred", 'Images: Henry Fuseli, The Nightmare, 1781, and Portrait of a Lady on its reverse, Detroit Institute of Arts (public domain, via Wikimedia Commons). Henry Fuseli, The Nightmare, 1790–1791, Frankfurter Goethe-Museum (public domain). Thomas Rowlandson, The Covent Garden Night Mare, 1784, The Metropolitan Museum of Art (CC0). James Northcote, Henry Fuseli, National Portrait Gallery, London (public domain). Frontispiece to Frankenstein, 1831 (public domain). Curtains: details of Hyacinthe Rigaud, Louis XIV, 1701, Musée du Louvre, photograph by Matthieu.lett.ube (CC BY 4.0). John Bond, An Essay on the Incubus, or Night-mare, 1753 (public domain).'));

    [life, word, bond, sleep, world, show, ver, mary].forEach(function (s) { new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) s.classList.add("vu"); }); }, {threshold: .15}).observe(s); });
  tour.querySelector(".skip").onclick = function () { window.scrollTo({top: word.getBoundingClientRect().top + scrollY, behavior: "smooth"}); };

  // ——— stage
  var curL = hero.querySelector(".cur.l"), curR = hero.querySelector(".cur.r"), bill = hero.querySelector(".bill"), val = hero.querySelector(".val");
  function stage() {
    var r = hero.getBoundingClientRect(), f = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
    var o = ease(Math.min(1, f / .62)), o2 = Math.min(1, Math.max(0, (f - .5) / .3));
    curL.style.transform = "translateX(" + (-o * 92) + "%) scaleX(" + (1 - o * .45) + ") skewY(" + (o * 4) + "deg)";
    curR.style.transform = "translateX(" + (o * 92) + "%) scaleX(" + (1 - o * .45) + ") skewY(" + (-o * 4) + "deg)";
    bill.style.opacity = Math.max(0, 1 - o * 2.2); val.style.transform = "translateY(" + (-o * 60) + "%)";
    hero.style.setProperty("--o", o); hero.style.setProperty("--o2", o2);
  }
  addEventListener("scroll", stage, {passive: true}); addEventListener("resize", stage); stage();

  // ——— morph
  var W2 = [["mer", "the oldest root: to harm, to die"], ["mære", "Old English"], ["mara", "Old Norse"], ["Mahr", "German"], ["zmora", "Polish"], ["mare", "Middle English, around 1300"], ["night<span style=\"color:" + PK + "\">mare</span>", "English"], ["cauche<span style=\"color:" + PK + "\">mar</span>", "French, from calcare, to trample"]];
  var wd = morph.querySelector(".wd"), lb = morph.querySelector(".lb"), mn = morph.querySelector(".mn"), wi = -1, wt = 0;
  function mo() {
    var r = morph.getBoundingClientRect(), f = Math.min(.999, Math.max(0, -r.top / (r.height - innerHeight))), i = Math.floor(f * W2.length);
    mn.style.opacity = i >= 6 ? 1 : 0; morph.style.setProperty('--m', f);
    if (i === wi) return; wi = i; clearTimeout(wt); wd.classList.add("out");
    wt = setTimeout(function () { wd.innerHTML = W2[i][0]; lb.textContent = W2[i][1]; wd.classList.remove("out"); }, 260);
  }
  addEventListener("scroll", mo, {passive: true}); mo();

  // ——— tour
  var li = tour.querySelector(".li"), lh = tour.querySelector(".lh"), cv = tour.querySelector(".cv"), st = tour.querySelector(".st"), stops = tour.querySelectorAll(".stop"), sides = tour.querySelectorAll(".side");
  var N = STOPS.length, last = -1, cur = 0, raf = 0;
  function ease(x) { return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
  function goal() { var r = tour.getBoundingClientRect(), f = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight))); var x = f * (N - 1), i = Math.floor(x), fr = x - i, hold = .4; return Math.min(N - 1, i + (fr < hold ? 0 : ease((fr - hold) / (1 - hold)))); }
  function view(u) {
    var i = Math.min(N - 2, Math.floor(u)), t = u - i, a = STOPS[i].v, c2 = STOPS[i + 1].v;
    // zoom interpolated in log space so it feels steady
    var z = Math.exp(Math.log(a[2]) + (Math.log(c2[2]) - Math.log(a[2])) * t), x = a[0] + (c2[0] - a[0]) * t, y = a[1] + (c2[1] - a[1]) * t;
    var W = innerWidth, H = innerHeight, mob = W < 760, fit = Math.min(W / 2400, H / 1927) * (mob ? 1 : .86), s = fit * z;
    var k = Math.round(u), side = STOPS[k].s, sx = mob ? W * .5 : (z > 1.2 ? (side === "l" ? W * .66 : W * .34) : W * .5), sy = mob ? H * .3 : H * .5;
    if (z <= 1.01 && !mob) sx = side === "r" ? W * .38 : W * .62;
    cv.style.transform = "translate(" + (sx - x * 2400 * s) + "px," + (sy - y * 1927 * s) + "px) scale(" + s + ")";
    var ai = Math.min(1, Math.max(0, (u - .25) / .6)), ah = Math.min(1, Math.max(0, (u - 1.25) / .6));
    li.style.opacity = ai; li.style.transform = "translateY(" + (1 - ai) * -90 + "px) scale(" + (1.06 - ai * .06) + ")"; li.style.filter = "blur(" + (1 - ai) * 10 + "px)";
    lh.style.opacity = ah; lh.style.transform = "translateX(" + (1 - ah) * 140 + "px)"; lh.style.filter = "blur(" + (1 - ah) * 6 + "px)";
    if (k !== last) { last = k; stops.forEach(function (e, j) { e.classList.toggle("on", j === k); }); sides[0].classList.toggle("on", side === "l"); sides[1].classList.toggle("on", side === "r"); }
  }
  function loop() { var g = goal(); cur += (g - cur) * .12; if (Math.abs(g - cur) < .0005) cur = g; view(cur); raf = Math.abs(g - cur) > .0005 ? requestAnimationFrame(loop) : 0; }
  function kick() { if (!raf) raf = requestAnimationFrame(loop); }
  addEventListener("scroll", kick, {passive: true}); addEventListener("resize", function () { view(cur); });
  cur = goal(); view(cur);

  // ——— flip
  var card = flip.querySelector(".card"), t1 = flip.querySelector(".t1"), t2 = flip.querySelector(".t2"), n3 = flip.querySelector(".n3");
  function fl() {
    card.style.setProperty('--hw', card.offsetWidth / 2 + 'px'); card.style.setProperty('--hh', card.offsetHeight / 2 + 'px');
    var r = flip.getBoundingClientRect(), f = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
    var a = ease(Math.min(1, Math.max(0, (f - .18) / .4))), z = ease(Math.min(1, Math.max(0, (f - .62) / .22)));
    var mob = innerWidth < 760, dx = mob ? 0 : (innerWidth * .1) * (1 - 2 * a);
    card.style.transform = "translate(-50%,-50%) translateX(" + dx + "px) translateZ(" + (-Math.sin(a * Math.PI) * 260) + "px) rotateY(" + (a * 180) + "deg) rotateZ(" + (z * 90) + "deg) scale(" + (1 - z * .2) + ")";
    t1.style.opacity = a < .5 ? 1 - a * 2 : 0; t2.style.opacity = z; n3.style.opacity = z > .9 ? 1 : 0;
  }
  var fL = fin.querySelector(".cur.l"), fR = fin.querySelector(".cur.r"), fb = fin.querySelector(".bill");
  function fi() { var r = fin.getBoundingClientRect(), f = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight))), c = ease(Math.min(1, f / .7)); fL.style.transform = "translateX(" + (-(1 - c) * 100) + "%)"; fR.style.transform = "translateX(" + ((1 - c) * 100) + "%)"; fb.style.opacity = Math.max(0, (c - .75) * 4); }
  addEventListener("scroll", fi, {passive: true}); fi();
  addEventListener("scroll", fl, {passive: true}); addEventListener("resize", fl); fl();
})();
