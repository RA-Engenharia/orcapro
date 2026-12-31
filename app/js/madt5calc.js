/*RA:5d3d303519c2e81a089f658e6237e6d3:83ad39ac90a841a4058da399724afc0f*/
(function (a) {
"use strict";
function b(N, O) { return a[N] || (typeof require === "function" ? require("./" + O) : null); }
var c = b("MadT5", "madt5.js"), d = c._util, e = d.ext, f = d.hyp, g = d.r2, h = d.br, i = d.copia, j = d.norm;
function k() { return { AN: b("AcoAnalise", "acoanalise.js"), VE: b("AcoVento", "acovento.js"), CA: b("AcoCargas", "acocargas.js"), MM: b("MadMateriais", "madmateriais.js"), MD: b("MadDim", "maddim7190.js"), ML: b("MadLig", "madligacoes.js") }; }
var l = { P: { bMax: 0.30, hMax: 0.30 }, VP: { hMax: 0.50, bMax: 0.20 }, VS: { hMax: 0.30, bMax: 0.14 }, MF: { hMax: 0.16, bMax: 0.14 }, RP: { hMax: 0.08, bMax: 0.06 } };
var m = 2.4;
var n = 1.0;
var o = [[2, 0.62], [5, 0.66], [10, 0.69], [20, 0.81], [40, 0.87], [50, 0.90], [100, 0.95], [1e9, 1.0]];
function p(N, O) { var P = N / O, Q; if (P <= o[0][0]) return o[0][1]; for (Q = 1; Q < o.length; Q++) if (P <= o[Q][0]) return o[Q - 1][1] + (o[Q][1] - o[Q - 1][1]) * (Math.min(P, 1e4) - o[Q - 1][0]) / (o[Q][0] - o[Q - 1][0]); return 1; }
var q = [[0.5, 0.2], [1, 0.3], [2, 0.4], [3, 0.5], [4, 0.6], [5, 0.7], [6, 0.8], [7, 1.0]];
function r(N) { var O; if (N <= q[0][0]) return q[0][1]; for (O = 1; O < q.length; O++) if (N <= q[O][0]) return q[O - 1][1] + (q[O][1] - q[O - 1][1]) * (N - q[O - 1][0]) / (q[O][0] - q[O - 1][0]); return q[q.length - 1][1]; }
function s(N) { return { E: N.Ec0m * 1e3, G: N.Gm * 1e3 }; }
function t(N, O) { var P = Math.max(N, O), Q = Math.min(N, O), R = P * Q * Q * Q * (1 / 3 - 0.21 * (Q / P) * (1 - Math.pow(Q / P, 4) / 12)); return { A: N * O, Iz: N * O * O * O / 12, Iy: O * N * N * N / 12, J: R }; }
function u(N) { var O = k(), P = {}; return function (Q) { return P[Q] || (P[Q] = O.MM.perfil2022({ carregamento: Q, umidade: N.umidade, produto: "serrada", betaC: /^mlc:/i.test(N.classe) ? 0.1 : undefined, limVao: N.limVao, limBalanco: N.limBalanco, fluencia: N.fluencia, phiConservador: !!N.phiConservador })); }; }
function v(N) { var O = N.fatores, P = Object.keys(O).some(function (R) { return R[0] === "W" && O[R] > 0; }), Q = (O.Q || 0) > 0; return P ? "curta" : Q ? "longa" : "permanente"; }
function w(N) { var O = (N || []).filter(function (P) { return /nó inexistente|comprimento nulo|seção sem área/.test(P); }); if (O.length) throw new Error("modelo de cálculo inconsistente (barra/apoio ignorado pela análise): " + O.slice(0, 4).join("; ")); }
function x(N) { return JSON.stringify(N, function (O, P) { return (O.charAt(0) === "_" && O !== "") ? undefined : P; }); }
function y(N) {
var O = k(), P = {}; Object.keys(N).forEach(function (R) { if (R.charAt(0) !== "_") P[R] = N[R]; });
P.classe = P.classe || "mlc:GL24h"; P.umidade = P.umidade || 3; P.limVao = P.limVao || 300; P.limBalanco = P.limBalanco || 150; P.pesoMLC = P.pesoMLC != null ? P.pesoMLC : 5.0;
P.passo = e({ largura: 0.02, altura: 0.04 }, P.passo || {}); P.limites = e({}, l, P.limites || {});
var Q = O.MM.classe2022(P.classe); if (Q.incompleta) throw new Error("madmateriais: classe " + P.classe + " incompleta — " + Q.incompleta);
P.params = c.parametros(P.params); return P;
}
function z(N, O) {
var P = O.p, Q = O.info, R = Math.atan(P.incl) * 180 / Math.PI;
return e({ nervuras: "lisa" }, (N.vento && N.vento.geometria) || {}, { a: Q.zN - Q.z0, b: Q.xb - Q.xa, h: Q.yX(Q.xb) - P.baseZ, hCumeeira: Q.yX(Q.xa) - P.baseZ, inclinacaoGraus: R, cobertura: "uma-agua", aberta: true, ladoAlto: "esquerda", obstrucoes: !!Q.obstrucao });
}
function A(N, O, P) {
var Q = k(), R = z(N, O), S = e({}, N.vento, { geometria: R }), T = JSON.stringify(S);
var U = !!(N._vento && N._ventoKey === T), V;
if (!S.faces) { S.faces = {}; ["frente", "fundo", "esquerda", "direita"].forEach(function (W) { S.faces[W] = { fechada: false }; }); }
if (U) V = N._vento; else { V = Q.VE.calcular(S, { todasDirecoes: true, aberturaDominantePropria: true }); if (!V.ok) throw new Error("vento: " + JSON.stringify(V.erros)); }
if (O.p.comCob) {
P.push("T5: vento (norma) — cobertura ISOLADA, NBR 6123:2023, 7.2.1 (Tabela 24, uma água plana; 0 ≤ tg θ ≤ 0,7 e h ≥ 0,5·ℓ2; na edição de 1988 é 8.2/Tabela 17, que o motor transcreve) " + (O.info.obstrucao ? "+ 7.2.1, último parágrafo (obstrução sob/junto à cobertura: edificação fechada de mesma cobertura com cpi = +0,8 e −0,3) " : "") + "+ 7.2.2 (atrito no vento paralelo à geratriz: o texto impresso da 2023 traz «Ft = 0,5 q a b», ERRO TIPOGRÁFICO; adotado Ft = 0,05·q·a·b, da edição de 1988, 8.2.5, coerente com o 6.1.5 da 2023 (Ct de 0,01 a 0,04 por face) — PENDÊNCIA: conferir errata da ABNT). " + V.casos.length + " casos; vento oblíquo não montado.");
if (!O.info.encostado && !O.p.obstrucao) P.push("T5: PENDÊNCIA — obstrução lateral sob/junto à cobertura NÃO informada (NBR 6123:2023, 7.2.1): informe se há fechamento/obstrução (vidro, parede, cortina); sem a informação o vento da cobertura isolada vale só para pergolado totalmente aberto.");
} else P.push("T5: PREMISSA DE VENTO — SEM cobertura, vento nas PEÇAS: arrasto F = Cx·q·K·l·c (NBR 6123:2023, 8.1: Tabela 26 (Cx = " + m + " ADOTADO, maior valor da tabela), Tabela 28 (K por ℓ/c)); peças em série como reticulados múltiplos, 8.4: Fan = Ca1·[1 + (n − 1)·η]·q·Ae, η da Figura 14 (leitura gráfica, conferida em tools/fixtures/mad-eng-t5/fig14_leitura.json) nas 4 direções ortogonais.");
N._vento = V; N._ventoKey = T; return V;
}
function B(N, O, P) {
var Q = k(), R = Q.MM, S = O.p, T = R.classe2022(N.classe), U = s(T), V = S.origem.x, W = S.origem.y, X = [], Y = [], Z = {}, _ = [], $ = O.info;
function aa(ba) { var ca = ba.map(function (da) { return Math.round(da * 1e4); }).join(","); if (!Z[ca]) { Z[ca] = { id: "n" + X.length, x: ba[0] - V, y: ba[2], z: ba[1] - W }; X.push(Z[ca]); } return Z[ca].id; }
O.membros.forEach(function (ba) {
var ca = [ba.p1[0] - ba.p0[0], ba.p1[1] - ba.p0[1], ba.p1[2] - ba.p0[2]], da = j(ba.p0, ba.p1), ea = [ba.p0].concat(ba.nos || []).concat([ba.p1]), fa = [], ga = [], ha = P[ba.g];
ea.forEach(function (ra) { var sa = ((ra[0] - ba.p0[0]) * ca[0] + (ra[1] - ba.p0[1]) * ca[1] + (ra[2] - ba.p0[2]) * ca[2]) / (da * da); fa.push({ t: sa, P: ra }); });
fa.sort(function (ra, sa) { return ra.t - sa.t; }); fa.forEach(function (ra, sa) { if (!sa || (ra.t - fa[sa - 1].t) * da > 1e-3) ga.push(ra); });
var ia = c.upDe(ba), ja = [ia[0], ia[2], ia[1]], ka = ba.g === "MF", la;
for (la = 0; la + 1 < ga.length; la++) {
var ma = ga[la].P, na = ga[la + 1].P, oa = j(ma, na), pa = { id: ba.id + "#" + la, m: ba.id, grupo: ba.g, i: aa(ma), j: aa(na), E: U.E, G: U.G, vy: ja, nElem: ka ? 1 : 2, pesoEsp: N.pesoMLC, L: oa, mem: ba, ax: [ca[0] / da, ca[2] / da, ca[1] / da], b: ha.b, h: ha.h, secao: t(ha.b, ha.h) }, qa = {};
if (ka) qa = { i: { rx: true, ry: true, rz: true }, j: { rx: true, ry: true, rz: true } };
else if (ba.g === "VP") pa.secao.J = pa.secao.J * 1e-3;
else if (ba.g === "P" && la === ga.length - 2) qa.j = { ry: true, rz: true };
if (qa.i || qa.j) pa.libera = qa;
Y.push(pa);
}
if (ba.g === "P") _.push({ no: aa(ba.p0), ux: true, uy: true, uz: true, ry: true, grupo: "P", mem: ba.id });
if (ba.g === "VS" && ba.parede) _.push({ no: aa(ba.parede === "p0" ? ba.p0 : ba.p1), ux: true, uy: true, uz: true, grupo: "PAREDE", mem: ba.id });
});
return { nos: X, barras: Y, apoios: _, secoes: P, G: O, th: Math.atan(S.incl), cs: 1 / $.sc, sn: S.incl / $.sc };
}
function C(N, O) { return ((O > 0 ? N[O] - N[O - 1] : 0) + (O < N.length - 1 ? N[O + 1] - N[O] : 0)) / 2; }
function D(N, O, P) {
if (N.variacao === "linear em x") return N.p0 + (N.p1 - N.p0) * (O - N.x0) / Math.max(1e-9, N.x1 - N.x0);
if (O >= N.x0 - 1e-6 && O <= N.x1 + 1e-6 && (N.z0 == null || (P >= N.z0 - 1e-6 && P <= N.z1 + 1e-6))) return N.p;
return null;
}
function E(N, O, P, Q, R) {
var S = O.G, T = S.p, U = S.info, V = U.sc, W = [], X = {}; O.nos.forEach(function (ja) { X[ja.id] = ja; });
var Y = O.barras.filter(function (ja) { return ja.grupo === "VS"; }), Z = O.cs, _ = O.sn, $ = [_, Z, 0];
var aa = U.ripa ? (k().ML ? 1 : 1) : 0, ba = U.ripa ? N.pesoMLC * U.ripa.b * U.ripa.h / U.ripa.s : 0;
var ca = ba + (T.plantas || 0), da = function (ja) { return C(U.zC, ja.mem.kc); };
var ea = [], fa = [];
Y.forEach(function (ja) { var ka = da(ja); ea.push({ tipo: "barra", barra: ja.id, q: [0, -(T.cobPeso + ca * Z) * ka, 0] }); fa.push({ tipo: "barra", barra: ja.id, q: [0, -Q.q * Z * ka, 0] }); });
W.push({ id: "G1", tipo: "G", categoria: "G-insitu", nome: "peso próprio MLC", cargas: [{ tipo: "pesoProprio" }] });
W.push({ id: "G2", tipo: "G", categoria: "G-insitu", nome: "cobertura + ripado + plantas", cargas: ea });
W.push({ id: "Q", tipo: "Q", categoria: "Q-cobertura", nome: "sobrecarga de manutenção (NBR 6120, 6.4)", cargas: fa });
var ga = P.q, ha = { 0: [0, 0, 1], 90: [1, 0, 0], 180: [0, 0, -1], 270: [-1, 0, 0] };
function ia(ja, ka, la) {
var ma = ha[ja], na = [], oa = {};
O.barras.forEach(function (wa) { (oa[wa.m] = oa[wa.m] || []).push(wa); });
var pa = {}; S.membros.forEach(function (wa) { var xa = [wa.p1[0] - wa.p0[0], wa.p1[1] - wa.p0[1], wa.p1[2] - wa.p0[2]], ya = j(wa.p0, wa.p1), za = Math.abs((xa[0] * ma[0] + xa[1] * ma[2] * 0 + xa[2] * 0 + xa[1] * ma[2] + 0) / ya); za = Math.abs(xa[0] * ma[0] + xa[1] * ma[2]) / ya; if (Math.sqrt(Math.max(0, 1 - za * za)) < 1e-6) return; if (wa.g === "MF" || (la === "cob" && wa.g !== "P" && wa.g !== "VP")) return;
var Aa = (wa.p0[0] + wa.p1[0]) / 2 * ma[0] + (wa.p0[1] + wa.p1[1]) / 2 * ma[2]; (pa[wa.g] = pa[wa.g] || []).push({ m: wa, s: Aa }); });
var qa = {};
Object.keys(pa).forEach(function (wa) { var xa = []; pa[wa].forEach(function (ya) { var za = Math.round(ya.s * 100) / 100; if (xa.indexOf(za) < 0) xa.push(za); }); xa.sort(function (ya, za) { return ya - za; });
pa[wa].forEach(function (ya) { var za = xa.indexOf(Math.round(ya.s * 100) / 100), Aa = N.secoesAtuais[wa] || {}, Ba = (wa === "VP" || wa === "VS") ? Aa.h : Math.max(Aa.b || 0.1, Aa.h || 0.1); qa[ya.m.id] = za === 0 ? 1 : r((xa[za] - xa[za - 1]) / Ba); }); });
O.barras.forEach(function (wa) {
if (!qa[wa.m]) return; var xa = wa.mem, ya = wa.ax, za = Math.abs(ya[0] * ma[0] + ya[1] * ma[1] + ya[2] * ma[2]), Aa = Math.sqrt(Math.max(0, 1 - za * za));
var Ba = wa.grupo === "VP" || wa.grupo === "VS" ? wa.h : Math.max(wa.b, wa.h), Ca = m * ka * p(j(xa.p0, xa.p1), Ba) * Ba * Aa * qa[wa.m];
na.push({ tipo: "barra", barra: wa.id, q: [Ca * ma[0], 0, Ca * ma[2]] });
});
if (!la && U.ripa && (ja === 90 || ja === 270)) { var ra = U.ripa, sa = m * ka * p(ra.L, ra.h) * ra.h * ra.L * (1 + (ra.n - 1) * r(ra.s / ra.h)); Y.forEach(function (wa) { var xa = sa * (da(wa) / ra.L) / (U.xb - U.xa); na.push({ tipo: "barra", barra: wa.id, q: [xa * ma[0], 0, 0] }); }); }
if (la === "cob") {
var ta = ma[0] + ma[2], ua = ta > 0 ? "p0" : "p1";
if (ma[0] !== 0) Y.forEach(function (wa) { var xa = wa.mem, ya = wa.i === (O.nos.filter(function (Aa) { return Math.abs(Aa.x + T.origem.x - (ua === "p0" ? xa.p0[0] : xa.p1[0])) < 1e-3 && Math.abs(Aa.z + T.origem.y - xa.z) < 1e-3; })[0] || {}).id; if (xa.parede === ua) return; var za = O.nos.filter(function (Aa) { return Math.abs(Aa.x + T.origem.x - (ua === "p0" ? xa.p0[0] : xa.p1[0])) < 1e-3 && Math.abs(Aa.z + T.origem.y - xa.z) < 1e-3; })[0]; if (!za || (wa.i !== za.id && wa.j !== za.id)) return; na.push({ tipo: "no", no: za.id, F: [m * ka * wa.b * wa.h * ma[0], 0, 0, 0, 0, 0] }); });
else { var va = (ta > 0 ? Y[0] : Y[Y.length - 1]).mem.kc; Y.forEach(function (wa) { if (wa.mem.kc !== va) return; var xa = m * ka * p(j(wa.mem.p0, wa.mem.p1), wa.h) * wa.h; na.push({ tipo: "barra", barra: wa.id, q: [0, 0, xa * ma[2]] }); }); }
}
return na;
}
N.secoesAtuais = O.secoes;
if (T.comCob) {
P.casos.forEach(function (ja, ka) {
var la = [], ma = ja.direcao;
if (ja.atrito) { var na = ja.atrito.sentido === "+z" ? 1 : -1; Y.forEach(function (qa) { la.push({ tipo: "barra", barra: qa.id, q: [0, 0, na * ja.atrito.porArea * Z * da(qa)] }); }); }
else {
var oa = (ja.pressao && ja.pressao.cobertura) || [];
Y.forEach(function (qa) {
var ra = X[qa.i], sa = X[qa.j], ta = (ra.z + sa.z) / 2 + T.origem.y - U.z0, ua = null, va = null;
oa.forEach(function (za) { var Aa = D(za, ra.x + T.origem.x - U.xa, ta), Ba = D(za, sa.x + T.origem.x - U.xa, ta); if (Aa != null && ua == null) ua = Aa; if (Ba != null && va == null) va = Ba; });
if (ua == null) ua = va || 0; if (va == null) va = ua; if (!ua && !va) return;
var wa = da(qa), xa = [-ua * wa * $[0], -ua * wa * $[1], 0], ya = [-va * wa * $[0], -va * wa * $[1], 0];
la.push({ tipo: "barra", barra: qa.id, q: xa, q2: ya });
});
}
if (ha[ma]) { var pa = (P.porDirecao && P.porDirecao[ma] && P.porDirecao[ma].q) || ga; ia(ma, pa, "cob").forEach(function (qa) { la.push(qa); }); }
W.push({ id: "W" + ka, tipo: "W", direcao: ma, nome: ja.nome || ja.id, cargas: la, q: ja.q });
});
} else {
[0, 90, 180, 270].forEach(function (ja, ka) { var la = (P.porDirecao && P.porDirecao[ja] && P.porDirecao[ja].q) || ga; W.push({ id: "W" + ka, tipo: "W", direcao: ja, nome: "Vento " + ja + "° — arrasto nas peças (q = " + h(la, 3) + " kN/m²)", cargas: ia(ja, la), q: la }); });
}
return W;
}
function F(N, O, P) {
var Q = [0, 0, 0], R = [0, 0, 0], S = N.ax, T;
P.forEach(function (V) { var W = O[V.id]; if (!W) return;
V.cargas.forEach(function (X) {
if (X.tipo === "pesoProprio") { var Y = -N.pesoEsp * N.b * N.h * W; Q[1] += Y; R[1] += Y; }
else if (X.tipo === "barra" && X.barra === N.id) { var Z = X.q2 || X.q; for (T = 0; T < 3; T++) { Q[T] += W * X.q[T]; R[T] += W * Z[T]; } }
}); });
function U(V) { var W = V[0] * S[0] + V[1] * S[1] + V[2] * S[2], X = [V[0] - W * S[0], V[1] - W * S[1], V[2] - W * S[2]]; return Math.sqrt(X[0] * X[0] + X[1] * X[1] + X[2] * X[2]); }
return Math.max(U(Q), U(R));
}
function G(N, O) {
var P = k(), Q = P.AN, R = P.CA, S = P.MM, T = P.MD, U = x(N), V = N._pad5;
if (!V || N._pad5Key !== U) { V = N._pad5 = y(N); N._pad5Key = U; }
O = i(O); if (V.params.ripado.ativo && !O.RP) O.RP = { b: V.params.ripado.b, h: V.params.ripado.h };
var W = c.geometria(V.params), X = W.p, Y = W.info, Z = B(V, W, O), _ = u(V), $ = V.classe, aa = [];
var ba = X.comCob ? R.sobrecargaCobertura(X.incl * 100, { empocamentoVerificado: !!V.empocamentoVerificado }) : { ok: true, q: 0.25, texto: "sem cobertura: adotada a menor sobrecarga de manutenção da 6.4 (0,25 kN/m², em projeção) e 1 kN concentrado em cada caibro e ripa — ADOÇÃO (o pergolado não tem categoria própria na Tabela 10 da NBR 6120)", referencia: "NBR 6120:2019, 6.4 (adoção)", avisos: [] };
if (!ba.ok) throw new Error("sobrecarga de cobertura: " + ba.motivo); (ba.avisos || []).forEach(function (kb) { aa.push(kb); });
var ca = A(V, W, aa), da = E(V, Z, ca, ba, aa), ea = {}; Z.barras.forEach(function (kb) { ea[kb.id] = kb; });
var fa = {}; da.forEach(function (kb) { var lb = [0, 0, 0]; kb.cargas.forEach(function (mb) { var nb = mb.tipo === "barra" ? ea[mb.barra] : null; if (!nb || !mb.q) return; var ob = mb.q2 || mb.q; for (var pb = 0; pb < 3; pb++) lb[pb] += (mb.q[pb] + ob[pb]) / 2 * nb.L; }); fa[kb.id] = lb; });
var ga = R.combinacoes(da.map(function (kb) { return { id: kb.id, tipo: kb.tipo, categoria: kb.categoria, direcao: kb.direcao, nome: kb.nome }; }), { nocional: true, segundaOrdem: true, nocionalDirecoes: [[1, 0, 0], [0, 0, 1]] });
var ha = ga.filter(function (kb) { return kb.tipo === "ELU"; });
var ia = { nos: Z.nos, barras: Z.barras, apoios: Z.apoios, casos: da.map(function (kb) { return { id: kb.id, cargas: kb.cargas }; }) };
var ja = Q.analisar(ia, { combinacoes: ha, estacoes: 3, comPCG: true });
if (!ja.ok) throw new Error("análise: " + (ja.motivo || JSON.stringify(ja.avisos))); w(ja.avisos);
var ka = _("curta").kmod, la = {}; Z.nos.forEach(function (kb) { la[kb.id] = kb; });
var ma = { grupos: {}, esf: {}, reacoes: {}, avisos: aa, kmodRef: ka, kmod1Ref: _("curta").kmod1, kmod2Ref: _("curta").kmod2, combinacoes: ha.length, vsMom: {}, apoioEta: {}, esbeltez: {}, nosForca: { cabeca: { N: 0, S: 0, NEq: 0, SEq: 0, Nt: 0, NtEq: 0 }, pilarMF: { Nax: 0, Ntr: 0, NaxEq: 0, NtrEq: 0 }, mf: { N: 0, NEq: 0 }, mfViga: { ax: 0, tr: 0, axEq: 0, trEq: 0 }, caibro: { up: 0, upEq: 0, down: 0, downEq: 0, H: 0, HEq: 0, V: 0, VEq: 0 }, parede: { Rx: 0, Ry: 0, RyUp: 0, Rz: 0, RxEq: 0, RyEq: 0, RyUpEq: 0, RzEq: 0 }, base: { Nt: 0, NtEq: 0, Nc: 0, H: 0, HEq: 0 } } };
function na(kb, lb, mb, nb, ob) { var pb = ma.grupos[kb]; if (!pb || lb > pb.eta) ma.grupos[kb] = e({ eta: lb, governa: mb, comb: nb }, ob || {}); }
function oa(kb, lb) { var mb = [kb.p1[0] - kb.p0[0], kb.p1[1] - kb.p0[1], kb.p1[2] - kb.p0[2]], nb = j(kb.p0, kb.p1), ob = lb.map(function (rb) { return ((rb[0] - kb.p0[0]) * mb[0] + (rb[1] - kb.p0[1]) * mb[1] + (rb[2] - kb.p0[2]) * mb[2]) / nb; }).sort(function (rb, sb) { return rb - sb; }), pb = 0, qb; for (qb = 1; qb < ob.length; qb++) pb = Math.max(pb, ob[qb] - ob[qb - 1]); return Math.max(pb, 0.2); }
var pa = {};
W.membros.forEach(function (kb) {
if (kb.g === "VP") pa[kb.id] = [kb.p0, kb.p1].concat(Y.zP.map(function (mb) { return [kb.linha, mb, kb.p0[2]]; }));
if (kb.g === "VS") { var lb = []; W.membros.forEach(function (mb) { if (mb.g === "VP") lb.push([mb.linha, kb.z, mb.p0[2]]); }); if (kb.parede) lb.push(kb.parede === "p0" ? kb.p0 : kb.p1); pa[kb.id] = [kb.p0, kb.p1].concat(lb); }
});
var qa = {}; W.membros.forEach(function (kb) { if (pa[kb.id]) qa[kb.id] = oa(kb, pa[kb.id]); });
var ra = X.ripado.ativo ? X.ripado.s : 0.6, sa = (X.diafragma && (X.comCob || X.ripado.ativo)) ? Math.max(0.3, Math.min(ra, 0.6)) : null, ta = Math.max(X.sCaibro, 0.3);
var ua = {}; W.membros.forEach(function (kb) { if (kb.g === "P") ua[kb.id] = Math.abs(kb.p1[2] - kb.p0[2]); });
var va = {}; Z.apoios.forEach(function (kb) { va[kb.no] = kb; });
function wa(kb, lb) { var mb = kb.ax, nb = kb.vy, ob = [mb[1] * nb[2] - mb[2] * nb[1], mb[2] * nb[0] - mb[0] * nb[2], mb[0] * nb[1] - mb[1] * nb[0]]; return [0, 1, 2].map(function (pb) { return lb.N * mb[pb] + lb.Vy * nb[pb] + lb.Vz * ob[pb]; }); }
var xa = {};
ha.forEach(function (kb) {
var lb = ja.combinacoes[kb.id]; if (!lb) return; var mb = v(kb), nb = _(mb), ob = ka / nb.kmod, pb = kb.fatores, qb = {};
Z.barras.forEach(function (sb) {
var tb = lb.barras[sb.id] && lb.barras[sb.id].estacoes; if (!tb) return; var ub = sb.grupo, vb = sb.mem, wb;
tb.forEach(function (Mb) {
if (ub === "P") wb = T.barra2022(T.deAnalise(Mb, { b: sb.b, h: sb.h, L0y: ua[vb.id], L0z: ua[vb.id], L1: 0.01, classe: $, perfil: nb }));
else if (ub === "MF") wb = T.barra2022(T.deAnalise(Mb, { b: sb.b, h: sb.h, L0y: j(vb.p0, vb.p1), L0z: j(vb.p0, vb.p1), L1: 0.01, classe: $, perfil: nb }));
else { var Nb = qa[vb.id], Ob = ub === "VP" ? (X.diafragma ? Math.min(Nb, ta) : Nb) : (sa ? Math.min(Nb, sa) : Nb); wb = T.barra2022(T.deAnalise(Mb, { b: sb.b, h: sb.h, L0y: Nb, L0z: Ob, L1: T.L1PorBorda(Mb.Mz, { cima: ub === "VP" ? ta : (sa || Nb), baixo: Nb }), classe: $, perfil: nb })); }
if (ub === "VS" && Mb.N < 0) ma.nosForca.caibroNc = Math.max(ma.nosForca.caibroNc || 0, -Mb.N * ob); if (ub === "VP") ma.vpV = Math.max(ma.vpV || 0, f(Mb.Vy, Mb.Vz) * ob);
na(ub, wb.eta, sb.id + "@" + Mb.x.toFixed(2) + " " + (wb.governa || ""), kb.id + " " + mb, {});
if (wb.lambda && (ub === "P" || ub === "MF")) { var Pb = Math.max(wb.lambda[0] || 0, wb.lambda[1] || 0), Qb = ma.esbeltez[ub]; if (!Qb || Pb > Qb.lambdaMax) ma.esbeltez[ub] = { barra: sb.id, L0y: ub === "P" ? ua[vb.id] : j(vb.p0, vb.p1), L0z: ub === "P" ? ua[vb.id] : j(vb.p0, vb.p1), lambda: wb.lambda.slice(), lambdaMax: Pb, limite: 140, eta: wb.eta, eixo: (wb.lambda[1] || 0) > (wb.lambda[0] || 0) ? "b" : "h" }; }
if (ub === "VS" || ub === "VP") {
var Rb = F(sb, pb, da);
var Sb = qa[vb.id], Tb = Rb * Sb * Sb / 8, Ub = Rb * Sb / 2, Vb = ma.vsMom[ub] || (ma.vsMom[ub] = { Mbi: 0, Msolver: 0, w: 0, L: 0, Mproj: 0 });
if (Math.abs(Mb.Mz) > Vb.Msolver) Vb.Msolver = Math.abs(Mb.Mz);
if (Tb > Vb.Mbi) { Vb.Mbi = Tb; Vb.w = Rb; Vb.L = Sb; Vb.comb = kb.id; }
if (Tb > Math.abs(Mb.Mz) + 1e-9 && Mb.x > 0.05 * sb.L && Mb.x < 0.95 * sb.L) { var Wb = T.barra2022({ N: 0, My: Tb, Mz: 0, Vy: Ub, Vz: 0, T: 0, b: sb.b, h: sb.h, L0y: Sb, L0z: Sb, L1: T.L1PorBorda(Mb.Mz, { cima: ub === "VP" ? ta : (sa || Sb), baixo: Sb }), classe: $, perfil: nb }); na(ub, Wb.eta, sb.id + " (viga bi-apoiada, M = w·L²/8 = " + h(Tb, 2) + " kN·m)", kb.id + " " + mb, {}); }
}
});
var xb = function (Mb) { return Mb.N; };
if (ub === "MF") { tb.forEach(function (Mb) { var Nb = Math.abs(Mb.N); if (Nb > ma.nosForca.mf.N) { ma.nosForca.mf.N = Nb; } ma.nosForca.mf.NEq = Math.max(ma.nosForca.mf.NEq, Nb * ob); });
var yb = tb[0], zb = [0, 1, 2].map(function (Mb) { return yb.N * sb.ax[Mb]; }); var Ab = vb.pilarEm.join(","); qb[Ab] = qb[Ab] || [0, 0, 0]; qb[Ab] = [qb[Ab][0] + zb[0], qb[Ab][1] + zb[1], qb[Ab][2] + zb[2]];
var Bb = tb[tb.length - 1], Cb = [0, 1, 2].map(function (Mb) { return Bb.N * sb.ax[Mb]; }), Db = vb.hospede === "VP" ? [0, 0, 1] : [1, 0, 0], Eb = Math.abs(Cb[0] * Db[0] + Cb[1] * Db[1] + Cb[2] * Db[2]), Fb = Math.sqrt(Math.max(0, Cb[0] * Cb[0] + Cb[1] * Cb[1] + Cb[2] * Cb[2] - Eb * Eb)), Gb = ma.nosForca.mfViga; Gb.ax = Math.max(Gb.ax, Eb); Gb.tr = Math.max(Gb.tr, Fb); Gb.axEq = Math.max(Gb.axEq, Eb * ob); Gb.trEq = Math.max(Gb.trEq, Fb * ob); }
if (ub === "P") { var Hb = tb[tb.length - 1], Ib = ma.nosForca.cabeca, Jb = Math.max(0, Hb.N), Kb = f(Hb.Vy, Hb.Vz); Ib.Nt = Math.max(Ib.Nt, Jb); Ib.NtEq = Math.max(Ib.NtEq, Jb * ob); Ib.S = Math.max(Ib.S, Kb); Ib.SEq = Math.max(Ib.SEq, Kb * ob); }
if (ub === "VS") {
var Lb = lb.barras;
}
});
Object.keys(qb).forEach(function (sb) { var tb = qb[sb], ub = Math.abs(tb[1]), vb = Math.sqrt(tb[0] * tb[0] + tb[2] * tb[2]), wb = ma.nosForca.pilarMF; wb.Nax = Math.max(wb.Nax, ub); wb.Ntr = Math.max(wb.Ntr, vb); wb.NaxEq = Math.max(wb.NaxEq, ub * ob); wb.NtrEq = Math.max(wb.NtrEq, vb * ob); });
var rb = {}; Z.barras.forEach(function (sb) { if (sb.grupo === "VS") (rb[sb.m] = rb[sb.m] || []).push(sb); });
Object.keys(rb).forEach(function (sb) {
var tb = rb[sb], ub = {}; tb.forEach(function (vb) { var wb = lb.barras[vb.id] && lb.barras[vb.id].estacoes; if (!wb) return; (ub[vb.j] = ub[vb.j] || {}).esq = wb[wb.length - 1]; (ub[vb.i] = ub[vb.i] || {}).dir = wb[0]; });
Object.keys(ub).forEach(function (vb) {
var wb = ub[vb], xb = la[vb]; if (!wb.esq || !wb.dir) return;
var yb = W.membros.some(function (Eb) { return Eb.g === "VP" && Math.abs(Eb.linha - (xb.x + X.origem.x)) < 1e-3; }); if (!yb) return;
var zb = wb.esq.Vy - wb.dir.Vy, Ab = Math.abs(wb.dir.N - wb.esq.N), Bb = Math.abs(wb.dir.Vz - wb.esq.Vz), Cb = ma.nosForca.caibro;
if (zb > 0) { Cb.down = Math.max(Cb.down, zb); Cb.downEq = Math.max(Cb.downEq, zb * ob); } else { Cb.up = Math.max(Cb.up, -zb); Cb.upEq = Math.max(Cb.upEq, -zb * ob); }
Cb.H = Math.max(Cb.H, Ab); Cb.HEq = Math.max(Cb.HEq, Ab * ob); var Db = W.membros.some(function (Eb) { return Eb.id === sb && Eb.pilarAqui; }); if (Db) Cb.HpilEq = Math.max(Cb.HpilEq || 0, Ab * ob); else Cb.HordEq = Math.max(Cb.HordEq || 0, Ab * ob); Cb.V = Math.max(Cb.V, Bb); Cb.VEq = Math.max(Cb.VEq, Bb * ob);
});
});
Z.apoios.forEach(function (sb) {
var tb = lb.reacoes[sb.no]; if (!tb) return;
if (sb.grupo === "P") { var ub = ma.reacoes[sb.no] || (ma.reacoes[sb.no] = { Nmax: -1e9, Nmin: 1e9, Hmax: 0, NminEq: 1e9, HmaxEq: 0, grupo: "P", mem: sb.mem }); ub.Nmax = Math.max(ub.Nmax, tb[1]); ub.Nmin = Math.min(ub.Nmin, tb[1]); ub.Hmax = Math.max(ub.Hmax, f(tb[0], tb[2])); ub.NminEq = Math.min(ub.NminEq, tb[1] * (tb[1] < 0 ? ob : 1)); ub.HmaxEq = Math.max(ub.HmaxEq, f(tb[0], tb[2]) * ob);
var vb = ma.nosForca.base; vb.Nt = Math.max(vb.Nt, -tb[1]); vb.NtEq = Math.max(vb.NtEq, Math.max(0, -tb[1]) * ob); vb.Nc = Math.max(vb.Nc, tb[1]); vb.H = Math.max(vb.H, f(tb[0], tb[2])); vb.HEq = Math.max(vb.HEq, f(tb[0], tb[2]) * ob); }
else { var wb = ma.nosForca.parede; wb.Rx = Math.max(wb.Rx, Math.abs(tb[0])); wb.Ry = Math.max(wb.Ry, tb[1]); wb.RyUp = Math.max(wb.RyUp, -tb[1]); wb.Rz = Math.max(wb.Rz, Math.abs(tb[2])); wb.RxEq = Math.max(wb.RxEq, Math.abs(tb[0]) * ob); wb.RyEq = Math.max(wb.RyEq, tb[1] * ob); wb.RyUpEq = Math.max(wb.RyUpEq, -tb[1] * ob); wb.RzEq = Math.max(wb.RzEq, Math.abs(tb[2]) * ob); }
});
});
Object.keys(ma.vsMom).forEach(function (kb) { var lb = ma.vsMom[kb]; lb.Mproj = Math.max(lb.Msolver, lb.Mbi); });
var ya = S.classe2022($), za = _("longa"), Aa = P.ML;
function Ba(kb, lb) { var mb = Aa.alfaN(kb); return Math.min(ya.fc90k * lb / 1.4 * mb, 0.25 * ya.fc0k * lb / 1.4 * mb); }
var Ca = za.kmod, Da = O.P, Ea = O.VP, Fa = O.VS;
var Ga = 0; Object.keys(ma.reacoes).forEach(function (kb) { Ga = Math.max(Ga, ma.reacoes[kb].Nmax); });
ma.apoioEta.VP = (Ga / (Math.min(Ea.b, Da.b) * Da.h)) / 1e3 / Ba(Da.h * 100, Ca);
ma.apoioEta.VS = (ma.nosForca.caibro.downEq / (Math.min(Fa.b, Ea.b) * Ea.b)) / 1e3 / Ba(Ea.b * 100, Ca);
var Ha = (ma.nosForca.caibroNc || 0) / 50, Ia = _("curta"), Ja = 5, Ka = 0.082 * (1 - 0.01 * Ja) * ya.rhok, La = 0.3 * 600 * Math.pow(Ja, 2.6), Ma = 1.15 * Math.sqrt(2 * La * Ka * Ja) / 1000, Na = 2, Oa = Ma * Ia.kmod / 1.4 * Na;
ma.travamento = { usado: !!sa, Nc: ma.nosForca.caibroNc || 0, Fb: Ha, Rd_lateral: Oa, parafuso: "5 mm, " + Na + " por ponto (EN 1995-1-1, 8.2.2, modo f, β = 1, fu = 600 MPa; fonte secundária)", eta: sa ? Ha / Oa : 0 };
if (sa) ma.apoioEta.VS = Math.max(ma.apoioEta.VS, ma.travamento.eta);
var Pa = (ma.nosForca.caibro.HordEq || 0) + Ha, Qa = Ea.h / 2, Ra = Pa * Qa / X.sCaibro, Sa = 0, Ta = ma.nosForca.caibro.HpilEq || 0; W.membros.forEach(function (kb) { if (kb.g === "VP") Sa = Math.max(Sa, qa[kb.id]); });
var Ua = Ra * Sa / 2 + Ta * Qa, Va = T.barra2022({ N: 0, My: 0, Mz: 0, Vy: ma.vpV || 0, Vz: 0, T: Ua, b: Ea.b, h: Ea.h, L0y: Sa, L0z: Sa, L1: 0.01, classe: $, perfil: Ia });
ma.vpTorcao = { Hpil: Ta, T_ordinarios: Ra * Sa / 2, T_pilar: Ta * Qa, H: Pa, e: Qa, s: X.sCaibro, L: Sa, t: Ra, T: Ua, V: ma.vpV || 0, eta: Va.eta }; na("VP", Va.eta, "VP: torque T = H·e·L/(2·s) + cortante", "torque", {});
ma.apoio90 = { VP: { sigma_MPa: Ga / (Math.min(Ea.b, Da.b) * Da.h) / 1e3, fc90d_MPa: Ba(Da.h * 100, Ca), eta: ma.apoioEta.VP }, VS: { sigma_MPa: ma.nosForca.caibro.downEq / (Math.min(Fa.b, Ea.b) * Ea.b) / 1e3, fc90d_MPa: Ba(Ea.b * 100, Ca), eta: ma.apoioEta.VS } };
(function () {
var kb = Y.vao, lb = O.VS, mb = _("longa"), nb = V.pesoMLC * lb.b * lb.h, ob = (Y.ripa ? V.pesoMLC * Y.ripa.b * Y.ripa.h / Y.ripa.s : 0) + (X.plantas || 0), pb = C(Y.zC, Math.floor(Y.zC.length / 2));
var qb = nb + (X.cobPeso + ob * Y.sc * 0 + ob / Y.sc * 0 + ob) * pb, rb = 1.4 * qb * kb * kb / 8 + 1.5 * n * kb / 4, sb = 1.4 * qb * kb / 2 + 1.5 * n / 2;
var tb = T.barra2022({ N: 0, My: rb, Mz: 0, Vy: sb, Vz: 0, T: 0, b: lb.b, h: lb.h, L0y: kb, L0z: kb, L1: sa || kb, classe: $, perfil: mb });
ma.concentrada = { L: kb, wG: qb, Md: rb, Vd: sb, eta: tb.eta, comb: "1,4·G + 1,5·1 kN no meio do vão (kmod longa; elemento isolado, isolada das demais variáveis — 6.4)", governa: tb.governa }; na("VS", tb.eta, "caibro: 1 kN concentrado (6.4)", "concentrada", {});
})();
var Wa = 0; Z.barras.forEach(function (kb) { Wa += V.pesoMLC * kb.b * kb.h * kb.L; }); fa.G1 = [0, -Wa, 0]; ma.G1_kN = Wa;
ma.QCOB = ba; ma.cargasTotais = fa; ma.vento = { v0: ca.v0, q: ca.q, vk: ca.vk, pVed: (ca.zonas && ca.zonas.locais && ca.zonas.locais.vedacao && ca.zonas.locais.vedacao.p) || 2.0 * ca.q }; ma.casosVento = ca.casos.map(function (kb) { return kb.id; });
ma.secoes = i(O); ma.modelo = Z; ma.tipologia = "T5"; ma.avisosAnalise = ja.avisos;
Object.defineProperty(ma, "_casos", { value: da, enumerable: false }); Object.defineProperty(ma, "_analise", { value: ja, enumerable: false }); Object.defineProperty(ma, "_elu", { value: ha, enumerable: false });
var Xa = _("permanente").phi, Ya = R.PSI.W.psi1;
var Za = [{ id: "g", fatores: { G1: 1, G2: 1 } }, { id: "q", fatores: { Q: 1 } }].concat(da.filter(function (kb) { return kb.tipo === "W"; }).map(function (kb) { var lb = {}; lb[kb.id] = 1; return { id: "w" + kb.id, fatores: lb }; }));
var _a = Q.analisar({ nos: Z.nos, barras: Z.barras, apoios: Z.apoios, casos: ia.casos }, { combinacoes: Za, estacoes: 3, comPCG: true }); w(_a.avisos);
var $a = function (kb, lb) { return _a.combinacoes[kb].desloc[lb] || [0, 0, 0]; }, ab = R.PSI["Q-cobertura"].psi2;
function bb(kb, lb) { var mb = $a("g", kb), nb = $a("q", kb), ob = lb ? $a("w" + lb, kb) : [0, 0, 0]; return [0, 1, 2].map(function (pb) { return mb[pb] * (1 + Xa) + nb[pb] * (1 + ab * Xa) + (lb ? Ya * ob[pb] : 0); }); }
var cb = {}, db = {}, eb = 0;
function fb(kb, lb, mb, nb, ob) { var pb = mb / nb; if (!cb[kb] || pb > cb[kb].eta) cb[kb] = e({ mm: Math.round(mb * 1e5) / 100, limite_mm: Math.round(nb * 1e5) / 100, eta: pb, grupo: lb }, ob || {}); db[lb] = Math.max(db[lb] || 0, pb); }
var gb = function (kb) { var lb = kb.map(function (nb) { return Math.round(nb * 1e4); }).join(","); var mb = null; Z.nos.forEach(function (nb) { if (Math.round((nb.x + X.origem.x) * 1e4) === Math.round(kb[0] * 1e4) && Math.round((nb.z + X.origem.y) * 1e4) === Math.round(kb[1] * 1e4) && Math.round(nb.y * 1e4) === Math.round(kb[2] * 1e4)) mb = nb.id; }); return mb; };
function hb(kb, lb, mb, nb) { var ob = bb(kb), pb = bb(lb), qb = bb(mb), rb = nb; return Math.abs(ob[1] - (pb[1] + (qb[1] - pb[1]) * rb)); }
var ib = da.filter(function (kb) { return kb.tipo === "W"; }).map(function (kb) { return kb.id; });
function jb(kb, lb, mb, nb) { var ob = hb(kb, lb, mb, nb); ib.forEach(function (pb) { var qb = bb(kb, pb), rb = bb(lb, pb), sb = bb(mb, pb); ob = Math.max(ob, Math.abs(qb[1] - (rb[1] + (sb[1] - rb[1]) * nb))); }); return ob; }
W.membros.forEach(function (kb) {
if (kb.g === "VS") {
var lb = kb.p0[0], mb = kb.p1[0], nb = [0, Y.vao]; if (kb.parede === "p0") nb = [lb, Y.vao]; if (kb.parede === "p1") nb = [0, mb];
var ob = gb([nb[0], kb.z, Y.yX(nb[0])]), pb = gb([nb[1], kb.z, Y.yX(nb[1])]), qb = gb([(nb[0] + nb[1]) / 2, kb.z, Y.yX((nb[0] + nb[1]) / 2)]);
if (ob && pb && qb) fb("vao" + kb.id, "VS", jb(qb, ob, pb, 0.5), Y.vao / V.limVao);
[[lb, nb[0], nb[1]], [mb, nb[1], nb[0]]].forEach(function (xb) { var yb = xb[0], zb = xb[1], Ab = xb[2], Bb = Math.abs(yb - zb); if (Bb < 0.05) return; var Cb = gb([yb, kb.z, Y.yX(yb)]), Db = gb([zb, kb.z, Y.yX(zb)]), Eb = gb([Ab, kb.z, Y.yX(Ab)]); if (!Cb || !Db || !Eb) return; var Fb = (yb - zb) / (Ab - zb); fb("balanco" + kb.id + (yb === lb ? "a" : "b"), "VS", jb(Cb, Db, Eb, Fb), Bb / V.limBalanco); });
}
if (kb.g === "VP") {
var rb = Y.zP; for (var sb = 0; sb + 1 < rb.length; sb++) { var tb = (rb[sb] + rb[sb + 1]) / 2, ub = null; Z.nos.forEach(function (xb) { if (Math.abs(xb.x + X.origem.x - kb.linha) < 1e-3 && Math.abs(xb.y - kb.p0[2]) < 1e-3 && (!ub || Math.abs(xb.z + X.origem.y - tb) < Math.abs(ub.z + X.origem.y - tb))) ub = xb; });
var vb = gb([kb.linha, rb[sb], kb.p0[2]]), wb = gb([kb.linha, rb[sb + 1], kb.p0[2]]); if (ub && vb && wb) fb("vao" + kb.id + "_" + sb, "VP", jb(ub.id, vb, wb, (ub.z + X.origem.y - rb[sb]) / (rb[sb + 1] - rb[sb])), (rb[sb + 1] - rb[sb]) / V.limVao); }
[[kb.p0[1], rb[0], rb[1]], [kb.p1[1], rb[rb.length - 1], rb[rb.length - 2]]].forEach(function (xb) { var yb = Math.abs(xb[0] - xb[1]); if (yb < 0.05 || rb.length < 2) return; var zb = gb([kb.linha, xb[0], kb.p0[2]]), Ab = gb([kb.linha, xb[1], kb.p0[2]]), Bb = gb([kb.linha, xb[2], kb.p0[2]]); if (zb && Ab && Bb) fb("balancoVP" + kb.id + xb[0].toFixed(1), "VP", jb(zb, Ab, Bb, (xb[0] - xb[1]) / (xb[2] - xb[1])), yb / V.limBalanco); });
}
});
Z.barras.forEach(function (kb) { if (kb.grupo !== "P") return; var lb = kb.j, mb = ua[kb.mem.id]; da.filter(function (nb) { return nb.tipo === "W"; }).forEach(function (nb) { var ob = $a("w" + nb.id, lb); eb = Math.max(eb, Ya * f(ob[0], ob[2]) / (mb / 300)); }); });
db.P = Math.max(db.P || 0, eb); cb.topoPilarVentoFreq_H300 = { eta: eb, grupo: "P" };
ma.flechasMm = cb; ma.flechas = db; ma.phi = Xa;
ma.avisos.push("T5: o caibro APOIA centrado sobre a viga principal: a rigidez de torção da VP é reduzida a 0,1 % no pórtico (a rotação do caibro não vira torque na VP).");
ma.avisos.push("T5: não modelados (declarado): vento oblíquo, torção por excentricidade do vento (6.6), fixação da cobertura nas ripas/caibros (do fabricante da placa), calha e drenagem; eixos da VP e do caibro no mesmo nível (a excentricidade h/2 entre eles é desprezada no pórtico — o caibro apoia sobre a VP e a ligação é verificada à parte).");
if (!V.empocamentoVerificado && X.comCob && X.incl < 0.05) ma.avisos.push("T5: inclinação abaixo de 5 %: verificar o empoçamento progressivo (NBR 6120:2019, Anexo D).");
return ma;
}
function H(N, O, P) {
var Q = k(), R = Q.AN, S = Q.MD, T = Q.MM, U = N.params, V = c.geometria(U), W = V.info; if (!W.ripa) return null;
var X = u(N), Y = W.zC, Z = O.RP || { b: W.ripa.b, h: W.ripa.h }, _ = s(T.classe2022(N.classe)), $ = Q.CA, aa = 1 / W.sc;
var ba = P ? P.QCOB : $.sobrecargaCobertura(Math.max(1, U.incl * 100), {});
var ca = N.pesoMLC * Z.b * Z.h, da = (ba && ba.q || 0.25) * W.ripa.s * aa, ea = (U.cobPeso + (U.plantas || 0) * aa) * W.ripa.s;
var fa = P && P.vento ? P.vento.q : 0.5, ga = m * fa * p(W.ripa.L, Z.h) * Z.h * (1 + (W.ripa.n - 1) * r(W.ripa.s / Z.h)) / W.ripa.n;
var ha = Y.map(function (Ta, Ua) { return { id: "r" + Ua, x: Ta, y: 0, z: 0 }; }), ia = [], ja = [], ka;
for (ka = 0; ka + 1 < Y.length; ka++) ia.push({ id: "b" + ka, i: "r" + ka, j: "r" + (ka + 1), E: _.E, G: _.G, vy: [0, 1, 0], nElem: 2, pesoEsp: N.pesoMLC, secao: t(Z.b, Z.h), b: Z.b, h: Z.h, L: Y[ka + 1] - Y[ka] });
Y.forEach(function (Ta, Ua) { ja.push({ no: "r" + Ua, ux: Ua === 0, uy: true, uz: true, rx: Ua === 0 }); });
var la = function (Ta) { return ia.map(function (Ua) { return { tipo: "barra", barra: Ua.id, q: [0, Ta, 0] }; }); };
var ma = [{ id: "G", cargas: [{ tipo: "pesoProprio" }].concat(la(-ea)) }, { id: "Q", cargas: la(-da) }, { id: "C", cargas: [{ tipo: "no", no: "r" + Math.floor(Y.length / 2), F: [0, -n, 0, 0, 0, 0] }] }];
var na = R.analisar({ nos: ha, barras: ia, apoios: ja, casos: ma }, { combinacoes: [{ id: "u1", fatores: { G: 1.4, Q: 1.5 } }, { id: "u2", fatores: { G: 1.4, C: 1.5 } }, { id: "g", fatores: { G: 1 } }, { id: "gq", fatores: { G: 1, Q: 1 } }], estacoes: 5, comPCG: false });
if (!na.ok) throw new Error("análise do ripado: " + (na.motivo || ""));
var oa = X("longa"), pa = 0, qa = "", ra = 0, sa = 0;
["u1", "u2"].forEach(function (Ta) { ia.forEach(function (Ua) { na.combinacoes[Ta].barras[Ua.id].estacoes.forEach(function (Va) { var Wa = S.barra2022(S.deAnalise(Va, { b: Z.b, h: Z.h, L0y: Ua.L, L0z: Ua.L, L1: Ua.L, classe: N.classe, perfil: oa })); ra = Math.max(ra, Math.abs(Va.Mz)); sa = Math.max(sa, f(Va.Vy, Va.Vz)); if (Wa.eta > pa) { pa = Wa.eta; qa = Wa.governa; } }); }); });
var ta = 0; ia.forEach(function (Ta) { ta = Math.max(ta, Ta.L); });
var ua = 1.4 * (ca + ea) + 1.5 * da, va = ua * ta * ta / 8, wa = S.barra2022({ N: 0, My: va, Mz: 0, Vy: ua * ta / 2, Vz: 0, T: 0, b: Z.b, h: Z.h, L0y: ta, L0z: ta, L1: ta, classe: N.classe, perfil: oa });
var xa = 0, ya = Math.floor(Y.length / 2), za = na.combinacoes.g.desloc["r" + ya][1], Aa = na.combinacoes.gq.desloc["r" + ya][1], Ba = X("permanente").phi;
var Ca = 0; ia.forEach(function (Ta) { var Ua = null; var Va = (ca + ea + da * 0.6) , Wa = 5 * Va * Math.pow(Ta.L, 4) / (384 * _.E * Z.b * Math.pow(Z.h, 3) / 12) * (1 + Ba); Ca = Math.max(Ca, Wa / (Ta.L / N.limVao)); });
var Da = T.classe2022(N.classe), Ea = X("curta"), Fa = (P && P.vento && P.vento.pVed) || 2.0 * fa, Ga = 0.005, Ha = 0.035, Ia = 2;
var Ja = 0.52 * Math.pow(Ga * 1000, -0.5) * Math.pow(Ha * 1000, -0.1) * Math.pow(Da.rhok, 0.8), Ka = Ja * Ga * 1000 * Ha * 1000 / 1000, La = Ka * Ea.kmod / 1.4;
function Ma(Ta, Ua) {
var Va = Fa * Ta, Wa = 1.4 * Va - 0.9 * (ca + (Ua ? ea : 0)), Xa = Math.max(0, Wa) * ta * ta / 8, Ya = 1.4 * ga, Za = Ya * ta * ta / 8;
var _a = S.barra2022({ N: 0, My: Xa, Mz: Za, Vy: Math.max(0, Wa) * ta / 2, Vz: Ya * ta / 2, T: 0, b: Z.b, h: Z.h, L0y: ta, L0z: ta, L1: ta, classe: N.classe, perfil: Ea }), $a = 1.1 * Math.max(0, Wa) * ta / Ia;
return { wup: Va, wnet: Wa, Mup: Xa, Mh: Za, eta: _a.eta, governa: _a.governa, F_parafuso: $a, eta_parafuso: $a / La };
}
var Na = Ma(Z.b, false), Oa = W.ripa ? Ma(W.ripa.s, true) : Na, Pa = U.comCob && U.coberturaPresaEm === "ripas", Qa = Pa ? Oa : Na;
var Ra = Math.max(Qa.eta, Qa.eta_parafuso);
var Sa = Math.max(pa, wa.eta, Ra);
return { eta: Sa, etaLevanta: Ra, levanta: { usado: Pa ? "ripas" : "caibros", comCoberturaNosCaibros: Na, comCoberturaNasRipas: Oa, parafuso: { d_mm: 5, lef_mm: 35, n: Ia, Rk: Ka, Rd: La, fonte: "EN 1995-1-1, 8.7.2 (eq. 8.38): fax,k = 0,52·d^−0,5·lef^−0,1·ρk^0,8; fonte secundária" }, pVed: Fa }, etaPortico: pa, etaBiapoiada: wa.eta, Mbi: va, Mmax: ra, L: ta, vaos: ia.length, wU: ua, flechaEta: Ca, governa: qa, concentrada: n, ventoHoriz: { Cx: m, q: fa, F_kNm: ga }, passos: ["Ripa " + Math.round(Z.b * 100) + "×" + Math.round(Z.h * 100) + " cm contínua sobre " + Y.length + " caibros (vão máx. " + h(ta) + " m), s = " + h(W.ripa.s * 100, 0) + " cm; ELU 1,4·G + 1,5·(Q em planta × s) e 1,4·G + 1,5·1 kN; M da viga bi-apoiada w·L²/8 = " + h(va, 3) + " kN·m ≤ M de projeto."] };
}
function I(N, O) {
var P = {}; Object.keys(N.grupos).forEach(function (Q) { P[Q] = Math.max(N.grupos[Q].eta, (N.flechas && N.flechas[Q]) || 0); });
Object.keys(N.flechas || {}).forEach(function (Q) { if (P[Q] == null) P[Q] = N.flechas[Q]; });
Object.keys(N.apoioEta || {}).forEach(function (Q) { P[Q] = Math.max(P[Q] || 0, N.apoioEta[Q]); });
if (N.ripado) P.RP = N.ripado.eta;
return P;
}
function J(N, O, P, Q) {
var R = N.limites[P] || { hMax: 0.5, bMax: 0.25 }, S = O[P], T = N.passo.altura, U = N.passo.largura; if (!S) return false;
if (P === "P") { if (S.b + U <= R.bMax + 1e-9) { S.b = g(S.b + U); S.h = S.b; return true; } return false; }
if ((P === "VP" || P === "VS") && Q && Q.apoioEta && Q.apoioEta[P] > 1 + 1e-9 && (!Q.grupos[P] || Q.grupos[P].eta <= 1 + 1e-9) && S.b + U <= R.bMax + 1e-9) { S.b = g(S.b + U); return true; }
if (P === "VP" && Q && Q.apoioEta && Q.apoioEta.VP > 1 + 1e-9 && O.P && O.P.b + U <= (N.limites.P || R).bMax + 1e-9) { O.P.b = g(O.P.b + U); O.P.h = O.P.b; return true; }
if (P === "MF") { var V = Q && Q.esbeltez && Q.esbeltez.MF; if (V && V.eixo === "b" && S.b + U <= R.bMax + 1e-9) { S.b = g(S.b + U); return true; } if (S.h + T <= R.hMax + 1e-9) { S.h = g(S.h + T); return true; } if (S.b + U <= R.bMax + 1e-9) { S.b = g(S.b + U); return true; } return false; }
if (P === "RP") { if (S.h + 0.01 <= R.hMax + 1e-9) { S.h = g(S.h + 0.01); return true; } if (S.b + 0.01 <= R.bMax + 1e-9) { S.b = g(S.b + 0.01); return true; } return false; }
if (S.h + T <= R.hMax + 1e-9) { S.h = g(S.h + T); return true; }
if (S.b + U <= R.bMax + 1e-9) { S.b = g(S.b + U); return true; }
return false;
}
function K(N, O, P, Q, R) {
var S = N._pad5, T = (R && R.etaAlvo) || S.etaAlvo || 0.95, U = { VS: { b: 0.06, h: 0.10 }, VP: { b: 0.06, h: 0.14 }, P: { b: 0.12, h: 0.12 } }, V = [], W = true, X = 0;
while (W && X++ < 12) {
W = false;
["VS", "VP", "P"].forEach(function (Z) {
(Z === "P" ? ["b"] : ["h", "b"]).forEach(function (_) {
var $ = i(O), aa = _ === "h" ? S.passo.altura : S.passo.largura; if ($[Z][_] - aa < U[Z][_] - 1e-9) return; $[Z][_] = g($[Z][_] - aa); if (Z === "P") $.P.h = $.P.b;
var ba, ca, da, ea = true; try { ba = G(N, $); ca = H(N._pad5, ba.secoes, ba); if (ca) ba.ripado = ca; da = I(ba, $); } catch (fa) { return; }
Object.keys(da).forEach(function (fa) { if ($[fa] && da[fa] > (fa === Z ? T : 1) + 1e-9) ea = false; }); if (!ea) return;
V.push({ grupo: Z, dimensao: _, de: O[Z][_], para: $[Z][_], eta: da[Z] }); O = $; P = ba; Q = da; W = true;
});
});
}
N._pad5 = N._pad5; P = G(N, O); var Y = H(N._pad5, P.secoes, P); if (Y) P.ripado = Y; Q = I(P, O);
return { sec: O, r: P, pior: Q, passos: V };
}
function L(N, O, P) {
P = P || {}; var Q = i(O), R = [], S, T, U, V, W, X;
for (S = 0; S < (P.maxIter || 30); S++) {
try { T = G(N, Q); } catch ($) {
if (!/instável|mecanismo/.test(String($.message)) || S >= 10) throw $;
var Y = false; Object.keys(Q).forEach(function (aa) { if (J(N._pad5 || y(N), Q, aa)) Y = true; }); if (!Y) throw $; R.push({ it: S, sec: i(Q), instavel: String($.message).slice(0, 120) }); continue;
}
X = N._pad5; var Z = H(X, T.secoes, T); if (Z) { T.ripado = Z; }
U = I(T, Q); R.push({ it: S, sec: i(Q), pior: U }); if (P.aoIterar) P.aoIterar(S, Q, U);
V = Object.keys(U).filter(function ($) { return U[$] > 1 + 1e-9 && Q[$]; });
if (!V.length) { if (!P.semEnxugar) { var _ = K(N, Q, T, U, P); Q = _.sec; T = _.r; U = _.pior; R.push({ it: S + 1, sec: i(Q), pior: U, enxugou: _.passos }); } return { secoes: Q, resultado: T, historico: R, semSolucao: false, pior: U, enxugou: _ ? _.passos : [] }; }
W = false; V.sort(function ($, aa) { return U[aa] - U[$]; }).forEach(function ($) { if (J(X, Q, $, T)) W = true; });
if (!W) return { secoes: Q, resultado: T, historico: R, semSolucao: true, pior: U };
}
return { secoes: Q, resultado: T, historico: R, semSolucao: true, pior: U, motivo: "limite de iterações" };
}
var M = { enxugar: K, eta14: r, kBarra: p, LIMITES: l, CX_BARRA: m, CONC: n, padrao: y, vento: A, montar: B, casos: E, rodar: G, ripado: H, pior: I, crescer: J, dimensionar: L, perfilFn: u, durClasse: v, modulos: s, ret: t };
if (typeof module !== "undefined" && module.exports) module.exports = M;
else a.MadT5Calc = M;
})(typeof window !== "undefined" ? window : this);
