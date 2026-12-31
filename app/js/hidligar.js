/*RA:5247e792baf88e2a6829e182586ecd66:63e06b8ee75a2531b6d451722b0d9b9b*/
(function (a) {
"use strict";
function b(L, M) { if (a[L]) return a[L]; if (typeof require === "function") { try { return require(M); } catch (N) {} } return null; }
function c() { return b("BimInst", "./biminst.js"); }
function d() { return b("HidRota", "./hidrota.js"); }
function e() { return b("HidBocas", "./hidbocas.js"); }
function f(L) { return Array.isArray(L) ? L : []; }
function g(L, M) { var N = Number(L); return isFinite(N) ? N : M; }
function h(L) { return Math.round(L * 10000) / 10000; }
function i(L) { return L == null ? "" : String(L); }
var j = 1e-6;
var k = "não foi possível conferir os obstáculos";
function l(L, M, N, O, P, Q) {
var R = N.p2.x - N.p1.x, S = N.p2.z - N.p1.z, T = Math.hypot(R, S); if (T < j) return false;
return f(M && M.baldrames).some(function (U) {
if (!U || !U.p1 || !U.p2) return false;
var V = U.p2.x - U.p1.x, W = U.p2.z - U.p1.z, X = Math.hypot(V, W); if (X < j) return false;
if (Math.abs(R * W - S * V) / (T * X) > 0.1) return false;
var Y = g(U.largura, 0) / 2 + g(N.espessura, 0) / 2 + 0.05;
function Z($) { return Math.abs(($.x - U.p1.x) * W - ($.z - U.p1.z) * V) / X; }
if (Z(N.p1) > Y || Z(N.p2) > Y) return false;
var _ = L.retSeg(U.p1, U.p2, Math.max(g(U.largura, 0), g(N.espessura, 0)));
return !!(_ && L.corta(_, O, P, Q));
});
}
function m(L, M, N, O, P, Q, R) {
var S = d(), T = S && S._int; if (!T || !T.retSeg || !T.corta) return k + " (o motor geométrico não carregou)";
if (!M || typeof M !== "object") return k + " (a leitura das paredes e pilares falhou)";
if (f(M.pilares).length && !T.retCentro) return k + " (o motor geométrico não confere pilar)";
if (f(L && L.instalacoes && L.instalacoes.trechos).length && !T.segSeg3) return k + " (o motor geométrico não confere tubo)";
var U = g(P, 50) / 2000, V = Math.min(N.y, O.y) - U, W = Math.max(N.y, O.y) + U;
function X(_, $) { return V < $ - j && W > _ + j; }
var Y = null;
var Z = !!(R && R.liberarSobParedeNoPiso);
f(M && M.paredes).forEach(function (_) {
if (Y) return; var $ = T.retSeg(_.p1, _.p2, g(_.espessura, 0)), aa = g(_.base, 0), ba = aa + g(_.altura, 0);
if (!$ || !T.corta($, N, O, U)) return;
if (X(aa, ba)) Y = "atravessa a parede " + i(_.id);
else if (!Z) {
if (W <= aa + j && l(T, M, _, N, O, U)) return;
Y = (W <= aa + j ? "passa sob a parede " + i(_.id) + " sem baldrame" : "passa sobre a parede " + i(_.id)) + " — confirmar no projeto";
}
});
f(M && M.pilares).forEach(function (_) {
if (Y || !T.retCentro) return; var $ = T.retCentro(g(_.x, 0), g(_.z, 0), g(_.largura, 0), g(_.profundidade, 0), _.rotY);
if (T.corta($, N, O, U) && X(g(_.base, 0), g(_.base, 0) + g(_.altura, 0))) Y = "atravessa o pilar " + i(_.id);
});
f(L && L.instalacoes && L.instalacoes.trechos).forEach(function (_) {
if (Y || String(_.id) === String(Q) || !_.p1 || !_.p2 || !T.segSeg3) return;
if (T.segSeg3(N, O, _.p1, _.p2) < U + g(_.dn, 0) / 2000) Y = "cruza o tubo " + i(_.id);
});
return Y;
}
function n(L, M, N, O, P) {
var Q = null;
f(L).forEach(function (R, S) {
if (Q || !R || !R.p1 || !R.p2) return;
var T = Math.hypot(R.p2.x - R.p1.x, R.p2.z - R.p1.z), U = R.p1.y - R.p2.y;
if (T > 0.01 && U < g(M, 0) * T - 0.0002) Q = (P && P[S] ? P[S] : "a " + (S === 0 ? "saída" : "perna lateral")) + " da caixa " + i(O) + " ficaria " + (U < 0 ? "SUBINDO " : "com queda de ") + (Math.abs(U) * 1000).toFixed(1).replace(".", ",") + " mm em " + (T * 100).toFixed(0) + " cm (o mínimo do DN " + N + " é " + (g(M, 0) * 100).toFixed(1).replace(".", ",") + "%)";
});
return Q;
}
var o = "lg", p = 0;
function q(L, M) {
if (L.tipo === "vertical") return { tipo: M === "esgoto" ? "tubo_queda" : "coluna", id: L.trecho, x: L.x, z: L.z, yBase: L.yBase, yTopo: L.yTopo, existente: true, ventilado: false };
return { tipo: "ponto", id: L.trecho || L.id || "B", conector: { x: L.x, y: L.y, z: L.z, dn: g(L.dn, 0) } };
}
function r(L, M, N) { var O = c(); return O && O.dividirTrecho ? O.dividirTrecho(L, M, N) : []; }
function s(L, M, N, O) {
var P = b("BimInstArr", "./biminstarr.js"), Q = P && P.arrastar ? P.arrastar(L, M, [N.id], { x: 0, y: -O, z: 0 }, { confirmar: true }) : null;
if (!Q || !Q.ok) return { erro: Q ? Q.erro : "arraste indisponível" };
return { ops: Q.ops.map(function (R) { if (R.op === "peca" && String(R.id) === String(N.id)) { R.y = N.y; R.rebaixo = h(g(N.rebaixo, 0) + O); if (N.saidaGirada) R.saidaGirada = true; } return R; }) };
}
function t(L, M, N) {
var O = {}; Object.keys(L || {}).forEach(function (R) { O[R] = L[R]; });
var P = L.instalacoes || {}; O.instalacoes = {}; Object.keys(P).forEach(function (R) { O.instalacoes[R] = P[R]; });
var Q = JSON.parse(JSON.stringify(M)); Q.rebaixo = h(g(M.rebaixo, 0) + N);
O.instalacoes.pecas = f(P.pecas).map(function (R) { return String(R.id) === String(M.id) ? Q : R; });
return { estado: O, pk: Q };
}
function u(L, M, N, O, P) {
var Q = c(); if (!Q || !N || !O || N.tipo !== "ponta" || N.trecho == null) return null;
var R = (L && L.instalacoes) || {}, S = f(R.trechos);
var T = S.filter(function (gb) { return String(gb.id) === String(N.trecho); })[0]; if (!T) return null;
var U = Q.SISTEMAS[T.sistema]; if (!U || !U.gravidade) return null;
var V = function (gb, hb) { return Math.sqrt(Math.pow(gb.x - hb.x, 2) + Math.pow(gb.y - hb.y, 2) + Math.pow(gb.z - hb.z, 2)); };
var W = V(T.p1, N) <= V(T.p2, N) ? "p1" : "p2", X = T[W], Y = T[W === "p1" ? "p2" : "p1"];
var Z = Math.hypot(X.x - Y.x, X.z - Y.z); if (Z < 0.01) return null;
var _ = { x: (X.x - Y.x) / Z, z: (X.z - Y.z) / Z }, $ = g(Q.declMinDn(T.sistema, g(T.dn, 100)), 1) / 100, aa = (Y.y - X.y) / Z;
if (aa < -1e-4) return null;
var ba = Math.max(aa, $), ca = o + (P.seq || (++p) + "-");
var da = b("BimInstArr", "./biminstarr.js");
var ea = Q.opDoTrecho(T);
function fa(gb, hb, ib, jb) { var kb = Q.opDoTrecho(T); kb.id = gb; kb.dn = jb != null ? jb : T.dn; kb.p1 = hb; kb.p2 = ib; delete kb.continua; delete kb.pecaIni; delete kb.pecaFim; return kb; }
function ga(gb, hb, ib) { return { x: h(gb), y: h(hb), z: h(ib) }; }
function ha(gb) { return (Math.abs(gb) * 100).toFixed(1).replace(".", ","); }
if (O.tipo === "peca" && O.id != null) {
var ia = f(R.pecas).filter(function (gb) { return String(gb.id) === String(O.id); })[0], ja = ia ? Q.PECAS[ia.peca] : null; if (!ja) return null;
if (e() && e().bocas(L, ia).some(function (gb) { return gb.papel === "entrada"; })) return null;
var ka = ia.x - X.x, la = ia.z - X.z, ma = ka * _.x + la * _.z, na = -ka * _.z + la * _.x, oa = Math.abs(na);
if (ma <= 0.01) return { motivo: "a caixa " + ia.id + " fica para trás da ponta do tubo " + T.id + " (o tubo seguindo a inclinação dele não chega nela)" };
var pa = Math.max(g(ja.captura, 0), g(ja.r, 0)), qa = [], ra, sa, ta;
if (oa <= pa) {
ra = ga(X.x + _.x * ma, X.y - ba * ma, X.z + _.z * ma); ea[W] = ra; qa.push(ea); sa = ma; ta = "o tubo " + T.id + " esticou " + ha(ma) + " cm até ela";
} else {
var ua = ma - oa, va = ua >= 0, wa = va ? ua : ma, xa = va ? oa * Math.SQRT2 : oa;
var ya = ga(X.x + _.x * wa, X.y - ba * wa, X.z + _.z * wa); ra = ga(ia.x, ya.y - ba * xa, ia.z);
ea[W] = ya; qa.push(ea, fa(ca + "seg", ya, ra)); sa = wa + xa; ta = "o tubo " + T.id + " seguiu e entra nela por " + (va ? "um desvio a 45°" : "um joelho 90°");
}
var za = h(ra.y - g(ia.y, 0)), Aa = [];
if (Math.abs(za) > 1e-4) {
var Ba = da && da.arrastar ? da.arrastar(L, M, [ia.id], { x: 0, y: za, z: 0 }, { confirmar: true }) : null;
if (!Ba || !Ba.ok) return { motivo: "a caixa " + ia.id + " não " + (za < 0 ? "desce" : "sobe") + " " + ha(za) + " cm: " + (Ba ? Ba.erro : "arraste indisponível") };
qa = Ba.ops.concat(qa); Aa = f(Ba.avisos).slice();
}
return { opcao: { estrategia: "seguir", nome: "Seguir o tubo " + T.id + " na inclinação dele (" + (ba * 100).toFixed(2).replace(".", ",") + "%) — a caixa " + ia.id + (Math.abs(za) > 1e-4 ? (za < 0 ? " desce " : " sobe ") + ha(za) + " cm" : " já está na cota"),
ops: qa, comprimento: h(sa), avisos: [ta].concat(Aa) } };
}
if ((O.tipo === "meio" || O.tipo === "ponta") && O.trecho != null && String(O.trecho) !== String(T.id)) {
var Ca = S.filter(function (gb) { return String(gb.id) === String(O.trecho); })[0]; if (!Ca || Ca.sistema !== T.sistema) return null;
if (g(T.dn, 0) > g(Ca.dn, 0)) return null;
var Da = Ca.p1.y >= Ca.p2.y ? Ca.p1 : Ca.p2, Ea = Da === Ca.p1 ? Ca.p2 : Ca.p1, Fa = Math.hypot(Ea.x - Da.x, Ea.z - Da.z); if (Fa < 0.01) return null;
var Ga = { x: (Ea.x - Da.x) / Fa, z: (Ea.z - Da.z) / Fa }, Ha = _.x * Ga.z - _.z * Ga.x; if (Math.abs(Ha) < 0.02) return null;
var Ia = Da.x - X.x, Ja = Da.z - X.z, Ka = (Ia * Ga.z - Ja * Ga.x) / Ha, La = (Ia * _.z - Ja * _.x) / Ha, Ma = _.x * Ga.x + _.z * Ga.z;
var Na = g(T.dn, 40), Oa = g(Ca.dn, 100), Pa = Math.max(0.15, (Oa + Na) / 2000 + 0.10), Qa = 0.15;
var Ra, Sa, Ta;
if (Math.abs(Ma) < 0.05) { Ra = Ka - Pa; Sa = La + Pa; Ta = true; }
else if (Math.abs(Ma - Math.SQRT1_2) < 0.05) { Ra = Ka; Sa = La; Ta = false; }
else return null;
if (Ra < 0) return { motivo: "a ponta do tubo " + T.id + " está perto demais do tubo " + Ca.id + " para a junção a 45° (precisa de " + ha(Pa) + " cm em linha antes dela)" };
if (Sa < Qa || Sa > Fa - Qa) return { motivo: "a junção cairia fora do tubo " + Ca.id + " (a menos de " + ha(Qa) + " cm da ponta dele)" };
var Ua = Da.y + (Ea.y - Da.y) * (Sa / Fa), Va = ga(Da.x + Ga.x * Sa, Ua, Da.z + Ga.z * Sa), Wa = Ta ? Pa * Math.SQRT2 : 0;
var Xa = Ua + ba * Wa, Ya = ga(X.x + _.x * Ra, Xa, X.z + _.z * Ra), Za = h(Xa + ba * Ra - X.y), _a = [], $a = [];
if (Math.abs(Za) > 1e-4 && da && da.arrastar) {
var ab = da.arrastar(L, M, [T.id], { x: 0, y: Za, z: 0 }, { confirmar: true });
if (ab && ab.ok) { _a = ab.ops.filter(function (gb) { return !(gb.op === "trecho" && String(gb.id) === String(T.id)); }); $a = f(ab.avisos).slice(); var bb = ab.ops.filter(function (gb) { return gb.op === "trecho" && String(gb.id) === String(T.id); })[0]; if (bb) ea = bb; }
else $a.push("o tubo " + T.id + " não " + (Za < 0 ? "desce" : "sobe") + " inteiro (" + (ab ? ab.erro : "arraste indisponível") + "): girou na outra ponta");
}
ea = JSON.parse(JSON.stringify(ea)); ea[W] = Ya;
var cb = W === "p1" ? "p2" : "p1", db = Math.hypot(ea[cb].x - Ya.x, ea[cb].z - Ya.z), eb = db > 0.01 ? (W === "p2" ? ea.p1.y - Ya.y : ea.p2.y - Ya.y) / db : 0;
if (eb < $ - 1e-4) return { motivo: "o tubo " + T.id + " ficaria com " + (eb * 100).toFixed(2).replace(".", ",") + "%, abaixo da mínima do DN " + T.dn + " (" + ($ * 100).toFixed(2).replace(".", ",") + "%)" };
var fb = _a.concat(r(L, Ca.id, Va)).concat([ea]);
if (Ta) fb.push(fa(ca + "j45", Ya, Va, T.dn));
return { opcao: { estrategia: "seguir", nome: "Ajustar o tubo " + T.id + " (DN " + T.dn + ") ao tubo " + Ca.id + " (DN " + Ca.dn + "): " + (Math.abs(Za) > 1e-4 ? (Za < 0 ? "desce " : "sobe ") + ha(Za) + " cm" : "já está na cota") + ", junção a 45°",
ops: fb, comprimento: h(Ra + Wa), avisos: ["o tubo " + T.id + " seguiu na inclinação dele (" + (ba * 100).toFixed(2).replace(".", ",") + "%) e entra no " + Ca.id + (Ta ? " por um joelho 45° e a junção" : " pela junção a 45°")].concat($a) } };
}
return null;
}
function v(L, M, N) {
var O = {}; f(N).forEach(function (V) { O[String(V)] = 1; });
function P(V) { return Math.hypot(g(V.p2.x, 0) - g(V.p1.x, 0), g(V.p2.y, 0) - g(V.p1.y, 0), g(V.p2.z, 0) - g(V.p1.z, 0)); }
var Q = {}, R = {};
f(L && L.instalacoes && L.instalacoes.trechos).forEach(function (V) { if (!V || !V.p1 || !V.p2 || O[String(V.id)]) return; Q[String(V.id)] = { L: P(V), v: V.sistema === "ventilacao" }; });
Object.keys(Q).forEach(function (V) { R[V] = Q[V]; });
(function V(W) { f(W).forEach(function (X) {
if (!X) return; if (X.op === "lote") { V(X.ops); return; }
if (X.op === "trecho" && X.id != null && X.p1 && X.p2) R[String(X.id)] = { L: P(X), v: X.sistema === "ventilacao" };
else if (X.op === "apagar" && X.id != null) delete R[String(X.id)];
}); })(M);
var S = 0, T = 0, U = 0;
Object.keys(R).forEach(function (V) { if (R[V].v) T += R[V].L; else S += R[V].L; var W = Q[V]; if (W && !R[V].v && R[V].L > W.L) U += R[V].L - W.L; });
Object.keys(Q).forEach(function (V) { if (Q[V].v) T -= Q[V].L; else S -= Q[V].L; });
return { comprimento: h(S - U), prolongamento: h(U), ventilacao: h(T) };
}
function w(L, M, N) {
f(M).forEach(function (O) { if (!O) return; var P = v(L, O.ops, N); O.comprimento = P.comprimento; O.comprimentoProlongamento = P.prolongamento; O.comprimentoVentilacao = P.ventilacao; });
return M;
}
function x(L, M, N, O, P) {
var Q = f(L && L.familias).filter(function (la) { return String(la.id) === String(N); })[0];
var R = Q && Q.famId === "hid-tg-ralo-quadrado";
if (!Q || (Q.famId !== "hid-ralo" && !R) || typeof M !== "function") return null;
var S = null; try { S = M(Q.famId, Q.tipoId, Q.inst || {}); } catch (la) { S = null; }
if (!S || !S.valores || !(R || S.valores.Saida_lateral)) return null;
var T = c(), U = f(T.conectoresDoEstado(L, M)).filter(function (la) { return String(la.famInst) === String(N) && la.sistema === "esgoto"; })[0];
if (!U) return null;
var V = g(Q.rotY, 0), W = Math.cos(V), X = -Math.sin(V), Y = g(U.dn, 40) || 40, Z = g(T.inclinacaoMinima ? T.inclinacaoMinima("esgoto", Y) : null, 2) / 100;
var _ = 0.15, $ = { x: h(U.x), y: h(U.y), z: h(U.z) }, aa = { x: h($.x + W * _), y: h($.y - Z * _), z: h($.z + X * _) };
function ba(la, ma, na) { return { op: "trecho", id: P + "toco" + la, sistema: "esgoto", material: "pvc_esgoto", dn: Y, p1: ma, p2: na }; }
var ca = [ba("", $, aa)], da = aa;
if (O && (g(O.x, 0) - aa.x) * W + (g(O.z, 0) - aa.z) * X < 0) {
var ea = -X, fa = W; if ((O.x - aa.x) * ea + (O.z - aa.z) * fa < 0) { ea = -ea; fa = -fa; }
var ga = 0.15, ha = (W + ea) * Math.SQRT1_2, ia = (X + fa) * Math.SQRT1_2;
var ja = { x: h(aa.x + ha * ga), y: h(aa.y - Z * ga), z: h(aa.z + ia * ga) }, ka = { x: h(ja.x + ea * ga), y: h(ja.y - Z * ga), z: h(ja.z + fa * ga) };
ca.push(ba("2", aa, ja), ba("3", ja, ka)); da = ka;
}
return { ops: ca, fim: da, dn: Y };
}
function y(L, M, N, O, P) {
if (!N || N.tipo !== "conector" || N.famInst == null || !O || (N.sistema && N.sistema !== "esgoto")) return null;
var Q = o + (P.seq || (++p) + "-"), R = x(L, M, N.famInst, O, Q);
if (!R) return null;
var S = null; try { S = d().obstaculosDoBim(L, M); } catch (X) { S = null; }
for (var T = 0; T < R.ops.length; T++) {
var U = m(L, S, R.ops[T].p1, R.ops[T].p2, R.dn, null, P);
if (U) return { ok: false, erro: "a saída lateral do ralo " + i(N.famInst) + " " + U + " — gire o ralo para o lado da ligação", opcoes: [] };
}
var V = {}; Object.keys(P).forEach(function (X) { V[X] = P[X]; }); V._quedaMin = 0.006;
var W = A(L, M, { tipo: "ponta", x: R.fim.x, y: R.fim.y, z: R.fim.z, sistema: "esgoto", dn: R.dn, famInst: N.famInst }, O, V);
if (W && W.ok) W.opcoes = f(W.opcoes).map(function (X) {
var Y = {}; Object.keys(X).forEach(function (_) { Y[_] = X[_]; });
Y.ops = H(JSON.parse(JSON.stringify(R.ops)).concat(X.ops), f(L && L.instalacoes && L.instalacoes.trechos));
var Z = v(L, Y.ops); Y.comprimento = Z.comprimento; Y.comprimentoProlongamento = Z.prolongamento; Y.comprimentoVentilacao = Z.ventilacao;
return Y;
});
return W;
}
function z(L, M, N, O, P) {
P = P || {};
var Q = y(L, M, N, O, P);
if (Q) { if (Q.ok) w(L, Q.opcoes); return Q; }
var R = null; try { R = P.semSeguir ? null : u(L, M, N, O, P); } catch (T) { R = null; }
var S = A(L, M, N, O, P);
if (!R || !R.opcao) { if (R && R.motivo && S && !S.ok) S.erro = S.erro + " (seguindo o tubo: " + R.motivo + ")"; if (S && S.ok) w(L, S.opcoes); return S; }
if (S && S.ok) { S.opcoes = [R.opcao].concat(S.opcoes); S.ladosSaida = null; S.entradasB = null; w(L, S.opcoes); return S; }
return { ok: true, opcoes: w(L, [R.opcao]), pendencias: S ? f(S.pendencias) : [] };
}
function A(L, M, N, O, P) {
P = P || {};
var Q = (N && N.sistema) || (O && O.sistema), R = c();
if (Q !== "agua_quente" || !R || !R.SISTEMAS || !R.SISTEMAS.agua_quente || (N && O && N.sistema && O.sistema && N.sistema !== O.sistema)) return B(L, M, N, O, P);
var S = R.SISTEMAS.agua_quente, T = P.material && f(S.materiais).indexOf(P.material) >= 0 ? P.material : S.material;
var U = f(R.MATERIAIS && R.MATERIAIS[T] && R.MATERIAIS[T].dns);
function V($) { $ = g($, 0); if (!U.length || U.indexOf($) >= 0) return $; var aa = U.filter(function (ba) { return ba >= $; })[0]; return aa != null ? aa : U[U.length - 1]; }
function W($) { if (!$) return $; var aa = JSON.parse(JSON.stringify($)); if (aa.sistema === "agua_quente") aa.sistema = "agua_fria"; return aa; }
var X = {}; Object.keys(P).forEach(function ($) { X[$] = P[$]; });
X.opsModelo = (function $(aa) { return f(aa).map(function (ba) { if (!ba) return ba; if (ba.op === "lote") { var ca = {}; Object.keys(ba).forEach(function (da) { ca[da] = ba[da]; }); ca.ops = $(ba.ops); return ca; } return ba.op === "trecho" && ba.sistema === "agua_quente" ? W(ba) : ba; }); })(P.opsModelo);
var Y = {}; f(L && L.instalacoes && L.instalacoes.trechos).forEach(function ($) { if ($ && $.id != null) Y[String($.id)] = $; });
var Z = B(L, M, W(N), W(O), X);
function _($) { return typeof $ === "string" ? $.replace(/água fria/g, "água quente").replace(/Água fria/g, "Água quente") : $; }
if (Z) {
if (Z.erro) Z.erro = _(Z.erro);
f(Z.opcoes).forEach(function ($) {
(function aa(ba) { f(ba).forEach(function (ca) {
if (!ca) return; if (ca.op === "lote") { aa(ca.ops); return; }
if (ca.op !== "trecho" || ca.sistema !== "agua_fria") return;
var da = ca.id != null ? Y[String(ca.id)] : null;
if (da) { ca.sistema = da.sistema; if (da.material) ca.material = da.material; return; }
ca.sistema = "agua_quente"; ca.material = T; ca.dn = V(ca.dn);
}); })($.ops);
if ($.nome) $.nome = _($.nome);
$.avisos = f($.avisos).map(function (aa) { if (aa && typeof aa === "object") { aa.texto = _(aa.texto); return aa; } return _(aa); });
});
Z.pendencias = f(Z.pendencias).map(function ($) { if ($ && typeof $ === "object") { if ($.texto) $.texto = _($.texto); if ($.motivo) $.motivo = _($.motivo); return $; } return _($); });
}
return Z;
}
function B(L, M, N, O, P) {
P = P || {};
var Q = N ? JSON.parse(JSON.stringify(N)) : N, R = O ? JSON.parse(JSON.stringify(O)) : O, S = L;
var T = d(), U = c(); if (!T || !U) return { ok: false, erro: "Motor do traçado não carregado.", opcoes: [] };
if (!N || !O) return { ok: false, erro: "Clique o ponto de partida e o de chegada.", opcoes: [] };
var V = N.sistema || O.sistema;
if (N.sistema && O.sistema && N.sistema !== O.sistema) return { ok: false, erro: "Sistemas diferentes (" + U.SISTEMAS[N.sistema].nome + " × " + U.SISTEMAS[O.sistema].nome + "): não se ligam.", opcoes: [] };
if (!U.SISTEMAS[V] || (V !== "esgoto" && V !== "agua_fria" && V !== "pluvial")) return { ok: false, erro: "Ligar A → B: esgoto, pluvial, água fria e água quente (o sistema " + i(V) + " ainda não).", opcoes: [] };
var W = V === "pluvial" ? "esgoto" : V;
if (N.tipo === "conector" && N.famInst != null && !N.aparelho) {
var X = b("HidKit", "./hidkit.js"), Y = f(L && L.familias).filter(function (kc) { return String(kc.id) === String(N.famInst); })[0];
if (X && Y && X.tipoDaFamilia) { var Z = X.tipoDaFamilia(Y.famId, Y.tipoId); if (X.aparelhoNorma) Z = X.aparelhoNorma(Z); if (Z) { N.aparelho = Z; if (P.dnAparelho == null) N._dnPeloAparelho = true; } }
}
var _ = g(N.dn, 0) || (N._dnPeloAparelho ? 0 : g(O.dn, 0));
var $ = N.tipo === "peca" && N.id != null && e() ? f(L && L.instalacoes && L.instalacoes.pecas).filter(function (kc) { return String(kc.id) === String(N.id); })[0] : null;
var aa = $ ? e().bocas(L, $).filter(function (kc) { return kc.papel === "saida"; })[0] : null;
if (aa) _ = g(aa.dn, _);
var ba = O.tipo === "peca" && O.id != null ? f(L && L.instalacoes && L.instalacoes.pecas).filter(function (kc) { return String(kc.id) === String(O.id); })[0] : null;
var ca = null, da = null, ea = null, fa = null;
if (ba && W === "esgoto" && e()) {
var ga = _;
if (!ga && N.tipo === "conector" && N.famInst != null) { var ha = a.HidMao || null; try { ga = ha && ha.dnDoPonto ? g(ha.dnDoPonto(L, { tipo: "aparelho", famInst: N.famInst, dn: 0 }, "esgoto"), 0) : 0; } catch (kc) { ga = 0; } }
var ia = _ || ga || 40;
var ja = e().entradasLivres(L, ba, N, ia);
if (ja.semBoca) da = "a " + i((U.PECAS[ba.peca] || {}).nome).toLowerCase() + " " + ba.id + " não tem boca de entrada no catálogo: ligado ao centro dela (confira a entrada na obra)";
else if (!ja.ok && ja.dnDiferente) {
var ka = e().bocas(L, ba).filter(function (kc) { return kc.papel === "saida"; })[0], la = null;
if (ka) f(L.instalacoes && L.instalacoes.trechos).forEach(function (kc) {
if (la || g(kc.dn, 0) < ia) return;
var lc = Math.hypot(kc.p1.x - ka.x, kc.p1.y - ka.y, kc.p1.z - ka.z), mc = Math.hypot(kc.p1.x - ba.x, kc.p1.z - ba.z);
if (lc <= ka.dn / 2000 + 0.02 || (mc <= g((ba.hub || {}).r, 0.12) + 0.01 && Math.hypot(kc.p2.x - kc.p1.x, kc.p2.z - kc.p1.z) > 0.3)) la = kc;
});
if (la && !P._semDesvioDn) {
var ma = Math.hypot(la.p2.x - la.p1.x, la.p2.z - la.p1.z), na = Math.min(0.5, Math.max(0.2, (ma - 0.3) / ma));
var oa = { tipo: "meio", trecho: la.id, x: h(la.p1.x + (la.p2.x - la.p1.x) * na), y: h(la.p1.y + (la.p2.y - la.p1.y) * na), z: h(la.p1.z + (la.p2.z - la.p1.z) * na), sistema: O.sistema || "esgoto", dn: la.dn };
var pa = {}; Object.keys(P).forEach(function (kc) { pa[kc] = P[kc]; }); pa._semDesvioDn = true;
var qa = B(L, M, Q, oa, pa);
if (qa.ok) { qa.opcoes.forEach(function (kc) { kc.avisos.unshift(ja.erro + ": pela NBR 8160 o ramal DN " + ia + " entra no tubo de saída " + la.id + " da caixa por junção — o aparelho precisa de SIFÃO próprio DN " + ia + " (desconector; orce à parte)"); kc.desvioDn = la.id; }); return qa; }
return { ok: false, erro: ja.erro + "; pelo tubo de saída " + la.id + " também não fecha: " + qa.erro, opcoes: [] };
}
return { ok: false, erro: ja.erro + ". Pela NBR 8160 o ramal DN " + ia + " vai a uma caixa com entrada DN " + ia + " (nenhuma no catálogo) ou, com sifão próprio, ao ramal de esgoto: ligue primeiro a saída da caixa e clique no tubo de saída dela", opcoes: [] };
}
else if (!ja.ok) return { ok: false, erro: ja.erro, opcoes: [] };
else { ca = ja.bocas; ea = ca.map(function (kc) { return kc.id; });
var ra = g(ca[0].dn, 0);
if (ra > ia && N.tipo === "conector") { _ = ra; fa = "o ramal sai do aparelho no DN " + ia + " e segue no DN " + ra + ", o da entrada da caixa " + i(ba.id) + ": ponha a ampliação (anel/adaptador) no ponto do aparelho — a rede não a deduz nem a conta; nenhuma redução na caixa"; }
else if (ra > ia) { _ = ra; fa = "o ramal chega à caixa " + i(ba.id) + " no DN " + ra + ", o da entrada dela"; }
if (f(ja.puladas).length) fa = (fa ? fa + "; " : "") + "a " + f(ja.puladas).map(function (kc) { return String(kc.id).replace("entrada", "entrada "); }).join(", ") + " (DN " + ja.puladas[0].dn + ") é menor que o ramal DN " + ia + " e foi pulada";
if (P.entradaId != null) { var sa = ca.filter(function (kc) { return String(kc.id) === String(P.entradaId); }); if (sa.length) ca = sa; } }
}
var ta = null, ua = null, va = 0.15;
var wa = null, xa = null, ya = N.tipo === "peca" && N.id != null ? f(L && L.instalacoes && L.instalacoes.pecas).filter(function (kc) { return String(kc.id) === String(N.id); })[0] : null;
var za = null;
if (ya && W === "esgoto" && /^(caixa_sifonada|ralo_)/.test(String(ya.peca))) {
var Aa = ya.saidaGirada === true || Math.abs(g(ya.rotY, 0)) > j, Ba = g((U.PECAS[ya.peca] || {}).r, 0.05);
var Ca = f(L && L.instalacoes && L.instalacoes.trechos).some(function (kc) { return [kc.p1, kc.p2].some(function (lc) { return Math.hypot(lc.x - ya.x, lc.z - ya.z) <= Ba + 0.06; }); });
var Da = P.saidaRot != null ? g(P.saidaRot, 0) : (!Aa && !Ca ? Math.round(Math.atan2(-(O.z - ya.z), O.x - ya.x) / (Math.PI / 4)) * (Math.PI / 4) : null);
if (Da != null && (!Aa || P.saidaRot != null)) {
var Ea = {}; Object.keys(ya).forEach(function (kc) { Ea[kc] = ya[kc]; }); Ea.rotY = h(Da); Ea.saidaGirada = true; ya = Ea;
L = JSON.parse(JSON.stringify(L)); f(L.instalacoes && L.instalacoes.pecas).forEach(function (kc) { if (String(kc.id) === String(ya.id)) { kc.rotY = ya.rotY; kc.saidaGirada = true; } });
za = { op: "instAlterar", id: ya.id, rotY: ya.rotY, saidaGirada: true };
} else if (!Aa) { var Fa = {}; Object.keys(ya).forEach(function (kc) { Fa[kc] = ya[kc]; }); Fa.saidaGirada = true; ya = Fa; }
}
if (ya && W === "esgoto" && /^(caixa_sifonada|ralo_)/.test(String(ya.peca)) && (ya.saidaGirada === true || Math.abs(g(ya.rotY, 0)) > j)) {
var Ga = U.PECAS[ya.peca] || {}, Ha = g(String(ya.dn || Ga.dn || "").split("x").pop(), 0) || 50, Ia = g(ya.rotY, 0);
var Ja = Math.cos(Ia), Ka = -Math.sin(Ia), La = g(Ga.r, 0.05), Ma = P._yToco != null ? P._yToco : h(g(ya.y, 0) - g(Ga.h, 0.1) + Ha / 2000 + 0.01);
var Na = e() ? e().bocas(L, ya).filter(function (kc) { return kc.papel === "saida"; })[0] : null;
if (Na) { Ha = g(Na.dn, Ha); if (P._yToco == null) Ma = Na.y; }
var Oa = g(U.inclinacaoMinima ? U.inclinacaoMinima("esgoto", Ha) : null, 2) / 100;
var Pa = 0.15, Qa = Na ? { x: Na.x, y: Ma, z: Na.z } : { x: h(ya.x + Ja * La), y: Ma, z: h(ya.z + Ka * La) }, Ra = { x: h(Qa.x + Ja * Pa), y: h(Ma - Oa * Pa), z: h(Qa.z + Ka * Pa) };
xa = { op: "trecho", id: "lgcx" + (P.seq || (++p) + "-") + "toco", sistema: "esgoto", material: "pvc_esgoto", dn: Ha, p1: Qa, p2: Ra };
N = { tipo: "ponta", x: Ra.x, y: Ra.y, z: Ra.z, sistema: "esgoto", dn: Ha }; _ = Ha;
var Sa = O.x - Ra.x, Ta = O.z - Ra.z;
if (Sa * Ja + Ta * Ka < 0) {
var Ua = -Ka, Va = Ja; if (Sa * Ua + Ta * Va < 0) { Ua = -Ua; Va = -Va; }
var Wa = 0.15, Xa = 0.15, Ya = (Ja + Ua) * Math.SQRT1_2, Za = (Ka + Va) * Math.SQRT1_2;
var _a = { x: h(Ra.x + Ya * Wa), y: h(Ra.y - Oa * Wa), z: h(Ra.z + Za * Wa) }, $a = { x: h(_a.x + Ua * Xa), y: h(_a.y - Oa * Xa), z: h(_a.z + Va * Xa) };
wa = [{ op: "trecho", id: xa.id + "2", sistema: "esgoto", material: "pvc_esgoto", dn: Ha, p1: Ra, p2: _a },
{ op: "trecho", id: xa.id + "3", sistema: "esgoto", material: "pvc_esgoto", dn: Ha, p1: _a, p2: $a }];
N = { tipo: "ponta", x: $a.x, y: $a.y, z: $a.z, sistema: "esgoto", dn: Ha };
}
}
var ab = { id: "c", sistema: W, dn: _ || g(N.dn, 0), x: N.x, y: N.y, z: N.z };
if (N.parede) ab.parede = N.parede;
var bb = { estrategias: P.estrategias || (W === "esgoto" ? ["piso", "forro"] : ["parede", "piso", "forro"]), prefixo: o + (P.seq || (++p) + "-"), dn: {}, terreo: P.terreo !== false,
tracadoParcial: false };
if (xa || P._quedaMin) bb.quedaMin = 0.006;
var cb = N.famInst != null ? String(N.famInst) : "A";
if (_ > 0) bb.dn[cb + ":c"] = _;
var db = null;
if (W === "esgoto" && O.tipo === "meio" && O.trecho) {
var eb = f(L && L.instalacoes && L.instalacoes.trechos).filter(function (kc) { return String(kc.id) === String(O.trecho); })[0];
if (eb) {
var fb = eb.p1.y >= eb.p2.y ? eb.p1 : eb.p2, gb = fb === eb.p1 ? eb.p2 : eb.p1, Ya = gb.x - fb.x, Za = gb.z - fb.z, hb = Math.hypot(Ya, Za);
if (hb > 1e-6) {
Ya /= hb; Za /= hb;
var ib = -Za, jb = Ya; if ((N.x - O.x) * ib + (N.z - O.z) * jb < 0) { ib = -ib; jb = -jb; }
var kb = null; try { kb = T.obstaculosDoBim(L, M); } catch (kc) { kb = null; }
var lb = g(eb.dn, 100), mb = Math.max(0.15, (lb + _) / 2000 + 0.10), nb = g(U.inclinacaoMinima ? U.inclinacaoMinima("esgoto", _ || 40) : null, 2) / 100;
var ob = { x: h(O.x), y: h(O.y), z: h(O.z) }, Wa = mb * Math.SQRT2, pb = 0;
var qb = (N.x - fb.x) * Ya + (N.z - fb.z) * Za, rb = (ob.x - fb.x) * Ya + (ob.z - fb.z) * Za, sb = qb + mb;
if (sb > rb + 0.01 && sb <= hb - 0.15) {
var tb = sb / hb; pb = sb - rb;
ob = { x: h(fb.x + Ya * sb), y: h(fb.y + (gb.y - fb.y) * tb), z: h(fb.z + Za * sb) };
}
var ub = null, vb = [];
[1, -1].forEach(function (kc) {
if (ub) return;
var lc = { x: h(ob.x - Ya * mb + kc * ib * mb), y: 0, z: h(ob.z - Za * mb + kc * jb * mb) };
lc.y = Math.ceil((ob.y + nb * Math.hypot(lc.x - ob.x, lc.z - ob.z)) * 10000 - 1e-6) / 10000;
var mc = m(L, kb, lc, ob, _ || 40, eb.id, P);
if (mc) vb.push((kc > 0 ? "do lado de A " : "do outro lado ") + mc); else ub = lc;
});
if (!ub) return { ok: false, erro: "a entrada a 45° no tubo " + i(eb.id) + " não cabe: " + vb.join("; ") + " — escolha outro ponto do tubo (mais longe da parede) ou ligue numa ponta/caixa", opcoes: [] };
db = { J: ob, P: ub, deslocJ: pb };
O = { tipo: "ponto", x: ub.x, y: ub.y, z: ub.z, sistema: O.sistema, dn: _, trecho: O.trecho };
}
}
}
var wb = {}; wb[W] = q(O, W);
var xb = g(P.piso, g(N.y, 0));
var yb = { aparelhos: [{ id: cb, aparelho: i(N.aparelho), grupo: "1", conectores: [ab] }], pecas: [], destinos: wb, grupos: [{ id: "1", piso: xb }], piso: xb,
obstaculos: T.obstaculosDoBim(L, M), parametros: bb, opsModelo: f(P.opsModelo) };
var zb = T.propor(yb);
if (ca) {
var Ab = g(U.inclinacaoMinima ? U.inclinacaoMinima("esgoto", _ || 40) : null, 2) / 100, Bb = zb;
var Cb = e().yMinEntrada(L, ba, _ || 40);
function tentaBoca(kc, lc) {
var mc = JSON.parse(JSON.stringify(kc)); mc.y = h(lc);
var nc = { x: h(mc.x + mc.dir.x * va), y: h(mc.y + Ab * va), z: h(mc.z + mc.dir.z * va) };
wb[W] = q({ tipo: "ponto", id: ba.id, x: nc.x, y: nc.y, z: nc.z, dn: _ }, W); yb.destinos = wb;
var oc = T.propor(yb); return f(oc.opcoes).length ? { r: oc, boca: mc, P: nc } : { r: oc };
}
for (var Db = 0; Db < ca.length && !ta; Db++) {
var Eb = ca[Db].y, Fb = Math.min(Eb, Cb), Gb = tentaBoca(ca[Db], Fb);
zb = Gb.r; if (!Gb.boca) continue;
var Hb = tentaBoca(ca[Db], Eb), Ib = Hb.boca ? Hb : Gb;
if (!Hb.boca) { var Jb = Fb, Kb = Eb; while (Kb - Jb > 0.01) { var Lb = (Kb + Jb) / 2, Mb = tentaBoca(ca[Db], Lb); if (Mb.boca) { Jb = Lb; Ib = Mb; } else Kb = Lb; } }
zb = Ib.r; ta = { boca: Ib.boca, P: Ib.P };
}
var Nb = Math.max(0, e().limiteRebaixo(ba) - g(ba.rebaixo, 0));
function tentaRebaixo(kc) {
var lc = t(L, ba, kc), mc = e().entradasLivres(lc.estado, lc.pk, N, ia); if (!mc.ok) return null;
var nc = e().yMinEntrada(lc.estado, lc.pk, ia), oc = tentaBoca(mc.bocas[0], Math.min(mc.bocas[0].y, nc));
return oc.boca ? { t: oc, b0: mc.bocas[0], yM: nc } : null;
}
if (!ta && ca.length && Nb > 0.001 && tentaRebaixo(Nb)) {
var Ob = 0, Pb = Nb, Qb = tentaRebaixo(Nb), Rb = Nb;
while (Pb - Ob > 0.005) { var Sb = (Ob + Pb) / 2, Tb = tentaRebaixo(Sb); if (Tb) { Pb = Sb; Qb = Tb; Rb = Sb; } else Ob = Sb; }
Rb = h(Math.ceil(Rb * 200) / 200); Qb = tentaRebaixo(Rb) || Qb;
var Ub = Qb.b0.y, Vb = Math.min(Qb.b0.y, Qb.yM), Wb = Qb.t;
while (Ub - Vb > 0.01) { var Xb = (Ub + Vb) / 2, Yb = tentaBoca(Qb.b0, Xb); if (Yb.boca) { Vb = Xb; Wb = Yb; } else Ub = Xb; }
var Zb = s(L, M, ba, Rb);
if (Zb.ops) { zb = Wb.r; ta = { boca: Wb.boca, P: Wb.P }; ua = { dd: Rb, ops: Zb.ops }; }
}
if (!ta && ca.length) {
var _b = e().yMinEntrada(L, ba, ia);
return { ok: false, erro: "a entrada da " + i((U.PECAS[ba.peca] || {}).nome).toLowerCase() + " " + ba.id + " não fecha: a mais baixa acima do fecho hídrico fica na cota " + _b.toFixed(3).replace(".", ",") + " m" +
(Nb > 0.001 ? " e nem com o corpo " + Math.round(Nb * 100) + " cm mais fundo (o prolongador de catálogo)" : " e esta caixa não tem prolongador com insumo no catálogo") + " o ramal chega com a declividade mínima — " +
(zb.descartadas && zb.descartadas[0] ? zb.descartadas[0].motivo : "sem altura") + ". Use caixa mais alta, suba o ramal ou ligue noutra caixa", opcoes: [], descartadas: zb.descartadas, pendencias: zb.pendencias };
}
if (!ta) return { ok: false, erro: "nenhuma entrada livre da " + i((U.PECAS[ba.peca] || {}).nome).toLowerCase() + " " + ba.id + " fecha a rota: " + (zb.descartadas && zb.descartadas[0] ? zb.descartadas[0].motivo : (Bb.descartadas && Bb.descartadas[0] ? Bb.descartadas[0].motivo : "sem altura")), opcoes: [], descartadas: zb.descartadas, pendencias: zb.pendencias };
}
var $b = O.tipo === "peca" && O.id != null ? f(L && L.instalacoes && L.instalacoes.pecas).filter(function (kc) { return String(kc.id) === String(O.id); })[0] : null;
var ac = $b ? U.PECAS[$b.peca] : null;
if (W === "esgoto" && ac && !ca && !f(zb.opcoes).length) {
var bc = g($b.y, 0) - g(ac.prof, 0) + g(_, 40) / 2000 + 0.02, cc = 0.02;
for (var dc = g(O.y, 0) - cc; dc >= bc && !f(zb.opcoes).length; dc -= cc) {
var ec = {}; Object.keys(O).forEach(function (kc) { ec[kc] = O[kc]; }); ec.y = h(dc);
wb[W] = q(ec, W); yb.destinos = wb;
zb = T.propor(yb);
}
}
if (xa) f(zb.opcoes).forEach(function (kc) {
var lc = f(kc.ops).filter(function (Gc) { return Gc.op === "trecho" && Math.abs(Gc.p1.x - N.x) + Math.abs(Gc.p1.z - N.z) < 1e-3 && Math.abs(Gc.p1.x - Gc.p2.x) + Math.abs(Gc.p1.z - Gc.p2.z) < 1e-3 && Gc.p2.y < Gc.p1.y - 0.001; })[0];
var mc = g(ya.y, 0) - g((U.PECAS[ya.peca] || {}).prof, 0.3) + g(xa.dn, 50) / 2000 + 0.02;
if (!lc) { kc.toco = JSON.parse(JSON.stringify(xa)); return; }
var nc = xa.p1.y - xa.p2.y, oc = lc.p2.y;
if (Na) {
var pc = lc.p1.y - lc.p2.y, qc = Math.max(0, e().limiteRebaixo(ya) - g(ya.rebaixo, 0)), rc = h(Math.min(pc, qc)), sc = b("BimInstArr", "./biminstarr.js");
kc.toco = JSON.parse(JSON.stringify(xa));
if (!(rc >= 0.001)) { if (pc > 0.001) kc.avisos.push("a caixa " + i(ya.id) + " não tem prolongamento no catálogo para descer: a saída desce " + (pc * 100).toFixed(1).replace(".", ",") + " cm logo depois dela"); return; }
var tc = s(L, M, ya, rc);
if (!tc.ops) { kc.avisos.push("a caixa " + i(ya.id) + " não pôde descer (" + tc.erro + "): a saída desce logo depois dela"); return; }
kc.rebaixoOps = tc.ops;
kc.toco.p1.y = h(kc.toco.p1.y - rc); kc.toco.p2.y = h(kc.toco.p2.y - rc);
var uc = pc - rc, vc = b("HidNormas", "./hidnormas.js"), wc = null; try { wc = vc && vc.tabela ? vc.tabela("es8160.declividade_maxima") : null; } catch (Gc) { wc = null; }
var xc = wc && wc.linhas && wc.linhas[0] ? g(wc.linhas[0].valor, 0) / 100 : 0, yc = Math.hypot(kc.toco.p2.x - kc.toco.p1.x, kc.toco.p2.z - kc.toco.p1.z);
if (uc > 1e-4 && xc > 0 && yc > 0 && ((kc.toco.p1.y - kc.toco.p2.y) + uc) / yc <= xc + 1e-9) { kc.toco.p2.y = h(kc.toco.p2.y - uc); uc = 0; }
var zc = uc > 1e-4 && xc > 0 ? f(kc.ops).filter(function (Gc) { return Gc.op === "trecho" && Gc !== lc && Math.abs(Gc.p1.x - lc.p2.x) + Math.abs(Gc.p1.z - lc.p2.z) + Math.abs(Gc.p1.y - lc.p2.y) < 1e-3; })[0] : null;
var Ac = zc ? Math.hypot(zc.p2.x - zc.p1.x, zc.p2.z - zc.p1.z) : 0;
var Bc = !wa && zc && yc > 0 && Ac > 0 && Math.abs((zc.p2.x - zc.p1.x) / Ac - (kc.toco.p2.x - kc.toco.p1.x) / yc) + Math.abs((zc.p2.z - zc.p1.z) / Ac - (kc.toco.p2.z - kc.toco.p1.z) / yc) < 2e-3;
if (Bc && (kc.toco.p1.y - zc.p2.y) / (yc + Ac) <= xc + 1e-9) {
var Cc = (kc.toco.p1.y - zc.p2.y) / (yc + Ac), Dc = h(kc.toco.p1.y - Cc * yc); kc.toco.p2.y = Dc; zc.p1 = { x: zc.p1.x, y: Dc, z: zc.p1.z }; uc = 0;
} else if (zc && Ac > 0.05 && (zc.p1.y + uc - zc.p2.y) / Ac <= xc + 1e-9) { zc.p1 = { x: zc.p1.x, y: h(zc.p1.y + uc), z: zc.p1.z }; uc = 0; }
if (uc <= 1e-4) kc.ops = kc.ops.filter(function (Gc) { return Gc !== lc; }); else lc.p1 = { x: lc.p1.x, y: h(lc.p1.y - rc), z: lc.p1.z };
kc.avisos.push("o corpo da caixa " + i(ya.id) + " desceu " + (rc * 100).toFixed(1).replace(".", ",") + " cm com o prolongador (grelha no piso acabado; o prolongador entra no orçamento); os tubos ligados nela desceram junto");
return;
}
var Ec = wa ? Math.max(0, wa[0].p1.y - wa[wa.length - 1].p2.y) : 0;
if (oc + Ec + nc < mc) { kc.toco = JSON.parse(JSON.stringify(xa)); return; }
var Fc = JSON.parse(JSON.stringify(xa)); Fc.p1.y = h(oc + Ec + nc); Fc.p2.y = h(oc + Ec); kc.toco = Fc;
kc.ops = kc.ops.filter(function (Gc) { return Gc !== lc; });
});
var fc = O.tipo === "meio" ? null : null, gc = null;
var hc = zb.opcoes.map(function (kc) {
var lc = kc.ops.filter(function (Nc) { return Nc.op === "trecho" || Nc.op === "acessorio"; }).filter(function (Nc) { return !(Nc.op === "acessorio"); });
if (V === "pluvial") lc.forEach(function (Nc) { if (Nc.op === "trecho") { Nc.sistema = "pluvial"; Nc.material = U.SISTEMAS.pluvial.material; } });
var mc = [];
if (db) {
lc.push({ op: "trecho", id: bb.prefixo + "j45", sistema: V, material: (lc[lc.length - 1] || {}).material || "pvc_esgoto", dn: _ || g((lc[lc.length - 1] || {}).dn, 40), p1: db.P, p2: db.J });
var nc = Math.hypot(db.J.x - db.P.x, db.J.z - db.P.z), oc = nc > 0.01 ? G(lc, db.J, { x: (db.J.x - db.P.x) / nc, z: (db.J.z - db.P.z) / nc }, L, M, [N.famInst], (db.P.y - db.J.y) / nc, [O.trecho]) : null;
if (oc) lc = oc.ops;
mc = r(L, O.trecho, db.J);
} else if (O.tipo === "meio" && O.trecho) {
var pc = null; lc.forEach(function (Nc) { if (Nc.op === "trecho" && Math.hypot(Nc.p2.x - O.x, Nc.p2.z - O.z) < 0.05) pc = Nc.p2; });
mc = r(L, O.trecho, pc || O);
}
if (N.tipo === "meio" && N.trecho) mc = mc.concat(r(L, N.trecho, N));
var qc = null, rc = null;
if (xa) {
var sc = kc.toco || JSON.parse(JSON.stringify(xa)), tc = null;
if (P.ventilar !== false && /^caixa_sifonada/.test(String(ya.peca))) { try { tc = F(L, M, ya, sc, bb.prefixo, g(P.piso, 0), lc); } catch (Nc) { tc = null; if (typeof process !== "undefined" && process.env && process.env.HID_DEBUG) console.log("vent:", Nc); } }
var uc = wa ? JSON.parse(JSON.stringify(wa)) : null, vc = uc ? uc[0] : null, wc = uc ? uc[uc.length - 1] : null;
if (wc) {
vc.p1 = { x: sc.p2.x, y: sc.p2.y, z: sc.p2.z };
if (vc !== wc) { vc.p2.y = h(sc.p2.y - (wa[0].p1.y - wa[0].p2.y)); wc.p1 = { x: vc.p2.x, y: vc.p2.y, z: vc.p2.z }; }
var xc = lc.filter(function (Nc) { return Nc.op === "trecho" && Math.abs(Nc.p1.x - wc.p2.x) + Math.abs(Nc.p1.z - wc.p2.z) < 1e-3; });
var yc = xc.filter(function (Nc) { return !lc.some(function (Oc) { return Oc !== Nc && Oc.op === "trecho" && Math.abs(Oc.p2.x - Nc.p1.x) + Math.abs(Oc.p2.z - Nc.p1.z) + Math.abs(Oc.p2.y - Nc.p1.y) < 1e-3; }); })[0] || xc[0];
if (yc) wc.p2 = { x: yc.p1.x, y: yc.p1.y, z: yc.p1.z };
var zc = n(vc === wc ? [sc, vc] : [sc, vc, wc], Oa, Ha, i(ya.id));
if (!zc) {
if (!gc) { try { gc = T.obstaculosDoBim(L, M); } catch (Nc) { gc = null; } }
[vc, wc].forEach(function (Nc) { if (zc || !Nc) return; var Oc = m(L, gc, Nc.p1, Nc.p2, Ha, null, P); if (Oc) zc = "a perna lateral da caixa " + i(ya.id) + " (a saída de costas para o destino) " + Oc; });
}
if (zc) return { invalida: zc };
}
if (!uc) {
var Ac = lc.filter(function (Nc) { return Nc.op === "trecho" && Nc.p1 && Nc.p2 && Math.abs(Nc.p1.x - sc.p2.x) + Math.abs(Nc.p1.z - sc.p2.z) + Math.abs(Nc.p1.y - sc.p2.y) < 1e-3 && Math.hypot(Nc.p2.x - Nc.p1.x, Nc.p2.z - Nc.p1.z) > 0.01; })[0];
var Bc = g(U.inclinacaoMinima ? U.inclinacaoMinima("esgoto", g(sc.dn, 50)) : null, 2) / 100;
var Cc = n(Ac ? [sc, Ac] : [sc], Bc, g(sc.dn, 50), i(ya.id), ["a saída", "o 1º horizontal depois da saída"]);
if (Cc) return { invalida: Cc };
}
var Dc = uc ? [sc].concat(uc) : [sc];
if (tc) { lc = Dc.concat(lc).concat(tc.ops.slice(2)); qc = tc.aviso; rc = tc.no; } else lc = Dc.concat(lc);
}
if (za) { lc = [JSON.parse(JSON.stringify(za))].concat(lc); kc.avisos = f(kc.avisos); kc.avisos.push("a saída da " + i((U.PECAS[ya.peca] || {}).nome).toLowerCase() + " " + ya.id + " foi virada para o lado da ligação (a peça girou " + Math.round(ya.rotY * 180 / Math.PI) + "°)"); }
if (ta) {
var Ec = ta.boca.x - ta.P.x, Fc = ta.boca.z - ta.P.z, Gc = Math.hypot(Ec, Fc);
var Hc = Gc > 0.01 ? G(lc, ta.P, { x: Ec / Gc, z: Fc / Gc }, L, M, [N.famInst], (ta.P.y - ta.boca.y) / Gc, null, ta.boca) : null;
if (Hc) { lc = Hc.ops; if (Hc.P) ta.P = Hc.P; kc.avisos = f(kc.avisos); kc.avisos.push("a chegada na caixa " + i(ba.id) + " foi alinhada com a boca por um desvio a 45° (sem joelho 90° no horizontal)"); }
}
if (ta) lc.push({ op: "trecho", id: bb.prefixo + "boca", sistema: V, material: (lc[lc.length - 1] || {}).material || "pvc_esgoto", dn: _ || g(ta.boca.dn, 40), p1: ta.P, p2: { x: ta.boca.x, y: ta.boca.y, z: ta.boca.z } });
lc = H(lc, f(L && L.instalacoes && L.instalacoes.trechos).filter(function (Nc) { return String(Nc.id) !== String(O.trecho) && String(Nc.id) !== String(N.trecho); }));
if (rc) {
var Ic = [], Jc = null;
lc.forEach(function (Nc) {
if (Nc.op !== "trecho" || Nc.sistema === "ventilacao") { Ic.push(Nc); return; }
var Oc = Nc.p2.x - Nc.p1.x, Pc = Nc.p2.y - Nc.p1.y, Qc = Nc.p2.z - Nc.p1.z, Rc = Oc * Oc + Pc * Pc + Qc * Qc, Sc = Rc > 0 ? ((rc.x - Nc.p1.x) * Oc + (rc.y - Nc.p1.y) * Pc + (rc.z - Nc.p1.z) * Qc) / Rc : -1;
var Tc = { x: Nc.p1.x + Oc * Sc, y: Nc.p1.y + Pc * Sc, z: Nc.p1.z + Qc * Sc };
if (Sc > 0.01 && Sc < 0.99 && Math.hypot(Tc.x - rc.x, Tc.y - rc.y, Tc.z - rc.z) < 0.003) {
Ic.push(Nc); Jc = Nc.id;
} else Ic.push(Nc);
});
if (Jc) Ic.forEach(function (Nc) { if (Nc.op === "trecho" && Nc.sistema === "ventilacao" && Math.hypot(Nc.p1.x - rc.x, Nc.p1.y - rc.y, Nc.p1.z - rc.z) < 0.003) { Nc.continua = "p1"; Nc.tomada = Jc; } });
lc = Ic;
}
var Kc = kc.avisos.slice(); if (da) Kc.push(da); if (qc) Kc.push(qc); if (db && db.deslocJ > 0.005) Kc.push("a junção no tubo " + i(O.trecho) + " andou " + (db.deslocJ * 100).toFixed(0) + " cm a jusante do ponto clicado: a junção a 45° é a favor do fluxo, o ramal tem de chegar de montante dela"); if (ta) Kc.push("entra na " + ta.boca.id.replace("entrada", "entrada ") + " (DN " + ta.boca.dn + ") da caixa " + i(ba.id)); if (ta && fa) Kc.push(fa);
if (ua) Kc.push("o corpo da caixa " + i(ba.id) + " desceu " + (ua.dd * 100).toFixed(1).replace(".", ",") + " cm com o prolongador para a entrada ficar acima do fecho hídrico; os tubos ligados nela desceram junto");
var Lc = f(ua && ua.ops).concat(f(kc.rebaixoOps)).concat(mc.concat(lc)), Mc = v(S, Lc);
return { estrategia: kc.estrategia, nome: kc.nome, ops: Lc, rebaixoB: ua ? ua.dd : 0, comprimento: Mc.comprimento, comprimentoProlongamento: Mc.prolongamento, comprimentoVentilacao: Mc.ventilacao, comprimentoRota: kc.comprimento, avisos: Kc, boca: ta ? ta.boca : null, rebaixo: kc.rebaixoOps ? true : false };
});
var ic = hc.filter(function (kc) { return kc && kc.invalida; });
if (ic.length) { hc = hc.filter(function (kc) { return kc && !kc.invalida; }); zb.descartadas = ic.map(function (kc) { return { motivo: kc.invalida }; }).concat(f(zb.descartadas)); }
if (!hc.length && xa && O.y != null && g(O.y, 0) > xa.p2.y - 0.005) return { ok: false, erro: "a saída da caixa " + i(ya.id) + " (cota " + xa.p2.y.toFixed(2).replace(".", ",") + " m) fica abaixo do ponto de chegada (cota " + g(O.y, 0).toFixed(2).replace(".", ",") + " m): o esgoto não sobe — ligue a caixa mais a jusante (onde o tubo está mais fundo) ou direto na caixa de inspeção", opcoes: [], descartadas: zb.descartadas, pendencias: zb.pendencias };
if (!hc.length) return { ok: false, erro: (zb.descartadas[0] ? zb.descartadas[0].motivo : (zb.pendencias[0] ? zb.pendencias[0].motivo : "nenhuma rota fechou")), opcoes: [], descartadas: zb.descartadas, pendencias: zb.pendencias };
var jc = null; if (za || (ya && P.saidaRot != null)) jc = [0, 1, 2, 3, 4, 5, 6, 7].map(function (kc) { return h(kc * Math.PI / 4); });
return { ok: true, opcoes: hc, descartadas: zb.descartadas, pendencias: zb.pendencias, entradasB: ea, saidaRot: ya && (za || P.saidaRot != null) ? ya.rotY : null, ladosSaida: jc };
}
var C = { dn: 50, alto: 2.2, alcance: 2.5, jaTem: 1.0, subida: 0.12 };
function D(L, M, N, O) {
var P = E; for (var Q = 0; Q <= 24; Q++) { var R = Q / 24, S = [L.x + (M.x - L.x) * R, L.y + (M.y - L.y) * R, L.z + (M.z - L.z) * R];
for (var T = 0; T <= 24; T++) { var U = T / 24, V = [N.x + (O.x - N.x) * U, N.y + (O.y - N.y) * U, N.z + (O.z - N.z) * U]; P = Math.min(P, Math.hypot(S[0] - V[0], S[1] - V[1], S[2] - V[2])); } }
return P;
}
var E = 1e9;
function F(L, M, N, O, P, Q, R) {
var S = d(); if (!O || !S) return null;
var T = f(L && L.instalacoes && L.instalacoes.trechos).some(function (ma) {
return ma.sistema === "ventilacao" && [ma.p1, ma.p2].some(function (na) { return Math.hypot(na.x - N.x, na.z - N.z) <= C.jaTem; });
});
if (T) return null;
var U = { x: h((O.p1.x + O.p2.x) / 2), y: h((O.p1.y + O.p2.y) / 2), z: h((O.p1.z + O.p2.z) / 2) };
var V = JSON.parse(JSON.stringify(O)), W = JSON.parse(JSON.stringify(O)); V.p2 = U; W.id = O.id + "-2"; W.p1 = U;
var X = f(R).filter(function (ma) { return ma && ma.op === "trecho" && ma.id !== O.id; }).concat(f(L && L.instalacoes && L.instalacoes.trechos));
var Y = []; try { Y = c().volumesFamilias ? c().volumesFamilias(L, M) : []; } catch (ma) { Y = []; }
function Z(ma, na) { var oa = c(); return !oa.tuboEmVolume || Y.every(function (pa) { return !oa.tuboEmVolume(pa, ma, na, C.dn / 2000, [], 0); }); }
function _(ma, na) { return Z(ma, na) && X.every(function (oa) { if (!oa.p1 || !oa.p2) return true; var pa = [oa.p1, oa.p2].some(function (qa) { return Math.hypot(qa.x - ma.x, qa.y - ma.y, qa.z - ma.z) < 0.02; }); return pa || D(ma, na, oa.p1, oa.p2) >= (g(oa.dn, 50) + C.dn) / 2000 + 0.01; }); }
var $ = null; try { $ = S.obstaculosDoBim(L, M); } catch (ma) { $ = null; }
var aa = [], ba = h(U.y + C.subida);
f($ && $.paredes).forEach(function (ma) {
var na = ma.p2.x - ma.p1.x, oa = ma.p2.z - ma.p1.z, pa = na * na + oa * oa; if (!(pa > 1e-9)) return;
var qa = Math.max(0, Math.min(1, ((U.x - ma.p1.x) * na + (U.z - ma.p1.z) * oa) / pa)), ra = { x: ma.p1.x + na * qa, z: ma.p1.z + oa * qa }, sa = Math.hypot(ra.x - U.x, ra.z - U.z);
if (sa <= C.alcance) aa.push({ d: sa, F: ra, id: ma.id });
});
aa.sort(function (ma, na) { return ma.d - na.d; });
var ca = null;
aa.forEach(function (ma) {
if (ca) return;
var na = { x: U.x, y: ba, z: U.z }, oa = { x: h(ma.F.x), y: h(ba + 0.01 * ma.d), z: h(ma.F.z) }, pa = { x: oa.x, y: Math.max(h(g(Q, 0) + C.alto), h(oa.y + 0.3)), z: oa.z };
if (_({ x: U.x, y: U.y + 0.03, z: U.z }, na) && _(na, oa) && _(oa, pa)) ca = ma;
});
var da = h(g(Q, 0) + C.alto), ea = (P || "lgv") + "vent", fa = [V, W];
var ga = { op: "trecho", sistema: "ventilacao", material: "pvc_esgoto", dn: C.dn };
function ha(ma, na, oa, pa) { var qa = {}; Object.keys(ga).forEach(function (ra) { qa[ra] = ga[ra]; }); qa.id = ea + ma; qa.p1 = na; qa.p2 = oa; if (pa) Object.keys(pa).forEach(function (ra) { qa[ra] = pa[ra]; }); fa.push(qa); }
var ia = { x: U.x, y: ba, z: U.z };
ha("0", U, ia);
var ja = U.x, ka = U.z;
if (ca && ca.d > 0.03) { var la = { x: h(ca.F.x), y: h(ba + 0.01 * ca.d), z: h(ca.F.z) }; ha("1", ia, la); ia = la; ja = la.x; ka = la.z; }
ha("2", ia, { x: ja, y: Math.max(da, h(ia.y + 0.3)), z: ka }, { continua: "p2" });
return { ops: fa, no: U, aviso: ca ? "ventilação DN " + C.dn + " da caixa " + N.id + " sobe na parede " + ca.id + " (" + (ca.d * 100).toFixed(0) + " cm) até +" + C.alto.toFixed(2).replace(".", ",") + " m — continuar até o terminal ou a coluna de ventilação"
: "ventilação DN " + C.dn + " da caixa " + N.id + ": nenhuma parede a menos de " + C.alcance.toFixed(1).replace(".", ",") + " m com caminho livre de outros tubos — a coluna sobe ao lado da caixa; confira" };
}
function G(L, M, N, O, P, Q, R, S, T) {
function U(Ja) { return Math.ceil(Ja * 10000 - 1e-6) / 10000; }
var V = L.filter(function (Ja) { return Ja.op === "trecho"; }), W = 0.002;
function X(Ja, Ka) { return Math.abs(Ja.x - Ka.x) + Math.abs(Ja.z - Ka.z) <= W && Math.abs(Ja.y - Ka.y) <= 0.01; }
function Y(Ja) { var Ka = Ja.p2.x - Ja.p1.x, La = Ja.p2.z - Ja.p1.z, Ma = Math.hypot(Ka, La); return Ma > 0.005 ? { x: Ka / Ma, z: La / Ma, L: Ma } : null; }
var Z = [], _ = M;
for (var $ = 0; $ < 8; $++) {
var aa = V.filter(function (Ja) { return Z.indexOf(Ja) < 0 && X(Ja.p2, _); })[0];
if (!aa || !Y(aa)) break;
Z.push(aa); _ = aa.p1;
}
if (!Z.length) return null;
var ba = Y(Z[0]), ca = Math.SQRT1_2 - 1e-6;
if (ba.x * N.x + ba.z * N.z > 0.999) {
var da = Z[1] ? Y(Z[1]) : null; if (!da || da.x * ba.x + da.z * ba.z >= ca) return null;
}
var ea = c(), fa = g(ea && ea.inclinacaoMinima ? ea.inclinacaoMinima(Z[0].sistema || "esgoto", g(Z[0].dn, 40)) : null, 0) / 100;
for (var ga = 0; ga < Z.length; ga++) {
var ha = Z[ga].p1, ia = M.x - ha.x, ja = M.z - ha.z, ka = ia * N.x + ja * N.z, la = Math.abs(ia * -N.z + ja * N.x), ma = ka - la;
if (ma < -1e-6 || la < 0.01) continue;
ma = Math.max(0, ma);
var na = { x: h(M.x - N.x * ma), z: h(M.z - N.z * ma) }, oa = Math.hypot(na.x - ha.x, na.z - ha.z); if (oa < 0.05) continue;
var pa = { x: (na.x - ha.x) / oa, z: (na.z - ha.z) / oa };
var qa = V.filter(function (Ja) { return Z.indexOf(Ja) < 0 && X(Ja.p2, ha); })[0], ra = qa ? Y(qa) : null;
if (ra && ra.x * pa.x + ra.z * pa.z < ca) continue;
var sa = oa + ma, ta = ha.y, ua = M.y; if (ua > ta + 1e-6) continue;
var va = Math.max(g(R, (ta - ua) / sa), fa), wa = T ? Math.hypot(T.x - M.x, T.z - M.z) : 0, xa = T ? U(Math.max(ua, T.y + va * wa)) : ua;
var ya = { x: na.x, y: U(xa + va * ma), z: na.z }, za = { x: M.x, y: xa, z: M.z }; if ((ta - ya.y) / oa < va - 1e-4) continue;
var Aa = [{ a: ha, b: ya, sistema: Z[0].sistema }];
if (ma > 0.005) Aa.push({ a: ya, b: za, sistema: Z[0].sistema });
var Ba = typeof a !== "undefined" && a.HidMao ? a.HidMao : (typeof window !== "undefined" ? window.HidMao : null);
if (Ba && Ba._int && Ba._int.colide) { var Ca = Ba._int.colide(O, P, Aa, Z[0].dn, f(S), Q); if (Ca) continue; }
var Da = [], Ea = Z[0];
Aa.forEach(function (Ja, Ka) { var La = JSON.parse(JSON.stringify(Ea)); La.id = Ea.id + (Ka ? "-al" + Ka : "-al"); La.p1 = { x: Ja.a.x, y: Ja.a.y, z: Ja.a.z }; La.p2 = { x: Ja.b.x, y: Ja.b.y, z: Ja.b.z }; delete La.comprimento; Da.push(La); });
var Fa = Z.slice(0, ga + 1), Ga = L.indexOf(Fa[Fa.length - 1]);
var Ha = L.filter(function (Ja) { return Fa.indexOf(Ja) < 0; });
var Ia = Math.min(Math.max(0, Ha.indexOf(L[Ga - 1]) + 1), Ha.length);
Array.prototype.splice.apply(Ha, [Ia, 0].concat(Da));
return { ops: Ha, trocados: Fa.length, s: ma, P: za };
}
return null;
}
function H(L, M) {
var N = L.filter(function (_) { return _.op === "trecho"; }), O = true, P = {};
function Q(_) { return h(_.x) + "," + h(_.y) + "," + h(_.z); }
f(M).forEach(function (_) { if (_ && _.p1 && _.p2 && N.indexOf(_) < 0) { P[Q(_.p1)] = 1; P[Q(_.p2)] = 1; } });
while (O) {
O = false;
var R = {}; N.forEach(function (_) { [_.p1, _.p2].forEach(function ($) { var aa = Q($); R[aa] = (R[aa] || 0) + 1; }); });
for (var S = 0; S < N.length && !O; S++) for (var T = 0; T < N.length && !O; T++) {
var U = N[S], V = N[T]; if (S === T || Q(U.p2) !== Q(V.p1) || R[Q(U.p2)] !== 2 || P[Q(U.p2)] || g(U.dn, 0) !== g(V.dn, 0) || U.material !== V.material || U.sistema !== V.sistema) continue;
var W = { x: U.p2.x - U.p1.x, y: U.p2.y - U.p1.y, z: U.p2.z - U.p1.z }, X = { x: V.p2.x - V.p1.x, y: V.p2.y - V.p1.y, z: V.p2.z - V.p1.z };
var Y = Math.hypot(W.x, W.y, W.z), Z = Math.hypot(X.x, X.y, X.z); if (!(Y > 0) || !(Z > 0)) continue;
if (Math.abs(W.x / Y - X.x / Z) + Math.abs(W.y / Y - X.y / Z) + Math.abs(W.z / Y - X.z / Z) > 2e-3) continue;
U.p2 = V.p2; N.splice(T, 1); L.splice(L.indexOf(V), 1); O = true;
}
}
return L;
}
var I = /^(caixa_sifonada|ralo_sifonado)$/;
function J(L, M, N) {
var O = c(), P = b("HidKit", "./hidkit.js"), Q = P && P._int ? P._int : null; if (!O || !N || !L) return null;
var R = f(L.familias).filter(function (Z) { return String(Z.id) === String(N.famInst); })[0] || null;
var S = function (Z) { return Z && Z.calc ? g(Z.calc.base, 0) : null; };
var T = null, U = null;
try { T = Q && Q.ambienteDe ? Q.ambienteDe(L, R ? R : { x: N.x, y: N.y, z: N.z }) : null; } catch (Z) { T = null; }
try { var V = Q && Q.pisoDe && R ? Q.pisoDe(L, M, R, { x: N.x, y: N.y, z: N.z }) : null; if (V && V.ok && isFinite(g(V.y, NaN))) U = g(V.y, 0); } catch (Z) { U = null; }
var W = [];
f(L.instalacoes && L.instalacoes.pecas).forEach(function (Z) {
if (!Z || Z.sistema !== "esgoto" || !I.test(String(Z.peca))) return;
var _ = null; try { _ = Q && Q.ambienteDe ? Q.ambienteDe(L, { x: Z.x, y: Z.y, z: Z.z }) : null; } catch (da) { _ = null; }
var $ = true;
if (T && _) $ = Math.abs(S(T) - S(_)) <= 0.05;
else if (U != null) $ = Math.abs(g(Z.y, 0) - U) <= 0.30;
if (!$) return;
var aa = e() ? e().bocas(L, Z) : [], ba = aa.filter(function (da) { return da.papel === "entrada"; }), ca = !ba.length || ba.some(function (da) { return !da.ocupada; });
W.push({ pk: Z, dist: Math.hypot(Z.x - N.x, Z.z - N.z), mesmoAmbiente: !!(T && _ && String(T.id) === String(_.id)), livre: ca });
});
if (!W.length) return null;
var X = f(L.ambientes).length > 0;
W.sort(function (Z, _) { return (X ? (_.mesmoAmbiente ? 1 : 0) - (Z.mesmoAmbiente ? 1 : 0) : 0) || (_.livre ? 1 : 0) - (Z.livre ? 1 : 0) || Z.dist - _.dist; });
var Y = W[0]; return { pk: Y.pk, dist: h(Y.dist), mesmoAmbiente: Y.mesmoAmbiente, livre: Y.livre, candidatas: W.length };
}
var K = { VERSAO: 1, caixaMaisPerto: J, tocoLateral: x, bate45: m, unirColineares: H, ligar: z, seguirTubo: u, metragem: v, medirOpcoes: w, destino: q, dividir: r, opsRebaixo: s, _quedaToco: n };
a.HidLigar = K;
if (typeof module !== "undefined" && module.exports) module.exports = K;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
