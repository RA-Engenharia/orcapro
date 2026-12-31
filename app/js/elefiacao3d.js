/*RA:38355a0a25b95b0bec4ae62aced408a0:676f4cd8b4b89887ff81996f957ccb9a*/
(function (a) {
"use strict";
function b(ga, ha) {
if (a[ga]) return a[ga];
if (typeof require === "function") { try { return require(ha); } catch (ia) {} }
return null;
}
function c(ga, ha) { var ia = Number(ga); return isFinite(ia) ? ia : ha; }
function d(ga) { return Array.isArray(ga) ? ga : []; }
function e(ga) { return ga == null ? "" : String(ga); }
var f = 0.001;
function g(ga, ha) { return [ga[0] + ha[0], ga[1] + ha[1], ga[2] + ha[2]]; }
function h(ga, ha) { return [ga[0] - ha[0], ga[1] - ha[1], ga[2] - ha[2]]; }
function i(ga, ha) { return [ga[0] * ha, ga[1] * ha, ga[2] * ha]; }
function j(ga, ha) { return ga[0] * ha[0] + ga[1] * ha[1] + ga[2] * ha[2]; }
function k(ga, ha) { return [ga[1] * ha[2] - ga[2] * ha[1], ga[2] * ha[0] - ga[0] * ha[2], ga[0] * ha[1] - ga[1] * ha[0]]; }
function l(ga) { return Math.sqrt(j(ga, ga)); }
function m(ga) { var ha = l(ga); return ha > 1e-12 ? [ga[0] / ha, ga[1] / ha, ga[2] / ha] : [0, 0, 0]; }
function n(ga) { return Array.isArray(ga) ? ga : [c(ga.x, 0), c(ga.y, 0), c(ga.z, 0)]; }
function o(ga) { var ha = Math.abs(ga[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0]; return m(k(ha, ga)); }
function p(ga, ha, ia) { var ja = Math.cos(ia), ka = Math.sin(ia); return g(g(i(ga, ja), i(k(ha, ga), ka)), i(ha, j(ha, ga) * (1 - ja))); }
function q() { return b("EleGeo", "./elegeo.js"); }
function r() { return b("EleCatalogoDados", "./elecatalogodados.js"); }
function s() { return b("EleTabelas", "./eletabelas.js"); }
var t = {
preto: "isolação preta", vermelho: "isolação vermelha", branco: "isolação branca", "azul-claro": "isolação azul", verde: "isolação verde", "verde-amarelo": "isolação verde-amarela", cinza: "isolação cinza", cobre: "cobre"
};
var u = { preto: "#1c1c1e", vermelho: "#c0282d", branco: "#eeeeea", "azul-claro": "#3d86d6", verde: "#2e9e3e", "verde-amarelo": "#4fa02a", "amarelo-pe": "#f2c400", cinza: "#8a8d90", cobre: "#b87333" };
var v = { A: "vermelho", B: "vermelho", C: "vermelho" };
var w = { F: "fase", N: "neutro", PE: "proteção (PE)", R: "retorno" };
var x = { F: 0, N: 1, PE: 2, R: 3 };
function y(ga) {
var ha = c(ga, 1.5), ia = r(), ja = "cabo_750v_" + String(ha).replace(".", "_"), ka = ia ? ia.item(ja) : null;
if (ka && ka.cotas.diametro_externo_mm) return { mm: ka.cotas.diametro_externo_mm, fonte: "catalogo", id: ja, nivel: (ka.cotas_nivel && ka.cotas_nivel.diametro_externo_mm) || ka.fonte.nivel };
var la = s(), ma = la && la.DIAMETRO_CABO && la.DIAMETRO_CABO.mm ? la.DIAMETRO_CABO.mm[ha] : null;
return ma ? { mm: ma, fonte: "eletabelas", id: null, nivel: "primaria-lida" } : { mm: 1.6 * Math.sqrt(ha) + 1.4, fonte: "proporcao", id: null, nivel: "sem-fonte-conferir" };
}
function z(ga, ha, ia, ja) {
var ka = [], la = e(ha) || "A", ma = y(ia).mm, na;
function oa(pa, qa, ra) { ka.push({ circuito: e(ja), secao: c(ia, 1.5), funcao: pa, cor: qa, d_mm: ma, pe: pa === "PE", ordem: x[pa] * 10 + ra }); }
for (na = 0; na < c(ga && ga.F, 0); na++) oa("F", v[la.charAt(Math.min(na, la.length - 1))] || "preto", na);
for (na = 0; na < c(ga && ga.N, 0); na++) oa("N", "azul-claro", na);
for (na = 0; na < c(ga && ga.PE, 0); na++) oa("PE", "verde", na);
for (na = 0; na < c(ga && ga.R, 0); na++) oa("R", "preto", na);
return ka;
}
function A(ga) {
var ha = {};
d(ga && ga.circuitos).forEach(function (ka) {
var la = ka.dim ? ka.dim.secao : null; if (la == null) return;
Object.keys(ka.cond || {}).forEach(function (ma) { (ha[ma] = ha[ma] || []).push.apply(ha[ma], z(ka.cond[ma], ka.fases, la, ka.id)); });
});
var ia = ga && ga.alimentador, ja = ga && ga.fases && d(ga.fases.fases).join("");
if (ia && ia.secao && ja) d(ia.trechos).forEach(function (ka) { (ha[ka] = ha[ka] || []).push.apply(ha[ka], z({ F: ja.length, N: 1 }, ja, ia.secao, "alimentador").concat(z({ PE: 1 }, ja, ia.pe, "alimentador"))); });
return { porTrecho: ha, origem: "analise" };
}
function B(ga) { var ha = { F: 0, N: 0, PE: 0, R: 0 }; e(ga).split(" ").forEach(function (ia) { if (!ia) return; if (ia === "F") ha.F++; else if (ia === "N") ha.N++; else if (ia === "T" || ia === "PE") ha.PE++; else ha.R++; }); return ha; }
function C(ga) {
var ha = {}, ia = ga && ga.instalacoes ? ga.instalacoes : {}, ja = d(ga && ga.familias).filter(function (na) { return na && (na.famId === "ele-quadro" || na.famId === "ra-quadro-distribuicao"); })[0], ka = null;
try { ka = ja && ja.inst && ja.inst.Projeto_eletrico ? JSON.parse(ja.inst.Projeto_eletrico) : null; } catch (na) { ka = null; }
var la = {}; d(ka && ka.circuitos).forEach(function (na) { la[na.id] = na; });
var ma = {};
d(ia.ligacoes).forEach(function (na) {
var oa = e(na.circuito) || e(na.id);
Object.keys(na.fiacao || {}).forEach(function (pa) { ma[oa + "|" + pa] = { c: na.fiacao[pa].c, secao: c(na.secao, 1.5) }; });
});
if (ka && ka.eletrodutos) {
Object.keys(ka.eletrodutos).forEach(function (na) {
var oa = ka.eletrodutos[na]; oa = Array.isArray(oa) ? oa : (oa && Array.isArray(oa.circuitos) ? oa.circuitos : []);
oa.forEach(function (pa) {
var qa = la[pa]; if (!qa) return;
var ra = ma[pa + "|" + na], sa = e(qa.fases).length === 2, ta = ra ? B(ra.c) : { F: sa ? 2 : 1, N: sa ? 0 : 1, PE: 1, R: 0 };
(ha[na] = ha[na] || []).push.apply(ha[na], z(ta, qa.fases, qa.secao, qa.id));
});
});
} else {
Object.keys(ma).forEach(function (na) {
var oa = na.split("|"), pa = oa[0], qa = oa.slice(1).join("|"), ra = la[pa];
(ha[qa] = ha[qa] || []).push.apply(ha[qa], z(B(ma[na].c), ra ? ra.fases : "A", ma[na].secao, pa));
});
}
return { porTrecho: ha, origem: "estado", aproximada: true };
}
var D = { ligada: false, tubosOpacidade: 0.28, forcada: null };
var E = { chave: null, fia: null };
function F(ga) {
var ha = ga && ga.instalacoes ? ga.instalacoes : {}, ia = d(ga && ga.familias).filter(function (ja) { return ja && (ja.famId === "ele-quadro" || ja.famId === "ra-quadro-distribuicao"); })[0];
return JSON.stringify([d(ha.trechos).map(function (ja) { return [ja.id, ja.dn, ja.material, n(ja.p1), n(ja.p2)]; }), ia && ia.inst ? ia.inst.Projeto_eletrico : null,
d(ga && ga.familias).length, d(ga && ga.familias).filter(function (ja) { return ja && ja.famId === "ele-padrao-entrada"; }).map(function (ja) { return [ja.id, ja.tipoId, ja.x, ja.y, ja.z, ja.rotY, ja.inst]; }), d(ha.pecas).length, d(ha.ligacoes).map(function (ja) { return [ja.id, ja.circuito, ja.fiacao]; })]);
}
function G(ga, ha, ia) {
ia = ia || {};
if (ia.fiacao) return ia.fiacao;
if (D.forcada) return D.forcada;
var ja = null; try { ja = F(ga); } catch (na) { ja = null; }
if (ja && E.chave === ja && E.fia) return E.fia;
var ka = b("EleCircuitos", "./elecircuitos.js"), la = null;
if (ka && typeof ha === "function") { try { var ma = ka.analisar({ estado: ga, avaliarFam: ha }); if (ma && ma.ok) la = A(ma); } catch (na) { la = null; } }
if (!la) la = C(ga);
E.chave = ja; E.fia = la; return la;
}
function H(ga, ha) {
var ia = ga.length, ja = 0, ka, la = [], ma, na = -Math.PI / 2;
ga.forEach(function (ya) { if (ya > ja) ja = ya; });
function oa(ya, za, Aa, Ba) { for (var Ca = 0; Ca < ya && la.length < ia; Ca++) { var Da = na + Ba + 2 * Math.PI * Ca / ya; la.push({ x: za * Math.cos(Da), y: za * Math.sin(Da) }); } }
if (ia === 0) return { pos: [], contido: 0, cabe: true, folga: ha / 2, escala: 1 };
if (ia === 1) la.push({ x: 0, y: 0 });
else if (ia <= 6) { ma = ja / (2 * Math.sin(Math.PI / ia)); oa(ia, ma, 0, 0); }
else {
la.push({ x: 0, y: 0 });
var pa = Math.min(ia - 1, ia <= 7 ? 6 : (ia <= 9 ? ia - 1 : 6)), qa = Math.max(ja, ja / (2 * Math.sin(Math.PI / pa)));
oa(pa, qa, 0, 0);
if (la.length < ia) { var ra = ia - la.length, sa = Math.max(2 * ja, ja / (2 * Math.sin(Math.PI / ra)) + (ra > 12 ? ja : 0)); oa(ra, sa, 0, Math.PI / ra); }
}
var ta = 0; for (ka = 0; ka < la.length; ka++) ta = Math.max(ta, l([la[ka].x, la[ka].y, 0]) + ga[ka] / 2);
var ua = ha / 2, va = ta <= ua + 1e-9, wa = 1;
if (!va) {
var xa = 0; for (ka = 0; ka < la.length; ka++) xa = Math.max(xa, l([la[ka].x, la[ka].y, 0]) + ga[ka] / 2);
wa = Math.max(0.01, (ua - ja / 2) / Math.max(1e-6, xa - ja / 2));
for (ka = 0; ka < la.length; ka++) { la[ka].x *= wa; la[ka].y *= wa; }
}
return { pos: la.map(function (ya, za) { return { x: ya.x, y: ya.y, r: ga[za] / 2 }; }), contido: ta, cabe: va, folga: ua - ta, escala: wa };
}
function I(ga, ha) {
var ia = s(), ja = (ia && ia.ELETRODUTO && ia.ELETRODUTO.taxa_pct) || { 1: 53, 2: 31, 3: 40 }, ka = ga.length, la = 0;
ga.forEach(function (oa) { la += Math.PI * oa.d_mm * oa.d_mm / 4; });
var ma = Math.PI * ha * ha / 4, na = ja[ka >= 3 ? 3 : ka] || 40;
return { n: ka, areaFios_mm2: la, areaDI_mm2: ma, taxa_pct: ka ? 100 * la / ma : 0, limite_pct: na, ok: ka === 0 || 100 * la / ma <= na + 1e-9 };
}
function J(ga) {
var ha = [], ia = {};
ga.forEach(function (ja) { var ka = ja.circuito + "|" + ja.secao; if (!ia[ka]) { ia[ka] = { circuito: ja.circuito, secao: ja.secao, f: {} }; ha.push(ia[ka]); } ia[ka].f[ja.funcao] = (ia[ka].f[ja.funcao] || 0) + 1; });
return ha.map(function (ja) {
var ka = Object.keys(ja.f).sort(function (la, ma) { return x[la] - x[ma]; }).map(function (la) { return (ja.f[la] > 1 ? ja.f[la] : "") + la; }).join("/");
return (ja.circuito ? ja.circuito + " · " : "") + String(ja.secao).replace(".", ",") + " mm² · " + ka;
}).join("  +  ");
}
function K() { this.pos = []; this.nrm = []; this.idx = []; this.cascas = []; this.col = null; }
K.prototype.v = function (ga, ha, ia) { this.pos.push(ga[0], ga[1], ga[2]); this.nrm.push(ha[0], ha[1], ha[2]); if (ia) { this.col = this.col || []; this.col.push(ia[0], ia[1], ia[2]); } return this.pos.length / 3 - 1; };
K.prototype.t = function (ga, ha, ia) { this.idx.push(ga, ha, ia); };
K.prototype.tri = function () { return this.idx.length / 3; };
K.prototype.juntar = function (ga) {
var ha = this.pos.length / 3, ia;
for (ia = 0; ia < ga.pos.length; ia++) { this.pos.push(ga.pos[ia]); this.nrm.push(ga.nrm[ia]); }
for (ia = 0; ia < ga.idx.length; ia++) this.idx.push(ga.idx[ia] + ha);
if (ga.col) { this.col = this.col || []; for (ia = 0; ia < ga.col.length; ia++) this.col.push(ga.col[ia]); }
};
function L(ga) { return [parseInt(ga.substr(1, 2), 16) / 255, parseInt(ga.substr(3, 2), 16) / 255, parseInt(ga.substr(5, 2), 16) / 255]; }
function M(ga, ha, ia, ja, ka) {
var la = ha.length, ma = [], na, oa;
if (la < 2) return;
for (na = 0; na < la; na++) { var pa = ha[Math.max(0, na - 1)], qa = ha[Math.min(la - 1, na + 1)]; ma.push(m(h(qa, pa))); }
var ra = [o(ma[0])];
for (na = 1; na < la; na++) {
var sa = ma[na - 1], ta = ma[na], ua = k(sa, ta), va = l(ua), wa = Math.max(-1, Math.min(1, j(sa, ta)));
ra.push(va > 1e-9 ? p(ra[na - 1], i(ua, 1 / va), Math.acos(wa)) : ra[na - 1]);
}
var xa = [], ya = [];
for (oa = 0; oa < ja; oa++) { xa.push(Math.cos(2 * Math.PI * oa / ja)); ya.push(Math.sin(2 * Math.PI * oa / ja)); }
function za(La) { var Ma = ra[La], Na = k(ma[La], Ma), Oa = []; for (var Pa = 0; Pa < ja; Pa++) { var Qa = g(i(Ma, xa[Pa]), i(Na, ya[Pa])); Oa.push({ p: g(ha[La], i(Qa, ia)), n: Qa }); } return Oa; }
var Aa = []; for (na = 0; na < la; na++) Aa.push(za(na));
var Ba = 0, Ca = ka ? L(ka[0]) : null, Da = ka ? L(ka[1]) : null;
for (na = 0; na < la - 1; na++) {
var Ea = Aa[na], Fa = Aa[na + 1], Ga = l(h(ha[na + 1], ha[na])), Ha = ka ? (Math.floor((Ba + Ga / 2) / (ka[2] * f)) % 2 ? Da : Ca) : null, Ia = [], Ja = [];
for (oa = 0; oa < ja; oa++) { Ia.push(ga.v(Ea[oa].p, Ea[oa].n, Ha)); Ja.push(ga.v(Fa[oa].p, Fa[oa].n, Ha)); }
for (oa = 0; oa < ja; oa++) { var Ka = (oa + 1) % ja; ga.t(Ia[oa], Ia[Ka], Ja[oa]); ga.t(Ia[Ka], Ja[Ka], Ja[oa]); }
Ba += Ga;
}
[[0, -1], [la - 1, 1]].forEach(function (La) {
var Ma = La[0], Na = Aa[Ma], Oa = i(ma[Ma], La[1]), Pa = ka ? Ca : null, Qa = ga.v(ha[Ma], Oa, Pa), Ra = [];
for (oa = 0; oa < ja; oa++) Ra.push(ga.v(Na[oa].p, Oa, Pa));
for (oa = 0; oa < ja; oa++) { var Sa = (oa + 1) % ja; if (La[1] < 0) ga.t(Qa, Ra[Sa], Ra[oa]); else ga.t(Qa, Ra[oa], Ra[Sa]); }
});
}
var N = 7;
function O(ga, ha, ia, ja) {
var ka = o(ia), la = k(ia, ka), ma = ja * 0.3, na = ja * 0.17, oa;
for (oa = 0; oa < N; oa++) {
var pa = 2 * Math.PI * (oa - 1) / Math.max(1, N - 1), qa = oa === 0 ? [0, 0, 0] : g(i(ka, Math.cos(pa)), i(la, Math.sin(pa)));
var ra = g(g(ha, i(ia, -0.001)), i(qa, ma)), sa = g(g(ha, i(ia, 0.010)), i(qa, ma + ja * 0.55));
M(ga, [ra, sa], na, 3, null);
}
}
function P(ga, ha) {
var ia = [ga[0]], ja, ka;
for (ja = 1; ja < ga.length; ja++) {
var la = ga[ja - 1], ma = ga[ja], na = l(h(ma, la)), oa = Math.max(1, Math.ceil(na / ha));
for (ka = 1; ka <= oa; ka++) ia.push(g(la, i(h(ma, la), ka / oa)));
}
return ia;
}
function Q(ga, ha, ia, ja, ka, la, ma) {
var na = [], oa = 26, pa = 0.032, qa = 0.011 + 0.0021 * la, ra = Math.atan2(j(ia, ka), j(ia, ja)), sa = l(ia);
var ta = Math.sqrt(Math.max(0.0004, ma * ma - pa * pa)) / (2 * Math.PI * qa);
for (var ua = 1; ua <= oa; ua++) {
var va = ua / oa, wa = Math.min(1, va * 4); wa = wa * wa * (3 - 2 * wa);
var xa = ra + 2 * Math.PI * ta * va, ya = (1 - wa) * sa + wa * qa;
na.push(g(g(ga, i(ha, pa * va)), g(i(ja, ya * Math.cos(xa)), i(ka, ya * Math.sin(xa)))));
}
return na;
}
var R = 6, S = 150000, T = { parcial: false, mostrados: 0, total: 0, tris: 0 };
function U(ga, ha, ia) {
ia = ia || {};
var ja = q(), ka = null, la = null, ma = n(ga.p1), na = n(ga.p2);
if (ja) { try { ka = ja.caminho(ga, {}); la = ja.cotas(ga.material, ga.dn); } catch (Aa) { ka = null; } }
if (!ka && ja) { ka = ja._montarCaminho(ma, na, null, null); }
if (!ka) return null;
var oa = la ? la.di : c(ga.dn, 20) * 0.8;
ha = ha.slice().sort(function (Aa, Ba) { return Aa.ordem - Ba.ordem || (Aa.circuito < Ba.circuito ? -1 : (Aa.circuito > Ba.circuito ? 1 : 0)); });
var pa = H(ha.map(function (Aa) { return Aa.d_mm; }), oa), qa = I(ha, oa);
var ra = R, sa = {}, ta = 0, ua = 0, va = c(ia.sobra, 0.15);
function wa(Aa) { return sa[Aa] || (sa[Aa] = new K()); }
var xa = ja && !ia.semLaco ? ja.caixaEm(ma) : null, ya = ja && !ia.semLaco ? ja.caixaEm(na) : null;
ha.forEach(function (Aa, Ba) {
var Ca = pa.pos[Ba], Da = Ca.r * f, Ea = [Ca.x * f, Ca.y * f], Fa = [], Ga;
var Ha = ka.em(0), Ia = ka.em(ka.L);
ka.marcas.forEach(function (Sa) { var Ta = ka.em(Sa); Fa.push(g(Ta.p, g(i(Ta.u, Ea[0]), i(Ta.v, Ea[1])))); });
var Ja = new K(), Ka = Aa.cor === "verde-amarelo";
var La = null, Ma = null;
if (xa) {
var Na = g(i(Ha.u, Ea[0]), i(Ha.v, Ea[1])), Oa = Q(Ha.p, i(Ha.t, -1), Na, Ha.u, Ha.v, Ba, va);
Fa = Oa.slice().reverse().concat(Fa); ua++; La = Oa[Oa.length - 1];
}
if (ya) {
var Pa = g(i(Ia.u, Ea[0]), i(Ia.v, Ea[1])), Qa = Q(Ia.p, Ia.t, Pa, Ia.u, Ia.v, Ba, va);
Fa = Fa.concat(Qa); ua++; Ma = Qa[Qa.length - 1];
}
if (Ka) Fa = P(Fa, 0.025);
M(Ja, Fa, Da, ra, Ka ? [u["verde-amarelo"], u["amarelo-pe"], 25] : null);
var Ra = Aa.cor;
wa(Ra).juntar(Ja);
[[La, 0], [Ma, 1]].forEach(function (Sa) {
if (!Sa[0]) return;
var Ta = Fa.length, Ua = Sa[1] ? Fa[Ta - 2] : Fa[1], Va = Sa[1] ? Fa[Ta - 1] : Fa[0], Wa = new K();
O(Wa, Va, m(h(Va, Ua)), Da); wa("cobre").juntar(Wa);
});
});
var za = [];
Object.keys(sa).forEach(function (Aa) { ta += sa[Aa].tri(); za.push({ cor: Aa, malha: sa[Aa], listrado: Aa === "verde-amarelo" }); });
return { id: "fio-" + ga.id, trecho: ga.id, rotulo: J(ha), partes: za, empacotamento: pa, ocupacao: qa, cotas: la, tris: ta, lacos: ua, condutores: ha.length, cam: ka };
}
function V(ga) { D.forcada = ga || null; return !!D.forcada; }
function W() { return !!D.ligada; }
function X(ga) {
D.ligada = ga === undefined ? true : !!ga;
if (!D.ligada) { Object.keys(_).forEach(function (ia) { try { if (_[ia] && _[ia].dispose) _[ia].dispose(); } catch (ja) {} }); _ = {}; }
try { var ha = a.BIM; if (ha && ha.editarReconstruir) ha.editarReconstruir(); } catch (ia) {}
return D.ligada;
}
function Y() { return X(!D.ligada); }
var Z = null, _ = {};
function $(ga, ha, ia) {
var ja = ha + (ia ? "|v" : "");
if (!Z || Z.THREE !== ga) Z = { THREE: ga, m: {} };
if (Z.m[ja]) return Z.m[ja];
var ka = ha === "cobre" ? { color: new ga.Color(u.cobre), roughness: 0.3, metalness: 1, side: ga.DoubleSide }
: { color: new ga.Color(ia ? "#ffffff" : u[ha]), roughness: 0.45, metalness: 0, side: ga.DoubleSide };
if (ia) ka.vertexColors = true;
var la = new ga.MeshStandardMaterial(ka); la.name = "ele-fio:" + ha; la.userData.eleFio = true;
Z.m[ja] = la; return la;
}
function aa(ga, ha) {
var ia = new ga.BufferGeometry();
ia.setAttribute("position", new ga.BufferAttribute(new Float32Array(ha.pos), 3));
ia.setAttribute("normal", new ga.BufferAttribute(new Float32Array(ha.nrm), 3));
if (ha.col) ia.setAttribute("color", new ga.BufferAttribute(new Float32Array(ha.col), 3));
ia.setIndex(ha.idx); ia.computeBoundingBox(); ia.computeBoundingSphere();
return ia;
}
function ba(ga, ha, ia) {
ia = ia || {};
var ja = q(), ka = ia.rede || (ja && ja.redeAtual && ja.redeAtual()), la = [];
if (!ga || !ha || !ka) return la;
var ma = G(ga, ia.famAval, ia), na = {};
d(ka.trechos).forEach(function (ta) { na[ta.id] = ta; });
var oa = ia.foco || ca(ga), pa = c(ia.teto, S), qa = 0, ra = Object.keys(ma.porTrecho).filter(function (ta) { return na[ta] && /^elet_/.test(na[ta].material || ""); });
function sa(ta) { var ua = na[ta], va = n(ua.p1), wa = n(ua.p2); return oa ? l(h([(va[0] + wa[0]) / 2, (va[1] + wa[1]) / 2, (va[2] + wa[2]) / 2], oa)) : 0; }
if (oa) ra.sort(function (ta, ua) { return sa(ta) - sa(ua); });
T = { parcial: false, mostrados: 0, total: ra.length, tris: 0 };
ra.forEach(function (ta) {
var ua = na[ta];
if (qa >= pa) { T.parcial = true; return; }
var va = U(ua, ma.porTrecho[ta], { lod: ia.lod });
if (!va || !va.partes.length) return;
qa += va.tris; T.mostrados++; T.tris = qa;
var wa = va.partes.map(function (xa) {
var ya = new ha.Mesh(aa(ha, xa.malha), $(ha, xa.cor, xa.listrado));
ya.name = "fio:" + ta; ya.userData.eleFiacao = { trecho: ta, rotulo: va.rotulo, cor: xa.cor }; ya.userData.rotulo = "Fiação · " + va.rotulo; return ya;
});
la.push({ id: "fio-" + ta, malhas: wa, marcador: true, fiacao: true, ifc: "IFCCABLESEGMENT", disciplina: "eletrica", nome: "Fiação · " + va.rotulo + " (eletroduto " + ta + ")", qto: {}, rotulo: va.rotulo, ocupacao: va.ocupacao });
});
if (T.parcial) T.aviso = "fiação mostrada só em parte (" + T.mostrados + " de " + T.total + " eletrodutos): selecione um ambiente";
return la;
}
function ca(ga) {
try {
var ha = a.BIM, ia = ha && ha.selecao ? d(ha.selecao().uids) : [], ja = d(ga && ga.ambientes).filter(function (pa) { return pa && ia.indexOf(pa.id) >= 0 && d(pa.pts).length; })[0];
if (ja) { var ka = ja.pts.length, la = 0, ma = 0; ja.pts.forEach(function (pa) { la += c(pa[0], 0); ma += c(pa[1], 0); }); return [la / ka, c(ja.base, 1.2) + 1, ma / ka]; }
var na = ha && ha.cameraAtual ? ha.cameraAtual() : null, oa = na && (na.alvo || na.target);
if (oa) return n(oa);
} catch (pa) {}
return null;
}
function da(ga) {
var ha = _;
ga.forEach(function (ia) {
if (ia.marcador || ia.ifc !== "IFCCABLECARRIERSEGMENT") return;
(ia.malhas || []).forEach(function (ja) {
var ka = ja.material; if (!ka || !ka.clone) return;
var la = ha[ka.uuid] || (ha[ka.uuid] = (function () { var ma = ka.clone(); ma.transparent = true; ma.opacity = D.tubosOpacidade; ma.depthWrite = false; ma.userData = ma.userData || {}; ma.userData.eleTuboVidro = true; return ma; })());
ja.material = la;
});
});
}
function ea() {
var ga = a.BimInstUI; if (!ga || typeof ga.malhas !== "function" || ga.malhas._eleFiacao) return false;
var ha = ga.malhas;
var ia = function (ja, ka, la) {
var ma = ha.apply(this, arguments);
if (D.ligada && ma && ma.length) { try { da(ma); ba(ja, la, { famAval: ka }).forEach(function (na) { ma.push(na); });
if (T.parcial && T.aviso !== D.avisado) { D.avisado = T.aviso; if (a.UI && a.UI.toast) a.UI.toast(T.aviso, "warn"); } else if (!T.parcial) D.avisado = null;
} catch (na) {} }
return ma;
};
ia._eleFiacao = true; ga.malhas = ia; return true;
}
var fa = { VERSAO: 1, FIOS_PONTA: N, COR: u, MATERIAL_PBR: t, FASE_COR: v, FUNCAO_NOME: w, diametroCabo: y, condutoresDe: z, empacotar: H, ocupacao: I,
rotulo: J, fiacaoDeAnalise: A, fiacaoDeEstado: C, fiacaoDe: G, malhasTrecho: U, ligar: X, alternar: Y, ligada: W, forcar: V,
malhas: ba, instalar: ea, parcial: function () { return T; }, SEGS_FIO: R, TETO_TRIS: S, Malha: K, _varrerPontos: M };
a.EleFiacao3D = fa;
if (typeof module !== "undefined" && module.exports) module.exports = fa;
try { ea(); } catch (ga) {}
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this));
