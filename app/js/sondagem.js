/*RA:c7a503e459ca186f7f6ddee6892f26c4:e9302f0f5528fb23f0114ee6ab94d714*/
(function (a) {
'use strict';
var b = {
vegetal: { nome: 'Camada vegetal', cor: '#6b8e3a', grupo: 'areia', K: 1000, alfa: 0.014, C: 400 },
aterro: { nome: 'Aterro', cor: '#b08d57', grupo: 'areia', K: 700, alfa: 0.024, C: 250 },
areia: { nome: 'Areia', cor: '#f1d98a', grupo: 'areia', K: 1000, alfa: 0.014, C: 400 },
areia_siltosa: { nome: 'Areia siltosa', cor: '#ead28e', grupo: 'areia', K: 800, alfa: 0.020, C: 400 },
areia_silto_argilosa: { nome: 'Areia silto-argilosa', cor: '#d9c48d', grupo: 'areia', K: 700, alfa: 0.024, C: 250 },
areia_argilosa: { nome: 'Areia argilosa', cor: '#d6b97c', grupo: 'areia', K: 600, alfa: 0.030, C: 250 },
silte: { nome: 'Silte', cor: '#c9b39a', grupo: 'argila', K: 400, alfa: 0.030, C: 200 },
silte_argiloso: { nome: 'Silte argiloso', cor: '#c9a98a', grupo: 'argila', K: 230, alfa: 0.034, C: 200 },
silte_arenoso: { nome: 'Silte arenoso', cor: '#d7c29a', grupo: 'argila', K: 550, alfa: 0.022, C: 250 },
argila: { nome: 'Argila', cor: '#9fb7a0', grupo: 'argila', K: 200, alfa: 0.060, C: 120 },
argila_arenosa: { nome: 'Argila arenosa', cor: '#b5c29a', grupo: 'argila', K: 350, alfa: 0.024, C: 120 },
argila_siltosa: { nome: 'Argila siltosa', cor: '#a4b0a5', grupo: 'argila', K: 220, alfa: 0.040, C: 120 },
argila_organica: { nome: 'Argila orgânica', cor: '#6f6a73', grupo: 'argila', K: 200, alfa: 0.060, C: 120, organica: true }
};
var c = 1.75, d = 3.50;
var e = 2, f = 50;
function g(A, B) {
if (A == null || isNaN(A)) return '';
if (B === 'argila') {
if (A <= 2) return 'muito mole'; if (A <= 5) return 'mole'; if (A <= 10) return 'média';
if (A <= 19) return 'rija'; if (A <= 30) return 'muito rija'; return 'dura';
}
if (A <= 4) return 'fofa'; if (A <= 8) return 'pouco compacta'; if (A <= 18) return 'medianamente compacta';
if (A <= 40) return 'compacta'; return 'muito compacta';
}
function h(A) { var B = typeof A === 'number' ? A : parseFloat(String(A == null ? '' : A).replace(',', '.')); return isFinite(B) ? B : null; }
function i(A) {
var B = Math.floor(A), C = A - B;
if (Math.abs(C - 0.5) < 1e-9) return (B % 2 === 0) ? B : B + 1;
return Math.round(A);
}
function j(A) {
A = A || {};
var B = [];
var C = (A.furos || []).map(function (D, E) {
D = D || {};
var F = String(D.id || ('SP-' + (E < 9 ? '0' : '') + (E + 1)));
var G = (D.camadas || []).map(function (K) {
var L = b[K.tipo] ? K.tipo : null;
if (!L) B.push(F + ': tipo de solo "' + K.tipo + '" desconhecido — tratado como areia (a favor da tela, não do cálculo)');
return { de: h(K.de), ate: h(K.ate), descricao: String(K.descricao || ''), tipo: L || 'areia', unidade: K.unidade || null };
}).filter(function (K) { return K.de != null && K.ate != null && K.ate > K.de; });
G.sort(function (K, L) { return K.de - L.de; });
var H = (D.spt || []).map(function (K) {
var L = (K.golpes || []).map(h), M = (K.pen || []).map(h);
var N = h(K.N);
if (N == null && L.length >= 3) N = (L[1] || 0) + (L[2] || 0);
return { prof: h(K.prof), golpes: L, pen: M, N: N == null ? null : N, bruto: K.bruto || null };
}).filter(function (K) { return K.prof != null; });
H.sort(function (K, L) { return K.prof - L.prof; });
var I = h(D.fim);
if (I == null && G.length) I = G[G.length - 1].ate;
if (!H.length) B.push(F + ': sem ensaios SPT');
if (h(D.na) == null) B.push(F + ': nível d\'água não informado');
var J = D.posicao || {};
if (J.x == null || J.y == null) B.push(F + ': sem posição no modelo — o 3D usa uma posição esquemática');
return {
id: F, nome: D.nome || F, na: h(D.na), naData: D.naData || '', fim: I, inicio: D.inicio || '', termino: D.termino || '',
coordenadas: D.coordenadas || '', datum: D.datum || '', criterioParada: D.criterioParada || '',
equipe: D.equipe || {}, avanco: D.avanco || [], camadas: G, spt: H,
posicao: { x: h(J.x), y: h(J.y), zBoca: h(J.zBoca), fonte: J.fonte || '' }
};
});
return {
id: A.id || null, nome: A.nome || 'Sondagem', empresa: A.empresa || '', trabalho: A.trabalho || '', data: A.data || '', norma: A.norma || 'NBR 6484:2020',
local: A.local || '', equipamento: A.equipamento || {}, unidades: A.unidades || [], furos: C, avisos: B,
area: A.area || null, obs: A.obs || ''
};
}
function k(A, B) { return (A.furos || []).filter(function (C) { return C.id === B; })[0] || null; }
function l(A, B) {
var C = A.camadas || [];
for (var D = 0; D < C.length; D++) if (C[D].de <= B && B < C[D].ate) return C[D];
return C.length ? C[C.length - 1] : null;
}
function m(A, B) {
var C = {}, D = 0;
(A.spt || []).forEach(function (E) { var F = Math.round(E.prof); if (F >= 1 && E.N != null) { C[F] = B ? Math.min(B, E.N) : E.N; if (F > D) D = F; } });
return { m: C, max: D };
}
function n(A, B) { var C = Math.max(1, Math.min(i(B), A.max)); return A.m[C] != null ? A.m[C] : 0; }
function o(A) {
return (A.camadas || []).map(function (B) {
var C = (A.spt || []).filter(function (G) { return G.prof >= B.de && G.prof <= B.ate && G.N != null; }).map(function (G) { return G.N; });
var D = C.length ? C.reduce(function (G, H) { return G + H; }, 0) / C.length : null;
var E = b[B.tipo] || b.areia;
var F = !!E.organica || (D != null && ((E.grupo === 'argila' && D <= 2) || (E.grupo === 'areia' && D <= 4 && B.ate > 1)));
return { de: B.de, ate: B.ate, descricao: B.descricao, tipo: B.tipo, cor: E.cor, grupo: E.grupo, Nmedio: D, Nmin: C.length ? Math.min.apply(null, C) : null,
designacao: g(D == null ? null : Math.round(D), E.grupo), critico: F, unidade: B.unidade };
});
}
function p(A) { return /^argila/.test(A) ? 'argila' : (/^silte/.test(A) ? 'intermediario' : 'areia'); }
function q(A, B, C, D) {
C = C || {}; D = D || {};
var E = C.dFuste || 0.20, F = C.dPonta || 0.16, G = C.ignorarTopo != null ? C.ignorarTopo : 0.5;
var H = D.F1 || c, I = D.F2 || d, J = D.FS || 2.0, K = D.metodo === 1;
if (!K && E > 0.60) { H = Math.max(H, 1 + E / 0.80); I = Math.max(I, 2 * H); }
var L = Math.PI * E, M = Math.PI * F * F / 4;
var N = m(A, K ? 0 : f), O = 0.05, P = G, Q = 0, R = 0, S = 0;
while (P < B - 1e-9) {
var T = Math.min(O, B - P), U = P + T / 2;
var V = l(A, U), W = b[V ? V.tipo : 'areia'];
Q += L * T * W.alfa * W.K * n(N, U) / I;
R += T * (D.beta ? D.beta[p(V ? V.tipo : 'areia')] : 1); S += T;
P += T;
}
var X = [];
for (var Y = 1; Y <= Math.floor(B); Y++) if (Y < B - 0.5 && Y <= N.max && N.m[Y] != null) X.push(Math.min(50, Math.max(3, N.m[Y])));
var Z = X.length ? X.reduce(function (ra, sa) { return ra + sa; }, 0) / X.length : 3;
var _ = Math.max(0, B - G);
var $ = S > 0 ? R / S : 1;
var aa = 10 * (Z / 3 + 1) * L * _ * $;
var ba = Math.max(1, Math.min(N.max, i(B)));
var ca = N.m[Math.max(1, Math.min(N.max, Math.floor(B)))], da = N.m[Math.max(1, Math.min(N.max, Math.ceil(B)))];
var ea = Math.min(ca == null ? 0 : ca, da == null ? 0 : da);
var fa = l(A, B), ga = b[fa ? fa.tipo : 'areia'];
var ha = ga.K * ea / H * M;
var ia = 0; [ba - 1, ba, ba + 1].forEach(function (ra) { if (N.m[ra] != null) ia += N.m[ra]; });
var ja = ia / 3;
var ka = D.alfa ? D.alfa[p(fa ? fa.tipo : 'areia')] : 1;
var la = ga.C * ja * M * ka;
if (D.semPonta) { ha = 0; la = 0; }
else if (D.pontaAteLateral) { ha = Math.min(ha, Q); la = Math.min(la, aa); }
var ma = Q + ha, na = aa + la;
var oa = aa / 1.3 + la / 4, pa = Math.min(ma, na) / J, qa = ma <= na ? 'aoki' : 'decourt';
if (!K && oa < pa - 1e-9) { pa = oa; qa = 'decourt-parcial'; }
return {
L: B, camadaPonta: fa ? fa.descricao : '', tipoPonta: fa ? fa.tipo : '', criticoPonta: !!(fa && b[fa.tipo] && b[fa.tipo].organica),
aoki: { Ql: Q, Qp: ha, Qu: ma, Ntip: ea },
decourt: { Ql: aa, Qp: la, Qu: na, Qparcial: oa, Nsm: Z, Np: ja, alfa: ka, beta: $ },
F1: H, F2: I, manda: qa, alemDoEnsaio: A.fim != null && B > r(A) + 1e-9,
Qadm: pa, Qtracao: 0.70 * Math.min(Q, aa) / J
};
}
function r(A) { return Math.max(0, (A.fim || 0) - 0.5); }
function s(A, B, C, D) {
D = D || {};
var E = D.de || 1.0, F = D.ate != null ? D.ate : Math.max(E, (A.fim || 10) - 1.0), G = D.passo || 0.10;
if (A.fim != null && !(C && C.metodo === 1)) F = Math.min(F, r(A));
var H = [], I = Math.round((F - E) / G);
for (var J = 0; J <= I; J++) {
var K = Math.round((E + J * G) * 100) / 100;
var L = q(A, K, B, C);
H.push({ L: K, aoki: L.aoki.Qu, decourt: L.decourt.Qu, Qadm: L.Qadm, ponta: L.tipoPonta, critico: L.criticoPonta });
}
return H;
}
function t(A, B, C, D, E) {
var F = s(A, C, D, E), G = null;
for (var H = 0; H < F.length; H++) if (F[H].Qadm >= B && !F[H].critico) { G = F[H].L; break; }
var I = o(A).filter(function (N) { return N.critico && N.de > 0.5; });
var J = I.length ? I[0].de : null;
var K = '';
if (G == null) K = 'A carga não é atingida no trecho ensaiado com esta estaca.';
else if (J != null && G > J) K = 'A profundidade passa do topo do solo crítico (' + J.toFixed(2).replace('.', ',') + ' m).';
var L = F.filter(function (N) { return J == null || N.L <= J - 0.5; });
var M = L.reduce(function (N, O) { return (!N || O.Qadm > N.Qadm) ? O : N; }, null);
return { L: G, carga: B, primeiroCritico: J, melhorAntesDoCritico: M, aviso: K, curva: F };
}
function u(A, B, C, D, E, F) {
function G(J) {
var K = { metodo: J }, L; for (L in (D || {})) if (L !== 'metodo') K[L] = D[L];
return { L: t(A, B, C, K, E).L, Qproj: F ? q(A, F, C, K).Qadm : null };
}
var H = G(1), I = G(e);
return { antes: H, agora: I, mudou: H.L !== I.L || (F ? Math.abs(H.Qproj - I.Qproj) > 0.05 : false) };
}
function v(A, B) {
var C = (A.camadas || []).filter(function (D) { return D.unidade === B; });
if (!C.length) return null;
return { de: Math.min.apply(null, C.map(function (D) { return D.de; })), ate: Math.max.apply(null, C.map(function (D) { return D.ate; })) };
}
function w(A, B, C, D) {
var E = 0, F = 0;
for (var G = 0; G < A.length; G++) {
var H = (A[G].x - B) * (A[G].x - B) + (A[G].y - C) * (A[G].y - C);
if (H < 1e-9) return A[G][D];
var I = 1 / H; E += I; F += I * A[G][D];
}
return E ? F / E : null;
}
function x(A, B) {
B = B || {};
var C = B.area || A.area;
var D = (A.furos || []).filter(function (G) { return G.posicao && G.posicao.x != null && G.posicao.y != null && G.posicao.zBoca != null; });
if (!C || C.length < 4 || !D.length) return [];
var E = (A.unidades || []).length ? A.unidades : [];
var F = [];
E.forEach(function (G) {
var H = [];
D.forEach(function (L) { var M = v(L, G.id); if (M) H.push({ x: L.posicao.x, y: L.posicao.y, zt: L.posicao.zBoca - M.de, zb: L.posicao.zBoca - M.ate }); });
if (!H.length) return;
var I = C.map(function (L) { return [L[0], L[1], w(H, L[0], L[1], 'zt')]; });
var J = C.map(function (L) { return [L[0], L[1], w(H, L[0], L[1], 'zb')]; });
var K = b[G.tipo] || b.areia;
F.push({ unidade: G.id, nome: G.nome || K.nome, cor: G.cor || K.cor, critico: !!G.critico, v: J.concat(I),
zTopoMedio: I.reduce(function (L, M) { return L + M[2]; }, 0) / 4, zBaseMedia: J.reduce(function (L, M) { return L + M[2]; }, 0) / 4 });
});
return F;
}
function y(A, B, C) {
var D = A[0], E = A[1], F = A[2];
var G = (D[0] + F[0]) / 2, H = (D[1] + F[1]) / 2;
var I = E[0] - D[0], J = E[1] - D[1], K = Math.sqrt(I * I + J * J) || 1; I /= K; J /= K;
var L = C || K / 3, M = [];
for (var N = 0; N < B; N++) { var O = (N - (B - 1) / 2) * L; M.push({ x: G + I * O, y: H + J * O, fonte: 'esquemática' }); }
return M;
}
var z = {
TIPOS: b, METODO: e, N_TETO: f, comparaMetodos: u, fimUtil: r, designacao: g, normalizar: j, furo: k, camadaEm: l, classificar: o,
capacidade: q, classeDecourt: p, curva: s, profundidadeNecessaria: t, volumes3D: x,
posicaoEsquematica: y, _roundPar: i
};
a.Sondagem = z;
if (typeof module !== 'undefined' && module.exports) module.exports = z;
})(typeof window !== 'undefined' ? window : this);
