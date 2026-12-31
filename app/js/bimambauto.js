/*RA:44a8ca993dd8d24d0daed264a7ec5420:eaed8ea94a069e0450e5e8b9533d333f*/
(function (a) {
"use strict";
function b(I, J) {
if (a[I]) return a[I];
if (typeof require === "function") { try { return require(J); } catch (K) {} }
return null;
}
function c() { return b("BimAmbiente", "./bimambiente.js"); }
function d(I, J) { if (I == null || I === "") return J; var K = Number(I); return isFinite(K) ? K : J; }
function e(I) { return typeof I === "number" && isFinite(I); }
function f(I) { return Array.isArray(I) ? I : []; }
function g(I) { return I == null ? "" : String(I); }
function h(I) { return Math.round(I * 1e6) / 1e6; }
function i(I) { return g(I).normalize ? g(I).normalize("NFD").replace(/[̀-ͯ]/g, "") : g(I); }
var j = {
areaMinima: 0.5,
muroAlturaMax: 1.6,
muroFracao: 0.5,
corredorLargMax: 1.6,
corredorAlongamento: 2.2,
corredorCompMin: 2.0,
coberturaMin: 1.8,
deptoExterno: "Áreas externas"
};
function k(I, J) {
var K = false;
for (var L = 0, M = J.length - 1; L < J.length; M = L++)
if ((J[L][1] > I[1]) !== (J[M][1] > I[1]) && I[0] < (J[M][0] - J[L][0]) * (I[1] - J[L][1]) / (J[M][1] - J[L][1]) + J[L][0]) K = !K;
return K;
}
function l(I, J, K) {
var L = K[0] - J[0], M = K[1] - J[1], N = L * L + M * M, O = N > 0 ? Math.max(0, Math.min(1, ((I[0] - J[0]) * L + (I[1] - J[1]) * M) / N)) : 0;
var P = J[0] + L * O - I[0], Q = J[1] + M * O - I[1]; return Math.sqrt(P * P + Q * Q);
}
function m(I, J) { var K = Infinity; for (var L = 0; L < J.length; L++) K = Math.min(K, l(I, J[L], J[(L + 1) % J.length])); return K; }
function n(I, J) { if (!k(I, J.pts)) return false; for (var K = 0; K < J.furos.length; K++) if (k(I, J.furos[K])) return false; return true; }
function o(I, J) { var K = m(I, J.pts); J.furos.forEach(function (L) { K = Math.min(K, m(I, L)); }); return K; }
function p(I, J) {
var K = Infinity, L = -Infinity, M = Infinity, N = -Infinity;
I.pts.forEach(function (ba) { K = Math.min(K, ba[0]); L = Math.max(L, ba[0]); M = Math.min(M, ba[1]); N = Math.max(N, ba[1]); });
var O = null, P = Math.max(6, Math.min(70, Math.ceil((L - K) / 0.12))), Q = Math.max(6, Math.min(70, Math.ceil((N - M) / 0.12)));
function R(ba, ca, da, ea, fa, ga) {
for (var ha = 0; ha <= fa; ha++) for (var ia = 0; ia <= ga; ia++) {
var ja = [ba + (ca - ba) * ha / fa, da + (ea - da) * ia / ga];
if (!n(ja, I)) continue;
var ka = o(ja, I); if (!O || ka > O.folga + 1e-9) O = { p: ja, folga: ka };
}
}
R(K, L, M, N, P, Q);
for (var S = 0; S < 3 && O; S++) {
var T = Math.max((L - K) / P, (N - M) / Q) / Math.pow(3, S);
R(O.p[0] - T, O.p[0] + T, O.p[1] - T, O.p[1] + T, 10, 10);
}
if (O) O.folgaMax = O.folga;
if (O && J && J.length) {
var U = O.folga, V = null;
function livreDePeca(ba) { var ca = Infinity; J.forEach(function (da) { var ea = Math.sqrt((ba[0] - da[0]) * (ba[0] - da[0]) + (ba[1] - da[1]) * (ba[1] - da[1])) - 0.45; if (ea < ca) ca = ea; }); return ca; }
var W = null;
for (var X = 0; X <= P; X++) for (var Y = 0; Y <= Q; Y++) {
var Z = [K + (L - K) * X / P, M + (N - M) * Y / Q];
if (!n(Z, I)) continue;
var _ = o(Z, I); if (_ < 0.7 * U) continue;
var $ = livreDePeca(Z), aa = Math.min($, 0.6) + 0.02 * _;
if (!W || aa > W.sc + 1e-9) W = { p: Z, folga: _, sc: aa };
}
if (W) { O = { p: W.p, folga: O.folga, folgaMax: U }; }
}
return O;
}
function q(I) {
var J = d(I.rotY, 0), K = d(I.comprimento, 0) / 2, L = d(I.espessura, 0) / 2, M = d(I.cx, 0), N = d(I.cz, 0);
var O = [Math.cos(J), -Math.sin(J)], P = [Math.sin(J), Math.cos(J)];
return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(function (Q) { return [M + O[0] * K * Q[0] + P[0] * L * Q[1], N + O[1] * K * Q[0] + P[1] * L * Q[1]]; });
}
function r(I, J, K) {
var L = [];
f(I && I.caixas).forEach(function (M) {
if (!M || M.tipo !== "laje") return;
var N = d(M.altura, 0); if (!(N > 0)) return;
var O = d(M.cy, 0) - N / 2; if (O < J + K.coberturaMin) return;
var P = Array.isArray(M.contorno) && M.contorno.length >= 3 ? M.contorno.map(function (Q) { return [d(Q.x, 0), d(Q.z, 0)]; }) : (d(M.comprimento, 0) > 0 && d(M.espessura, 0) > 0 ? q(M) : null);
if (P) L.push(P);
});
f(I && I.coberturas).forEach(function (M) {
if (!M || !e(+M.x0) || !e(+M.z0) || !e(+M.x1) || !e(+M.z1)) return;
var N = e(+M.cumeeira) ? +M.cumeeira : (e(+M.base) ? +M.base : null); if (N == null || N < J + K.coberturaMin) return;
L.push([[+M.x0, +M.z0], [+M.x1, +M.z0], [+M.x1, +M.z1], [+M.x0, +M.z1]]);
});
return L;
}
var s = [
["bacia", /^ra-bacia|vaso\s*sanit|bacia\s*sanit/],
["chuveiro", /^ra-(chuveiro|banho-box|banho-hidromassagem)|chuveiro|\bbox\b|banheira/],
["lavatorio", /^ra-(lavatorio|banho-bancada)|lavat[oó]rio|cuba\s*de\s*banh/],
["cozinha", /^ra-coz-(inferior|superior|ilha|geladeira|torre-quente|nicho-geladeira)|fog[aã]o|cooktop|geladeira|\bpia\b/],
["lavanderia", /^ra-(tanque|cat-tanque|coz-lavadora)|tanque|lavadora|m[aá]quina\s*de\s*lavar/],
["cama", /^ra-mob-cama|\bcama\b/],
["closet", /^ra-mob-(closet|guarda-roupa)|guarda-roupa|closet/],
["sala", /^ra-mob-(sofa|rack-tv|mesa-jantar|mesa-centro)|sof[aá]|mesa\s*de\s*jantar/],
["jantar", /^ra-mob-mesa-jantar|mesa\s*de\s*jantar/],
["escritorio", /^ra-mob-escrivaninha|escrivaninha/],
["lazer", /^ra-lazer-(churrasqueira|mesa-gourmet)|churrasqueira/]
];
function t(I) {
var J = i(g(I.famId) + " " + g(I.tipoId) + " " + g(I.nome)).toLowerCase(), K = {};
s.forEach(function (L) { if (L[1].test(J)) K[L[0]] = 1; });
return K;
}
function u(I) { return /^ra-porta|\bporta\b/.test(i(g(I.famId) + " " + g(I.tipoId)).toLowerCase()); }
function v(I, J) {
if (I.bacia || I.chuveiro || (I.lavatorio && !I.cozinha)) return { base: I.chuveiro ? "Banheiro" : "WC", papel: "banho", regra: "louças" + (I.chuveiro ? " com chuveiro" : " sem chuveiro") };
if (I.cozinha) return { base: (I.sala || I.jantar) ? "Sala e cozinha" : "Cozinha", papel: "cozinha", regra: "bancada/geladeira/fogão" };
if (I.lavanderia) return { base: "Lavanderia", papel: "lavanderia", regra: "tanque/máquina" };
if (I.cama) return { base: "Quarto", papel: "quarto", regra: "cama" };
if (I.closet) return { base: "Closet", papel: "closet", regra: "guarda-roupa" };
if (I.sala || I.jantar) return { base: "Sala", papel: "sala", regra: "sofá/rack/mesa" };
if (I.escritorio) return { base: "Escritório", papel: "escritorio", regra: "escrivaninha" };
if (J && J.corredor) return { base: "Circulação", papel: "circulacao", regra: "estreita e longa ligando portas" };
return null;
}
function w(I) {
var J = f(I && I.niveis).filter(function (K) { return K && K.id != null && K.elevacao != null && K.elevacao !== "" && e(Number(K.elevacao)); })
.map(function (K) { return { id: String(K.id), nome: g(K.nome) || String(K.id), elevacao: Number(K.elevacao) }; });
if (I && I.nivelId != null && I.nivelId !== "") J = J.filter(function (K) { return K.id === String(I.nivelId); });
return J;
}
function x(I) { return I && I.nivelId != null && I.nivelId !== "" ? String(I.nivelId) : ""; }
function y(I, J) {
var K = b("BimArq", "./bimarq.js"), L = false;
f(I && I.caixas).forEach(function (M) {
if (L || !M || M.tipo !== "parede" || M.delimitaAmbiente === false || !K) return;
var N = K.frameDe(M); if (!N) return;
var O = N.y1; f(M.topo).forEach(function (P) { O = Math.max(O, d(P.a, 0) + Math.abs(d(P.b, 0)) * N.L); });
if (!(N.y0 <= J + 1e-4 && O > J + 1e-4)) return;
if (Math.abs(N.y0 - J) <= 0.35 || O - J >= 1.8) L = true;
});
return L;
}
function z(I, J, K) {
var L = c(), M = L.regioes(I, J.id, J.yc, false), N = r(I, J.yc, K);
var O = f(I && I.familias).filter(function (R) { return R && e(d(R.x, NaN)) && e(d(R.z, NaN)) && d(R.y, 0) > J.yc - 0.3 && d(R.y, 0) < J.yc + 2.5; });
var P = {};
f(I && I.caixas).forEach(function (R) { if (R && R.tipo === "parede" && R.id != null) P[String(R.id)] = R; });
var Q = [];
M.regioes.forEach(function (R, S) {
if (!(R.area >= K.areaMinima)) return;
var T = O.filter(function (_) { return !_.host && n([+_.x, +_.z], R); }).map(function (_) { return [+_.x, +_.z]; });
var U = p(R, T); if (!U) return;
var V = 0, W = 0;
R.pts.forEach(function (_, $) {
var aa = R.pts[($ + 1) % R.pts.length], ba = R.tags[$] || {}, ca = Math.sqrt((aa[0] - _[0]) * (aa[0] - _[0]) + (aa[1] - _[1]) * (aa[1] - _[1]));
if (ba.tipo !== "parede") return;
var da = P[String(ba.id)]; if (!da) return;
W += ca; if (d(da.altura, 9) < K.muroAlturaMax) V += ca;
});
var X = {}, Y = 0;
O.forEach(function (_) {
if (!n([+_.x, +_.z], R)) return;
var $ = t(_); Object.keys($).forEach(function (aa) { X[aa] = (X[aa] || 0) + 1; }); Y++;
});
var Z = N.some(function (_) { return k(U.p, _); });
Q.push({ idx: S, nivelId: J.id, nivelNome: J.nome, yc: J.yc, g: R, area: R.area, ponto: { x: h(U.p[0]), z: h(U.p[1]) },
folga: U.folga, baixaFrac: W > 0 ? V / W : 0, coberta: Z, pistas: X, nPecas: Y, portas: [] });
});
O.filter(u).forEach(function (R) {
var S = R.host && P[String(R.host.id)], T = (S ? d(S.espessura, 0.15) / 2 : 0.1) + 0.12, U = [+R.x, +R.z];
Q.forEach(function (V) { if (m(U, V.g.pts) <= T) V.portas.push(String(R.id)); });
});
Q.temPorta = O.some(u);
return Q;
}
function A(I, J) {
var K = 0, L = 0;
I.forEach(function (M) { if (M.baixaFrac >= J.muroFracao) return; K += M.area; if (M.coberta) L += M.area; });
return K > 0 && L / K >= 0.4;
}
function B(I, J, K) {
I.forEach(function (L) {
L.externo = L.baixaFrac >= J.muroFracao || (K && !L.coberta && !Object.keys(L.pistas).length);
L.cobertura = L.coberta ? "coberta" : "descoberta";
var M = 2 * L.folga, N = M > 0 ? L.area / M : 0;
L.larg = M; L.comp = N;
L.corredor = !L.externo && M <= J.corredorLargMax && N >= J.corredorAlongamento * M && N >= J.corredorCompMin && (!I.temPorta || L.portas.length >= 2);
if (L.externo) {
var O = L.pistas.lazer ? "Área gourmet" : (L.coberta ? "Área externa coberta" : "Área externa descoberta");
L.sugestao = { base: O, papel: "externa", regra: L.baixaFrac >= J.muroFracao ? "cercada por parede baixa" : "a céu aberto" };
} else L.sugestao = v(L.pistas, L);
});
if (I.temPorta) I.forEach(function (L) {
if (!L.sugestao || L.sugestao.papel !== "quarto") return;
var M = I.some(function (N) {
return N !== L && N.sugestao && N.sugestao.papel === "banho" && N.sugestao.base === "Banheiro" && N.portas.length === 1 && L.portas.indexOf(N.portas[0]) >= 0;
});
if (M) { L.sugestao = { base: "Suíte", papel: "quarto", regra: "cama + banheiro que abre só nele" }; }
});
return I;
}
function C(I, J, K, L) {
f(I && I.ambientes).forEach(function (M) {
if (!M || !M.ponto) return;
var N = x(M) === K || (x(M) === "" && Math.abs(d(M.deslocBase, 0) - L) < 1e-6);
if (!N) return;
var O = [d(M.ponto.x, NaN), d(M.ponto.z, NaN)]; if (!e(O[0]) || !e(O[1])) return;
var P = null;
J.forEach(function (Q) { if (n(O, Q.g) && (!P || Q.area < P.area)) P = Q; });
if (P) { P.existente = M.id; }
});
}
function D(I, J) {
J = J || {}; var K = {}; Object.keys(j).forEach(function (S) { K[S] = J[S] != null ? J[S] : j[S]; });
var L = c(); if (!L || !L.regioes) return { ok: false, motivo: "O motor do ambiente não carregou.", regioes: [] };
var M = f(I && I.separadores).some(function (S) { return S && (S.nivelId == null || S.nivelId === ""); });
var N = w(J).map(function (S) { return { id: M && Math.abs(S.elevacao) < 1e-6 ? "" : S.id, nome: S.nome, yc: S.elevacao }; });
if (!N.length && !f(J.niveis).length) N = [{ id: "", nome: "", yc: d(J.base, 0) }];
var O = [];
var P = [], Q = [];
N = N.filter(function (S) { if (y(I, S.yc)) return true; P.push(S.nome || S.id); return false; });
N.forEach(function (S) { var T = z(I, S, K); Q.push({ n: S, regs: T }); T.forEach(function (U) { O.push(U); }); });
var R = A(O, K);
O.length = 0;
Q.forEach(function (S) { B(S.regs, K, R); C(I, S.regs, S.n.id, S.n.yc); S.regs.forEach(function (T) { O.push(T); }); });
return { ok: true, regioes: O, planos: N, semPiso: P, P: K };
}
function E(I) { return i(I).toLowerCase().replace(/\s+\d+$/, "").trim(); }
function F(I, J) {
var K = {};
f(I && I.ambientes).forEach(function (O) {
var P = g(O && O.nome).trim(); if (!P) return;
var Q = /^(.*?)(?:\s+(\d+))?$/.exec(P), R = E(P), S = Q && Q[2] ? +Q[2] : 1;
K[R] = Math.max(K[R] || 0, S);
});
var L = {}; J.forEach(function (O) { var P = O.sugestao ? O.sugestao.base : null; if (P) L[E(P)] = (L[E(P)] || 0) + 1; });
var M = {}, N = 0;
f(I && I.ambientes).forEach(function (O) { var P = /^Ambiente\s+(\d+)$/i.exec(g(O && O.nome).trim()); if (P) N = Math.max(N, +P[1]); });
J.slice().sort(function (O, P) { return (O.nivelId < P.nivelId ? -1 : O.nivelId > P.nivelId ? 1 : 0) || (O.ponto.z - P.ponto.z) || (O.ponto.x - P.ponto.x); }).forEach(function (O) {
if (!O.sugestao) { N++; O.nome = "Ambiente " + N; O.pista = "sem pista"; return; }
var P = E(O.sugestao.base), Q = K[P] || 0;
if (!Q && L[P] === 1) { O.nome = O.sugestao.base; K[P] = 1; }
else { var R = Math.max(M[P] || 0, Q) + 1; M[P] = R; O.nome = O.sugestao.base + " " + R; K[P] = R; }
O.pista = O.sugestao.regra;
});
}
function G(I, J) {
J = J || {};
var K = c(), L = D(I, J); if (!L.ok) return L;
var M = L.regioes.filter(function (V) { return !V.existente; });
var N = { detectadas: L.regioes.length, jaTinham: L.regioes.length - M.length, novas: 0, descartadas: 0, externas: 0, circulacao: 0, porNome: {}, nomes: [] };
if (!M.length) return { ok: true, ops: [], resumo: N, regioes: L.regioes, avisos: [] };
F(I, M);
var O = {}; Object.keys(I || {}).forEach(function (V) { O[V] = I[V]; }); O.ambientes = f(I && I.ambientes).slice();
var P = [], Q = [];
M.forEach(function (V) {
var W = { nome: V.nome };
if (V.externo) { W.departamento = L.P.deptoExterno; W.ocupacao = V.cobertura; }
if (!V.nivelId && Math.abs(V.yc) > 1e-9 && Math.abs(V.yc) <= 100) W.deslocBase = h(V.yc);
var X = K.opAmbiente(O, V.ponto, V.nivelId, W);
if (!X.ok) { N.descartadas++; return; }
O.ambientes.push({ id: X.op.id }); Q.push({ r: V, op: X.op });
});
var R = f(J.niveis).map(function (V) { return { id: V.id, nome: V.nome, elevacao: V.elevacao }; });
var S = { caixas: I.caixas, separadores: I.separadores, ambienteRegra: I.ambienteRegra,
ambientes: f(I.ambientes).map(function (V) { var W = { id: V.id, ponto: V.ponto }; ["nivelId", "deslocBase", "deslocLimite", "limiteSuperior", "numero"].forEach(function (X) { if (V[X] != null) W[X] = V[X]; }); return W; })
.concat(Q.map(function (V) { var W = { id: V.op.id, ponto: V.op.ponto }; if (V.op.nivelId != null) W.nivelId = V.op.nivelId; if (V.op.deslocBase != null) W.deslocBase = V.op.deslocBase; return W; })) };
var T = K.calcular(S, { niveis: R }).porId, U = [];
Q.forEach(function (V) {
var W = T[V.op.id];
if (!W || W.estado !== "delimitado") { N.descartadas++; U.push("Região em (" + V.op.ponto.x + "; " + V.op.ponto.z + ") não virou ambiente: " + (W ? W.estado : "sem cálculo") + "."); return; }
P.push(V.op); N.novas++;
if (V.r.externo) N.externas++;
if (V.r.sugestao && V.r.sugestao.papel === "circulacao") N.circulacao++;
N.porNome[V.r.nome] = (N.porNome[V.r.nome] || 0) + 1;
N.nomes.push({ id: V.op.id, nome: V.r.nome, area: W.areaFace, pista: V.r.pista, externo: !!V.r.externo, nivelId: V.r.nivelId });
});
return { ok: true, ops: P, resumo: N, regioes: L.regioes, avisos: U };
}
var H = { PADRAO: j, detectar: D, gerar: G, papelDe: t, pontoInterno: p };
a.BimAmbAuto = H;
if (typeof module !== "undefined" && module.exports) module.exports = H;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
