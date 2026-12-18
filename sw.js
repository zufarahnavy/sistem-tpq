/* Service worker — Sistem Monitoring Santri
 * Berkas ini DIBUAT OTOMATIS saat build (lihat vite.config.js). Jangan diedit di dist/.
 * - Aset statis ber-hash: cache dulu (instan), disegarkan di latar.
 * - Halaman (navigasi): jaringan dulu, cadangan cache saat offline.
 * - config.js: selalu diambil dari jaringan; salinan cache hanya dipakai saat offline.
 * - Panggilan API Apps Script & foto luar: TIDAK PERNAH disimpan di cache.
 */
var AWALAN = 'nj-santri-';
var VERSI = AWALAN + '1.2.0-mxsg57mm';
var INTI = ["./","./index.html","./manifest.webmanifest","./aset/logo-emblem-256.webp","./aset/logo-full.webp","./aset/icon-192.png","./assets/plus-jakarta-sans-latin-wght-normal-eXO_dkmS.woff2","./assets/plus-jakarta-sans-latin-ext-wght-normal-DmpS2jIq.woff2","./assets/plus-jakarta-sans-vietnamese-wght-normal-qRpaaN48.woff2","./assets/react-bpmjPg9_.js","./assets/index-DQLvE9qE.js","./assets/santri-p6HVcB-S.js","./assets/KelasKamar-UTZltqep.js","./assets/Pengguna-DFrkRHm2.js","./assets/KartuSandi-B7RpZrHV.js","./assets/TabelData-DJ4EoQJ2.js","./assets/Pengaturan-D5ixwLrh.js","./assets/server-CUEH7ttF.js","./assets/induk-CmnqkpPx.js","./assets/excel-Dj2BIyU-.js","./assets/style-CNKvYr5Y.css"];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(VERSI)
      .then(function (c) { return c.addAll(INTI).catch(function () { }); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (ks) {
      return Promise.all(ks.filter(function (k) { return k.indexOf(AWALAN) === 0 && k !== VERSI; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== location.origin) return;                 // API GAS, font luar, foto → langsung jaringan
  if (/\/config\.js$/.test(url.pathname)) {                    // konfigurasi: jaringan dulu, cadangan cache saat offline
    e.respondWith(fetch(req).then(function (r) { if (r && r.ok) { var k = r.clone(); caches.open(VERSI).then(function (c) { c.put(req, k); }); } return r; }).catch(function () { return caches.match(req); }));
    return;
  }

  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then(function (r) {
        var k = r.clone(); caches.open(VERSI).then(function (c) { c.put('./index.html', k); });
        return r;
      }).catch(function () { return caches.match('./index.html'); })
    );
    return;
  }

  e.respondWith(
    caches.match(req).then(function (hit) {
      var net = fetch(req).then(function (r) {
        if (r && r.ok) { var k = r.clone(); caches.open(VERSI).then(function (c) { c.put(req, k); }); }
        return r;
      }).catch(function () { return hit; });
      return hit || net;
    })
  );
});
