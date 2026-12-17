/* the magic lantern : the girls who ate the apple (Forbidden Fruits, 2026).
   Une nature morte hollandaise en 3D qui pourrit pendant la lecture, puis bascule dans le rose du film. */
(function () {
  var me = document.currentScript && document.currentScript.src || "";
  var ID = (me.match(/[?&]id=(\d+)/) || [])[1] || window.FRUITS_ID || "836283405704495104";
  var b = ID ? document.getElementById("p" + ID) : document.querySelector("[data-fruits]");
  if (!b || b.querySelector(".ff-w")) return;
  var BASE = me.replace(/site\/fruits\.js.*$/, "");
  var c = b.querySelector(".corps"); if (c) c.style.display = "none";
  var h2 = b.querySelector("h2"); if (h2) h2.style.display = "none";
  var une = b.querySelector(":scope > .une"); if (une) une.style.display = "none";
  for (var an = b; an && an !== document.body; an = an.parentElement) { var ov = getComputedStyle(an); if (/(hidden|auto|scroll)/.test(ov.overflowX + ov.overflowY)) { an.style.overflow = "visible"; an.style.overflowX = "clip"; } }

  var F = "https://cdn.jsdelivr.net/npm/@fontsource/";
  [["EB Garamond", "eb-garamond/files/eb-garamond-latin-400-normal.woff2", "400"], ["EB Garamond", "eb-garamond/files/eb-garamond-latin-500-normal.woff2", "500"], ["Princess Sofia", "princess-sofia/files/princess-sofia-latin-400-normal.woff2", "400"], ["Homemade Apple", "homemade-apple/files/homemade-apple-latin-400-normal.woff2", "400"], ["Courier Prime", "courier-prime/files/courier-prime-latin-400-normal.woff2", "400"], ["Permanent Marker", "permanent-marker/files/permanent-marker-latin-400-normal.woff2", "400"]].forEach(function (f) { try { var ff = new FontFace(f[0], "url(" + F + f[1] + ")", { weight: f[2] }); ff.load().then(function (x) { document.fonts.add(x); }); } catch (e) { } });

  var INK = "#0a0607", IV = "#EDE3CF", PK = "#F2A0B8", GR = "#9a8d85";
  var css = document.createElement("style");
  css.textContent = [
    "#p" + ID + " > .une{display:none!important}",
    ".ff-w{position:relative;width:100vw;margin-left:calc(50% - 50vw);background:" + INK + ";color:" + IV + ";font-family:'EB Garamond',serif;box-sizing:border-box}",
    ".ff-w *{box-sizing:border-box}",
    ".ff-scene{position:relative}",
    ".ff-w .hand{font-family:'Homemade Apple',cursive;color:" + PK + "}",
    ".ff-w .sc{font:500 12px/1.4 'EB Garamond',serif;letter-spacing:.32em;text-transform:uppercase;color:" + GR + "}",
    ".ff-stage{position:sticky;top:0;height:100vh;margin-bottom:-100vh;overflow:hidden;z-index:0}",
    ".ff-stage canvas{position:absolute;inset:0;width:100%!important;height:100%!important;display:block}",
    ".ff-stage .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 50%,transparent 45%,rgba(10,6,7,.7) 100%)}",
    ".ff-stage .grain{position:absolute;inset:0;pointer-events:none;opacity:.16;mix-blend-mode:overlay;background-image:url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")}",
    ".ff-stage .load{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-size:20px;transition:opacity 1s}",
    ".ff-stage .room{position:absolute;right:52px;top:30px;pointer-events:none}",
    // le cartel de musée qui change avec l'état des fruits
    ".ff-stage .cartel{position:absolute;left:50%;bottom:30px;transform:translateX(-50%);text-align:center;white-space:nowrap;pointer-events:none}",
    ".ff-stage .cartel b{display:block;font:400 26px/1 'Princess Sofia',serif;color:" + PK + ";margin-bottom:4px}",
    ".ff-stage .cartel span{font:400 15px/1.4 'EB Garamond',serif;color:" + IV + ";opacity:.75}",
    ".ff-flow{position:relative;z-index:1;pointer-events:none}",
    ".ff-sec{min-height:175vh;padding:28vh 0 40vh;display:flex;position:relative}",
    ".ff-sec.r{justify-content:flex-end}",
    // texte sans cadre : une colonne posée sur une ombre douce
    ".ff-col{pointer-events:auto;width:min(500px,90vw);margin:0 7vw;position:relative;text-shadow:0 1px 18px rgba(10,6,7,.9)}",
    ".ff-col:before{content:'';position:absolute;inset:-70px -90px;z-index:-1;background:radial-gradient(ellipse at 50% 45%,rgba(10,6,7,.88) 35%,rgba(10,6,7,0) 72%);pointer-events:none}",
    ".ff-col .lat{display:block;margin-bottom:6px}",
    ".ff-col .fr{display:block;font:400 22px/1 'Homemade Apple',cursive;color:" + PK + ";margin:0 0 20px;transform:rotate(-2deg);transform-origin:left}",
    ".ff-col h3{margin:0 0 22px;font:400 58px/.95 'Princess Sofia',serif;color:" + PK + "}",
    ".ff-col p{margin:0 0 15px;font-size:19px;line-height:1.62;color:" + IV + "}",
    ".ff-col p.first:first-letter{float:left;font:400 82px/.8 'Princess Sofia',serif;color:" + PK + ";padding:6px 10px 0 0}",
    ".ff-col .note{display:block;margin:24px 0 0;font-size:16px;transform:rotate(-3deg);transform-origin:left;line-height:1.7}",
    ".ff-col .gloss{display:flex;gap:26px;margin:22px 0 6px;flex-wrap:wrap}",
    ".ff-col .gloss span{font:400 17px 'Homemade Apple',cursive;color:" + PK + "}",
    ".ff-col .gloss em{font-style:normal;display:block;font:500 11px 'EB Garamond',serif;letter-spacing:.24em;text-transform:uppercase;color:" + GR + ";margin-top:4px}",
    ".ff-col blockquote{margin:22px 0 18px;padding:0;font:400 30px/1.15 'Princess Sofia',serif;color:" + PK + "}",
    ".ff-col blockquote small{display:block;margin-top:10px;font:500 12px 'EB Garamond',serif;letter-spacing:.3em;text-transform:uppercase;color:" + GR + "}",
    ".ff-hero{height:100vh;position:relative;pointer-events:none}",
    ".ff-hero .top{position:absolute;left:52px;right:52px;top:30px;display:flex;justify-content:space-between}",
    ".ff-hero h1{position:absolute;left:52px;top:18vh;margin:0;font:400 min(14vh,140px)/.86 'Princess Sofia',serif;color:" + PK + ";text-shadow:0 4px 40px rgba(0,0,0,.7)}",
    ".ff-hero h1 span{display:block;padding-left:min(10vw,160px)}",
    ".ff-hero .n1{position:absolute;left:56px;top:calc(18vh + min(30vh,300px));font-size:18px;transform:rotate(-2deg)}",
    ".ff-hero .cue{position:absolute;left:52px;bottom:8vh;font:400 20px 'EB Garamond',serif;color:" + GR + "}",
    ".ff-end{position:relative;z-index:2;background:linear-gradient(180deg,rgba(10,6,7,0),#0a0607 40%);padding:14vh 52px 12vh;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,560px);gap:6vw}",
    ".ff-end h3{margin:0;font:400 min(11vh,110px)/.9 'Princess Sofia',serif;color:" + PK + "}",
    ".ff-end .q{font:400 36px/1.22 'Princess Sofia',serif;color:" + PK + ";margin:0}",
    ".ff-end .hand{display:block;margin-top:24px;font-size:17px;transform:rotate(-2deg)}",
    ".ff-src{position:relative;z-index:2;background:#0a0607;padding:0 52px 14vh;columns:2 360px;column-gap:56px;font-size:14.5px;line-height:1.6;color:" + GR + "}",
    ".ff-src h4{column-span:all;margin:0 0 18px;font:400 40px/1 'Princess Sofia',serif;color:" + PK + "}",
    ".ff-src p{margin:0 0 10px;break-inside:avoid}",
    ".ff-src a{color:" + IV + "}",
    // passages 2D : le jour à Free Eden (catalogue rose), la nuit à Paradise (rideau rouge)
    ".ff-film{position:relative;z-index:2;pointer-events:auto}",
    ".ff-film img{display:block;max-width:none}",
    ".ff-film .hand{font-family:'Homemade Apple',cursive;font-weight:400}",
    // A. le catalogue Free Eden
    ".ff-look{background:#160509;color:#EDE3CF;padding:12vh 5vw 14vh;overflow:hidden}",
    ".ff-look:after{content:'';position:absolute;inset:-60px;background:var(--bg) 50% 40%/cover;filter:blur(18px) saturate(1.2) brightness(.42);z-index:0}",
    ".ff-look:before{content:'';position:absolute;inset:0;z-index:1;background:radial-gradient(ellipse at 30% 20%,rgba(22,5,9,0),rgba(22,5,9,.7) 80%);pointer-events:none}",
    ".ff-look .in{position:relative;z-index:2;max-width:1400px;margin:0 auto}",
    ".ff-look .mast{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:1px solid rgba(237,227,207,.35);padding-bottom:14px;margin-bottom:5vh}",
    ".ff-look .logo{font:400 min(11vw,150px)/.8 'Princess Sofia',serif;color:#F2A0B8;text-shadow:0 0 30px rgba(242,160,184,.35)}",
    ".ff-look .issue{font:500 12px/1.6 'EB Garamond',serif;letter-spacing:.3em;text-transform:uppercase;text-align:right}",
    ".ff-look .spread{display:grid;grid-template-columns:1.1fr .9fr;gap:4vw;align-items:start}",
    ".ff-look .hero{position:relative}",
    ".ff-look .hero img{width:100%;aspect-ratio:4/3;object-fit:cover;object-position:50% 40%;box-shadow:0 30px 70px rgba(0,0,0,.6)}",
    ".ff-look .hero .tg{position:absolute;right:-5%;bottom:-6%;width:44%;aspect-ratio:4/5;object-fit:cover;transform:rotate(6deg);box-shadow:0 24px 50px rgba(0,0,0,.6)}",
    ".ff-look .rooms{display:grid;grid-template-columns:.8fr 1.2fr 1.2fr;gap:3vw;margin-top:12vh;align-items:start}",
    ".ff-look .rooms figure{margin:0}",
    ".ff-look .rooms figure:nth-child(2){margin-top:14vh}",
    ".ff-look .rooms figure:nth-child(3){margin-top:4vh}",
    ".ff-look .rooms img{width:100%;display:block;box-shadow:0 30px 70px rgba(0,0,0,.55)}",
    ".ff-look .rooms figure:first-child img{aspect-ratio:3/4;object-fit:cover}",
    ".ff-look .rooms figure:not(:first-child) img{aspect-ratio:16/10;object-fit:cover}",
    ".ff-look .rooms figcaption{margin-top:16px;font:400 18px/1.4 'EB Garamond',serif;color:#d8cbc2}",
    ".ff-look .rooms figcaption b{display:block;font:400 40px/1 'Princess Sofia',serif;color:#F2A0B8;margin-bottom:6px}",
    "@media (max-width:760px){.ff-look .rooms{grid-template-columns:1fr}.ff-look .rooms figure:nth-child(n){margin-top:6vh}}",
    ".ff-look .copy p{font:400 20px/1.6 'EB Garamond',serif;margin:0 0 1em}",
    ".ff-look .copy .kick{font:500 12px/1.4 'EB Garamond',serif;letter-spacing:.3em;text-transform:uppercase;display:block;margin-bottom:18px}",
    ".ff-look .copy .big{font:400 clamp(34px,3.4vw,54px)/1.05 'EB Garamond',serif;color:#fff;margin:30px 0 6px}",
    ".ff-look .copy .src{font:500 11px 'EB Garamond',serif;letter-spacing:.3em;text-transform:uppercase;opacity:.7;display:block;margin-bottom:30px}",
    ".ff-look .list{border-top:1px solid rgba(237,227,207,.35);margin-top:30px}",
    ".ff-look .list div{display:flex;justify-content:space-between;gap:20px;border-bottom:1px solid rgba(237,227,207,.18);padding:12px 0;font:400 18px 'EB Garamond',serif}",
    ".ff-look .list span:last-child{font:400 16px 'Homemade Apple',cursive;color:#F2A0B8}",
    // B. shop the look : une fille, une tenue
    ".ff-shop{background:#1a0510 var(--bg) 50% 50%/cover;color:#EDE3CF;padding:12vh 5vw 14vh}",
    ".ff-shop:before{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(18,4,10,.82),rgba(18,4,10,.55) 40%,rgba(18,4,10,.85))}",
    ".ff-shop .in{position:relative;max-width:1400px;margin:0 auto}",
    ".ff-shop h4{margin:0;font:400 min(9vw,130px)/.85 'Princess Sofia',serif;color:#F2A0B8}",
    ".ff-shop .was{font:400 22px/1.4 'EB Garamond',serif;margin:18px 0 6vh}",
    ".ff-shop .was s{text-decoration-color:#F2A0B8;text-decoration-thickness:2px}",
    ".ff-shop .row{display:grid;grid-template-columns:repeat(4,1fr);gap:2vw}",
    ".ff-shop .look{position:relative}",
    ".ff-shop .look .p{width:100%;aspect-ratio:3/4;object-fit:cover}",
    ".ff-shop .look .o{width:100%;aspect-ratio:1/1;object-fit:cover;display:block;margin-top:1vw}",
    "",
    ".ff-shop .lbl{display:flex;justify-content:space-between;border-top:1px solid rgba(237,227,207,.4);margin-top:16px;padding-top:10px;font:500 12px/1.4 'EB Garamond',serif;letter-spacing:.24em;text-transform:uppercase}",
    ".ff-shop .lbl b{font:400 18px 'Homemade Apple',cursive;letter-spacing:0;text-transform:none;color:#F2A0B8}",
    // C. le ticket de caisse
    ".ff-rec{background:transparent;padding:16vh 5vw 20vh;overflow:hidden;pointer-events:none}",
    ".ff-rec .tx{pointer-events:auto;position:relative;text-shadow:0 1px 18px rgba(10,6,7,.9)}",
    ".ff-rec .tx:before{content:'';position:absolute;inset:-70px -90px;z-index:-1;background:radial-gradient(ellipse at 50% 45%,rgba(10,6,7,.88) 35%,rgba(10,6,7,0) 72%)}",
    ".ff-rec .in{max-width:760px;margin:0 auto;display:block}",
    ".ff-rec .rl{list-style:none;counter-reset:r;margin:34px 0 0;padding:0;position:relative}",
    ".ff-rec .rl li{counter-increment:r;position:relative;padding:14px 0 14px 70px;border-top:1px solid rgba(242,160,184,.35);font:400 18px/1.5 'EB Garamond',serif;color:#d8cbc2}",
    ".ff-rec .rl li:before{content:counter(r);position:absolute;left:0;top:2px;font:400 46px/1 'Princess Sofia',serif;color:#F2A0B8}",
    ".ff-rec .rl b{display:block;font:400 26px/1.25 'EB Garamond',serif;color:#fff}",
    ".ff-rec h4{margin:0 0 20px;font:400 clamp(46px,5vw,84px)/.95 'Princess Sofia',serif;color:#F2A0B8}",
    ".ff-rec p{font:400 20px/1.6 'EB Garamond',serif;color:#EDE3CF;margin:0 0 1em}",
    ".ff-rec .tk{background:#fbfaf6;color:#222;font:400 14px/1.7 'Courier Prime','Courier New',monospace;padding:34px 30px 40px;transform:rotate(2deg);box-shadow:0 30px 60px rgba(0,0,0,.7);pointer-events:auto;-webkit-mask:radial-gradient(circle 7px at 7px 100%,transparent 6px,#000 7px) 0 0/14px 100% repeat-x,linear-gradient(#000,#000) 0 0/100% calc(100% - 7px) no-repeat;mask:radial-gradient(circle 7px at 7px 100%,transparent 6px,#000 7px) 0 100%/14px 14px repeat-x,linear-gradient(#000,#000) 0 0/100% calc(100% - 7px) no-repeat}",
    ".ff-rec .tk .c{text-align:center}",
    ".ff-rec .tk .l{display:flex;justify-content:space-between;gap:10px}",
    ".ff-rec .tk hr{border:0;border-top:1px dashed #999;margin:12px 0}",
    ".ff-rec .tk .bar{height:46px;margin:18px 10px 6px;background:repeating-linear-gradient(90deg,#222 0 2px,transparent 2px 4px,#222 4px 5px,transparent 5px 9px,#222 9px 12px,transparent 12px 14px)}",
    ".ff-rec .tk .pen{display:block;font:400 19px 'Homemade Apple',cursive;color:#9e1b3c;transform:rotate(-4deg);margin-top:10px;text-align:center}",
    // after closing : le rideau de fer du magasin
    ".ff-shut{height:200vh;background:transparent;pointer-events:none}",
    ".ff-shut .st{position:sticky;top:0;height:100vh;overflow:hidden}",
    ".ff-shut .under{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:400 min(16vw,240px)/.8 'Princess Sofia',serif;color:#9e1b3c}",
    ".ff-shut .gate{position:absolute;left:0;right:0;top:0;height:100%;transform:translateY(-100%);overflow:hidden;background:#8a8d92;box-shadow:0 14px 40px rgba(0,0,0,.6)}",
    ".ff-shut .gate:before{content:'';position:absolute;left:50%;top:50%;width:220vh;height:220vw;transform:translate(-50%,-50%) rotate(90deg);background:url(https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/corrugated_iron/corrugated_iron_diff_1k.jpg) 0 0/260px}",
    ".ff-shut .gate i{position:absolute;inset:0;background:repeating-linear-gradient(180deg,rgba(0,0,0,0) 0 38px,rgba(0,0,0,.35) 38px 40px,rgba(255,255,255,.18) 40px 41px),linear-gradient(180deg,rgba(0,0,0,.2),rgba(255,255,255,.06) 45%,rgba(0,0,0,.3))}",
    ".ff-shut .gate:after{content:'';position:absolute;left:0;right:0;bottom:0;height:22px;background:linear-gradient(#55585d,#2a2c30)}",
    ".ff-shut .sign{position:absolute;left:50%;bottom:16%;transform:translateX(-50%) rotate(-2deg);background:#fbfaf6;color:#222;padding:20px 30px 18px;font:400 30px/1.15 'Permanent Marker',cursive;color:#1a1a1a;box-shadow:0 10px 24px rgba(0,0,0,.4);opacity:0;transition:opacity .6s;text-align:center;white-space:nowrap}",
    ".ff-shut .sign small{display:block;font:400 19px/1.2 'Permanent Marker',cursive;margin-top:8px;color:#9e1b3c}",
    ".ff-shut .sign.on{opacity:1}",
    ".ff-rec .tk{clip-path:inset(0 0 100% 0);transition:clip-path 2.4s steps(14)}",
    ".ff-rec.vu .tk{clip-path:inset(0 0 -40px 0)}",
    // D. la nuit : Paradise derrière le rideau rouge
    ".ff-night{height:220vh;background:#2a0207}",
    ".ff-night .st{position:sticky;top:0;height:100vh;overflow:hidden;background:#2a0207}",
    ".ff-night .curt{position:absolute;inset:0;background:linear-gradient(90deg,rgba(20,0,4,.55),rgba(255,80,100,.08) 18%,rgba(20,0,4,.6) 30%,rgba(255,90,110,.1) 44%,rgba(20,0,4,.55) 58%,rgba(255,80,100,.08) 72%,rgba(20,0,4,.6) 86%,rgba(255,90,110,.06)) 0 0/38% 100%,url(https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/velour_velvet/velour_velvet_diff_1k.jpg) 0 0/420px,#8c0b20;background-blend-mode:normal,multiply,normal}",
    ".ff-night .curt.l{right:50%;transform-origin:left}",
    ".ff-night .curt.r{left:50%;transform-origin:right}",
    ".ff-night .curt:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.35),transparent 20%,transparent 75%,rgba(0,0,0,.5))}",
    ".ff-night .stage{position:absolute;inset:0}",
    ".ff-night .stage img{position:absolute;left:50%;top:50%;height:86vh;transform:translate(-50%,-50%);box-shadow:0 0 120px rgba(255,60,90,.35)}",
    ".ff-night .glit{position:absolute;inset:0;pointer-events:none;background-image:radial-gradient(circle,rgba(255,220,230,.9) 0 1px,transparent 2px),radial-gradient(circle,rgba(255,150,180,.8) 0 1px,transparent 2px);background-size:37px 41px,53px 47px;background-position:0 0,18px 22px;mix-blend-mode:screen;opacity:.5;animation:ffglit 2.6s steps(3) infinite}",
    "@keyframes ffglit{50%{opacity:.25;background-position:3px 2px,20px 19px}}",
    ".ff-night .ttl{position:absolute;left:50%;top:7vh;transform:translateX(-50%);font:400 min(9vw,130px)/.9 'Princess Sofia',serif;color:#e0213f;text-shadow:0 0 18px rgba(255,40,70,.6),0 0 60px rgba(255,40,70,.35);white-space:nowrap;z-index:3}",
    ".ff-night .credits{position:absolute;left:0;right:0;bottom:6vh;text-align:center;z-index:3}",
    ".ff-night .credits .sc2{font:500 12px 'EB Garamond',serif;letter-spacing:.36em;text-transform:uppercase;color:#ffc2cf}",
    ".ff-night .credits .ch{font:400 clamp(26px,2.6vw,40px)/1.3 'EB Garamond',serif;color:#fff;letter-spacing:.02em;margin:10px 0 0}",
    ".ff-night .more{position:absolute;right:52px;bottom:5vh;z-index:3;font-size:17px;color:#ffc2cf;animation:ffbob 2.2s ease-in-out infinite}",
    "@keyframes ffbob{50%{transform:translateY(6px)}}",
    ".ff-night .credits .hand{display:block;margin-top:10px;color:#ffc2cf;font-size:17px}",
    // sections pleines (la 3D est cachée derrière)
    ".ff-sec.solid{z-index:2;pointer-events:auto;overflow:hidden;background:#120509;min-height:0;padding:22vh 0 24vh}",
    ".ff-sec.solid:after{content:'';position:absolute;inset:-60px;background:var(--bg) 50% 50%/cover;filter:blur(16px) saturate(1.25) brightness(.42);z-index:-2}",
    ".ff-sec.solid .side{position:absolute;left:7vw;top:50%;margin:0;width:min(40vw,640px);transform:translateY(-50%) rotate(-1.5deg)}",
    ".ff-sec.solid .side img{width:100%;display:block;box-shadow:0 40px 90px rgba(0,0,0,.7)}",
    ".ff-sec.solid .side figcaption{display:block;margin-top:14px;font-size:17px;transform:rotate(-2deg)}",
    "@media (max-width:760px){.ff-sec.solid{flex-direction:column}.ff-sec.solid .side{position:static;transform:none;width:auto;margin:0 22px 8vh;order:-1}}",
    ".ff-shop .rules{max-width:760px;margin-top:14vh}",
    ".ff-shop .rules h4{font-size:clamp(46px,5vw,84px);line-height:.95;margin-bottom:20px}",
    ".ff-shop .rules p{font:400 20px/1.6 'EB Garamond',serif;margin:0 0 1em}",
    ".ff-shop .rl{list-style:none;counter-reset:r;margin:0;padding:0}",
    ".ff-shop .rl li{counter-increment:r;position:relative;padding:14px 0 14px 70px;border-top:1px solid rgba(242,160,184,.35);font:400 18px/1.5 'EB Garamond',serif;color:#d8cbc2}",
    ".ff-shop .rl li:before{content:counter(r);position:absolute;left:0;top:2px;font:400 46px/1 'Princess Sofia',serif;color:#F2A0B8}",
    ".ff-shop .rl b{display:block;font:400 26px/1.25 'EB Garamond',serif;color:#fff}",
    // textes communs des modules
    ".ff-film .lat{display:block;margin-bottom:6px;font:500 12px/1.4 'EB Garamond',serif;letter-spacing:.32em;text-transform:uppercase;color:" + GR + "}",
    ".ff-film .fr{display:block;font:400 22px/1 'Homemade Apple',cursive;color:" + PK + ";margin:0 0 20px;transform:rotate(-2deg);transform-origin:left}",
    ".ff-film h3{margin:0 0 22px;font:400 58px/.95 'Princess Sofia',serif;color:" + PK + "}",
    ".ff-dz .tp p{font-size:20.5px!important;line-height:1.6!important}",
    ".ff-film .tp p{margin:0 0 15px;font:400 19px/1.62 'EB Garamond',serif;color:" + IV + "}",
    ".ff-film .tp .gloss{display:flex;gap:26px;margin:18px 0 10px;flex-wrap:wrap}",
    ".ff-film .tp .gloss span{font:400 17px 'Homemade Apple',cursive;color:" + PK + "}",
    ".ff-film .tp .gloss em{font-style:normal;display:block;font:500 11px 'EB Garamond',serif;letter-spacing:.24em;text-transform:uppercase;color:" + GR + ";margin-top:4px}",
    ".ff-film .cap{display:block;margin-top:12px;font:500 11px/1.5 'EB Garamond',serif;letter-spacing:.26em;text-transform:uppercase;color:" + GR + "}",
    // E. Dürer : la gravure qui zoome
    ".ff-dz{height:600vh;background:#0e0b09}",
    ".ff-dz .st{position:sticky;top:0;height:100vh;overflow:hidden;display:grid;grid-template-columns:minmax(0,42%) minmax(0,58%)}",
    ".ff-dz .txt{position:relative;height:100vh}",
    ".ff-dz .pn{position:absolute;left:64px;right:56px;top:50%;transform:translateY(-44%);opacity:0;transition:opacity .6s,transform .6s;pointer-events:none}",
    ".ff-dz .pn.on{opacity:1;transform:translateY(-50%);pointer-events:auto}",
    ".ff-dz .view{position:relative;overflow:hidden;height:100vh;background:#0e0b09}",
    ".ff-dz .view img{position:absolute;left:0;top:0;transform-origin:0 0;will-change:transform;filter:sepia(.18) contrast(1.05)}",
    ".ff-dz .view:after{content:'';position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 120px rgba(14,11,9,.85)}",
    ".ff-dz .tag{position:absolute;right:28px;bottom:24px;z-index:2;font:500 12px/1.4 'EB Garamond',serif;letter-spacing:.3em;text-transform:uppercase;color:#EDE3CF;background:rgba(14,11,9,.72);padding:8px 12px;transition:opacity .4s}",
    ".ff-dz .cnt{position:absolute;left:56px;bottom:30px;font:400 15px 'EB Garamond',serif;color:" + GR + ";letter-spacing:.2em}",
    // F. Sirach : la page de bible, la gravure, le Malleus
    ".ff-sir{background:#130709;padding:18vh 6vw 20vh}",
    ".ff-sir .grid{display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1fr);gap:6vw;max-width:1400px;margin:0 auto;align-items:start}",
    ".ff-sir .folio{position:sticky;top:5vh}",
    ".ff-sir .folio img{width:100%;max-height:86vh;object-fit:contain;object-position:left top;box-shadow:0 40px 90px rgba(0,0,0,.7)}",
    ".ff-sir blockquote{margin:26px 0 22px;padding:0;font:400 34px/1.2 'Princess Sofia',serif;color:#fff}",
    ".ff-sir blockquote small{display:block;margin-top:12px;font:500 12px 'EB Garamond',serif;letter-spacing:.3em;text-transform:uppercase;color:" + GR + "}",
    ".ff-sir .hl{background:linear-gradient(transparent 58%,rgba(224,33,63,.55) 58%,rgba(224,33,63,.55) 92%,transparent 92%) 0 0/0% 100% no-repeat;transition:background-size 1.8s cubic-bezier(.6,0,.2,1) .3s}",
    ".ff-sir .vu .hl,.ff-sir .hl.vu{background-size:100% 100%}",
    ".ff-sir .row{display:grid;grid-template-columns:minmax(0,.7fr) minmax(0,1fr);gap:6vw;max-width:1200px;margin:18vh auto 0;align-items:center}",
    ".ff-sir .row.rev{grid-template-columns:minmax(0,1fr) minmax(0,.8fr)}",
    ".ff-sir .row img{width:100%;box-shadow:0 30px 70px rgba(0,0,0,.65)}",
    ".ff-sir .row .wc img{max-width:340px;margin-left:auto;filter:sepia(.25)}",
    ".ff-sir .row .tp blockquote{font-size:28px}",
    // G. la famille : un travelling horizontal
    ".ff-fam{height:560vh;background:#0c0708}",
    ".ff-fam .st{position:sticky;top:0;height:100vh;overflow:hidden}",
    ".ff-fam .track{position:absolute;left:0;top:0;height:100%;display:flex;align-items:center;gap:7vw;padding:0 9vw 0 7vw;will-change:transform}",
    ".ff-fam .intro{flex:0 0 min(500px,82vw)}",
    ".ff-fam .film{flex:0 0 auto;width:min(44vw,720px);position:relative}",
    ".ff-fam .film:nth-child(odd){margin-top:-2vh}",
    ".ff-fam .film:nth-child(even){margin-top:12vh}",
    ".ff-fam .film img{width:100%;aspect-ratio:16/9;object-fit:cover;display:block}",
    ".ff-fam .film .yr{position:absolute;left:-.12em;top:-.58em;z-index:2;font:400 clamp(80px,10vw,160px)/1 'Princess Sofia',serif;color:#F2A0B8;text-shadow:0 6px 30px rgba(0,0,0,.6)}",
    ".ff-fam .film .nm{display:flex;justify-content:space-between;align-items:baseline;margin-top:14px;font:400 28px/1.1 'EB Garamond',serif;color:#fff}",
    ".ff-fam .film .nm b{font:400 17px 'Homemade Apple',cursive;color:#F2A0B8}",
    ".ff-fam .film p{margin:12px 0 0;max-width:600px;font:400 18px/1.55 'EB Garamond',serif;color:#EDE3CF}",
    ".ff-fam .film.now img{box-shadow:0 0 0 1px rgba(242,160,184,.5),0 0 80px rgba(242,160,184,.25)}",
    ".ff-fam .bar{position:absolute;left:7vw;right:7vw;bottom:5vh;height:1px;background:rgba(237,227,207,.18)}",
    ".ff-fam .bar i{position:absolute;left:0;top:0;height:1px;width:0;background:#F2A0B8}",
    // H. Mignon : le vrai tableau, annoté, qui s'efface sur la 3D
    ".ff-mig{height:320vh;background:transparent;pointer-events:none}",
    ".ff-mig .st{position:sticky;top:0;height:100vh;overflow:hidden;background:#0b0807;display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);align-items:center;pointer-events:auto}",
    ".ff-mig .pic{position:relative;height:86vh;aspect-ratio:1000/1264;justify-self:center;box-shadow:0 40px 100px rgba(0,0,0,.8)}",
    ".ff-mig .pic>img{width:100%;height:100%;display:block}",
    ".ff-mig .pic svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}",
    ".ff-mig .pic path{fill:none;stroke:#F2A0B8;stroke-width:.32;stroke-linecap:round;stroke-dasharray:60;stroke-dashoffset:60;transition:stroke-dashoffset 1.2s ease}",
    ".ff-mig .pic .an.on path{stroke-dashoffset:0}",
    ".ff-mig .pic .lb{position:absolute;white-space:nowrap;font:400 16px/1.3 'Homemade Apple',cursive;color:#F2A0B8;text-shadow:0 2px 10px rgba(0,0,0,.9);opacity:0;transition:opacity .6s .5s}",
    ".ff-mig .pic .lb.on{opacity:1}",
    ".ff-mig .txt{position:relative;height:100vh;margin-right:6vw}",
    ".ff-mig .pn{position:absolute;left:0;right:0;top:50%;transform:translateY(-44%);opacity:0;transition:opacity .6s,transform .6s}",
    ".ff-mig .pn.on{opacity:1;transform:translateY(-50%)}",
    ".ff-dz .mz{display:none}",
    "@media (max-width:760px){.ff-dz .pn.on,.ff-mig .pn.on{transform:none}.ff-dz .view{display:none}.ff-dz .mz{display:block;aspect-ratio:4/5;background-repeat:no-repeat;margin:0 -22px 30px;filter:sepia(.18) contrast(1.05)}.ff-dz .pn:first-child{padding-top:0}}",
    "@media (max-width:760px){.ff-dz,.ff-mig{height:auto}.ff-dz .st,.ff-mig .st{position:relative;height:auto;display:block}.ff-dz .view{height:72vh}.ff-dz .view img{transform:none!important;position:static;width:100%;height:100%;object-fit:contain}.ff-dz .txt,.ff-mig .txt{height:auto;margin:0}.ff-dz .pn,.ff-mig .pn{position:static;opacity:1;transform:none;padding:8vh 22px}.ff-dz .tag,.ff-dz .cnt{display:none}.ff-mig .pic{height:auto;width:92vw;margin:8vh auto 0}.ff-mig .pic .lb{font-size:11px}.ff-sir .grid,.ff-sir .row,.ff-sir .row.rev{grid-template-columns:1fr}.ff-sir .folio{position:static}.ff-fam .film{width:80vw}.ff-fam .film p{font-size:15.5px}.ff-film h3{font-size:44px}.ff-film .tp p{font-size:17.5px}.ff-shop .rules{grid-template-columns:1fr}}",
    "@media (max-width:760px){.ff-look .spread,.ff-rec .in{grid-template-columns:1fr}.ff-shop .row{grid-template-columns:1fr 1fr}.ff-look .logo{font-size:18vw}.ff-night .stage img{height:auto;width:92vw}}",
    "@media (max-width:760px){.ff-col{margin:0 22px}.ff-col h3{font-size:44px}.ff-col p{font-size:17.5px}.ff-hero h1{left:22px;font-size:16vw}.ff-hero .top,.ff-hero .n1,.ff-hero .cue{left:22px}.ff-end{grid-template-columns:1fr;padding:22vh 22px 12vh}.ff-src{padding:0 22px 12vh}.ff-stage .cartel{bottom:16px}.ff-stage .room{right:20px}}"
  ].join("\n");
  document.head.appendChild(css);

  // les sections de texte classiques (0 et 1 au début, 2 et 3 sur la 3D à la fin)
  var S = [
    { side: "l", lat: "malus · the market", fr: "Apple, Cherry, Fig & Pumpkin", h: "a coven at the mall", p: [
      "Gather round, coven.",
      "This year somebody finally made the movie a lot of us were half joking about. Four girls who work in a pretty boho clothing store at the mall, and after closing they turn the fitting rooms into a coven. It’s called Forbidden Fruits, it came out in March, and it’s Meredith Alloway’s first feature.",
      "The store is called Free Eden. If the logo reminds you of a certain real brand, that’s on purpose, it’s a Free People knockoff in a mall outside Dallas. The girls are Apple (Lili Reinhart), the queen, Cherry (Victoria Pedretti) and Fig (Alexandra Shipp). The other mall workers just call them the Fruits. Their coven has a name too, Paradise.",
      "The story starts when one of them, Pickle (Emma Chamberlain in her first acting role), is gone, and a girl from the pretzel stand in the food court gets hired to replace her. Her name is Pumpkin (Lola Tung), which helps, because apparently you need a fruit name to get in. Apple has rules for everything, food, sex, when you’re allowed to see boys. Pumpkin starts asking questions. Obviously it doesn’t stay cute for long.",
      "Meredith Alloway grew up in Dallas, and that’s why the mall is there, even though they actually shot it in Toronto, in the same mall Mean Girls used. Diablo Cody is one of the producers. On paper it’s a mean girls movie with spells, but there’s also a lot of very old witch stuff in it, starting with the name on the shop window."], n: "four girls, four fruits, one shop window" },
    { side: "r", solid: 1, lat: "campanula · lathyrus · dicentra", fr: "bluebell, sweet pea, bleeding heart", h: "a coven in a basement", p: [
      "Before the movie there was a play, and before the play there was a real job. Lily Houghton, who wrote it, worked at Free People, the actual boho brand, where being super friendly with your coworkers and the customers was basically part of the job.",
      "She told BroadwayWorld she wrote it while she was grieving. She had just lost her dad and just graduated, and she escaped into a windowless basement lit with fairy lights, with a HAIM song playing on repeat. The coven is basically that basement.",
      "The play opened in New York in October 2019. In that version the girls weren’t fruits yet, they were flowers, Bluebell, Sweet Pea and Bleeding Heart. When Meredith Alloway turned it into a film, she moved it from New York to a mall in Dallas, the city she grew up in, and the flowers became fruits.",
      "I love that change. You look at a flower, but a fruit you take and bite, and it goes bad if you wait too long. And we all know where the first fruit that got someone in trouble was."], n: "flowers in the play, fruit in the film" },
    { side: "r", lat: "vanitas · the table, now", fr: "why the fruit is rotting", h: "everything in a still life goes bad", p: [
      "Remember the table from the very beginning? It kept going while you were reading, that’s how a vanitas works.",
      "In the Netherlands in the 1600s, painters made still lifes of fruit, flowers, glasses and silver so real you wanted to touch them. Some of them are called vanitas, after the line in Ecclesiastes, vanity of vanities, all is vanity. They hide little warnings in the picture, a skull, a burnt-out candle, a flower that’s wilting, a fruit that has started to rot. And the message is always the same, everything beautiful ends up going, so don’t get too attached to your stuff, or to your face.",
      "And that’s the film too, if you ask me. Four girls who are pretty, young, perfectly styled, and very aware that it won’t last. Apple’s whole system is about keeping the fruit fresh. And when it isn’t anymore, that’s when it turns into a horror movie."], n: "a still life is a pretty picture with an expiry date" },
    { side: "l", lat: "cucurbita · my verdict", fr: "the rot sets in", h: "ok but is it good", p: [
      "Honestly the idea is fun, I just don’t think the film fully trusts it.",
      "What works is the look. Sarah Millman’s costumes are the thing every critic mentions, colours and textures that change with the girls’ moods, gingham, sequined boots, everything shiny. Karim Hussain, who shot Infinity Pool, gives the whole mall a hazy pink glow. And the idea at the centre is really good. Friendship as a weapon, sisterhood as something you can sell, a coven that’s basically a very toxic group chat. That part feels real.",
      "What doesn’t work as well is everything piled on top. Little White Lies called it chaotic and superficial in its influences, and said it loses steam in the middle when Pumpkin starts investigating. Fangoria liked it but said the satire sometimes comes second to the references, the internet jokes and the gags. That’s my problem with it too, at least on paper. The film has a 2,000-year-old verse as its title and a store called Eden, and then it spends a lot of time winking at Mean Girls. And the old stuff is so much better than the memes.",
      "There’s also a small irony I can’t let go of. The film makes fun of a brand that sells a witchy, free-spirited aesthetic to girls, and it’s marketed with the most aesthetic girl cast of the year, built for TikTok edits. I don’t think that’s a crime, I literally run a witch blog full of candles. But it means the film is doing the exact thing it’s mocking, and I’m not sure it knows.",
      "It also didn’t do great in cinemas. It opened at number 10 in the US with about $1.2 million, dropped 78% the next weekend, and ended with around $2.3 million. Jennifer’s Body flopped too before it became a cult film, and D Magazine was already talking about “cult classic in the making” buzz.",
      "So yeah, worth watching with your own coven, for the costumes, the camp and Victoria Pedretti, who everyone agrees steals every scene. Just don’t expect The Craft. And if you watch it, keep an eye on the names on the shop window and the fruit in their hands. The best bits are the ones it doesn’t bother to explain."], n: "everything in a still life is already rotting. that’s the point" }
  ];

  var PI = function (h) { return "https://i.pinimg.com/736x/" + h + ".jpg"; };
  var WM = "https://upload.wikimedia.org/wikipedia/commons/";
  var FILM = {
    fitting: PI("be/8f/f9/be8ff95e93e41a44328b46ee2264d7b9"), tag: PI("d8/25/b8/d825b81b22da9b497f5532c9047fc01f"), mall: PI("e9/af/34/e9af34ca3bf818176e83c04747fcbf60"), charm: PI("50/0a/70/500a704b73f3dc3450bc857bbe2956b6"),
    g1: PI("5d/28/16/5d2816cdee9278eb5a6d074e060d8529"), g2: PI("e3/65/9e/e3659ece67f22baa7b5027599197158d"), g3: PI("15/e8/da/15e8daae412a67f4439241028fd8ad14"), g4: PI("4a/a2/9a/4aa29ac573c9b58536b90ab12587a061"),
    coven: PI("44/df/25/44df259e6713fe3799b7f98ab2e150f5"), lights: PI("70/86/3e/70863e4b01aebf2b4beacf58b9a13380"),
    o1: PI("d9/56/f3/d956f398da4f9b9151224fd3da3afa31"), o2: PI("2e/b0/9d/2eb09da58f70c043aa722742b2a264cb"), o3: PI("9e/90/6c/9e906c6d945ccdb6f1ad879708a4fe01"), o4: PI("1b/8c/3b/1b8c3b2f23dc275a70fbf26476f549aa"), sequins: PI("8b/eb/d6/8bebd605a5ddbb300e6d26c18c144311"), suitcase: PI("bf/da/d8/bfdad8db73d0bde3ddf0c816e106a837"), store: "https://i.pinimg.com/originals/8f/c8/f0/8fc8f0661f58cd76b8eeed0e4a6b71e9.jpg", set: "https://i.pinimg.com/originals/a9/76/31/a9763176c05d5d7314b4e2d226227ef5.jpg", back: "https://i.pinimg.com/originals/dc/ad/4b/dcad4b5d8908d64aff83ba5a9269c811.jpg", fit: "https://i.pinimg.com/originals/be/8f/f9/be8ff95e93e41a44328b46ee2264d7b9.jpg",
    craft: PI("78/07/ef/7807ef5832ed8fdab5ad523839774483"), mean: PI("a1/65/3e/a1653eff671ad5d3086a44e69057a0bc"), jbody: PI("fa/87/0d/fa870de59640be42ef86fd523cb81725"), lovew: PI("47/ed/c2/47edc296674f7258f68e6aea3e667450")
  };
  var ART = {
    durer: WM + "thumb/6/62/Adam_and_Eve_MET_DT646.jpg/1920px-Adam_and_Eve_MET_DT646.jpg",
    folio: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Southern_France%2C_Toulouse%28%3F%29%2C_13th_century_-_Fol._257r%2C_Ecclesiasticus%2C_historiated_initial_O%2C_Sirach_seated_with_a_scro_-_2008.2.257.a_-_Cleveland_Museum_of_Art.tif/lossy-page1-1920px-thumbnail.tif.jpg",
    woodcut: WM + "3/36/Illustration_Ben_Sira_25.jpg",
    malleus: WM + "5/5d/J._Sprenger_and_H._Institutoris%2C_Malleus_maleficarum._Wellcome_L0000980.jpg",
    mignon: "https://feast-and-fast.fitzmuseum.cam.ac.uk/images/labels/PD.104-1992_1_201907_amt49_dc1.jpg"
  };
  function tp(a) { return "<div class='tp'>" + a.map(function (x) { return /^<(span|blockquote|div)/.test(x) ? x : "<p>" + x + "</p>"; }).join("") + "</div>"; }

  var w = document.createElement("div"); w.className = "ff-w";
  var h = "<div class='ff-scene'><div class='ff-stage'><div class='vig'></div><div class='grain'></div><div class='load hand'>polishing the fruit…</div><div class='room sc'>the magic lantern</div><div class='cartel'><b>still life with forbidden fruit</b><span class='st'>fresh, Dallas, 2026</span></div></div>";
  h += "<div class='ff-flow'><section class='ff-hero'><div class='top'><span class='sc'>the witching hour</span></div><h1>the girls who<span>ate the apple</span></h1><span class='n1 hand'>a coven in a fitting room, and a very old verse</span><span class='cue'>scroll ↓</span></section>";

  var EDEN = "<div class='ff-film ff-look' style='--bg:url(" + FILM.mall + ")'><div class='in'><div class='mast'><div class='logo'>free eden</div><div class='issue'>the fall edit<br>dallas, texas</div></div>"
    + "<div class='spread'><div class='hero'><img src='" + FILM.store + "' alt=''></div>"
    + "<div class='copy'><span class='kick'>where the fruits work</span>"
    + "<p>The film never leaves the mall for long. Free Eden is the store where the Fruits work, and its logo is so close to the real Free People one that the Austin Chronicle said you recognise it immediately.</p>"
    + "<p>Critics described it as a bubble of overpriced accessories, gingham, sequined boots and candy colours. The girls are very good at their job: they use the customers’ insecurities to sell them expensive clothes.</p>"
    + "<div class='big'>“a Brandy Melville-meets-Anthropologie womenswear store”</div><span class='src'>Salon</span>"
    + "<p>If you were a teenager anywhere near a mall in the last ten years, you can picture it. Linen dresses you can’t afford, a candle that costs more than your lunch, and girls behind the counter who look like they know something you don’t.</p>"
    + "</div></div>"
    + "<div class='rooms'>" + [[FILM.set, "the shop floor", "gingham, sequins, candy colours"], [FILM.back, "the back room", "fairy lights, candles, racks of clothes"], [FILM.fit, "the fitting rooms", "where the coven meets, after closing"]].map(function (r) { return "<figure><img src='" + r[0] + "' alt=''><figcaption><b>" + r[1] + "</b>" + r[2] + "</figcaption></figure>"; }).join("") + "</div>"
    + "</div></div>";

  var GIRLS = "<div class='ff-film ff-shop' style='--bg:url(" + FILM.sequins + ")'><div class='in'><h4>shop the look</h4><p class='was'>In the play they were <s>Bluebell</s>, <s>Sweet Pea</s> and <s>Bleeding Heart</s>. In the film, they’re fruit.</p>"
    + "<div class='row'>" + [[FILM.g1, FILM.o1, "look 01"], [FILM.g2, FILM.o2, "look 02"], [FILM.g3, FILM.o3, "look 03"], [FILM.g4, FILM.o4, "look 04"]].map(function (g) { return "<div class='look'><img class='p' src='" + g[0] + "' alt=''><img class='o' src='" + g[1] + "' alt=''></div>"; }).join("") + "</div>"
    + "<span class='hand' style='display:block;margin-top:5vh;font-size:18px;color:#F2A0B8'>stills from the film, outfits found on pinterest</span>"
    + "<div class='rules'><div><h4>how to become a fruit</h4><p>Getting into Paradise works like getting a job at Free Eden, because it is a job at Free Eden. You need a fruit name, you need the store, and you need Apple to like you. Pumpkin gets in partly because her name is a fruit, and apparently a pumpkin counts.</p><p>After that, Apple’s rules decide what you eat and when you’re allowed to see men. So it’s sisterhood, but with a dress code for your whole life.</p></div>"
    + "</div></div></div>";

  // Dürer : 6 temps, chaque temps a un cadrage sur la gravure (fx, fy = point visé, s = zoom)
  var DZ_P = [
    { f: [.5, .5, 1], tag: "", t: "<span class='lat'>malus domestica · ficus carica</span><span class='fr'>the apple & the fig</span><h3>eden, the apple and the fig</h3>" + tp([
      "A store called Eden and a queen called Apple, ok, we get it. The funny thing is the apple isn’t even in the Bible.",
      "Genesis only ever says “the fruit”. The Hebrew word is peri, and it could be any fruit at all. The old Jewish and Christian commentators argued about it for centuries, and their favourites were the fig and the grape, then the pomegranate and the citron. The apple wasn’t even on the list.",
      "<span class='gloss'><span>peri<em>hebrew · any fruit</em></span><span>malum<em>latin · apple</em></span><span>malus<em>latin · bad, evil</em></span></span>"]) },
    { f: [.5, .5, 1.08], tag: "Albrecht Dürer · Adam and Eve · 1504", t: "<span class='fr'>the latin pun</span>" + tp([
      "The usual explanation is a Latin pun. When Jerome translated the Bible into Latin around 382, he used malum, which means apple, and malus also means bad, evil. It’s a great story and you’ll see it everywhere.",
      "Except Azzan Yadin-Israel, who wrote a whole book on how the forbidden fruit became an apple, went through the medieval Latin commentators and says the pun theory has no support in them. So honestly the apple just won slowly, and pictures helped a lot.",
      "This one for example, Albrecht Dürer’s Adam and Eve, an engraving from 1504, a bit smaller than a sheet of printer paper, and after it pretty much everyone pictured Adam and Eve like this. Let’s look closer."]) },
    { f: [.57, .31, 2.45], tag: "the tree of knowledge · a fig tree", t: "<span class='fr'>an apple on a fig tree</span>" + tp([
      "Look at the leaves on the tree behind the serpent. Those are fig leaves. The Met and the Cleveland Museum of Art, which both own a copy, agree: Dürer’s tree of knowledge is a fig tree.",
      "And what is Eve taking from it? An apple. Dürer put the two oldest suspects on the same branch, the fig as the tree and the apple as the fruit, and kind of lets you pick.",
      "She has a second fruit in the hand behind her back, and the leafy branch covering her is a fig branch she has already broken off. So she’s not exactly hesitating."]) },
    { f: [.63, .8, 2.1], tag: "cat · rabbit · elk · ox", t: "<span class='fr'>the four temperaments</span>" + tp([
      "Then look down. The cat, the rabbit, the elk and the ox are the four temperaments. In medieval medicine your body was ruled by four humours, and each animal is one of them: the cat is choleric, the rabbit sanguine, the elk melancholic, the ox phlegmatic.",
      "In this second, before the bite, everything is in balance, the animals and the two humans too. That’s why the picture feels so calm. The cat is right there with its tail around Eve’s feet, a mouse sits by Adam’s foot, and nobody has pounced yet.",
      "One bite and it all goes off balance, and from then on one humour wins in each of us. So in the Middle Ages even bad moods were the fruit’s fault."]) },
    { f: [.22, .2, 3], tag: "the parrot & the sign", t: "<span class='fr'>the parrot & the signature</span>" + tp([
      "Up on Adam’s side there’s a parrot sitting on a branch of mountain ash. Adam is holding that branch, and the museums read it as the tree of life, the other tree in Eden. LACMA says the parrot is wisdom, and it’s looking away from what’s about to happen.",
      "A little sign hangs from the same branch. It says Albert Dürer Noricus faciebat 1504, Albrecht Dürer of Nuremberg made this. The V&A says it’s the longest and most prominent signature he ever put on an engraving. He spent years on this plate and he was clearly proud of it."]) },
    { f: [.5, .5, 1], tag: "", t: "<span class='fr'>after dürer</span>" + tp([
      "After Dürer the apple took over European art. Milton calls it an apple in Paradise Lost, and by then nobody really argued anymore.",
      "But the fig never really left. Right after eating, Adam and Eve discover they’re naked and sew themselves aprons out of fig leaves. That’s why some people thought the fruit had to come from the same tree. In the Sistine Chapel, Michelangelo coiled the serpent around a fig tree.",
      "So Apple and Fig, standing side by side behind the counter of Free Eden, are the two oldest suspects of the oldest story about a woman who ate something she shouldn’t have. Dürer already put them together in 1504. I don’t know if the writers did it on purpose but I really hope so."]) }
  ];
  var DZ = "<div class='ff-film ff-dz'><div class='st'><div class='txt'>" + DZ_P.map(function (p, i) { var s = p.f[2], bx = s > 1 ? Math.min(100, Math.max(0, (p.f[0] * s - .5) / (s - 1) * 100)) : 50, by = s > 1 ? Math.min(100, Math.max(0, (p.f[1] * s - .5) / (s - 1) * 100)) : 50; return "<div class='pn" + (i ? "" : " on") + "'><div class='mz' style='background-image:url(" + ART.durer + ");background-size:" + (s * 100).toFixed(0) + "% auto;background-position:" + bx.toFixed(1) + "% " + by.toFixed(1) + "%'></div>" + p.t + "</div>"; }).join("") + "<span class='cnt'>1 / 6</span></div>"
    + "<div class='view'><img src='" + ART.durer + "' alt='Albrecht Dürer, Adam and Eve, 1504'><span class='tag' style='opacity:0'></span></div></div></div>";

  var SIR = "<div class='ff-film ff-sir'><div class='grid'><div class='folio'><img src='" + ART.folio + "' alt='The first page of Ecclesiasticus in a 13th-century Latin Bible'><span class='cap'>Ecclesiasticus, Latin Bible, southern France, c. 1275–1300 · Cleveland Museum of Art</span></div>"
    + "<div><span class='lat'>punica granatum · sirach 25:24</span><span class='fr'>the pomegranate</span><h3>“of the woman came the beginning of sin”</h3>" + tp([
      "Before it was a movie, Forbidden Fruits was a play by Lily Houghton, who co-wrote the script. The play has the longest title ever: Of the Women Came the Beginning of Sin, and Through Her We All Die.",
      "And it’s a real verse, from the Book of Sirach, also called Ecclesiasticus, chapter 25, verse 24.",
      "<blockquote><span class='hl'>Of the woman came the beginning of sin,</span> <span class='hl'>and through her we all die.</span><small>Sirach 25:24 · King James version</small></blockquote>",
      "The page on the left is the first page of that book in a Latin Bible made in southern France at the end of the 1200s. In the painted O, the little man with the scroll is Sirach himself. In the 13th century the Bible was being made as one single volume for the first time, with its books in a fixed order, and Sirach was in it.",
      "The verse sits in the middle of a long passage about good wives and bad wives. A few lines later the same text says that if your wife won’t do as you tell her, you should divorce her.",
      "Bible scholars still argue about whether “the woman” in that verse means Eve or just a wicked wife. But for most of history people mostly read it as being about Eve. Church fathers like John Chrysostom quoted it to explain why woman was the beginning of sin. Sirach isn’t even in the Protestant Bible, and it still shaped how the West thought about women for centuries."]) + "</div></div>"
    + "<div class='row'><div class='wc'><img src='" + ART.woodcut + "' alt='Woodcut illustrating Sirach 25'><span class='cap' style='text-align:right'>picture bible, Copenhagen, 1751</span></div><div>" + tp([
      "People liked this chapter so much it even got pictures. This little woodcut comes from a German picture Bible printed in 1751, made so young people could learn Bible verses by heart, one image per verse. The verse on this page is from the same chapter, a few lines earlier (the German Bible counts it as verse 17):",
      "<blockquote>I had rather dwell with a lion and a dragon, than to keep house with a wicked woman.<small>Sirach 25:16 · King James version</small></blockquote>",
      "It’s actually a rebus. Instead of the words lion, dragon and woman you get pictures: two lions, two dragons, and then the wicked woman herself, mid-stride and furious. Underneath there’s a little rhyme in case you missed it, the fury of wicked women is worse than the rage of lions. And this was for kids, to learn by heart."]) + "</div></div>"
    + "<div class='row rev'><div>" + tp([
      "Fifteen centuries after Sirach, the line was still being used. In 1486 the inquisitor Heinrich Kramer wrote the Malleus Maleficarum, the Hammer of Witches, the most famous witch-hunting manual ever printed. A whole chapter asks why witches are mostly women, and his answer is that women are weaker in faith and more carnal than men. Even the title is grammatically feminine: maleficarum, female witches, not maleficorum.",
      "The Church condemned the book almost right away, it was on a list of banned books by 1490. That didn’t stop anyone. It was printed 13 times between 1486 and 1520, and 16 more times between 1574 and 1669. This is the title page of that last one, printed in Lyon, almost two centuries after Kramer wrote it.",
      "Alloway knows exactly where this comes from. She told Den of Geek she loves the idea that women are told they’re “quite literally the origin of evil and sin”. The film really comes from there.",
      "And that’s where Eve and the witch meet. If sin came in through a woman, then a woman who wants more, who knows more, who meets other women at night, is already halfway to the devil. Giving a coven of girls that title and putting them in a store called Eden is kind of their way of saying ok, you decided we were the problem, so we’ll be the problem."]) + "</div><div><img src='" + ART.malleus + "' alt='Title page of the Malleus Maleficarum, Lyon, 1669'><span class='cap'>Malleus Maleficarum, Lyon, 1669 · Wellcome Collection</span></div></div></div>";

  var FAM_F = [
    [FILM.craft, "1996", "The Craft", "the coven", "The first film every review named. Four outsiders, a spell circle on the beach, and one girl who takes the power too far. Forbidden Fruits basically borrows its shape: a new girl joins a coven of three, and finds out what it costs. It’s fair to say The Craft gave the girls more time together before things went wrong, and that’s why we still care about them thirty years later."],
    [FILM.mean, "2004", "Mean Girls", "the rules", "The second one. The Plastics have a burn book and rules for everything, down to which day you wear pink, and Apple has a lot of Regina George in her. They even shot Forbidden Fruits at Sherway Gardens in Toronto, the mall from Mean Girls. Maybe a little too on the nose. Little White Lies called the film’s influences superficial, and this is the one it leans on hardest."],
    [FILM.jbody, "2009", "Jennifer’s Body", "the producer", "The relative in the credits. Diablo Cody wrote Jennifer’s Body, and she’s one of the producers here. Everyone hated it in 2009, then girls rescued it ten years later. Same mix of horror, jokes and best friends who are also enemies."],
    [FILM.lovew, "2016", "The Love Witch", "the look", "The comparison I found the most interesting came from Fangoria. In both films, a witchy woman says she’s going to flip the patriarchy upside down while playing its game the whole time. Which is so Apple. Her coven is supposed to be about sisterhood, but she runs it like a boss runs a shop, with rules about what you eat and who you sleep with."],
    [FILM.mall, "2026", "Forbidden Fruits", "the mall", "And then there’s the mall. Salon wrote a whole piece about the film as a goodbye to mall movies, now that real malls are dying. It’s a smart place to put a coven in 2026. The witch is everywhere in shops now, candles, crystals, tarot decks, linen dresses. And the film puts its witches right inside the kind of shop that sells the witch back to us."]
  ];
  var FAM = "<div class='ff-film ff-fam'><div class='st'><div class='track'><div class='intro'><span class='lat'>prunus avium · the family tree</span><span class='fr'>the cherries</span><h3>the family tree</h3>" + tp([
      "Every review compared it to the same two films, The Craft and Mean Girls. Which makes sense, it’s a teen coven with a queen bee.",
      "But a film this full of references has a whole family behind it. Here’s who it got what from, and where I think the parents did it better."]) + "</div>"
    + FAM_F.map(function (f, i) { return "<div class='film" + (i === 4 ? " now" : "") + "'><span class='yr'>" + f[1] + "</span><img src='" + f[0] + "' alt=''><div class='nm'><span>" + f[2] + "</span><b>" + f[3] + "</b></div><p>" + f[4] + "</p></div>"; }).join("")
    + "</div><div class='bar'><i></i></div></div></div>";

  // Mignon : étiquettes posées sur le tableau (en % de l'image) et leur trait
  var MIG_A = [
    [66, 50, 80, 30, "the pear, gone to mould", 0],
    [56, 64, 38, 80, "a caterpillar", 0],
    [48, 46, 30, 32, "a butterfly", 1],
    [15, 84, 26, 94, "a snail", 1],
    [90, 95, 72, 88, "a spider", 1]
  ];
  var MIG = "<div class='ff-film ff-mig'><div class='st'><div class='pic'><img src='" + ART.mignon + "' alt='Abraham Mignon, Still life with rotting fruit and nuts on a stone ledge, c. 1670'>"
    + MIG_A.map(function (a) { var y1 = a[1] * 1.264, y2 = a[3] * 1.264; return "<svg class='an' data-g='" + a[5] + "' viewBox='0 0 100 126.4' preserveAspectRatio='none'><path d='M" + a[2] + " " + y2 + " Q" + ((a[0] + a[2]) / 2 + 4) + " " + ((y1 + y2) / 2 - 3) + " " + a[0] + " " + y1 + "'/></svg><span class='lb' data-g='" + a[5] + "' style='left:" + a[2] + "%;top:" + (a[3] * 100 / 100) + "%;transform:translate(" + (a[2] > 50 ? "-60%" : "-20%") + "," + (a[3] > a[1] ? "4px" : "-130%") + ")'>" + a[4] + "</span>"; }).join("")
    + "</div><div class='txt'><div class='pn on'><span class='lat'>abraham mignon · utrecht, c. 1670</span><span class='fr'>the real one</span><h3>the table, painted</h3>" + tp([
      "This is the painting the table on this page comes from. Abraham Mignon, Still life with rotting fruit and nuts on a stone ledge, around 1670, at the Fitzwilliam Museum in Cambridge. It’s small, only 34 by 27 centimetres.",
      "Take your time with it, people used to look at these really closely. The peach looks perfect, until you notice the caterpillar crawling on it. The pear behind it isn’t really a pear any more, it’s mould. The plums are spotted, the chestnut has split out of its shell."]) + "</div>"
    + "<div class='pn'><span class='fr'>the little animals</span>" + tp([
      "Then come the animals. A snail on the ledge, a spider in the corner. For the National Gallery of Art, creatures like snails, moths and spiders stood for night and decay.",
      "The butterfly is something else. A caterpillar turning into a butterfly was a symbol of the soul rising after death, so the rot and the promise sit on the same ledge.",
      "And the museum label says something I love, that paintings like this one reminded you that eating could easily lead to sin. So basically Eden on a stone ledge. Keep scrolling, the table’s still there."]) + "</div></div></div></div>";

  var SHUT = "<div class='ff-film ff-shut'><div class='st'><div class='gate'><i></i></div><div class='sign'>sorry, we’re closed<small>see you tomorrow, 10am</small></div></div></div>";
  var PAR = "<div class='ff-film ff-night'><div class='st'><div class='stage'><img src='" + FILM.coven + "' alt=''></div><div class='curt l'></div><div class='curt r'></div>"
    + "<div class='ttl'>paradise</div>"
    + "<div class='credits'><span class='sc2'>after closing · the coven’s chant</span><p class='ch'>goat’s milk · thigh gaps · rose petals · bone casts</p><span class='hand'>from the film</span></div><span class='more hand'>one last thing ↓</span></div></div>";

  function sec(s, id) {
    return "<section class='ff-sec " + s.side + (s.solid ? " solid" : "") + "'" + (s.solid ? " style='--bg:url(" + FILM.lights + ")'" : "") + " id='" + id + "'><div class='ff-col'><span class='lat sc'>" + s.lat + "</span><span class='fr'>" + s.fr + "</span><h3>" + s.h + "</h3>" + s.p.map(function (x, i) { return /^<(span|blockquote)/.test(x) ? x : "<p" + (i === 0 ? " class='first'" : "") + ">" + x + "</p>"; }).join("") + (s.n ? "<span class='note hand'>" + s.n + "</span>" : "") + "</div>" + (s.solid ? "<figure class='side'><img src='" + FILM.lights + "' alt=''><figcaption class='hand'>the back room, in the film</figcaption></figure>" : "") + "</section>";
  }
  // l'ordre : la 3D ne revient que trois fois (début, vanité, fin en rose)
  h += sec(S[0], "ff-a0") + EDEN + sec(S[1], "ff-a1") + GIRLS + DZ + SIR + FAM + MIG + sec(S[2], "ff-a2") + sec(S[3], "ff-a3") + SHUT + PAR;
  h += "<section class='ff-end' data-k='6'><h3>so tell me, coven</h3><div><p class='q'>If you had to join a coven named after a fruit, which fruit would you be? And be honest, who would be your Apple?</p><span class='hand'>tell me in the replies</span></div></section>";
  h += "</div></div>";
  h += "<section class='ff-src'><h4>sources</h4>" + [
    ["The film, cast and premise", "https://tv.apple.com/us/movie/umc.cmc.46y76rsmrb3qpvc3ny3f2k65e", "Apple TV"],
    ["Credits", "https://www.boxofficemojo.com/title/tt30691214/credits", "Box Office Mojo"],
    ["The play and the cast", "https://www.aol.com/articles/gen-zs-favorite-girls-star-170900791.html", "AOL"],
    ["Diablo Cody as producer", "https://tribune.com.pk/story/2592403/forbidden-fruits-trailer-teases-witchy-comedy-horror-ahead-of-march-27-release", "The Express Tribune"],
    ["Review", "https://www.rogerebert.com/reviews/forbidden-fruits-movie-review-2026", "RogerEbert.com"],
    ["Review", "https://lwlies.com/sxsw/forbidden-fruits-first-look-review", "Little White Lies"],
    ["Review", "https://www.fangoria.com/forbidden-fruits-review-a-sparkly-new-coven-for-the-livestream-generation/", "Fangoria"],
    ["Lily Houghton on grief and the basement", "https://www.broadwayworld.com/article/Exclusive-FORBIDDEN-FRUITS-Writer-Lily-Houghton-Talks-Grief-and-Girlhood-in-New-Film-20260324", "BroadwayWorld"],
    ["The play and Free People", "https://www.tdf.org/on-stage/tdf-stages/how-grief-helped-bring-the-daughters-of-two-theatre-luminaries-together/", "TDF Stages"],
    ["The play, 2019", "https://en.wikipedia.org/wiki/Of_the_woman_came_the_beginning_of_sin,_and_through_her_we_all_die", "Wikipedia"],
    ["Moving it to a mall in Dallas", "https://www.comingsoon.net/movies/features/2110813-meredith-alloway-forbidden-fruits-interview", "ComingSoon"],
    ["Why Dallas", "https://www.dmagazine.com/arts-entertainment/2026/03/forbidden-fruits-meredith-alloway-dallas/", "D Magazine"],
    ["“The origin of evil and sin”", "https://www.denofgeek.com/?p=993853", "Den of Geek"],
    ["Box office", "https://www.the-numbers.com/movie/Forbidden-Fruits-(2026)", "The Numbers"],
    ["The Malleus Maleficarum and women", "https://scalar.usc.edu/works/the-misogyny-of-witchcraft/malleus-maleficarum-and-misogyny", "USC Scalar"],
    ["Vanitas", "https://batch.artuk.org/discover/art-terms/vanitas", "Art UK"],
    ["Abraham Mignon, Still life with rotting fruit and nuts on a stone ledge, c. 1670", "https://feast-and-fast.fitzmuseum.cam.ac.uk/labels/fruit-rotting-ledge", "Fitzwilliam Museum"],
    ["The death of the mall movie", "https://salon.com/2026/04/02/forbidden-fruits-review-the-distressing-death-of-the-mall-movie", "Salon"],
    ["Review", "https://www.austinchronicle.com/screens/sxsw-film-review-forbidden-fruits/", "Austin Chronicle"],
    ["Sirach 25:24", "https://www.biblestudytools.com/lxx/sirach/25-24.html", "Bible Study Tools"],
    ["Eve in the Apocrypha", "https://cdn.jwa.org/encyclopedia/article/eve-apocrypha", "Jewish Women’s Archive"],
    ["John Chrysostom on Sirach 25:24", "https://catenabible.com/sir/25/24", "Catena Bible"],
    ["How the forbidden fruit became an apple", "https://www.rutgers.edu/news/how-forbidden-fruit-became-apple", "Azzan Yadin-Israel, Rutgers"],
    ["The apple that isn’t in the Bible", "https://www.history.com/articles/apple-forbidden-fruit-bible", "History.com"],
    ["Paradise Lost and the apple", "https://www.npr.org/sections/thesalt/2017/04/30/526069512/paradise-lost-how-the-apple-became-the-for", "NPR"],
    ["Was it really an apple?", "https://www.livescience.com/what-was-forbidden-fruit-in-eden.html", "Live Science"],
    ["The coven’s chant", "https://www.npr.org/transcripts/nx-s1-5761317", "NPR"],
    ["How to join the Fruits", "https://www.pluggedin.com/movie-reviews/forbidden-fruits-2026/", "Plugged In"],
    ["Albrecht Dürer, Adam and Eve, 1504, engraving", "https://www.metmuseum.org/art/collection/search/336222", "The Met (image: Open Access)"],
    ["The fig tree and the mountain ash", "https://www.clevelandart.org/art/1944.473", "Cleveland Museum of Art"],
    ["An apple on a tree with fig leaves", "https://smarthistory.org/durer-adam-and-eve/", "Smarthistory"],
    ["The parrot", "https://collections.lacma.org/object/24608", "LACMA"],
    ["Dürer’s signature", "https://collections.vam.ac.uk/item/O119007/adam-and-eve-print-durer-albrecht/", "V&A"],
    ["Ecclesiasticus, Latin Bible, southern France, c. 1275–1300", "https://www.clevelandart.org/art/2008.2.257.a", "Cleveland Museum of Art"],
    ["Sirach 25 woodcut, picture Bible, Copenhagen, 1751", "https://commons.wikimedia.org/wiki/File:Illustration_Ben_Sira_25.jpg", "Wikimedia Commons"],
    ["Sirach 25:16", "https://www.biblestudytools.com/kjv/sirach/25.html", "Bible Study Tools"],
    ["Malleus Maleficarum, Lyon, 1669, title page", "https://commons.wikimedia.org/wiki/File:J._Sprenger_and_H._Institutoris,_Malleus_maleficarum._Wellcome_L0000980.jpg", "Wellcome Collection"],
    ["How many times the Malleus was printed", "https://scalar.usc.edu/works/the-misogyny-of-witchcraft/heinrich-kramer-1430-1505.15", "USC Scalar"],
    ["Painting image", "https://feast-and-fast.fitzmuseum.cam.ac.uk/labels/fruit-rotting-ledge", "© Fitzwilliam Museum, Cambridge"],
    ["Snails, moths and spiders", "https://www.nga.gov/features/slideshows/dutch-still-lifes-and-landscapes-of-the-1600s.html", "National Gallery of Art"],
    ["The butterfly", "https://www.nationalgallery.org.uk/exhibitions/past/dutch-flowers/dutch-flower-painting-in-detail?viewPage=6", "The National Gallery"],
    ["Film stills via Pinterest: The Craft (1996)", "https://www.pinterest.com/pin/225954106298426733/", "pin"], ["Mean Girls (2004)", "https://www.pinterest.com/pin/634796510007845644/", "pin"], ["Jennifer’s Body (2009)", "https://www.pinterest.com/pin/799177896379709075/", "pin"], ["The Love Witch (2016)", "https://www.pinterest.com/pin/218846863121337492/", "pin"],
    ["The Free Eden set, via Pinterest", "https://www.pinterest.com/pin/722616702755371325/", "fandomshelter"], ["The back room, via Pinterest", "https://www.pinterest.com/pin/367536019615285508/", "elainadaisy"],
    ["Free Eden still, via Pinterest", "https://www.pinterest.com/pin/696369161183385544/", "purplemoonluna"],
    ["Sequins photo, via Pinterest", "https://www.pinterest.com/pin/1151866042228935867/", "pin"],
    ["Outfit pictures, via Pinterest", "https://www.pinterest.com/pin/652247958579460419/", "1"], ["", "https://www.pinterest.com/pin/1106126358472668124/", "2"], ["", "https://www.pinterest.com/pin/1114148395342661870/", "3"], ["", "https://www.pinterest.com/pin/979884831447443002/", "4"],
    ["Film stills, Forbidden Fruits (2026), dir. Meredith Alloway, IFC / Shudder, via Pinterest", "https://www.pinterest.com/pin/1126744400546555343/", "1"],
    ["", "https://www.pinterest.com/pin/722616702756714653/", "2"], ["", "https://www.pinterest.com/pin/799389002654359489/", "3"], ["", "https://www.pinterest.com/pin/722616702758371641/", "4"], ["", "https://www.pinterest.com/pin/522910206756825707/", "5"], ["", "https://www.pinterest.com/pin/722616702756192342/", "6"], ["", "https://www.pinterest.com/pin/799389002654359524/", "7"], ["", "https://www.pinterest.com/pin/728527677262124465/", "8"], ["", "https://www.pinterest.com/pin/722616702756177482/", "9"]
  ].map(function (s) { return s[0] ? "<p>" + s[0] + " · <a href='" + s[1] + "' target='_blank' rel='noopener'>" + s[2] + "</a></p>" : ""; }).join("") + "<p>more stills: " + [2,3,4,5,6,7,8,9].map(function (n) { return "<a href='https://www.pinterest.com/pin/" + ["722616702756714653","799389002654359489","722616702758371641","522910206756825707","722616702756192342","799389002654359524","728527677262124465","722616702756177482"][n-2] + "/' target='_blank' rel='noopener'>" + n + "</a>"; }).join(" ") + "</p>" + "</section>";
  w.innerHTML = h;
  var et = b.querySelector(".etiquettes"); if (et) b.insertBefore(w, et); else b.appendChild(w);

  // le cartel suit l'état de la nature morte
  var st = w.querySelector(".cartel .st");
  window.FF_STATE = function (s) { if (st.textContent !== s) st.textContent = s; };
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) e.target.classList.add("vu"); }); }, { rootMargin: "0px 0px -30% 0px" });
  Array.prototype.forEach.call(w.querySelectorAll(".ff-film, .ff-sir .hl"), function (el) { io.observe(el); });
  var clamp = function (x) { return Math.min(1, Math.max(0, x)); }, ease = function (x) { return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function prog(el) { var r = el.getBoundingClientRect(); return clamp(-r.top / (el.offsetHeight - innerHeight)); }
  var small = function () { return innerWidth <= 760; };

  // Dürer : le cadrage glisse d'un détail à l'autre
  var dz = w.querySelector(".ff-dz"), dzV = dz.querySelector(".view"), dzI = dzV.querySelector("img"), dzT = dzV.querySelector(".tag"), dzP = dz.querySelectorAll(".pn"), dzC = dz.querySelector(".cnt"), dzN = -1;
  function durer() {
    if (small()) return;
    var p = prog(dz), n = DZ_P.length, x = p * n - .0001, i = Math.max(0, Math.min(n - 1, Math.floor(x))), f = x - i;
    var a = DZ_P[i].f, b = DZ_P[Math.min(n - 1, i + 1)].f, u = ease(clamp((f - .62) / .38));
    var fx = a[0] + (b[0] - a[0]) * u, fy = a[1] + (b[1] - a[1]) * u, s = a[2] + (b[2] - a[2]) * u;
    var vw = dzV.clientWidth, vh = dzV.clientHeight, ar = 1920 / 2446, bw = Math.min(vw, vh * ar), bh = bw / ar;
    var tx = vw / 2 - s * fx * bw, ty = vh / 2 - s * fy * bh;
    tx = s * bw > vw ? Math.min(0, Math.max(vw - s * bw, tx)) : (vw - s * bw) / 2;
    ty = s * bh > vh ? Math.min(0, Math.max(vh - s * bh, ty)) : (vh - s * bh) / 2;
    dzI.style.width = bw + "px"; dzI.style.height = bh + "px";
    dzI.style.transform = "translate(" + tx.toFixed(1) + "px," + ty.toFixed(1) + "px) scale(" + s.toFixed(3) + ")";
    if (i !== dzN) { dzN = i; Array.prototype.forEach.call(dzP, function (el, k) { el.classList.toggle("on", k === i); }); dzC.textContent = (i + 1) + " / " + n; dzT.style.opacity = 0; setTimeout(function () { if (dzN === i) { dzT.textContent = DZ_P[i].tag; dzT.style.opacity = DZ_P[i].tag ? 1 : 0; } }, 350); }
  }
  // la famille : on avance de côté
  var fam = w.querySelector(".ff-fam"), track = fam.querySelector(".track"), bar = fam.querySelector(".bar i");
  function family() { var p = prog(fam), d = track.scrollWidth - innerWidth; track.style.transform = "translateX(" + (-ease(p) * Math.max(0, d)).toFixed(1) + "px)"; bar.style.width = (p * 100).toFixed(1) + "%"; }
  // Mignon : les notes s'écrivent, puis le tableau laisse place à la table en 3D
  var mig = w.querySelector(".ff-mig"), migS = mig.querySelector(".st"), migP = mig.querySelectorAll(".pn"), migA = mig.querySelectorAll(".an,.lb"), migO = 1;
  function mignon() {
    var p = prog(mig), g = p > .38 ? 1 : 0;
    Array.prototype.forEach.call(migA, function (el) { el.classList.toggle("on", p > .08 && +el.getAttribute("data-g") <= g); });
    Array.prototype.forEach.call(migP, function (el, k) { el.classList.toggle("on", k === g); });
    migO = small() ? 1 : 1 - clamp((p - .78) / .2); migS.style.opacity = migO.toFixed(3);
  }
  function all() { durer(); family(); mignon(); }
  addEventListener("scroll", all, { passive: true }); addEventListener("resize", all); all();
  // la 3D ne tourne pas quand un bloc plein la cache
  var covers = Array.prototype.slice.call(w.querySelectorAll(".ff-look,.ff-sec.solid,.ff-shop,.ff-dz,.ff-sir,.ff-fam,.ff-night"));
  window.FF_COVER = function () { if (migO > .99) { var r = mig.getBoundingClientRect(); if (r.top <= 0 && r.bottom >= innerHeight) return true; } for (var i = 0; i < covers.length; i++) { var q = covers[i].getBoundingClientRect(); if (q.top <= 0 && q.bottom >= innerHeight) return true; } return false; };
  var shut = w.querySelector(".ff-shut"), gate = shut.querySelector(".gate"), sign = shut.querySelector(".sign");
  function closing() { var r = shut.getBoundingClientRect(), p = Math.min(1, Math.max(0, -r.top / (shut.offsetHeight - innerHeight))); gate.style.transform = "translateY(" + (-100 + Math.min(1, p * 1.35) * 100).toFixed(2) + "%)"; sign.classList.toggle("on", p > .78); }
  addEventListener("scroll", closing, { passive: true }); closing();
  var night = w.querySelector(".ff-night"), cl = night.querySelector(".curt.l"), cr = night.querySelector(".curt.r");
  function curtain() { var r = night.getBoundingClientRect(), p = Math.min(1, Math.max(0, -r.top / (night.offsetHeight - innerHeight))), o = Math.min(1, p * 1.6); cl.style.transform = "scaleX(" + (1 - o * .82).toFixed(3) + ")"; cr.style.transform = "scaleX(" + (1 - o * .82).toFixed(3) + ")"; }
  addEventListener("scroll", curtain, { passive: true }); curtain();
  // repères de la caméra (un par position de la nature morte) : début, partie cachée, vanité, verdict, fin
  window.FF_SECS = [w.querySelector(".ff-hero"), w.querySelector("#ff-a0"), w.querySelector("#ff-a1"), dz, fam, mig, w.querySelector("#ff-a2"), w.querySelector("#ff-a3"), w.querySelector(".ff-end")];
  window.FF_STAGE = w.querySelector(".ff-stage");
  var m = document.createElement("script"); m.type = "module"; m.src = BASE + "site/fruits-3d.js"; document.body.appendChild(m);
})();
