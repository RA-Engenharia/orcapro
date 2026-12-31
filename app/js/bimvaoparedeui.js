/*RA:9df264099003868411faa6a944716ab2:037d1283ec0fea62110cdc6ca52a2097*/
(function (a) {
"use strict";
var b = "vao-parede", c = "abertura-parede";
var d = null;
var e = { altura: 2.10, peitoril: 0 };
var f = 0;
function g() { return a.BimVaoParede; }
function h() { return a.BIM; }
function i(x) { if (a.BimSubFerr) a.BimSubFerr.status(x); }
function j(x) { return (Math.round(x * 100) / 100).toFixed(2).replace(".", ","); }
function k() { try { return h().editarEstado().estado; } catch (x) { return null; } }
function l(x) { var y = k(); return ((y && y.caixas) || []).filter(function (z) { return z.id === x; })[0] || null; }
function m(x) {
var y = a.BimEdit; if (!y || !y.vaosDasParedes) return null;
try { return y.vaosDasParedes(k(), function (z, A, B) { return h().familiaAvaliar(z, A, B); })[x] || null; } catch (z) { return null; }
}
function n() { d = null; if (h() && h().previa3d) h().previa3d(null); }
function o() {
if (!d) return "Abertura: clique o 1º canto do vão sobre uma parede (no 3D, um canto de baixo ou de cima). Esc sai.";
return d.em3d ? "Abertura: clique o canto OPOSTO na mesma parede. Esc sai." : "Abertura: clique o 2º canto, ao longo da mesma parede (altura e peitoril na barra de opções). Esc sai.";
}
function p(x, y) {
if (x && x._planta) return y ? { em3d: false, p: { x: y.x, z: y.z } } : null;
var z = x && h().paredeSob ? h().paredeSob(x.clientX, x.clientY) : null;
if (z && (!d || z.parede.id === d.par)) return { em3d: true, par: z.parede.id, p: { x: z.ponto[0], y: z.ponto[1], z: z.ponto[2] } };
if (d && d.em3d) {
var A = l(d.par), B = A && h().raioEm ? h().raioEm(x.clientX, x.clientY) : null;
if (B) {
var C = Math.sin(A.rotY), D = Math.cos(A.rotY), E = B.direcao[0] * C + B.direcao[2] * D;
if (Math.abs(E) > 1e-6) {
var F = ((d.p.x - B.origem[0]) * C + (d.p.z - B.origem[2]) * D) / E;
if (F > 0) return { em3d: true, par: d.par, p: { x: B.origem[0] + B.direcao[0] * F, y: B.origem[1] + B.direcao[1] * F, z: B.origem[2] + B.direcao[2] * F } };
}
}
}
return null;
}
function q(x, y, z) {
var A = p(x, z);
if (!d) {
var B = A && (A.em3d ? l(A.par) : g().paredeNoPonto(k(), A.p, { y: h().baseEdicao ? h().baseEdicao() : null }));
if (!B || !g().paredeReta(B)) { i("Abertura: clique sobre uma parede reta criada no modelador."); return; }
d = { par: B.id, p: A.p, em3d: A.em3d };
i(o());
return;
}
var C = l(d.par);
if (!C || !A) { i("Abertura: o 2º canto precisa ficar na mesma parede."); return; }
var D = d.p, E = A.p;
if (!d.em3d || !A.em3d) { D = { x: D.x, z: D.z }; E = { x: E.x, z: E.z }; }
var F = g().medir(C, D, E, e);
if (!F.ok) { i(F.erro + " Nada foi aberto."); return; }
if (g().ocupado(m(C.id), F.t, F.largura)) { i("Já há uma porta, janela ou abertura neste trecho da parede. Nada foi aberto."); return; }
var G = "ab" + Date.now().toString(36) + (++f);
var H = a.BimSubFerr.gravar(G, [g().op(G, C, F)]);
n();
i(!H ? "Não foi possível abrir o vão." : "Abertura de " + j(F.largura) + " × " + j(F.altura) + " m" + (F.peitoril > 0 ? ", peitoril " + j(F.peitoril) + " m" : "") + ". Clique o 1º canto da próxima, ou Esc.");
}
function r(x) {
if (!h().previa3d) return;
if (!d || !d.em3d) { h().previa3d(null); return; }
var y = l(d.par), z = p(x, null);
var A = y && z ? g().medir(y, d.p, z.p, e) : null;
h().previa3d(A && A.largura > 0.005 && A.altura > 0.005 ? g().contorno3d(y, A) : null);
if (A) setTimeout(function () { if (d) i("Abertura: " + j(A.largura) + " × " + j(A.altura) + " m" + (A.peitoril > 0 ? ", peitoril " + j(A.peitoril) + " m" : "") + " — clique para abrir."); }, 60);
}
function s(x) {
if (!d || !x) return [];
var y = l(d.par); if (!y) return [];
var z = g().medir(y, { x: d.p.x, z: d.p.z }, { x: x.x, z: x.z }, e);
return z.largura > 0.005 && z.altura > 0 ? [{ pts: g().contornoPlanta(y, z), cls: "pm-elastico", fechar: true }] : [];
}
function t(x) {
return x("ex:altura", "Altura", j(e.altura), "m", "Altura do vão desenhado na planta (no 3D ela sai dos dois cantos)", "3.4em") +
x("ex:peitoril", "Peitoril", j(e.peitoril), "m", "Altura do piso até a base do vão (planta)", "3.4em");
}
function u(x, y) {
var z = Number(String(y).replace(",", "."));
if (x === "altura") { if (z >= g().MIN && z <= 20) e.altura = z; else i("Altura do vão entre 0,10 e 20 m."); }
else if (x === "peitoril") { if (z >= 0 && z <= 10) e.peitoril = z; else i("Peitoril entre 0 e 10 m."); }
}
function v(x) {
var y = a.BimRibbon, z = a.BimSubFerr;
if (!y || !x || !z || !g()) return false;
z.registrar(b, { comando: c, rotulo: "Abertura", dica: o, clique: q, mover3d: r, previaPlanta: s, campos: t, mudar: u,
aoSub: function (A) { if (A !== b) n(); } });
y.acrescentar("arquitetura", "Arquitetura", "Abertura", [
{ id: "abertura-parede", rotulo: "Abertura\nna parede", icone: "parede", grande: true, tipo: "alterna", dica: "Abre um vão sem porta nem janela: clique dois cantos sobre a parede. A área sai da alvenaria e do revestimento." }
]);
if (y._EXCLUSIVOS && y._EXCLUSIVOS.indexOf(c) < 0) y._EXCLUSIVOS.push(c);
x[c] = function () { if (z.armar(b)) i(o()); return true; };
return true;
}
var w = { SUB: b, registrar: v, clique: q, dica: o, limpar: n, _estado: function () { return { canto: d, altura: e.altura, peitoril: e.peitoril }; } };
a.BimVaoParedeUI = w;
if (typeof module !== "undefined" && module.exports) module.exports = w;
})(typeof window !== "undefined" ? window : globalThis);
