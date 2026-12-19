/* Service worker — Sistem Monitoring Santri
 * Berkas ini DIBUAT OTOMATIS saat build (lihat vite.config.js). Jangan diedit di dist/.
 * - Aset statis ber-hash: cache dulu (instan), disegarkan di latar.
 * - Halaman (navigasi): jaringan dulu, cadangan cache saat offline.
 * - config.js: selalu diambil dari jaringan; salinan cache hanya dipakai saat offline.
 * - Panggilan API Apps Script & foto luar: TIDAK PERNAH disimpan di cache.
 */
var AWALAN = 'nj-santri-';
var VERSI = AWALAN + '1.3.0-mxtu8bz8';
var INTI = ["./","./index.html","./manifest.webmanifest","./aset/logo-emblem-256.webp","./aset/logo-full.webp","./aset/icon-192.png","./assets/plus-jakarta-sans-vietnamese-wght-normal-qRpaaN48.woff2","./assets/plus-jakarta-sans-latin-wght-normal-eXO_dkmS.woff2","./assets/plus-jakarta-sans-latin-ext-wght-normal-DmpS2jIq.woff2","./assets/react-DQ6rU9qa.js","./assets/index-Ch9-OjaZ.js","./assets/santri-CKlysk0n.js","./assets/KelasKamar-Cy0tWVh2.js","./assets/Pengguna-DXIhaYZX.js","./assets/KartuSandi-CsUAbFSm.js","./assets/Pengaturan-L-aSKc4j.js","./assets/Ngaji-DyyBRVKb.js","./assets/Hafalan-D561sU-8.js","./assets/Adab-BrRY-DFc.js","./assets/Absensi-BwtiXDYL.js","./assets/PortalAbsensi-jU_w3Ep7.js","./assets/Prestasi-BfgXALAm.js","./assets/Pelanggaran-HE4cEoxW.js","./assets/Kesehatan-DfVIdjt_.js","./assets/Pembayaran-DAeOfQGB.js","./assets/Laporan-C0HWcsg-.js","./assets/Tagihan-CshHmStX.js","./assets/Pesan-gEnSnkM3.js","./assets/Pengumuman-S8gTHGKm.js","./assets/Monitor-DNwZIeWc.js","./assets/DokumenSantri-WoFvbgbj.js","./assets/DokumenResmi-BDDuG5NN.js","./assets/TabelData-DIdmGOBQ.js","./assets/media-DrE6xlW5.js","./assets/bersama-DqRppqib.js","./assets/Verifikasi-C6pItL6Q.js","./assets/server-DCC-wg4c.js","./assets/beranda-DtJ3UFqi.js","./assets/excel-Dj2BIyU-.js","./assets/style-B_eNHKwj.css"];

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
