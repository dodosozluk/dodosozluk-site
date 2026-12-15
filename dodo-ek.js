/* Dodo Sözlük: site geneli küçük düzen betiği (v1, 13 Ara 2026). Bütün sayfalarda </body> öncesine: <script src="/dodo-ek.js" defer></script> */
(function(){
  var dar=window.matchMedia('(max-width:620px)');
  /* 1) Tablolar: telefonda kart görünümü için her hücreye sütun başlığını yaz */
  document.querySelectorAll('main table').forEach(function(t){
    if(t.closest('details.cekim'))return;           /* çekim tabloları kısa, olduğu gibi kalır */
    var ilk=t.rows[0];if(!ilk||t.rows.length<2)return;
    var bas=[].map.call(ilk.cells,function(c){return c.textContent.trim()});
    if(ilk.cells.length<3)return;                   /* iki sütunlu tablolar telefonda zaten sığar */
    if(!t.tHead){var th=t.createTHead();th.appendChild(ilk)}
    [].forEach.call(t.tBodies,function(b){[].forEach.call(b.rows,function(r){
      var i=0;[].forEach.call(r.cells,function(c){c.setAttribute('data-l',bas[i]||'');i+=c.colSpan||1})})});
    t.classList.add('yigin');
  });
  /* 2) Dersler sayfası: telefonda üniteler kapalı başlar, başlığa dokununca açılır */
  var uniteler=document.querySelectorAll('.d-unite');
  if(uniteler.length&&dar.matches){
    uniteler.forEach(function(u,i){
      var h=u.querySelector('h2'),ol=u.querySelector('ol');if(!h||!ol)return;
      h.classList.add('ac-kapa');h.setAttribute('role','button');h.setAttribute('tabindex','0');
      var n=ol.children.length,s=document.createElement('small');s.textContent=n+' ders';h.appendChild(s);
      if(i>0)u.classList.add('kapali');h.setAttribute('aria-expanded',i===0);
      function cevir(){var k=u.classList.toggle('kapali');h.setAttribute('aria-expanded',!k)}
      h.addEventListener('click',cevir);h.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();cevir()}});
    });
  }
  /* 3) Telefonda sayfa aşağı kaydırılınca "Ara" düğmesi: yukarı çıkar ve arama kutusuna odaklanır */
  var q=document.getElementById('q');
  if(q){
    var b=document.createElement('button');b.type='button';b.className='ara-dugme';b.hidden=true;b.textContent='Ara';b.setAttribute('aria-label','Sözlükte ara');
    document.body.appendChild(b);
    b.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});setTimeout(function(){q.focus()},300)});
    var bekle=false;
    window.addEventListener('scroll',function(){if(bekle)return;bekle=true;requestAnimationFrame(function(){b.hidden=!(dar.matches&&window.scrollY>500);bekle=false})},{passive:true});
  }
})();
