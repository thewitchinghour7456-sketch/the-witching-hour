/* the music room : i put a spell on you.
   Une chanson, trois sorts. Face A (Screamin' Jay Hawkins, 1956), face B (Nina Simone, 1965), titre bonus (Hocus Pocus, 1993).
   Derrière le texte, une scène 3D : le cercueil qui s'ouvre, puis un tourne-disque Philips avec le vrai 45 tours Okeh. */
(function () {
  var me = document.currentScript && document.currentScript.src || "";
  var b = document.querySelector("article.billet");
  if (!b || b.querySelector(".sp-w")) return;
  var BASE = me.replace(/site\/spell\.js.*$/, "");
  ["h2", ".corps", ":scope > .une"].forEach(function (s) { var e = b.querySelector(s); if (e) e.style.display = "none"; });
  for (var an = b; an && an !== document.body; an = an.parentElement) { var ov = getComputedStyle(an); if (/(hidden|auto|scroll)/.test(ov.overflowX + ov.overflowY)) { an.style.overflow = "visible"; an.style.overflowX = "clip"; } }

  var F = "https://cdn.jsdelivr.net/npm/@fontsource/";
  [["EB Garamond", "eb-garamond/files/eb-garamond-latin-400-normal.woff2", "400"], ["EB Garamond", "eb-garamond/files/eb-garamond-latin-500-normal.woff2", "500"], ["Princess Sofia", "princess-sofia/files/princess-sofia-latin-400-normal.woff2", "400"], ["Homemade Apple", "homemade-apple/files/homemade-apple-latin-400-normal.woff2", "400"]].forEach(function (f) { try { var ff = new FontFace(f[0], "url(" + F + f[1] + ")", { weight: f[2] }); ff.load().then(function (x) { document.fonts.add(x); }); } catch (e) { } });

  var P = "https://i.pinimg.com/736x/";
  var IMG = {
    club: P + "bb/f0/c0/bbf0c0a36fcbce4e59c783f47405cd37.jpg",
    skullA: P + "ac/ba/f8/acbaf882181a77d12a604c6c560f1239.jpg",
    skullB: P + "bb/0b/bc/bb0bbced95833a62931b1ee54ed72487.jpg",
    philips: P + "c5/c9/b2/c5c9b2e8ab3f6517a9fc9659144132f2.jpg",
    hands: P + "0d/ae/d5/0daed50fe0cecb79b962152817505811.jpg",
    piano: P + "30/2c/83/302c83e506f8c247b59b2cb7e3b8b1f9.jpg",
    juke: P + "62/c5/8e/62c58eba346dddd85c776467b1e1d7fb.jpg",
    okeh: BASE + "spell/okeh-label.webp"
  };

  var INK = "#0b0708", IV = "#EDE3CF", PK = "#F2A0B8", GOLD = "#C9A45A", AMB = "#E3A15E", GR = "#a09088";
  var css = document.createElement("style");
  css.textContent = [
    "article.billet > .une{display:none!important}",
    ".sp-w{position:relative;width:100vw;margin-left:calc(50% - 50vw);background:" + INK + ";color:" + IV + ";font:400 20px/1.62 'EB Garamond',serif;box-sizing:border-box}",
    ".sp-w *{box-sizing:border-box}",
    ".sp-stage{position:sticky;top:0;height:100vh;margin-bottom:-100vh;overflow:hidden;z-index:0}",
    ".sp-stage canvas{position:absolute;inset:0;width:100%!important;height:100%!important;display:block}",
    ".sp-stage .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 55%,transparent 40%,rgba(11,7,8,.85) 100%)}",
    ".sp-stage .grain{position:absolute;inset:-50%;pointer-events:none;opacity:.13;mix-blend-mode:overlay;background-image:url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\");animation:spg 1.2s steps(6) infinite}",
    "@keyframes spg{0%{transform:translate(0,0)}20%{transform:translate(-3%,2%)}40%{transform:translate(2%,-3%)}60%{transform:translate(-2%,-1%)}80%{transform:translate(3%,1%)}}",
    ".sp-sec{position:relative;z-index:1;min-height:100vh;padding:14vh 6vw}",
    ".sp-col{max-width:540px;position:relative}",
    ".sp-col.r{margin-left:auto}",
    ".sp-col.fond{background:linear-gradient(90deg,rgba(11,7,8,.92),rgba(11,7,8,.78));padding:34px 36px;border-radius:2px}",
    ".sp-col.r.fond{background:linear-gradient(270deg,rgba(11,7,8,.92),rgba(11,7,8,.78))}",
    ".sp-w p{margin:0 0 1em}",
    ".sp-hero{display:flex;flex-direction:column;justify-content:flex-end;align-items:center;text-align:center;padding-bottom:9vh;min-height:130vh}",
    ".sp-hero h1{margin:0;font:400 clamp(64px,11vw,170px)/.9 'Princess Sofia',cursive;color:" + PK + ";text-shadow:0 0 40px rgba(242,160,184,.35),0 6px 30px rgba(0,0,0,.9)}",
    ".sp-hand{font-family:'Homemade Apple',cursive;color:" + PK + ";font-size:22px;line-height:1.5}",
    ".sp-hero .sp-hand{margin-top:22px;font-size:clamp(18px,2vw,26px);color:" + IV + "}",
    ".sp-hero .room{margin-top:18px;font:400 18px 'EB Garamond',serif;color:" + GR + "}",
    ".sp-side{position:relative;margin:0 0 34px}",
    ".sp-side .yr{position:absolute;left:-8px;top:-0.62em;font:500 clamp(120px,17vw,230px)/1 'EB Garamond',serif;color:transparent;-webkit-text-stroke:1.2px var(--c);opacity:.55;pointer-events:none;white-space:nowrap}",
    ".sp-side h2{position:relative;margin:0;font:400 clamp(58px,7vw,96px)/1 'Princess Sofia',cursive;color:var(--c)}",
    ".sp-side .sub{position:relative;margin-top:6px;font:400 22px/1.3 'EB Garamond',serif;color:" + IV + "}",
    ".sp-a{--c:" + GOLD + "}.sp-b{--c:" + AMB + "}.sp-bonus{--c:" + PK + "}",
    ".sp-w h3{margin:1.6em 0 .5em;font:400 46px/1 'Princess Sofia',cursive;color:var(--c," + PK + ")}",
    ".sp-fig{margin:30px 0 30px;position:relative}",
    ".sp-fig img{display:block;width:100%;height:auto;filter:saturate(.9) contrast(1.05)}",
    ".sp-fig .note{position:absolute;font-family:'Homemade Apple',cursive;font-size:19px;line-height:1.3;color:" + PK + ";transform:rotate(-4deg);text-shadow:0 2px 8px rgba(0,0,0,.9)}",
    ".sp-duo{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:30px 0}",
    ".sp-duo img{width:100%;aspect-ratio:3/4;object-fit:cover;display:block}",
    ".sp-duo img:nth-child(2){transform:translateY(34px)}",
    ".sp-q{margin:46px 0 46px;font:500 clamp(30px,3.4vw,44px)/1.15 'EB Garamond',serif;color:var(--c," + GOLD + ")}",
    ".sp-q span{display:block;margin-top:12px;font:400 17px 'EB Garamond',serif;color:" + GR + "}",
    ".sp-play{margin:0 0 30px}.sp-play .sp-hand{display:block;font-size:17px;margin:0 0 6px 4px;transform:rotate(-2deg);transform-origin:left}.sp-play iframe{display:block;border-radius:12px}",
    ".sp-label{width:150px;height:150px;float:right;margin:0 0 14px 22px;shape-outside:circle(50%);border-radius:50%;animation:spspin 3.2s linear infinite;box-shadow:0 0 0 18px #111,0 0 0 19px #222,0 14px 40px rgba(0,0,0,.8)}",
    "@keyframes spspin{to{transform:rotate(360deg)}}",
    ".sp-sleeve{width:78%;margin:34px 0 40px auto;transform:rotate(3deg);box-shadow:0 30px 60px rgba(0,0,0,.7)}",
    ".sp-end{text-align:center;display:flex;flex-direction:column;justify-content:center;align-items:center}",
    ".sp-end .ask{font:400 clamp(54px,8vw,120px)/1 'Princess Sofia',cursive;color:" + PK + ";text-shadow:0 6px 30px rgba(0,0,0,.9)}",
    ".sp-end .sp-hand{margin-top:20px;color:" + IV + "}",
    ".sp-src{max-width:760px;margin:12vh auto 0;font:400 16px/1.6 'EB Garamond',serif;color:" + GR + ";text-align:left}",
    "@media(max-width:760px){.sp-w{font-size:18px}.sp-sec{padding:12vh 5vw}.sp-col,.sp-col.r{max-width:none;margin:0}.sp-col.fond{padding:24px 20px;background:rgba(11,7,8,.86)!important}.sp-label{width:110px;height:110px}.sp-side .yr{font-size:120px}.sp-sleeve{width:92%}.sp-hero{min-height:115vh}}"
  ].join("\n");
  document.head.appendChild(css);

  function p(t) { return "<p>" + t + "</p>"; }
  var H = "";
  H += '<div class="sp-stage"><div class="vig"></div><div class="grain"></div></div>';
  H += '<section class="sp-sec sp-hero" id="sp0"><h1>i put a spell on you</h1><div class="sp-hand">one song, three spells</div><div class="room">the music room</div></section>';
  H += '<section class="sp-sec" id="sp1"><div class="sp-col fond">' +
    p("Gather round, coven.") +
    p("Most of you probably know this song from Hocus Pocus, Winifred on stage and the whole town dancing. It didn’t start with witches though.") +
    p("It was first recorded in 1956 by a man who wanted to be an opera singer. Nine years later Nina Simone sang it, and in 1993 three witches in Salem did. It’s the same song every time, but not the same person holding the spell.") +
    '</div></section>';
  H += '<section class="sp-sec sp-a" id="sp2"><div class="sp-col fond">' +
    '<div class="sp-side"><div class="yr">1956</div><h2>side A</h2><div class="sub">the man in the coffin</div></div>' +
    '<div class="sp-play"><span class="sp-hand">put it on while you read</span><iframe src="https://open.spotify.com/embed/track/3sLhMSePzxSrmxluIqeoAZ?utm_source=generator&theme=0" width="100%" height="80" frameborder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe></div>' +
    '<img class="sp-label" src="' + IMG.okeh + '" alt="the 1956 Okeh 45 of I Put a Spell on You">' +
    p("Jalacy Hawkins was born in Cleveland in 1929. He studied classical piano as a kid, and what he really wanted was to be an opera singer. His idol was Paul Robeson. Keep that in mind, because nothing about what happens next sounds like opera.") +
    p("He wrote I Put a Spell on You about a girl who’d decided to put him down. He’d already recorded it once, in late 1955, as a slow blues ballad for a small label called Grand. That version sat on a shelf for decades.") +
    p("Then on September 12, 1956, he went into a studio in New York for Okeh, a label that belonged to Columbia. The producer, Arnold Maxin, didn’t want a ballad. So he brought food and drink for the whole band, and by the time the tape was rolling everyone was wasted. Hawkins said later that he didn’t even remember making the record. What came out was two and a half minutes of screaming, moaning and grunting over a slow, heavy beat. He barely recognised his own song when he heard it.") +
    '<figure class="sp-fig"><img src="' + IMG.club + '" alt="a smoky 1950s club" loading="lazy"><span class="note" style="right:14px;bottom:14px">everyone was wasted, apparently</span></figure>' +
    p("Radio did not love it. A lot of stations banned it outright because of the noises at the end, which people found way too sexual (and some called “cannibalistic”, which tells you a lot about how they saw a Black man screaming on a record in 1956). Okeh put out a cut version without the grunts. The bans mostly stayed anyway. The NAACP was worried too, about what his act would say about Black Americans.") +
    p("And then it sold. It never made the Billboard charts, but it reportedly went over a million copies.") +
    p("The label had stuck a name on him: Screamin’ Jay Hawkins. He hated it. In a 1973 interview he said that if it had been up to him, he wouldn’t be Screamin’ Jay at all.") +
    '</div></section>';
  H += '<section class="sp-sec sp-a" id="sp3"><div class="sp-col r fond">' +
    '<h3>the coffin</h3>' +
    p("The DJ Alan Freed, the man who basically sold rock and roll to white teenagers, heard the record and had an idea. He offered Hawkins money to make his entrance coming out of a coffin. The usual figure is $300, some people say it was more.") +
    p("Hawkins said no at first. His answer is my favourite line in this whole story.") +
    '<div class="sp-q">“No black dude gets in a coffin alive”<span>Screamin’ Jay Hawkins, turning down Alan Freed</span></div>' +
    p("He did it anyway. Smoke, a long cape, the lid opening, and him rising out of it singing. Over the years the act got bigger. Rubber snakes, fireworks, a bone through the nose, and a skull on a stick that smoked cigarettes. The skull had a name, Henry.") +
    '<div class="sp-duo"><img src="' + IMG.skullA + '" alt="" loading="lazy"><img src="' + IMG.skullB + '" alt="" loading="lazy"></div>' +
    p("It was one of the very first shock rock acts. Alice Cooper, Arthur Brown and pretty much every goth who ever wore a cape on stage owe him something. But it also trapped him. He told the writer Nick Tosches he’d been forced to live the life of a monster, with mothers picketing outside his shows so their daughters wouldn’t see him. The opera singer became a horror prop, and the voodoo was a costume someone else had picked out for him.") +
    p("honestly, it makes me a bit sad. The guy wanted to sing like Paul Robeson and spent forty years getting out of a box.") +
    '</div></section>';
  H += '<section class="sp-sec sp-b" id="sp4"><div class="sp-col fond">' +
    '<div class="sp-side"><div class="yr">1965</div><h2>side B</h2><div class="sub">the woman at the piano</div></div>' +
    '<div class="sp-play"><span class="sp-hand">now hers</span><iframe src="https://open.spotify.com/embed/track/0sjxRg1VlYfx4YG7uxurrq?utm_source=generator&theme=0" width="100%" height="80" frameborder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe></div>' +
    p("Nina Simone first heard the song when Hawkins released it. Almost ten years later she recorded it for her album on Philips, which came out in June 1965 with the song as the title track. In the liner notes she called it “the kind of a song that no one can ignore”.") +
    '<img class="sp-sleeve" src="' + IMG.philips + '" alt="a Nina Simone 45 in its Philips sleeve" loading="lazy">' +
    p("Her version is the opposite of his. No screaming, no grunts, no Henry. Strings, horns, her voice low and steady, and that piano. Hawkins sounds like he’s cursing someone. Simone sounds like she’s already won. It’s not a threat anymore, it’s a declaration. The spell is hers and she knows exactly what she’s doing with it.") +
    '<div class="sp-duo"><img src="' + IMG.hands + '" alt="" loading="lazy"><img src="' + IMG.piano + '" alt="" loading="lazy"></div>' +
    p("It reached number 23 on the R&B chart in the US and charted in the UK too, and it became one of her biggest singles. Years later, when she wrote her autobiography, she called it I Put a Spell on You. Out of everything she sang, that’s the title she picked for her own life.") +
    p("That’s the part I love. A song about controlling someone, sung by a woman who spent her whole career being told what kind of singer she was supposed to be, and refusing.") +
    '</div></section>';
  H += '<section class="sp-sec sp-bonus" id="sp5"><div class="sp-col r fond">' +
    '<div class="sp-side"><div class="yr">1993</div><h2>bonus track</h2><div class="sub">the witch on stage</div></div>' +
    p("And then the witches finally got it.") +
    p("In Hocus Pocus, Winifred Sanderson gets on stage at the town Halloween party in Salem and sings it to a room full of grown-ups, who can’t stop dancing. It’s the one moment in the film where the spell isn’t a metaphor at all. She’s literally bewitching them with a song.") +
    '<figure class="sp-fig"><img src="' + IMG.juke + '" alt="" loading="lazy"></figure>' +
    p("Fun fact, that scene almost didn’t exist. David Kirschner, whose story the film is based on, hated the idea of stopping an adventure film for a musical number. Now it’s the scene everyone remembers, and drag queens all over the world have been doing it every Halloween since.") +
    p("So in one song you get a man playing a sorcerer because a DJ paid him to, a woman taking the spell back for herself, and a witch who just goes ahead and casts it.") +
    p("The song got covered by everyone in between (Creedence played it at Woodstock, Annie Lennox did a gorgeous version in 2014), but those are the three spells that count for me.") +
    '</div></section>';
  H += '<section class="sp-sec sp-end" id="sp6"><div class="ask">the scream or the piano?</div><div class="sp-hand">which side are you, coven</div>' +
    '<div class="sp-src">sources · Discography of American Historical Recordings (UCSB), Columbia matrix CO56603 · Nick Tosches, interview with Screamin’ Jay Hawkins (High Times) · Encyclopedia.com, Contemporary Musicians · Encyclopedia of Cleveland History (Case Western Reserve) · ninasimone.com, liner notes of I Put a Spell on You · AllMusic & Pitchfork on the 1965 album · Bustle, Hocus Pocus oral history · Rolling Stone, Hocus Pocus and the drag community · Salon & KCRW on Screamin’ Jay Hawkins</div></section>';

  var w = document.createElement("div"); w.className = "sp-w"; w.innerHTML = H;
  var et = b.querySelector(".etiquettes"); if (et) b.insertBefore(w, et); else b.appendChild(w);

  window.SP_SECS = [0, 1, 2, 3, 4, 5, 6].map(function (i) { return w.querySelector("#sp" + i); });
  window.SP_STAGE = w.querySelector(".sp-stage");
  window.SP_BASE = BASE;
  var m = document.createElement("script"); m.type = "module"; m.src = BASE + "site/spell-3d.js"; document.body.appendChild(m);
})();
