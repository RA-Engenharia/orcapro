/*RA:b03e890282f4772adeeced7a40c0ada1:eed82a5042cef7d2c4ead5466e191e3d*/
(function (a) {
"use strict";
var b = "vaga", c = "vaga-estacionamento";
var d = { largura: 2.5, comprimento: 5, angulo: 0 }, e = null, f = 0;
function g() { return a.BimVaga; }
function h() { return a.BIM; }
function i() { try { return h().editarEstado().estado; } catch (w) { return null; } }
function j(w) { if (a.BimSubFerr) a.BimSubFerr.status(w); }
function k(w) { return (Math.round(w * 100) / 100).toFixed(2).replace(".", ","); }
function l() { return e != null ? e : g().proximoNumero(i()); }
function m() { var w = h().baseEdicao ? h().baseEdicao() : 0; return isFinite(w) && w != null ? w : 0; }
function n() { return "Vaga " + l() + ": clique onde fica o centro dela (medidas e ângulo na barra de opções). Esc sai."; }
function o(w, x) {
if (w && w._planta) return x ? { x: x.x, z: x.z } : null;
var y = w && h().pontoPlanoY ? h().pontoPlanoY(w.clientX, w.clientY, m()) : null;
return y ? { x: y.x, z: y.z } : null;
}
function p(w, x, y) {
var z = o(w, y); if (!z) { j("Vaga: clique no piso, na planta ou no 3D."); return; }
var A = l(), B = "vg" + Date.now().toString(36) + (++f);
if (!a.BimSubFerr.gravar(B, [g().op(B, z, m(), d, A)])) { j("Não foi possível colocar a vaga."); return; }
if (e != null) e = Math.min(9999, A + 1);
j("Vaga " + A + " colocada. " + n());
}
function q(w) {
if (!h().previa3d) return;
var x = o(w, null);
h().previa3d(x ? g().contorno3d(x, m(), d) : null);
}
function r(w) { return w ? [{ pts: g().cantos(w, d), cls: "pm-elastico", fechar: true }] : []; }
function s(w) {
return w("ex:largura", "Largura", k(d.largura), "m", "Largura da vaga (valor inicial editável)", "3.4em") +
w("ex:comprimento", "Comprimento", k(d.comprimento), "m", "Comprimento da vaga (valor inicial editável)", "3.4em") +
w("ex:angulo", "Ângulo", String(d.angulo).replace(".", ","), "°", "Giro da vaga na planta, anti-horário", "3.4em") +
w("ex:numero", "Nº", String(l()), "", "Número da próxima vaga (0 = sem número)", "3.4em");
}
function t(w, x) {
var y = Number(String(x).replace(",", "."));
if (!isFinite(y)) { j("Vaga: digite um número."); return; }
if (w === "largura" || w === "comprimento") { if (y >= 1 && y <= 20) d[w] = y; else j("Largura e comprimento da vaga entre 1 e 20 m."); }
else if (w === "angulo") d.angulo = Math.max(-180, Math.min(180, y));
else if (w === "numero") e = Math.max(0, Math.min(9999, Math.round(y)));
}
function u(w) {
var x = a.BimRibbon, y = a.BimSubFerr;
if (!x || !w || !y || !g()) return false;
y.registrar(b, { comando: c, rotulo: "Vaga", dica: n, clique: p, mover3d: q, previaPlanta: r, campos: s, mudar: t,
aoSub: function (z) { if (z !== b) { e = null; if (h() && h().previa3d) h().previa3d(null); } } });
x.acrescentar("massa-terreno", "Massa e terreno", "Implantação", [
{ id: "vaga-estacionamento", rotulo: "Vaga de\nestacionamento", icone: "planta", grande: true, tipo: "alterna", dica: "Coloca vagas com o número no piso: medidas e ângulo na barra, numeração em sequência, na planta e no 3D." }
]);
if (x._EXCLUSIVOS && x._EXCLUSIVOS.indexOf(c) < 0) x._EXCLUSIVOS.push(c);
w[c] = function () { if (y.armar(b)) j(n()); return true; };
return true;
}
var v = { SUB: b, registrar: u, clique: p, dica: n, mudar: t, _estado: function () { return { barra: d, proximo: l() }; } };
a.BimVagaUI = v;
if (typeof module !== "undefined" && module.exports) module.exports = v;
})(typeof window !== "undefined" ? window : globalThis);
