/* X the music room : into the woods. La forêt gravée qui se referme, la liste de courses de la Sorcière, la Sorcière en deux actes. */
(function () {
  var me = document.currentScript && document.currentScript.src || "";
  var ID = (me.match(/[?&]id=(\d+)/) || [])[1] || window.WOODS_ID || "836329248527712256";
  var b = ID ? document.getElementById("p" + ID) : document.querySelector("[data-woods]");
  if (!b || b.querySelector(".wd-w")) return;
  var BASE = me.replace(/site\/woods\.js.*$/, "");
  var IMG = BASE + "images/woods/";
  var c = b.querySelector(".corps"); if (c) c.style.display = "none";
  var h2 = b.querySelector("h2"); if (h2) h2.style.display = "none";
  var une = b.querySelector(":scope > .une"); if (une) une.style.display = "none";
  for (var an = b; an && an !== document.body; an = an.parentElement) { var ov = getComputedStyle(an); if (/(hidden|auto|scroll)/.test(ov.overflowX + ov.overflowY)) { an.style.overflow = "visible"; an.style.overflowX = "clip"; } }

  var F = "https://cdn.jsdelivr.net/npm/@fontsource/";
  [["EB Garamond", "eb-garamond/files/eb-garamond-latin-400-normal.woff2", "400"], ["EB Garamond", "eb-garamond/files/eb-garamond-latin-500-normal.woff2", "500"], ["Princess Sofia", "princess-sofia/files/princess-sofia-latin-400-normal.woff2", "400"], ["Homemade Apple", "homemade-apple/files/homemade-apple-latin-400-normal.woff2", "400"]].forEach(function (f) { try { var ff = new FontFace(f[0], "url(" + F + f[1] + ")", { weight: f[2] }); ff.load().then(function (x) { document.fonts.add(x); }); } catch (e) {} });

  var INK = "#0b0708", IV = "#EDE3CF", PK = "#F2A0B8", GR = "#9a8d85", RD = "#b3263a", GD = "#d8b46a";
  var small = innerWidth <= 760;
  var PI = small ? "https://i.pinimg.com/736x/" : "https://i.pinimg.com/originals/";
  function pin(p) { return PI + p; }
  var P = {
    cow: "79/f9/39/79f9395ba9ebb18e63b426800e8a7fa9.jpg",
    cape: "61/b9/4c/61b94c75f4512cb8ebf826147dff7f6f.jpg",
    hair: "4f/82/a4/4f82a40c1343f7ec1bb2abcae2102155.jpg",
    slip: "b2/6c/3a/b26c3ad98f6769c3c13009f6925ff7e3.jpg",
    slip2: "a6/63/21/a663217a965ffccb448911f23c5d75ce.jpg",
    redwood: "75/bf/41/75bf414d75dab6a763867b85cac10e6c.jpg",
    opening: "fc/42/17/fc42170c053c5d2eeac1c29e6690a185.jpg",
    reddoor: "2e/f4/81/2ef481efc335741fe40cc6dfd1914b7c.jpg",
    purple: "4b/86/a6/4b86a67e15cad4064506ed05a74f7da0.jpg",
    bigwood: "83/bc/1c/83bc1cd7159b054dfc18092e0df69920.jpg",
    twowood: "83/1c/c2/831cc2270fab7e5117905426eb17cfcb.jpg",
    oldlon: "0d/7f/f7/0d7ff7970b900a40b1ee0020d57da827.jpg",
    gownlon: "e6/aa/68/e6aa683101f96e39fa8d50223f020236.jpg",
    y87old: "58/f5/28/58f528e39d78fc8aa97a4c75a15d546a.jpg",
    y87new: "83/ed/ac/83edac62ebd93805a6cab73aa450a5d4.jpg",
    y87bw: "e1/1c/76/e11c761c589448d6bfce84f3357c9cde.jpg",
    streep: "91/d4/28/91d4284489cd171f0a7c9154a7a9cf7c.jpg",
    msOld: "c2/bc/55/c2bc553c6c362350ed9e5419c954db8f.jpg",
    msNew: "d3/5f/58/d35f58164fd0cb654e38f63d86d74c5a.jpg",
    poster: "6b/c5/b7/6bc5b7bb23fce5ae0e83fbf8ecb6351e.jpg"
  };
  function im(k, alt, cls) { return "<img" + (cls ? " class='" + cls + "'" : "") + " src='" + pin(P[k]) + "' alt='" + alt + "' onerror=\"if(!this.dataset.r){this.dataset.r=1;this.src=this.src.replace('/originals/','/736x/')}\">"; }

  var css = document.createElement("style");
  css.textContent = [
    "#p" + ID + " > .une{display:none!important}",
    ".wd-w{position:relative;width:100vw;margin-left:calc(50% - 50vw);background:" + INK + ";color:" + IV + ";font-family:'EB Garamond',serif;box-sizing:border-box}",
    ".wd-w *{box-sizing:border-box}",
    ".wd-w img{max-width:none}",
    ".wd-w .hand{font-family:'Homemade Apple',cursive;color:" + PK + ";font-weight:400}",
    ".wd-w .j{font-family:'Princess Sofia',serif;font-weight:400}",
    ".wd-w .leg{font-size:14px;line-height:1.45;color:" + GR + "}",
    /* la forêt */
    ".wd-hero{position:relative;height:330vh}",
    ".wd-hero .st{position:sticky;top:0;height:100vh;overflow:hidden}",
    ".wd-hero .lay{position:absolute;inset:0;background-size:cover;background-position:center 40%;will-change:transform,opacity;opacity:0}",
    ".wd-hero .lay.l1{opacity:1}",
    ".wd-hero .nuit{position:absolute;inset:0;background:radial-gradient(ellipse 75% 65% at 50% 55%,rgba(11,7,8,0) 0%,rgba(11,7,8,.3) 60%,rgba(11,7,8,.9) 100%);pointer-events:none}",
    ".wd-hero .noir{position:absolute;inset:0;background:" + INK + ";opacity:0;pointer-events:none}",
    ".wd-hero .titre{position:absolute;inset:0;pointer-events:none}",
    ".wd-hero .lay{filter:brightness(1.55) contrast(1.15)}",
    ".wd-hero .kick{position:absolute;left:52px;top:36px;font-size:17px;letter-spacing:.04em;color:" + GR + "}",
    ".wd-hero h1{position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);margin:0;font:400 min(19vw,230px)/.82 'Princess Sofia',serif;color:" + PK + ";text-align:center;white-space:nowrap;text-shadow:0 6px 60px rgba(0,0,0,.85)}",
    ".wd-hero .sous{position:absolute;left:50%;top:calc(44% + min(11vw,135px));transform:translateX(-50%);font-size:min(3.2vw,30px);white-space:nowrap}",
    ".wd-hero .bas{position:absolute;left:52px;right:52px;bottom:34px;display:flex;justify-content:space-between;align-items:end;font-size:16px;color:" + GR + "}",
    ".wd-hero .chemin{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(640px,86vw);text-align:center;font-size:26px;line-height:1.45;color:" + IV + ";opacity:0;text-shadow:0 2px 30px #000}",
    ".wd-hero .chemin .hand{display:block;font-size:20px;margin-top:22px}",
    /* colonnes de texte */
    ".wd-col{position:relative;max-width:700px;margin:0 auto;padding:0 28px;font-size:21px;line-height:1.62}",
    ".wd-col p{margin:0 0 1.05em}",
    ".wd-col .gather{font-family:'Homemade Apple',cursive;color:" + PK + ";font-size:24px;margin-bottom:1.3em}",
    ".wd-col em{font-style:normal;color:" + PK + "}",
    ".wd-sec{position:relative;padding:14vh 0}",
    ".wd-k{font-size:16px;letter-spacing:.04em;color:" + GR + ";margin:0 0 6px}",
    ".wd-w .wd-h{font:400 min(13vw,96px)/.95 'Princess Sofia',serif!important;color:" + PK + "!important;margin:0 0 .45em!important;letter-spacing:0!important;text-transform:none!important;display:block!important}",
    /* l'ouverture du spectacle */
    ".wd-open{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);gap:56px;align-items:center;max-width:1240px;margin:0 auto;padding:0 52px}",
    ".wd-open .wd-col{padding:0;max-width:none}",
    ".wd-fig{position:relative;margin:0}",
    ".wd-fig img{display:block;width:100%;height:auto}",
    ".wd-fig .hand{position:absolute;font-size:15px;line-height:1.6;max-width:240px}",
    ".wd-fig figcaption{margin-top:12px}",
    /* la liste */
    ".wd-liste{position:fixed;left:40px;top:50%;transform:translateY(-50%) rotate(-4deg);width:230px;z-index:40;opacity:0;pointer-events:none;transition:opacity .6s;color:" + PK + ";text-shadow:0 1px 3px #0b0708,0 0 14px #0b0708,0 0 26px rgba(11,7,8,.8)}",
    ".wd-liste.on{opacity:1}",
    ".wd-liste p{margin:0 0 14px;font:400 15px/1.5 'Homemade Apple',cursive;color:" + IV + "}",
    ".wd-liste ol{list-style:none;margin:0;padding:0}",
    ".wd-liste li{position:relative;font:400 17px/1.5 'Homemade Apple',cursive;margin:0 0 10px;color:" + PK + ";transition:opacity .6s}",
    ".wd-liste li b{font-weight:400;margin-right:6px;opacity:.75}",
    ".wd-liste li i{position:absolute;left:-6px;top:52%;height:12px;width:0;background:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 12' preserveAspectRatio='none'%3E%3Cpath d='M2 8 C30 3 55 10 85 6 S140 3 165 7 S190 5 198 4' fill='none' stroke='%23F2A0B8' stroke-width='2.4' stroke-linecap='round'/%3E%3C/svg%3E\") left center/calc(100% ) 100% no-repeat;transition:width .8s cubic-bezier(.6,0,.2,1)}",
    ".wd-liste li.done{opacity:.55}",
    ".wd-liste li.done i{width:calc(100% + 12px)}",
    ".wd-liste .mn{margin-top:10px;font:400 14px/1.5 'Homemade Apple',cursive;color:" + IV + ";opacity:.8}",
    /* un objet */
    ".wd-obj{position:relative}",
    ".wd-obj .ph{position:relative;height:92vh;overflow:hidden}",
    ".wd-obj .ph img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform:scale(1.08);transition:transform 2.6s cubic-bezier(.2,.6,.2,1)}",
    ".wd-obj.vu .ph img{transform:scale(1)}",
    ".wd-obj .ph:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(11,7,8,.15) 40%,rgba(11,7,8,.95))}",
    ".wd-obj .tt{position:absolute;left:0;right:0;bottom:7vh;z-index:2;text-align:center}",
    ".wd-obj .num{font:400 18px/1 'EB Garamond',serif;letter-spacing:.3em;color:" + GR + "}",
    ".wd-obj .tt h3{margin:.12em 0 0;font:400 min(15vw,150px)/.9 'Princess Sofia',serif;color:" + PK + "}",
    ".wd-obj .tt .hand{font-size:min(4vw,20px)}",
    ".wd-obj .tx{padding:10vh 0 12vh}",
    ".wd-in{float:right;width:250px;margin:6px -150px 20px 34px;position:relative}",
    ".wd-in.g{float:left;margin:6px 34px 20px -40px}",
    ".wd-in img{display:block;width:100%;height:auto}",
    ".wd-in .hand{display:block;font-size:14px;line-height:1.6;margin-top:10px}",
    ".wd-in figcaption{margin-top:8px}",
    ".wd-duo{display:grid;grid-template-columns:1fr 1fr;gap:18px;max-width:1000px;margin:7vh auto 0;padding:0 28px}",
    ".wd-duo figure{margin:0;position:relative}",
    ".wd-duo img{display:block;width:100%;aspect-ratio:4/3;object-fit:cover}",
    ".wd-duo .hand{position:absolute;right:12px;top:-30px;font-size:15px}",
    /* la sorcière en deux actes */
    ".wd-actes{position:relative;padding:16vh 0 12vh;background:radial-gradient(ellipse 60% 50% at 50% 45%,#2a1418 0%," + INK + " 72%)}",
    ".wd-actes .wd-h{text-align:center}",
    ".wd-actes2{padding:0 0 12vh;background:" + INK + "}",
    ".wd-actes:not(.wd-actes2){padding-bottom:0}",
    ".wd-actes .wd-k{text-align:center}",
    ".wd-sort{position:relative;height:320vh;margin-top:6vh}",
    ".wd-sort .st{position:sticky;top:0;height:100vh;overflow:hidden;display:flex;align-items:center;justify-content:center}",
    ".wd-sort .au{position:absolute;inset:-8%;background-size:cover;background-position:center;filter:blur(60px) saturate(1.3);opacity:0;will-change:opacity}",
    ".wd-sort .fr{position:relative;height:min(86vh,1100px);aspect-ratio:2/3;box-shadow:0 40px 120px rgba(0,0,0,.85)}",
    ".wd-sort canvas{position:absolute;inset:0;width:100%;height:100%;display:block}",
    ".wd-sort .mot{position:absolute;top:50%;font:400 min(11vw,170px)/1 'Princess Sofia',serif;color:" + PK + ";white-space:nowrap;pointer-events:none;text-shadow:0 0 40px rgba(11,7,8,.9);will-change:opacity,transform}",
    ".wd-sort .m1{right:calc(50% + min(28.7vh,367px) + 3vw);transform:translateY(-50%)}",
    ".wd-sort .m2{left:calc(50% + min(28.7vh,367px) + 3vw);transform:translateY(-50%);opacity:0}",
    ".wd-sort .nt{position:absolute;left:50%;bottom:4vh;transform:translateX(-50%);font-size:17px;white-space:nowrap;text-shadow:0 1px 3px #0b0708,0 0 18px #0b0708;transition:opacity .5s}",
    ".wd-sort .flash{position:absolute;inset:0;background:radial-gradient(circle at 50% 58%,rgba(255,240,228,.9),rgba(242,160,184,.4) 30%,rgba(11,7,8,0) 75%);opacity:0;pointer-events:none;mix-blend-mode:screen}",
    ".wd-actes .leg{text-align:center;margin-top:10px}",
    ".wd-trio{display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px;max-width:1100px;margin:9vh auto 0;padding:0 28px}",
    ".wd-trio figure{margin:0}",
    ".wd-trio img{display:block;width:100%;aspect-ratio:3/4;object-fit:cover}",
    ".wd-trio figcaption{margin-top:10px}",
    ".wd-trio .y{font:400 30px/1 'Princess Sofia',serif;color:" + PK + ";display:block;margin-bottom:4px}",
    /* pourquoi la forêt */
    ".wd-bois{position:relative;overflow:hidden}",
    ".wd-bois .fd{position:absolute;inset:-10% 0;background:url(" + IMG + "foret4.jpg) center/cover;opacity:.55;will-change:transform}",
    ".wd-bois .fd:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg," + INK + " 0%,rgba(11,7,8,.55) 25%,rgba(11,7,8,.55) 75%," + INK + " 100%)}",
    ".wd-bois .wd-col{z-index:2}",
    ".wd-gal{position:relative;z-index:2;display:grid;grid-template-columns:1.4fr 1fr;grid-template-rows:auto auto;gap:16px;max-width:1160px;margin:8vh auto 0;padding:0 28px}",
    ".wd-gal figure{margin:0}",
    ".wd-gal .a{grid-row:1/3}",
    ".wd-gal img{display:block;width:100%;height:100%;object-fit:cover}",
    ".wd-gal .a img{aspect-ratio:4/5}",
    ".wd-gal .b img,.wd-gal .c img{aspect-ratio:16/10}",
    ".wd-gal .leg{grid-column:1/3}",
    /* le lendemain */
    ".wd-apres .wd-pair{display:grid;grid-template-columns:1fr 1fr;gap:16px;max-width:820px;margin:7vh auto 0;padding:0 28px}",
    ".wd-apres figure{margin:0;position:relative}",
    ".wd-apres img{display:block;width:100%;aspect-ratio:3/4;object-fit:cover}",
    ".wd-apres .hand{position:absolute;left:12px;bottom:-34px;font-size:14px}",
    ".wd-cite{margin:1.4em 0;padding:0;font:400 min(7vw,46px)/1.05 'Princess Sofia',serif;color:" + PK + ";text-align:center}",
    ".wd-cite span{display:block;margin-top:14px;font:400 15px/1.4 'EB Garamond',serif;color:" + GR + "}",
    /* fin */
    ".wd-fin{position:relative;padding:12vh 0 8vh;text-align:center}",
    ".wd-fin .q{max-width:820px;margin:0 auto;padding:0 28px;font:400 min(9vw,64px)/1.05 'Princess Sofia',serif;color:" + PK + "}",
    ".wd-fin .hand{display:block;margin-top:24px;font-size:18px}",
    ".wd-fiche{display:grid;grid-template-columns:repeat(3,1fr);gap:22px 34px;max-width:980px;margin:10vh auto 0;padding:0 28px;text-align:left}",
    ".wd-fiche dt{font-size:14px;letter-spacing:.04em;color:" + GR + "}",
    ".wd-fiche dd{margin:4px 0 0;font-size:20px}",
    ".wd-src{max-width:1100px;margin:10vh auto 0;padding:0 28px 14vh;columns:2 360px;column-gap:56px;font-size:14.5px;line-height:1.6;color:" + GR + ";text-align:left}",
    ".wd-src h4{column-span:all;margin:0 0 18px;font:400 40px/1 'Princess Sofia',serif;color:" + PK + "}",
    ".wd-src p{margin:0 0 10px;break-inside:avoid}",
    ".wd-src a{color:" + IV + "}",
    ".wd-rv{opacity:0;transform:translateY(26px);transition:opacity 1.1s,transform 1.1s cubic-bezier(.2,.6,.2,1)}",
    ".wd-rv.vu{opacity:1;transform:none}",
    "@media (max-width:1180px){.wd-in{margin-right:0}.wd-in.g{margin-left:0}}",
    "@media (max-width:1100px){.wd-liste{left:auto;right:18px;top:auto;bottom:18px;transform:rotate(-4deg);width:auto;max-width:72vw;text-align:right}.wd-liste p{display:none}.wd-liste li{display:none;font-size:15px;margin:0}.wd-liste li.cur{display:block}.wd-liste .mn{margin-top:2px;font-size:12px}}",
    "@media (max-width:760px){.wd-hero{height:280vh}.wd-hero .kick{left:20px;top:22px;font-size:14px}.wd-hero h1{font-size:23vw;white-space:normal;width:100%}.wd-hero .sous{top:calc(44% + 26vw);font-size:4.6vw}.wd-hero .bas{left:20px;right:20px;font-size:13px;flex-direction:column;align-items:flex-start;gap:6px}.wd-hero .chemin{font-size:20px}.wd-col{font-size:18.5px;padding:0 22px}.wd-open{grid-template-columns:1fr;padding:0 22px;gap:34px}.wd-in,.wd-in.g{float:none;width:72%;margin:8px auto 26px}.wd-duo{grid-template-columns:1fr;padding:0 22px}.wd-obj .ph{height:78vh}.wd-sort{height:280vh}.wd-sort .fr{height:auto;width:84vw;max-height:72vh}.wd-sort .mot{top:auto;font-size:19vw}.wd-sort .m1{right:auto;left:5vw;top:5vh;transform:none}.wd-sort .m2{left:auto;right:5vw;top:auto;bottom:9vh;transform:none}.wd-sort .nt{font-size:14px;bottom:3vh}.wd-trio{grid-template-columns:1fr 1fr;padding:0 22px}.wd-trio figure:last-child{grid-column:1/3}.wd-gal{grid-template-columns:1fr;padding:0 22px}.wd-gal .a{grid-row:auto}.wd-gal .leg{grid-column:auto}.wd-apres .wd-pair{padding:0 22px}.wd-fiche{grid-template-columns:1fr 1fr;padding:0 22px}.wd-src{padding:0 22px 12vh}.wd-sec{padding:11vh 0}}"
  ].join("\n");
  document.head.appendChild(css);

  var h = "";
  /* ---------- I. la forêt ---------- */
  h += "<section class='wd-hero'><div class='st'>" +
    "<div class='lay l1' style=\"background-image:url(" + IMG + "foret1.jpg)\"></div>" +
    "<div class='lay l2' style=\"background-image:url(" + IMG + "foret2.jpg)\"></div>" +
    "<div class='lay l3' style=\"background-image:url(" + IMG + "foret3.jpg)\"></div>" +
    "<div class='nuit'></div><div class='noir'></div>" +
    "<p class='kick'>X · the music room · on Sondheim</p>" +
    "<div class='titre'><h1>into the woods</h1><p class='sous hand'>a witch, a baker and a shopping list</p></div>" +
    "<p class='chemin'>Four fairy tales, one forest, three midnights.<span class='hand'>keep walking</span></p>" +
    "<div class='bas'><span>Into the Woods, Noël Coward Theatre, London · until 9 January 2027</span><span>scroll into the trees ↓</span></div>" +
    "</div></section>";

  /* ---------- l'ouverture ---------- */
  h += "<section class='wd-sec'><div class='wd-open'>" +
    "<div class='wd-col'>" +
    "<p class='gather'>Gather round, coven.</p>" +
    "<p>There's a witch in London right now who walks off with every review. She's in <em>Into the Woods</em>, the Stephen Sondheim and James Lapine musical, in Jordan Fein's revival. It opened at the Bridge Theatre last December, won the Olivier for best musical revival this spring and moved to the Noël Coward Theatre in September. Kate Fleetwood plays the Witch, and the critics keep saying the same thing: it's her show.</p>" +
    "<p>I haven't seen it. London isn't exactly a casual trip from where I live. But I've read everything I could find about it, and I think this witch deserves her own room in the house.</p>" +
    "<p>The idea of the musical is simple and honestly a bit genius. Take four fairy tales everyone knows, Cinderella, Jack and the Beanstalk, Little Red Riding Hood and Rapunzel, add a baker and his wife who can't have a baby, and send them all into the same woods at the same time. The first act ends at happily ever after. The second act is the morning after.</p>" +
    "</div>" +
    "<figure class='wd-fig wd-rv'>" + im("opening", "The cast of Into the Woods on the bare stage at the start of the show, London") +
    "<span class='hand' style='right:-8px;top:-46px;text-align:right'>the very start: everyone lined up in the dark, waiting to be told their story</span>" +
    "<figcaption class='leg'>Into the Woods, directed by Jordan Fein, designed by Tom Scutt. Photo Johan Persson.</figcaption></figure>" +
    "</div>" +
    "<div class='wd-col' style='margin-top:9vh'>" +
    "<p>So why can't the baker and his wife have a baby? Because of the witch next door. Years ago the baker's father stole from her garden. Greens for his pregnant wife, who was craving them, and a handful of beans he really shouldn't have touched. The witch caught him. She took the couple's newborn daughter as payment, and she cursed the house so the family would end with his son.</p>" +
    "<p>That daughter is Rapunzel. The baker is her brother. He just doesn't know it yet.</p>" +
    "<p>Then one day the witch knocks on the bakery door and offers a deal. Bring her four things before the third midnight, and she'll lift the curse. She even writes it down for them. Well, she doesn't, but I did.</p>" +
    "</div></section>";

  /* ---------- la liste (fixe) ---------- */
  var liste = "<div class='wd-liste'><p>for the witch, by the 3rd midnight</p><ol>" +
    "<li><b>i.</b>a white cow<i></i></li><li><b>ii.</b>a red cape<i></i></li><li><b>iii.</b>yellow hair<i></i></li><li><b>iv.</b>a gold slipper<i></i></li>" +
    "</ol><div class='mn'>still to find: <span class='nb'>4</span></div></div>";

  function objet(n, num, titre, note, photo, alt, corps) {
    return "<section class='wd-obj' data-n='" + n + "'><div class='ph'>" + im(photo, alt) +
      "<div class='tt'><span class='num'>" + num + "</span><h3>" + titre + "</h3><span class='hand'>" + note + "</span></div></div>" +
      "<div class='tx'>" + corps + "</div></section>";
  }

  h += "<div class='wd-objs'>";
  /* i. la vache */
  h += objet(0, "i", "a white cow", "the first thing on the list", "cow", "A white calf glowing in the dark",
    "<div class='wd-col'>" +
    "<p>The cow belongs to Jack, and Jack is the odd one out. He isn't from the Grimms, he's English. The version most of us grew up with was printed in London in 1807 by a publisher called Benjamin Tabart, and the story was already old by then. Jack's mother sends him to market to sell the cow because there's nothing left to eat, and he comes home with a handful of beans. She throws them out of the window. You know the rest.</p>" +
    "<p>In the musical the cow has a name, Milky White, and she's the closest thing the show has to a pet. She's also the key to the whole plot, because this is where Sondheim and Lapine tie everything together. The beans the baker gives Jack for his cow are the beans his own father stole from the witch's garden. One handful of beans, and four fairy tales get stuck to each other.</p>" +
    "</div>");
  /* ii. la cape */
  h += objet(1, "ii", "a red cape", "the second", "cape", "A red cloak thrown over a dark chest",
    "<div class='wd-col'>" +
    "<figure class='wd-in wd-rv'><img src='" + IMG + "rrh-wolf.jpg' alt='Gustave Doré, Little Red Riding Hood meeting the wolf, 1867'><span class='hand'>Doré, 1867. look at how close he stands</span><figcaption class='leg'>Gustave Doré, Le Petit Chaperon rouge, for Perrault's tales, 1867.</figcaption></figure>" +
    "<p>The cape is Little Red Riding Hood's, and her story is the oldest trap in the book. In Charles Perrault's version, from 1697, there is no huntsman. The wolf eats the grandmother, then eats the girl, and that's the end. Perrault adds a little moral at the bottom for young ladies: the most dangerous wolves aren't the loud ones, they're the gentle, charming ones who follow you all the way home.</p>" +
    "<p>The huntsman who cuts the wolf open and gets everyone out arrives later, with the Grimms, in 1812. The musical keeps a bit of both. Its wolf is very much Perrault's kind, a smooth talker who looks Red up and down like a menu. And Red comes out of his stomach changed. By the second act she's carrying a knife and wearing a cape made out of the wolf. Honestly, character development.</p>" +
    "</div>" +
    "<div class='wd-duo'><figure class='wd-rv'>" + im("redwood", "Little Red Riding Hood alone in the dark woods, Into the Woods, London") + "<span class='hand'>London: one red dot in a lot of dark</span></figure>" +
    "<figure class='wd-rv'><img src='" + IMG + "rrh-bed.jpg' alt='Gustave Doré, Little Red Riding Hood in bed with the wolf, 1867' style='object-position:50% 30%'></figure></div>" +
    "<p class='leg' style='max-width:1000px;margin:12px auto 0;padding:0 28px'>Into the Woods, London, photo Johan Persson. Gustave Doré, Little Red Riding Hood in bed with the wolf, 1867.</p>");
  /* iii. les cheveux */
  h += objet(2, "iii", "yellow hair", "the third. this one is personal", "hair", "A very long golden braid on a black background",
    "<div class='wd-col'>" +
    "<figure class='wd-in g wd-rv'><img src='" + IMG + "rap-tower.jpg' alt='Otto Ubbelohde, Rapunzel, 1907'><span class='hand'>Ubbelohde drew a real tower near Marburg</span><figcaption class='leg'>Otto Ubbelohde, Rapunzel, for the Grimms' tales, 1907.</figcaption></figure>" +
    "<p>The hair is Rapunzel's, which makes this the most personal thing on the list. Rapunzel is the witch's daughter. Not by birth, but she raised her, alone, in a tower with no door.</p>" +
    "<p>In the Grimms' first edition, the one from 1812, the witch has a name: Frau Gothel, which more or less means godmother. Every evening she climbs up Rapunzel's hair. Then a prince starts climbing it too, and Rapunzel gives everything away with one innocent question. She asks Frau Gothel why her clothes are getting so tight. She's pregnant, and nobody ever told her what that is.</p>" +
    "<p>The brothers decided that was too much for children, and in later editions they changed the line. Now Rapunzel asks why the witch is so much heavier to pull up than the prince. Which, honestly, is worse.</p>" +
    "<p>The musical takes the witch's side of this story seriously. She locked Rapunzel up to keep the world out, because the world is exactly what took everything from her. And the reviews of the London production keep coming back to the same thing: Fleetwood's witch is scary, she's very funny, and under all of it there's a mother who knows she's losing her child.</p>" +
    "</div>");
  h += "</div>";

  /* ---------- la sorcière en deux actes ---------- */
  h += "<section class='wd-actes'>" +
    "<p class='wd-k'>intermission</p><h2 class='wd-h'>the witch in two acts</h2>" +
    "<div class='wd-col'>" +
    "<p>Here's the twist about her own curse. The beans the baker's father stole weren't just any beans, and the witch's mother punished her for losing them. With age, and with ugliness. That's what the shopping list is really for. Those four things are the ingredients of a potion that will give her back her youth.</p>" +
    "</div>" +
    "</section><section class='wd-actes wd-actes2'><div class='wd-sort'><div class='st'><div class='au a1'></div><div class='au a2'></div>" +
    "<span class='mot m1'>before</span><span class='mot m2'>after</span>" +
    "<div class='fr'><canvas></canvas></div><div class='flash'></div>" +
    "<span class='nt hand'>keep scrolling, she's drinking it</span></div></div>" +
    "<p class='leg'>Meryl Streep as the Witch, before and after the potion, in Rob Marshall's film, 2014.</p>" +
    "<div class='wd-col' style='margin-top:8vh'>" +
    "<p>At the end of the first act she drinks it, and it works. She's young and beautiful again. But there's a catch she didn't see coming: her magic goes away with the ugliness. She gets her face back and loses her power.</p>" +
    "<p>I think about this a lot. The witch only stops being dangerous at the exact moment she becomes pretty. That's the whole witch costume we talked about in <em>the hat, the nose and the wart</em>, turned into one scene.</p>" +
    "<p>It's also the kind of part every generation gets its own version of. Bernadette Peters created it on Broadway in 1987. Meryl Streep played it in Disney's film in 2014. And now Kate Fleetwood, who one critic says has been the go-to for terrifying women ever since her Lady Macbeth.</p>" +
    "</div>" +
    "<div class='wd-trio'>" +
    "<figure class='wd-rv'>" + im("y87old", "Bernadette Peters as the Witch, Broadway, 1987") + "<figcaption><span class='y'>1987</span><span class='leg'>Bernadette Peters, the first Witch, on Broadway.</span></figcaption></figure>" +
    "<figure class='wd-rv'>" + im("streep", "Meryl Streep as the Witch in Into the Woods, 2014") + "<figcaption><span class='y'>2014</span><span class='leg'>Meryl Streep, after the spell, in Rob Marshall's film for Disney.</span></figcaption></figure>" +
    "<figure class='wd-rv'>" + im("oldlon", "Into the Woods, London, 2026") + "<figcaption><span class='y'>2026</span><span class='leg'>The London revival, Bridge Theatre then Noël Coward Theatre.</span></figcaption></figure>" +
    "</div></section>";

  /* iv. la pantoufle */
  h += "<div class='wd-objs'>" + objet(3, "iv", "a gold slipper", "the last one", "slip", "A golden slipper in an old painting",
    "<div class='wd-col'>" +
    "<figure class='wd-in wd-rv'><img src='" + IMG + "asch-grave.jpg' alt='Otto Ubbelohde, Aschenputtel at her mother's grave, 1907'><span class='hand'>her dress and her shoes come from a tree on her mother's grave</span><figcaption class='leg'>Otto Ubbelohde, Aschenputtel, 1907.</figcaption></figure>" +
    "<p>The last thing on the list is Cinderella's shoe, and if you grew up with Disney, the Grimms are about to ruin your evening. In their version, <em>Aschenputtel</em>, the slipper isn't glass. It's gold. The glass one comes from Perrault.</p>" +
    "<p>When the prince comes looking for the girl who fits it, the stepsisters don't just squeeze. Their mother hands them a knife. One cuts off her big toe, the other a piece of her heel, and each of them rides off with the prince until two birds sing to him to look at all the blood in the shoe. At the wedding the birds come back and peck out the sisters' eyes.</p>" +
    "<p>And the musical keeps all of it. The toe, the heel, the birds. Sondheim did not come to play.</p>" +
    "</div>" +
    "<div class='wd-duo' style='grid-template-columns:1fr;max-width:620px'><figure class='wd-rv'>" + im("slip2", "A white slipper held in a toothed trap") + "<span class='hand'>if the shoe fits. or else</span></figure></div>") + "</div>";

  /* ---------- pourquoi la forêt ---------- */
  h += "<section class='wd-sec wd-bois'><div class='fd'></div>" +
    "<div class='wd-col'>" +
    "<p class='wd-k'>a book behind the show</p><h2 class='wd-h'>why the woods</h2>" +
    "<p>Sondheim and Lapine started from a book: <em>The Uses of Enchantment</em>, published in 1976 by the child psychologist Bruno Bettelheim. His idea was that fairy tales aren't sweet little bedtime stories. They're how children rehearse growing up, and the dark forest is where it happens. You go in a child, and you come out different. Or you don't come out.</p>" +
    "<p>The London production takes that literally. Tom Scutt, who designed it, opens the show on almost nothing: the characters lined up on a bare stage around a raised platform, against black, a bit startled to find us looking at them, as if they're waiting for someone to tell them their story. Then the trees arrive, all at once. Critics keep describing those woods as huge and nightmarish, and very clearly inside the characters' heads.</p>" +
    "</div>" +
    "<div class='wd-gal'>" +
    "<figure class='a wd-rv'>" + im("bigwood", "The woods in Into the Woods, London") + "</figure>" +
    "<figure class='b wd-rv'>" + im("twowood", "Two characters in the woods, Into the Woods, London") + "</figure>" +
    "<figure class='c wd-rv'>" + im("purple", "A scene in the woods under purple light, Into the Woods, London") + "</figure>" +
    "<p class='leg'>Into the Woods, Bridge Theatre and Noël Coward Theatre. Set and costumes Tom Scutt, lighting Aideen Malone and Roland Horvath. Photos Johan Persson.</p>" +
    "</div></section>";

  /* ---------- le lendemain ---------- */
  h += "<section class='wd-sec wd-apres'><div class='wd-col'>" +
    "<p class='wd-k'>act two</p><h2 class='wd-h'>the morning after</h2>" +
    "<p>Act two is why people love this show, and why some kids leave the theatre very confused. Everyone got their wish. Then a giant's widow comes down the beanstalk looking for the boy who killed her husband, and the kingdom starts falling apart. People die. Not villains. People you liked.</p>" +
    "<p>And the witch is the one who says it out loud. While everybody else is busy blaming everybody else, she's the only one being honest about what they all did to get their happy endings. One review called her</p>" +
    "<p class='wd-cite'>\"the only sensible, self-aware person on the stage\"<span>Ticketmaster review of the Bridge Theatre production</span></p>" +
    "<p>and I think that's the whole point of her. In this story the witch isn't the monster of the woods. She's the one who tells you the truth about them, and then she leaves.</p>" +
    "</div>" +
    "<div class='wd-pair'><figure class='wd-rv'>" + im("gownlon", "Into the Woods, London, 2026") + "<span class='hand'>London. that dress</span></figure>" +
    "<figure class='wd-rv'>" + im("poster", "The original Broadway poster for Into the Woods, 1987") + "<span class='hand'>the 1987 poster. the letters are trees</span></figure></div>" +
    "</section>";

  /* ---------- fin ---------- */
  h += "<section class='wd-fin'>" +
    "<div class='wd-col' style='text-align:left'><p><em>Into the Woods</em> is at the Noël Coward Theatre in London until 9 January 2027. If one of you goes, please tell me everything, especially the dress.</p></div>" +
    "<p class='q'>If you went into the woods for one wish, what would you bring back?</p>" +
    "<span class='hand'>tell me in a raven</span>" +
    "<dl class='wd-fiche'>" +
    "<div><dt>show</dt><dd>Into the Woods</dd></div>" +
    "<div><dt>music and lyrics</dt><dd>Stephen Sondheim</dd></div>" +
    "<div><dt>book</dt><dd>James Lapine</dd></div>" +
    "<div><dt>first night</dt><dd>Old Globe, San Diego, 1986</dd></div>" +
    "<div><dt>Broadway</dt><dd>5 November 1987</dd></div>" +
    "<div><dt>the witch now</dt><dd>Kate Fleetwood, London</dd></div>" +
    "</dl>" +
    "<div class='wd-src'><h4>where I found this</h4>" +
    "<p>Into the Woods, Wikipedia, and the Internet Broadway Database for the original 1987 production.</p>" +
    "<p>Bruno Bettelheim, The Uses of Enchantment, 1976.</p>" +
    "<p>Reviews of the London production: London Theatre, WhatsOnStage, BroadwayWorld, The Stage, Time Out, The Jewish Chronicle, Ticketmaster; London Theatre interviews with Jordan Fein, Tom Scutt and Kate Fleetwood; Bridge Theatre cast pages.</p>" +
    "<p>Rapunzel, 1812 and 1857 versions compared, translated by D. L. Ashliman, University of Pittsburgh. Aschenputtel, Grimm, translated by D. L. Ashliman. Charles Perrault, Le Petit Chaperon rouge, 1697. Benjamin Tabart, The History of Jack and the Bean-Stalk, 1807.</p>" +
    "<p>Pictures: Gustave Doré, engravings for Perrault's tales (1867) and Dante's Inferno, Wikimedia Commons, public domain, toned by me. Otto Ubbelohde, illustrations for the Grimms' tales, 1907, public domain. Production photos Johan Persson; 1987 production photos Martha Swope; film still Disney, 2014.</p>" +
    "</div></section>";

  var w = document.createElement("div"); w.className = "wd-w"; w.innerHTML = liste + h;
  var et = b.querySelector(".etiquettes"); if (et) b.insertBefore(w, et); else b.appendChild(w);

  /* ---------- comportements ---------- */
  var hero = w.querySelector(".wd-hero"), L1 = w.querySelector(".l1"), L2 = w.querySelector(".l2"), L3 = w.querySelector(".l3"), noir = w.querySelector(".noir"), tit = w.querySelector(".titre"), chem = w.querySelector(".chemin");
  function cl(x) { return Math.max(0, Math.min(1, x)); }
  function seg(p, a, z) { return cl((p - a) / (z - a)); }
  function foret() {
    var r = hero.getBoundingClientRect(), tot = hero.offsetHeight - innerHeight, p = cl(-r.top / tot);
    if (r.bottom < 0) return;
    var a = seg(p, 0, .42), bb = seg(p, .3, .74), cc = seg(p, .62, 1);
    L1.style.transform = "scale(" + (1 + a * .55) + ")"; L1.style.opacity = 1 - seg(p, .3, .42);
    L2.style.transform = "scale(" + (1.05 + bb * .5) + ")"; L2.style.opacity = seg(p, .3, .42) * (1 - seg(p, .62, .74));
    L3.style.transform = "scale(" + (1.05 + cc * .45) + ")"; L3.style.opacity = seg(p, .62, .74);
    tit.style.opacity = 1 - seg(p, .08, .22); tit.style.transform = "translateY(" + (-seg(p, 0, .25) * 60) + "px)";
    chem.style.opacity = seg(p, .4, .5) * (1 - seg(p, .64, .72));
    noir.style.opacity = seg(p, .82, 1) * .9;
  }

  var liste = w.querySelector(".wd-liste"), lis = liste.querySelectorAll("li"), nb = liste.querySelector(".nb");
  var zones = w.querySelectorAll(".wd-objs, .wd-actes"), objs = w.querySelectorAll(".wd-obj");
  function suivi() {
    var vh = innerHeight, first = w.querySelector(".wd-objs").getBoundingClientRect(), last = w.querySelectorAll(".wd-objs")[1].getBoundingClientRect();
    var ac = w.querySelector(".wd-actes").getBoundingClientRect(), ac2 = w.querySelector(".wd-actes2").getBoundingClientRect();
    liste.classList.toggle("on", first.top < vh * .55 && last.bottom > vh * .45 && !(ac.top < vh * .7 && ac2.bottom > vh * .3));
    var done = 0;
    objs.forEach(function (o) { var n = +o.getAttribute("data-n"); var r = o.querySelector(".tx").getBoundingClientRect(); var d = r.top < vh * .5; lis[n].classList.toggle("done", d); if (d) done++; });
    for (var k = 0; k < lis.length; k++) lis[k].classList.toggle("cur", k === Math.min(done, 3));
    nb.textContent = done >= 4 ? "nothing. run home" : String(4 - done);
  }

  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("vu"); io.unobserve(e.target); } }); }, { threshold: .18 });
  w.querySelectorAll(".wd-rv, .wd-obj").forEach(function (e) { io.observe(e); });

  var fd = w.querySelector(".wd-bois .fd"), bois = w.querySelector(".wd-bois");
  function para() { var r = bois.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; fd.style.transform = "translateY(" + ((r.top + r.height / 2 - innerHeight / 2) * -.12) + "px) scale(1.06)"; }

  var raf = 0;
  function tout() { raf = 0; foret(); suivi(); para(); }
  addEventListener("scroll", function () { if (!raf) raf = requestAnimationFrame(tout); }, { passive: true });
  addEventListener("resize", tout); tout();

  /* la potion : la sorcière en deux actes */
  var sort = w.querySelector(".wd-sort"), cv = sort.querySelector("canvas"), fr = sort.querySelector(".fr"), cx = cv.getContext("2d");
  var a1 = sort.querySelector(".a1"), a2 = sort.querySelector(".a2"), m1 = sort.querySelector(".m1"), m2 = sort.querySelector(".m2"), nt = sort.querySelector(".nt"), fl = sort.querySelector(".flash");
  a1.style.backgroundImage = "url(" + pin(P.msOld) + ")"; a2.style.backgroundImage = "url(" + pin(P.msNew) + ")";
  function charge(k) { var i = new Image(); i.onload = dessine; i.onerror = function () { if (!i.dataset) return; if (i.src.indexOf("/originals/") > -1) i.src = i.src.replace("/originals/", "/736x/"); }; i.src = pin(P[k]); return i; }
  var IA = charge("msOld"), IB = charge("msNew");
  var GW = 120, GH = 180, NZ = new Float32Array(GW * GH);
  (function () {
    function h(x, y, s) { var n = Math.sin(x * 127.1 + y * 311.7 + s * 74.7) * 43758.5453; return n - Math.floor(n); }
    function vn(x, y, s) { var xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
      return (h(xi, yi, s) * (1 - u) + h(xi + 1, yi, s) * u) * (1 - v) + (h(xi, yi + 1, s) * (1 - u) + h(xi + 1, yi + 1, s) * u) * v; }
    for (var y = 0; y < GH; y++) for (var x = 0; x < GW; x++) { var f = 0, a = .5, q = 1 / 22; for (var o = 0; o < 5; o++) { f += a * vn(x * q, y * q, o); a *= .5; q *= 2.1; } NZ[y * GW + x] = f; }
  })();
  var MK = document.createElement("canvas"); MK.width = GW; MK.height = GH; var mx = MK.getContext("2d"), MD = mx.createImageData(GW, GH);
  var RK = document.createElement("canvas"); RK.width = GW; RK.height = GH; var rx = RK.getContext("2d"), RD = rx.createImageData(GW, GH);
  var Q = 0;
  function masques(t) {
    for (var y = 0; y < GH; y++) for (var x = 0; x < GW; x++) {
      var i = y * GW + x, dx = (x / GW - .5) * 1.1, dy = (y / GH - .6), d = Math.sqrt(dx * dx + dy * dy) * .8 + NZ[i] * .55;
      var m = Math.max(0, Math.min(1, (t - d) / .03)); MD.data[i * 4 + 3] = m * 255;
      var e = 1 - Math.min(1, Math.abs(d - t) / .045); e = e > 0 ? e * e : 0;
      RD.data[i * 4] = 255; RD.data[i * 4 + 1] = 110 + e * 120; RD.data[i * 4 + 2] = 70 + e * 90; RD.data[i * 4 + 3] = e * 230;
    }
    mx.putImageData(MD, 0, 0); rx.putImageData(RD, 0, 0);
  }
  function couvre(img, s) {
    var W = cv.width, H = cv.height, iw = img.naturalWidth, ih = img.naturalHeight, k = Math.max(W / iw, H / ih) * s, dw = iw * k, dh = ih * k;
    cx.drawImage(img, (W - dw) / 2, (H - dh) * .35, dw, dh);
  }
  function taille() { var r = fr.getBoundingClientRect(), dp = Math.min(2, devicePixelRatio || 1); cv.width = Math.round(r.width * dp); cv.height = Math.round(r.height * dp); }
  function dessine() {
    if (!cv.width) taille();
    var W = cv.width, H = cv.height; cx.globalCompositeOperation = "source-over"; cx.filter = "none"; cx.clearRect(0, 0, W, H);
    var t = -0.04 + Q * 1.12;
    if (Q > 0 && IB.complete && IB.naturalWidth) {
      masques(t);
      couvre(IB, 1.08 - Q * .08);
      cx.globalCompositeOperation = "destination-in"; cx.imageSmoothingEnabled = true; cx.drawImage(MK, 0, 0, W, H);
    }
    cx.globalCompositeOperation = "destination-over";
    if (IA.complete && IA.naturalWidth) { cx.filter = "saturate(" + (1 - Q * .5) + ") brightness(" + (1 - Q * .35) + ")"; couvre(IA, 1 + Q * .05); cx.filter = "none"; }
    if (Q > 0 && Q < 1) { cx.globalCompositeOperation = "lighter"; cx.globalAlpha = .7; cx.filter = "blur(" + Math.round(W / 60) + "px)"; cx.drawImage(RK, 0, 0, W, H); cx.globalAlpha = 1; cx.filter = "blur(" + Math.round(W / 400) + "px)"; cx.drawImage(RK, 0, 0, W, H); cx.filter = "none"; }
    cx.globalCompositeOperation = "source-over";
  }
  var fini = false;
  function potion() {
    var r = sort.getBoundingClientRect(), tot = sort.offsetHeight - innerHeight; if (r.bottom < 0 || r.top > innerHeight) return;
    var p = cl(-r.top / tot), q = seg(p, .14, .82); q = q < .5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2;
    a1.style.opacity = (1 - q) * .35; a2.style.opacity = q * .55;
    m1.style.opacity = 1 - seg(q, .05, .45); m2.style.opacity = seg(q, .6, .95);
    fl.style.opacity = Math.max(0, 1 - Math.abs(q - .95) / .05) * .75;
    var f = q >= .999; if (f !== fini) { fini = f; nt.style.opacity = 0; setTimeout(function () { nt.textContent = fini ? "and just like that, no more magic" : "keep scrolling, she's drinking it"; nt.style.opacity = 1; }, 300); }
    if (Math.abs(q - Q) > .001 || !cv.width) { Q = q; dessine(); }
  }
  addEventListener("scroll", function () { requestAnimationFrame(potion); }, { passive: true });
  addEventListener("resize", function () { taille(); dessine(); potion(); });
  taille(); potion();
})();
