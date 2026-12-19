/* the witch was a teenager.
   On entre dans une vraie chambre des années 2000 (photo), on zoome dans l'écran de l'ordi,
   et l'article se lit dans les fenêtres de l'ordinateur familial : bloc-notes, profil, lecteur vidéo,
   page perso, traitement de texte, messagerie, boîte mail. */
(function () {
  var b = document.querySelector("article.billet");
  if (!b || b.querySelector(".x-w")) return;
  ["h2", ".corps", ":scope > .une"].forEach(function (s) { var e = b.querySelector(s); if (e) e.style.display = "none"; });
  for (var an = b; an && an !== document.body; an = an.parentElement) { var ov = getComputedStyle(an); if (/(hidden|auto|scroll)/.test(ov.overflowX + ov.overflowY)) { an.style.overflow = "visible"; an.style.overflowX = "clip"; } }
  try { var ff = new FontFace("VT323", "url(https://cdn.jsdelivr.net/npm/@fontsource/vt323/files/vt323-latin-400-normal.woff2)"); ff.load().then(function (x) { document.fonts.add(x); }); } catch (e) { }
  var D = {"ie": ["Hi coven. Tonight we're going back to the 2000s, when the witch stopped being an old woman in a forest and became a girl your age, with a locker, a crush and a flip phone.", "In February 2000 the New York Times ran a piece called \"Like Magic, Witchcraft Charms Teenagers\". It was about teenagers, mostly girls, getting into Wicca, partly because of the witches they were seeing on TV. The witch with the warts was gone. The new one was pretty, powerful and sixteen.", "So turn on the family computer and let's go."], "sc": [{"t": "sabrina (1996–2003)", "y": "1996–2003", "p": ["Sabrina is older than all of us. She first showed up in an Archie comic in October 1962, created by George Gladir and Dan DeCarlo. In those comics Salem was a normal cat who didn't even talk.", "The sitcom started on ABC in September 1996, and more than 17 million people watched the first episode. It moved to The WB in 2000 and ended in April 2003. The show is what turned Salem into a witch who got changed into a cat as a punishment for trying to take over the world. Best decision anyone made in that decade honestly.", "Three real cats played Salem over the years, plus a puppet that needed three puppeteers to move.", "What I love about Sabrina is how small her magic is. She uses it for a bad hair day, a test, a mean girl at school. Being a witch is just one more thing to hide when you're sixteen."]}, {"t": "halloweentown (1998)", "y": "1998", "p": ["Marnie is 13 and finds out on Halloween that she comes from a line of witches, and that her grandma Aggie (Debbie Reynolds) lives in a whole town full of witches, warlocks and monsters. Her mom gave up magic to marry a human. Marnie wants it back.", "It was only the fourth Disney Channel Original Movie ever made, and it worked so well it got three sequels, in 2001, 2004 and 2006. And it played on Disney Channel every single October.", "Fun fact, Aggie's house in the film is a real bed and breakfast. You can sleep there."]}, {"t": "charmed (1998–2006)", "y": "1998–2006", "p": ["Ok the Halliwell sisters weren't teenagers, they were in their twenties. But we watched it at 13 so it counts.", "Phoebe finds the Book of Shadows in the attic of the family house in San Francisco, and the sisters find out they're the most powerful witches ever. It ran on The WB from October 1998 to May 2006, 178 episodes, and in 2006 it became the longest running hour-long show with only female leads.", "Rose McGowan used to write and doodle in the prop Book of Shadows between takes, without realising how much it meant to the cast and crew. Which is exactly what we all did with our own grimoires.", "The very last scene of the show is Piper, old, reading the Book of Shadows to her granddaughter."]}, {"t": "the real ones", "y": "1998", "p": ["Meanwhile real girls were doing it in their bedrooms.", "In September 1998 Llewellyn published Teen Witch: Wicca for a New Generation by Silver RavenWolf, a handbook written for teenagers. It sold over 200,000 copies. In the summer of 2000 there was even a Teen Witch Kit, with a crystal, a pentacle necklace, a spell book and spell salt. The Toronto Sun reported that Teen Witch was Llewellyn's most popular book, and that more than half of their 100 titles were about Wicca.", "Parents freaked out, obviously. A Christian magazine called witchcraft \"the hottest teen fad\". For a lot of us it was a candle on the desk and spells written in a notebook with gel pens."]}, {"t": "w.i.t.c.h. (2001)", "y": "2001", "p": ["This one is ours in Europe. In 1997 three people at Disney Italia started working on it in secret: Elisabetta Gnone, Alessandro Barbucci and Barbara Canepa. The first issue came out in Italy on April 3, 2001.", "Five girls, Will, Irma, Taranee, Cornelia and Hay Lin. Their initials spell the name. At the time there were almost no comics for girls in Italy, and nobody expected it to sell. By January 2005 it was out in more than 65 countries. It ran for 139 issues until 2012 and got a cartoon in 2004."]}, {"t": "twitches (2005)", "y": "2005", "p": ["Twin sisters separated at birth find each other on their 21st birthday and find out they're witches from a world called Coventry. It's based on a Scholastic book series by H.B. Gilmour and Randi Reisfeld, published from 2001 to 2004.", "It premiered on Disney Channel on October 14, 2005, and 7 million people watched it that night, the best Disney Channel Original Movie ratings at the time.", "Tia Mowry said the twins in the books weren't Black, and that Disney changed the characters so she and her sister could play them.", "The sequel, Twitches Too, aired in October 2007, right before the first episode of Wizards of Waverly Place. That feels like the end of something to me."]}, {"t": "not just america", "y": "1999–2007", "p": ["Sabrina even got a Turkish version. Acemi Cadı, \"beginner witch\", started in 2006. Ayşegül finds out on her 16th birthday that she comes from a family of witches. Two seasons, 58 episodes.", "In Japan the witches were even younger. Ojamajo Doremi started on TV Asahi in February 1999. Doremi is nine, she figures out that the strange woman running the magic shop is a witch, and ends up a witch apprentice with her friends. Four series and 201 episodes until January 2003. In English it was called Magical DoReMi."]}], "be": "Between 1996 and 2007 the witch kept getting younger. She lived in a bedroom, wrote in a diary and hid her powers from her parents. Which is probably why so many of us are still here, lighting candles at 25.", "I": {"sky": "https://i.pinimg.com/736x/6a/55/74/6a55745c45fad41330861868ad1493bd.jpg", "conf": "https://i.pinimg.com/736x/92/be/fe/92befe310e77e6ba2bcb33fbc2751628.jpg", "cat7": "https://i.pinimg.com/736x/bc/5f/11/bc5f11f07e6a9d88cf2b568590bbf01b.jpg", "cat1": "https://i.pinimg.com/736x/30/7c/87/307c87e44677561318e68597bca82a6a.jpg", "cat9": "https://i.pinimg.com/736x/dd/4e/7a/dd4e7a3af2d110477ed43cc0ed74de3d.jpg", "pump0": "https://i.pinimg.com/736x/30/d2/fe/30d2fef5f9beb978b938306e5f9c2dc5.jpg", "pump1": "https://i.pinimg.com/736x/88/16/18/8816186be82fa537f8d843043477815f.jpg", "pump9": "https://i.pinimg.com/736x/10/d1/8e/10d18e1458e67c78dd72f794ddd1cdc5.jpg", "sf0": "https://i.pinimg.com/736x/19/d8/22/19d8227b57a1d8f857dbb21aa2138adf.jpg", "bos0": "https://i.pinimg.com/736x/13/e7/47/13e747352fe88ab86ee058d66d291042.jpg", "bos9": "https://i.pinimg.com/736x/b7/28/b3/b728b3b5689687bfb97e91137e319f3d.jpg", "gel7": "https://i.pinimg.com/736x/62/6c/d7/626cd776a9424a19f475ab4a8c91c682.jpg", "gel9": "https://i.pinimg.com/736x/82/00/8a/82008aaf69429fe94468488e51ca263d.jpg", "gel8": "https://i.pinimg.com/736x/50/1d/f4/501df4cb983a82159eb57c6967d133d3.jpg", "kiosk0": "https://i.pinimg.com/736x/90/f5/2d/90f52d3edc1c74c9c713191fc49d537f.jpg", "kiosk4": "https://i.pinimg.com/736x/cd/9c/d5/cd9cd573bc77bfdfc483242c19d1ed00.jpg", "moon1": "https://i.pinimg.com/736x/a9/48/cc/a948cc046fb6ef8f9693a253f0d508a0.jpg", "moon10": "https://i.pinimg.com/736x/66/28/f7/6628f765c66549ba88d95152c9f7ea24.jpg", "ist10": "https://i.pinimg.com/736x/9d/7d/67/9d7d671981859343c1e7999258f5cb3d.jpg", "tok10": "https://i.pinimg.com/736x/a5/7d/a5/a57da53a99780fee0e13aec401c8e21b.jpg", "tok3": "https://i.pinimg.com/736x/36/77/f0/3677f0d55fddff4b91678f5ff1cd10e3.jpg", "dvd0": "https://i.pinimg.com/736x/9d/92/cf/9d92cf4348d638ded611afa562dd591f.jpg", "dvd6": "https://i.pinimg.com/736x/03/3a/ca/033aca631e4106c3c07ce614787fb38a.jpg", "room": "https://i.pinimg.com/originals/36/ea/2c/36ea2c60c766772514fe0e7a0b570878.jpg"}}, I = D.I, S = D.sc;
  var UI = "Tahoma,Verdana,'Segoe UI',sans-serif", TB = "'Trebuchet MS',Tahoma,sans-serif", NOTE = "'Lucida Console','Courier New',monospace", WORD = "'Times New Roman',Times,serif", COMIC = "'Comic Sans MS','Chalkboard SE','Comic Neue',cursive", PIX = "'VT323',monospace";
  function e(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  function ps(a) { return a.map(function (t) { return "<p>" + e(t) + "</p>"; }).join(""); }
  function win(cls, ico, title, body, menu) {
    return '<div class="xw ' + cls + '"><div class="xt"><i class="ic">' + ico + '</i><span>' + e(title) + '</span><b class="mn">_</b><b class="mx">\u25a1</b><b class="cl">\u2715</b></div>' +
      (menu ? '<div class="xm">' + menu.map(function (m) { return "<span>" + m + "</span>"; }).join("") + '</div>' : '') + '<div class="xb">' + body + '</div></div>';
  }
  var css = document.createElement("style");
  css.textContent = [
    "article.billet > .une{display:none!important}",
    ".x-w{position:relative;width:100vw;margin-left:calc(50% - 50vw);background:#000;color:#000;font:400 15px/1.7 " + UI + ";box-sizing:border-box;overflow-x:clip}",
    ".x-w *{box-sizing:border-box}.x-w p{margin:0 0 1.05em;color:inherit}",
    // la chambre
    ".x-room{position:relative;height:340vh}",
    ".x-room .st{position:sticky;top:0;height:100vh;overflow:hidden;background:#000}",
    ".x-room img{position:absolute;left:0;top:0;width:1170px;height:870px;max-width:none;transform-origin:0 0;will-change:transform}",
    ".x-room .glow{position:absolute;inset:0;background:radial-gradient(circle at 50% 50%,rgba(245,205,255,.95),rgba(215,130,235,.6) 40%,rgba(0,0,0,0) 70%);opacity:0;pointer-events:none}",
    ".x-room .cap{position:absolute;left:5vw;bottom:7vh;color:#f3f3f3;font:400 14px " + UI + ";text-shadow:0 1px 3px #000;letter-spacing:.02em}",
    ".x-room .cap b{display:block;font:400 clamp(40px,6vw,86px)/1 " + TB + ";letter-spacing:-.01em;margin-bottom:10px}",
    // le bureau
    ".x-desk{position:relative;padding:6vh 4vw 16vh;min-height:100vh}",
    ".x-wall{position:absolute;inset:0;background:url(" + I.sky + ") center/cover fixed;filter:saturate(1.1) brightness(.92)}",
    ".x-icons{position:absolute;left:1.6vw;top:5vh;display:flex;flex-direction:column;gap:22px;z-index:1}",
    ".x-icons a{width:84px;text-align:center;color:#fff;font:400 12px/1.2 " + UI + ";text-shadow:1px 1px 2px #000;text-decoration:none}",
    ".x-icons img{display:block;width:52px;height:52px;object-fit:cover;margin:0 auto 6px;border:2px solid #fff;box-shadow:1px 2px 3px rgba(0,0,0,.5)}",
    ".x-stack{position:relative;max-width:1180px;margin:0 auto;padding-left:110px}",
    ".xw{position:relative;margin:0 0 14vh;background:#ece9d8;border:3px solid #0831d9;border-top:0;border-radius:8px 8px 0 0;box-shadow:4px 6px 22px rgba(0,0,0,.45);opacity:0;transform:translateY(40px) scale(.97);transition:opacity .5s,transform .5s}",
    ".xw.on{opacity:1;transform:none}",
    ".xt{display:flex;align-items:center;gap:6px;height:30px;padding:0 5px 0 8px;border-radius:7px 7px 0 0;background:linear-gradient(180deg,#0a5ad8 0%,#3b8cf5 6%,#1e66e4 30%,#195ad6 70%,#1a57cf 90%,#1243a8 100%);color:#fff;font:700 13px " + TB + ";text-shadow:1px 1px 1px #0b2a8a;margin:0 -3px}",
    ".xt span{flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    ".xt .ic{font-style:normal;width:16px;text-align:center}",
    ".xt b{width:21px;height:21px;border-radius:3px;border:1px solid #fff;display:grid;place-items:center;font:700 12px " + UI + ";background:linear-gradient(180deg,#3c8cff,#1c5fe0)}",
    ".xt b.cl{background:linear-gradient(180deg,#e9805f,#c9401b)}",
    ".xm{display:flex;gap:16px;padding:3px 10px;font:400 12px " + UI + ";border-bottom:1px solid #c6c3b4;background:#ece9d8}",
    ".xb{background:#fff;margin:0 3px 3px;border:1px solid #7f9db9;position:relative}",
    // bloc-notes
    ".x-note .xb{font:400 15px/1.65 " + NOTE + ";padding:16px 20px;max-width:none}",
    ".x-note{max-width:760px}",
    // profil
    ".x-prof .xb{background:#e5ecf9;padding:0}",
    ".x-addr{display:flex;align-items:center;gap:8px;padding:4px 8px;background:#ece9d8;border-bottom:1px solid #c6c3b4;font:400 12px " + UI + "}",
    ".x-addr i{font-style:normal;color:#555}.x-addr u{flex:1;text-decoration:none;background:#fff;border:1px solid #7f9db9;padding:2px 6px}",
    ".pf{display:grid;grid-template-columns:290px 1fr;gap:20px;padding:18px}",
    ".pf h3{margin:0 0 8px;font:700 20px " + UI + "}",
    ".pf .ph{width:100%;aspect-ratio:1;object-fit:cover;border:1px solid #6688bb}",
    ".pf .det{font:400 12px/1.6 " + UI + ";margin-top:8px}",
    ".pf .box{border:1px solid #6699cc;background:#fff;margin-bottom:16px}",
    ".pf .box h4{margin:0;padding:3px 8px;background:#6699cc;color:#fff;font:700 12px " + UI + "}",
    ".pf .box.o h4{background:#ffcc99;color:#e8690b}",
    ".pf .box .in{padding:12px 14px}",
    ".pf .top{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;text-align:center;font:400 12px " + UI + ";color:#0033cc}",
    ".pf .top img{width:100%;aspect-ratio:1;object-fit:cover;display:block;margin-bottom:4px}",
    // lecteur vidéo
    ".x-media{background:#2b2b2b}.x-media .xb{background:#101418;color:#e9eef5;display:grid;grid-template-columns:1.25fr 1fr}",
    ".x-media .scr{position:relative;overflow:hidden;background:#000;min-height:420px}",
    ".x-media .scr img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;animation:xkb 18s ease-in-out infinite alternate}",
    "@keyframes xkb{to{transform:scale(1.15) translate(-3%,2%)}}",
    ".x-media .ctl{position:absolute;left:0;right:0;bottom:0;padding:10px 14px;background:linear-gradient(transparent,rgba(0,0,0,.85));font:400 12px " + UI + ";display:flex;align-items:center;gap:12px}",
    ".x-media .bar{flex:1;height:5px;background:#3a4656;border-radius:3px;overflow:hidden}.x-media .bar i{display:block;height:100%;width:30%;background:#7fb2ff;animation:xpr 40s linear infinite}",
    "@keyframes xpr{from{width:2%}to{width:100%}}",
    ".x-media .x-inf{padding:18px 22px;font:400 14px/1.7 " + UI + ";max-height:none}",
    ".x-media .x-inf h4{margin:0 0 10px;font:700 13px " + UI + ";color:#7fb2ff}",
    // visionneuse
    ".x-view{max-width:520px;margin-left:auto!important;margin-top:-10vh!important}",
    ".x-view .xb{background:#f4f4f4;padding:14px;text-align:center}.x-view img{max-width:100%;max-height:60vh;display:block;margin:0 auto 8px;box-shadow:0 2px 8px rgba(0,0,0,.3)}",
    ".x-view .cap{font:400 12px " + UI + ";color:#333}",
    // page perso
    ".x-geo .xb{background:url(" + I.conf + ") center/420px;padding:24px}",
    ".geo{max-width:760px;margin:0 auto;background:rgba(10,0,30,.78);color:#ffe6ff;border:3px ridge #ff99ff;padding:20px 26px;font:400 15px/1.7 " + UI + "}",
    ".geo h3{margin:0 0 4px;text-align:center;font:700 34px/1.1 " + COMIC + ";color:#ff9cf2;text-shadow:2px 2px 0 #6a00a8}",
    ".geo marquee{display:block;font:400 14px " + COMIC + ";color:#b9ffef;margin:0 0 16px}",
    ".geo .ph{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:16px 0}.geo .ph img{width:100%;aspect-ratio:4/3;object-fit:cover;border:3px ridge #ff99ff}",
    ".geo .cnt{text-align:center;font:400 13px " + UI + ";margin-top:16px}.geo .cnt span{font:400 22px " + PIX + ";background:#000;color:#3f6;padding:0 6px;letter-spacing:.12em;border:1px solid #555}",
    // traitement de texte
    ".x-word .xb{background:#8c8c8c;padding:28px 0}",
    ".x-word .ruler{height:18px;background:#fff repeating-linear-gradient(90deg,#999 0 1px,transparent 1px 12px);border-bottom:1px solid #aaa;margin:0 3px}",
    ".x-word .pg{max-width:680px;margin:0 auto;background:#fff;padding:60px 70px;box-shadow:0 2px 6px rgba(0,0,0,.4);font:400 17px/1.6 " + WORD + "}",
    ".x-word .pg h3{font:700 26px " + WORD + ";margin:0 0 18px}",
    ".x-word .pg img{width:100%;max-height:440px;object-fit:cover;display:block;margin:10px 0 6px}.x-word .pg .fc{font:italic 13px " + WORD + ";color:#555;margin-bottom:18px}",
    // messagerie
    ".x-im{max-width:760px}.x-im .xb{background:#fff;display:grid;grid-template-columns:1fr 130px}",
    ".x-im .to{grid-column:1/-1;padding:6px 12px;background:linear-gradient(#f3f7fd,#dfe8f7);font:400 12px " + UI + ";border-bottom:1px solid #b6c6e2}",
    ".x-im .log{padding:14px 16px;font:400 14px/1.55 " + UI + ";border-right:1px solid #d6dfef}",
    ".x-im .who{font:400 12px " + UI + ";color:#777;margin-top:10px}.x-im .msg{margin:0 0 4px 12px}",
    ".x-im .msg.b{color:#b10aa0;font-weight:700}",
    ".x-im .pics{padding:12px;display:flex;flex-direction:column;gap:14px}.x-im .pics img{width:100%;aspect-ratio:1;object-fit:cover;border:1px solid #7f9db9;padding:3px;background:#fff}",
    ".x-im .typing{grid-column:1/-1;border-top:1px solid #d6dfef;padding:10px 12px;font:400 12px " + UI + ";color:#999}",
    // mail
    ".x-mail .xb{display:grid;grid-template-columns:220px 1fr;background:#fff}",
    ".x-mail .lst{border-right:1px solid #c6c3b4;font:400 12px/1.5 " + UI + ";background:#f6f6f2}",
    ".x-mail .lst div{padding:8px 10px;border-bottom:1px solid #e2e0d4}.x-mail .lst .sel{background:#316ac5;color:#fff}",
    ".x-mail .rd{padding:16px 22px}.x-mail .hd{font:400 12px/1.6 " + UI + ";border-bottom:1px solid #ddd;padding-bottom:10px;margin-bottom:14px}",
    ".x-mail .att{display:flex;gap:12px;flex-wrap:wrap;margin-top:12px}.x-mail .att figure{margin:0;width:240px;font:400 11px " + UI + "}.x-mail .att img{width:100%;aspect-ratio:4/3;object-fit:cover;display:block;border:1px solid #aaa}",
    // sondage
    ".x-poll{max-width:560px;margin-left:auto!important}.x-poll .xb{background:#ece9d8;padding:18px 22px;font:400 13px " + UI + "}",
    ".x-poll h3{margin:0 0 12px;font:700 15px " + UI + "}",
    ".x-poll label{display:block;margin:6px 0;cursor:pointer}",
    ".x-poll button{font:400 13px " + UI + ";padding:4px 22px;margin-top:12px;border:1px solid #003c74;border-radius:3px;background:linear-gradient(#fff,#e3e3db);cursor:pointer}",
    ".x-poll .ok{display:none;margin-top:12px;font-weight:700;color:#0a246a}",
    // barre des tâches et bulles
    ".x-task{position:fixed;left:0;right:0;bottom:0;height:34px;z-index:60;display:flex;align-items:center;background:linear-gradient(180deg,#3168d5 0%,#4993e6 6%,#2157d7 20%,#2663e0 85%,#1941a5 100%);font:400 12px " + UI + ";color:#fff;transform:translateY(100%);transition:transform .4s}",
    ".x-task.show{transform:none}",
    ".x-task .go{height:100%;padding:0 22px 0 14px;display:flex;align-items:center;font:italic 700 17px " + TB + ";background:linear-gradient(180deg,#3c9a3c,#3fb63f 12%,#2f9a2f 60%,#246c24);border-radius:0 12px 12px 0;text-shadow:1px 1px 2px #133e13}",
    ".x-task .ap{flex:1;display:flex;gap:4px;padding:0 8px;overflow:hidden}.x-task .ap span{padding:4px 10px;border-radius:3px;background:rgba(255,255,255,.18);white-space:nowrap;max-width:170px;overflow:hidden;text-overflow:ellipsis}.x-task .ap span.a{background:rgba(0,0,40,.35)}",
    ".x-task .tr{height:100%;display:flex;align-items:center;padding:0 14px;background:linear-gradient(180deg,#0c59b9,#139ee9 8%,#18b9f0 20%,#0f8ee0 80%,#0b6ac7);border-left:1px solid #0c4aa6}",
    ".x-toast{position:fixed;right:10px;bottom:44px;z-index:61;width:230px;background:linear-gradient(#fff,#dbe6f8);border:1px solid #5e86c9;border-radius:4px;box-shadow:0 4px 14px rgba(0,0,0,.35);font:400 12px/1.4 " + UI + ";color:#111;padding:10px 12px;transform:translateY(160%);transition:transform .45s}",
    ".x-toast.show{transform:none}.x-toast b{display:block;color:#1a3c8f;margin-bottom:3px}",
    // extinction
    ".x-off{background:#000;color:#e8e8e8;text-align:center;padding:24vh 8vw 18vh;font:400 13px/1.9 " + UI + "}",
    ".x-off .msg{font:400 clamp(22px,2.6vw,34px)/1.3 " + UI + ";color:#ff8a1a;margin-bottom:16vh}",
    ".x-off .cr{max-width:720px;margin:0 auto;color:#9a9a9a}",
    "@media(max-width:760px){.x-w{font-size:14.5px}.x-icons{display:none}.x-stack{padding-left:0}.x-desk{padding:5vh 3vw 14vh}.pf{grid-template-columns:1fr}.x-media .xb,.x-mail .xb{grid-template-columns:1fr}.x-media .scr{min-height:56vw}.x-word .pg{padding:30px 22px}.x-im .xb{grid-template-columns:1fr 70px}.x-mail .lst{display:none}.x-view{margin-top:0!important}.x-task .ap{display:none}.xw{margin-bottom:9vh}.x-wall{background-attachment:scroll}}"
  ].join("\n");
  document.head.appendChild(css);

  var H = "";
  H += '<section class="x-room"><div class="st"><img src="' + I.room + '" alt="a desk with a computer in a bedroom, mid 2000s"><div class="glow"></div><div class="cap"><b>the witch was a teenager</b>log on.</div></div></section>';
  var ic = [["read me.txt", I.sky], ["sabrina", S && I.cat7], ["halloweentown.avi", I.pump1], ["book of shadows.txt", I.bos0], ["my witchy page", I.gel7], ["witch.doc", I.kiosk0], ["messenger", I.moon1], ["inbox", I.ist10]];
  H += '<section class="x-desk"><div class="x-wall"></div><div class="x-icons">' + ic.map(function (x, i) { return '<a href="#xw' + i + '"><img src="' + x[1] + '" alt="">' + x[0] + '</a>'; }).join("") + '</div><div class="x-stack">';
  // 0 intro, bloc-notes
  H += '<div id="xw0">' + win("x-note", "\ud83d\uddd2", "read me.txt - Notepad", ps(D.ie), ["File", "Edit", "Format", "View", "Help"]) + '</div>';
  // 1 sabrina, profil
  var s = S[0];
  H += '<div id="xw1">' + win("x-prof", "\ud83c\udf10", "sabrina spellman's profile - Internet", '<div class="x-addr"><i>Address</i><u>http://www.profiles.net/sabrina_spellman</u></div><div class="pf"><div><h3>Sabrina</h3><img class="ph" src="' + I.cat1 + '" alt=""><div class="det">\u201csalem took this\u201d<br>16 years old<br>Westbridge, Massachusetts<br>mood: bewitched<br>on tv: ' + s.y + '</div></div><div><div class="box o"><h4>About me:</h4><div class="in">' + ps(s.p) + '</div></div><div class="box"><h4>Sabrina\'s friend space</h4><div class="in"><div class="top"><div><div style="overflow:hidden;aspect-ratio:1;margin-bottom:4px"><img src="' + I.cat7 + '" alt="" style="margin:0;transform:scale(1.45);transform-origin:30% 25%"></div>salem</div><div><img src="' + I.cat9 + '" alt="">salem again</div><div><img src="' + I.cat1 + '" alt="">also salem</div></div></div></div></div></div>', ["File", "Edit", "View", "Favorites", "Tools", "Help"]) + '</div>';
  // 2 halloweentown, lecteur
  s = S[1];
  H += '<div id="xw2">' + win("x-media", "\u25b6", "halloweentown.avi - Media Player", '<div class="scr"><img src="' + I.pump1 + '" alt=""><div class="ctl">\u275a\u275a<div class="bar"><i></i></div>' + s.y + '</div></div><div class="x-inf"><h4>now playing : halloweentown</h4>' + ps(s.p) + '</div>') + '</div>';
  // 3 charmed, bloc-notes + visionneuse
  s = S[2];
  H += '<div id="xw3">' + win("x-note", "\ud83d\uddd2", "book of shadows.txt - Notepad", "<p>charmed, " + s.y + "</p>" + ps(s.p), ["File", "Edit", "Format", "View", "Help"]) +
    win("x-view", "\ud83d\uddbc", "attic.jpg - Picture Viewer", '<img src="' + I.bos0 + '" alt=""><div class="cap">attic.jpg \u00b7 1 of 2</div>') + '</div>';
  // 4 les vraies, page perso
  s = S[3];
  H += '<div id="xw4">' + win("x-geo", "\ud83c\udf10", "~*my witchy page*~ - Internet", '<div class="x-addr"><i>Address</i><u>http://www.homepages.com/moonchild_1998/index.html</u></div><div style="padding:24px"><div class="geo"><h3>~*the real ones*~</h3><marquee scrollamount="4">welcome 2 my page!! sign my guestbook before u leave</marquee>' + ps(s.p) + '<div class="ph"><img src="' + I.gel7 + '" alt=""><img src="' + I.gel9 + '" alt=""></div><div class="cnt">you are visitor no. <span>000213</span></div></div></div>', ["File", "Edit", "View", "Favorites", "Tools", "Help"]) + '</div>';
  // 5 w.i.t.c.h., traitement de texte
  s = S[4];
  H += '<div id="xw5">' + win("x-word", "W", "witch.doc - Word", '<div class="ruler"></div><div style="padding:28px 0"><div class="pg"><h3>W.I.T.C.H. (' + s.y + ')</h3>' + ps(s.p) + '<img src="' + I.kiosk0 + '" alt=""><div class="fc">a newsstand, the kind where you bought it every month</div><img src="' + I.kiosk4 + '" alt=""></div></div>', ["File", "Edit", "View", "Insert", "Format", "Tools", "Table", "Window", "Help"]) + '</div>';
  // 6 twitches, messagerie
  s = S[5];
  var rep = ["omg wait", "ok i didnt know that", "WAIT really??", "noooo"];
  H += '<div id="xw6">' + win("x-im", "\ud83d\udcac", "bff \u2665 - Conversation", '<div class="to">To: <b>bff \u2665</b> &lt;bff_4ever@mail.com&gt; \u00b7 twitches, ' + s.y + '</div><div class="log">' + s.p.map(function (t, i) { return '<div class="who">the witching hour says:</div><div class="msg">' + e(t) + '</div><div class="who">bff \u2665 says:</div><div class="msg b">' + rep[i % rep.length] + '</div>'; }).join("") + '</div><div class="pics"><img src="' + I.moon1 + '" alt=""><img src="' + I.moon10 + '" alt=""></div><div class="typing">bff \u2665 is typing a message...</div>', ["File", "Edit", "Actions", "Tools", "Help"]) + '</div>';
  // 7 le monde, mail
  s = S[6];
  H += '<div id="xw7">' + win("x-mail", "\u2709", "Inbox - Mail", '<div class="lst"><div class="sel"><b>pen pal</b><br>sabrina got a passport</div><div><b>bff \u2665</b><br>RE: RE: RE: twitches</div><div><b>mom</b><br>dinner</div><div><b>school</b><br>newsletter</div></div><div class="rd"><div class="hd"><b>From:</b> pen pal<br><b>Subject:</b> sabrina got a passport<br><b>Date:</b> ' + s.y + '</div>' + ps(s.p) + '<div class="att"><figure><img src="' + I.ist10 + '" alt="">istanbul.jpg</figure><figure><img src="' + I.tok10 + '" alt="">japan_shop.jpg</figure></div></div>', ["File", "Edit", "View", "Tools", "Message", "Help"]) + '</div>';
  // bonus, sondage
  var picks = ["sabrina", "the halliwells", "marnie", "doremi", "the w.i.t.c.h. girls"];
  H += '<div id="xw8">' + win("x-note", "\ud83d\uddd2", "bonus.txt - Notepad", "<p>" + e(D.be) + "</p>", ["File", "Edit", "Format", "View", "Help"]) +
    win("x-poll", "?", "survey - which one was your witch?", '<h3>which one was your witch, coven?</h3>' + picks.map(function (p) { return '<label><input type="radio" name="xv" value="' + p + '"> ' + p + '</label>'; }).join("") + '<button type="button">submit</button><div class="ok">saved. tell me in the notes \u2665</div>') + '</div>';
  H += '</div></section>';
  H += '<section class="x-off"><div class="msg">it\u2019s now safe to turn off your computer.</div><div class="cr">sources \u00b7 Ruth La Ferla, \u201cLike Magic, Witchcraft Charms Teenagers\u201d, The New York Times, Feb. 13, 2000 \u00b7 Archie Comics, Archie\u2019s Mad House #22, 1962 \u00b7 Mental Floss on Sabrina the Teenage Witch and on Halloweentown \u00b7 TV Guide on Charmed\u2019s record \u00b7 Llewellyn, Teen Witch, 1998 \u00b7 Toronto Sun via Religion Watch \u00b7 WORLD magazine \u00b7 Il Post, \u201cLe Witch arrivarono ovunque\u201d, 2021 \u00b7 Hypercritic on W.I.T.C.H. \u00b7 Broadcasting &amp; Cable and Insider on Twitches \u00b7 Toei Animation on Ojamajo Doremi \u00b7 Milliyet on Acemi Cad\u0131 \u00b7 photos found on Pinterest</div></section>';

  var w = document.createElement("div"); w.className = "x-w"; w.innerHTML = H;
  var et = b.querySelector(".etiquettes"); if (et) b.insertBefore(w, et); else b.appendChild(w);

  // zoom dans l'écran : centre de l'écran dans la photo (1170 x 870) = (402, 545), largeur 242 px
  var room = w.querySelector(".x-room"), img = room.querySelector("img"), glow = room.querySelector(".glow"), cap = room.querySelector(".cap");
  function zoom() {
    var r = room.getBoundingClientRect(), p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
    var vw = innerWidth, vh = innerHeight, s0 = Math.max(vw / 1170, vh / 870), s1 = vw * 1.2 / 327;
    var sc = s0 * Math.pow(s1 / s0, Math.pow(p, 1.5)), e2 = Math.min(1, p * 1.6);
    var fx = 585 + (402 - 585) * e2, fy = 435 + (545 - 435) * e2;
    img.style.transform = "translate(" + (vw / 2 - fx * sc) + "px," + (vh / 2 - fy * sc) + "px) scale(" + sc + ")";
    glow.style.opacity = Math.max(0, (p - .45) / .5);
    cap.style.opacity = Math.max(0, 1 - p * 3);
  }
  // fenêtres, barre des tâches, bulles
  var task = document.createElement("div"); task.className = "x-task";
  task.innerHTML = '<div class="go">start</div><div class="ap"></div><div class="tr">\u2709 <span class="ck" style="margin-left:8px"></span></div>';
  document.body.appendChild(task);
  var toast = document.createElement("div"); toast.className = "x-toast"; document.body.appendChild(toast);
  var TO = [["bff \u2665 has just signed in", "omg r u watching disney channel 2nite??"], ["bff \u2665 says:", "salem is my spirit animal lol"], ["bff \u2665 says:", "halloweentown is on AGAIN. not complaining"], ["mel says:", "charmed at 8. DONT call me during charmed"], ["mom says:", "why is there salt on ur windowsill??"], ["giu says:", "got the new w.i.t.c.h. at the kiosk!!"], ["bff \u2665 says:", "twitches 2nite!!! u bringing popcorn?"], ["pen pal has just signed in", "check ur inbox!!"], ["bff \u2665 says:", "ok which one r u. srsly"]];
  var TIT = ["read me.txt", "sabrina", "halloweentown.avi", "book of shadows.txt", "my witchy page", "witch.doc", "bff \u2665", "Inbox", "survey"];
  var YR = ["1998", "1999", "1998", "2001", "2000", "2001", "2005", "2006", "2007"];
  var blocks = [], last = -1, tt;
  for (var i = 0; i < 9; i++) blocks.push(w.querySelector("#xw" + i));
  var io = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) x.target.classList.add("on"); }); }, { threshold: .12 });
  w.querySelectorAll(".xw").forEach(function (x) { io.observe(x); });
  function tick() {
    zoom();
    var desk = w.querySelector(".x-desk").getBoundingClientRect(), vh = innerHeight;
    var on = desk.top < vh * .6 && desk.bottom > vh * .4;
    task.classList.toggle("show", on);
    var k = -1; blocks.forEach(function (bl, j) { if (bl.getBoundingClientRect().top < vh * .5) k = j; });
    if (!on) { toast.classList.remove("show"); return; }
    if (k < 0) k = 0;
    task.querySelector(".ap").innerHTML = TIT.slice(0, k + 1).map(function (t, j) { return '<span' + (j === k ? ' class="a"' : '') + '>' + e(t) + '</span>'; }).join("");
    task.querySelector(".ck").textContent = "9:" + (14 + k * 5) + " PM \u00b7 " + YR[k];
    if (k !== last) { last = k; toast.innerHTML = "<b>" + e(TO[k][0]) + "</b>" + e(TO[k][1]); toast.classList.remove("show"); void toast.offsetWidth; toast.classList.add("show"); clearTimeout(tt); tt = setTimeout(function () { toast.classList.remove("show"); }, 5200); }
  }
  addEventListener("scroll", tick, { passive: true }); addEventListener("resize", tick);
  if (img.complete) tick(); else img.addEventListener("load", tick);
  // icônes du bureau
  w.querySelectorAll(".x-icons a").forEach(function (a) { a.addEventListener("click", function (ev) { ev.preventDefault(); var t = w.querySelector(a.getAttribute("href")); if (t) t.scrollIntoView({ behavior: "smooth", block: "start" }); }); });
  // sondage
  var pl = w.querySelector(".x-poll");
  pl.querySelector("button").addEventListener("click", function () { var c = pl.querySelector("input:checked"); if (!c) return; pl.querySelector(".ok").style.display = "block"; try { localStorage.setItem("twh-vote", c.value); } catch (er) { } });
})();
