/*RA:b205e2157b4f5f23004ae201aae9fad9:80660e74f207444e82415bc9b97b6d30*/
(function (a) {
"use strict";
function b(F, G) { var H = typeof F === "number" ? F : parseFloat(String(F == null ? "" : F).replace(",", ".")); return isFinite(H) ? H : G; }
function c(F) { return F == null ? "" : String(F); }
function d(F) { return Array.isArray(F) ? F : []; }
function e(F) { return c(F).toLowerCase().normalize ? c(F).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "") : c(F).toLowerCase(); }
var f = "ABNT NBR 15575-1:2013, 13.3.1 (Tabela 13.3) e Anexo E (Tabela E.4); plano a 0,80 m (Anexo B.3)";
var g = "Valores do texto de 2013 da biblioteca; a Parte 1 tem edição posterior ainda não lida — conferir.";
var h = {
sala: { nome: "Sala de estar", M: 100, I: 150, S: 200, K: 3000 },
dormitorio: { nome: "Dormitório", M: 100, I: 150, S: 200, K: 3000 },
banheiro: { nome: "Banheiro", M: 100, I: 150, S: 200, K: 4000 },
servico: { nome: "Área de serviço", M: 100, I: 150, S: 200, K: 4000 },
cozinha: { nome: "Copa/cozinha", M: 200, I: 300, S: 400, K: 4000 },
circulacao: { nome: "Corredor ou escada interna", M: 100, I: 150, S: 200, K: 3000, obs: "A Tabela 13.3 (texto extraído) traz 75 lux; a E.4, M = 100: usado o maior." },
garagem: { nome: "Garagem interna e coberta", M: 100, I: 150, S: 200, K: 4000 }
};
var i = {
trabalho: "Ambiente de trabalho: o nível vem da ABNT NBR ISO/CIE 8995-1, que não está na biblioteca de normas — informe o lux.",
externo: "Área externa: a NBR 15575-1 (Tabela 13.3) não traz nível para varanda, piscina ou jardim — informe o lux.",
outro: "A NBR 15575-1 (Tabela 13.3) não lista este ambiente — escolha o uso equivalente ou informe o lux."
};
function j(F) {
var G = e(F);
if (/escritorio|home ?office|estudo|trabalho/.test(G)) return { pend: "trabalho" };
if (/varanda|terraco|sacada|piscina|jardim|quintal|deck|externa|patio|solario|pergolado/.test(G)) return { pend: "externo" };
if (/gourmet|churrasq/.test(G)) return { pend: "externo" };
if (/cozinha|copa/.test(G)) return { uso: "cozinha" };
if (/servico|lavanderia/.test(G)) return { uso: "servico" };
if (/banh|lavabo|\bwc\b|sanitario|toalete/.test(G)) return { uso: "banheiro" };
if (/dormit|quarto|suite/.test(G)) return { uso: "dormitorio" };
if (/sala|estar|jantar|living|tv/.test(G)) return { uso: "sala" };
if (/corredor|circula|hall|escada|passagem/.test(G)) return { uso: "circulacao" };
if (/garagem/.test(G)) return { uso: "garagem" };
return { pend: "outro" };
}
function k(F) { return d(F).map(function (G) { return [b(G.x != null ? G.x : G[0], 0), b(G.z != null ? G.z : G[1], 0)]; }); }
function l(F) { var G = 0; for (var H = 0; H < F.length; H++) { var I = F[H], J = F[(H + 1) % F.length]; G += I[0] * J[1] - J[0] * I[1]; } return Math.abs(G) / 2; }
function m(F) { var G = 0; for (var H = 0; H < F.length; H++) { var I = F[H], J = F[(H + 1) % F.length]; G += Math.hypot(J[0] - I[0], J[1] - I[1]); } return G; }
function n(F, G, H) { var I = false; for (var J = 0, K = F.length - 1; J < F.length; K = J++) { var L = F[J], M = F[K]; if (((L[1] > H) !== (M[1] > H)) && (G < (M[0] - L[0]) * (H - L[1]) / (M[1] - L[1]) + L[0])) I = !I; } return I; }
function o(F, G, H, I) { if (!n(F, H, I)) return false; for (var J = 0; J < G.length; J++) if (G[J].length > 2 && n(G[J], H, I)) return false; return true; }
function p(F, G, H) {
var I = Infinity;
for (var J = 0; J < F.length; J++) {
var K = F[J], L = F[(J + 1) % F.length], M = L[0] - K[0], N = L[1] - K[1], O = M * M + N * N, P = O ? Math.max(0, Math.min(1, ((G - K[0]) * M + (H - K[1]) * N) / O)) : 0;
I = Math.min(I, Math.hypot(G - K[0] - P * M, H - K[1] - P * N));
}
return I;
}
function q(F) {
var G = 0, H = 0;
for (var I = 0; I < F.length; I++) { var J = F[I], K = F[(I + 1) % F.length], L = Math.hypot(K[0] - J[0], K[1] - J[1]); if (L > G) { G = L; H = Math.atan2(K[1] - J[1], K[0] - J[0]); } }
return H;
}
function r(F, G, H) {
if (!(H > 1e-9)) return 1;
var I = F / H, J = G / H, K = I * I, L = J * J;
var M = 0.5 * Math.log((1 + K) * (1 + L) / (1 + K + L)) + I * Math.sqrt(1 + L) * Math.atan(I / Math.sqrt(1 + L)) + J * Math.sqrt(1 + K) * Math.atan(J / Math.sqrt(1 + K)) - I * Math.atan(I) - J * Math.atan(J);
return Math.max(0, Math.min(1, 2 / (Math.PI * I * J) * M));
}
function s(F, G) {
var H = G / 2, I = H * H - 4 * F;
if (I <= 0) { var J = Math.sqrt(F); return [J, J]; }
var K = (H + Math.sqrt(I)) / 2; return [K, F / K];
}
function t(F, G, H, I, J) {
var K = 1 - H, L = H, M = 1 - H, N = G > 0 ? F * K / G : 0, O = G > 0 ? F * M / G : 0, P = Math.max(0, 1 - N - O);
var Q = [[0, K, H], [N, P, O], [L, M, 0]];
var R = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], S, T, U;
for (S = 0; S < 3; S++) for (T = 0; T < 3; T++) R[S][T] = (S === T ? 1 : 0) - I[T] * Q[T][S];
var V = J.slice();
for (U = 0; U < 3; U++) {
var W = U; for (S = U + 1; S < 3; S++) if (Math.abs(R[S][U]) > Math.abs(R[W][U])) W = S;
var X = R[U]; R[U] = R[W]; R[W] = X; var Y = V[U]; V[U] = V[W]; V[W] = Y;
for (S = U + 1; S < 3; S++) { var Z = R[S][U] / R[U][U]; for (T = U; T < 3; T++) R[S][T] -= Z * R[U][T]; V[S] -= Z * V[U]; }
}
var _ = [0, 0, 0];
for (S = 2; S >= 0; S--) { var $ = V[S]; for (T = S + 1; T < 3; T++) $ -= R[S][T] * _[T]; _[S] = $ / R[S][S]; }
return { teto: _[0], paredes: _[1], plano: _[2], F: Q };
}
function u(F, G, H, I) {
var J = F.posicao[0] - G, K = F.posicao[1] - H, L = F.posicao[2] - I;
if (F.tipo === "pendente") K -= 0.05;
var M = J * J + K * K + L * L, N = Math.sqrt(M) || 1e-6, O = K / N;
if (O <= 0) return 0;
if (F.tipo === "painel") {
var P = F.rotX == null ? -Math.PI / 2 : F.rotX, Q = F.largura * F.profundidade * (F.circular ? Math.PI / 4 : 1);
var R = P === -Math.PI / 2 || Math.abs(P + Math.PI / 2) < 1e-6 ? K / N : v(F, J, K, L, N);
return R > 0 ? F.intensidade * Q * R * O / Math.max(M, 1e-8) : 0;
}
if (F.tipo === "spot") {
var S = F.dir || [0, -1, 0], T = -(J * S[0] + K * S[1] + L * S[2]) / N, U = Math.cos(F.angulo / 2 * Math.PI / 180), V = Math.cos(F.angulo / 2 * Math.PI / 180 * 0.7);
var W = Math.max(0, Math.min(1, (T - U) / Math.max(1e-6, V - U))), X = W * W * (3 - 2 * W);
return F.intensidade * X * O / Math.max(M, 1e-6);
}
return F.intensidade * O / Math.max(M, 0.01);
}
function v(F, G, H, I, J) {
var K = F.rotX, L = F.rotY || 0;
var M = -Math.cos(K) * Math.sin(L), N = Math.sin(K), O = -Math.cos(K) * Math.cos(L);
return -(G * M + H * N + I * O) / J;
}
function w(F) {
var G = b(F.fluxo, 0);
if (F.tipo === "pendente") return { baixo: G / 2, cima: G / 2 };
if (F.tipo === "painel" && F.rotX != null && Math.sin(F.rotX) > 0.5) return { baixo: 0, cima: G };
if (F.tipo === "painel" && F.rotX != null && Math.abs(Math.sin(F.rotX)) <= 0.5) return { baixo: G / 2, cima: G / 2 };
return { baixo: G, cima: 0 };
}
function x(F, G, H, I) {
var J = F.contorno, K = F.furos || [], L = l(J), M = m(J), N = F.base, O = F.topo - F.base, P = 0.80, Q = Math.max(0.05, O - P);
var R = N + P, S = Math.max(0.1, Math.min(0.25, Math.sqrt(L) / 30));
var T = [Infinity, Infinity], U = [-Infinity, -Infinity]; J.forEach(function (pa) { T[0] = Math.min(T[0], pa[0]); T[1] = Math.min(T[1], pa[1]); U[0] = Math.max(U[0], pa[0]); U[1] = Math.max(U[1], pa[1]); });
var V = 0, W = 0, X = Infinity;
for (var Y = T[0] + S / 2; Y < U[0]; Y += S) for (var Z = T[1] + S / 2; Z < U[1]; Z += S) {
if (!o(J, K, Y, Z)) continue;
var _ = 0; for (var $ = 0; $ < G.length; $++) _ += u(G[$], Y, R, Z);
V += _; W++; if (_ < X) X = _;
}
var aa = W ? L / W : 0, ba = V * aa;
var ca = 0, da = 0, ea = 0; G.forEach(function (pa) { var qa = w(pa); ca += qa.baixo; da += qa.cima; ea += b(pa.fluxo, 0); });
ba = Math.min(ba, ca);
var fa = s(L, M), ga = r(fa[0], fa[1], Q), ha = M * Q;
var ia = t(L, ha, ga, [H.teto, H.paredes, H.piso], [da, Math.max(0, ca - ba), ba]);
var ja = ia.plano, ka = Math.max(0, ja - ba);
var la = 0, ma = 0; J.forEach(function (pa) { la += pa[0]; ma += pa[1]; }); la /= J.length; ma /= J.length;
var na = 0; G.forEach(function (pa) { na += u(pa, la, R, ma); });
var oa = b(I, 1);
return { area: L, perimetro: M, peDireito: O, Emed: oa * ja / Math.max(L, 1e-6), Ecentro: oa * (na + ka / Math.max(L, 1e-6)), Emin: oa * (isFinite(X) ? X + ka / Math.max(L, 1e-6) : 0),
FU: ea > 0 ? ja / ea : 0, fluxoTotal: ea, direto: ba, Fcf: ga, pontos: W };
}
function y(F, G) {
var H = F.contorno, I = F.furos || [], J = q(H), K = Math.cos(J), L = Math.sin(J);
var M = H.map(function (ha) { return [ha[0] * K + ha[1] * L, -ha[0] * L + ha[1] * K]; });
var N = [Infinity, Infinity], O = [-Infinity, -Infinity]; M.forEach(function (ha) { N[0] = Math.min(N[0], ha[0]); N[1] = Math.min(N[1], ha[1]); O[0] = Math.max(O[0], ha[0]); O[1] = Math.max(O[1], ha[1]); });
var P = O[0] - N[0], Q = O[1] - N[1], R = null;
for (var S = 1; S <= G; S++) {
var T = Math.max(1, Math.round(G / S)); if (S * T < G) T = Math.ceil(G / S);
var U = P / S, V = Q / T, W = [];
for (var X = 0; X < S; X++) for (var Y = 0; Y < T; Y++) {
var Z = N[0] + (X + 0.5) * U, _ = N[1] + (Y + 0.5) * V, $ = Z * K - _ * L, aa = Z * L + _ * K;
if (o(H, I, $, aa) && p(H, $, aa) > 0.2) W.push({ x: $, z: aa, folga: p(H, $, aa) });
}
if (W.length < G) continue;
W.sort(function (ha, ia) { return ia.folga - ha.folga; });
var ba = W.slice(0, G), ca = Math.abs(Math.log((U / Math.max(V, 1e-6)))) + (W.length - G) * 0.3;
if (!R || ca < R.nota) R = { nota: ca, pontos: ba.map(function (ha) { return { x: ha.x, z: ha.z }; }), rotY: -J };
}
if (!R && G === 1) {
var da = null; for (var ea = Math.min.apply(null, H.map(function (ha) { return ha[0]; })); ea < Math.max.apply(null, H.map(function (ha) { return ha[0]; })); ea += 0.1) for (var fa = Math.min.apply(null, H.map(function (ha) { return ha[1]; })); fa < Math.max.apply(null, H.map(function (ha) { return ha[1]; })); fa += 0.1) { if (!o(H, I, ea, fa)) continue; var ga = p(H, ea, fa); if (!da || ga > da.d) da = { x: ea, z: fa, d: ga }; }
if (da) R = { pontos: [{ x: da.x, z: da.z }], rotY: -J };
}
return R;
}
function z(F, G) {
G = G || {};
var H = { contorno: k(F.contorno), furos: d(F.furos).map(k), base: b(F.base, 0), topo: b(F.topo, 2.8) };
var I = { ambId: c(F.id), nome: c(F.nome), avisos: [] };
if (H.contorno.length < 3 || !(H.topo > H.base + 0.5)) { I.pendente = "Ambiente sem contorno ou pé-direito: não dá para calcular."; return I; }
var J = G.uso ? (h[G.uso] ? { uso: G.uso } : { pend: "outro" }) : j(F.nome), K = G.nivel || "I";
I.uso = J.uso || null;
if (J.uso) { var L = h[J.uso]; I.usoNome = L.nome; I.alvo = { lux: L[K], nivel: K, fonte: f, aviso: g + (L.obs ? " " + L.obs : "") }; }
if (G.lux > 0) I.alvo = { lux: +G.lux, nivel: "informado", fonte: "informado pelo usuário" };
if (!I.alvo) { I.pendente = i[J.pend || "outro"]; I.motivo = J.pend || "outro"; return I; }
var M = /gesso|drywall|forro|pvc|madeira|lambri|acartonado/i.test(c(F.forro)) && !/laje/i.test(c(F.forro));
var N = (h[I.uso] || {}).K || 3000;
var O = G.familia || "ra-ilum-plafon", P = G.tipo || (M ? "tb-red-emb-" : "tb-red-sob-") + N;
I.familia = O; I.tipo = P; I.instalacao = M ? "embutir (forro)" : "sobrepor (laje)";
var Q = G.rho || { teto: 0.7, paredes: 0.5, piso: 0.3 };
I.refletancias = Q; I.fm = b(G.fm, 1);
var R = H.topo - H.base;
var S = G.maxN || 40, T = null, U = Math.max(1, G.n || 1);
for (var V = U; V <= (G.n || S); V++) {
var W = y(H, V); if (!W) continue;
var X = [];
W.pontos.forEach(function (_, $) {
var aa = { Altura_montagem: R };
var ba = G.avaliar(O, P, aa);
var ca = G.luzesDe(ba, { x: _.x, y: H.base, z: _.z, rotY: W.rotY }, { id: "s" + $, nome: "s" + $ });
if (ca.pendente) I.pendenteLuz = ca.pendente;
ca.luzes.forEach(function (da) { X.push(da); });
});
if (!X.length) { I.pendente = "A luminária escolhida não tem fluxo no catálogo: " + (I.pendenteLuz || "") ; return I; }
var Y = x(H, X, Q, I.fm);
T = { n: V, arranjo: W, calc: Y, luzes: X };
if (Y.Emed >= I.alvo.lux) break;
}
if (!T) { I.pendente = "Não coube nenhuma luminária no contorno (cômodo estreito demais)."; return I; }
var Z = G.avaliar(O, P, { Altura_montagem: R });
I.base = H.base; I.n = T.n; I.pontos = T.arranjo.pontos; I.rotY = T.arranjo.rotY; I.alturaMontagem = R;
I.Emed = T.calc.Emed; I.Ecentro = T.calc.Ecentro; I.Emin = T.calc.Emin; I.FU = T.calc.FU; I.area = T.calc.area;
I.fluxo = T.calc.fluxoTotal; I.W = T.n * b(Z.Potencia_W, 0); I.Wm2 = I.W / Math.max(T.calc.area, 1e-6);
I.atende = T.calc.Emed >= I.alvo.lux;
if (!I.atende) I.avisos.push("Com " + T.n + " luminárias o nível médio fica em " + Math.round(T.calc.Emed) + " lux (alvo " + I.alvo.lux + "): troque por uma de mais fluxo.");
if (R > 4) I.avisos.push("Pé-direito de " + R.toFixed(2).replace(".", ",") + " m: confira pendente ou spot no lugar do plafon.");
I.comando = "cmd-" + c(F.id) + "-geral";
return I;
}
var A = "ilum-sug-";
function B(F, G) { return d(F && F.familias).filter(function (H) { return String(H.id).indexOf(A + G + "-") === 0; }).map(function (H) { return H.id; }); }
function C(F, G) {
var H = [];
d(G).forEach(function (I) {
if (!I || !I.pontos || !I.n) return;
B(F, I.ambId).forEach(function (J) { H.push({ op: "apagar", id: J }); });
I.pontos.forEach(function (J, K) {
H.push({ op: "familia", id: A + I.ambId + "-" + (K + 1), famId: I.familia, tipoId: I.tipo, x: Math.round(J.x * 1e4) / 1e4, y: Math.round(b(I.base, 0) * 1e4) / 1e4, z: Math.round(J.z * 1e4) / 1e4,
rotY: Math.round(b(I.rotY, 0) * 1e6) / 1e6, inst: { Altura_montagem: Math.round(I.alturaMontagem * 1e4) / 1e4, Comando: I.comando, Circuito: I.comando } });
});
});
return H;
}
function D(F, G) {
var H = [];
d(F && F.familias).forEach(function (I) {
var J = String(I.id); if (J.indexOf(A) !== 0) return;
if (G && !G.some(function (K) { return J.indexOf(A + K + "-") === 0; })) return;
H.push({ op: "apagar", id: I.id });
});
return H;
}
var E = {
FONTE: f, AVISO_EDICAO: g, USOS: h, PENDENTES: i, PREFIXO: A,
usoDe: j, sugerirAmbiente: z, calcular: x, arranjo: y, ops: C, opsApagar: D,
fParalelos: r, radiosidade: t, retEquivalente: s, eDireta: u, area: l
};
a.IluminacaoSugerir = E;
if (typeof module !== "undefined" && module.exports) module.exports = E;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
