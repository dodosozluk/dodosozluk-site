/* Dodo Sözlük: ana ekrana ekleme duyurusu ve anlatımı (v1, 15 Ara 2026).
   dodo-ek.js'in sonundaki küçük yükleyici bu dosyayı bütün sayfalara getirir (ana_ekran.py ekler).
   - Telefonda ilk girişte bir kez, ekranın altında kapatılabilir bir şerit gösterir.
   - Siteyi zaten ana ekrandan açanlara hiçbir şey göstermez.
   - Android'de Chrome'un kendi "yükle" penceresi hazırsa "Ana ekrana ekle" düğmesiyle onu açar.
   - Telefonlarda sayfa altına "Ana ekrana ekle" bağlantısı koyar (ana-ekran.html).
   Kayıt yalnız ziyaretçinin tarayıcısında tutulur (localStorage, anahtar: dodo-ana-ekran-v1); sunucuya hiçbir şey gitmez. */
(function(){
  if(window.dodoAeYuklendi)return;window.dodoAeYuklendi=1;
  var K='dodo-ana-ekran-v1';
  var ANLATIM="<div class=\"ae-anlatim\">\n<p class=\"ae-giris\">Dodo Sözlük'ü telefonunuzun ana ekranına ekleyince bir uygulama gibi açılır: simgeye dokunursunuz, sözlük adres çubuğu olmadan tam ekran gelir. Uygulama mağazasından bir şey indirmeniz ya da üye olmanız gerekmez. Sözlük yine internet bağlantısıyla çalışır.<\/p>\n<p class=\"ae-ipucu\"><b>Önce:<\/b> Sayfayı Instagram, WhatsApp ya da başka bir uygulamanın içinden açtıysanız ekleme seçeneği çıkmaz. Önce sayfayı telefonun asıl tarayıcısında açın: iPhone'da <b>Safari<\/b>, Android'de <b>Chrome<\/b>. En iyisi, eklemeden önce <a href=\"/\">ana sayfayı<\/a> açmaktır.<\/p>\n\n<section class=\"ae-bolum\" data-os=\"ios\" aria-labelledby=\"ae-ios-baslik\">\n<h3 id=\"ae-ios-baslik\">iPhone ve iPad (Safari)<\/h3>\n<ol class=\"ae-adimlar\">\n<li><b>Safari<\/b>'de dodosozluk.com'u açın.<\/li>\n<li>Ekranın altındaki <b>üç noktaya<\/b> (<span class=\"ae-simge\" aria-hidden=\"true\">•••<\/span>, “Daha Fazla”) dokunun, açılan menüde <b>Paylaş<\/b>'a dokunun.<br><span class=\"ae-kucuk\">Ekranınızda Paylaş simgesi (<svg class=\"ae-svg\" viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" aria-hidden=\"true\"><path d=\"M12 3v12M7.5 7.5 12 3l4.5 4.5M7 10H5.5A1.5 1.5 0 0 0 4 11.5v8A1.5 1.5 0 0 0 5.5 21h13a1.5 1.5 0 0 0 1.5-1.5v-8A1.5 1.5 0 0 0 18.5 10H17\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><\/svg> yukarı ok çıkan kare) doğrudan görünüyorsa ona dokunmanız yeterli. Eski iOS sürümlerinde bu simge ekranın altında, ortadadır.<\/span><\/li>\n<li>Açılan listeyi biraz aşağı kaydırın ve <b>Ana Ekrana Ekle<\/b>'ye dokunun.<br><span class=\"ae-kucuk\">Listede yoksa en alttaki <b>Eylemleri Düzenle<\/b>'ye dokunup “Ana Ekrana Ekle”yi listeye ekleyin.<\/span><\/li>\n<li><b>Web Uygulaması Olarak Aç<\/b> anahtarı açık (yeşil) olsun. Bu anahtar iOS 26 ve sonrasında vardır; eski sürümlerde bu adımı atlayın.<\/li>\n<li>İsterseniz simgenin altındaki adı değiştirin (ör. “Dodo”), sonra sağ üstteki <b>Ekle<\/b>'ye dokunun.<\/li>\n<\/ol>\n<p class=\"ae-sonuc\">Dodo Sözlük simgesi ana ekranınıza gelir. Bundan sonra sözlüğü bu simgeden açabilirsiniz.<\/p>\n<p class=\"ae-kucuk\">iPhone'da Chrome gibi başka bir tarayıcı kullanıyorsanız onun Paylaş menüsünde de “Ana Ekrana Ekle” bulunabilir. Bulamazsanız Safari'yi kullanın.<\/p>\n<\/section>\n\n<section class=\"ae-bolum\" data-os=\"android\" aria-labelledby=\"ae-android-baslik\">\n<h3 id=\"ae-android-baslik\">Android (Chrome)<\/h3>\n<div class=\"ae-kur-yer\" hidden><\/div>\n<ol class=\"ae-adimlar\">\n<li><b>Chrome<\/b>'da dodosozluk.com'u açın.<\/li>\n<li>Sağ üstteki <b>üç noktaya<\/b> (<span class=\"ae-simge\" aria-hidden=\"true\">⋮<\/span>) dokunun.<br><span class=\"ae-kucuk\">Adres çubuğunu ekranın altına aldıysanız üç nokta sağ alttadır.<\/span><\/li>\n<li>Menüde <b>Ana ekrana ekle<\/b>'ye dokunun.<\/li>\n<li>Çıkan seçeneklerden <b>Yükle<\/b>'ye dokunun (Chrome sürümüne göre “Uygulamayı yükle” yazabilir). “Kısayol oluştur” yerine “Yükle”yi seçerseniz sözlük ayrı bir uygulama penceresinde açılır.<\/li>\n<li>Onay penceresi çıkarsa bir kez daha <b>Yükle<\/b>'ye dokunun.<\/li>\n<\/ol>\n<p class=\"ae-sonuc\">Dodo Sözlük simgesi birkaç saniye içinde ana ekranınıza ya da uygulama listenize gelir.<\/p>\n<p class=\"ae-kucuk\">Chrome bazen sayfanın altında kendiliğinden bir “yükle” önerisi gösterir; ona dokunmanız da yeterlidir. Samsung İnternet gibi başka tarayıcılarda menüde benzer bir “Ana ekrana ekle” ya da “Sayfayı ekle” seçeneği arayın.<\/p>\n<\/section>\n\n<section class=\"ae-bolum ae-sss\" aria-labelledby=\"ae-sss-baslik\">\n<h3 id=\"ae-sss-baslik\">Sık sorulanlar<\/h3>\n<p><b>Telefonumda yer kaplar mı?<\/b> Çok az. Simge, sitenin kendisini açar; sözlüğün tamamı telefona indirilmez.<\/p>\n<p><b>Simgeyi nasıl kaldırırım?<\/b> Ana ekrandaki simgeye basılı tutun ve “Kaldır” ya da “Sil” seçeneğine dokunun.<\/p>\n<p><b>Çalışmalarım kaybolur mu?<\/b> Hayır. Günün görevi ve seri sayacı gibi kayıtlar telefonun tarayıcısında tutulur. iPhone'da ana ekran simgesi kendine ayrı bir alan kullanır: Safari'de biriktirdiğiniz kayıtlar simgeden açınca görünmeyebilir, ama Safari'de yerinde durur. Simgeden yeni başlarsanız ilerlemeniz orada birikir.<\/p>\n<\/section>\n<\/div>";
  var ua=navigator.userAgent||'';
  var ios=/iPhone|iPod/.test(ua);
  var ipad=/iPad/.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  var android=/Android/i.test(ua),androidTel=android&&/Mobile/i.test(ua);
  var telefon=ios||androidTel,mobil=ios||ipad||android;
  function ekrandan(){try{return navigator.standalone===true||['standalone','fullscreen','minimal-ui'].some(function(m){return matchMedia('(display-mode: '+m+')').matches})}catch(e){return false}}
  function oku(){try{return JSON.parse(localStorage.getItem(K)||'null')}catch(e){return null}}
  function yaz(o){try{var v=oku()||{};for(var k in o)v[k]=o[k];localStorage.setItem(K,JSON.stringify(v))}catch(e){}}
  function el(html){var d=document.createElement('div');d.innerHTML=html;return d.firstElementChild}

  if(!document.querySelector('link[href="/ana-ekran.css"]')){var css=document.createElement('link');css.rel='stylesheet';css.href='/ana-ekran.css';document.head.appendChild(css)}

  var sayfa=document.querySelector('.ae-anlatim[data-sayfa]');
  var serit=null,pencere=null;

  /* Siteyi ana ekrandan açanlar: duyuru yok, bağlantı yok; anlatım sayfasında kısa bir not. */
  if(ekrandan()){
    yaz({e:1});
    if(sayfa){var z=el('<p class="ae-zaten">Dodo Sözlük\'ü şu anda ana ekrandaki simgeden açtınız; ekleme tamam. Aşağıdaki anlatımı başka bir telefona eklemek için kullanabilirsiniz.</p>');sayfa.insertBefore(z,sayfa.firstChild)}
    return;
  }

  /* Android: Chrome'un kendi "yükle" penceresi (beforeinstallprompt) hazırsa düğme göster */
  function kurHazir(){
    var e=window.dodoKurulum;if(!e)return;
    [].forEach.call(document.querySelectorAll('.ae-kur-yer'),function(y){
      if(y.querySelector('.ae-kur'))return;
      y.innerHTML='<p>Bu telefonda tek dokunuşla ekleyebilirsiniz:</p><button type="button" class="ae-dugme ae-kur">Ana ekrana ekle</button><p class="ae-kucuk">Düğme bir şey açmazsa aşağıdaki adımları izleyin.</p>';
      y.hidden=false;
    });
    if(serit&&!serit.querySelector('.ae-kur')){
      var d=serit.querySelector('.ae-dugmeler');
      d.insertBefore(el('<button type="button" class="ae-dugme ae-kur">Ana ekrana ekle</button>'),d.firstChild);
      var n=d.querySelector('[data-is=nasil]');if(n){n.classList.add('ikincil');n.textContent='Nasıl?'}
      boyAyarla();
    }
  }
  function kur(){
    var e=window.dodoKurulum;if(!e)return;window.dodoKurulum=null;
    try{e.prompt();if(e.userChoice)e.userChoice.then(function(r){if(r&&r.outcome==='accepted'){yaz({y:Date.now()});seritKaldir()}})}catch(x){}
    [].forEach.call(document.querySelectorAll('.ae-kur-yer'),function(y){y.hidden=true;y.innerHTML=''});
    if(serit){var b=serit.querySelector('.ae-kur');if(b)b.remove()}
  }
  window.dodoAeKurulumHazir=kurHazir;
  window.addEventListener('appinstalled',function(){yaz({y:Date.now()});seritKaldir()});

  /* Şerit */
  function boyAyarla(){if(serit)document.documentElement.style.setProperty('--ae-h',serit.offsetHeight+'px')}
  function seritKaldir(){if(!serit)return;serit.remove();serit=null;document.body.classList.remove('ae-serit-acik')}
  function seritGoster(){
    if(serit||!document.body)return;
    serit=el('<div class="ae-serit" role="region" aria-label="Ana ekrana ekleme duyurusu">'+
      '<div class="ae-metin"><b>Dodo Sözlük\'ü ana ekranınıza ekleyin</b><span>Tek dokunuşla uygulama gibi açılır. Bir şey indirmeniz gerekmez.</span></div>'+
      '<div class="ae-dugmeler"><button type="button" class="ae-dugme" data-is="nasil">Nasıl eklenir?</button></div>'+
      '<button type="button" class="ae-kapat" aria-label="Duyuruyu kapat">×</button></div>');
    document.body.appendChild(serit);
    document.body.classList.add('ae-serit-acik');
    yaz({g:Date.now()});              /* bir kez gösterildi: sonraki sayfalarda çıkmaz */
    serit.querySelector('.ae-kapat').addEventListener('click',function(){yaz({k:Date.now()});seritKaldir()});
    serit.querySelector('[data-is=nasil]').addEventListener('click',pencereAc);
    boyAyarla();window.addEventListener('resize',boyAyarla);
    kurHazir();
  }

  /* Açılır pencere: adım adım anlatım */
  function sekmeSec(os){
    if(!pencere)return;
    [].forEach.call(pencere.querySelectorAll('.ae-sekme'),function(b){b.setAttribute('aria-selected',b.getAttribute('data-os')===os?'true':'false');b.tabIndex=b.getAttribute('data-os')===os?0:-1});
    [].forEach.call(pencere.querySelectorAll('.ae-bolum[data-os]'),function(s){s.hidden=s.getAttribute('data-os')!==os});
  }
  function pencereAc(){
    yaz({k:Date.now()});seritKaldir();
    if(typeof HTMLDialogElement!=='function'){location.href='/ana-ekran.html';return}
    if(!pencere){
      pencere=el('<dialog class="ae-pencere" aria-labelledby="ae-p-baslik"><div class="ae-ust"><h2 id="ae-p-baslik">Ana ekrana ekleme</h2><button type="button" class="ae-kapat" aria-label="Kapat">×</button></div>'+
        '<div class="ae-ic"><div class="ae-sekmeler" role="tablist" aria-label="Telefon türü"><button type="button" role="tab" class="ae-sekme" data-os="ios">iPhone / iPad</button><button type="button" role="tab" class="ae-sekme" data-os="android">Android</button></div>'+
        ANLATIM.replace(/ id="ae-/g,' id="aep-').replace(/ aria-labelledby="ae-/g,' aria-labelledby="aep-')+
        '<p class="ae-alt"><a href="/ana-ekran.html">Bu anlatımı ayrı sayfada aç</a></p></div></dialog>');
      document.body.appendChild(pencere);
      pencere.querySelector('.ae-kapat').addEventListener('click',function(){pencere.close()});
      pencere.addEventListener('click',function(e){if(e.target===pencere)pencere.close()});
      pencere.addEventListener('close',function(){window.dodoAePencereAcik=0});
      [].forEach.call(pencere.querySelectorAll('.ae-sekme'),function(b){b.addEventListener('click',function(){sekmeSec(b.getAttribute('data-os'))})});
      sekmeSec(android?'android':'ios');
    }
    window.dodoAePencereAcik=1;
    pencere.showModal();
    kurHazir();
  }

  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.ae-kur');if(b)kur()});

  /* Telefonda sayfa altına kalıcı bağlantı */
  if(mobil&&!sayfa){
    var f=document.querySelector('footer');
    if(f&&!f.querySelector('.ae-alt-baglanti')){f.appendChild(document.createTextNode(' · '));f.appendChild(el('<a class="ae-alt-baglanti" href="/ana-ekran.html">Ana ekrana ekle</a>'))}
  }

  /* Anlatım sayfası: Android'de Android bölümü önce gelsin */
  if(sayfa&&android){
    var a=sayfa.querySelector('.ae-bolum[data-os=android]'),i=sayfa.querySelector('.ae-bolum[data-os=ios]');
    if(a&&i)i.parentNode.insertBefore(a,i);
  }

  kurHazir();
  if(telefon&&!sayfa&&!oku()){setTimeout(seritGoster,1200)}
})();
