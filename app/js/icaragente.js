/*RA:1784c51c47a2dd0237bce62ca1395b1a:dc44e8584b089b47780de10d368a1a9d*/
(function (a) {
"use strict";
var b = {
passo_m: 1,
maxPosicoes: 40000,
declividadeMax_pct: 5,
alturaVeiculo_m: 4.40,
rentePiso_m: 0.30,
reposicionar_min: 45,
maxConferir: 4000
};
var c = [0, 180, 30, 210, 60, 240, 90, 270, 120, 300, 150, 330];
function d() { return a.IcarPlano; }
function e() { return a.IcarColisao || null; }
function f(A) { var B = {}, C; for (C in b) B[C] = b[C]; if (A) for (C in A) if (A[C] != null && A[C] !== "") B[C] = A[C]; return B; }
function g(A, B) {
B = B == null ? 2 : B;
var C = +A; if (!isFinite(C)) return "—";
var D = Math.pow(10, B), E = Math.round(C * D) / D;
var F = Math.abs(E).toFixed(B).split("."), G = F[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
return (E < 0 ? "-" : "") + G + (F[1] && /[1-9]/.test(F[1]) ? "," + F[1].replace(/0+$/, "") : "");
}
function h(A) { return A.map(function (B) { return B.length ? [+B[0], +B[1]] : [+B.x, +B.y]; }); }
function i(A) {
var B = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
A.forEach(function (C) { if (C[0] < B.x0) B.x0 = C[0]; if (C[0] > B.x1) B.x1 = C[0]; if (C[1] < B.y0) B.y0 = C[1]; if (C[1] > B.y1) B.y1 = C[1]; });
return B;
}
function j(A, B) { return A.x0 <= B.x1 && A.x1 >= B.x0 && A.y0 <= B.y1 && A.y1 >= B.y0; }
function k(A) {
var B = 0, C = 0; A.forEach(function (D) { B += D[0]; C += D[1]; }); B /= A.length; C /= A.length;
return A.slice().sort(function (D, E) { return Math.atan2(D[1] - C, D[0] - B) - Math.atan2(E[1] - C, E[0] - B); });
}
function l(A, B, C) { var D = (B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0]); return Math.abs(D) < 1e-12 ? 0 : D > 0 ? 1 : -1; }
function m(A, B, C) { return Math.min(A[0], B[0]) - 1e-12 <= C[0] && C[0] <= Math.max(A[0], B[0]) + 1e-12 && Math.min(A[1], B[1]) - 1e-12 <= C[1] && C[1] <= Math.max(A[1], B[1]) + 1e-12; }
function n(A, B, C, D) {
var E = l(A, B, C), F = l(A, B, D), G = l(C, D, A), H = l(C, D, B);
if (E !== F && G !== H) return true;
return (E === 0 && m(A, B, C)) || (F === 0 && m(A, B, D)) || (G === 0 && m(C, D, A)) || (H === 0 && m(C, D, B));
}
function o(A, B) {
var C = false;
for (var D = 0, E = B.length - 1; D < B.length; E = D++) {
var F = B[D][0], G = B[D][1], H = B[E][0], I = B[E][1];
if (((G > A[1]) !== (I > A[1])) && (A[0] < (H - F) * (A[1] - G) / ((I - G) || 1e-12) + F)) C = !C;
}
return C;
}
function p(A, B) {
for (var C = 0, D = A.length - 1; C < A.length; D = C++)
for (var E = 0, F = B.length - 1; E < B.length; F = E++) if (n(A[D], A[C], B[F], B[E])) return true;
return o(A[0], B) || o(B[0], A);
}
function q(A, B) {
var C = +A.zApoio || 0, D = [];
(A.obstaculos || []).forEach(function (G) {
var H = G.min, I = G.max; if (!H || !I) return;
if (I[2] <= C + B.rentePiso_m || H[2] >= C + B.alturaVeiculo_m) return;
var J = [[H[0], H[1]], [I[0], H[1]], [I[0], I[1]], [H[0], I[1]]];
D.push({ nome: G.nome || G.id || "peça do modelo", pol: J, cx: i(J) });
});
(A.ocupadas || []).forEach(function (G) {
if (!G || !G.poligono || G.poligono.length < 3) return;
var H = h(G.poligono); D.push({ nome: G.nome || G.motivo || "área ocupada", pol: H, cx: i(H) });
});
var E = [];
(A.proibidas || []).forEach(function (G) { if (G && G.poligono && G.poligono.length >= 3) E.push({ motivo: G.motivo || "área marcada", pol: h(G.poligono) }); });
var F = [];
(A.obstaculos || []).forEach(function (G) {
var H = G.min, I = G.max; if (!H || !I) return;
F.push({ nome: G.nome || G.id || "peça do modelo", mn: H, mx: I,
obb: { c: [(H[0] + I[0]) / 2, (H[1] + I[1]) / 2, (H[2] + I[2]) / 2], e: [[1, 0, 0], [0, 1, 0], [0, 0, 1]], h: [(I[0] - H[0]) / 2, (I[1] - H[1]) / 2, (I[2] - H[2]) / 2] } });
});
return { zA: C, ocup: D, proib: E, limite: A.limite && A.limite.length >= 3 ? h(A.limite) : null,
terreno: typeof A.terreno === "function" ? A.terreno : null, obst: F };
}
function r(A, B, C, D, E, F) {
var G = d().layoutEquip(A, B, C);
var H = h(G.retangulos[0].pts), I = k(h(G.sapatas)), J = i(H), K = i(I);
for (var L = 0; L < D.ocup.length; L++) {
var M = D.ocup[L];
if ((j(J, M.cx) && p(H, M.pol)) || (j(K, M.cx) && p(I, M.pol))) return { ok: false, motivo: "ocupado por " + M.nome };
}
for (var N = 0; N < G.sapatas.length; N++) {
var O = [G.sapatas[N].x, G.sapatas[N].y];
for (var P = 0; P < D.proib.length; P++) if (o(O, D.proib[P].pol)) return { ok: false, motivo: "sapata " + G.sapatasNomes[N] + " em área onde não se pode apoiar (" + D.proib[P].motivo + ")" };
}
if (D.limite) {
var Q = H.concat(I);
for (var R = 0; R < Q.length; R++) if (!o(Q[R], D.limite)) return { ok: false, motivo: "o caminhão ou as patolas saem do terreno/acesso marcado" };
}
var S = null;
if (D.terreno && !F) {
S = G.sapatas.map(function (Z) { var _ = D.terreno(Z.x, Z.y); return _ == null || !isFinite(+_) ? null : +_; });
if (S.every(function (Z) { return Z != null; })) {
var T = k(G.sapatas.map(function (Z, _) { return [Z.x, Z.y, _]; })), U = 0;
for (var V = 0; V < T.length; V++) {
var W = T[V], X = T[(V + 1) % T.length], Y = Math.sqrt((W[0] - X[0]) * (W[0] - X[0]) + (W[1] - X[1]) * (W[1] - X[1]));
if (Y > 1e-6) U = Math.max(U, Math.abs(S[W[2]] - S[X[2]]) / Y * 100);
}
if (U > E.declividadeMax_pct + 1e-9) return { ok: false, motivo: "declividade de " + g(U, 1) + " % entre as sapatas (limite " + g(E.declividadeMax_pct, 1) + " %, premissa)" };
}
}
return { ok: true, lay: G, zs: S };
}
function s(A) {
var B = A.tabela || {};
if (A.tipo === "munck" || B.pontos) return (B.pontos || []).map(function (C) { return +C[0]; }).sort(function (C, D) { return C - D; });
return (B.linhas || []).filter(function (C) { return C[1].some(function (D) { return D != null; }); }).map(function (C) { return +C[0]; });
}
function t(A, B, C, D, E, F, G) {
var H = e(); if (!H || !F.obst.length) return null;
var I = d().prem(G.premissasPlano);
var J = [A.x, A.y, B + I.alturaPeLanca_m];
var K = B + (D.alturaPonta != null ? D.alturaPonta : E + I.pontaGancho_m);
var L = [C.cg.x, C.cg.y, K], M = [C.cg.x, C.cg.y, C.zAlvo];
var N = [[J, L, "lança"], [L, M, "cabo"]];
for (var O = 0; O < N.length; O++) {
var P = N[O][0], Q = N[O][1];
var R = Math.min(P[0], Q[0]), S = Math.max(P[0], Q[0]), T = Math.min(P[1], Q[1]), U = Math.max(P[1], Q[1]), V = Math.min(P[2], Q[2]), W = Math.max(P[2], Q[2]);
for (var X = 0; X < F.obst.length; X++) {
var Y = F.obst[X];
if (Y.mn[0] > S || Y.mx[0] < R || Y.mn[1] > U || Y.mx[1] < T || Y.mn[2] > W || Y.mx[2] < V) continue;
if (H.segCruzaObb(P, Q, Y.obb)) return N[O][2] + " passa por " + Y.nome;
}
}
return null;
}
function u(A, B) {
B = B || {};
var C = Date.now(), D = f(A && A.premissas), E = d();
D.premissasPlano = A && A.premissasPlano || {};
var F = { ok: false, cenarios: [], melhores: [], mapa: null, avisos: [], conta: { posicoes: 0, capacidade: 0, encaixes: 0, conferidas: 0, equipamentos: 0 }, premissas: D };
if (!E) { F.avisos.push("Motor do plano (icarplano.js) não carregado."); return F; }
var G = ((A && A.icamentos) || []).filter(function (Q) { return Q && Q.cg && Q.carga_kg > 0 && isFinite(+Q.zAlvo); });
if (!G.length) { F.avisos.push("Nenhum içamento com peso, posição da peça e altura do gancho — complete os içamentos antes de pedir a sugestão."); return F; }
var H = q(A, D), I = (A.catalogo || []).filter(function (Q) { return Q && Q.tabela; });
if (!e() && H.obst.length) F.avisos.push("Motor de colisões não carregado: lança e cabo NÃO foram conferidos contra o modelo.");
var J = A.condicoes || {}, K = {}; for (var L in D.premissasPlano) K[L] = D.premissasPlano[L]; K.condicoes = J;
var M = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
G.forEach(function (Q) { [Q.cg, Q.coleta].forEach(function (R) { if (!R) return; M.x0 = Math.min(M.x0, R.x); M.x1 = Math.max(M.x1, R.x); M.y0 = Math.min(M.y0, R.y); M.y1 = Math.max(M.y1, R.y); }); });
var N = [], O = 0, P = [];
I.forEach(function (Q, R) {
F.conta.equipamentos++;
var S = s(Q); if (!S.length) return;
var T = S[S.length - 1], U = A.moitaoPadrao_kg != null && A.moitaoPadrao_kg !== "" ? +A.moitaoPadrao_kg : null;
var V = U != null ? U : (Q.moitao_kg != null ? +Q.moitao_kg : 0), W = Q.moitao_kg != null || U != null;
var X = G.map(function (Qa) { return +Qa.carga_kg + V; });
var Y = G.map(function (Qa) { return +Qa.zAlvo - H.zA; });
var Z = G.map(function () { return {}; });
function _(Qa, Ra) {
var Sa = E.cercar(S, Ra), Ta = Sa.lo + "|" + Sa.hi, Ua = Z[Qa][Ta];
if (Ua) return Ua;
F.conta.capacidade++;
var Va = E.capacidade(Q, Ra, Y[Qa], K);
Ua = Z[Qa][Ta] = { ok: !!Va.ok, cap_kg: Va.cap_kg, motivo: Va.motivo };
return Ua;
}
var $ = +D.passo_m > 0 ? +D.passo_m : 1, aa, ba, ca, da, ea, fa;
for (;;) {
aa = Math.floor((M.x0 - T) / $) * $; ba = M.x1 + T; ca = Math.floor((M.y0 - T) / $) * $; da = M.y1 + T;
ea = Math.floor((ba - aa) / $) + 1; fa = Math.floor((da - ca) / $) + 1;
if (ea * fa <= D.maxPosicoes) break;
$ *= 2;
}
if ($ !== +D.passo_m) P.push(E.nomeEq(Q) + " (" + g($, 1) + " m)");
var ga = [], ha = G.map(function () { return null; });
for (var ia = 0; ia < ea; ia++) {
var ja = Math.round((aa + ia * $) * 1000) / 1000;
for (var ka = 0; ka < fa; ka++) {
var la = Math.round((ca + ka * $) * 1000) / 1000;
F.conta.posicoes++;
if (H.limite && !o([ja, la], H.limite)) continue;
var ma = null, na = null;
for (var oa = 0; oa < G.length; oa++) {
var pa = G[oa], qa = ja - pa.cg.x, ra = la - pa.cg.y, sa = Math.sqrt(qa * qa + ra * ra);
if (sa > T) continue;
if (pa.coleta) { var ta = ja - pa.coleta.x, ua = la - pa.coleta.y, va = Math.sqrt(ta * ta + ua * ua); if (va > sa) sa = va; if (sa > T) continue; }
var wa = _(oa, sa);
if (!wa.ok) { if (!ha[oa]) ha[oa] = wa.motivo; continue; }
var xa = X[oa] / wa.cap_kg;
if (xa > 1 + 1e-9) { if (!ha[oa] || ha[oa].indexOf("acima") < 0) ha[oa] = "carga acima da capacidade da tabela em todos os raios alcançáveis"; continue; }
if (!ma) { ma = []; na = []; }
ma.push(oa); na.push(xa);
}
if (ma) ga.push({ x: ja, y: la, cobre: ma, us: na, conf: null });
}
}
if (!ga.length) { O++; return; }
function ya(Qa) {
if (Qa.conf) return Qa.conf;
F.conta.conferidas++;
var Ra = { x: Qa.x, y: Qa.y }, Sa = H.zA;
if (H.terreno) { var Ta = H.terreno(Qa.x, Qa.y); if (Ta != null && isFinite(+Ta)) Sa = Math.round(+Ta * 1000) / 1000; }
Ra.z = Sa;
var Ua = 0, Va = 0; Qa.cobre.forEach(function (eb) { Ua += G[eb].cg.x; Va += G[eb].cg.y; }); Ua /= Qa.cobre.length; Va /= Qa.cobre.length;
var Wa = E.rumoPadrao(Ra, { x: Ua, y: Va }), Xa = null, Ya = null, Za = "";
for (var _a = 0; _a < c.length; _a++) {
var $a = Math.round((((Wa + c[_a]) % 360) + 360) % 360 * 10) / 10;
F.conta.encaixes++;
var ab = r(Q, Ra, $a, H, D, false);
if (ab.ok) { Xa = ab; Ya = $a; break; }
if (!Za) Za = ab.motivo;
}
if (!Xa) return (Qa.conf = { cabe: false, motivo: Za, cobre: [], falhas: {} });
var bb = {}, cb = [], db = {};
Qa.cobre.forEach(function (eb) {
var fb = G[eb], gb = Qa.x - fb.cg.x, hb = Qa.y - fb.cg.y, ib = Math.sqrt(gb * gb + hb * hb), jb = ib;
if (fb.coleta) { var kb = Qa.x - fb.coleta.x, lb = Qa.y - fb.coleta.y; ib = Math.max(ib, Math.sqrt(kb * kb + lb * lb)); }
var mb = +fb.zAlvo - Sa;
F.conta.capacidade++;
var nb = E.capacidade(Q, ib, mb, K);
if (!nb.ok) { db[eb] = nb.motivo; return; }
var ob = X[eb] / nb.cap_kg;
if (ob > 1 + 1e-9) { db[eb] = "carga acima da capacidade com a cota do terreno"; return; }
var pb = t(Ra, Sa, fb, nb, mb, H, D);
if (pb) { db[eb] = pb; return; }
cb.push(eb);
bb[eb] = { raio: Math.round(ib * 100) / 100, raioDestino: Math.round(jb * 100) / 100, H: Math.round(mb * 100) / 100, cap_kg: nb.cap_kg, util: ob, critico: ob > E.CRITICO_UTIL, lanca: nb.lanca || null };
});
return (Qa.conf = { cabe: true, x: Qa.x, y: Qa.y, z: Sa, rumo: Ya, cobre: cb, det: bb, falhas: db, sapatas: Xa.lay.sapatas, zs: Xa.zs });
}
var za = {}; G.forEach(function (Qa, Ra) { za[Ra] = true; });
var Aa = [], Ba = {}, Ca = 0, Da = 0;
G.forEach(function (Qa) { Ca += Qa.cg.x; Da += Qa.cg.y; }); Ca /= G.length; Da /= G.length;
function Ea(Qa) { var Ra = 0, Sa = 0; for (var Ta = 0; Ta < Qa.cobre.length; Ta++) if (za[Qa.cobre[Ta]]) { Ra++; if (Qa.us[Ta] > Sa) Sa = Qa.us[Ta]; } Qa._n = Ra; Qa._u = Sa; Qa._d = Math.sqrt((Qa.x - Ca) * (Qa.x - Ca) + (Qa.y - Da) * (Qa.y - Da)); return Ra; }
for (var Fa = 0; Fa < G.length; Fa++) {
var Ga = ga.filter(function (Qa) { return Ea(Qa) > 0 && !(Qa.conf && !Qa.conf.cabe); });
if (!Ga.length) break;
Ga.sort(function (Qa, Ra) { return (Ra._n - Qa._n) || (Qa._u - Ra._u) || (Qa._d - Ra._d) || (Qa.x - Ra.x) || (Qa.y - Ra.y); });
var Ha = null, Ia = 0;
for (var Ja = 0; Ja < Ga.length; Ja++) {
var Ka = Ga[Ja];
if (Ha && Ka._n < Ha.n) break;
if (++Ia > D.maxConferir) { F.avisos.push("Grade muito ocupada para " + E.nomeEq(Q) + ": parei depois de " + D.maxConferir + " posições conferidas numa rodada."); break; }
var La = ya(Ka);
if (!La.cabe) continue;
var Ma = La.cobre.filter(function (Qa) { return za[Qa]; });
if (!Ma.length) continue;
var Na = 0; Ma.forEach(function (Qa) { if (La.det[Qa].util > Na) Na = La.det[Qa].util; });
if (!Ha || Ma.length > Ha.n || (Ma.length === Ha.n && Na < Ha.u - 1e-12)) Ha = { cd: Ka, cf: La, n: Ma.length, u: Na, novos: Ma };
if (Ha.n === Ka._n) break;
}
if (!Ha) break;
Aa.push(Ha);
Ha.novos.forEach(function (Qa) { za[Qa] = false; });
}
G.forEach(function (Qa, Ra) {
if (!za[Ra]) return;
var Sa = "";
ga.forEach(function (Ta) { if (!Sa && Ta.conf) { if (Ta.conf.falhas[Ra]) Sa = Ta.conf.falhas[Ra]; else if (!Ta.conf.cabe && Ta.cobre.indexOf(Ra) >= 0) Sa = "nenhuma posição livre que alcance (" + Ta.conf.motivo + ")"; } });
Ba[Ra] = Sa || ha[Ra] || "fora do alcance da tabela em toda a área";
});
var Oa = { eq: Q, eqId: Q.id, nome: E.nomeEq(Q), tipo: Q.tipo || "guindaste", porte: E.porte(Q), moitaoConhecido: W, moitao_kg: V, passo: $,
posicoes: Aa.map(function (Qa, Ra) {
return { n: Ra + 1, x: Qa.cf.x, y: Qa.cf.y, z: Qa.cf.z, rumo: Qa.cf.rumo, sapatas: Qa.cf.sapatas, zs: Qa.cf.zs,
ics: Qa.novos.map(function (Sa) { var Ta = Qa.cf.det[Sa]; return { idx: Sa, id: G[Sa].id, nome: G[Sa].nome || ("Içamento " + (Sa + 1)), raio: Ta.raio, raioDestino: Ta.raioDestino, H: Ta.H, cap_kg: Ta.cap_kg, util: Ta.util, critico: Ta.critico, lanca: Ta.lanca, carga_kg: X[Sa] }; }) };
}),
faltam: G.map(function (Qa, Ra) { return za[Ra] ? { idx: Ra, id: Qa.id, nome: Qa.nome || ("Içamento " + (Ra + 1)), motivo: Ba[Ra] } : null; }).filter(Boolean),
cands: ga };
Oa.utilMax = 0; Oa.criticos = 0; Oa.tempo_min = 0;
Oa.posicoes.forEach(function (Qa) {
Qa.ics.forEach(function (Ra) {
if (Ra.util > Oa.utilMax) Oa.utilMax = Ra.util; if (Ra.critico) Oa.criticos++;
var Sa = G[Ra.idx].coleta || E.coletaPadrao(Q, Qa, Qa.rumo, { cg: G[Ra.idx].cg });
var Ta = Math.abs(Math.atan2(Sa.y - Qa.y, Sa.x - Qa.x) - Math.atan2(G[Ra.idx].cg.y - Qa.y, G[Ra.idx].cg.x - Qa.x)) * 180 / Math.PI; if (Ta > 180) Ta = 360 - Ta;
Oa.tempo_min += E.tempo({ altura_m: Math.max(0, Ra.H), giro_graus: Ta, tempo: (D.premissasPlano || {}).tempo }).total_min;
});
});
Oa.tempo_min += Math.max(0, Oa.posicoes.length - 1) * D.reposicionar_min;
var Pa = A.precos && A.precos[Q.id];
Oa.custo = Pa && (Pa.hora != null || Pa.mobilizacao != null) ? (+Pa.mobilizacao || 0) + (+Pa.hora || 0) * Oa.tempo_min / 60 : null;
N.push(Oa);
});
N.sort(v);
F.cenarios = N;
F.melhores = N.slice(0, 3);
F.melhores.forEach(function (Q, R) { Q.porque = x(Q, R, F.melhores[0]); });
if (O) F.avisos.push(O + " equipamento(s) do catálogo não atendem nenhum içamento em nenhuma posição.");
if (P.length) F.avisos.push("Área grande: a grade engrossou para " + P.slice(0, 4).join(", ") + (P.length > 4 ? "…" : "") + ".");
if (N.length && N[0].faltam.length) F.avisos.push("Nenhum equipamento do catálogo atende TODOS os içamentos: veja o que falta em cada cenário.");
if (!H.terreno) F.avisos.push("Declividade não conferida: sem a superfície do terreno, a cota de todas as posições é a do apoio (" + g(H.zA, 2) + " m).");
F.avisos.push("Reações das patolas e pressão no solo não entram na escolha: o catálogo não publica as massas dos equipamentos — confira na aba Física depois de aplicar.");
if (H.obst.length && e()) F.avisos.push("Lança e cabo conferidos só na pose final, contra a caixa de cada peça (verificação grossa): depois de aplicar, rode \"Verificar o caminho\".");
if (F.melhores.length && !B.semMapa) F.mapa = w(F.melhores[0], G, H, D, F.conta);
F.melhores.forEach(function (Q) { delete Q.cands; });
N.forEach(function (Q) { delete Q.cands; });
F.ok = !!(F.melhores.length && !F.melhores[0].faltam.length);
F.conta.ms = Date.now() - C;
return F;
}
function v(A, B) {
return (A.faltam.length - B.faltam.length) ||
(A.posicoes.length - B.posicoes.length) ||
((A.criticos > 0) - (B.criticos > 0)) ||
(A.porte - B.porte) ||
(A.utilMax - B.utilMax) ||
((A.custo != null && B.custo != null) ? A.custo - B.custo : 0) ||
(A.tempo_min - B.tempo_min) ||
String(A.eqId).localeCompare(String(B.eqId));
}
function w(A, B, C, D, E) {
var F = [], G = A.eq, H = 20000;
(A.cands || []).slice(0, H).forEach(function (I) {
var J = false, K = { x: I.x, y: I.y, z: C.zA }, L = 0, M = 0;
I.cobre.forEach(function (P) { L += B[P].cg.x; M += B[P].cg.y; });
var N = d().rumoPadrao(K, { x: L / I.cobre.length, y: M / I.cobre.length });
for (var O = 0; O < c.length && !J; O += 2) { E.encaixes++; J = r(G, K, N + c[O], C, D, true).ok; }
F.push({ x: I.x, y: I.y, n: I.cobre.length, cabe: J });
});
return { eqId: A.eqId, nome: A.nome, passo: A.passo, total: A.cands ? A.cands.length : 0, pontos: F, cortado: A.cands && A.cands.length > H };
}
function x(A, B, C) {
var D = A.nome + " em " + (A.posicoes.length === 1 ? "1 posição" : A.posicoes.length + " posições") + ": ";
D += A.posicoes.map(function (F) {
return "P" + F.n + " (X " + g(F.x, 1) + " / Y " + g(F.y, 1) + ", rumo " + g(F.rumo, 0) + "°) com " + F.ics.length + " içamento(s), raio até " + g(Math.max.apply(null, F.ics.map(function (G) { return G.raio; })), 2) + " m";
}).join("; ");
D += ". Utilização máxima " + g(A.utilMax * 100, 0) + " %" + (A.criticos ? " — " + A.criticos + " içamento(s) acima de 80 % (crítico)" : "") + ".";
if (A.faltam.length) D += " Não atende " + A.faltam.length + ": " + A.faltam.map(function (F) { return F.nome + " (" + F.motivo + ")"; }).join("; ") + ".";
if (!A.moitaoConhecido) D += " Moitão não informado: contado como 0 — informe o peso para o número valer.";
if (B > 0 && C) {
var E = A.faltam.length > C.faltam.length ? "deixa içamento(s) de fora" : A.posicoes.length > C.posicoes.length ? (A.posicoes.length - C.posicoes.length) + " reposicionamento(s) a mais"
: (A.criticos > 0) && !(C.criticos > 0) ? "tem içamento crítico por utilização" : A.porte > C.porte ? "equipamento maior" : A.utilMax > C.utilMax ? "menos folga" : "empate desfeito por custo/tempo";
D += " Abaixo do 1º porque: " + E + ".";
}
return D;
}
function y(A, B, C) {
B = +B > 0 ? +B : 1; C = +C > 0 ? Math.floor(+C) : 8;
var D = {}, E = {}, F = { chamadas: 0, pontos: 0 };
function G(I, J) {
var K = I + "|" + J; if (K in D) return D[K];
var L = Math.floor(I / C), M = Math.floor(J / C), N = L + "|" + M;
if (!E[N]) {
E[N] = true;
var O = [], P = [];
for (var Q = 0; Q < C; Q++) for (var R = 0; R < C; R++) { var S = L * C + Q, T = M * C + R; O.push({ x: S * B, y: T * B }); P.push(S + "|" + T); }
var U = []; try { U = A(O) || []; } catch (V) { U = []; }
F.chamadas++; F.pontos += O.length;
P.forEach(function (V, W) { var X = U[W]; D[V] = X == null || !isFinite(+X) ? null : +X; });
}
return K in D ? D[K] : null;
}
var H = function (I, J) {
var K = I / B, L = J / B, M = Math.floor(K), N = Math.floor(L), O = K - M, P = L - N;
var Q = G(M, N), R = G(M + 1, N), S = G(M, N + 1), T = G(M + 1, N + 1);
if (Q == null || R == null || S == null || T == null) return null;
return Q * (1 - O) * (1 - P) + R * O * (1 - P) + S * (1 - O) * P + T * O * P;
};
H.conta = F;
return H;
}
var z = { PREMISSAS: b, RUMOS: c, sugerir: u, terrenoEmBlocos: y, comparar: v, cabe: function (A, B, C, D) { var E = f(D && D.premissas); return r(A, B, C, q(D || {}, E), E, false); },
polCruza: p, contorno: k };
a.IcarAgente = z;
if (typeof module !== "undefined" && module.exports) module.exports = z;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
