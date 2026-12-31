/*RA:f85eceae232d89cc2411accec7bd1494:15a9983065f0523eba57018dbb06a875*/
(function (a) {
"use strict";
function b(A, B) { if (a[A]) return a[A]; if (typeof require === "function") { try { return require(B); } catch (C) {} } return null; }
function c(A) { return Array.isArray(A) ? A : []; }
function d(A, B) { if (A === null || A === undefined || A === "") return B; var C = Number(A); return isFinite(C) ? C : B; }
var e = 10000;
function f(A) { return Math.round(A * e) / e; }
function g(A) { return (Math.round(A * 100) / 100).toFixed(2).replace(".", ","); }
var h = 1e-6;
var i = {
acima: 0.30,
abaixo: 0.10,
tolAjuste: 0.001,
terrenoMax: 5.0
};
function j(A, B) { return A && A[B] != null && isFinite(Number(A[B])) ? Number(A[B]) : i[B]; }
var k = { ralo_seco: 1, ralo_sifonado: 1, caixa_sifonada: 1, caixa_inspecao: 1, caixa_gordura: 1, caixa_areia: 1, caixa_passagem: 1, grelha: 1, ralo_linear: 1 };
var l = { "hid-ralo": 1, "hid-ralo-linear": 1, "hid-caixa-sifonada": 1, "hid-caixa-inspecao": 1, "hid-caixa-gordura": 1, "hid-caixa-areia": 1,
"hid-tg-girafacil": 1, "hid-tg-ralo-conico": 1, "hid-tg-ralo-cilindrico": 1, "hid-tg-ralo-quadrado": 1, "hid-tg-ralo-articulado": 1 };
function m(A) {
if (!A) return false;
if (l[A.famId]) return true;
var B = b("HidBiblioteca", "./biminstbiblioteca.js");
if (B && B.ehEscritorio && B.ehEscritorio(A.famId)) { var C = null; try { C = B.pecaGrafo(A.famId, A.tipoId); } catch (D) { C = null; } return !!(C && k[C]); }
return false;
}
function n(A, B) {
var C = Math.cos(d(A.rotY, 0)), D = Math.sin(d(A.rotY, 0)), E = B.x - d(A.cx, 0), F = B.z - d(A.cz, 0);
var G = E * C - F * D, H = E * D + F * C;
return Math.abs(G) <= d(A.comprimento, 0) / 2 + h && Math.abs(H) <= d(A.espessura, 0) / 2 + h;
}
function o(A, B, C, D) {
var E = null;
c(A && A.caixas).forEach(function (F) {
if (!F || F.tipo !== "laje" || !(c(F.contorno).length >= 3 ? q(B, F.contorno) : n(F, B))) return;
var G = d(F.cy, 0) + d(F.altura, 0) / 2;
if (G > C + j(D, "acima") + h || G < C - j(D, "abaixo") - h) return;
if (!E || G > E.y + h) E = { y: f(G), id: F.id, rotulo: F.tipoLaje && F.tipoLaje.rotulo ? F.tipoLaje.rotulo : "laje/piso" };
});
return E;
}
function p(A, B, C) {
if (typeof z._fonteIfc !== "function") return null;
var D = null; try { D = z._fonteIfc(A.x, A.z, B + j(C, "acima")); } catch (E) { D = null; }
if (!D || !isFinite(d(D.y, NaN)) || D.y < B - j(C, "abaixo") - h) return null;
return { y: f(D.y), tipo: D.tipo || "IFCSLAB", uid: D.uid || null };
}
function q(A, B) { var C = false; for (var D = 0, E = B.length - 1; D < B.length; E = D++) { var F = B[D], G = B[E]; if (((F.z > A.z) !== (G.z > A.z)) && (A.x < (G.x - F.x) * (A.z - F.z) / (G.z - F.z) + F.x)) C = !C; } return C; }
function r(A, B, C, D) {
var E = s(A, B); if (!E) return null;
if (Math.abs(E.y - d(C, 0)) > j(D, "terrenoMax") + h) return { longe: true, y: E.y, id: E.id };
return E;
}
function s(A, B) {
var C = A && A.terreno, D = b("BimTerreno", "./bimterreno.js"); if (!C || !D) return null;
var E = c(C.plataformas).filter(function (I) { return c(I.contorno).length >= 3 && q(B, I.contorno) && isFinite(d(I.base, NaN)); })[0];
if (E) return { y: f(d(E.base, 0)), id: E.id, tipo: "plataforma" };
for (var F = 0; F < c(C.topos).length; F++) {
var G = D.superficieDe(A, C.topos[F].id), H = G ? D.cota(G, B.x, B.z) : null;
if (H != null && isFinite(H)) return { y: f(H), id: C.topos[F].id, tipo: "topossolido" };
}
return null;
}
function t(A, B, C, D) {
D = D || {}; C = d(C, 0);
var E = o(A, B, C, D);
if (E) return { y: E.y, fonte: "bim", id: E.id, origem: "topo da " + E.rotulo + " " + E.id };
var F = p(B, C, D);
if (F) return { y: F.y, fonte: "ifc", id: F.uid, origem: "topo do " + F.tipo + " do IFC importado" };
var G = r(A, B, C, D), H = G && G.longe ? G : null; if (H) G = null;
if (G) return { y: G.y, fonte: "terreno", id: G.id, origem: (G.tipo === "plataforma" ? "plataforma/calçada " : "terreno ") + G.id };
var I = d(D.pisoAcabado, null), J = f(C + (I == null ? 0 : I));
return { y: J, fonte: "padrao", origem: "cota do nível " + g(C) + " m" + (I == null ? " (piso acabado padrão do projeto não informado)" : " + piso acabado padrão " + g(I) + " m"),
aviso: H ? "o terreno sob o ponto (" + g(B.x) + "; " + g(B.z) + ") está na cota " + g(H.y) + " m, a " + g(Math.abs(H.y - C)) + " m do nível (terreno em altitude, do mapa?): não foi usado — a tampa ficou na cota do nível; posicione a edificação sobre o terreno para a tampa acompanhá-lo"
: "sem piso, IFC nem terreno sob o ponto (" + g(B.x) + "; " + g(B.z) + "): a tampa ficou na cota do nível" + (I == null ? " — informe o piso acabado padrão do projeto" : " + o piso acabado padrão") };
}
function u(A, B) {
var C = b("HidKit", "./hidkit.js"), D = {}, E = C && C.achatar ? C.achatar(c(B)) : c(B);
E.forEach(function (G) { if (G && G.id != null && (G.op === "familia" || G.op === "peca" || !D[String(G.id)])) D[String(G.id)] = G; });
var F = [];
c(A && A.instalacoes && A.instalacoes.pecas).forEach(function (G) {
if (!k[G.peca]) return; var H = D[String(G.id)] || {};
if (H.nivelAuto === false) return;
F.push({ tipo: "peca", ref: G, id: G.id, gerado: H.kit != null || H.amb != null || H.rede != null || H.predio != null });
});
c(A && A.familias).forEach(function (G) {
if (!m(G)) return; var H = D[String(G.id)] || {};
if (H.nivelAuto === false) return;
F.push({ tipo: "familia", ref: G, id: G.id, gerado: H.kit != null || H.amb != null || H.rede != null || H.predio != null });
});
return F;
}
var v = 8;
function w(A, B, C, D) {
var E = j(D, "terrenoMax"), F = null, G = Infinity, H = false;
c(A && A.familias).forEach(function (I) {
var J = d(I.y, NaN), K = Math.hypot(d(I.x, 0) - d(B.x, 0), d(I.z, 0) - d(B.z, 0));
if (!isFinite(J) || K > v) return;
if (Math.abs(J - C) <= E) { H = true; return; }
if (K < G) { G = K; F = J; }
});
return H || F == null ? C : F;
}
function x(A, B) {
var C = A && A._ops ? A._ops : null, D = z.parametros || {}, E = [];
u(B, C).forEach(function (F) {
var G = F.ref, H = F.tipo === "peca" ? w(B, G, d(G.y, 0), D) : d(G.y, 0), I = t(B, { x: d(G.x, 0), z: d(G.z, 0) }, H, D), J = d(G.y, 0), K = I.y - J;
if (G.hub) { G.hub.x = G.x; G.hub.z = G.z; }
if (Math.abs(K) <= j(D, "tolAjuste")) { G.nivel = { fonte: I.fonte, origem: I.origem, aviso: I.aviso || null }; return; }
G.y = I.y; G.nivel = { fonte: I.fonte, origem: I.origem, de: f(J), aviso: I.aviso || null };
if (G.hub) { G.hub.yTop = f(G.hub.yTop + K); G.hub.yBot = f(G.hub.yBot + K); }
E.push({ id: F.id, tipo: F.tipo, gerado: F.gerado, de: f(J), para: I.y, fonte: I.fonte, origem: I.origem, aviso: I.aviso || null });
});
if (E.length) B.nivelAjustes = E;
}
function y() {
var A = b("BimEdit", "./bimedit.js"); if (!A || !A.estender) return false;
return A.estender({ nome: "hidNivel", aplicar: function () { return false; }, fim: x });
}
var z = { VERSAO: 1, GEO_NIVEL: i, PECAS_NIVEL: k, FAMILIAS_NIVEL: l, em: t, alvos: u, registrar: y, parametros: {},
_fonteIfc: null, fonteIfc: function (A) { z._fonteIfc = typeof A === "function" ? A : null; return true; },
_int: { pisoBim: o, pisoIfc: p, terreno: r, dentroCaixa: n, fim: x } };
a.HidNivel = z;
if (typeof module !== "undefined" && module.exports) module.exports = z;
y();
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
