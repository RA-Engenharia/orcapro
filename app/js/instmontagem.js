/*RA:4438158955bace051e81fac6bac07c8f:7a0b33ac1375de17cebcf49a8e003e98*/
(function (a) {
"use strict";
function b(z, A) { if (a[z]) return a[z]; if (typeof require === "function") { try { return require(A); } catch (B) { return null; } } return null; }
function c(z) { return Array.isArray(z) ? z : []; }
function d(z, A) { var B = Number(z); return z != null && z !== "" && isFinite(B) ? B : A; }
function e(z) { return Math.round(z * 100) / 100; }
function f(z, A) { return z.toFixed(A == null ? 2 : A).replace(".", ","); }
var g = "preço já dentro da composição SINAPI de cada peça: não soma de novo";
var h = "preço já dentro da hora do profissional (ferramentas): não soma de novo";
var i = [
{ cod: ["38383"], nome: "Lixa d'água em folha, grão 100", un: "folha" },
{ cod: ["20083"], nome: "Solução preparadora/limpadora para PVC, frasco de 1 litro", un: "frasco" },
{ cod: ["122"], nome: "Adesivo plástico (cola) para PVC, frasco de 850 g", un: "frasco" },
{ cod: ["20080"], nome: "Adesivo plástico (cola) para PVC, frasco de 175 g", un: "frasco" },
{ cod: ["21114"], nome: "Adesivo para CPVC, bisnaga de 75 g", un: "bisnaga" },
{ cod: ["20078"], nome: "Pasta lubrificante para junta com anel, embalagem de 400 g", un: "embalagem" },
{ cod: ["296"], nome: "Anel de borracha para esgoto DN 50", un: "un" },
{ cod: ["297"], nome: "Anel de borracha para esgoto DN 75", un: "un" },
{ cod: ["301"], nome: "Anel de borracha para esgoto DN 100", un: "un" },
{ cod: ["298"], nome: "Anel de borracha para esgoto série reforçada DN 75", un: "un" },
{ cod: ["299"], nome: "Anel de borracha para esgoto série reforçada DN 100", un: "un" },
{ cod: ["300"], nome: "Anel de borracha para esgoto série reforçada DN 150", un: "un" },
{ cod: ["3148"], nome: "Fita veda-rosca 18 mm × 50 m", un: "rolo" },
{ cod: ["3146"], nome: "Fita veda-rosca 18 mm × 10 m", un: "rolo" },
{ cod: ["12732"], nome: "Solda para tubo de cobre, carretel de 500 g", un: "carretel" },
{ cod: ["39897"], nome: "Pasta para solda de cobre, 250 g", un: "embalagem" },
{ cod: ["4351"], nome: "Parafuso com bucha S-8 e acabamento cromado para louça", un: "un" },
{ cod: ["4350"], nome: "Bucha de náilon 8 mm com parafuso", un: "un" },
{ cod: ["37329"], nome: "Rejunte epóxi para louça", un: "kg", decimal: true },
{ cod: ["21127"], nome: "Fita isolante antichama 19 mm × 20 m, marca 3M", un: "rolo", fator: 4, obs: "o preço da composição é o da fita comum; confira a diferença para a 3M" },
{ cod: ["1570"], nome: "Terminal a compressão para cabo 2,5 mm²", un: "un" }, { cod: ["1571"], nome: "Terminal a compressão para cabo 4 mm²", un: "un" },
{ cod: ["1573"], nome: "Terminal a compressão para cabo 6 mm²", un: "un" }, { cod: ["1574"], nome: "Terminal a compressão para cabo 10 mm²", un: "un" },
{ cod: ["1575"], nome: "Terminal a compressão para cabo 16 mm²", un: "un" }, { cod: ["1576"], nome: "Terminal a compressão para cabo 25 mm²", un: "un" },
{ cod: ["1578"], nome: "Terminal a compressão para cabo 50 mm²", un: "un" }, { cod: ["1580"], nome: "Terminal a compressão para cabo 95 mm²", un: "un" },
{ cod: ["1581"], nome: "Terminal a compressão para cabo 120 mm²", un: "un" }
];
var j = {
hidro: ["Arco de serra com lâmina para cortar o tubo", "Lima ou estilete para tirar a rebarba do corte", "Trena, nível e lápis de marcação", "Chave de grifo e chave inglesa para as roscas"],
eletrica: ["Arco de serra com lâmina para cortar o eletroduto", "Passa-fio", "Alicate universal, de corte e desencapador", "Alicate de compressão para os terminais", "Multímetro"]
};
var k = 1e-6, l = { folha: "folhas", frasco: "frascos", bisnaga: "bisnagas", embalagem: "embalagens", rolo: "rolos", carretel: "carretéis" };
function m(z, A) {
var B = b("InstMontagemDados", "./instmontagemdados.js"), C = [], D = c(z).filter(function (E) { return E && E.codigo && d(E.quantidade, 0) > 0; });
if (!B || !D.length) return C;
i.forEach(function (E) {
var F = 0; E.cod.forEach(function (H) { var I = B.por[H] || {}; D.forEach(function (J) { F += (I[J.codigo] || 0) * d(J.quantidade, 0); }); });
if (!(F > k)) return;
var G = F / (E.fator || 1);
C.push({ grupo: "consumivel", insumo: E.cod[0], rotulo: E.nome, unidade: G > 1 + k && l[E.un] || E.un, exata: F, quantidade: E.decimal ? Math.ceil(G * 10 - k) / 10 : Math.ceil(G - k), incluso: g, observacao: E.obs || "" });
});
c(j[A]).forEach(function (E) { C.push({ grupo: "ferramenta", insumo: "", rotulo: E, unidade: "un", exata: 1, quantidade: 1, incluso: h, observacao: "" }); });
return C;
}
var n = { "1/2": "39174", "3/4": "39175", "1": "39176", "1 1/4": "39177", "1 1/2": "39178", "2": "39179", "2 1/2": "39180", "3": "39181", "4": "39182" };
var o = { "1/2": "39208", "3/4": "39209", "1": "39210", "1 1/4": "39211", "1 1/2": "39212", "2": "39213", "2 1/2": "39214", "3": "39215", "4": "39216" };
var p = { 20: "1/2", 25: "3/4", 32: "1", 40: "1 1/4", 50: "1 1/2", 60: "2", 75: "2 1/2", 85: "3", 110: "4" }, q = { 20: "3/4", 25: "1", 32: "1 1/4", 40: "1 1/2" };
var r = { elet_roscavel: p, elet_pvc_enterrado: p, elet_aco: q };
var s = { largura: 0.40, areia: 0.10, passo: 0.10, junto: 0.35 };
function t(z) {
var A = {}, B = {}, C = {}; c(z.trechos).forEach(function (D) { C[D.id] = D; });
c(z.ligacoes).forEach(function (D) {
var E = C[D.trecho], F = E && r[E.material]; if (!F || E.sistema !== "eletrica" || !E.p1 || !E.p2) return;
function G(J) { return Math.pow(J.x - D.x, 2) + Math.pow(J.y - D.y, 2) + Math.pow(J.z - D.z, 2); }
var H = E.id + "|" + (G(E.p1) <= G(E.p2) ? 1 : 2); if (B[H]) return; B[H] = 1;
var I = F[Math.round(d(E.dn, 0))] || ("DN " + E.dn); A[I] = (A[I] || 0) + 1;
});
return A;
}
function u(z, A) {
var B = c(z.trechos).filter(function (G) { return G.sistema === "eletrica" && G.aplicacao === "enterrada" && G.p1 && G.p2; }), C = [], D = 0, E = 0, F = 0;
B.forEach(function (G) {
var H = G.p1, I = G.p2, J = I.x - H.x, K = I.z - H.z, L = Math.sqrt(J * J + K * K); if (L < 0.05) return;
var M = J / L, N = K / L, O = Math.max(1, Math.round(L / s.passo)), P = L / O;
for (var Q = 0; Q < O; Q++) {
var R = (Q + 0.5) / O, S = H.x + J * R, T = H.z + K * R, U = A - (H.y + (I.y - H.y) * R) + d(G.dn, 50) / 2000;
if (!(U > 0.05)) continue;
var V = C.some(function (W) { if (Math.abs(W.ux * N - W.uz * M) > 0.2) return false; var X = (S - W.x) * W.ux + (T - W.z) * W.uz; return X > -k && X < W.L + k && Math.abs((S - W.x) * W.uz - (T - W.z) * W.ux) <= s.junto; });
if (V) continue;
D += P; E += P * s.largura * (U + s.areia); F += P * s.largura * s.areia;
}
C.push({ x: H.x, z: H.z, ux: M, uz: N, L: L });
});
return { metros: D, escavacao: E, areia: F, trechos: B.length };
}
function v(z) {
var A = b("BimEdit", "./bimedit.js"), B = null; c(z && (z.niveis || z.pavimentos) || A && A.niveisAtuais && A.niveisAtuais()).forEach(function (C) { var D = d(C && (C.cota != null ? C.cota : C.elevacao), null); if (D != null && (B === null || Math.abs(D) < Math.abs(B))) B = D; }); return B === null ? 0 : B;
}
function w(z, A, B) {
var C = b("BimInst", "./biminst.js"), D = [], E; if (!C || !C.rede || !z || !z.instalacoes) return D;
try { E = B && B.rede || C.rede(z, A); } catch (I) { return D; }
function F(I, J, K, L, M, N, O, P) { var Q = { id: I, rotulo: J, unidade: K, quantidade: e(L), codigo: M || "" }; if (N) Q.observacao = N; if (O) Q.provisorio = true; if (!M) Q.motivo = P; D.push(Q); }
var G = t(E);
Object.keys(G).sort().forEach(function (I) {
var J = I.replace(/[^\d]+/g, "-"), K = /^DN/.test(I) ? I : I + "\"", L = "eletroduto " + K + " sem bucha e arruela na SINAPI MG 06/2026";
F("ele-bucha-" + J, "Bucha de alumínio com rosca " + K + " para a ponta do eletroduto na caixa", "un", G[I], n[I], "só o material: a montagem está na mão de obra do eletroduto", false, L);
F("ele-arruela-" + J, "Arruela de alumínio com rosca " + K + " para a ponta do eletroduto na caixa", "un", G[I], o[I], "só o material: a montagem está na mão de obra do eletroduto", false, L);
});
var H = u(E, B && B.terreno != null ? B.terreno : v(z));
if (H.trechos) F("ele-autofusao", "Fita de autofusão para vedar emenda e ponta nas caixas do chão, rolo de 10 m, marca 3M", "m", 10, "404", "um rolo por obra; preço da fita comum da SINAPI: confira a diferença para a 3M", false);
if (H.metros > 0) {
F("ele-fita-aviso", "Fita de aviso da rede elétrica enterrada, dentro da vala", "m", H.metros, "103492", "provisório — cotar com o fornecedor: a SINAPI MG 06/2026 publica esta fita sem o preço do material; aqui está só a colocação", true);
F("ele-vala-escava", "Escavação da vala do eletroduto (" + f(H.metros) + " m × " + f(s.largura) + " m)", "m³", H.escavacao, "93358");
F("ele-vala-areia", "Camada de areia no fundo da vala (" + f(s.areia * 100, 0) + " cm)", "m³", H.areia, "101618");
F("ele-vala-reaterro", "Reaterro compactado da vala do eletroduto", "m³", H.escavacao - H.areia, "93382");
}
return D;
}
function x(z) {
if (!c(z).length) return z;
var A = z.filter(function (B) { return B && B.sistema !== "eletrica" && B.preco && B.preco.codigo; }).map(function (B) { return { codigo: B.preco.codigo, quantidade: B.quantidade }; });
return z.concat(m(A, "hidro").map(function (B) {
return { classe: "montagem", grupoMontagem: B.grupo, descricao: B.rotulo, unidade: B.unidade, quantidade: B.quantidade, material: "", dn: "", sistema: "montagem",
fabricante: [], coeficientes: [], icone: null, ficha: null, incluso: B.incluso, total: null, premissas: [], preco: { pendente: false, valor: null, incluso: true, criterio: B.incluso } };
}));
}
var y = { comMontagemHidro: x, linhas: m, extrasEletrica: w, ITENS: i, FERRAMENTAS: j, VALA: s, _int: { entradas: t, vala: u, terrenoDe: v } };
a.InstMontagem = y;
if (typeof module !== "undefined" && module.exports) module.exports = y;
})(typeof window !== "undefined" ? window : globalThis);
