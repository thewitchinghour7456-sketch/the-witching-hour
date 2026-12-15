(function(){
var D={
"835828502407364608":{i:"https://i.pinimg.com/736x/08/fc/5b/08fc5b3019b8f6d35812ee8271fc6a99.jpg",by:"lady_michal",w:1080,h:1080,s:"Ok so this blog kind of exists because of a boy in my class when I was eleven."},
"835817889976238080":{i:"https://i.pinimg.com/736x/6a/73/30/6a73304f094bbec1c0ad6cb75dcac4db.jpg",by:"Laeknir888",w:906,h:728,s:"If you own a tarot deck, there’s a good chance the pictures on it come from her."},
"835830111636946944":{i:"https://i.pinimg.com/736x/3b/13/33/3b133312ab68695ef508dc4e4999fdb2.jpg",by:"ilaydaclk456",w:900,h:1200,s:"If I could meet one witch from folklore it would be Baba Yaga. I’d also be terrified."},
"835864164660641792":{i:"https://i.pinimg.com/736x/82/93/c1/8293c1ce540bacfdaf42fceb04e04d2a.jpg",by:"lil_x_minnie",w:784,h:1168,s:"A plant that screams when you pull it out, grows under the gallows…"},
"835871259607826432":{i:"https://i.pinimg.com/736x/8a/8c/af/8a8caf0f974050be80fadb8650c33591.jpg",by:"merigold_of_maribor",w:720,h:865,s:"Monday is the longest night of the year. Witches call it Yule."},
"835875162255654912":{i:"https://i.pinimg.com/736x/ce/e3/dd/cee3ddcd7400ed7862eb1639cdb232a0.jpg",by:"martercarmar",w:480,h:640,s:"Before brooms were for flying they were for sweeping."},
"835876991713640448":{i:"https://i.pinimg.com/736x/ed/7a/cc/ed7accc3c382fc1127f89afea3626be1.jpg",by:"woodsyowl86",w:950,h:711,s:"It was called Häxan, the witch."},
"835880640083820544":{i:"https://i.pinimg.com/736x/fc/4e/15/fc4e153ac70eb1be1576f2b5ff430315.jpg",by:"officialh2ofanpage",w:600,h:450,s:"Most of us met the witches of Oz in 1939. But they’re older than that."},
"835927329437073408":{i:"https://i.pinimg.com/736x/16/fc/61/16fc61544f110fb40013170e573ee0af.jpg",by:"hexa6ram",w:587,h:587,s:"He never gave them titles, and never showed them to anyone. Come in."},
"835931265746239488":{i:"https://i.pinimg.com/736x/cc/f3/76/ccf3767c21df6cf4b9b4bac94eb8ad23.jpg",by:"cherdiary77",w:1934,h:1152,s:"It gave its name to the bad dreams we still have today."},
"835984091895742464":{i:"https://i.pinimg.com/736x/ad/29/4e/ad294e47affa7920f6780af039f69fb4.jpg",by:"preview_prestigeonline_com",w:1600,h:900,s:"Strasbourg 1518, Loudun 1634, Salem 1692…"},
"836012957347577856":{i:"https://i.pinimg.com/736x/6a/58/fe/6a58fe7bf31d1c1475da989f67a777b3.jpg",by:"deborabrowning",w:474,h:632,s:"The most famous gingerbread house of all belongs to a witch."},
"836014938824867840":{i:"https://i.pinimg.com/736x/25/80/7e/25807e84bb991c18a60b36336c1cf845.jpg",by:"ambergsmith_",w:750,h:1334,s:"In 1830 a composer wrote a symphony about a woman he had never spoken to."},
"836064534494117888":{i:"https://i.pinimg.com/736x/0d/6c/94/0d6c94c771a66089f9fe969398fc9234.jpg",by:"jan246632",w:735,h:723,s:"A paper theatre, and a troubadour who pays in sand."}
};
var J=document.getElementById("journal");if(!J||J.dataset.v7)return;J.dataset.v7=1;

var css=document.createElement("style");css.textContent=
"#journal.v7{display:block!important;max-width:1280px;margin:0 auto;padding:40px 32px 120px}"+
"#journal.v7 .v7cols{display:flex;gap:30px;align-items:flex-start}"+
"#journal.v7 .v7col{flex:1;display:flex;flex-direction:column;gap:30px;will-change:transform}"+
".v7c{position:relative;display:block;overflow:hidden;border-radius:3px;background:#140d10;text-decoration:none;transform-style:preserve-3d;transition:transform .8s cubic-bezier(.2,.7,.2,1);clip-path:inset(100% 0 0 0);transition:clip-path 1.5s cubic-bezier(.77,0,.18,1),transform .8s cubic-bezier(.2,.7,.2,1)}"+
".v7c.in{clip-path:inset(0 0 0 0)}"+
".v7c img{display:block;width:100%;height:100%;object-fit:cover;transform:scale(1.28);transition:transform 2.4s cubic-bezier(.16,.8,.2,1),filter 1s}"+
".v7c.in img{transform:scale(1.04)}"+
".v7c::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(8,4,6,.35) 0%,transparent 24%,transparent 46%,rgba(8,4,6,.88) 100%);pointer-events:none}"+
".v7c .mt{position:absolute;left:22px;right:22px;top:20px;z-index:2;display:flex;justify-content:space-between;font:600 10px 'Instrument Sans',sans-serif;letter-spacing:.3em;text-transform:uppercase;color:rgba(255,243,246,.86)}"+
".v7c .mt b{font-weight:600;color:#F2A0B8}"+
".v7c .ov{position:absolute;left:22px;right:22px;bottom:22px;z-index:2}"+
".v7c h3{margin:0;font:400 clamp(34px,2.9vw,46px)/1.02 'UnifrakturMaguntia',serif;color:#F7A9C4;letter-spacing:.005em;text-shadow:0 0 10px rgba(247,169,196,.55),0 0 28px rgba(247,169,196,.25),0 2px 14px rgba(0,0,0,.7);transition:text-shadow .8s,transform 1s cubic-bezier(.2,.7,.2,1)}"+
".v7c .sb{margin:0;max-height:0;opacity:0;overflow:hidden;font:500 14.5px/1.4 'Instrument Sans',Helvetica,sans-serif;color:#fff;text-shadow:0 1px 3px rgba(0,0,0,.9);transition:max-height .8s cubic-bezier(.2,.7,.2,1),opacity .6s,margin .8s}"+
".v7c .cr{position:absolute;right:12px;bottom:8px;z-index:2;font:500 9px 'Instrument Sans',sans-serif;letter-spacing:.12em;color:rgba(255,255,255,.38)}"+
".v7c:hover img{transform:scale(1.12);filter:brightness(.72)}"+
".v7c:hover h3{text-shadow:0 0 14px rgba(247,169,196,.9),0 0 40px rgba(247,169,196,.45),0 2px 14px rgba(0,0,0,.7);transform:translateY(-4px)}"+
".v7c:hover .sb{max-height:80px;opacity:1;margin-top:12px}"+
"@media(max-width:820px){#journal.v7{padding:24px 16px 80px}#journal.v7 .v7cols{display:block}#journal.v7 .v7col{gap:22px;transform:none!important}#journal.v7 .v7col+.v7col{margin-top:22px}#journal.v7 .v7col{padding-top:0!important}.v7c h3{font-size:36px}.v7c .sb{max-height:80px;opacity:1;margin-top:10px}}";
document.head.appendChild(css);
var bill=[].slice.call(J.querySelectorAll("article.billet"));var ids=Object.keys(D).filter(function(k){return k!=="835828502407364608"}).sort();
var cards=bill.map(function(b){var a=b.querySelector("a.carte");if(!a)return null;var m=a.href.match(/post\/(\d+)/);if(!m)return null;var im0=a.querySelector("img");var d=D[m[1]]||{i:im0?im0.src:"",w:4,h:5,s:"",by:""},t=a.getAttribute("aria-label")||"";var f=b.querySelector(".folio"),room=f?f.textContent.split("·").pop().trim():"the hall";
 var n=m[1]==="835828502407364608"?"prologue":(D[m[1]]?"N° "+String(ids.indexOf(m[1])+1).padStart(2,"0"):"new");var r=Math.min(1.45,Math.max(.72,d.h/d.w));
 var c=document.createElement("a");c.className="v7c";c.href=a.href;c.setAttribute("aria-label",t);c.style.aspectRatio=(1/r).toFixed(3);
 c.innerHTML='<img src="'+d.i+'" alt="" loading="lazy"><div class="mt"><span>'+n+'</span><b>'+room+'</b></div><div class="ov"><h3>'+t+'</h3><p class="sb">'+d.s+'</p></div>'+(d.by?'<span class="cr">photo · @'+d.by+'</span>':'');
 c.addEventListener("mousemove",function(e){var q=c.getBoundingClientRect(),x=(e.clientX-q.left)/q.width-.5,y=(e.clientY-q.top)/q.height-.5;c.style.transform="perspective(900px) rotateY("+(x*6)+"deg) rotateX("+(-y*6)+"deg)"});
 c.addEventListener("mouseleave",function(){c.style.transform=""});
 return c}).filter(Boolean);
var head=[].slice.call(J.children).filter(function(x){return !x.matches("article.billet")});
J.classList.add("v7");J.innerHTML="";head.forEach(function(h){J.appendChild(h)});
var wrap=document.createElement("div");wrap.className="v7cols";var N=3,cols=[];for(var i=0;i<N;i++){var cl=document.createElement("div");cl.className="v7col";wrap.appendChild(cl);cols.push(cl)}
var hts=[0,90,30];cols.forEach(function(c,i){c.style.paddingTop=hts[i]+"px"});
var hh=hts.slice();if(innerWidth<=820){cards.forEach(function(c){cols[0].appendChild(c)})}else cards.forEach(function(c){var k=0;for(var i=1;i<N;i++)if(hh[i]<hh[k])k=i;cols[k].appendChild(c);hh[k]+=400/parseFloat(c.style.aspectRatio)+30});
J.appendChild(wrap);
var acc=cols.map(function(){return 0});cards.forEach(function(c){var col=cols.indexOf(c.parentNode);c.dataset.r=1});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var c=e.target,col=cols.indexOf(c.parentNode),idx=[].indexOf.call(c.parentNode.children,c);c.style.transitionDelay=(col*.12)+"s";c.classList.add("in");setTimeout(function(){c.style.transitionDelay=""},1600);io.unobserve(c)}})},{threshold:.12});
cards.forEach(function(c){io.observe(c)});setTimeout(function(){cards.forEach(function(c){if(c.getBoundingClientRect().top<innerHeight)c.classList.add("in")})},2500);
var sp=[0,-70,40],tick=false;function par(){tick=false;cards.forEach(function(c){if(!c.classList.contains("in")&&c.getBoundingClientRect().top<innerHeight*.94)c.classList.add("in")});if(innerWidth<=820)return;var r=wrap.getBoundingClientRect(),p=(innerHeight-r.top)/(innerHeight+r.height);p=Math.max(0,Math.min(1,p))-.5;cols.forEach(function(c,i){c.style.transform="translate3d(0,"+(p*sp[i]*2).toFixed(1)+"px,0)"})}
addEventListener("scroll",function(){if(!tick){tick=true;requestAnimationFrame(par)}},{passive:true});par();
})();
