/*RA:5efacd10b6130dee26455f6c10b2a47d:6a0ebad877726680b9cb1ccb58949ec1*/
(function (a) {
"use strict";
var b = 9.80665;
var c = { atencao: 0.5, critico: 0.8 };
var d = {
cinza: { cor: "#9ca3af", rotulo: "sem dado" },
verde: { cor: "#16a34a", rotulo: "ok" },
amarelo: { cor: "#eab308", rotulo: "atenção" },
laranja: { cor: "#f97316", rotulo: "crítico" },
vermelho: { cor: "#dc2626", rotulo: "acima do limite de trabalho" },
ruptura: { cor: "#dc2626", rotulo: "ruptura", pulsa: true }
};
var e = ["dianteira esquerda", "dianteira direita", "traseira esquerda", "traseira direita"];
var f = ["DE", "DD", "TE", "TD"];
var g = { cabo: 5, cinta: 7, corrente: 4, manilha: 6 };
function h(C) { var D = +C; return C !== null && C !== "" && C !== undefined && isFinite(D) ? D : null; }
function i(C) { return C.filter(Boolean).join("; "); }
function j(C, D) { if (C == null || !isFinite(C)) return C; var E = Math.pow(10, D == null ? 2 : D); return Math.round(C * E) / E; }
function k(C, D, E) {
var F = E || c;
var G;
if (D != null && D >= 1 - 1e-12) G = "ruptura";
else if (C == null) G = "cinza";
else if (C > 1 + 1e-12) G = "vermelho";
else if (C >= F.critico) G = "laranja";
else if (C >= F.atencao) G = "amarelo";
else G = "verde";
return { chave: G, cor: d[G].cor, rotulo: d[G].rotulo, pulsa: !!d[G].pulsa };
}
function l(C, D, E, F) {
var G = h(C), H = h(D), I = h(E);
var J = { esforco: G, limTrab: H > 0 ? H : null, limRup: I > 0 ? I : null, uTrab: null, uRup: null };
if (G != null && J.limTrab) J.uTrab = G / J.limTrab;
if (G != null && J.limRup) J.uRup = G / J.limRup;
J.faixa = k(J.uTrab, J.uRup, F);
return J;
}
function m(C, D) { return [{ u: C / 2, v: D / 2 }, { u: C / 2, v: -D / 2 }, { u: -C / 2, v: D / 2 }, { u: -C / 2, v: -D / 2 }]; }
function n(C, D, E, F) {
var G = [[1, 1, 1], [C[0].u, C[1].u, C[2].u], [C[0].v, C[1].v, C[2].v]], H = [D, E, F];
function I(K) { return K[0][0] * (K[1][1] * K[2][2] - K[1][2] * K[2][1]) - K[0][1] * (K[1][0] * K[2][2] - K[1][2] * K[2][0]) + K[0][2] * (K[1][0] * K[2][1] - K[1][1] * K[2][0]); }
var J = I(G); if (Math.abs(J) < 1e-12) return null;
return [0, 1, 2].map(function (K) { var L = G.map(function (M, N) { var O = M.slice(); O[K] = H[N]; return O; }); return I(L) / J; });
}
function o(C, D) {
var E = h(D && D.a), F = h(D && D.b);
var G = { ok: false, R: [null, null, null, null], descola: [], tomba: false, faltas: [] };
if (!(E > 0) || !(F > 0)) { G.faltas.push("base das patolas (longitudinal × transversal)"); return G; }
var H = 0, I = 0, J = 0;
(C || []).forEach(function (Y) {
var Z = h(Y && Y.P), _ = h(Y && Y.u), $ = h(Y && Y.v);
if (Z == null || _ == null || $ == null) { G.faltas.push((Y && Y.falta) || ("posição/peso: " + ((Y && Y.nome) || "?"))); return; }
H += Z; I += Z * _; J += Z * $;
});
if (G.faltas.length) return G;
if (!(H > 0)) { G.faltas.push("nenhuma força vertical"); return G; }
var K = m(E, F);
G.V = H; G.Mv = I; G.Mu = J; G.a = E; G.b = F;
G.resultante = { u: I / H, v: J / H };
G.R = K.map(function (Y) { return H / 4 + I * Y.u / (E * E) + J * Y.v / (F * F); });
G.apoiosAtivos = [0, 1, 2, 3];
G.margem_m = Math.min(E / 2 - Math.abs(G.resultante.u), F / 2 - Math.abs(G.resultante.v));
G.tomba = G.margem_m < -1e-9;
var L = E / 2 - Math.abs(G.resultante.u), M = F / 2 - Math.abs(G.resultante.v), N, O;
if (L <= M) { N = "u"; O = G.resultante.u >= 0 ? 1 : -1; } else { N = "v"; O = G.resultante.v >= 0 ? 1 : -1; }
var P = (N === "u" ? E : F) / 2 * O, Q = 0, R = 0;
(C || []).forEach(function (Y) { var Z = +Y[N], _ = (P - Z) * O; if (_ >= 0) Q += Y.P * _; else R += Y.P * -_; });
G.linha = { eixo: N, valor: P, rotulo: N === "u" ? (O > 0 ? "dianteira" : "traseira") : (O > 0 ? "esquerda" : "direita") };
G.Me = Q; G.Mt = R; G.MeMt = R > 1e-9 ? Q / R : null;
function S(Y) { var Z = K[Y]; return N === "u" ? Z.u * O > 0 : Z.v * O > 0; }
if (G.tomba) { G.R = [0, 1, 2, 3].map(function (Y) { return S(Y) ? H / 2 : 0; }); G.ok = true; G.descola = [0, 1, 2, 3].filter(function (Y) { return !S(Y); }); return G; }
var T = 0; for (var U = 1; U < 4; U++) if (G.R[U] < G.R[T]) T = U;
if (G.R[T] < -1e-9) {
var V = [0, 1, 2, 3].filter(function (Y) { return Y !== T; });
var W = n(V.map(function (Y) { return K[Y]; }), H, I, J);
G.descola = [T];
var X = [0, 0, 0, 0]; V.forEach(function (Y, Z) { X[Y] = W ? W[Z] : null; });
G.R4 = G.R; G.R = X; G.apoiosAtivos = V;
if (W && W.some(function (Y) { return Y < -1e-9; })) { G.tomba = true; G.R = [0, 1, 2, 3].map(function (Y) { return S(Y) ? H / 2 : 0; }); G.descola = [0, 1, 2, 3].filter(function (Y) { return !S(Y); }); }
}
G.ok = true;
return G;
}
function p(C, D) { var E = h(C), F = h(D); return E != null && F > 0 ? E / F : null; }
function q(C, D) {
var E = h(C), F = h(D); if (E == null || !(F > 0)) return null;
var G = E / F, H = Math.ceil(Math.sqrt(G) * 10 - 1e-9) / 10;
return { area_m2: G, lado_m: H };
}
function r(C, D, E, F, G) {
var H = h(C), I = h(D), J = h(G) || 1;
var K = { Q: H, n: I, eta: J, T: null, faltas: [] };
if (!(I >= 1)) { K.faltas.push("número de pernas do moitão"); K.u = l(null, null, null); return K; }
K.T = H != null ? H / I / J : null;
if (!(h(E) > 0)) K.faltas.push("tração máxima por perna do cabo (ficha)");
if (!(h(F) > 0)) K.faltas.push("carga de ruptura mínima do cabo (certificado)");
K.u = l(K.T, E, F);
K.nMin = h(E) > 0 && H != null ? Math.ceil(H / E - 1e-9) : null;
return K;
}
function s(C) {
var D = h(C && C.h), E = h(C && C.b), F = h(C && C.tw), G = h(C && C.tf);
if (!(D > 0 && E > 0 && F > 0 && G > 0) || 2 * G >= D) return null;
var H = D - 2 * G, I = (E * D * D * D - (E - F) * H * H * H) / 12;
return { I: I, W: I / (D / 2) };
}
function t(C, D, E) {
var F = h(C), G = h(D); if (F == null || !(G > 0)) return null;
var H = F / G;
return E === 1 ? H * G * G / 8 : 0.0214 * H * G * G;
}
function u(C, D) {
C = C || {}; D = D || {};
var E = +D.theta || 0, F = Math.cos(E), G = Math.sin(E), H = h(C.giroU), I = [];
function J(S) { return H == null || S == null ? { u: null, v: null } : { u: H + S * F, v: S * G }; }
function K(S) { return S == null ? null : S * 1000 * b / 1000; }
I.push({ nome: "chassi", P: K(C.chassiMassa_t), u: h(C.chassiCgU), v: h(C.chassiCgU) == null ? null : 0, falta: "massa e CG do chassi (o que não gira)" });
var L = J(h(C.superCgR));
I.push({ nome: "superestrutura", P: K(C.superMassa_t), u: L.u, v: L.v, falta: "massa e CG da superestrutura (giro, cabine, guincho)" });
var M = h(C.contrapesoRaio), N = J(M == null ? null : -M);
var O = D.contrapeso_t != null ? h(D.contrapeso_t) : h(C.contrapeso_t);
I.push({ nome: "contrapeso", P: K(O), u: N.u, v: N.v, falta: "massa e raio do contrapeso" });
var P = h(C.lancaCgR);
var Q = J(P);
I.push({ nome: "lança", P: K(C.lancaMassa_t), u: Q.u, v: Q.v, falta: "massa e CG da lança" });
var R = J(h(D.R));
I.push({ nome: "carga", P: h(D.Q_kN), u: R.u, v: R.v, falta: "carga e raio" });
return I;
}
function v(C, D) {
C = C || {}; D = D || {};
var E = +D.theta || 0, F = Math.cos(E), G = Math.sin(E), H = h(C.giroU), I = [];
function J(K) { return K == null ? null : K * b / 1000; }
I.push({ nome: "caminhão (tara)", P: J(C.taraCaminhao_kg), u: h(C.caminhaoCgU), v: h(C.caminhaoCgU) == null ? null : 0, falta: "tara e CG do caminhão (CRLV / ficha do veículo)" });
I.push({ nome: "guindaste articulado", P: J(C.guindasteMassa_kg), u: H, v: H == null ? null : 0, falta: "posição do guindaste no chassi" });
I.push({ nome: "carga", P: h(D.Q_kN), u: H == null || D.R == null ? null : H + D.R * F, v: H == null || D.R == null ? null : D.R * G, falta: "carga e raio" });
return I;
}
function w(C) {
C = C || {};
var D = h(C.k) || 1, E = C.ficha || {}, F = [], G = C.faixas;
var H = h(C.Q_kN) != null ? C.Q_kN * D : null;
function I(ha) { ha.u = l(ha.esforco, ha.limTrab, ha.limRup, G); F.push(ha); return ha; }
var J = C.tabela || {};
I({ id: "tabela", nome: "Tabela do equipamento", grandeza: "carga × capacidade no raio", unidade: "kg",
esforco: h(J.carga_kg) != null ? J.carga_kg * D : null, limTrab: J.cap_kg, limRup: null,
falta: h(J.cap_kg) > 0 ? "" : "capacidade da tabela no raio" });
var K = E.tipo === "munck" ? v(E, { theta: C.theta, R: C.R, Q_kN: H }) : u(E, { theta: C.theta, R: C.R, Q_kN: H, contrapeso_t: C.contrapeso_t });
var L = o(K, { a: E.patolaA, b: E.patolaB });
var M = h(E.forcaPatolaMax_kN);
var N = L.faltas.length ? L.faltas.join("; ") : "";
for (var O = 0; O < 4; O++) {
var P = L.ok ? L.R[O] : null, Q = L.ok && L.descola.indexOf(O) >= 0;
var R = I({ id: "patola-" + f[O], nome: "Patola " + e[O], grandeza: "reação", unidade: "kN", patola: O,
esforco: P, limTrab: M, limRup: null, descola: Q, tomba: L.tomba,
falta: N || (M > 0 ? "" : "força máxima por patola (ficha)") });
if (Q) { R.u.uRup = 1; R.u.faixa = k(R.u.uTrab, 1, G); }
var S = (C.proibidas || []).filter(function (ha) { return ha.k === O; })[0];
if (S) { R.proibida = S.motivo; R.u.faixa = { chave: "vermelho", cor: d.vermelho.cor, rotulo: "proibido apoiar: " + S.motivo, pulsa: false }; }
}
var T = h(C.pranchao && C.pranchao.lado_m) || h(C.sapataLado_m) || h(E.sapataLado_m), U = h(C.solo && C.solo.sigmaAdm_kPa);
for (var V = 0; V < 4; V++) {
var W = L.ok ? L.R[V] : null, X = W != null && T > 0 ? p(W, T * T) : null;
I({ id: "solo-" + f[V], nome: "Solo sob a " + f[V] + (h(C.pranchao && C.pranchao.lado_m) ? " (pranchão " + String(C.pranchao.lado_m).replace(".", ",") + " m)" : ""),
grandeza: "pressão", unidade: "kPa", patola: V, esforco: X, limTrab: U, limRup: null,
pranchaoSugerido: W != null && U > 0 ? q(W, U) : null,
falta: N || i([T > 0 ? "" : "lado da sapata ou do pranchão", U > 0 ? "" : "σ adm do solo (laudo/sondagem)"]) });
}
if (M > 0) {
var Y = T > 0 ? p(M, T * T) : null;
I({ id: "solo-fmax", nome: "Solo — pior caso do fabricante (Fmax " + j(M, 0) + " kN" + (T > 0 ? " em " + String(j(T, 2)).replace(".", ",") + " × " + String(j(T, 2)).replace(".", ",") + " m" : "") + ")",
grandeza: "pressão", unidade: "kPa", esforco: Y, limTrab: U, limRup: null, fmax: M,
pranchaoSugerido: U > 0 ? q(M, U) : null,
falta: i([T > 0 ? "" : "lado da sapata ou do pranchão", U > 0 ? "" : "σ adm do solo (laudo/sondagem)"]) });
}
(C.escoras || []).forEach(function (ha, ia) {
var ja = h(ha && ha.patola), ka = (C.escoras || []).filter(function (ma) { return h(ma && ma.patola) === ja; }).length;
var la = L.ok && ja != null ? L.R[ja] : null;
I({ id: "escora-" + (ia + 1), nome: "Escora " + (ia + 1) + " (sob a " + (ja != null ? f[ja] : "?") + ")", grandeza: "carga", unidade: "kN", patola: ja,
esforco: la != null && ka ? la / ka : null, limTrab: ha && ha.capacidade_kN, limRup: null,
falta: N || (h(ha && ha.capacidade_kN) > 0 ? "" : "capacidade da escora") });
});
var Z = h(C.coefTombamento);
var _ = I({ id: "tombamento", nome: "Estabilidade (tombamento)", grandeza: "Me/Mt", unidade: "",
esforco: L.ok && Z && L.MeMt ? Z / L.MeMt : null, limTrab: Z ? 1 : null, limRup: null,
margem_m: L.ok ? L.margem_m : null, MeMt: L.ok ? L.MeMt : null, linha: L.ok ? L.linha : null, tomba: L.tomba,
falta: N || (Z ? "" : "coeficiente de estabilidade do fabricante (só se mostra a margem)") });
if (L.ok && L.tomba) { _.u.uRup = 1; _.u.faixa = k(_.u.uTrab, 1, G); }
var $ = C.cabo || {}, aa = r(H, $.pernas, $.TmaxPerna_kN, $.ruptura_kN, $.eta);
var ba = I({ id: "cabo", nome: "Cabo do guincho" + (h($.pernas) ? " (" + $.pernas + " pernas)" : ""), grandeza: "tração por perna", unidade: "kN",
esforco: aa.T, limTrab: $.TmaxPerna_kN, limRup: $.ruptura_kN, nMin: aa.nMin, falta: aa.faltas.join("; ") });
I({ id: "moitao", nome: "Moitão / gancho", grandeza: "carga", unidade: "kN", esforco: H, limTrab: C.moitao && C.moitao.capacidade_kN, limRup: null,
falta: h(C.moitao && C.moitao.capacidade_kN) > 0 ? "" : "capacidade do moitão (placa)" });
(C.lingas || []).forEach(function (ha, ia) {
var ja = h(ha.T_kg) != null ? ha.T_kg * D : null, ka = g[ha.tipo] || null, la = h(ha.cmt_kg);
I({ id: "linga-" + (ia + 1), nome: ha.nome || ("Linga P" + (ia + 1)), grandeza: "tração", unidade: "kg", esforco: ja,
limTrab: ha.cmtEfetiva_kg, limRup: la && ka ? la * ka : null, fs: ka, falta: la > 0 ? "" : "CMT da linga (etiqueta)" });
});
(C.manilhas || []).forEach(function (ha, ia) {
var ja = h(ha.T_kg) != null ? ha.T_kg * D : null, ka = h(ha.cmt_kg);
I({ id: "manilha-" + (ia + 1), nome: ha.nome || ("Manilha " + (ia + 1)), grandeza: "tração", unidade: "kg", esforco: ja,
limTrab: ka, limRup: ka ? ka * g.manilha : null, fs: g.manilha, falta: ka > 0 ? "" : "CMT da manilha (marcação)" });
});
if (C.peca) {
var ca = C.peca, da = t(h(ca.P_kN) != null ? ca.P_kN * D : null, ca.L_m, ca.pontos), ea = h(ca.phi) || 1;
if (ca.concreto) I({ id: "peca", nome: "Peça (concreto)", grandeza: "momento", unidade: "kN·m", esforco: da == null ? null : da * ea, limTrab: null, limRup: null,
aviso: "verificar armadura de içamento e resistência na idade do içamento", falta: "armadura de içamento (projeto da peça)" });
else {
var fa = s(ca.perfil), ga = da != null && fa ? da * ea / fa.W / 1000 : null;
I({ id: "peca", nome: "Peça (aço)", grandeza: "tensão de flexão", unidade: "MPa", esforco: ga, limTrab: ca.fy_MPa, limRup: null, W: fa ? fa.W : null, M: da,
falta: i([fa ? "" : "perfil da peça (IFC)", h(ca.fy_MPa) > 0 ? "" : "f_y do aço (norma do material ou informado) — compare com o limite do aço"]) });
}
}
return { componentes: F, reacoes: L, forcas: K, cabo: aa, k: D };
}
function x(C, D) {
var E = 1, F = D;
if (C(E)) return 1;
if (!C(F)) return null;
for (var G = 0; G < 60; G++) { var H = (E + F) / 2; if (C(H)) F = H; else E = H; }
return F;
}
function y(C, D) {
D = D || {};
var E = h(D.kMax) || 50;
function F(I, J) { var K = {}; for (var L in C) K[L] = C[L]; K.k = I; var M = w(K); return { c: M.componentes.filter(function (N) { return N.id === J; })[0], rea: M.reacoes }; }
var G = w(C), H = [];
G.componentes.forEach(function (I) {
if (I.u.uTrab == null && I.u.uRup == null && I.id.indexOf("patola-") !== 0 && I.id !== "tombamento") return;
var J = I.u.uTrab != null ? x(function (M) { var N = F(M, I.id).c; return N && N.u.uTrab != null && N.u.uTrab >= 1 - 1e-12; }, E) : null;
var K = I.u.limRup ? x(function (M) { var N = F(M, I.id).c; return N && N.u.uRup != null && N.u.uRup >= 1 - 1e-12; }, E) : null;
var L = null;
if (I.id.indexOf("patola-") === 0 && G.reacoes.ok) L = x(function (M) { var N = F(M, I.id).c; return N && N.descola; }, E);
if (I.id === "tombamento" && G.reacoes.ok) L = x(function (M) { return F(M, I.id).rea.tomba; }, E);
if (J == null && K == null && L == null) return;
H.push({ id: I.id, nome: I.nome, kTrab: J, kRup: K, kDescola: I.id.indexOf("patola-") === 0 ? L : null, kTomba: I.id === "tombamento" ? L : null,
primeiro: Math.min(J == null ? 1e9 : J, K == null ? 1e9 : K, L == null ? 1e9 : L) });
});
H.sort(function (I, J) { return I.primeiro - J.primeiro; });
H.forEach(function (I, J) { I.ordem = J + 1; I.frase = A(I); });
return { ranking: H, kMax: E };
}
function z(C) { return "×" + j(C, 2).toFixed(2).replace(".", ","); }
function A(C) {
var D = [];
if (C.kTomba != null) D.push("o equipamento tomba com " + z(C.kTomba));
if (C.kDescola != null) D.push("a " + C.nome.toLowerCase() + " descola com " + z(C.kDescola));
if (C.kRup != null) D.push(C.nome + " rompe com " + z(C.kRup));
if (C.kTrab != null) D.push(C.nome + " passa do limite de trabalho com " + z(C.kTrab));
return D.join(" · ");
}
var B = {
G: b, CORES: d, FAIXAS_PADRAO: c, NOMES_PATOLA: e, SIGLAS_PATOLA: f, FS_RUPTURA: g,
faixa: k, utilizacao: l, reacoes: o, pressao: p, pranchaoMin: q, cabo: r, pecaI: s, momentoPeca: t,
forcasGuindaste: u, forcasMunck: v, componentes: w, alemDoLimite: y, bissecao: x
};
a.IcarFisica = B;
if (typeof module !== "undefined" && module.exports) module.exports = B;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
