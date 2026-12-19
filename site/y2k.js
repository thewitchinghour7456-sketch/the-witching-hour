/* the witch was a teenager.
   L'article est monté comme un DVD des années 2000 : menu, sélection des scènes, sous-titres français,
   et un vrai Motorola Razr rose (photo détourée) qui reçoit des SMS pendant la lecture. */
(function () {
  var me = document.currentScript && document.currentScript.src || "";
  var b = document.querySelector("article.billet");
  if (!b || b.querySelector(".y-w")) return;
  var BASE = me.replace(/site\/y2k\.js.*$/, "");
  ["h2", ".corps", ":scope > .une"].forEach(function (s) { var e = b.querySelector(s); if (e) e.style.display = "none"; });
  for (var an = b; an && an !== document.body; an = an.parentElement) { var ov = getComputedStyle(an); if (/(hidden|auto|scroll)/.test(ov.overflowX + ov.overflowY)) { an.style.overflow = "visible"; an.style.overflowX = "clip"; } }
  var F = "https://cdn.jsdelivr.net/npm/@fontsource/";
  [["Bubblegum Sans", "bubblegum-sans/files/bubblegum-sans-latin-400-normal.woff2"], ["VT323", "vt323/files/vt323-latin-400-normal.woff2"], ["Gochi Hand", "gochi-hand/files/gochi-hand-latin-400-normal.woff2"]].forEach(function (f) { try { var ff = new FontFace(f[0], "url(" + F + f[1] + ")"); ff.load().then(function (x) { document.fonts.add(x); }); } catch (e) { } });

  var D = {"ie": ["Hi coven. Tonight we're going back to the 2000s, when the witch stopped being an old woman in a forest and became a girl your age, with a locker, a crush and a flip phone.", "In February 2000 the New York Times ran a piece called \"Like Magic, Witchcraft Charms Teenagers\". It was about teenagers, mostly girls, getting into Wicca, partly because of the witches they were seeing on TV. The witch with the warts was gone. The new one was pretty, powerful and sixteen.", "So grab your DVD, here's the scene selection."], "if_": ["Salut le coven. Ce soir on retourne dans les années 2000, quand la sorcière a arrêté d'être une vieille dame dans la forêt pour devenir une fille de ton âge, avec un casier, un crush et un téléphone à clapet.", "En février 2000 le New York Times a publié un article intitulé « Like Magic, Witchcraft Charms Teenagers ». Il parlait d'ados, surtout des filles, qui se mettaient à la Wicca, en partie à cause des sorcières qu'elles voyaient à la télé. La sorcière avec des verrues avait disparu. La nouvelle était jolie, puissante et avait seize ans.", "Alors attrape ton DVD, voici la sélection des scènes."], "sc": [{"n": "sabrina", "y": "1996–2003", "bg": "#EBDDFF", "ink": "#2b1640", "acc": "#8a3dff", "img": ["https://i.pinimg.com/736x/bc/5f/11/bc5f11f07e6a9d88cf2b568590bbf01b.jpg", "https://i.pinimg.com/736x/30/7c/87/307c87e44677561318e68597bca82a6a.jpg", "https://i.pinimg.com/736x/dd/4e/7a/dd4e7a3af2d110477ed43cc0ed74de3d.jpg"], "date": ["'96 09 27", "", "'03 04 24"], "note": "salem >>> everyone", "sms": ["bff ♡", "salem is my spirit animal lol"], "t": "sabrina", "tf": "sabrina", "p": ["Sabrina is older than all of us. She first showed up in an Archie comic in October 1962, created by George Gladir and Dan DeCarlo. In those comics Salem was a normal cat who didn't even talk.", "The sitcom started on ABC in September 1996, and more than 17 million people watched the first episode. It moved to The WB in 2000 and ended in April 2003. The show is what turned Salem into a witch who got changed into a cat as a punishment for trying to take over the world. Best decision anyone made in that decade honestly.", "Three real cats played Salem over the years, plus a puppet that needed three puppeteers to move.", "What I love about Sabrina is how small her magic is. She uses it for a bad hair day, a test, a mean girl at school. Being a witch is just one more thing to hide when you're sixteen."], "pf": ["Sabrina est plus vieille que nous toutes. Elle apparaît pour la première fois dans un comic Archie en octobre 1962, créée par George Gladir et Dan DeCarlo. Dans ces comics, Salem était un chat normal qui ne parlait même pas.", "La sitcom commence sur ABC en septembre 1996, et plus de 17 millions de personnes regardent le premier épisode. Elle passe sur The WB en 2000 et se termine en avril 2003. C'est la série qui a fait de Salem un sorcier changé en chat pour avoir voulu conquérir le monde. Meilleure décision de la décennie franchement.", "Trois vrais chats ont joué Salem au fil des années, plus une marionnette qui demandait trois marionnettistes.", "Ce que j'aime dans Sabrina, c'est à quel point sa magie est petite. Elle s'en sert pour un jour de cheveux ratés, un contrôle, une peste au lycée. Être une sorcière, c'est juste une chose de plus à cacher quand on a seize ans."]}, {"n": "halloweentown", "y": "1998", "bg": "#140904", "ink": "#f6e6d4", "acc": "#ff8a1f", "img": ["https://i.pinimg.com/736x/88/16/18/8816186be82fa537f8d843043477815f.jpg", "https://i.pinimg.com/736x/30/d2/fe/30d2fef5f9beb978b938306e5f9c2dc5.jpg", "https://i.pinimg.com/736x/10/d1/8e/10d18e1458e67c78dd72f794ddd1cdc5.jpg"], "date": ["'98 10 17", "", ""], "note": "every. single. october.", "sms": ["bff ♡", "halloweentown is on AGAIN. not complaining"], "t": "halloweentown", "tf": "halloweentown", "p": ["Marnie is 13 and finds out on Halloween that she comes from a line of witches, and that her grandma Aggie (Debbie Reynolds) lives in a whole town full of witches, warlocks and monsters. Her mom gave up magic to marry a human. Marnie wants it back.", "It was only the fourth Disney Channel Original Movie ever made, and it worked so well it got three sequels, in 2001, 2004 and 2006. And it played on Disney Channel every single October.", "Fun fact, Aggie's house in the film is a real bed and breakfast. You can sleep there."], "pf": ["Marnie a 13 ans et découvre le soir d'Halloween qu'elle descend d'une lignée de sorcières, et que sa grand-mère Aggie (Debbie Reynolds) vit dans une ville entière de sorcières, de sorciers et de monstres. Sa mère a renoncé à la magie pour épouser un humain. Marnie veut la récupérer.", "C'était seulement le quatrième téléfilm original Disney Channel de l'histoire, et il a tellement marché qu'il a eu trois suites, en 2001, 2004 et 2006. Et il passait sur Disney Channel chaque mois d'octobre.", "Fun fact, la maison d'Aggie dans le film est un vrai bed and breakfast. On peut y dormir."]}, {"n": "charmed", "y": "1998–2006", "bg": "#231028", "ink": "#f3e6f6", "acc": "#d98bff", "img": ["https://i.pinimg.com/736x/19/d8/22/19d8227b57a1d8f857dbb21aa2138adf.jpg", "https://i.pinimg.com/736x/13/e7/47/13e747352fe88ab86ee058d66d291042.jpg", "https://i.pinimg.com/736x/b7/28/b3/b728b3b5689687bfb97e91137e319f3d.jpg"], "date": ["'98 10 07", "", "'06 05 21"], "note": "the power of three", "sms": ["mel", "charmed at 8. DONT call me during charmed"], "t": "charmed", "tf": "charmed", "p": ["Ok the Halliwell sisters weren't teenagers, they were in their twenties. But we watched it at 13 so it counts.", "Phoebe finds the Book of Shadows in the attic of the family house in San Francisco, and the sisters find out they're the most powerful witches ever. It ran on The WB from October 1998 to May 2006, 178 episodes, and in 2006 it became the longest running hour-long show with only female leads.", "Rose McGowan used to write and doodle in the prop Book of Shadows between takes, without realising how much it meant to the cast and crew. Which is exactly what we all did with our own grimoires.", "The very last scene of the show is Piper, old, reading the Book of Shadows to her granddaughter."], "pf": ["Ok les sœurs Halliwell n'étaient pas des ados, elles avaient la vingtaine. Mais on regardait à 13 ans donc ça compte.", "Phoebe trouve le Livre des Ombres dans le grenier de la maison familiale à San Francisco, et les sœurs découvrent qu'elles sont les sorcières les plus puissantes de tous les temps. La série a tourné sur The WB d'octobre 1998 à mai 2006, 178 épisodes, et en 2006 elle est devenue la série d'une heure avec uniquement des héroïnes féminines la plus longue de l'histoire.", "Rose McGowan écrivait et gribouillait dans l'accessoire du Livre des Ombres entre les prises, sans se rendre compte de ce qu'il représentait pour l'équipe. Exactement ce qu'on faisait toutes avec nos propres grimoires.", "La toute dernière scène de la série, c'est Piper âgée qui lit le Livre des Ombres à sa petite-fille."]}, {"n": "the real ones", "y": "1998", "bg": "#fbfbff", "ink": "#1c1c3a", "acc": "#ff2f9e", "img": ["https://i.pinimg.com/736x/62/6c/d7/626cd776a9424a19f475ab4a8c91c682.jpg", "https://i.pinimg.com/736x/82/00/8a/82008aaf69429fe94468488e51ca263d.jpg", "https://i.pinimg.com/736x/50/1d/f4/501df4cb983a82159eb57c6967d133d3.jpg"], "date": ["'98 09 08", "", ""], "note": "don't tell my mom", "sms": ["mom", "why is there salt on ur windowsill??"], "paper": 1, "t": "the real ones", "tf": "les vraies", "p": ["Meanwhile real girls were doing it in their bedrooms.", "In September 1998 Llewellyn published Teen Witch: Wicca for a New Generation by Silver RavenWolf, a handbook written for teenagers. It sold over 200,000 copies. In the summer of 2000 there was even a Teen Witch Kit, with a crystal, a pentacle necklace, a spell book and spell salt. The Toronto Sun reported that Teen Witch was Llewellyn's most popular book, and that more than half of their 100 titles were about Wicca.", "Parents freaked out, obviously. A Christian magazine called witchcraft \"the hottest teen fad\". For a lot of us it was a candle on the desk and spells written in a notebook with gel pens."], "pf": ["Pendant ce temps, de vraies filles le faisaient dans leur chambre.", "En septembre 1998, Llewellyn publie Teen Witch: Wicca for a New Generation de Silver RavenWolf, un manuel écrit pour les ados. Il s'est vendu à plus de 200 000 exemplaires. À l'été 2000 il y a même eu un Teen Witch Kit, avec un cristal, un collier pentacle, un livre de sorts et du sel à sorts. Le Toronto Sun rapportait que Teen Witch était le livre le plus populaire de Llewellyn, et que plus de la moitié de leurs 100 titres parlaient de Wicca.", "Les parents ont paniqué, évidemment. Un magazine chrétien a qualifié la sorcellerie de « mode ado la plus en vogue ». Pour beaucoup d'entre nous, c'était une bougie sur le bureau et des sorts écrits dans un cahier au gel pen."]}, {"n": "w.i.t.c.h.", "y": "2001", "bg": "#FFE1F0", "ink": "#2a1630", "acc": "#00a3a8", "img": ["https://i.pinimg.com/736x/90/f5/2d/90f52d3edc1c74c9c713191fc49d537f.jpg", "https://i.pinimg.com/736x/cd/9c/d5/cd9cd573bc77bfdfc483242c19d1ed00.jpg"], "date": ["'01 04 03", ""], "note": "irma forever", "sms": ["giu", "got the new w.i.t.c.h. at the kiosk!!"], "t": "w.i.t.c.h.", "tf": "w.i.t.c.h.", "p": ["This one is ours in Europe. In 1997 three people at Disney Italia started working on it in secret: Elisabetta Gnone, Alessandro Barbucci and Barbara Canepa. The first issue came out in Italy on April 3, 2001.", "Five girls, Will, Irma, Taranee, Cornelia and Hay Lin. Their initials spell the name. At the time there were almost no comics for girls in Italy, and nobody expected it to sell. By January 2005 it was out in more than 65 countries. It ran for 139 issues until 2012 and got a cartoon in 2004."], "pf": ["Celle-là, c'est la nôtre en Europe. En 1997, trois personnes chez Disney Italia commencent à y travailler en secret : Elisabetta Gnone, Alessandro Barbucci et Barbara Canepa. Le premier numéro sort en Italie le 3 avril 2001.", "Cinq filles, Will, Irma, Taranee, Cornelia et Hay Lin. Leurs initiales forment le nom. À l'époque il n'y avait presque pas de BD pour filles en Italie, et personne ne pensait que ça se vendrait. En janvier 2005 la série était publiée dans plus de 65 pays. Elle a duré 139 numéros jusqu'en 2012 et a eu un dessin animé en 2004."]}, {"n": "twitches", "y": "2005", "bg": "linear-gradient(160deg,#f7c766 0%,#e58f6a 38%,#3a2a6e 62%,#0f1638 100%)", "ink": "#ffffff", "acc": "#ffe08a", "img": ["https://i.pinimg.com/736x/a9/48/cc/a948cc046fb6ef8f9693a253f0d508a0.jpg", "https://i.pinimg.com/736x/66/28/f7/6628f765c66549ba88d95152c9f7ea24.jpg"], "date": ["'05 10 14", "'07 10 12"], "note": "sun + moon", "sms": ["bff ♡", "twitches 2nite!!! u bringing popcorn?"], "t": "twitches", "tf": "twitches", "p": ["Twin sisters separated at birth find each other on their 21st birthday and find out they're witches from a world called Coventry. It's based on a Scholastic book series by H.B. Gilmour and Randi Reisfeld, published from 2001 to 2004.", "It premiered on Disney Channel on October 14, 2005, and 7 million people watched it that night, the best Disney Channel Original Movie ratings at the time.", "Tia Mowry said the twins in the books weren't Black, and that Disney changed the characters so she and her sister could play them.", "The sequel, Twitches Too, aired in October 2007, right before the first episode of Wizards of Waverly Place. That feels like the end of something to me."], "pf": ["Des jumelles séparées à la naissance se retrouvent le jour de leurs 21 ans et découvrent qu'elles sont des sorcières venues d'un monde appelé Coventry. C'est adapté d'une série de livres Scholastic de H.B. Gilmour et Randi Reisfeld, publiée de 2001 à 2004.", "Le film sort sur Disney Channel le 14 octobre 2005, et 7 millions de personnes le regardent ce soir-là, le meilleur score d'un téléfilm Disney Channel à l'époque.", "Tia Mowry a raconté que les jumelles des livres n'étaient pas noires, et que Disney a changé les personnages pour qu'elle et sa sœur puissent les jouer.", "La suite, Twitches Too, passe en octobre 2007, juste avant le premier épisode des Sorciers de Waverly Place. Pour moi, ça ressemble à la fin de quelque chose."]}, {"n": "not just america", "y": "1999–2007", "bg": "#2a1a4e", "ink": "#f3eaff", "acc": "#ff8fd2", "img": ["https://i.pinimg.com/736x/9d/7d/67/9d7d671981859343c1e7999258f5cb3d.jpg", "https://i.pinimg.com/736x/a5/7d/a5/a57da53a99780fee0e13aec401c8e21b.jpg", "https://i.pinimg.com/736x/36/77/f0/3677f0d55fddff4b91678f5ff1cd10e3.jpg"], "date": ["'06 07 07", "'99 02 07", "'03 01 26"], "note": "same spell, new passport", "sms": ["cousin ayşe", "we have a turkish sabrina here lmao"], "t": "not just america", "tf": "pas que l'amérique", "p": ["Sabrina even got a Turkish version. Acemi Cadı, \"beginner witch\", started in 2006. Ayşegül finds out on her 16th birthday that she comes from a family of witches. Two seasons, 58 episodes.", "In Japan the witches were even younger. Ojamajo Doremi started on TV Asahi in February 1999. Doremi is nine, she figures out that the strange woman running the magic shop is a witch, and ends up a witch apprentice with her friends. Four series and 201 episodes until January 2003. In English it was called Magical DoReMi."], "pf": ["Sabrina a même eu une version turque. Acemi Cadı, « l'apprentie sorcière », commence en 2006. Ayşegül découvre le jour de ses 16 ans qu'elle vient d'une famille de sorcières. Deux saisons, 58 épisodes.", "Au Japon les sorcières étaient encore plus jeunes. Ojamajo Doremi commence sur TV Asahi en février 1999. Doremi a neuf ans, elle découvre que la drôle de dame qui tient la boutique de magie est une sorcière, et devient apprentie sorcière avec ses copines. Quatre séries et 201 épisodes jusqu'en janvier 2003. En anglais elle s'appelait Magical DoReMi."]}], "be": "Between 1996 and 2007 the witch kept getting younger. She lived in a bedroom, wrote in a diary and hid her powers from her parents. Which is probably why so many of us are still here, lighting candles at 25.", "bf": "Entre 1996 et 2007, la sorcière n'a pas arrêté de rajeunir. Elle vivait dans une chambre, écrivait dans un journal intime et cachait ses pouvoirs à ses parents. C'est sûrement pour ça qu'on est encore tellement nombreuses ici, à allumer des bougies à 25 ans.", "I": {"sky": "https://i.pinimg.com/736x/6a/55/74/6a55745c45fad41330861868ad1493bd.jpg", "conf": "https://i.pinimg.com/736x/92/be/fe/92befe310e77e6ba2bcb33fbc2751628.jpg", "cat7": "https://i.pinimg.com/736x/bc/5f/11/bc5f11f07e6a9d88cf2b568590bbf01b.jpg", "cat1": "https://i.pinimg.com/736x/30/7c/87/307c87e44677561318e68597bca82a6a.jpg", "cat9": "https://i.pinimg.com/736x/dd/4e/7a/dd4e7a3af2d110477ed43cc0ed74de3d.jpg", "pump0": "https://i.pinimg.com/736x/30/d2/fe/30d2fef5f9beb978b938306e5f9c2dc5.jpg", "pump1": "https://i.pinimg.com/736x/88/16/18/8816186be82fa537f8d843043477815f.jpg", "pump9": "https://i.pinimg.com/736x/10/d1/8e/10d18e1458e67c78dd72f794ddd1cdc5.jpg", "sf0": "https://i.pinimg.com/736x/19/d8/22/19d8227b57a1d8f857dbb21aa2138adf.jpg", "bos0": "https://i.pinimg.com/736x/13/e7/47/13e747352fe88ab86ee058d66d291042.jpg", "bos9": "https://i.pinimg.com/736x/b7/28/b3/b728b3b5689687bfb97e91137e319f3d.jpg", "gel7": "https://i.pinimg.com/736x/62/6c/d7/626cd776a9424a19f475ab4a8c91c682.jpg", "gel9": "https://i.pinimg.com/736x/82/00/8a/82008aaf69429fe94468488e51ca263d.jpg", "gel8": "https://i.pinimg.com/736x/50/1d/f4/501df4cb983a82159eb57c6967d133d3.jpg", "kiosk0": "https://i.pinimg.com/736x/90/f5/2d/90f52d3edc1c74c9c713191fc49d537f.jpg", "kiosk4": "https://i.pinimg.com/736x/cd/9c/d5/cd9cd573bc77bfdfc483242c19d1ed00.jpg", "moon1": "https://i.pinimg.com/736x/a9/48/cc/a948cc046fb6ef8f9693a253f0d508a0.jpg", "moon10": "https://i.pinimg.com/736x/66/28/f7/6628f765c66549ba88d95152c9f7ea24.jpg", "ist10": "https://i.pinimg.com/736x/9d/7d/67/9d7d671981859343c1e7999258f5cb3d.jpg", "tok10": "https://i.pinimg.com/736x/a5/7d/a5/a57da53a99780fee0e13aec401c8e21b.jpg", "tok3": "https://i.pinimg.com/736x/36/77/f0/3677f0d55fddff4b91678f5ff1cd10e3.jpg", "dvd0": "https://i.pinimg.com/736x/9d/92/cf/9d92cf4348d638ded611afa562dd591f.jpg", "dvd6": "https://i.pinimg.com/736x/03/3a/ca/033aca631e4106c3c07ce614787fb38a.jpg"}};
  var I = D.I, SC = D.sc, RAZR = BASE + "y2k/razr.webp";
  var BUB = "'Bubblegum Sans',cursive", PIX = "'VT323',monospace", GEL = "'Gochi Hand',cursive", WEB = "Verdana,Tahoma,'DejaVu Sans',sans-serif";

  var css = document.createElement("style");
  css.textContent = [
    "article.billet > .une{display:none!important}",
    ".y-w{position:relative;width:100vw;margin-left:calc(50% - 50vw);background:#1a0f2e;color:#fff;font:400 16px/1.8 " + WEB + ";box-sizing:border-box;overflow-x:clip}",
    ".y-w *{box-sizing:border-box}.y-w p{margin:0 0 1.15em}",
    // le menu DVD
    ".y-menu{position:relative;height:100vh;min-height:620px;overflow:hidden;display:flex;align-items:center;padding:0 8vw}",
    ".y-menu .bg{position:absolute;inset:-4%;background:url(" + I.sky + ") center/cover;animation:ykb 24s ease-in-out infinite alternate;filter:saturate(1.25)}",
    "@keyframes ykb{to{transform:scale(1.12) translate(-2%,1%)}}",
    ".y-menu .tint{position:absolute;inset:0;background:radial-gradient(ellipse at 30% 50%,rgba(40,10,70,.35),rgba(20,5,40,.88) 75%)}",
    ".y-menu .sweep{position:absolute;inset:0;background:linear-gradient(105deg,transparent 40%,rgba(255,220,255,.22) 50%,transparent 60%);background-size:250% 100%;animation:ysw 7s linear infinite;mix-blend-mode:screen}",
    "@keyframes ysw{from{background-position:150% 0}to{background-position:-100% 0}}",
    ".y-tw{position:absolute;width:4px;height:4px;border-radius:50%;background:#fff;box-shadow:0 0 10px 3px rgba(255,200,255,.9);animation:ytw var(--d) ease-in-out infinite;opacity:0}",
    "@keyframes ytw{50%{opacity:1;transform:scale(1.6)}}",
    ".y-menu .in{position:relative;z-index:2;max-width:720px}",
    ".y-menu h1{margin:0 0 6vh;font:400 clamp(58px,8.5vw,128px)/.92 " + BUB + ";color:#fff;letter-spacing:.01em;text-shadow:0 0 18px rgba(255,120,220,.9),0 0 46px rgba(170,90,255,.8),0 4px 0 #b54bd8}",
    ".y-items{list-style:none;margin:0;padding:0}",
    ".y-items button{all:unset;cursor:pointer;display:block;position:relative;margin:4px 0;padding:6px 26px 6px 44px;font:400 clamp(24px,2.6vw,36px)/1.25 " + BUB + ";color:#f4dcff;border-radius:40px;transition:color .2s,background .2s}",
    ".y-items button:before{content:'\\2665';position:absolute;left:12px;top:50%;transform:translateY(-50%) scale(0);color:#ff5fc8;transition:transform .2s;text-shadow:0 0 12px #ff5fc8}",
    ".y-items button:hover,.y-items button:focus-visible,.y-items button.on{color:#fff;background:linear-gradient(90deg,rgba(255,90,200,.45),rgba(150,90,255,0));text-shadow:0 0 14px #ff8ae0}",
    ".y-items button:hover:before,.y-items button:focus-visible:before,.y-items button.on:before{transform:translateY(-50%) scale(1)}",
    ".y-items small{font:400 .55em " + PIX + ";letter-spacing:.06em;margin-left:12px;color:#ffd1f2;opacity:.9}",
    // panneaux du menu : sélection des scènes et sous-titres
    ".y-panel{position:absolute;inset:0;z-index:5;display:none;align-items:center;justify-content:center;padding:6vh 6vw;background:rgba(20,6,40,.86);backdrop-filter:blur(6px)}",
    ".y-panel.open{display:flex}",
    ".y-panel h2{font:400 clamp(34px,4vw,56px) " + BUB + ";margin:0 0 3vh;color:#fff;text-shadow:0 0 18px #ff6fd2}",
    ".y-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:22px;max-width:1100px;width:100%}",
    ".y-grid button{all:unset;cursor:pointer;text-align:center;font:400 22px/1.1 " + BUB + ";color:#f4dcff}",
    ".y-grid button img{display:block;width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:14px;border:3px solid rgba(255,255,255,.55);margin-bottom:8px;transition:transform .2s,box-shadow .2s}",
    ".y-grid button:hover img,.y-grid button:focus-visible img{transform:scale(1.05);box-shadow:0 0 0 4px #ff6fd2,0 0 30px #ff6fd2}",
    ".y-grid button span{display:block;font:400 15px " + PIX + ";color:#ffd1f2;letter-spacing:.05em}",
    ".y-panel .back{all:unset;cursor:pointer;margin-top:3vh;font:400 22px " + BUB + ";color:#fff}",
    ".y-panel .col{display:flex;flex-direction:column;align-items:center;width:100%}",
    ".y-subs{display:flex;gap:16px}.y-subs button{all:unset;cursor:pointer;padding:8px 26px;border-radius:40px;font:400 26px " + BUB + ";color:#f4dcff;border:2px solid rgba(255,255,255,.35)}.y-subs button.on{background:#ff5fc8;color:#fff;border-color:#ff5fc8;box-shadow:0 0 24px #ff5fc8}",
    // texte et scènes
    ".y-intro{background:#1a0f2e;padding:16vh 8vw 12vh}",
    ".y-col{max-width:620px;position:relative}",
    ".y-sec{position:relative;padding:16vh 8vw 14vh;background:var(--bg);color:var(--ink)}",
    ".y-sec.paper{background-color:#fbfbff;background-image:linear-gradient(90deg,transparent calc(8vw - 22px),#ff9ec8 calc(8vw - 22px),#ff9ec8 calc(8vw - 20px),transparent calc(8vw - 20px)),repeating-linear-gradient(180deg,transparent 0,transparent 28.6px,#b9cdf5 28.6px,#b9cdf5 29.8px)}",
    ".y-chap{display:flex;align-items:flex-end;gap:28px;margin:0 0 7vh}",
    ".y-chap .th{width:180px;aspect-ratio:4/3;border-radius:16px;overflow:hidden;border:3px solid var(--acc);box-shadow:0 0 0 6px rgba(255,255,255,.08),0 0 34px var(--acc);flex:none}",
    ".y-chap .th img{width:100%;height:100%;object-fit:cover;display:block}",
    ".y-chap .k{font:400 20px " + PIX + ";letter-spacing:.08em;color:var(--acc)}",
    ".y-chap h2{margin:0;font:400 clamp(56px,8vw,120px)/.9 " + BUB + ";color:var(--ink);text-shadow:0 0 22px var(--acc)}",
    ".y-chap .yr{font:400 24px " + BUB + ";color:var(--acc)}",
    ".y-body{display:grid;grid-template-columns:minmax(0,620px) minmax(0,1fr);gap:5vw;align-items:start;padding-right:min(17vw,250px)}",
    ".y-snaps{position:relative;min-height:640px}",
    ".y-snap{position:absolute;width:62%;background:#fff;padding:10px 10px 12px;box-shadow:0 14px 30px rgba(0,0,0,.35);transform:rotate(var(--r))}",
    ".y-snap img{display:block;width:100%;aspect-ratio:4/5;object-fit:cover}",
    ".y-snap .d{position:absolute;right:20px;bottom:22px;font:400 22px " + PIX + ";color:#ff8a2a;text-shadow:0 0 6px rgba(255,120,30,.9);letter-spacing:.04em}",
    ".y-snap:nth-child(1){left:0;top:0;--r:-4deg;z-index:1}.y-snap:nth-child(2){right:0;top:170px;--r:5deg;z-index:2}.y-snap:nth-child(3){left:12%;top:390px;--r:-2deg;z-index:3;width:52%}",
    ".y-gel{display:inline-block;font:400 clamp(30px,3vw,44px)/1.05 " + GEL + ";background:url(" + I.sky + ") center/220%;-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 1px 0 rgba(0,0,0,.25)) saturate(1.6);transform:rotate(-5deg);margin:2vh 0 0}",
    ".y-sec.paper .y-gel{filter:saturate(2.2) contrast(1.2) drop-shadow(0 1px 0 rgba(120,0,80,.35))}",
    // téléphone
    ".y-phone{position:fixed;right:1.5vw;bottom:-18vh;height:70vh;z-index:50;transform:rotate(-7deg) translateY(110%);transition:transform .9s cubic-bezier(.2,.8,.2,1);pointer-events:none;filter:drop-shadow(0 30px 40px rgba(0,0,0,.45))}",
    ".y-phone.show{transform:rotate(-7deg) translateY(0)}",
    ".y-phone img{height:100%;display:block}",
    ".y-phone .scr{position:absolute;left:16.6%;top:10.9%;width:47.6%;height:25.8%;background:linear-gradient(180deg,#fbe8ff,#e7c3ff);border-radius:3px;overflow:hidden;color:#2a0d3a;font-family:" + PIX + "}",
    ".y-phone .bar{display:flex;justify-content:space-between;font-size:.82em;line-height:1;border-bottom:1px solid rgba(60,0,90,.35);padding-bottom:.18em;margin-bottom:.3em}",
    ".y-phone .from{font-size:.9em;line-height:1;color:#c2187d}",
    ".y-phone .msg{font-size:1em;line-height:1.02;margin-top:.15em;word-break:break-word}",
    ".y-phone.buzz{animation:ybz .5s 2}",
    "@keyframes ybz{0%,100%{transform:rotate(-7deg)}25%{transform:rotate(-9deg) translateX(-4px)}75%{transform:rotate(-5deg) translateX(4px)}}",
    ".y-phone .scr.flash{animation:yfl .9s}",
    "@keyframes yfl{0%{filter:brightness(2.2)}100%{filter:none}}",
    // bonus
    ".y-bonus{position:relative;padding:18vh 8vw 10vh;overflow:hidden;background:#1a0f2e}",
    ".y-bonus .bg{position:absolute;inset:0;background:url(" + I.dvd0 + ") center/cover;opacity:.32;filter:blur(2px) saturate(1.3)}",
    ".y-bonus .in{position:relative;max-width:760px}",
    ".y-bonus h2{margin:0 0 4vh;font:400 clamp(56px,8vw,120px)/.9 " + BUB + ";text-shadow:0 0 22px #ff6fd2}",
    ".y-ask{margin:7vh 0 2vh;font:400 clamp(38px,4.6vw,66px)/1 " + BUB + ";color:#fff;text-shadow:0 0 18px #ff6fd2}",
    ".y-vote{list-style:none;padding:0;margin:0}",
    ".y-vote .r{display:none;margin-top:3vh;font:400 34px " + GEL + ";color:#ffd1f2}",
    ".y-credits{position:relative;text-align:center;padding:12vh 8vw 16vh;background:#0c0716;color:#cbb8e6;font:400 14px/1.9 " + WEB + "}",
    ".y-credits b{display:block;font:400 26px " + BUB + ";color:#fff;margin-bottom:2vh}",
    "@media(max-width:760px){.y-w{font-size:15.5px}.y-body{padding-right:0}.y-menu{padding:0 7vw}.y-grid{grid-template-columns:repeat(2,1fr);gap:14px}.y-body{grid-template-columns:1fr}.y-snaps{min-height:118vw;margin-top:4vh}.y-snap:nth-child(2){top:28vw}.y-snap:nth-child(3){top:62vw}.y-chap{flex-direction:column;align-items:flex-start;gap:16px}.y-chap .th{width:140px}.y-phone{height:46vh;right:-6vw;bottom:-20vh}.y-phone.show{transform:rotate(-7deg) translateY(0)}.y-phone.peek{transform:rotate(-7deg) translateY(62%)}.y-sec,.y-intro{padding:12vh 6vw}.y-sec.paper{background-image:repeating-linear-gradient(180deg,transparent 0,transparent 28.6px,#b9cdf5 28.6px,#b9cdf5 29.8px)}}"
  ].join("\n");
  document.head.appendChild(css);

  function esc(t) { return t.replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  function para(en, fr) { return '<p data-en="' + esc(en).replace(/"/g, "&quot;") + '" data-fr="' + esc(fr).replace(/"/g, "&quot;") + '">' + esc(en) + '</p>'; }
  var H = "";
  // menu DVD
  var tw = ""; for (var i = 0; i < 26; i++) tw += '<i class="y-tw" style="left:' + (Math.random() * 100) + '%;top:' + (Math.random() * 100) + '%;--d:' + (2 + Math.random() * 4).toFixed(1) + 's;animation-delay:' + (Math.random() * 4).toFixed(1) + 's"></i>';
  H += '<section class="y-menu" id="y0"><div class="bg"></div><div class="tint"></div><div class="sweep"></div>' + tw +
    '<div class="in"><h1>the witch was<br>a teenager</h1><ul class="y-items">' +
    '<li><button data-go="play" class="on">play movie</button></li>' +
    '<li><button data-go="scenes">scene selection</button></li>' +
    '<li><button data-go="setup">set up<small class="st">subtitles off</small></button></li>' +
    '<li><button data-go="bonus">bonus features</button></li></ul></div>' +
    '<div class="y-panel" id="ysel"><div class="col"><h2>scene selection</h2><div class="y-grid">' +
    SC.map(function (s, i) { return '<button data-sc="' + i + '"><img src="' + s.img[0] + '" alt="" loading="lazy">' + s.t + '<span>scene ' + (i + 1) + '</span></button>'; }).join("") +
    '<button data-sc="bonus"><img src="' + I.dvd6 + '" alt="" loading="lazy">bonus feature<span>extras</span></button>' +
    '</div><button class="back">back</button></div></div>' +
    '<div class="y-panel" id="yset"><div class="col"><h2>subtitles</h2><div class="y-subs"><button data-l="en" class="on">off</button><button data-l="fr">français</button></div><button class="back">back</button></div></div>' +
    '</section>';
  // intro
  H += '<section class="y-intro" id="y1"><div class="y-col">' + D.ie.map(function (t, i) { return para(t, D.if_[i]); }).join("") + '</div></section>';
  // scènes
  SC.forEach(function (s, i) {
    var st = "--ink:" + s.ink + ";--acc:" + s.acc + ";" + (/gradient/.test(s.bg) ? "background:" + s.bg : "--bg:" + s.bg);
    H += '<section class="y-sec' + (s.paper ? ' paper' : '') + '" id="ys' + i + '" style="' + st + '">' +
      '<div class="y-chap"><div class="th"><img src="' + s.img[0] + '" alt="" loading="lazy"></div><div><div class="k">scene ' + (i + 1) + '</div><h2 data-en="' + s.t + '" data-fr="' + s.tf + '">' + s.t + '</h2><div class="yr">' + s.y + '</div></div></div>' +
      '<div class="y-body"><div class="y-col">' + s.p.map(function (t, j) { return para(t, s.pf[j]); }).join("") + '<div class="y-gel">' + s.note + '</div></div>' +
      '<div class="y-snaps">' + s.img.map(function (u, j) { return '<figure class="y-snap" style="margin:0"><img src="' + u + '" alt="" loading="lazy">' + (s.date[j] ? '<span class="d">' + s.date[j] + '</span>' : '') + '</figure>'; }).join("") + '</div></div></section>';
  });
  // bonus
  var picks = ["sabrina", "the halliwells", "marnie", "doremi", "the w.i.t.c.h. girls"];
  H += '<section class="y-bonus" id="yb"><div class="bg"></div><div class="in"><h2>bonus feature</h2>' + para(D.be, D.bf) +
    '<div class="y-ask" data-en="which one was your witch, coven?" data-fr="c’était laquelle ta sorcière, coven ?">which one was your witch, coven?</div>' +
    '<ul class="y-vote y-items">' + picks.map(function (p) { return '<li><button data-v="' + p + '">' + p + '</button></li>'; }).join("") + '</ul>' +
    '<div class="r"></div></div></section>';
  H += '<section class="y-credits"><b>credits</b>Ruth La Ferla, “Like Magic, Witchcraft Charms Teenagers”, The New York Times, Feb. 13, 2000<br>Archie Comics, Archie’s Mad House #22, 1962<br>Mental Floss on Sabrina the Teenage Witch and on Halloweentown<br>TV Guide and The WB on Charmed’s record<br>Llewellyn, Teen Witch, 1998 · Toronto Sun via Religion Watch · WORLD magazine<br>Il Post, “Le Witch arrivarono ovunque”, 2021 · Hypercritic on W.I.T.C.H.<br>Broadcasting &amp; Cable and Insider on Twitches<br>Toei Animation on Ojamajo Doremi · Milliyet on Acemi Cadı<br><br>photos found on Pinterest</section>';

  var w = document.createElement("div"); w.className = "y-w"; w.innerHTML = H;
  var et = b.querySelector(".etiquettes"); if (et) b.insertBefore(w, et); else b.appendChild(w);

  // le téléphone
  var ph = document.createElement("div"); ph.className = "y-phone";
  ph.innerHTML = '<img src="' + RAZR + '" alt=""><div class="scr"><div class="bar"><span>\u2709 1 new</span><span class="tm">8:47</span></div><div class="from"></div><div class="msg"></div></div>';
  document.body.appendChild(ph);
  var SMS = [["bff ♡", "omg r u watching disney channel 2nite??"]].concat(SC.map(function (s) { return s.sms; })).concat([["bff ♡", "ok which one r u. srsly"]]);
  var secs = [w.querySelector("#y1")].concat(SC.map(function (s, i) { return w.querySelector("#ys" + i); })).concat([w.querySelector("#yb")]);
  var cur = -1, mob = matchMedia("(max-width:760px)").matches, peekT;
  function sms(k) {
    if (k === cur) return; cur = k;
    var m = SMS[k]; ph.querySelector(".from").textContent = m[0]; ph.querySelector(".msg").textContent = m[1];
    ph.querySelector(".tm").textContent = ["8:47", "8:52", "9:03", "9:15", "9:31", "9:40", "10:02", "10:18", "10:26"][k] || "11:11";
    var sc = ph.querySelector(".scr"); sc.classList.remove("flash"); void sc.offsetWidth; sc.classList.add("flash");
    ph.classList.remove("buzz"); void ph.offsetWidth; ph.classList.add("buzz");
    if (mob) { ph.classList.remove("peek"); clearTimeout(peekT); peekT = setTimeout(function () { ph.classList.add("peek"); }, 4200); }
  }
  function fit() { var sc = ph.querySelector('.scr'), sw = sc.clientWidth; sc.style.fontSize = (sw * .125) + 'px'; sc.style.padding = (sw * .05) + 'px ' + (sw * .06) + 'px'; }
  function tick() {
    fit();
    var vh = innerHeight, k = -1;
    secs.forEach(function (s, i) { var r = s.getBoundingClientRect(); if (r.top < vh * .55) k = i; });
    var end = w.querySelector(".y-credits").getBoundingClientRect().top < vh * .7;
    var on = k >= 0 && !end;
    ph.classList.toggle("show", on);
    if (!on) ph.classList.remove("peek");
    if (on) sms(k);
  }
  addEventListener("scroll", tick, { passive: true }); addEventListener("resize", tick); tick();

  // menu
  var menu = w.querySelector("#y0");
  function go(el) { el.scrollIntoView({ behavior: "smooth", block: "start" }); }
  menu.querySelectorAll(".y-items button").forEach(function (bt) {
    bt.addEventListener("mouseenter", function () { menu.querySelectorAll(".y-items button").forEach(function (x) { x.classList.remove("on"); }); bt.classList.add("on"); });
    bt.addEventListener("click", function () {
      var g = bt.getAttribute("data-go");
      if (g === "play") go(w.querySelector("#y1"));
      if (g === "scenes") w.querySelector("#ysel").classList.add("open");
      if (g === "setup") w.querySelector("#yset").classList.add("open");
      if (g === "bonus") go(w.querySelector("#yb"));
    });
  });
  menu.querySelectorAll(".back").forEach(function (x) { x.addEventListener("click", function () { x.closest(".y-panel").classList.remove("open"); }); });
  menu.querySelectorAll("[data-sc]").forEach(function (x) { x.addEventListener("click", function () { x.closest(".y-panel").classList.remove("open"); var v = x.getAttribute("data-sc"); go(w.querySelector(v === "bonus" ? "#yb" : "#ys" + v)); }); });
  // sous-titres
  function lang(l) {
    w.querySelectorAll("[data-en]").forEach(function (e) { e.textContent = e.getAttribute("data-" + l); });
    menu.querySelectorAll(".y-subs button").forEach(function (x) { x.classList.toggle("on", x.getAttribute("data-l") === l); });
    menu.querySelector(".st").textContent = l === "fr" ? "sous-titres : français" : "subtitles off";
    try { localStorage.setItem("twh-subs", l); } catch (e) { }
  }
  menu.querySelectorAll(".y-subs button").forEach(function (x) { x.addEventListener("click", function () { lang(x.getAttribute("data-l")); }); });
  try { if (localStorage.getItem("twh-subs") === "fr") lang("fr"); } catch (e) { }
  // vote
  var R = w.querySelector(".y-bonus .r");
  w.querySelectorAll("[data-v]").forEach(function (x) { x.addEventListener("click", function () { w.querySelectorAll("[data-v]").forEach(function (y) { y.classList.toggle("on", y === x); }); R.style.display = "block"; R.textContent = "saved. tell me in the notes \u2665"; try { localStorage.setItem("twh-vote", x.getAttribute("data-v")); } catch (e) { } }); });
})();
