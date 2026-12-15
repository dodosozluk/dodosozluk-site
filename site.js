(function(){
  var q=document.getElementById("q"),out=document.getElementById("sonuc"),kok=q?q.dataset.kok||"":"",D=null,P=null,bekle=[],B={},Bbekle={},zam=0;
  function norm(s){return String(s||"").toLowerCase().normalize("NFD").replace(/[́̀]/g,"").normalize("NFC").replace(/ё/g,"е")}
  function trk(s){return norm(String(s||"").replace(/İ/g,"i").replace(/I/g,"ı")).replace(/[ıî]/g,"i").replace(/ç/g,"c").replace(/ğ/g,"g").replace(/ö/g,"o").replace(/ş/g,"s").replace(/[üû]/g,"u").replace(/â/g,"a")}
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c]})}
  /* ARAMA_BOLME_V1 */var PAR={},PP={},PARbek={};
  window.ARAP=function(k,v){PAR[k]=v;(PARbek[k]||[]).forEach(function(f){f()});delete PARbek[k]};
  function parcaKod(w,ru){var A=ru?"абвгдежзийклмнопрстуфхцчшщъыьэюя-":"abcdefghijklmnopqrstuvwxyz",k="";for(var i=0;i<2;i++){var c=w.charAt(i),j=c?A.indexOf(c):-1;k+=j<0?"99":(j<10?"0"+j:""+j)}return(ru?"r-":"t-")+k}
  function yukle(cb,anahtar){if(!anahtar)return cb();
    function kur(){D=PAR[anahtar]||[];if(!PP[anahtar])PP[anahtar]={};P=PP[anahtar].P||null;cb();PP[anahtar].P=P}
    if(anahtar in PAR)return kur();if(PARbek[anahtar]){PARbek[anahtar].push(kur);return}PARbek[anahtar]=[kur];
    var s=document.createElement("script");s.src=kok+"ara-p/"+anahtar+".js";
    s.onerror=function(){PAR[anahtar]=[];(PARbek[anahtar]||[]).forEach(function(f){f()});delete PARbek[anahtar]};document.head.appendChild(s)}
  /* Türkçe anlamları bir kez parçalara ayır: "1) bakmak, izlemek; 2) …" → ["bakmak","izlemek",…] */
  function parcalar(){if(P)return P;P=new Array(D.length);for(var i=0;i<D.length;i++){
    P[i]=trk(D[i][2]).replace(/\([^)]*\)/g," § ").split(/[;,]|\d+[.)]/).map(function(x){x=x.replace(/\s+/g," ").trim();
      return[x.replace(/§/g,"").replace(/\s+/g," ").trim(),x.indexOf("§")===0]}).filter(function(x){return x[0]})}return P}
  var ABC="абвгдежзийклмнопрстуфхцчшщъыьэюя";
  function kod(n,uz){n=(n+"____").slice(0,uz);var k="";for(var i=0;i<uz;i++){var j=ABC.indexOf(n[i]);k+=j>=0?(j<10?"0"+j:""+j):(n[i]==="_"?"98":"99")}return k}
  window.ARAB=function(k,v){B[k]=v;(Bbekle[k]||[]).forEach(function(f){f()});delete Bbekle[k]};
  function dosyaAl(k,cb){if(k in B)return cb(B[k]);if(Bbekle[k]){Bbekle[k].push(function(){cb(B[k])});return}
    Bbekle[k]=[function(){cb(B[k])}];var s=document.createElement("script");s.src=kok+"ara-b/"+k+".js";
    s.onerror=function(){B[k]=null;(Bbekle[k]||[]).forEach(function(f){f()});delete Bbekle[k]};document.head.appendChild(s)}
  function vurgu(b,v){if(typeof v==="string")return v;if(v<0)return b;return b.slice(0,v)+"\u0301"+b.slice(v)}
  /* çekimli biçim dizini: ilk 3 harfin dosyası; dosya "1" derse bir harf daha ekleyip alt dosyaya bakılır */
  function bicimBul(n,cb,uz){uz=uz||3;if(n.length<2||!/^[а-я-]+$/.test(n))return cb(null);
    dosyaAl(kod(n,uz),function(v){if(v===1&&uz<5)return bicimBul(n,cb,uz+1);
      if(!v||!v[1][n])return cb(null);cb(v[1][n].map(function(x){return[x[0],v[0][x[1]],vurgu(n,x[2])]}))})}
  /* Rusça puan: tam eşleşme > diğer adla tam eşleşme > başlangıç eşleşmesi (kısa olan önce) > içinde geçen */
  function puanRu(r,n){var w=r[1],o=r[3]?r[3].split(" "):[],p=0;
    if(w===n)p=1000;else if(o.indexOf(n)>=0)p=900;
    else if(w.indexOf(n)===0)p=700-Math.min(60,(w.length-n.length)*3);
    else if(o.some(function(x){return x.indexOf(n)===0}))p=600;
    else if(w.indexOf(n)>0)p=300;else return 0;return p+(r[4]||0)}
  /* Türkçe puan: anlamın tamamı aranan söz (ilk anlam en önde) > söz başta ya da sonda (dikkatle bakmak) > sözcük olarak geçer > parça olarak geçer */
  function puanTr(i,n){var a=P[i],p=0;if(!a.length)return 0;
    for(var j=0;j<a.length;j++){var x=a[j][0],s=0;
      if(x===n)s=j===0?1000:950-Math.min(j,5)*10;
      else if(x.indexOf(n+" ")===0||x.slice(-n.length-1)===" "+n)s=700-Math.min(j,5)*5;
      else if((" "+x+" ").indexOf(" "+n+" ")>=0)s=550;
      else if((" "+x).indexOf(" "+n)>=0)s=400;
      else if(x.indexOf(n)>=0)s=250;
      if(s&&a[j][1])s-=40; /* "(bıçakla) kesmek" gibi daraltılmış anlam, genel anlamın arkasında kalsın */
      if(s>p)p=s}
    return p?p+(D[i][4]||0):0}
  function satir(r,ek){return'<a href="'+kok+'k/'+encodeURIComponent(r[0])+'.html"><b lang="ru">'+esc(r[1])+'</b><small>'+(ek?esc(ek)+" · ":"")+esc(r[2])+'</small></a>'}
  function ara(){var ham=q.value.trim(),n=norm(ham);if(!n){out.hidden=true;return}var benim=++zam;
    var ru0=/[а-я]/.test(n),t0=ru0?n:trk(ham);
    yukle(function(){if(benim!==zam)return;var ru=ru0,t=t0,L=[];
      if(!ru)parcalar();
      for(var i=0;i<D.length;i++){var p=ru?puanRu(D[i],t):puanTr(i,t);if(p)L.push([p,i])}
      L.sort(function(a,b){return b[0]-a[0]||a[1]-b[1]});
      var tam=ru&&L.length&&L[0][0]>=900,ilk=L.slice(0,30).map(function(x){return D[x[1]]});
      function ciz(oneri){
        var h=ilk.map(function(r){return satir(r)});
        if(oneri&&oneri.length){var gor={},o=oneri.filter(function(x){if(gor[x[0]])return false;gor[x[0]]=1;return true}).slice(0,4);
          var kutu='<div class="oneri"><p>'+(tam?"Ayrıca çekimli biçim:":"<b>«"+esc(ham)+"»</b> çekimli bir biçim. Bunu mu demek istediniz?")+'</p>'
            +o.map(function(x){var r=D[x[0]];return satir(r,x[2]+(x[1]?" = "+x[1]:""))}).join("")+'</div>';
          if(tam){var k=1;while(k<ilk.length&&ilk[k][1]===n)k++;h.splice(k,0,kutu)}else h.unshift(kutu)}
        out.innerHTML=h.length?h.join(""):"<p>Bulunamadı. Yazımı kontrol edin ya da Türkçe deneyin.</p>";out.hidden=false}
      ciz(null);if(!ru)latinEk(ham,benim);
      if(ru)bicimBul(n,function(o){if(benim===zam&&o)ciz(o)})},parcaKod(ru0?n:(t0.match(/[a-z]+/)||[""])[0],ru0))}
/* ARAMA_YAMASI_V1 */
  function lat2cyr(x){x=String(x||"").toLowerCase().replace(/İ/g,"i");var o="",i=0,sesli="aeiouıöüyаеёиоуыэюя";
    var cok=[["shch","щ"],["şç","щ"],["sch","щ"],["zh","ж"],["kh","х"],["ts","ц"],["ch","ч"],["sh","ш"],["yu","ю"],["ju","ю"],["ya","я"],["ja","я"],["yo","ё"],["jo","ё"],["ye","е"],["je","е"]];
    var tek={a:"а",b:"б",v:"в",w:"в",g:"г",ğ:"г",d:"д",e:"е",z:"з",i:"и",ı:"ы",k:"к",q:"к",l:"л",m:"м",n:"н",o:"о",p:"п",r:"р",s:"с",t:"т",u:"у",f:"ф",h:"х",x:"кс",c:"ц",ç:"ч",ş:"ш",j:"ж",ü:"ю",ö:"ё","'":"ь"};
    while(i<x.length){var bul=null;for(var k=0;k<cok.length;k++){if(x.substr(i,cok[k][0].length)===cok[k][0]){bul=cok[k];break}}
      if(bul&&!(bul[0].charAt(0)==="y"&&i>0&&sesli.indexOf(x.charAt(i-1))<0&&bul[0]!=="yu"&&bul[0]!=="ya")){o+=bul[1];i+=bul[0].length;continue}
      var c=x.charAt(i);
      if(c==="y"){o+=(i>0&&sesli.indexOf(x.charAt(i-1))>=0)?"й":(i===0?"й":"ы");i++;continue}
      o+=(c in tek)?tek[c]:c;i++}
    return o.replace(/ыы$/,"ый").replace(/иы$/,"ий")}
  function latinEk(ham,benim){if(!/[a-zçğışöü]/i.test(ham)||/[а-яё]/i.test(ham))return;
    var cy=norm(lat2cyr(ham));if(cy.length<2)return;yukle(function(){var L=[];
    for(var i=0;i<D.length;i++){var p=puanRu(D[i],cy);if(p>=600)L.push([p,i])}
    if(!L.length||benim!==zam)return;if(out.querySelectorAll(":scope > a").length>=3&&L[0][0]<900)return;L.sort(function(a,b){return b[0]-a[0]||a[1]-b[1]});
    var kutu='<div class="oneri"><p>Latin harfle yazdınız. Rusçası <b lang="ru">'+esc(cy)+'</b> olabilir:</p>'+L.slice(0,5).map(function(x){return satir(D[x[1]])}).join("")+'</div>';
    var bos=out.querySelector(":scope > p:only-child");if(bos)out.innerHTML=kutu;else out.insertAdjacentHTML(L[0][0]>=900?"afterbegin":"beforeend",kutu);out.hidden=false},parcaKod(cy,true))}
  var zm;
  if(q){q.addEventListener("input",function(){clearTimeout(zm);zm=setTimeout(ara,120)});q.addEventListener("focus",function(){yukle(function(){})});
    document.addEventListener("click",function(e){if(!e.target.closest(".search"))out.hidden=true});
    q.addEventListener("keydown",function(e){if(e.key==="Enter"){clearTimeout(zm);ara();var a=out.querySelector("a");if(a)location.href=a.href}})}
  if(q){try{var u=new URLSearchParams(location.search).get("q");if(u){q.value=u;yukle(function(){ara()})}}catch(e){}}
  var w=document.getElementById("wod");
  if(w){try{var G=JSON.parse(w.dataset.gun),g=G[Math.floor(Date.now()/864e5)%G.length];
    w.innerHTML='<p class="eyebrow">Günün kelimesi</p><a href="k/'+encodeURIComponent(g[0])+'.html" lang="ru">'+esc(g[1])+'</a><p class="mean">'+esc(g[2])+'</p>'}catch(e){}}
})();
/* Telaffuz düğmesi: Rusça kısımları Rusça sesle, Türkçe kısımları Türkçe sesle okur; Rusça ses yoksa düğme çıkmaz */
(function(){
  if(!("speechSynthesis" in window))return;var S=window.speechSynthesis,kuruldu=false;
  function puan(x,dil){var n=x.name||"",p=0;if(new RegExp("^"+dil+"[-_]?"+dil+"$","i").test(x.lang))p+=1;
    if(/natural|neural|online|premium|enhanced|gelişmiş|yüksek/i.test(n))p+=8;if(/google/i.test(n))p+=6;if(/siri/i.test(n))p+=5;
    if(/compact|espeak|kompakt/i.test(n))p-=6;if(x.localService===false)p+=1;return p}
  function ses(dil){var v=(S.getVoices()||[]).filter(function(x){return new RegExp("^"+dil,"i").test(x.lang)});if(!v.length)return null;
    v.sort(function(a,b){return puan(b,dil)-puan(a,dil)});return v[0]}
  function parcala(t){var out=[],re=/[Ѐ-ӿ]+|[A-Za-zÀ-ɏ]+/g,m,son=0,cur=null;
    while((m=re.exec(t))){var d=/[Ѐ-ӿ]/.test(m[0])?"ru":"tr";
      if(cur&&cur.d===d){cur.t+=t.slice(son,re.lastIndex)}else{if(cur)cur.t+=t.slice(son,m.index);cur={d:d,t:m[0]};out.push(cur)}son=re.lastIndex}
    if(cur)cur.t+=t.slice(son);return out}
  function oku(t,b){t=t.replace(/́/g,"").replace(/\s+/g," ").trim();if(!t)return;S.cancel();
    var p=parcala(t).filter(function(x){return x.d==="ru"||ses("tr")});if(!p.length)return;b.classList.add("caliyor");
    p.forEach(function(x,k){var u=new SpeechSynthesisUtterance(x.t.trim());u.lang=x.d==="ru"?"ru-RU":"tr-TR";u.rate=x.d==="ru"?0.85:0.95;
      var v=ses(x.d);if(v)u.voice=v;if(k===p.length-1)u.onend=u.onerror=function(){b.classList.remove("caliyor")};S.speak(u)})}
  function kur(){if(kuruldu||!ses("ru"))return;kuruldu=true;
    document.querySelectorAll("h1.word[lang=ru], .ex .r, .d-ex .s").forEach(function(el){
      var b=document.createElement("button");b.type="button";b.className="btn-ses";b.textContent="🔊";b.title="Dinle";
      b.setAttribute("aria-label","Telaffuz: "+el.textContent);
      b.addEventListener("click",function(e){e.preventDefault();oku(el.textContent,b)});el.insertAdjacentElement("afterend",b)})}
  kur();if(!kuruldu&&"onvoiceschanged" in S)S.addEventListener("voiceschanged",kur);
})();
