// slides per article
if(K==='baba')build(({add,AB,SEL,HD,C})=>{
 add('s1','cv',`${HD()}
  <div class="g" style="left:108px"></div><div class="g" style="left:972px"></div><div class="gh" style="top:200px"></div><div class="gh" style="top:1220px"></div>
  ${AB({x:108,y:200,w:864,h:1020,at:0,nm:'<b>baba yaga</b> — opening · 1440 × 1700'})}
  <div class="big" style="right:-30px;bottom:-40px;z-index:25">04</div>
  ${SEL(140,430,420,175,'W 744 · H 312')}
  <div class="hand" style="left:120px;top:1238px;width:600px;transform:rotate(-2deg)">the forest is 3d, you walk into it</div>
  <div class="ft" style="justify-content:flex-end"><span>01</span></div>`);
 const L=[['opening',0],['the name','in a name'],['not the villain','not just the villain'],['vasilisa','Vasilisa and the three'],['the pictures',"Bilibin's forest"],['she gets around','where else she turns']];
 add('s3','cv',`${HD()}<div class="t" style="left:64px;top:150px;font-size:84px">six screens, one forest</div>
  ${L.map(([n,a],i)=>AB({x:64+(i%3)*340,y:350+Math.floor(i/3)*450,w:272,h:340,at:a,nm:`<b>0${i+1}</b> ${n}`})).join('')}
  <div class="mes h" style="left:336px;top:520px;width:68px"><span>68</span></div>
  <div class="mes v" style="left:200px;top:690px;height:110px"><span>110</span></div>
  <div class="hand" style="left:64px;top:1170px;width:900px;transform:rotate(-1.5deg)">every section gets its own screen, so it never feels like one long scroll</div>
  <div class="ft" style="justify-content:flex-end"><span>03</span></div>`);
 add('s4','cv',`${HD('the grid')}
  ${AB({x:120,y:190,w:840,h:1050,at:'not just the villain',nm:'<b>03</b> not the villain · 12 columns'})}
  <div class="cols" style="left:150px;top:190px;width:780px;height:1050px">${'<i></i>'.repeat(12)}</div>
  <div class="mes h" style="left:120px;top:1270px;width:30px"><span>32</span></div>
  <div class="g" style="left:120px"></div><div class="g" style="left:960px"></div>
  ${SEL(205,365,365,215,'W 612 · H 372')}
  <div class="hand" style="left:640px;top:1262px;width:400px;transform:rotate(-2deg)">the text only gets 6 of them</div>
  <div class="ft" style="justify-content:flex-end"><span>04</span></div>`);
 add('s5','cv',`${HD('the lettering')}
  <div class="caps" style="position:absolute;left:64px;top:170px">the title, as vectors</div>
  <img class="im" src="${C.vec}" style="left:40px;top:230px;width:1000px;height:auto;object-fit:contain">
  <div class="caps" style="position:absolute;left:64px;top:770px">and once it has colour</div>
  <div class="t" style="left:64px;top:820px;font-size:210px;color:${C.acc}">baba yaga</div>
  <div class="hand" style="left:640px;top:760px;width:400px;transform:rotate(-3deg)">100 points, I moved most of them by hand</div>
  <div class="caps" style="position:absolute;left:64px;top:1080px">and how it's written in the old books</div>
  <div style="position:absolute;left:60px;top:1110px;font:400 150px/1 'Old Standard TT';color:#e8ece4;z-index:20">Баба-яга</div>
  <div class="ft" style="justify-content:flex-end"><span>05</span></div>`);
 add('s6','cv',`${HD('palette & type')}
  ${C.pal.map(([n,h],i)=>`<div class="sw" style="left:${64+i*161}px;top:170px;width:145px;height:230px"><div style="background:${h};box-shadow:0 0 0 1px rgba(255,255,255,.12)"></div><p><b>${n}</b>${h}</p></div>`).join('')}
  ${C.fonts.map(([f,u,ff,sz],i)=>`<div class="spec" style="left:64px;right:64px;top:${490+i*205}px"><div class="a" style="font-family:'${ff}';font-size:${sz}px">${i==0?'the witch whose house walks':i==1?'She lives deep in the forest':i==2?'1755 · Lomonosov':'keep scrolling, the forest is long'}</div><div class="k">${f} · ${u}</div></div>`).join('')}
  <div class="ft" style="justify-content:flex-end"><span>06</span></div>`);
 add('s7','cv',`${HD('before / after')}
  <img class="im" data-wm="Ivan_Bilibin_023.jpg" style="left:0;top:130px;width:540px;height:1220px;object-fit:cover;object-position:50% 20%">
  ${AB({x:540,y:130,w:540,h:1220,at:"Ivan_Bilibin_023",q:'img',off:250,vw:900})}
  <div class="split" style="left:540px;top:130px;height:1220px"></div>
  <div class="caps" style="position:absolute;left:64px;top:1270px;z-index:50;background:#0e0e10;padding:6px 10px">before</div>
  <div class="caps" style="position:absolute;right:64px;top:1270px;z-index:50;background:#0e0e10;padding:6px 10px">after</div>`);
 add('s11','cv',`${HD()}
  <div style="position:absolute;inset:0;filter:blur(7px)">${AB({x:-20,y:-20,w:1120,h:1390,at:'Vasilisa and the three',vw:1120})}</div>
  <div style="position:absolute;inset:0;z-index:35;background:rgba(14,14,16,.6)"></div>
  <div class="t" style="left:64px;right:64px;top:430px;text-align:center;font-size:110px;line-height:1.05">which baba yaga<br>did you <span style="color:${C.acc}">grow up with</span></div>
  <div class="hand" style="left:0;right:0;top:760px;text-align:center">tell me in the comments</div>`);
});
// commons loader
(async()=>{const wi=[...document.querySelectorAll('img[data-wm]')];if(!wi.length)return;
 const j=await fetch('https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&prop=imageinfo&iiprop=url&iiurlwidth=1600&titles='+encodeURIComponent(wi.map(e=>'File:'+e.dataset.wm).join('|'))).then(r=>r.json());
 const m={};Object.values(j.query.pages).forEach(p=>{if(p.imageinfo)m[p.title.replace(/^File:/,'').replace(/ /g,'_')]=p.imageinfo[0].thumburl});
 const nn=j.query.normalized||[];wi.forEach(e=>{e.src=m[e.dataset.wm.replace(/ /g,'_')]||''})})();
voir('s1');
