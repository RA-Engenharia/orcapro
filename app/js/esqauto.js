/*RA:520f9d4ba87223adb8524cb099100580:a57553262d9d80781aaa6113624225e4*/
(function (a) {
"use strict";
function b(N, O) { if (a[N]) return a[N]; if (typeof require === "function") { try { return require(O); } catch (P) {} } return null; }
function c() { return b("EsqRegras", "./esqregras.js"); }
function d() { return b("ArqModelo", "./arqmodelo.js"); }
function e() { return b("BimEdit", "./bimedit.js"); }
function f() { return b("BimVaoArr", "./bimvaoarr.js"); }
function g() { return b("EsqCodigo", "./esqcodigo.js"); }
function h() { return b("EsqAbertura", "./esqabertura.js"); }
function i() { return b("ArqIndices", "./arqindices.js"); }
function j(N) { return Array.isArray(N) ? N : []; }
function k(N, O) { var P = Number(N); return N != null && N !== "" && isFinite(P) ? P : O; }
function l(N) { return N == null ? "" : String(N); }
function m(N) { return Math.round(N * 1000) / 1000; }
function n(N) { return Math.round(N * 10000) / 10000; }
function o(N) { return (Math.round(N * 100) / 100).toFixed(2).replace(".", ","); }
var p = 1e-6;
function q(N) { return [Math.cos(N), -Math.sin(N)]; }
function r(N) { return [Math.sin(N), Math.cos(N)]; }
function s(N, O) { return N[0] * O[0] + N[1] * O[1]; }
function t(N, O) { return [N[0] - O[0], N[1] - O[1]]; }
function u(N, O, P) { return [N[0] + O[0] * P, N[1] + O[1] * P]; }
function v(N, O) {
var P = false;
for (var Q = 0, R = O.length - 1; Q < O.length; R = Q++) {
var S = O[Q], T = O[R];
if ((S[1] > N[1]) !== (T[1] > N[1]) && N[0] < (T[0] - S[0]) * (N[1] - S[1]) / (T[1] - S[1] + 1e-15) + S[0]) P = !P;
}
return P;
}
function w(N, O, P) {
var Q = Infinity;
for (var R = 0; R < P.length; R++) {
var S = P[R], T = P[(R + 1) % P.length], U = t(T, S), V = O[0] * U[1] - O[1] * U[0];
if (Math.abs(V) < 1e-12) continue;
var W = t(S, N), X = (W[0] * U[1] - W[1] * U[0]) / V, Y = (W[0] * O[1] - W[1] * O[0]) / V;
if (X > 1e-9 && Y >= -1e-9 && Y <= 1 + 1e-9 && X < Q) Q = X;
}
return Q;
}
function x(N) { var O = {}; N.forEach(function (P) { O[P.id] = P; }); return O; }
function y(N, O, P) { var Q = q(N.rotY), R = r(N.rotY); return [N.cx + Q[0] * O + R[0] * P, N.cz + Q[1] * O + R[1] * P]; }
function z(N, O, P) {
var Q = d(), R = c();
var S = Q.extrair({ estado: N, avaliarFam: O }, { pavimentosPor: P && P.pavimentosPor, pontosEle: P && P.pontosEle });
var T = S.paredes.filter(function (da) { return !da.muro && da.status !== "demolido" && !da.arco; });
function U(da) { return !!da && (!da.status || da.status === "existente" || da.status === "novo"); }
var V = S.ambientes.filter(function (da) { return da.status !== "demolido"; });
var W = S.lajes.filter(function (da) { return da.piso && da.status !== "demolido"; });
var X = {}; j(N && N.familias).forEach(function (da) { if (da && da.id != null) X[String(da.id)] = da; });
var Y = S.vaos.filter(function (da) { return da.status !== "demolido"; }).map(function (da) {
var ea = X[da.id] || {}, fa = null;
try { fa = typeof O === "function" ? O(ea.famId, ea.tipoId, ea.inst) : null; } catch (ja) { fa = null; }
var ga = (fa && fa.valores) || {}, ha = ea.inst || {}, ia = h() ? h().areaQueAbre(fa) : null;
return { id: da.id, tipo: da.tipo, famId: da.famId, tipoId: da.tipoId, parede: da.parede, t: k(ea.host && ea.host.t, 0), largura: da.largura, altura: da.altura, peitoril: da.peitoril,
topo: n(da.peitoril + da.altura), folha: k(ga.Largura, da.largura), abreFora: ha.Abre_para_fora === true || ha.Abre_para_fora === "true", maoDireita: ha.Mao_direita === true || ha.Mao_direita === "true",
correr: /correr/.test(l(da.famId)), pav: da.pav, auto: /^esq[pj]-/.test(da.id), fixo: !!ea.fixo,
abre: ia ? ia.area : 0, abreIncerto: ia ? !!ia.incerto : true, abreInfo: ia ? ia.detalhe : "família sem cálculo da área que abre (js/esqabertura.js ausente)" };
});
var Z = x(T);
var _ = { paredes: T, porParede: Z, lajesTodas: S.lajes.filter(function (da) { return da.status !== "demolido"; }), ambientes: [], vaos: Y, moveis: S.moveis.filter(function (da) { return da.status !== "demolido"; }), lajes: W,
divisa: S.terreno && S.terreno.divisa ? S.terreno.divisa.pts : null, pavimentos: S.pavimentos, avisos: S.avisos, ambientesIgnorados: S.ambientesIgnorados || [],
paredesPlanta: S.paredes.filter(U), pilaresPlanta: j(S.pilares).filter(U) };
V.forEach(function (da) {
var ea = R.classificar(da.nome);
_.ambientes.push({ id: da.id, nome: da.nome, area: da.area, pts: da.pts, pav: da.pav, base: da.base, pe: da.pe, cx: da.cx, cz: da.cz, tipo: ea, trechos: [] });
});
function $(da, ea, fa) {
for (var ga = 0; ga < _.ambientes.length; ga++) { var ha = _.ambientes[ga]; if (ha.id !== fa && ha.pav === ea && v(da, ha.pts)) return ha.id; }
return null;
}
function aa(da, ea, fa) { for (var ga = 0; ga < T.length; ga++) if (T[ga].id !== fa && T[ga].pav === ea && v(da, T[ga].pts)) return true; return false; }
function ba(da, ea) { for (var fa = 0; fa < W.length; fa++) if (W[fa].pav === ea && v(da, W[fa].pts)) return true; return false; }
_.ambientes.forEach(function (da) {
var ea = da.pts;
for (var fa = 0; fa < ea.length; fa++) {
var ga = ea[fa], ha = ea[(fa + 1) % ea.length], ia = t(ha, ga), ja = Math.sqrt(s(ia, ia)); if (ja < 0.05) continue;
var ka = [ia[0] / ja, ia[1] / ja], la = [(ga[0] + ha[0]) / 2, (ga[1] + ha[1]) / 2], ma = [-ka[1], ka[0]];
var na = v(u(la, ma, 0.05), ea) ? ma : [-ma[0], -ma[1]], oa = false;
T.forEach(function (ra) {
if (ra.pav !== da.pav) return;
if (k(ra.base, 0) > k(da.base, 0) + 2.1 || k(ra.base, 0) + k(ra.altura, 3) < k(da.base, 0) + 0.5) return;
var sa = q(ra.rotY), ta = r(ra.rotY);
if (Math.abs(ka[0] * sa[1] - ka[1] * sa[0]) > 0.02) return;
var ua = s(t(la, [ra.cx, ra.cz]), ta), va = ra.espessura / 2;
if (Math.abs(ua) > va + 0.04) return;
var wa = s(na, ta) > 0 ? 1 : -1;
var xa = s(t(ga, [ra.cx, ra.cz]), sa), ya = s(t(ha, [ra.cx, ra.cz]), sa), za = ra.comprimento / 2;
var Aa = Math.max(Math.min(xa, ya), -za), Ba = Math.min(Math.max(xa, ya), za);
if (Ba - Aa < 0.05) return;
oa = true;
var Ca = 0.05, Da = Math.max(2, Math.ceil((Ba - Aa) / Ca)), Ea = null, Fa = Aa;
for (var Ga = 0; Ga <= Da; Ga++) {
var Ha = Aa + (Ba - Aa) * Ga / Da, Ia = y(ra, Math.min(Ba - 0.01, Math.max(Aa + 0.01, Ha)), -wa * (va + 0.15));
var Ja = $(Ia, da.pav, da.id); if (Ja == null && ((W.length && ba(Ia, da.pav)) || aa(Ia, da.pav, ra.id))) Ja = "?";
var Ka = Ja == null ? "ext" : Ja;
if (Ga === 0) { Ea = Ka; continue; }
if (Ka !== Ea || Ga === Da) {
var La = Ka !== Ea ? Ha : Ba;
if (La - Fa > 0.05) da.trechos.push({ paredeId: ra.id, lado: wa, t0: n(Fa), t1: n(La), vizinho: Ea === "ext" ? null : Ea });
Fa = Ha; Ea = Ka;
}
}
});
if (!oa && ja > 0.3) { var pa = u(la, na, -0.15), qa = $(pa, da.pav, da.id); if (qa) { da.aberto = true; (da.abertos = da.abertos || []).push(qa); } }
}
});
var ca = {}; _.ambientes.forEach(function (da) { ca[da.id] = da; });
_.ambientes.forEach(function (da) { da.trechos.forEach(function (ea) { var fa = ea.vizinho != null ? ca[ea.vizinho] : null; if (fa && fa.tipo.def.descoberto) ea.poco = true; }); });
return _;
}
function A(N) { return N.vizinho == null || N.poco === true; }
function B(N, O) { return N.vaos.filter(function (P) { return P.parede === O.paredeId && P.t >= O.t0 - 0.02 && P.t <= O.t1 + 0.02; }); }
function C(N, O, P, Q, R, S) {
var T = f(), U = T ? T.referencias(O, P, Q.paredeId) : null, V = U ? U.livres.map(function (Y) { return [Y.a, Y.b]; }) : [[Q.t0, Q.t1]];
var W = [];
V.forEach(function (Y) { var Z = Math.max(Y[0], Q.t0), _ = Math.min(Y[1], Q.t1); if (_ - Z > 0.05) W.push([Z, _]); });
var X = N.vaos.filter(function (Y) { return Y.parede === Q.paredeId; }).map(function (Y) { return [Y.t - Y.largura / 2, Y.t + Y.largura / 2]; });
j(S).forEach(function (Y) { if (Y.parede === Q.paredeId) X.push([Y.t - Y.largura / 2, Y.t + Y.largura / 2]); });
X.forEach(function (Y) {
var Z = [];
W.forEach(function (_) {
var $ = Y[0] - R, aa = Y[1] + R;
if (aa <= _[0] || $ >= _[1]) { Z.push(_); return; }
if ($ > _[0]) Z.push([_[0], $]);
if (aa < _[1]) Z.push([aa, _[1]]);
});
W = Z;
});
return W.filter(function (Y) { return Y[1] - Y[0] > 0.05; });
}
function D(N, O, P) { var Q = t(P, O), R = s(Q, Q), S = R > 0 ? Math.max(0, Math.min(1, s(t(N, O), Q) / R)) : 0, T = u(O, Q, S), U = t(N, T); return Math.sqrt(s(U, U)); }
function E(N, O, P, Q) {
function R(S, T, U) { return (T[0] - S[0]) * (U[1] - S[1]) - (T[1] - S[1]) * (U[0] - S[0]); }
return R(N, O, P) * R(N, O, Q) < 0 && R(P, Q, N) * R(P, Q, O) < 0;
}
function F(N, O, P, Q) { if (E(N, O, P, Q)) return 0; return Math.min(D(N, P, Q), D(O, P, Q), D(P, N, O), D(Q, N, O)); }
function G(N, O, P, Q, R, S) {
if (!N.divisa || N.divisa.length < 3) return { frente: Infinity, lado: Infinity };
var T = c(), U = S || (T && T.CRITERIOS) || {}, V = U.anguloPerpendicular ? U.anguloPerpendicular.valor : 15;
var W = -P, X = O.espessura / 2, Y = r(O.rotY), Z = Infinity, _ = Infinity, $ = N.divisa;
Y = [Y[0] * W, Y[1] * W];
var aa = y(O, Q, W * X), ba = y(O, R, W * X), ca = Math.cos(V * Math.PI / 180);
for (var da = 0; da < $.length; da++) {
var ea = $[da], fa = $[(da + 1) % $.length], ga = t(fa, ea), ha = Math.sqrt(s(ga, ga)); if (ha < 1e-9) continue;
var ia = s(t(ea, aa), Y), ja = s(t(fa, aa), Y);
if (ia < 0 && ja < 0) continue;
var ka = ea, la = fa;
if (ia < 0) ka = u(ea, ga, ia / (ia - ja)); else if (ja < 0) la = u(ea, ga, ia / (ia - ja));
var ma = F(aa, ba, ka, la), na = Math.abs(s(ga, Y)) / ha >= ca;
if (na) _ = Math.min(_, ma); else Z = Math.min(Z, ma);
}
return { frente: Z, lado: _ };
}
function H(N, O, P, Q) {
var R = g();
if (!R || !N.divisa || N.divisa.length < 3) return null;
var S = -P, T = O.espessura / 2, U = r(O.rotY), V = [U[0] * S, U[1] * S], W = y(O, Q, S * T);
var X = R.raioDivisa(N.divisa, W, V); if (!X) return null;
var Y = null; try { var Z = i(); Y = Z && Z.classificarLados ? Z.classificarLados(N.divisa).nomes : null; } catch ($) { Y = null; }
var _ = Y && Y[X.lado] ? Y[X.lado] : "divisa " + (X.lado + 1);
return { dist: X.dist, ladoNome: _, frente: _ === "frente" };
}
function I(N, O, P) {
var Q = b("GuardaCorpo", "./guardacorpo.js"), R = j(N && N.pavimentos).length ? k(N.pavimentos[0].cota, 0) : 0, S = k(O && O.base, 0) - R;
if (!P || !Q || !Q.NORMA || !(S > Q.NORMA.desnivelObrigatorio.valor + 1e-6) || P[0] >= Q.NORMA.altura.valor - 1e-6) return { pf: P, regra: null, queda: S };
var T = Q.NORMA.altura.valor;
return { pf: [T, Math.max(P[1], m(T + 0.10))], queda: S,
regra: "peitoril ≥ " + o(T) + " m: o ambiente fica a " + o(S) + " m do chão e o parapeito da janela é guarda-corpo (" + Q.NORMA.sigla + ", " + Q.NORMA.desnivelObrigatorio.item + " e " + Q.NORMA.altura.item + "; exemplar não licenciado — conferir)" };
}
var J = {
banheiro: ["circulacao", "suite", "dormitorio", "area_servico", "escritorio", "despensa", "cozinha", "sala_jantar", "sala_estar", "generico"],
lavabo: ["circulacao", "sala_estar", "sala_jantar", "escritorio", "generico", "cozinha"],
dormitorio: ["circulacao", "sala_estar", "sala_jantar", "escritorio", "generico", "cozinha"],
suite: ["circulacao", "sala_estar", "sala_jantar", "generico"],
escritorio: ["circulacao", "sala_estar", "sala_jantar", "generico"],
despensa: ["cozinha", "circulacao", "area_servico", "dormitorio", "suite"],
cozinha: ["sala_jantar", "sala_estar", "circulacao", "area_servico", "generico"],
area_servico: ["cozinha", "circulacao", "garagem", "generico"],
area_gourmet: ["sala_estar", "sala_jantar", "cozinha", "circulacao"],
generico: ["circulacao", "sala_estar", "sala_jantar", "cozinha"],
sala_jantar: ["sala_estar", "circulacao", "cozinha"],
sala_estar: ["circulacao", "sala_jantar"]
};
function K(N) {
N = N || {};
var O = c(), P = N.estado, Q = N.avaliarFam, R = g().resolver(N.municipio), S = g().usoValido(N.uso), T = O.criterios(N.criterios, R), U = z(P, Q);
var V = [], W = [], X = [], Y = [], Z = [], _ = {};
if (R.aviso) X.push(R.aviso);
j(P && P.familias).forEach(function (Ma) { if (Ma) _[String(Ma.id)] = 1; });
j(P && P.caixas).forEach(function (Ma) { if (Ma) _[String(Ma.id)] = 1; });
var $ = N.ambientes ? N.ambientes.map(String) : null;
var aa = U.ambientes.filter(function (Ma) { return !$ || $.indexOf(String(Ma.id)) >= 0; });
if (!U.ambientes.length) return { ok: false, motivo: "Não há ambiente delimitado no modelo: lance os ambientes (Arquitetura › Ambiente) e rode de novo.", ops: [], itens: [], avisos: [], pendencias: [], criterios: T };
if (!aa.length) return { ok: false, motivo: "Selecione um ambiente (ou use \"todos\").", ops: [], itens: [], avisos: [], pendencias: [], criterios: T };
var ba = {}; U.ambientes.forEach(function (Ma) { ba[Ma.id] = Ma; });
var ca = {};
function da(Ma) {
if (ca[Ma] == null) { var Na = O.CATALOGO.filter(function (Pa) { return Pa.famId === Ma; })[0], Oa = null; try { Oa = typeof Q === "function" && Na ? Q(Ma, Na.tipoId, {}) : null; } catch (Pa) { Oa = null; } ca[Ma] = !!(Oa && Oa.abertura); }
return ca[Ma];
}
function ea(Ma) { var Na = 1, Oa = Ma; while (_[Oa]) Oa = Ma + "-" + (++Na); _[Oa] = 1; return Oa; }
function fa(Ma) { return !!N.acessivel || /\b(pne|pcd|acessivel)\b/.test(O.normalizar(Ma.nome)); }
var ga = function () { return U.vaos.filter(function (Ma) { return Ma.tipo === "porta"; }).concat(Z.filter(function (Ma) { return Ma.tipo === "porta"; })); };
function ha(Ma) {
return Ma.trechos.some(function (Na) { return ga().some(function (Oa) { return Oa.parede === Na.paredeId && Oa.t >= Na.t0 - 0.02 && Oa.t <= Na.t1 + 0.02; }); });
}
function ia(Ma) { return U.moveis.filter(function (Na) { return Na.pav === Ma && Na.y < 2.0; }); }
function ja(Ma, Na, Oa, Pa, Qa) {
var Ra = q(Ma.rotY), Sa = r(Ma.rotY), Ta = Pa ? 1 : -1, Ua = Na + Ta * Oa / 2, Va = y(Ma, Ua, Qa * Ma.espessura / 2);
var Wa = [-Ta * Ra[0], -Ta * Ra[1]], Xa = [Qa * Sa[0], Qa * Sa[1]], Ya = [];
for (var Za = 1; Za <= 5; Za++) for (var _a = 0; _a <= 9; _a++) {
var $a = Oa * 0.98 * Za / 5, ab = Math.PI / 180 * (3 + 87 * _a / 9);
Ya.push([Va[0] + $a * (Math.cos(ab) * Wa[0] + Math.sin(ab) * Xa[0]), Va[1] + $a * (Math.cos(ab) * Wa[1] + Math.sin(ab) * Xa[1])]);
}
return { H: Va, dF: Wa, dA: Xa, R: Oa, pts: Ya };
}
function ka(Ma, Na) {
var Oa = t(Ma, Na.H), Pa = s(Oa, Na.dF), Qa = s(Oa, Na.dA);
return Pa >= -1e-3 && Qa >= 0.01 && Pa * Pa + Qa * Qa <= Na.R * Na.R;
}
function la(Ma) {
var Na = U.porParede[Ma.parede]; if (!Na || Ma.correr) return null;
var Oa = Ma.abreFora ? 1 : -1;
return ja(Na, Ma.t, Ma.folha, Ma.maoDireita, Oa);
}
function ma(Ma, Na, Oa, Pa) {
var Qa = [];
if (Na && Ma.pts.some(function (Ra) { return !v(Ra, Na.pts) && na(Ra, Oa); })) Qa.push({ tipo: "fora", id: Na.id });
ia(Oa).forEach(function (Ra) {
var Sa = Ma.pts.some(function (Ta) { return v(Ta, Ra.pts); }) || Ra.pts.some(function (Ta) { return ka(Ta, Ma); });
if (Sa) Qa.push({ tipo: "movel", id: Ra.id, nome: Ra.nome });
});
ga().forEach(function (Ra) {
if (Ra.id === Pa) return;
var Sa = la(Ra); if (!Sa) return;
if (Ma.pts.some(function (Ta) { return ka(Ta, Sa); }) || Sa.pts.some(function (Ta) { return ka(Ta, Ma); })) Qa.push({ tipo: "porta", id: Ra.id });
});
return Qa;
}
function na(Ma, Na) { return M.foraDoLivre(U, Ma, Na); }
function oa(Ma, Na) {
var Oa = Ma && Ma.porta ? Ma.porta.folha : 80;
if (Na) { var Pa = Math.ceil((T.vaoLivreAcessivel.valor + T.descontoVaoLivre.valor) * 100 - 1e-6); if (Oa < Pa) Oa = Pa; }
var Qa = O.PORTAS.filter(function (Ra) { return Ra.folha >= Oa; })[0] || O.PORTAS[O.PORTAS.length - 1];
return Qa;
}
function pa(Ma, Na, Oa, Pa) {
var Qa = U.porParede[Na.paredeId]; if (!Qa) return null;
var Ra = fa(Ma) || (Oa && fa(Oa) && Pa.entrada);
var Sa = oa(Ma.tipo.def, Ra), Ta = Sa.folha / 100, Ua = Ta + 2 * O.BATENTE;
var Va = Ma.tipo.def.porta && Ma.tipo.def.porta.abre === "fora";
var Wa = (Ma.tipo.id === "banheiro" || Ma.tipo.id === "lavabo") && fa(Ma);
if (Wa) Va = true;
var Xa = Na.lado, Ya = Va ? -Xa : Xa, Za = Va ? Oa : Ma;
var _a = C(U, P, Q, Na, T.entreBatentes.valor, Z), $a = [], ab = T.boneca.valor;
_a.forEach(function (gb) {
if (gb[1] - gb[0] < Ua + 2 * T.bonecaMinima.valor - p) return;
var hb = Math.min(ab, Math.max(T.bonecaMinima.valor, (gb[1] - gb[0] - Ua) / 2));
var ib = gb[0] + hb + Ua / 2, jb = gb[1] - hb - Ua / 2;
[Ya, -Ya].forEach(function (kb, lb) {
if (lb === 1 && (Wa || Pa.entrada)) return;
$a.push({ t: ib, mao: false, lado: kb, pen: lb * 10, bon: hb }); $a.push({ t: jb, mao: true, lado: kb, pen: lb * 10 + 1, bon: hb });
$a.push({ t: ib, mao: true, lado: kb, pen: lb * 10 + 4, bon: hb }); $a.push({ t: jb, mao: false, lado: kb, pen: lb * 10 + 5, bon: hb });
for (var mb = ib + 0.1; mb < jb - 0.05; mb += 0.1) { $a.push({ t: mb, mao: false, lado: kb, pen: lb * 10 + 6 }); $a.push({ t: mb, mao: true, lado: kb, pen: lb * 10 + 6 }); }
});
});
if (!$a.length) return { ok: false, motivo: "a parede que dá para " + (Oa ? "\"" + Oa.nome + "\"" : "fora") + " não tem trecho livre de " + o(Ua + 2 * T.bonecaMinima.valor) + " m" };
var bb = null;
$a.forEach(function (gb) {
var hb = ja(Qa, gb.t, Ta, gb.mao, gb.lado), ib = gb.lado === Xa ? Ma : Oa;
var jb = ma(hb, ib, Ma.pav, null);
var kb = gb.pen + jb.length * 100;
if (!bb || kb < bb.pen) bb = { x: gb, pen: kb, col: jb };
});
var cb = bb.x, db = Pa.id;
var eb = { op: "familia", id: db, famId: "ra-porta-giro", tipoId: Sa.tipoId, host: { id: Qa.id, t: n(cb.t) }, inst: { Abre_para_fora: cb.lado === 1, Mao_direita: cb.mao } };
var fb = { id: db, tipo: "porta", famId: "ra-porta-giro", tipoId: Sa.tipoId, parede: Qa.id, t: n(cb.t), largura: n(Ua), altura: 2.15, peitoril: 0, folha: Ta, abreFora: cb.lado === 1, maoDireita: cb.mao, correr: false, pav: Ma.pav, auto: true };
return { ok: true, op: eb, vao: fb, colisoes: bb.col, acessivel: Ra, banhoAcc: Wa, folha: Ta, boneca: cb.bon, abreEm: cb.lado === Xa ? Ma.nome : (Oa ? Oa.nome : "fora") };
}
function qa(Ma, Na, Oa, Pa) {
var Qa = O.sinapiDe(Na, Oa);
return Qa.codigo ? { op: "orcar", id: Ma, servicos: [{ codigo: Qa.codigo, medida: "quantidade", fator: 1, rotulo: "Esquadria auto — SINAPI " + Qa.codigo + (Qa.curta ? " " + Qa.curta : "") + (Pa ? " · " + Pa : "") }] } : null;
}
function ra(Ma, Na, Oa, Pa) {
Ma.op.id = Ma.vao.id = ea(Ma.op.id);
V.push(Ma.op); Z.push(Ma.vao);
var Qa = qa(Ma.op.id, "ra-porta-giro", Ma.op.tipoId); if (Qa) V.push(Qa);
var Ra = { id: Ma.op.id, tipo: "porta", ambiente: Na.id, ambienteNome: Na.nome, vizinho: Oa ? Oa.id : null, rotulo: Pa, folha: Ma.folha, tipoId: Ma.op.tipoId,
abreFora: Ma.op.inst.Abre_para_fora, abreEm: Ma.abreEm, maoDireita: Ma.op.inst.Mao_direita, parede: Ma.op.host.id, sinapi: O.sinapiDe("ra-porta-giro", Ma.op.tipoId),
regras: ["largura " + o(Ma.folha) + " m (" + O.rotuloNivel("C") + (Ma.acessivel ? "; vão livre ≥ " + o(T.vaoLivreAcessivel.valor) + " m — NBR 9050:2020 6.11.2.4" : "") + ")",
(Ma.boneca != null ? "boneca " + o(Ma.boneca) + " m do canto" : "porta no meio do trecho") + ", dobradiça na boneca, abre para " + Ma.abreEm + " (" + O.rotuloNivel("C") + ")"].concat(Ma.banhoAcc ? ["banheiro acessível abre para fora (NBR 9050:2020 7.5)"] : []) };
W.push(Ra);
if (Ma.colisoes.length) Y.push({ ambiente: Na.id, texto: "Porta " + Ma.op.id + " (" + Na.nome + "): não achei posição sem conflito — " + Ma.colisoes.map(function (Sa) { return Sa.tipo === "fora" ? "a folha sai do ambiente" : (Sa.tipo === "porta" ? "bate na porta " + Sa.id : "bate em " + (Sa.nome || Sa.id)); }).join(", ") + ". Confira no auditor." });
}
var sa = aa.slice().sort(function (Ma, Na) { return O.privacidade(Ma.tipo.id) - O.privacidade(Na.tipo.id); });
sa.forEach(function (Ma) {
if (Ma.tipo.def.semPortaPropria || Ma.tipo.def.porta === null || Ma.tipo.def.externo) return;
if (ha(Ma) || Ma.aberto) return;
var Na = J[Ma.tipo.id] || J.generico, Oa = [];
Ma.trechos.forEach(function (Wa) {
if (Wa.vizinho == null || Wa.vizinho === "?") return;
var Xa = ba[Wa.vizinho]; if (!Xa || Xa.tipo.def.descoberto) return;
var Ya = Na.indexOf(Xa.tipo.id);
if (Ya < 0 && O.privacidade(Xa.tipo.id) < O.privacidade(Ma.tipo.id)) return;
if (Ya < 0) Ya = 50;
Oa.push({ tr: Wa, b: Xa, k: Ya + (Wa.t1 - Wa.t0 < 1 ? 5 : 0) });
});
Oa.sort(function (Wa, Xa) { return Wa.k - Xa.k || (Xa.tr.t1 - Xa.tr.t0) - (Wa.tr.t1 - Wa.tr.t0); });
var Pa = false, Qa = [], Ra = null;
for (var Sa = 0; Sa < Oa.length && !Pa; Sa++) {
var Ta = Oa[Sa], Ua = [String(Ma.id), String(Ta.b.id)].sort();
var Va = pa(Ma, Ta.tr, Ta.b, { id: "esqp-" + Ua[0] + "-" + Ua[1] });
if (Va && Va.ok && !Va.colisoes.length) { ra(Va, Ma, Ta.b, "Porta " + Ma.nome + " ↔ " + Ta.b.nome); Pa = true; }
else if (Va && Va.ok) { if (!Ra) Ra = { res: Va, b: Ta.b }; }
else if (Va) Qa.push(Va.motivo);
}
if (!Pa && Ra) { ra(Ra.res, Ma, Ra.b, "Porta " + Ma.nome + " ↔ " + Ra.b.nome); Pa = true; }
if (!Pa && Ma.tipo.def.entrada) return;
if (!Pa) Y.push({ ambiente: Ma.id, texto: "\"" + Ma.nome + "\" ficou sem porta: " + (Oa.length ? Qa.join("; ") : "nenhuma parede dá para outro ambiente") + "." });
});
var ta = U.ambientes.some(function (Ma) { return Ma.trechos.some(function (Na) { return Na.vizinho == null && ga().some(function (Oa) { return Oa.parede === Na.paredeId && Oa.t >= Na.t0 - 0.02 && Oa.t <= Na.t1 + 0.02; }); }); });
if (!ta) {
var ua = ["circulacao", "sala_estar", "sala_jantar", "cozinha", "area_servico"], va = null;
aa.filter(function (Ma) { return ua.indexOf(Ma.tipo.id) >= 0 && Ma.trechos.some(function (Na) { return Na.vizinho == null; }); })
.sort(function (Ma, Na) { var Oa = ua.indexOf(Ma.tipo.id), Pa = ua.indexOf(Na.tipo.id); if (Ma.tipo.id === "circulacao" && !/entrada|hall/.test(O.normalizar(Ma.nome))) Oa = 9; if (Na.tipo.id === "circulacao" && !/entrada|hall/.test(O.normalizar(Na.nome))) Pa = 9; return Oa - Pa; })
.some(function (Ma) {
var Na = Ma.trechos.filter(function (Sa) { return Sa.vizinho == null; }).sort(function (Sa, Ta) { return (Ta.t1 - Ta.t0) - (Sa.t1 - Sa.t0); });
for (var Oa = 0; Oa < Na.length; Oa++) {
var Pa = { porta: { folha: 90, abre: "dentro" } }, Qa = { id: Ma.id, nome: Ma.nome, pav: Ma.pav, pts: Ma.pts, tipo: { id: "entrada", def: Pa } };
var Ra = pa(Qa, Na[Oa], null, { id: "esqp-" + Ma.id + "-entrada", entrada: true });
if (Ra && Ra.ok && !Ra.colisoes.length) { Ra.vao.entrada = true; ra(Ra, Ma, null, "Entrada (" + Ma.nome + ")"); W[W.length - 1].regras.unshift("entrada social: folha 0,90 (" + O.rotuloNivel("C") + ")"); va = Ma; return true; }
}
return false;
});
if (!va && aa.length === U.ambientes.length) Y.push({ ambiente: null, texto: "Não achei parede externa livre para a porta de entrada: lance-a à mão." });
}
var wa = {};
function xa(Ma, Na) { var Oa = r(Ma.rotY), Pa = Math.round(Math.atan2(-Na * Oa[1], -Na * Oa[0]) * 180 / Math.PI / 5) * 5; return String((Pa + 360) % 360); }
U.ambientes.forEach(function (Ma) {
Ma.trechos.forEach(function (Na) {
if (!A(Na)) return;
var Oa = U.porParede[Na.paredeId]; if (!Oa) return;
B(U, Na).forEach(function (Pa) { if (Pa.tipo === "janela") { var Qa = xa(Oa, Na.lado); (wa[Qa] = wa[Qa] || []).push(Pa.topo); } });
});
});
function ya(Ma) { var Na = wa[Ma]; if (!Na || !Na.length) return T.verga.valor; var Oa = {}; Na.forEach(function (Pa) { var Qa = m(Pa); Oa[Qa] = (Oa[Qa] || 0) + 1; }); return +Object.keys(Oa).sort(function (Pa, Qa) { return Oa[Qa] - Oa[Pa]; })[0]; }
function za(Ma) { return Ma.tipo === "janela" || (Ma.tipo === "porta" && Ma.correr); }
function Aa(Ma) { return Z.filter(function (Na) { return Na.parede === Ma.paredeId && Na.t >= Ma.t0 - 0.02 && Na.t <= Ma.t1 + 0.02; }); }
function Ba(Ma) {
var Na = 0, Oa = 0, Pa = [], Qa = [];
Ma.trechos.forEach(function (Ra) {
if (!A(Ra)) return;
B(U, Ra).concat(Aa(Ra)).forEach(function (Sa) {
if (za(Sa)) { var Ta = Sa.largura * Sa.altura; Na += Ta * O.fatorIluminacao(Sa.famId, T); Oa += k(Sa.abre, 0); Pa.push(Sa.id); if (Sa.abreIncerto) Qa.push(Sa.id); }
});
});
return { area: Na, vent: Oa, ids: Pa, incertos: Qa };
}
var Ca = {};
function Da(Ma) { if (!Ca[Ma]) { Ca[Ma] = 1; X.push(Ma); } }
var Ea = {};
function Fa(Ma) {
var Na = Ma.famId + "|" + Ma.tipoId;
if (!Ea[Na]) {
var Oa = null; try { Oa = typeof Q === "function" ? Q(Ma.famId, Ma.tipoId, {}) : null; } catch (Pa) { Oa = null; }
Ea[Na] = h() && Oa ? h().areaQueAbre(Oa) : { area: 0, incerto: true, detalhe: "família não avaliada" };
if (!Oa) Da("Não consegui avaliar a família " + Ma.famId + " (" + Ma.tipoId + "): a ventilação dela não foi contada.");
}
return Ea[Na];
}
var Ga = R.divisa && R.divisa.referencia === "eixo" ? R.divisa : null;
function Ha(Ma) {
return R.padrao ? R.fonte : ("Uberlândia " + R.sigla + ", art. " + Ma + " — provisório, conferir o texto consolidado da Prefeitura (" + g().CONFERIR_UDI + ")");
}
function Ia(Ma) {
var Na = [], Oa = /bancada|pia|cuba/i, Pa = Ma.tipo.def;
Ma.trechos.filter(A).forEach(function (Qa) {
var Ra = U.porParede[Qa.paredeId];
C(U, P, Q, Qa, T.trechoCego.valor, Z).forEach(function (Sa) {
var Ta = Math.max(Sa[0], Qa.t0 + T.distanciaCanto.valor), Ua = Math.min(Sa[1], Qa.t1 - T.distanciaCanto.valor);
if (Ua - Ta < 0.4) return;
var Va = Math.max(1, Math.ceil((Ua - Ta) / 0.1)), Wa = [], Xa = null, Ya = null, Za = null, _a = null;
for (var $a = 0; $a <= Va; $a++) {
var ab = Ta + (Ua - Ta) * $a / Va, bb = G(U, Ra, Qa.lado, ab, ab, T), cb = bb.frente >= T.divisaFrente.valor - 1e-6, db = bb.lado >= T.divisaPerpendicular.valor - 1e-6;
var eb = Ga ? H(U, Ra, Qa.lado, ab) : null, fb = !eb || eb.dist >= Ga.minimo - 1e-6, gb = cb && db && fb;
if (!cb) Ya = bb.frente; else if (!db && Ya == null) Za = bb.lado; else if (!fb && Ya == null && Za == null) _a = eb.dist;
if (gb && Xa == null) Xa = ab;
if ((!gb || $a === Va) && Xa != null) { var hb = gb ? ab : ab - (Ua - Ta) / Va; if (hb - Xa > 0.3) Wa.push([Xa, hb]); Xa = null; }
}
if (Ya != null) Da("\"" + Ma.nome + "\", parede " + Ra.id + ": trecho a " + o(Ya) + " m da divisa — sem janela ali (Código Civil art. 1.301: ≥ " + o(T.divisaFrente.valor) + " m).");
else if (Za != null) Da("\"" + Ma.nome + "\", parede " + Ra.id + ": ponta a " + o(Za) + " m da divisa perpendicular — sem janela ali (Código Civil art. 1.301 § 1º: ≥ " + o(T.divisaPerpendicular.valor) + " m).");
else if (_a != null) Da("\"" + Ma.nome + "\", parede " + Ra.id + ": o eixo da abertura ficaria a " + o(_a) + " m da divisa — sem janela ali (" + R.sigla + ", art. " + Ga.art + ": ≥ " + o(Ga.minimo) + " m medidos na perpendicular do eixo).");
Wa.forEach(function (ib) {
var jb = y(Ra, (ib[0] + ib[1]) / 2, 0), kb = 0;
if (Pa.janela.bancada) U.moveis.forEach(function (lb) { if (lb.pav === Ma.pav && Oa.test(lb.nome + " " + lb.famId) && v([lb.x, lb.z], Ma.pts)) { var mb = Math.hypot(lb.x - jb[0], lb.z - jb[1]); kb = Math.max(kb, 3 - Math.min(3, mb)); } });
Na.push({ tr: Qa, w: Ra, a: ib[0], b: ib[1], len: ib[1] - ib[0], fach: xa(Ra, Qa.lado), bancada: kb });
});
});
});
return Na;
}
function Ja(Ma, Na) {
var Oa = [];
Ma.trechos.forEach(function (Pa) {
if (!A(Pa)) return;
var Qa = U.porParede[Pa.paredeId]; if (!Qa) return;
B(U, Pa).concat(Aa(Pa)).concat(j(Na).filter(function (Ra) { return Ra.parede === Pa.paredeId && Ra.t >= Pa.t0 - 0.02 && Ra.t <= Pa.t1 + 0.02; })).forEach(function (Ra) {
if (!za(Ra)) return;
Oa.push({ a: y(Qa, Ra.t - Ra.largura / 2, Pa.lado * Qa.espessura / 2), b: y(Qa, Ra.t + Ra.largura / 2, Pa.lado * Qa.espessura / 2), interno: Pa.poco === true });
});
});
return Oa;
}
var Ka = {};
aa.forEach(function (Ma) {
var Na = Ma.tipo.def, Oa = O.fracaoIluminacao(Na, T), Pa = g().classeEfetiva(R, Ma.tipo.id, Na.classe);
if (!Ma.tipo.casou) X.push("\"" + Ma.nome + "\": nome sem tipo conhecido — usei a regra mais restritiva (prolongada, 1/6). Nomeie o ambiente (ex.: Sala, Quarto, Banheiro).");
if (Pa.pendente && !Ka[Ma.id]) { Ka[Ma.id] = 1; Y.push({ ambiente: Ma.id, texto: "\"" + Ma.nome + "\": " + Pa.texto }); }
if (!Oa || !Na.janela || !Na.janela.famId) return;
var Qa = Oa.valor * Ma.area, Ra = Qa * T.ventilacaoDaIluminacao.valor, Sa = Ba(Ma);
if (!Na.janela.exige && Sa.area <= 0) return;
if (!Na.janela.exige) return;
var Ta = Ma.tipo.classe === "transitoria" ? "1/8" : "1/6";
var Ua = [];
var Va = Ba(Ma).incertos;
function Wa() { var tb = Ba(Ma); return { il: Math.max(0, Qa - tb.area), ve: Va.length ? 0 : Math.max(0, Ra - tb.vent), tem: tb }; }
var Xa = Wa();
if (Va.length && Sa.vent < Ra - 1e-6) Y.push({ ambiente: Ma.id, texto: "\"" + Ma.nome + "\": a esquadria " + Va.join(", ") + " não declara como abre (família importada ou sem parte móvel): não medi a ventilação (área que abre ≥ " + o(Ra) + " m²) e não acrescentei janela por ela. Confira a área de abertura com o fabricante." });
if (Xa.il <= 1e-6 && Xa.ve <= 1e-6) W.push({ id: null, tipo: "janela-ok", ambiente: Ma.id, ambienteNome: Ma.nome, exigida: n(Qa), existente: n(Sa.area), ventExigida: n(Ra), ventExistente: n(Sa.vent), regras: ["já atende: iluminação " + o(Sa.area) + " m² ≥ " + o(Qa) + " m², ventilação (área que abre) " + o(Sa.vent) + " m² ≥ " + o(Ra) + " m²"] });
var Ya = Ma.trechos.filter(A);
var Za = Na.janela.peitoril, _a = Na.janela.famId;
var $a = I(U, Ma, Za), ab = $a.regra; Za = $a.pf;
if (!da(_a)) { X.push("\"" + Ma.nome + "\": a família " + _a + " não está na biblioteca deste aparelho — usei a janela de correr."); _a = O.CORRER; }
function bb(tb) { return O.CATALOGO.filter(function (ub) { return (ub.famId === _a && !ub.maxim) || (tb && ub.maxim && da(ub.famId)); }); }
function cb(tb, ub) {
var vb = ya(tb.fach), wb = bb(ub).filter(function (xb) { return xb.L <= tb.len + p; }).map(function (xb) { return { c: xb, peit: m(vb - xb.H), verga: vb, vt: Fa(xb).area }; })
.filter(function (xb) { return xb.peit >= Za[0] - 1e-6 && xb.peit <= Za[1] + 1e-6; });
if (!wb.length && Math.abs(vb - T.verga.valor) > 1e-6) {
wb = bb(ub).filter(function (xb) { return xb.L <= tb.len + p; }).map(function (xb) { return { c: xb, peit: m(T.verga.valor - xb.H), verga: T.verga.valor, vergaPropria: true, vt: Fa(xb).area }; })
.filter(function (xb) { return xb.peit >= Za[0] - 1e-6 && xb.peit <= Za[1] + 1e-6; });
}
return wb;
}
function db(tb, ub) {
var vb = ea("esqj-" + Ma.id + "-" + (Ua.length + 1)), wb = tb.x.c;
var xb = { op: "familia", id: vb, famId: wb.famId, tipoId: wb.tipoId, host: { id: tb.sp.w.id, t: n(tb.t) }, inst: { Peitoril: tb.x.peit } };
V.push(xb);
var yb = qa(vb, wb.famId, wb.tipoId, Oa.alterado ? "área: critério alterado (C)" : (R.padrao ? "área: padrão nacional, conferir (C)" : "área: regra PROVISÓRIA (B)")); if (yb) V.push(yb);
Z.push({ id: vb, tipo: "janela", famId: wb.famId, tipoId: wb.tipoId, parede: tb.sp.w.id, t: n(tb.t), largura: wb.L, altura: wb.H, peitoril: tb.x.peit, topo: n(tb.x.peit + wb.H), pav: Ma.pav, auto: true, abre: tb.x.vt });
(wa[tb.sp.fach] = wa[tb.sp.fach] || []).push(n(tb.x.peit + wb.H));
var zb = G(U, tb.sp.w, tb.sp.tr.lado, tb.t - wb.L / 2, tb.t + wb.L / 2, T), Ab = Ga ? H(U, tb.sp.w, tb.sp.tr.lado, tb.t) : null;
var Bb = { id: vb, tipo: "janela", ambiente: Ma.id, ambienteNome: Ma.nome, famId: wb.famId, tipoId: wb.tipoId, largura: wb.L, altura: wb.H, peitoril: tb.x.peit, verga: tb.x.verga, parede: tb.sp.w.id,
exigida: n(Qa), existente: n(Sa.area), abre: n(tb.x.vt), abreInfo: Fa(wb).detalhe, divisa: isFinite(zb.frente) ? m(zb.frente) : null, sinapi: O.sinapiDe(wb.famId, wb.tipoId),
_d: zb, _de: Ab, _vergaPropria: tb.x.vergaPropria, _prof: ub === "profundidade" };
Ua.push(Bb); W.push(Bb);
return Bb;
}
var eb = Xa.il, fb = Xa.ve, gb = false;
function hb(tb) {
var ub = Z.length, vb = null, wb = [], xb = false, yb = 0;
var zb = Ia(Ma, tb);
zb.sort(function (Gb, Hb) { return Hb.bancada - Gb.bancada || Hb.len - Gb.len; });
zb.forEach(function (Gb, Hb) {
cb(Gb, tb).forEach(function (Ib) {
var Jb = Ib.c.L * Ib.c.H * O.fatorIluminacao(Ib.c.famId, T); if (Jb < eb - 1e-6 || Ib.vt < fb - 1e-6) return;
var Kb = Jb * 10 + Hb * 0.01;
if (!vb || Kb < vb.sc) vb = { n: 1, lista: [{ sp: Gb, x: Ib, t: (Gb.a + Gb.b) / 2 }], sc: Kb, area: Jb };
});
});
if (!vb) {
zb.forEach(function (Gb, Hb) {
zb.forEach(function (Ib, Jb) {
if (Jb < Hb) return;
cb(Gb, tb).forEach(function (Kb) {
cb(Ib, tb).forEach(function (Lb) {
if (Hb === Jb && Kb.c.tipoId > Lb.c.tipoId) return;
var Mb = (Kb.c.L * Kb.c.H + Lb.c.L * Lb.c.H) * O.fatorIluminacao(Kb.c.famId, T), Nb = Kb.vt + Lb.vt; if (Mb < eb - 1e-6 || Nb < fb - 1e-6) return;
var Ob;
if (Hb === Jb) {
if (Gb.len < Kb.c.L + Lb.c.L + T.trechoCego.valor - p) return;
var Pb = Math.max(T.trechoCego.valor, (Gb.len - Kb.c.L - Lb.c.L) / 3), Qb = Gb.a + (Gb.len - Kb.c.L - Lb.c.L - Pb) / 2 + Kb.c.L / 2;
Ob = [{ sp: Gb, x: Kb, t: Qb }, { sp: Gb, x: Lb, t: Qb + Kb.c.L / 2 + Pb + Lb.c.L / 2 }];
} else Ob = [{ sp: Gb, x: Kb, t: (Gb.a + Gb.b) / 2 }, { sp: Ib, x: Lb, t: (Ib.a + Ib.b) / 2 }];
var Rb = Mb * 10 + (Hb === Jb ? 0.5 : 0);
if (!vb || Rb < vb.sc) vb = { n: 2, lista: Ob, sc: Rb, area: Mb };
});
});
});
});
}
if (vb) return { lista: vb.lista, ok: true, resid: 0 };
for (var Ab = 0; Ab < 6; Ab++) {
var Bb = Wa(); if (Bb.il <= 1e-6 && Bb.ve <= 1e-6) break;
var Cb = Ia(Ma, tb), Db = null;
Cb.forEach(function (Gb) {
cb(Gb, tb).forEach(function (Hb) {
var Ib = Hb.c.L * Hb.c.H * O.fatorIluminacao(Hb.c.famId, T), Jb = (Bb.il > 1e-6 ? Math.min(Ib, Bb.il) / Bb.il : 0) + (Bb.ve > 1e-6 ? Math.min(Hb.vt, Bb.ve) / Bb.ve : 0);
if (Jb > 1e-6 && (!Db || Jb > Db.ben + 1e-9 || (Math.abs(Jb - Db.ben) <= 1e-9 && Ib < Db.ar))) Db = { sp: Gb, x: Hb, ben: Jb, ar: Ib };
});
});
if (!Db) break;
var Eb = { sp: Db.sp, x: Db.x, t: (Db.sp.a + Db.sp.b) / 2 };
wb.push(Eb);
Z.push({ id: "sim-" + Ab, tipo: "janela", famId: Db.x.c.famId, parede: Db.sp.w.id, t: Eb.t, largura: Db.x.c.L, altura: Db.x.c.H, abre: Db.x.vt });
}
var Fb = Wa(); xb = Fb.il <= 1e-6 && Fb.ve <= 1e-6; yb = (Qa > 0 ? Fb.il / Qa : 0) + (Ra > 0 ? Fb.ve / Ra : 0);
Z.length = ub;
return { lista: wb, ok: xb, resid: yb };
}
if (eb > 1e-6 || fb > 1e-6) {
if (!Ya.length) {
Y.push({ ambiente: Ma.id, texto: "\"" + Ma.nome + "\" não tem parede externa: " + (Na.ventIndireta ? "use ventilação mecânica ou indireta (duto/poço)." : "ambiente de permanência sem janela — reveja a planta.") });
return;
}
if (!Ia(Ma, false).length) { Y.push({ ambiente: Ma.id, texto: "\"" + Ma.nome + "\": a parede externa não tem trecho livre para janela (portas, cantos ou divisa a < " + o(T.divisaFrente.valor) + " m)." }); return; }
var ib = hb(false);
if (!ib.ok && da(O.BASCULANTE)) {
var jb = hb(true);
if (jb.ok || jb.resid < ib.resid - 1e-6) ib = jb;
}
ib.lista.forEach(function (tb) { db(tb, null); });
gb = !ib.ok;
if (!Ua.length) { Y.push({ ambiente: Ma.id, texto: "\"" + Ma.nome + "\": nenhum tamanho do catálogo cabe com o peitoril de " + o(Za[0]) + "–" + o(Za[1]) + " m." }); return; }
}
var kb = R.profundidade && Ma.pe > 0 ? g().profundidade(R, Ma.pe, Ma.pts, Ja(Ma)) : null;
for (var lb = 0; kb && !kb.ok && lb < 2; lb++) {
var mb = Ia(Ma), nb = null;
mb.forEach(function (tb) {
cb(tb).forEach(function (ub) {
var vb = Math.max(1, Math.min(8, Math.floor((tb.len - ub.c.L) / 0.25) + 1));
for (var wb = 0; wb < vb; wb++) {
var xb = vb === 1 ? (tb.a + tb.b) / 2 : tb.a + ub.c.L / 2 + (tb.len - ub.c.L) * wb / (vb - 1);
var yb = { parede: tb.w.id, t: xb, largura: ub.c.L, altura: ub.c.H, tipo: "janela" }, zb = g().profundidade(R, Ma.pe, Ma.pts, Ja(Ma, [yb]));
if (zb && (!nb || zb.maxima / zb.limite < nb.r - 1e-9 || (Math.abs(zb.maxima / zb.limite - nb.r) <= 1e-9 && ub.c.L * ub.c.H < nb.ar))) nb = { sp: tb, x: ub, t: xb, r: zb.maxima / zb.limite, ar: ub.c.L * ub.c.H, pr: zb };
}
});
});
if (!nb || nb.r >= kb.maxima / kb.limite - 1e-3) break;
db({ sp: nb.sp, x: nb.x, t: nb.t }, "profundidade");
kb = nb.pr;
}
if (kb && !kb.ok) Y.push({ ambiente: Ma.id, texto: "\"" + Ma.nome + "\": o ponto mais afastado fica a " + o(kb.maxima) + " m da abertura; o máximo é " + o(kb.limite) + " m (" + o(kb.fator) + " × o pé-direito de " + o(Ma.pe) + " m — " + kb.citacao + "). Não achei trecho de parede para uma janela mais perto: reduza a profundidade do ambiente ou abra outra parede." });
if (gb) {
var ob = Wa();
Y.push({ ambiente: Ma.id, texto: "\"" + Ma.nome + "\": as janelas que cabem somam " + o(ob.tem.area) + " m² de vão e " + o(ob.tem.vent) + " m² de área que abre; faltam " + o(ob.il) + " m² de iluminação e " + o(ob.ve) + " m² de ventilação (exigido " + o(Qa) + " e " + o(Ra) + " m²). Abra outra parede, aumente o vão ou use esquadria que abra mais (maxim-ar, 4 folhas)." });
}
var pb = Ba(Ma), qb = O.fatorIluminacao(_a, T), rb = 0, sb = R.profundidade && Ma.pe > 0 ? R.profundidade.externo * Ma.pe : null;
Ua.forEach(function (tb) { rb += tb.largura * tb.altura * qb; });
Ua.forEach(function (tb) {
var ub = tb._d, vb = tb._de, wb = O.sinapiDe(tb.famId, tb.tipoId).aproximada;
tb.lancada = n(rb); tb.ventTotal = n(pb.vent); tb.ventExigida = n(Ra);
tb.regras = ["iluminação ≥ " + Ta + " da área: " + o(Qa) + " m² (" + (Oa.alterado ? "critério alterado" : Ha(R.iluminacao.art + (Ma.tipo.classe === "transitoria" ? ", II" : ", I"))) + ")",
(qb >= 1 - 1e-9 ? "área de iluminação contada pelo VÃO inteiro (art. 53: \"área das aberturas\" — decisão do dono; " + O.rotuloNivel("C") + "; se o Código de Obras pedir só o vidro, ponha 0,80 em \"Critérios das esquadrias\" › fração do vão)" : "área de iluminação = " + o(qb) + " × vão (fração envidraçada, " + O.rotuloNivel("C") + ")"),
"ventilação ≥ " + Math.round(T.ventilacaoDaIluminacao.valor * 100) + " % da iluminação EXIGIDA: " + o(Ra) + " m² — esta janela abre " + o(tb.abre) + " m² (" + tb.abreInfo + "); o ambiente fica com " + o(pb.vent) + " m² que abrem",
"peitoril " + o(tb.peitoril) + " m / verga " + o(tb.verga) + " m (" + O.rotuloNivel("C") + (tb._vergaPropria ? "; a verga da fachada não servia a este ambiente" : "") + ")"]
.concat(ab ? [ab] : [])
.concat(tb._prof && sb ? ["posta para o art. 50: o ponto mais afastado do ambiente tem de ficar a ≤ " + o(sb) + " m da abertura (" + R.profundidade.externo + " × pé-direito de " + o(Ma.pe) + " m)"] : [])
.concat(ub && isFinite(ub.frente) ? ["divisa a " + o(ub.frente) + " m ≥ " + o(T.divisaFrente.valor) + " m (Código Civil art. 1.301)"] : [])
.concat(ub && isFinite(ub.lado) ? ["divisa perpendicular a " + o(ub.lado) + " m ≥ " + o(T.divisaPerpendicular.valor) + " m (art. 1.301 § 1º)"] : [])
.concat(vb ? ["eixo a " + o(vb.dist) + " m da divisa (" + vb.ladoNome + ") ≥ " + o(Ga.minimo) + " m (" + R.sigla + ", art. " + Ga.art + ")"] : [])
.concat(wb ? ["orçamento: " + wb] : []);
delete tb._d; delete tb._de; delete tb._vergaPropria; delete tb._prof;
});
});
if (!U.divisa && aa.some(function (Ma) { return Ma.tipo.def.janela && Ma.tipo.def.janela.exige; })) {
Y.push({ ambiente: null, texto: "Lote/divisa não modelado: não conferi a distância das janelas à divisa (Código Civil art. 1.301" + (Ga ? "; " + R.sigla + ", art. " + Ga.art + " — 1,50 m medidos na perpendicular do eixo da abertura" : "") + "). Lance a divisa do terreno e rode de novo." });
}
var La = V.length ? { op: "lote", id: "esq-" + (N.loteId || Date.now().toString(36)), origem: "esquadrias-automaticas", pedido: "Portas e janelas automáticas", ops: V } : null;
return { ok: true, lote: La, ops: V, itens: W, avisos: X, pendencias: Y, criterios: T, leitura: U,
codigo: { id: R.id, nome: R.nome, nivel: R.nivel, fonte: R.fonte, aviso: R.aviso, conferir: R.conferir, padrao: !!R.padrao, uso: S },
resumo: { portas: W.filter(function (Ma) { return Ma.tipo === "porta"; }).length, janelas: W.filter(function (Ma) { return Ma.tipo === "janela"; }).length, ambientes: aa.length } };
}
function L(N, O, P) {
var Q;
for (Q = 0; Q < N.paredes.length; Q++) if (N.paredes[Q].pav === P && v(O, N.paredes[Q].pts)) return true;
for (Q = 0; Q < N.ambientes.length; Q++) if (N.ambientes[Q].pav === P && v(O, N.ambientes[Q].pts)) return false;
for (Q = 0; Q < N.lajes.length; Q++) if (N.lajes[Q].pav === P && v(O, N.lajes[Q].pts)) return false;
return true;
}
var M = { foraDoLivre: L, leitura: z, gerar: K, livres: C, distDivisa: G, distEixoDivisa: H, externo: A, faixaPeitoril: I, dentro: v, raio: w, ptParede: y, eixoU: q, eixoN: r, ACESSO: J };
a.EsqAuto = M;
if (typeof module !== "undefined" && module.exports) module.exports = M;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
