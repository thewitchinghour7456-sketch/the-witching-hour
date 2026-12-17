/* IX the gallery : the hat, the nose and the wart. Acte I la loge (3D), acte II le cabinet de curiosités (3D), acte III le collage. */
(function () {
  var me = document.currentScript && document.currentScript.src || "";
  var ID = (me.match(/[?&]id=(\d+)/) || [])[1] || window.CHAPEAU_ID || "836276376343658496";
  var b = ID ? document.getElementById("p" + ID) : document.querySelector("[data-chapeau]");
  if (!b || b.querySelector(".ch-w")) return;
  var BASE = me.replace(/site\/chapeau\.js.*$/, "");
  var c = b.querySelector(".corps"); if (c) c.style.display = "none";
  var h2 = b.querySelector("h2"); if (h2) h2.style.display = "none";
  var une = b.querySelector(":scope > .une"); if (une) une.style.display = "none";
  for (var an = b; an && an !== document.body; an = an.parentElement) { var ov = getComputedStyle(an); if (/(hidden|auto|scroll)/.test(ov.overflowX + ov.overflowY)) { an.style.overflow = "visible"; an.style.overflowX = "clip"; } }

  var F = "https://cdn.jsdelivr.net/npm/@fontsource/";
  [["EB Garamond", "eb-garamond/files/eb-garamond-latin-400-normal.woff2", "400"], ["EB Garamond", "eb-garamond/files/eb-garamond-latin-500-normal.woff2", "500"], ["Princess Sofia", "princess-sofia/files/princess-sofia-latin-400-normal.woff2", "400"], ["Homemade Apple", "homemade-apple/files/homemade-apple-latin-400-normal.woff2", "400"]].forEach(function (f) { try { var ff = new FontFace(f[0], "url(" + F + f[1] + ")", { weight: f[2] }); ff.load().then(function (x) { document.fonts.add(x); }); } catch (e) {} });

  var INK = "#0b0708", IV = "#EDE3CF", PK = "#F2A0B8", GR = "#9a8d85", BX = "#5c1020";
  var W = "https://upload.wikimedia.org/wikipedia/commons/", T = "https://thumb.wikimedia.org/wikipedia/commons/thumb/";
  var IMG = {
    louse: { u: W + "7/7d/Mother_Louse%2C_of_Louse_Hall%2C_near_Oxford._%28BM_Ee%2C6.130%29.jpg", w: 1272, h: 1600 },
    goya: { u: T + "9/9b/Plate_23_from_%27Los_Caprichos%27-_These_specks_of_dust_%28Aquellos_polbos.%29_MET_DP816910.jpg/1280px-Plate_23_from_%27Los_Caprichos%27-_These_specks_of_dust_%28Aquellos_polbos.%29_MET_DP816910.jpg", w: 1280, h: 1770 },
    durer: { u: T + "b/bc/Albrecht_D%C3%BCrer%2C_Witch_Riding_on_a_Goat%2C_c._1500-1501%2C_NGA_6674.jpg/1280px-Albrecht_D%C3%BCrer%2C_Witch_Riding_on_a_Goat%2C_c._1500-1501%2C_NGA_6674.jpg", w: 1280, h: 2037 },
    hopkins: { u: W + "0/07/Matthew_Hopkins_Witch_Finder_Generall_%28BM_1868%2C0808.3233%29.jpg", w: 1259, h: 1600 },
    oz: { u: T + "6/63/Wicked_Witch.jpg/1280px-Wicked_Witch.jpg", w: 1280, h: 1592 }
  };
  window.CH_IMG = IMG;

  var css = document.createElement("style");
  css.textContent = [
    "#p" + ID + " > .une{display:none!important}",
    ".ch-w{position:relative;width:100vw;margin-left:calc(50% - 50vw);background:" + INK + ";color:" + IV + ";font-family:'EB Garamond',serif;box-sizing:border-box}",
    ".ch-w *{box-sizing:border-box}",
    ".ch-w .hand{font-family:'Homemade Apple',cursive;color:" + PK + "}",
    ".ch-w .sc{font:500 12px/1.4 'EB Garamond',serif;letter-spacing:.32em;text-transform:uppercase;color:" + GR + "}",
    ".ch-w .j{font-family:'Princess Sofia',serif;font-weight:400}",
    // la scène 3D collante derrière le texte
    ".ch-stage{position:sticky;top:0;height:100vh;margin-bottom:-100vh;overflow:hidden;z-index:0}",
    ".ch-stage canvas{position:absolute;inset:0;width:100%!important;height:100%!important;display:block}",
    ".ch-stage .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 46%,transparent 40%,rgba(11,7,8,.78) 100%)}",
    ".ch-stage .noir{position:absolute;inset:0;background:#000;opacity:0;pointer-events:none}",
    ".ch-stage .load{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-size:20px;transition:opacity 1s}",
    ".ch-stage .grain{position:absolute;inset:0;pointer-events:none;opacity:.18;mix-blend-mode:overlay;background-image:url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")}",
    ".ch-stage .bar{position:absolute;left:48px;right:48px;bottom:30px;display:flex;gap:6px;pointer-events:none}",
    ".ch-stage .bar i{flex:1;height:1px;background:rgba(237,227,207,.18);transition:background .6s}",
    ".ch-stage .bar i.on{background:" + PK + "}",
    ".ch-stage .room{position:absolute;right:48px;top:30px;pointer-events:none}",
    // le texte qui défile
    ".ch-flow{position:relative;z-index:1;pointer-events:none}",
    ".ch-sec{min-height:170vh;padding:30vh 0 40vh;display:flex}",
    ".ch-sec.r{justify-content:flex-end}",
    ".ch-card{pointer-events:auto;width:min(470px,90vw);margin:0 56px;padding:40px 40px 36px;background:linear-gradient(180deg,rgba(11,7,8,.86),rgba(11,7,8,.78));backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);position:relative}",
    ".ch-card:before{content:'';position:absolute;left:0;top:28px;bottom:28px;width:1px;background:" + PK + ";opacity:.7}",
    ".ch-card .k{display:block;margin-bottom:14px}",
    ".ch-card h3{margin:0 0 18px;font:400 52px/1 'Princess Sofia',serif;color:" + PK + "}",
    ".ch-card p{margin:0 0 14px;font-size:18.5px;line-height:1.62;color:" + IV + "}",
    ".ch-card p:last-child{margin-bottom:0}",
    ".ch-card .lede{font-size:22px;color:" + PK + ";font-family:'Princess Sofia',serif}",
    ".ch-card .note{display:block;margin:22px 0 0;font-size:17px;transform:rotate(-3deg);transform-origin:left}",
    ".ch-card a{color:" + PK + "}",
    // héro
    ".ch-hero{height:100vh;position:relative;pointer-events:none}",
    ".ch-hero h1{position:absolute;left:52px;bottom:16vh;margin:0;font:400 min(15vh,150px)/.86 'Princess Sofia',serif;color:" + PK + ";text-shadow:0 4px 40px rgba(0,0,0,.6)}",
    ".ch-hero h1 span{display:block;padding-left:min(9vw,140px)}",
    ".ch-hero .top{position:absolute;left:52px;right:52px;top:30px;display:flex;justify-content:space-between}",
    ".ch-hero .n1{position:absolute;left:52px;bottom:8vh;font-size:19px;transform:rotate(-2deg)}",
    ".ch-hero .cue{position:absolute;right:52px;bottom:8vh;font:400 20px 'EB Garamond',serif;color:" + GR + "}",
    // acte III : le collage
    ".ch-col{position:relative;z-index:2;height:420vh;background:" + INK + "}",
    ".ch-col .st{position:sticky;top:0;height:100vh;overflow:hidden}",
    ".ch-col .big{position:absolute;left:50%;top:50%;transform:translate(-50%,-52%);font:400 min(52vh,48vw)/.8 'Princess Sofia',serif;color:transparent;-webkit-text-stroke:1px rgba(242,160,184,.5);white-space:nowrap;pointer-events:none}",
    ".ch-col .fr{position:absolute;background-repeat:no-repeat;will-change:transform;filter:drop-shadow(0 10px 22px rgba(0,0,0,.65)) contrast(1.05)}",
    ".ch-col .fr.g{filter:drop-shadow(0 10px 22px rgba(0,0,0,.65)) sepia(1) hue-rotate(50deg) saturate(1.5) brightness(.72) contrast(1.1)}",
    ".ch-col .lab{position:absolute;font-size:15px;white-space:nowrap;opacity:0;transition:opacity .8s}",
    ".ch-col .lab.on{opacity:1}",
    ".ch-col .lab i{position:absolute;height:1px;background:" + PK + ";top:12px;transform-origin:left}",
    ".ch-col .hd{position:absolute;left:52px;top:30px}",
    ".ch-col .cap{position:absolute;left:52px;top:16vh;width:min(380px,40vw);font-size:18px;line-height:1.6;opacity:0;transition:opacity 1s}",
    ".ch-col .cap.on{opacity:1}",
    // fin
    ".ch-end{position:relative;z-index:2;background:" + INK + ";padding:16vh 52px 12vh;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,560px);gap:6vw}",
    ".ch-end h3{margin:0;font:400 min(11vh,110px)/.9 'Princess Sofia',serif;color:" + PK + "}",
    ".ch-end p{margin:0 0 16px;font-size:20px;line-height:1.62}",
    ".ch-end .q{font:400 34px/1.25 'Princess Sofia',serif;color:" + PK + ";margin-top:28px}",
    ".ch-src{position:relative;z-index:2;background:" + INK + ";padding:0 52px 14vh;columns:2 360px;column-gap:56px;font-size:14.5px;line-height:1.6;color:" + GR + "}",
    ".ch-src h4{column-span:all;margin:0 0 18px;font:400 40px/1 'Princess Sofia',serif;color:" + PK + "}",
    ".ch-src p{margin:0 0 10px;break-inside:avoid}",
    ".ch-src a{color:" + IV + "}",
    "@media (max-width:760px){.ch-card{margin:0 16px;padding:26px 22px}.ch-card h3{font-size:40px}.ch-card p{font-size:17px}.ch-hero h1{left:22px;font-size:17vw}.ch-hero .top,.ch-hero .n1{left:22px}.ch-end{grid-template-columns:1fr;padding:12vh 22px}.ch-src{padding:0 22px 12vh}.ch-stage .bar{left:16px;right:16px}}"
  ].join("\n");
  document.head.appendChild(css);

  // le texte de l'article, découpé en arrêts (k = arrêt de caméra dans la scène 3D)
  var S = [
    { k: 1, side: "l", sc: "I · the dressing room", h: "the witch everyone draws", p: ["<span class='lede'>Gather round, coven.</span>", "Ask anyone to draw a witch and you’ll get the same lady every single time. Black pointy hat, hooked nose, a wart on the chin, maybe green skin, a broom leaning somewhere. When a boy in my class called me a witch at eleven, he didn’t need to explain. We both saw her.", "What I only found out much later is that she’s a costume put together over five centuries, and almost none of it belonged to the women who were actually accused. So let’s take her apart, piece by piece."], n: "step through the mirror ↓" },
    { k: 2, side: "r", sc: "II · case 1 · Dürer, c. 1500 · Baldung, 1510", h: "before the hat, there was no hat", p: ["Picture Nuremberg around 1500. Albrecht Dürer is bent over a copper plate barely bigger than a playing card, engraving a witch. She’s old, naked, riding a goat backwards through the air, and her hair blows the wrong way, against the wind. That’s the joke and the threat at the same time: a witch turns everything upside down, even her hair.", "Ten years later his former student Hans Baldung Grien makes a woodcut of a whole group of them getting ready for the sabbath. Still naked, hair everywhere, smoke and bones. No hats. In these first famous pictures the witch is all body, and the body is the scary part.", "The broom is older, by the way. The oldest picture of witches on brooms is from 1451, and I told that story in the altar room.", "The real accused looked nothing like any of this. Historians think about three quarters were women, a lot of them poor and over fifty. They went to court in whatever an ordinary village woman wore that year."] },
    { k: 3, side: "l", sc: "II · case 2 · Mother Louse, Oxford · a capotain", h: "so where does the hat come from", p: ["Short answer: nobody knows for sure, and anyone who tells you otherwise in a 30 second video is skipping the boring part. But the trail is really interesting.", "The version you’ve probably seen says medieval women brewers wore tall pointy hats to stand out at the market, and got turned into witches when men took over beer. I wanted it to be true so badly. It mostly isn’t. The beer historian Christina Wade calls the tall-hat part “patently false”, and the famous print used as proof, Mother Louse, shows an innkeeper near Oxford in the late 1600s in a hat lots of women wore back then.", "That last detail is actually the clue. From the 1590s to the mid-1600s, men and women in England wore a tall black, slightly pointed hat called a capotain. Then fashion moved on, and the old women in the countryside kept wearing it. An out-of-date hat on an old village woman became shorthand for someone stuck in the past, a bit odd, a bit suspicious. In Wales that tall black hat even ended up in the national costume."], n: "the hat in the case is a capotain, worn by everyone in the 1620s" },
    { k: 4, side: "r", sc: "II · case 3 · Goya, Caprichos, 1799 · Witches’ Flight, 1797–98", h: "a hat that meant guilty", p: ["There’s a darker trail too. In 1215 the Church ordered Jews to wear something that marked them out, and in parts of Europe that became a pointed hat, the Judenhut. The historian Peter Burke linked the witch’s hat to it.", "And in Spain, people condemned by the Inquisition were paraded in a tall paper cone painted with their crimes. Goya, who hated the Inquisition, drew a woman hunched under one of those cones in 1799 while her sentence is read out, and he put the same hats, painted with flames, on his witches. Before it meant witch, a pointed hat already meant guilty.", "The witch finally puts it on for good in the cheap little storybooks sold in England in the 1700s, called chapbooks. One of the woodcuts usually given as the first is from around 1720. By the 1800s she wore it in every children’s book."] },
    { k: 5, side: "l", sc: "II · case 4 · left empty on purpose", h: "the nose", p: ["This is the part that made me stop for a while.", "Around 1170, someone decorating an enamel box with the crucifixion gave one man beside the cross a huge hooked nose, way out of proportion with everyone else. He’s meant to be Jewish. The art historian Sara Lipton has shown that before then, Jews in Christian art had no special face at all, and that this nose spread through the 1200s as a way to make them look foreign at a glance.", "The historian Magda Teter, who works on how Europe imagined both Jews and witches, points out how much moved from one to the other: the nose, the warts, the bad smell, the secret night meetings where children get hurt. Add the fact that most accused witches really were old women, and you get the crone. So that Halloween nose carries a lot more than it looks like."], n: "no picture in this case. I’m not reprinting that caricature" },
    { k: 6, side: "r", sc: "II · case 5 · The Discovery of Witches, 1647", h: "the wart", p: ["The wart is the one piece that comes straight out of the courtroom.", "In England people believed a witch fed a little demon, her familiar, with her own blood, so investigators went looking for the spot it drank from. Women were stripped and searched, and a mole or a skin tag could be enough. In Lancashire on 2 July 1634, midwives and surgeons examined the women accused in a local scare and wrote everything down. On three of them they found “nothing unnatural”. On another, Margaret Johnson, “two things which may be called teats”. Nineteen years later a panel searched Anne Bodenham, who was about 80, and said she had “the marks of an absolute Witch”. She was condemned to hang.", "I don’t think I’ll ever look at a costume wart the same way."], n: "the familiars in the case have names: Jarmara, Vinegar Tom, Sacke & Sugar" },
    { k: 7, side: "l", sc: "II · case 6 · W. W. Denslow, 1900", h: "the green", p: ["The last piece is the newest. In L. Frank Baum’s book from 1900, the Wicked Witch of the West isn’t green at all. She has one eye “as powerful as a telescope”, and in the original drawings she carries an umbrella. Her whole story before Hollywood is in the library.", "Then MGM shot The Wizard of Oz in Technicolor and wanted every colour to pop. Dorothy’s shoes went ruby, Margaret Hamilton’s skin went green. On 23 December 1938 she was burned on the face and hand while filming her exit from Munchkinland in a burst of fire. The green witch is barely older than our grandparents, and she was made to look good on colour film."] },
    { k: 8, side: "r", sc: "II · the last case", h: "the witch today", p: ["Nobody gets tried for witchcraft in Europe anymore, but the word didn’t go anywhere, and it still lands on the same women. The French journalist Mona Chollet wrote a whole book about it in 2018, Sorcières. Her witches of today are the women who are “without”: without a husband, without kids, without youth. We don’t burn single women and widows anymore, she says, but the stereotypes about women on their own are still stubborn. In France the book was everywhere.", "Taking the word back started way before TikTok. On Halloween 1968 a feminist group in New York called itself W.I.T.C.H., put on black robes and pointy hats, and marched down Wall Street to put a hex on it. Same hat as the storybooks, opposite meaning. And in 2022 Scotland’s First Minister formally apologised to the roughly 4,000 people accused under the country’s old witchcraft law. “Those who met this fate were not witches,” she said, “they were people, and they were overwhelmingly women.”", "Now there’s WitchTok, with more than 30 billion views on the hashtag and a lot of young women calling themselves baby witches. Their witch is young and pretty, with candles and crystals and a really good aesthetic. I love that, it’s half the reason this blog exists. But it’s kind of funny that the old woman alone with her cat is still the insult while the girl with the candles is a trend. The stereotype changed outfits. It didn’t go away."], n: "the last case holds the hat itself. it’s ours now" }
  ];

  var w = document.createElement("div"); w.className = "ch-w";
  var bars = ""; for (var i = 0; i < 9; i++) bars += "<i></i>";
  var h = "<div class='ch-stage'><div class='vig'></div><div class='grain'></div><div class='noir'></div><div class='load hand'>lighting the bulbs…</div><div class='room sc'>IX · the gallery</div><div class='bar'>" + bars + "</div></div>";
  h += "<div class='ch-flow'><section class='ch-hero' data-k='0'><div class='top'><span class='sc'>the witching hour</span></div><h1>the hat, the nose<span>&amp; the wart</span></h1><span class='n1 hand'>who put this costume together?</span><span class='cue'>scroll ↓</span></section>";
  S.forEach(function (s) {
    h += "<section class='ch-sec " + s.side + "' data-k='" + s.k + "'><div class='ch-card'><span class='k sc'>" + s.sc + "</span><h3>" + s.h + "</h3>" + s.p.map(function (x) { return "<p>" + x + "</p>"; }).join("") + (s.n ? "<span class='note hand'>" + s.n + "</span>" : "") + "</div></section>";
  });
  h += "</div>";
  // acte III
  h += "<section class='ch-col'><div class='st'><div class='big'>witch</div><div class='hd sc'>III · the collage</div><div class='cap'>Put her back together and she’s a collage. An old-fashioned hat nobody else wanted. A nose borrowed from anti-Jewish caricature. A wart from body searches. Green skin from a colour film. The real women who were accused are barely in there.</div></div></section>";
  h += "<section class='ch-end'><h3>so whose face is under the hat?</h3><div><p>I still love the hat, honestly. I think it’s ours now. I just like wearing it knowing where it’s been.</p><p class='q'>So tell me, coven: if you had to draw a witch today without any of these pieces, what would she look like?</p></div></section>";
  h += "<section class='ch-src'><h4>sources</h4>" + [
    ["Albrecht Dürer, Witch Riding on a Goat, c. 1500", "https://www.nga.gov/artworks/6674-witch-riding-goat", "National Gallery of Art"],
    ["Hans Baldung Grien, The Witches, 1510", "https://wikipedia.com/wiki/The_Witches_(Hans_Baldung)", "Wikipedia"],
    ["Who was accused, Levack’s estimates", "https://publications.essex.ac.uk/esj/article/id/12/", "J. W. E. Chaplin, Essex Student Journal"],
    ["The hat theories", "https://www.history.com/articles/witch-hat-costume-origins", "History.com"],
    ["The capotain", "https://en.wikipedia.org/wiki/Capotain", "Wikipedia"],
    ["Welsh dress", "https://www.aber.ac.uk/en/news/archive/2025/10/title-284553-en.html", "Mari Ellis Dunning, Aberystwyth University"],
    ["Against the alewife myth", "https://braciatrix.com/2017/10/27/nope-medieval-alewives-arent-the-archetype-for-the-modern-pop-culture-witch/", "Christina Wade, Braciatrix"],
    ["Mother Louse of Louse Hall", "https://collections.library.yale.edu/catalog/10957295", "Lewis Walpole Library, Yale"],
    ["Goya, Caprichos plate 23, 1799", "https://www.metmuseum.org/en/art/collection/search/377829", "The Met"],
    ["Goya, Witches’ Flight", "https://www.thehistoryofart.org/francisco-de-goya/witches-flight", "The History of Art"],
    ["The chapbook witch", "https://dimitrafimi.substack.com/p/the-slow-lotr-re-read-2-gandalfs", "Dimitra Fimi"],
    ["The invention of the hooked nose", "https://www.nybooks.com/online/2014/11/14/invention-jewish-nose/", "Sara Lipton, New York Review of Books"],
    ["Witches and antisemitism", "https://aish.com/witches-and-antisemitism/", "Magda Teter, interviewed by Aish"],
    ["The examination of accused witches, 1634", "https://www.nationalarchives.gov.uk/explore-the-collection/stories/the-physical-examination-of-accused-witches/", "The National Archives"],
    ["Familiars in the English trials", "https://centaur.reading.ac.uk/83204/1/religions-10-00134-v2.pdf", "Helen Parish"],
    ["Matthew Hopkins, The Discovery of Witches, 1647", "https://commons.wikimedia.org/wiki/File:Matthew_Hopkins_Witch_Finder_Generall_(BM_1868,0808.3233).jpg", "British Museum, via Wikimedia Commons"],
    ["Why the witch is green", "https://www.history.com/articles/wicked-witch-wizard-oz-movie-technicolor-green", "History.com"],
    ["Margaret Hamilton", "https://www.npr.org/2024/11/28/nx-s1-5205351/it-wasnt-easy-being-green-for-the-actress-who-originally-played-the-wicked-witch", "NPR"],
    ["Mona Chollet", "https://www.letemps.ch/culture/chasses-aux-sorcieres-nees-aux-abords-leman", "Le Temps"],
    ["W.I.T.C.H. on Wall Street, 1968", "https://www.saturdayeveningpost.com/2025/10/common-threads-when-women-bewitched-wall-street/", "Saturday Evening Post"],
    ["Scotland’s apology, 8 March 2022", "https://gov.scot/publications/international-womens-day-2022-first-ministers-statement-8-march-2022", "Scottish Government"],
    ["WitchTok", "https://leclaireur.fnac.com/article/638151-witchtok-nouvelle-fabrique-a-sorcieres-ou-arnaque-de-grande-ampleur/", "L’Éclaireur Fnac"],
    ["3D objects", "https://polyhaven.com", "Poly Haven, CC0"]
  ].map(function (s) { return "<p>" + s[0] + " · <a href='" + s[1] + "' target='_blank' rel='noopener'>" + s[2] + "</a></p>"; }).join("") + "</section>";
  w.innerHTML = h;
  var et = b.querySelector(".etiquettes"); if (et) b.insertBefore(w, et); else b.appendChild(w);

  // ---------- acte III : le collage ----------
  var col = w.querySelector(".ch-col"), cst = col.querySelector(".st");
  // morceaux : image, découpe (x0,y0,x1,y1 en fractions), position finale (centre x,y en vw/vh-ish), largeur, rotation, libellé
  var FR = [
    { i: "goya", c: [.34, .18, .64, .42], x: 1, y: -26, w: 15, r: -2, l: "the cone · Goya, 1799", ld: 1 },
    { i: "louse", c: [.55, .02, .79, .22], x: 1, y: -13, w: 19, r: 3, l: "the hat · Mother Louse, Oxford", ld: 1 },
    { i: "louse", c: [.58, .20, .76, .37], x: 0, y: 1, w: 12, r: -1, l: "the face & the nose · borrowed", ld: 1 },
    { i: "louse", c: [.50, .35, .86, .70], x: 1, y: 22, w: 22, r: 2, l: "the dress · just old fashion", ld: 1 },
    { i: "durer", c: [.05, .02, .62, .40], x: -19, y: -2, w: 20, r: -9, l: "the hair · Dürer, c. 1500", ld: -1 },
    { i: "hopkins", c: [.12, .70, .66, .93], x: 16, y: 34, w: 21, r: 4, l: "the familiars · Hopkins, 1647", ld: 1 },
    { i: "oz", c: [.52, .55, .82, .96], x: -15, y: 30, w: 13, r: -5, g: 1, l: "the green · Oz, recoloured in 1939", ld: -1 }
  ];
  var els = FR.map(function (f, n) {
    var im = IMG[f.i], cw = (f.c[2] - f.c[0]) * im.w, chh = (f.c[3] - f.c[1]) * im.h;
    var d = document.createElement("div"); d.className = "fr" + (f.g ? " g" : "");
    d.style.backgroundImage = "url(" + im.u + ")";
    // bords déchirés
    var pts = [], k, N = 9;
    for (k = 0; k <= N; k++) pts.push((k / N * 100).toFixed(1) + "% " + (Math.random() * 3).toFixed(1) + "%");
    for (k = 0; k <= N; k++) pts.push((100 - Math.random() * 3).toFixed(1) + "% " + (k / N * 100).toFixed(1) + "%");
    for (k = N; k >= 0; k--) pts.push((k / N * 100).toFixed(1) + "% " + (100 - Math.random() * 3).toFixed(1) + "%");
    for (k = N; k >= 0; k--) pts.push((Math.random() * 3).toFixed(1) + "% " + (k / N * 100).toFixed(1) + "%");
    d.style.clipPath = "polygon(" + pts.join(",") + ")";
    cst.appendChild(d);
    var lab = document.createElement("span"); lab.className = "lab hand"; lab.innerHTML = "<i></i>" + f.l; cst.appendChild(lab);
    var s0 = { x: (n % 2 ? 1 : -1) * (60 + Math.random() * 30), y: -50 + Math.random() * 100, r: (Math.random() - .5) * 70 };
    return { f: f, d: d, lab: lab, ar: chh / cw, s0: s0 };
  });
  function lay() {
    var vw = innerWidth / 100, vh = innerHeight / 100, U = Math.min(vw * .72, vh * 1.02);
    els.forEach(function (e) {
      var wpx = e.f.w * U, hpx = wpx * e.ar, im = IMG[e.f.i];
      var bw = wpx / (e.f.c[2] - e.f.c[0]), bh = bw * im.h / im.w;
      e.d.style.width = wpx + "px"; e.d.style.height = hpx + "px";
      e.d.style.backgroundSize = bw + "px " + bh + "px";
      e.d.style.backgroundPosition = (-e.f.c[0] * bw) + "px " + (-e.f.c[1] * bh) + "px";
      e.wpx = wpx; e.hpx = hpx; e.U = U;
    });
    tick();
  }
  function ease(x) { x = Math.min(1, Math.max(0, x)); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
  function tick() {
    var r = col.getBoundingClientRect(), tot = col.offsetHeight - innerHeight, p = Math.min(1, Math.max(0, -r.top / tot));
    var cx = innerWidth / 2, cy = innerHeight / 2;
    els.forEach(function (e, n) {
      var q = ease((p - n * .06) / .5), U = e.U;
      var x = cx + (e.s0.x * (1 - q) + e.f.x * q) * U - e.wpx / 2, y = cy + (e.s0.y * (1 - q) + e.f.y * q) * U - e.hpx / 2, rot = e.s0.r * (1 - q) + e.f.r * q;
      e.d.style.transform = "translate(" + x + "px," + y + "px) rotate(" + rot + "deg)";
      var on = p > .62 + n * .03; e.lab.classList.toggle("on", on);
      var lx = e.f.ld > 0 ? x + e.wpx + 30 : x - 30, ly = y + e.hpx * .4;
      e.lab.style.transform = "translate(" + lx + "px," + ly + "px)" + (e.f.ld < 0 ? " translateX(-100%)" : "");
      var ln = e.lab.querySelector("i"); ln.style.width = "26px"; ln.style.left = e.f.ld > 0 ? "-32px" : "auto"; ln.style.right = e.f.ld < 0 ? "-32px" : "auto";
    });
    col.querySelector(".cap").classList.toggle("on", p > .78);
  }
  addEventListener("scroll", tick, { passive: true }); addEventListener("resize", lay); lay();

  // ---------- la scène 3D ----------
  window.CH_SECS = Array.prototype.slice.call(w.querySelectorAll(".ch-flow section"));
  window.CH_STAGE = w.querySelector(".ch-stage");
  var m = document.createElement("script"); m.type = "module"; m.src = BASE + "site/chapeau-3d.js"; document.body.appendChild(m);
})();
