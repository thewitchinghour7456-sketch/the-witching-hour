import re,json
s=open('test/babayaga.html').read()
css=s[s.index('<style>')+7:s.index('</style>')]
body=s[s.index('<body>')+6:s.index('<script type="module">')]
mod=s[s.index('<script type="module">')+22:s.rindex('</script>')]
css=re.sub(r'html,body\{[^}]*\}','',css)
css=".by-w{position:relative;width:100vw;margin-left:calc(50% - 50vw);text-align:left}\n.by-w img{max-width:none}\n"+css
js=r'''/* II the tales : the witch whose house walks. Forêt de nuit en 3D jusqu'à la cabane de Bilibin, la couverture de 1899, les trois cavaliers jour/soleil/nuit, le crâne. */
(function () {
  var me = document.currentScript && document.currentScript.src || "";
  var ID = (me.match(/[?&]id=(\d+)/) || [])[1] || window.BABAYAGA_ID || "835830111636946944";
  var b = document.getElementById("p" + ID); if (!b || b.querySelector(".by-w")) return;
  var BASE = me.replace(/site\/babayaga\.js.*$/, "");
  var c = b.querySelector(".corps"); if (c) c.style.display = "none";
  var h2 = b.querySelector("h2"); if (h2) h2.style.display = "none";
  var une = b.querySelector(":scope > .une"); if (une) une.style.display = "none";
  for (var an = b; an && an !== document.body; an = an.parentElement) { var ov = getComputedStyle(an); if (/(hidden|auto|scroll)/.test(ov.overflowX + ov.overflowY)) { an.style.overflow = "visible"; an.style.overflowX = "clip"; } }
  var lk = document.createElement("link"); lk.rel = "stylesheet"; lk.href = "https://fonts.googleapis.com/css2?family=Old+Standard+TT:wght@400;700&family=Princess+Sofia&family=EB+Garamond:wght@400;500&family=Homemade+Apple&display=swap"; document.head.appendChild(lk);
  var st = document.createElement("style"); st.textContent = __CSS__; document.head.appendChild(st);
  var t = document.createElement("div"); t.innerHTML = __HTML__; var w = t.querySelector(".by-w"); b.insertBefore(w, b.querySelector(".etiquettes"));
  var m = document.createElement("script"); m.type = "module"; m.src = BASE + "site/babayaga-3d.js"; document.body.appendChild(m);
})();
'''
js=js.replace('__CSS__',json.dumps(css)).replace('__HTML__',json.dumps(body.strip()))
open('site/babayaga.js','w').write(js)
open('site/babayaga-3d.js','w').write("/* Baba Yaga : partie interactive (module, utilise l'importmap du thème). */\n"+mod)
print(len(js),len(mod))
