/*RA:ab1483e1b62441053ecc579436692ef2:db7a918974e161586820faeff6cfc674*/
(function (a) {
"use strict";
function b(E, F) { if (a[E]) return a[E]; if (typeof require === "function") { try { return require(F); } catch (G) {} } return null; }
function c(E) { return Array.isArray(E) ? E : []; }
function d(E, F) { if (E === null || E === undefined || E === "") return F; var G = Number(E); return isFinite(G) ? G : F; }
function e() { return b("HidNormas", "./hidnormas.js"); }
var f = 9.81, g = 1000, h = 100;
var i = { pia_cozinha: [/^Pia$/, null], tanque: [/^Tanque/, null], lavatorio: [/^Lavat/, null], chuveiro: [/^Chuveiro/, null], maquina_lavar_roupa: [/^M.quina de lavar/, null],
maquina_lavar_louca: [/^M.quina de lavar/, null], bacia_caixa_acoplada: [/^Bacia/, /Caixa/], bacia_valvula: [/^Bacia/, /V.lvula/], banheira: [/^Banheira/, null], bide: [/^Bid/, null] };
var j = { pia_cozinha: "Pia", tanque: "Tanque", lavatorio: "Lavatório", chuveiro: "Chuveiro", maquina_lavar_roupa: "Máquina de lavar roupa", maquina_lavar_louca: "Máquina de lavar louça" };
function k(E) { var F = e(), G = null; try { G = F && F.tabela ? F.tabela(E) : null; } catch (H) { G = null; } return G ? c(G.linhas) : []; }
function l(E) {
var F = i[E]; if (!F) return null;
var G = k("es8160.anexo_b.vazoes").filter(function (H) { return F[0].test(H.aparelho) && (!F[1] || F[1].test(H.ponto_de_consumo)); })[0];
return G ? d(G.vazao_ls, null) : null;
}
function m() { var E = k("es8160.anexo_b.coef_material").filter(function (F) { return /pl.stico/i.test(F.material); })[0]; return E ? d(E.n_manning, null) : null; }
function n(E, F) { var G = k("materiais.diametro_interno").filter(function (H) { return H.material === E && Number(H.dn) === Number(F); })[0]; return G ? d(G.di_mm, null) / g : null; }
function o() { return k("es8160.anexo_b.ramal_descarga").map(function (E) { return Number(E.dn); }).filter(function (E) { return E > 0; }).sort(function (E, F) { return E - F; }); }
function p(E, F) {
var G = k("es8160.anexo_b.ramal_descarga").filter(function (J) { return Number(J.dn) === Number(E); })[0], H = [], I; if (!G) return null;
Object.keys(G).forEach(function (J) { var K = /^i_(\d+)_(\d+)pct$/.exec(J); if (K && d(G[J], null) != null) H.push([Number(K[1] + "." + K[2]), Number(G[J])]); });
H.sort(function (J, K) { return J[0] - K[0]; }); if (!H.length || F < H[0][0] - 0.05) return null;
if (F <= H[0][0]) return H[0][1];
for (I = 0; I + 1 < H.length; I++) if (F <= H[I + 1][0]) return H[I][1] + (H[I + 1][1] - H[I][1]) * (F - H[I][0]) / (H[I + 1][0] - H[I][0]);
return F <= H[H.length - 1][0] + 0.05 ? H[H.length - 1][1] : null;
}
function q(E, F) { var G = 2 * Math.acos(Math.max(-1, Math.min(1, 1 - 2 * E))); return { A: F * F / 8 * (G - Math.sin(G)), P: F * G / 2, T: F * Math.sin(G / 2) }; }
function r(E, F, G, H) { if (E <= 0) return 0; var I = q(E, F); return I.A * Math.pow(I.A / I.P, 2 / 3) * Math.sqrt(G) / H; }
function s(E, F, G, H) {
if (!(E > 0)) return 0; if (E >= r(1, F, G, H)) return 1;
var I = 0, J = 0.82, K, L;
for (K = 0; K < 40; K++) { L = (I + J) / 2; if (r(L, F, G, H) < E) I = L; else J = L; }
return (I + J) / 2;
}
function t(E, F) {
if (!(E > 0)) return 0; var G = 0.001, H = 0.999, I, J, K;
for (I = 0; I < 50; I++) { J = (G + H) / 2; K = q(J, F); if (E * E * K.T / (f * K.A * K.A * K.A) > 1) G = J; else H = J; }
K = q(J, F); return J * F + Math.pow(E / K.A, 2) / (2 * f);
}
function u(E) {
var F = m(), G = n(E.material || "pvc_esgoto", E.dn), H = d(E.i, 0), I = d(E.Q, 0), J = [];
if (F == null) J.push("n de Manning do plástico (NBR 8160, Tabela B.5)"); if (G == null) J.push("diâmetro interno do DN " + E.dn); if (!(H > 0)) J.push("o tubo não tem caimento");
if (J.length) return { ok: false, motivo: J.join("; "), Q: I, dn: E.dn };
var K = r(1, G, H / h, F) * g, L = p(E.dn, H), M = s(I / g, G, H / h, F), N = M > 0 ? q(M, G) : null;
var O = !(I > 0) ? "vazio" : I >= K ? "cheio" : L == null ? "sem-limite" : I > L + 1e-9 ? "acima" : I > L * 0.9 ? "limite" : "ok";
return { ok: true, Q: I, dn: E.dn, di: G, i: H, n: F, Qcheio: K, Qnorma: L, hD: M, v: N ? I / g / N.A : 0, situacao: O,
represa: I > K ? H / h * (Math.pow(I / K, 2) - 1) : 0 };
}
function v(E) {
if (E.peca && E.peca.peca === "espera_maquina") return "maquina_lavar_roupa";
if (!E.aparelho) return null;
if (/lavadora/.test(String(E.aparelho.famId))) return "maquina_lavar_roupa";
var F = b("HidAF", "./hidaf.js"), G = F && F.aparelhoDaFamilia ? F.aparelhoDaFamilia(E.aparelho.famId) : null;
if (G === "pia_cozinha" && /tanque|lavanderia/i.test(E.aparelho.uso || "")) return "tanque";
return G;
}
function w(E) { return [E.x, E.y, E.z]; }
function x(E) {
var F = b("BimInst", "./biminst.js"), G = b("HidGrafo", "./hidgrafo.js"), H = E.estado, I = String(E.caixaId), J = { ok: true, caixa: null, fontes: [], trechos: [], saida: [], avisos: [] };
var K = c(H && H.familias).filter(function (W) { return String(W.id) === I; })[0]; if (!K) return { ok: false, motivo: "Não achei esta caixa no modelo." };
if (G.pecaDaFamilia(K.famId, K.tipoId) !== "caixa_gordura") return { ok: false, motivo: "A simulação em corte começa pela caixa de gordura. Selecione uma." };
var L = F.rede(H, E.avaliarFam), M = G.montar(L, H, ["esgoto"]), N = {}, O = {};
c(L.ligacoes).forEach(function (W) { if (String(W.famInst) !== I) return; (/:saida\d*$/.test(String(W.alvo)) ? O : N)[W.trecho] = 1; });
var P = M.ordemN.filter(function (W) { return M.nos[W].peca && String(M.nos[W].peca.id) === I; })[0];
if (!P || !Object.keys(N).length) return { ok: false, motivo: "Esta caixa de gordura não tem tubo ligado na entrada. Ligue o ramal das pias nela e simule de novo." };
J.caixa = { id: I, famId: K.famId, tipoId: K.tipoId, x: d(K.x, 0), y: d(K.y, 0), z: d(K.z, 0), rotY: d(K.rotY, 0) };
var Q = {}, R = {}; Q[P] = 1;
function S(W, X) {
var Y = M.arestas[W], Z = M.outro(Y, X), _ = Y.b === X, $ = _ ? Y.pa : Y.pb, aa = _ ? Y.pb : Y.pa;
return { id: W, trecho: Y.trecho, material: Y.material, dn: Y.dn, de: Z, para: X, a: w($), b: w(aa), L: Y.comprimento, vertical: Math.abs($.y - aa.y) > 0.7 * Y.comprimento,
i: Y.comprimento > 1e-6 ? h * ($.y - aa.y) / Math.max(1e-6, Math.sqrt(Math.pow($.x - aa.x, 2) + Math.pow($.z - aa.z, 2))) : 0, fontes: [] };
}
function T(W, X) {
M.nos[W].arestas.forEach(function (Y) {
var Z = M.arestas[Y]; if (R[Y] || Z.tipo !== "tubo" || (W === P && !N[Z.trecho])) return; var _ = M.outro(Z, W); if (Q[_]) return;
var $ = S(Y, W); R[Y] = $; Q[_] = 1; J.trechos.push($); var aa = X.concat([Y]), ba = M.nos[_], ca = v(ba);
if (ca || ba.aparelho) {
var da = ca ? l(ca) : null, ea = String(ba.aparelho ? ba.aparelho.famInst : ba.peca.id);
if (da == null) J.avisos.push("O aparelho " + ea + " não tem vazão na Tabela B.4 da NBR 8160: fica fora da simulação.");
else { J.fontes.push({ id: ea, aparelho: ca, Q: da, no: _, ponto: [ba.x, ba.y, ba.z], caminho: aa }); aa.forEach(function (fa) { R[fa].fontes.push(ea); }); }
}
if (!ba.peca || !/^caixa_gordura|^caixa_inspecao/.test(ba.peca.peca)) T(_, aa);
});
}
T(P, []);
(function W(X, Y) {
if (Y > 12) return;
M.nos[X].arestas.forEach(function (Z) {
var _ = M.arestas[Z]; if (R[Z] || _.tipo !== "tubo" || (X === P && !O[_.trecho])) return; var $ = M.outro(_, X); if (Q[$]) return;
var aa = S(Z, $); aa.de = X; aa.para = $; var ba = aa.a; if (Math.abs(ba[0] - M.nos[$].x) + Math.abs(ba[1] - M.nos[$].y) + Math.abs(ba[2] - M.nos[$].z) < 1e-3) { aa.a = aa.b; aa.b = ba; aa.i = -aa.i; }
R[Z] = aa; Q[$] = 1; J.saida.push(aa); if (!M.nos[$].peca) W($, Y + 1);
});
})(P, 0);
if (!J.fontes.length) return { ok: false, motivo: "Nenhuma pia chega nesta caixa de gordura pela rede desenhada. Confira as ligações do ramal." };
J.fontes.sort(function (W, X) { return X.caminho.length - W.caminho.length || (W.id < X.id ? -1 : 1); });
var U = {}; J.fontes.forEach(function (W) { U[W.aparelho] = (U[W.aparelho] || 0) + 1; }); var V = {};
J.fontes.forEach(function (W) { V[W.aparelho] = (V[W.aparelho] || 0) + 1; W.nome = (j[W.aparelho] || W.aparelho) + (U[W.aparelho] > 1 ? " " + V[W.aparelho] : ""); });
if (J.fontes.some(function (W) { return y(W.aparelho); })) J.avisos.push("Há máquina de lavar roupa ou tanque ligado nesta caixa de gordura. Ela é dimensionada só pelas cozinhas (NBR 8160:1999, 5.1.5.1): a água com sabão vai para outra caixa.");
return J;
}
function y(E) { return E === "maquina_lavar_roupa" || E === "tanque"; }
function z(E, F) {
var G = n("pvc_esgoto", E.dnSaida), H = G != null ? t(F / g, G) : null;
return { litros: E.litros, sobe: H, tempo: F > 0 ? E.litros / F : null, tempoSemGordura: null };
}
function A(E, F, G) {
G = G || {}; var H = {}, I = { Q: 0, trechos: {}, caixa: null, pior: null }, J = { vazio: 0, ok: 1, "sem-limite": 2, limite: 3, acima: 4, cheio: 5 };
E.fontes.forEach(function (M) { if (F && F[M.id]) { H[M.id] = M.Q; I.Q += M.Q; } });
E.trechos.forEach(function (M) {
var N = 0; M.fontes.forEach(function (P) { N += H[P] || 0; });
var O = M.vertical ? { ok: true, vertical: true, Q: N, dn: B(M, G), di: n(M.material, B(M, G)), situacao: N > 0 ? "ok" : "vazio", hD: 0, v: 0, represa: 0 } : u({ Q: N, dn: B(M, G), material: M.material, i: M.i });
I.trechos[M.id] = O; if (O.ok && !M.vertical && (!I.pior || J[O.situacao] > J[I.pior.situacao] || (J[O.situacao] === J[I.pior.situacao] && O.hD > I.pior.hD))) { I.pior = O; O.trecho = M.id; }
});
function K(M, N) { E.trechos.forEach(function (O) { if (O.para !== M) return; var P = I.trechos[O.id], Q = N + (P.represa || 0) * O.L; P.alturaRepresa = Q; K(O.de, O.vertical ? N : Q); }); }
var L = E.trechos.filter(function (M) { return !E.trechos.some(function (N) { return N.de === M.para; }); })[0]; if (L) K(L.para, 0);
if (E.geo) I.caixa = z(E.geo, I.Q);
return I;
}
function B(E, F) { return F && F.dn && F.dn[E.id] ? F.dn[E.id] : E.dn; }
function C(E, F) {
F = F || {}; var G = m(), H = [], I = {}, J = 0, K = 0, L = 0;
E.trechos.forEach(function (P) {
var Q = B(P, F), R = n(P.material, Q), S = Math.max(2, Math.min(80, Math.round(P.L / 0.08))), T = Math.max(1e-4, P.i / h);
if (R == null || G == null) return; var U = q(1, R), V = { t: P, D: R, N: S, dx: P.L / S, A: new Float64Array(S), i: T, Af: U.A, Qf: r(1, R, T, G), sai: 0, tab: null, filhos: [], fonte: null };
if (!P.vertical) { V.tab = []; for (var W = 0; W <= 64; W++) { var X = 0.82 * W / 64, Y = W ? q(X, R) : { A: 0 }; V.tab.push([Y.A, W ? r(X, R, T, G) : 0, X]); } }
H.push(V); I[P.id] = V;
});
H.forEach(function (P) { H.forEach(function (Q) { if (Q.t.para === P.t.de) P.filhos.push(Q); }); E.fontes.forEach(function (Q) { if (Q.no === P.t.de) P.fonte = Q; }); });
var M = []; (function P(Q) { Q.forEach(function (R) { if (M.indexOf(R) < 0) { P(R.filhos); M.push(R); } }); })(H);
function N(P, Q) {
if (P.t.vertical) return Q * 2.2;
var R = P.tab, S, T, U; if (Q >= R[64][0]) return P.Qf * (1 + 6 * (Q - R[64][0]) / P.Af);
U = Math.min(63, Math.floor(64 * Math.pow(Q / R[64][0], 0.7))); while (U > 0 && R[U][0] > Q) U--; while (U < 63 && R[U + 1][0] < Q) U++;
S = R[U]; T = R[U + 1]; return S[1] + (T[1] - S[1]) * (Q - S[0]) / (T[0] - S[0]);
}
function O(P, Q) { if (P.t.vertical) return Math.min(1, Q / P.Af); if (Q >= P.tab[64][0]) return Math.min(1, 0.82 + 0.18 * (Q - P.tab[64][0]) / (P.Af - P.tab[64][0])); var R = 0; while (R < 63 && P.tab[R + 1][0] < Q) R++; var S = P.tab[R], T = P.tab[R + 1]; return S[2] + (T[2] - S[2]) * (Q - S[0]) / (T[0] - S[0]); }
return {
tubos: I,
passo: function (P, Q) {
var R = Math.max(1, Math.ceil(P / 0.008)), S = P / R, T; L = 0;
for (T = 0; T < R; T++) M.forEach(function (U) {
var V = 0, W, X; U.filhos.forEach(function (Y) { V += Y.sai; }); if (U.fonte && Q[U.fonte.id]) { V += U.fonte.Q / g; J += U.fonte.Q / g * S; }
for (W = 0; W < U.N; W++) { X = Math.min(N(U, U.A[W]), U.A[W] * U.dx / S); U.A[W] += S * (V - X) / U.dx; V = X; }
U.sai = V; if (!H.some(function (Y) { return Y.filhos.indexOf(U) >= 0; })) { K += V * S; L += V / R; }
});
return L * g;
},
lamina: function (P, Q) { var R = I[P]; if (!R) return 0; var S = Math.max(0, Math.min(R.N - 1, Q * R.N - 0.5)), T = Math.floor(S), U = O(R, R.A[T]), V = T + 1 < R.N ? O(R, R.A[T + 1]) : U; return U + (V - U) * (S - T); },
velocidade: function (P) { var Q = I[P], R = Q ? Q.A[Q.N >> 1] : 0; return R > 1e-7 ? N(Q, R) / R : 0; },
volumes: function () { var P = 0; H.forEach(function (Q) { for (var R = 0; R < Q.N; R++) P += Q.A[R] * Q.dx; }); return { entrou: J * g, noTubo: P * g, chegou: K * g }; },
chegando: function () { return L * g; }
};
}
var D = { VERSAO: 1, doModelo: x, tubo: u, calcular: A, onda: C, carga: t, lamina: s, manning: r, segmento: q, vazaoAparelho: l, dInterno: n, limiteMeiaSecao: p, dns: o, sabao: y };
a.HidSim = D;
if (typeof module !== "undefined" && module.exports) module.exports = D;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
