/* Dodo Sözlük: Bağ kontrolü → Çalışma rotam → Dersler bağlantısı (rota-ders v1, 16 Ara 2026).
   rota_ders.py üretir; elle değiştirmeyin (ders listesi dersler.html'den, sınav tarihleri rota.html'den gelir).
   Hiçbir yere veri gönderilmez: bağ sonucu (dodo-rota-v1), rota ayarı (dodo-rota-ayar) ve bitirilen dersler
   (tuya-tamamlanan-dersler-v1) yalnız bu tarayıcıdan okunur. Bu dosya kendi kaydını tutmaz. */
(function(){
'use strict';
var DERSLER=[{"s": "sozcuk-turleri", "no": "1.1", "ad": "Sözcük türleri: Rusçada ve Türkçede", "b": ["kel"], "t": true}, {"s": "ismin-cinsi", "no": "1.2", "ad": "İsmin cinsi: eril, dişil, nötr; canlı ve cansız", "b": ["ark"], "t": true}, {"s": "sifat-uyumu", "no": "1.3", "ad": "Sıfat isme uyar", "b": ["ark"], "t": true}, {"s": "cogul", "no": "1.4", "ad": "Çoğul: isim ve sıfat", "b": ["ark"], "t": true}, {"s": "kisi-zamirleri", "no": "1.5", "ad": "Kişi zamirleri: Rusçada üç tane “o” var", "b": ["ark"], "t": true}, {"s": "fiil-cekimi", "no": "1.6", "ad": "Fiil ve kişi ekleri", "b": ["saa"], "t": true}, {"s": "hal-sistemi", "no": "2.1", "ad": "Hal sistemi: altı hal ve Türkçe ekler", "b": ["ark"], "t": true}, {"s": "yalin-hal", "no": "2.2", "ad": "Yalın hal (И.п.): sözlükteki biçim", "b": ["ark"], "t": true}, {"s": "ozne-uyumu", "no": "2.3", "ad": "Fiil ve sıfat özneye uyar", "b": ["saa", "ark"], "t": false}, {"s": "yalin-hal-kaliplari", "no": "2.4", "ad": "Yalın halle kurulan kalıplar: э́то, у меня́ есть, мне нра́вится", "b": ["ark"], "t": true}, {"s": "iyelik-zamirleri", "no": "2.5", "ad": "İyelik zamirleri: мой, твой, его́… ve чей?", "b": ["ark"], "t": true}, {"s": "bulunma-hali", "no": "3.1", "ad": "Bulunma hali (П.п.): her zaman edatla", "b": ["ark"], "t": true}, {"s": "bulunma-hali-ekleri", "no": "3.2", "ad": "Bulunma hali ekleri: isim, sıfat, zamir", "b": ["ark"], "t": true}, {"s": "bulunma-hali-fiilleri", "no": "3.3", "ad": "Bulunma hali isteyen fiiller", "b": ["ark"], "t": false}, {"s": "bulunma-hali-anlamlari", "no": "3.4", "ad": "Bulunma halinin anlamları: yer, zaman, konu, taşıt, giysi", "b": ["ark"], "t": false}, {"s": "gecmis-zaman", "no": "3.5", "ad": "Geçmiş zaman: kişiye değil cinse bakar", "b": ["saa"], "t": true}, {"s": "basit-cumle", "no": "3.6", "ad": "Basit cümle: özne, yüklem ve tümleçler", "b": ["zin"], "t": true}, {"s": "belirtme-hali-ekleri", "no": "4.1", "ad": "Belirtme hali (В.п.): ekler, canlı ve cansız", "b": ["ark"], "t": true}, {"s": "belirtme-hali-fiilleri", "no": "4.2", "ad": "Belirtme hali isteyen fiiller ve edatsız kalıplar", "b": ["ark"], "t": false}, {"s": "hareket-fiilleri-v-na", "no": "4.3", "ad": "Hareket fiilleri + в / на: nerede mi, nereye mi?", "b": ["ark", "saa"], "t": false}, {"s": "za-cherez", "no": "4.4", "ad": "за ve че́рез: köşeyi dönmek, karşıya geçmek", "b": ["ark", "saa"], "t": false}, {"s": "yer-zarflari", "no": "4.5", "ad": "Yer zarfları: oraya mı, orada mı?", "b": ["kel"], "t": false}, {"s": "nesneli-cumleler", "no": "4.6", "ad": "Nesneli cümleler: kim kimi seviyor?", "b": ["ark"], "t": true}, {"s": "gelecek-zaman", "no": "4.7", "ad": "Gelecek zaman: бу́ду + mastar", "b": ["saa"], "t": true}, {"s": "ilgi-hali-ekleri", "no": "5.1", "ad": "İlgi hali (Р.п.): ekler", "b": ["ark"], "t": true}, {"s": "ilgi-hali-anlamlari", "no": "5.2", "ad": "İlgi halinin anlamları: aitlik, miktar, yokluk, sayı", "b": ["ark"], "t": false}, {"s": "nereden-iz-s-ot", "no": "5.3", "ad": "Nereden? из, с, от; до ve у", "b": ["ark"], "t": false}, {"s": "birlesik-cumle", "no": "5.4", "ad": "İki yüklemli cümle: bağlaçlı ve bağlaçsız", "b": ["zin"], "t": false}, {"s": "baglaclar-i-a-no", "no": "5.5", "ad": "Eşit parçaları bağlayan bağlaçlar: и, а, но, и́ли, то… то", "b": ["zin"], "t": false}, {"s": "yonelme-hali-ekleri", "no": "6.1", "ad": "Yönelme hali (Д.п.): ekler", "b": ["ark"], "t": true}, {"s": "yonelme-hali-anlamlari", "no": "6.2", "ad": "Yönelme halinin anlamları: alıcı, yaş, “bana soğuk”, по", "b": ["ark"], "t": false}, {"s": "yonelme-hali-fiilleri", "no": "6.3", "ad": "Yönelme hali isteyen fiiller ve к + kişi", "b": ["ark"], "t": false}, {"s": "yan-cumleler", "no": "6.4", "ad": "Yan cümleli cümle: что, что́бы, потому́ что, когда́, е́сли", "b": ["zin"], "t": false}, {"s": "soru-sozcuklu-yan-cumle", "no": "6.5", "ad": "Soru sözcükleriyle kurulan yan cümleler: кто, где, кому́…", "b": ["zin"], "t": false}, {"s": "arac-hali-ekleri", "no": "7.1", "ad": "Araç hali (Т.п.): ekler", "b": ["ark"], "t": true}, {"s": "arac-hali-anlamlari", "no": "7.2", "ad": "Araç halinin anlamları: с ile birlikte, edatsız araç", "b": ["ark"], "t": false}, {"s": "fiil-turleri", "no": "8.1", "ad": "Bitti mi, sürüyor muydu? Fiil türleri (вид)", "b": ["saa"], "t": false}, {"s": "gelecek-zaman-iki-tur", "no": "8.2", "ad": "Gelecek zaman: бу́ду чита́ть mı, прочита́ю mı?", "b": ["saa"], "t": false}, {"s": "on-ekli-fiiller", "no": "8.3", "ad": "Ön ekler fiilin anlamını değiştirir: girmek, çıkmak, uğramak…", "b": ["kel", "saa"], "t": false}, {"s": "fiilimsiler", "no": "9.1", "ad": "Fiilden türeyen biçimler: ortaç ve zarf-fiil", "b": ["saa"], "t": false}, {"s": "zarf-fiil", "no": "9.2", "ad": "Zarf-fiil (дееприча́стие): okurken, okuyup", "b": ["saa"], "t": false}, {"s": "ortac", "no": "9.3", "ad": "Ortaç (прича́стие) ve ortaç öbeği", "b": ["saa", "ark"], "t": false}, {"s": "sya-fiiller", "no": "10.1", "ad": "-ся'lı fiiller: yıkanmak, buluşmak, başlamak", "b": ["saa"], "t": false}, {"s": "etken-edilgen", "no": "10.2", "ad": "Etken ve edilgen çatı: стро́ит / стро́ится / постро́ен", "b": ["saa", "ayn"], "t": false}, {"s": "kotoryy", "no": "10.3", "ad": "кото́рый ile kurulan yan cümleler: okuduğum kitap", "b": ["ark", "zin"], "t": false}, {"s": "turemis-edatlar", "no": "11.1", "ad": "Edatlar: basit ve türemiş (в тече́ние, несмотря́ на…)", "b": ["ark"], "t": false}, {"s": "baglac-turleri", "no": "11.2", "ad": "Bağlaçlar: basit, çok sözcüklü ve bitişik", "b": ["zin"], "t": false}, {"s": "ikili-baglaclar", "no": "11.3", "ad": "İkili bağlaçlar: и… и, ни… ни, не то́лько… но и", "b": ["zin"], "t": false}, {"s": "parcaciklar", "no": "11.4", "ad": "Parçacıklar: -то, -нибудь, кое-, -ка; бы, же, ли", "b": ["kel", "zin"], "t": false}, {"s": "ne-ni", "no": "11.5", "ad": "не ve ни: olumsuzluk ve vurgu", "b": ["kel", "zin"], "t": false}, {"s": "karsilastirma", "no": "11.6", "ad": "Karşılaştırma: ста́рше, бо́лее, са́мый", "b": ["kel", "ark"], "t": false}, {"s": "svoy-donuslu-iyelik", "no": "12.1", "ad": "свой ve его́ / её / их — 'Kendi' Tuzağı", "b": ["ark"], "t": false}, {"s": "kisa-sifatlar-hal-yonetimi", "no": "12.2", "ad": "Kısa Sıfatlar ve Hal Yönetimleri (дово́лен, уве́рен, бога́т)", "b": ["ark"], "t": false}, {"s": "emir-kipi-ve-fiil-turu", "no": "12.3", "ad": "Emir Kipi, Fiil Türü Seçimi ve пусть / дава́йте", "b": ["saa"], "t": false}, {"s": "sayilar-ve-topluluk-sayilari", "no": "13.1", "ad": "Sayıların Hal Çekimi ve Topluluk Sayıları (дво́е, тро́е, о́ба/о́бе)", "b": ["ark"], "t": false}, {"s": "akademik-karsitlik-sonuc-baglaclari", "no": "13.2", "ad": "Akademik Karşıtlık ve Sonuç Bağlaçları (одна́ко, тем не ме́нее, сле́довательно)", "b": ["zin", "oku"], "t": false}, {"s": "neden-amac-kosul-odun-baglaclari", "no": "13.3", "ad": "Neden, Amaç, Koşul ve Ödün Bağlaçları (ввиду́ того́ что, при усло́вии что)", "b": ["zin"], "t": false}, {"s": "sart-kipi-esli-by", "no": "14.1", "ad": "Gerçek dışı koşul: е́сли бы … бы", "b": ["zin", "ayn"], "t": false}, {"s": "emir-kipiyle-kosul", "no": "14.2", "ad": "Emir kipiyle koşul: Не будь …, … бы", "b": ["zin", "saa"], "t": false}, {"s": "kak-by-ne", "no": "14.3", "ad": "Endişe bildiren как бы не: “ya … diye”", "b": ["zin"], "t": false}, {"s": "kak-budto-chem-tem", "no": "14.4", "ad": "Benzetme ve orantı: как бу́дто, как е́сли бы, чем … тем", "b": ["zin"], "t": false}, {"s": "yds-taktik-cloze-bosluk", "no": "15.1", "ad": "YDS Taktik Atölyesi 1 — Cloze Test ve Boşluk Doldurma", "b": ["zin", "kel"], "t": false}, {"s": "yds-taktik-cumle-tamamlama-ceviri", "no": "15.2", "ad": "YDS Taktik Atölyesi 2 — Cümle Tamamlama ve Çeviri", "b": ["ayn", "zin"], "t": false}, {"s": "yds-taktik-yakin-anlam-diyalog", "no": "15.3", "ad": "YDS Taktik Atölyesi 3 — Yakın Anlam ve Diyalog Tamamlama", "b": ["ayn", "oku"], "t": false}, {"s": "yds-taktik-paragraf-okuma", "no": "15.4", "ad": "YDS Taktik Atölyesi 4 — Paragraf, Anlamı Bozan Cümle ve Okuma", "b": ["oku"], "t": false}];
var EX=[
  {id:'2027-1',ad:'2027 YDS/1',t:[2027,3,28],bas:'3–11 Şubat 2027 (geç başvuru 18 Şubat)'},
  {id:'2027-2',ad:'2027 YDS/2',t:[2027,11,21],bas:'5–13 Ekim 2027 (geç başvuru 20 Ekim)'}
];
var BAG=[
  {k:'kel',ad:'Kelime',n:8},
  {k:'ark',ad:'Arkadaş',n:7},
  {k:'saa',ad:'Saat',n:7},
  {k:'zin',ad:'Zincir',n:23},
  {k:'ayn',ad:'Ayna',n:10},
  {k:'oku',ad:'Okuma',n:25}
];
var MULT={kopuk:30,gevsek:14,saglam:4};
var AD={kel:'Kelime',ark:'Arkadaş',saa:'Saat',zin:'Zincir',ayn:'Ayna',oku:'Okuma'};
var DURUM_AD={kopuk:'kopuk',gevsek:'gevşek',saglam:'sağlam'};
var RANK={kopuk:0,gevsek:1,saglam:2};
var AY=['Oca','Şub','Mar','Nis','May','Haz','Tem','Ağu','Eyl','Eki','Kas','Ara'];
var AYUZUN=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
var ROZET={once:'Önce bunu',gerekli:'Senin için',biliyor:'Biliyorsun',temel:'Temel · biliyorsun'};

function oku(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function bugun(){var d=new Date();return new Date(d.getFullYear(),d.getMonth(),d.getDate())}
function exTarih(e){return new Date(e.t[0],e.t[1]-1,e.t[2])}
function kisaTarih(d){return d.getDate()+' '+AY[d.getMonth()]}
function link(d,kok){return (kok?'/':'')+'ders/'+d.s+'.html'}
function dersAdi(d){return '<span class="rd-no">'+esc(d.no)+'</span> '+esc(d.ad)}

/* Bağ verisi: bağ kontrolü ya da deneme sınavı yazdıysa ya da kullanıcı rotada kendi tahminini seçtiyse. */
function rotaVerisi(){
  var k=oku('dodo-rota-v1');if(!k||!k.bag||typeof k.bag!=='object')return null;
  var bag={},say=0,hepsiGevsek=true;
  for(var b in AD){var s=k.bag[b];if(RANK[s]!=null)say++;else s='gevsek';bag[b]=s;if(s!=='gevsek')hepsiGevsek=false}
  if(!say)return null;
  /* Rotanın hiç dokunulmamış varsayılanı (her şey gevşek, kaynak yok) gerçek bir bilgi değildir */
  if(!k.kaynak&&hepsiGevsek)return null;
  return {bag:bag,kaynak:k.kaynak||null,tarih:k.tarih||null,deneme:k.deneme||null};
}
function bitenler(){var l=oku('tuya-tamamlanan-dersler-v1');return Array.isArray(l)?l:[]}

function dersDurumu(d,bag,yeni){
  if(!d.b||!d.b.length)return null;
  if(d.t&&!yeni)return 'temel';
  var en='saglam';
  d.b.forEach(function(k){var s=bag[k]||'gevsek';if(RANK[s]<RANK[en])en=s});
  if(yeni)return en==='saglam'?'biliyor':'gerekli';  /* yeni başlayanda sıra zaten ders sırası: hepsi "Senin için" */
  return en==='kopuk'?'once':en==='gevsek'?'gerekli':'biliyor';
}
/* Dersin gerekçesi: en zayıf bağı */
function gerekce(d,bag){
  var en=null;(d.b||[]).forEach(function(k){if(!en||RANK[bag[k]]<RANK[bag[en]])en=k});return en;
}

function haftalar(kalan,bag,yeni){
  if(!EX||!EX.length)return null;
  var ayar=oku('dodo-rota-ayar')||{};
  var t0=bugun();
  var ex=null;for(var i=0;i<EX.length;i++)if(EX[i].id===ayar.ex)ex=EX[i];
  if(!ex){for(i=0;i<EX.length;i++)if(exTarih(EX[i])>t0){ex=EX[i];break}}
  if(!ex)ex=EX[EX.length-1];
  var ed=exTarih(ex),gun=Math.round((ed-t0)/864e5);
  if(gun<=0)return null;
  var hafta=Math.max(1,Math.ceil(gun/7)),saat=+ayar.hrs||8;
  var need=BAG.map(function(b){return {k:b.k,st:bag[b.k],h:b.n/16*MULT[bag[b.k]]}});
  var weak=need.filter(function(b){return b.st!=='saglam'}).sort(function(a,b){return RANK[a.st]-RANK[b.st]||b.h-a.h});
  var p1=Math.max(1,Math.round(hafta*.4)),p2=Math.round(hafta*.35);
  var H=[];
  for(var w=0;w<hafta;w++){
    var s=new Date(t0);s.setDate(s.getDate()+w*7);var en=new Date(s);en.setDate(en.getDate()+6);if(en>=ed)en.setTime(ed-864e5);
    var son=w===hafta-1&&hafta>2,odak=null,pay;
    if(son)pay=0;
    else if(w<p1){pay=.5;odak=(weak.length?weak[w%weak.length]:need[w%need.length]).k}
    else if(w<p1+p2)pay=.35;
    else pay=.2;
    H.push({no:w+1,bas:s,bit:en,son:son,odak:odak,kap:son?0:Math.max(1,Math.floor(saat*pay)),dersler:[]});
  }
  /* Bütün dersler sınavdan önce bitsin: gerekirse ilk evrelerin haftalarına ders eklenir */
  var aday=H.filter(function(h,j){return !h.son&&j<p1+p2});if(!aday.length)aday=H.filter(function(h){return !h.son});
  if(!aday.length)aday=H;
  var top=H.reduce(function(t,h){return t+h.kap},0);i=0;
  while(top<kalan.length){aday[i%aday.length].kap++;top++;i++}
  var havuz=kalan.slice();
  H.forEach(function(h){
    if(!yeni&&h.odak){for(var j=0;j<havuz.length&&h.dersler.length<h.kap;){if(havuz[j].d.b.indexOf(h.odak)!==-1)h.dersler.push(havuz.splice(j,1)[0]);else j++}}
    while(h.dersler.length<h.kap&&havuz.length)h.dersler.push(havuz.shift());
  });
  var enCok=H.reduce(function(m,h){return Math.max(m,h.dersler.length)},0);
  return {H:H,ex:ex,saat:saat,sikisik:enCok>saat*.7,enCok:enCok};
}

function hesapla(){
  var r=rotaVerisi();if(!r)return null;
  var bag=r.bag,kop=0;for(var b in bag)if(bag[b]==='kopuk')kop++;
  var yeni=kop>=3||(bag.ark==='kopuk'&&bag.saa==='kopuk');
  var biten=bitenler();
  var L=DERSLER.map(function(d,i){return {d:d,i:i,st:dersDurumu(d,bag,yeni),bitti:biten.indexOf(d.s)!==-1}});
  var gerek=L.filter(function(x){return x.st==='once'||x.st==='gerekli'});
  var sira=yeni?gerek.slice():gerek.filter(function(x){return x.st==='once'}).concat(gerek.filter(function(x){return x.st==='gerekli'}));
  var kalan=sira.filter(function(x){return !x.bitti});
  var P=haftalar(kalan,bag,yeni);
  var akis=P?P.H.reduce(function(a,h){return a.concat(h.dersler)},[]):kalan;
  /* Ders sırası: biten dersler başta, kalanlar haftalık plandaki sırayla */
  var tamSira=sira.filter(function(x){return x.bitti}).concat(akis);
  var bilinen=L.filter(function(x){return x.st==='biliyor'||x.st==='temel'}).length;
  return {r:r,bag:bag,yeni:yeni,L:L,gerek:gerek,once:gerek.filter(function(x){return x.st==='once'}).length,
    kalan:akis,sira:tamSira,P:P,bilinen:bilinen,siradaki:akis[0]||null};
}

function buyuk(t){return t.replace(/^./,function(c){return c.toUpperCase()})}
function ozetCumlesi(H){
  var n=DERSLER.length;
  if(!H.gerek.length)return 'bütün derslerin konusunu biliyorsun.';
  if(!H.bilinen)return 'bütün '+n+' ders senin için.';
  return n+' dersten <b>'+H.bilinen+'</b> tanesini biliyorsun, <b>'+H.gerek.length+'</b> ders senin için'+(H.once?' (<b>'+H.once+'</b> tanesi öncelikli)':'')+'.';
}
function yogunluk(H){return 'Haftada '+H.P.enCok+' ders düşüyor; seçtiğin saate göre yoğun. Haftalık saati artırmayı, sonraki sınav oturumunu seçmeyi'+(H.once?' ya da önce "Önce bunu" işaretli dersleri bitirmeyi':'')+' düşünebilirsin.'}
function kaynakMetni(r){
  var t='';
  if(r.tarih){var p=r.tarih.split('-');if(p.length===3)t=(+p[2])+' '+AYUZUN[(+p[1])-1]+' tarihli '}
  if(r.kaynak==='kontrol')return t+'bağ kontrolüne göre';
  if(r.kaynak==='deneme')return t+'deneme sınavına göre';
  return 'rotada seçtiğin bağ durumuna göre';
}

var cssKondu=false;
function css(){
  if(cssKondu)return;cssKondu=true;
  var s=document.createElement('style');s.id='rota-ders-v1-stil';
  s.textContent='.rd-kutu{background:var(--paper);border:1px solid var(--line);border-radius:14px;padding:14px 16px;margin:14px 0 18px}'+
  '.rd-kutu h2{font-size:19px;margin:0 0 6px}.rd-kutu p{margin:6px 0}.rd-kutu .dugme{margin:6px 0}'+
  '.rd-kutu h3{font-size:15px;margin:14px 0 4px}.rd-kutu h3 small{font-weight:400;color:var(--muted);margin-left:6px}'+
  '.rd-kutu ol{margin:4px 0 0;padding-left:1.4em}.rd-kutu li{margin:3px 0}.rd-kutu details{margin-top:8px}.rd-kutu summary{cursor:pointer;font-weight:600}'+
  '.rd-no{color:var(--muted);font-size:.85em}.rd-ok,.rd-ok a{color:var(--muted)}.rd-ok a{text-decoration:line-through}'+
  '.rd-rozet{display:inline-block;font-size:11px;line-height:1.5;font-weight:600;padding:1px 8px;border-radius:999px;margin-left:8px;white-space:nowrap;align-self:center;font-family:var(--ui)}'+
  '.rd-once{background:var(--accent-soft);color:var(--accent);border:1px solid var(--accent)}'+
  '.rd-gerekli{background:var(--blue-soft);color:var(--blue);border:1px solid var(--blue)}'+
  '.rd-biliyor,.rd-temel{background:transparent;color:var(--muted);border:1px solid var(--line)}'+
  'li.rd-bilinen>a{opacity:.7}'+
  '.rd-not{border:1px solid var(--line);border-left:4px solid var(--blue);background:var(--paper);border-radius:10px;padding:10px 14px;margin:12px 0;font-size:15px}'+
  '.rd-not.rd-n-once{border-left-color:var(--accent)}.rd-not p{margin:4px 0}'+
  '.rd-hafta{margin-top:10px;padding-top:8px;border-top:1px dashed var(--line);font-size:14px}.rd-hafta b{font-size:13px}'+
  '.rd-hafta ol{margin:4px 0 0;padding-left:1.4em}.rd-hafta li{margin:2px 0}';
  document.head.appendChild(s);
}
function dersSatiri(x,kok){
  var d=x.d;return '<li'+(x.bitti?' class="rd-ok"':'')+'><a href="'+link(d,kok)+'">'+dersAdi(d)+'</a>'+(x.bitti?' ✓':'')+'</li>';
}

/* 1) Dersler sayfası */
function derslerSayfasi(){
  var linkler=document.querySelectorAll('a[data-ders-slug]');if(!linkler.length)return;
  css();
  var H=hesapla(),yer=document.getElementById('ders-ilerleme-ozet');
  var kutu=document.createElement('div');kutu.className='rd-kutu';kutu.id='rd-ders-kutu';
  if(yer)yer.parentNode.insertBefore(kutu,yer);else linkler[0].closest('.block').insertBefore(kutu,linkler[0].closest('.d-unite'));
  if(!H){
    kutu.innerHTML='<h2>Bildiğin konuları baştan çalışma</h2><p>Önce <a href="bag-kontrolu.html">Bağ kontrolünü</a> yap (6 durak, yaklaşık 10 dakika). Sonuca göre dersler sana özel sıralanır: bildiğin konular "Biliyorsun" diye işaretlenir ve atlanır, eksik olduğun konular öne gelir.</p><p><a class="dugme ana" href="bag-kontrolu.html">Bağ kontrolüne başla</a></p>';
    return;
  }
  var durum={};H.L.forEach(function(x){durum[x.d.s]=x});
  linkler.forEach(function(a){
    var x=durum[a.getAttribute('data-ders-slug')];if(!x||!x.st)return;
    var r=document.createElement('span');r.className='rd-rozet rd-'+x.st;r.textContent=ROZET[x.st];a.appendChild(r);
    if(x.st==='biliyor'||x.st==='temel')a.parentNode.classList.add('rd-bilinen');
  });
  var h='<h2>Senin ders sıran</h2><p>'+esc(buyuk(kaynakMetni(H.r)))+': '+ozetCumlesi(H)+'</p>';
  if(H.yeni)h+='<p>Bağlarının çoğu kopuk çıktığı için temel derslerden başlaman iyi olur; sıran ders sırasını izler.</p>';
  if(H.siradaki)h+='<p><a class="dugme ana" href="'+link(H.siradaki.d)+'">Sıradaki dersin: '+esc(H.siradaki.d.no)+' '+esc(H.siradaki.d.ad)+' →</a></p>';
  else if(H.gerek.length)h+='<p><b>Senin için ayrılan bütün dersleri bitirdin.</b> Ağırlığı <a href="deneme-sinavi.html">deneme sınavlarına</a> ver.</p>';
  else h+='<p><b>Bütün bağların sağlam çıktı.</b> Derslerden yalnız istediğine göz at; ağırlık <a href="deneme-sinavi.html">deneme sınavlarında</a>.</p>';
  if(H.P&&H.kalan.length){
    var hs=H.P.H.filter(function(w){return w.dersler.length});
    var parca=function(w){return '<h3>'+w.no+'. hafta<small>'+kisaTarih(w.bas)+' – '+kisaTarih(w.bit)+(w.odak&&!H.yeni?' · ağırlık: '+AD[w.odak]:'')+'</small></h3><ol>'+w.dersler.map(function(x){return dersSatiri(x)}).join('')+'</ol>'};
    h+=hs.slice(0,2).map(parca).join('');
    if(hs.length>2)h+='<details><summary>Bütün planı göster ('+hs.length+' hafta)</summary>'+hs.slice(2).map(parca).join('')+'</details>';
    h+='<p class="hint">Her ders yaklaşık 1 saat. Haftalar, <a href="rota.html">Çalışma rotam</a> sayfasında seçtiğin sınav ve haftalık saate göre ('+H.P.saat+' saat) dağıldı.'+
      (H.P.sikisik?' '+yogunluk(H):'')+'</p>';
  }else if(H.kalan.length){
    h+='<ol>'+H.kalan.map(function(x){return dersSatiri(x)}).join('')+'</ol>';
  }
  h+='<p class="hint">"Biliyorsun" işaretli derslere istediğin zaman tekrar için girebilirsin. Bağlarını <a href="bag-kontrolu.html">yeniden kontrol ederek</a> ya da rotada elle değiştirerek sıranı güncelleyebilirsin.</p>';
  kutu.innerHTML=h;
  /* Telefonda üniteler kapalı başlar: sıradaki dersin ünitesini aç */
  if(H.siradaki){var a=document.querySelector('a[data-ders-slug="'+H.siradaki.d.s+'"]');var u=a&&a.closest('.d-unite');
    if(u&&u.classList.contains('kapali')){u.classList.remove('kapali');var h2=u.querySelector('h2');if(h2)h2.setAttribute('aria-expanded','true')}}
}

/* 2) Ders sayfası */
function dersSayfasi(){
  var btn=document.getElementById('btn-ders-tamamla');if(!btn)return;
  var slug=btn.getAttribute('data-slug');
  var art=btn.closest('article')||document.querySelector('article.ders');if(!art)return;
  if(!hesapla())return;
  css();
  var ust=document.createElement('div');ust.className='rd-not';ust.id='rd-ust';
  var lead=art.querySelector('.lead');if(lead)lead.parentNode.insertBefore(ust,lead.nextSibling);else art.insertBefore(ust,art.firstChild);
  var alt=document.createElement('div');alt.className='rd-not';alt.id='rd-alt';
  var gez=art.querySelector('nav.d-gez');if(gez)gez.parentNode.insertBefore(alt,gez);else art.appendChild(alt);
  function ciz(){
    var H=hesapla();if(!H){ust.hidden=alt.hidden=true;return}
    var x=null;H.L.forEach(function(y){if(y.d.s===slug)x=y});
    var sonraki=null;H.kalan.forEach(function(y){if(!sonraki&&y.d.s!==slug)sonraki=y});
    var sl=sonraki?'<a href="'+link(sonraki.d,true)+'">'+esc(sonraki.d.no)+' '+esc(sonraki.d.ad)+'</a>':null;
    var u='';ust.className='rd-not';
    if(x&&x.st){
      var g=gerekce(x.d,H.bag),yer=0;H.sira.forEach(function(y,i){if(y.d.s===slug)yer=i+1});
      if(x.st==='biliyor'||x.st==='temel'){
        u='<p><b>'+(x.st==='temel'?'Bu temel bir konu ve sen bunu biliyorsun':'Bu konuyu biliyorsun')+'.</b> '+(x.st==='temel'?'Bağlarının çoğu sağlam ya da gevşek çıktı; temel dersler senin için yalnız tekrar.':esc(buyuk(kaynakMetni(H.r)))+' '+AD[g]+' bağın sağlam.')+' İstersen tekrar için oku'+(sl?'; istersen sıradaki dersine geç: '+sl+'.':'.')+'</p>';
      }else{
        if(x.st==='once')ust.className='rd-not rd-n-once';
        u='<p><b>'+(x.st==='once'?'Bu ders rotanda öncelikli':'Bu ders rotanda var')+'.</b> '+AD[g]+' bağın '+DURUM_AD[H.bag[g]]+' çıktı.'+(yer?' Ders sırandaki yeri: '+yer+' / '+H.sira.length+'.':'')+'</p>';
      }
    }
    ust.innerHTML=u;ust.hidden=!u;
    if(sl)alt.innerHTML='<p><b>Rotana göre sıradaki ders:</b> '+sl+' →</p><p class="hint" style="margin:0"><a href="/dersler.html">Ders sıranın tamamı</a></p>';
    else if(H.gerek.length)alt.innerHTML='<p><b>Senin için ayrılan bütün dersleri bitirdin.</b> Ağırlığı <a href="/deneme-sinavi.html">deneme sınavlarına</a> ver.</p>';
    else alt.innerHTML='<p>Bütün bağların sağlam: derslerden yalnız istediğine göz at. <a href="/deneme-sinavi.html">Deneme sınavları</a></p>';
  }
  ciz();
  /* "Dersi tamamladım"a basılınca (ders.js kaydı yazdıktan sonra) sıradaki ders güncellenir */
  btn.addEventListener('click',function(){setTimeout(ciz,0)});
}

/* 3) Çalışma rotam: her haftaya o haftanın dersleri eklenir */
function rotaSayfasi(){
  var out=document.getElementById('out');
  if(!out||!document.getElementById('bags')||!document.getElementById('hrs'))return;
  css();
  function ciz(){
    if(out.querySelector('#rd-rota'))return;
    var H=hesapla();if(!H)return;
    var ozet=document.createElement('div');ozet.className='rd-kutu';ozet.id='rd-rota';
    var h='<h2>Ders planın</h2><p>'+esc(buyuk(kaynakMetni(H.r)))+': '+ozetCumlesi(H)+(H.bilinen&&H.gerek.length?' Bildiğin dersler plana girmez.':'')+'</p>';
    if(H.siradaki)h+='<p><a class="dugme ana" href="'+link(H.siradaki.d)+'">Sıradaki dersin: '+esc(H.siradaki.d.no)+' '+esc(H.siradaki.d.ad)+' →</a></p>';
    else if(H.gerek.length)h+='<p><b>Senin için ayrılan bütün dersleri bitirdin.</b> Kalan saatini deneme ve tekrara ver.</p>';
    else h+='<p><b>Bütün bağların sağlam.</b> Derslerden yalnız istediğine göz at; ağırlık denemelerde.</p>';
    if(H.P&&H.P.sikisik)h+='<p class="hint">'+yogunluk(H)+'</p>';
    if(H.kalan.length)h+='<p class="hint">Dersler aşağıda haftalara dağıldı; her ders yaklaşık 1 saat. <a href="dersler.html">Ders sıranın tamamı</a></p>';
    ozet.innerHTML=h;
    var nums=out.querySelector('.nums');if(nums)nums.parentNode.insertBefore(ozet,nums.nextSibling);else out.insertBefore(ozet,out.firstChild);
    var satir=out.querySelectorAll('.line .st:not(.end)');
    if(H.P&&satir.length===H.P.H.length){
      H.P.H.forEach(function(w,i){
        var d=document.createElement('div');d.className='rd-hafta';
        if(w.dersler.length)d.innerHTML='<b>Bu haftanın dersleri:</b><ol>'+w.dersler.map(function(x){return dersSatiri(x)}).join('')+'</ol>';
        else d.innerHTML='<b>Bu hafta yeni ders yok:</b> saatini soru, kart ve tekrara ver.';
        satir[i].appendChild(d);
      });
    }else if(H.kalan.length){
      ozet.insertAdjacentHTML('beforeend','<ol>'+H.kalan.map(function(x){return dersSatiri(x)}).join('')+'</ol>');
    }
  }
  new MutationObserver(ciz).observe(out,{childList:true});
  ciz();
}

/* 4) Bağ kontrolü bitince: derslerin de sıralandığını söyle */
function bagSayfasi(){
  var res=document.getElementById('res');if(!res||!document.getElementById('test'))return;
  css();
  function ekle(){
    if(res.hidden||res.querySelector('#rd-bk'))return;var cta=res.querySelector('.cta');if(!cta)return;
    var d=document.createElement('div');d.className='cta';d.id='rd-bk';
    d.innerHTML='<span>Dersler de bu sonuca göre sıralandı: bildiğin konular atlanır, eksik olduğun konular öne gelir.</span><a href="dersler.html">Ders sıramı gör</a>';
    cta.parentNode.insertBefore(d,cta.nextSibling);
  }
  new MutationObserver(ekle).observe(res,{childList:true,attributes:true,attributeFilter:['hidden']});
}

/* 5) Hazırlık yolu: ders adımında sıradaki ders */
function hazirlikSayfasi(){
  var p=document.querySelector('[data-durum=ders]');if(!p)return;
  var H=hesapla();if(!H)return;
  var t=p.textContent?p.textContent+' ':'';
  p.innerHTML=esc(t)+esc(buyuk(kaynakMetni(H.r)))+' '+H.gerek.length+' ders senin için.'+
    (H.siradaki?' Sıradaki dersin: <a href="'+link(H.siradaki.d)+'">'+esc(H.siradaki.d.no)+' '+esc(H.siradaki.d.ad)+'</a>.':'');
}

function basla(){
  try{derslerSayfasi()}catch(e){}
  try{dersSayfasi()}catch(e){}
  try{rotaSayfasi()}catch(e){}
  try{bagSayfasi()}catch(e){}
  try{hazirlikSayfasi()}catch(e){}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',basla);else basla();
})();
