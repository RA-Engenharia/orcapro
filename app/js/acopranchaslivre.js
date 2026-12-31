/*RA:cb7d7348d69ab8d82ffbbf80004da688:7dc8a44d330dac8dafa5c0ec665cce57*/
(function (a) {
"use strict";
function b() { var W = a.BimMetalNorma || (typeof require === "function" ? (function () { try { return require("./metalnorma.js"); } catch (X) { return null; } })() : null); return W && W.ed8800 ? W.ed8800() : "2008"; }
function c(W, X) { if (a[W]) return a[W]; if (typeof require === "function") { try { return require(X); } catch (Y) {} } return null; }
function d() { return c("AcoPranchas", "./acopranchas.js"); }
function e() { return c("Prancha", "./prancha.js"); }
function f() { return c("PadraoDet", "./padraodet.js"); }
function g() { return c("AcoEnvoltorio", "./acoenvoltorio.js"); }
function h() { return c("BimDxf", "./bimdxf.js"); }
function i() { return c("AcoLigTipos", "./acoligtipos.js"); }
function j(W) { return k(W).replace(/\s*\([^)]*\)\s*$/, ""); }
function k(W) { var X = i(), Y = null; try { Y = X && X.obter ? X.obter(W) : null; } catch (Z) { Y = null; } return Y && Y.nome ? Y.nome : n(W); }
function l(W, X) { if (W == null || W === "") return X; var Y = Number(W); return isFinite(Y) ? Y : X; }
function m(W) { return Array.isArray(W) ? W : []; }
function n(W) { return W == null ? "" : String(W); }
function o(W, X) { return Math.sqrt(W * W + X * X); }
function p(W) { return ("0" + W).slice(-2); }
function q(W, X) {
if (W == null || !isFinite(W)) return "-";
X = X == null ? 2 : X;
var Y = (Math.round(W * Math.pow(10, X)) / Math.pow(10, X)).toFixed(X), Z = Y.charAt(0) === "-";
if (Z) Y = Y.slice(1); if (/^0(\.0*)?$/.test(Y)) Z = false;
var _ = Y.split("."), $ = _[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
return (Z ? "-" : "") + $ + (_[1] ? "," + _[1] : "");
}
function r(W) { return String(Math.round(W * 1000)); }
function s(W) { return n(W).replace(/\s+(Gerdau|ArcelorMittal|Usiminas|VMB|Tuper|AISC)\b.*$/i, "").replace(/^([A-Z]+)(\d)/, "$1 $2").replace(/X/g, " x ").replace(/\s+/g, " ").replace(/(\d)\.(\d)/g, "$1,$2").trim(); }
function t(W) { return (W >= 0 ? "+" : "") + q(W, 3); }
var u = "#c00000";
var v = 34;
function w(W, X) {
var Y = d(), Z = new Y.Desenho(W, X || null), _ = Y.Desenho.prototype;
Z.ent = [];
Z.linha = function ($, aa, ba, ca, da, ea) { this.ent.push({ t: "L", c: da, p: [$, aa, ba, ca] }); return _.linha.call(this, $, aa, ba, ca, da, ea); };
Z.poli = function ($, aa, ba, ca) { this.ent.push({ t: "P", c: aa, pts: $.map(function (da) { return [da[0], da[1]]; }), f: !!ba }); return _.poli.call(this, $, aa, ba, ca); };
Z.ret = function ($, aa, ba, ca, da, ea) { var fa = ba < 0 ? $ + ba : $, ga = ca < 0 ? aa + ca : aa, ha = Math.abs(ba), ia = Math.abs(ca); this.ent.push({ t: "P", c: da, pts: [[fa, ga], [fa + ha, ga], [fa + ha, ga + ia], [fa, ga + ia]], f: true }); return _.ret.call(this, $, aa, ba, ca, da, ea); };
Z.circ = function ($, aa, ba, ca, da) { this.ent.push({ t: "C", c: ca, x: $, y: aa, r: ba }); return _.circ.call(this, $, aa, ba, ca, da); };
Z.cheio = function ($, aa, ba) { this.ent.push({ t: "S", c: aa === u ? "MET-PEND" : "MET-CHEIO", pts: $.map(function (ca) { return [ca[0], ca[1]]; }) }); return _.cheio.call(this, $, aa, ba); };
Z.ponto = function ($, aa, ba, ca) { this.ent.push({ t: "S", c: ca === u ? "MET-PEND" : "MET-CHEIO", pts: [0, 1, 2, 3, 4, 5, 6, 7].map(function (da) { return [$ + ba * Math.cos(da * Math.PI / 4), aa + ba * Math.sin(da * Math.PI / 4)]; }) }); return _.ponto.call(this, $, aa, ba, ca); };
Z.texto = function ($, aa, ba, ca, da) {
da = da || {}; var ea = n(ba); if (!ea) return 0;
this.ent.push({ t: "T", c: da.cor === u ? "MET-PEND" : (da.camada || (ca >= W.T.titulo - 0.01 ? "MET-TITULO" : "MET-TEXTO")), x: $, y: da.meio ? aa + 0.37 * ca : aa, s: ea, h: ca, al: da.al || "E", rot: da.rot || 0 });
return _.texto.call(this, $, aa, ba, ca, da);
};
return Z;
}
function x(W, X, Y) {
var Z = W.modelo, _ = g(), $ = W.envoltorio || (_ ? _.ler(Z, { eixos: X.eixos }) : null);
var aa = m(Z.membros).map(function (la) {
var ma = (la.secao && la.secao.mm) || {};
return { id: la.id, peca: la.peca, nome: la.nome, papel: la.papelLivre, a: la.a, b: la.b, L: la.L, perfil: la.secao ? la.secao.nome : "", massa: l(la.secao && la.secao.massa, l(ma.massa, 0)),
d: l(ma.d, 200) / 1000, bf: l(ma.bf, l(ma.b, 100)) / 1000, tw: l(ma.tw, 6) / 1000, tf: l(ma.tf, 9) / 1000, forma: ma.forma || "", ey: la.ey || [0, 1, 0], aco: la.aco && (la.aco.id || la.aco), sec: ma };
});
var ba = aa.filter(function (la) { return la.papel === "pilar"; }).map(function (la) { var ma = la.a[1] <= la.b[1] ? la.a : la.b, na = ma === la.a ? la.b : la.a; return { m: la, x: ma[0], z: ma[2], base: ma[1], topo: na[1] }; });
var ca = $ ? m($.eixos) : [];
if (!ca.length && ba.length && _) ca = _.eixos(Z, X.eixos);
var da = function (la, ma) { return _ ? _.marcaPilar(ca, la, ma) : ""; };
ba.forEach(function (la) { la.eixo = da(la.x, la.z); });
var ea = [], fa = [];
aa.forEach(function (la) { ea.push(la.a[0], la.b[0]); fa.push(la.a[2], la.b[2]); });
ca.forEach(function (la) { if (la.dir === "x") ea.push(la.c); else fa.push(la.c); });
var ga = { x0: Math.min.apply(null, ea), x1: Math.max.apply(null, ea), z0: Math.min.apply(null, fa), z1: Math.max.apply(null, fa) };
var ha = $ ? m($.niveis) : [];
var ia = m(X.ligacoes).filter(function (la) { return la && la.info; });
var ja = m(Z.bases).map(function (la) {
var ma = ba.filter(function (oa) { return oa.m.peca === la.peca; })[0], na = ia.filter(function (oa) { var pa = m(oa.info.pecas).map(String); return pa.length === 1 && pa[0] === String(la.peca) && /^base-/.test(String(oa.info.tipologia || "")); })[0] || null;
return { b: la, p: ma, lig: na, dim: na && na.resultado && na.resultado.dimensoes ? na.resultado.dimensoes : null };
});
var ka = m(X.fundacoes).filter(function (la) { return la && la.tipoFundacao !== "estaca" && isFinite(+la.x) && isFinite(+la.z); });
return { r: W, G: Z, env: $, membros: aa, pil: ba, eixos: ca, caixa: ga, niveis: ha, ligs: ia, bases: ja, fund: ka };
}
function y(W, X) { for (var Y = 0; Y < W.length; Y++) if (X(W[Y])) return W[Y]; return W[W.length - 1]; }
function z(W, X, Y, Z, _) {
var $ = Z(X.caixa.z0), aa = Z(X.caixa.z1), ba = Y(X.caixa.x0), ca = Y(X.caixa.x1);
X.eixos.forEach(function (la) {
if (la.dir === "x") { var ma = Y(la.c), na = W.raioBalao(la.nome); W.linha(ma, $ - 30 + na, ma, aa + 30 - na, "MET-EIXO"); W.balao(ma, $ - 30, la.nome); W.balao(ma, aa + 30, la.nome); }
else { var oa = Z(la.c), pa = W.raioBalao(la.nome); W.linha(ba - 30 + pa, oa, ca + 30 - pa, oa, "MET-EIXO"); W.balao(ba - 30, oa, la.nome); W.balao(ca + 30, oa, la.nome); }
});
var da = X.eixos.filter(function (la) { return la.dir === "x"; }).map(function (la) { return la.c; }).sort(function (la, ma) { return la - ma; });
var ea = X.eixos.filter(function (la) { return la.dir === "z"; }).map(function (la) { return la.c; }).sort(function (la, ma) { return la - ma; });
if (da.length >= 2) {
var fa = da.map(function (la) { return [Y(la), $ - 10]; }), ga = []; for (var ha = 0; ha + 1 < da.length; ha++) ga.push(r(da[ha + 1] - da[ha]));
W.cadeia(fa, 0, ga, {}); if (da.length > 2) W.cadeia([fa[0], fa[fa.length - 1]], 8, [r(da[da.length - 1] - da[0])], {});
}
if (ea.length >= 2) {
var ia = ea.slice().reverse().map(function (la) { return [ba - 10, Z(la)]; }), ja = []; for (var ka = 0; ka + 1 < ia.length; ka++) ja.push(r(ea[ea.length - 1 - ka] - ea[ea.length - 2 - ka]));
W.cadeia(ia, 0, ja, {}); if (ea.length > 2) W.cadeia([ia[0], ia[ia.length - 1]], 8, [r(ea[ea.length - 1] - ea[0])], {});
}
}
function A(W, X, Y, Z, _, $) {
var aa = X.m, ba = Y(X.x), ca = Z(X.z), da = Math.max(0.6, aa.d * _), ea = Math.max(0.6, aa.bf * _), fa = Math.abs(aa.ey[0]) >= Math.abs(aa.ey[2]);
if (/^(I|H|W)/.test(aa.forma) || aa.forma === "I") W.secaoI(ba, ca, da, ea, Math.max(0.25, aa.tw * _), Math.max(0.25, aa.tf * _), { rot: fa });
else { var ga = fa ? da : ea, ha = fa ? ea : da; W.cheio([[ba - ga / 2, ca - ha / 2], [ba + ga / 2, ca - ha / 2], [ba + ga / 2, ca + ha / 2], [ba - ga / 2, ca + ha / 2]]); }
if ($) W.texto(ba + Math.max(da, ea) / 2 + 1.6, ca - Math.max(da, ea) / 2 - 1.2, $, W.E.T.marca * 0.8, {});
}
function B(W) {
var X = W.D, Y = W.d, Z = W.geo.area, _ = d(), $ = X.E.T, aa = 18;
var ba = Math.max(1, Y.caixa.x1 - Y.caixa.x0), ca = Math.max(0.5, Y.caixa.z1 - Y.caixa.z0);
var da = y(_.PADRAO_ACO.escalas.planta, function (xa) { var ya = 1000 / xa; return ba * ya + 2 * v + 8 <= Z.w - 150 && ca * ya + 2 * v + aa <= Z.h * 0.52; });
var ea = 1000 / da, fa = Z.x + 4 + v, ga = Z.y + aa + v;
function ha(xa) { return fa + (xa - Y.caixa.x0) * ea; } function ia(xa) { return ga + (xa - Y.caixa.z0) * ea; }
_.tituloVista(X, Z.x + 4, Z.y + 2, "PLANTA DE LOCAÇÃO DOS PILARES E DOS CHUMBADORES", "ESC 1:" + da);
z(X, Y, ha, ia);
Y.fund.forEach(function (xa) {
var ya = l(xa.largura, 0), za = l(xa.comprimento, ya), Aa = l(xa.giro, 0) * Math.PI / 180, Ba = Math.cos(Aa), Ca = Math.sin(Aa), Da = [l(xa.x, 0), l(xa.z, 0)];
if (!(ya > 0)) return;
var Ea = [[-ya / 2, -za / 2], [ya / 2, -za / 2], [ya / 2, za / 2], [-ya / 2, za / 2]].map(function (Fa) { return [ha(Da[0] + Fa[0] * Ba - Fa[1] * Ca), ia(Da[1] + Fa[0] * Ca + Fa[1] * Ba)]; });
X.poli(Ea, "MET-OCULTA", true);
X.texto(Ea[2][0] - 0.8, Ea[2][1] - 0.9, n(xa.id).toUpperCase() + " " + q(ya, 2) + " x " + q(za, 2), $.nota * 0.8, { al: "D", cor: null });
});
Y.bases.forEach(function (xa) {
var ya = xa.p; if (!ya) return;
var za = xa.dim, Aa = za && za.chumbadores;
if (za) {
var Ba = l(za.L, 0) / 1000 * ea, Ca = l(za.B, 0) / 1000 * ea, Da = Math.abs(ya.m.ey[0]) >= Math.abs(ya.m.ey[2]), Ea = Da ? Ba : Ca, Fa = Da ? Ca : Ba, Ga = ha(ya.x), Ha = ia(ya.z);
X.ret(Ga - Ea / 2, Ha - Fa / 2, Ea, Fa, "MET-SECUNDARIO");
if (Aa) { var Ia = l(Aa.borda, 40) / 1000 * ea, Ja = Math.max(2, l(Aa.porLado, 2)), Ka = Math.max(0.35, l(Aa.d, 19) / 2000 * ea);
[-1, 1].forEach(function (La) { for (var Ma = 0; Ma < Ja; Ma++) { var Na = La * (Ba / 2 - Ia), Oa = -(Ca / 2 - Ia) + Ma * (Ca - 2 * Ia) / (Ja - 1); X.circ(Da ? Ga + Na : Ga + Oa, Da ? Ha + Oa : Ha + Na, Ka, "MET-FINA"); } }); }
}
});
Y.pil.forEach(function (xa) { A(X, xa, ha, ia, ea, xa.m.id + "  " + xa.eixo); });
var ja = fa + ba * ea + v + 12, ka = Z.y + 4, la = {};
Y.bases.forEach(function (xa) { if (!xa.dim) return; var ya = [xa.dim.B, xa.dim.L, xa.dim.t, (xa.dim.chumbadores || {}).n, (xa.dim.chumbadores || {}).d].join("|"); (la[ya] = la[ya] || { dim: xa.dim, marcas: [], lig: xa.lig }).marcas.push(xa.b.mid); });
var ma = Object.keys(la);
if (ma.length && ja < Z.x + Z.w - 110) {
ka += _.tituloVista(X, ja, ka, "BASES - PLACAS E CHUMBADORES", "SEM ESCALA") + 2;
ma.forEach(function (xa, ya) {
var za = la[xa], Aa = za.dim, Ba = Aa.chumbadores || {};
ka += X.textos(ja, ka, [{ t: "BASE TIPO " + (ya + 1) + " - " + za.marcas.join(", ") }, { t: "PLACA " + q(Aa.B, 0) + " x " + q(Aa.L, 0) + " x " + _.espChapa(Aa.t) + " mm" }, { t: (Ba.n || 4) + " CHUMBADORES " + n(Ba.id) + " " + n(Ba.material) + ", ANCORAGEM " + q(Ba.ancoragem, 0) + " mm" }, { t: "GRAUTE SEM RETRAÇÃO 25 mm (20 A 50 mm)" }], $.nota, { wmax: Z.x + Z.w - ja - 4 }) + 3;
});
} else if (!ma.length) {
X.textos(ja < Z.x + Z.w - 110 ? ja : Z.x + 4, ja < Z.x + Z.w - 110 ? ka : ga + ca * ea + v + 4, [{ t: "PLACAS DE BASE SEM DIMENSIONAMENTO - use Ligação inteligente / Ligar todos os nós e gere as pranchas de novo", cor: u }], $.nota, { wmax: 120 });
}
var na = Math.max(ga + ca * ea + v + 6, ka + 4), oa = [], pa = W.r.reacoes || {};
Object.keys(pa).forEach(function (xa) {
var ya = pa[xa], za = ya.envELU || {}, Aa = Y.pil.filter(function (Ca) { return Ca.m.peca === ya.peca; })[0];
function Ba(Ca) { var Da = m(za[Ca]); return Da.length ? Math.max(Math.abs(Da[0]), Math.abs(Da[1])) : 0; }
oa.push([xa, n(ya.membro), Aa ? Aa.eixo : "", n(ya.tipo), q(m(za.Fy)[0], 1), q(m(za.Fy)[1], 1), q(Ba("Fx"), 1), q(Ba("Fz"), 1), q(Ba("Mx"), 1), q(Ba("Mz"), 1)]);
});
if (oa.length) {
na += _.tituloVista(X, Z.x + 4, na, "QUADRO DE CARGAS NA FUNDAÇÃO - ENVOLTÓRIA ELU", "VALORES DE CÁLCULO (kN, kN.m)") + 1;
var qa = [{ t: "APOIO", w: 16 }, { t: "PILAR", w: 14 }, { t: "EIXO", w: 16 }, { t: "BASE", w: 20 }, { t: ["Fy MÍN.", "(kN)"], w: 18 }, { t: ["Fy MÁX.", "(kN)"], w: 18 }, { t: ["Hx", "(kN)"], w: 15 }, { t: ["Hz", "(kN)"], w: 15 }, { t: ["Mx", "(kN.m)"], w: 16 }, { t: ["Mz", "(kN.m)"], w: 16 }];
var ra = Math.max(1, Math.floor((Z.y + Z.h - na - 30) / 4.6));
var sa = X.tabela(Z.x + 4, na, qa, oa.slice(0, ra), {});
if (oa.length > ra) X.texto(Z.x + 4, na + sa.h + 4, "... mais " + (oa.length - ra) + " apoio(s): ver o memorial de cálculo (reações por caso e envoltória)", $.nota, {});
var ta = m(W.r.casos).map(function (xa) { return xa.id; }).slice(0, 8), ua = Z.x + 4 + sa.w + 10;
if (ta.length && ua + 16 + ta.length * 16 <= Z.x + Z.w) {
var va = na - 0; var wa = Object.keys(pa).slice(0, ra).map(function (xa) { var ya = pa[xa].porCaso || {}; return [xa].concat(ta.map(function (za) { return ya[za] ? q(ya[za][1], 1) : "-"; })); });
X.tabela(ua, va, [{ t: "APOIO", w: 16 }].concat(ta.map(function (xa) { return { t: ["Fy " + xa, "(kN)"], w: 16 }; })), wa, {});
X.texto(ua, va - 1.6, "CARACTERÍSTICOS POR CASO (Fy)", $.nota * 0.9, {});
}
X.textos(Z.x + 4, na + sa.h + 9, ["CONVENÇÃO: reação da fundação na estrutura, eixos do modelo (x, z horizontais; y vertical para cima). Fy > 0 = compressão na fundação; Fy < 0 = arrancamento. H e M em módulo (o sinal por caso está no memorial)."], $.nota * 0.9, { wmax: Z.w - 8 });
}
return { escala: ma.length ? "INDICADA" : "1:" + da };
}
function C(W, X) {
var Y = W.D, Z = W.d, _ = W.geo.area, $ = d(), aa = Y.E.T, ba = 18;
var ca = Math.max(1, Z.caixa.x1 - Z.caixa.x0), da = Math.max(0.5, Z.caixa.z1 - Z.caixa.z0);
var ea = y($.PADRAO_ACO.escalas.planta, function (pa) { var qa = 1000 / pa; return ca * qa + 2 * v + 8 <= _.w - 140 && da * qa + 2 * v + ba <= _.h - 12; });
var fa = 1000 / ea, ga = _.x + 4 + v, ha = _.y + ba + v;
function ia(pa) { return ga + (pa - Z.caixa.x0) * fa; } function ja(pa) { return ha + (pa - Z.caixa.z0) * fa; }
$.tituloVista(Y, _.x + 4, _.y + 2, "PLANTA DO NÍVEL " + t(X.cota) + " m", "ESC 1:" + ea);
z(Y, Z, ia, ja);
var ka = Z.membros.filter(function (pa) { var qa = (pa.a[1] + pa.b[1]) / 2; return pa.papel !== "pilar" && Math.abs(qa - l(X.cotaLinha, X.cota)) <= 0.6 && Math.abs(pa.a[1] - pa.b[1]) < 0.6; });
var la = [];
ka.forEach(function (pa) {
var qa = [ia(pa.a[0]), ja(pa.a[2])], ra = [ia(pa.b[0]), ja(pa.b[2])], sa = o(ra[0] - qa[0], ra[1] - qa[1]); if (sa < 0.2) return;
var ta = pa.papel === "diagonal" ? "MET-CONTRAVENTO" : (pa.papel === "terca" ? "MET-SECUNDARIO" : "MET-PRINCIPAL");
if (pa.papel === "viga" && pa.bf * fa > 1.2) { var ua = (ra[0] - qa[0]) / sa, va = (ra[1] - qa[1]) / sa, wa = -va * pa.bf * fa / 2, xa = ua * pa.bf * fa / 2; Y.linha(qa[0] + wa, qa[1] + xa, ra[0] + wa, ra[1] + xa, ta); Y.linha(qa[0] - wa, qa[1] - xa, ra[0] - wa, ra[1] - xa, ta); }
else Y.linha(qa[0], qa[1], ra[0], ra[1], ta);
var ya = Math.atan2(ra[1] - qa[1], ra[0] - qa[0]) * 180 / Math.PI; if (ya > 90.01) ya -= 180; if (ya < -90.01) ya += 180;
var za = (qa[0] + ra[0]) / 2, Aa = (qa[1] + ra[1]) / 2, Ba = ya * Math.PI / 180, Ca = Math.max(1.2, pa.bf * fa / 2 + 1.0);
Y.texto(za + Math.sin(Ba) * Ca, Aa - Math.cos(Ba) * Ca, pa.id, aa.marca * 0.8, { al: "C", rot: ya });
la.push(pa);
});
Z.pil.filter(function (pa) { return pa.topo >= X.cota - 0.6 && pa.base <= X.cota + 0.05; }).forEach(function (pa) { A(Y, pa, ia, ja, fa, pa.m.id); });
var ma = ga + ca * fa + v + 10;
if (la.length) {
if (ma > _.x + _.w - 100) ma = _.x + _.w - 100;
var na = _.y + 4 + $.tituloVista(Y, ma, _.y + 4, "PEÇAS DO NÍVEL", null) + 1, oa = Math.max(1, Math.floor((_.y + _.h - na - 6) / 4.6));
Y.tabela(ma, na, [{ t: "MARCA", w: 14 }, { t: "PERFIL", w: 42, al: "E" }, { t: ["COMPR.", "(mm)"], w: 20 }, { t: "PAPEL", w: 22 }], la.slice(0, oa).map(function (pa) { return [pa.id, s(pa.perfil), r(pa.L), { viga: "viga", terca: "terça", diagonal: "contravent." }[pa.papel] || pa.papel]; }), {});
}
return { escala: "1:" + ea };
}
function D(W) {
var X = [], Y = g();
W.eixos.forEach(function (Z) {
var _ = W.pil.filter(function (da) { return Math.abs((Z.dir === "x" ? da.x : da.z) - Z.c) <= 0.3; });
if (_.length < 2) return;
var $ = W.env ? m(W.env.faces).filter(function (da) { return da.eixo === Z.nome; })[0] : null;
var aa = $ ? $.normal : (Z.dir === "x" ? [-1, 0] : [0, 1]), ba = [aa[1], -aa[0]];
var ca = $ ? "vista de " + { norte: "norte", sul: "sul", leste: "leste", oeste: "oeste" }[$.orientacao] : (Z.dir === "x" ? "vista do oeste" : "vista do sul");
X.push({ nome: "EIXO " + Z.nome, vista: ca, origem: Z.dir === "x" ? [Z.c, 0] : [0, Z.c], r: ba, naLinha: function (da) { return Math.abs((Z.dir === "x" ? da[0] : da[2]) - Z.c) <= 0.3; } });
});
if (W.env) m(W.env.faces).forEach(function (Z) {
if (Z.eixo || m(Z.pilares).length < 2) return;
var _ = [Z.b[0] - Z.a[0], Z.b[1] - Z.a[1]], $ = o(_[0], _[1]); if (!($ > 0)) return; _ = [_[0] / $, _[1] / $];
X.push({ nome: Z.nome.toUpperCase(), vista: "vista de fora", origem: Z.a, r: [Z.normal[1], -Z.normal[0]], naLinha: function (aa) { var ba = (aa[0] - Z.a[0]) * _[0] + (aa[2] - Z.a[1]) * _[1], ca = [Z.a[0] + _[0] * ba - aa[0], Z.a[1] + _[1] * ba - aa[2]]; return o(ca[0], ca[1]) <= 0.3; } });
});
return X;
}
function E(W, X, Y, Z, _, $, aa) {
var ba = W.E.T, ca = X.membros.filter(function (pa) { return Y.naLinha(pa.a) && Y.naLinha(pa.b); });
function da(pa) { return Z + ((pa[0] - Y.origem[0]) * Y.r[0] + (pa[2] - Y.origem[1]) * Y.r[1] - aa) * $; }
function ea(pa) { return _ - (pa - X.y0) * $; }
ca.forEach(function (pa) {
var qa = pa.papel === "diagonal" ? "MET-CONTRAVENTO" : "MET-PRINCIPAL", ra = [da(pa.a), ea(pa.a[1])], sa = [da(pa.b), ea(pa.b[1])];
if ((pa.papel === "pilar" || pa.papel === "viga") && pa.d * $ > 1.0) {
var ta = o(sa[0] - ra[0], sa[1] - ra[1]); if (ta < 0.2) return;
var ua = (sa[0] - ra[0]) / ta, va = (sa[1] - ra[1]) / ta, wa = (pa.papel === "pilar" ? pa.bf : pa.d) * $ / 2, xa = -va * wa, ya = ua * wa;
var za = (pa.a[1] + pa.b[1]) / 2, Aa = m(X.niveis).filter(function (Ha) { return Math.abs(Ha.cota - za - pa.d / 2) <= 0.03; })[0];
var Ba = pa.papel === "viga" ? (Aa ? 0 : wa) : 0;
W.poli([[ra[0] + xa, ra[1] + ya + Ba], [sa[0] + xa, sa[1] + ya + Ba], [sa[0] - xa, sa[1] - ya + Ba], [ra[0] - xa, ra[1] - ya + Ba]], qa, true);
} else W.linha(ra[0], ra[1], sa[0], sa[1], qa);
var Ca = pa.papel === "diagonal" ? (ra[1] >= sa[1] ? 0.25 : 0.75) : 0.5, Da = ra[0] + (sa[0] - ra[0]) * Ca, Ea = ra[1] + (sa[1] - ra[1]) * Ca;
var Fa = pa.papel === "pilar" ? Math.max(1.2, pa.bf * $ / 2) + 2.6 : 0, Ga = pa.papel === "viga" ? -1.6 : -2.4;
W.texto(Da + Fa, Ea + (pa.papel === "pilar" ? 0 : Ga), pa.id + (pa.papel === "pilar" || pa.papel === "viga" ? " " + s(pa.perfil) : ""), ba.marca * 0.72, { al: pa.papel === "pilar" ? "E" : "C", rot: pa.papel === "pilar" ? -90 : 0 });
});
var fa = [X.y0]; ca.forEach(function (pa) {
if (pa.papel === "diagonal") return;
var qa = (pa.a[1] + pa.b[1]) / 2, ra = pa.papel === "viga" ? m(X.niveis).filter(function (sa) { return Math.abs(sa.cota - qa - pa.d / 2) <= 0.03; })[0] : null;
(ra ? [ra.cota] : [pa.a[1], pa.b[1]]).forEach(function (sa) { if (!fa.some(function (ta) { return Math.abs(ta - sa) < 0.01; })) fa.push(sa); });
});
fa.sort(function (pa, qa) { return pa - qa; });
var ga = ca.filter(function (pa) { return pa.papel === "pilar"; }).map(function (pa) { return da(pa.a); }).sort(function (pa, qa) { return pa - qa; }), ha = ga.length ? ga[0] : Z, ia = ga.length ? ga[ga.length - 1] : Z;
fa.forEach(function (pa) { W.nivel(ha - 12, ea(pa), t(pa), -1); });
if (ga.length >= 2) { var ja = ga.map(function (pa) { return [pa, _ + 6]; }), ka = []; for (var la = 0; la + 1 < ga.length; la++) ka.push(String(Math.round((ga[la + 1] - ga[la]) / $ * 1000))); W.cadeia(ja, 0, ka, {}); }
if (fa.length >= 2) { var ma = fa.map(function (pa) { return [ia + 10, ea(pa)]; }).reverse(), na = []; for (var oa = 0; oa + 1 < ma.length; oa++) na.push(String(Math.round((ma[oa + 1][1] - ma[oa][1]) / $ * 1000))); ma.reverse(); W.cadeia(fa.map(function (pa) { return [ia + 10, ea(pa)]; }), 0, fa.slice(1).map(function (pa, qa) { return String(Math.round((pa - fa[qa]) * 1000)); }), {}); }
return ca.length;
}
function F(W, X) {
var Y = W.D, Z = W.d, _ = W.geo.area, $ = d(), aa = 16;
var ba = X.length > 1 ? 2 : 1, ca = Math.ceil(X.length / ba), da = (_.w - 8) / ba, ea = (_.h - 4) / ca;
var fa = X.map(function (ka) { var la = []; Z.membros.forEach(function (ma) { if (ka.naLinha(ma.a) && ka.naLinha(ma.b)) [ma.a, ma.b].forEach(function (na) { la.push((na[0] - ka.origem[0]) * ka.r[0] + (na[2] - ka.origem[1]) * ka.r[1]); }); }); return { mn: Math.min.apply(null, la), mx: Math.max.apply(null, la) }; });
var ga = Math.max(0.5, Z.y1 - Z.y0), ha = Math.max.apply(null, fa.map(function (ka) { return ka.mx - ka.mn; }).concat([1]));
var ia = y($.PADRAO_ACO.escalas.elevacao, function (ka) { var la = 1000 / ka; return ha * la + 50 <= da && ga * la + aa + 30 <= ea; });
var ja = 1000 / ia;
X.forEach(function (ka, la) {
var ma = la % ba, na = Math.floor(la / ba), oa = _.x + 4 + ma * da, pa = _.y + 2 + na * ea;
$.tituloVista(Y, oa, pa, "ELEVAÇÃO - " + ka.nome, "ESC 1:" + ia + " (" + ka.vista + ")");
E(Y, Z, ka, oa + 26, pa + aa + 10 + ga * ja, ja, fa[la].mn);
});
return { escala: "1:" + ia };
}
function G(W) {
var X = W.D, Y = W.d, Z = W.geo.area, _ = d(), $ = X.E.T, aa = Z.x + 4, ba = Z.y + 2;
var ca = Y.bases.filter(function (Ha) { return Ha.dim; });
if (ca.length) {
var da = ca[0].dim, ea = da.chumbadores || {}, fa = 1000 / 10 / 1000, ga = l(da.B, 300), ha = l(da.L, 400), ia = l(da.t, 16), ja = l(ea.d, 19.05), ka = l(ea.borda, 40), la = Math.max(2, l(ea.porLado, 2)), ma = l(ea.ancoragem, 300), na = ca[0].p;
var oa = Math.max(ha, ga) <= 700 ? 5 : 10, pa = 1 / oa;
ba += _.tituloVista(X, aa, ba, "PLACA DE BASE TÍPICA - " + ca.map(function (Ha) { return Ha.b.mid; }).join(", "), "ESC 1:" + oa, 1) + 6;
var qa = aa + 20, ra = ba + 4, sa = ha * pa, ta = ga * pa;
X.ret(qa, ra, sa, ta, "MET-PERFIL-CORTE");
if (na) X.secaoI(qa + sa / 2, ra + ta / 2, na.m.d * 1000 * pa, na.m.bf * 1000 * pa, Math.max(0.3, na.m.tw * 1000 * pa), Math.max(0.3, na.m.tf * 1000 * pa), { rot: true });
[-1, 1].forEach(function (Ha) { for (var Ia = 0; Ia < la; Ia++) { var Ja = Ha * (ha / 2 - ka), Ka = -(ga / 2 - ka) + Ia * (ga - 2 * ka) / (la - 1); X.furo(qa + sa / 2 + Ja * pa, ra + ta / 2 + Ka * pa, (ja + 6) / 2 * pa); } });
X.cota(qa, ra + ta, qa + sa, ra + ta, -8, String(Math.round(ha)), {});
X.cota(qa + sa, ra + ta, qa + sa, ra, -8, String(Math.round(ga)), {});
X.cota(qa, ra, qa + ka * pa, ra, 6, String(Math.round(ka)), {});
var ua = qa + sa + 40, va = ra + 6, wa = 25 * pa, xa = ma * pa;
X.ret(ua, va, sa, ia * pa, "MET-PERFIL-CORTE");
X.hachura(ua, va + ia * pa, sa, wa, 1.2, "MET-HACHURA");
X.linha(ua - 12, va + ia * pa + wa, ua + sa + 12, va + ia * pa + wa, "MET-CONTEXTO");
[-1, 1].forEach(function (Ha) { var Ia = ua + sa / 2 + Ha * (ha / 2 - ka) * pa; X.linha(Ia, va - 3, Ia, va + ia * pa + wa + xa, "MET-SECUNDARIO"); X.linha(Ia, va + ia * pa + wa + xa, Ia - Ha * 4 * ja * pa, va + ia * pa + wa + xa, "MET-SECUNDARIO"); });
X.cota(ua + sa + 4, va + ia * pa + wa, ua + sa + 4, va + ia * pa + wa + xa, -6, String(Math.round(ma)), {});
X.textos(ua, va + ia * pa + wa + xa + 8, ["PLACA " + q(ga, 0) + " x " + q(ha, 0) + " x " + _.espChapa(ia) + " mm", la * 2 + " CHUMBADORES " + n(ea.id) + " " + n(ea.material) + " COM GANCHO", "ANCORAGEM " + q(ma, 0) + " mm NO CONCRETO (TOPO DA FUNDAÇÃO)", "GRAUTE SEM RETRAÇÃO 25 mm (ACEITO 20 A 50 mm)", "FUROS DA PLACA Ø " + q(ja + 6, 0) + " mm (ALARGADOS) + ARRUELA DE CHAPA"], $.nota, { wmax: 120 });
ba = Math.max(ra + ta + 18, va + ia * pa + wa + xa + 46);
} else {
X.textos(aa, ba + 6, [{ t: "PLACA DE BASE SEM DIMENSIONAMENTO - os esforços estão no quadro de cargas (folha 01) e no memorial; use Ligação inteligente / Ligar todos os nós e gere as pranchas de novo.", cor: u }], $.nota, { wmax: Z.w - 8 });
ba += 20;
}
var ya = {}; Y.membros.forEach(function (Ha) { ya[String(Ha.peca)] = Ha; });
var za = [], Aa = {};
Y.ligs.forEach(function (Ha) {
var Ia = String(Ha.info.tipologia || ""); if (!Ia || /^base-/.test(Ia)) return;
var Ja = m(Ha.info.pecas).map(function (Ka) { var La = ya[String(Ka)]; return La ? La.id : String(Ka); }).join(" x ");
if (!Aa[Ia]) { Aa[Ia] = { tp: Ia, l: Ha, encs: [] }; za.push(Aa[Ia]); }
Aa[Ia].encs.push(Ja);
});
if (za.length) {
var Ba = 150, ea = 104, Ca = Math.max(1, Math.floor((Z.w - 8) / (Ba + 6))), Da = ba;
za.forEach(function (Ha, Ia) {
var Ja = aa + (Ia % Ca) * (Ba + 6), Ka = Da + Math.floor(Ia / Ca) * (ea + 6);
if (Ka + ea > Z.y + Z.h - 40) return;
H(X, Ha, Ia + 2, Ja, Ka, Ba, ea, ya);
});
ba = Da + Math.ceil(Math.min(za.length, Ca * Math.max(1, Math.floor((Z.y + Z.h - 40 - Da) / (ea + 6)))) / Ca) * (ea + 6) + 4;
}
var Ea = {}; Y.membros.forEach(function (Ha) { Ea[String(Ha.peca)] = Ha.id; });
var Fa = Y.ligs.map(function (Ha) {
var Ia = Ha.resultado || {}, Ja = m(Ha.info.pecas).map(function (Ka) { return Ea[String(Ka)] || String(Ka); }).join(" x ");
return [Ja, { t: j(Ha.info.tipologia) }, { t: n(Ia.resumo || "").slice(0, 120) }, q(l(Ia.razao, NaN), 2), Ia.ok ? "ATENDE" : { t: "NÃO ATENDE", cor: u }];
});
ba += _.tituloVista(X, aa, ba, "LIGAÇÕES APLICADAS NO MODELO", "DIMENSIONADAS COM OS ESFORÇOS DESTE CÁLCULO") + 1;
if (Fa.length) {
var Ga = Math.max(1, Math.floor((Z.y + Z.h - ba - 10) / 4.6));
X.tabela(aa, ba, [{ t: "ENCONTRO", w: 34 }, { t: "TIPOLOGIA", w: 70, al: "E" }, { t: "DETALHE (PARAFUSOS, CHAPAS, SOLDA)", w: Math.min(330, Z.w - 8 - 34 - 70 - 18 - 26), al: "E" }, { t: "RAZÃO", w: 18 }, { t: "SITUAÇÃO", w: 26 }], Fa.slice(0, Ga), {});
if (Fa.length > Ga) X.texto(aa, Z.y + Z.h - 4, "... mais " + (Fa.length - Ga) + " ligação(ões): ver o memorial (seção das ligações)", $.nota, {});
} else X.textos(aa, ba + 2, [{ t: "NENHUMA LIGAÇÃO DIMENSIONADA NO MODELO - os encontros e os esforços nas pontas das barras estão no memorial de cálculo.", cor: u }], $.nota, { wmax: Z.w - 8 });
return { escala: "INDICADA" };
}
function H(W, X, Y, Z, _, $, aa, ba) {
var ca = d(), da = W.E.T, ea = X.l, fa = ea.resultado || {}, ga = fa.dimensoes || {}, ha = fa.desenho || {};
var ia = ba[String(m(ea.info.pecas)[0])], ja = X.tp === "talas-mesa-paraf" ? (ia ? ia.d * 1000 : 250) + 2 * l(ga.t, 10) + 20 : (X.tp === "chapa-simples" ? Math.max(l(ga.altura, 100) + 60, ia ? ia.d * 1000 : 250) + 20 : 200);
if (/^chapa-ext-estendida(-enrij|-4es|-8)?$/.test(X.tp)) ja = l(ga.altura, 400) + 20;
else if (X.tp === "viga-continua-cabeca") ja = (ia ? ia.d * 1000 : 300) + l(ga.t, 16) + 120;
else if (X.tp === "cant-topo-assento-sr") { var ka = null; try { ka = a.PerfisAco ? a.PerfisAco.paraPerfil(ga.cat) : null; } catch (Xb) { ka = null; } ja = (ia ? ia.d * 1000 : 300) + 2 * (ka ? ka.b * 1000 : 150) + 20; }
var la = y(ca.PADRAO_ACO.escalas.detalhe, function (Xb) { return ja / Xb <= 55; }), ma = 1 / la;
var na = j(X.tp).toUpperCase();
var oa = ca.tituloVista(W, Z, _, na.length > 46 ? na.slice(0, 44) + "..." : na, "ESC 1:" + la, Y);
var pa = _ + oa + 2, qa = Z + 8, ra = _ + aa, sa = pa + 50;
var ta = [];
if (X.tp === "chapa-simples" && l(ga.altura, 0) > 0) {
var ua = ba[String(m(ea.info.pecas)[0])], va = Math.max(l(ga.altura, 100) + 60, ua ? ua.d * 1000 : 250), wa = l(ga.altura, 100), xa = l(ga.largura, 110), ya = l(ga.a, 75), za = Math.max(1, l(ga.n, 2)), Aa = l(ha.passo, 0.05) * 1000;
var Ba = qa + 10, Ca = pa + 6 + va * ma / 2;
W.ret(Ba - 3, pa + 2, 3, va * ma + 8, "MET-PERFIL-CORTE"); W.hachura(Ba - 3, pa + 2, 3, va * ma + 8, 0.8, "MET-HACHURA");
W.ret(Ba, Ca - wa * ma / 2, xa * ma, wa * ma, "MET-PERFIL");
var Da = Ba + 12 * ma, Ea = Math.min(Z + $ - 6, Ba + xa * ma + 30);
W.linha(Da, Ca - va * ma / 2, Ea, Ca - va * ma / 2, "MET-SECUNDARIO"); W.linha(Da, Ca + va * ma / 2, Ea, Ca + va * ma / 2, "MET-SECUNDARIO");
W.linha(Da, Ca - va * ma / 2, Da, Ca + va * ma / 2, "MET-SECUNDARIO");
W.quebra(Ea, Ca - va * ma / 2 - 2, Ea, Ca + va * ma / 2 + 2);
for (var Fa = 0; Fa < za; Fa++) W.furo(Ba + ya * ma, Ca + (Fa - (za - 1) / 2) * Aa * ma, 9 * ma);
W.cota(Ba, Ca + wa * ma / 2, Ba + xa * ma, Ca + wa * ma / 2, -6, String(Math.round(xa)), {});
W.cota(Ba + xa * ma, Ca + wa * ma / 2, Ba + xa * ma, Ca - wa * ma / 2, -5, String(Math.round(wa)), {});
W.solda(Ba, Ca - wa * ma / 2 + 1.5, 300, { perna: String(l(ga.solda, 5)), lados: "ambos", ls: 9, lr: 12 });
sa = Ca + va * ma / 2 + 10;
ta = ["CHAPA " + q(xa, 0) + " x " + q(wa, 0) + " x " + ca.espChapa(l(ga.t, 6.3)) + " mm SOLDADA NO APOIO (FILETE " + q(l(ga.solda, 5), 0) + " mm)", za + " PARAFUSOS " + n(ga.parafuso) + " " + n(ga.classe) + " NA ALMA DA VIGA, A " + q(ya, 0) + " mm DO APOIO"];
} else if (X.tp === "talas-mesa-paraf" && l(ga.comprimento, 0) > 0) {
var Ga = ba[String(m(ea.info.pecas)[0])], Ha = Ga ? Ga.d * 1000 : 250, Ia = Ga ? Ga.tf * 1000 : 9, Ja = l(ga.comprimento, 120), Ka = l(ga.t, 9.5), La = Math.max(1, Math.round(l(ga.n, 4) / Math.max(1, l(ga.linhas, 2)))), Ma = l(ha.passo, 0.05) * 1000;
var Na = qa + 10, Oa = pa + 8, Pa = Oa + Ha * ma, Qa = Math.min(Z + $ - 6, Na + Ja * ma + 34);
W.ret(Na - 3, Oa - 8, 3, Ha * ma + 16, "MET-PERFIL-CORTE"); W.hachura(Na - 3, Oa - 8, 3, Ha * ma + 16, 0.8, "MET-HACHURA");
W.ret(Na + 12 * ma, Oa, Qa - Na - 12 * ma, Ia * ma, "MET-SECUNDARIO"); W.ret(Na + 12 * ma, Pa - Ia * ma, Qa - Na - 12 * ma, Ia * ma, "MET-SECUNDARIO");
W.linha(Na + 12 * ma, Oa + Ia * ma, Na + 12 * ma, Pa - Ia * ma, "MET-SECUNDARIO"); W.quebra(Qa, Oa - 2, Qa, Pa + 2);
W.ret(Na, Oa - Ka * ma, Ja * ma, Ka * ma, "MET-PERFIL"); W.ret(Na, Pa, Ja * ma, Ka * ma, "MET-PERFIL");
for (var Ra = 0; Ra < La; Ra++) { var Sa = Na + (Ja - 25 - Ra * Ma) * ma; if (Sa < Na + 12 * ma) break; W.linha(Sa, Oa - Ka * ma - 1.2, Sa, Oa + Ia * ma + 1.2, "MET-FINA"); W.linha(Sa, Pa - Ia * ma - 1.2, Sa, Pa + Ka * ma + 1.2, "MET-FINA"); }
var Ta = ga.chapaAlma || {}; if (l(Ta.altura, 0) > 0) { var Ua = (Oa + Pa) / 2; W.ret(Na, Ua - l(Ta.altura, 100) * ma / 2, l(Ta.largura, 110) * ma, l(Ta.altura, 100) * ma, "MET-PERFIL"); for (var Va = 0; Va < Math.max(1, l(Ta.n, 2)); Va++) W.furo(Na + l(Ta.a, 75) * ma, Ua + (Va - (l(Ta.n, 2) - 1) / 2) * 50 * ma, 9 * ma); }
W.cota(Na, Pa + Ka * ma, Na + Ja * ma, Pa + Ka * ma, -5, String(Math.round(Ja)), {});
W.solda(Na, Oa - Ka * ma / 2, 315, { perna: "", chanfro: true, lados: "ambos", cauda: "CJP", ls: 6, lr: 12 });
sa = Pa + Ka * ma + 12;
ta = ["TALAS " + q(l(ga.largura, 100), 0) + " x " + q(Ja, 0) + " x " + ca.espChapa(Ka) + " mm NAS DUAS MESAS, PENETRAÇÃO TOTAL NO PILAR (CJP)", l(ga.n, 4) + " PARAFUSOS " + n(ga.parafuso) + " POR MESA (" + l(ga.linhas, 2) + " LINHAS, GAGE " + q(l(ga.gage, 55), 0) + " mm)" + (l(Ta.altura, 0) > 0 ? "; ALMA: CHAPA " + q(l(Ta.largura, 110), 0) + " x " + q(l(Ta.altura, 100), 0) + " x " + ca.espChapa(l(Ta.t, 6.3)) + " COM " + l(Ta.n, 2) + " " + n(Ta.parafuso) : "")];
} else if (X.tp === "contravento-barra-redonda" && l(ga.d, 0) > 0) {
var Wa = ga.chapa || {}, Xa = l(Wa.b, 150), Ya = l(Wa.t, 6.3), Za = l(ga.alfa, 45) * Math.PI / 180, _a = l(ga.d, 15.9);
var $a = qa + 8, ab = pa + 52;
W.ret($a, ab, 60, 3, "MET-PERFIL-CORTE"); W.hachura($a, ab, 60, 3, 0.8, "MET-HACHURA");
var bb = $a + 22, cb = Math.cos(Za), db = -Math.sin(Za), eb = -db, fb = cb, gb = Xa * ma;
W.poli([[bb, ab], [bb + cb * gb, ab + db * gb], [bb + cb * gb + eb * Ya * ma * 2, ab + db * gb + fb * Ya * ma * 2], [bb + eb * Ya * ma * 2, ab + fb * Ya * ma * 2]], "MET-PERFIL", true);
var hb = bb + cb * gb * 0.5 - eb * 4, ib = ab + db * gb * 0.5 - fb * 4, jb = 24, kb = _a * ma / 2 + 0.3;
W.linha(hb - cb * 10 + eb * kb, ib - db * 10 + fb * kb, hb + cb * jb + eb * kb, ib + db * jb + fb * kb, "MET-SECUNDARIO");
W.linha(hb - cb * 10 - eb * kb, ib - db * 10 - fb * kb, hb + cb * jb - eb * kb, ib + db * jb - fb * kb, "MET-SECUNDARIO");
W.retRot(hb - cb * 6, ib - db * 6, cb, db, 2.6, kb + 1.6, "MET-SECUNDARIO");
W.retRot(hb - cb * 9, ib - db * 9, cb, db, 2.6, kb + 1.6, "MET-SECUNDARIO");
W.solda(bb + 2, ab, 135, { perna: String(l(ga.solda, 5)), lados: "ambos", ls: 7, lr: 12 });
sa = ab + 14;
ta = ["BARRA REDONDA Ø " + q(_a, 1) + " mm COM ROSCA, ARRUELA BISELADA, PORCA E CONTRAPORCA", "CHAPA DE APOIO " + q(Xa, 0) + " x " + ca.espChapa(Ya) + " mm SOLDADA (FILETE " + q(l(ga.solda, 5), 0) + " mm), ÂNGULO " + q(l(ga.alfa, 45), 0) + "°"];
} else if (/^chapa-ext-estendida(-enrij|-4es|-8)?$/.test(X.tp) && l(ga.altura, 0) > 0 && ia) {
var lb = ia.d * 1000, mb = ia.tf * 1000, nb = l(ga.altura, lb), ob = l(ga.t, 16), pb = l(ga.ext, (nb - lb) / 2);
var qb = Array.isArray(ha.zs) && ha.zs.length ? ha.zs.map(function (Xb) { return Xb * 1000; }) : (function () { var Xb = Math.max(35, l(ga.d, 20) + 8), Yb = lb / 2 + pb - l(ga.borda, 30), Zb = lb / 2 - mb - Xb; return [Yb, Zb, -Zb, -Yb]; })();
var rb = qa + 10, sb = pa + 6 + nb * ma / 2, tb = rb + ob * ma, ub = Math.min(Z + $ - 6, tb + 64);
W.ret(rb - 3, sb - nb * ma / 2 - 4, 3, nb * ma + 8, "MET-PERFIL-CORTE"); W.hachura(rb - 3, sb - nb * ma / 2 - 4, 3, nb * ma + 8, 0.8, "MET-HACHURA");
W.ret(rb, sb - nb * ma / 2, ob * ma, nb * ma, "MET-PERFIL");
W.ret(tb, sb - lb * ma / 2, ub - tb, mb * ma, "MET-SECUNDARIO"); W.ret(tb, sb + lb * ma / 2 - mb * ma, ub - tb, mb * ma, "MET-SECUNDARIO");
W.linha(tb, sb - lb * ma / 2 + mb * ma, ub, sb - lb * ma / 2 + mb * ma, "MET-SECUNDARIO"); W.quebra(ub, sb - lb * ma / 2 - 2, ub, sb + lb * ma / 2 + 2);
qb.forEach(function (Xb) { var Yb = sb - Xb * ma; W.linha(rb - 4.2, Yb, tb + 1.2, Yb, "MET-FINA"); });
if (ga.nervura && l(ga.nervura.h, 0) > 0) [-1, 1].forEach(function (Xb) { var Yb = sb - Xb * lb * ma / 2; W.poli([[tb, Yb], [tb + l(ga.nervura.L, 0) * ma, Yb], [tb, Yb - Xb * l(ga.nervura.h, 0) * ma]], "MET-PERFIL", true); });
W.cota(tb, sb + nb * ma / 2, tb, sb - nb * ma / 2, -5, String(Math.round(nb)), {});
W.solda(tb, sb - lb * ma / 2 + 1.5, 315, { perna: "", chanfro: true, lados: "ambos", cauda: "CJP", ls: 6, lr: 12 });
sa = sb + nb * ma / 2 + 10;
ta = ["CHAPA " + q(l(ga.largura, 0), 0) + " x " + q(nb, 0) + " x " + ca.espChapa(ob) + " mm" + (ga.aco ? " (" + n(ga.aco) + ")" : "") + ", MESAS EM PENETRAÇÃO TOTAL (CJP)",
l(ga.n, 8) + " PARAFUSOS " + n(ga.parafuso) + " " + n(ga.classe) + " - " + qb.length + " LINHAS DE 2, GAGE " + q(l(ga.gage, 0), 0) + " mm" + (ga.nervura ? "; NERVURAS " + q(ga.nervura.h, 0) + " x " + q(ga.nervura.L, 0) + " x " + ca.espChapa(ga.nervura.t) + " (CJP)" : "") + (ga.enrijecedores ? "; ENRIJECEDORES NO PILAR " + ga.enrijecedores.b + " x " + ca.espChapa(ga.enrijecedores.t) : "")];
} else if (X.tp === "viga-continua-cabeca" && l(ga.L, 0) > 0 && ia) {
var vb = ia.d * 1000, wb = ia.tf * 1000, xb = l(ga.L, 300), yb = l(ga.t, 16), zb = l(ga.Lc, 200), Ab = ga.enrijecedores || {};
var Bb = Math.min($ - 20, xb * ma + 50), Cb = qa + 6, Db = Cb + Bb / 2, Eb = pa + 6, Fb = Eb + vb * ma;
W.ret(Cb, Eb, Bb, wb * ma, "MET-SECUNDARIO"); W.ret(Cb, Fb - wb * ma, Bb, wb * ma, "MET-SECUNDARIO"); W.quebra(Cb, Eb - 2, Cb, Fb + 2); W.quebra(Cb + Bb, Eb - 2, Cb + Bb, Fb + 2);
W.ret(Db - xb * ma / 2, Fb, xb * ma, yb * ma, "MET-PERFIL");
W.ret(Db - zb * ma / 2, Fb + yb * ma, zb * ma, 26, "MET-SECUNDARIO"); W.quebra(Db - zb * ma / 2 - 2, Fb + yb * ma + 26, Db + zb * ma / 2 + 2, Fb + yb * ma + 26);
[-1, 1].forEach(function (Xb) { var Yb = Db + Xb * l(ga.xb, xb / 2 - 40) * ma; W.linha(Yb, Fb - wb * ma - 1.2, Yb, Fb + yb * ma + 1.2, "MET-FINA"); });
if (l(Ab.t, 0) > 0) (l(Ab.x, 0) > 0 ? [-l(Ab.x, 0), l(Ab.x, 0)] : [0]).forEach(function (Xb) { W.ret(Db + Xb * ma - l(Ab.t, 10) * ma / 2, Eb + wb * ma, l(Ab.t, 10) * ma, (vb - 2 * wb) * ma, "MET-PERFIL"); });
W.cota(Db - xb * ma / 2, Fb + yb * ma, Db + xb * ma / 2, Fb + yb * ma, -6, String(Math.round(xb)), {});
W.solda(Db - zb * ma / 2, Fb + yb * ma + 1, 225, { perna: String(l(String(ga.soldaPilar || "").replace(/\D/g, ""), 5)), lados: "ambos", ls: 7, lr: 12 });
sa = Fb + yb * ma + 34;
ta = ["CHAPA DE CABEÇA " + q(xb, 0) + " x " + q(l(ga.B, 0), 0) + " x " + ca.espChapa(yb) + " mm NO TOPO DO PILAR (" + n(ga.soldaPilar) + "); PONTA DO PILAR FACEADA (CONTATO PLENO)",
"4 PARAFUSOS " + n(ga.parafuso) + " " + n(ga.classe) + " NA MESA DE BAIXO DA VIGA; " + (l(Ab.x, 0) > 0 ? "2 PARES DE ENRIJECEDORES DE APOIO SOBRE AS MESAS DO PILAR " : "PAR DE ENRIJECEDORES DE APOIO ") + l(Ab.b, 0) + " x " + ca.espChapa(l(Ab.t, 9.5)) + " (" + n(Ab.solda) + ")"];
} else if (X.tp === "cant-topo-assento-sr" && ga.cat && ia) {
var Gb = null; try { Gb = a.PerfisAco ? a.PerfisAco.paraPerfil(ga.cat) : null; } catch (Xb) { Gb = null; }
var Hb = Gb ? Gb.a * 1000 : 152, Ib = Gb ? Gb.b * 1000 : 152, Jb = Gb ? Gb.t * 1000 : 12.7, Kb = ia.d * 1000, Lb = ia.tf * 1000;
var Mb = qa + 10, Nb = pa + 4 + Ib * ma, Ob = Nb + Kb * ma, Pb = Math.min(Z + $ - 6, Mb + Hb * ma + 40);
W.ret(Mb - 3, pa + 2, 3, (Kb + 2 * Ib) * ma + 4, "MET-PERFIL-CORTE"); W.hachura(Mb - 3, pa + 2, 3, (Kb + 2 * Ib) * ma + 4, 0.8, "MET-HACHURA");
W.ret(Mb + 12.7 * ma, Nb, Pb - Mb - 12.7 * ma, Lb * ma, "MET-SECUNDARIO"); W.ret(Mb + 12.7 * ma, Ob - Lb * ma, Pb - Mb - 12.7 * ma, Lb * ma, "MET-SECUNDARIO"); W.quebra(Pb, Nb - 2, Pb, Ob + 2);
W.poli([[Mb, Nb], [Mb + Hb * ma, Nb], [Mb + Hb * ma, Nb - Jb * ma], [Mb + Jb * ma, Nb - Jb * ma], [Mb + Jb * ma, Nb - Ib * ma], [Mb, Nb - Ib * ma]], "MET-PERFIL", true);
W.poli([[Mb, Ob], [Mb + Hb * ma, Ob], [Mb + Hb * ma, Ob + Jb * ma], [Mb + Jb * ma, Ob + Jb * ma], [Mb + Jb * ma, Ob + Ib * ma], [Mb, Ob + Ib * ma]], "MET-PERFIL", true);
var Qb = l(ga.gh, 50), Rb = l(ga.gv, 50), Sb = Math.max(1, l(ga.linhasViga, 1)), Tb = l(ha.passoViga, 0.06) * 1000;
for (var Ub = 0; Ub < Sb; Ub++) { var Vb = Mb + (Qb + Ub * Tb) * ma; W.linha(Vb, Nb - Jb * ma - 1.2, Vb, Nb + Lb * ma + 1.2, "MET-FINA"); W.linha(Vb, Ob - Lb * ma - 1.2, Vb, Ob + Jb * ma + 1.2, "MET-FINA"); }
W.linha(Mb - 4.2, Nb - Rb * ma, Mb + Jb * ma + 1.2, Nb - Rb * ma, "MET-FINA"); W.linha(Mb - 4.2, Ob + Rb * ma, Mb + Jb * ma + 1.2, Ob + Rb * ma, "MET-FINA");
W.cota(Mb, Ob + Ib * ma, Mb + Hb * ma, Ob + Ib * ma, -5, String(Math.round(Hb)), {});
sa = Ob + Ib * ma + 10;
ta = ["CANTONEIRAS DE TOPO E DE ASSENTO " + n(ga.cat) + " x " + q(l(ga.comprimento, 0), 0) + " mm (SEMIRRÍGIDA, BRAÇO z = " + q(l(ga.z, 0), 0) + " mm)",
2 * Sb + " PARAFUSOS " + n(ga.parafuso) + " " + n(ga.classe) + " EM CADA MESA DA VIGA E " + l(ga.nAssentoPilar, 2) + " + 2 NO PILAR; RIGIDEZ NÃO CALCULADA"];
} else {
W.ret(qa, pa + 2, $ - 16, 30, "MET-FINA");
W.textos(qa + 2, pa + 4, [{ t: "DETALHE POR EXTENSO (o desenho 3D da ligação está no modelo):" }].concat(ca.quebrar(n(fa.resumo || k(X.tp)), da.nota, $ - 22).map(function (Xb) { return { t: Xb }; })), da.nota, { wmax: $ - 20 });
}
var Wb = Math.min(ra - 14, Math.max(sa, pa + 30));
W.textos(Z + 2, Wb, ta.concat(["ENCONTROS: " + X.encs.join("; ")]).map(function (Xb, Yb) { return { t: Xb, cor: Yb === ta.length && false ? u : null }; }), da.nota * 0.85, { wmax: $ - 4 });
if (!(fa.ok)) W.texto(Z + $ - 2, _ + 4, "NÃO ATENDE", da.nota, { al: "D", cor: u });
}
function I(W) {
var X = W.membros.slice().sort(function (Y, Z) { var _ = { pilar: 0, viga: 1, terca: 2, diagonal: 3 }; var $ = /^([A-Z]+)(\d+)$/.exec(Y.id), aa = /^([A-Z]+)(\d+)$/.exec(Z.id); return (_[Y.papel] - _[Z.papel]) || ($ && aa && $[1] === aa[1] ? +$[2] - +aa[2] : (Y.id < Z.id ? -1 : 1)); });
return X.map(function (Y) { var Z = Y.L * Y.massa; return { m: Y, kg: Z, c: [Y.id, { pilar: "pilar", viga: "viga", terca: "terça", diagonal: "contravent." }[Y.papel] || Y.papel, s(Y.perfil), n(Y.aco).replace(/^ASTM\s*/, ""), r(Y.L), q(Y.massa, 1), q(Z, 1)] }; });
}
function J(W, X, Y, Z) {
var _ = W.D, $ = W.d, aa = W.geo.area, ba = d(), ca = aa.x + 4, da = aa.y + 2;
da += ba.tituloVista(_, ca, da, "LISTA DE MATERIAIS - PERFIS" + (X ? " (CONTINUAÇÃO)" : ""), "PESO PELO EIXO DAS BARRAS (O DO CÁLCULO)") + 1;
var ea = [{ t: "MARCA", w: 16 }, { t: "PAPEL", w: 24 }, { t: "PERFIL", w: 46, al: "E" }, { t: "AÇO", w: 30 }, { t: ["COMPR.", "(mm)"], w: 22 }, { t: ["MASSA", "(kg/m)"], w: 20 }, { t: ["PESO", "(kg)"], w: 22 }];
var fa = _.tabela(ca, da, ea, Y.map(function (na) { return na.c; }), {});
if (Z) {
var ga = {}; $.membros.forEach(function (na) { var oa = s(na.perfil); (ga[oa] = ga[oa] || { n: 0, L: 0, kg: 0, massa: na.massa }); ga[oa].n++; ga[oa].L += na.L; ga[oa].kg += na.L * na.massa; });
var ha = ca + fa.w + 12, ia = aa.y + 2, ja = 0;
ia += ba.tituloVista(_, ha, ia, "RESUMO POR PERFIL", null) + 1;
var ka = Object.keys(ga).sort().map(function (na) { ja += ga[na].kg; return [na, String(ga[na].n), q(ga[na].L, 2), q(ga[na].massa, 1), q(ga[na].kg, 1)]; });
ka.push({ total: ["TOTAL DOS PERFIS", "", "", "", q(ja, 1)] });
var la = _.tabela(ha, ia, [{ t: "PERFIL", w: 46, al: "E" }, { t: "PEÇAS", w: 16 }, { t: ["COMPR.", "(m)"], w: 22 }, { t: ["MASSA", "(kg/m)"], w: 20 }, { t: ["PESO", "(kg)"], w: 24 }], ka, {});
var ma = l(W.r.cargasResumo && W.r.cargasResumo.acrescimo, 0.05);
_.textos(ha, ia + la.h + 6, ["Peso dos perfis = " + q(ja, 1) + " kg (o do cálculo: " + q(W.r.peso, 1) + " kg).", "Chapas, parafusos e soldas das ligações: + " + q(ma * 100, 0) + " % no peso próprio do cálculo (premissa); quantidades no detalhamento de fabricação.", "Áreas para pintura e o quantitativo completo: Metálica > Fabricação / Listas."], W.D.E.T.nota, { wmax: Math.max(80, aa.x + aa.w - ha - 4) });
}
return { escala: "SEM ESCALA" };
}
function K(W) { var X = /^(\d*[A-Za-z]+)/.exec(n(W)); return X ? X[1].toUpperCase() : "PERFIL"; }
function L(W) {
var X = W.r, Y = W.d, Z = {};
Y.membros.forEach(function (ca) { var da = n(ca.aco) || "[a preencher]"; (Z[da] = Z[da] || {})[K(ca.perfil)] = 1; });
var _ = { TR: "TUBO RETANGULAR", TQ: "TUBO QUADRADO", U: "PERFIL U", UE: "PERFIL Ue", BR: "BARRA REDONDA", W: "PERFIL W", L: "CANTONEIRA", "2L": "DUPLA CANTONEIRA", HP: "PERFIL HP", C: "PERFIL U", TC: "TUBO CIRCULAR", HSSR: "TUBO RETANGULAR", HSSC: "TUBO CIRCULAR", Z: "PERFIL Z", ZE: "PERFIL Ze", CARTOLA: "PERFIL CARTOLA", I: "PERFIL I" };
var $ = Object.keys(Z).map(function (ca) { return ca + " (" + Object.keys(Z[ca]).map(function (da) { return _[da] || da; }).join(", ") + ")"; }).join("; ");
var aa = Y.membros.some(function (ca) { return /^T[RQ]\b/.test(n(ca.perfil)); });
var ba = [
"COTAS EM MILÍMETROS E NÍVEIS EM METROS, SALVO INDICAÇÃO. NÃO MEDIR NO DESENHO.",
"AÇOS: " + $ + ". CHAPAS DE LIGAÇÃO E PLACAS DE BASE: ASTM A36.",
Y.ligDim && !Y.ligs.length ? { t: "PARAFUSOS, CHUMBADORES, CHAPAS E PLACAS DE BASE: DIMENSIONADOS PELO CÁLCULO (NBR 8800:2008 - QUADRO DAS LIGAÇÕES E MEMORIAL). FURO-PADRÃO = Ø + 1,5 mm (NBR 8800); PLACA DE BASE COM FURO ALARGADO E ARRUELA DE CHAPA.", attr: ' data-dimensionada="notas"' }
: { t: "PARAFUSOS, CHUMBADORES, CHAPAS E PLACAS DE BASE: A DIMENSIONAR (O CÁLCULO DAS BARRAS NÃO OS DIMENSIONA). FURO-PADRÃO = Ø + 1,5 mm (NBR 8800); PLACA DE BASE COM FURO ALARGADO E ARRUELA DE CHAPA.", cor: Y.ligs.length ? null : u },
"SOLDA: ELETRODO E70XX (AWS A5.1); FILETE CONTÍNUO COM A PERNA DO DETALHE, NUNCA MENOR QUE A MÍNIMA DA NBR 8800; SIMBOLOGIA AWS A2.4; SOLDADORES E PROCEDIMENTOS QUALIFICADOS (AWS D1.1)." + (aa ? " NÓS DE TUBO SOLDADOS EM TODO O CONTORNO, PONTAS RECORTADAS NO ENCONTRO (NBR 16239)." : ""),
"PINTURA: ACABAMENTO AZUL-AÇO ACETINADO (COR PADRÃO DO MÓDULO METÁLICO)." + (aa ? " TUBOS COM AS PONTAS VEDADAS." : ""),
"PREPARO DE SUPERFÍCIE: JATEAMENTO ABRASIVO GRAU Sa 2 1/2 (ISO 8501-1), CONFORME ABNT NBR 7348. SISTEMA DE PINTURA PELA CLASSE DE CORROSIVIDADE DO AMBIENTE DA OBRA (ISO 12944-2) E ESPESSURAS CONFORME A ESPECIFICAÇÃO DO FABRICANTE DA TINTA. INSPEÇÃO DA PINTURA: ABNT NBR 14847.",
"TOLERÂNCIAS DE FABRICAÇÃO E DE MONTAGEM: AS DA ABNT NBR 8800:2008, SEÇÃO DE FABRICAÇÃO, MONTAGEM E CONTROLE DE QUALIDADE (CONFERIR O ITEM NO TEXTO DA NORMA).",
"MARCA = PEÇA IGUAL (MESMO PAPEL, PERFIL E COMPRIMENTO). CONJUNTOS: CL = COLUNA TRELIÇADA, TS = TESOURA. COMPRIMENTO PELO EIXO (NÓ A NÓ); O DE CORTE SAI DO DESENHO DE FABRICAÇÃO.",
"GRAUTE NÃO RETRÁTIL SOB AS PLACAS DE BASE (25 mm), DEPOIS DO NIVELAMENTO E DO PRUMO.",
"CONTRAVENTOS MONTADOS JUNTO COM OS PÓRTICOS E TENSIONADOS (PORCA E CONTRAPORCA) DEPOIS DO PRUMO, DO NÍVEL E DO ALINHAMENTO.",
"CONFERIR A LOCAÇÃO E AS COTAS NA OBRA ANTES DA FABRICAÇÃO."
];
if (X.envoltorio && X.envoltorio.situacao === "interna") ba.push("ESTRUTURA DENTRO DE OUTRA EDIFICAÇÃO: SEM VENTO (DECLARADO).");
if (m(Y.bloq).length) ba.push({ t: "NÃO LIBERADO PARA FABRICAÇÃO: " + Y.bloq.join("; ") + " (VER O MEMORIAL).", cor: u });
return ba;
}
var M = ["ABNT NBR 8800:2008 - ESTRUTURAS DE AÇO", "ABNT NBR 14762:2010 - PERFIS FORMADOS A FRIO", "ABNT NBR 16239:2013 - ESTRUTURAS DE AÇO COM PERFIS TUBULARES", "ABNT NBR 6120:2019 - AÇÕES", "ABNT NBR 6123:2023 - VENTO", "ABNT NBR 8681:2003 - AÇÕES E SEGURANÇA", "AWS A2.4 (SÍMBOLOS DE SOLDA) E AWS D1.1 (SOLDAGEM)"];
function N(W) {
var X = W.d, Y = W.r, Z = [], _ = X.caixa;
var $ = { x: [], z: [] }; m(X.eixos).forEach(function (ca) { if (ca && isFinite(+ca.c) && $[ca.dir]) $[ca.dir].push(+ca.c); });
if ($.x.length > 1 && $.z.length > 1) _ = { x0: Math.min.apply(null, $.x), x1: Math.max.apply(null, $.x), z0: Math.min.apply(null, $.z), z1: Math.max.apply(null, $.z) };
if (_ && isFinite(_.x1 - _.x0) && isFinite(_.z1 - _.z0)) Z.push("PLANTA " + q(Math.max(_.x1 - _.x0, _.z1 - _.z0), 2) + " x " + q(Math.min(_.x1 - _.x0, _.z1 - _.z0), 2) + " m (ENTRE EIXOS)" + (X.tr && X.tr.porticos ? "; " + X.tr.porticos.length + " PÓRTICOS" : "") + ".");
if (Y.vento && typeof Y.vento === "object") {
var aa = Y.vento, ba = [];
[["V0", aa.V0 != null ? aa.V0 : aa.v0, " m/s"], ["Vk", aa.vk, " m/s"], ["q", aa.q, " kN/m²"]].forEach(function (ca) { var da = typeof ca[1] === "object" && ca[1] ? (ca[1].valor != null ? ca[1].valor : ca[1].v) : ca[1]; if (isFinite(+da) && ca[1] != null) ba.push(ca[0] + " = " + q(+da, 2) + ca[2]); });
if (ba.length) Z.push("VENTO (NBR 6123): " + ba.join("; ") + ".");
}
Z.push("VERIFICAÇÃO DAS BARRAS: " + (Y.aprovado ? "TODAS APROVADAS" : l(Y.falhas, 0) + " FALHA(S)") + ".");
if (isFinite(+Y.peso)) Z.push("PESO DOS PERFIS: " + q(+Y.peso, 0) + " kg.");
return Z;
}
function O(W, X, Y, Z, _, $) {
var aa = X.coluna; if (!aa || X.semColuna) return;
var ba = [];
if (_ && _.length) ba.push({ titulo: "ÍNDICE DAS FOLHAS", itens: _, numerar: false });
ba.push({ titulo: "NOTAS GERAIS", itens: Y, numerar: true }, { titulo: "NORMAS UTILIZADAS", itens: M, numerar: true });
if ($ && $.length) ba.push({ titulo: "DADOS DO PROJETO", itens: $, numerar: false });
if (!d().colunaNotas(W, X, ba)) W.texto(aa.x + 3, X.carimbo.y - 3, "(notas além do espaço: ver o memorial)", Z.T.nota * 0.8, { cor: d().VERMELHO });
}
function P() { var W = new Date(); return p(W.getDate()) + "/" + p(W.getMonth() + 1) + "/" + W.getFullYear(); }
function Q(W) {
var X = n(W), Y = /^BR\s+([\d\/]+)"?\s*\(D\s*([\d,\.]+)\s*mm\)/i.exec(X);
if (Y) return "BR Ø " + q(Number(Y[2].replace(",", ".")), 1) + " (" + Y[1] + "\")";
return s(X);
}
function R(W, X) {
X = X || {};
var Y = [], Z = d(), _ = e();
if (!W || !W.ok || W.tipo !== "livre" || !W.modelo) return { ok: false, folhas: [], avisos: [(W && W.motivo) || "As pranchas saem de um cálculo da estrutura desenhada que fechou."] };
if (!Z || !Z.Desenho || !_ || !_.carimboRA) return { ok: false, folhas: [], avisos: ["Motores de prancha (js/acopranchas.js, js/prancha.js) não carregados."] };
var $ = Z.estilo(X.padrao), aa = x(W, X, Y);
if (!aa.membros.length) return { ok: false, folhas: [], avisos: ["Resultado sem barras: não há pranchas para gerar."] };
var ba = []; aa.membros.forEach(function (Sa) { ba.push(Sa.a[1], Sa.b[1]); }); aa.y0 = Math.min.apply(null, ba); aa.y1 = Math.max.apply(null, ba);
var ca = W.situacao ? W.situacao.id : (W.aprovado ? "aprovado" : "reprovado");
var da = [];
if (ca !== "aprovado") da.push(ca === "incompleto" ? "NÃO VERIFICADO: " + m(W.naoVerificados).map(function (Sa) { return Sa.tema.toUpperCase(); }).join(", ") : "CÁLCULO REPROVADO");
var ea = c("AcoMemorialLivre", "./acomemoriallivre.js"), fa = ea && ea._int && ea._int.encontros ? ea._int.encontros(W, aa.ligs) : [];
var ga = fa.filter(function (Sa) { return !Sa.lig; }), ha = fa.filter(function (Sa) { return Sa.lig && Sa.incoerente; });
var ia = W.ligDim && m(W.ligDim.ligacoes).length ? W.ligDim : null, ja = W.nosChapa || null;
aa.ligDim = ia;
if (!aa.ligs.length && ia) {
if (ia.reprovados) da.push(ia.reprovados + " LIGAÇÃO(ÕES) QUE NÃO ATENDE(M)");
if (m(ia.naoDim).length) da.push("ENCONTROS SEM LIGAÇÃO DIMENSIONADA (" + m(ia.naoDim).join("; ").toUpperCase() + ")");
if (!(ia.cobertos && ia.cobertos.base)) da.push("PLACA DE BASE SEM DIMENSIONAMENTO");
if (ja && ja.reprovados) da.push(ja.reprovados + " NÓ(S) DE CHAPA QUE NÃO ATENDE(M)");
} else if (!aa.ligs.length) da.push("LIGAÇÕES SEM DIMENSIONAMENTO");
else {
if (ga.length) da.push(ga.length + " ENCONTRO(S) SEM LIGAÇÃO DIMENSIONADA");
if (aa.ligs.some(function (Sa) { return !(Sa.resultado && Sa.resultado.ok); })) da.push("LIGAÇÃO QUE NÃO ATENDE");
if (ha.length) da.push("LIGAÇÃO INCOERENTE COM O CÁLCULO");
if (aa.ligs.some(function (Sa) { return Sa.resultado && m(Sa.resultado.naoVerificadoCritico).length; })) {
var ka = aa.ligs.map(function (Sa) { return m(Sa.resultado && Sa.resultado.naoVerificadoCritico).join(" "); }).join(" "), la = [];
if (/qu[íi]mico/i.test(ka)) la.push("CHUMBADOR QUÍMICO: DADOS DO FABRICANTE"); if (/fck/i.test(ka)) la.push("ANCORAGEM DO CHUMBADOR: FCK DA FUNDAÇÃO");
da.push("LIGAÇÃO COM VERIFICAÇÃO NÃO FEITA (" + (la.length ? la.join("; ") : "PENDÊNCIA CRÍTICA") + ")");
}
if (aa.ligs.some(function (Sa) { return !Sa.comCalculo; })) da.push("LIGAÇÃO NÃO REFEITA COM ESTE CÁLCULO");
else if (aa.ligs.some(function (Sa) { return Sa.confere === false; })) da.push("LIGAÇÃO DESENHADA DIFERENTE DO DIMENSIONADO");
}
if (aa.ligs.length || !ia) { if (aa.bases.some(function (Sa) { return !Sa.dim; })) da.push("PLACA DE BASE SEM DIMENSIONAMENTO"); }
else if (aa.bases.some(function (Sa) { return Sa.lig && !(Sa.lig.resultado && Sa.lig.resultado.ok); })) { if (da.indexOf("LIGAÇÃO QUE NÃO ATENDE") < 0) da.push("PLACA DE BASE QUE NÃO ATENDE"); }
if (aa.ligs.some(function (Sa) { return Sa.resultado && Sa.resultado.ajusteCota; })) da.push("AJUSTE DE COTA DA FUNDAÇÃO PENDENTE");
aa.bloq = da;
var ma = (ca !== "aprovado" ? l(W.falhas, 0) : 0) + (ia && !aa.ligs.length ? l(ia.reprovados, 0) : 0) + (ja && !aa.ligs.length ? l(ja.reprovados, 0) : 0) + ga.length;
var na = da.length ? "NÃO LIBERADO" + (ma ? " — " + ma + " PEÇA(S)" : "") + " - " + da.join(" · ") : "";
if (da.length && ca === "aprovado") Y.push("As pranchas saem com 'NÃO LIBERADO' (sem o RT no carimbo): " + da.join("; ") + ".");
if (ca !== "aprovado") Y.push("O cálculo não está aprovado (" + (ca === "incompleto" ? "incompleto: " + m(W.naoVerificados).map(function (Sa) { return Sa.tema + " — " + Sa.motivo; }).join("; ") : W.falhas + " falha(s)") + "): as pranchas saem com a faixa 'NÃO LIBERADO' (sem o RT no carimbo).");
if (!aa.ligs.length && ia) Y.push("Ligações dimensionadas pelo cálculo (js/metalligdim.js): " + ia.resumo + ".");
else if (!aa.ligs.length) Y.push("Nenhuma ligação dimensionada no modelo: as folhas de locação e detalhes saem com a pendência em vermelho (use Ligação inteligente / Ligar todos os nós).");
else if (aa.ligs.some(function (Sa) { return !(Sa.resultado && Sa.resultado.ok); })) Y.push(aa.ligs.filter(function (Sa) { return !(Sa.resultado && Sa.resultado.ok); }).length + " ligação(ões) que NÃO atende(m) com os esforços deste cálculo: em vermelho no quadro das ligações.");
var oa = _.FORMATOS[X.formato] ? X.formato : "A1", pa = _.geometria(oa, "paisagem", "RA");
var qa = n(X.codigo).trim() || "EST-MET", ra = (n(X.revisao).trim() || "R00").toUpperCase(), sa = n(X.data).trim() || P();
var ta, ua = c("AcoPranchasTrelica", "./acopranchastrelica.js");
if (ua && ua.detectar(aa)) {
ua.preparar(aa); aa.foto3d = typeof X.foto3d === "function";
if (!aa.foto3d) Y.push("Perspectiva 3D (volumetria): a folha sai só com o 3D do BIM aberto (a imagem é a foto da própria cena, BIM.fotoIso).");
ta = ua.defs(aa);
} else {
ta = [{ id: "locacao", titulo: "LOCAÇÃO DOS PILARES E DOS CHUMBADORES", fn: B }];
aa.niveis.forEach(function (Sa) { ta.push({ id: "nivel-" + Sa.id, titulo: "PLANTA DO NÍVEL " + t(Sa.cota), fn: function (Ta) { return C(Ta, Sa); } }); });
var va = D(aa);
for (var wa = 0; wa < va.length; wa += 4) (function (Sa, Ta) { ta.push({ id: "elevacoes" + (Ta ? "-" + (Ta / 4 + 1) : ""), titulo: "ELEVAÇÕES - " + Sa.map(function (Ua) { return Ua.nome; }).join(", "), fn: function (Ua) { return F(Ua, Sa); } }); })(va.slice(wa, wa + 4), wa);
if (!va.length) Y.push("Nenhum eixo com 2 pilares ou mais: sem folha de elevação.");
ta.push({ id: "detalhes", titulo: "DETALHES - PLACA DE BASE E LIGAÇÕES", fn: G });
var xa = I(aa), ya = Math.max(10, Math.floor((pa.area.h - 40) / 4.6));
for (var za = 0; za < xa.length; za += ya) (function (Sa, Ta, Ua) { ta.push({ id: "materiais" + (Ta ? "-" + (Ta + 1) : ""), titulo: "LISTA DE MATERIAIS" + (Ta ? " (CONTINUAÇÃO)" : ""), fn: function (Va) { return J(Va, Ta, Sa, Ua); } }); })(xa.slice(za, za + ya), za / ya, za + ya >= xa.length);
}
var Aa = $.T.nota * 1.2, Ba = da.length ? Z.quebrar(na, Aa, pa.area.w - 8) : [], Ca = Ba.length ? Ba.length * Aa * 1.45 + 4 : 0;
function Da(Sa) {
var Ta = _.geometria(_.FORMATOS[Sa] ? Sa : oa, "paisagem", "RA"), Ua = da.length ? Z.quebrar(na, Aa, Ta.area.w - 8) : [];
var Va = Ua.length ? Ua.length * Aa * 1.45 + 4 : 0, Wa = {}; Object.keys(Ta).forEach(function (Xa) { Wa[Xa] = Ta[Xa]; });
Wa.area = { x: Ta.area.x, y: Ta.area.y, w: Ta.area.w, h: Ta.area.h - Va }; Wa.areaTotal = Ta.area; Wa.faixaB = Ua; return Wa;
}
void Ca; void Ba;
var Ea = ta.map(function (Sa) { return Sa.id; });
var Fa = { d: aa, r: W, E: $, op: X, avisos: Y, br: q, perfil: Q, nivel: function (Sa) { return (Sa >= 0 ? (Math.abs(Sa) < 0.0005 ? "±" : "+") : "") + q(Sa, 3); },
numFolha: function (Sa) { var Ta = Ea.indexOf(Sa); return Ta >= 0 ? p(Ta + 1) : "--"; }, reservaBaixo: 0 };
var Ga = ta.map(function (Sa, Ta) {
var Ua = Da(Sa.formato || oa), Va = w($, X.depurar ? [] : null), Wa = {}; Object.keys(Fa).forEach(function (Za) { Wa[Za] = Fa[Za]; }); Wa.D = Va; Wa.n = Ta + 1; Wa.geo = Ua; Wa.area = Ua.area;
var Xa = {};
try { Xa = Sa.fn(Wa) || {}; } catch (Za) { Y.push("Folha " + p(Ta + 1) + " (" + Sa.titulo + "): " + (Za && Za.message ? Za.message : String(Za))); Va.texto(Ua.area.x + 10, Ua.area.y + 20, "ERRO AO DESENHAR ESTA FOLHA - ver avisos", $.T.titulo, { cor: u }); }
if (Ua.faixaB.length) { var Ya = Ua.areaTotal.y + Ua.areaTotal.h - 2 - (Ua.faixaB.length - 1) * Aa * 1.45; Ua.faixaB.forEach(function (Za, _a) { Va.texto(Ua.areaTotal.x + Ua.areaTotal.w - 4, Ya + _a * Aa * 1.45, Za, Aa, { al: "D", cor: u }); }); }
return { def: Sa, D: Va, geo: Ua, formato: _.FORMATOS[Sa.formato] ? Sa.formato : oa, escala: Xa.escala || "INDICADA", rotulo: p(Ta + 1) };
});
var Ha = X.empresa, Ia = Ha && typeof Ha === "object" ? Ha : null, Ja = ra.replace(/^R/i, "") || "00";
function Ka(Sa) { return n(Sa).trim() || "[a preencher]"; }
var La = String((Ia && Ia.nome) || Ha || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
function Ma(Sa) { var Ta = n(Sa).trim(); return Ta && La && Ta.toUpperCase().replace(/[^A-Z0-9]/g, "") === La ? "" : Ta; }
var Na = _.normalizar({ id: "acopranchaslivre", nome: "Estrutura metálica - projeto executivo", formato: oa, orientacao: "paisagem", origem: "metalica",
carimbo: { modelo: "RA", empresa: Ia ? "" : n(Ha), responsavel: da.length ? "" : n(X.responsavel), registro: da.length ? "" : n(X.registro), titulo: da.length ? "" : n(X.tituloProfissional), obra: Ka(X.obra), proprietario: Ma(X.proprietario),
contratante: Ma(X.contratante || X.proprietario), local: n(X.local).trim(), codigo: qa, data: sa, revisoes: [[Ja, n(X.descricaoRevisao) || "EMISSÃO INICIAL - PROJETO EXECUTIVO", sa]] },
folhas: Ga.map(function (Sa, Ta) { return { id: Sa.def.id, n: Ta + 1, conteudo: Sa.def.titulo, escala: Sa.escala, numero: qa + " " + ra }; }) });
if (!Ia || !n(Ia.nome).trim()) Y.push("Carimbo sem a razão social da empresa (cadastro da conta): o bloco do escritório sai em branco.");
if (!n(X.responsavel).trim() && !(Ia && n(Ia.responsavel).trim())) Y.push("Carimbo sem o responsável técnico.");
if (!X.logo) Y.push("Carimbo sem o logo da empresa.");
var Oa = L(Fa), Pa = N(Fa);
var Qa = Ga.map(function (Sa) { return qa + "-" + Sa.rotulo + "  " + Sa.def.titulo + " (" + Sa.formato + ", " + Sa.escala + ")"; });
var Ra = Ga.map(function (Sa, Ta) {
var Ua = Sa.geo, Va = Ua.papel.w, Wa = Ua.papel.h, Xa = Ua.moldura;
var Ya = w($), Za = Na.folhas[Ta];
Ya.ret(Xa.x, Xa.y, Xa.w, Xa.h, "MET-MOLDURA");
O(Ya, Ua, Oa, $, Ta === 0 ? Qa : null, Pa);
Z.carimbo(Ya, Na, Za, Ua, Ia, X.logo || null, Sa.rotulo + "/" + p(Ga.length));
var _a = qa + "-" + Sa.rotulo;
var $a = '<svg xmlns="http://www.w3.org/2000/svg" width="' + Va + 'mm" height="' + Wa + 'mm" viewBox="0 0 ' + Va + " " + Wa + '" font-family="' + Z.FONTE + '" data-folha="' + Sa.def.id + '" data-numero="' + _a + '">' +
"<title>" + (_a + " - " + Sa.def.titulo + " - " + ra).replace(/&/g, "&amp;").replace(/</g, "&lt;") + "</title>" + '<rect x="0" y="0" width="' + Va + '" height="' + Wa + '" fill="#fff"/><g data-corpo="1">' + Sa.D.svg() + "</g>" + Ya.svg() + "</svg>";
return { id: Sa.def.id, rotulo: Sa.rotulo, numero: _a, titulo: Sa.def.titulo, formato: Sa.formato, escala: Sa.escala, svg: $a, ent: Sa.D.ent.concat(Ya.ent), nCorpo: Sa.D.ent.length, area: Ua.areaTotal, areaUtil: Ua.area,
caixasTexto: X.depurar ? Sa.D.caixas : undefined, carimbo: { pr: Na, folha: Za, geo: Ua, empresa: Ia, rotulo: Sa.rotulo + "/" + p(Ga.length), logo: !!X.logo }, E: $ };
});
Ra.forEach(function (Sa) { if (/NaN|undefined/.test(Sa.svg)) Y.push("Folha " + Sa.numero + ": há valor inválido (NaN/undefined) no desenho."); });
return { ok: true, folhas: Ra, avisos: Y, trelica: !!aa.tr };
}
var S = { "MET-MOLDURA": ["FOLHA-MOLDURA", 0.5, null, 7], "MET-PEND": ["MET-PENDENCIA", 0.25, "TRACEJADO", 1], "MET-CHEIO": ["EST-FORMA-CORTE", null, null, null], "MET-TEXTO": ["EST-TEXTO", null, null, null] };
function T(W, X, Y) {
var Z = d(), _ = f(), $, aa, ba = null, ca = null;
if (S[X]) { $ = S[X][0]; aa = S[X][1]; ba = S[X][2]; ca = S[X][3]; }
else { $ = (Z.PADRAO_ACO.camadas[X]) || "EST-LINHA-FINA"; }
var da = null; try { da = _ ? _.linhaDe(_.padraoRA(), $) : null; } catch (ea) { da = null; }
if (aa == null) aa = da ? da.mm : ((Y.camadas[X] || {}).mm || 0.18);
if (ca == null) ca = da ? da.aci : 7;
if (!ba && da && da.dash) ba = $ === "EST-EIXO" || $ === "EST-LIMITE" ? "TRACO-PONTO" : "TRACEJADO";
return W.camada($, aa, ba || "CONTINUOUS", ca);
}
function U(W) {
var X = h(), Y = d(), Z = e(); if (!X || !W) return "";
var _ = W.carimbo.geo, $ = _.papel.h, aa = W.E, ba = X.novoDoc({ unidade: "mm" });
ba.escala = 1;
function ca(ja) { return $ - ja; }
m(W.ent).forEach(function (ja) {
var ka = T(ba, ja.c, aa);
if (ja.t === "L") ba.linha(ka, ja.p[0], ca(ja.p[1]), ja.p[2], ca(ja.p[3]));
else if (ja.t === "P") ba.poli(ka, ja.pts.map(function (pa) { return [pa[0], ca(pa[1])]; }), ja.f);
else if (ja.t === "C") ba.circulo(ka, ja.x, ca(ja.y), ja.r);
else if (ja.t === "S") ba.hachura(ka, [ja.pts.map(function (pa) { return [pa[0], ca(pa[1])]; })], null, true);
else if (ja.t === "T") {
var la = Y.largTexto(ja.s, ja.h), ma = -(ja.rot || 0) * Math.PI / 180, na = ja.x, oa = ja.y;
if (ja.al === "D") { na = ja.x - la * Math.cos(ma); oa = ja.y + la * Math.sin(ma); }
ba.texto(ka, na, ca(oa), ja.h * 0.72, ja.s, ja.rot ? -ja.rot : 0, ja.al === "C");
}
});
var da = W.carimbo, ea = Z.carimboRA(da.pr, da.folha, null, da.empresa || null, _, { logos: da.logo ? 1 : 0 }), fa = Z.CAMADAS_CARIMBO_RA;
Object.keys(fa).forEach(function (ja) { ba.especificar(ja, fa[ja][1], null, fa[ja][0]); });
function ga(ja) { return ea.x + ja; } function ha(ja) { return ca(ea.y + ja); }
ea.retangulos.forEach(function (ja) { ba.poli(ja.camada, [[ga(ja.x), ha(ja.y)], [ga(ja.x + ja.w), ha(ja.y)], [ga(ja.x + ja.w), ha(ja.y + ja.h)], [ga(ja.x), ha(ja.y + ja.h)]], true); });
ea.linhas.forEach(function (ja) { ba.linha(ja.camada, ga(ja.x1), ha(ja.y1), ga(ja.x2), ha(ja.y2)); });
ea.logos.forEach(function (ja) { ba.texto("RA-CARIMBO-LOGO", ga(ja.x + ja.w / 2), ha(ja.y + ja.h / 2) - 1.25 * ea.k, 2.5 * ea.k, "[LOGO]", 0, true); });
ea.textos.forEach(function (ja) { ba.texto(ja.camada, ga(ja.x), ha(ja.y), ja.h, ja.campo === "folha" && da.rotulo ? da.rotulo : ja.s, 0, ja.al === "C"); });
var ia = X.escrever(ba);
return ia.replace(/(\r?\n)RA-ARIAL(\r?\n)/g, "$1RA_TQS$2").replace(/(\r?\n)arial\.ttf(\r?\n)/g, "$1romans.shx$2");
}
var V = { gerar: R, dxf: U, _int: { perfilTxt: Q, extrair: x, planosElevacao: D, linhasMateriais: I, perfilCurto: s } };
a.AcoPranchasLivre = V;
if (typeof module !== "undefined" && module.exports) module.exports = V;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
