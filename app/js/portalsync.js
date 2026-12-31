/*RA:f3958fedd95115058fe9f5ea84a4bb12:e979a2ef53ad23d32c5a01d9c1e93981*/
(function (a) {
"use strict";
var b = 3;
var c = 5;
function d(l) { return String(l == null ? "" : l).trim(); }
function e(l, m) {
var n = l || {};
if (!d(n.portalUser)) return { precisa: false, motivo: "nunca-publicada" };
if (!d(m)) return { precisa: false, motivo: "sem-versao" };
var o = d(n.portalVersao);
if (o === d(m)) return { precisa: false, motivo: "em-dia" };
var p = Number(n.portalSyncTentativas || 0);
if (d(n.portalSyncVersaoTentada) === d(m) && p >= b) {
return { precisa: false, motivo: "desistiu", tentativas: p };
}
return { precisa: true, motivo: o ? "versao-antiga" : "sem-marca", de: o || "(desconhecida)" };
}
function f(l, m, n) {
var o = n || {};
var p = o.maxPorRodada || c;
var q = (l || []).filter(function (r) { return e(r, m).precisa; });
q.sort(function (r, s) {
return String(s.portalPublicadoEm || "").localeCompare(String(r.portalPublicadoEm || ""));
});
return { fila: q.slice(0, p), total: q.length, sobraram: Math.max(0, q.length - p) };
}
function g(l) {
return (l || {}).portalPrevisao === true;
}
function h(l, m, n) {
var o = l || {};
o.portalVersao = d(m);
o.portalPublicadoEm = n || o.portalPublicadoEm || "";
o.portalSyncTentativas = 0;
o.portalSyncVersaoTentada = "";
return o;
}
function i(l, m) {
var n = l || {};
if (d(n.portalSyncVersaoTentada) !== d(m)) {
n.portalSyncVersaoTentada = d(m);
n.portalSyncTentativas = 0;
}
n.portalSyncTentativas = Number(n.portalSyncTentativas || 0) + 1;
n.portalSyncDesistiu = n.portalSyncTentativas >= b;
return n;
}
function j(l) {
var m = l || {};
var n = Number(m.ok || 0), o = Number(m.falhou || 0), p = Number(m.sobraram || 0);
if (!n && !o) return "";
var q = [];
if (n) q.push(n + " obra(s) tiveram o Portal do cliente atualizado com os blocos novos");
if (o) q.push(o + " não conseguiram subir agora (tenta de novo na próxima abertura)");
if (p) q.push(p + " ficaram para a próxima rodada");
return q.join(" · ") + ". A <b>projeção de término</b> continua desligada nessas obras — abra <b>Portal do cliente</b> na obra para decidir se o seu cliente deve vê-la.";
}
var k = {
MAX_TENTATIVAS: b, MAX_POR_RODADA: c,
precisa: e, fila: f, mostrarPrevisao: g,
marcarSucesso: h, marcarFalha: i, recado: j
};
a.PortalSync = k;
if (typeof module !== "undefined" && module.exports) module.exports = k;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
