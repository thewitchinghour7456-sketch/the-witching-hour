import re,json
s=open('test/pain.html').read()
css=s[s.index('<style>')+7:s.index('</style>')]
body=s[s.index('<body>')+6:s.index('<script type="module">')]
mod=s[s.index('<script type="module">')+22:s.rindex('</script>')]
css=re.sub(r'html,body\{[^}]*\}','',css)
css=".gb-w{position:relative;width:100vw;margin-left:calc(50% - 50vw);text-align:left}\n.gb-w img{max-width:none}\n"+css
js=r'''/* V the kitchen : the house you could eat. Le moule à Lebkuchen de Bretten en relief 3D, la maison de Richter, la comptine, la sorcière, le four, les vrais Lebkuchen, l'opéra. */
(function () {
  var me = document.currentScript && document.currentScript.src || "";
  var ID = (me.match(/[?&]id=(\d+)/) || [])[1] || window.PAIN_ID || "836012957347577856";
  var b = document.getElementById("p" + ID); if (!b || b.querySelector(".gb-w")) return;
  var BASE = me.replace(/site\/pain\.js.*$/, "");
  var c = b.querySelector(".corps"); if (c) c.style.display = "none";
  var h2 = b.querySelector("h2"); if (h2) h2.style.display = "none";
  var une = b.querySelector(":scope > .une"); if (une) une.style.display = "none";
  for (var an = b; an && an !== document.body; an = an.parentElement) { var ov = getComputedStyle(an); if (/(hidden|auto|scroll)/.test(ov.overflowX + ov.overflowY)) { an.style.overflow = "visible"; an.style.overflowX = "clip"; } }
  var lk = document.createElement("link"); lk.rel = "stylesheet"; lk.href = "https://fonts.googleapis.com/css2?family=Princess+Sofia&family=EB+Garamond:wght@400;500&family=Homemade+Apple&display=swap"; document.head.appendChild(lk);
  var st = document.createElement("style"); st.textContent = __CSS__; document.head.appendChild(st);
  var t = document.createElement("div"); t.innerHTML = __HTML__; var w = t.querySelector(".gb-w"); b.insertBefore(w, b.querySelector(".etiquettes"));
  var m = document.createElement("script"); m.type = "module"; m.src = BASE + "site/pain-3d.js"; document.body.appendChild(m);
})();
'''
js=js.replace('__CSS__',json.dumps(css)).replace('__HTML__',json.dumps(body.strip()))
open('site/pain.js','w').write(js)
open('site/pain-3d.js','w').write("/* Pain d'épices : partie interactive (module, utilise l'importmap du thème). */\n"+mod)
print(len(js),len(mod))
