/*RA:8ab782f9b8a44bd42210603de3ebb8f0:47171a5772c69f790d9127267da2ea78*/
(function (a) {
"use strict";
function b(ba, ca) { if (a[ba]) return a[ba]; if (typeof require === "function") { try { return require(ca); } catch (da) {} } return null; }
function c() { return b("BimMetal", "./metalpeca.js"); }
function d() { return b("AcoPranchas", "./acopranchas.js"); }
function e(ba, ca) { if (ba == null || ba === "") return ca; var da = Number(String(ba).replace(",", ".")); return isFinite(da) ? da : ca; }
function f(ba) { return Array.isArray(ba) ? ba : []; }
function g(ba) { return Math.round(ba * 10) / 10; }
function h(ba) { return Math.round(ba * 1e4) / 1e4; }
function i(ba) { return Math.round(ba * 1e6) / 1e6; }
function j(ba, ca) { ca = ca == null ? 2 : ca; return (Math.round(e(ba, 0) * Math.pow(10, ca)) / Math.pow(10, ca)).toFixed(ca).replace(".", ","); }
function k(ba, ca) { return [ba[0] + ca[0], ba[1] + ca[1], ba[2] + ca[2]]; }
function l(ba, ca) { return [ba[0] - ca[0], ba[1] - ca[1], ba[2] - ca[2]]; }
function m(ba, ca) { return [ba[0] * ca, ba[1] * ca, ba[2] * ca]; }
function n(ba, ca) { return ba[0] * ca[0] + ba[1] * ca[1] + ba[2] * ca[2]; }
function o(ba, ca) { return [ba[1] * ca[2] - ba[2] * ca[1], ba[2] * ca[0] - ba[0] * ca[2], ba[0] * ca[1] - ba[1] * ca[0]]; }
function p(ba) { return Math.sqrt(n(ba, ba)); }
function q(ba) { var ca = p(ba); return ca > 1e-12 ? m(ba, 1 / ca) : null; }
var r = [0, 1, 0], s = Math.PI / 180;
var t = true;
var u = { kR: 2, tTopo: 0.00635, tTampao: 0.003, folgaCorrimao: 0.04, dSuporte: 0.016, retornoReto: 0.05, pernaCurva: 0.10, chanfroRodape: 0.02, pernaTravessa: 4, pernaBase: 6 };
function v(ba, ca) {
var da = q(ba) || [1, 0, 0], ea = l(ca, m(da, n(ca, da)));
if (p(ea) < 1e-9) ea = Math.abs(da[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
ea = q(l(ea, m(da, n(ea, da))));
return { X: da, Y: ea, Z: o(da, ea) };
}
function w(ba, ca, da) {
var ea = o(ba, ca), fa = n(da, ba); if (Math.abs(fa) < 1e-9) return { alma: 0, aba: 0, k: [0, 0] };
var ga = -n(da, ea) / fa, ha = -n(da, ca) / fa, ia = function (ja) { return Math.max(-75, Math.min(75, ja)); };
return { alma: h(ia(Math.atan(ha) / s)), aba: h(ia(Math.atan(ga) / s)), k: [ga, ha] };
}
function x(ba, ca, da) {
var ea = q(ba), fa = q(ca); if (!ea || !fa) return null;
var ga = Math.max(-1, Math.min(1, n(ea, fa))), ha = Math.acos(ga) / s, ia = 180 - ha, ja = q(k(ea, fa));
return { canto: h(ia), deflexao: h(ha), corteEixo: h(ia / 2), serra: h(90 - ia / 2), desconto: i(e(da, 0) / 2 * Math.tan(ha / 2 * s)), normal: ja };
}
function y(ba, ca, da, ea, fa) {
da = da || [0, 0]; ea = ea || [0, 0]; fa = fa == null ? ca : fa;
var ga = ea[0] - da[0], ha = ea[1] - da[1];
var ia = fa === ca ? ca * Math.sqrt(ga * ga + ha * ha) : Math.abs(ga) * ca + Math.abs(ha) * fa;
return { eixo: i(ba), externo: i(ba + ia), interno: i(ba - ia) };
}
function z(ba, ca) { ba = e(ba, 0); ca = Math.min(e(ca, 0), ba); return { recuo: i(ba), ext: i(ba - Math.sqrt(Math.max(0, ba * ba - ca * ca))) }; }
function A(ba, ca, da) {
da = da || {}; var ea = e(da.R, 0) > 0 ? e(da.R, 0) : u.kR * e(ba, 0), fa = e(ca, 90);
return { R: i(ea), ang: fa, desenvolvimento: i(ea * fa * s), fonte: "R = " + u.kR + "·D pela linha de centro (prática de curvamento a frio de tubo - conferir com o curvador)" };
}
function B(ba, ca, da, ea, fa) {
var ga = l(ea, ba);
return { R: fa, e: [n(da, ca.Z), n(da, ca.Y), n(da, ca.X)], c: [n(ga, ca.Z), n(ga, ca.Y), n(ga, ca.X)] };
}
function C(ba, ca) {
var da = ba.e, ea = [-ba.c[0], -ba.c[1], -ba.c[2]], fa = [0, 0, 1], ga = l(ea, m(da, n(ea, da))), ha = l(fa, m(da, n(fa, da)));
var ia = n(ha, ha), ja = 2 * n(ga, ha), ka = n(ga, ga) - ba.R * ba.R; if (ia < 1e-12) return 0;
var la = ja * ja - 4 * ia * ka; if (la < 0) return -ja / (2 * ia);
return ca ? (-ja - Math.sqrt(la)) / (2 * ia) : (-ja + Math.sqrt(la)) / (2 * ia);
}
function D(ba) {
if (!ba) return 0.025;
if (ba.forma === "tubo-circ") return e(ba.D, 0.05) / 2;
if (ba.forma === "circ") return e(ba.d, 0.02) / 2;
var ca = c() && c().secao ? c().secao(ba) : null;
return ca && ca.ok ? Math.max(ca.larg, ca.alt) / 2 : 0.025;
}
function E(ba) { return ba && (ba.forma === "tubo-circ" || ba.forma === "circ"); }
function F(ba) { t = ba !== false; return t; }
function G() { return t; }
function H(ba, ca, da) {
if (da && (da.ladoInterno === 1 || da.ladoInterno === -1)) return da.ladoInterno;
var ea = 0, fa = 0, ga;
for (ga = 0; ga + 1 < ba.length; ga++) ea += ba[ga][0] * ba[ga + 1][2] - ba[ga + 1][0] * ba[ga][2];
for (ga = 1; ga + 1 < ba.length; ga++) {
var ha = l(ba[ga], ba[ga - 1]), ia = l(ba[ga + 1], ba[ga]); ha[1] = 0; ia[1] = 0;
if (p(ha) > 1e-9 && p(ia) > 1e-9) fa += Math.atan2(o(ha, ia)[1], n(ha, ia));
}
var ja = l(ba[1], ba[0]); ja[1] = 0; ja = q(ja) || [1, 0, 0];
var ka = q(o(r, ja)) || [0, 0, 1];
if (ca && Math.abs(ea) > 1e-9) return ea < 0 ? 1 : -1;
if (Math.abs(fa) > 1e-6) return fa > 0 ? 1 : -1;
var la = 0; ba.forEach(function (ma) { la += ma[2]; }); la /= ba.length;
if (Math.abs(la) > 1e-6) return n(ka, [0, 0, -la]) > 0 ? 1 : -1;
void ka;
return 1;
}
function I(ba, ca) { var da = [ba[0], 0, ba[2]], ea = q(o(r, q(da) || [1, 0, 0])) || [0, 0, 1]; return m(ea, ca); }
function J(ba, ca, da, ea) {
var fa = ba.length, ga = [];
for (var ha = 0; ha < fa; ha++) {
var ia = ha > 0 ? q(l(ba[ha], ba[ha - 1])) : (ea ? q(l(ba[0], ba[fa - 2])) : null);
var ja = ha < fa - 1 ? q(l(ba[ha + 1], ba[ha])) : (ea ? q(l(ba[1], ba[0])) : null);
var ka = ia ? I(ia, da) : null, la = ja ? I(ja, da) : null, ma;
if (ka && la) { var na = n(ka, la); ma = na > -0.95 ? m(k(ka, la), 1 / (1 + na)) : la; }
else ma = ka || la;
ga.push(k(ba[ha], m(ma, ca)));
}
return ga;
}
function K(ba, ca, da, ea, fa, ga, ha) {
var ia = l(da, ca), ja = p(ia), ka = q(ia); if (!ka || !(ja > 0.01)) return null;
var la = Math.abs(ka[1]) > 0.99 ? [1, 0, 0] : r, ma = v(ka, la), na = D(ea);
var oa = fa ? w(ma.X, ma.Y, fa) : { alma: 0, aba: 0, k: [0, 0] }, pa = ga ? w(ma.X, ma.Y, ga) : { alma: 0, aba: 0, k: [0, 0] };
var qa = { origem: ca, ex: ka, ey: la, perfil: ea, L: ja, cortes: { almaIni: oa.alma, abaIni: oa.aba, almaFim: pa.alma, abaFim: pa.aba }, papel: ha.papel, ifc: ha.ifc || "IFCRAILING", aco: ha.aco, lig: ha.lig, nome: ha.nome };
if (ha.bocas) qa.bocas = ha.bocas;
var ra = ba.perfil(qa, ha.conta || "guarda"); if (!ra) return null;
var sa = L(ra) || y(ja, na, oa.k, pa.k);
ra.metal.fab = { eixo: g(ja * 1000), externo: g(sa.externo * 1000), interno: g(sa.interno * 1000), ini: ha.tipoIni || (fa ? "meia-esquadria" : "reto"), fim: ha.tipoFim || (ga ? "meia-esquadria" : "reto"),
angIni: fa ? g(90 - Math.abs(Math.atan(Math.sqrt(oa.k[0] * oa.k[0] + oa.k[1] * oa.k[1])) / s)) : 90, angFim: ga ? g(90 - Math.abs(Math.atan(Math.sqrt(pa.k[0] * pa.k[0] + pa.k[1] * pa.k[1])) / s)) : 90 };
if (ha.solda) ra.metal.solda = ha.solda;
return ra;
}
function L(ba) {
var ca = c(); if (!ca) return null;
var da = ca.solidos(ba)[0]; if (!da || !da.poli || !da.poli.length) return null;
var ea = -Infinity, fa = Infinity;
da.poli.forEach(function (ga) { var ha = n(l(da.ponto(ga[0], ga[1], da.z0), da.O), da.W), ia = n(l(da.ponto(ga[0], ga[1], da.z1), da.O), da.W), ja = ia - ha; if (ja > ea) ea = ja; if (ja < fa) fa = ja; });
return { externo: ea, interno: fa };
}
function M(ba, ca, da, ea, fa) {
var ga = D(ea), ha = q(o(Math.abs(da[1]) > 0.9 ? [1, 0, 0] : r, da)) || [1, 0, 0], ia = o(da, ha);
var ja = []; for (var ka = 0; ka < 24; ka++) { var la = 2 * Math.PI * ka / 24; ja.push([ga * Math.cos(la), ga * Math.sin(la)]); }
var ma = ba.chapa({ origem: ca, ex: ha, ey: ia, t: u.tTampao, contorno: ja, papel: "Tampão do tubo", aco: fa.aco, lig: fa.lig, nome: "Tampão — " + fa.nome, solda: { tipo: "filete", perna: 3, lados: "contorno", campo: false } }, "acabamento");
if (ma) ma.metal.fab = { tampao: true, D: g(2 * ga * 1000), t: u.tTampao * 1000 };
return ma;
}
function N(ba, ca, da, ea, fa, ga, ha) {
var ia = A(2 * D(fa), ga, { R: ha.R }), ja = v(da, ea), ka = "y";
var la = ba.perfil({ origem: ca, ex: da, ey: ea, perfil: fa, L: ia.desenvolvimento, curva: { R: ia.R, ang: ga, dir: ka }, papel: ha.papel || "Curva de retorno", ifc: "IFCRAILING", aco: ha.aco, lig: ha.lig, nome: (ha.papel || "Curva") + " — " + ha.nome, solda: { tipo: "topo", perna: 0, lados: "contorno", campo: false } }, "acabamento");
if (la) la.metal.fab = { curva: true, R: g(ia.R * 1000), ang: ga, desenvolvimento: g(ia.desenvolvimento * 1000), fonteR: ia.fonte };
var ma = ga * s, na = k(k(ca, m(ja.X, ia.R * Math.sin(ma))), m(ja.Y, ia.R * (1 - Math.cos(ma)))), oa = k(m(ja.X, Math.cos(ma)), m(ja.Y, Math.sin(ma)));
return { peca: la, fim: na, tangente: q(oa) };
}
function O(ba, ca, da, ea, fa) {
var ga = ca.length, ha = ga - 1, ia = [], ja = [];
function ka(sa) { return q(l(ca[sa + 1], ca[sa])); }
for (var la = 0; la < ga; la++) {
var ma = la > 0 ? ka(la - 1) : (da ? ka(ha - 1) : null), na = la < ha ? ka(la) : (da ? ka(0) : null);
ja.push(ma && na && p(l(ma, na)) > 1e-6 ? q(k(ma, na)) : null);
}
var oa = { tipo: "topo", perna: 0, lados: "contorno", campo: false };
for (var pa = 0; pa < ha; pa++) {
var qa = fa.tocos && ((pa === 0 && fa.tocos.ini) || (pa === ha - 1 && fa.tocos.fim));
var ra = K(ba, ca[pa], ca[pa + 1], ea, ja[pa], ja[pa + 1], { papel: qa ? fa.papelToco || "Toco da ponta do guarda-corpo" : fa.papel, aco: fa.aco, lig: fa.lig, nome: (qa ? "Toco — " : "") + fa.nome + " — trecho " + (pa + 1), conta: qa ? "acabamento" : fa.conta,
solda: fa.solda || (ja[pa] || ja[pa + 1] ? oa : null) });
if (ra) ia.push(ra.id);
}
return { ids: ia, ini: { P: ca[0], w: m(ka(0), -1) }, fim: { P: ca[ga - 1], w: ka(ha - 1) } };
}
function P(ba, ca, da) {
var ea = ba.slice(), fa = da ? 0 : ba.length - 1, ga = da ? 1 : ba.length - 2, ha = q(l(ba[fa], ba[ga]));
if (!(ca > 1e-6) || !ha) return { Q: ea, toco: null };
if (Math.abs(ha[1]) < 1e-6) { ea[fa] = k(ba[fa], m(ha, ca)); return { Q: ea, toco: null }; }
var ia = q([ha[0], 0, ha[2]]) || [1, 0, 0], ja = k(ba[fa], m(ia, ca));
if (da) ea.unshift(ja); else ea.push(ja);
return { Q: ea, toco: ia };
}
function Q(ba, ca, da, ea) {
var fa = "gc-" + da.gid, ga = ea.perfilDe(da.montante), ha = ea.perfilDe(da.corrimao), ia = e(da.altura, 1.1), ja = da.aco || "ASTM A36";
if (!ga || !ha || ca.length < 2) return 0;
var ka = ba.pecas.length, la = JSON.parse(JSON.stringify(ba.cont || {})), ma = ca.length > 3 && p(l(ca[0], ca[ca.length - 1])) < 1e-3;
var na = [ca[0]]; for (var oa = 1; oa < ca.length; oa++) if (p(l(ca[oa], na[na.length - 1])) > 0.05) na.push(ca[oa]);
if (na.length < 2) return 0;
var pa = na.length, qa = pa - 1, ra = D(ga), sa = D(ha), ta = H(na, ma, da);
var ua = function (vb) { var wb = da.terminal; wb = wb && typeof wb === "object" ? wb[vb] : wb; return /^(retorno|curva|tampao|nenhum)$/.test(String(wb)) ? String(wb) : "retorno"; };
function va(vb) { return q(l(na[vb + 1], na[vb])); }
var wa = function (vb) { return da.corrimao2 && da.corrimao2.indexOf(vb) >= 0; }, xa = { tipo: "topo", perna: 0, lados: "contorno", campo: false };
var ya = { pontas: { ini: [], fim: [] } };
var za = [];
for (var Aa = 0; Aa + 1 < pa; Aa++) {
var Ba = na[Aa], Ca = na[Aa + 1], Da = l(Ca, Ba), Ea = p(Da), Fa = Math.max(1, Math.ceil(Ea / da.espac - 1e-9));
for (var Ga = 0; Ga <= Fa; Ga++) { if (Ga === 0 && Aa > 0) continue; if (ma && Aa === pa - 2 && Ga === Fa) continue; za.push({ p: k(Ba, m(Da, Ga / Fa)), seg: Aa, no: Ga === 0 ? Aa : (Ga === Fa ? Aa + 1 : -1) }); }
}
var Ha = [];
for (var Ia = 0; Ia < pa; Ia++) {
var Ja = Ia > 0 ? va(Ia - 1) : (ma ? va(qa - 1) : null), Ka = Ia < qa ? va(Ia) : (ma ? va(0) : null);
var La = Ja && Ka ? x(Ja, Ka, 2 * sa) : null;
if (La && La.deflexao > 1e-3 && La.canto < 30) Ha.push("Canto de " + j(La.canto, 1) + "° no guarda-corpo: a meia-esquadria passa do corte máximo da serra (75°) — conferir o detalhe");
}
var Ma = ma ? "nenhum" : ua("ini"), Na = ma ? "nenhum" : ua("fim");
function Oa(vb) { return vb === "retorno" || vb === "curva" ? ra + u.retornoReto : (vb === "tampao" ? ra : 0); }
var Pa = na.map(function (vb) { return k(vb, [0, ia, 0]); }), Qa = null, Ra = null;
if (!ma) { var Sa = P(Pa, Oa(Ma), true); Pa = Sa.Q; Qa = Sa.toco; var Ta = P(Pa, Oa(Na), false); Pa = Ta.Q; Ra = Ta.toco; }
if (ma) Pa[Pa.length - 1] = Pa[0];
var Ua = O(ba, Pa, ma, ha, { papel: "Travessa superior do guarda-corpo", aco: ja, lig: fa, nome: "Guarda-corpo a " + j(ia) + " m", tocos: { ini: !!Qa, fim: !!Ra }, papelToco: "Toco da ponta do guarda-corpo" });
function Va(vb, wb, xb, yb, zb, Ab) {
var Bb = ba.pecas.length;
if (vb === "tampao") M(ba, wb, xb, ha, { aco: ja, lig: fa, nome: zb });
else if (vb === "curva" || vb === "retorno") {
var Cb = q(l(m(r, -1), m(xb, n(m(r, -1), xb)))) || [0, -1, 0];
if (vb === "curva") {
var Db = N(ba, wb, xb, Cb, ha, 90, { aco: ja, lig: fa, nome: zb, papel: "Curva de retorno do corrimão" }), Eb = k(Db.fim, m(Db.tangente, u.pernaCurva));
K(ba, Db.fim, Eb, ha, null, null, { papel: "Perna da curva do corrimão", aco: ja, lig: fa, nome: "Perna — " + zb, conta: "acabamento", solda: xa, tipoIni: "topo" });
M(ba, Eb, Db.tangente, ha, { aco: ja, lig: fa, nome: zb });
} else {
var Fb = N(ba, wb, xb, Cb, ha, 180, { aco: ja, lig: fa, nome: zb, papel: "Curva de retorno do corrimão" });
var Gb = m(xb, -1), Hb = v(Gb, Math.abs(Gb[1]) > 0.99 ? [1, 0, 0] : r);
var Ib = k(Fb.fim, Gb), Jb = C(B(Ib, Hb, r, yb, ra), true), Kb = k(Ib, m(Gb, Jb));
if (n(l(Kb, Fb.fim), Gb) > 0.005) K(ba, Fb.fim, Kb, ha, null, null, { papel: "Retorno do corrimão ao montante", aco: ja, lig: fa, nome: "Retorno — " + zb, conta: "acabamento", bocas: { fim: [B(Kb, Hb, r, yb, ra)] }, tipoIni: "topo", tipoFim: "boca", solda: { tipo: "filete", perna: 3, lados: "contorno", campo: false, em: "montante" } });
}
}
for (var Lb = Bb; Lb < ba.pecas.length; Lb++) Ab.push(ba.pecas[Lb].id);
}
if (!ma) {
Va(Ma, Ua.ini.P, Ua.ini.w, na[0], "ponta inicial", ya.pontas.ini);
Va(Na, Ua.fim.P, Ua.fim.w, na[pa - 1], "ponta final", ya.pontas.fim);
}
za.forEach(function (vb, wb) {
var xb = vb.p, yb = v(r, [1, 0, 0]);
var zb = vb.no >= 0 ? [vb.no - 1, vb.no].filter(function (Yb) { return Yb >= 0 && Yb < qa; }) : [vb.seg];
if (vb.no >= 0 && ma && (vb.no === 0 || vb.no === pa - 1)) zb = [0, qa - 1];
var Ab = zb.map(va);
if (vb.no === 0 && Qa) Ab.push(m(Qa, -1));
if (vb.no === pa - 1 && Ra) Ab.push(Ra);
var Bb = k(xb, [0, ia, 0]), Cb = Ab.every(function (Yb) { return Math.abs(Yb[1] - Ab[0][1]) < 1e-6; });
var Db = "Montante do guarda-corpo " + (wb + 1), Eb = { tipo: "filete", perna: e(da.perna, u.pernaBase), lados: "contorno", campo: true, em: "apoio (viga de aço ou chapa de base)" };
if (ra > sa + 1e-6 && Cb) {
var Fb = Ab[0], Gb = q(l(r, m(Fb, n(r, Fb)))) || r, Hb = l(Bb, m(Gb, sa + u.tTopo));
var Ib = n(l(Hb, xb), Gb) / n(r, Gb), Jb = w(yb.X, yb.Y, Gb);
var Kb = ba.perfil({ origem: xb, ex: r, ey: [1, 0, 0], perfil: ga, L: Ib, cortes: { almaFim: Jb.alma, abaFim: Jb.aba }, papel: "Montante do guarda-corpo", ifc: "IFCMEMBER", aco: ja, lig: fa, nome: Db, solda: Eb }, "guarda");
var Lb = Kb ? L(Kb) || y(Ib, ra, [0, 0], Jb.k) : null;
if (Kb) Kb.metal.fab = { eixo: g(Ib * 1000), externo: g(Lb.externo * 1000), interno: g(Lb.interno * 1000), ini: "reto", fim: Math.abs(Jb.alma) + Math.abs(Jb.aba) > 0.01 ? "inclinado" : "reto", angIni: 90, angFim: g(90 - Math.abs(Math.atan(Math.sqrt(Jb.k[0] * Jb.k[0] + Jb.k[1] * Jb.k[1])) / s)), topo: "chapa" };
var Mb = v(Fb, o(Gb, Fb)), Nb = 2 * ra / Math.max(0.3, n(r, Gb)), Ob = k(xb, m(r, Ib));
var Pb = l(l(Ob, m(Mb.X, Nb / 2)), m(Mb.Y, ra));
var Qb = ba.chapa({ origem: Pb, ex: Mb.X, ey: Mb.Y, t: u.tTopo, ret: { L: Nb, B: 2 * ra }, papel: "Chapa de topo do montante", aco: ja, lig: fa, nome: "Chapa de topo — " + Db, solda: { tipo: "filete", perna: 4, lados: "contorno", campo: false } }, "acabamento");
if (Qb) Qb.metal.fab = { topo: true };
} else {
var Rb = k(xb, m(r, ia)), Sb = null;
Ab.forEach(function (Yb) { var Zb = C(B(Rb, yb, Yb, Bb, sa), true); if (Sb == null || Zb < Sb) Sb = Zb; });
var Tb = ia + (Sb || 0), Ub = k(xb, m(r, Tb)), Vb = Ab.map(function (Yb) { return B(Ub, yb, Yb, Bb, sa); });
var Wb = ba.perfil({ origem: xb, ex: r, ey: [1, 0, 0], perfil: ga, L: Tb, bocas: { fim: Vb }, papel: "Montante do guarda-corpo", ifc: "IFCMEMBER", aco: ja, lig: fa, nome: Db, solda: Eb }, "guarda");
if (Wb) { var Xb = L(Wb) || { externo: Tb, interno: Tb }; Wb.metal.fab = { eixo: g(Tb * 1000), externo: g(Xb.externo * 1000), interno: g(Xb.interno * 1000), ini: "reto", fim: "boca", angIni: 90, angFim: 90, bocaR: g(sa * 1000), topo: "boca" }; }
}
});
var Wa = f(da.alturas).filter(function (vb) { return Math.abs(vb - ia) > 1e-6; }).sort(function (vb, wb) { return wb - vb; });
var Xa = Wa.map(function (vb) {
var wb = wa(vb), xb = ra + sa + (wb ? u.folgaCorrimao : 0), yb = na.map(function (Cb) { return k(Cb, [0, vb, 0]); });
var zb = J(yb, xb, ta, ma);
var Ab = wb && !ma ? u.retornoReto : 0, Bb = { ini: false, fim: false };
if (!ma && wb && Math.abs(va(0)[1]) > 1e-6) { zb = P(zb, Ab, true).Q; Bb.ini = true; }
if (!ma && wb && Math.abs(va(qa - 1)[1]) > 1e-6) { zb = P(zb, Ab, false).Q; Bb.fim = true; }
if (ma) zb[zb.length - 1] = zb[0];
return { h: vb, corr: wb, Q: zb, tocos: Bb };
});
Xa.forEach(function (vb) {
var wb = "Corrimão a " + j(vb.h) + " m";
vb.r = O(ba, vb.Q, ma, ha, { papel: vb.corr ? "Corrimão" : "Travessa do guarda-corpo", aco: ja, lig: fa, nome: wb, tocos: vb.tocos, papelToco: "Toco da ponta do corrimão",
solda: vb.corr ? null : { tipo: "filete", perna: u.pernaTravessa, lados: "ambos", campo: false, em: "face dos montantes" } });
});
if (!ma) ["ini", "fim"].forEach(function (vb) {
var wb = {};
Xa.forEach(function (xb, yb) {
if (wb[yb]) return;
var zb = xb.r[vb], Ab = "Corrimão a " + j(xb.h) + " m " + (vb === "ini" ? "ponta inicial" : "ponta final"), Bb = ba.pecas.length, Cb = Xa[yb + 1];
if (xb.corr && Cb && Cb.corr && !wb[yb + 1] && p(l(l(zb.P, Cb.r[vb].P), m(r, xb.h - Cb.h))) < 1e-4 && Math.abs(zb.w[1]) < 1e-6) {
var Db = (xb.h - Cb.h) / 2;
if (Db < u.kR * sa * 2 - 1e-6) Ha.push("Curva que une os corrimãos de " + j(xb.h) + " e " + j(Cb.h) + " m com R = " + j(Db * 1000, 0) + " mm, abaixo do de partida (2·D) — conferir com o curvador");
N(ba, zb.P, zb.w, [0, -1, 0], ha, 180, { aco: ja, lig: fa, nome: Ab, papel: "Curva de retorno do corrimão", R: Db });
wb[yb + 1] = true;
} else if (xb.corr) {
var Eb = q(l(m(r, -1), m(zb.w, n(m(r, -1), zb.w)))) || [0, -1, 0];
var Fb = N(ba, zb.P, zb.w, Eb, ha, 90, { aco: ja, lig: fa, nome: Ab, papel: "Curva de retorno do corrimão" }), Gb = k(Fb.fim, m(Fb.tangente, u.pernaCurva));
K(ba, Fb.fim, Gb, ha, null, null, { papel: "Perna da curva do corrimão", aco: ja, lig: fa, nome: "Perna — " + Ab, conta: "acabamento", solda: xa, tipoIni: "topo" });
M(ba, Gb, Fb.tangente, ha, { aco: ja, lig: fa, nome: Ab });
} else M(ba, zb.P, zb.w, ha, { aco: ja, lig: fa, nome: Ab });
for (var Hb = Bb; Hb < ba.pecas.length; Hb++) ya.pontas[vb].push(ba.pecas[Hb].id);
});
});
Xa.forEach(function (vb) {
if (!vb.corr) return;
za.forEach(function (wb, xb) {
var yb = Math.min(qa - 1, Math.max(0, wb.no >= 0 ? Math.min(wb.no, qa - 1) : wb.seg)), zb = I(va(yb), ta);
if (wb.no > 0 && wb.no < pa - 1) { var Ab = I(va(wb.no - 1), ta); zb = q(k(zb, Ab)) || zb; }
var Bb = k(k(wb.p, [0, vb.h, 0]), m(zb, ra)), Cb = u.folgaCorrimao;
var Db = ba.perfil({ origem: Bb, ex: zb, ey: r, perfil: { forma: "circ", d: u.dSuporte }, L: Cb, papel: "Suporte do corrimão", ifc: "IFCMEMBER", aco: ja, lig: fa, nome: "Suporte do corrimão a " + j(vb.h) + " m — montante " + (xb + 1), solda: { tipo: "filete", perna: 4, lados: "contorno", campo: false, em: "montante e corrimão" } }, "acabamento");
if (Db) Db.metal.fab = { eixo: Cb * 1000, externo: Cb * 1000, interno: Cb * 1000, ini: "reto", fim: "reto", angIni: 90, angFim: 90 };
});
});
var Ya = e(da.rodape, 0), Za = e(da.tRodape, 0.00475);
if (Ya > 0) {
var _a = J(na, ra + Za / 2, ta, ma);
var $a = [];
for (var ab = 0; ab < pa; ab++) {
var bb = ab > 0 ? va(ab - 1) : (ma ? va(qa - 1) : null);
var cb = ab < qa ? va(ab) : (ma ? va(0) : null);
$a.push({ a: bb, b: cb });
}
for (var db = 0; db < qa; db++) {
var eb = _a[db], fb = _a[db + 1], gb = q(l(fb, eb)); if (!gb) continue;
var hb = q(l(r, m(gb, n(gb, r)))) || r, ib = v(gb, hb), jb = p(l(fb, eb));
var kb = [0, 0], lb = null, mb = [];
[0, 1].forEach(function (vb) {
var wb = db + vb, xb = $a[wb], yb = vb === 0 ? xb.a : xb.b;
if (!yb) { mb.push(vb); return; }
var zb = q([yb[0], 0, yb[2]]) || [1, 0, 0], Ab = q([gb[0], 0, gb[2]]) || [1, 0, 0];
if (Math.abs(o(Ab, zb)[1]) < 1e-4) {
var Bb = q(vb === 0 ? k(yb, gb) : k(gb, yb)); lb = lb || { ini: null, fim: null }; lb[vb ? "fim" : "ini"] = Bb; return;
}
var Cb = Math.acos(Math.max(-1, Math.min(1, n(Ab, zb)))), Db = Math.sin(Cb), Eb = Za / 2 * (1 + Math.abs(Math.cos(Cb))) / Math.max(1e-3, Db), Fb = Eb * Math.cos(Cb) + Za / 2 * Db;
kb[vb] = vb === 1 ? Fb : -Eb;
});
var nb = -kb[0], ob = jb + kb[1], pb;
if (lb) {
var qb = function (vb) { if (!vb) return 0; var wb = n(vb, ib.X); return Math.abs(wb) < 1e-9 ? 0 : -n(vb, ib.Y) / wb; };
pb = [[nb, 0], [ob, 0], [ob + qb(lb.fim) * Ya, Ya], [nb + qb(lb.ini) * Ya, Ya]];
} else pb = [[nb, 0], [ob, 0], [ob, Ya], [nb, Ya]];
var rb = []; mb.forEach(function (vb) { rb.push({ i: vb === 0 ? 3 : 2, c: u.chanfroRodape }); });
var sb = ba.chapa({ origem: l(eb, m(ib.Z, Za / 2)), ex: ib.X, ey: ib.Y, t: Za, contorno: pb, chanfros: rb, papel: "Rodapé", aco: ja, lig: fa, nome: "Rodapé — trecho " + (db + 1), solda: { tipo: "filete", perna: 3, lados: "ambos", campo: false, em: "face dos montantes" } }, "rodape");
if (sb) sb.metal.fab = { rodape: true, encontro: lb ? "meia-esquadria" : "topo" };
}
}
for (var tb = ka; tb < ba.pecas.length; tb++) ba.pecas[tb].metal.acessorio = "guarda-corpo";
Ha.forEach(function (vb) { if (ba.avisos.indexOf(vb) < 0) ba.avisos.push(vb); });
if (!da._refazendo) {
var ub = {}; Object.keys(ba.cont || {}).forEach(function (vb) { var wb = (ba.cont[vb] || 0) - (la[vb] || 0); if (wb) ub[vb] = wb; });
(ba._gc = ba._gc || []).push({ P: na.map(function (vb) { return ba.F && ba.F.W ? ba.F.W(vb) : vb; }), o: JSON.parse(JSON.stringify(da)), fechado: ma, ids: ba.pecas.slice(ka).map(function (vb) { return vb.id; }), cont: ub, F: ba.F, lado: ta,
nInt: I(ba.F && ba.F.D ? ba.F.D(va(0)) : va(0), ta) });
}
return ba.pecas.length - ka;
}
function R(ba, ca) {
var da = ba[ba.length - 1], ea = ca[0];
if (p(l(da, ea)) < 0.02) return ba.concat(ca.slice(1));
if (ba.length < 2 || ca.length < 2) return null;
var fa = ba[ba.length - 2], ga = l(da, fa), ha = ea, ia = l(ca[1], ea), ja = l(fa, ha);
var ka = n(ga, ga), la = n(ga, ia), ma = n(ia, ia), na = n(ga, ja), oa = n(ia, ja), pa = ka * ma - la * la;
if (ka > 1e-9 && ma > 1e-9 && pa > 1e-9 * ka * ma) {
var qa = (la * oa - ma * na) / pa, ra = (ka * oa - la * na) / pa, sa = k(fa, m(ga, qa)), ta = k(ha, m(ia, ra)), ua = Math.sqrt(ka), va = Math.sqrt(ma);
if (p(l(sa, ta)) <= 0.05 && Math.abs(qa - 1) * ua <= 0.6 && Math.abs(ra) * va <= 0.6 && qa * ua >= 0.2 && (1 - ra) * va >= 0.2)
return ba.slice(0, -1).concat([m(k(sa, ta), 0.5)]).concat(ca.slice(1));
}
var wa = l(ea, da), xa = p(wa);
if (xa < 0.4 && q(ga) && q(ia) && n(q(wa), q(ga)) > 0.2 && n(q(wa), q(ia)) > 0.2) return ba.concat(ca);
return null;
}
function S(ba, ca) {
var da = f(ba && ba._gc); if (da.length < 2 || !ca || !ca.quadroLocal) return 0;
var ea = function (ua) { return [ua.montante, ua.corrimao, ua.altura, JSON.stringify(ua.alturas), JSON.stringify(ua.corrimao2 || null), ua.espac, ua.rodape, ua.tRodape, ua.aco].join("|"); };
var fa = function (ua, va) { return p(l(ua, va)) < 0.02; };
var ga = da.map(function () { return false; }), ha = [];
for (var ia = 0; ia < da.length; ia++) {
if (ga[ia] || da[ia].fechado) continue;
var ja = da[ia].P.slice(), ka = [ia]; ga[ia] = true;
var la = true;
while (la) {
la = false;
for (var ma = 0; ma < da.length; ma++) {
if (ga[ma] || da[ma].fechado || ea(da[ma].o) !== ea(da[ia].o)) continue;
var na = da[ma].P, oa = na.slice().reverse(), pa = R(ja, na) || R(ja, oa);
if (!pa) { var qa = ja.slice().reverse(), ra = R(qa, na) || R(qa, oa); if (ra) pa = ra.reverse(); }
if (!pa) continue;
ja = pa; ga[ma] = true; ka.push(ma); la = true;
}
}
if (ka.length > 1) ha.push({ P: ja, mem: ka });
}
if (!ha.length) return 0;
var sa = {};
ha.forEach(function (ua) { ua.mem.forEach(function (va) { da[va].ids.forEach(function (wa) { sa[wa] = true; }); Object.keys(da[va].cont).forEach(function (wa) { ba.cont[wa] = (ba.cont[wa] || 0) - da[va].cont[wa]; }); }); });
ba.pecas = ba.pecas.filter(function (ua) { return !sa[ua.id]; });
ba.ops = ba.ops.filter(function (ua) { return !(ua.op === "criar" && sa[ua.id]); });
Object.keys(sa).forEach(function (ua) { delete ba.atual[ua]; });
var ta = ba.F; ba.F = ca.quadroLocal([0, 0, 0], 0);
ha.forEach(function (ua) {
var va = ua.P, wa = va.length > 3 && fa(va[0], va[va.length - 1]);
if (wa) va[va.length - 1] = va[0].slice();
var xa = JSON.parse(JSON.stringify(da[ua.mem[0]].o)); xa._refazendo = true; xa.gid = xa.gid + "-j";
if (!wa) {
var ya = 0; for (var za = 1; za + 1 < va.length; za++) { var Aa = l(va[za], va[za - 1]), Ba = l(va[za + 1], va[za]); Aa[1] = 0; Ba[1] = 0; if (p(Aa) > 1e-9 && p(Ba) > 1e-9) ya += Math.atan2(o(Aa, Ba)[1], n(Aa, Ba)); }
var Ca = da[ua.mem[0]];
if (Math.abs(ya) < 1e-6 && Ca.nInt) {
var Da = Ca.P[0], Ea = null, Fa = Infinity;
for (var Ga = 0; Ga + 1 < va.length; Ga++) { var Ha = p(l(m(k(va[Ga], va[Ga + 1]), 0.5), Da)); if (Ha < Fa) { Fa = Ha; Ea = Ga; } }
var Ia = q(l(va[Ea + 1], va[Ea])); if (Ia) xa.ladoInterno = n(I(Ia, 1), Ca.nInt) >= 0 ? 1 : -1;
}
}
Q(ba, va, xa, ca);
});
ba.F = ta;
ha.forEach(function (ua) { ua.mem.forEach(function (va) { da[va].unido = true; }); });
return ha.length;
}
function T(ba, ca, da) {
var ea = false, fa = da.length, ga = Infinity;
for (var ha = 0, ia = fa - 1; ha < fa; ia = ha++) {
var ja = da[ha][0], ka = da[ha][1], la = da[ia][0], ma = da[ia][1];
if (((ka > ca) !== (ma > ca)) && (ba < (la - ja) * (ca - ka) / (ma - ka) + ja)) ea = !ea;
var na = la - ja, oa = ma - ka, pa = na * na + oa * oa, qa = pa > 0 ? Math.max(0, Math.min(1, ((ba - ja) * na + (ca - ka) * oa) / pa)) : 0, ra = ja + qa * na - ba, sa = ka + qa * oa - ca;
ga = Math.min(ga, Math.sqrt(ra * ra + sa * sa));
}
return ea ? ga : -ga;
}
function U(ba, ca, da) {
var ea = l(ba, ca.O), fa = n(ea, ca.U), ga = n(ea, ca.Vv), ha = n(ea, ca.W);
if (T(fa, ga, ca.poli) <= da) return false;
var ia = n(l(ca.ponto(fa, ga, ca.z0), ca.O), ca.W), ja = n(l(ca.ponto(fa, ga, ca.z1), ca.O), ca.W);
return ha > Math.min(ia, ja) + da && ha < Math.max(ia, ja) - da;
}
function V(ba, ca) {
var da = [], ea = ba.poli.length, fa = Math.max(2, Math.ceil(Math.abs(ba.z1 - ba.z0) / ca) + 1);
for (var ga = 0; ga < ea; ga++) {
var ha = ba.poli[ga], ia = ba.poli[(ga + 1) % ea], ja = Math.sqrt(Math.pow(ia[0] - ha[0], 2) + Math.pow(ia[1] - ha[1], 2)), ka = Math.max(1, Math.ceil(ja / ca));
for (var la = 0; la < ka; la++) {
var ma = ha[0] + (ia[0] - ha[0]) * la / ka, na = ha[1] + (ia[1] - ha[1]) * la / ka;
var oa = ba.ponto(ma, na, ba.z0), pa = ba.ponto(ma, na, ba.z1);
for (var qa = 0; qa < fa; qa++) da.push(k(oa, m(l(pa, oa), qa / (fa - 1))));
}
}
var ra = 0, sa = 0; ba.poli.forEach(function (wa) { ra += wa[0]; sa += wa[1]; }); ra /= ea; sa /= ea;
var ta = ba.ponto(ra, sa, ba.z0), ua = ba.ponto(ra, sa, ba.z1);
for (var va = 1; va < fa - 1; va++) da.push(k(ta, m(l(ua, ta), va / (fa - 1))));
return da;
}
function W(ba) { var ca = [Infinity, Infinity, Infinity], da = [-Infinity, -Infinity, -Infinity]; ba.forEach(function (ea) { for (var fa = 0; fa < 3; fa++) { if (ea[fa] < ca[fa]) ca[fa] = ea[fa]; if (ea[fa] > da[fa]) da[fa] = ea[fa]; } }); return { mn: ca, mx: da }; }
function X(ba, ca) {
ca = ca || {}; var da = e(ca.tol, 0.0005), ea = e(ca.passo, 0.005), fa = c(), ga = [];
var ha = f(ba).filter(function (pa) { return pa && pa.tipo === "metal" && pa.metal && (pa.metal.kind === "perfil" || pa.metal.kind === "chapa") && (!ca.filtro || ca.filtro(pa)); }).map(function (pa) {
var qa = fa.solidos(pa), ra = []; qa.forEach(function (sa) { sa.poli.forEach(function (ta) { ra.push(sa.ponto(ta[0], ta[1], sa.z0)); ra.push(sa.ponto(ta[0], ta[1], sa.z1)); }); });
return { c: pa, sols: qa, bx: W(ra), am: null };
});
function ia(pa, qa) { for (var ra = 0; ra < 3; ra++) if (pa.bx.mx[ra] < qa.bx.mn[ra] - 1e-6 || qa.bx.mx[ra] < pa.bx.mn[ra] - 1e-6) return false; return true; }
for (var ja = 0; ja < ha.length; ja++) for (var ka = ja + 1; ka < ha.length; ka++) {
var la = ha[ja], ma = ha[ka]; if (!ia(la, ma)) continue;
var na = 0, oa = null;
[[la, ma], [ma, la]].forEach(function (pa) {
var qa = pa[0], ra = pa[1]; if (!qa.am) { qa.am = []; qa.sols.forEach(function (sa) { qa.am = qa.am.concat(V(sa, ea)); }); }
qa.am.forEach(function (sa) {
for (var ta = 0; ta < 3; ta++) if (sa[ta] < ra.bx.mn[ta] - 1e-6 || sa[ta] > ra.bx.mx[ta] + 1e-6) return;
if (ra.sols.some(function (ua) { return U(sa, ua, da); })) { na++; if (!oa) oa = sa; }
});
});
if (na) ga.push({ a: la.c.id, b: ma.c.id, papelA: la.c.metal.papel, papelB: ma.c.metal.papel, n: na, ponto: oa.map(h) });
}
return ga;
}
function Y(ba) {
var ca = f(ba).filter(function (oa) { return oa && oa.metal && oa.metal.acessorio === "guarda-corpo"; });
if (!ca.length) return null;
var da = function (oa) { return ca.filter(function (pa) { return oa.test(pa.metal.papel || ""); }); };
var ea = da(/^Montante do guarda/)[0], fa = da(/^Travessa superior/), ga = da(/^Curva de retorno/)[0], ha = da(/^Chapa de topo/)[0], ia = da(/^Rodapé$/)[0], ja = da(/^Travessa do guarda/)[0];
var ka = fa.filter(function (oa) { return oa.metal.fab && (oa.metal.fab.ini === "meia-esquadria" || oa.metal.fab.fim === "meia-esquadria"); })[0] || null;
var la = function (oa) { var pa = oa && oa.metal && oa.metal.perfil; return pa ? (pa.cat || (pa.forma === "tubo-circ" ? "TUBO Ø " + j(pa.D * 1000, 1) + " x " + j(pa.t * 1000, 2) : pa.forma)) : "[PENDENTE]"; };
var ma = function (oa) { var pa = oa && oa.metal && oa.metal.perfil; return pa && pa.forma === "tubo-circ" ? pa.D * 1000 : (pa ? D(pa) * 2000 : 0); };
var na = ka ? (ka.metal.fab.ini === "meia-esquadria" ? ka.metal.fab.angIni : ka.metal.fab.angFim) : 45;
return { montante: la(ea), corrimao: la(fa[0]), Dm: ma(ea), Dc: ma(fa[0]), angulo: na, mitra: ka ? ka.metal.fab : null, curva: ga ? ga.metal.fab : null, topo: !!ha, tTopo: u.tTopo * 1000,
rodape: ia ? { t: ia.metal.t * 1000, h: ia.metal.dim ? ia.metal.dim.B * 1000 : 200 } : null, travessa: !!ja, pernaBase: ea && ea.metal.solda ? ea.metal.solda.perna : u.pernaBase, n: ca.length,
solda: { base: ea && ea.metal.solda ? ea.metal.solda : null } };
}
var Z = "DETALHE TÍPICO DO GUARDA-CORPO - MEIA-ESQUADRIA, TERMINAL BOLEADO E BASE";
function _(ba, ca, da, ea) {
var fa = d(), ga = da.T, ha = ca.area, ia = fa.VERMELHO; ea = ea || {};
var ja = e(ea.Dc, 48.3), ka = e(ea.Dm, 73), la = ja / 2, ma = ka / 2, na = e(ea.tTopo, 6.35);
var oa = ea.curva ? e(ea.curva.R, 2 * ja) : 2 * ja, pa = ea.curva ? e(ea.curva.desenvolvimento, Math.PI * oa) : Math.PI * oa;
var qa = ea.rodape ? e(ea.rodape.t, 4.75) : 4.75, ra = ea.rodape ? e(ea.rodape.h, 200) : 200, sa = e(ea.angulo, 45), ta = e(ea.pernaBase, 6);
var ua = ha.w / 2, va = ha.h / 2, wa = function (pb) { return String(Math.round(pb)); }, xa = j(sa, 1).replace(/,0$/, "") + "°";
function ya(pb) { return { x: ha.x + (pb % 2) * ua, y: ha.y + Math.floor(pb / 2) * va, w: ua, h: va }; }
ba.linha(ha.x + ua, ha.y + 2, ha.x + ua, ha.y + ha.h - 2, "MET-FINA");
ba.linha(ha.x + 2, ha.y + va, ha.x + ha.w - 2, ha.y + va, "MET-FINA");
function za(pb, qb, rb, sb, tb, ub) { var vb = []; for (var wb = 0; wb <= ub; wb++) { var xb = (sb + (tb - sb) * wb / ub) * s; vb.push([pb + rb * Math.cos(xb), qb + rb * Math.sin(xb)]); } return vb; }
function Aa(pb, qb, rb) { rb.forEach(function (sb) { var tb = typeof sb === "object" ? sb : { t: sb }; fa.quebrar(tb.t, ga.nota, pb.w - 16).forEach(function (ub, vb) { ba.texto(pb.x + 4, qb, ub, ga.nota, { cor: tb.cor, attr: vb === 0 && tb.attr ? tb.attr : undefined }); qb += ga.nota * 1.45; }); qb += 0.6; }); return qb; }
var Ba = ya(0), Ca = 1 / 5, Da = la * Ca, Ea = 60, Fa = fa.tituloVista(ba, Ba.x + 3, Ba.y + 3, "CANTO EM MEIA-ESQUADRIA", "PLANTA - ESCALA 1:5", 1);
var Ga = Ba.x + 30 + Ea, Ha = Ba.y + Fa + 24;
ba.poli([[Ga - Ea, Ha - Da], [Ga + Da, Ha - Da], [Ga - Da, Ha + Da], [Ga - Ea, Ha + Da]], "MET-PERFIL", true);
ba.poli([[Ga + Da, Ha - Da], [Ga + Da, Ha + Ea], [Ga - Da, Ha + Ea], [Ga - Da, Ha + Da]], "MET-PERFIL", true);
ba.linha(Ga - Ea - 3, Ha, Ga + 3, Ha, "MET-EIXO"); ba.linha(Ga, Ha - 3, Ga, Ha + Ea + 3, "MET-EIXO");
ba.quebra(Ga - Ea, Ha - Da - 2.5, Ga - Ea, Ha + Da + 2.5); ba.quebra(Ga - Da - 2.5, Ha + Ea, Ga + Da + 2.5, Ha + Ea);
ba.poli(za(Ga + Da, Ha - Da, 9, 135, 180, 10), "MET-FINA", false);
ba.texto(Ga + Da - 9.5, Ha - Da - 1.4, xa, ga.cota, { al: "D", attr: ' data-angulo-corte="' + xa + '"' });
var Ia = la * Math.tan((180 - 2 * sa) / 2 * s);
ba.cota(Ga, Ha - Da, Ga + Da, Ha - Da, 6, wa(Ia), {});
ba.solda(Ga, Ha, 30, { lados: "seta", chanfro: true, contorno: true, cauda: "CJP", ls: 16, lr: 20 });
ba.chamada(Ga - Ea * 0.55, Ha + Da, Ga - Ea * 0.55 - 6, Ha + 16, [(ea.corrimao || "TUBO") + " (Ø " + j(ja, 1) + ")"], { dir: -1, h: ga.nota });
var Ja = Ha + Ea + 8;
var Ka = ea.mitra ? { t: "Ex.: travessão do modelo - externo " + wa(ea.mitra.externo) + " / eixo " + wa(ea.mitra.eixo) + " / interno " + wa(ea.mitra.interno) + " mm.", attr: ' data-comprimentos="1"' } : null;
Aa(Ba, Ja, ["As duas barras cortadas na BISSETRIZ do canto (" + xa + " com o eixo no canto de 90°; no canto de θ, θ/2). Comprimento de corte = EXTERNO = eixo + " + wa(Ia) + " por ponta; interno = eixo - " + wa(Ia) + ".", Ka,
"Solda de topo em chanfro, penetração total (CJP) em todo o contorno, esmerilhada; sem vão nem sobreposição."].filter(Boolean));
var La = ya(1), Ma = 1 / 5, Na = fa.tituloVista(ba, La.x + 3, La.y + 3, "TERMINAL BOLEADO", "RETORNO AO MONTANTE - ELEVAÇÃO - ESCALA 1:5", 2);
var Oa = La.x + 40, Pa = La.y + Na + 22, Qa = ma + 50, Ra = Oa + Qa * Ma, Sa = la * Ma;
var Ta = Pa + (la + na) * Ma, Ua = Pa + 320 * Ma;
ba.poli([[Oa - ma * Ma, Ta], [Oa + ma * Ma, Ta], [Oa + ma * Ma, Ua], [Oa - ma * Ma, Ua]], "MET-PERFIL", true);
ba.ret(Oa - ma * Ma, Ta - na * Ma, 2 * ma * Ma, na * Ma, "MET-PERFIL");
ba.quebra(Oa - ma * Ma - 2.5, Ua, Oa + ma * Ma + 2.5, Ua);
ba.poli([[Oa - 28, Pa - Sa], [Ra, Pa - Sa], [Ra, Pa + Sa], [Oa - 28, Pa + Sa]], "MET-PERFIL", true);
ba.quebra(Oa - 28, Pa - Sa - 2.5, Oa - 28, Pa + Sa + 2.5);
var Va = Pa + oa * Ma;
ba.poli(za(Ra, Va, (oa + la) * Ma, -90, 90, 24), "MET-PERFIL", false); ba.poli(za(Ra, Va, (oa - la) * Ma, -90, 90, 24), "MET-PERFIL", false);
ba.poli(za(Ra, Va, oa * Ma, -90, 90, 24), "MET-EIXO", false);
var Wa = Pa + 2 * oa * Ma;
ba.poli([[Ra, Wa - Sa], [Oa + ma * Ma, Wa - Sa], [Oa + ma * Ma, Wa + Sa], [Ra, Wa + Sa]], "MET-PERFIL", true);
ba.linha(Oa, Pa - 6, Oa, Ua + 3, "MET-EIXO"); ba.linha(Oa - 30, Pa, Ra + 2, Pa, "MET-EIXO");
ba.linha(Ra, Va, Ra + oa * Ma * Math.cos(-35 * s), Va + oa * Ma * Math.sin(-35 * s), "MET-FINA"); ba.circ(Ra, Va, 0.45, "MET-FINA");
var Xa = Ra + (oa + la) * Ma + 11;
ba.texto(Xa, Va - 1.5, "R = " + wa(oa), ga.cota, { attr: ' data-raio="' + wa(oa) + '"' });
ba.texto(Xa, Va - 1.5 + ga.cota * 1.6, "DESENV. = " + wa(pa), ga.nota, { attr: ' data-desenvolvimento="' + wa(pa) + '"' });
ba.cota(Oa, Pa - Sa, Ra, Pa - Sa, 6, wa(Qa), {});
ba.cota(Ra + (oa + la) * Ma, Pa, Ra + (oa + la) * Ma, Wa, -6, wa(2 * oa), {});
ba.chamada(Oa + ma * Ma, Wa, Oa + ma * Ma + 8, Wa + 14, ["BOCA DE LOBO", "FILETE EM TODO O CONTORNO"], { dir: 1, h: ga.nota });
Aa(La, Ua + 12, ["Curva de 180° com R = 2·D pela linha de centro - valor de partida (prática de curvamento a frio; conferir com o curvador). Desenvolvimento = π·R = comprimento de corte da curva.",
"Outras pontas: curva de 90° para baixo com tampão, ou tampão # 3 na ponta reta. O par de corrimãos 0,92/0,70 m fecha numa curva de 180°.",
"Corrimão acessível: prolongamento de 0,30 m e extremidade recurvada (NBR 9050:2020, seção 6.9 - conferir o item no texto da norma)."]);
var Ya = ya(2), Za = 1 / 15, _a = fa.tituloVista(ba, Ya.x + 3, Ya.y + 3, "MONTANTE, TRAVESSA E RODAPÉ", "CORTE - ESCALA 1:15", 3);
var $a = Ya.x + 62, ab = Ya.y + Ya.h - 12, bb = function (pb) { return ab - pb * Za; }, cb = 1100;
ba.poli([[$a - ma * Za, bb(cb - la - na)], [$a + ma * Za, bb(cb - la - na)], [$a + ma * Za, bb(0)], [$a - ma * Za, bb(0)]], "MET-PERFIL", true);
ba.ret($a - ma * Za, bb(cb - la), 2 * ma * Za, na * Za, "MET-PERFIL");
ba.circ($a, bb(cb), la * Za, "MET-PERFIL");
var db = $a + (ma + la) * Za; ba.circ(db, bb(700), la * Za, "MET-PERFIL");
ba.ret($a + ma * Za, bb(ra), Math.max(0.5, qa * Za), ra * Za, "MET-PERFIL");
ba.linha($a - 14, bb(0), $a + 20, bb(0), "MET-CONTEXTO");
ba.linha($a, bb(cb) - 4, $a, bb(0) + 3, "MET-EIXO");
var eb = $a - ma * Za - 9;
ba.cota(eb, bb(0), eb, bb(cb), 0, "1100", {}); ba.cota(eb - 7, bb(0), eb - 7, bb(700), 0, "700", {});
ba.chamada($a - ma * Za, bb(cb - la - na / 2), $a - 22, bb(cb) - 9, [ea.topo ? "CHAPA DE TOPO # " + j(na, 2).replace(",00", "") : "BOCA DE LOBO NO TRAVESSÃO"], { dir: -1, h: ga.nota });
ba.chamada(db + la * Za, bb(700), $a + 22, bb(700) - 8, ["TRAVESSA NA FACE INTERNA", "(TANGENTE, FILETE 4)"], { dir: 1, h: ga.nota });
ba.chamada($a + ma * Za + qa * Za, bb(ra * 0.6), $a + 22, bb(ra) - 4, ["RODAPÉ # " + j(qa, 2).replace(",00", "") + " x " + wa(ra), "A TOPO NOS CANTOS"], { dir: 1, h: ga.nota });
ba.chamada($a + la * Za, bb(cb), $a + 22, bb(cb) - 6, ["TRAVESSÃO " + (ea.corrimao || "")], { dir: 1, h: ga.nota });
var fb = ya(3), gb = 1 / 5, hb = fa.tituloVista(ba, fb.x + 3, fb.y + 3, "BASE DO MONTANTE", "ELEVAÇÃO - ESCALA 1:5", 4);
var ib = fb.y + hb + 48, jb = fb.x + 32, kb = fb.x + 92;
ba.ret(jb - 22, ib, 44, 2.0, "MET-PERFIL"); ba.linha(jb, ib + 2, jb, ib + 16, "MET-CONTEXTO");
ba.poli([[jb - ma * gb, ib - 34], [jb + ma * gb, ib - 34], [jb + ma * gb, ib], [jb - ma * gb, ib]], "MET-PERFIL", true);
ba.quebra(jb - ma * gb - 2.5, ib - 34, jb + ma * gb + 2.5, ib - 34);
ba.solda(jb - ma * gb, ib - 0.2, 215, { perna: String(ta), lados: "seta", contorno: true, campo: true, ls: 9, lr: 14, esquerda: true });
ba.texto(jb, ib + 22, "SOBRE VIGA DE AÇO", ga.nota, { al: "C" });
ba.ret(kb - 26, ib, 52, 18, "MET-CONTEXTO"); ba.hachura(kb - 26, ib, 52, 18, 2.0, "MET-HACHURA");
ba.ret(kb - 15, ib - 12.5 * gb * 2, 30, 12.5 * gb * 2, "MET-PERFIL");
[-10, 10].forEach(function (pb) { ba.linha(kb + pb, ib - 3, kb + pb, ib + 14, "MET-PERFIL"); ba.linha(kb + pb, ib + 14, kb + pb + 2.5, ib + 14, "MET-PERFIL"); });
ba.poli([[kb - ma * gb, ib - 34], [kb + ma * gb, ib - 34], [kb + ma * gb, ib - 5], [kb - ma * gb, ib - 5]], "MET-PERFIL", true);
ba.quebra(kb - ma * gb - 2.5, ib - 34, kb + ma * gb + 2.5, ib - 34);
ba.solda(kb + ma * gb, ib - 5.2, -35, { perna: String(ta), lados: "seta", contorno: true, ls: 8, lr: 14 });
ba.texto(kb, ib + 22, "SOBRE CONCRETO (CHAPA CHUMBADA)", ga.nota, { al: "C" });
Aa(fb, ib + 30, ["Viga de aço: montante soldado direto na mesa, filete " + ta + " mm em todo o contorno, solda de campo (a perna e a força da NBR 6120:2019, 6.3, saem do cálculo do guarda-corpo).",
"Concreto: chapa de base e chumbadores dimensionados no cálculo do guarda-corpo; o montante é soldado na chapa. Montante soldado direto no concreto não existe."]);
if (ca.coluna && ca.carimbo) {
var lb = ca.coluna.x + 3, mb = ca.coluna.w - 6, nb = ca.coluna.y + 6, ob = ca.carimbo.y - 3;
ba.texto(lb, nb, "NOTAS", ga.tabelaCab, { peso: 0.12 }); nb += ga.tabelaCab * 1.6;
["Cotas em milímetros. Não medir no desenho.", "Tubos: travessão e travessas " + (ea.corrimao || "[PENDENTE]") + "; montantes " + (ea.montante || "[PENDENTE]") + ". Aço ASTM A36 (partida).",
"Meia-esquadria em todo canto (planta e elevação): as duas barras na bissetriz, solda de topo CJP em todo o contorno, esmerilhada.",
"Nada atravessa nada: travessão por cima do montante (chapa de topo ou boca de lobo), travessa e rodapé na face interna, corrimão a 40 mm com suporte Ø 16.",
"Terminais boleados: R = 2·D (partida - conferir com o curvador).", "Soldas: eletrodo E70XX, simbologia AWS A2.4 (lado da seta embaixo da linha de referência).",
{ t: "Pintura: preparo e sistema conforme a especificação da obra [PENDENTE].", cor: ia }, { t: "Dimensões de partida a conferir no cálculo e na fabricação antes de emitir.", cor: ia }].forEach(function (pb, qb) {
var rb = typeof pb === "object" ? pb : { t: pb }, sb = (qb + 1) + "- ", tb = fa.largTexto(sb, ga.nota), ub = fa.quebrar(rb.t, ga.nota, mb - tb);
if (nb + ub.length * ga.nota * 1.42 > ob) return;
ba.texto(lb, nb, sb, ga.nota, { cor: rb.cor }); ub.forEach(function (vb) { ba.texto(lb + tb, nb, vb, ga.nota, { cor: rb.cor }); nb += ga.nota * 1.42; }); nb += 0.6;
});
}
return { escala: "INDICADA" };
}
function $(ba) {
var ca = Y(ba); if (!ca) return null;
return { id: "detalhe-guarda-corpo", marca: "", titulo: Z, desenhar: function (da, ea, fa) { return _(da, ea, fa || da.E, ca); } };
}
var aa = { PADRAO: u, TITULO_DETALHE: Z, ligar: F, ativo: G, meiaEsquadria: x, comprimentos: y, bocaDeLobo: z, retorno: A, corte: w,
guardaCorpo: Q, finalizar: S, interferencias: X, dadosDetalhe: Y, desenharDetalheTipico: _, defDetalheTipico: $,
_int: { ladoInterno: H, deslocar: J, tEixo: C, cilLocal: B, base: v } };
a.MetalDetalhe = aa;
if (typeof module !== "undefined" && module.exports) module.exports = aa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
