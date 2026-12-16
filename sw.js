/* Dodo Sözlük çevrimdışı çalışma (service worker) v1. cevrimdisi.py üretir; elle değiştirmeyin. */
'use strict';
var SURUM = '35bc5027caa6';
var TEMEL = 'dodo-temel-' + SURUM;      /* sitenin görünüm dosyaları + çevrimdışı sayfası (her kurulumda yenilenir) */
var SAYFA = 'dodo-sayfa-v1';            /* ziyaret edilen sayfalar */
var DOSYA = 'dodo-dosya-v1';            /* ziyaret sırasında yüklenen öteki dosyalar */
var ARAMA = 'dodo-arama-v1';            /* arama dizini parçaları (ara-p) */
var BICIM = 'dodo-bicim-v1';            /* çekimli biçim dizini parçaları (ara-b) */
var LISTE = ["/", "/cevrimdisi.html", "/cevrimdisi.js", "/stil.css", "/dodo-ek.css", "/dodo-tema.css", "/dodo-ek.js", "/site.js", "/fonts/fonts.css", "/fontlar/fontlar.css", "/logo.png", "/favicon.ico", "/favicon-32.png", "/favicon-192.png", "/favicon-180.png", "/manifest.webmanifest", "/ikon-192.png", "/ikon-512.png", "/ana-ekran.js", "/ana-ekran.css", "/fonts/IBMPlexSans-cyrillic-ext.woff2", "/fonts/IBMPlexSans-cyrillic.woff2", "/fonts/IBMPlexSans-latin-ext.woff2", "/fonts/IBMPlexSans-latin.woff2", "/fonts/PTSerif-400-cyrillic-ext.woff2", "/fonts/PTSerif-400-cyrillic.woff2", "/fonts/PTSerif-400-latin-ext.woff2", "/fonts/PTSerif-400-latin.woff2", "/fonts/PTSerif-400i-cyrillic-ext.woff2", "/fonts/PTSerif-400i-cyrillic.woff2", "/fonts/PTSerif-400i-latin-ext.woff2", "/fonts/PTSerif-400i-latin.woff2", "/fonts/PTSerif-700-cyrillic-ext.woff2", "/fonts/PTSerif-700-cyrillic.woff2", "/fonts/PTSerif-700-latin-ext.woff2", "/fonts/PTSerif-700-latin.woff2", "/fontlar/Montserrat-700-cyrillic.woff2", "/fontlar/Montserrat-700-latin-ext.woff2", "/fontlar/Montserrat-700-latin.woff2", "/fontlar/Poppins-400-latin-ext.woff2", "/fontlar/Poppins-400-latin.woff2", "/fontlar/Poppins-500-latin-ext.woff2", "/fontlar/Poppins-500-latin.woff2", "/fontlar/Poppins-600-latin-ext.woff2", "/fontlar/Poppins-600-latin.woff2"];
var SINIR = {};
SINIR[SAYFA] = 400; SINIR[DOSYA] = 200; SINIR[BICIM] = 300;
var BEKLEME = 4000; /* ağ bu kadar milisaniyede yanıt vermezse kayıtlı sayfa gösterilir */

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(TEMEL).then(function (c) {
    return c.addAll(LISTE.map(function (u) { return new Request(u, { cache: 'reload' }); }));
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (adlar) {
    return Promise.all(adlar.filter(function (a) { return a.indexOf('dodo-temel-') === 0 && a !== TEMEL; })
      .map(function (a) { return caches.delete(a); }));
  }).then(function () { return self.clients.claim(); }));
});

function anahtar(url) { var u = new URL(url); return u.origin + u.pathname; }

function kirp(ad) {
  var sinir = SINIR[ad]; if (!sinir) return Promise.resolve();
  return caches.open(ad).then(function (c) {
    return c.keys().then(function (k) {
      var fazla = k.length - sinir; if (fazla <= 0) return;
      return Promise.all(k.slice(0, fazla).map(function (r) { return c.delete(r); }));
    });
  });
}

function kaydet(ad, istek, yanit) {
  if (!yanit || !yanit.ok || yanit.type !== 'basic' || yanit.redirected) return Promise.resolve();
  var kopya = yanit.clone();
  return caches.open(ad).then(function (c) { return c.put(anahtar(istek.url || istek), kopya); })
    .then(function () { return kirp(ad); }).catch(function () {});
}

function kayitliSayfa(istek) {
  var k = anahtar(istek.url);
  var adaylar = [k];
  if (/\/$/.test(k)) adaylar.push(k + 'index.html');
  if (/\/index\.html$/.test(k)) adaylar.push(k.replace(/index\.html$/, ''));
  var i = 0;
  function sonraki() {
    if (i >= adaylar.length) return Promise.resolve(undefined);
    var a = adaylar[i++];
    return caches.match(a, { ignoreSearch: true }).then(function (y) { return y || sonraki(); });
  }
  return sonraki();
}

function cevrimdisiSayfasi() {
  return caches.match('/cevrimdisi.html').then(function (y) {
    return y || new Response('<!doctype html><meta charset="utf-8"><title>Çevrimdışı</title><p>İnternet bağlantısı yok.</p>',
      { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  });
}

function sayfaGetir(e) {
  var istek = e.request;
  var ag = fetch(istek).then(function (y) {
    e.waitUntil(kaydet(SAYFA, istek, y));
    return y;
  });
  return new Promise(function (coz) {
    var bitti = false;
    function ver(y) { if (!bitti && y) { bitti = true; coz(y); } }
    var zaman = setTimeout(function () { kayitliSayfa(istek).then(ver); }, BEKLEME);
    ag.then(function (y) { clearTimeout(zaman); ver(y); }, function () {
      clearTimeout(zaman);
      kayitliSayfa(istek).then(function (y) { return y || cevrimdisiSayfasi(); }).then(ver);
    });
  });
}

function eskiyiVerYenile(e, ad) {
  var istek = e.request;
  var ag = fetch(istek).then(function (y) { e.waitUntil(kaydet(ad, istek, y)); return y; });
  ag.catch(function () {});
  return caches.match(anahtar(istek.url)).then(function (k) {
    if (k) { e.waitUntil(ag.catch(function () {})); return k; }
    return ag;
  });
}

self.addEventListener('fetch', function (e) {
  var istek = e.request;
  if (istek.method !== 'GET') return;
  var u = new URL(istek.url);
  if (u.origin !== self.location.origin) return;  /* sayaç gibi dış adreslere dokunulmaz */
  if (u.pathname === '/sw.js') return;
  if (istek.mode === 'navigate') { e.respondWith(sayfaGetir(e)); return; }
  if (u.pathname.indexOf('/ara-p/') === 0) { e.respondWith(eskiyiVerYenile(e, ARAMA)); return; }
  if (u.pathname.indexOf('/ara-b/') === 0) { e.respondWith(eskiyiVerYenile(e, BICIM)); return; }
  if (/\.(css|js|woff2|png|ico|webmanifest|json|svg|jpg|jpeg|webp)$/i.test(u.pathname)) {
    e.respondWith(eskiyiVerYenile(e, DOSYA)); return;
  }
});
