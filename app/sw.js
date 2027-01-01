/*RA:30638b89b1657e3a84b3d9ed78a0e6e1:ecab155ec17ad4ee9fe5629900fcbc42*/
var CACHE = 'orcapro-app-v1.2.683';
self.addEventListener('message', function (a) {
if (a && a.data && a.data.tipo === 'orcapro:aplicar') self.skipWaiting();
});
function guardarConferido(a, b, c, d) {
var e = new Request(b, { cache: 'reload' });
return fetch(e).then(function (f) {
if (!f || !f.ok) throw new Error('HTTP ' + (f && f.status) + ' em ' + b);
return f.clone().blob().then(function (g) {
if (typeof c === 'number' && g.size !== c) throw new Error('tamanho ' + g.size + ' != ' + c + ' em ' + b);
return a.put(b, f);
});
}).catch(function (f) {
if (d > 1) return new Promise(function (g) { setTimeout(g, 1500); }).then(function () { return guardarConferido(a, b, c, d - 1); });
throw f;
});
}
self.addEventListener('install', function (a) {
if (!self.registration || !self.registration.active) self.skipWaiting();
a.waitUntil(caches.open(CACHE).then(function (b) {
var c = ['./', './index.html', './manifest.webmanifest',
'./css/fontes-proposta.css',
'./css/fontes-bim.css',
'./img/login-3d-orcapro.jpg', './img/login-3d-cplpro.jpg',
'./img/nativbim.svg', './img/cplpro.svg',
'./css/bim-icones.css',
'./img/ferramao/trena-corpo.webp', './img/ferramao/trena-gancho.webp', './img/ferramao/laser-corpo.webp', './img/ferramao/trena-foto.webp', './img/ferramao/laser-foto.webp',
'./img/ferramao/nivel.webp', './img/ferramao/esquadro.webp', './img/ferramao/colher.webp', './img/ferramao/desempenadeira.webp', './img/ferramao/grifo.webp', './img/ferramao/alicate.webp',
'./img/ferramao/serrote.webp', './img/ferramao/rolo.webp', './img/ferramao/marreta.webp', './img/ferramao/lapis.webp', './img/ferramao/tocha.webp', './img/ferramao/carimbo.webp',
'./bim/vendor/three.module.js', './bim/vendor/web-ifc-api.js', './bim/vendor/OrbitControls.js',
'./bim/vendor/Sky.js', './bim/cristal.js', './bim/vendor/RoomEnvironment.js', './bim/vendor/RoundedBoxGeometry.js',
'./js/vendor/xlsx.full.min.js', './js/vendor/exceljs.min.js',
'./js/vendor/pdfjs/pdf.min.mjs', './js/vendor/pdfjs/pdf.worker.min.mjs'];
var d = fetch('./js/pacotes/lista.json').then(function (f) { return f.ok ? f.json() : null; }).catch(function () { return null; });
var e = fetch('./index.html').then(function (f) { return f.ok ? f.text() : ''; }).catch(function () { return ''; });
return Promise.all([d, e])
.then(function (f) {
var g = f[0] && f[0].precache && f[0].precache.length ? f[0].precache : null, h = f[1], i = [];
var j = (f[0] && f[0].tamanhos) || {};
if (!h) throw new Error('index.html não veio');
var k = /(?:src|href)="((?:js|css)\/[^"]+)"/g, l;
while ((l = k.exec(h))) { if (!g || l[1].indexOf('css/') === 0) i.push('./' + l[1]); }
var m = ['./index.html'];
if (g) g.forEach(function (o) { m.push('./' + o); });
var n = c.concat(i).filter(function (o) { return m.indexOf(o) < 0; });
return Promise.all(m.map(function (o) { return guardarConferido(b, o, j[o.slice(2)], 3); }))
.then(function () { return Promise.all(n.map(function (o) { return b.add(o).catch(function () {}); })); });
});
}));
});
self.addEventListener('activate', function (a) {
a.waitUntil(
caches.keys().then(function (b) { return Promise.all(b.map(function (c) { return (c === CACHE || c.indexOf('orcapro-rv-') === 0) ? null : caches.delete(c); })); })
.then(function () { return self.clients.claim(); })
);
});
self.addEventListener('fetch', function (a) {
var b = a.request;
if (b.method !== 'GET') return;
var c;
try { c = new URL(b.url); } catch (d) { return; }
if (c.origin !== self.location.origin) return;
if (c.pathname.indexOf('/rv/') === 0) return;
if (c.pathname.indexOf('/__update/') === 0) return;
if (/\.js$/.test(c.pathname) && /^\?v=[0-9a-f]{8,}$/.test(c.search)) {
a.respondWith(caches.open(CACHE).then(function (d) {
return d.match(b).then(function (e) {
return e || fetch(b).then(function (f) { if (f && f.ok) d.put(b, f.clone()); return f; });
});
}));
return;
}
a.respondWith(
fetch(b).then(function (d) {
if (d && d.ok) { var e = d.clone(); caches.open(CACHE).then(function (f) { f.put(b, e); }); }
return d;
}).catch(function () {
var d = b.mode === 'navigate';
return caches.match(b, d ? { ignoreSearch: true } : undefined).then(function (e) {
if (e) return e;
if (!d) return Response.error();
return caches.match('./index.html').then(function (f) { return f || caches.match('./'); }).then(function (f) {
return f || new Response(
'<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="3">' +
'<title>OrçaPRO</title><body style="font:16px system-ui,sans-serif;padding:40px;color:#1e293b">' +
'<b>O OrçaPRO está reiniciando.</b><br>Esta página tenta de novo sozinha a cada 3 segundos. ' +
'Se não abrir em 1 minuto: no computador, rode o Iniciar-OrcaPRO; no celular, confira a internet.</body>',
{ status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
});
});
})
);
});
