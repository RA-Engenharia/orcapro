/*RA:1e818fc0e1cd63f12c0fb7a34188b36b:1c88fb1b85dcd6900c268ffd737387ef*/
(function (a) {
"use strict";
function b(Y, Z) { if (a[Y]) return a[Y]; if (typeof require === "function") { try { return require(Z); } catch (_) {} } return null; }
function c() { return b("IncAuto", "./incauto.js"); }
function d() { return b("EsqAuto", "./esqauto.js"); }
function e() { return b("IncRegras", "./incregras.js"); }
function f(Y) { return Array.isArray(Y) ? Y : []; }
function g(Y, Z) { var _ = Number(Y); return Y != null && Y !== "" && typeof Y !== "boolean" && isFinite(_) ? _ : Z; }
function h(Y) { return Y == null ? "" : String(Y); }
function i(Y) { return Math.round(Y * 10000) / 10000; }
function j(Y) { return (Math.round(Y * 100) / 100).toFixed(2).replace(".", ","); }
var k = "NBR 9050:2020 ", l = 1e-6;
var m = {
giro: { v: 1.5, f: "4.3.4 e 7.5" }, sobBacia: { v: 0.1, f: "7.5 a" }, sobLavatorio: { v: 0.3, f: "7.5 a" }, moduloL: { v: 0.8, f: "4.2.2" }, moduloC: { v: 1.2, f: "4.2.2" },
barraEixo: { v: 0.75, f: "7.7.2.2" }, barraFundoCaixa: { v: 0.89, f: "7.7.2.2.3" }, barraComp: { v: 0.8, f: "7.7.2.2" }, barraLado: { v: 0.4, f: "7.7.2.2.1" }, barraAvanco: { v: 0.5, f: "7.7.2.2.1" }, barraFundoAlem: { v: 0.3, f: "7.7.2.2" },
vertComp: { v: 0.7, f: "7.7.2.2.1" }, vertBase: { v: 0.85, f: "7.7.2.2.1" }, vertFrente: { v: 0.3, f: "7.7.2.2.1" }, bordaMin: { v: 0.43, f: "7.7.2.1" }, bordaMax: { v: 0.45, f: "7.7.2.1" },
lavMin: { v: 0.78, f: "7.8" }, lavMax: { v: 0.8, f: "7.8" }, lavBarra: { v: 0.5, f: "7.8.1 f" }, lavBarraBase: { v: 0.9, f: "7.8.1 e" }, alarme: { v: 0.4, f: "5.6.4.1" }, espelho: { v: 0.9, f: "7.11" }, acessorio: { v: 1.0, f: "7.11 (0,80 a 1,20 m)" },
boxeL: { v: 0.9, f: "7.12.1.2" }, boxeC: { v: 0.95, f: "7.12.1.2" }, porta: { v: 0.8, f: "6.11.2.4 e 7.5" }
};
var n = {
caixa: { famId: "hid-bacia-caixa-acoplada", tipoId: "t-celite-54359-54510-789-ficha", esg: 0.3, comp: 0.665, larg: 0.35, caixaC: 0.68, caixaL: 0.366, borda: 0.45, fundo: m.barraFundoCaixa.v, topo: 0.8, nome: "Bacia com caixa acoplada, borda a 0,45 m" },
valvula: { famId: "hid-bacia-convencional", tipoId: "t-celite-54309-787", esg: 0.26, comp: 0.56, larg: 0.35, caixaC: 0.58, caixaL: 0.366, borda: 0.43, fundo: m.barraEixo.v, topo: 0.43, nome: "Bacia para válvula, borda a 0,43 m" }
};
var o = { famId: "hid-lavatorio-suspenso", tipoId: "t-celite-54055-56202-788-ficha", prof: 0.45, larg: 0.6, borda: 0.83, desce: 0.03, nome: "Lavatório suspenso, borda a 0,80 m" };
var p = 0.059, q = 0.019;
var r = /bacia|vaso|lavatorio|cuba|bide|barra|^acs-(alarme|espelho|acessorio|banco|ducha)|valvula-descarga|ducha-higienica|hid-torneira/i;
var s = /ralo|chuveiro|tomada|interruptor|luminaria|registro|lampada|sensor|detector|placa|grelha|exaustor/i;
function t(Y, Z) { return [Y[0] - Z[0], Y[1] - Z[1]]; }
function u(Y, Z) { return Y[0] * Z[0] + Y[1] * Z[1]; }
function v(Y, Z) { var _ = t(Y, Z); return Math.sqrt(u(_, _)); }
function w(Y, Z, _) { var $ = t(_, Z), aa = u($, $), ba = aa > 0 ? Math.max(0, Math.min(1, u(t(Y, Z), $) / aa)) : 0; return v(Y, [Z[0] + $[0] * ba, Z[1] + $[1] * ba]); }
function x(Y, Z) { var _ = Infinity; for (var $ = 0; $ < Z.length; $++) _ = Math.min(_, w(Y, Z[$], Z[($ + 1) % Z.length])); return _; }
function y(Y, Z) { return d().dentro(Y, Z); }
function z(Y) { var Z = [Infinity, Infinity, -Infinity, -Infinity]; Y.forEach(function (_) { Z[0] = Math.min(Z[0], _[0]); Z[1] = Math.min(Z[1], _[1]); Z[2] = Math.max(Z[2], _[0]); Z[3] = Math.max(Z[3], _[1]); }); return Z; }
function A(Y, Z) {
var _ = [Y, Z];
for (var $ = 0; $ < 2; $++) for (var aa = 0; aa < _[$].length; aa++) {
var ba = t(_[$][(aa + 1) % _[$].length], _[$][aa]), ca = [-ba[1], ba[0]], da = Infinity, ea = -Infinity, fa = Infinity, ga = -Infinity, ha = Math.sqrt(u(ca, ca)) || 1;
Y.forEach(function (ia) { var ja = u(ia, ca) / ha; da = Math.min(da, ja); ea = Math.max(ea, ja); }); Z.forEach(function (ia) { var ja = u(ia, ca) / ha; fa = Math.min(fa, ja); ga = Math.max(ga, ja); });
if (ea <= fa + 0.002 || ga <= da + 0.002) return false;
}
return true;
}
function B(Y, Z) {
for (var _ = 0; _ < Y.length; _++) if (!y(Y[_], Z) && x(Y[_], Z) > 0.004) return false;
var $ = [(Y[0][0] + Y[2][0]) / 2, (Y[0][1] + Y[2][1]) / 2], aa = Y.map(function (ba) { return [$[0] + (ba[0] - $[0]) * 0.985, $[1] + (ba[1] - $[1]) * 0.985]; });
return !Z.some(function (ba) { return y(ba, aa); });
}
function C(Y, Z, _, $) {
var aa = [], ba = _.length, ca;
for (ca = 0; ca < ba; ca++) {
var da = _[ca], ea = _[(ca + 1) % ba], fa = v(da, ea); if (fa < 0.02) continue;
var ga = [(ea[0] - da[0]) / fa, (ea[1] - da[1]) / fa], ha = [-ga[1], ga[0]], ia = [(da[0] + ea[0]) / 2, (da[1] + ea[1]) / 2];
if (!y([ia[0] + ha[0] * 0.03, ia[1] + ha[1] * 0.03], _)) ha = [-ha[0], -ha[1]];
aa.push({ i: ca, p: da, d: ga, n: ha, c: fa, vaos: [], parede: null });
}
if ($) { $.forEach(function (ja) { var ka = aa.filter(function (la) { return la.i === ja.i; })[0]; if (!ka) return; ka.parede = ja.parede; ja.vaos.forEach(function (la) { var ma = u(t(D(ja, (la.s0 + la.s1) / 2, 0), ka.p), ka.d), na = (la.s1 - la.s0) / 2; ka.vaos.push({ v: la.v, w: la.w, tr: la.tr, s0: ma - na, s1: ma + na, y0: la.y0, y1: la.y1, C: la.C }); }); }); return aa; }
Y.vaos.forEach(function (ja) {
var ka = Y.porParede[ja.parede]; if (!ka || ja.pav !== Z.pav) return;
var la = d().ptParede(ka, ja.t, 0);
Z.trechos.forEach(function (ma) {
if (ma.paredeId !== ja.parede || ja.t < ma.t0 - 0.05 || ja.t > ma.t1 + 0.05) return;
var na = d().ptParede(ka, ja.t, ma.lado * ka.espessura / 2);
aa.forEach(function (oa) { var pa = t(na, oa.p), qa = u(pa, oa.d); if (Math.abs(u(pa, oa.n)) > 0.08 || qa < -0.05 || qa > oa.c + 0.05 || oa.vaos.some(function (ra) { return ra.v.id === ja.id; })) return; oa.vaos.push({ v: ja, w: ka, tr: ma, s0: qa - ja.largura / 2, s1: qa + ja.largura / 2, y0: g(ja.peitoril, 0), y1: g(ja.topo, g(ja.peitoril, 0) + ja.altura), C: la }); });
});
});
Z.trechos.forEach(function (ja) { var ka = Y.porParede[ja.paredeId]; if (!ka) return; var la = d().ptParede(ka, (ja.t0 + ja.t1) / 2, ja.lado * ka.espessura / 2); aa.forEach(function (ma) { var na = t(la, ma.p), oa = u(na, ma.d); if (Math.abs(u(na, ma.n)) < 0.08 && oa > -0.02 && oa < ma.c + 0.02 && !ma.parede) ma.parede = ja.paredeId; }); });
return aa;
}
function D(Y, Z, _) { return [Y.p[0] + Y.d[0] * Z + Y.n[0] * _, Y.p[1] + Y.d[1] * Z + Y.n[1] * _]; }
function E(Y, Z, _, $, aa) { return [D(Y, Z, $), D(Y, _, $), D(Y, _, aa), D(Y, Z, aa)]; }
function F(Y) { return i(Math.atan2(Y.n[0], Y.n[1])); }
function G(Y, Z, _, $, aa) { return Z >= -0.004 && _ <= Y.c + 0.004 && !Y.vaos.some(function (ba) { return _ > ba.s0 - 0.02 && Z < ba.s1 + 0.02 && aa > ba.y0 - 0.02 && $ < ba.y1 + 0.02; }); }
function H(Y, Z, _, $) {
var aa = [], ba = m.barraLado.v + p;
Y.forEach(function (ca, da) { Y.forEach(function (ea, fa) {
if (da === fa || Math.abs(u(ca.d, ea.d)) > 0.03) return;
var ga = v(D(ea, 0, 0), ca.p) < 0.03 || v(D(ea, ea.c, 0), ca.p) < 0.03, ha = !ga && (v(D(ea, 0, 0), D(ca, ca.c, 0)) < 0.03 || v(D(ea, ea.c, 0), D(ca, ca.c, 0)) < 0.03); if (!ga && !ha) return;
if (u(ea.n, ca.d) * (ga ? 1 : -1) < 0.9) return;
var ia = ga ? 1 : -1, ja = ga ? 0 : ca.c, ka = function (xa) { return ja + ia * xa; }, la = function (xa, ya) { return [Math.min(ka(xa), ka(ya)), Math.max(ka(xa), ka(ya))]; };
var ma = v(ea.p, D(ca, ja, 0)) < 0.03, na = function (xa) { return ma ? xa : ea.c - xa; }, oa = function (xa, ya) { return [Math.min(na(xa), na(ya)), Math.max(na(xa), na(ya))]; };
var pa = la(ba - $.caixaL / 2, ba + $.caixaL / 2), qa = E(ca, pa[0], pa[1], 0.0, $.caixaC);
var ra = la(ba - m.barraFundoAlem.v, ba - m.barraFundoAlem.v + m.barraComp.v), sa = $.comp + m.barraAvanco.v, ta = oa(sa - m.barraComp.v, sa), ua = na($.comp + m.vertFrente.v);
if (!G(ca, ra[0], ra[1], $.fundo - 0.05, $.fundo + 0.05) || !G(ca, pa[0], pa[1], 0, $.topo) || !G(ea, ta[0], ta[1], m.barraEixo.v - 0.05, m.barraEixo.v + 0.05) || !G(ea, ua - 0.04, ua + 0.04, m.vertBase.v, m.vertBase.v + m.vertComp.v)) return;
if (!B(qa, Z) || _.some(function (xa) { return A(xa.pts, qa); })) return;
var va = la(ba + $.caixaL / 2, ba + $.caixaL / 2 + m.moduloL.v), wa = E(ca, va[0], va[1], 0, m.moduloC.v);
if (!B(wa, Z) || _.some(function (xa) { return A(xa.pts, wa); })) return;
aa.push({ f: ca, l: ea, eixo: ka(ba), corpo: qa, transf: wa, barraF: (ra[0] + ra[1]) / 2, barraL: (ta[0] + ta[1]) / 2, barraV: ua, D: na, B: $, chave: da + "-" + fa });
}); });
return aa;
}
function I(Y, Z, _) {
var $ = [];
Y.forEach(function (aa, ba) {
var ca = 0.4 + q + 0.02;
for (var da = ca; da <= aa.c - ca + l; da += 0.05) {
var ea = E(aa, da - o.larg / 2, da + o.larg / 2, 0, o.prof), fa = E(aa, da - m.moduloL.v / 2, da + m.moduloL.v / 2, o.prof - m.sobLavatorio.v, o.prof - m.sobLavatorio.v + m.moduloC.v);
if (!G(aa, da - o.larg / 2, da + o.larg / 2, 0.5, 0.95) || !G(aa, da - 0.44, da - 0.36, 0.9, 1.3) || !G(aa, da + 0.36, da + 0.44, 0.9, 1.3)) continue;
if (!B(ea, Z) || !B(fa, Z) || _.some(function (ga) { return A(ga.pts, ea) || A(ga.pts, fa); })) continue;
$.push({ e: aa, s: i(da), corpo: ea, ap: fa, barras: E(aa, da - 0.42, da + 0.42, 0, 0.08), espelho: G(aa, da - 0.25, da + 0.25, 0.9, 1.8), chave: ba });
}
});
return $;
}
function J(Y, Z, _) {
var $ = [];
Y.forEach(function (aa, ba) { [0, 1].forEach(function (ca) {
[[m.boxeL.v, m.boxeC.v], [m.boxeC.v, m.boxeL.v]].forEach(function (da) {
if (aa.c < da[0]) return; var ea = ca ? aa.c - da[0] : 0, fa = E(aa, ea, ea + da[0], 0, da[1]); if (!B(fa, Z) || _.some(function (ka) { return A(ka.pts, fa); }) || !G(aa, ea + 0.02, ea + da[0] - 0.02, 0.4, 2.2)) return;
var ga = D(aa, ca ? aa.c : 0, 0), ha = Y.filter(function (ka) { return ka !== aa && Math.abs(u(ka.d, aa.d)) < 0.03 && (v(ka.p, ga) < 0.03 || v(D(ka, ka.c, 0), ga) < 0.03); })[0]; if (!ha) return;
var ia = v(ha.p, ga) < 0.03, ja = ia ? 0.02 : ha.c - 0.72; if (da[1] < 0.72 || !G(ha, ja, ja + 0.7, 0.3, 0.9)) return;
$.push({ e: aa, l: ha, k: ca, t: da, R: fa, meio: ea + da[0] / 2, banco: ja + 0.35, chave: ba + "-" + ca });
});
}); });
return $;
}
function K(Y, Z) {
var _ = m.giro.v / 2, $ = z(Y), aa = [], ba, ca;
for (ba = $[0] + _; ba <= $[2] - _ + 0.0251; ba += 0.05) for (ca = $[1] + _; ca <= $[3] - _ + 0.0251; ca += 0.05) { var da = [Math.min(ba, $[2] - _), Math.min(ca, $[3] - _)]; if (y(da, Y) && x(da, Y) >= _ - 0.003 && L(da, Z)) aa.push(da); }
return aa;
}
function L(Y, Z) { return Z.every(function (_) { return !y(Y, _.pts) && x(Y, _.pts) >= m.giro.v / 2 - g(_.tol, 0) - 0.003; }); }
function M(Y, Z, _, $, aa, ba) {
var ca = C(Y, Z, _, ba), da = f($.obst), ea = n[$.bacia] || n.caixa, fa = [], ga = [];
ca.forEach(function (ma) { ma.vaos.forEach(function (na) { if (na.v.tipo !== "porta") return; var oa = (na.s0 + na.s1) / 2, pa = E(ma, oa - m.moduloL.v / 2, oa + m.moduloL.v / 2, 0, m.moduloC.v); fa.push(pa); }); });
var ha = H(ca, _, da, ea).filter(function (ma) { return !fa.some(function (na) { return A(na, ma.corpo); }); }), ia = I(ca, _, da), ja = $.boxe ? J(ca, _, da) : [null];
ha.forEach(function (ma) {
var na = da.concat([{ pts: ma.corpo, tol: m.sobBacia.v }]), oa = K(_, na); if (!oa.length) return;
ja.forEach(function (pa) {
if (pa && (A(pa.R, ma.corpo) || A(pa.R, ma.transf) || fa.some(function (ra) { return A(ra, pa.R); }))) return;
var qa = pa ? oa.filter(function (ra) { return L(ra, [{ pts: pa.R, tol: 0 }]); }) : oa; if (!qa.length) return;
ia.forEach(function (ra) {
if (A(ra.corpo, ma.corpo) || A(ra.corpo, ma.transf) || A(ra.barras, ma.corpo) || A(ra.ap, ma.corpo) || fa.some(function (xa) { return A(xa, ra.corpo); }) || (pa && (A(pa.R, ra.corpo) || A(pa.R, ra.ap)))) return;
if (ra.e === ma.l) { var sa = ma.D(0), ta = ma.D(ma.B.comp + m.barraAvanco.v + 0.05); if (ra.s + 0.44 > Math.min(sa, ta) && ra.s - 0.44 < Math.max(sa, ta)) return; }
if (ra.e === ma.f && Math.abs(ra.s - ma.barraF) < 0.4 + 0.44) return;
var ua = qa.filter(function (xa) { return L(xa, [{ pts: ra.corpo, tol: m.sobLavatorio.v }]); }); if (!ua.length) return;
var va = ua[Math.floor(ua.length / 2)], wa = Math.min(ua.length, 60) + (ra.e === ma.f ? 25 : 0) + (ra.espelho ? 15 : 0) - (fa.some(function (xa) { return A(xa, ma.transf); }) ? 8 : 0) + (ra.e === ma.l ? 10 : 0);
if ($.baciaAtual) wa -= Math.min(40, v($.baciaAtual, D(ma.f, ma.eixo, 0.3)) * 15); if ($.lavAtual) wa -= Math.min(20, v($.lavAtual, D(ra.e, ra.s, 0.25)) * 8);
ga.push({ b: ma, v: ra, x: pa, giro: va, folga: ua.length, nota: wa, chave: ma.chave + "|" + ra.chave });
});
});
});
ga.sort(function (ma, na) { return na.nota - ma.nota || (ma.chave < na.chave ? -1 : 1); });
var ka = {}, la = []; ga.forEach(function (ma) { if (ka[ma.chave] || la.length >= (aa || 3)) return; ka[ma.chave] = 1; la.push(ma); });
return { sol: la, lados: ca, portas: fa };
}
function N(Y, Z, _) { var $ = Y.length, aa = Y[Z], ba = Y[(Z + 1) % $], ca = v(aa, ba), da = [(ba[0] - aa[0]) / ca, (ba[1] - aa[1]) / ca], ea = [-da[1], da[0]]; if (y([(aa[0] + ba[0]) / 2 + ea[0] * 0.03, (aa[1] + ba[1]) / 2 + ea[1] * 0.03], Y)) ea = [-ea[0], -ea[1]]; return Y.map(function (fa, ga) { return ga === Z || ga === (Z + 1) % $ ? [fa[0] + ea[0] * _, fa[1] + ea[1] * _] : fa.slice(); }); }
function O(Y) {
var Z = c(), _ = Z.leitura(Y.estado, Y.avaliarFam, Y.dados || {}), $ = _.ambientes.filter(function (ga) { return ga.id === Y.ambienteId; })[0]; if (!$) return null;
var aa = g($.base, 0), ba = _.moveis.filter(function (ga) { return ga.pav === $.pav && ga.pts && ga.pts.some(function (ha) { return y(ha, $.pts); }); });
var ca = f(Y.estado && Y.estado.familias).filter(function (ga) { return ga && !ga.host && Math.abs(g(ga.y, 0) - aa) < 2.6 && y([g(ga.x, 0) + Math.sin(g(ga.rotY, 0)) * 0.05, g(ga.z, 0) + Math.cos(g(ga.rotY, 0)) * 0.05], $.pts); });
var da = ca.filter(function (ga) { return r.test(h(ga.famId)); });
var ea = ba.filter(function (ga) { return !r.test(h(ga.famId)) && !s.test(h(ga.famId)) && g(ga.h0, 0) < aa + 2 && g(ga.h1, 9) > aa + 0.02; }).map(function (ga) { return { pts: ga.pts, tol: 0, id: ga.id, nome: ga.nome }; });
function fa(ga) { var ha = da.filter(function (ia) { return ga.test(h(ia.famId)); })[0]; return ha ? [g(ha.x, 0), g(ha.z, 0)] : null; }
return { L: _, a: $, chao: aa, moveis: ba, velhas: da, obst: ea, baciaAtual: fa(/bacia|vaso/i), lavAtual: fa(/lavatorio|cuba/i) };
}
function P(Y, Z, _) {
var $ = "acsb-" + h(Y.a.id).replace(/[^A-Za-z0-9_-]/g, "") + "-", aa = Y.chao, ba = [], ca = Z.b, da = Z.v, ea = ca.B;
function fa(la, ma, na, oa, pa, qa, ra, sa, ta, ua) { var va = D(oa, pa, qa); ba.push({ id: $ + la, nome: sa, fonte: ta ? k + ta : "", op: { op: "familia", id: $ + la, famId: ma, tipoId: na, x: i(va[0]), y: i(aa + (ua || 0)), z: i(va[1]), rotY: F(oa), inst: ra || {} } }); }
fa("bacia", ea.famId, ea.tipoId, ca.f, ca.eixo, ea.esg, { Esgoto_parede: ea.esg }, ea.nome, m.bordaMin.f);
fa("barra-fundo", "acs-barra", "reta-80", ca.f, ca.barraF, 0.001, { Altura_eixo: ea.fundo }, "Barra do fundo, 80 cm, a " + j(ea.fundo) + " m", ea === n.caixa ? m.barraFundoCaixa.f : m.barraEixo.f);
fa("barra-lateral", "acs-barra", "reta-80", ca.l, ca.barraL, 0.001, { Altura_eixo: m.barraEixo.v }, "Barra lateral, 80 cm, a 0,75 m", m.barraEixo.f);
fa("barra-vertical", "acs-barra", "reta-70", ca.l, ca.barraV, 0.001, { Altura_eixo: m.vertBase.v }, "Barra vertical, 70 cm, a partir de 0,85 m", m.vertComp.f);
fa("lavatorio", o.famId, o.tipoId, da.e, da.s, o.prof / 2, {}, o.nome, m.lavMin.f, -o.desce);
[-1, 1].forEach(function (la, ma) { fa("barra-lav-" + (ma + 1), "acs-barra", "reta-40", da.e, da.s + la * 0.4, 0.001, { Altura_eixo: m.lavBarraBase.v }, "Barra vertical do lavatório, 40 cm, a partir de 0,90 m", m.lavBarraBase.f); });
if (da.espelho) fa("espelho", "acs-espelho", "50x90", da.e, da.s, 0.001, { Altura_base: m.espelho.v }, "Espelho de 0,50 × 0,90 m, a partir de 0,90 m", m.espelho.f);
var ga = ca.D(ea.comp - 0.12); if (G(ca.l, ga - 0.08, ga + 0.08, 0.9, 1.1)) fa("papeleira", "acs-acessorio", "papeleira", ca.l, ga, 0.001, { Altura_montagem: m.acessorio.v }, "Papeleira a 1,00 m", m.acessorio.f);
[["saboneteira", 0.1], ["toalheiro", 0.17]].forEach(function (la, ma) {
var na = [-1, 1].map(function (pa) { return da.s + pa * (0.48 + la[1]); }).filter(function (pa) { return G(da.e, pa - la[1], pa + la[1], 0.8, 1.2) && !ba.some(function (qa) { return qa.lado === da.e && Math.abs(qa.s - pa) < 0.3; }) && !(da.e === ca.f && Math.abs(pa - ca.barraF) < 0.45 + la[1]) && !(da.e === ca.l && Math.abs(pa - ca.barraL) < 0.45 + la[1] || da.e === ca.l && Math.abs(pa - ca.barraV) < 0.06 + la[1]) && !(Z.x && A(E(da.e, pa - la[1], pa + la[1], 0, 0.1), Z.x.R)); });
if (na.length) { var oa = na[ma % na.length]; fa(la[0], "acs-acessorio", la[0], da.e, oa, 0.001, { Altura_montagem: m.acessorio.v }, (la[0] === "toalheiro" ? "Toalheiro" : "Saboneteira") + " a 1,00 m", m.acessorio.f); ba[ba.length - 1].lado = da.e; ba[ba.length - 1].s = oa; }
});
var ha = ca.D(ea.comp + 0.12); fa("alarme", "acs-alarme", "botao", ca.l, ha, 0.001, { Altura_montagem: m.alarme.v }, "Botão de alarme a 0,40 m, ao alcance da bacia", m.alarme.f);
if (Z.x) {
var ia = Z.x; fa("banco", "acs-banco", "inox", ia.l, ia.banco, 0.001, { Altura_assento: 0.46 }, "Banco articulado do boxe, a 0,46 m", "7.12.3"); fa("ducha", "acs-ducha", "ducha", ia.e, ia.meio, 0.001, { Altura_montagem: 1.0 }, "Chuveiro com ducha manual, comando a 1,00 m", "7.12.2");
fa("barra-boxe", "acs-barra", "l-70", ia.e, ia.k ? ia.meio - 0.02 : ia.meio + 0.02, 0.001, { Altura_eixo: m.barraEixo.v }, "Barra em L do boxe, 70 × 70 cm", "7.12.3"); fa("alarme-boxe", "acs-alarme", "botao", ia.l, ia.banco, 0.001, { Altura_montagem: 0.3 + 0.1 }, "Botão de alarme dentro do boxe", m.alarme.f);
var ja = ba[ba.length - 1].op, ka = D(ia.e, ia.k ? ia.meio - 0.36 : ia.meio + 0.36, 0.001); ja.x = i(ka[0]); ja.z = i(ka[1]); ja.rotY = F(ia.e);
}
return ba;
}
function Q(Y, Z, _) {
var $ = [], aa = [], ba = b("EsqRegras", "./esqregras.js"), ca = ba && ba.CRITERIOS && ba.CRITERIOS.descontoVaoLivre ? ba.CRITERIOS.descontoVaoLivre.valor : 0.05, da = 0;
Z.forEach(function (ea) { ea.vaos.forEach(function (fa) {
var ga = fa.v; if (ga.tipo !== "porta") return; da++; var ha = { op: "instancia", id: ga.id }, ia = [], ja = ga.folha;
if (!ga.correr && (ga.abreFora ? 1 : -1) === fa.tr.lado) { ha.inst = { Abre_para_fora: !ga.abreFora }; ia.push("passa a abrir para fora"); }
if ((ga.correr ? ga.largura : ga.folha) - ca < m.porta.v - 0.02 - l) { var ka = f(ba && ba.PORTAS).filter(function (Aa) { return Aa.folha / 100 >= m.porta.v + ca - l; })[0]; if (ga.famId === "ra-porta-giro" && ka) { ha.tipoId = ka.tipoId; ja = ka.folha / 100; ia.push("passa para folha de " + j(ja) + " m"); } else aa.push("A porta tem vão livre menor que 0,80 m: troque por uma maior (" + k + m.porta.f + ")."); }
if (ia.length) $.push({ id: ga.id, nome: "Porta: " + ia.join(" e "), fonte: k + m.porta.f, op: ha });
if (ga.correr) return;
var la = fa.w, ma = -fa.tr.lado, na = d().ptParede(la, ga.t, ma * (la.espessura / 2 - 0.036)), oa = ea.n, pa = ga.maoDireita ? 1 : -1, qa = [oa[1], -oa[0]], ra = d().eixoU(la.rotY);
var sa = pa * u(ra, qa);
$.push({ id: _ + "ferragem-" + da, nome: "Puxador de 40 cm e chapa de proteção na porta", fonte: k + "4.6.6.3 e 6.11.2.7", op: { op: "familia", id: _ + "ferragem-" + da, famId: "acs-porta-ferragem", tipoId: "puxador-chapa", x: i(na[0]), y: i(Y.chao), z: i(na[1]), rotY: i(Math.atan2(oa[0], oa[1])), inst: { Mao: sa > 0 ? -1 : 1, Altura_montagem: 0.95 } } });
if (da > 1) return;
var ta = [-oa[0], -oa[1]], ua = d().ptParede(la, ga.t, ma * la.espessura / 2), va = -pa, wa = ga.t + va * (ga.largura / 2 + 0.22), xa = g(la.comprimento, 0) / 2, ya = i(Math.atan2(ta[0], ta[1]));
$.push({ id: _ + "avisador", nome: "Avisador do alarme, do lado de fora", fonte: k + m.alarme.f, op: { op: "familia", id: _ + "avisador", famId: "acs-alarme", tipoId: "avisador", x: i(ua[0]), y: i(Y.chao), z: i(ua[1]), rotY: ya, inst: { Altura_montagem: Math.max(2.3, i(ga.topo - Y.chao + 0.2)) } } });
if (Math.abs(wa) < xa - 0.12) { var za = d().ptParede(la, wa, ma * la.espessura / 2); $.push({ id: _ + "placa", nome: "Placa tátil com Braille ao lado da porta", fonte: k + "5.4.1 (altura a conferir)", op: { op: "familia", id: _ + "placa", famId: "acs-placa", tipoId: "tatil", x: i(za[0]), y: i(Y.chao), z: i(za[1]), rotY: ya, inst: { Texto: "SANITÁRIO" } } }); }
}); });
if (!da) aa.push("O cômodo não tem porta modelada: sem ela não dá para conferir a chegada.");
return { itens: $, avisos: aa };
}
function R(Y) {
var Z = Y.b.B;
return [
{ texto: "Giro completo da cadeira", valor: "Ø 1,50 m", fonte: k + m.giro.f }, { texto: "Transferência ao lado da bacia", valor: "0,80 × 1,20 m", fonte: k + "7.5 b" },
{ texto: "Eixo da bacia até a barra lateral", valor: "0,40 m", fonte: k + m.barraLado.f }, { texto: "Borda da bacia, sem o assento", valor: j(Z.borda) + " m", fonte: k + m.bordaMin.f },
{ texto: "Barra lateral além da borda da bacia", valor: "0,50 m", fonte: k + m.barraAvanco.f }, { texto: "Barra do fundo além do eixo da bacia", valor: "0,30 m", fonte: k + m.barraFundoAlem.f },
{ texto: "Borda do lavatório", valor: j(o.borda - o.desce) + " m", fonte: k + m.lavMin.f }, { texto: "Aproximação de frente ao lavatório", valor: "0,80 × 1,20 m, 0,30 m por baixo", fonte: k + "7.8 e 4.2.2" },
{ texto: "Altura livre embaixo do lavatório (mínimo 0,73 m)", valor: "conferir no produto", pendente: true, fonte: k + "7.8" }
];
}
function S(Y, Z) { return Y && Y.famId === Z.famId && Y.tipoId === Z.tipoId && ["x", "y", "z", "rotY"].every(function (_) { return Math.abs(g(Y[_], 0) - g(Z[_], 0)) < 0.0015; }) && Object.keys(Z.inst || {}).every(function (_) { return (Y.inst || {})[_] === Z.inst[_]; }); }
function T(Y) {
Y = Y || {}; var Z = O(Y); if (!Z) return { ok: false, motivo: "Cômodo não encontrado. Dê nome ao banheiro (Ambiente) e tente de novo.", opcoes: [], falta: [], avisos: [] };
var _ = Z.a, $ = { obst: Z.obst, boxe: !!Y.boxe, bacia: Y.bacia || (Z.velhas.some(function (fa) { return /bacia-convencional/.test(h(fa.famId)); }) ? "valvula" : "caixa"), baciaAtual: Z.baciaAtual, lavAtual: Z.lavAtual };
var aa = M(Z.L, _, _.pts, $, 3), ba = "acsb-" + h(_.id).replace(/[^A-Za-z0-9_-]/g, "") + "-", ca = { ok: aa.sol.length > 0, ambiente: { id: _.id, nome: _.nome, area: _.area, pts: _.pts }, bacia: $.bacia, boxe: $.boxe, opcoes: [], falta: [], avisos: [], saem: [] };
var da = Q(Z, aa.lados, ba); ca.avisos = da.avisos.slice();
if (!aa.sol.length) {
aa.lados.forEach(function (fa) { for (var ga = 0.05; ga <= 1.5 + l; ga += 0.05) { var ha = N(_.pts, fa.i, ga); if (M(Z.L, _, ha, $, 1, aa.lados).sol.length) { ca.falta.push({ lado: fa.i, parede: fa.parede, m: i(ga), texto: "Faltam " + Math.round(ga * 100) + " cm: afaste a parede " + U(fa) + (fa.parede ? " (" + fa.parede + ")" : "") + "." }); break; } } });
ca.falta.sort(function (fa, ga) { return fa.m - ga.m; }); ca.falta = ca.falta.slice(0, 3);
ca.motivo = "O banheiro acessível não cabe em \"" + _.nome + "\"" + ($.boxe ? " com o boxe" : "") + "." + (ca.falta.length ? "" : " Mexer numa parede só não resolve: o cômodo é pequeno nas duas direções, ou há um móvel no caminho.");
if (Z.obst.length && M(Z.L, _, _.pts, { obst: [], boxe: $.boxe, bacia: $.bacia }, 1).sol.length) ca.motivo += " Sem " + Z.obst.map(function (fa) { return fa.nome; }).filter(Boolean).join(", ") + " no caminho, cabe.";
return ca;
}
var ea = {}; f(Y.estado && Y.estado.familias).forEach(function (fa) { if (fa) ea[fa.id] = fa; });
ca.opcoes = aa.sol.map(function (fa, ga) {
var ha = P(Z, fa, $).concat(da.itens), ia = {}; ha.forEach(function (ma) { ia[ma.id] = 1; });
var ja = Z.velhas.filter(function (ma) { return !ia[ma.id]; }), ka = ja.map(function (ma) { return { op: "apagar", id: ma.id }; });
ha.forEach(function (ma) { if (ma.op.op !== "familia" || !S(ea[ma.id], ma.op)) ka.push(ma.op); });
if (!/\b(pne|pcd|acessivel)\b/.test(h(_.norm))) ka.push({ op: "ajustarAmbiente", id: _.id, campos: { nome: h(_.nome).slice(0, 72) + " PNE" } });
var la = fa.v.e === fa.b.f ? "lavatório ao lado da bacia" : fa.v.e === fa.b.l ? "lavatório na parede da barra" : u(fa.v.e.d, fa.b.f.d) > 0.9 || u(fa.v.e.d, fa.b.f.d) < -0.9 ? "lavatório de frente para a bacia" : "lavatório do lado da transferência";
return { id: "op" + (ga + 1), nome: "Bacia na parede " + U(fa.b.f) + ", " + la, itens: ha.map(function (ma) { return { id: ma.id, nome: ma.nome, fonte: ma.fonte }; }), medidas: R(fa), ops: ka, saem: ja.filter(function (ma) { return !/^acsb-/.test(ma.id); }).map(function (ma) { return { id: ma.id, famId: ma.famId }; }),
lote: ka.length ? { op: "lote", id: "acs-banheiro-" + h(_.id), origem: "acs-banheiro", pedido: "Banheiro acessível: " + _.nome, ops: ka } : null, desenho: { sala: _.pts, bacia: fa.b.corpo, transf: fa.b.transf, lav: fa.v.corpo, aprox: fa.v.ap, boxe: fa.x ? fa.x.R : null, giro: fa.giro, r: m.giro.v / 2, portas: aa.portas, barras: [E(fa.b.f, fa.b.barraF - 0.4, fa.b.barraF + 0.4, 0.04, 0.08), E(fa.b.l, fa.b.barraL - 0.4, fa.b.barraL + 0.4, 0.04, 0.08), E(fa.v.e, fa.v.s - 0.42, fa.v.s - 0.38, 0.04, 0.08), E(fa.v.e, fa.v.s + 0.38, fa.v.s + 0.42, 0.04, 0.08)], obst: Z.obst.map(function (ma) { return ma.pts; }) } };
});
return ca;
}
function U(Y) { var Z = Y.n; return Math.abs(Z[0]) > Math.abs(Z[1]) ? (Z[0] > 0 ? "da esquerda" : "da direita") : (Z[1] > 0 ? "de cima" : "de baixo"); }
function V(Y) {
var Z = O(Y || {}); if (!Z) return null; var _ = Z.a, $ = C(Z.L, _, _.pts), aa = { ambiente: _.id, faltas: [], ok: [], desenho: { giro: null, r: m.giro.v / 2, transf: null, aprox: null } };
function ba(ya, za, Aa, Ba) { (za ? aa.ok : aa.faltas).push({ codigo: ya, texto: Aa, fonte: k + Ba }); }
function ca(ya) { return Z.moveis.filter(function (za) { return ya.test(h(za.famId)); })[0]; }
var da = ca(/bacia|vaso/i), ea = ca(/lavatorio|cuba/i), fa = f(Y.estado && Y.estado.familias).filter(function (ya) { return ya && y([g(ya.x, 0) + Math.sin(g(ya.rotY, 0)) * 0.05, g(ya.z, 0) + Math.cos(g(ya.rotY, 0)) * 0.05], _.pts); });
ba("BACIA", !!da, da ? "Bacia no modelo" : "Sem bacia no modelo", "7.7");
if (da) {
var ga = [Math.sin(g(da.rotY, 0)), Math.cos(g(da.rotY, 0))], ha = $.filter(function (ya) { return u(ya.n, ga) > 0.97; }).sort(function (ya, za) { return Math.abs(u(t([da.x, da.z], ya.p), ya.n)) - Math.abs(u(t([da.x, da.z], za.p), za.n)); })[0];
if (ha) {
var ia = u(t([da.x, da.z], ha.p), ha.d), ja = da.pts.map(function (ya) { return u(t(ya, ha.p), ha.d); }), ka = Math.min.apply(null, ja), la = Math.max.apply(null, ja), ma = Z.obst.concat(ea ? [{ pts: ea.pts }] : []);
var na = [[ka - m.moduloL.v, ka], [la, la + m.moduloL.v]].some(function (ya) { var za = E(ha, ya[0], ya[1], 0, m.moduloC.v), Aa = B(za, _.pts) && !ma.some(function (Ba) { return A(Ba.pts, za); }); if (Aa) aa.desenho.transf = za; return Aa; });
ba("TRANSFERENCIA", na, na ? "Transferência de 0,80 × 1,20 m livre ao lado da bacia" : "Não há 0,80 × 1,20 m livres ao lado da bacia para passar da cadeira", "7.5 b");
}
var oa = da.valores && g(da.valores.Altura_borda, null); if (oa != null) ba("BORDA", oa >= m.bordaMin.v - l && oa <= m.bordaMax.v + l, "Borda da bacia a " + j(oa) + " m (de 0,43 a 0,45 m)", m.bordaMin.f);
}
if (ea) { var pa = ea.valores && g(ea.valores.Altura_borda, null); if (pa != null) { pa += g(ea.y, 0) - Z.chao; ba("LAVATORIO", pa >= m.lavMin.v - 0.001 && pa <= m.lavMax.v + 0.001, "Borda do lavatório a " + j(pa) + " m (de 0,78 a 0,80 m)", m.lavMin.f); } }
var qa = fa.filter(function (ya) { return ya.famId === "acs-barra"; }).length; ba("BARRAS", qa >= 3, qa + " barra(s) de apoio (3 na bacia)", "7.7.2.2"); ba("ALARME", fa.some(function (ya) { return ya.famId === "acs-alarme" && ya.tipoId === "botao"; }), "Botão de alarme a 0,40 m", m.alarme.f);
var ra = da ? [Math.sin(g(da.rotY, 0)), Math.cos(g(da.rotY, 0))] : null; fa.forEach(function (ya) {
if (ya.famId !== "acs-barra" || !ra) return; var za = null; try { za = Y.avaliarFam(ya.famId, ya.tipoId, ya.inst); } catch (Ea) { za = null; } var Aa = (za && za.valores) || {}; if (Aa.Vertical || g(Aa.Altura_eixo, null) == null) return;
var Ba = g(Aa.Altura_eixo, 0) + g(ya.y, 0) - Z.chao, Ca = u([Math.sin(g(ya.rotY, 0)), Math.cos(g(ya.rotY, 0))], ra) > 0.9, Da = Math.abs(Ba - m.barraEixo.v) <= 0.011 || (Ca && Ba > m.barraEixo.v && Ba <= m.barraFundoCaixa.v + 0.001);
if (!Da) ba("BARRA_ALTURA", false, "Barra de apoio com o eixo a " + j(Ba) + " m (0,75 m; atrás da bacia com caixa acoplada, até 0,89 m)", Ca ? m.barraFundoCaixa.f : m.barraEixo.f);
});
var sa = K(_.pts, Z.obst.concat(da ? [{ pts: da.pts, tol: m.sobBacia.v }] : [], ea ? [{ pts: ea.pts, tol: m.sobLavatorio.v }] : [])); aa.desenho.giro = sa.length ? sa.map(function (ya) { return { c: ya, f: Math.min(1.2, x(ya, _.pts)) - (da ? Math.max(0, 1.1 - x(ya, da.pts)) : 0) - (ea ? Math.max(0, 1.0 - x(ya, ea.pts)) : 0) }; }).sort(function (ya, za) { return za.f - ya.f; })[0].c : null;
if (ea) { var ta = [Math.sin(g(ea.rotY, 0)), Math.cos(g(ea.rotY, 0))], ua = $.filter(function (ya) { return u(ya.n, ta) > 0.97; }).sort(function (ya, za) { return Math.abs(u(t([ea.x, ea.z], ya.p), ya.n)) - Math.abs(u(t([ea.x, ea.z], za.p), za.n)); })[0]; if (ua) { var va = u(t([ea.x, ea.z], ua.p), ua.d), wa = Math.max.apply(null, ea.pts.map(function (ya) { return u(t(ya, ua.p), ua.n); })), xa = E(ua, va - m.moduloL.v / 2, va + m.moduloL.v / 2, Math.max(0, wa - m.sobLavatorio.v), Math.max(0, wa - m.sobLavatorio.v) + m.moduloC.v); if (B(xa, _.pts)) aa.desenho.aprox = xa; } }
return aa;
}
function W(Y, Z) {
var _ = Y.desenho, $ = z(_.sala), aa = 0.18, ba = $[2] - $[0] + 2 * aa, ca = $[3] - $[1] + 2 * aa, da = Math.min((Z || 260) / ba, (Z || 260) * 0.95 / ca);
function ea(ia, ja) { return '<polygon points="' + ia.map(function (ka) { return ((ka[0] - $[0] + aa) * da).toFixed(1) + "," + ((ka[1] - $[1] + aa) * da).toFixed(1); }).join(" ") + '" style="' + ja + '"/>'; }
var fa = _.giro, ga = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + (ba * da).toFixed(0) + " " + (ca * da).toFixed(0) + '" width="' + (ba * da).toFixed(0) + '" height="' + (ca * da).toFixed(0) + '" role="img" aria-label="Planta do banheiro">';
ga += ea(_.sala, "fill:#fff;stroke:#39424e;stroke-width:5") + ea(_.transf, "fill:#1f6fd1;fill-opacity:.13;stroke:#1f6fd1;stroke-width:1;stroke-dasharray:4 3") + ea(_.aprox, "fill:#1f6fd1;fill-opacity:.07;stroke:#1f6fd1;stroke-width:1;stroke-dasharray:4 3");
f(_.portas).forEach(function (ia) { ga += ea(ia.slice(0, 2).concat([[ia[1][0], ia[1][1]]]), "fill:none;stroke:#f2a33a;stroke-width:7"); });
ga += '<circle cx="' + ((fa[0] - $[0] + aa) * da).toFixed(1) + '" cy="' + ((fa[1] - $[1] + aa) * da).toFixed(1) + '" r="' + (_.r * da).toFixed(1) + '" style="fill:none;stroke:#1f8a4c;stroke-width:1.6;stroke-dasharray:6 4"/>';
f(_.obst).forEach(function (ia) { ga += ea(ia, "fill:#c9ced6;stroke:#6b7480;stroke-width:1"); }); if (_.boxe) ga += ea(_.boxe, "fill:#dff1f7;stroke:#4a90a4;stroke-width:1.4");
ga += ea(_.bacia, "fill:#f4f5f7;stroke:#39424e;stroke-width:1.6") + ea(_.lav, "fill:#f4f5f7;stroke:#39424e;stroke-width:1.6"); f(_.barras).forEach(function (ia) { ga += ea(ia, "fill:#8a94a3;stroke:#39424e;stroke-width:.6"); });
function ha(ia, ja) { var ka = [(ia[0][0] + ia[2][0]) / 2, (ia[0][1] + ia[2][1]) / 2]; return '<text x="' + ((ka[0] - $[0] + aa) * da).toFixed(1) + '" y="' + ((ka[1] - $[1] + aa) * da + 3).toFixed(1) + '" text-anchor="middle" style="font:600 10px sans-serif;fill:#39424e">' + ja + "</text>"; }
return ga + ha(_.bacia, "bacia") + ha(_.lav, "lavatório") + (_.boxe ? ha(_.boxe, "boxe") : "") + '<text x="' + ((fa[0] - $[0] + aa) * da).toFixed(1) + '" y="' + ((fa[1] - $[1] + aa) * da + 4).toFixed(1) + '" text-anchor="middle" style="font:600 11px sans-serif;fill:#1f8a4c">giro 1,50 m</text></svg>';
}
var X = { resolver: T, conferir: V, svg: W, MEDIDAS: m, BACIA: n, LAV: o, bate: A, cabeNo: B, _int: { contexto: O, lados: C } };
a.AcsBanheiro = X;
if (typeof module !== "undefined" && module.exports) module.exports = X;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
