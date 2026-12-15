(function () {
  var css = `
/* étoiles qui scintillent */
@keyframes scint{0%,100%{opacity:.25}50%{opacity:.55}}
.ciel{animation:scint 6s ease-in-out infinite}
/* pleine lune de la rangée */
.phases i:nth-child(5){box-shadow:0 0 14px 2px rgba(169,204,227,.6)}
/* marque-page en ruban */
.ruban{position:absolute;top:0;right:90px;width:30px;height:180px;background:linear-gradient(90deg,#7d1d27,#a32b37 45%,#7d1d27);clip-path:polygon(0 0,100% 0,100% 100%,50% 86%,0 100%);box-shadow:0 6px 14px rgba(0,0,0,.5);z-index:3}
.ruban::after{content:'';position:absolute;left:6px;right:6px;top:0;bottom:24px;border-left:1px dashed rgba(255,220,200,.35);border-right:1px dashed rgba(255,220,200,.35)}
/* coins dorés autour de la carte */
.carte .co{position:absolute;width:44px;height:44px;border:1px solid var(--or);opacity:.8}
.carte .co::after{content:'';position:absolute;width:6px;height:6px;background:var(--or);transform:rotate(45deg)}
.carte .hg{left:-26px;top:-26px;border-right:0;border-bottom:0}.carte .hg::after{left:-4px;top:-4px}
.carte .hd{right:-26px;top:-26px;border-left:0;border-bottom:0}.carte .hd::after{right:-4px;top:-4px}
.carte .bg{left:-26px;bottom:-26px;border-right:0;border-top:0}.carte .bg::after{left:-4px;bottom:-4px}
.carte .bd{right:-26px;bottom:-26px;border-left:0;border-top:0}.carte .bd::after{right:-4px;bottom:-4px}
/* constellation */
.constel{position:absolute;pointer-events:none;color:var(--lune);opacity:.55}
.constel.c1{left:40px;top:560px;width:220px}.constel.c2{right:30px;top:150px;width:180px}
/* triangles alchimiques dans les étiquettes */
.etiq svg{width:16px;height:16px;color:var(--or);flex:none}
/* première ligne en petites capitales */
.t > p.lett::first-line{font-variant:small-caps;letter-spacing:.06em;color:var(--encre)}
.t > p.lett::first-letter{text-shadow:0 0 24px rgba(242,160,184,.4)}
/* notes avec glyphes */
.n b::before{content:attr(data-g);font-size:15px;color:var(--or);margin-right:8px;vertical-align:4px}
/* fiche en forme de carte */
.fiche{border-radius:14px;border:1px solid rgba(217,180,90,.5);box-shadow:inset 0 0 0 5px var(--fond),inset 0 0 0 6px rgba(217,180,90,.25);position:relative;padding-top:34px}
.fiche::before{content:'0';position:absolute;top:10px;left:0;right:0;text-align:center;font:400 14px 'Instrument Serif',serif;letter-spacing:.3em;color:var(--or)}
.fiche::after{content:'the artist';display:block;margin-top:14px;padding-top:8px;border-top:1px solid rgba(217,180,90,.35);text-align:center;font:400 12px 'Instrument Serif',serif;letter-spacing:.4em;text-transform:uppercase;color:var(--or)}
/* portrait : étoiles autour de l'arche */
.portrait{position:relative}
.portrait .arche{position:absolute;left:-12px;right:-12px;top:-12px;height:calc(100% - 22px);border:1px solid rgba(217,180,90,.45);border-radius:220px 220px 10px 10px;pointer-events:none}
.portrait .etoile{position:absolute;color:var(--or);font-size:14px}
/* fil d'or du tirage */
.tirage{position:relative}
.tirage .fil{position:absolute;left:12%;right:12%;top:-34px;height:60px;pointer-events:none;color:var(--or)}
/* citation : rayons de la lune */
.cit .lunep{position:relative}
.cit .lunep::after{content:'';position:absolute;inset:-34px;border-radius:50%;background:repeating-conic-gradient(rgba(217,180,90,.5) 0 1.2deg,transparent 1.2deg 15deg);-webkit-mask:radial-gradient(circle,transparent 52%,#000 53%,#000 70%,transparent 71%);mask:radial-gradient(circle,transparent 52%,#000 53%,#000 70%,transparent 71%)}
/* sceau de cire */
.sceau{width:92px;height:92px;margin:46px auto 0;border-radius:50%;position:relative;background:radial-gradient(circle at 35% 30%,#c4454f,#8c1e29 55%,#5e1119);box-shadow:0 0 0 4px #7a1a24,0 0 0 7px rgba(122,26,36,.55),0 10px 20px rgba(0,0,0,.6);display:grid;place-items:center;transform:rotate(-8deg)}
.sceau::before{content:'';position:absolute;inset:9px;border-radius:50%;border:1px solid rgba(255,200,190,.35)}
.sceau span{font:400 26px 'UnifrakturMaguntia',serif;color:#f1c7c0;text-shadow:0 -1px 0 rgba(0,0,0,.4),0 1px 0 rgba(255,220,210,.2)}
.sceau-leg{text-align:center;margin-top:12px;font:400 11px 'Instrument Serif',serif;letter-spacing:.34em;text-transform:uppercase;color:var(--doux)}
/* bougie vivante */
@keyframes flamme{0%,100%{transform:scale(1) rotate(-1deg)}30%{transform:scale(1.06,1.12) rotate(2deg)}60%{transform:scale(.96,1.04) rotate(-2deg)}}
.bougie::before{animation:flamme 1.6s ease-in-out infinite;transform-origin:50% 100%}
.fumee{display:block;width:30px;height:60px;margin:-108px auto 48px;background:radial-gradient(ellipse at 50% 100%,rgba(237,227,207,.12),transparent 70%);filter:blur(4px)}
`;
  var s = document.createElement("style"); s.textContent = css; document.head.appendChild(s);
  var page = document.querySelector(".page");
  page.insertAdjacentHTML("afterbegin", '<div class="ruban"></div>');
  document.querySelector(".carte").insertAdjacentHTML("beforeend", '<i class="co hg"></i><i class="co hd"></i><i class="co bg"></i><i class="co bd"></i>');
  function constel(cl, pts) {
    var s = '<svg class="constel ' + cl + '" viewBox="0 0 220 160"><polyline fill="none" stroke="currentColor" stroke-width=".7" stroke-dasharray="2 3" points="' + pts.map(function (p) { return p.join(","); }).join(" ") + '"/>';
    pts.forEach(function (p, i) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (i % 3 ? 1.8 : 2.8) + '" fill="currentColor"/>'; });
    return s + "</svg>";
  }
  page.insertAdjacentHTML("beforeend", constel("c1", [[10, 120], [50, 96], [92, 104], [130, 60], [170, 70], [206, 22]]) + constel("c2", [[14, 30], [60, 52], [80, 100], [130, 112], [170, 80], [200, 130]]));
  var TRI = {
    air: '<svg viewBox="0 0 16 16"><path d="M8 2L14.5 14H1.5Z M3.5 10H12.5" fill="none" stroke="currentColor" stroke-width="1"/></svg>',
    feu: '<svg viewBox="0 0 16 16"><path d="M8 2L14.5 14H1.5Z" fill="none" stroke="currentColor" stroke-width="1"/></svg>',
    eau: '<svg viewBox="0 0 16 16"><path d="M8 14L14.5 2H1.5Z" fill="none" stroke="currentColor" stroke-width="1"/></svg>'
  };
  var et = document.querySelectorAll(".etiq"), k = ["air", "feu", "eau"];
  et.forEach(function (e, i) { e.insertAdjacentHTML("afterbegin", TRI[k[i]]); e.insertAdjacentHTML("beforeend", TRI[k[i]]); });
  var G = ["☾", "✦", "☉", "✦", "☽", "✦"];
  document.querySelectorAll(".n b").forEach(function (b, i) { b.setAttribute("data-g", G[i % G.length]); });
  var po = document.querySelector(".portrait");
  po.insertAdjacentHTML("afterbegin", '<i class="arche"></i><i class="etoile" style="left:-26px;top:40px">✦</i><i class="etoile" style="right:-28px;top:90px">✧</i><i class="etoile" style="left:50%;top:-34px;margin-left:-6px">☽</i>');
  document.querySelector(".tirage").insertAdjacentHTML("afterbegin", '<svg class="fil" viewBox="0 0 600 60" preserveAspectRatio="none"><path d="M0 50 Q150 0 300 22 T600 50" fill="none" stroke="currentColor" stroke-width=".8"/><circle cx="0" cy="50" r="3" fill="currentColor"/><circle cx="300" cy="22" r="3" fill="currentColor"/><circle cx="600" cy="50" r="3" fill="currentColor"/></svg>');
  document.querySelector(".question").insertAdjacentHTML("afterend", '<div class="sceau"><span>PCS</span></div><div class="sceau-leg">sealed for the midnight coven</div>');
  document.querySelector(".bougie").insertAdjacentHTML("afterend", '<i class="fumee"></i>');
})();
