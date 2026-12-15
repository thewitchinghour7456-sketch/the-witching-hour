import re, json, sys
# construit site/carabosse.js et site/carabosse-3d.js à partir de test/carabosse.html et test/carabosse-3d.js
ID = sys.argv[1] if len(sys.argv) > 1 else "0"
s = open('test/carabosse.html').read()
css = s[s.index('<style>') + 7:s.index('</style>')]
css = re.sub(r'html,body\{[^}]*\}', '', css)
css = ".cb-w{position:relative;width:100vw;margin-left:calc(50% - 50vw);text-align:left}\n" + css
tpl = s[s.index('<template id="cbt">') + 19:s.index('</template>')].strip()
js_main = s[s.index('<script id="cbjs">') + 18:s.index('</script>', s.index('<script id="cbjs">'))]
js = r'''/* VII the magic lantern : the witch who got paid in sand. La Fée Carabosse de Méliès (1906) : l'affiche de féerie, le ruban du film en 3D,
   le théâtre de papier en 3D où le film joue en toile de fond, les trucs, la Bretagne, l'atelier Thuillier une couleur par ouvrière, Carabosse de 1697 à Maléfique. */
(function () {
  var me = document.currentScript && document.currentScript.src || "";
  var ID = (me.match(/[?&]id=(\d+)/) || [])[1] || window.CARABOSSE_ID || "__ID__";
  var b = document.getElementById("p" + ID); if (!b || b.querySelector(".cb-w")) return;
  var BASE = me.replace(/site\/carabosse\.js.*$/, ""), I = BASE + "images/carabosse/";
  var c = b.querySelector(".corps"); if (c) c.style.display = "none";
  var h2 = b.querySelector("h2"); if (h2) h2.style.display = "none";
  var une = b.querySelector(":scope > .une"); if (une) une.style.display = "none";
  for (var an = b; an && an !== document.body; an = an.parentElement) { var ov = getComputedStyle(an); if (/(hidden|auto|scroll)/.test(ov.overflowX + ov.overflowY)) { an.style.overflow = "visible"; an.style.overflowX = "clip"; } }
  var lk = document.createElement("link"); lk.rel = "stylesheet"; lk.href = "https://fonts.googleapis.com/css2?family=Princess+Sofia&family=EB+Garamond:wght@400;500&family=Homemade+Apple&family=Alfa+Slab+One&family=Abril+Fatface&display=swap"; document.head.appendChild(lk);
  var st = document.createElement("style"); st.textContent = __CSS__; document.head.appendChild(st);
  var t = document.createElement("div"); t.innerHTML = __HTML__.replace(/\{I\}/g, I); var w = t.querySelector(".cb-w"); w.setAttribute("data-i", I); b.insertBefore(w, b.querySelector(".etiquettes"));
  __MAIN__
  var m = document.createElement("script"); m.type = "module"; m.src = BASE + "site/carabosse-3d.js"; document.body.appendChild(m);
})();
'''
js = js.replace('__CSS__', json.dumps(css)).replace('__HTML__', json.dumps(tpl)).replace('__ID__', ID).replace('__MAIN__', js_main)
open('site/carabosse.js', 'w').write(js)
open('site/carabosse-3d.js', 'w').write(open('test/carabosse-3d.js').read())
print(len(js))
