/*RA:b09818157ca5d6314819d130bc14d624:daad3c46fe7d0f2de4d887f9d8cec242*/
(function (a) {
"use strict";
function b(U, V) { if (a[U]) return a[U]; if (typeof require === "function") { try { return require(V); } catch (W) { } } return null; }
var c = b("MadEngPranchas", "./madengpranchas.js"), d = c && c._p, e = d && d.I;
var f = function () { return b("MadT5Saidas", "./madt5saidas.js"); }, g = function () { return b("MadEngSaidas", "./madengsaidas.js"); };
var h = "#c00000", i = 8;
var j = { P: "PL", VP: "VP", VS: "VS", MF: "MF", RP: "RP" };
var k = { PL: "pilar", VP: "viga principal", VS: "viga secundária (caibro)", MF: "mão-francesa", RP: "ripa" };
function l(U) { return Array.isArray(U) ? U : []; }
function m(U, V) { return e.br(U, V); }
function n(U, V) { var W = Math.pow(10, V == null ? 3 : V); return Math.round(U * W) / W; }
function o(U) { return Math.round(U * 1000); }
function p(U) {
var V = f().pecasMembros(U), W = d.desenhaveis(V), X = {}, Y = {}, Z = { res: U, pecasM: V };
V.forEach(function (_) { X[_.id] = _; });
l(U.t5.membros).forEach(function (_) { Y[_.id] = _; });
W.forEach(function (_) { var $ = X[_.id]; _.g = $.g; _.prefixo = j[$.g]; _.m = Y[_.id] || null; });
Z.pcs = W; Z.marcas = d.marcar(W);
Z.grupo = function () { var _ = Array.prototype.slice.call(arguments); return W.filter(function ($) { return _.indexOf($.g) >= 0; }); };
Z.pilares = Z.grupo("P"); Z.fonteTodos = l(U.fonte && U.fonte.pecas);
Z.pend = {}; l(U.auditoria && U.auditoria.achados).forEach(function (_) { if (_.peca) Z.pend[_.peca] = _.mensagem; });
W.forEach(function (_) { _.marca = Z.marcas.porId[_.id]; });
return Z;
}
function q(U, V) {
var W = []; U.forEach(function (X) { var Y = n(X.p0[V], 3); if (W.indexOf(Y) < 0) W.push(Y); });
W.sort(function (X, Y) { return X - Y; });
return W.map(function (X, Y) { return { v: X, nome: V === 0 ? String(Y + 1) : String.fromCharCode(65 + Y) }; });
}
function r(U) { return U.g === "VP" ? "MAD-PRINCIPAL" : (U.g === "MF" ? "MAD-OCULTA" : (U.g === "RP" ? "MAD-FINA" : "MAD-PECA")); }
function s(U) { return String(Math.round(U * 100)); }
function t(U, V) { return Math.abs(V - 0) < 1e-6 ? U.Hh : U.Hl; }
function u(U, V, W) {
var X = U.D, Y = U.geo.area, Z = d.caixaPontos(V), _ = Z.x1 - Z.x0, $ = Z.y1 - Z.y0;
var aa = [Y.x + 4, Y.y + 18, Y.x + Y.w * (W.fw || 0.62), Y.y + Y.h - 2], ba = W.mx || 40, ca = W.my || 40;
var da = e.escolher([20, 25, 30, 40, 50, 75, 100], function (ia) { var ja = 1000 / ia; return _ * ja + 2 * ba <= aa[2] - aa[0] && $ * ja + 2 * ca <= aa[3] - aa[1]; }), ea = 1000 / da;
var fa = aa[0] + ba, ga = aa[1] + ca, ha = d.planoXY(ea, fa, ga, Z.x0, Z.y1);
e.tituloVista(X, Y.x + 4, Y.y + 2, W.tit, "ESC 1:" + da);
return { f3: ha, s: ea, esc0: da, cx: Z, caixa: [fa, ga, fa + _ * ea, ga + $ * ea], disp: aa };
}
function v(U) {
var V = U.D, W = U.d, X = V.E.T, Y = U.geo.area, Z = U.res, _ = Z.t5.info, $ = Z.t5.params, aa = (Z.ligacoesT5 && Z.ligacoesT5.ligacoes) || {}, ba = 12;
var ca = u(U, W.pcs, { tit: "PLANTA - PILARES, VIGAS PRINCIPAIS, CAIBROS, RIPAS E MÃOS-FRANCESAS", fw: 0.62 }), da = ca.f3, ea = ca.s, fa = ca.caixa;
if (_.encostado) {
var ga = 0.2, ha = _.ladoEnc === "alto" ? _.xa - ga : _.xb, ia = da([ha, _.zN + 0.3, 0]), ja = da([ha + ga, _.z0 - 0.3, 0]);
V.ret(ia[0], ia[1], ja[0] - ia[0], ja[1] - ia[1], "MAD-CONTEXTO"); V.hachura(ia[0], ia[1], ja[0] - ia[0], ja[1] - ia[1], 2.4, "MAD-CONTEXTO");
}
var ka = { RP: 0, VS: 1, MF: 2, VP: 3, P: 4 }, la = d.desenharLista(V, U, W.pcs.slice().sort(function (ya, za) { return ka[ya.g] - ka[za.g]; }), da, r);
d.eixosEmPlanta(U, da, q(W.pilares, 0), q(W.pilares, 1), fa, ba);
var ma = V.raioBalao("1"), na = [_.xa].concat(_.linhas).concat([_.xb]), oa = [_.z0].concat(_.zP).concat([_.zN]), pa = fa[3] + ba + 2 * ma + 2, qa = fa[2] + ba + 2 * ma + 2;
na = na.filter(function (ya, za) { return za === 0 || Math.abs(ya - na[za - 1]) > 1e-6; });
if (na.length > 1) V.cadeia(na.map(function (ya) { return [da([ya, 0, 0])[0], pa]; }), -6, na.slice(1).map(function (ya, za) { return s(ya - na[za]); }), { semExt: true });
if (oa.length > 1) V.cadeia(oa.map(function (ya) { return [qa, da([0, ya, 0])[1]]; }).reverse(), 6, oa.slice(1).map(function (ya, za) { return s(ya - oa[za]); }).reverse(), { semExt: true });
V.cota(fa[0], fa[3] + ba + 2 * ma + 14, fa[2], fa[3] + ba + 2 * ma + 14, -3, s(_.xb - _.xa), { semExt: true });
V.cota(qa + 14, fa[1], qa + 14, fa[3], -3, s(_.zN - _.z0), { semExt: true });
d.rotular(U, la.filter(function (ya) { return ya.pc.g === "VP"; }), X.marca, { umaPorMarca: true, raio: 30 });
d.rotular(U, la.filter(function (ya) { return ya.pc.g === "P"; }), X.marca, { umaPorMarca: true, raio: 30 });
d.rotular(U, la.filter(function (ya) { return ya.pc.g === "MF"; }), X.marcaDensa, { umaPorMarca: true, raio: 60 });
d.rotular(U, la.filter(function (ya) { return ya.pc.g === "VS"; }), X.marcaDensa, { umaPorMarca: true, raio: 70 });
d.rotular(U, la.filter(function (ya) { return ya.pc.g === "RP"; }), X.marcaDensa, { umaPorMarca: true, raio: 90 });
var ra = Y.x + Y.w * 0.66, sa = Y.y + 18;
var ta = [{ tipo: "ret", cam: "MAD-PRINCIPAL", t: "viga principal VP" }, { tipo: "ret", cam: "MAD-PECA", t: "pilar PL e viga secundária (caibro) VS" }, { tipo: "ret", cam: "MAD-OCULTA", t: "mão-francesa MF (tracejada: abaixo das vigas)" }];
if (_.ripa) ta.push({ tipo: "ret", cam: "MAD-FINA", t: "ripa RP (acima dos caibros)" });
if (_.encostado) ta.push({ tipo: "ret", cam: "MAD-CONTEXTO", t: "parede/viga existente (fora do escopo)" });
ta.push({ tipo: "ret", cam: "MAD-PEND", t: "peça com pendência da auditoria (vermelho)" });
var ua = d.legenda(V, ra, sa, ta, X.nota * 0.9), va = sa + ua + 6, wa = [];
wa.push("Pergolado " + (_.encostado ? "ENCOSTADO numa parede/viga existente (lado " + (_.ladoEnc === "alto" ? "alto" : "baixo") + ")" : "LIVRE (dois alinhamentos de pilares)") + ": vão " + m(_.vao, 2) + " m (caibros) x comprimento " + m(_.comp, 2) + " m (vigas principais); " + _.nPilares + " pilares, " + _.nCaibros + " caibros (máx. " + m(Z.t5.params.sCaibro * 100, 0) + " cm)" + (_.ripa ? ", " + _.ripa.n + " ripas a " + m(_.ripa.s * 100, 0) + " cm" : "") + ".");
wa.push($.comCob ? "Cobertura leve (" + ($.cobertura && $.cobertura.tipo) + ") inclinada " + d.pct(_.incl) + ", área " + m(_.areaCob, 1) + " m²; vão e fixação da placa: do fabricante." : "Sem cobertura: só sombreamento (ripado).");
wa.push("Mão-francesa de " + m(_.mfD, 2) + " m nas duas direções" + (_.encostado ? " (só no plano das vigas principais: a parede trava a direção dos caibros)" : "") + ", ponta APARADA a >= 10 mm do pilar e da viga/caibro: a carga passa só por chapa interna e pinos (detalhes na folha E03).");
if (_.encostado && aa.parede) wa.push("Ligação na parede: estribo de aço (chapa interna t = 8 mm em fenda no caibro) + " + (aa.parede.chumbadores ? aa.parede.chumbadores.n + " chumbadores químicos M" + o(aa.parede.chumbadores.d) : "chumbadores") + " por caibro. A capacidade da parede e do substrato é do RT: reações no detalhe da folha E03.");
var xa = va + 4 + V.textos(ra, va + 4, wa, X.nota * 0.9, { wmax: Y.x + Y.w - ra - 3 }) + 2;
d.tabMarcas(U, ra, xa + 4, ["PL", "VP", "VS", "MF", "RP"].filter(function (ya) { return W.pcs.some(function (za) { return za.prefixo === ya; }); }), "QUADRO DE MARCAS", 150);
return { escala: "1:" + ca.esc0 };
}
function w(U, V, W, X, Y, Z, _, $, aa) {
var ba = U.D, ca = W === "xz" ? function (oa) { return [oa[0], oa[2]]; } : function (oa) { return [oa[1], oa[2]]; }, da = [], ea = [0], fa = 11;
V.forEach(function (oa) { e.caixaPeca(oa).cantos.forEach(function (pa) { var qa = ca(pa); da.push(qa[0]); ea.push(qa[1]); }); });
var ga = Math.min.apply(null, da), ha = Math.max.apply(null, da), ia = Math.min.apply(null, ea), ja = Math.max.apply(null, ea);
var ka = e.escolher([20, 25, 30, 40, 50, 75, 100, 150], function (oa) { return (ha - ga) * 1000 / oa + aa[0] + aa[1] <= Z && (ja - ia) * 1000 / oa + aa[2] + aa[3] + fa <= _; }), la = 1000 / ka;
var ma = function (oa) { var pa = ca(oa); return [X + aa[0] + (pa[0] - ga) * la, Y + fa + aa[2] + (ja - pa[1]) * la]; };
e.tituloVista(ba, X, Y, $, "ESC 1:" + ka);
var na = ma([ga, ga, 0])[1]; ba.linha(X + aa[0] - 6, na, X + aa[0] + (ha - ga) * la + 6, na, "MAD-CONTEXTO");
ba.hachura(X + aa[0] - 6, na, (ha - ga) * la + 12, 3, 1.6, "MAD-CONTEXTO");
return { f3: ma, esc: ka, s: la, x0: ga, x1: ha, z0: ia, z1: ja, gY: na, xL: X + aa[0], xR: X + aa[0] + (ha - ga) * la, topY: ma([0, 0, ja])[1] };
}
function x(U) {
var V = U.D, W = U.d, X = U.geo.area, Y = V.E.T, Z = U.res, _ = Z.t5.info, $ = _.zP[0], aa = 1e-6;
var ba = (X.h - 6) / 2, ca = X.w * 0.70, da = [30, 30, 30, 34];
var ea = W.pcs.filter(function (Da) { return (Da.g === "P" || Da.g === "VS" || (Da.g === "MF" && Da.m && Da.m.sub === "MX")) ? Math.abs(Da.p0[1] - $) < aa : (Da.g === "VP" || Da.g === "RP"); });
var fa = w(U, ea, "xz", X.x + 4, X.y + 2, ca, ba, "ELEVAÇÃO FRONTAL (PLANO X - ALTURA), EIXO " + q(W.pilares, 1)[0].nome, da), ga = fa.f3;
var ha = d.desenharLista(V, U, ea, ga, r);
var ia = W.pcs.filter(function (Da) { return Da.g === "P" || Da.g === "VP" || (Da.g === "MF" && Da.m && Da.m.sub === "MZ"); });
var ja = w(U, ia, "yz", X.x + 4, X.y + 2 + ba + 6, ca, ba, "ELEVAÇÃO LATERAL (PLANO Z - ALTURA)", da), ka = ja.f3;
var la = d.desenharLista(V, U, ia, ka, r);
d.rotular(U, ha.filter(function (Da) { return Da.pc.g === "P" || Da.pc.g === "VP" || Da.pc.g === "VS"; }), Y.marcaDensa, { umaPorMarca: true, raio: 30 });
d.rotular(U, ha.filter(function (Da) { return Da.pc.g === "MF"; }), Y.marcaDensa, { umaPorMarca: true, raio: 30 });
d.rotular(U, la.filter(function (Da) { return Da.pc.g === "P" || Da.pc.g === "VP"; }), Y.marcaDensa, { umaPorMarca: true, raio: 30 });
d.rotular(U, la.filter(function (Da) { return Da.pc.g === "MF"; }), Y.marcaDensa, { umaPorMarca: true, raio: 30 });
var ma = ga([0, 0, 0]), na = ga([0, 0, _.Hh]), oa = ga([_.vao, 0, 0]), pa = ga([_.vao, 0, _.Hl]), qa = ga([_.xa, 0, 0])[0], ra = ga([_.xb, 0, 0])[0];
V.cota(ma[0], ma[1], na[0], na[1], (ma[0] - qa) + 12, s(_.Hh), { semExt: false });
V.cota(oa[0], oa[1], pa[0], pa[1], -((ra - oa[0]) + 12), s(_.Hl), { semExt: false });
var sa = [_.xa].concat(_.linhas).concat([_.xb]); sa = sa.filter(function (Da, Ea) { return Ea === 0 || Math.abs(Da - sa[Ea - 1]) > 1e-6; });
V.cadeia(sa.map(function (Da) { return [ga([Da, 0, 0])[0], fa.gY]; }), -9, sa.slice(1).map(function (Da, Ea) { return s(Da - sa[Ea]); }), { semExt: false });
V.nivel(ma[0] - 28, ma[1] + 0.2, "±0,00", 1, ' data-nivel="1"');
V.nivel(na[0] - 30, na[1] - 0.2 + 4, "+" + m(_.Hh, 2), 1, ' data-nivel="1"');
V.nivel(pa[0] + 22, pa[1] + 4, "+" + m(_.Hl, 2), 1, ' data-nivel="1"');
var ta = fa.xL + 8, ua = fa.topY - 14;
V.linha(ta, ua, ta + 20, ua, "MAD-FINA"); V.linha(ta + 20, ua, ta + 20, ua + 20 * _.incl * (_.Hh > _.Hl ? 1 : -1), "MAD-FINA"); V.linha(ta, ua, ta + 20, ua + 20 * _.incl * (_.Hh > _.Hl ? 1 : -1), "MAD-PECA");
V.texto(ta + 24, ua + 1.5, "i = " + d.pct(_.incl) + " (" + m(Math.atan(_.incl) * 180 / Math.PI, 1) + "°), caimento para o lado " + (_.Hh > _.Hl ? "baixo (X = " + m(_.vao, 2) + " m)" : "alto"), Y.nota, {});
var va = [_.z0].concat(_.zP).concat([_.zN]);
V.cadeia(va.map(function (Da) { return [ka([0, Da, 0])[0], ja.gY]; }), -9, va.slice(1).map(function (Da, Ea) { return s(Da - va[Ea]); }), { semExt: false });
var wa = ka([0, _.z0, 0]), xa = ka([0, _.z0, _.Hh]), ya = ka([0, _.zN, 0]), za = ka([0, _.zN, _.Hl]);
V.cota(wa[0], wa[1], xa[0], xa[1], 12, s(_.Hh) + " (lado alto)", { semExt: false });
V.cota(ya[0], ya[1], za[0], za[1], -12, s(_.Hl) + " (lado baixo)", { semExt: false });
var Aa = X.x + ca + 12, Ba = [], Ca = W.pcs.filter(function (Da) { return Da.g === "MF"; })[0];
Ba.push("Níveis em metros, cotas em centímetros. Pé-direito de " + m(_.Hh, 2) + " m no lado alto e " + m(_.Hl, 2) + " m no lado baixo (inclinação " + d.pct(_.incl) + (Z.t5.params.comCob ? ", cobertura leve" : ", só ripado") + ").");
Ba.push("Balanço do caibro " + m(Z.t5.params.balCaibro, 2) + " m e da viga principal " + m(Z.t5.params.balViga, 2) + " m; caibros a no máximo " + m(Z.t5.params.sCaibro * 100, 0) + " cm.");
Ba.push("Mãos-francesas: projeção de " + m(_.mfD, 2) + " m do pilar" + (Ca ? ", seção " + Ca.secao.b * 100 + "x" + Ca.secao.h * 100 + " cm" : "") + ", pontas aparadas (peça desenhada = a aparada; o eixo de cálculo vai ao pilar e à viga). Base rotulada: a fundação recebe só força, sem momento.");
Ba.push("Frontal: caibros VS e mãos-francesas MF no alinhamento " + q(W.pilares, 1)[0].nome + "; vigas principais e ripas em seção. Lateral: os caibros e as ripas aparecem na planta (E01) e na frontal.");
V.textos(Aa, X.y + 8, Ba, Y.nota * 0.9, { wmax: X.x + X.w - Aa - 3 });
return { escala: "1:" + fa.esc + " e 1:" + ja.esc };
}
function y(U, V, W) {
var X = V.centroGrupo || {}, Y = V.nc > 1 ? 2 * (X.a || 0) * 1000 : null, Z = W.h * 1000, _ = Y == null ? Z / 2 : (Z - Y) / 2;
return { nome: U, d: V.d * 1000, a1: V.nr > 1 ? V.a1 * 1000 : null, a2: Y, a3: V.a3 * 1000, a3c: V.a3 * 1000, a4t: _, a4c: _, alfa: V.alfa == null ? Math.PI / 2 : V.alfa, n: V.n, nc: V.nc, nr: V.nr, eta: V.eta, ok: V.ok !== false };
}
function z(U) {
var V = !(U.n > 0), W = Math.round((U.a1 || 0) * 1000), X = Math.round((U.a3 || 0) * 1000), Y = U.nc > 1 && U.centroGrupo ? Math.round(2 * U.centroGrupo.a * 1000) : 0, Z = [], _ = [], $, aa;
if (!V) { for (aa = 0; aa < U.nr; aa++) Z.push(X + aa * W); for ($ = 0; $ < U.nc; $++) _.push(($ - (U.nc - 1) / 2) * Y); }
return { xr: Z, zc: _, a1: W, a3: X, a2: Y, L: Math.round((U.comprimento || 0) * 1000), d: Math.round(U.d * 1000) };
}
function A(U, V, W) { return V.n > 0 ? d.esp2(y(U, V, W)) : "grupo RECUSADO pelo cálculo (n = 0)"; }
function B(U) { return U.xr.length * U.zc.length; }
function C(U, V, W, X) { (U.reg.pinos = U.reg.pinos || []).push({ cod: U.cod, rot: V, desenhados: W, esperado: X }); }
function D(U, V, W) {
return function (X, Y) {
var Z = z(V.pn), _ = z(W.pn), $ = U.gap, aa = Math.round(V.S.h * 1000), ba = Math.round(W.S.h * 1000), ca = Math.max(aa, ba), da = U.chW, ea = 36, fa = 0, ga = 0, ha = Math.max(Z.L, 300), ia = Math.max(_.L, 300);
var ja = d.vista(X, Y, { x0: -ha - ea, x1: $ + ia + ea, z0: -ca / 2, z1: ca / 2 }, [14, 14, 14, 24], [5, 10, 20, 25, 50]), ka = function (na) { return -Z.L + na; }, la = function (na) { return $ + _.L - na; };
ja.fundo(-ha - ea, -aa / 2, ha + ea, aa); ja.mad(-ha - ea, -aa / 2, ha + ea, aa, { horiz: true }); ja.vis(-ha - ea, -aa / 2, ha + ea, aa, "MAD-PECA");
ja.fundo($, -ba / 2, ia + ea, ba); ja.mad($, -ba / 2, ia + ea, ba, { horiz: true }); ja.vis($, -ba / 2, ia + ea, ba, "MAD-PECA");
ja.oc(-Z.L, -da / 2, Z.L, da); ja.oc($, -da / 2, _.L, da); if ($ > 0) ja.aco(0, -da / 2, $, da);
Z.xr.forEach(function (na) { Z.zc.forEach(function (oa) { ja.pino(ka(na), oa, Z.d, true); fa++; }); }); _.xr.forEach(function (na) { _.zc.forEach(function (oa) { ja.pino(la(na), oa, _.d, true); ga++; }); });
C(U, V.rot, fa, V.pn.n); C(U, W.rot, ga, W.pn.n);
if (Z.xr.length) ja.cadH([-Z.L].concat(Z.xr.map(ka)).concat([0]), -ca / 2, -6, [String(Z.a3)].concat(Z.xr.slice(1).map(function () { return String(Z.a1); })).concat([String(Z.L - Z.xr[Z.xr.length - 1])]), { semExt: true });
var ma = ja.k * (ha + $ + ia + 2 * ea) < 130;
if (_.xr.length) ja.cadH([$].concat(_.xr.map(la).reverse()).concat([$ + _.L]), -ca / 2, ma ? -12 : -6, [String(_.L - _.xr[_.xr.length - 1])].concat(_.xr.slice(1).map(function () { return String(_.a1); })).concat([String(_.a3)]), { semExt: true });
if ($ > 0) ja.ch(0, $, ca / 2, 9, String($), { semExt: false });
ja.tx(-ha - ea + 4, ca / 2 + 5, V.rot + (fa ? " (" + fa + " pinos Ø" + Z.d + ")" : " (0)"), null, { al: "L" }); if (ma) ja.tx($ + ia + ea - 4, ca / 2 + 5 + 3.8 / ja.k, W.rot + (ga ? " (" + ga + " pinos Ø" + _.d + ")" : " (0)"), null, { al: "D" }); else ja.tx($ + 6, ca / 2 + 5, W.rot + (ga ? " (" + ga + " pinos Ø" + _.d + ")" : " (0)"), null, { al: "L" });
if ($ > 0) ja.bal($ / 2, da / 2, 0, -12, 1); if (Z.xr.length) ja.bal(ka(Z.xr[0]), Z.zc[0], -12, -14, 2);
return ja;
};
}
function E(U, V) {
return function (W, X) {
var Y = z(V.pn), Z = Math.round(V.S.b * 1000), _ = Math.round(V.S.h * 1000), $ = U.chW, aa = d.vista(W, X, { x0: -20, x1: Z + 20, z0: -_ / 2, z1: _ / 2 }, [18, 18, 8, 14], [5, 10, 20]);
aa.fundo(0, -_ / 2, Z, _); aa.mad(0, -_ / 2, Z, _, { horiz: true }); aa.aco(Z / 2 - i / 2, -$ / 2, i, $);
Y.zc.forEach(function (ba) { aa.fundo(-12, ba - Y.d / 2, Z + 24, Y.d); aa.vis(-12, ba - Y.d / 2, Z + 24, Y.d, "MAD-LIG"); aa.ret(-12, ba - 15, 12, 30, "MAD-LIG"); aa.ret(Z, ba - 15, 12, 30, "MAD-LIG"); aa.eixoH(-18, Z + 18, ba); });
aa.ch(0, Z, _ / 2, 5, String(Z), { semExt: true }); aa.cv(_ / 2, -_ / 2, 0, -6, String(_), { semExt: true }); aa.ch(Z / 2 - i / 2, Z / 2 + i / 2, -_ / 2, -5, String(i), { semExt: true });
if (Y.zc.length > 1) aa.cv(Y.zc[1], Y.zc[0], Z, 6, String(Y.a2), { semExt: true });
return aa;
};
}
function F(U) {
return function (V, W) {
var X = d.vista(V, W, { x0: 0, x1: U.L, z0: -U.W / 2, z1: U.W / 2 }, [14, 14, 10, 18], [5, 10, 20, 25, 50]), Y = [];
X.acoV(0, -U.W / 2, U.L, U.W);
U.furos.forEach(function (aa) { X.furo(aa.x, aa.z, aa.d + 1, true); if (Y.indexOf(aa.x) < 0) Y.push(aa.x); });
Y.sort(function (aa, ba) { return aa - ba; });
var Z = [0].concat(Y).concat([U.L]), _ = []; for (var $ = 0; $ + 1 < Z.length; $++) _.push(String(Math.round(Z[$ + 1] - Z[$])));
X.cadH(Z, -U.W / 2, -6, _, { semExt: true }); X.cv(U.W / 2, -U.W / 2, 0, -6, String(U.W), { semExt: true }); if (U.cota) X.ch(U.cota[0], U.cota[1], U.W / 2, 5, String(U.cota[1] - U.cota[0]), { semExt: false });
X.tx(U.L / 2, U.W / 2 + 12, "t = " + i + " mm, furos Ø(d + 1)", null, { al: "C" });
return X;
};
}
function G(U, V, W, X, Y, Z) {
var _ = U.D, $ = _.E.T, aa = e.tituloVista(_, V + 1, W + 1, Z.cod + " - " + Z.titulo, null), ba = W + aa, ca = Y - aa - 2, da = Math.round(ca * (Z.fTop || 0.36)), ea = Math.round(ca * (Z.fSub || 0.26)), fa = 6, ga = [], ha = { cod: Z.cod, vistas: [], pinos: Z.reg.pinos };
var ia = [], ja = Z.elevs.length, ka;
for (ka = 0; ka < ja; ka++) ia.push({ v: Z.elevs[ka], r: Z.empilha ? { x: V + 1, y: ba + ka * (da / ja), w: X - 2, h: da / ja - 2 } : { x: V + 1 + ka * (X / ja), y: ba, w: X / ja - 2, h: da } });
for (ka = 0; ka < Z.subs.length; ka++) ia.push({ v: Z.subs[ka], r: { x: V + 1 + ka * (X / Z.subs.length), y: ba + da + 2, w: X / Z.subs.length - 2, h: ea } });
ia.forEach(function (na) {
var oa = na.r, pa = na.v.fn(U, { x: oa.x, y: oa.y + fa, w: oa.w, h: oa.h - fa });
_.texto(oa.x + 0.5, oa.y + 3.4, na.v.t + " - ESC 1:" + pa.esc, $.nota, { peso: 0.12, attr: ' data-vista="1"' }); ha.vistas.push({ t: na.v.t, esc: pa.esc }); if (ga.indexOf(pa.esc) < 0) ga.push(pa.esc);
});
var la = ba + da + ea + 5, ma = _.textos(V + 1, la, Z.notas, $.nota * 0.92, { wmax: X - 3 });
if (la + ma > W + Y + 0.5) U.avisos.push("Folha " + U.rotulo + ": a nota de " + Z.cod + " passa do painel (" + Math.round(la + ma - W) + " > " + Math.round(Y) + " mm).");
U.cels.push(ha); return ga;
}
function H(U, V) { var W = Infinity; l(U.aparo && U.aparo.folgas).forEach(function (X) { if (V.test(X.contra) && X.folga_mm < W) W = X.folga_mm; }); return isFinite(W) ? "Folga mínima medida no modelo aparado: " + m(W, 1) + " mm (>= 10 mm)." : "Folga de projeto: 10 mm."; }
function I(U, V, W, X, Y, Z, _) {
var $ = V.chapa;
var aa = [{ t: U.cod + " - " + U.titulo + ": " + (V.descricao || "") },
"1 - chapa interna de aço t = " + i + " mm, " + U.chW + " mm de largura, em fenda nas duas peças; 2 - " + Y.n + " pinos inox A4 Ø" + Math.round(Y.d * 1000) + " em " + W.rot + " e " + Z.n + " pinos Ø" + Math.round(Z.d * 1000) + " em " + X.rot + " (esquema em linha: posição e ângulo do encontro nas folhas E01 e E02)" + (U.gap > 0 ? "; 3 - FOLGA CONSTRUTIVA de " + U.gap + " mm entre as peças (cotada): nada encosta, a carga passa só por chapa + pinos; furo da chapa Ø(d + 1)." : "; apoio por contato (sem folga): a viga assenta no topo do pilar e a chapa resiste ao arrancamento e ao cortante."),
"Espaçamentos real | mínimo (mm) - " + W.rot + ": " + A(U.cod, Y, W.S) + "; " + X.rot + ": " + A(U.cod, Z, X.S) + ". Mínimo: " + d.FONTE_MIN + "; conferir o ETA do fabricante.",
d.etaLinha(Y, U.cod + "-pinos-a", "Pinos em " + W.rot + " (Johansen):"), d.etaLinha(Z, U.cod + "-pinos-b", "Pinos em " + X.rot + " (Johansen):")];
if ($) aa.push(d.etaLinha($, U.cod + "-chapa", "Chapa (NBR 8800: bruta, líquida fu/1,35 e esmagamento):"));
(_ || []).forEach(function (ba) { aa.push(ba); });
return aa;
}
function J(U, V, W) { var X = U.L + W + V.L, Y = []; U.xr.forEach(function (Z) { U.zc.forEach(function (_) { Y.push({ x: Z, z: _, d: U.d }); }); }); V.xr.forEach(function (Z) { V.zc.forEach(function (_) { Y.push({ x: X - Z, z: _, d: V.d }); }); }); return Y; }
function K(U, V, W, X) { var Y = z(U.pn), Z = z(V.pn); return { L: Y.L + W + Z.L, W: X, furos: J(Y, Z, W), cota: W > 0 ? [Y.L, Y.L + W] : null }; }
function L(U, V, W, X, Y, Z, _, $, aa) {
var ba = { cod: V, titulo: W, gap: _, chW: $, reg: {} };
ba.elevs = [{ t: "ELEVAÇÃO DO NÓ (folga cotada)", fn: D(ba, Y, Z) }];
ba.subs = [{ t: "CORTE (peça " + Y.rot + ")", fn: E(ba, Y) }, { t: "CHAPA DE AÇO", fn: F(K(Y, Z, _, $)) }];
ba.notas = I(ba, X, Y, Z, Y.pn, Z.pn, aa); return ba;
}
function M(U, V, W) {
var X = V.placaBase, Y = V.pinos, Z = z(Y), _ = X.dimensoes_mm[0], $ = X.espessura_mm, aa = d.FOLGA_PE, ba = Math.max(V.chapa ? V.chapa.largura_mm : 0, 30), ca = Math.round(W.h * 1000), da = Math.round(W.b * 1000), ea = Math.round(X.chumbDiametro_mm || 10), fa = X.total, ga = X.porLado || 2;
var ha = { cod: "N4", titulo: "BASE DO PILAR (PLACA, CHAPA INTERNA, PINOS E CHUMBADORES)", gap: aa, chW: ba, reg: {} };
var ia = $ + aa, ja = ia + Z.L, ka = 50, la = [];
ha.elevs = [{ t: "ELEVAÇÃO DA BASE", fn: function (ma, na) {
var oa = 30, pa = d.vista(ma, na, { x0: -_ / 2 - oa, x1: _ / 2 + oa, z0: -50, z1: ja + 25 }, [14, 30, 10, 16], [5, 10, 20, 25, 50]), qa = 0, ra = _ / 2 - ka;
pa.conc(-_ / 2 - oa, -50, _ + 2 * oa, 50);
pa.fundo(-ca / 2, ia, ca, Z.L); pa.mad(-ca / 2, ia, ca, Z.L, { horiz: false }); pa.vis(-ca / 2, ia, ca, Z.L, "MAD-PECA");
pa.aco(-_ / 2, 0, _, $);
pa.oc(-ba / 2, ia, ba, Z.L); pa.acoV(-ba / 2, $, ba, aa);
[-ra, ra].forEach(function (sa) { pa.fundo(sa - ea / 2, -45, ea, 45 + $ + 10); pa.vis(sa - ea / 2, -45, ea, 45 + $ + 10, "MAD-LIG"); });
Z.xr.forEach(function (sa) { Z.zc.forEach(function (ta) { pa.pino(ta, ja - sa, Z.d, true); qa++; }); });
C(ha, "PL", qa, Y.n);
if (Z.xr.length) pa.cadV([ja].concat(Z.xr.map(function (sa) { return ja - sa; })).concat([ia]), -ca / 2, -8, [String(Z.a3)].concat(Z.xr.slice(1).map(function () { return String(Z.a1); })).concat([String(Z.L - Z.xr[Z.xr.length - 1])]), { semExt: true });
pa.cv(ia, $, ca / 2, 12, String(aa), { semExt: false }); pa.cv($, 0, _ / 2, 8, String($), { semExt: true });
pa.ch(-_ / 2, _ / 2, -2, -10, String(_), { semExt: true });
pa.tx(_ / 2 + 3, -25, "CONCRETO (FUNDAÇÃO)", null, { al: "E" }); pa.bal(-ca / 2, ia + Z.L / 2, -20, 0, 1); pa.bal(0, $ / 2, 0, 0, 2);
return pa;
} }];
ha.subs = [{ t: "PLANTA DA PLACA", fn: function (ma, na) {
var oa = d.vista(ma, na, { x0: -_ / 2, x1: _ / 2, z0: -_ / 2, z1: _ / 2 }, [26, 16, 12, 18], [5, 10, 20, 25, 50]), pa = _ / 2 - ka, qa = 0, ra = [];
oa.aco(-_ / 2, -_ / 2, _, _); oa.mad(-da / 2, -ca / 2, da, ca, { horiz: true }); oa.vis(-da / 2, -ca / 2, da, ca, "MAD-PECA"); oa.aco(-i / 2, -ba / 2, i, ba);
for (var sa = 0; sa < ga; sa++) { var ta = ga > 1 ? -pa + sa * (2 * pa) / (ga - 1) : 0; [-pa, pa].forEach(function (ua) { ra.push([ua, ta]); }); }
ra.forEach(function (ua) { oa.furo(ua[0], ua[1], 22, true); qa++; la.push(ua); });
(ha.reg.chumb = ha.reg.chumb || []).push({ cod: ha.cod, desenhados: qa, esperado: fa });
oa.ch(-_ / 2, _ / 2, _ / 2, 5, String(_), { semExt: true }); oa.cv(_ / 2, -_ / 2, -_ / 2, -6, String(_), { semExt: true }); oa.ch(-_ / 2, -pa, -_ / 2, -5, String(ka), { semExt: true });
if (ga > 1) oa.cv(pa, -pa, _ / 2, 6, String(Math.round(2 * pa)), { semExt: true });
return oa;
} }, { t: "CHAPA INTERNA (peça isolada)", fn: F({ L: Z.L + aa, W: ba, furos: Z.xr.reduce(function (ma, na) { Z.zc.forEach(function (oa) { ma.push({ x: Z.L + aa - na, z: oa, d: Z.d }); }); return ma; }, []), cota: [0, aa] }) }];
ha.notas = [{ t: "N4 - " + V.descricao }, "1 - pilar com chapa interna t = " + i + " mm em fenda no pé e " + Y.n + " pinos inox A4 Ø" + Math.round(Y.d * 1000) + " (esquema da fenda: corte do N1); 2 - placa de base " + _ + "x" + X.dimensoes_mm[1] + "x" + $ + " mm, aço galvanizado a fogo, com a chapa soldada (solda " + (X.solda && X.solda.tipo ? X.solda.tipo : "de filete") + ", eta " + m(X.solda ? X.solda.eta : 0, 3) + "); chumbadores químicos inox A4-70 M" + ea + " x " + fa + " (" + ga + " por lado)." ,
"Folga do pé do pilar acima da placa: " + aa + " mm (padrão RA, a confirmar: o cálculo não a fixa) — pé elevado e drenado. Embutimento e sistema químico do chumbador: pela fundação. Distância do chumbador à borda da placa: " + ka + " mm (braço z = lp - 100 do cálculo); posição ao longo do lado adotada uniforme, a confirmar pelo RT.",
"Espaçamentos real | mínimo (mm): " + A("N4", Y, W) + ". Mínimo: " + d.FONTE_MIN + ".", d.etaLinha(Y, "N4-pinos", "Pinos no pilar (Johansen):"), d.etaLinha(V.chapa, "N4-chapa", "Chapa (NBR 8800):"),
d.etaLinha({ eta: X.chumbadoresVerif && X.chumbadoresVerif.eta, ok: X.chumbadoresVerif && X.chumbadoresVerif.ok }, "N4-chumb", "Chumbadores (NBR 8800, tração + cortante):"), d.etaLinha({ eta: X.flexao && X.flexao.eta, ok: X.flexao && X.flexao.ok }, "N4-placa", "Placa de base à flexão:"),
"Fundação (arrancamento " + m(V.N_tracao_kN, 2) + " kN, compressão " + m(V.N_compressao_kN, 2) + " kN e cortante " + m(V.H_kN, 2) + " kN por pilar): bloco/sapata fora desta verificação, a cargo do RT."];
return ha;
}
function N(U, V, W, X) {
var Y = { cod: "N5", titulo: "CAIBRO SOBRE A VIGA PRINCIPAL (PARAFUSOS A 45°)", gap: 0, chW: 0, reg: {} }, Z = V.porApoio, _ = l(V.lef_mm), $ = o(W.h), aa = o(X.h), ba = o(X.b), ca = o(W.b), da = 8.2, ea = 300, fa = Math.SQRT1_2;
Y.elevs = [{ t: "ELEVAÇÃO (PLANO DO CAIBRO)", fn: function (ga, ha) {
var ia = d.vista(ga, ha, { x0: -Math.max(ba, 220) / 2 - 90, x1: Math.max(ba, 220) / 2 + 90, z0: -aa, z1: $ + 30 }, [14, 14, 14, 20], [5, 10, 20, 25, 50]), ja = 0, ka = ba / 2, la = ea * fa / 2;
ia.fundo(-ka, -aa, ba, aa); ia.mad(-ka, -aa, ba, aa, { horiz: true }); ia.vis(-ka, -aa, ba, aa, "MAD-PRINCIPAL");
ia.fundo(-ka - 90, 0, ba + 180, $); ia.mad(-ka - 90, 0, ba + 180, $, { horiz: true }); ia.vis(-ka - 90, 0, ba + 180, $, "MAD-PECA");
for (var ma = 0; ma < 2; ma++) { var na = ma ? -1 : 1; ia.lin(-na * la, la, na * la, -la, "MAD-LIG"); ia.lin(-na * la + 3, la, na * la + 3, -la, "MAD-LIG"); ja++; }
Y.reg.parafusos = [{ cod: Y.cod, desenhados: ja * (Z / 2), esperado: Z }];
ia.cadV([$, 0, -aa], -ka - 90, -8, [String($), String(aa)], { semExt: false }); ia.ch(-ka, ka, -aa, -6, String(ba), { semExt: true });
ia.bal(0, 0, 0, 0 + 20, 1); ia.tx(ka + 94, $ / 2, "VS (caibro)", null, { al: "E" }); ia.tx(ka + 4, -aa / 2, "VP", null, { al: "E" });
return ia;
} }];
Y.subs = [{ t: "VISTA SUPERIOR DO APOIO", fn: function (ga, ha) {
var ia = d.vista(ga, ha, { x0: -ca / 2 - 40, x1: ca / 2 + 40, z0: -ba / 2 - 20, z1: ba / 2 + 20 }, [18, 18, 10, 16], [5, 10, 20, 25, 50]), ja = Z / 2, ka = 0;
ia.fundo(-ca / 2 - 40, -ba / 2 - 20, ca + 80, ba + 40); ia.vis(-ca / 2 - 40, -ba / 2, ca + 80, ba, "MAD-PRINCIPAL"); ia.vis(-ca / 2, -ba / 2 - 20, ca, ba + 40, "MAD-PECA");
for (var la = 0; la < ja; la++) { var ma = -ca / 2 + ca * (la + 0.5) / ja; ia.furo(ma, 0, da * 3, true); ia.lin(ma - 10, -10, ma + 10, 10, "MAD-LIG"); ia.lin(ma - 10, 10, ma + 10, -10, "MAD-LIG"); ka += 2; }
(Y.reg.pares = Y.reg.pares || []).push({ cod: Y.cod, desenhados: ka, esperado: Z });
ia.ch(-ca / 2, ca / 2, ba / 2 + 20, 6, String(ca), { semExt: true }); ia.cv(ba / 2, -ba / 2, ca / 2 + 40, 6, String(ba), { semExt: true });
return ia;
} }, { t: "PARAFUSO WT-T 8,2 x " + ea, fn: function (ga, ha) {
var ia = d.vista(ga, ha, { x0: 0, x1: ea, z0: -12, z1: 12 }, [14, 14, 14, 16], [5, 10, 20, 25, 50]);
ia.fundo(0, -da / 2, ea, da); ia.vis(0, -da / 2, ea, da, "MAD-LIG"); ia.ret(-8, -9, 8, 18, "MAD-LIG");
ia.ch(0, ea, da / 2, 8, String(ea), { semExt: false }); if (_.length) { ia.ch(ea - _[0], ea, -da / 2, -6, String(_[0]), { semExt: true }); ia.ch(0, _[1] || _[0], -da / 2, -6, String(_[1] || _[0]), { semExt: true }); }
return ia;
} }];
Y.notas = [{ t: "N5 - " + V.descricao }, "1 - " + Z + " parafusos SFS WT-T 8,2 x " + ea + " por apoio (rosca total), a 45° em pares cruzados, comprimento efetivo de rosca " + _.join(" / ") + " mm no caibro e na viga; " + (Z / 2) + " par(es) distribuído(s) na largura do caibro (adotado uniforme, a confirmar pelo RT); o apoio vertical é por contato.",
"Arrancamento " + m(V.arrancamento_kN, 2) + " kN, horizontal " + m(V.horizontal_kN, 2) + " kN, cortante " + m(V.cortante_kN, 2) + " kN; Rax,d = " + m(V.Rax_d, 2) + " kN por parafuso.", d.etaLinha(V, "N5-parafusos", "Parafusos de rosca total (ETA-12/0063):")];
return Y;
}
function O(U, V, W) {
var X = V.pinos, Y = z(X), Z = V.chumbadores || {}, _ = Z.n || 0, $ = Math.round((Z.d || 0.01) * 1000), aa = Math.max(V.chapa ? V.chapa.largura_mm : 0, 30), ba = 10, ca = i, da = o(W.h), ea = Math.max(aa, da), fa = Math.max(aa, 60);
var ga = { cod: "N6", titulo: "CAIBRO NA PAREDE (ESTRIBO E CHUMBADORES)", gap: ba, chW: aa, reg: {} }, ha = [];
for (var ia = 0; ia < _; ia++) ha.push(_ > 1 ? -fa / 2 + fa * (ia + 0.5) / _ : 0);
ga.elevs = [{ t: "ELEVAÇÃO DO ESTRIBO", fn: function (ka, la) {
var ma = 30, na = ba + ca, oa = d.vista(ka, la, { x0: -Y.L - ma, x1: na + 120, z0: -ea / 2 - 10, z1: ea / 2 + 10 }, [14, 14, 14, 22], [5, 10, 20, 25, 50]), pa = 0, qa = 0;
oa.fundo(-Y.L - ma, -da / 2, Y.L + ma, da); oa.mad(-Y.L - ma, -da / 2, Y.L + ma, da, { horiz: true }); oa.vis(-Y.L - ma, -da / 2, Y.L + ma, da, "MAD-PECA");
oa.conc(na, -ea / 2 - 10, 120, ea + 20); oa.oc(-Y.L, -aa / 2, Y.L, aa); oa.aco(0, -aa / 2, ba, aa); oa.aco(ba, -fa / 2, ca, fa);
ha.forEach(function (ra) { oa.fundo(na, ra - $ / 2, 100, $); oa.vis(na, ra - $ / 2, 100, $, "MAD-LIG"); oa.eixoH(na - 10, na + 110, ra); qa++; });
Y.xr.forEach(function (ra) { Y.zc.forEach(function (sa) { oa.pino(-Y.L + ra, sa, Y.d, true); pa++; }); });
C(ga, "VS", pa, X.n); (ga.reg.chumb = ga.reg.chumb || []).push({ cod: ga.cod, desenhados: qa, esperado: _ });
if (Y.xr.length) oa.cadH([-Y.L].concat(Y.xr.map(function (ra) { return -Y.L + ra; })).concat([0]), -da / 2, -6, [String(Y.a3)].concat(Y.xr.slice(1).map(function () { return String(Y.a1); })).concat([String(Y.L - Y.xr[Y.xr.length - 1])]), { semExt: true });
oa.ch(0, ba, da / 2, 8, String(ba), { semExt: false }); oa.tx(na + 4, ea / 2 + 4, "PAREDE / VIGA EXISTENTE", null, { al: "E" }); if (Y.xr.length) oa.bal(-Y.L + Y.xr[0], Y.zc[0], -12, -16, 1); oa.bal(ba + ca / 2, fa / 2, 0, -14, 2);
return oa;
} }];
ga.subs = [{ t: "CORTE (caibro VS)", fn: E(ga, { pn: X, S: W }) }, { t: "CHAPA DO ESTRIBO", fn: F({ L: Y.L + ba + ca, W: aa, furos: Y.xr.reduce(function (ka, la) { Y.zc.forEach(function (ma) { ka.push({ x: la, z: ma, d: Y.d }); }); return ka; }, []), cota: [Y.L, Y.L + ba] }) }];
var ja = V.reacoes || {};
ga.notas = [{ t: "N6 - " + V.descricao }, "1 - " + X.n + " pinos inox A4 Ø" + Math.round(X.d * 1000) + " no caibro e chapa interna t = " + i + " mm em fenda; 2 - placa do estribo fixada à parede por " + _ + " chumbadores químicos M" + $ + " (distribuídos na altura da placa, adotado uniforme, a confirmar pelo RT); folga de " + ba + " mm entre a ponta do caibro e a placa do estribo (adotada).",
"Reações por caibro entregues ao RT: Ry (peso) " + m(ja.Ry_kN, 2) + " kN, Ry (sucção) " + m(ja.RyUp_kN, 2) + " kN, Rx " + m(ja.Rx_kN, 2) + " kN, Rz " + m(ja.Rz_kN, 2) + " kN. A capacidade da parede e do substrato não faz parte desta verificação.",
"Espaçamentos real | mínimo (mm): " + A("N6", X, W) + ".", d.etaLinha(X, "N6-pinos", "Pinos no caibro (Johansen):"), d.etaLinha(V.chapa, "N6-chapa", "Chapa (NBR 8800):"), d.etaLinha({ eta: Z.eta, ok: Z.eta == null ? null : Z.eta <= 1 }, "N6-chumb", "Chumbadores da parede (tração + cortante):")];
return ga;
}
function P(U) {
var V = U.D, W = U.geo.area, X = U.res, Y = X.secoes, Z = (X.ligacoesT5 && X.ligacoesT5.ligacoes) || {}, _ = (X.ligacoesT5 && X.ligacoesT5.multiplicidade) || {}, $ = X.t5.info, aa = [], ba = [];
var ca = function (oa) { return oa && oa.chapa ? oa.chapa.largura_mm : 0; };
if (Z.cabeca) ba.push(L(X, "N1", "CABEÇA DO PILAR X VIGA PRINCIPAL", Z.cabeca, { rot: "PL", S: Y.P, pn: Z.cabeca.pinosPilar }, { rot: "VP", S: Y.VP, pn: Z.cabeca.pinosViga }, 0, Math.max(ca(Z.cabeca), 30)));
if (Z.mfPilarBarra && Z.mfPilarNo) ba.push(L(X, "N2", "MÃO-FRANCESA X PILAR (UMA CHAPA EM CRUZ POR NÓ)", Z.mfPilarNo, { rot: "MF", S: Y.MF, pn: Z.mfPilarBarra.pinos }, { rot: "PL", S: Y.P, pn: Z.mfPilarNo.pinos }, 10, Math.max(ca(Z.mfPilarBarra), ca(Z.mfPilarNo), 30),
[{ t: "Chapa em CRUZ: duas chapas em fenda cruzadas, uma por plano de mão-francesa, no mesmo nó do pilar (" + (_.nosMFPilar || 0) + " nós no pilar, " + (_.pontasMF || 0) + " pontas); o grupo do pilar resiste à resultante das barras do nó. " + H(X, /^pilar/) }, d.etaLinha(Z.mfPilarBarra.chapa, "N2-chapa-mf", "Chapa na mão-francesa (NBR 8800):")]));
if (Z.mfViga) {
var da = L(X, "N3", "MÃO-FRANCESA X VIGA PRINCIPAL" + (Z.mfCaibro && _.mfNoCaibro ? " E CAIBRO" : ""), Z.mfViga, { rot: "MF", S: Y.MF, pn: Z.mfPilarBarra.pinos }, { rot: "VP", S: Y.VP, pn: Z.mfViga.pinos }, 10, Math.max(ca(Z.mfPilarBarra), ca(Z.mfViga), 30), [{ t: H(X, /^viga principal/) }]);
if (Z.mfCaibro && _.mfNoCaibro) {
var ea = { rot: "MF", S: Y.MF, pn: Z.mfPilarBarra.pinos }, fa = { rot: "VS", S: Y.VS, pn: Z.mfCaibro.pinos }, ga = Math.max(ca(Z.mfPilarBarra), ca(Z.mfCaibro), 30), ha = { cod: "N3", gap: 10, chW: ga, reg: da.reg };
da.elevs.push({ t: "ELEVAÇÃO: MF X CAIBRO", fn: D(ha, ea, fa) });
da.notas.push({ t: "MF x caibro VS (" + _.mfNoCaibro + " nós): " + Z.mfCaibro.descricao + " Chapa " + ga + " mm de largura. " + H(X, /^caibro/) }, "Espaçamentos real | mínimo (mm) - VS: " + A("N3", Z.mfCaibro.pinos, Y.VS) + ".", d.etaLinha(Z.mfCaibro.pinos, "N3-pinos-vs", "Pinos no caibro (Johansen):"), d.etaLinha(Z.mfCaibro.chapa, "N3-chapa-vs", "Chapa no caibro (NBR 8800):"));
}
da.empilha = true; da.fTop = 0.56; da.fSub = 0.2; ba.push(da);
}
if (Z.base && Z.base.placaBase) { var ia = M(X, Z.base, Y.P); ia.fTop = 0.5; ia.fSub = 0.3; ba.push(ia); }
if (Z.caibroVP) ba.push(N(X, Z.caibroVP, Y.VS, Y.VP));
if ($.encostado && Z.parede) ba.push(O(X, Z.parede, Y.VS));
var ja = ba.length, ka = ja > 3 ? 2 : 1, la = (W.w - 4 - 2 * 3) / 3, ma = (W.h - 4 - (ka - 1) * 3) / ka;
ba.forEach(function (oa, pa) { aa = aa.concat(G(U, W.x + 2 + (pa % 3) * (la + 3), W.y + 2 + Math.floor(pa / 3) * (ma + 3), la, ma, oa)); U.det.push(oa); });
var na = []; aa.sort(function (oa, pa) { return oa - pa; }).forEach(function (oa) { if (na.indexOf(oa) < 0) na.push(oa); });
return { escala: na.length ? na.map(function (oa) { return "1:" + oa; }).join(" e ") : "INDICADA" };
}
function Q(U) {
var V = (U.ligacoesT5 && U.ligacoesT5.ligacoes) || {}, W = (U.ligacoesT5 && U.ligacoesT5.multiplicidade) || {}, X = l(U.t5.membros), Y = X.filter(function (ba) { return ba.g === "P"; }).length, Z = X.filter(function (ba) { return ba.g === "MF"; }).length, _ = f().gruposDe, $ = [];
function aa(ba, ca, da, ea) {
var fa = V[ba]; if (!fa) return; var ga = _(fa), ha = 0, ia = []; ga.forEach(function (ja) { ha += ja.n; ia.push(ja.nome + ": " + ja.n + " x Ø" + o(ja.pn.d)); });
$.push({ chave: ba, nome: ca, mult: da, porInst: ha, total: da * ha, pinosTxt: ia.join("; ") || "-", chapa: fa.chapa ? i + " x " + fa.chapa.largura_mm : "-", eta: fa.eta, ok: fa.ok !== false });
}
aa("mfPilarBarra", "MF: ponta no pilar (grupo na barra)", W.pontasMF || 2 * Z); aa("mfPilarNo", "Pilar: nó das mãos-francesas (chapa em cruz)", W.nosMFPilar || 0); aa("mfViga", "MF na viga principal", W.mfNaViga || 0); aa("mfCaibro", "MF no caibro", W.mfNoCaibro || 0);
aa("cabeca", "Cabeça do pilar x viga principal", W.cabecas || Y); aa("base", "Base do pilar (grupo no pilar)", W.bases || Y); aa("parede", "Caibro no estribo da parede", W.caibroParede || 0);
return $;
}
function R(U) {
var V = U.D, W = U.d, X = U.geo.area, Y = V.E.T, Z = U.res, _ = W.marcas.tab, $ = (Z.ligacoesT5 && Z.ligacoesT5.ligacoes) || {}, aa = (Z.ligacoesT5 && Z.ligacoesT5.multiplicidade) || {};
var ba = e.tituloVista(V, X.x + 4, X.y + 2, "LISTA DE PEÇAS POR POSIÇÃO", "SEM ESCALA - uma linha por marca; volumes da fonte, sem perdas") + 2;
var ca = [{ t: "MARCA" }, { t: ["PEÇA"], al: "E" }, { t: "QTD" }, { t: ["CLASSE", "(GL)"] }, { t: ["b x h", "(cm)"] }, { t: ["L", "(cm)"] }, { t: ["VOLUME", "UNIT. (m3)"] }, { t: ["VOLUME", "TOTAL (m3)"] }, { t: ["TRATAMENTO", "(NBR 16143)"] }];
var da = 0, ea = 0, fa = _.map(function (ta) {
da += ta.volTot; ea += ta.qtd;
return [{ t: ta.marca, attr: ' data-tab-marca="' + ta.marca + '"' }, { t: k[ta.prefixo] || ta.desc, al: "E" }, { t: String(ta.qtd), attr: ' data-tab-qtd="' + ta.marca + '|' + ta.qtd + '"' }, ta.classe, ta.sec, String(ta.Lcm), m(ta.volUnit, 4), { t: m(ta.volTot, 3), attr: ' data-tab-vol="' + ta.marca + '|' + Math.round(ta.volTot * 1e6) / 1e6 + '"' }, "a definir (RT)"];
});
fa.push({ total: [{ t: "TOTAL GERAL (MLC)" }, "", { t: String(ea), attr: ' data-tab-total-qtd="' + ea + '"' }, "", "", "", "", { t: m(da, 3), attr: ' data-tab-total-vol="' + Math.round(da * 1e6) / 1e6 + '"' }, ""] });
var ga = V.tabela(X.x + 4, X.y + 2 + ba, ca, fa, { fs: Y.tabela * 0.92, hl: 4.6 }), ha = X.y + 2 + ba + ga.h + 8;
var ia = e.tituloVista(V, X.x + 4, ha, "QUADRO DE FERRAGENS - CHAPAS, PINOS, PLACA E CHUMBADORES POR LIGAÇÃO", "SEM ESCALA - quantidade = ocorrências da ligação no pergolado x pinos por ocorrência (contados pela geometria do grupo)") + 2;
var ja = Q(Z), ka = 0, la = [{ t: "LIGAÇÃO", al: "E" }, { t: ["QTD", "LIGAÇÕES"] }, { t: "PINOS POR LIGAÇÃO", al: "E" }, { t: ["TOTAL", "PINOS"] }, { t: ["CHAPA t x L", "(mm)"] }, { t: "η" }, { t: "SITUAÇÃO" }];
var ma = ja.map(function (ta) { ka += ta.total; return [{ t: ta.nome, al: "E" }, { t: String(ta.mult), attr: ' data-ferr-mult="' + ta.chave + '|' + ta.mult + '"' }, { t: ta.pinosTxt, al: "E" }, { t: String(ta.total), attr: ' data-ferr-pinos="' + ta.chave + '|' + ta.total + '"' }, ta.chapa, m(ta.eta, 3), ta.ok ? { t: "ok" } : { t: "NÃO ATENDE", cor: h }]; });
ma.push({ total: [{ t: "TOTAL DE PINOS INOX" }, "", "", { t: String(ka), attr: ' data-ferr-pinos-total="' + ka + '"' }, "", "", ""] });
var na = V.tabela(X.x + 4, ha + ia, la, ma, { fs: Y.tabela * 0.92, hl: 4.6 }), oa = ha + ia + na.h + 6, pa = $.base && $.base.placaBase, qa = W.pilares.length, ra = [];
ra.push("Chapas internas de aço t = " + i + " mm (inox ou galvanizado a fogo), uma por nó, furo Ø(d + 1); pontas das mãos-francesas aparadas com folga >= 10 mm (folga mínima medida " + m(Z.aparo && Z.aparo.resumo ? Z.aparo.resumo.minimo_mm : 0, 1) + " mm).");
if (pa) ra.push("Placa de base " + pa.dimensoes_mm[0] + " x " + pa.dimensoes_mm[1] + " x " + pa.espessura_mm + " mm, aço galvanizado a fogo: " + (aa.bases || qa) + " un.; chumbadores químicos inox A4-70 M" + Math.round(pa.chumbDiametro_mm || 10) + ": " + (aa.bases || qa) * pa.total + " un. (" + pa.total + " por placa).");
if ($.caibroVP) ra.push("Parafusos SFS WT-T 8,2 x 300 (caibro x viga principal, a 45°): " + (aa.caibroVP || 0) + " apoios x " + $.caibroVP.porApoio + " = " + (aa.caibroVP || 0) * $.caibroVP.porApoio + " un.");
if ($.parede && $.parede.chumbadores) ra.push("Parede: " + (aa.caibroParede || 0) + " estribos x " + $.parede.chumbadores.n + " chumbadores químicos M" + o($.parede.chumbadores.d) + " = " + (aa.caibroParede || 0) * $.parede.chumbadores.n + " un.");
if (Z.t5.info.ripa) ra.push("Parafusos inox das ripas: 2 por cruzamento ripa x caibro = " + Z.t5.info.ripa.n * Z.t5.info.nCaibros * 2 + " un. (adotado).");
ra.push("Código do fabricante e ETA dos pinos, chapas, placa e chumbadores: a definir (RT/fabricante); conferir o relatório ETA-12/0063 dos parafusos, não a folha de venda.");
var sa = V.textos(X.x + 4, oa, ra, Y.nota * 0.95, { wmax: X.w - 10 });
if (oa + sa > X.y + X.h) U.avisos.push("Folha E04: o texto passa do pé da folha.");
U.ferr = { itens: ja, totalPinos: ka };
return { escala: "SEM ESCALA" };
}
function S(U, V) {
V = V || {}; var W = [];
if (!c || !d || !e) return { ok: false, folhas: [], avisos: ["js/madengpranchas.js não carregou."] };
var X = d.PR(); if (!X || !X.carimboRA) return { ok: false, folhas: [], avisos: ["Motor de pranchas (js/prancha.js) não carregado."] };
if (!U || U.tipologia !== "T5" || !U.t5 || !U.fonte || !l(U.fonte.pecas).length || !U.ligacoesT5 || !U.secoes) return { ok: false, folhas: [], avisos: ["Resultado do cálculo da T5 sem fonte/ligações: não há pranchas."] };
var Y = e.estilo(V.padrao), Z = g(), _ = V.preliminar != null ? !!V.preliminar : !!(Z && Z.preliminar(U).preliminar);
Object.keys(d.PADRAO_ENG.base).forEach(function (sa) { var ta = Y.camadas[d.PADRAO_ENG.base[sa]]; Y.camadas[sa] = { mm: ta.mm, dash: ta.dash, cor: ta.cor }; });
var $ = X.FORMATOS[V.formato] ? V.formato : "A1", aa = X.geometria($, "paisagem", "RA"), ba = d.txt(V.codigo).trim() || "EST-MAD-T5", ca = (d.txt(V.revisao).trim() || "R00").toUpperCase(), da = d.txt(V.data).trim() || d.hoje();
var ea = d.txt(V.classe) || d.classeDe((l(U.fonte.pecas).filter(function (sa) { return /MLC/.test(sa.material || ""); })[0] || {}).material || "MLC GL24h");
var fa = { res: U, E: Y, geo: aa, op: V, rev: ca, avisos: W, classe: ea, pc: [], cels: [], det: [] }; fa.d = p(U); fa.pend = fa.d.pend;
var ga = [["E01", "planta", v, null, "PLANTA - PILARES, VIGAS PRINCIPAIS, CAIBROS, RIPAS E MÃOS-FRANCESAS"], ["E02", "elevacoes", x, null, "ELEVAÇÕES FRONTAL E LATERAL"], ["E03", "nos", P, null, "DETALHES DOS NÓS - CABEÇA, MÃO-FRANCESA, BASE, CAIBRO" + (U.t5.info.encostado ? " E PAREDE" : "")], ["E04", "pecas", R, null, "LISTA DE PEÇAS E QUADRO DE FERRAGENS"]];
var ha = [];
ga.forEach(function (sa, ta) {
var ua = new e.Desenho(Y, V.depurar ? [] : null), va = {}, wa = {}; Object.keys(fa).forEach(function (xa) { va[xa] = fa[xa]; }); va.D = ua; va.rotulo = "0" + (ta + 1);
try { wa = sa[2](va) || {}; } catch (xa) { W.push("Folha " + sa[0] + ": " + (xa && xa.message ? xa.message : String(xa)) + (xa && xa.stack ? " @ " + String(xa.stack).split("\n")[1] : "")); ua.texto(aa.area.x + 10, aa.area.y + 20, "ERRO AO DESENHAR ESTA FOLHA - ver avisos", Y.T.titulo, { cor: h }); }
if (va.ferr) fa.ferr = va.ferr;
ha.push({ def: sa, D: ua, escala: wa.escala || "INDICADA", rotulo: va.rotulo, titulo: sa[4] });
});
var ia = V.empresa, ja = ia && typeof ia === "object" ? ia : null, ka = ca.replace(/^R/i, "") || "00", la = f().FAIXA, ma = Z ? Z.ROTULO_PRELIMINAR : "PRELIMINAR — NÃO ATENDE";
var na = X.normalizar({ id: "madt5pranchas", nome: "Pergolado de madeira engenharada (T5) - projeto executivo", formato: $, orientacao: "paisagem", origem: "madeira",
carimbo: { modelo: "RA", empresa: ja ? "" : d.txt(ia), responsavel: d.txt(V.responsavel), registro: d.txt(V.registro), titulo: d.txt(V.tituloProfissional), obra: d.txt((_ ? ma + " — " : "") + (V.obra || "")), proprietario: d.txt(V.proprietario),
contratante: d.txt(V.contratante), local: d.txt(V.local), codigo: ba, data: da, revisoes: [[ka, d.txt(V.descricaoRevisao) || "EMISSÃO INICIAL - PROJETO EXECUTIVO", da]] },
folhas: ha.map(function (sa, ta) { return { id: sa.def[1], n: ta + 1, conteudo: sa.titulo, escala: sa.escala, numero: ba + " " + ca }; }) });
var oa = [{ t: "Pergolado T5 (" + (U.t5.info.encostado ? "encostado" : "livre") + "). Cotas e seções de madeira em centímetros; ferragem e chapa em milímetros; níveis em metros. Não medir no desenho." }, { t: "Marca da peça: {marca} - MLC " + ea + " - {b}x{h} x {L} (cm), igual em todas as folhas, na tabela e no IFC." },
{ t: "Mãos-francesas aparadas com folga >= 10 mm: a carga passa só por chapa de aço interna (t = 8 mm) e pinos inox. Base rotulada; a fundação recebe só força. Tratamento NBR 16143 conforme a tabela da folha E04." }, { t: f().EXIGENCIA }, { t: "VERMELHO = o que impede emitir: não fabricar nem comprar o item antes de resolver." }];
var pa = []; if (_) pa.push({ titulo: ma, cor: h, itens: [{ t: "Estrutura que NÃO atende: documento PRELIMINAR, não serve para compra, fabricação nem execução.", cor: h }] });
pa.push({ titulo: "NOTAS GERAIS", itens: oa });
var qa = {}; Object.keys(d.MP.PADRAO_MAD.camadas).forEach(function (sa) { qa[sa] = d.MP.PADRAO_MAD.camadas[sa]; }); Object.keys(d.PADRAO_ENG.layers).forEach(function (sa) { qa[sa] = d.PADRAO_ENG.layers[sa]; });
var ra = ha.map(function (sa, ta) {
var ua = sa.D, va = na.folhas[ta], wa = aa.papel.w, xa = aa.papel.h, ya = aa.moldura, za = new e.Desenho(Y, V.depurar ? [] : null);
za.ret(ya.x, ya.y, ya.w, ya.h, "MAD-MOLDURA");
try { e.colunaNotas(za, aa, pa); } catch (Fa) { W.push("Notas: " + Fa.message); }
var Aa = sa.rotulo + "/0" + ha.length; e.carimbo(za, na, va, aa, ja, V.logo || null, Aa);
var Ba = ba + "-E" + sa.rotulo, Ca = (_ ? ma + " — " : "") + la;
var Da = '<svg xmlns="http://www.w3.org/2000/svg" width="' + e.n(wa) + 'mm" height="' + e.n(xa) + 'mm" viewBox="0 0 ' + e.n(wa) + " " + e.n(xa) + '" font-family="' + e.FONTE + '" data-folha="' + sa.def[1] + '" data-numero="' + e.esc(Ba) + '">' +
"<title>" + e.esc(Ba + " - " + sa.titulo + " - " + ca) + "</title>" + '<rect x="0" y="0" width="' + e.n(wa) + '" height="' + e.n(xa) + '" fill="#fff"/>' + '<g data-corpo="1">' + ua.svg() + "</g>" + za.svg() + '<text x="' + e.n(wa / 2) + '" y="7" font-size="3" text-anchor="middle" fill="#c00000" data-faixa="1">' + e.esc(Ca) + "</text></svg>";
var Ea = { id: sa.def[1], rotulo: sa.rotulo, numero: Ba, titulo: sa.titulo, formato: $, escala: sa.escala, svg: Da, rotuloCarimbo: Aa, preliminar: _ };
if (V.depurar) Ea.caixasTexto = (ua.caixas || []).concat(za.caixas || []);
Ea.dxf = { familia: "madeira", pr: na, folha: va, geo: aa, empresa: ja, rotulo: Aa, logo: !!V.logo, padrao: V.padrao || null, camadas: qa, tituloH: Y.T.titulo, codigo: ba };
return Ea;
});
ra.forEach(function (sa) { if (/NaN|undefined/.test(sa.svg)) W.push("Folha " + sa.numero + ": há valor inválido (NaN/undefined) no desenho."); });
return { ok: true, folhas: ra, avisos: W, celulas: fa.cels, detalhes: fa.det.map(function (sa) { return { cod: sa.cod, reg: sa.reg }; }), ferragens: fa.ferr || null, preliminar: _, tabela: fa.d.marcas.tab, marcas: fa.d.marcas.porId, desenhaveis: fa.d.pcs };
}
var T = { gerar: S, contexto: p, ferragens: Q };
a.MadEngT5 = T;
if (typeof module !== "undefined" && module.exports) module.exports = T;
})(typeof window !== "undefined" ? window : this);
