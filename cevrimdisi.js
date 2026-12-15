/* Dodo Sözlük çevrimdışı sayfası v1 (cevrimdisi.py ekler) */
(function(){
  var ARAMA='dodo-arama-v1',SAYFA='dodo-sayfa-v1';
  var $=function(i){return document.getElementById(i)};
  var buSayfa=/\/cevrimdisi\.html$/.test(location.pathname);
  function norm(s){return String(s||"").toLowerCase().normalize("NFD").replace(/[́̀]/g,"").normalize("NFC").replace(/ё/g,"е")}
  function parcaKod(w){var A="абвгдежзийклмнопрстуфхцчшщъыьэюя-",k="";for(var i=0;i<2;i++){var c=w.charAt(i),j=c?A.indexOf(c):-1;k+=j<0?"99":(j<10?"0"+j:""+j)}return "r-"+k}
  function parcaOku(metin){var i=metin.indexOf(","),j=metin.lastIndexOf(")");try{return JSON.parse(metin.slice(i+1,j))}catch(e){return null}}
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c]})}
  var onbellek=('caches' in window);

  if(!buSayfa){
    $('cd-yok').hidden=false;$('cd-bilgi').hidden=true;
    document.title='İnternet bağlantısı yok | Dodo Sözlük';
    window.addEventListener('online',function(){location.reload()});
    var m=location.pathname.match(/^\/k\/([^/]+)\.html$/);
    if(m&&onbellek){var soz=decodeURIComponent(m[1]);
      caches.match('/ara-p/'+parcaKod(norm(soz))+'.js',{ignoreSearch:true}).then(function(y){return y&&y.text()}).then(function(t){
        var D=t&&parcaOku(t);if(!D)return;
        for(var i=0;i<D.length;i++){if(D[i][0]===soz){$('cd-kisa-ru').textContent=D[i][1];$('cd-kisa-tr').textContent=D[i][2];$('cd-kisa').hidden=false;
          $('cd-yok-metin').textContent='Bu sözcüğün ayrıntılı sayfası bu cihaza kaydedilmemiş. Bağlantı gelince sayfa açılır.';break}}
      }).catch(function(){})}
  }

  if(!onbellek){$('cd-arama-durum').textContent='Bu tarayıcı çevrimdışı kaydı desteklemiyor.';$('cd-sayfa-durum').textContent='';return}

  /* kayıtlı sözcükler listesi */
  caches.open(SAYFA).then(function(c){return c.keys()}).then(function(k){
    var sozler=[];k.forEach(function(r){var m=new URL(r.url).pathname.match(/^\/k\/([^/]+)\.html$/);if(m)sozler.push(decodeURIComponent(m[1]))});
    $('cd-sayfa-durum').textContent=k.length?('Bu cihazda '+k.length+' sayfa kayıtlı'+(sozler.length?(', bunların '+sozler.length+' tanesi sözcük sayfası.'):'.')):'Henüz kayıtlı sayfa yok. Sayfalar açtıkça kaydedilir.';
    if(k.length)$('cd-sil').hidden=false;
    if(sozler.length){sozler.sort(function(a,b){return a.localeCompare(b,'ru')});
      $('cd-kayitli-liste').innerHTML=sozler.slice(0,500).map(function(s){return '<li><a lang="ru" href="/k/'+encodeURIComponent(s)+'.html">'+esc(s)+'</a></li>'}).join('');
      $('cd-kayitli').hidden=false}
  }).catch(function(){$('cd-sayfa-durum').textContent=''});

  /* arama dizini */
  var LISTE=null;
  function durumYaz(){return caches.open(ARAMA).then(function(c){return c.keys()}).then(function(k){
    var n=k.length,top=LISTE?LISTE.length:0;
    if(top&&n>=top){$('cd-arama-durum').textContent='Arama dizini bu cihazda: internetsiz arama yapabilirsiniz.';$('cd-indir').hidden=true}
    else{$('cd-arama-durum').textContent=n?('Dizinin bir kısmı kayıtlı ('+n+(top?' / '+top:'')+' parça).'):'Arama dizini henüz indirilmedi.';
      $('cd-indir').hidden=!(top&&navigator.onLine)}
  })}
  fetch('/cevrimdisi-liste.json').then(function(y){return y.json()}).then(function(L){LISTE=L;return durumYaz()})
    .catch(function(){$('cd-arama-durum').textContent='Bağlantı yok; dizin durumu şu an okunamıyor.'});

  $('cd-indir').addEventListener('click',function(){
    if(!LISTE)return;var b=this;b.disabled=true;b.textContent='İndiriliyor…';
    var cubuk=document.querySelector('.cd-cubuk');cubuk.hidden=false;var ic=cubuk.firstElementChild;
    caches.open(ARAMA).then(function(c){return c.keys().then(function(k){
      var var_={};k.forEach(function(r){var_[new URL(r.url).pathname]=1});
      var kalan=LISTE.filter(function(u){return !var_[u]}),bitti=LISTE.length-kalan.length,hata=0,i=0;
      function adim(){
        ic.style.width=Math.round(100*bitti/LISTE.length)+'%';
        if(i>=kalan.length)return Promise.resolve();
        var grup=kalan.slice(i,i+8);i+=8;
        return Promise.all(grup.map(function(u){return fetch(u,{cache:'no-cache'}).then(function(y){if(!y.ok)throw 0;return c.put(location.origin+u,y)}).then(function(){bitti++},function(){hata++})})).then(adim)}
      return adim().then(function(){b.disabled=false;b.textContent='Arama dizinini indir';
        if(hata)$('cd-arama-durum').textContent=hata+' parça indirilemedi. Bağlantınızı kontrol edip yeniden deneyin.';else return durumYaz()})
    })}).catch(function(){b.disabled=false;b.textContent='Arama dizinini indir';$('cd-arama-durum').textContent='İndirme yarıda kaldı. Yeniden deneyin.'})
  });

  $('cd-sil').addEventListener('click',function(){
    if(!confirm('Bu cihazdaki bütün Dodo Sözlük kayıtları (sayfalar ve arama dizini) silinsin mi? Günün görevi ve seri sayacı silinmez.'))return;
    caches.keys().then(function(a){return Promise.all(a.filter(function(x){return x.indexOf('dodo-')===0&&x.indexOf('dodo-temel-')!==0}).map(function(x){return caches.delete(x)}))}).then(function(){location.reload()})
  });
})();
