/* the magic lantern : the girls who ate the apple (Forbidden Fruits, 2026).
   Une nature morte hollandaise en 3D qui pourrit pendant la lecture, puis bascule dans le rose du film. */
(function () {
  var me = document.currentScript && document.currentScript.src || "";
  var ID = (me.match(/[?&]id=(\d+)/) || [])[1] || window.FRUITS_ID || "";
  var b = ID ? document.getElementById("p" + ID) : document.querySelector("[data-fruits]");
  if (!b || b.querySelector(".ff-w")) return;
  var BASE = me.replace(/site\/fruits\.js.*$/, "");
  var c = b.querySelector(".corps"); if (c) c.style.display = "none";
  var h2 = b.querySelector("h2"); if (h2) h2.style.display = "none";
  var une = b.querySelector(":scope > .une"); if (une) une.style.display = "none";
  for (var an = b; an && an !== document.body; an = an.parentElement) { var ov = getComputedStyle(an); if (/(hidden|auto|scroll)/.test(ov.overflowX + ov.overflowY)) { an.style.overflow = "visible"; an.style.overflowX = "clip"; } }

  var F = "https://cdn.jsdelivr.net/npm/@fontsource/";
  [["EB Garamond", "eb-garamond/files/eb-garamond-latin-400-normal.woff2", "400"], ["EB Garamond", "eb-garamond/files/eb-garamond-latin-500-normal.woff2", "500"], ["Princess Sofia", "princess-sofia/files/princess-sofia-latin-400-normal.woff2", "400"], ["Homemade Apple", "homemade-apple/files/homemade-apple-latin-400-normal.woff2", "400"]].forEach(function (f) { try { var ff = new FontFace(f[0], "url(" + F + f[1] + ")", { weight: f[2] }); ff.load().then(function (x) { document.fonts.add(x); }); } catch (e) { } });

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
    ".ff-end{position:relative;z-index:2;background:linear-gradient(180deg,rgba(10,6,7,0),#0a0607 40%);padding:30vh 52px 12vh;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,560px);gap:6vw}",
    ".ff-end h3{margin:0;font:400 min(11vh,110px)/.9 'Princess Sofia',serif;color:" + PK + "}",
    ".ff-end .q{font:400 36px/1.22 'Princess Sofia',serif;color:" + PK + ";margin:0}",
    ".ff-end .hand{display:block;margin-top:24px;font-size:17px;transform:rotate(-2deg)}",
    ".ff-src{position:relative;z-index:2;background:#0a0607;padding:0 52px 14vh;columns:2 360px;column-gap:56px;font-size:14.5px;line-height:1.6;color:" + GR + "}",
    ".ff-src h4{column-span:all;margin:0 0 18px;font:400 40px/1 'Princess Sofia',serif;color:" + PK + "}",
    ".ff-src p{margin:0 0 10px;break-inside:avoid}",
    ".ff-src a{color:" + IV + "}",
    "@media (max-width:760px){.ff-col{margin:0 22px}.ff-col h3{font-size:44px}.ff-col p{font-size:17.5px}.ff-hero h1{left:22px;font-size:16vw}.ff-hero .top,.ff-hero .n1,.ff-hero .cue{left:22px}.ff-end{grid-template-columns:1fr;padding:22vh 22px 12vh}.ff-src{padding:0 22px 12vh}.ff-stage .cartel{bottom:16px}.ff-stage .room{right:20px}}"
  ].join("\n");
  document.head.appendChild(css);

  // k = arrêt de caméra (sur un fruit précis de la nature morte)
  var S = [
    { k: 1, side: "l", lat: "malus · the market", fr: "Apple, Cherry, Fig & Pumpkin", h: "a coven at the mall", p: [
      "Gather round, coven.",
      "This year somebody finally made the movie a lot of us were half joking about. Four girls who work in a pretty boho clothing store at the mall, and after closing they turn the fitting rooms into a coven. It’s called Forbidden Fruits, it came out in March, and it’s Meredith Alloway’s first feature.",
      "The store is called Free Eden. If the logo reminds you of a certain real brand, that’s on purpose, it’s a Free People knockoff in a mall outside Dallas. The girls are Apple (Lili Reinhart), the queen, Cherry (Victoria Pedretti) and Fig (Alexandra Shipp). The other mall workers just call them the Fruits. Their coven has a name too, Paradise.",
      "The story starts when one of them, Pickle (Emma Chamberlain in her first acting role), is gone, and a girl from the pretzel stand in the food court gets hired to replace her. Her name is Pumpkin (Lola Tung), which helps, because apparently you need a fruit name to get in. Apple has rules for everything, food, sex, when you’re allowed to see boys. Pumpkin starts asking questions. You can guess it doesn’t stay cute.",
      "On paper it’s a mean girls movie with spells. But it’s also full of very old witch stuff hiding in plain sight, starting with the name on the shop window."], n: "four girls, four fruits, one shop window" },
    { k: 2, side: "r", lat: "malus domestica · ficus carica", fr: "the apple & the fig", h: "eden, the apple and the fig", p: [
      "A store called Eden, a queen called Apple. Everyone gets the reference. What’s funny is that the apple isn’t in the Bible.",
      "Genesis only ever says “the fruit”. The Hebrew word is peri, and it could be any fruit at all. The old Jewish and Christian commentators argued about it for centuries, and their favourites were the fig and the grape, then the pomegranate and the citron. The apple wasn’t even on the list.",
      "<span class='gloss'><span>peri<em>hebrew · any fruit</em></span><span>malum<em>latin · apple</em></span><span>malus<em>latin · bad, evil</em></span></span>",
      "The usual explanation is a Latin pun. When Jerome translated the Bible into Latin around 382, he used malum, which means apple, and malus also means bad, evil. It’s a great story, and you’ll find it everywhere. Careful though: Azzan Yadin-Israel, who wrote a whole book on how the forbidden fruit became an apple, went through the medieval Latin commentators and says the pun theory has no support in them. So the honest answer is that the apple won slowly, and pictures helped a lot. Dürer’s engraving of Adam and Eve from 1504 has them next to an apple tree, and after that the apple took over European art. Milton calls it an apple too in Paradise Lost.",
      "The fig is the one with a real claim. Right after eating, Adam and Eve discover they’re naked and sew themselves aprons out of fig leaves. That’s why some people thought the fruit had to come from the same tree. In the Sistine Chapel, Michelangelo coiled the serpent around a fig tree.",
      "So Apple and Fig, standing side by side behind the counter of Free Eden, are the two oldest suspects of the oldest story about a woman who ate something she shouldn’t have. I don’t know if the writers did it on purpose. I really hope they did."], n: "the two oldest suspects, side by side" },
    { k: 3, side: "l", lat: "punica granatum · sirach 25:24", fr: "the pomegranate", h: "“of the woman came the beginning of sin”", p: [
      "Before it was a movie, Forbidden Fruits was a play by Lily Houghton, who co-wrote the script. The play has the longest title ever: Of the Women Came the Beginning of Sin, and Through Her We All Die.",
      "That’s not made up. It’s a verse from the Book of Sirach, also called Ecclesiasticus, chapter 25, verse 24.",
      "<blockquote>Of the woman came the beginning of sin, and through her we all die.<small>Sirach 25:24 · King James version</small></blockquote>",
      "It sits in the middle of a long passage about good wives and bad wives. A few lines later the same text says that if your wife won’t do as you tell her, you should divorce her.",
      "Bible scholars still argue about whether “the woman” in that verse means Eve or just a wicked wife. But that’s not how it was read for most of history. Church fathers like John Chrysostom quoted it to explain why woman was the beginning of sin. Sirach isn’t even in the Protestant Bible, and it still shaped how the West thought about women for centuries.",
      "That’s the line between Eve and the witch. If sin came in through a woman, then a woman who wants more, who knows more, who meets other women at night, is already halfway to the devil. Giving a coven of girls that title and putting them in a store called Eden is basically saying: you already decided we were the problem, so fine, we’ll be the problem."] },
    { k: 4, side: "r", lat: "prunus avium · the family tree", fr: "the cherries", h: "the family tree", p: [
      "Every review compared it to the same two films, The Craft and Mean Girls. Fair enough, it’s literally a teen coven with a queen bee. They even shot it at Sherway Gardens in Toronto, the mall from Mean Girls. And Apple has a lot of Regina George in her.",
      "The third relative is in the credits. One of the producers is Diablo Cody, who wrote Jennifer’s Body, the 2009 movie everyone hated at the time and that girls rescued ten years later. Same mix of horror, jokes and girls who are friends and enemies at the same time.",
      "The comparison I found the most interesting came from Fangoria, which put it next to The Love Witch. In both films, a witchy woman says she’s going to flip the patriarchy upside down while playing its game the whole time. That’s Apple exactly. Her coven is supposed to be about sisterhood, but she runs it like a boss runs a shop, with rules about what you eat and who you sleep with.",
      "And then there’s the mall. Salon wrote a whole piece about the film as a goodbye to mall movies, now that real malls are dying. It’s a smart place to put a coven in 2026. The witch is everywhere in shops now, candles, crystals, tarot decks, linen dresses. The film puts its witches right inside the thing that sells the witch back to us."], n: "the craft · mean girls · jennifer’s body · the love witch" },
    { k: 5, side: "l", lat: "cucurbita · my verdict", fr: "the rot sets in", h: "ok but is it good", p: [
      "Honestly? It’s a fun idea that doesn’t fully trust itself.",
      "What works is the look. Sarah Millman’s costumes are the thing every critic mentions, colours and textures that change with the girls’ moods, gingham, sequined boots, everything shiny. Karim Hussain, who shot Infinity Pool, gives the whole mall a hazy pink glow. And the idea at the centre is really good. Friendship as a weapon, sisterhood as something you can sell, a coven that’s basically a very toxic group chat. That part feels true.",
      "What doesn’t work as well is everything piled on top. Little White Lies called it chaotic and superficial in its influences, and said it loses steam in the middle when Pumpkin starts investigating. Fangoria liked it but said the satire sometimes comes second to the references, the internet jokes and the gags. That’s my problem with it too, at least on paper. The film has a 2,000-year-old verse as its title and a store called Eden, and then it spends a lot of time winking at Mean Girls. The old stuff is so much stronger than the memes.",
      "There’s also a small irony I can’t let go of. The film makes fun of a brand that sells a witchy, free-spirited aesthetic to girls, and it’s marketed with the most aesthetic girl cast of the year, built for TikTok edits. I don’t think that’s a crime, I literally run a witch blog full of candles. But it means the film is doing the exact thing it’s mocking, and I’m not sure it knows.",
      "So: worth watching with your own coven, for the costumes, the camp and Victoria Pedretti, who everyone agrees steals every scene. Just don’t expect The Craft. And if you watch it, keep an eye on the names on the shop window and the fruit in their hands. The best part of the film is the part it doesn’t explain."], n: "everything in a still life is already rotting. that’s the point" }
  ];

  var w = document.createElement("div"); w.className = "ff-w";
  var h = "<div class='ff-scene'><div class='ff-stage'><div class='vig'></div><div class='grain'></div><div class='load hand'>polishing the fruit…</div><div class='room sc'>the magic lantern</div><div class='cartel'><b>still life with forbidden fruit</b><span class='st'>fresh, Dallas, 2026</span></div></div>";
  h += "<div class='ff-flow'><section class='ff-hero' data-k='0'><div class='top'><span class='sc'>the witching hour</span></div><h1>the girls who<span>ate the apple</span></h1><span class='n1 hand'>a coven in a fitting room, and a very old verse</span><span class='cue'>scroll ↓</span></section>";
  S.forEach(function (s) {
    h += "<section class='ff-sec " + s.side + "' data-k='" + s.k + "'><div class='ff-col'><span class='lat sc'>" + s.lat + "</span><span class='fr'>" + s.fr + "</span><h3>" + s.h + "</h3>" + s.p.map(function (x, i) { return /^<(span|blockquote)/.test(x) ? x : "<p" + (i === 0 ? " class='first'" : "") + ">" + x + "</p>"; }).join("") + (s.n ? "<span class='note hand'>" + s.n + "</span>" : "") + "</div></section>";
  });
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
    ["The death of the mall movie", "https://salon.com/2026/04/02/forbidden-fruits-review-the-distressing-death-of-the-mall-movie", "Salon"],
    ["Review", "https://www.austinchronicle.com/screens/sxsw-film-review-forbidden-fruits/", "Austin Chronicle"],
    ["Sirach 25:24", "https://www.biblestudytools.com/lxx/sirach/25-24.html", "Bible Study Tools"],
    ["Eve in the Apocrypha", "https://cdn.jwa.org/encyclopedia/article/eve-apocrypha", "Jewish Women’s Archive"],
    ["John Chrysostom on Sirach 25:24", "https://catenabible.com/sir/25/24", "Catena Bible"],
    ["How the forbidden fruit became an apple", "https://www.rutgers.edu/news/how-forbidden-fruit-became-apple", "Azzan Yadin-Israel, Rutgers"],
    ["The apple that isn’t in the Bible", "https://www.history.com/articles/apple-forbidden-fruit-bible", "History.com"],
    ["Paradise Lost and the apple", "https://www.npr.org/sections/thesalt/2017/04/30/526069512/paradise-lost-how-the-apple-became-the-for", "NPR"],
    ["Was it really an apple?", "https://www.livescience.com/what-was-forbidden-fruit-in-eden.html", "Live Science"],
    ["3D objects", "https://polyhaven.com", "Poly Haven, CC0"]
  ].map(function (s) { return "<p>" + s[0] + " · <a href='" + s[1] + "' target='_blank' rel='noopener'>" + s[2] + "</a></p>"; }).join("") + "</section>";
  w.innerHTML = h;
  var et = b.querySelector(".etiquettes"); if (et) b.insertBefore(w, et); else b.appendChild(w);

  // le cartel suit l'état de la nature morte
  var st = w.querySelector(".cartel .st");
  window.FF_STATE = function (s) { if (st.textContent !== s) st.textContent = s; };
  window.FF_SECS = Array.prototype.slice.call(w.querySelectorAll(".ff-flow section"));
  window.FF_STAGE = w.querySelector(".ff-stage");
  var m = document.createElement("script"); m.type = "module"; m.src = BASE + "site/fruits-3d.js"; document.body.appendChild(m);
})();
