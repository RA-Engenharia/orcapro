/*RA:a41a98fe22f25492bb06cce81eb4c1c7:c476f46c46d5d047a2e4d0692b44ed20*/
(function (a) {
"use strict";
function b(y, z) {
if (a[y]) return a[y];
if (typeof require === "function") { try { return require(z); } catch (A) { } }
return null;
}
function c() { return b("ArqCad", "./arqcad.js"); }
function d() { return b("BimDxf", "./bimdxf.js"); }
function e(y) { return y == null ? "" : String(y); }
function f(y) { return c().hexRgb(y); }
var g = [18, 25, 35, 50, 70];
function h(y, z, A) { return { nome: y, rgb: f(z), lws: A || g }; }
function i(y, z) { return { nome: y, rgb: f(z) }; }
var j = [
h("agua-fria", "#0080FF"), h("agua-fria-iso", "#0D3A9A", [18, 25, 35]), h("agua-fria-claro", "#5B9BD5", [18, 25]),
h("agua-quente", "#FF0000"), h("agua-quente-iso", "#A01818", [18, 25, 35]),
h("esgoto", "#008000"), h("esgoto-marrom", "#B5694A", [18, 25]),
h("pluvial", "#8080C0"), h("incendio", "#C62828", [25, 35, 50]), h("industrial", "#6D4C41", [25, 35, 50]), h("gas", "#E9E050", [25, 35, 50])
];
var k = [
h("pendencia", "#C00000", [18, 25, 35]), h("destaque-ra", "#00406A", [13, 18, 25])
];
var l = [{ aci: 250, rgb: [85, 85, 85], lw: 25 }, { aci: 251, rgb: [135, 135, 135], lw: 13 }, { aci: 252, rgb: [165, 165, 165], lw: 9 }];
var m = [{ aci: 253, rgb: [160, 160, 160] }, { aci: 254, rgb: [232, 232, 232] }];
var n = [
i("cheio-pendencia", "#C00000"), i("cheio-destaque-ra", "#00406A"), i("cheio-azul-aco", "#2E4050"), i("cheio-azul-claro", "#D7EBF8"), i("cheio-bege", "#E7E2D6"), i("cheio-verde-palido", "#E6EFE2"), i("cheio-cinza-azul", "#D3D8DE")
];
var o = [
i("cheio-agua-fria", "#0080FF"), i("cheio-agua-quente", "#FF0000"), i("cheio-esgoto", "#008000"), i("cheio-pluvial", "#8080C0"),
i("cheio-azul-agua", "#2A93FF"), i("cheio-azul-agua-2", "#34B2FF"), i("cheio-verde-3", "#3FD05B"), i("cheio-verde-4", "#4DFA6F")
];
var p = {
hidrossanitario: {
id: "hidrossanitario", ctbNome: "RA_Hidrossanitario.ctb", dxfNome: "HIDRO_CAD.dxf", titulo: "PRANCHAS DO HIDROSSANITARIO",
descricao: "RA Engenharia - hidrossanitario: cor ACI = pena. Preto ACI 1-6/8/9 pela espessura (padrao RA/TQS), 7 = texto; tubulacao por sistema (AF azul, AQ vermelho, ES verde, AP ciano, IN, IND, GAS) em 0,25-0,70 mm.",
paleta: j.concat(k), cheios: n.concat(o), cinzas: l, neutros: m
},
geral: {
id: "geral", ctbNome: "RA_Geral.ctb", dxfNome: "FOLHAS_CAD.dxf", titulo: "FOLHAS DO PROJETO (BIM)",
descricao: "RA Engenharia - folhas do BIM (estrutural, eletrica e demais disciplinas): cor ACI = pena. Preto ACI 1-6/8/9 pela espessura (padrao RA/TQS), 7 = texto; cinzas e destaque do carimbo RA.",
paleta: k, cheios: n, cinzas: l, neutros: m
}
};
var q = { hidrossanitario: "hidrossanitario", hidraulica: "hidrossanitario", hidro: "hidrossanitario", agua: "hidrossanitario" };
function r(y) { return p[q[e(y).toLowerCase()] || "geral"]; }
function s() { var y = c(); return Object.keys(p).map(function (z) { return { id: z, nome: p[z].ctbNome, bytes: y.ctbDoPerfil(p[z]) }; }); }
function t(y, z) {
z = z || {}; var A = c(), B = r(z.disciplina || "hidrossanitario");
if (!A || !y || !y.ok || !y.folhas || !y.folhas.length) return null;
var C = A.paraCad(y, { perfil: B, dxfNome: z.dxfNome, dwgNome: z.dwgNome, ctbNome: z.ctbNome, hachuraGeometria: z.hachuraGeometria });
if (!C) return null;
var D = 0; y.folhas.forEach(function (E) { D += (e(E.svg).match(/<image\b/g) || []).length; });
if (D) C.avisos.push(D + " imagem(ns) (foto do modelo 3D, ícones) ficam só no PDF: o CAD leva os traços vetoriais por cima.");
C.leiame = A.leiame(C);
return C;
}
function u(y, z) {
z = z || {}; var A = c(), B = d(), C = r(z.disciplina || "geral");
if (!A || !B || !B.daFolhaCad || !y || !y.folhas || !y.folhas.length) return null;
var D = A.perfilDe(C), E = B.novoDoc({ unidade: "m" }), F = { layouts: [], quadros: [] }, G = [], H = { x: 0, topo: 0, altLinha: 0 };
E.escala = 1;
y.folhas.forEach(function (M) {
var N = M.geo || y.geo;
var O = B.daFolhaCad(E, y.pr, M.folha, N, M.vps || {}, { projeto: y.projeto, empresa: y.empresa, logo: !!y.logo, rasters: y.rasters, logoRasters: y.logoRasters, modelo: H, nome: M.nome, papelNome: A.papelNome, ctbNome: C.ctbNome });
F.layouts.push(O);
});
G = E.avisos.slice();
var I = B.COR_LW, J = {}; Object.keys(I).forEach(function (M) { J[I[M]] = +M; });
Object.keys(E.camadas).forEach(function (M) {
var N = E.camadas[M]; if (M === "DEFPOINTS" || M === "0") return;
var O = I[N.lw] === N.cor, P = O ? [0, 0, 0] : A.aciRgb(N.cor);
var Q = D.snap(P, N.lw, false); N.cor = Q.aci; N.lw = Q.lw || 13;
});
var K = E.camadas.DEFPOINTS; if (K) { K.cor = 7; K.lw = 13; }
var L = A.finalizar(E, D.pens.slice(), F, G, { dwgNome: z.dwgNome, hachuraGeometria: z.hachuraGeometria }, { ctbNome: e(z.ctbNome) || C.ctbNome, dxfNome: e(z.dxfNome) || C.dxfNome, perfil: D, titulo: D.titulo, desc: D.descricao });
return L;
}
function v(y) {
var z = b("BimBcf", "./bimbcf.js"); if (!y || !z || !z.zipEscrever) return null;
var A = {}; A[y.dxfNome] = y.dxf; A[y.ctbNome] = y.ctb; A["LEIA-ME.txt"] = y.leiame; return z.zipEscrever(A);
}
function w(y, z) { var A = c(); return A ? A.zipDwg(y, z) : null; }
var x = { VERSAO: 1, PERFIS: p, perfil: r, ctbs: s, paraCad: t, paraCadFolhas: u, zip: v, zipDwg: w };
a.BimCad = x;
if (typeof module !== "undefined" && module.exports) module.exports = x;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
