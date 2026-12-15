(function(){
var K=window.KART||[],GUN=Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
var ARALIK=[0,1,3,7,16,35,90,180],ANAHTAR="yds-kart-v1";
var D={kart:{},yeniGun:0,yeniSay:0,hedef:15,yon:"ru"};
try{var x=JSON.parse(localStorage.getItem(ANAHTAR)||"null");if(x)for(var k in x)D[k]=x[k]}catch(e){}
function kaydet(){try{localStorage.setItem(ANAHTAR,JSON.stringify(D))}catch(e){}}
if(D.yeniGun!==GUN){D.yeniGun=GUN;D.yeniSay=0}
/* DODO-BENIM */
var BENIM=[];try{BENIM=JSON.parse(localStorage.getItem("dodo-kartlarim-v1")||"[]")||[]}catch(e){}
function nrm(s){return String(s||"").replace(/\u0301/g,"").toLowerCase().replace(/ё/g,"е")}
var IX={};K.forEach(function(c,i){IX[c.s]=i});
var NX={};K.forEach(function(c,i){var n=nrm(c.w);if(!(n in NX))NX[n]=i});
var BENSAY=0;BENIM.forEach(function(b){if(!b||!b.l)return;var i=(b.u&&(b.u in IX))?IX[b.u]:NX[nrm(b.l)];
  if(i!=null){if(K[i].benim)return;K[i].benim=1}else{var s=b.u||("benim-"+nrm(b.l));if(s in IX)return;IX[s]=K.length;K.push({s:s,w:b.l,t:b.m||"",p:b.t||"",benim:1,bag:!!b.u})}BENSAY++});
function $(s){return document.querySelector(s)}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c]})}
function karis(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
/* ---------- sekmeler ---------- */
document.querySelectorAll(".sekme button").forEach(function(b){b.addEventListener("click",function(){
  document.querySelectorAll(".sekme button").forEach(function(x){x.setAttribute("aria-selected",x===b)});
  document.querySelectorAll(".panel").forEach(function(p){p.hidden=p.id!==b.dataset.p});
  if(b.dataset.p==="p-test")testBasla();if(b.dataset.p==="p-hal")halBasla();if(b.dataset.p==="p-kart")kartGoster();})});
/* ---------- aralıklı tekrar ---------- */
var oturum=[],tekrar=[];
function sira(){
  var vadesi=[],yeni=[];
  var benimYeni=[];K.forEach(function(c){if(D.yalnizBenim&&!c.benim)return;var d=D.kart[c.s];if(d){if(d.d<=GUN)vadesi.push(c)}else if(c.benim)benimYeni.push(c);else yeni.push(c)});
  vadesi.sort(function(a,b){return D.kart[a.s].d-D.kart[b.s].d});
  var kalan=Math.max(0,D.hedef-D.yeniSay);
  return {vadesi:vadesi,yeni:benimYeni.concat(yeni.slice(0,kalan)),toplamYeni:yeni.length+benimYeni.length};
}
function ozet(){
  var s=sira(),ogren=0;for(var k in D.kart)if(D.kart[k].b>=4)ogren++;
  $("#kart-ozet").innerHTML='<span><b>'+s.vadesi.length+'</b> tekrar</span><span><b>'+s.yeni.length+'</b> yeni</span><span><b>'+Object.keys(D.kart).length+'</b> çalışılan</span><span><b>'+ogren+'</b> yerleşen</span>'+(BENSAY?'<span><b>'+BENSAY+'</b> sizin eklediğiniz</span>':'');
  return s;
}
function siradaki(){
  if(tekrar.length&&(tekrar[0].n<=0||!oturum.length)){return tekrar.shift().c}
  tekrar.forEach(function(t){t.n--});
  if(!oturum.length){var s=sira();oturum=s.vadesi.concat(s.yeni)}
  return oturum.shift();
}
var simdiki=null;
function kartGoster(){
  ozet();simdiki=siradaki();var A=$("#kart");
  if(!simdiki){A.innerHTML=(D.yalnizBenim&&!BENSAY)?'<div class="bitti"><b>Henüz kendi kartınız yok.</b><p>Ders sayfalarında Rusça bir kelimeye dokunup «Kartlarıma ekle» deyin; kelime burada çıkar.</p></div>':'<div class="bitti"><b>Bugünlük bu kadar.</b><p>Yarın tekrar zamanı gelen kartlar burada olacak. İsterseniz günlük yeni kelime sayısını artırın ya da kısa teste geçin.</p></div>';return}
  var c=simdiki,ru=D.yon==="ru";
  A.innerHTML='<div class="on" lang="'+(ru?"ru":"tr")+'">'+(ru?'<span class="kw">'+esc(c.w)+'</span>':'<span class="kt">'+esc(c.t)+'</span>')+'<span class="tag t-lvl">'+esc(c.p)+'</span>'+(D.kart[c.s]?"":'<span class="tag t-yds">yeni</span>')+(c.benim?'<span class="tag">sizin eklediğiniz</span>':'')+'</div>'
   +'<p class="ipucu">Önce aklınızdan söyleyin, sonra çevirin.</p>'
   +'<button class="ana" id="cevir">Cevabı göster</button><div id="arka" hidden></div>';
  $("#cevir").addEventListener("click",arka);
}
function halTablo(q){if(!q||!q.length)return"";return'<table class="sorular"><tbody>'+q.map(function(h){return'<tr><td lang="ru" class="yapi">'+esc(h[0])+'</td><td lang="ru" class="sru">'+esc(h[1])+'</td><td class="str">'+esc(h[2])+(h[3]?' <span class="tag t-uyari">Türkçede farklı</span>':'')+'</td></tr>'}).join("")+'</tbody></table>'}
function arka(){
  var c=simdiki,B=$("#arka");$("#cevir").hidden=true;$(".ipucu").hidden=true;
  B.innerHTML=(D.yon==="ru"?'<p class="mean">'+esc(c.t)+'</p>':'<p class="kw" lang="ru">'+esc(c.w)+'</p>')
   +(c.a?'<p class="pair" lang="ru">'+esc(c.a)+'</p>':'')
   +halTablo(c.q)
   +(c.r?'<div class="ex"><span class="r" lang="ru">'+esc(c.r)+'</span><span class="t">'+esc(c.rt)+'</span></div>':'')
   +(c.bag===false?'':'<a class="more" href="k/'+encodeURIComponent(c.s)+'.html">Maddenin tamamı →</a>')
   +'<div class="not"><button data-n="0" class="n0">Bilmedim</button><button data-n="1" class="n1">Zorlandım</button><button data-n="2" class="n2">Bildim</button></div>';
  B.hidden=false;
  B.querySelectorAll(".not button").forEach(function(b){b.addEventListener("click",function(){notVer(+b.dataset.n)})});
}
function notVer(n){
  var c=simdiki,d=D.kart[c.s];
  if(!d){d=D.kart[c.s]={b:0,d:GUN};if(!c.benim)D.yeniSay++}
  if(n===0){d.b=1;d.d=GUN;tekrar.push({c:c,n:3})}
  else if(n===1){d.b=Math.max(1,d.b);d.d=GUN+1}
  else{d.b=Math.min(d.b+1,ARALIK.length-1);d.d=GUN+ARALIK[d.b]}
  kaydet();kartGoster();
}
var h=$("#hedef");if(h){h.value=D.hedef;h.addEventListener("change",function(){D.hedef=Math.max(1,Math.min(100,+h.value||15));kaydet();oturum=[];kartGoster()})}
var y=$("#yon");if(y){y.value=D.yon;y.addEventListener("change",function(){D.yon=y.value;kaydet();kartGoster()})}
var yb=$("#yalniz-benim");if(yb){yb.checked=!!D.yalnizBenim;yb.addEventListener("change",function(){D.yalnizBenim=yb.checked;kaydet();oturum=[];tekrar=[];kartGoster()})}
/* ---------- kısa test ---------- */
var T=null;
function testBasla(){
  var havuz=K.slice(0,Math.min(K.length,600)),secim=karis(havuz.slice()).slice(0,10);
  T={i:0,dogru:0,yanlis:[],s:secim.map(function(c){
    var ayni=karis(havuz.filter(function(x){return x.p===c.p&&x.s!==c.s&&x.t!==c.t})).slice(0,3);
    if(ayni.length<3)ayni=ayni.concat(karis(havuz.filter(function(x){return x.s!==c.s})).slice(0,3-ayni.length));
    return{c:c,ru:Math.random()<.5,o:karis([c].concat(ayni))}})};
  soru();
}
function soru(){
  var A=$("#test");
  if(T.i>=T.s.length){
    A.innerHTML='<div class="bitti"><b>'+T.dogru+' / '+T.s.length+' doğru</b>'+(T.yanlis.length?'<p>Yanlış yaptıklarınız tekrar kartlarına eklendi:</p><p class="yanlis">'+T.yanlis.map(function(c){return'<a href="k/'+encodeURIComponent(c.s)+'.html" lang="ru">'+esc(c.w)+'</a>'}).join(" · ")+'</p>':'<p>Hepsi doğru.</p>')+'<button class="ana" id="yeniden">Yeni test</button></div>';
    $("#yeniden").addEventListener("click",testBasla);return}
  var q=T.s[T.i];
  A.innerHTML='<p class="eyebrow">Soru '+(T.i+1)+' / '+T.s.length+'</p><p class="soru-b" lang="'+(q.ru?"ru":"tr")+'">'+esc(q.ru?q.c.w:q.c.t)+'</p><div class="opts">'+q.o.map(function(o,i){return'<button data-i="'+i+'" lang="'+(q.ru?"tr":"ru")+'">'+esc(q.ru?o.t:o.w)+'</button>'}).join("")+'</div><div class="fb" aria-live="polite"></div>';
  A.querySelectorAll(".opts button").forEach(function(b){b.addEventListener("click",function(){
    var sec=q.o[+b.dataset.i],ok=sec===q.c;
    A.querySelectorAll(".opts button").forEach(function(x){x.disabled=true;if(q.o[+x.dataset.i]===q.c)x.classList.add("ok")});
    if(!ok){b.classList.add("no");T.yanlis.push(q.c);var d=D.kart[q.c.s]||(D.kart[q.c.s]={b:0,d:GUN});d.b=1;d.d=GUN;kaydet()}else T.dogru++;
    A.querySelector(".fb").innerHTML=(ok?"Doğru.":"Doğrusu: <b lang=\"ru\">"+esc(q.c.w)+"</b> = "+esc(q.c.t))+' <button class="ghost" id="ileri">Devam →</button>';
    $("#ileri").addEventListener("click",function(){T.i++;soru()});$("#ileri").focus();
  })});
}
/* ---------- hal sorusu testi ---------- */
var H=null;
function halBasla(){
  var hepsi=[];K.forEach(function(c){(c.q||[]).forEach(function(q){if(q[2])hepsi.push({c:c,q:q})})});
  if(!hepsi.length){$("#hal").innerHTML='<p class="empty">Henüz hal sorusu yok.</p>';return}
  var farkli=karis(hepsi.filter(function(x){return x.q[3]})),diger=karis(hepsi.filter(function(x){return!x.q[3]}));
  var sec=farkli.slice(0,7).concat(diger.slice(0,3));karis(sec);
  var yon=D.halYon||"tr2ru";
  if(yon==="tr2ru"){
    var ruler=[];hepsi.forEach(function(x){var t=x.q[0]+" ("+x.q[1]+")";if(ruler.indexOf(t)<0)ruler.push(t)});
    var hal=function(t){var m=t.match(/[ИРДВТП]\.п\./);return(t.split(" ")[0]||"")+(m?m[0]:"")};
    H={i:0,dogru:0,yon:yon,s:sec.map(function(x){var dogru=x.q[0]+" ("+x.q[1]+")";var yan=[];
      karis(ruler.slice()).forEach(function(t){if(yan.length<3&&hal(t)!==hal(dogru)&&!yan.some(function(u){return hal(u)===hal(t)}))yan.push(t)});return{x:x,d:dogru,o:karis([dogru].concat(yan))}})};
  }else{
  var trler=[];hepsi.forEach(function(x){var t=x.q[2].split("(")[0].trim();if(trler.indexOf(t)<0)trler.push(t)});
  H={i:0,dogru:0,yon:yon,s:sec.map(function(x){var dogru=x.q[2].split("(")[0].trim();
    var bas=function(t){return t.split(/[\s?\/]/)[0]};var yan=[];karis(trler.slice()).forEach(function(t){if(yan.length<3&&bas(t)!==bas(dogru)&&!yan.some(function(u){return bas(u)===bas(t)}))yan.push(t)});return{x:x,d:dogru,o:karis([dogru].concat(yan))}})};
  }
  document.querySelectorAll("[data-hal-yon]").forEach(function(b){b.classList.toggle("aktif",b.dataset.halYon===yon)});
  halSoru();
}
function halSoru(){
  var A=$("#hal");
  if(H.i>=H.s.length){A.innerHTML='<div class="bitti"><b>'+H.dogru+' / '+H.s.length+' doğru</b><p>Bu testte Türkçede farklı soru alan fiiller öne çıkar: Rusça hâli Türkçeye birebir çevirmek en sık yapılan hatadır.</p><button class="ana" id="hyeniden">Yeni test</button></div>';$("#hyeniden").addEventListener("click",halBasla);return}
  var s=H.s[H.i],c=s.x.c,q=s.x.q;
  A.innerHTML=H.yon==="tr2ru"
    ?'<p class="eyebrow">Soru '+(H.i+1)+' / '+H.s.length+'</p><p class="soru-b"><span lang="ru">'+esc(c.w)+'</span> ('+esc(c.t)+')</p><p class="lead">Türkçede <b>'+esc(q[2])+'</b> diye sorarız. Rusçada hangi yapı gelir?</p><div class="opts">'+s.o.map(function(o,i){return'<button data-i="'+i+'" lang="ru">'+esc(o)+'</button>'}).join("")+'</div><div class="fb" aria-live="polite"></div>'
    :'<p class="eyebrow">Soru '+(H.i+1)+' / '+H.s.length+'</p><p class="soru-b"><span lang="ru">'+esc(c.w)+' — '+esc(q[1])+'</span></p><p class="lead">'+esc(c.t)+'. Türkçede hangi soruyu sorarız?</p><div class="opts">'+s.o.map(function(o,i){return'<button data-i="'+i+'">'+esc(o)+'</button>'}).join("")+'</div><div class="fb" aria-live="polite"></div>';
  A.querySelectorAll(".opts button").forEach(function(b){b.addEventListener("click",function(){
    var ok=s.o[+b.dataset.i]===s.d;
    A.querySelectorAll(".opts button").forEach(function(x){x.disabled=true;if(s.o[+x.dataset.i]===s.d)x.classList.add("ok")});
    if(!ok)b.classList.add("no");else H.dogru++;
    A.querySelector(".fb").innerHTML=(ok?"Doğru. ":"Doğrusu: <b>"+esc(H.yon==="tr2ru"?s.d:q[2])+"</b>. ")+(q[3]?'<span class="tag t-uyari">Türkçede farklı</span> Rusçada <span lang="ru">'+esc(q[0])+'</span>, Türkçede başka bir hâl.':'')+' <button class="ghost" id="hileri">Devam →</button>';
    $("#hileri").addEventListener("click",function(){H.i++;halSoru()});$("#hileri").focus();
  })});
}
document.querySelectorAll("[data-hal-yon]").forEach(function(b){b.addEventListener("click",function(){D.halYon=b.dataset.halYon;kaydet();halBasla()})});
kartGoster();
})();
