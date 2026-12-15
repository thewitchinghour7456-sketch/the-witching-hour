/* billet de bienvenue, suite : la caméra entre dans le château et la lettre se lit pièce par pièce */
(function () {
  var ID = "835828502407364608";
  var b = document.getElementById("p" + ID); if (!b || b.querySelector(".visite")) return;
  var me = document.currentScript && document.currentScript.src || "";
  var BASE = me.replace(/site\/bienvenue-visite\.js.*$/, ""), IMG = BASE + "images/bienvenue/";
  var PIECES = window.PIECES || [];
  var LINKS = PIECES.length ? PIECES.map(function (p) { return "/tagged/" + encodeURIComponent(p.piece); }) : ["the-grimoire","the-tales","the-arcana","the-altar","the-kitchen","the-library","the-magic-lantern","the-sky"].map(function (s) { return "/tagged/" + s.replace(/-/g, "%20"); });
  // the letter itself is told inside the castle: the post body is hidden
  var c = b.querySelector(".corps"); if (c) c.style.display = "none";
  var une = b.querySelector(":scope > .une"); if (une) une.style.display = "none";
  for (var an = b; an && an !== document.body; an = an.parentElement) { var ov = getComputedStyle(an); if (/(hidden|auto|scroll)/.test(ov.overflowX + ov.overflowY)) { an.style.overflow = "visible"; an.style.overflowX = "clip"; } }
  var F = "https://cdn.jsdelivr.net/npm/@fontsource/";
  var FP = [["Libre Caslon Text", "libre-caslon-text/files/libre-caslon-text-latin-400-normal.woff2", "400"], ["Cormorant Garamond", "cormorant-garamond/files/cormorant-garamond-latin-500-normal.woff2", "500"], ["Cormorant Garamond", "cormorant-garamond/files/cormorant-garamond-latin-300-normal.woff2", "300"], ["Homemade Apple", "homemade-apple/files/homemade-apple-latin-400-normal.woff2", "400"]].map(function (f) { try { var ff = new FontFace(f[0], "url(" + F + f[1] + ")", {weight: f[2]}); return ff.load().then(function (x) { document.fonts.add(x); }, function () {}); } catch (e) { return Promise.resolve(); } });
  var css = document.createElement("style"); css.textContent = "\n#p835828502407364608 > .une{display:none!important}\n.visite-intro{position:relative;width:100vw;margin-left:calc(50% - 50vw);height:max(100vh,780px);background:#0b0708;color:#EDE3CF;overflow:hidden;font-family:'Libre Caslon Text',serif}\n/* photocopied engraving, bleeding off the page */\n.visite-intro .img{position:absolute;right:-6vw;top:-4vh;height:112%;width:62vw;background:url(" + IMG + "boy_hd.jpg) 34% 22%/cover;filter:grayscale(1) contrast(1.9) brightness(.82);-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 34%);mask-image:linear-gradient(90deg,transparent 0,#000 34%)}\n.visite-intro .dots{position:absolute;right:-6vw;top:0;height:100%;width:62vw;background:radial-gradient(circle,rgba(11,7,8,.55) 0 1px,transparent 1.3px) 0 0/4px 4px;mix-blend-mode:multiply;pointer-events:none}\n.visite-intro .grain{position:absolute;inset:0;pointer-events:none;opacity:.25;mix-blend-mode:overlay;background-image:url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")}\n/* huge outlined folio numeral behind everything */\n.visite-intro .bigI{position:absolute;left:30vw;top:-6vh;font:300 min(120vh,1100px)/1 'Cormorant Garamond';color:transparent;-webkit-text-stroke:1px rgba(237,227,207,.07);pointer-events:none}\n.visite-intro .rh{position:absolute;top:26px;left:48px;right:48px;display:flex;justify-content:space-between;font:9px 'Libre Caslon Text';letter-spacing:.36em;text-transform:uppercase;color:#8a7d76;z-index:4}\n.visite-intro .reg{position:absolute;width:14px;height:14px;z-index:4}\n.visite-intro .reg:before,.visite-intro .reg:after{content:\"\";position:absolute;background:#8a7d76}\n.visite-intro .reg:before{left:6px;top:0;width:1px;height:14px}.visite-intro .reg:after{top:6px;left:0;height:1px;width:14px}\n/* title: three typefaces stacked like a poster */\n.visite-intro .G{position:absolute;left:2vw;top:9vh;height:min(40vh,380px);z-index:3}\n.visite-intro .G img{height:100%;display:block}\n.visite-intro .t1{position:absolute;left:calc(2vw + min(40vh,380px)*.92);top:12vh;font:300 min(13vh,126px)/.86 'Cormorant Garamond';letter-spacing:-.03em;z-index:3;white-space:nowrap}\n.visite-intro .t2{position:absolute;left:calc(2vw + min(40vh,380px)*.92 + 1.2em);top:calc(12vh + min(13vh,126px)*.95);font:300 min(13vh,126px)/.86 'Cormorant Garamond';letter-spacing:-.03em;z-index:3;white-space:nowrap}\n.visite-intro .t3{position:absolute;left:19vw;top:calc(9vh + min(40vh,380px) - 6vh);font:min(25vh,240px)/.8 'UnifrakturMaguntia';color:#F2A0B8;z-index:3;mix-blend-mode:screen;white-space:nowrap;letter-spacing:-.01em}\n.visite-intro .t3 small{font:9px 'Libre Caslon Text';letter-spacing:.36em;text-transform:uppercase;color:#EDE3CF;vertical-align:top;margin-left:14px;mix-blend-mode:normal}\n/* the sentence, scattered in the dark curtain */\n.visite-intro .scat{position:absolute;right:5vw;top:11vh;width:26vw;height:30vh;z-index:3;font:10px 'Libre Caslon Text';letter-spacing:.34em;text-transform:uppercase;color:#EDE3CF}\n.visite-intro .scat span{position:absolute;white-space:nowrap}\n.visite-intro .scat .p{color:#F2A0B8}\n.visite-intro .scat .q{position:absolute;left:-30px;top:-14px;font:500 70px/1 'Cormorant Garamond';color:#F2A0B8;letter-spacing:0}\n/* catalogue of real objects, collaged */\n.visite-intro .cat{position:absolute;left:48px;bottom:6vh;width:46vw;height:24vh;z-index:3}\n.visite-intro .cat figure{position:absolute;margin:0}\n.visite-intro .cat img{display:block;width:auto;filter:grayscale(1) contrast(1.15) drop-shadow(0 14px 18px rgba(0,0,0,.6))}\n.visite-intro .cat figcaption{position:absolute;font:8px/1.5 'Libre Caslon Text';letter-spacing:.18em;text-transform:uppercase;color:#8a7d76;width:120px}\n.visite-intro .cat b{display:block;font:500 26px/1 'Cormorant Garamond';color:#F2A0B8;letter-spacing:0;margin-bottom:3px}\n.visite-intro .lbl{position:absolute;left:48px;bottom:calc(6vh + 24vh + 22px);font:9px 'Libre Caslon Text';letter-spacing:.36em;text-transform:uppercase;color:#EDE3CF;z-index:3;display:flex;gap:16px;align-items:center}\n.visite-intro .lbl:after{content:\"\";width:120px;height:1px;background:#3a2e2a}\n.visite-intro .col{position:absolute;left:calc(48px + 46vw + 20px);bottom:7vh;width:190px;font:11px/1.7 'Libre Caslon Text';color:#8a7d76;text-align:justify;hyphens:auto;z-index:3}\n.visite-intro .col b{color:#EDE3CF;font-weight:400}\n.visite-intro .n{position:absolute;left:34vw;top:64vh;bottom:auto;font:19px 'Homemade Apple';color:#F2A0B8;transform:rotate(-6deg);z-index:4;white-space:nowrap}\n.visite-intro .cap{position:absolute;right:20px;bottom:12vh;writing-mode:vertical-rl;transform:rotate(180deg);font:8px 'Libre Caslon Text';letter-spacing:.32em;text-transform:uppercase;color:#8a7d76;z-index:4}\n.visite-intro .fo{position:absolute;bottom:24px;font:9px 'Libre Caslon Text';color:#8a7d76;letter-spacing:.3em;z-index:4}\n.visite-intro .fo.l{left:48px}.visite-intro .fo.r{right:48px}\n@media(max-width:760px){\n .visite-intro{height:auto;min-height:100vh;padding:0 20px 70px;box-sizing:border-box}\n .visite-intro .img,.visite-intro .dots{width:100%;right:0;top:0;height:64vh;-webkit-mask-image:linear-gradient(180deg,#000 50%,transparent);mask-image:linear-gradient(180deg,#000 50%,transparent);background-position:62% 20%}\n .visite-intro .bigI{display:none}.visite-intro .rh{left:20px;right:20px}.visite-intro .rh span:nth-child(2){display:none}\n .visite-intro .scat{right:16px;top:70px;width:52%;height:28vh;font-size:8px}\n .visite-intro .scat span:nth-child(9){left:44%!important}.visite-intro .scat span:nth-child(5){left:62%!important}\n .visite-intro .G,.visite-intro .t1,.visite-intro .t2,.visite-intro .t3,.visite-intro .lbl,.visite-intro .cat,.visite-intro .n{position:relative!important;left:auto!important;top:auto!important;bottom:auto!important}\n .visite-intro .G{height:130px;margin-top:40vh}\n .visite-intro .t1{font-size:56px;margin:-112px 0 0 112px}.visite-intro .t2{font-size:56px;margin:2px 0 0 150px}\n .visite-intro .t3{font-size:110px;margin:6px 0 0 30px}\n .visite-intro .n{display:block;transform:rotate(-4deg);margin:10px 0 0 60px;font-size:16px}\n .visite-intro .rh span:nth-child(3){display:none}\n .visite-intro .lbl{margin-top:44px;font-size:8px}.visite-intro .lbl:after{width:40px}\n .visite-intro .cat{width:100%;height:auto;margin-top:20px;display:flex;align-items:flex-end;justify-content:space-between}\n .visite-intro .cat figure{position:relative!important;left:auto!important;right:auto!important;bottom:auto!important}\n .visite-intro .cat img{height:120px!important}.visite-intro .cat figure:nth-child(2) img{height:62px!important}\n .visite-intro .cat figcaption{position:relative!important;left:auto!important;top:auto!important;bottom:auto!important;width:auto;margin-top:8px;font-size:0}\n .visite-intro .cat figcaption b{font-size:20px}\n .visite-intro .n{order:9;margin-top:30px!important}\n .visite-intro .cap{display:none}.visite-intro .fo.l{left:20px}.visite-intro .fo.r{right:20px}\n}\n\n.visite-intro .G,.visite-intro .t1,.visite-intro .t2,.visite-intro .t3,.visite-intro .img,.visite-intro .lbl,.visite-intro .cat figure,.visite-intro .n{opacity:0;transition:opacity 1.4s ease,transform 1.4s ease}.visite-intro .t3{transform:translateY(24px)}.visite-intro .scat span{opacity:0;transition:opacity 1s ease}\n.visite-intro.vu .G,.visite-intro.vu .t1,.visite-intro.vu .t2,.visite-intro.vu .t3,.visite-intro.vu .img,.visite-intro.vu .lbl,.visite-intro.vu .cat figure,.visite-intro.vu .n,.visite-intro.vu .scat span{opacity:1}.visite-intro.vu .t3{transform:none}\n.visite-intro.vu .t1{transition-delay:.3s}.visite-intro.vu .t2{transition-delay:.5s}.visite-intro.vu .t3{transition-delay:.9s}.visite-intro.vu .lbl{transition-delay:1.6s}.visite-intro.vu .cat figure:nth-child(1){transition-delay:1.8s}.visite-intro.vu .cat figure:nth-child(2){transition-delay:2s}.visite-intro.vu .cat figure:nth-child(3){transition-delay:2.2s}.visite-intro.vu .n{transition-delay:3.2s}\n.visite-intro.vu .scat span:nth-child(1){transition-delay:1.00s}\n.visite-intro.vu .scat span:nth-child(2){transition-delay:1.20s}\n.visite-intro.vu .scat span:nth-child(3){transition-delay:1.40s}\n.visite-intro.vu .scat span:nth-child(4){transition-delay:1.60s}\n.visite-intro.vu .scat span:nth-child(5){transition-delay:1.80s}\n.visite-intro.vu .scat span:nth-child(6){transition-delay:2.00s}\n.visite-intro.vu .scat span:nth-child(7){transition-delay:2.20s}\n.visite-intro.vu .scat span:nth-child(8){transition-delay:2.40s}\n.visite-intro.vu .scat span:nth-child(9){transition-delay:2.60s}\n.visite-intro.vu .scat span:nth-child(10){transition-delay:2.80s}\n" + "\n.visite{position:relative;width:100vw;margin-left:calc(50% - 50vw);background:#0b0708;color:#EDE3CF}\n.visite .st{position:sticky;left:0;top:0;width:100%;height:100vh;overflow:hidden}\n.visite canvas{position:absolute;inset:0;display:block;width:100%!important;height:100%!important}\n.visite .v-veil{position:absolute;inset:0;pointer-events:none;background:linear-gradient(90deg,rgba(11,7,8,.94) 0,rgba(11,7,8,.8) 27%,rgba(11,7,8,0) 50%),radial-gradient(ellipse at 68% 50%,transparent 45%,rgba(11,7,8,.75));opacity:0}\n.visite .v-ui{position:absolute;inset:0;pointer-events:none}\n.visite .para{position:absolute;left:64px;top:50%;width:400px;transform:translateY(-50%);font:20px/1.6 'Libre Caslon Text',Georgia,serif;opacity:0;color:#EDE3CF}\n.visite .para small{display:block;font:11px 'Libre Caslon Text',serif;letter-spacing:.24em;text-transform:uppercase;color:#EDE3CF;margin-bottom:12px}\n.visite .para .big{display:block;font:500 58px/1.05 'Cormorant Garamond',serif;color:#F2A0B8;margin:4px 0 10px}\n.visite .para .num{display:block;font:500 84px/1 'Cormorant Garamond',serif;color:#EDE3CF;letter-spacing:-.02em;margin-bottom:6px}\n.visite .para .num i{font-style:normal;font-size:40px;color:#7d716b;margin:0 10px}\n.visite .para .n{display:block;font:24px/1.35 'Homemade Apple',cursive;color:#F2A0B8;margin-top:18px;transform:rotate(-2deg);transform-origin:left}\n.visite .para em{font-style:normal;color:#F2A0B8}\n.visite .v-bar{position:absolute;left:64px;bottom:40px;font:11px 'Libre Caslon Text',serif;letter-spacing:.22em;text-transform:uppercase;color:#7d716b;opacity:0}\n.visite .v-bar b{display:inline-block;width:170px;height:1px;background:#3a2e2a;vertical-align:middle;margin:0 12px;position:relative}\n.visite .v-bar b i{position:absolute;left:0;top:0;height:1px;background:#EDE3CF}\n.visite .v-pins{display:none}.visite .pin{position:absolute;transform:translate(-50%,-50%);width:40px;height:40px;border-radius:50%;background:rgba(11,7,8,.85);border:1.5px solid #F2A0B8;color:#F2A0B8;font:500 17px/37px 'Cormorant Garamond',serif;text-align:center;opacity:0;box-shadow:0 0 24px rgba(242,160,184,.45);text-decoration:none}\n.visite .pin span{position:absolute;left:50px;top:0;white-space:nowrap;font:500 24px/37px 'Cormorant Garamond',serif;color:#EDE3CF;text-shadow:0 0 10px #0b0708,0 0 4px #0b0708}\n.visite .pin:hover{background:#F2A0B8;color:#0b0708}\n\n.visite .para{width:430px}\n.visite .slip{position:relative;color:#EDE3CF;font-size:19px;line-height:1.62}\n.visite .slip small{color:#F2A0B8!important}\n.visite .slip .big{color:#F2A0B8!important}\n.visite .slip .num{color:#EDE3CF!important;font-size:56px!important}.visite .slip .num i{color:#8a7d76!important}\n.visite .slip em{color:#F2A0B8!important}\n.visite .slip .n{color:#F2A0B8!important;font-size:20px!important}\n.visite .slip .ini{float:left;height:4.9em;width:auto;margin:.3em .7em .1em 0}\n.visite .obj{position:absolute;left:calc(100% + 34px);top:50%;margin:0;transform:translateY(-50%) rotate(var(--r));pointer-events:none}\n.visite .obj.o1{left:calc(100% + 34px + 22vh);top:78%}\n.visite .obj img{display:block;height:auto;width:auto;max-height:var(--h);max-width:calc(100vw - 640px);filter:grayscale(1) contrast(1.1) drop-shadow(0 18px 24px rgba(0,0,0,.7))}\n.visite .obj figcaption{margin-top:10px;font:9px/1.5 'Libre Caslon Text',serif;letter-spacing:.16em;text-transform:uppercase;color:#b9ada4;max-width:200px}\n.visite .obj figcaption b{display:block;font:500 24px/1 'Cormorant Garamond',serif;color:#F2A0B8;letter-spacing:0;margin-bottom:3px}\n.visite .v-skip{color:#F2A0B8;text-decoration:none;margin-right:26px;pointer-events:auto;border-bottom:1px solid rgba(242,160,184,.4)}\n@media (max-width:760px){.visite .v-bar{font-size:0}.visite .v-bar .v-skip{font-size:11px}.visite .para{width:auto}.visite .slip{font-size:16px}.visite .slip .ini{height:4.2em}.visite .obj{left:auto;right:0;top:auto;bottom:calc(100% + 18px);transform:rotate(var(--r))}.visite .obj img{max-height:calc(var(--h) * .55);max-width:60vw}.visite .obj.o1{left:0;right:auto;top:auto}.visite .obj figcaption{max-width:140px}}\n.visite-credits{width:100vw;margin-left:calc(50% - 50vw);background:#0b0708;padding:18px 64px 40px;box-sizing:border-box;font:11px/1.7 'Libre Caslon Text',serif;color:#7d716b;letter-spacing:.02em}\n@media (max-width:760px){\n .visite .v-veil{background:linear-gradient(0deg,rgba(11,7,8,.96) 0,rgba(11,7,8,.85) 38%,rgba(11,7,8,0) 62%)}\n .visite .para{left:22px;right:22px;width:auto;top:auto;bottom:70px;transform:none;font-size:17px}\n .visite .para .big{font-size:46px}.visite .para .num{font-size:58px}.visite .para .n{font-size:19px}\n .visite .v-bar{left:22px;bottom:28px}.visite .v-bar b{width:110px}\n .visite .pin{width:28px;height:28px;font-size:13px;line-height:25px}.visite .pin span{display:none}\n .visite-credits{padding:16px 22px 32px}\n}\n"; document.head.appendChild(css);
  var sec = document.createElement("section"); sec.className = "visite";
  sec.innerHTML = '<div class="st"><div class="v-veil"></div><div class="v-ui"><div class="v-paras"></div><div class="v-pins"></div><div class="v-bar"><a class="v-skip" href="#">skip the walk &darr;</a>the entrance <b><i class="v-barI"></i></b> the sky</div></div></div>';
  var intro = document.createElement("div"); intro.className = "visite-intro";
  intro.innerHTML = '<div class="bigI">I</div> <div class="img"></div><div class="dots"></div><div class="grain"></div> <div class="rh"><span>the witching hour &nbsp;/&nbsp; vol. i</span><span>a letter to the midnight coven</span><span>folio i — ii &nbsp;/&nbsp; est. 2026</span></div> <div class="reg" style="left:20px;top:20px"></div><div class="reg" style="right:20px;top:20px"></div><div class="reg" style="left:20px;bottom:20px"></div><div class="reg" style="right:20px;bottom:20px"></div> <div class="G"><img src="' + IMG + 'initG.webp" alt="G"></div> <div class="t1">ather</div><div class="t2">round,</div> <div class="t3">coven</div> <div class="scat"><span class="q">“</span> <span style="left:6%;top:0">ok so</span><span style="left:60%;top:8%">this blog</span><span style="left:28%;top:19%">kind of</span><span style="left:72%;top:28%">exists</span> <span style="left:2%;top:40%">because of</span><span class="p" style="left:50%;top:51%">a boy</span><span style="left:20%;top:63%">in my class</span><span style="left:58%;top:74%">when i was</span><span class="p" style="left:36%;top:88%">eleven.</span> </div> <div class="lbl">inside, in order of appearance</div> <div class="cat"> <figure style="left:0;bottom:0"><img src="' + IMG + 'mandrake.png" style="height:min(24vh,215px);transform:rotate(-4deg)"><figcaption style="left:96%;top:0"><b>01</b>mandrake, Fuchs\' herbal, 1543</figcaption></figure> <figure style="left:29%;bottom:5vh"><img src="' + IMG + 'mortar.webp" style="height:min(12vh,110px);transform:rotate(3deg)"><figcaption style="left:8px;top:calc(100% + 10px)"><b>02</b>apothecary\'s mortar</figcaption></figure> <figure style="left:52%;bottom:0"><img src="' + IMG + 'sawyer.webp" style="height:min(23vh,205px);transform:rotate(2deg)"><figcaption style="left:100%;top:30%"><b>03</b>Elizabeth Sawyer, executed 1621</figcaption></figure> </div> <div class="n">come in, the door is open</div> <div class="col" style="display:none"><b>Fig. i.</b> A boy at his desk, engraving, Wellcome Collection. The initial G comes from a book printed in 1590. Everything you are about to see is real: herbals, woodcuts, trial books.</div> <div class="cap">fig. i &nbsp;a boy at his desk &nbsp;·&nbsp; initial g, 1590</div> <div class="fo l">i</div><div class="fo r">ii</div>';
  new IntersectionObserver(function (es) { if (es[0].isIntersecting) intro.classList.add("vu"); }, {threshold: .25}).observe(intro);
  var hero = b.querySelector(".plan3d"); if (hero && hero.nextSibling) b.insertBefore(sec, hero.nextSibling); else b.insertBefore(sec, b.firstChild); b.insertBefore(intro, sec);
  var cr = document.createElement("div"); cr.className = "visite-credits"; cr.innerHTML = "Images: engraving of a boy at his desk, an ancient mortar from Apothecaries' Hall, the Malleus maleficarum (Lyon, 1669) and Daemonologie (London, 1603) title pages, Wellcome Collection, CC BY 4.0 · mandrake from Leonhart Fuchs, New Kre&uuml;terbuch, 1543 · Elizabeth Sawyer, engraving, 1794 · Reginald Scot, The Discoverie of Witchcraft, 1584 · Matthew Hopkins, The Discovery of Witches, 1647 · torture of accused witches, 1577 · John William Waterhouse, The Magic Circle, 1886 · computer: photo by Thomas Kaiser, CC BY-SA 3.0, cut out and with the Wikipedia page on screen · initial G from a 1590 book at Penn Libraries, photo by kladcat, CC BY 2.0 · all via Wikimedia Commons."; sec.parentNode.insertBefore(cr, sec.nextSibling);
  var ST = sec.querySelector(".st"); ST.querySelector(".v-skip").addEventListener("click", function (e) { e.preventDefault(); var r = sec.getBoundingClientRect(); window.scrollTo({top: scrollY + r.bottom - innerHeight * .2, behavior: "smooth"}); });
  Promise.all([import("https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js")].concat(FP)).then(async function (arr) { const THREE = arr[0];
    const api = await (async function () {


const Q = new URLSearchParams("");
const mobile = innerWidth < 760; const VW = () => ST.clientWidth, VH = () => ST.clientHeight;
// letter, one stop per paragraph: [plan x, plan y] the camera looks at, then html
const STOPS = [
 [[285,352], `<small>the entrance</small>Eleven years old, a classroom, a boy.<span class="n">this is where it starts</span>`],
 [[295,262], `<small>the hall</small>He started calling me a <em>witch</em>. I never found out why. It just stuck for a while.`],
 [[218,250], `<small>room vii</small>I remember going home that day and getting on the family computer to look it up, because I wanted to know what he meant. What did I have in common with witches?`],
 [[215,180], `<small>room v</small><span class="num">40,000<i>to</i>60,000</span>I ended up on the Wikipedia page. I was expecting cartoons. What I actually found was history. In Europe, between the 1400s and the 1700s, something like 40,000 to 60,000 people were executed as witches, and most of them were women.`],
 [[110,192], `<small>the west terrace</small>A lot of them were poor, or old, or widowed, or living alone. Some were healers or midwives. Sometimes a neighbour just had a grudge.`],
 [[213,110], `<small>room i</small>I was eleven so I didn't have the words for it, but I got the idea. Calling a woman a witch was a way of saying she didn't belong.<span class="n">91 lights at Vardø, one for each person executed</span>`],
 [[375,125], `<small>room ii</small>If that's what a witch was, fine,<span class="big">I was one.</span>`],
 [[485,192], `<small>the east terrace</small>I stopped hiding from the word and started saying it myself. And I kept reading. Myths, the witch trials, films, books, music. Years of it.`],
 [[375,225], `<small>room vi</small>This blog is where I want to share everything I've learned about witches, and the real women behind the stories.`],
 [[295,205], `<small>the long corridor</small>The blog is a house with lots of rooms if you want to look around: tales, plants, tarot, films, the sky and sabbats, and more to come.`],
 [[295,205], `<span class="big">the midnight coven</span>Welcome to the midnight coven. My asks are open (I call them <em>ravens</em> here), ask me anything.`],
];
const ROOMS = [["I","the grimoire"],["II","the tales"],["III","the arcana"],["IV","the altar"],["V","the kitchen"],["VI","the library"],["VII","the magic lantern"],["VIII","the sky"]];
const ROOMPOS = [[213,125],[375,125],[105,175],[485,175],[213,192],[375,192],[213,260],[375,260]];
const P = (x, y) => new THREE.Vector3((x - 300) / 10, 0, (y - 205) / 10);
const renderer = new THREE.WebGLRenderer({antialias:true, alpha:true});
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5)); renderer.setSize(VW(), VH());
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.25;
ST.prepend(renderer.domElement);
const scene = new THREE.Scene(); scene.fog = new THREE.FogExp2(0x0b0708, 0.015);
const cam = new THREE.PerspectiveCamera(mobile ? 58 : 42, VW() / VH(), 0.1, 400);
// stone: dressed blocks, drawn once, repeated in world units
const sc = document.createElement("canvas"); sc.width = sc.height = 512; const sx = sc.getContext("2d");
sx.fillStyle = "#c9bfae"; sx.fillRect(0, 0, 512, 512);
for (let r = 0; r < 8; r++) { let x = (r % 2) * -64; while (x < 512) { const w = 120 + Math.random() * 90; const v = 214 + Math.random() * 16 | 0; sx.fillStyle = `rgb(${v},${v - 3},${v - 7})`; sx.fillRect(x + 2, r * 64 + 2, w - 4, 60); x += w; } }
const id = sx.getImageData(0, 0, 512, 512); for (let i = 0; i < id.data.length; i += 4) { const n = (Math.random() - .5) * 22; id.data[i] += n; id.data[i + 1] += n; id.data[i + 2] += n; } sx.putImageData(id, 0, 0);
const stoneTex = new THREE.CanvasTexture(sc); stoneTex.colorSpace = THREE.SRGBColorSpace; stoneTex.wrapS = stoneTex.wrapT = THREE.RepeatWrapping; stoneTex.anisotropy = 8;
const bumpTex = new THREE.CanvasTexture(sc); bumpTex.wrapS = bumpTex.wrapT = THREE.RepeatWrapping;
const STONE = (c) => new THREE.MeshStandardMaterial({color: c, map: stoneTex, bumpMap: bumpTex, bumpScale: .8, roughness: .9});
function UVW(g) { // box uvs in world units (1 texture = 4 units)
  g.computeBoundingBox(); const p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) { const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)); const u = ax > .5 ? p.getZ(i) : p.getX(i), v = ay > .5 ? p.getZ(i) : p.getY(i); uv.setXY(i, u / 4, v / 4); }
}
// floor: the engraving itself
const tex = new THREE.TextureLoader().load(IMG + "plan_floor_hd.webp"); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
const floorMat = new THREE.MeshStandardMaterial({map: tex, emissiveMap: tex, emissive: 0xffffff, emissiveIntensity: 1, roughness: .95});
const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 42), floorMat); floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, 0.5); floor.receiveShadow = true; scene.add(floor);
// ink sweep: the engraving appears from left to right through a soft alpha mask
const cv = document.createElement("canvas"); cv.width = 1024; cv.height = 4; const cx2 = cv.getContext("2d"); const gr2 = cx2.createLinearGradient(0, 0, 1024, 0);
gr2.addColorStop(0, "#fff"); gr2.addColorStop(.45, "#fff"); gr2.addColorStop(.55, "#000"); gr2.addColorStop(1, "#000"); cx2.fillStyle = gr2; cx2.fillRect(0, 0, 1024, 4);
const am = new THREE.CanvasTexture(cv); am.wrapS = THREE.ClampToEdgeWrapping; floorMat.alphaMap = am; floorMat.transparent = true; floorMat.depthWrite = false;
const ground = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshBasicMaterial({color: 0x0b0708, toneMapped: false})); ground.rotation.x = -Math.PI / 2; ground.position.y = -0.02; ground.visible = false;
// walls
const stone = STONE(0xd9d4cc);
const low = STONE(0xcfc9bf);
const walls = []; const entrance = P(295, 380);
function seg(x1, y1, x2, y2, h = 3.8, th = .62, mat = stone) {
  const a = P(x1, y1), b = P(x2, y2); const len = a.distanceTo(b); if (len < .05) return;
  const m = new THREE.Mesh(new THREE.BoxGeometry(len + th * .6, h, th), mat);
  m.geometry.translate(0, h / 2, 0); m.position.copy(a).lerp(b, .5); m.rotation.y = -Math.atan2(b.z - a.z, b.x - a.x);
  m.castShadow = true; m.receiveShadow = true; m.scale.y = .001; UVW(m.geometry); scene.add(m);
  walls.push({m, d: m.position.distanceTo(entrance)});
}
function door(x1, y1, x2, y2, gaps, h, th, mat) { // straight wall with door gaps (centers along the wall, px)
  const horiz = y1 === y2; let s = horiz ? x1 : y1; const e = horiz ? x2 : y2;
  for (const g of gaps.concat([[e + 999, 0]])) { const gs = g[0] - g[1] / 2; if (gs > s) horiz ? seg(s, y1, Math.min(gs, e), y1, h, th, mat) : seg(x1, s, x1, Math.min(gs, e), h, th, mat); s = g[0] + g[1] / 2; if (s >= e) break; }
}
const D = 16;
door(160, 84, 428, 84, [[295, 22]]); door(160, 84, 160, 301, [[125, 10], [192, 10], [260, 10]]); door(428, 84, 428, 301, [[125, 10], [192, 10], [260, 10]]);
door(160, 301, 428, 301, [[295, 30]]);
door(267, 84, 267, 301, [[125, D], [192, D], [260, D]]); door(322, 84, 322, 301, [[125, D], [192, D], [260, D]]);
door(160, 166, 267, 166, [[230, D]]); door(322, 166, 428, 166, [[360, D]]); door(160, 219, 267, 219, [[200, D]]); door(322, 219, 428, 219, [[390, D]]);
seg(239, 84, 239, 125); seg(349, 84, 349, 125);
door(405, 301, 405, 365, [[333, 14]]); seg(405, 365, 473, 365); seg(473, 270, 473, 365); seg(428, 270, 473, 270);
seg(267, 301, 267, 333); seg(322, 301, 322, 333); door(200, 333, 405, 333, [[295, 30]], 3.4);
function ring(cx, cy, r, h = 6.6, a0 = 0, a1 = Math.PI * 2, n = 18, th = .62, mat = stone, rx = null) {
  for (let i = 0; i < n; i++) { const t0 = a0 + (a1 - a0) * i / n, t1 = a0 + (a1 - a0) * (i + 1) / n; seg(cx + (rx || r) * Math.cos(t0), cy + r * Math.sin(t0), cx + (rx || r) * Math.cos(t1), cy + r * Math.sin(t1), h, th, mat); }
}
ring(145, 64, 24, 5.6, 0.4, Math.PI * 2 - 0.2); ring(150, 316, 24, 5.6, 0.2, Math.PI * 2 - 0.4);
const dt = [[440, 34], [468, 62], [440, 90], [412, 62]]; for (let i = 0; i < 4; i++) seg(...dt[i], ...dt[(i + 1) % 4], 5.6);
ring(160, 192, 70, 1.3, Math.PI / 2, Math.PI * 1.5, 24, .4, low, 108); ring(428, 192, 70, 1.3, -Math.PI / 2, Math.PI / 2, 24, .4, low, 118);
for (let k = 0; k < 9; k++) { const y = 340 + k * 8; seg(262 - k * 3, y, 330 + k * 3, y, Math.max(.15, 1.6 - k * .17), .7, low); }
// candles: small flame + warm light per room
const candles = [];
ROOMPOS.forEach((p, i) => {
  const pos = P(p[0], p[1]);
  const L = new THREE.PointLight(0xffd2b0, 0, 16, 1.6); L.position.set(pos.x, 2.4, pos.z); L.castShadow = false; scene.add(L);
  const fl = new THREE.Mesh(new THREE.SphereGeometry(.16, 12, 8), new THREE.MeshBasicMaterial({color: 0xffd7a0, transparent: true, opacity: 0})); fl.scale.y = 1.8; fl.position.set(pos.x, 1.3, pos.z); scene.add(fl);
  const st = new THREE.Mesh(new THREE.CylinderGeometry(.13, .15, 1.1, 10), new THREE.MeshStandardMaterial({color: 0xf2ead8, roughness: .6})); st.position.set(pos.x, .55, pos.z); st.scale.y = .001; scene.add(st);
  candles.push({L, fl, st, pos});
});
const moon = new THREE.DirectionalLight(0xd8c4c8, 0); moon.position.set(-30, 50, -20); moon.castShadow = true; moon.shadow.mapSize.set(2048, 2048);
Object.assign(moon.shadow.camera, {left: -40, right: 40, top: 40, bottom: -40}); scene.add(moon);
const amb = new THREE.HemisphereLight(0x50404a, 0x0b0708, 0); scene.add(amb);
// candle glow sprites
const gc = document.createElement("canvas"); gc.width = gc.height = 128; const gx = gc.getContext("2d"); const rg = gx.createRadialGradient(64, 64, 0, 64, 64, 64);
rg.addColorStop(0, "rgba(255,220,170,1)"); rg.addColorStop(.2, "rgba(255,170,90,.55)"); rg.addColorStop(1, "rgba(255,120,40,0)"); gx.fillStyle = rg; gx.fillRect(0, 0, 128, 128);
const glowT = new THREE.CanvasTexture(gc);
candles.forEach(c => { const s = new THREE.Sprite(new THREE.SpriteMaterial({map: glowT, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false})); s.scale.set(2.2, 2.2, 1); s.position.set(c.pos.x, 1.35, c.pos.z); scene.add(s); c.glow = s; });
if (!Q.has('noobj')) {
// ---- objects in the rooms: real engravings, prints and photos, cut out like a paper theatre ----
const TL = new THREE.TextureLoader(); const ld = (f) => { const t = TL.load(f); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const W = (x, y) => P(x, y); const mstd = (o) => new THREE.MeshStandardMaterial(Object.assign({roughness: .9}, o));
function lamp(x, y, k = 6) { const p = W(x, y); const fl = new THREE.PointLight(0xfff0e0, k, 7, 1.8); fl.position.set(p.x + 1, 3.2, p.z + 1.8); scene.add(fl); }
// a real print lying on the floor, slightly curled
function print(file, x, y, w, ry, aspect, lift = .03) {
  const g = new THREE.PlaneGeometry(w, w * aspect, 12, 12); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const u = p.getX(i) / w; p.setZ(i, .05 * Math.pow(Math.abs(u) * 2, 3)); } g.computeVertexNormals();
  const m = new THREE.Mesh(g, mstd({map: ld(file), side: THREE.DoubleSide})); m.rotation.x = -Math.PI / 2; m.receiveShadow = true;
  const grp = new THREE.Group(); grp.add(m); const q = W(x, y); grp.position.set(q.x, lift, q.z); grp.rotation.y = ry; scene.add(grp); lamp(x, y, 4);
}
// a cut-out standing upright on a small wooden foot, turned towards the camera
function stand(file, x, y, h, aspect, ry = -.3, glow = 0) {
  const w = h / aspect; const g = new THREE.PlaneGeometry(w, h); g.translate(0, h / 2, 0);
  const mat = mstd({map: ld(file), alphaTest: .5, side: THREE.DoubleSide, roughness: .95}); if (glow) { mat.emissive = new THREE.Color(0xffffff); mat.emissiveMap = mat.map; mat.emissiveIntensity = glow; }
  const m = new THREE.Mesh(g, mat); m.castShadow = true; m.customDepthMaterial = new THREE.MeshDepthMaterial({depthPacking: THREE.RGBADepthPacking, map: mat.map, alphaTest: .5});
  const foot = new THREE.Mesh(new THREE.BoxGeometry(w * .35, .12, .35), mstd({color: 0x4a3222})); foot.position.set(0, .06, -.12); foot.castShadow = true;
  const grp = new THREE.Group(); grp.add(m, foot); const q = W(x, y); grp.position.set(q.x, 0, q.z); grp.rotation.y = ry; scene.add(grp); lamp(x, y, 5); return grp;
}
// I. entrance: a boy at his school desk

// II. hall: nothing on the floor
// III. room vii: the family computer, the Wikipedia page on its screen
// (computer cut-out removed)
// IV. room v: the trial woodcuts, scattered on the floor
// V. west terrace: healers and midwives, an apothecary's mortar and a mandrake from Fuchs' herbal (1543)
// (mortar and mandrake cut-outs removed)
// VI. room i: Vardø, ninety-one small lights in a row
{ const g = new THREE.Group(); const bulbM = new THREE.MeshBasicMaterial({color: 0xffe6b0, toneMapped: false});
  for (let i = 0; i < 91; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(.055, 8, 6), bulbM); b.position.set(-4.5 + i * .1, 1.7, 0); g.add(b); }
  const gl = new THREE.Mesh(new THREE.PlaneGeometry(9.6, 1.2), new THREE.MeshBasicMaterial({map: glowT, color: 0xffb070, transparent: true, opacity: .55, blending: THREE.AdditiveBlending, depthWrite: false})); gl.position.set(0, 1.7, .02); gl.scale.y = .6; g.add(gl);
  const q = W(213, 90); g.position.set(q.x, 0, q.z); scene.add(g); }
// VII. room ii: the Magic Circle, on the floor, inside a chalk circle
// VIII. east terrace: years of reading, the old books on witches themselves
// IX. room vi: one of the real women behind the stories, Elizabeth Sawyer, executed in 1621
// (Sawyer cut-out removed)
}
// final state of the opening: everything built and lit
walls.forEach(w => w.m.scale.y = 1); candles.forEach(c => c.st.scale.y = 1);
floorMat.alphaMap = null; floorMat.emissiveIntensity = .3; floorMat.needsUpdate = true;
amb.intensity = 1.5; amb.color.set(0x9a95a0); moon.color.set(0xeae6ee); moon.intensity = 1.7;
if (mobile) scene.rotation.y = Math.PI / 2;
const ROT = v => v.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), scene.rotation.y);
// camera path: looks follow the stops, camera floats behind and above, side alternating a little
const looks = [], poss = [];
STOPS.forEach((s, i) => {
  const L = P(...s[0]); let pos;
  if (i >= STOPS.length - 2) { const last = i === STOPS.length - 1; L.copy(P(295, last ? 120 : 150)); L.y = .8; pos = P(295, last ? 300 : 318).add(new THREE.Vector3(last ? 0 : -1.5, last ? 13 : 11, 0)); }
  else { const side = (i % 2 ? 1 : -1) * 3; pos = L.clone().add(i === 0 ? new THREE.Vector3(1, 15, 15) : new THREE.Vector3(side - 1.5, i < 2 ? 10 : 10.5, i < 2 ? 10 : 8.5)); L.y = 0.6; L.z -= i < 2 ? 4 : 1.5; }
  looks.push(ROT(L)); poss.push(ROT(pos));
});
// start from the opening's camera
const startPos = poss[0].clone().add(ROT(new THREE.Vector3(0, 7, 9))), startLook = looks[0].clone();
const posC = new THREE.CatmullRomCurve3([startPos, ...poss], false, "centripetal", .5), lookC = new THREE.CatmullRomCurve3([startLook, ...looks], false, "centripetal", .5);
// text
const OBJ = {1: [["hopkins.webp", 40, "01", "Matthew Hopkins, Witch Finder General, 1647"]], 2: [["crt.webp", 30, "02", "the family computer"]], 3: [["woodcut.jpg", 34, "03", "torture of accused witches, 1577"]], 4: [["mandrake.png", 36, "04", "mandrake, Fuchs' herbal, 1543"], ["mortar.webp", 15, "05", "apothecary's mortar"]], 6: [["waterhouse.jpg", 44, "06", "J. W. Waterhouse, The Magic Circle, 1886"]], 7: [["malleus.jpg", 34, "07", "Malleus maleficarum, 1669"], ["daemon.jpg", 30, "08", "Daemonologie, 1603"]], 8: [["sawyer.webp", 40, "09", "Elizabeth Sawyer, executed 1621"]]};
const deckle = () => { const pts = []; const n = 26; for (let i = 0; i <= n; i++) pts.push(`${(i / n * 100).toFixed(1)}% ${(Math.random() * 1.6).toFixed(2)}%`); for (let i = 0; i <= n; i++) pts.push(`${(100 - Math.random() * 1.2).toFixed(2)}% ${(i / n * 100).toFixed(1)}%`); for (let i = n; i >= 0; i--) pts.push(`${(i / n * 100).toFixed(1)}% ${(100 - Math.random() * 1.6).toFixed(2)}%`); for (let i = n; i >= 0; i--) pts.push(`${(Math.random() * 1.2).toFixed(2)}% ${(i / n * 100).toFixed(1)}%`); return `polygon(${pts.join(",")})`; };
const parasEl = ST.querySelector(".v-paras"); STOPS.forEach((s, j) => { const objs = (OBJ[j] || []).map((o, k) => `<figure class="obj o${k}" style="--h:${o[1]}vh;--r:${k ? -4 : 3}deg"><img src="${IMG + o[0]}" alt=""><figcaption><b>${o[2]}</b>${o[3]}</figcaption></figure>`).join("");
  let h = s[1]; let i = h.indexOf("</small>"); i = i < 0 ? 0 : i + 8; for (const sk of ['<span class="num">', '<span class="big">']) if (h.startsWith(sk, i)) i = h.indexOf("</span>", i) + 7;
  const L = h[i]; if ("EHIATW".includes(L)) h = h.slice(0, i) + `<img class="ini" src="${IMG}ini${L}.png" alt="${L}">` + h.slice(i + 1);
  parasEl.insertAdjacentHTML("beforeend", `<div class="para"><div class="slip">${h}</div>${objs}</div>`); });
const paraEls = [...parasEl.children];
const pinsEl = ST.querySelector(".v-pins"); ROOMS.forEach((r, j) => pinsEl.insertAdjacentHTML("beforeend", `<a class="pin" href="${LINKS[j]}">${r[0]}<span>${r[1]}</span></a>`)); const pinEls = [...pinsEl.children];
const sm = t => t * t * (3 - 2 * t), cl = (a, b, t) => Math.min(1, Math.max(0, (t - a) / (b - a)));
const N = STOPS.length;
// progress p in [0, N+1]: start -> stop 0 during [0,1]; stop j held during [j+1, j+1.55], then travel to j+1
window.__frame = function (p, time = 0) {
  const i = Math.floor(p), f = p - i;
  const k = Math.min(1, p < 1 ? sm(Math.max(0, p)) / N : (i + sm(cl(.55, 1, f))) / N);
  cam.position.copy(posC.getPoint(k)); cam.lookAt(lookC.getPoint(k));
  const hv = sm(cl(N - 1.45, N - 1, p)); if (!mobile) cam.setViewOffset(VW(), VH(), -VW() * (.15 + .04 * hv), -VH() * .04 * hv, VW(), VH()); else cam.setViewOffset(VW(), VH(), 0, VH() * .14 * hv, VW(), VH());
  candles.forEach((c, j) => { const fl = 1 + .12 * Math.sin(time * 13 + j * 2) + .08 * Math.sin(time * 29 + j); c.L.intensity = 17 * fl; c.fl.material.opacity = 1; c.glow.material.opacity = .85 * fl; });
  const high = sm(cl(N - 1.45, N - 1, p)); scene.fog.density = .015 * (1 - high * .5) + .002;
  renderer.render(scene, cam);
  ST.querySelector(".v-veil").style.opacity = sm(cl(0, .6, p));
  paraEls.forEach((e, j) => { const o = sm(cl(j + .75, j + 1, p)) * (j === N - 1 ? 1 : 1 - sm(cl(j + 1.6, j + 1.75, p))); e.style.opacity = o; e.style.filter = o > .01 && o < .99 ? `blur(${(1 - o) * 4}px)` : "none"; });
  ST.querySelector(".v-bar").style.opacity = sm(cl(.5, 1, p)) * .9; ST.querySelector(".v-barI").style.width = Math.min(100, p / N * 100) + "%";
  pinEls.forEach((e, j) => { const v = ROT(P(...ROOMPOS[j])); v.y = 3.4; v.project(cam); e.style.left = (v.x * .5 + .5) * VW() + "px"; e.style.top = (-v.y * .5 + .5) * VH() + "px"; e.style.opacity = sm(cl(N - 1.25 + j * .03, N - 1 + j * .03, p)); });
};
return {frame: window.__frame, resize() { renderer.setSize(VW(), VH()); cam.aspect = VW() / VH(); cam.updateProjectionMatrix(); }, N: STOPS.length};

    })();
    const N = api.N, SLICES = N + 1;
    function size() { sec.style.height = (SLICES * 50 + 100) + "vh"; ST.style.height = innerHeight + "px"; api.resize(); }
    size();
    let p = 0, target = 0, raf = 0, t0 = performance.now();
    function measure() { const r = sec.getBoundingClientRect(); const run = r.height - innerHeight; const y = Math.min(Math.max(-r.top, 0), Math.max(run, 0)); target = run > 0 ? y / run * SLICES : 0; return r.top < innerHeight && r.bottom > 0; }
    function tick(now) { const vis = measure(); p += (target - p) * .12; if (Math.abs(target - p) < .001) p = target; api.frame(p, (now - t0) / 1000);
      ST.querySelectorAll(".pin").forEach(function (e) { e.style.pointerEvents = +e.style.opacity > .5 ? "auto" : "none"; });
      raf = vis ? requestAnimationFrame(tick) : 0; }
    function wake() { if (!raf) raf = requestAnimationFrame(tick); }
    addEventListener("scroll", wake, {passive: true}); addEventListener("resize", function () { size(); wake(); });
    document.fonts && document.fonts.ready.then(wake);
    wake();
  });
})();
