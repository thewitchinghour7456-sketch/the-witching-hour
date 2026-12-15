(function(){
var R="https://cdn.jsdelivr.net/gh/thewitchinghour7456-sketch/the-witching-hour@21976edacbbca1affb4777e85c18185301a9dc18/images/";
var W="https://upload.wikimedia.org/wikipedia/commons/",T="https://thumb.wikimedia.org/wikipedia/commons/thumb/",M="https://64.media.tumblr.com/";
var C={
"835828502407364608":{n:"prologue",bg:"#2a1520",a:R+"bienvenue/hopkins.webp",ap:"50% 25%",b:R+"bienvenue/mortar.webp",c:"Matthew Hopkins · 1647"},
"835817889976238080":{bg:"#3a2228",a:M+"a4902b64496622dd031c78a131fce0ee/6610c415332b4d8e-ef/s1280x1920/9a6f0e9c626411925a07183cdcb9b31df189d3e9.jpg",ap:"50% 30%",b:T+"7/77/Pamela_Colman_Smith_photographed_by_Gertrude_Kasebier.jpg/500px-Pamela_Colman_Smith_photographed_by_Gertrude_Kasebier.jpg",c:"Pamela Colman Smith · 1909"},
"835830111636946944":{bg:"#3b1d12",a:W+"0/08/Ivan_Bilibin_023.jpg",ap:"50% 35%",b:M+"9f48ef009604628b34db84ffd4e70dad/68abba92e59a0df7-8a/s1280x1920/3a57329ebcb3c8b9624b49a0c8c7d7d8900bdad7.jpg",c:"Ivan Bilibin · 1900"},
"835864164660641792":{bg:"#1d2418",a:T+"6/61/Mandragora_Hortus_1491a.jpg/1280px-Mandragora_Hortus_1491a.jpg",ap:"50% 50%",b:T+"b/b0/Mandrake_LJS_46_16r.jpg/1280px-Mandrake_LJS_46_16r.jpg",c:"Hortus sanitatis · 1491"},
"835871259607826432":{bg:"#121a2c",a:W+"6/6e/Les_Tr%C3%A8s_Riches_Heures_du_duc_de_Berry_d%C3%A9cembre.jpg",ap:"50% 70%",b:W+"2/20/Labors_of_the_months_in_Tres_Riches_Heures_du_Duc_de_Berry1.jpg",c:"Très Riches Heures · c. 1416"},
"835875162255654912":{bg:"#1d1a2e",a:W+"e/e5/Champion_des_dames_Vaudoises.JPG",ap:"50% 50%",b:W+"5/5d/Compendium_Maleficarum_111.jpg",c:"Le Champion des dames · 1451"},
"835876991713640448":{bg:"#1a1a1a",a:M+"4a2026f8edabb753d508d7b9dd78d4d8/9d91b8a006977ff5-89/s2048x3072/6cce52a6f3c98f72f46c2d774e7158b13dd667a9.jpg",ap:"50% 40%",b:W+"5/5d/J._Sprenger_and_H._Institutoris%2C_Malleus_maleficarum._Wellcome_L0000980.jpg",c:"Häxan · 1922"},
"835880640083820544":{bg:"#20262a",a:W+"1/1a/Dorothy_Gale_with_silver_shoes.jpg",ap:"50% 30%",c:"W. W. Denslow · 1900"},
"835927329437073408":{bg:"#2b2112",a:R+"goya/sabbath1798.jpg",ap:"40% 30%",b:R+"goya/aquelarre.jpg",c:"Francisco Goya · 1798"},
"835931265746239488":{bg:"#4a0f14",a:R+"fuseli/nightmare1790.jpg",ap:"40% 40%",b:R+"fuseli/incubus.webp",cut:1,c:"Henry Fuseli · 1790"},
"835984091895742464":{bg:"#151215",a:T+"4/41/Spitzenbild_-_St_Theresia.jpg/1280px-Spitzenbild_-_St_Theresia.jpg",ap:"50% 35%",b:W+"2/2d/Le_Faou%C3%ABt_%2856%29_Chapelle_Saint-Fiacre_Vitrail_de_Saint-Fiacre_06.JPG",c:"Lace holy card · 19th c."},
"836012957347577856":{bg:"#3a2414",a:W+"d/d1/Hansel-and-gretel-rackham.jpg",ap:"50% 45%",b:T+"1/16/Offterdinger_Hansel_und_Gretel_%281%29.jpg/960px-Offterdinger_Hansel_und_Gretel_%281%29.jpg",c:"Arthur Rackham · 1909"},
"836014938824867840":{bg:"#22122a",a:T+"3/38/Ronde_du_Sabbat%2C_411.1.jpg/1920px-Ronde_du_Sabbat%2C_411.1.jpg",ap:"50% 35%",b:T+"e/e4/Harriet_Smithson_as_Ophelia.jpg/1280px-Harriet_Smithson_as_Ophelia.jpg",c:"Louis Boulanger · 1828"},
"836064534494117888":{bg:"#3a1414",a:W+"thumb/f/f9/Th%C3%A9%C3%A2tre_Robert-Houdin._Physique-Magie._affiche%2C_non_identifi%C3%A9.jpg/960px-Th%C3%A9%C3%A2tre_Robert-Houdin._Physique-Magie._affiche%2C_non_identifi%C3%A9.jpg",ap:"50% 30%",b:W+"thumb/a/a2/M%C3%A9li%C3%A8s_portrait_%28cropped%29.png/960px-M%C3%A9li%C3%A8s_portrait_%28cropped%29.png",c:"Georges Méliès · 1903"}
};
var ids=Object.keys(C).filter(function(k){return k!=="835828502407364608"}).sort();
var SIZES=[7,5,5,7,4,4,4,6,6,4,4,4,7,5];
var css=document.createElement("style");css.id="c3css";css.textContent=
"#journal.j3{display:grid!important;grid-template-columns:repeat(12,1fr)!important;gap:56px 26px!important;max-width:1240px;margin:0 auto;padding:30px 34px 80px}"+
"#journal.j3 article.billet{display:block!important;padding:0!important;border:0!important;background:none!important;min-width:0}"+
"#journal.j3 article.billet>h2,#journal.j3 article.billet>.folio,#journal.j3 article.billet>.meta{display:none!important}"+
".c3{position:relative;display:block;height:540px;text-decoration:none;perspective:1100px}"+
".c3 .in{position:absolute;inset:0;transform-style:preserve-3d;transition:transform .7s cubic-bezier(.2,.7,.2,1)}"+
".c3 .fd{position:absolute;inset:0 0 70px 0;overflow:hidden;background:var(--bg)}"+
".c3 .fd img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:var(--ap);transition:opacity .9s,transform 1.4s cubic-bezier(.2,.7,.2,1)}"+
".c3 .fd .mono{mix-blend-mode:luminosity;opacity:.78}"+
".c3 .fd .col{opacity:0}"+
".c3 .fd::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,transparent 45%,var(--bg) 100%);opacity:.9}"+
".c3 .dt{position:absolute;right:-16px;top:58px;width:36%;aspect-ratio:3/4;overflow:hidden;transform:translateZ(60px) rotate(2.5deg);box-shadow:0 22px 50px rgba(0,0,0,.55);transition:transform .8s cubic-bezier(.2,.7,.2,1)}"+
".c3 .dt img{width:100%;height:100%;object-fit:cover;filter:grayscale(.25) contrast(1.05)}"+
".c3 .dt.cut{box-shadow:none;width:46%;aspect-ratio:auto;height:62%;right:-30px;top:40px;overflow:visible}.c3 .dt.cut img{object-fit:contain;filter:drop-shadow(0 18px 30px rgba(0,0,0,.6))}"+
".c3 .tt{position:absolute;left:-6px;right:12px;bottom:34px;transform:translateZ(90px);font:400 clamp(42px,4.6vw,66px)/.86 'Princess Sofia',cursive;color:#F2A0B8;text-shadow:0 2px 24px rgba(0,0,0,.65);letter-spacing:-.01em}"+
".c3 .nm{position:absolute;left:18px;top:16px;transform:translateZ(40px);font:500 10.5px 'Instrument Sans',sans-serif;letter-spacing:.28em;text-transform:uppercase;color:#EDE3CF}"+
".c3 .nm b{font:400 34px/1 'EB Garamond',serif;letter-spacing:0;display:block;margin-bottom:6px}"+
".c3 .pd{position:absolute;left:0;right:0;bottom:0;height:56px;display:flex;justify-content:space-between;align-items:flex-end;font:500 10.5px 'Instrument Sans',sans-serif;letter-spacing:.24em;text-transform:uppercase;color:#B9ADA4;border-top:1px solid rgba(237,227,207,.16);padding-top:12px}"+
".c3 .pd .rm{color:#F2A0B8}"+
".c3:hover .fd .col{opacity:1}.c3:hover .fd img{transform:scale(1.05)}.c3:hover .dt{transform:translateZ(110px) rotate(-1.5deg) translateY(-8px)}"+
"@media(max-width:900px){#journal.j3{grid-template-columns:1fr!important;padding:20px 18px 60px;gap:46px!important}#journal.j3 article.billet{grid-column:auto!important}.c3{height:480px}.c3 .tt{font-size:52px}}";
document.head.appendChild(css);
var J=document.getElementById("journal");if(!J)return;J.classList.add("j3");
[].slice.call(J.children).forEach(function(x){if(!x.matches("article.billet"))x.style.gridColumn="1/-1"});var bs=[].slice.call(J.querySelectorAll("article.billet"));
bs.forEach(function(b,k){var a=b.querySelector("a.carte,a.c3");if(!a)return;var m=a.href.match(/post\/(\d+)/);if(!m||!C[m[1]])return;var d=C[m[1]];
 var f=b.querySelector(".folio"),room=f?f.textContent.split("·").pop().trim():"";var t=a.getAttribute("aria-label")||"";
 var n=d.n||("N° "+String(ids.indexOf(m[1])+1).padStart(2,"0"));
 b.style.gridColumn="span "+SIZES[k%SIZES.length];
 a.className="c3";a.style.cssText="--bg:"+d.bg+";--ap:"+d.ap;
 a.innerHTML='<div class="in"><div class="fd"><img class="mono" src="'+d.a+'" alt=""><img class="col" src="'+d.a+'" alt=""></div>'+
  (d.b?'<div class="dt'+(d.cut?' cut':'')+'"><img src="'+d.b+'" alt=""></div>':'')+
  '<div class="nm"><b>'+n.replace("N° ","")+'</b>'+(d.n?"":"no.")+'</div><div class="tt">'+t+'</div>'+
  '<div class="pd"><span class="rm">'+room+'</span><span>'+d.c+'</span></div></div>';
 a.addEventListener("mousemove",function(e){var r=a.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;a.firstChild.style.transform="rotateY("+(x*7)+"deg) rotateX("+(-y*7)+"deg)"});
 a.addEventListener("mouseleave",function(){a.firstChild.style.transform=""});
});
})();
