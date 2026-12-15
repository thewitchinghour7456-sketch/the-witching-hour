import re,json
s=open('test/thebody.html').read()
css=s[s.index('<style>')+7:s.index('</style>')]
body=s[s.index('<body>')+6:s.index('<script type="module">')]
mod=s[s.index('<script type="module">')+22:s.rindex('</script>')]
ren={'hero':'tb-hero','nef':'tb-nef','avant':'tb-avant','moodboard':'tb-moodboard','apres':'tb-apres'}
for a,b in ren.items():
    css=re.sub(r'#'+a+r'\b','#'+b,css)
    body=body.replace('id="%s"'%a,'id="%s"'%b)
    mod=mod.replace("getElementById('%s')"%a,"getElementById('%s')"%b)
css=re.sub(r'html,body\{[^}]*\}','',css)
css=".tb-w{position:relative;width:100vw;margin-left:calc(50% - 50vw);background:#12050a;color:#EDE3CF;font-family:'EB Garamond',serif;text-align:left;overflow-x:clip}\n.tb-w *{box-sizing:border-box}\n.tb-w img{max-width:none}\n"+css
js=r'''/* VII the magic lantern : The Body (Netflix, 2026). Titre en strass sur les putti, chapelle en 3D où les images pieuses se retournent, mood board des tableaux de la série. */
(function () {
  var me = document.currentScript && document.currentScript.src || "";
  var ID = (me.match(/[?&]id=(\d+)/) || [])[1] || window.THEBODY_ID || "835984091895742464";
  var b = ID ? document.getElementById("p" + ID) : null; if (!b || b.querySelector(".tb-w")) return;
  var BASE = me.replace(/site\/thebody\.js.*$/, "");
  var c = b.querySelector(".corps"); if (c) c.style.display = "none";
  var h2 = b.querySelector("h2"); if (h2) h2.style.display = "none";
  var une = b.querySelector(":scope > .une"); if (une) une.style.display = "none";
  for (var an = b; an && an !== document.body; an = an.parentElement) { var ov = getComputedStyle(an); if (/(hidden|auto|scroll)/.test(ov.overflowX + ov.overflowY)) { an.style.overflow = "visible"; an.style.overflowX = "clip"; } }
  var lk = document.createElement("link"); lk.rel = "stylesheet"; lk.href = "https://fonts.googleapis.com/css2?family=UnifrakturMaguntia&family=EB+Garamond:wght@400;500&family=Homemade+Apple&display=swap"; document.head.appendChild(lk);
  var st = document.createElement("style"); st.textContent = __CSS__; document.head.appendChild(st);
  var w = document.createElement("div"); w.className = "tb-w"; w.innerHTML = __HTML__; b.insertBefore(w, b.querySelector(".etiquettes"));
  var m = document.createElement("script"); m.type = "module"; m.src = BASE + "site/thebody-3d.js"; document.body.appendChild(m);
})();
'''
js=js.replace('__CSS__',json.dumps(css)).replace('__HTML__',json.dumps(body.strip()))
open('site/thebody.js','w').write(js)
open('site/thebody-3d.js','w').write("/* The Body : partie 3D (module, utilise l'importmap du thème). */\n"+mod)
print(len(js),len(mod))
