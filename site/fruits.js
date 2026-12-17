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
    // passages 2D : l'univers du film
    ".ff-film{position:relative;z-index:2;overflow:hidden;pointer-events:auto}",
    ".ff-film img{display:block;object-fit:cover}",
    ".ff-film .hand{font-family:'Homemade Apple',cursive;color:#7a1430}",
    // A. free eden : la boutique, rose poudré du film
    ".ff-eden{background:#e7b3b8;color:#3a0c18;padding:16vh 6vw 18vh;min-height:150vh}",
    ".ff-eden:after{content:'';position:absolute;inset:0;pointer-events:none;opacity:.22;mix-blend-mode:multiply;background-image:url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")}",
    ".ff-eden .ttl{position:relative;z-index:1;font:400 min(24vw,300px)/.8 'Princess Sofia',serif;color:#8e1d3a;margin:0 0 0 -0.04em;white-space:nowrap}",
    ".ff-eden .sub{position:relative;z-index:1;display:block;margin:7vh 0 0 6px;font:500 13px/1.5 'EB Garamond',serif;letter-spacing:.32em;text-transform:uppercase;color:#6d2a38}",
    ".ff-eden .room{position:relative;z-index:1;display:grid;grid-template-columns:1.25fr 1fr;gap:4vw;margin-top:8vh;align-items:start}",
    ".ff-eden .big{width:100%;aspect-ratio:4/5;box-shadow:0 30px 60px rgba(90,20,40,.25)}",
    ".ff-eden .tag{position:absolute;width:34%;aspect-ratio:3/4;right:-6%;bottom:-10%;transform:rotate(7deg);box-shadow:0 24px 40px rgba(60,10,25,.35)}",
    ".ff-eden .side{display:flex;flex-direction:column;gap:5vh;padding-top:12vh}",
    ".ff-eden .side p{margin:0;font-size:21px;line-height:1.55;color:#3a0c18;max-width:420px}",
    ".ff-eden .mall{width:78%;aspect-ratio:3/4;margin-left:18%}",
    ".ff-eden .charm{position:absolute;z-index:1;right:7vw;top:10vh;width:min(24vw,340px);aspect-ratio:1/1;border-radius:50%;box-shadow:0 24px 50px rgba(90,20,40,.3)}",
    ".ff-eden .cn{position:absolute;z-index:1;right:7vw;top:calc(10vh + min(24vw,340px) + 22px);font-size:17px;line-height:1.7;transform:rotate(-4deg);text-align:right}",
    ".ff-eden .n{font-size:17px;transform:rotate(-3deg);display:block;line-height:1.7}",
    // B. les fruits : quatre portraits, des étiquettes à la main
    ".ff-girls{background:#1a0910;padding:16vh 5vw 18vh}",
    ".ff-girls .hd{display:flex;justify-content:space-between;align-items:end;margin-bottom:7vh}",
    ".ff-girls h4{margin:0;font:400 min(9vw,110px)/.9 'Princess Sofia',serif;color:" + PK + "}",
    ".ff-girls .row{display:grid;grid-template-columns:repeat(4,1fr);gap:2vw}",
    ".ff-girls figure{margin:0;position:relative}",
    ".ff-girls figure img{width:100%;aspect-ratio:3/4.3;filter:saturate(.92) contrast(1.05)}",
    ".ff-girls figure:nth-child(2n){transform:translateY(9vh)}",
    ".ff-girls figcaption{margin-top:16px;font:400 24px 'Homemade Apple',cursive;color:" + PK + ";transform:rotate(-2deg)}",
    ".ff-girls .note{font:400 17px/1.7 'Homemade Apple',cursive;color:" + PK + ";max-width:360px;text-align:right}",
    // C. paradise : le coven aux bougies, plein écran, voile rose
    ".ff-par{height:150vh;background:#1a0910;overflow:visible!important}",
    ".ff-par .st{position:sticky;top:0;height:100vh;overflow:hidden}",
    ".ff-par .st img{position:absolute;inset:0;width:100%;height:100%;filter:saturate(1.05)}",
    ".ff-par .st:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(26,9,16,.2),rgba(26,9,16,.05) 40%,rgba(60,8,30,.75));mix-blend-mode:normal}",
    ".ff-par .veil{position:absolute;inset:0;background:#ff7aa6;mix-blend-mode:soft-light;opacity:.55;z-index:1}",
    ".ff-par .chant{position:absolute;left:6vw;bottom:12vh;z-index:2;font:400 min(5.4vw,64px)/1.15 'Princess Sofia',serif;color:#ffd2df;max-width:70vw;text-shadow:0 2px 30px rgba(40,0,15,.6)}",
    ".ff-par .who{position:absolute;right:6vw;bottom:13vh;z-index:2;font:400 17px 'Homemade Apple',cursive;color:#ffd2df;transform:rotate(-3deg)}",
    ".ff-par .sc2{position:absolute;left:6vw;top:6vh;z-index:2;font:500 12px 'EB Garamond',serif;letter-spacing:.32em;text-transform:uppercase;color:#ffd2df}",
    "@media (max-width:760px){.ff-eden .room{grid-template-columns:1fr}.ff-eden .side{padding-top:6vh}.ff-girls .row{grid-template-columns:1fr 1fr}.ff-girls .hd{flex-direction:column;align-items:start;gap:16px}.ff-girls .note{text-align:left}}",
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
      "Meredith Alloway grew up in Dallas, and that’s why the mall is there, even though they actually shot it in Toronto, in the same mall Mean Girls used. Diablo Cody is one of the producers. On paper it’s a mean girls movie with spells. But it’s also full of very old witch stuff hiding in plain sight, starting with the name on the shop window."], n: "four girls, four fruits, one shop window" },
    { k: 1, side: "r", lat: "campanula · lathyrus · dicentra", fr: "bluebell, sweet pea, bleeding heart", h: "a coven in a basement", p: [
      "Before the movie there was a play, and before the play there was a real job. Lily Houghton, who wrote it, worked at Free People, the actual boho brand, where being super friendly with your coworkers and the customers was basically part of the job.",
      "She told BroadwayWorld she wrote it while she was grieving. She had just lost her dad and just graduated, and she escaped into a windowless basement lit with fairy lights, with a HAIM song playing on repeat. That basement is the coven.",
      "The play opened in New York in October 2019. In that version the girls weren’t fruits yet, they were flowers: Bluebell, Sweet Pea and Bleeding Heart. When Meredith Alloway turned it into a film, she moved it from New York to a mall in Dallas, the city she grew up in, and the flowers became fruits.",
      "I love that change. A flower is something pretty you look at. A fruit is something you take, and bite, and that goes bad if you wait. And the first fruit anyone ever got in trouble for was in Eden."], n: "flowers in the play, fruit in the film" },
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
      "Fifteen centuries later the line was still being used. In 1486 the inquisitor Heinrich Kramer wrote the Malleus Maleficarum, the Hammer of Witches, the most famous witch-hunting manual ever printed. A whole chapter asks why witches are mostly women, and his answer is that women are weaker in faith and more carnal than men. Even the title is grammatically feminine: maleficarum, female witches, not maleficorum.",
      "Alloway knows exactly where this comes from. She told Den of Geek she loves the idea that women are told they’re “quite literally the origin of evil and sin”. The whole film is built on that sentence.",
      "That’s the line between Eve and the witch. If sin came in through a woman, then a woman who wants more, who knows more, who meets other women at night, is already halfway to the devil. Giving a coven of girls that title and putting them in a store called Eden is basically saying: you already decided we were the problem, so fine, we’ll be the problem."] },
    { k: 4, side: "r", lat: "prunus avium · the family tree", fr: "the cherries", h: "the family tree", p: [
      "Every review compared it to the same two films, The Craft and Mean Girls. Fair enough, it’s literally a teen coven with a queen bee. They even shot it at Sherway Gardens in Toronto, the mall from Mean Girls. And Apple has a lot of Regina George in her.",
      "The third relative is in the credits. One of the producers is Diablo Cody, who wrote Jennifer’s Body, the 2009 movie everyone hated at the time and that girls rescued ten years later. Same mix of horror, jokes and girls who are friends and enemies at the same time.",
      "The comparison I found the most interesting came from Fangoria, which put it next to The Love Witch. In both films, a witchy woman says she’s going to flip the patriarchy upside down while playing its game the whole time. That’s Apple exactly. Her coven is supposed to be about sisterhood, but she runs it like a boss runs a shop, with rules about what you eat and who you sleep with.",
      "And then there’s the mall. Salon wrote a whole piece about the film as a goodbye to mall movies, now that real malls are dying. It’s a smart place to put a coven in 2026. The witch is everywhere in shops now, candles, crystals, tarot decks, linen dresses. The film puts its witches right inside the thing that sells the witch back to us."], n: "the craft · mean girls · jennifer’s body · the love witch" },
    { k: 5, side: "r", lat: "vanitas · utrecht, c. 1670", fr: "why the fruit is rotting", h: "everything in a still life goes bad", p: [
      "If you’ve been scrolling, you’ve watched the fruit on the table go bad. That’s not just me being dramatic, it’s a very old painting trick.",
      "In the Netherlands in the 1600s, painters made still lifes of fruit, flowers, glasses and silver so real you wanted to touch them. Some of them are called vanitas. They hide little warnings in the picture: a skull, a burnt-out candle, a flower that’s wilting, a fruit that has started to rot. The message is always the same. Everything beautiful is temporary, so don’t get too attached to your stuff, or to your face.",
      "There’s one at the Fitzwilliam Museum in Cambridge by Abraham Mignon, from around 1670, literally called Still life with rotting fruit and nuts on a stone ledge. That’s the table you’ve been looking at.",
      "And that’s the film too, if you ask me. Four girls who are pretty, young, perfectly styled, and very aware that it won’t last. Apple’s whole system is about keeping the fruit fresh. The horror starts when it doesn’t."], n: "a still life is a pretty picture with an expiry date" },
    { k: 5, side: "l", lat: "cucurbita · my verdict", fr: "the rot sets in", h: "ok but is it good", p: [
      "Honestly? It’s a fun idea that doesn’t fully trust itself.",
      "What works is the look. Sarah Millman’s costumes are the thing every critic mentions, colours and textures that change with the girls’ moods, gingham, sequined boots, everything shiny. Karim Hussain, who shot Infinity Pool, gives the whole mall a hazy pink glow. And the idea at the centre is really good. Friendship as a weapon, sisterhood as something you can sell, a coven that’s basically a very toxic group chat. That part feels true.",
      "What doesn’t work as well is everything piled on top. Little White Lies called it chaotic and superficial in its influences, and said it loses steam in the middle when Pumpkin starts investigating. Fangoria liked it but said the satire sometimes comes second to the references, the internet jokes and the gags. That’s my problem with it too, at least on paper. The film has a 2,000-year-old verse as its title and a store called Eden, and then it spends a lot of time winking at Mean Girls. The old stuff is so much stronger than the memes.",
      "There’s also a small irony I can’t let go of. The film makes fun of a brand that sells a witchy, free-spirited aesthetic to girls, and it’s marketed with the most aesthetic girl cast of the year, built for TikTok edits. I don’t think that’s a crime, I literally run a witch blog full of candles. But it means the film is doing the exact thing it’s mocking, and I’m not sure it knows.",
      "It also didn’t do great in cinemas. It opened at number 10 in the US with about $1.2 million, dropped 78% the next weekend, and ended with around $2.3 million. Jennifer’s Body flopped too before it became a cult film, and D Magazine was already talking about “cult classic in the making” buzz.",
      "So: worth watching with your own coven, for the costumes, the camp and Victoria Pedretti, who everyone agrees steals every scene. Just don’t expect The Craft. And if you watch it, keep an eye on the names on the shop window and the fruit in their hands. The best part of the film is the part it doesn’t explain."], n: "everything in a still life is already rotting. that’s the point" }
  ];


  var PI = function (h) { return "https://i.pinimg.com/736x/" + h + ".jpg"; };
  var FILM = {
    fitting: PI("be/8f/f9/be8ff95e93e41a44328b46ee2264d7b9"), tag: PI("d8/25/b8/d825b81b22da9b497f5532c9047fc01f"), mall: PI("e9/af/34/e9af34ca3bf818176e83c04747fcbf60"), charm: PI("50/0a/70/500a704b73f3dc3450bc857bbe2956b6"),
    g1: PI("5d/28/16/5d2816cdee9278eb5a6d074e060d8529"), g2: PI("e3/65/9e/e3659ece67f22baa7b5027599197158d"), g3: PI("15/e8/da/15e8daae412a67f4439241028fd8ad14"), g4: PI("4a/a2/9a/4aa29ac573c9b58536b90ab12587a061"),
    coven: PI("44/df/25/44df259e6713fe3799b7f98ab2e150f5")
  };
  var w = document.createElement("div"); w.className = "ff-w";
  var h = "<div class='ff-scene'><div class='ff-stage'><div class='vig'></div><div class='grain'></div><div class='load hand'>polishing the fruit…</div><div class='room sc'>the magic lantern</div><div class='cartel'><b>still life with forbidden fruit</b><span class='st'>fresh, Dallas, 2026</span></div></div>";
  h += "<div class='ff-flow'><section class='ff-hero' data-k='0'><div class='top'><span class='sc'>the witching hour</span></div><h1>the girls who<span>ate the apple</span></h1><span class='n1 hand'>a coven in a fitting room, and a very old verse</span><span class='cue'>scroll ↓</span></section>";
  S.forEach(function (s, i) {
    if (i === 6) h += "<div class='ff-film ff-par'><div class='st'><img src='" + FILM.coven + "' alt=''><div class='veil'></div><span class='sc2'>paradise · after closing</span><div class='chant'>goat’s milk, thigh gaps, rose petals, bone casts…</div><span class='who'>the coven’s chant</span></div></div>";
    h += "<section class='ff-sec " + s.side + "' data-k='" + s.k + "'><div class='ff-col'><span class='lat sc'>" + s.lat + "</span><span class='fr'>" + s.fr + "</span><h3>" + s.h + "</h3>" + s.p.map(function (x, i) { return /^<(span|blockquote)/.test(x) ? x : "<p" + (i === 0 ? " class='first'" : "") + ">" + x + "</p>"; }).join("") + (s.n ? "<span class='note hand'>" + s.n + "</span>" : "") + "</div></section>";
    if (i === 0) h += "<div class='ff-film ff-eden'><div class='ttl'>free eden</div><span class='sub'>dallas, texas · a store that is definitely not free people</span><div class='room'><div style='position:relative'><img class='big' src='" + FILM.fitting + "' alt=''><img class='tag' src='" + FILM.tag + "' alt=''></div><div class='side'><p>By day it sells boho dresses, gingham and overpriced accessories. After closing, the fitting rooms are where the coven meets.</p><img class='mall' src='" + FILM.mall + "' alt=''></div></div><img class='charm' src='" + FILM.charm + "' alt=''><span class='hand cn'>the charm bracelets are little fruits.<br>of course they are</span></div>" + "<div class='ff-film ff-girls'><div class='hd'><h4>the fruits</h4><span class='note'>apple, cherry, fig. then pumpkin from the pretzel stand. and pickle, who isn’t there anymore</span></div><div class='row'><figure><img src='" + FILM.g1 + "' alt=''></figure><figure><img src='" + FILM.g2 + "' alt=''></figure><figure><img src='" + FILM.g3 + "' alt=''></figure><figure><img src='" + FILM.g4 + "' alt=''></figure></div></div>";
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
    ["Film stills, Forbidden Fruits (2026), dir. Meredith Alloway, IFC / Shudder, via Pinterest", "https://www.pinterest.com/pin/1126744400546555343/", "1"],
    ["", "https://www.pinterest.com/pin/722616702756714653/", "2"], ["", "https://www.pinterest.com/pin/799389002654359489/", "3"], ["", "https://www.pinterest.com/pin/722616702758371641/", "4"], ["", "https://www.pinterest.com/pin/522910206756825707/", "5"], ["", "https://www.pinterest.com/pin/722616702756192342/", "6"], ["", "https://www.pinterest.com/pin/799389002654359524/", "7"], ["", "https://www.pinterest.com/pin/728527677262124465/", "8"], ["", "https://www.pinterest.com/pin/722616702756177482/", "9"],
    ["3D: Game Ready Fruit Asset Pack & Grapefruit", "https://sketchfab.com/meerschaumdigital", "Meerschaum Digital, CC BY 4.0"],
    ["3D: Pomegranate & Pumpkin", "https://sketchfab.com/mauricesvay", "Maurice Svay, CC BY 4.0"],
    ["3D: Fig (Ficus carica)", "https://sketchfab.com/3d-models/fig-ficus-carica-1d4afb668a714188935966d3ee9b2e33", "DiNArDa, CC BY 4.0"],
    ["3D: Cherries", "https://sketchfab.com/3d-models/cherries-841ac46c2932424f9609acd1c332159b", "¡Jacques, CC BY 4.0"],
    ["3D: Grapes", "https://sketchfab.com/3d-models/grapes-8d5e8221caeb46688ef445686076c677", "Duplicate 3D, CC BY 4.0"],
    ["3D: Pearl Necklace", "https://sketchfab.com/3d-models/pearl-necklace-badddc19523f4dc08344e8da5b143dae", "C.U.V, CC BY 4.0"],
    ["3D: Lapis Lazuli Tazza", "https://sketchfab.com/3d-models/lapis-lazuli-tazza-7a594b2f727c4c579e6b0baf0b9afd6c", "The Hunt Museum, CC BY 4.0"],
    ["3D: Candlestick for four candles", "https://sketchfab.com/3d-models/candlestick-for-four-candles-fa99528d3f3241ccb891900ed8cbd2d6", "Virtual Museums of Małopolska, CC0"],
    ["3D: goblets, textures", "https://polyhaven.com", "Poly Haven, CC0"]
  ].map(function (s) { return s[0] ? "<p>" + s[0] + " · <a href='" + s[1] + "' target='_blank' rel='noopener'>" + s[2] + "</a></p>" : ""; }).join("") + "<p>more stills: " + [2,3,4,5,6,7,8,9].map(function (n) { return "<a href='https://www.pinterest.com/pin/" + ["722616702756714653","799389002654359489","722616702758371641","522910206756825707","722616702756192342","799389002654359524","728527677262124465","722616702756177482"][n-2] + "/' target='_blank' rel='noopener'>" + n + "</a>"; }).join(" ") + "</p>" + "</section>";
  w.innerHTML = h;
  var et = b.querySelector(".etiquettes"); if (et) b.insertBefore(w, et); else b.appendChild(w);

  // le cartel suit l'état de la nature morte
  var st = w.querySelector(".cartel .st");
  window.FF_STATE = function (s) { if (st.textContent !== s) st.textContent = s; };
  window.FF_SECS = Array.prototype.slice.call(w.querySelectorAll(".ff-flow section"));
  window.FF_STAGE = w.querySelector(".ff-stage");
  var m = document.createElement("script"); m.type = "module"; m.src = BASE + "site/fruits-3d.js"; document.body.appendChild(m);
})();
