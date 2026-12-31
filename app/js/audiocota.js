/*RA:8a552e19196a52354923526023fa5dc8:567bc669032a989686341ee2d5194d98*/
(function (a) {
"use strict";
function b(m) { return String(m == null ? "" : m).trim(); }
function c(m) { var n = Number(m); return isFinite(n) ? n : 0; }
var d = ["plus", "bim"];
var e = 300;
function f(m) {
m = m || {};
var n = b(m.tier).toLowerCase();
var o = c(m.agora) || 0;
if (d.indexOf(n) > -1) {
return { ok: true, origem: "plano", tier: n, teto: c(m.teto) || e };
}
var p = m.avulso;
if (p && c(p.ate) > 0) {
if (o && c(p.ate) < o) {
return { ok: false, motivo: "avulso-vencido", venceuEm: c(p.ate) };
}
return { ok: true, origem: "avulso", tier: n, teto: c(p.teto) || c(m.teto) || e,
ate: c(p.ate) };
}
return { ok: false, motivo: "sem-direito", tier: n };
}
function g(m) { return b(m).slice(0, 7); }
function h(m) {
m = m || {};
var n = f(m);
var o = n.ok ? n.teto : 0;
var p = g(m.hoje);
var q = c((m.uso || {})[p]);
var r = Math.round((q / 60) * 10) / 10;
var s = Math.max(0, Math.round((o - r) * 10) / 10);
return {
temDireito: n.ok, origem: n.origem || "", motivo: n.motivo || "",
teto: o, usado: r, resta: s, mes: p,
pct: o > 0 ? Math.round((r / o) * 1000) / 10 : 0
};
}
function i(m) {
m = m || {};
var n = h(m);
if (!n.temDireito) {
return { ok: false, motivo: n.motivo || "sem-direito", saldo: n };
}
var o = c(m.segundos);
var p = c(m.tetoPorAudio) || 300;
if (o > p) {
return { ok: false, motivo: "audio-longo", limite: p, duracao: o, saldo: n };
}
if (n.resta <= 0) return { ok: false, motivo: "cota-esgotada", saldo: n };
return { ok: true, saldo: n };
}
function j(m) {
var n = m || {};
if (n.ok) return "";
switch (n.motivo) {
case "sem-direito":
return "O diário por áudio não está incluído no seu plano. Manda por texto que eu registro na hora — " +
"ou fale com a RA Engenharia para ligar o áudio.";
case "avulso-vencido":
return "O adicional de áudio venceu. Manda por texto que eu registro — o texto não tem limite.";
case "cota-esgotada":
return "O tempo de áudio deste mês acabou (" + (n.saldo && n.saldo.teto) + " minutos). " +
"Manda por texto que eu registro na hora, sem limite.";
case "audio-longo":
return "Esse áudio é longo demais para um diário (mais de " + Math.round((n.limite || 300) / 60) +
" minutos). Grava um resumo do dia, ou manda por texto.";
default:
return "Não consegui usar o áudio agora. Manda por texto, por favor.";
}
}
function k(m, n, o) {
var p = {};
Object.keys(m || {}).forEach(function (s) { p[s] = c(m[s]); });
var q = g(n);
if (!q) return p;
p[q] = c(p[q]) + Math.max(0, c(o));
var r = Object.keys(p).sort();
while (r.length > 13) { delete p[r.shift()]; }
return p;
}
var l = {
TIERS_COM_AUDIO: d, TETO_PADRAO: e,
direito: f, saldo: h, podeTranscrever: i,
recado: j, somar: k, mesDe: g
};
a.AudioCota = l;
if (typeof module !== "undefined" && module.exports) module.exports = l;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
