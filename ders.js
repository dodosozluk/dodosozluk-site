(function(){
var D=window.DERS;if(!D)return;var dogru=0,biten=0;
function kur(yer,q,sayac,col){
  var box=document.createElement("div");box.className="d-q";
  box.innerHTML='<div class="t" lang="ru">'+q.t+'</div><div class="h">'+q.h+'</div>';
  var opts=document.createElement("div");opts.className="opts"+(col?" col":"");
  var fb=document.createElement("div");fb.className="fb";fb.setAttribute("aria-live","polite");
  q.o.forEach(function(txt,i){
    var b=document.createElement("button");b.type="button";b.lang="ru";b.textContent=(col?"ABCD"[i]+") ":"")+txt;
    b.onclick=function(){
      opts.querySelectorAll("button").forEach(function(x){x.disabled=true});
      opts.children[q.a].classList.add("ok");
      if(i===q.a){fb.textContent="Doğru. "+q.w;if(sayac)dogru++;}
      else{b.classList.add("no");fb.textContent="Bir daha bak: "+q.w;}
      if(sayac){biten++;if(biten===D.dene.length)document.getElementById("d-skor").textContent=D.dene.length+" sorudan "+dogru+" doğru.";}
    };opts.appendChild(b);});
  box.appendChild(opts);box.appendChild(fb);yer.appendChild(box);}
function uzun(q){return q.o.some(function(x){return x.length>16})}
kur(document.getElementById("d-tahmin"),D.tahmin,false,uzun(D.tahmin));
var y=document.getElementById("d-dene");D.dene.forEach(function(q){kur(y,q,true,uzun(q))});
kur(document.getElementById("d-yds"),D.yds,false,true);
})();
/* ders tamamlama takibi (bu cihazda) */
(function(){
var KEY="tuya-tamamlanan-dersler-v1";
function oku(){try{return JSON.parse(localStorage.getItem(KEY)||"[]")}catch(e){return[]}}
function yaz(l){try{localStorage.setItem(KEY,JSON.stringify(l))}catch(e){}}
var btn=document.getElementById("btn-ders-tamamla");
if(btn){var slug=btn.getAttribute("data-slug");
  var guncelle=function(){var bitti=oku().indexOf(slug)!==-1;btn.setAttribute("aria-pressed",bitti?"true":"false");btn.classList.toggle("tamamlandi",bitti);btn.textContent=bitti?"✓ Tamamlandı":"○ Dersi tamamladım"};
  btn.addEventListener("click",function(){var l=oku(),i=l.indexOf(slug);if(i===-1)l.push(slug);else l.splice(i,1);yaz(l);guncelle()});guncelle()}
var kartlar=document.querySelectorAll("[data-ders-slug]");
if(kartlar.length){var l=oku(),biten=0;
  kartlar.forEach(function(el){if(l.indexOf(el.getAttribute("data-ders-slug"))!==-1){biten++;el.classList.add("ders-bitti");var r=document.createElement("span");r.className="tamam-rozet";r.title="Tamamlandı";r.textContent="✓";el.appendChild(r)}});
  var bar=document.getElementById("ders-ilerleme-ozet");
  if(bar){var y=Math.round(biten/kartlar.length*100);bar.innerHTML='<div class="ilerleme-ust">İlerleme: <b>'+biten+' / '+kartlar.length+'</b> ders (%'+y+')</div><div class="ilerleme-ray"><div class="ilerleme-dolgu" style="width:'+y+'%"></div></div>'}}
})();