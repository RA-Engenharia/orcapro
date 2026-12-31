/*RA:10dbf012b9ddc8a3d0af2a85720888d3:9499c2b752f08700abcf4d89ad554947*/
(function (a) {
"use strict";
function b(A, B) { if (a[A]) return a[A]; if (typeof require === "function") { try { return require(B); } catch (C) {} } return null; }
function c(A) { return Array.isArray(A) ? A : []; }
function d(A, B) { var C = Number(A); return A != null && A !== "" && isFinite(C) ? C : B; }
function e(A) { return Math.round(A * 100) / 100; }
function f(A, B) { return Number(A).toFixed(B).replace(".", ","); }
function g(A) { var B = f(A, 2).split(","); return "R$ " + B[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".") + "," + B[1]; }
function h(A, B) { B = B || []; c(A).forEach(function (C) { if (!C) return; if (C.op === "lote") h(C.ops, B); else B.push(C); }); return B; }
function i(A) { var B = {}; h(A && A.ops).forEach(function (C) { if (C.id == null) return; if (C.op === "apagar") delete B[String(C.id)]; else B[String(C.id)] = 1; }); return B; }
function j(A) { return String(A).replace(/(#\d+|b)$/, ""); }
function k(A, B) {
var C = {}, D = [];
c(A && A.ambientes).forEach(function (E) { var F = E && E.rota; if (!F || !(c(F.nomes).length > 1)) return; if (!C[F.nome]) { C[F.nome] = 0; D.push(F.nome); } C[F.nome]++; });
D.sort(function (E, F) { return C[F] - C[E]; });
return D[0] || "Opção " + (B + 1);
}
function l(A, B, C, D) {
var E = b("HidConflito", "./hidconflito.js"); if (!E || !E.entreTubos) return null;
var F = null; try { F = E.entreTubos(B, { novos: C, avaliarFam: D }); } catch (H) { F = null; } if (!F) return null;
var G = F.map(function (H) { return { texto: H.a.id + " atravessa " + H.b.id, x: H.x, y: H.y, z: H.z, elementos: [H.a.id, H.b.id] }; });
c(A && A.criterios && A.criterios.apontamentos).forEach(function (H) { if (!/^(pilar|viga)$/.test(String((E.REGRAS || {})[H.regra]))) return; var I = H.ponto || {}; G.push({ texto: H.texto, x: I.x, y: I.y, z: I.z, elementos: c(H.ids).map(String).concat(H.obstaculo != null ? [String(H.obstaculo)] : []) }); });
return G;
}
var m = { bacia_valvula: "válvula de descarga", bacia_caixa_acoplada: "bacia com caixa acoplada", lavatorio: "lavatório", pia_cozinha: "pia de cozinha", maquina_lavar_roupa: "máquina de lavar roupa", mictorio: "mictório", chuveiro_eletrico: "chuveiro elétrico" };
function n(A) { return m[A] || String(A || "").replace(/_/g, " "); }
function o(A) {
var B = null; c(A && A.pontos).forEach(function (C) { if (C.pdin == null || C.pmin == null || !isFinite(C.pdin) || !isFinite(C.pmin)) return; var D = C.pdin - C.pmin; if (!B || D < B.folga) B = { folga: D, pdin: C.pdin, pmin: C.pmin, aparelho: n(C.aparelho), famInst: C.famInst != null ? String(C.famInst) : null }; });
if (B) B.ok = B.folga >= -1e-6; return B;
}
function p(A, B, C, D) {
var E = b("OrcModelo", "./orcmodelo.js"), F = b("BimInst", "./biminst.js"); if (!D || !D.base || !E || !E.doModelo) return null;
var G = {}, H = null; Object.keys(B).forEach(function (L) { G[L] = 1; });
try { H = F && F.rede ? F.rede(A, C) : null; } catch (L) { H = null; }
c(H && H.conexoes).concat(c(H && H.luvasQto), c(H && H.extrasQto)).forEach(function (L) { if (c(L.ramos).some(function (M) { var N = M && M.trecho != null ? M.trecho : M; return B[String(N)] || B[j(N)]; })) G[String(L.id)] = 1; });
var I = null; try { I = E.doModelo(A, C, D.base, D.opcoes || {}); } catch (L) { return null; }
var J = { total: 0, itens: 0, semPreco: [] };
function K(L) { L = String(L); if (G[L] || B[j(L)]) return true; var M = L.lastIndexOf(":"); return M > 0 && K(L.slice(0, M)); }
c(I && I.elementos).forEach(function (L) {
if (!K(L.id)) return;
c(L.linhas).forEach(function (M) {
if (M.status === "fora-escopo") return; J.itens++;
if (M.status === "ok" && !M.semPrecoBase && M.custo) J.total += d(M.custo.total, 0); else J.semPreco.push(M.descricao || M.codigo || String(L.id));
});
});
J.total = e(J.total); return J;
}
function q(A) {
var B = A.plano, C = i(B), D = (B && B.resumo) || {}, E = d(A.indice, 0), F = A.estado;
return { indice: E, nome: k(B, E), metros: d(D.metros, 0), conexoes: d(D.conexoes, 0), choques: l(B, F, C, A.avaliarFam), pressao: o(B && B.pressaoMedida), custo: p(F, C, A.avaliarFam, A.custo),
corrigir: d(B && B.aCorrigir, 0), nota: B && B.criterios ? d(B.criterios.nota, null) : null,
desenho: c(F && F.instalacoes && F.instalacoes.trechos).filter(function (G) { return C[String(G.id)] || C[j(G.id)]; }).map(function (G) { return { sistema: G.sistema, dn: d(G.dn, 0), p1: G.p1, p2: G.p2 }; }),
paredes: c(F && F.caixas).filter(function (G) { return G && G.tipo === "parede"; }) };
}
var r = [
{ k: "corrigir", v: function (A) { return A.corrigir; }, txt: function (A) { return A.corrigir ? A.corrigir + " ponto(s) a corrigir no traçado" : "nada a corrigir no traçado"; } },
{ k: "choques", v: function (A) { return A.choques ? A.choques.length : null; }, txt: function (A) { return A.choques.length ? A.choques.length + " choque(s)" : "nenhum choque"; } },
{ k: "pressaoRuim", v: function (A) { return A.pressao ? (A.pressao.ok ? 0 : 1) : null; }, txt: function (A) { return A.pressao.ok ? "pressão acima da mínima em todos os pontos" : "pressão abaixo da mínima (" + (A.pressao.aparelho || "pior ponto") + ")"; } },
{ k: "custo", v: function (A) { return A.custo ? A.custo.total : null; }, txt: function (A) { return g(A.custo.total); }, pode: function (A) { return A.every(function (B) { return B.custo && B.custo.semPreco.length === A[0].custo.semPreco.length; }); } },
{ k: "conexoes", v: function (A) { return A.conexoes; }, txt: function (A) { return A.conexoes + " conexões"; } },
{ k: "metros", v: function (A) { return A.metros; }, txt: function (A) { return f(A.metros, 1) + " m de tubo"; } }
];
function s(A, B) { var C = A.map(B); if (C.some(function (F) { return F == null; })) return []; var D = Math.min.apply(null, C), E = []; C.forEach(function (F, G) { if (Math.abs(F - D) < 1e-9) E.push(G); }); return E.length === A.length ? [] : E; }
function t(A) {
A = c(A); var B = { melhor: {}, indicada: A.length ? 0 : null, motivo: "" }; if (A.length < 2) return B;
B.melhor.metros = s(A, function (F) { return F.metros; }); B.melhor.conexoes = s(A, function (F) { return F.conexoes; }); B.melhor.corrigir = s(A, function (F) { return F.corrigir; });
B.melhor.choques = s(A, function (F) { return F.choques ? F.choques.length : null; }); B.melhor.custo = s(A, function (F) { return F.custo ? F.custo.total : null; });
B.melhor.pressao = s(A, function (F) { return F.pressao ? -F.pressao.folga : null; });
var C = A.map(function (F, G) { return G; }), D = null;
r.forEach(function (F) {
if (C.length < 2) return; var G = C.map(function (K) { return A[K]; }); if (F.pode && !F.pode(G)) return;
var H = s(G, F.v); if (!H.length) return; var I = H.map(function (K) { return C[K]; }), J = C.filter(function (K) { return I.indexOf(K) < 0; }); D = { c: F, contra: J[0] }; C = I;
});
B.indicada = C[0];
B.motivo = D ? D.c.txt(A[C[0]]) + " (na opção " + (A[D.contra].indice + 1) + ", " + D.c.txt(A[D.contra]) + ")" : "as opções empatam em tudo o que é medido";
var E = A[C[0]].pressao; if (E && !E.ok && !(D && D.c.k === "pressaoRuim")) B.motivo += ". Mas a pressão no pior ponto" + (E.aparelho ? " (" + E.aparelho + ")" : "") + " fica abaixo da mínima: " + f(E.pdin, 1) + " de " + f(E.pmin, 0) + " kPa";
return B;
}
var u = Math.cos(Math.PI / 6), v = 0.5;
function w(A) { return { x: (A.x - A.z) * u, y: (A.x + A.z) * v - A.y }; }
function x(A) { function B(E) { return [E.x, E.y, E.z].map(function (F) { return Math.round(F * 100); }).join(","); } var C = B(A.p1), D = B(A.p2); return A.sistema + A.dn + (C < D ? C + "|" + D : D + "|" + C); }
function y(A, B) {
B = B || {}; A = c(A); var C = d(B.larg, 150), D = d(B.alt, 104), E = {}, F = [Infinity, Infinity, -Infinity, -Infinity], G = b("HidCores", "./bimcoreshid.js");
A.forEach(function (M) { var N = {}; M.desenho.forEach(function (O) { var P = x(O); if (!N[P]) { N[P] = 1; E[P] = (E[P] || 0) + 1; } [O.p1, O.p2].forEach(function (Q) { var R = w(Q); F = [Math.min(F[0], R.x), Math.min(F[1], R.y), Math.max(F[2], R.x), Math.max(F[3], R.y)]; }); }); });
if (!isFinite(F[0])) return A.map(function () { return ""; });
var H = 6, I = Math.min((C - 2 * H) / Math.max(0.5, F[2] - F[0]), (D - 2 * H) / Math.max(0.5, F[3] - F[1])), J = (C - (F[2] - F[0]) * I) / 2 - F[0] * I, K = (D - (F[3] - F[1]) * I) / 2 - F[1] * I;
function L(M) { var N = w(M); return (N.x * I + J).toFixed(1) + " " + (N.y * I + K).toFixed(1); }
return A.map(function (M) {
var N = '<svg viewBox="0 0 ' + C + " " + D + '" role="img" aria-label="Opção ' + (M.indice + 1) + '" preserveAspectRatio="xMidYMid meet">', O = "";
M.paredes.forEach(function (P) { var Q = d(P.rot, d(P.rotY, 0)), R = d(P.comprimento, 0) / 2, S = d(P.cy, 0) - d(P.altura, 0) / 2, T = { x: P.cx - Math.cos(Q) * R, y: S, z: P.cz + Math.sin(Q) * R }, U = { x: P.cx + Math.cos(Q) * R, y: S, z: P.cz - Math.sin(Q) * R }; if (R > 0 && [T.x, T.z, U.x, U.z].every(isFinite)) O += "M" + L(T) + "L" + L(U); });
if (O) N += '<path d="' + O + '" fill="none" stroke="currentColor" stroke-opacity=".22" stroke-width="1.5"/>';
M.desenho.slice().sort(function (P, Q) { return (E[x(P)] < A.length ? 1 : 0) - (E[x(Q)] < A.length ? 1 : 0); }).forEach(function (P) {
var Q = A.length > 1 && E[x(P)] === A.length; N += '<path d="M' + L(P.p1) + "L" + L(P.p2) + '" fill="none" stroke-linecap="round" stroke="' + ((G && G.doSistema && G.doSistema(P.sistema)) || "#888") + '" stroke-width="' + (Q ? 1 : P.dn >= 75 ? 2.6 : 1.9) + '"' + (Q ? ' stroke-opacity=".32"' : "") + "/>";
});
return N + "</svg>";
});
}
var z = { VERSAO: 1, medir: q, comparar: t, mini: y, reais: g, _int: { idsDe: i, nomeDe: k, pressao: o, menores: s } };
a.HidOpcoes = z;
if (typeof module !== "undefined" && module.exports) module.exports = z;
})(typeof window !== "undefined" ? window : globalThis);
