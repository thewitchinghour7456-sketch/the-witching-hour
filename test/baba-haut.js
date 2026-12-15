(function () {
  var F1 = window.__F1, F3 = window.__F3;
  var H026 = 'https://upload.wikimedia.org/wikipedia/commons/9/91/Ivan_Bilibin_026.jpg';
  var b = document.querySelector('article.billet'), c = b.querySelector('.corps'), P = [].slice.call(c.children);
  function el(t, cl, h) { var e = document.createElement(t); if (cl) e.className = cl; if (h) e.innerHTML = h; return e; }

  /* titre courant, comme en tête de page d'un livre */
  var tc = el('div', 'tete-courante', '<span>the witching hour</span><span class="tc-mil">II · the tales</span><span>folio 2</span>');
  b.insertBefore(tc, b.firstChild);

  /* sous-titre et filet sous le titre */
  var t = b.querySelector('.titre-une h2');
  t.insertAdjacentHTML('afterend', '<p class="sous-titre">on bony leg, the mortar, and the hut that turns</p><div class="filet-losange"><i></i><b></b><i></i></div>');

  /* tampon rond de la pièce */
  var tit = b.querySelector('.titre-une');
  tit.style.position = 'relative';
  tit.insertAdjacentHTML('beforeend', '<svg class="tampon" viewBox="0 0 200 200"><defs><path id="cerc" d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0"/></defs><circle cx="100" cy="100" r="92" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="100" cy="100" r="84" fill="none" stroke="currentColor" stroke-width="1"/><circle cx="100" cy="100" r="52" fill="none" stroke="currentColor" stroke-width="1"/><text font-family="Instrument Serif" font-size="17" letter-spacing="5" fill="currentColor"><textPath href="#cerc">THE TALES · THE WITCHING HOUR ·</textPath></text><text x="100" y="118" text-anchor="middle" font-family="UnifrakturMaguntia" font-size="52" fill="currentColor">II</text></svg>');

  /* légendes façon planches */
  function leg(img, n, txt) { var f = el('div', 'planche', '<b>pl. ' + n + '</b><span>' + txt + '</span>'); img.parentNode.appendChild(f); }
  leg(b.querySelector('.une img'), 'I', 'Baba Yaga, Ivan Bilibin, 1900');
  leg(P[6].querySelector('img'), 'II', 'Baba Yaga rides a pig to fight a crocodile, Russian lubok print, 18th century');
  var tri = P[9].querySelectorAll('img'), tn = ['III', 'IV', 'V'], tt = ['the white rider', 'the red rider', 'the black rider'];
  tri.forEach(function (im, i) { leg(im, tn[i], tt[i] + ', Bilibin, 1899'); });
  leg(P[12].querySelector('img'), 'VI', 'Vasilisa at the hut, Bilibin, 1899');

  /* fiche */
  var fiche = el('div', 'fiche-livre', '<div class="fl-titre">the file</div>' + [
    ['name', 'Baba Yaga'], ['also called', 'bony leg'], ['lives in', 'a hut on chicken legs'],
    ['travels by', 'mortar and pestle'], ['first written about', '1755, Lomonosov'], ['where you’ve seen her', 'John Wick, Mussorgsky']
  ].map(function (r) { return '<div class="fl-ligne"><span>' + r[0] + '</span><i></i><b>' + r[1] + '</b></div>'; }).join(''));
  P[5].parentNode.insertBefore(fiche, P[6]);

  /* intertitres */
  function inter(before, n, txt) { var h = el('div', 'inter', '<span class="n">' + n + '</span><span class="tx">' + txt + '</span>'); c.insertBefore(h, before); }
  var bande = function (before) { c.insertBefore(el('div', 'bande-lotus'), before); };
  bande(P[8]); inter(P[8], 'I', 'Vasilisa and the three riders');
  bande(P[13]); inter(P[13], 'II', 'Bilibin’s forest');
  P[14].textContent = ''; P[14].className = 'vide';
  inter(P[15], 'III', 'where else she turns up');

  /* manchettes */
  var notes = [[5, '1755', 'Lomonosov’s grammar'], [8, '1850s', 'Afanasyev collects the tale'], [13, '1899', 'Bilibin’s Vasilisa'], [16, '1874', 'Pictures at an Exhibition']];
  notes.forEach(function (n) { var p = P[n[0]]; p.classList.add('a-note'); p.insertAdjacentHTML('afterbegin', '<span class="manchette"><b>' + n[1] + '</b>' + n[2] + '</span>'); });

  /* justification façon livre */
  c.classList.add('justifie');

  /* côté des manchettes : à l'opposé des images flottantes */
  setTimeout(function () {
    var fl = [].slice.call(c.querySelectorAll('.npf_row.g, .npf_row.d'));
    c.querySelectorAll('.a-note').forEach(function (p) {
      var r = p.getBoundingClientRect(), cote = 'g';
      fl.forEach(function (f) { var q = f.getBoundingClientRect(); if (q.bottom > r.top && q.top < r.bottom && f.classList.contains('g')) cote = 'd'; });
      p.querySelector('.manchette').classList.add(cote);
    });
  }, 400);
})();
