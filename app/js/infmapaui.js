/*RA:7291b6729812074c23e0009963109a4f:63e9a1583e2b14f007c2f152ddbc45a1*/
(function (a) {
"use strict";
var b = null;
function c() { return (b && b.ownerDocument) || a.document; }
function d(ob, pb) { if (a.InfJanela) a.InfJanela.ouvir("inf-mapa", ob, pb); else a.addEventListener(ob, pb); }
function e() { return a.InfMapa || null; }
function f() { return a.InfMapaEdit || null; }
function g() { return a.IcarGeo || null; }
function h() { return a.InfRelevoMata || null; }
function i() { return a.BimTerreno || null; }
function j() { return a.BimTerrenoUI || null; }
function k() { return a.BIM || null; }
function l() { return a.InfEntorno || null; }
function m() { try { return !!(a.BimPrevia && a.BimPrevia.modelador()); } catch (ob) { return false; } }
function n(ob) { return ob == null ? "" : String(ob); }
function o(ob) { return n(ob).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function p(ob) { var pb = Number(ob); return isFinite(pb) ? pb.toFixed(1).replace(".", ",") : "—"; }
function q(ob) { var pb = Number(ob); return isFinite(pb) ? pb.toFixed(2).replace(".", ",") : "—"; }
function r() { var ob = k(), pb = ob && ob.editarEstado ? ob.editarEstado() : null; return pb ? pb.estado : null; }
var s = { osm: "© OpenStreetMap contributors", sat: "Imagem: Esri, Maxar, Earthstar Geographics e a comunidade de usuários GIS" };
var t = {
aberto: false, lat: -15, lon: -50, z: 4, w: 800, h: 600, modo: "nav", poly: [], fechado: false, arrasto: null, sel: -1, hist: null, cruza: false, tiles: {}, resultados: [], msg: [], busy: false,
sat: { estado: "desconhecido", motivo: "" },
ultimo: null,
pend: 0,
veg: { corrigir: true, usarOsm: true, prof: 1.0, larg: 30, mata: [], desmarca: [], cursos: [], hachura: false, mataSobreFab: false }, rasc: [],
fontes: null, fab: false
};
var u = { on: false, ocupado: false, modo: "sobreposto", op: 0.6, margem: 100, chave: null, enq: null, mats: [], aviso: null, ultimaCfg: null, fonte: "livre", fonteAtiva: null, margemL: 500, seq: 0, quedaAuto: true, vigia: null, livre: null, cam: null };
var v = {};
function w(ob, pb) {
var qb = a.Gestao;
if (qb && qb._icarGeoPost) return qb._icarGeoPost(ob, pb);
var rb = (typeof CONFIG !== "undefined" && CONFIG.iaBackend) ? CONFIG.iaBackend : "http://localhost:3041", sb = (a.Licenca && a.Licenca.chave) ? a.Licenca.chave() : "";
return a.fetch(rb + ob, { method: "POST", headers: { "Content-Type": "application/json", "x-licenca": sb }, body: JSON.stringify(pb || {}) })
.then(function (tb) { return tb.json().then(function (ub) { return { s: tb.status, j: ub || {} }; }, function () { return { s: tb.status, j: {} }; }); }, function () { return { s: 0, j: { error: "sem conexão" } }; });
}
function x(ob, pb) {
return a.fetch(ob, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(pb || {}) })
.then(function (qb) { return qb.json().then(function (rb) { return { s: qb.status, j: rb || {} }; }, function () { return { s: qb.status, j: {} }; }); }, function () { return { s: 0, j: { error: "o servidor local do programa não respondeu" } }; });
}
function y(ob, pb) { t.msg.push({ t: ob, aviso: !!pb }); if (t.msg.length > 6) t.msg.shift(); ib(); }
function z(ob, pb, qb) {
return x(ob, pb(qb)).then(function (rb) {
if (!qb || (rb.s === 200 && rb.j && rb.j.ok)) return rb;
y("O FABDEM não respondeu (" + ((rb.j && rb.j.error) ? String(rb.j.error).slice(0, 110) : "o servidor local respondeu " + rb.s) + "): usei o Copernicus com a máscara de vegetação.", true);
return x(ob, pb(false));
});
}
function A(ob) { return ob === "mata" || ob === "desmarca" || ob === "curso"; }
function B() {
try {
a.fetch("/__mapa/status").then(function (ob) { return ob.json(); }).then(function (ob) { t.fontes = (ob && ob.fontes) || null; if (t.fontes && t.fontes.indexOf("fabdem") < 0) t.fab = false; ib(); }, function () {});
} catch (ob) {}
}
function C() { return !!(t.fontes && t.fontes.indexOf("fabdem") >= 0); }
function D() {
var ob = t.rasc.map(function (qb) { return { lat: qb.lat, lon: qb.lon }; }), pb = t.modo;
if (!A(pb)) return false;
if (pb === "curso") {
if (ob.length < 2) { y("O curso d'água precisa de 2 pontos ou mais (clique ao longo do rio, no sentido da água se souber; duplo clique termina).", true); return false; }
t.veg.cursos.push({ pts: ob, sentido: 0 }); y("Curso d'água marcado (" + ob.length + " pontos). A seta mostra o sentido: sem seta o sentido é deduzido pelo terreno; use Inverter se estiver errado.");
} else {
if (ob.length < 3) { y("O polígono precisa de 3 pontos ou mais.", true); return false; }
(pb === "mata" ? t.veg.mata : t.veg.desmarca).push(ob); y(pb === "mata" ? "Mata marcada (" + ob.length + " vértices): vale na próxima extração." : "Área desmarcada (" + ob.length + " vértices): a máscara automática não vale ali.");
}
t.rasc = []; t.modo = "nav"; jb(); return true;
}
function E(ob, pb) {
var qb = t.veg;
if (ob === "v-corrigir") qb.corrigir = !!pb.checked;
else if (ob === "v-osm") qb.usarOsm = !!pb.checked;
else if (ob === "v-hach") { qb.hachura = !!pb.checked; try { var rb = a.InfMapaPlantaUI; if (rb && rb.reaplicar) rb.reaplicar(); } catch (ub) {} }
else if (ob === "v-fab") t.fab = !!pb.checked && C();
else if (ob === "v-matefab") qb.mataSobreFab = !!pb.checked;
else if (ob === "v-prof") { var sb = +String(pb.value).replace(",", "."); qb.prof = isFinite(sb) && sb >= 0 && sb <= 10 ? sb : 1.0; }
else if (ob === "v-larg") { var tb = +String(pb.value).replace(",", "."); qb.larg = isFinite(tb) && tb >= 0 && tb <= 300 ? tb : 30; }
jb();
}
function F() { return !!(t.ultimo && t.ultimo.ll); }
function G() { return !!(t.ultimo && t.ultimo.vegSig && t.ultimo.vegSig !== H()); }
function H() { var ob = t.veg; return JSON.stringify([ob.corrigir, ob.usarOsm, ob.prof, ob.larg, ob.mata, ob.desmarca, ob.cursos, t.fab]); }
function I(ob, pb, qb, rb) { return ob + ":" + pb + "/" + qb + "/" + rb; }
function J() { return (t.sat.estado === "ok" || t.sat.estado === "desconhecido") ? "sat" : "osm"; }
function K(ob, pb) {
var qb = new a.Image(); qb.onload = function () { pb(true); }; qb.onerror = function () { pb(false); }; qb.src = ob; return qb;
}
function L(ob, pb) {
function qb() { if (pb) pb(); }
if (t.sat.estado === "sem-chave" || t.sat.estado === "erro") { qb(); return; }
var rb = ob.filter(function (tb) { return !t.tiles[I("sat", tb.z, tb.x, tb.y)]; });
if (!rb.length) { qb(); return; }
var sb = rb.slice(0, 64);
sb.forEach(function (tb) { t.tiles[I("sat", tb.z, tb.x, tb.y)] = { estado: "pedido" }; });
t.pend++;
w("/ia/geo/imagem", { tiles: sb.map(function (tb) { return { z: tb.z, x: tb.x, y: tb.y }; }) }).then(function (tb) {
t.pend--;
function ub() { sb.forEach(function (xb) { delete t.tiles[I("sat", xb.z, xb.x, xb.y)]; }); }
if (tb.s === 503 && tb.j && tb.j.semChave) { t.sat = { estado: "sem-chave", motivo: "falta a chave Esri no servidor" }; ub(); ib(); O(); qb(); return; }
if (tb.s !== 200 || !tb.j || !tb.j.tiles) {
t.sat = { estado: "erro", motivo: (tb.j && tb.j.error) ? String(tb.j.error).slice(0, 140) : "o servidor respondeu " + tb.s }; ub(); ib(); O(); qb(); return;
}
t.sat = { estado: "ok", motivo: "" };
var vb = tb.j.tiles.length;
function wb() { if (--vb <= 0) { T(); L(ob, pb); } }
if (!vb) { L(ob, pb); return; }
tb.j.tiles.forEach(function (xb, yb) {
var zb = sb[yb], Ab = I("sat", zb.z, zb.x, zb.y);
if (!xb || !xb.jpg) { t.tiles[Ab] = { estado: "falhou" }; wb(); return; }
var Bb = t.tiles[Ab] = { estado: "carregando" };
Bb.img = K("data:image/jpeg;base64," + xb.jpg, function (Cb) { Bb.estado = Cb ? "ok" : "falhou"; T(); wb(); });
});
ib();
});
}
function M(ob) {
var pb = I("osm", ob.z, ob.x, ob.y), qb = t.tiles[pb];
if (!qb) { qb = t.tiles[pb] = { estado: "carregando" }; qb.img = K("/__mapa/osm/" + ob.z + "/" + ob.x + "/" + ob.y + ".png", function (rb) { qb.estado = rb ? "ok" : "falhou"; T(); }); }
return qb;
}
var N = null;
function O() {
if (!t.aberto) return;
var ob = e().tilesDaVista({ lat: t.lat, lon: t.lon, z: t.z, w: t.w, h: t.h });
if (J() === "sat") L(ob.tiles.filter(function (pb) { return !t.tiles[I("sat", pb.z, pb.x, pb.y)]; }));
else ob.tiles.forEach(M);
T();
}
function P() { if (N) a.clearTimeout(N); N = a.setTimeout(function () { N = null; O(); }, 220); }
function Q(ob, pb) { var qb = e().mundo(t.lat, t.lon, t.z), rb = e().mundo(ob, pb, t.z); return { x: rb.x - qb.x + t.w / 2, y: rb.y - qb.y + t.h / 2 }; }
function R(ob, pb) { var qb = e().mundo(t.lat, t.lon, t.z); return e().deMundo(qb.x - t.w / 2 + ob, qb.y - t.h / 2 + pb, t.z); }
function S(ob, pb) {
var qb = f(), rb = pb.length, sb = t.arrasto, tb, ub = 0, vb = 0;
pb.forEach(function (Pb) { ub += Pb.x / rb; vb += Pb.y / rb; });
var wb = qb.medidas(t.poly).lados, xb = sb && sb.tipo === "vert" ? sb.i : t.sel;
ob.font = "bold 11px sans-serif"; ob.textBaseline = "middle";
for (tb = 0; tb < rb; tb++) {
var yb = pb[tb], zb = pb[(tb + 1) % rb], Ab = (yb.x + zb.x) / 2, Bb = (yb.y + zb.y) / 2, Cb = xb >= 0 && (tb === xb || (tb + 1) % rb === xb), Db = (rb <= 12 || Cb || (sb && sb.tipo === "tudo")) && qb.temAlcaMeio(pb, tb);
if (Db) {
var Eb = Ab - ub, Fb = Bb - vb, Gb = Math.sqrt(Eb * Eb + Fb * Fb) || 1, Hb = Ab + Eb / Gb * 16, Ib = Bb + Fb / Gb * 16, Jb = p(wb[tb].m) + " m", Kb = ob.measureText(Jb).width;
ob.fillStyle = "rgba(0,0,0,.72)"; ob.fillRect(Hb - Kb / 2 - 4, Ib - 8, Kb + 8, 16); ob.fillStyle = "#fff"; ob.textAlign = "center"; ob.fillText(Jb, Hb, Ib);
}
}
ob.textAlign = "start"; ob.textBaseline = "alphabetic";
if (t.modo === "nav") for (tb = 0; tb < rb; tb++) if (qb.temAlcaMeio(pb, tb)) { var Lb = qb.pontoMeio(pb, tb); ob.beginPath(); ob.arc(Lb.x, Lb.y, 4, 0, Math.PI * 2); ob.fillStyle = "rgba(255,212,0,.95)"; ob.fill(); ob.strokeStyle = "#5a4300"; ob.lineWidth = 1; ob.stroke(); }
pb.forEach(function (Pb, Qb) {
var Rb = Qb === t.sel, Sb = Rb ? 6 : 5;
ob.fillStyle = Rb ? "#ff8a00" : "#fff"; ob.strokeStyle = "#5a4300"; ob.lineWidth = 1.5; ob.fillRect(Pb.x - Sb, Pb.y - Sb, Sb * 2, Sb * 2); ob.strokeRect(Pb.x - Sb, Pb.y - Sb, Sb * 2, Sb * 2);
});
if (sb && sb.tipo === "vert" && pb[sb.i]) {
var Mb = pb[sb.i]; ob.save(); ob.strokeStyle = "rgba(255,255,255,.9)"; ob.lineWidth = 1; ob.setLineDash([4, 3]);
ob.beginPath(); ob.moveTo(Mb.x, 0); ob.lineTo(Mb.x, t.h); ob.moveTo(0, Mb.y); ob.lineTo(t.w, Mb.y); ob.stroke(); ob.setLineDash([]);
ob.strokeStyle = "#ff3b30"; ob.lineWidth = 1.5; ob.beginPath(); ob.arc(Mb.x, Mb.y, 11, 0, Math.PI * 2); ob.stroke(); ob.restore();
}
var Nb = "arraste □ vértice · ● meio do lado cria vértice · dentro move o contorno · Del apaga · setas ajustam · Ctrl+Z desfaz";
ob.font = "11px sans-serif"; var Ob = ob.measureText(Nb).width; ob.fillStyle = "rgba(0,0,0,.62)"; ob.fillRect(8, t.h - 54, Ob + 12, 18); ob.fillStyle = "#fff"; ob.fillText(Nb, 14, t.h - 41);
}
function T() {
var ob = c(), pb = ob && ob.getElementById("im-canvas"); if (!t.aberto || !pb) return;
var qb = ob.getElementById("im-cv"), rb = qb.clientWidth, sb = qb.clientHeight;
if (rb < 10 || sb < 10) return;
if (pb.width !== rb || pb.height !== sb) { pb.width = rb; pb.height = sb; }
if (t.w !== rb || t.h !== sb) { t.w = rb; t.h = sb; }
var tb = pb.getContext("2d"), ub = e().tilesDaVista({ lat: t.lat, lon: t.lon, z: t.z, w: rb, h: sb }), vb = J();
tb.fillStyle = vb === "sat" ? "#2a3a2a" : "#e8ecef"; tb.fillRect(0, 0, rb, sb);
ub.tiles.forEach(function (Pb) {
var Qb = t.tiles[I(vb, Pb.z, Pb.x, Pb.y)];
if (Qb && Qb.estado === "ok" && Qb.img) tb.drawImage(Qb.img, Pb.dx, Pb.dy, 256, 256);
});
var wb = t.poly.map(function (Pb) { return Q(Pb.lat, Pb.lon); }), xb = t.fechado && wb.length >= 3 && f();
if (wb.length) {
tb.beginPath(); wb.forEach(function (Pb, Qb) { if (Qb) tb.lineTo(Pb.x, Pb.y); else tb.moveTo(Pb.x, Pb.y); });
if (t.fechado) { tb.closePath(); tb.fillStyle = t.cruza ? "rgba(220,40,40,.28)" : "rgba(255,214,0,.22)"; tb.fill(); }
tb.strokeStyle = t.cruza ? "#ff3b30" : "#ffd400"; tb.lineWidth = 2.5; tb.stroke();
tb.strokeStyle = "rgba(0,0,0,.55)"; tb.lineWidth = 1; tb.stroke();
if (xb) S(tb, wb);
else wb.forEach(function (Pb) { tb.fillStyle = "#fff"; tb.strokeStyle = "#7a5b00"; tb.lineWidth = 1.5; tb.fillRect(Pb.x - 4, Pb.y - 4, 8, 8); tb.strokeRect(Pb.x - 4, Pb.y - 4, 8, 8); });
}
if (t.arrasto && t.arrasto.tipo === "ret") {
var yb = Q(t.arrasto.a.lat, t.arrasto.a.lon), zb = Q(t.arrasto.b.lat, t.arrasto.b.lon);
tb.fillStyle = "rgba(255,214,0,.18)"; tb.fillRect(yb.x, yb.y, zb.x - yb.x, zb.y - yb.y); tb.strokeStyle = "#ffd400"; tb.lineWidth = 2; tb.strokeRect(yb.x, yb.y, zb.x - yb.x, zb.y - yb.y);
try { var Ab = l() && l().dimensoes(e().retangulo(t.arrasto.a, t.arrasto.b)); if (Ab && Ab.ok) { tb.font = "bold 12px sans-serif"; var Bb = Ab.texto, Cb = tb.measureText(Bb).width; tb.fillStyle = Ab.estreita ? "rgba(138,75,0,.92)" : "rgba(0,0,0,.7)"; tb.fillRect(Math.min(yb.x, zb.x), Math.min(yb.y, zb.y) - 20, Cb + 12, 18); tb.fillStyle = "#fff"; tb.fillText(Bb, Math.min(yb.x, zb.x) + 6, Math.min(yb.y, zb.y) - 7); } } catch (Pb) {}
}
if (t.veg.hachura && t.ultimo && t.ultimo.cont) {
var Db = function (Pb, Qb) { Pb.forEach(function (Rb, Sb) { var Tb = Q(Rb.lat, Rb.lon); if (Sb) tb.lineTo(Tb.x, Tb.y); else tb.moveTo(Tb.x, Tb.y); }); if (Qb) tb.closePath(); };
[["r", "rgba(0,150,60,.10)", "rgba(0,120,50,.85)"], ["l", "rgba(20,110,255,.10)", "rgba(20,90,230,.85)"]].forEach(function (Pb) {
var Qb = t.ultimo.cont[Pb[0]] || []; if (!Qb.length) return;
tb.beginPath(); Qb.forEach(function (Rb) { Db(Rb, true); });
tb.fillStyle = Pb[1]; tb.fill("evenodd"); tb.strokeStyle = Pb[2]; tb.lineWidth = 1.2; tb.setLineDash([6, 4]); tb.stroke(); tb.setLineDash([]);
});
(t.ultimo.cont.eixos || []).forEach(function (Pb) { tb.beginPath(); Db(Pb, false); tb.strokeStyle = "rgba(20,90,230,.95)"; tb.lineWidth = 1.6; tb.stroke(); });
}
var Eb = [["mata", t.veg.mata, "rgba(0,150,60,.28)", "#0a7a35"], ["desmarca", t.veg.desmarca, "rgba(255,120,0,.22)", "#d35400"]];
Eb.forEach(function (Pb) { Pb[1].forEach(function (Qb) {
var Rb = Qb.map(function (Sb) { return Q(Sb.lat, Sb.lon); }); tb.beginPath(); Rb.forEach(function (Sb, Tb) { if (Tb) tb.lineTo(Sb.x, Sb.y); else tb.moveTo(Sb.x, Sb.y); }); tb.closePath();
tb.fillStyle = Pb[2]; tb.fill(); tb.strokeStyle = Pb[3]; tb.lineWidth = 2; tb.setLineDash(Pb[0] === "desmarca" ? [6, 4] : []); tb.stroke(); tb.setLineDash([]);
}); });
function Fb(Pb, Qb, Rb) {
tb.beginPath(); Pb.forEach(function (ac, bc) { if (bc) tb.lineTo(ac.x, ac.y); else tb.moveTo(ac.x, ac.y); }); tb.strokeStyle = Rb; tb.lineWidth = 3.5; tb.stroke();
if (Pb.length < 2) return;
var Sb = Math.max(0, Math.floor((Pb.length - 1) / 2)), Tb = Pb[Sb], Ub = Pb[Sb + 1], Vb = Ub.x - Tb.x, Wb = Ub.y - Tb.y, Xb = Math.sqrt(Vb * Vb + Wb * Wb) || 1, Yb = Vb / Xb * (Qb === -1 ? -1 : 1), Zb = Wb / Xb * (Qb === -1 ? -1 : 1), _b = (Tb.x + Ub.x) / 2, $b = (Tb.y + Ub.y) / 2;
tb.beginPath(); tb.moveTo(_b + Yb * 9, $b + Zb * 9); tb.lineTo(_b - Yb * 6 - Zb * 6, $b - Zb * 6 + Yb * 6); tb.lineTo(_b - Yb * 6 + Zb * 6, $b - Zb * 6 - Yb * 6); tb.closePath(); tb.fillStyle = Rb; tb.fill(); tb.strokeStyle = "#fff"; tb.lineWidth = 1; tb.stroke();
}
t.veg.cursos.forEach(function (Pb) { Fb(Pb.pts.map(function (Qb) { return Q(Qb.lat, Qb.lon); }), Pb.sentido === -1 ? -1 : 1, Pb.sentido === 0 ? "#6a5acd" : "#0b5fff"); });
if (t.rasc.length) {
var Gb = t.rasc.map(function (Pb) { return Q(Pb.lat, Pb.lon); }), Hb = t.modo === "curso" ? "#0b5fff" : t.modo === "mata" ? "#0a7a35" : "#d35400";
tb.beginPath(); Gb.forEach(function (Pb, Qb) { if (Qb) tb.lineTo(Pb.x, Pb.y); else tb.moveTo(Pb.x, Pb.y); }); tb.strokeStyle = Hb; tb.lineWidth = 2.5; tb.setLineDash([5, 3]); tb.stroke(); tb.setLineDash([]);
Gb.forEach(function (Pb) { tb.fillStyle = "#fff"; tb.strokeStyle = Hb; tb.lineWidth = 1.5; tb.fillRect(Pb.x - 3.5, Pb.y - 3.5, 7, 7); tb.strokeRect(Pb.x - 3.5, Pb.y - 3.5, 7, 7); });
}
var Ib = e().resolucao(t.lat, t.z), Jb = 90 * Ib, Kb = Math.pow(10, Math.floor(Math.log(Jb) / Math.LN10)), Lb = [1, 2, 5, 10].map(function (Pb) { return Pb * Kb; }).filter(function (Pb) { return Pb <= Jb * 1.4; }).pop() || Kb, Mb = Lb / Ib;
tb.fillStyle = "rgba(255,255,255,.8)"; tb.fillRect(8, sb - 30, Mb + 70, 22);
tb.strokeStyle = "#222"; tb.lineWidth = 2; tb.beginPath(); tb.moveTo(14, sb - 14); tb.lineTo(14 + Mb, sb - 14); tb.moveTo(14, sb - 19); tb.lineTo(14, sb - 9); tb.moveTo(14 + Mb, sb - 19); tb.lineTo(14 + Mb, sb - 9); tb.stroke();
tb.fillStyle = "#222"; tb.font = "11px sans-serif"; tb.fillText((Lb >= 1000 ? Lb / 1000 + " km" : Lb + " m"), 20 + Mb, sb - 11);
var Nb = s[vb]; tb.font = "11px sans-serif"; var Ob = tb.measureText(Nb).width;
tb.fillStyle = "rgba(255,255,255,.85)"; tb.fillRect(rb - Ob - 14, sb - 20, Ob + 12, 16); tb.fillStyle = "#222"; tb.fillText(Nb, rb - Ob - 8, sb - 8);
if (t.pend > 0 || Object.keys(t.tiles).some(function (Pb) { return t.tiles[Pb].estado === "carregando" && Pb.indexOf(vb) === 0; })) { tb.fillStyle = "rgba(0,0,0,.6)"; tb.fillRect(8, 8, 96, 20); tb.fillStyle = "#fff"; tb.fillText("carregando…", 16, 22); }
}
function U() { return t.fechado && t.poly.length >= 3 ? e().area(t.poly) : null; }
function V() { t.poly = []; t.fechado = false; t.arrasto = null; t.sel = -1; t.hist = null; t.cruza = false; }
function W(ob) { t.poly = ob; t.fechado = true; t.modo = "nav"; t.sel = -1; t.cruza = false; t.hist = f() ? f().novoHistorico(ob) : null; }
function X() { return t.poly.map(function (ob) { return Q(ob.lat, ob.lon); }); }
function Y() { return !!(t.fechado && t.poly.length >= 3 && t.modo === "nav" && f()); }
function Z(ob) { if (t.hist && f().empilhar(t.hist, t.poly) && ob) y(ob); jb(); }
function _(ob, pb) {
if (!ob) return false;
var qb = f().checar(ob);
if (!qb.ok) { y(qb.motivo, true); return false; }
t.poly = ob; Z(pb); return true;
}
function $() {
var ob = t.hist ? f().desfazer(t.hist) : null;
if (!ob) { y("Nada para desfazer no contorno.", true); return false; }
t.poly = ob; if (t.sel >= t.poly.length) t.sel = -1; t.cruza = false; y("Desfeito (Ctrl+Y refaz)."); jb(); return true;
}
function aa() {
var ob = t.hist ? f().refazer(t.hist) : null;
if (!ob) { y("Nada para refazer.", true); return false; }
t.poly = ob; if (t.sel >= t.poly.length) t.sel = -1; t.cruza = false; y("Refeito."); jb(); return true;
}
function ba() {
if (!Y()) return false;
var ob = f().apagar(t.poly, t.sel);
if (!ob.ok) { y(ob.motivo, true); return false; }
var pb = t.sel; t.sel = -1;
return _(ob.P, "Vértice " + (pb + 1) + " apagado (" + ob.P.length + " vértices).") || (t.sel = pb, false);
}
function ca(ob, pb, qb) {
if (!Y() || t.sel < 0) return false;
var rb = f().passoTecla(qb);
return _(f().empurrar(t.poly, t.sel, ob * rb, pb * rb));
}
function da() {
var ob = c(), pb = ob.getElementById("im-vlat"), qb = ob.getElementById("im-vlon");
if (!Y() || t.sel < 0 || !pb || !qb) return false;
var rb = f().definirVertice(t.poly, t.sel, pb.value, qb.value);
if (!rb.ok) { y(rb.motivo, true); return false; }
return _(rb.P, "Vértice " + (t.sel + 1) + " movido para a coordenada digitada.");
}
function ea(ob) { t.sel = ob; jb(); }
function fa(ob) { t.modo = ob; if (ob === "ret" || ob === "poly") V(); t.rasc = []; jb(); }
function ga() {
if (t.poly.length < 3) { y("O polígono precisa de 3 pontos ou mais.", true); return false; }
W(t.poly); jb(); return true;
}
function ha(ob) {
var pb = ob.key, qb = ob.ctrlKey || ob.metaKey, rb = true;
if (qb && (pb === "z" || pb === "Z")) { if (ob.shiftKey) aa(); else $(); }
else if (qb && (pb === "y" || pb === "Y")) aa();
else if (pb === "ArrowLeft") ca(-1, 0, ob.shiftKey);
else if (pb === "ArrowRight") ca(1, 0, ob.shiftKey);
else if (pb === "ArrowUp") ca(0, 1, ob.shiftKey);
else if (pb === "ArrowDown") ca(0, -1, ob.shiftKey);
else if (pb === "Delete" || pb === "Backspace" || pb === "Del") { if (t.sel >= 0) ba(); else y("Clique num vértice (quadrado) para selecioná-lo; depois Delete apaga.", true); }
else if (pb === "Escape") { if (t.sel >= 0) { t.sel = -1; jb(); } else rb = false; }
else rb = false;
if (rb) { ob.preventDefault(); ob.stopPropagation(); }
}
function ia() {
var ob = U(), pb = [], qb = f();
pb.push("<div class='im-msg' id='im-area'><b>Área: " + (ob ? q(ob.ha) + " ha (" + Math.round(ob.m2).toLocaleString("pt-BR") + " m²)" : "—") + "</b></div>");
var rb = ob && l() ? l().dimensoes(t.poly) : null;
if (rb && rb.ok) pb.push("<div class='im-msg' id='im-dim'><b>Medidas: " + o(rb.texto) + "</b>" + (rb.aviso ? "<div class='im-aviso'>" + o(rb.aviso) + "</div>" : "") + "</div>");
if (t.cruza) pb.push("<div class='im-msg im-aviso' id='im-cruza'><b>O contorno está se cruzando: se soltar assim, ele volta ao anterior.</b></div>");
if (ob && qb) {
var sb = qb.medidas(t.poly).lados;
pb.push("<div class='im-lados' id='im-lados'>" + sb.map(function (tb) { return "<div" + (t.sel >= 0 && (tb.de === t.sel || tb.para === t.sel) ? " style='background:#fff1d6'" : "") + ">Lado " + (tb.de + 1) + "–" + (tb.para + 1) + ": <b>" + q(tb.m) + " m</b></div>"; }).join("") + "</div>");
}
return pb.join("");
}
function ja() { var ob = c(), pb = ob && ob.getElementById("im-med"); if (pb) pb.innerHTML = ia(); }
function ka() { return !!(t.ultimo && t.ultimo.poly && t.fechado && f() && !f().iguais(t.ultimo.poly, t.poly)); }
function la(ob, pb, qb) { t.lat = ob; t.lon = pb; t.z = Math.max(3, Math.min(19, qb || t.z)); jb(); P(); }
function ma(ob) { la(ob.lat, ob.lon, ob.z || 16); }
function na(ob) {
return w("/ia/geo/busca", { q: ob }).then(function (pb) {
if (pb.s === 200 && pb.j && pb.j.resultados) return pb;
if (pb.s === 0 || pb.s === 403 || pb.s === 404 || pb.s === 503) return x("/__mapa/busca", { q: ob });
return pb;
});
}
function oa(ob) {
var pb = n(ob).trim(), qb = g();
if (!pb) { y("Digite uma cidade, um endereço ou uma coordenada.", true); return Promise.resolve(false); }
var rb = qb.lerCoordenada(pb);
if (rb) { t.resultados = []; y("Coordenada lida (" + rb.fonte + "): " + rb.lat.toFixed(6) + ", " + rb.lon.toFixed(6) + "."); la(rb.lat, rb.lon, 16); return Promise.resolve(true); }
var sb = qb.lerPlusCode(pb);
if (sb && sb.tipo === "completo") { t.resultados = []; y("Plus Code completo: " + sb.lat.toFixed(6) + ", " + sb.lon.toFixed(6) + "."); la(sb.lat, sb.lon, 17); return Promise.resolve(true); }
if (sb && sb.tipo === "curto") {
if (!sb.localidade) { y("Plus Code curto precisa da localidade, por exemplo \"" + sb.codigo + " Cidade, UF\" (ou o código completo).", true); return Promise.resolve(false); }
y("Plus Code curto: procurando \"" + sb.localidade + "\" para achar o prefixo…");
return na(sb.localidade).then(function (tb) {
var ub = tb && tb.j ? tb.j : tb, vb = ub && ub.resultados ? ub.resultados : [];
if (!vb.length) { y("Não achei a localidade \"" + sb.localidade + "\" para completar o Plus Code.", true); return false; }
var wb = vb[0], xb = qb.olcRecuperar(sb.codigo, wb.lat, wb.lon);
if (!xb) { y("Plus Code inválido.", true); return false; }
t.resultados = []; y("Plus Code " + xb.codigo + " (prefixo pela referência \"" + sb.localidade + "\"): " + xb.lat.toFixed(6) + ", " + xb.lon.toFixed(6) + "."); la(xb.lat, xb.lon, 17); return true;
});
}
y("Buscando \"" + pb + "\"…");
return na(pb).then(function (tb) {
var ub = tb && tb.j ? tb.j : tb, vb = ub && ub.resultados ? ub.resultados : [];
if (!vb.length) { y((ub && ub.error) ? "A busca não respondeu: " + ub.error : "Nada encontrado para \"" + pb + "\".", true); t.resultados = []; ib(); return false; }
t.resultados = vb.slice(0, 5); ma(vb[0]); y(vb.length + " resultado(s). Mostrando o primeiro: arraste o mapa até achar o terreno."); return true;
});
}
function pa(ob) {
var pb = e().planoDeImagem(ob, 4096, 64);
if (!pb) return Promise.resolve(null);
return new Promise(function (qb) {
function rb() {
var sb = pb.tiles.some(function (wb) { var xb = t.tiles[I("sat", wb.z, wb.x, wb.y)]; return xb && (xb.estado === "pedido" || xb.estado === "carregando"); });
if (sb && rb.n++ < 120) { a.setTimeout(rb, 150); return; }
var tb = c().createElement("canvas"); tb.width = pb.w; tb.height = pb.h;
var ub = tb.getContext("2d"), vb = 0;
ub.fillStyle = "#3a4a3a"; ub.fillRect(0, 0, pb.w, pb.h);
pb.tiles.forEach(function (wb) { var xb = t.tiles[I("sat", wb.z, wb.x, wb.y)]; if (xb && xb.estado === "ok" && xb.img) { ub.drawImage(xb.img, (wb.x - pb.x0) * 256, (wb.y - pb.y0) * 256, 256, 256); vb++; } });
qb(vb >= Math.ceil(pb.tiles.length * 0.7) ? { canvas: tb, plano: pb, ok: vb, de: pb.tiles.length } : { falta: true, ok: vb, de: pb.tiles.length });
}
rb.n = 0;
L(pb.tiles, rb);
});
}
function qa() {
if (t.busy) return false;
var ob = e(), pb = ob.validarArea(t.fechado ? t.poly : []);
if (!pb.ok) { y(pb.motivo, true); return false; }
var qb = r(), rb = i(), sb = j();
if (!qb || !rb || !sb || !sb._enviar) { y("Abra um projeto no BIM antes de extrair o terreno.", true); return false; }
var tb = l() ? l().dimensoes(t.poly) : null;
if (tb && tb.ok) y("Área a extrair: " + tb.texto + ", " + q(pb.area.ha) + " ha.", false);
if (tb && tb.aviso) y(tb.aviso, true);
t.busy = true; y("Baixando o relevo da área (" + q(pb.area.ha) + " ha)…"); ib();
var ub = t.veg, vb = t.fab && C();
var wb = function (xb) {
var yb = { poligono: t.poly.map(function (zb) { return { lat: zb.lat, lon: zb.lon }; }) };
if (xb) yb.fonte = "fabdem";
if (!ub.corrigir || (xb && !ub.mataSobreFab)) yb.mata = false;
if (!ub.corrigir || !ub.usarOsm) yb.cursos = false;
return yb;
};
z("/__mapa/relevo", wb, vb).then(function (xb) {
if (xb.s !== 200) { t.busy = false; y("Não consegui o relevo: " + ((xb.j && xb.j.error) || "o servidor local respondeu " + xb.s) + ".", true); return null; }
var yb = r(), zb = yb && yb.terreno ? yb.terreno.implantacao : null;
var Ab = ob.paraSuperficie(xb.j, t.poly, { implantacao: zb, corrigir: ub.corrigir, usarOsm: ub.usarOsm, cursos: ub.cursos, marcas: { mata: ub.mata, desmarca: ub.desmarca }, profLeito: ub.prof, largMargem: ub.larg });
if (!Ab.ok) { t.busy = false; y(Ab.motivo, true); return null; }
var Bb = t.sat.estado === "ok" ? pa(ob.caixaDaSuperficie(Ab.pontos, { e0: Ab.origem.e, n0: Ab.origem.n, fuso: Ab.origem.fuso, sul: Ab.origem.sul })) : Promise.resolve(null);
return Bb.then(function (Cb) { return { x: xb, sup: Ab, img: Cb }; });
}).then(function (xb) {
if (!xb) return;
var yb = xb.sup, zb = sb._novoId ? sb._novoId() : "t" + Date.now().toString(36);
yb.geo.nome = yb.nome;
var Ab = rb.op("topossolido", zb, { pontos: yb.pontos, limite: yb.limite, nome: yb.nome, origem: "pontos", papel: "existente", geo: yb.geo });
if (!Ab) { t.busy = false; y("A superfície saiu fora dos limites do modelo (pontos demais ou cota fora da faixa).", true); return; }
if (xb.img && xb.img.canvas) v[zb] = { canvas: xb.img.canvas, ctx: { z: xb.img.plano.z, px0: xb.img.plano.px0, py0: xb.img.plano.py0, w: xb.img.canvas.width, h: xb.img.canvas.height, fuso: yb.origem.fuso, sul: yb.origem.sul, e0: yb.origem.e, n0: yb.origem.n } };
if (yb.implantacao) { var Bb = rb.op("implantacao", "implantacao", yb.implantacao); if (Bb) sb._enviar(Bb); }
sb._enviar(Ab);
t.busy = false; t.ultimo = { id: zb, geo: yb.geo, pontos: yb.pontos, poly: t.poly.map(function (Gb) { return { lat: Gb.lat, lon: Gb.lon }; }), vegSig: H(), esp: yb.geo.espacamento_m || 30, correcao: yb.correcao, recado: yb.recado };
t.ultimo.ll = yb.pontos.filter(function (Gb) { return Gb.o; }).map(function (Gb) { var Hb = g().deUtm(yb.origem.e + Gb.x, yb.origem.n - Gb.z, yb.origem.fuso, yb.origem.sul); return { lat: Hb.lat, lon: Hb.lon, o: Gb.o }; });
try {
var Cb = h().contornos(yb.pontos, +yb.geo.espacamentoLeste_m || yb.geo.espacamento_m || 30, +yb.geo.espacamentoNorte_m || yb.geo.espacamento_m || 30);
var Db = function (Gb) { return Gb.map(function (Hb) { var Ib = g().deUtm(yb.origem.e + Hb.x, yb.origem.n - Hb.z, yb.origem.fuso, yb.origem.sul); return { lat: Ib.lat, lon: Ib.lon }; }); };
t.ultimo.cont = { r: Cb.r.map(Db), l: Cb.l.map(Db), eixos: Cb.eixos.map(Db) };
} catch (Gb) { t.ultimo.cont = null; }
var Eb = a.InfSuperficie && r() && r().terreno ? a.InfSuperficie.listar(r().terreno) : [], Fb = Eb.filter(function (Gb) { return String(Gb.id) === String(zb); })[0];
if (!Fb) { y("A obra não aceitou a superfície (veja os avisos do terreno).", true); return; }
y("Superfície criada: " + yb.geo.nPontos + " pontos, " + Fb.S.T.length + " triângulos, " + Math.round(Fb.S.areaProjetada) + " m², cotas " + q(Fb.S.zmin) + " a " + q(Fb.S.zmax) + " m (" + yb.geo.sistema + ").");
y(ob.resumo(yb.geo));
if (yb.recado) y(yb.recado + "."); else if (ub.corrigir) y("Correção de vegetação ligada, mas nada foi corrigido (sem máscara e sem marcas).", true);
else y("Correção de vegetação DESLIGADA: o relevo ainda mede o topo das copas.", true);
if (yb.correcao) yb.correcao.avisos.forEach(function (Gb) { y(Gb, true); });
if (xb.img && xb.img.canvas) y("Imagem de satélite estendida sobre a superfície no 3D (" + xb.img.ok + " de " + xb.img.de + " blocos). Ela fica só nesta sessão.");
else y(t.sat.estado === "ok" ? "A imagem de satélite não cobriu a área toda: a superfície ficou sem foto no 3D." : "Sem imagem de satélite: a superfície ficou com o material padrão no 3D.", true);
yb.avisos.forEach(function (Gb) { y(Gb, true); });
if (yb.geo.fonteId !== "copernicus") y("Fonte de reserva em uso: " + yb.geo.fonte + ".", true);
try { if (k() && k().refazer) k().refazer(); } catch (Gb) {}
Ja();
jb();
}).catch(function (xb) { t.busy = false; y("Falhou: " + ((xb && xb.message) || xb), true); });
return true;
}
function ra() {
var ob = j(), pb = a.IcarRelevo;
if (!ob || !ob.importarCsvTexto) { y("O fluxo de Pontos do levantamento não carregou.", true); return false; }
var qb = c(), rb = qb.createElement("input"); rb.type = "file"; rb.accept = ".csv,.txt,.xyz";
rb.onchange = function () {
var sb = rb.files && rb.files[0]; if (!sb) return;
var tb = new a.FileReader();
tb.onload = function () { sa(String(tb.result || ""), sb.name); };
tb.readAsText(sb);
};
rb.click(); return true;
}
function sa(ob, pb) {
var qb = j(), rb = a.IcarRelevo, sb = t.ultimo, tb = sb && sb.geo, ub = { nome: pb };
var vb = rb && rb.lerPontos ? rb.lerPontos(ob) : null;
if (tb && vb && vb.ok && vb.pareceUtm) {
ub.origem = { x: tb.e0, y: tb.n0 };
ub.geo = { fonteId: "levantamento", fonte: "Levantamento do topógrafo (" + n(pb).slice(0, 60) + ")", data: new Date().toISOString().slice(0, 10), fuso: tb.fuso, sul: tb.sul, epsg: tb.epsg, sistema: tb.sistema, e0: tb.e0, n0: tb.n0,
lat0: tb.lat0, lon0: tb.lon0, aviso: "Levantamento fornecido pelo projetista: a precisão e o datum são os do arquivo (confira a cota de referência).", nPontos: vb.pontos.length };
} else if (tb && vb && vb.ok) y("As coordenadas do arquivo não parecem UTM: ficaram como coordenadas do projeto (sem georreferência).", true);
var wb = qb.importarCsvTexto(ob, ub);
if (!wb || !wb.ok) { y((wb && wb.motivo) || "Não consegui ler o levantamento.", true); return false; }
y(wb.resumo || "Levantamento importado.");
if (sb && sb.id && ub.geo) { qb._enviar({ op: "apagar", id: sb.id }); y("A superfície de satélite foi trocada pelo levantamento (Ctrl+Z desfaz)."); delete v[sb.id]; t.ultimo = null; }
jb(); return true;
}
function ta(ob, pb, qb) {
var rb = ob && v[ob.id]; if (!rb || !pb || !qb) return null;
try {
var sb = qb.getAttribute("position"), tb = new Float32Array(sb.count * 2), ub = e();
for (var vb = 0; vb < sb.count; vb++) { var wb = ub.uvDe(sb.getX(vb), sb.getZ(vb), rb.ctx); tb[vb * 2] = wb.u; tb[vb * 2 + 1] = wb.v; }
qb.setAttribute("uv", new pb.Float32BufferAttribute(tb, 2));
if (!rb.tex) { rb.tex = new pb.CanvasTexture(rb.canvas); if (pb.SRGBColorSpace) rb.tex.colorSpace = pb.SRGBColorSpace; rb.tex.anisotropy = 4; rb.tex.needsUpdate = true; }
t.texturaUsada = (t.texturaUsada || 0) + 1;
return new pb.MeshBasicMaterial({ map: rb.tex, side: pb.DoubleSide });
} catch (xb) { return null; }
}
function ua() {
if (t.fechado && t.poly.length >= 3) return t.poly;
if (t.ultimo && t.ultimo.poly && t.ultimo.poly.length >= 3) return t.ultimo.poly;
var ob = r(), pb = ob && ob.terreno, qb = pb && pb.topos && pb.topos[0], rb = qb && qb.geo, sb = g();
if (rb && sb && isFinite(+rb.e0) && isFinite(+rb.n0) && pb._sup && pb._sup[0] && pb._sup[0].P && pb._sup[0].P.length) {
var tb = pb._sup[0].P.map(function (zb) { return zb[0]; }), ub = pb._sup[0].P.map(function (zb) { return zb[1]; });
var vb = Math.min.apply(null, tb), wb = Math.max.apply(null, tb), xb = Math.min.apply(null, ub), yb = Math.max.apply(null, ub);
return [[vb, xb], [wb, xb], [wb, yb], [vb, yb]].map(function (zb) { var Ab = sb.deUtm(+rb.e0 + zb[0], +rb.n0 - zb[1], rb.fuso, !!rb.sul); return { lat: Ab.lat, lon: Ab.lon }; });
}
if (t.aberto && t.z >= 12 && l()) return l().areaPadrao(t.lat, t.lon);
return null;
}
function va() {
if (t.ultimo && t.ultimo.pontos && t.ultimo.pontos.length) return t.ultimo.pontos;
var ob = r(), pb = ob && ob.terreno, qb = pb && pb._sup && pb._sup[0];
return qb && qb.P ? qb.P.map(function (rb) { return { x: rb[0], z: rb[1], y: rb[2] }; }) : [];
}
function wa() { var ob = r(), pb = ob && ob.terreno ? ob.terreno.implantacao : null; return pb && pb.lat !== null && pb.lat !== "" && pb.lat != null && isFinite(+pb.lat) && isFinite(+pb.lon) ? pb : null; }
function xa(ob, pb) {
u.aviso = { texto: ob, licenca: !!pb };
var qb = c(); if (!qb || !qb.body) return;
var rb = qb.getElementById("inf-entorno-aviso");
if (!ob) { if (rb && rb.parentNode) rb.parentNode.removeChild(rb); return; }
if (!rb) {
rb = qb.createElement("div"); rb.id = "inf-entorno-aviso"; rb.setAttribute("role", "alert");
rb.style.cssText = "position:fixed;left:50%;top:70px;transform:translateX(-50%);z-index:100100;max-width:min(640px,calc(100vw - 24px));background:#fff4e0;color:#5c3500;border:1px solid #e0a64a;border-radius:8px;padding:10px 14px;box-shadow:0 8px 28px rgba(0,0,0,.3);font:13px/1.45 system-ui,Segoe UI,sans-serif";
qb.body.appendChild(rb);
rb.addEventListener("click", function (sb) {
var tb = sb.target; if (!tb || !tb.getAttribute) return; var ub = tb.getAttribute("data-ent");
if (ub === "licenca") { try { if (a.App && a.App.abrirLicenca) a.App.abrirLicenca(); } catch (vb) {} xa(null); }
else if (ub === "fechar") xa(null);
});
}
rb.innerHTML = "<div>" + o(ob) + "</div><div style='margin-top:8px;text-align:right'>" + (pb ? "<button class='im-bt pri' data-ent='licenca' style='background:#3E7D3A;color:#fff;border:1px solid #2c5d2a;border-radius:6px;padding:5px 10px;cursor:pointer'>Abrir a tela de licença</button> " : "") + "<button class='im-bt' data-ent='fechar' style='border:1px solid #c9a15b;border-radius:6px;padding:5px 10px;background:#fff;cursor:pointer'>Fechar</button></div>";
}
function ya(ob, pb, qb) {
if (!u.on || !ob || !ob.clone || !l()) return ob;
try {
var rb = ob.clone(), sb = l().superficie(u.modo, u.op);
rb.transparent = true; rb.opacity = sb.opacidade; rb.visible = sb.visivel; rb.depthWrite = sb.opacidade >= 0.99;
rb.polygonOffset = true; rb.polygonOffsetFactor = -2; rb.polygonOffsetUnits = -2;
u.mats.push(rb); if (u.mats.length > 24) u.mats.shift();
return rb;
} catch (tb) { return ob; }
}
function za() { u.mats = []; try { var ob = k(); if (ob && ob.editarReconstruir) ob.editarReconstruir(); } catch (pb) {} }
function Aa() {
if (!l()) return;
var ob = l().superficie(u.modo, u.op);
u.mats = u.mats.filter(function (rb) { return rb && rb.opacity != null; });
u.mats.forEach(function (rb) { rb.transparent = true; rb.opacity = ob.opacidade; rb.visible = ob.visivel; rb.depthWrite = ob.opacidade >= 0.99; rb.needsUpdate = true; });
var pb = k();
if (u.on && u.fonteAtiva === "livre") { try { if (pb && pb.icarEntornoLivreVisivel) pb.icarEntornoLivreVisivel(l().camadas(u.modo).google); } catch (rb) {} return; }
if (u.on && pb && pb.icarGoogle3d && u.ultimaCfg) {
var qb = l().camadas(u.modo);
if (qb.google && !(pb.icarGoogle3dEstado && (pb.icarGoogle3dEstado() || {}).on)) pb.icarGoogle3d(u.ultimaCfg);
else if (!qb.google) pb.icarGoogle3d(null);
}
}
function Ba(ob) {
var pb = k(), qb = l(), rb = ua();
if (!pb || !pb.icarGoogle3d || !qb || !u.chave || !rb) return Promise.resolve(false);
var sb = qb.enquadrar(rb, wa(), { margem: u.margem });
if (sb.grande) { y("A área do entorno passa de 5 km de lado: desenhe só a parte que interessa.", true); return Promise.resolve(false); }
var tb = qb.configGoogle(u.chave, sb, va(), {});
u.enq = sb; u.ultimaCfg = tb;
try { if (pb.grade) pb.grade(false); } catch (xb) {}
var ub = qb.camera(sb.centro, tb.zChao, sb.raio_m, { elev: 35 });
if (ob && pb.aplicarVista) { try { pb.aplicarVista({ camera: { pos: ub.pos, alvo: ub.alvo, up: ub.up } }); } catch (xb) {} }
var vb = qb.camadas(u.modo);
var wb = vb.google ? pb.icarGoogle3d(tb) : Promise.resolve({ ok: true, ligado: false });
return wb.then(function (xb) {
if (xb && xb.ok === false && xb.erro) { y("3D do Google: " + xb.erro + ".", true); xa("3D do Google: " + xb.erro + ".", false); return false; }
return true;
});
}
function Ca() {
var ob = l(), pb = k();
if (!ob || !pb || !(u.fonte === "livre" ? pb.icarEntornoLivre : pb.icarGoogle3d)) { y("O visualizador 3D não carregou: abra o BIM e tente de novo.", true); return Promise.resolve(false); }
if (u.ocupado) return Promise.resolve(false);
if (u.on) return Promise.resolve(Fa());
var qb = ua();
if (!qb) { y("Procure o lugar e desenhe no mapa a área que o 3D vai mostrar (retângulo ou polígono) ou extraia o terreno: o entorno usa essa área, com " + Ia() + " m de folga em volta. Sem desenho, a janela do mapa aberta e aproximada usa 600 × 600 m em volta do centro.", true); if (!t.aberto) kb(); return Promise.resolve(false); }
var rb = ob.dimensoes(qb); if (rb.aviso) y(rb.aviso, true);
if (u.fonte === "livre") return eb(qb, {});
return Da(qb, rb);
}
function Da(ob, pb) {
var qb = l(), rb = k();
u.ocupado = true; y("Pedindo a chave do 3D do Google ao servidor da RA…"); ib();
return w("/ia/geo/google3d", {}).then(function (sb) {
u.ocupado = false;
var tb = qb.mensagemGoogle(sb);
if (tb.tipo !== "ok") {
xa(tb.texto, tb.tipo === "licenca"); ib();
if (u.quedaAuto) return Ua(Ta(tb), ob);
y(tb.texto, true); return false;
}
u.chave = sb.j.chave; xa(null); u.on = true; u.fonteAtiva = "google";
za();
return Ba(true).then(function (ub) {
if (ub) { y("Entorno 3D ligado: " + pb.texto + " + " + u.margem + " m de folga. O logo e os créditos do Google ficam no canto do 3D enquanto estiver ligado."); if (u.quedaAuto) Wa(ob); }
else { u.on = false; u.fonteAtiva = null; za(); if (u.quedaAuto) { ib(); return Ua("o 3D do Google não abriu", ob); } }
ib(); return ub;
});
});
}
function Ea() {
var ob = k(); u.seq++; Va(); u.on = false; u.ocupado = false; u.fonteAtiva = null; u.chave = null; u.ultimaCfg = null; u.mats = []; u.livre = null;
try { if (ob && ob.icarGoogle3d) ob.icarGoogle3d(null); } catch (pb) {}
try { if (ob && ob.icarEntornoLivre) ob.icarEntornoLivre(null); } catch (pb) {}
try { if (ob && ob.grade) ob.grade(true); } catch (pb) {}
za(); xa(null);
}
function Fa() {
var ob = k(); u.seq++; Va(); u.on = false; u.ocupado = false; u.fonteAtiva = null; u.chave = null; u.ultimaCfg = null; u.mats = []; u.livre = null;
try { if (ob && ob.icarEntornoLivre) ob.icarEntornoLivre(null); } catch (pb) {}
try { if (ob && ob.icarGoogle3d) ob.icarGoogle3d(null); } catch (pb) {}
try { if (ob && ob.grade) ob.grade(true); } catch (pb) {}
za();
xa(null); y("Entorno 3D desligado."); ib(); return true;
}
function Ga(ob) { u.modo = l().modoValido(ob); Aa(); ib(); return u.modo; }
function Ha(ob) { u.op = l().opacidade(ob); Aa(); return u.op; }
function Ia() { return u.fonte === "livre" ? u.margemL : u.margem; }
function Ja() {
if (!u.on || u.ocupado) return;
if (u.fonteAtiva === "livre") { var ob = ua(); if (ob) eb(ob, { refazer: true }); } else Ba(true);
}
function Ka(ob) {
var pb = +ob;
if (u.fonte === "livre") {
u.margemL = isFinite(pb) && pb >= 0 && pb <= 3000 ? pb : 500;
if (u.on && u.fonteAtiva === "livre" && !u.ocupado) { var qb = ua(); if (qb) eb(qb, { refazer: true }); }
ib(); return u.margemL;
}
u.margem = isFinite(pb) && pb >= 0 && pb <= 2000 ? pb : 100; if (u.on) Ba(false); ib(); return u.margem;
}
function La(ob) {
var pb = ob === "google" ? "google" : "livre", qb = u.on && !u.ocupado;
if (pb === u.fonte) return u.fonte;
u.fonte = pb;
if (qb) { Ea(); Ca(); } else ib();
return u.fonte;
}
function Ma(ob) { u.quedaAuto = ob !== false; return u.quedaAuto; }
function Na(ob, pb) { var qb = u.livre && u.livre._cota; return qb ? qb(+ob, +pb) : null; }
function Oa() { return { fonte: u.fonte, fonteAtiva: u.fonteAtiva, margemL: u.margemL, livre: u.livre, quedaAuto: u.quedaAuto, on: u.on, ocupado: u.ocupado, modo: u.modo, op: u.op, margem: u.margem, enq: u.enq, cfg: u.ultimaCfg ? { lat: u.ultimaCfg.lat, lon: u.ultimaCfg.lon, norte: u.ultimaCfg.norte, x0: u.ultimaCfg.x0, y0: u.ultimaCfg.y0, zChao: u.ultimaCfg.zChao, altitude: u.ultimaCfg.altitude, regiao: u.ultimaCfg.regiao, recortar: u.ultimaCfg.recortar, temChave: !!u.ultimaCfg.chave } : null, aviso: u.aviso, nMats: u.mats.length }; }
function Pa() { return a.InfEntornoLivre || null; }
function Qa(ob) {
return new Promise(function (pb) { if (!ob) { pb(null); return; } var qb = new a.Image(); qb.onload = function () { pb(qb); }; qb.onerror = function () { pb(null); }; qb.src = "data:image/jpeg;base64," + ob; });
}
function Ra(ob, pb, qb) {
var rb = Pa(), sb = {}, tb = [], ub = { baixados: 0, falhas: 0, motivo: null, licenca: false };
ob.forEach(function (yb) { var zb = I("sat", yb.z, yb.x, yb.y); if (sb[zb]) return; sb[zb] = true; var Ab = t.tiles[zb]; if (!(Ab && Ab.estado === "ok")) tb.push(yb); });
var vb = []; for (var wb = 0; wb < tb.length; wb += rb.LIM.lote) vb.push(tb.slice(wb, wb + rb.LIM.lote));
function xb(yb) {
if (yb >= vb.length || u.seq !== pb) return Promise.resolve(ub);
var zb = vb[yb];
return w("/ia/geo/imagem", { tiles: zb.map(function (Ab) { return { z: Ab.z, x: Ab.x, y: Ab.y }; }) }).then(function (Ab) {
if (u.seq !== pb) return ub;
if (Ab.s === 503 && Ab.j && Ab.j.semChave) { ub.motivo = "falta a chave da Esri no servidor da RA"; return ub; }
if (Ab.s === 403) { ub.motivo = "a foto de satélite exige a licença do OrçaPRO ativa neste programa"; ub.licenca = true; return ub; }
if (Ab.s === 0) { ub.motivo = "sem conexão com o servidor da RA"; return ub; }
if (Ab.s !== 200 || !Ab.j || !Ab.j.tiles) { ub.motivo = (Ab.j && Ab.j.error) ? String(Ab.j.error).slice(0, 120) : "o servidor respondeu " + Ab.s; return ub; }
return Promise.all(Ab.j.tiles.map(function (Bb) { return Qa(Bb && Bb.jpg); })).then(function (Bb) {
Bb.forEach(function (Cb, Db) { var Eb = zb[Db], Fb = I("sat", Eb.z, Eb.x, Eb.y); if (Cb) { t.tiles[Fb] = { estado: "ok", img: Cb }; ub.baixados++; } else { t.tiles[Fb] = { estado: "falhou" }; ub.falhas++; } });
if (qb) qb(yb + 1, vb.length);
return xb(yb + 1);
});
});
}
return xb(0);
}
function Sa(ob) {
var pb = c().createElement("canvas"); pb.width = ob.w; pb.height = ob.h;
var qb = pb.getContext("2d"), rb = 0; qb.fillStyle = "#3b4a35"; qb.fillRect(0, 0, ob.w, ob.h);
ob.tiles.forEach(function (sb) { var tb = t.tiles[I("sat", sb.z, sb.x, sb.y)]; if (tb && tb.estado === "ok" && tb.img) { try { qb.drawImage(tb.img, (sb.x - ob.x0) * 256, (sb.y - ob.y0) * 256, 256, 256); rb++; } catch (ub) {} } });
return { canvas: rb ? pb : null, ok: rb, de: ob.tiles.length };
}
function Ta(ob) {
return ob.tipo === "licenca" ? "sem licença ativa neste programa" : ob.tipo === "sem-chave" ? "o servidor da RA ainda não tem a chave do Google" : ob.tipo === "servidor" ? "o servidor da RA não respondeu" : ob.tipo === "rede" ? "sem conexão com o servidor da RA" : "o Google não abriu";
}
function Ua(ob, pb) {
if (!u.quedaAuto) return Promise.resolve(false);
u.fonte = "livre";
y("O 3D do Google foi recusado (" + ob + "): mostrando o entorno Livre (satélite Esri + relevo Copernicus + prédios OSM).", true);
return eb(pb, { queda: true });
}
function Va() { if (u.vigia) { a.clearInterval(u.vigia); u.vigia = null; } }
function Wa(ob) {
Va(); var pb = 0, qb = k(), rb = u.seq;
u.vigia = a.setInterval(function () {
var sb = qb && qb.icarGoogle3dEstado ? qb.icarGoogle3dEstado() : null; pb++;
if (u.seq !== rb || !u.on || u.fonteAtiva !== "google") { Va(); return; }
if (sb && sb.erro) { Va(); var tb = Pa() ? Pa().motivoQueda(sb.erro) : "o Google recusou o pedido"; Ea(); Ua(tb, ob); return; }
if ((sb && (sb.raiz || sb.visiveis > 0)) || pb > 40) Va();
}, 1000);
}
function Xa(ob) { return { lat: ob.origem.lat, lon: ob.origem.lon, norte: ob.origem.anguloNorte, x0: 0, y0: 0 }; }
function Ya() { return a.InfVegetacao || null; }
function Za() { return a.InfVegetacaoCena || null; }
function _a() {
var ob = {}; try { ob = (Za() && Za().lerPref().config) || {}; } catch (qb) {}
function pb(qb, rb, sb, tb) { qb = +qb; return isFinite(qb) ? Math.min(tb, Math.max(sb, qb)) : rb; }
return { densidade: pb(ob.densidade, 140, 20, 400), altura: pb(ob.altura, 12, 4, 30), variacao: pb(ob.variacao, 0.35, 0, 0.8), cor: /^#[0-9a-f]{6}$/i.test(String(ob.cor || "")) ? ob.cor : (Za() && Za().COR_PADRAO) || "#5a7a38", estacao: ob.estacao === "chuva" || ob.estacao === "seca" ? ob.estacao : "auto", floracao: ob.floracao === true, semente: Math.round(pb(ob.semente, 20261206, 1, 2147483646)) };
}
function $a() {
var ob = { poligonos: [], linhas: [], nLotes: 0, nVias: 0 }, pb = k(), qb = a.InfLote, rb = a.InfLoteOps, sb = [], tb = {}, ub = {}, vb = {};
try { sb = pb && pb.editarOps ? pb.editarOps() : []; } catch (wb) { sb = []; }
(sb || []).forEach(function (wb) { if (wb && wb.op === "infEixo" && wb.id != null) tb[wb.id] = wb; else if (wb && wb.op === "infEixoApagar" && wb.alvo != null) ub[wb.alvo] = 1; });
Object.keys(tb).forEach(function (wb) {
if (ub[wb]) return; var xb = tb[wb], yb = xb.secao || {}, zb = (+yb.larguraE || 3.5) + (+yb.larguraD || 3.5), Ab = (xb.pis || []).map(function (Bb) { return { x: +Bb.x || 0, z: +Bb.z || 0 }; });
if (Ab.length < 2) return;
vb[wb] = { nome: xb.nome, pts: Ab };
ob.linhas.push({ pts: Ab.map(function (Bb) { return [Bb.x, -Bb.z]; }), larg: zb, folga: 1.2, rot: "eixo do projeto" }); ob.nVias++;
});
if (qb && rb && qb.calcular && rb.dasOps) rb.dasOps(sb).forEach(function (wb) {
try {
var xb = qb.calcular(wb, { eixos: vb }); if (!xb || !xb.ok) return;
(xb.lotes || []).forEach(function (yb) { if (yb && yb.anel && yb.anel.p && yb.anel.p.length >= 3) { ob.poligonos.push({ pts: yb.anel.p.map(function (zb) { return [zb[0], -zb[1]]; }), folga: 0.5, rot: "lote" }); ob.nLotes++; } });
(xb.ruas || []).forEach(function (yb) { if (yb && yb.pts && yb.pts.length >= 2) { ob.linhas.push({ pts: yb.pts.map(function (zb) { return [zb[0], -zb[1]]; }), larg: +yb.largura || 8, folga: 1.2, rot: "rua do loteamento" }); ob.nVias++; } });
} catch (yb) {}
});
return ob;
}
function ab(ob) {
var pb = Ya(), qb = g(); if (!pb || !Za() || !qb) return null;
var rb = ob.raster ? pb.mascaraDeRaster(ob.raster, ob.geo) : null, sb = ob.osm ? pb.exclusaoDeOsm(ob.osm, ob.geo) : null, tb = $a();
var ub = function (Cb) { return Cb.map(function (Db) { var Eb = qb.paraMotor(ob.geo, Db.lat, Db.lon); return [Eb.x, Eb.y]; }); };
var vb = t.veg.mata.map(ub).concat(sb ? sb.matas : []), wb = t.veg.desmarca.map(ub);
var xb = t.veg.usarOsm !== false, yb = [], zb = sb ? sb.riosPoligonos.slice() : [], Ab = sb ? sb.lagos.slice() : [];
function Bb(Cb, Db) { var Eb = [0.25, 0.5, 0.75].map(function (Fb) { return Cb[Math.min(Cb.length - 1, Math.floor(Fb * (Cb.length - 1)))]; }); return Db.some(function (Fb) { return Eb.every(function (Gb) { var Hb = Infinity, Ib; for (Ib = 0; Ib + 1 < Fb.pts.length; Ib++) { var Jb = Fb.pts[Ib], Kb = Fb.pts[Ib + 1], Lb = Kb[0] - Jb[0], Mb = Kb[1] - Jb[1], Nb = Lb * Lb + Mb * Mb, Ob = Nb > 0 ? Math.max(0, Math.min(1, ((Gb[0] - Jb[0]) * Lb + (Gb[1] - Jb[1]) * Mb) / Nb)) : 0, Pb = Jb[0] + Lb * Ob - Gb[0], Qb = Jb[1] + Mb * Ob - Gb[1], Rb = Math.sqrt(Pb * Pb + Qb * Qb); if (Rb < Hb) Hb = Rb; } return Hb < 18; }); }); }
if (xb && sb) sb.rios.forEach(function (Cb) { yb.push({ pts: Cb.pts, larg: Cb.larg, sentido: 1, trocarSeContra: true, nome: Cb.nome, tipo: Cb.tipo, larguraDaTag: Cb.larguraDaTag }); });
if (xb) (ob.cursos || []).forEach(function (Cb) { if (!Cb || !Cb.pts || Cb.pts.length < 2) return; var Db = ub(Cb.pts); if (Bb(Db, yb)) return; yb.push({ pts: Db, larg: (window.InfVegetacao && window.InfVegetacao.largDeAgua) ? window.InfVegetacao.largDeAgua({ waterway: Cb.tipo === "rio" ? "river" : "stream", name: Cb.nome }) : (Cb.tipo === "rio" ? 8 : 2), sentido: 1, trocarSeContra: true, nome: Cb.nome || "", tipo: Cb.tipo || "córrego" }); });
t.veg.cursos.forEach(function (Cb) { if (Cb && Cb.pts && Cb.pts.length >= 2) yb.push({ pts: ub(Cb.pts), larg: +Cb.larg > 0 ? +Cb.larg : 5, sentido: Cb.sentido === -1 ? -1 : (Cb.sentido === 1 ? 1 : 0), plantar: true, nome: "desenhado por você", tipo: "curso desenhado" }); });
return { mascara: rb ? rb.classe : null, rios: yb, riosPoligonos: zb, talhoes: sb ? sb.talhoes : [], rast: rb, marcar: vb, desmarcar: wb, nMarcadas: t.veg.mata.length, nMatasOsm: sb ? sb.nMatas : 0, area: ob.area, cota: ob.cota,
excluir: { poligonos: tb.poligonos.concat(sb ? sb.poligonos : []), linhas: tb.linhas.concat(sb ? sb.linhas : []) }, proj: { lotes: tb.nLotes, vias: tb.nVias }, osmEx: sb ? { predios: sb.nPredios, vias: sb.nVias, agua: sb.nAgua } : null, lagos: Ab };
}
function bb(ob, pb) {
return Ya().novo({ semente: pb.semente, densidade: pb.densidade, alturaMedia: pb.altura, variacao: pb.variacao, mascara: ob.mascara, marcar: ob.marcar, desmarcar: ob.desmarcar, excluir: ob.excluir, area: ob.area, cota: ob.cota,
agua: { linhas: ob.rios.map(function (qb) { return { pts: qb.pts, larg: qb.larg, plantar: !!qb.plantar }; }), poligonos: ob.lagos.concat(ob.riosPoligonos) }, talhoes: ob.talhoes });
}
function cb(ob) {
var pb = k(), qb = _a(), rb = Ya(), sb = bb(ob, qb), tb = pb.icarVegetacao({ motor: sb, cor: qb.cor, estacao: qb.estacao, floracao: qb.floracao, lagos: ob.lagos, rios: ob.rios, riosPoligonos: ob.riosPoligonos, cota: ob.cota });
var ub = { nArvoreHa: ob.rast ? ob.rast.nArvore * Math.pow(ob.rast.pixelM, 2) / 10000 : 0, nMatasOsm: ob.nMatasOsm, nMarcadas: ob.nMarcadas, nExcluidas: sb.nExcluidas };
var vb = ub.nArvoreHa > 0 || ub.nMatasOsm > 0 || ub.nMarcadas > 0;
return { ok: !!(tb && tb.ok), temMata: vb, texto: rb.resumo(ub), info: ub, config: qb, perfil: tb && tb.perfil, ligado: tb && tb.ligado, semRaster: !ob.rast };
}
function db(ob, pb) {
var qb = u.livre, rb = qb && qb._vegCtx, sb = k(); if (!rb || !sb || !sb.icarVegetacao) return false;
var tb = _a(), ub = { "veg-dens": "densidade", "veg-alt": "altura", "veg-var": "variacao", "veg-cor": "cor", "veg-sem": "semente", "veg-est": "estacao", "veg-flor": "floracao" }[ob]; if (!ub) return false;
var vb = ub === "cor" || ub === "estacao" ? String(pb.value) : (ub === "floracao" ? !!pb.checked : +String(pb.value).replace(",", ".")); if (ub === "variacao") vb = vb / 100;
tb[ub] = vb; try { Za().gravarPref({ config: tb }); } catch (xb) {}
var wb = cb(rb); qb.veg = wb; ib(); return wb.ok;
}
function eb(ob, pb) {
pb = pb || {};
var qb = l(), rb = Pa(), sb = k(), tb = g();
if (!qb || !rb || !sb || !sb.icarEntornoLivre) { y("O visualizador 3D não carregou: abra o BIM e tente de novo.", true); return Promise.resolve(false); }
var ub = u.margemL, vb = qb.enquadrar(ob, wa(), { margem: ub }), wb = Xa(vb);
if (vb.grande) { y("A área do entorno passa de 5 km de lado: desenhe só a parte que interessa.", true); return Promise.resolve(false); }
var xb = { xmin: vb.regiao.xmin + ub, xmax: vb.regiao.xmax - ub, ymin: vb.regiao.ymin + ub, ymax: vb.regiao.ymax - ub };
var yb = rb.planejar(xb, ub, wb);
if (!yb.ok) { y(yb.motivo, true); return Promise.resolve(false); }
if (yb.cortada) y("A folga foi reduzida de " + Math.round(yb.margemPedida) + " para " + Math.round(yb.margem) + " m: o entorno não passa de 4,9 km de lado.", true);
var zb = ++u.seq; Va(); u.ocupado = true; u.on = true; u.fonteAtiva = "livre"; u.enq = vb;
if (!pb.queda) xa(null);
try { if (sb.grade) sb.grade(false); } catch (Eb) {}
za(); y("Entorno 3D livre: baixando o relevo (Copernicus)…"); ib();
var Ab = function () { return u.seq === zb; };
function Bb(Eb) { if (!Ab()) return false; u.ocupado = false; u.on = false; u.fonteAtiva = null; try { sb.icarEntornoLivre(null); } catch (Fb) {} za(); y(Eb, true); ib(); return false; }
var Cb = {};
function Db(Eb) {
if (Eb >= yb.pedidosRelevo.length) return Promise.resolve(true);
var Fb = yb.pedidosRelevo[Eb];
var Gb = t.veg, Hb = C();
var Ib = function (Jb) {
var Kb = { poligono: Fb.poligono };
if (Jb) Kb.fonte = "fabdem";
if (!Gb.corrigir || Jb) Kb.mata = false;
if (!Gb.corrigir || !Gb.usarOsm) Kb.cursos = false;
Kb.mascara10m = true;
return Kb;
};
return z("/__mapa/relevo", Ib, Hb).then(function (Jb) {
if (!Ab()) return false;
if (Jb.s !== 200 || !Jb.j || !Jb.j.ok) { if (Fb.id === "total") { Cb.erro = (Jb.j && Jb.j.error) || "o servidor local respondeu " + Jb.s; return false; } return Db(Eb + 1); }
var Kb = rb.corrigirResposta(Jb.j, { corrigir: Gb.corrigir, usarOsm: Gb.usarOsm, marcas: { mata: Gb.mata.map(function (Lb) { return Lb; }), desmarca: Gb.desmarca }, cursos: Gb.cursos, profLeito: Gb.prof, largMargem: Gb.larg });
if (Fb.id === "total") { Cb.texto = Kb.texto; Cb.stats = Kb.stats; Cb.raster10m = Jb.j.mata && Jb.j.mata.raster10m ? Jb.j.mata.raster10m : null; Cb.cursos = Jb.j.cursos && Jb.j.cursos.ok ? Jb.j.cursos.lista : null; Kb.avisos.forEach(function (Lb) { y(Lb, true); }); }
Cb[Fb.id] = { resp: Kb.resp, campo: rb.construirCampo(Kb.resp), caixa: Fb.caixa };
return Db(Eb + 1);
});
}
return Db(0).then(function (Eb) {
if (!Ab()) return false;
if (!Eb || !Cb.total || !Cb.total.campo) return Bb("Não consegui o relevo do entorno: " + (Cb.erro || "a grade veio vazia") + ".");
var Fb = Cb.fino && Cb.fino.campo ? rb.compor(Cb.total.campo, Cb.fino.campo, wb, Cb.fino.caixa, 80) : Cb.total.campo;
var Gb = []; yb.niveis.forEach(function (Hb) { Hb.tiles.forEach(function (Ib) { Gb.push(Ib); }); });
y("Baixando a foto de satélite (Esri): " + yb.nTiles + " blocos em " + yb.niveis.length + " nível(is)…");
return Ra(Gb, zb).then(function (Hb) {
if (!Ab()) return false;
var Ib = yb.niveis.map(Sa), Jb = Ib.some(function (Kb) { return !!Kb.canvas; });
if (!Jb) y("Sem a foto de satélite" + (Hb.motivo ? " (" + Hb.motivo + ")" : "") + ": o relevo vai com uma cor de terra, só como pista de altura.", true);
else if (Ib.some(function (Kb) { return Kb.ok < Kb.de; })) y("A foto de satélite não cobriu tudo: " + Ib.map(function (Kb, Lb) { return "nível " + (Lb + 1) + ": " + Kb.ok + " de " + Kb.de + " blocos"; }).join("; ") + ".", true);
if (Hb.licenca && pb.queda !== true) xa("O servidor da RA recusou a foto de satélite: " + Hb.motivo + ". Ative sua licença do OrçaPRO neste programa: " + qb.CAMINHO_LICENCA + ".", true);
y("Buscando prédios e matas no OpenStreetMap…");
return w("/ia/geo/entorno", { lat: vb.centro.lat, lon: vb.centro.lon, raio: Math.min(1000, Math.ceil(vb.raio_m)) }).then(function (Kb) {
if (!Ab()) return false;
var Lb = Kb && Kb.s === 200 && Kb.j && Kb.j.ok;
if (!Lb) y("Prédios e matas do OpenStreetMap indisponíveis agora (" + ((Kb && Kb.j && Kb.j.error) ? String(Kb.j.error).slice(0, 100) : "o servidor respondeu " + (Kb ? Kb.s : "—")) + "): o entorno segue só com relevo e foto.", true);
var Mb = va(), Nb = rb.ajusteAltura(Mb, Fb, wb), Ob = Mb.length ? qb.mediana(Mb.map(function (dc) { return dc.y; })) : 0;
var Pb = Mb.length ? Nb.dz : -Fb.z(wb.lat, wb.lon);
var Qb = Mb.length && Ob != null ? Ob : 0;
var Rb = yb.niveis.length - 1, Sb = yb.niveis.map(function (dc, ec) {
var fc = rb.malhaNivel(dc, Fb.z, wb, { dz: Pb, descida: 0.1 + 0.03 * dc.passo_m, ultimo: ec === Rb, semFoto: !Ib[ec].canvas });
return { pos: fc.pos, uv: fc.uv, cor: fc.cor, idx: fc.idx, canvas: Ib[ec].canvas, z: dc.z, w: dc.w, h: dc.h };
});
var Tb = Lb ? rb.predios(Kb.j, wb, Fb.z, yb.total, { dz: Pb }) : null, Ub = Lb ? rb.florestas(Kb.j, wb, Fb.z, yb.total, { dz: Pb, porM2: 45 }) : null;
var Vb = rb.atribuicoes({ sat: Jb, osm: !!(Lb && ((Tb && Tb.ok && Tb.total) || (Ub && Ub.matas))), relevo: Fb });
Fb.relevoTexto = Cb.texto || "";
var Wb = function (dc, ec) { var fc = tb.deMotor(wb, dc, ec); return Fb.z(fc.lat, fc.lon) + Pb; };
var Xb = sb.icarVegetacao ? ab({ geo: wb, raster: Cb.raster10m || null, cursos: Cb.cursos || null, osm: Lb ? Kb.j : null, area: yb.total, cota: Wb }) : null;
var Yb = { niveis: Sb, predios: Tb && Tb.ok ? Tb.lista : [], arvores: Xb ? [] : (Ub && Ub.ok ? Ub.arvores : []), escalaArvore: 2, atribuicao: Vb, nevoa: { raio: yb.lado_m / 2 }, alcance: yb.lado_m };
var Zb = sb.icarEntornoLivre(Yb);
if (!Zb || Zb.ok === false) return Bb("O 3D livre não abriu: " + ((Zb && Zb.erro) || "erro no visualizador") + ".");
var _b = Xb ? cb(Xb) : null;
u.livre = { pl: { lado_m: yb.lado_m, margem: yb.margem, niveis: yb.niveis.map(function (dc) { return { z: dc.z, resolucao_m: dc.resolucao_m, tiles: dc.tiles.length, passo_m: dc.passo_m }; }), nTiles: yb.nTiles }, fotos: Ib.map(function (dc) { return { ok: dc.ok, de: dc.de }; }), semFoto: !Jb,
relevo: { fonteId: Fb.fonteId, passo: Fb.passo, buracos: Fb.buracos, composto: !!Fb.composto, texto: Cb.texto || "", correcao: Fb.correcao }, dz: Pb, zChao: Qb, ajuste: Nb, predios: Tb && Tb.ok ? Tb.total : 0, estimadas: Tb && Tb.ok ? Tb.estimadas : 0,
arvores: Xb ? 0 : (Ub && Ub.ok ? Ub.arvores.length : 0), matas: Ub && Ub.ok ? Ub.matas : 0, osm: !!Lb, atrib: Vb, vertices: Zb.vertices, _cota: Wb, veg: _b, _vegCtx: Xb };
if (_b && _b.texto) y(_b.texto, !_b.temMata);
var $b = (xb.xmin + xb.xmax) / 2, ac = (xb.ymin + xb.ymax) / 2, bc = Math.max(qb.RAIO_MIN, Math.sqrt(Math.pow(xb.xmax - xb.xmin, 2) + Math.pow(xb.ymax - xb.ymin, 2)) / 2 + 150);
var cc = qb.camera({ x: $b, y: ac }, Qb, bc, { elev: 35, fov: 60 });
u.cam = cc;
if (!pb.refazer && sb.aplicarVista) { try { sb.aplicarVista({ camera: { pos: cc.pos, alvo: cc.alvo, up: cc.up } }); } catch (dc) {} }
Aa();
u.ocupado = false;
y("Entorno 3D livre ligado: " + rb.resumo(yb, Object.assign({}, u.livre, { relevoTexto: Cb.texto || "" })) + ". Créditos no canto do 3D.");
if (Nb.origem !== "superfície do projeto") y("Sem superfície extraída: a origem da obra ficou na cota 0 m. Extraia a topografia para o relevo ficar na cota real.", true);
ib(); return true;
});
});
}).catch(function (Eb) { return Bb("O entorno livre falhou: " + ((Eb && Eb.message) || Eb) + "."); });
}
function fb() {
var ob = c(); if (ob.getElementById("inf-mapa-css")) return;
var pb = ob.createElement("style"); pb.id = "inf-mapa-css";
pb.textContent =
"#inf-mapa{position:fixed;left:50%;top:54px;transform:translateX(-50%);width:min(1240px,calc(100vw - 24px));height:min(740px,calc(100vh - 70px));background:#fff;color:#1b2a1b;border:1px solid #9bb59a;border-radius:10px;box-shadow:0 14px 48px rgba(0,0,0,.35);z-index:9600;display:none;flex-direction:column;font:13px/1.4 system-ui,Segoe UI,sans-serif}" +
"#inf-mapa .im-topo{display:flex;align-items:center;gap:10px;padding:8px 14px;background:#3E7D3A;color:#fff;border-radius:9px 9px 0 0;font-weight:600;font-size:14px}#inf-mapa .im-topo span{flex:1}" +
"#inf-mapa .im-x{background:transparent;border:0;color:#fff;font-size:20px;cursor:pointer;line-height:1}" +
"#inf-mapa .im-corpo{flex:1;display:flex;min-height:0}#inf-mapa .im-esq{width:340px;border-right:1px solid #d5e0d4;overflow:auto;padding:10px 12px;background:#f6f9f5}" +
"#inf-mapa .im-dir{flex:1;display:flex;flex-direction:column;min-width:0}#inf-mapa .im-cv{flex:1;min-height:0;position:relative;background:#dde3e6}" +
"#inf-mapa canvas{position:absolute;left:0;top:0;width:100%;height:100%}" +
"#inf-mapa #im-foco{position:absolute;left:0;top:0;width:1px;height:1px;opacity:0;border:0;padding:0;margin:0;pointer-events:none}" +
"#inf-mapa .im-dica{margin-top:6px;padding:6px 8px;border:1px solid #cddccb;background:#fff;border-radius:6px;font-size:12px;color:#33502f}#inf-mapa .im-dica b{color:#1b2a1b}" +
"#inf-mapa .im-lados{max-height:96px;overflow:auto;font-size:12px;margin-top:3px;border:1px solid #e0e8df;border-radius:5px;background:#fff;padding:3px 6px}" +
"#inf-mapa .im-mudou{margin-top:6px;padding:6px 8px;border:1px solid #e0a64a;background:#fff4e0;border-radius:6px;font-size:12px;color:#7a4a00}" +
"#inf-mapa input.im-num{width:46%;display:inline-block}" +
"#inf-mapa h4{margin:10px 0 5px;font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:#4d6b4b}" +
"#inf-mapa input[type=text]{font:inherit;padding:5px 7px;border:1px solid #b9c9b8;border-radius:5px;width:100%;box-sizing:border-box}" +
"#inf-mapa .im-bt{display:inline-block;margin:2px 3px 2px 0;padding:5px 9px;border:1px solid #9bb59a;border-radius:6px;background:#fff;cursor:pointer;font:inherit;color:#1b2a1b}" +
"#inf-mapa .im-bt:hover{background:#eaf3e8}#inf-mapa .im-bt.on{background:#3E7D3A;color:#fff;border-color:#2c5d2a}#inf-mapa .im-bt.pri{background:#3E7D3A;color:#fff;border-color:#2c5d2a;font-weight:600}#inf-mapa .im-bt[disabled]{opacity:.5;cursor:default}" +
"#inf-mapa .im-res{display:block;width:100%;text-align:left;margin:2px 0;padding:4px 6px;border:1px solid #d5e0d4;border-radius:5px;background:#fff;cursor:pointer;font:inherit;font-size:12px}" +
"#inf-mapa .im-msg{margin-top:6px;font-size:12px;color:#33502f;white-space:pre-wrap}#inf-mapa .im-aviso{color:#8a4b00}" +
"#inf-mapa .im-sat{padding:6px 10px;background:#fff4e0;border-bottom:1px solid #e8c88a;color:#7a4a00;font-size:12px}" +
"#inf-mapa .im-fixo{margin-top:8px;padding:7px 9px;border:1px solid #e5c28a;background:#fff8ec;border-radius:6px;font-size:12px;color:#6b4300}";
ob.head.appendChild(pb);
}
function gb() {
var ob = c(); fb();
var pb = ob.getElementById("inf-mapa"); if (pb) return pb;
pb = ob.createElement("div"); pb.id = "inf-mapa"; b = pb;
pb.innerHTML = "<div class='im-topo'><span>Terreno pelo mapa</span><button class='im-x' data-im='fechar' title='Fechar'>&times;</button></div>" +
"<div class='im-corpo'><div class='im-esq' id='im-esq'></div><div class='im-dir'><div id='im-banda'></div><div class='im-cv' id='im-cv'><canvas id='im-canvas'></canvas><input type='text' id='im-foco' readonly aria-label='Edição do contorno: setas, Delete e Ctrl+Z' tabindex='-1'></div></div></div>";
ob.body.appendChild(pb);
pb.addEventListener("click", function (sb) {
var tb = sb.target; while (tb && tb !== pb && !(tb.getAttribute && tb.getAttribute("data-im"))) tb = tb.parentNode;
if (tb && tb !== pb && tb.getAttribute) hb(tb.getAttribute("data-im"), tb);
});
pb.addEventListener("keydown", function (sb) {
if (sb.target && sb.target.id === "im-q" && (sb.key === "Enter" || sb.keyCode === 13)) { sb.preventDefault(); oa(sb.target.value); return; }
if (sb.target && (sb.target.id === "im-vlat" || sb.target.id === "im-vlon") && sb.key === "Enter") { sb.preventDefault(); da(); return; }
if (sb.target && sb.target.id === "im-foco") ha(sb);
});
pb.addEventListener("change", function (sb) {
var tb = sb.target, ub = tb && tb.getAttribute ? tb.getAttribute("data-im") : null;
if (ub && ub.indexOf("v-") === 0) { E(ub, tb); return; }
if (ub && ub.indexOf("veg-") === 0) { db(ub, tb); return; }
if (ub === "ent-modo") Ga(tb.getAttribute("data-v")); else if (ub === "ent-fonte") La(tb.getAttribute("data-v")); else if (ub === "ent-margem") Ka(tb.value);
});
pb.addEventListener("input", function (sb) { var tb = sb.target; if (tb && tb.getAttribute && tb.getAttribute("data-im") === "ent-op") { Ha(+tb.value / 100); var ub = ob.getElementById("im-ent-op"); if (ub) ub.textContent = Math.round(u.op * 100) + "%"; } });
var qb = ob.getElementById("im-canvas");
function rb(sb) { var tb = qb.getBoundingClientRect(); return { x: sb.clientX - tb.left, y: sb.clientY - tb.top }; }
qb.addEventListener("mousedown", function (sb) {
if (sb.button !== 0) return; var tb = rb(sb), ub = R(tb.x, tb.y), vb = ob.getElementById("im-foco");
sb.preventDefault(); try { if (vb) vb.focus(); } catch (Eb) {}
if (t.modo === "ret") { V(); t.arrasto = { tipo: "ret", a: ub, b: ub }; return; }
if (Y() && !sb.altKey) {
var wb = X(), xb = f(), yb = xb.hitVertice(wb, tb.x, tb.y), zb = yb < 0 ? xb.hitMeio(wb, tb.x, tb.y) : -1, Ab = xb.clonar(t.poly);
if (yb >= 0) { t.sel = yb; t.arrasto = { tipo: "vert", i: yb, base: Ab, moveu: false, x: tb.x, y: tb.y }; T(); return; }
if (zb >= 0) {
var Bb = xb.pontoMeio(wb, zb), Cb = R(Bb.x, Bb.y), Db = xb.inserir(t.poly, zb, Cb);
if (Db) { t.poly = Db; t.sel = zb + 1; t.arrasto = { tipo: "vert", i: zb + 1, base: Ab, moveu: false, criou: true, x: tb.x, y: tb.y }; t.cruza = false; T(); return; }
}
if (sb.shiftKey || xb.dentro(wb, tb.x, tb.y)) { t.arrasto = { tipo: "tudo", base: Ab, ancora: ub, moveu: false, x: tb.x, y: tb.y }; t.sel = -1; T(); return; }
}
t.arrasto = { tipo: "pan", x: tb.x, y: tb.y, lat: t.lat, lon: t.lon, moveu: false };
});
qb.addEventListener("mousemove", function (sb) {
if (t.arrasto) { qb.style.cursor = (t.arrasto.tipo === "tudo" || t.arrasto.tipo === "pan") ? "grabbing" : "crosshair"; return; }
if (!Y()) { qb.style.cursor = t.modo === "nav" ? "" : "crosshair"; return; }
var tb = rb(sb), ub = X(), vb = f();
qb.style.cursor = vb.hitVertice(ub, tb.x, tb.y) >= 0 ? "crosshair" : vb.hitMeio(ub, tb.x, tb.y) >= 0 ? "copy" : vb.dentro(ub, tb.x, tb.y) ? "move" : "";
});
qb.addEventListener("contextmenu", function (sb) {
if (!Y()) return; var tb = rb(sb), ub = f().hitVertice(X(), tb.x, tb.y);
if (ub < 0) return; sb.preventDefault(); t.sel = ub; ba();
});
d("mousemove", function (sb) {
if (!t.arrasto || !t.aberto) return; var tb = rb(sb), ub = t.arrasto;
if (ub.tipo === "ret") { ub.b = R(tb.x, tb.y); T(); }
else if (ub.tipo === "vert" || ub.tipo === "tudo") {
if (Math.abs(tb.x - ub.x) + Math.abs(tb.y - ub.y) > 2) ub.moveu = true;
if (!ub.moveu) return;
var vb = R(tb.x, tb.y), wb = f();
if (ub.tipo === "vert") t.poly = wb.mover(t.poly, ub.i, vb) || t.poly;
else { var xb = wb.deslocamentoM(ub.base, ub.ancora, vb); t.poly = wb.transladar(ub.base, xb.e, xb.n) || t.poly; }
t.cruza = wb.checar(t.poly).cruza; ja(); T();
}
else {
var yb = tb.x - ub.x, zb = tb.y - ub.y; if (Math.abs(yb) + Math.abs(zb) > 3) ub.moveu = true;
var Ab = e().mundo(ub.lat, ub.lon, t.z), Bb = e().deMundo(Ab.x - yb, Ab.y - zb, t.z); t.lat = Math.max(-84, Math.min(84, Bb.lat)); t.lon = Bb.lon; T();
}
});
d("mouseup", function (sb) {
var tb = t.arrasto; if (!tb || !t.aberto) return; t.arrasto = null; var ub = rb(sb);
if (tb.tipo === "ret") {
var vb = e().retangulo(tb.a, tb.b), wb = e().area(vb);
if (wb.m2 < 4) { t.poly = []; T(); ib(); return; }
W(vb); jb();
} else if (tb.tipo === "vert" || tb.tipo === "tudo") {
var xb = f(), yb = tb.moveu || tb.criou;
if (!yb) { t.poly = tb.base; if (tb.tipo === "tudo") t.sel = -1; t.cruza = false; jb(); return; }
var zb = xb.checar(t.poly);
if (!zb.ok) { t.poly = tb.base; t.cruza = false; t.sel = tb.criou ? -1 : tb.i; y(zb.motivo, true); jb(); return; }
t.cruza = false;
Z(tb.tipo === "tudo" ? "Contorno movido." : tb.criou ? "Vértice criado no meio do lado (" + t.poly.length + " vértices)." : "Vértice " + (tb.i + 1) + " movido.");
} else {
if (!tb.moveu && t.modo === "poly") { var Ab = R(ub.x, ub.y); t.poly.push({ lat: Ab.lat, lon: Ab.lon }); t.fechado = false; ib(); T(); }
else if (!tb.moveu && A(t.modo)) { var Bb = R(ub.x, ub.y); t.rasc.push({ lat: Bb.lat, lon: Bb.lon }); ib(); T(); }
else if (!tb.moveu && t.sel >= 0) { t.sel = -1; jb(); }
else P();
}
});
qb.addEventListener("dblclick", function (sb) { if (t.modo === "poly" && t.poly.length >= 4) { t.poly.pop(); ga(); } else if (A(t.modo) && t.rasc.length >= 2) { t.rasc.pop(); D(); } });
qb.addEventListener("wheel", function (sb) {
sb.preventDefault(); var tb = rb(sb), ub = R(tb.x, tb.y), vb = Math.max(3, Math.min(19, t.z + (sb.deltaY < 0 ? 1 : -1)));
if (vb === t.z) return; t.z = vb;
var wb = e().mundo(ub.lat, ub.lon, vb), xb = e().deMundo(wb.x - tb.x + t.w / 2, wb.y - tb.y + t.h / 2, vb); t.lat = xb.lat; t.lon = xb.lon; jb(); P();
}, { passive: false });
d("resize", function () { if (t.aberto) { T(); P(); } });
return pb;
}
function hb(ob, pb) {
if (ob === "fechar") return lb();
if (ob === "buscar") { var qb = c().getElementById("im-q"); return oa(qb ? qb.value : ""); }
if (ob === "res") return ma(t.resultados[+pb.getAttribute("data-i")]);
if (ob === "ret") return fa(t.modo === "ret" ? "nav" : "ret");
if (ob === "poly") return fa(t.modo === "poly" ? "nav" : "poly");
if (ob === "fechar-poly") return ga();
if (ob === "limpar") { V(); t.modo = "nav"; return jb(); }
if (ob === "aplicar-coord") return da();
if (ob === "desfazer") return $();
if (ob === "refazer") return aa();
if (ob === "apagar-vertice") return ba();
if (ob === "mais") { t.z = Math.min(19, t.z + 1); jb(); return P(); }
if (ob === "menos") { t.z = Math.max(3, t.z - 1); jb(); return P(); }
if (ob === "entorno3d") return Ca();
if (ob === "ent-enquadrar") return Ba(true);
if (ob === "v-mata" || ob === "v-desmarca" || ob === "v-curso") { var rb = ob.slice(2); return fa(t.modo === rb ? "nav" : rb); }
if (ob === "v-concluir") return D();
if (ob === "v-cancelar") { t.rasc = []; t.modo = "nav"; return jb(); }
if (ob === "v-inverter") { var sb = t.veg.cursos[+pb.getAttribute("data-i")]; if (sb) { sb.sentido = sb.sentido === 1 ? -1 : 1; y("Sentido do curso d'água " + (+pb.getAttribute("data-i") + 1) + " fixado: " + (sb.sentido === 1 ? "como desenhado" : "invertido") + "."); } return jb(); }
if (ob === "v-apagar") { var tb = pb.getAttribute("data-k") === "curso" ? t.veg.cursos : pb.getAttribute("data-k") === "mata" ? t.veg.mata : t.veg.desmarca; tb.splice(+pb.getAttribute("data-i"), 1); return jb(); }
if (ob === "v-limpar") { t.veg.mata = []; t.veg.desmarca = []; t.veg.cursos = []; t.rasc = []; t.modo = "nav"; y("Marcas de vegetação e de curso d'água apagadas."); return jb(); }
if (ob === "extrair") return qa();
if (ob === "substituir") return ra();
if (ob === "ver-sup") { lb(); if (a.InfSuperficieUI) a.InfSuperficieUI.abrir(); return; }
if (ob === "sat-de-novo") { t.sat = { estado: "desconhecido", motivo: "" }; t.tiles = {}; jb(); return O(); }
}
function ib() {
var ob = c(), pb = ob && ob.getElementById("im-esq"); if (!t.aberto || !pb) return;
var qb = U(), rb = [], sb = ob.activeElement && ob.activeElement.id === "im-q";
var tb = ob.getElementById("im-q") ? ob.getElementById("im-q").value : "";
rb.push("<h4>1. Procurar o lugar</h4><input type='text' id='im-q' placeholder='cidade, endereço, coordenada ou Plus Code' value='" + o(tb) + "'>");
rb.push("<div><button class='im-bt pri' data-im='buscar'>Buscar</button><button class='im-bt' data-im='menos' title='Afastar'>−</button><button class='im-bt' data-im='mais' title='Aproximar'>+</button> <span class='im-msg' style='margin:0'>zoom " + t.z + "</span></div>");
t.resultados.forEach(function (Fb, Gb) { rb.push("<button class='im-res' data-im='res' data-i='" + Gb + "'>" + o(String(Fb.nome || "").slice(0, 90)) + "</button>"); });
rb.push("<h4>2. Desenhar a área</h4>");
rb.push("<button class='im-bt" + (t.modo === "ret" ? " on" : "") + "' data-im='ret'>Retângulo</button><button class='im-bt" + (t.modo === "poly" ? " on" : "") + "' data-im='poly'>Polígono</button><button class='im-bt' data-im='limpar'>Limpar</button>");
if (t.modo === "ret") rb.push("<div class='im-msg'>Arraste no mapa para desenhar o retângulo.</div>");
if (t.modo === "poly") rb.push("<div class='im-msg'>Clique nos vértices (" + t.poly.length + ") e <button class='im-bt' data-im='fechar-poly'>Fechar polígono</button> (ou duplo clique).</div>");
rb.push("<div id='im-med'>" + ia() + "</div>");
if (Y()) {
var ub = f(), vb = t.sel >= 0 ? t.poly[t.sel] : null;
rb.push("<div class='im-dica'><b>Corrigir o contorno:</b> arraste um <b>quadrado</b> (vértice) · arraste a <b>bolinha</b> do meio de um lado para criar vértice · arraste <b>por dentro</b> para mover tudo (fora dele, ou com Alt, arrasta o mapa) · <b>botão direito</b> ou <b>Delete</b> apaga o vértice selecionado (mínimo 3) · <b>setas</b> movem 0,5 m (Shift 5 m) · <b>Ctrl+Z</b> / <b>Ctrl+Y</b>.</div>");
rb.push("<div style='margin-top:4px'><button class='im-bt' data-im='desfazer'" + (ub.podeDesfazer(t.hist) ? "" : " disabled") + " title='Ctrl+Z'>Desfazer</button><button class='im-bt' data-im='refazer'" + (ub.podeRefazer(t.hist) ? "" : " disabled") + " title='Ctrl+Y'>Refazer</button><button class='im-bt' data-im='apagar-vertice'" + (t.sel >= 0 && t.poly.length > ub.MIN_VERTICES ? "" : " disabled") + " title='Delete ou botão direito'>Apagar vértice</button></div>");
if (vb) rb.push("<div class='im-msg'><b>Vértice " + (t.sel + 1) + " de " + t.poly.length + "</b> (graus decimais; Enter aplica)<br><input type='text' class='im-num' id='im-vlat' value='" + vb.lat.toFixed(7).replace(".", ",") + "' aria-label='Latitude'> <input type='text' class='im-num' id='im-vlon' value='" + vb.lon.toFixed(7).replace(".", ",") + "' aria-label='Longitude'> <button class='im-bt' data-im='aplicar-coord'>Aplicar</button></div>");
if (ka()) rb.push("<div class='im-mudou'><b>O contorno mudou — extraia de novo.</b> A superfície que já está na obra continua sendo a do contorno anterior; ela só muda quando você extrair outra vez.</div>");
}
rb.push("<h4>3. Terreno sem vegetação</h4>");
rb.push("<label style='display:block'><input type='checkbox' data-im='v-corrigir'" + (t.veg.corrigir ? " checked" : "") + "> <b>Corrigir vegetação (tirar copa das árvores)</b></label>");
rb.push("<div class='im-msg' style='margin:2px 0 4px;color:#444'>O relevo de satélite mede o topo das copas: a mata ciliar vira \"morro\" onde passa o rio. Ligado, a extração tira os pontos sob mata (máscara da ESA WorldCover, 10 m, com folga de 1 pixel de 30 m) e reinterpola o chão a partir do chão aberto em volta. <b>Sob a mata o terreno é estimado: incerteza maior; serve para estudo.</b></div>");
if (t.veg.corrigir) {
var wb = t.veg, xb = { mata: "Marcar mata", desmarca: "Desmarcar", curso: "Marcar curso d'água" };
rb.push("<div><button class='im-bt" + (t.modo === "mata" ? " on" : "") + "' data-im='v-mata' title='Polígono sobre uma mata que a máscara não viu'>Marcar mata</button><button class='im-bt" + (t.modo === "desmarca" ? " on" : "") + "' data-im='v-desmarca' title='Polígono onde a máscara errou (não é mata)'>Desmarcar</button><button class='im-bt" + (t.modo === "curso" ? " on" : "") + "' data-im='v-curso' title='Linha sobre o rio, vista no satélite'>Marcar curso d'água</button></div>");
if (A(t.modo)) rb.push("<div class='im-msg'><b>" + xb[t.modo] + ":</b> clique no mapa (" + t.rasc.length + " ponto" + (t.rasc.length === 1 ? "" : "s") + "); duplo clique ou <button class='im-bt' data-im='v-concluir'>Concluir</button> <button class='im-bt' data-im='v-cancelar'>Cancelar</button>" + (t.modo === "curso" ? "<br>Clique de montante para jusante (o sentido da água)." : "") + "</div>");
var yb = [];
wb.mata.forEach(function (Fb, Gb) { yb.push("<div class='im-msg' style='margin:2px 0'>Mata " + (Gb + 1) + " <button class='im-bt' data-im='v-apagar' data-k='mata' data-i='" + Gb + "'>Apagar</button></div>"); });
wb.desmarca.forEach(function (Fb, Gb) { yb.push("<div class='im-msg' style='margin:2px 0'>Desmarcada " + (Gb + 1) + " <button class='im-bt' data-im='v-apagar' data-k='desmarca' data-i='" + Gb + "'>Apagar</button></div>"); });
wb.cursos.forEach(function (Fb, Gb) { yb.push("<div class='im-msg' style='margin:2px 0'>Curso d'água " + (Gb + 1) + " — sentido: <b>" + (Fb.sentido === 0 ? "deduzido pelo terreno" : Fb.sentido === 1 ? "como desenhado" : "invertido") + "</b> <button class='im-bt' data-im='v-inverter' data-i='" + Gb + "' title='Inverte a seta'>Inverter</button> <button class='im-bt' data-im='v-apagar' data-k='curso' data-i='" + Gb + "'>Apagar</button></div>"); });
if (yb.length) rb.push(yb.join("") + "<button class='im-bt' data-im='v-limpar'>Apagar todas as marcas</button>");
rb.push("<label style='display:block;margin-top:4px'><input type='checkbox' data-im='v-osm'" + (wb.usarOsm ? " checked" : "") + "> Usar os rios e córregos do OpenStreetMap (waterway)</label>");
rb.push("<div class='im-msg' style='margin:2px 0'>Premissas do leito (editáveis): profundidade <input type='number' class='im-num' min='0' max='10' step='0.1' value='" + String(wb.prof).replace(",", ".") + "' data-im='v-prof' style='width:56px'> m · faixa de margem <input type='number' class='im-num' min='0' max='300' step='5' value='" + wb.larg + "' data-im='v-larg' style='width:56px'> m</div>");
rb.push("<label style='display:block'><input type='checkbox' data-im='v-hach'" + (wb.hachura ? " checked" : "") + "> Mostrar as áreas reinterpoladas (contorno verde tracejado) e o leito (linha azul) na planta e no mapa</label>");
}
if (C()) {
rb.push("<h4 style='margin-top:8px'>Fonte do relevo</h4>");
rb.push("<label style='display:block'><input type='checkbox' data-im='v-fab'" + (t.fab ? " checked" : "") + "> <b>Relevo: FABDEM — uso não comercial</b></label>");
rb.push("<div style='margin:2px 0;font-size:10px;opacity:.7'>FABDEM V1-2 © University of Bristol (Hawker et al. 2022), CC BY-NC-SA 4.0.</div>");
if (t.fab) rb.push("<label style='display:block'><input type='checkbox' data-im='v-matefab'" + (t.veg.mataSobreFab ? " checked" : "") + "> Aplicar também a máscara de mata sobre o FABDEM (ele já tira a floresta; só o curso d'água é indispensável)</label>");
}
rb.push("<h4>4. Extrair</h4>");
rb.push("<button class='im-bt pri' data-im='extrair'" + (qb && !t.busy ? "" : " disabled") + ">Extrair topografia</button>");
rb.push("<button class='im-bt' data-im='substituir' title='Importa o levantamento (CSV/TXT, UTM) na mesma origem e troca a superfície de satélite'>Substituir pelo levantamento</button>");
if (t.ultimo) rb.push("<button class='im-bt' data-im='ver-sup'>Ver em Superfícies</button>");
if (G()) rb.push("<div class='im-mudou'><b>A opção de vegetação ou as marcas mudaram — extraia de novo.</b> A superfície que já está na obra segue como foi extraída.</div>");
rb.push("<h4>5. Entorno 3D</h4>");
var zb = u.fonte === "livre", Ab = zb ? "Livre" : "Google";
rb.push("<div class='im-msg' style='margin:0 0 4px'>Fonte do entorno: " +
[["livre", "Livre (satélite Esri + relevo Copernicus + prédios OSM)"], ["google", "Google 3D fotorrealista"]].map(function (Fb) { return "<label style='display:block'><input type='radio' name='im-ent-fonte' data-im='ent-fonte' data-v='" + Fb[0] + "'" + (u.fonte === Fb[0] ? " checked" : "") + (u.ocupado ? " disabled" : "") + "> " + Fb[1] + "</label>"; }).join("") + "</div>");
rb.push("<button class='im-bt" + (u.on ? " on" : " pri") + "' data-im='entorno3d'" + (u.ocupado ? " disabled" : "") + " title='Liga o entorno em 3D no 3D inteiro, centrado na área desenhada, com a superfície extraída por cima na mesma origem e cota'>" + (u.ocupado ? "Montando o entorno…" : u.on ? "Desligar entorno 3D" : "Entorno 3D") + "</button>");
if (u.on) {
rb.push("<div class='im-msg' style='margin-top:4px'>Camadas: " +
[["sobreposto", Ab + " + terreno do projeto"], ["so-google", "Só " + Ab], ["so-projeto", "Só terreno do projeto"]].map(function (Fb) { return "<label style='display:block'><input type='radio' name='im-ent-modo' data-im='ent-modo' data-v='" + Fb[0] + "'" + (u.modo === Fb[0] ? " checked" : "") + "> " + Fb[1] + "</label>"; }).join("") +
"<label style='display:block;margin-top:4px'>Transparência do terreno do projeto: <input type='range' min='0' max='100' step='5' value='" + Math.round(u.op * 100) + "' data-im='ent-op' style='vertical-align:middle;width:120px'> <span id='im-ent-op'>" + Math.round(u.op * 100) + "%</span> opaco</label>" +
"<label style='display:block;margin-top:4px'>Folga em volta da área (m): <input type='number' min='0' max='" + (zb ? 3000 : 2000) + "' step='" + (zb ? 100 : 50) + "' value='" + Ia() + "' data-im='ent-margem' style='width:70px'></label>" +
"<button class='im-bt' data-im='ent-enquadrar'>Enquadrar de novo</button></div>");
if (u.fonteAtiva === "livre" && u.livre) rb.push("<div class='im-msg' id='im-ent-livre' style='color:#444'>" + o(u.livre.pl.niveis.map(function (Fb, Gb) { return "foto " + Fb.z + " (≈ " + String(Fb.resolucao_m).replace(".", ",") + " m/px, " + (u.livre.fotos[Gb] ? u.livre.fotos[Gb].ok + " de " + u.livre.fotos[Gb].de : "sem") + " blocos)"; }).join(" · ")) + " · relevo " + o(u.livre.relevo.fonteId) + (u.livre.relevo.texto ? " (" + o(u.livre.relevo.texto) + ")" : "") + " · " + u.livre.predios + " prédio(s)" + (u.livre.estimadas ? " (" + u.livre.estimadas + " com altura estimada)" : "") + (u.livre.arvores ? " · " + u.livre.arvores + " árvore(s) nas matas do mapa" : "") + "</div>");
} else rb.push("<div class='im-msg'>Usa a área desenhada (ou a da última extração) e " + Ia() + " m de folga. " + (zb ? "A foto de satélite exige a licença do OrçaPRO ativa; relevo e prédios, não. Se faltar a foto, o relevo sai com cor de terra." : "Exige a licença do OrçaPRO ativa neste programa e a conta de faturamento do Google da RA em dia; se o Google recusar, o entorno Livre entra sozinho.") + "</div>");
if (u.on && u.fonteAtiva === "livre" && u.livre && u.livre._vegCtx && !u.ocupado) {
var Bb = _a(), Cb = u.livre.veg || {};
rb.push("<h4 style='margin-top:8px'>Árvores do entorno (3D)</h4>");
rb.push("<div class='im-msg' style='margin:0 0 4px'>" + o(Cb.texto || "") + (Cb.semRaster ? " O servidor não devolveu a máscara de copa (WorldCover): só valem as matas do mapa e as suas marcas." : "") + " Nunca nascem em via, lote, edificação ou água. O botão <b>Vegetação 3D</b> fica no canto do 3D, com a qualidade (baixa, média, alta).</div>");
rb.push("<div class='im-msg' style='margin:2px 0'>" +
"<label style='display:block'>Árvores por hectare na mata cheia: <input type='number' class='im-num' min='20' max='400' step='10' value='" + Bb.densidade + "' data-im='veg-dens' style='width:64px'></label>" +
"<label style='display:block'>Altura média (m): <input type='number' class='im-num' min='4' max='30' step='1' value='" + Bb.altura + "' data-im='veg-alt' style='width:56px'></label>" +
"<label style='display:block'>Variação de tamanho (%): <input type='number' class='im-num' min='0' max='80' step='5' value='" + Math.round(Bb.variacao * 100) + "' data-im='veg-var' style='width:56px'></label>" +
"<label style='display:block' title='Chuva (outubro a abril): copas verde-oliva cheias. Seca (maio a setembro): copas amareladas e ipê, jatobá e pequi ralos. Automático segue o mês.'>Estação: <select data-im='veg-est' style='min-height:38px'>" + [["auto", "Automática (pelo mês)"], ["chuva", "Chuva"], ["seca", "Seca"]].map(function (Fb) { return "<option value='" + Fb[0] + "'" + (Bb.estacao === Fb[0] ? " selected" : "") + ">" + Fb[1] + "</option>"; }).join("") + "</select></label>" +
"<label style='display:block;min-height:38px' title='Parte dos ipês-amarelos aparece florida, como em agosto e setembro'><input type='checkbox' data-im='veg-flor'" + (Bb.floracao ? " checked" : "") + "> Ipê-amarelo florido</label>" +
"<label style='display:block'>Cor da folhagem: <input type='color' value='" + o(Bb.cor) + "' data-im='veg-cor' style='vertical-align:middle;width:44px;height:26px'></label>" +
"<label style='display:block' title='A mesma semente dá sempre as mesmas árvores nos mesmos lugares'>Semente do sorteio: <input type='number' class='im-num' min='1' max='2147483646' step='1' value='" + Bb.semente + "' data-im='veg-sem' style='width:96px'></label></div>");
}
rb.push("<div class='im-msg' style='color:#555'>" + (u.on && u.fonteAtiva === "livre" ? "Créditos no canto do 3D: " + o(((u.livre && u.livre.atrib) || []).join(" · ")) : zb ? "Imagem: Esri, Maxar, Earthstar Geographics · Relevo: Copernicus DEM GLO-30 (© DLR e Airbus; Copernicus, UE e ESA) · © OpenStreetMap contributors. Os créditos ficam no canto do 3D enquanto o entorno estiver ligado." : "3D e dados do mapa: © Google. O logo e os créditos aparecem no canto do 3D enquanto o entorno estiver ligado.") + "</div>");
rb.push("<div class='im-fixo'><b>Atenção:</b> " + o(e().AVISO) + ".</div>");
t.msg.forEach(function (Fb) { rb.push("<div class='im-msg" + (Fb.aviso ? " im-aviso" : "") + "'>" + o(Fb.t) + "</div>"); });
if (t.ultimo && t.ultimo.geo) rb.push("<div class='im-msg' style='color:#555'>" + o(t.ultimo.geo.atribuicao) + "</div>");
pb.innerHTML = rb.join("");
if (sb) { var vb = ob.getElementById("im-q"); if (vb) { vb.focus(); try { vb.setSelectionRange(tb.length, tb.length); } catch (Fb) {} } }
var Db = ob.getElementById("im-banda"), Eb = J();
if (Db) Db.innerHTML = t.sat.estado === "sem-chave" ? "<div class='im-sat'>Imagem de satélite indisponível: falta a chave Esri no servidor. Mostrando o mapa de ruas do OpenStreetMap. <button class='im-bt' data-im='sat-de-novo'>Tentar de novo</button></div>"
: t.sat.estado === "erro" ? "<div class='im-sat'>Imagem de satélite não respondeu (" + o(t.sat.motivo) + "). Mostrando o mapa de ruas. <button class='im-bt' data-im='sat-de-novo'>Tentar de novo</button></div>" : "";
}
function jb() { if (!t.aberto) return; gb(); ib(); T(); }
function kb(ob) {
if (b && a.InfJanela && a.InfJanela.destacada(b)) { try { b.ownerDocument.defaultView.focus(); } catch (pb) {} return true; }
if (!c() || !e() || !g()) return false;
gb(); t.aberto = true; c().getElementById("inf-mapa").style.display = "flex";
try { if (a.InfJanela) a.InfJanela.adotar(c().getElementById("inf-mapa"), { tipo: "inf-mapa", aoFechar: lb, aoRedimensionar: function () { T(); P(); } }); } catch (pb) {}
if (!t.msg.length) y("Digite a cidade e aperte Buscar; arraste o mapa até achar o terreno, desenhe a área e extraia a topografia.");
B(); jb(); a.setTimeout(function () { jb(); O(); }, 60);
return true;
}
function lb() { if (a.InfJanela) a.InfJanela.voltar(b); t.aberto = false; var ob = c().getElementById("inf-mapa"); if (ob) ob.style.display = "none"; }
function mb() {
var ob = wa(), pb = a.IcarGeo, qb = [];
if (!ob || !pb || !pb.paraMotor) return qb;
var rb = { lat: +ob.lat, lon: +ob.lon, norte: +ob.anguloNorte || 0, x0: 0, y0: 0 };
t.veg.cursos.forEach(function (sb) { var tb = (sb.pts || []).map(function (ub) { var vb = pb.paraMotor(rb, ub.lat, ub.lon); return { x: vb.x, z: -vb.y }; }); if (tb.length >= 2) qb.push({ pts: tb, sentido: sb.sentido }); });
return qb;
}
var nb = {
cursosMarcados: mb, ativo: m, abrir: kb, fechar: lb, buscar: oa, extrair: qa, substituirTexto: sa, texturaDe: ta,
imagemDe: function (ob) { var pb = v[ob]; return pb && pb.canvas && pb.ctx ? { canvas: pb.canvas, ctx: pb.ctx } : null; }, irPara: la, modo: fa,
desenharRetangulo: function (ob, pb) { W(e().retangulo(ob, pb)); jb(); return U(); },
veg: function () { return t.veg; }, concluirMarca: D, carregarFontes: B,
editar: { selecionar: ea, apagar: ba, desfazer: $, refazer: aa, empurrar: ca, tecla: ha, definir: da, mudou: ka },
paraTela: Q, deTela: R, _M: t, _imagens: v,
entornoCota: Na, ajustarMaterial: ya, entorno: Ca, entornoDesligar: Fa, entornoModo: Ga, entornoOpacidade: Ha, entornoMargem: Ka, entornoFonte: La, entornoQueda: Ma, entornoEstado: Oa, entornoAplicar: Ba, _E: u,
registrar: function (ob) {
var pb = a.BimRibbon;
if (!m() || !pb || !e() || !ob) return false;
pb.acrescentar("massa-terreno", "Massa e terreno", "Terreno pelo mapa", [
{ id: "inf-mapa-abrir", rotulo: "Terreno\npelo mapa", icone: "planta", grande: true, dica: "Digite a cidade, ache a chácara no mapa (satélite quando houver), desenhe a área e extraia a topografia: vira uma superfície georreferenciada (UTM SIRGAS 2000) com a imagem estendida no 3D. O relevo é de satélite (~30 m): serve para estudo; o projeto executivo pede levantamento." }
], "anotar");
ob["inf-mapa-abrir"] = function () { kb(); return true; };
pb.acrescentar("massa-terreno", "Massa e terreno", "Mapa e entorno", [
{ id: "inf-entorno-abrir", rotulo: "Entorno 3D", icone: "planta", grande: true, dica: "Liga o entorno em 3D ocupando o 3D inteiro, centrado na área que você marcou no Terreno pelo mapa (ou na superfície extraída), com a superfície do projeto por cima na mesma origem e cota. Fonte padrão: Livre (foto de satélite da Esri sobre o relevo do Copernicus, com os prédios do OpenStreetMap em volume); a outra é o 3D fotorrealista do Google (precisa da conta de faturamento do Google da RA ativa; se ele recusar, o Livre entra sozinho). Escolha ver o fundo + terreno do projeto, só o fundo ou só o terreno, e a transparência. A foto de satélite exige a licença do OrçaPRO ativa; os créditos ficam à vista." }
], "anotar");
ob["inf-entorno-abrir"] = function () { Ca(); return true; };
return true;
}
};
a.InfMapaUI = nb;
if (typeof module !== "undefined" && module.exports) module.exports = nb;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
