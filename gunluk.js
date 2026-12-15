/* Dodo Sözlük: Günün görevi ve seri sayacı (yds-ekler v1, 15 Ara 2026)
   - Giriş gerektirmez; ilerleme yalnız bu tarayıcıda tutulur (localStorage, anahtar: dodo-gunluk-v1).
   - gunluk.html'de tam görev ekranını kurar (veri: gunluk-veri.js, window.DODO_GUNLUK).
   - Diğer sayfalarda yalnız özet yazar: [data-gunluk-seri], [data-gunluk-durum], [data-gunluk-kisa].
   - Seri: art arda görev yapılan gün sayısı. 7 gün içinde 1 gün kaçırmak seriyi bozmaz (izin hakkı). */
(function(){
  var ANAHTAR='dodo-gunluk-v1';
  /* ÖSYM 2027 sınav takvimi (15 Ara 2026'da ÖSYM'nin takvim belgesinden kontrol edildi) */
  var SINAVLAR=[['2027 YDS/1','2027-03-28','28 Mart 2027'],['2027 YDS/2','2027-11-21','21 Kasım 2027']];
  var AYLAR=['Oca','Şub','Mar','Nis','May','Haz','Tem','Ağu','Eyl','Eki','Kas','Ara'];
  var GUNLER=['Pz','Pt','Sa','Ça','Pe','Cu','Ct'];

  function oku(){
    var v=null;try{v=JSON.parse(localStorage.getItem(ANAHTAR)||'null')}catch(e){}
    if(!v||typeof v!=='object'||!v.gunler||typeof v.gunler!=='object')v={surum:1,gunler:{}};
    return v;
  }
  function yaz(v){try{localStorage.setItem(ANAHTAR,JSON.stringify(v));return true}catch(e){return false}}
  function iki(n){return (n<10?'0':'')+n}
  function anahtar(t){return t.getFullYear()+'-'+iki(t.getMonth()+1)+'-'+iki(t.getDate())}
  function tarih(s){var p=s.split('-');return new Date(+p[0],+p[1]-1,+p[2],12)}
  function kaydir(s,n){var t=tarih(s);t.setDate(t.getDate()+n);return anahtar(t)}
  function fark(a,b){return Math.round((tarih(a)-tarih(b))/86400000)}
  function bugun(){return anahtar(new Date())}

  /* Seri hesabı: bugünden (bugün yapılmadıysa dünden) geriye doğru sayar.
     Kaçırılan bir gün, öncesindeki gün yapılmışsa ve son 7 gün içinde başka izin kullanılmadıysa seriyi bozmaz. */
  function seriHesapla(v){
    var g=v.gunler,b=bugun(),d=g[b]?b:kaydir(b,-1),s=0,izinler=[],i;
    for(i=0;i<3660;i++){
      if(g[d]){s++;d=kaydir(d,-1);continue}
      var once=kaydir(d,-1);
      var son=izinler.length?izinler[izinler.length-1]:null;
      if(s>0||d!==b){
        if(g[once]&&(son===null||fark(son,d)>=7)){izinler.push(d);d=once;continue}
      }
      break;
    }
    var izinBuHafta=false;
    for(i=0;i<izinler.length;i++){if(fark(b,izinler[i])<7)izinBuHafta=true}
    return {seri:s,izinler:izinler,izinBuHafta:izinBuHafta,bugunTamam:!!g[b]};
  }

  function enYakinSinav(){
    var simdi=new Date(),i;
    for(i=0;i<SINAVLAR.length;i++){
      var t=new Date(SINAVLAR[i][1]+'T10:15:00+03:00');
      var gun=Math.ceil((t-simdi)/86400000);
      if(gun>0)return {ad:SINAVLAR[i][0],tarih:SINAVLAR[i][2],gun:gun};
    }
    return null;
  }

  /* Veri: 30 günlük set biçimi (gunluk_gorevler.json: sozcuk/anlam/ornek_ru, soru/secenekler/dogru/aciklama)
     ya da kısa biçim (ru/tr/ornek, t/o/a/w). İkisi de aynı ekrana çevrilir. */
  function kartN(k){return {ru:k.ru||k.sozcuk||'',tr:k.tr||k.anlam||'',ornek:k.ornek||k.ornek_ru||'',ornek_tr:k.ornek_tr||'',not:k.dilbilgisi||''}}
  function soruN(q){return {alt:q.alt_tip||q.tur||q.tip||'',yonerge:q.yonerge||'',t:q.t||q.soru||'',h:q.h||'',
    o:q.o||q.secenekler||[],a:(q.a!=null?q.a:q.dogru),w:q.w||q.aciklama||'',ders:q.ders||''}}
  function ikiCumle(s){
    var re=/[.!?]\s+(?=[A-ZÇĞİÖŞÜА-ЯЁ'"«])/g,m,n=0;
    while((m=re.exec(s))){n++;if(n===2){var i=m.index+1;return i<s.length-1?[s.slice(0,i),s.slice(i).trim()]:[s,'']}}
    return [s,''];
  }

  function el(ad,sinif,metin){var e=document.createElement(ad);if(sinif)e.className=sinif;if(metin!=null)e.textContent=metin;return e}

  function haftaSeridi(v,h){
    var kutu=el('div','gk-hafta'),b=bugun(),i;
    kutu.setAttribute('aria-label','Son 7 gün');
    for(i=6;i>=0;i--){
      var d=kaydir(b,-i),t=tarih(d),c=el('i',null,GUNLER[t.getDay()]);
      if(v.gunler[d]){c.className='tamam';c.title=t.getDate()+' '+AYLAR[t.getMonth()]+': görev yapıldı'}
      else if(h.izinler.indexOf(d)>=0){c.className='izin';c.title=t.getDate()+' '+AYLAR[t.getMonth()]+': izin günü'}
      else c.title=t.getDate()+' '+AYLAR[t.getMonth()];
      if(d===b)c.className+=(c.className?' ':'')+'bugun';
      kutu.appendChild(c);
    }
    return kutu;
  }

  function seriMetni(h){
    if(h.seri===0)return 'Serin henüz başlamadı. Bugün ilk görevini yap.';
    var m=h.seri+' gündür aralıksız çalışıyorsun.';
    if(!h.bugunTamam)m+=' Bugün de yaparsan seri '+(h.seri+1)+' gün olur.';
    return m;
  }
  function izinMetni(h){
    return h.izinBuHafta?'Bu haftaki izin hakkını kullandın; bir gün daha kaçırırsan seri sıfırlanır.':'Haftada bir gün kaçırmak seriyi bozmaz.';
  }

  /* ---------- Diğer sayfalardaki özet ---------- */
  function ozetYaz(){
    var v=oku(),h=seriHesapla(v),s=enYakinSinav();
    [].forEach.call(document.querySelectorAll('[data-gunluk-seri]'),function(e){e.textContent=h.seri});
    [].forEach.call(document.querySelectorAll('[data-gunluk-durum]'),function(e){
      var m=h.bugunTamam?'Bugünkü görevi bitirdin. ':'Bugünkü görev seni bekliyor: 5 kart, 3 soru, yaklaşık 10 dakika. ';
      if(h.seri>0)m+=seriMetni(h).replace(/ Bugün de yaparsan.*$/,'')+' ';
      if(s)m+=s.ad+' sınavına '+s.gun+' gün var.';
      e.textContent=m.trim();
    });
    [].forEach.call(document.querySelectorAll('[data-gunluk-kisa]'),function(e){
      if(h.seri>0)e.textContent=' · '+h.seri+' gün seri';
    });
    [].forEach.call(document.querySelectorAll('[data-gunluk-hafta]'),function(e){
      e.innerHTML='';e.appendChild(haftaSeridi(v,h));
    });
  }

  /* ---------- gunluk.html: tam görev ekranı ---------- */
  function uygulama(kok){
    var VERI=window.DODO_GUNLUK;
    if(!VERI||!VERI.length){kok.appendChild(el('p','lead','Görevler yüklenemedi. Sayfayı yenileyin.'));return}
    var v=oku(),b=bugun();
    var kayit=v.gunler[b];
    var sira=kayit?kayit.set:(Object.keys(v.gunler).length%VERI.length);
    if(!(sira>=0&&sira<VERI.length))sira=0;
    var gorev=VERI[sira];
    var yeniden=false;

    var ust=el('div','gk-ust');
    var seriKutu=el('div','gk-seri');var seriB=el('b');var seriS=el('span',null,'gün seri');
    seriKutu.appendChild(seriB);seriKutu.appendChild(seriS);ust.appendChild(seriKutu);
    var ustMetin=el('div');var p1=el('p');var p2=el('p','gk-alt');var haftaYeri=el('div');
    ustMetin.appendChild(p1);ustMetin.appendChild(p2);ustMetin.appendChild(haftaYeri);ust.appendChild(ustMetin);
    kok.appendChild(ust);

    function ustuGuncelle(){
      var v2=oku(),h=seriHesapla(v2),s=enYakinSinav();
      seriB.textContent=h.seri;
      p1.textContent=seriMetni(h);
      p2.textContent=izinMetni(h)+(s?' '+s.ad+' ('+s.tarih+') sınavına '+s.gun+' gün var.':'');
      haftaYeri.innerHTML='';haftaYeri.appendChild(haftaSeridi(v2,h));
    }
    ustuGuncelle();

    var canli=el('p','gizli');canli.setAttribute('aria-live','polite');kok.appendChild(canli);

    var bas=el('h2',null,'Gün '+(gorev.gun||sira+1)+(gorev.baslik?': '+gorev.baslik:''));
    var govde=el('div','gk-bolum');
    kok.appendChild(bas);kok.appendChild(govde);

    function kur(){
      govde.innerHTML='';
      var acilan=0,cevaplanan=0,dogru=0,kartlar=(gorev.kartlar||[]).map(kartN),sorular=(gorev.sorular||[]).map(soruN);
      var bitti=el('div','gk-bitti');bitti.hidden=true;

      /* Kartlar */
      var kb=el('h2',null,'1. Tekrar kartları');var ki=el('span','gk-ilerleme');kb.appendChild(ki);
      var kp=el('p','gk-alt','Kartın Rusçasını oku, anlamını aklından söyle, sonra karta dokunup kontrol et.');
      var kd=el('div','gk-kartlar');
      function kartSay(){ki.textContent=acilan+'/'+kartlar.length}
      kartlar.forEach(function(k){
        var bt=el('button','gk-kart');bt.type='button';bt.setAttribute('aria-expanded','false');
        var ru=el('span','ru',k.ru);ru.lang='ru';bt.appendChild(ru);
        bt.appendChild(el('span','ipucu','Anlamını görmek için dokun'));
        var arka=el('span','arka');arka.appendChild(document.createTextNode(k.tr||''));
        if(k.ornek){var o=el('em',null,k.ornek);o.lang='ru';arka.appendChild(o)}
        if(k.ornek_tr)arka.appendChild(el('small',null,k.ornek_tr));
        if(k.not){var nt=el('small','not',k.not);arka.appendChild(nt)}
        bt.appendChild(arka);
        bt.addEventListener('click',function(){
          if(bt.classList.contains('acik'))return;
          bt.classList.add('acik');bt.setAttribute('aria-expanded','true');acilan++;kartSay();kontrol();
        });
        kd.appendChild(bt);
      });
      kartSay();
      govde.appendChild(kb);govde.appendChild(kp);govde.appendChild(kd);

      /* Sorular */
      var sb=el('h2',null,'2. Sorular');var si=el('span','gk-ilerleme');sb.appendChild(si);
      function soruSay(){si.textContent=cevaplanan+'/'+sorular.length}
      govde.appendChild(sb);
      var ETIKET={hal:'Hal sorusu',tur:'Fiil türü sorusu',yds:'YDS tipi soru',cumle:'Cümle sorusu',tamamlama:'Cümle tamamlama',
        ceviri_ru_tr:'Çeviri: Rusçadan Türkçeye',ceviri_tr_ru:'Çeviri: Türkçeden Rusçaya'};
      sorular.forEach(function(q,n){
        var kutu=el('div','gk-soru');
        kutu.appendChild(el('span','etiket',(n+1)+'. '+(ETIKET[q.alt]||'Soru')));
        if(q.yonerge)kutu.appendChild(el('p','yonerge',q.yonerge));
        var c=el('p','cumle',q.t);c.lang=(q.alt==='ceviri_tr_ru')?'tr':'ru';kutu.appendChild(c);
        var secDil=(q.alt==='ceviri_ru_tr')?'tr':'ru';
        if(q.h)kutu.appendChild(el('p','ceviri',q.h));
        var sec=el('div','secenek');sec.setAttribute('role','group');sec.setAttribute('aria-label','Seçenekler');
        var acik=el('p','aciklama');acik.hidden=true;
        (q.o||[]).forEach(function(s,i){
          var bt=el('button',null,String.fromCharCode(65+i)+') '+s);bt.type='button';bt.lang=secDil;
          bt.addEventListener('click',function(){
            var tumu=sec.querySelectorAll('button');
            [].forEach.call(tumu,function(x){x.disabled=true});
            tumu[q.a].classList.add('ok');
            if(i===q.a){dogru++;canli.textContent='Doğru.'}else{bt.classList.add('no');canli.textContent='Yanlış. Doğru cevap '+String.fromCharCode(65+q.a)+'.'}
            var parca=ikiCumle(q.w||'');
            acik.textContent=(i===q.a?'Doğru. ':'Doğru cevap '+String.fromCharCode(65+q.a)+'. ')+parca[0];
            if(parca[1]){
              var dv=el('span','devam',' '+parca[1]);dv.hidden=true;acik.appendChild(dv);
              var db=el('button','devam-dugme','Devamını oku');db.type='button';
              db.addEventListener('click',function(){dv.hidden=false;db.remove()});
              acik.appendChild(document.createTextNode(' '));acik.appendChild(db);
            }
            if(q.ders){acik.appendChild(document.createTextNode(' '));var a=el('a',null,'İlgili ders →');a.href=q.ders;acik.appendChild(a)}
            acik.hidden=false;cevaplanan++;soruSay();kontrol();
          });
          sec.appendChild(bt);
        });
        kutu.appendChild(sec);kutu.appendChild(acik);govde.appendChild(kutu);
      });
      soruSay();
      govde.appendChild(bitti);

      function kontrol(){
        if(acilan<kartlar.length||cevaplanan<sorular.length)return;
        var v3=oku(),ilk=!v3.gunler[b];
        if(ilk&&!yeniden){v3.gunler[b]={set:sira,dogru:dogru,toplam:sorular.length};yaz(v3)}
        ustuGuncelle();
        var h=seriHesapla(oku());
        bitti.innerHTML='';
        bitti.appendChild(el('p',null,(ilk&&!yeniden?'Bugünkü görev tamam! ':'Görevi yeniden çözdün. ')+sorular.length+' sorudan '+dogru+' tanesi doğru.'));
        bitti.appendChild(el('p',null,'Serin: '+h.seri+' gün. Yarın yeni görev seni bekliyor.'));
        var dg=el('div','dugmeler');
        var a1=el('a','dugme ana','Kartlarla devam et');a1.href='yds-calis.html';dg.appendChild(a1);
        var a2=el('a','dugme','Hazırlık yoluna dön');a2.href='yds-hazirlik.html';dg.appendChild(a2);
        bitti.appendChild(dg);bitti.hidden=false;canli.textContent='Bugünkü görev tamamlandı. Serin '+h.seri+' gün.';
      }
    }

    if(kayit){
      var on=el('div','gk-bitti');
      on.appendChild(el('p',null,'Bugünkü görevi bitirdin: '+kayit.toplam+' sorudan '+kayit.dogru+' tanesi doğru. Yarın yeni görev açılacak.'));
      var dg=el('div','dugmeler');
      var bt=el('button','dugme','Bugünkü görevi yeniden çöz');bt.type='button';
      bt.addEventListener('click',function(){on.remove();yeniden=true;kur();govde.hidden=false});
      dg.appendChild(bt);
      var a=el('a','dugme ana','Kartlarla devam et');a.href='yds-calis.html';dg.appendChild(a);
      on.appendChild(dg);
      kok.insertBefore(on,govde);govde.hidden=true;
    }else kur();
  }

  function basla(){
    var kok=document.getElementById('gunluk-uygulama');
    if(kok)uygulama(kok);
    ozetYaz();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',basla);else basla();
  window.DODO_GUNLUK_SERI=seriHesapla; /* sınama için */
})();
