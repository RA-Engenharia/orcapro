/*RA:100133b10f9666c621a6bd2a1fca4cca:6d2bf041a3eeeaba87e13d39e9d02608*/
(function (a) {
"use strict";
var b = Math.PI, c = b * 2, d = b / 180;
function e(fa, ga) { if (a[fa]) return a[fa]; if (typeof require === "function") { try { return require(ga); } catch (ha) { return null; } } return null; }
function f() { return e("HidPecaFoto", "./hidpecafoto.js"); }
function g() { return e("EleFotoDin", "./elefotodin.js"); }
function h(fa, ga, ha, ia) {
return function (ja, ka) {
var la = fa / 2 - ja, ma = ga / 2 - ja, na = []; if (!ia) return [[-la, -ma], [la, -ma], [la, ma], [-la, ma]];
var oa = Math.max(0.02, Math.min(Math.max(ha - ja, ka || 0), la - 0.02, ma - 0.02));
[[1, -1, -90], [1, 1, 0], [-1, 1, 90], [-1, -1, 180]].forEach(function (pa) { for (var qa = 0; qa <= ia; qa++) { var ra = (pa[2] + 90 * qa / ia) * d; na.push([pa[0] * (la - oa) + oa * Math.cos(ra), pa[1] * (ma - oa) + oa * Math.sin(ra)]); } });
return na;
};
}
function i(fa, ga, ha) { return function (ia) { var ja = [], ka; for (ka = 0; ka < ga; ka++) { var la = c * ka / ga + (ha || 0); ja.push([(fa - ia) * Math.cos(la), (fa - ia) * Math.sin(la)]); } return ja; }; }
function j(fa, ga, ha) { return h(fa, ga, 1e6, ha); }
function k(fa, ga, ha) {
var ia = f(), ja = (ha && ha.x) || 0, ka = (ha && ha.y) || 0, la; ia.abrir(fa); fa.luz = true;
la = ga.map(function (sa) { var ta = sa[0](sa[1], sa[4]); return { p: ta, a: ia.anel(fa, ta.map(function (ua) { return [ua[0] + ja, ua[1] + ka, sa[2], sa[3] || 0]; })) }; });
for (var ma = 1; ma < la.length; ma++) {
var na = la[ma - 1], oa = la[ma]; if (na.p.length === oa.p.length && !(ha && ha.tri === ma)) { ia.liga(fa, na.a, oa.a); continue; }
(function (sa, ta) {
var ua = sa.p.concat(ta.p), va = sa.p.length;
ia.chapa.triangular(ua, sa.p.map(function (wa, xa) { return xa; }), [ta.p.map(function (wa, xa) { return va + xa; })]).forEach(function (wa) { var xa = wa.map(function (ya) { return ya < va ? sa.a.i + ya : ta.a.i + ya - va; }); ia.tri(fa, xa[0], xa[1], xa[2]); });
})(na, oa);
}
if (ha && ha.furo) {
var pa = la[0], qa = la[la.length - 1], ra = pa.p.length; ia.chapa.triangular(pa.p.concat(qa.p), pa.p.map(function (sa, ta) { return ta; }), [qa.p.map(function (sa, ta) { return ra + ta; })]).forEach(function (sa) { var ta = sa.map(function (ua) { return ua < ra ? pa.a.i + ua : qa.a.i + ua - ra; }); ia.tri(fa, ta[0], ta[2], ta[1]); });
} else { ia.tampa(fa, la[0].a, true); ia.tampa(fa, la[la.length - 1].a, false); }
ia.fechar(fa);
}
function l(fa, ga, ha, ia, ja, ka, la, ma, na) { var oa = h(ia, ja, ma || 0, na || 0); k(fa, ma ? [[oa, 0, ka], [oa, 0, la - ma * 0.6], [oa, ma * 0.6, la]] : [[oa, 0, ka], [oa, 0, la]], { x: ga, y: ha }); }
function m(fa, ga, ha, ia, ja, ka, la) { k(fa, [[i(ia, la), 0, ja], [i(ia, la), 0, ka]], { x: ga, y: ha }); }
function n(fa, ga, ha, ia) { var ja = fa.v.length, ka; ga.forEach(function (la) { var ma = ha(la[0], la[1]); fa.v.push([ma[0], ma[1], ma[2], ia || 0]); }); for (ka = 1; ka + 1 < ga.length; ka++) f().tri(fa, ja, ja + ka, ja + ka + 1); fa.luz = true; }
function o(fa, ga, ha, ia, ja) { return j(ha, ia, ja)(0).map(function (ka) { return [ka[0] + fa, ka[1] + ga]; }); }
function p(fa) { return function (ga, ha) { return [ga, ha, fa]; }; }
function q(fa, ga, ha, ia, ja, ka) {
var la = f(), ma = ga.length, na = [], oa, pa; la.abrir(fa); fa.luz = true;
function qa(za, Aa) { return [za[0] - Aa[0], za[1] - Aa[1], za[2] - Aa[2]]; } function ra(za) { var Aa = Math.sqrt(za[0] * za[0] + za[1] * za[1] + za[2] * za[2]) || 1; return [za[0] / Aa, za[1] / Aa, za[2] / Aa]; }
for (oa = 0; oa < ma; oa++) {
var sa = ra(qa(ga[ka ? (oa + 1) % ma : Math.min(ma - 1, oa + 1)], ga[ka ? (oa + ma - 1) % ma : Math.max(0, oa - 1)])), ta = ra([ja[1] * sa[2] - ja[2] * sa[1], ja[2] * sa[0] - ja[0] * sa[2], ja[0] * sa[1] - ja[1] * sa[0]]), ua = [sa[1] * ta[2] - sa[2] * ta[1], sa[2] * ta[0] - sa[0] * ta[2], sa[0] * ta[1] - sa[1] * ta[0]], va = [];
for (pa = 0; pa < ia; pa++) { var wa = c * (pa + 0.5) / ia, xa = Math.cos(wa) * ha, ya = Math.sin(wa) * ha; va.push([ga[oa][0] + ta[0] * xa + ua[0] * ya, ga[oa][1] + ta[1] * xa + ua[1] * ya, ga[oa][2] + ta[2] * xa + ua[2] * ya, 0]); }
na.push(la.anel(fa, va));
}
for (oa = 1; oa < ma; oa++) la.liga(fa, na[oa - 1], na[oa]);
if (ka) la.liga(fa, na[ma - 1], na[0]); else { la.tampa(fa, na[0], true); la.tampa(fa, na[ma - 1], false); }
la.fechar(fa);
}
function r(fa) { var ga = {}, ha = f(); fa.forEach(function (ia) { ga[ia[0]] = ha.Bruta(); ga[ia[0]].luz = true; }); return ga; }
function s(fa, ga) { Object.keys(fa).forEach(function (ha) { fa[ha].v = fa[ha].v.map(function (ia) { var ja = ga(ia); return [ja[0], ja[1], ja[2], ia[3] || 0]; }); }); return fa; }
function t(fa) { return s(fa, function (ga) { return [ga[0], -ga[2], ga[1]]; }); }
function u(fa) { Object.keys(fa).forEach(function (ga) { if (!(fa[ga][0] >= fa[ga][1] && fa[ga][0] <= fa[ga][2])) throw new Error("medida fora do esperado: " + ga + " = " + Math.round(fa[ga][0] * 10) / 10 + " mm"); }); }
function v(fa, ga, ha, ia, ja) { var ka = g(), la = ka.larguraTexto("TASCHIBRA", ia, 0.18); ka.texto(fa, "TASCHIBRA", ga, ha, ia, ja, { alinha: "centro", peso: 0.24, esp: 0.18 }); n(fa, [[ga - la / 2 - ia * 0.15, ha + ia * 0.62], [ga + la / 2 + ia * 0.15, ha + ia * 0.62], [ga + la / 2 + ia * 0.15, ha + ia * 0.8], [ga - la / 2 - ia * 0.15, ha + ia * 0.8]], ja); }
function w(fa, ga, ha, ia, ja) { n(fa, [[ga - ia, ha - ia * 0.2], [ga + ia, ha - ia * 0.2], [ga + ia, ha + ia * 0.2], [ga - ia, ha + ia * 0.2]], p(ja)); n(fa, [[ga - ia * 0.2, ha - ia], [ga + ia * 0.2, ha - ia], [ga + ia * 0.2, ha + ia], [ga - ia * 0.2, ha + ia]], p(ja)); }
var x = { sobrepor_redondo: 0.075, sobrepor_quadrado: 0.067, embutir_redondo: 0.1, embutir_quadrado: 0.1, painel_62: 0.08 }, y = 3.6, z = 30;
var A = [["corpo", "corpo", "Corpo e moldura", "aço pintado branco"], ["difusor", "difusor", "Difusor", "difusor leitoso"], ["fonte", "fonte", "Fonte (driver) e molas", "Plástico branco"], ["metal", "metal", "Molas", "aço galvanizado estampado"], ["cabo", "cabo", "Cabo da fonte", "Borracha preta"], ["escuro", "rasgo", "Rasgos de ventilação", "borracha preta", "plana"]];
function B(fa, ga) {
var ha = r(A), ia = fa.W * 1000, ja = fa.H * 1000, ka = fa.red === 1, la = fa.emb === 1, ma = fa.b * 1000, na;
u({ lado: [ia, 40, 1600], altura: [ja, 2, 300], moldura: [ma, 1, ia * 0.45] });
var oa = ga === 0 ? 56 : ga === 1 ? 24 : 12, pa = ga === 0 ? 3 : ga === 1 ? 1 : 0, qa = ka ? i(ia / 2, oa) : h(ia, ia, la ? 0.9 : 5, pa), ra = la && !ka ? Math.min(7, ia * 0.03) : 0;
if (!la) {
if (ga === 2) { k(ha.corpo, [[qa, 0, 0], [qa, 0, ja - 0.4]]); k(ha.difusor, [[qa, ma, ja - 1], [qa, ma, ja]]); return [t(ha), A]; }
k(ha.corpo, (ga === 0 ? [[qa, 0.7, 0], [qa, 0, 0.7], [qa, 0, ja - 2.6], [qa, 0.7, ja - 0.8, 0.12], [qa, 2.6, ja, 0.05]] : [[qa, 0, 0], [qa, 0, ja - 2], [qa, 2, ja]]).concat([[qa, ma - 0.6, ja], [qa, ma, ja - 0.7, -0.12], [qa, ma + 0.2, ja - 1.7, -0.22]]));
k(ha.difusor, [[qa, ma + 0.4, ja - 1.68], [qa, ma + 0.4, ja - 1.1], [qa, ma + 3, ja - 0.7]]);
if (ga === 0) {
var sa = -ia / 2 - 0.06, ta = ja * 0.5, ua = Math.min(10, ja * 0.42), va = ia / 2 + 0.06, wa = ka ? [[-30, 2.4], [-21.5, 2.4], [0, 4.4], [21.5, 2.4], [30, 2.4]] : ia < 130 ? [[-31, 2.4], [-24, 2.4], [0, 4.4], [24, 2.4], [31, 2.4]] : [[-31, 2.4], [-24.5, 2.4], [-18, 2.4], [0, 4.4], [18, 2.4], [24.5, 2.4], [31, 2.4]];
wa.forEach(function (Ea) { if (Math.abs(Ea[0]) + 4 < ia / 2 - 6) n(ha.escuro, o(Ea[0], ta, Ea[1], ua, 3), function (Fa, Ga) { return ka ? [va * Math.sin(Fa / va), -va * Math.cos(Fa / va), Ga] : [Fa, sa, Ga]; }); });
}
return [t(ha), A];
}
var xa = Math.min(y, Math.max(1.6, ja * 0.45)), ya = fa.nicho > 0 ? fa.nicho * 1000 : ia * 0.93, za = Math.min(Math.max((ia - ya) / 2 + 1, 1.5), ma - 0.4), Aa = Math.max(2, ja - xa);
if (ga === 2) { k(ha.corpo, [[qa, za, -Aa], [qa, za, 0], [qa, 0, 0], [qa, 0, xa - 0.4]]); k(ha.difusor, [[qa, ma, xa - 1], [qa, ma, xa]]); return [t(ha), A]; }
k(ha.corpo, (ga === 0 ? [[qa, za, -Aa], [qa, za, 0], [qa, 0.4, 0], [qa, 0, 0.3], [qa, 0, 0.8, 0.1], [qa, 1.2, 1.5], [qa, ma * 0.7, xa - 0.25]] : [[qa, za, -Aa], [qa, za, 0], [qa, 0, 0], [qa, 0, 0.9]]).concat([[qa, ma - 1, xa, 0, ra], [qa, ma - 0.2, xa - 0.5, -0.16, ra], [qa, ma, xa - 1.5, -0.24, ra]]));
k(ha.difusor, [[qa, ma + 0.25, xa - 1.48, 0, ra], [qa, ma + 0.25, xa - 1, 0, ra], [qa, ma + 3, xa - 0.6, 0, ra]]);
var Ba = Math.min(20, z - 0.5 - Aa), Ca = Math.min(86, ia * 0.45), Da = Math.min(42, ia * 0.22);
if (Ba >= 6) { l(ha.fonte, 0, -ia * 0.12, Ca, Da, -Aa - Ba, -Aa + 0.2, 0, 0); if (ga === 0) q(ha.cabo, [[Ca / 2 - 1, -ia * 0.12, -Aa - Ba / 2], [Ca / 2 + 7, -ia * 0.12, -Aa - Ba / 2], [Ca / 2 + 13, -ia * 0.09, -Aa - Ba * 0.3], [Ca / 2 + 13, -ia * 0.03, -Aa - 2], [Ca / 2 + 13, ia * 0.01, -Aa + 0.6]], 2.1, 6, [0.3, 0.2, 1]); }
if (ga === 0 && za > 3.5) [-1, 1].forEach(function (Ea) {
var Fa = Ea * (ia / 2 - za), Ga = Ea * (ia / 2 - 1); l(ha.metal, (Fa + Ga) / 2 - Ea * 0.6, 0, Math.abs(Ga - Fa) + 1.2, 14, -Math.min(Aa - 0.4, 11.5) - 0.9, -Math.min(Aa - 0.4, 11.5), 0, 0); });
void na;
return [t(ha), A];
}
var C = [["corpo", "corpo", "Moldura e corpo", "Plástico branco"], ["anel", "anel", "Anel móvel", "Plástico branco"], ["lente", "lente", "Lente e refletor", "alumínio facetado do refletor"], ["led", "led", "LED", "acrílico creme do led"], ["presilha", "presilha", "Presilhas", "plástico laranja da presilha"], ["escuro", "vao", "Vãos do anel", "borracha preta", "plana"]];
function D(fa, ga, ha, ia, ja, ka, la) {
if (ia === 2) { m(fa.lente, ja || 0, ka || 0, ga, ha - 1, ha, 10); m(fa.led, ja || 0, ka || 0, ga * 0.3, ha - 0.2, ha + 0.15, 6); return; }
var ma = ia === 0 ? la || 64 : 20, na = f(), oa = fa.lente, pa, qa; na.abrir(oa);
function ra(sa, ta, ua, va) { var wa = []; for (pa = 0; pa < ma; pa++) { var xa = c * pa / ma; wa.push([(ja || 0) + sa * Math.cos(xa), (ka || 0) + sa * Math.sin(xa), ta, pa % 2 ? va : ua]); } return na.anel(oa, wa); }
qa = [ra(ga, ha - 3, 0, 0), ra(ga, ha - 0.4, 0, 0), ra(ga * 0.965, ha, 0, 0), ra(ga * 0.93, ha - 0.2, 0.02, -0.07), ra(ga * 0.74, ha - 0.7, 0.02, -0.17), ra(ga * 0.55, ha - 1.1, -0.04, -0.12), ra(ga * 0.52, ha - 1, 0.02, 0.02)].concat(ia === 0 ? [ra(ga * 0.45, ha - 0.95, -0.09, -0.09), ra(ga * 0.41, ha - 0.9, 0.02, 0.02)] : [], [ra(ga * 0.34, ha - 0.9, -0.1, -0.1)]);
na.tampa(oa, qa[0], true); for (pa = 1; pa < qa.length; pa++) na.liga(oa, qa[pa - 1], qa[pa]); na.tampa(oa, qa[qa.length - 1], false); na.fechar(oa);
na.torno(fa.led, [[ha - 1.4, ga * 0.3], [ha - 0.35, ga * 0.3], [ha + 0.15, ga * 0.24], [ha + 0.3, ga * 0.12]], ia === 0 ? 24 : 10, { eixo: [0, 0, 1], c: [ja || 0, ka || 0, 0] });
}
function E(fa, ga, ha) { f().torno(fa, ga, ha, { volta: true, eixo: [0, 0, 1] }); }
function F(fa, ga) {
var ha = r(C), ia = fa.W * 1000, ja = fa.H * 1000, ka = fa.red === 1, la = fa.rec === 1, ma = ga === 0 ? 3 : ga === 1 ? 1 : 0, na = ga === 0 ? 48 : ga === 1 ? 20 : 10, oa = fa.nicho > 0 ? fa.nicho * 1000 : ia * 0.82;
u({ lado: [ia, 30, 600], altura: [ja, 8, 300], recorte: [oa, 15, ia] });
var pa = ka ? i(ia / 2, na) : h(ia, ia, 1.2, ma), qa = Math.min(3, ja * 0.2), ra = ja - qa, sa = Math.min(oa / 2 - 1, ia * 0.42);
if (!la) {
var ta = ia * 0.32, ua = ia * 0.3, va = Math.min(ia * 0.385, ia / 2 - 2.5), wa = i(va, na), xa = va - ta;
k(ha.corpo, (ga === 2 ? [[pa, 0, 0], [pa, 0, qa]] : [[pa, 0, 0], [pa, 0, qa - 1.1], [pa, 0.9, qa, 0.08]]).concat(ga === 2 ? [[wa, xa - 0.9, qa], [wa, xa - 0.7, qa - 1.5, -0.1]] : [[wa, 0, qa, -0.02], [wa, xa * 0.22, qa - 0.5, -0.07], [wa, xa * 0.6, qa - 1.1, -0.02], [wa, xa - 1, qa - 1.4, 0.03], [wa, xa - 0.7, qa - 2, -0.12]]), { tri: ga === 2 ? 2 : 3 });
m(ha.corpo, 0, 0, sa, -ra, 0.05, na);
if (ga < 2) { E(ha.anel, [[-1.2, ta], [qa - 1.1, ta], [qa - 0.4, ta - 0.6], [qa - 0.5, ua + 0.1], [-1.2, ua + 0.1]], na);
if (ga === 0) [[0, 1], [180, 1], [90, 0.45]].forEach(function (Ea) { var Fa = Ea[0] * d, Ga = Ea[1] * 0.17, Ha = ta + 0.1, Ia = ta + 0.75, Ja = qa - 1.02, Ka, La = ha.escuro, Ma = La.v.length; for (Ka = 0; Ka <= 4; Ka++) { var Na = Fa - Ga + 2 * Ga * Ka / 4; La.v.push([Ha * Math.cos(Na), Ha * Math.sin(Na), Ja, 0], [Ia * Math.cos(Na), Ia * Math.sin(Na), Ja, 0]); } for (Ka = 0; Ka < 4; Ka++) { f().tri(La, Ma + 2 * Ka, Ma + 2 * Ka + 1, Ma + 2 * Ka + 3); f().tri(La, Ma + 2 * Ka, Ma + 2 * Ka + 3, Ma + 2 * Ka + 2); } }); }
D(ha, ua, qa - 0.8, ga);
if (ga < 2) [-1, 1].forEach(function (Ea) { l(ha.corpo, Ea * (ia / 2 - 3 + ia * 0.045), 0, ia * 0.09 + 6, ia * 0.2, -4.2, -2.4, 0, 0); });
return [t(ha), C];
}
var ya = ia * 0.123, za = -Math.min(18, ra * 0.55), Aa = Math.min(ia * 0.362, ia / 2 - ya - 3.6), Ba = Math.min(ia * 0.295, Aa - 2.4), Ca = ia * 0.21, Da = i(Aa, na);
k(ha.corpo, (ga === 2 ? [[pa, ya - 1.5, za - 3], [pa, ya - 1.5, 0], [pa, 0, 0], [pa, 0, qa]] : [[pa, ya - 1.5, za - 3], [pa, ya - 1.5, 0], [pa, 0, 0], [pa, 0, qa - 0.8], [pa, 0.8, qa, 0.06]]).concat([[pa, ya, qa], [pa, ya + 0.4, qa - 0.6, -0.05], [pa, ya + 2.6, za, -0.08], [Da, 0, za], [Da, 0.3, ga === 2 ? za - 2.6 : za - 3, -0.3]]), { tri: ga === 2 ? 7 : 8, furo: ga < 2 });
if (ga === 2) { m(ha.lente, 0, 0, Ca, za - 2, za - 1, na); return [t(ha), C]; }
E(ha.anel, [[za - 2.5, Aa - 0.9], [za + 0.4, Aa - 0.9], [za + 0.4, Ba + 0.5], [za - 2.5, Ba + 0.5]], na); E(ha.anel, [[za - 8.5, Ba], [za + 0.7, Ba], [za + 0.7, Ba - 1.4], [za - 7, Ca + 1.2], [za - 8.5, Ca], [za - 9.5, Ca]], na);
E(ha.corpo, [[-ra, Ca + 3], [za - 2, Aa], [za - 2, Aa - 1.6], [-ra + 1.6, Ca + 1.4]], na);
D(ha, Ca - 0.4, za - 8.6, ga);
[-1, 1].forEach(function (Ea) { l(ha.presilha, Ea * (ia / 2 + ia * 0.01), 0, ia * 0.05, ia * 0.115, -7.4, -0.6, 1.2, ga === 0 ? 2 : 0); });
if (ga === 0) [35, 215].forEach(function (Ea) { var Fa = Ea * d, Ga = (Aa + Ba) / 2 - 0.2; n(ha.escuro, o(0, 0, 5, 1.1, 2), function (Ha, Ia) { return [Ga * Math.cos(Fa) - Ha * Math.sin(Fa) + Ia * Math.cos(Fa), Ga * Math.sin(Fa) + Ha * Math.cos(Fa) + Ia * Math.sin(Fa), za + 0.46]; }); });
return [t(ha), C];
}
function G(fa) { var ga = fa === 1 ? "aço pintado branco" : "alumínio pintado preto"; return [["corpo", "corpo", "Base", ga], ["barra", "barra", "Grade", ga], ["vidro", "vidro", "Vidro", "vidro fosco da arandela", "vidro"], ["friso", "friso", "Frisos do vidro", "vidro fosco da arandela", "plana"], ["lampada", "lampada", "Lâmpada", "difusor leitoso"], ["fundo", "refletor", "Refletor", fa === 1 ? "aço pintado branco" : "plástico cinza da marca", "plana"], ["metal", "metal", "Parafusos", "metal cromado"], ["escuro", "fenda", "Fendas e furos", "borracha preta", "plana"]]; }
function H(fa, ga) {
var ha = fa.mod === 1 ? 1 : 0, ia = G(ha), ja = r(ia), ka = fa.W > fa.H, la = Math.min(fa.W, fa.H) * 1000, ma = Math.max(fa.W, fa.H) * 1000, na = fa.D * 1000, oa = ga === 0 ? 14 : ga === 1 ? 5 : 2, pa = j(la, ma, oa), qa = la / 140;
u({ largura: [la, 40, 400], altura: [ma, 60, 600], profundidade: [na, 25, 300] });
var ra = na * 0.33, sa = la * (ha ? 0.18 : 0.15), ta = na * (ha ? 0.93 : 0.9);
if (ha) k(ja.corpo, ga === 2 ? [[pa, 0, 0], [pa, la * 0.04, ra], [pa, sa + 1, ra], [pa, sa + 1, ra - 3]] : [[pa, 0, 0], [pa, 0, 1.6], [pa, 1.6 * qa, 6 * qa, -0.05], [pa, 2.4 * qa, ra * 0.55], [pa, 3.6 * qa, ra * 0.82], [pa, 7 * qa, ra * 0.97, 0.06], [pa, 11 * qa, ra], [pa, la * 0.118, ra], [pa, la * 0.125, ra + 1.8 * qa, 0.06], [pa, sa - 1.2, ra + 1.8 * qa], [pa, sa - 0.6, ra - 9, -0.2]]);
else k(ja.corpo, ga === 2 ? [[pa, 0, 0], [pa, 0, ra * 0.5], [pa, sa, ra], [pa, sa + 1, ra - 3]] : [[pa, 0, 0], [pa, 0, ra * 0.42], [pa, 1.4 * qa, ra * 0.52, 0.12], [pa, sa * 0.62, ra * 0.82], [pa, sa * 0.72, ra * 0.95, 0.08], [pa, sa - 1, ra], [pa, sa - 0.4, ra - 9, -0.2]]);
var ua = ha ? -0.42 : 0;
if (ga < 2) k(ja.fundo, [[pa, sa - 0.2, ra - 9, ua], [pa, sa - 0.2, ra - 6, ua]]);
var va = ha ? 0.05 : 0.13, wa = ha ? -0.2 : -0.36, xa = ga === 2 ? [[0, ra - 1.5], [0.6, ta * 0.8], [la * 0.09, ta]] : [[0, ra - 3], [0.8, ra + (ta - ra) * 0.45], [2.4 * qa, ra + (ta - ra) * 0.7], [6.5 * qa, ra + (ta - ra) * 0.88], [12.5 * qa, ra + (ta - ra) * 0.975], [20 * qa, ta], [20.6 * qa, ta + 0.01]], ya = xa.length - 1;
(function () { var Ka = f(), La = ja.vidro, Ma; Ka.abrir(La); Ma = xa.map(function (Oa) { return Ka.anel(La, pa(sa + Oa[0]).map(function (Pa, Qa) { return [Pa[0], Pa[1], Oa[1], wa + (ga === 0 && Qa % 2 && xa.indexOf(Oa) > 0 && xa.indexOf(Oa) < ya ? -va : 0)]; })); }); if (ga === 2) Ka.tampa(La, Ma[0], true); for (var Na = 1; Na < Ma.length; Na++) Ka.liga(La, Ma[Na - 1], Ma[Na]); Ka.tampa(La, Ma[Ma.length - 1], false); La.v[La.v.length - 1][3] = wa; Ka.fechar(La); })();
if (ga === 0 && !ha) for (var za = 0; za < 22; za++) {
var Aa = -ma / 2 + sa + 22 * qa + za * (ma - 2 * sa - 44 * qa) / 21, Ba = la / 2 - sa - 21 * qa, Ca = Math.max(0, Math.abs(Aa) - (ma / 2 - la / 2)), Da = Math.sqrt(Math.max(1, Ba * Ba - Ca * Ca)); n(ja.friso, [[-Da, Aa - 0.75 * qa], [Da, Aa - 0.75 * qa], [Da, Aa + 0.75 * qa], [-Da, Aa + 0.75 * qa]], p(ta + 0.12)); }
if (ga < 2) f().torno(ja.lampada, I(la * 0.19, ma * 0.4, ga), ga === 0 ? 20 : 8, { eixo: [0, 1, 0], c: [0, -ma * 0.17, ra + la * 0.19 + 3], u: [1, 0, 0] });
var Ea = 2.3 * qa, Fa = ga === 0 ? 8 : 4;
if (ga < 2 && ha) [[0.13, 0.255, 0.8], [0.243, 0.32, 0.95], [0.325, 0.345, 1]].forEach(function (Ka) { [-1, 1].forEach(function (La) {
var Ma = La * ma * (0.5 - Ka[0] - 0.045), Na = la * Ka[1], Oa = na * Ka[2] - Ea, Pa = Math.min(16 * qa, Na * 0.4), Qa = La * (Math.abs(Ma) + (Ka[2] < 0.9 ? 6 * qa : 0)), Ra = ra - 0.5, Sa = [[-Na, Qa, Ra], [-Na, Ma, Oa - Pa]], Ta, Ua = ga === 0 ? 4 : 1;
for (Ta = 1; Ta <= Ua; Ta++) { var Va = b / 2 * Ta / Ua; Sa.push([-Na + Pa * (1 - Math.cos(Va)), Ma, Oa - Pa + Pa * Math.sin(Va)]); } Sa = Sa.concat(Sa.slice().reverse().map(function (Wa) { return [-Wa[0], Wa[1], Wa[2]]; })); q(ja.barra, Sa, Ea, Fa, [0, 1, 0]);
}); });
if (ga < 2 && !ha) {
var Ga = la * 0.27, Ha = na - Ea, Ia = pa(Ga).filter(function (Ka, La) { return ga === 0 ? La % 2 === 0 : La % 2 === 0; }).map(function (Ka) { return [Ka[0], Ka[1], Ha]; }), Ja = ma / 2 - la / 2; q(ja.barra, Ia, Ea, Fa, [0, 0, 1], true);
[[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (Ka) { var La = la / 2 - Ga, Ma = la / 2 - sa + 1.2, Na = Ka[1] * Ja; q(ja.barra, [[Ka[0] * La, Na, Ha], [Ka[0] * (La + (Ma - La) * 0.55), Na, Ha - (Ha - ra) * 0.13], [Ka[0] * (Ma - 0.4), Na, Ha - (Ha - ra) * 0.42], [Ka[0] * (Ma + 0.8), Na, ra - 0.5]], Ea, Fa, [0, 1, 0]); });
[-1, 1].forEach(function (Ka) { q(ja.barra, [[0, Ka * (ma / 2 - Ga), Ha], [0, Ka * (ma / 2 - sa - 4 * qa), Ha - (Ha - ra) * 0.16], [0, Ka * (ma / 2 - sa + 1), Ha - (Ha - ra) * 0.5], [0, Ka * (ma / 2 - sa + 1.6), ra - 0.5]], Ea, Fa, [1, 0, 0]); });
}
if (ga === 0) (ha ? [[0.32, 0.225], [-0.32, 0.225], [0.32, -0.225], [-0.32, -0.225]] : [[0.46, 0], [-0.46, 0]]).forEach(function (Ka) {
var La = Ka[0] * la, Ma = Ka[1] * ma, Na = ha ? ra + 1.8 * qa : ra * 0.62; f().torno(ja.metal, [[Na - 2, 3.4 * qa], [Na + 1.2, 3.4 * qa], [Na + 2.4, 2 * qa]], 14, { eixo: [0, 0, 1], c: [La, Ma, 0] }); w(ja.escuro, La, Ma, 2 * qa, Na + 2.45); });
if (ka) s(ja, function (Ka) { return [-Ka[1], Ka[0], Ka[2]]; });
return [ja, ia];
}
function I(fa, ga, ha) {
var ia = [[0, fa * 0.45], [ga * 0.12, fa * 0.47], [ga * 0.3, fa * 0.68], [ga * 0.46, fa * 0.93]], ja = ha === 0 ? 9 : 3, ka = ga - fa, la; for (la = 0; la <= ja; la++) { var ma = -0.12 + (b / 2 + 0.12) * la / ja; ia.push([ka + fa * Math.sin(ma), fa * Math.cos(ma)]); } ia[ia.length - 1][1] = 0; return ia;
}
var J = [["corpo", "corpo", "Base e soquete", "Plástico branco"], ["casca", "casca", "Corpo da lâmpada", "Plástico branco"], ["globo", "globo", "Globo da lâmpada", "difusor leitoso"], ["metal", "rosca", "Rosca", "latão borne"], ["furo", "furo", "Furos de fixação", "Plástico branco", "plana"]];
function K(fa, ga) {
var ha = r(J), ia = fa.D * 500, ja = fa.H * 1000, ka = ja / 45, la = ia / 67.5, ma = fa.db * 500, na = fa.hl * 1000 - 30, oa = ga === 0 ? 48 : ga === 1 ? 20 : 10, pa = f();
u({ base: [ia, 20, 200], altura: [ja, 20, 150], bulbo: [ma, 12, 90], "lâmpada": [na, 25, 260] });
var qa = Math.min(22, ia * 0.62), ra = ga === 2 ? [[0, ia], [6 * ka, ia * 0.9], [12 * ka, qa * 1.35], [ja, qa]]
: [[0, ia], [2.4 * ka, ia], [5 * ka, ia - 1.6 * la], [6.8 * ka, ia - 5 * la], [8 * ka, ia - 12 * la], [9.6 * ka, qa + (ia - qa) * 0.42], [12.5 * ka, qa + (ia - qa) * 0.2], [17 * ka, qa + (ia - qa) * 0.09], [24 * ka, qa + 1.4], [31 * ka, qa - 0.2], [35.5 * ka, qa - 0.4], [36 * ka, qa + 1.6], [41.5 * ka, qa + 1.6], [42 * ka, qa - 0.6], [ja - 0.8, qa - 0.8], [ja, qa - 1.6], [ja, 15], [ja - 6, 14.4]];
pa.torno(ha.corpo, ra, oa, { eixo: [0, 0, 1] });
var sa = I(ma, na, ga), ta = ga === 2 ? 2 : 4; if (ga === 2) sa = [[0, ma * 0.45], [na * 0.46, ma], [na * 0.75, ma * 0.95], [na, 0]];
function ua(va) { return [va[0] + ja, va[1]]; }
pa.torno(ha.casca, sa.slice(0, ta).map(ua), oa, { eixo: [0, 0, 1] }); pa.torno(ha.globo, [[sa[ta - 1][0] - 1.2, sa[ta - 1][1] - 1.2]].concat(sa.slice(ta - 1)).map(ua), oa, { eixo: [0, 0, 1] });
if (ga < 2) pa.torno(ha.metal, [[ja - 6, 13.6], [ja + 0.6, 13.6]], oa, { eixo: [0, 0, 1] });
if (ga === 0) [-1, 1].forEach(function (va) { var wa = va * 45 * la, xa = 8.7 * ka; n(ha.furo, o(wa, 0, 13 * la, 8 * la, 5), p(xa), -0.34); n(ha.furo, o(wa + va * 0.8 * la, 0, 9 * la, 5 * la, 4), p(xa + 0.04), -0.55); });
return [t(ha), J];
}
var L = [["corpo", "corpo", "Corpo de chapa", "aço pintado branco"], ["ponta", "ponta", "Tampas das pontas", "aço pintado branco"], ["tubo", "tubo", "Tubos de LED", "difusor leitoso"], ["soquete", "soquete", "Soquetes", "Plástico branco"], ["metal", "metal", "Ponteiras dos tubos", "metal cromado"], ["aleta", "aleta", "Aletas", "aço galvanizado estampado"], ["escuro", "rasgo", "Rasgos das tampas", "borracha preta", "plana"]];
function M(fa, ga) {
var ha = r(L), ia = fa.L * 1000, ja = fa.W * 1000, ka = fa.H * 1000, la = Math.round(fa.n || 1), ma = fa.al === 1, na;
u({ comprimento: [ia, 200, 3200], largura: [ja, 25, 500], altura: [ka, 18, 200], tubos: [la, 1, 4] });
var oa = g().barra, pa = 1.2, qa = 13, ra = Math.min(ka * 0.55, ka - 16), sa = Math.min(ka - qa - 1, Math.max(qa + 5, ka * 0.56)), ta = f().chapa.virado, ua = la > 1 ? Math.min(ja / la, 42) : 0, va = function (Ha, Ia) { return [Ha, Ia]; };
var wa = ja / 2, xa = ja / 2 - Math.min(12, ja * 0.14), ya = ga === 2 ? [[0, -xa], [pa + 0.5, -xa], [ra, -wa], [ka * 0.62, -wa], [ka * 0.62, wa], [ra, wa], [pa + 0.5, xa], [0, xa]] : [[0, -xa], [2, -xa - 0.6], [ra, -wa], [ra + 1.4, -wa], [ra + 1.4, -wa + 4], [ra, -wa + 4], [pa + 2, -xa + 2.4], [pa + 2, xa - 2.4], [ra, wa - 4], [ra + 1.4, wa - 4], [ra + 1.4, wa], [ra, wa], [2, xa + 0.6], [0, xa]];
oa(ha.corpo, ta(ya), -ia / 2 + 2, ia / 2 - 2, 0, va);
if (ga === 2) { [-1, 1].forEach(function (Ha) { l(ha.ponta, Ha * (ia / 2 - 10), 0, 20, ja, 0, ka, 0, 0); }); l(ha.tubo, 0, 0, ia - 60, la * 24, ka * 0.6, ka - 1, 0, 0); return [t(ha), L]; }
var za = ma ? 50 : 24, Aa = ga === 0 ? 1 : 0; [-1, 1].forEach(function (Ha) { var Ia = Ha > 0 ? ia / 2 - za : -ia / 2, Ja = Ia + za; oa(ha.ponta, ta([[0, -wa], [ka - 3, -wa], [ka, -wa + 3], [ka, wa - 3], [ka - 3, wa], [0, wa]]), Ia, Ja, Aa, va); });
var Ba = ga === 0 ? 16 : 8, Ca = ia / 2 - za;
for (na = 0; na < la; na++) { var Da = (na - (la - 1) / 2) * ua; f().torno(ha.tubo, [[-Ca + 10, qa], [Ca - 10, qa]], Ba, { eixo: [1, 0, 0], c: [0, Da, sa] }); [-1, 1].forEach(function (Ha) { f().torno(ha.metal, [[Ha * (Ca - 10.2), qa + 0.05], [Ha * (Ca - 1), qa + 0.05]], Ba, { eixo: [1, 0, 0], c: [0, Da, sa] }); l(ha.soquete, Ha * (Ca - 2.5), Da, 7, 2 * qa + 1, pa, sa + qa * 0.75, 0, 0); }); }
if (ga === 0 && ma) {
var Ea = Math.floor((2 * Ca - 40) / 32), Fa = wa - 7; for (na = 0; na <= Ea; na++) { var Ga = -Ea * 16 + na * 32; q(ha.aleta, [[Ga, -Fa, ra + 1], [Ga, -Fa * 0.8, ka - 7], [Ga, -Fa * 0.45, ka - 1.6], [Ga, 0, ka - 9], [Ga, Fa * 0.45, ka - 1.6], [Ga, Fa * 0.8, ka - 7], [Ga, Fa, ra + 1]], 0.9, 3, [1, 0, 0]); } l(ha.aleta, 0, 0, 2 * Ca - 8, 5, ka - 10.4, ka - 9.6, 0, 0);
}
if (ga === 0 && ma) [-1, 1].forEach(function (Ha) { for (na = -2; na <= 2; na++) n(ha.escuro, o(na * ja * 0.15, ka * 0.42, 2.6, ka * 0.5, 2).map(function (Ia) { return Ha > 0 ? Ia : [-Ia[0], Ia[1]]; }), function (Ia, Ja) { return [Ha * (ia / 2 + 0.05), Ia, Ja]; }); });
return [t(ha), L];
}
var N = [["corpo", "corpo", "Base de alumínio", "alumínio natural da peça"], ["difusor", "difusor", "Difusor", "difusor leitoso"], ["ponta", "ponta", "Tampas", "Plástico branco"]];
var O = [["corpo", "corpo", "Base", "Plástico branco"], N[1], ["ponta", "ponta", "Tampas e colares", "Plástico branco"]];
function P(fa, ga) {
var ha = fa.ip === 1, ia = ha ? O : N, ja = r(ia), ka = fa.L * 1000, la = fa.W * 1000, ma = fa.H * 1000, na = f().chapa.virado, oa = g().barra, pa = ga === 0 ? 14 : ga === 1 ? 7 : 3, qa;
u({ comprimento: [ka, 150, 3200], largura: [la, 20, 300], altura: [ma, 10, 200] });
function ra(ua, va) { var wa = [[va, la / 2 - ua], [va, -la / 2 + ua]]; for (qa = 0; qa <= pa; qa++) { var xa = -b / 2 + b * qa / pa; wa.push([Math.max(va + 0.4, ma * 0.3 + (ma * 0.7 - ua) * Math.cos(xa)), (la / 2 - ua) * Math.sin(xa)]); } return na(wa); }
var sa = Math.min(ka * 0.06, ha ? 62 : 48), ta = ma * (ha ? 0.28 : 0.14);
if (ga < 2) oa(ja.corpo, na([[0, -la / 2 + 2], [ta, -la / 2 + 1], [ta, la / 2 - 1], [0, la / 2 - 2]]), -ka / 2 + 3, ka / 2 - 3, 0);
oa(ja.difusor, ra(ga === 2 ? 0 : 0.8, ga === 2 ? 0 : ta), -ka / 2 + sa - 2, ka / 2 - sa + 2, 0);
[-1, 1].forEach(function (ua) { oa(ja.ponta, ra(0, 0), ua > 0 ? ka / 2 - sa : -ka / 2, ua > 0 ? ka / 2 : -ka / 2 + sa, ga === 0 ? 0.8 : 0); });
if (ha && ga === 0) [-1, 1].forEach(function (ua) { var va = ua * (ka / 2 - sa - 5); oa(ja.ponta, ra(0.35, 0.2), va - 5, va + 5, 0.4); [-1, 1].forEach(function (wa) { l(ja.ponta, va, wa * (la / 2 - 3), 9, 5, 0, ma * 0.24, 1, 1); }); });
return [t(ja), ia];
}
var Q = [["corpo", "corpo", "Corpo", "Plástico branco"], ["placa", "placa", "Refletor dos LEDs", "plástico branco azulado"], ["led", "led", "LEDs", "acrílico amarelo do led", "plana"], ["lente", "lente", "Lente", "lente cristal", "vidro"], ["costura", "grade", "Divisórias", "plástico branco azulado", "plana"], ["escuro", "gravacao", "Gravação e botão", "borracha preta", "plana"], ["verm", "carga", "Luz de carga", "manípulo vermelho", "plana"]];
function R(fa, ga) {
var ha = r(Q), ia = fa.W > fa.H, ja = Math.min(fa.W, fa.H) * 1000, ka = Math.max(fa.W, fa.H) * 1000, la = fa.D * 1000, ma = ga === 0 ? 3 : ga === 1 ? 1 : 0, na = Math.min(5, ja * 0.12), oa = h(ja, ka, na, ma), pa, qa;
u({ largura: [ja, 20, 300], altura: [ka, 60, 900], profundidade: [la, 10, 200] });
var ra = ja * 0.1, sa = la * 0.55, ta = h(ja - 2 * ra, ka - 2 * ra, na * 0.7, ma), ua = 10, va = 3, wa = (ja - 2 * ra - 1) / va, xa = (ka - 2 * ra - 1) / ua, ya = la * 0.72;
if (ga === 2) { k(ha.corpo, [[oa, 0, 0], [oa, 0, la * 0.9]]); k(ha.placa, [[oa, ra, la * 0.9 - 0.5], [oa, ra, la]]); if (ia) s(ha, function (Ha) { return [-Ha[1], Ha[0], Ha[2]]; }); return [ha, Q]; }
k(ha.corpo, [[oa, 0.8, 0], [oa, 0, 0.8], [oa, 0, sa], [oa, 1, sa + 0.2, -0.2], [oa, 1.1, sa - 1]]);
k(ha.placa, [[ta, 0, sa - 1], [ta, 0, ya - 1.2], [ta, 0.6, ya]]);
k(ha.lente, [[oa, 0.6, sa + 0.3], [oa, 0.5, la - 2.4], [oa, 1.2, la - 0.7, 0.2], [oa, 3, la], [oa, ra * 0.8, la], [oa, ra * 0.9, la - 0.8, -0.1]]);
if (ga === 0) for (pa = 0; pa <= ua; pa++) { var za = -ua / 2 * xa + pa * xa; n(ha.costura, [[-wa * va / 2, za - 0.5], [wa * va / 2, za - 0.5], [wa * va / 2, za + 0.5], [-wa * va / 2, za + 0.5]], p(ya + 0.06), -0.18); }
if (ga === 0) for (qa = 0; qa <= va; qa++) { var Aa = -va / 2 * wa + qa * wa; n(ha.costura, [[Aa - 0.4, -xa * ua / 2], [Aa + 0.4, -xa * ua / 2], [Aa + 0.4, xa * ua / 2], [Aa - 0.4, xa * ua / 2]], p(ya + 0.06), -0.16); }
var Ba = Math.min(wa, xa) * 0.17; for (pa = 0; pa < ua; pa++) for (qa = 0; qa < va; qa++) { var Ca = (qa - (va - 1) / 2) * wa, Da = (pa - (ua - 1) / 2) * xa; n(ha.led, [[Ca - Ba, Da - Ba], [Ca + Ba, Da - Ba], [Ca + Ba, Da + Ba], [Ca - Ba, Da + Ba]], p(ya + 0.12)); }
if (ga === 0) {
var Ea = function (Ha, Ia) { return [-ja / 2 - 0.05, Ia, Ha]; }, Fa = Math.min(sa - 4, la * 0.3), Ga = g(); n(ha.verm, o(Fa, -ka * 0.06, 2.6, 2.6, 4), Ea); n(ha.escuro, o(Fa, -ka * 0.38, 3, 3, 4), Ea);
n(ha.costura, o(Fa, -ka * 0.22, 5.4, ka * 0.17, 4), Ea, -0.14); for (pa = 0; pa < 6; pa++) n(ha.costura, o(Fa, -ka * 0.255 + pa * 2.6, 4, 0.7, 1), function (Ha, Ia) { return [-ja / 2 - 0.09, Ia, Ha]; }, -0.32);
if (fa.tele === 1) v(ha.escuro, 0, 0, 5, function (Ha, Ia) { return [-ja / 2 - 0.06, ka * 0.3 - Ha, Fa + Ia]; });
[["CARGA", -0.06], ["MIN", -0.13], ["DESL", -0.21], ["MAX", -0.29], ["TESTE", -0.38]].forEach(function (Ha) { Ga.texto(ha.escuro, Ha[0], 0, 0, 1.7, function (Ia, Ja) { return [-ja / 2 - 0.06, ka * Ha[1] - Ia, Fa + 4.6 + Ja]; }, { alinha: "centro" }); });
}
if (ia) s(ha, function (Ha) { return [-Ha[1], Ha[0], Ha[2]]; });
return [ha, Q];
}
function S(fa, ga, ha) { fa.luz = true; for (var ia = ga; ia < fa.v.length; ia++) { var ja = fa.v[ia], ka = Math.atan2(ja[1] - ha[1], ja[0] - ha[0]) / d, la = 0; [[180, 15, 0.6], [-88, 16, 0.62], [100, 14, 0.3], [20, 34, 0.26]].forEach(function (ma) { var na = Math.abs(((ka - ma[0] + 540) % 360) - 180); la -= ma[2] * Math.exp(-na * na / (2 * ma[1] * ma[1])); }); ja[3] = Math.max(-0.7, la); } }
var T = [["corpo", "corpo", "Corpo", "Plástico branco"], ["cromo", "refletor", "Refletores", "plástico metalizado do farol"], ["lente", "lente", "Lentes", "lente cristal", "vidro"], ["placa", "placa", "Placas de LED", "plástico branco azulado"], ["led", "led", "LEDs", "acrílico amarelo vivo do led", "plana"], ["costura", "relevo", "Relevos", "Plástico branco", "plana"], ["escuro", "gravacao", "Gravação e furos", "borracha preta", "plana"]];
function U(fa, ga) {
var ha = r(T), ia = fa.W * 1000, ja = fa.H * 1000, ka = fa.D * 1000, la = ga === 0 ? 6 : ga === 1 ? 2 : 0, ma, na = ga === 0 ? 32 : ga === 1 ? 14 : 8;
u({ largura: [ia, 120, 600], altura: [ja, 120, 600], profundidade: [ka, 25, 250] });
var oa = ja * 0.545, pa = -ja / 2 + oa / 2, qa = h(ia, oa, oa * 0.19, la), ra = ia * 0.19, sa = ja / 2 - ra, ta = ka * 0.5;
k(ha.corpo, ga === 2 ? [[qa, 0, 0], [qa, 0, ka]] : [[qa, 1.5, 0], [qa, 0, 2], [qa, 0, ka * 0.34], [qa, 0.9, ka * 0.36, -0.25], [qa, 0, ka * 0.38], [qa, 0, ka - 10], [qa, 3, ka - 3, 0.05], [qa, 9, ka]], { y: pa });
[-1, 1].forEach(function (Ga) {
var Ha = Ga * ia * 0.245, Ia = [Ha, sa, 0], Ja = { eixo: [0, 0, 1], c: Ia };
f().torno(ha.corpo, [[ta - 16, ra * 0.45], [ta - 9, ra * 0.85], [ta + 4, ra], [ta + 6, ra], [ta + 6, ra * 0.94], [ta + 3, ra * 0.94]], na, Ja);
var Ka = ha.cromo.v.length; f().torno(ha.cromo, ga === 2 ? [[ta + 3, ra * 0.93], [ta + 5.8, ra * 0.93]] : [[ta + 2, ra * 0.93], [ta + 5.8, ra * 0.93], [ta + 5, ra * 0.86], [ta + 3.4, ra * 0.62], [ta + 3, ra * 0.5]], na, Ja); if (ga === 0) S(ha.cromo, Ka, Ia);
m(ha.placa, Ha, sa, ra * 0.47, ta + 2.6, ta + 5.2, na);
if (ga < 2) { f().torno(ha.lente, [[ta + 6, ra * 0.95], [ta + 12, ra * 0.93], [ta + 14, ra * 0.86], [ta + 14, ra * 0.8], [ta + 12.6, ra * 0.8], [ta + 6.4, ra * 0.88]], na, { volta: true, eixo: [0, 0, 1], c: Ia });
[[16, 0.31], [8, 0.155]].forEach(function (La) { for (ma = 0; ma < La[0]; ma++) { var Ma = c * ma / La[0], Na = Ha + ra * La[1] * Math.cos(Ma), Oa = sa + ra * La[1] * Math.sin(Ma), Pa = ra * 0.034; n(ha.led, [[Na - Pa, Oa - Pa], [Na + Pa, Oa - Pa], [Na + Pa, Oa + Pa], [Na - Pa, Oa + Pa]], p(ta + 5.3)); } }); }
l(ha.corpo, Ha, (pa + oa / 2 + sa - ra * 0.94) / 2, 12, Math.max(4, sa - ra * 0.94 - pa - oa / 2 + 6), ta - 9, ta + 3, 1, ga === 0 ? 2 : 0);
if (ga === 0) f().torno(ha.cromo, [[6, 2.2], [8.4, 2.2], [9, 1.4]], 10, { eixo: [1, 0, 0], c: [Ha, (pa + oa / 2 + sa - ra * 0.94) / 2, ta - 3] });
});
if (ga < 2) l(ha.corpo, ia * 0.355, pa + oa / 2 + 5, 4, 13, ka * 0.45, ka * 0.45 + 4, 1, 1);
if (ga === 0) {
var ua = ka + 0.05, va = pa + oa * 0.36, wa = ia * 0.13, xa = g(); v(ha.escuro, -ia * 0.26, pa + oa * 0.32, 8.5, p(ua));
var ya = [[-0.275, 0.07], [-0.222, -0.31], [-0.2, -0.365], [-0.16, -0.385], [0.16, -0.385], [0.2, -0.365], [0.222, -0.31], [0.275, 0.07]].map(function (Ga) { return [Ga[0] * ia, pa + Ga[1] * oa]; });
for (ma = 1; ma < ya.length; ma++) { var za = ya[ma - 1], Aa = ya[ma], Ba = Aa[0] - za[0], Ca = Aa[1] - za[1], Da = Math.sqrt(Ba * Ba + Ca * Ca), Ea = Ca / Da * 0.8, Fa = -Ba / Da * 0.8; n(ha.costura, [[za[0] - Ea, za[1] - Fa], [za[0] + Ea, za[1] + Fa], [Aa[0] + Ea, Aa[1] + Fa], [Aa[0] - Ea, Aa[1] - Fa]], p(ka + 0.03), -0.15); }
n(ha.costura, o(wa + 23, va, 62, 13, 5), p(ua), -0.09); [wa, wa + 11].forEach(function (Ga) { n(ha.escuro, o(Ga, va, 5.4, 5.4, 5), p(ua + 0.06)); }); n(ha.costura, o(wa + 21, va, 6, 6, 5), p(ua + 0.06), -0.22); n(ha.costura, o(wa + 39, va, 21, 7, 4), p(ua + 0.06), -0.2); for (ma = 0; ma < 6; ma++) n(ha.costura, o(wa + 36 + ma * 1.6, va, 0.7, 5, 1), p(ua + 0.1), -0.42);
[["CARREGANDO", -1], ["LIGADO", 11], ["TESTE", 21.5], ["DESLIGAR", 39]].forEach(function (Ga) { xa.texto(ha.escuro, Ga[0], wa + Ga[1], va - 10.5, 1.8, p(ua), { alinha: "centro", lx: 0.8 }); });
}
return [ha, T];
}
function V(fa) { var ga = fa === 1 ? "aço pintado branco" : "alumínio pintado preto"; return [["corpo", "corpo", "Carcaça", ga], ["vidro", "face", "Vidro frontal pintado", fa === 1 ? "aço pintado branco" : "alumínio pintado preto"], ["funil", "refletor", "Refletor", "plástico branco azulado"], ["placa", "placa", "Placa de LED", "plástico branco azulado"], ["base", "base", "Base dos LEDs", "alumínio facetado do refletor", "plana"], ["led", "led", "LEDs", "acrílico amarelo do led", "plana"], ["suporte", "suporte", "Suporte em U", fa === 1 ? ga : "metal preto"], ["metal", "metal", "Parafusos", "metal cromado"], ["escuro", "marca", "Marca e rasgos", fa === 1 ? "plástico cinza da marca" : "borracha preta", "plana"]]; }
function W(fa, ga) {
var ha = fa.mod === 1 ? 1 : 0, ia = V(ha), ja = r(ia), ka = r(ia), la = fa.W * 1000, ma = fa.H * 1000, na = fa.D * 1000, oa = (fa.g || 0) * d, pa = ga === 0 ? 3 : ga === 1 ? 1 : 0, qa = h(la, ma, 3, pa), ra, sa, ta = la / 200;
u({ largura: [la, 60, 700], altura: [ma, 50, 700], profundidade: [na, 12, 200], "inclinação": [fa.g || 0, 0, 80] });
var ua = ha ? { x: 0, y: 0, w: 0.78, h: 0.745 } : { x: 0, y: 0.105, w: 0.81, h: 0.585 }, va = ha ? { w: 0.55, h: 0.42, nx: 8, ny: 6 } : { w: 0.7, h: 0.47, nx: 11, ny: 8 }, wa = ua.x * la, xa = ua.y * ma, ya = ua.w * la, za = ua.h * ma, Aa = h(ya, za, 2, pa), Ba = function (Ua, Va) { return Aa(Ua, Va).map(function (Wa) { return [Wa[0] + wa, Wa[1] + xa]; }); }, Ca = va.w * la, Da = va.h * ma, Ea = -na * 0.42, Fa;
if (ga === 2) { k(ja.corpo, [[qa, 0, -na], [qa, 0, -0.4]]); l(ja.funil, wa, xa, ya, za, -1, 0, 0, 0); }
else {
k(ja.corpo, [[qa, 7 * ta, -na], [qa, 1.5, -na * 0.6], [qa, 0, -na * 0.5], [qa, 0, -0.8], [qa, 0.8, 0, 0.12], [qa, 2.2, 0], [qa, 2.5, -0.9, -0.2], [Ba, -0.8, -0.95], [Ba, -0.8, Ea - 1.2]]);
f().abrir(ja.vidro); (function () { var Ua = ja.vidro, Va = f(), Wa = qa(2.5), Xa = Aa(0).map(function ($a) { return [$a[0] + wa, $a[1] + xa]; }), Ya = Va.anel(Ua, Wa.map(function ($a) { return [$a[0], $a[1], -0.85, 0]; })), Za = Va.anel(Ua, Xa.map(function ($a) { return [$a[0], $a[1], -0.85, 0]; })), _a = Wa.length; Va.chapa.triangular(Wa.concat(Xa), Wa.map(function ($a, ab) { return ab; }), [Xa.map(function ($a, ab) { return _a + ab; })]).forEach(function ($a) { var ab = $a.map(function (bb) { return bb < _a ? Ya.i + bb : Za.i + bb - _a; }); Va.tri(Ua, ab[0], ab[1], ab[2]); }); Ua.cascas = Ua.cascas || []; Ua.cascas.push([Ua.ini, Ua.f.length]); })();
Fa = h(Ca, Da, 4.6, pa);
(function () { var Ua = ja.funil, Va = f(); Va.abrir(Ua); var Wa = Va.anel(Ua, Aa(-0.4).map(function (Ya) { return [Ya[0] + wa, Ya[1] + xa, -0.95, 0]; })), Xa = Va.anel(Ua, Fa(0).map(function (Ya) { return [Ya[0] + wa, Ya[1] + xa, Ea, -0.05]; })); Va.liga(Ua, Wa, Xa); Ua.cascas = Ua.cascas || []; Ua.cascas.push([Ua.ini, Ua.f.length]); })();
k(ja.placa, [[Fa, -0.3, Ea - 1], [Fa, -0.3, Ea], [Fa, 1.4, Ea + 0.9, 0.05], [Fa, 3, Ea + 0.9], [Fa, 3.6, Ea + 0.3, -0.08]], { x: wa, y: xa });
var Ga = (Ca - 10) / va.nx, Ha = (Da - 10) / va.ny, Ia = Math.min(Ga * 0.26, 2.6), Ja = Ia * 0.78, Ka = Ea + 0.6;
for (ra = 0; ra < va.nx; ra++) for (sa = 0; sa < va.ny; sa++) { var La = wa + (ra - (va.nx - 1) / 2) * Ga, Ma = xa + (sa - (va.ny - 1) / 2) * Ha; if (ga === 0) n(ja.base, [[La - Ia * 1.25, Ma - Ja], [La + Ia * 1.25, Ma - Ja], [La + Ia * 1.25, Ma + Ja], [La - Ia * 1.25, Ma + Ja]], p(Ka), -0.12); n(ja.led, [[La - Ia * 0.9, Ma - Ja * 0.8], [La + Ia * 0.9, Ma - Ja * 0.8], [La + Ia * 0.9, Ma + Ja * 0.8], [La - Ia * 0.9, Ma + Ja * 0.8]], p(Ka + 0.06)); }
if (ga === 0) for (ra = 0; ra < 9; ra++) l(ja.corpo, (ra - 4) * (la - 44 * ta) / 8, 0, 2.6, ma - 40 * ta, -na - 4 * ta, -na + 0.6, 0, 0);
if (ga === 0 && ha) { v(ja.escuro, 0, -ma * 0.445, ma * 0.055, p(-0.78)); }
}
var Na = -ma * 0.13, Oa = -na * 0.5, Pa = ma * 0.63 + 14, Qa = Math.cos(oa), Ra = Math.sin(oa), Sa = la / 2 + 2.6, Ta = 24 * Math.max(0.8, Math.min(1.5, ta));
s(ja, function (Ua) { var Va = Ua[1] - Na, Wa = Ua[2] - Oa; return [Ua[0], Qa * Va - Ra * Wa, Pa + Ra * Va + Qa * Wa]; });
[-1, 1].forEach(function (Ua) { g().barra(ka.suporte, f().chapa.virado([[2.4, -Ta / 2], [Pa, -Ta / 2], [Pa + Ta * 0.35, -Ta * 0.35], [Pa + Ta / 2, 0], [Pa + Ta * 0.35, Ta * 0.35], [Pa, Ta / 2], [2.4, Ta / 2]]), Ua > 0 ? Sa : -Sa - 2.4, Ua > 0 ? Sa + 2.4 : -Sa, 0); if (ga < 2) { f().torno(ka.metal, [[Ua * (Sa - 3), 3], [Ua * (Sa + 3.4), 3], [Ua * (Sa + 3.4), 8.4], [Ua * (Sa + 4.8), 8.4], [Ua * (Sa + 4.8), 5.6], [Ua * (Sa + 9), 5.6]], ga === 0 ? 12 : 6, { eixo: [1, 0, 0], c: [0, 0, Pa] }); } });
l(ka.suporte, 0, 0, 2 * Sa + 4.8, Ta, 0, 2.4, 0, 0); if (ga === 0) [-1, 0, 1].forEach(function (Ua) { n(ka.escuro, o(Ua * Sa * 0.62, 0, Ua ? 16 * ta : 9 * ta, 6.5 * ta, 4), p(2.46)); });
Object.keys(ja).forEach(function (Ua) { var Va = ja[Ua], Wa = ka[Ua], Xa = Va.v.length, Ya = Va.f.length; Wa.v.forEach(function (Za) { Va.v.push([Za[0], Za[1], Za[2], Za[3] || 0]); }); Wa.f.forEach(function (Za) { Va.f.push([Za[0] + Xa, Za[1] + Xa, Za[2] + Xa]); }); if (Wa.cascas) Va.cascas = (Va.cascas || []).concat(Wa.cascas.map(function (Za) { return [Za[0] + Ya, Za[1] + Ya]; })); });
return [ja, ia];
}
function X(fa) { var ga = fa === 0 || fa === 3 ? "alumínio pintado preto" : "Plástico branco"; return [["corpo", "corpo", "Moldura e corpo", ga], ["aleta", "aleta", "Aletas", ga], ["difusor", "difusor", "Difusor", fa === 0 || fa === 2 ? "acrílico leitoso cinza" : "difusor leitoso"], ["friso", "friso", "Sombra dos degraus", ga, "plana"], ["metal", "metal", "Parafusos", "metal cromado"], ["escuro", "fenda", "Fendas", "borracha preta", "plana"]]; }
function Y(fa, ga) {
var ha = Math.round(fa.mod || 0), ia = X(ha), ja = r(ia), ka = fa.W * 1000, la = fa.H * 1000, ma = fa.D * 1000, na = ga === 0 ? 3 : ga === 1 ? 1 : 0, oa, pa = fa.piso === 1 || ha === 3;
u({ largura: [ka, 25, 600], altura: [la, 25, 600], profundidade: [ma, 15, 400] });
if (ha === 3) {
var qa = ga === 0 ? 40 : ga === 1 ? 18 : 10, ra = ka / 2, sa = Math.min(8, ma * 0.09), ta = 2, ua = fa.nicho > 0 ? fa.nicho * 500 : ra * 0.86, va = f().torno, wa = { eixo: [0, 0, 1] };
va(ja.corpo, ga === 2 ? [[sa, ra], [sa + ta, ra]] : [[sa, ra - 0.5], [sa + 0.4, ra], [sa + ta - 0.7, ra], [sa + ta, ra - 0.8]], qa, wa); va(ja.difusor, [[0, ra - 1.2], [sa, ra - 1.2]], qa, wa);
var xa = ma - sa - ta, ya = ga === 0 ? xa * 0.15 : 0; va(ja.corpo, [[-xa + ya, ua], [0.2, ua]], qa, wa);
if (ya) {
var za = [], Aa = 205 * d + 23 * d, Ba = c - 46 * d, Ca = 34, Da = f().Bruta(); for (oa = 0; oa <= Ca; oa++) za.push([ua * Math.cos(Aa + Ba * oa / Ca), ua * Math.sin(Aa + Ba * oa / Ca)]); for (oa = Ca; oa >= 0; oa--) za.push([(ua - 2.2) * Math.cos(Aa + Ba * oa / Ca), (ua - 2.2) * Math.sin(Aa + Ba * oa / Ca)]);
g().barra(Da, f().chapa.virado(za), -xa, -xa + ya + 0.1, 0); var Ea = ja.corpo.v.length, Fa = ja.corpo.f.length; Da.v.forEach(function ($a) { ja.corpo.v.push([$a[1], $a[2], $a[0], 0]); }); Da.f.forEach(function ($a) { ja.corpo.f.push([$a[0] + Ea, $a[1] + Ea, $a[2] + Ea]); }); if (Da.cascas) ja.corpo.cascas = (ja.corpo.cascas || []).concat(Da.cascas.map(function ($a) { return [$a[0] + Fa, $a[1] + Fa]; }));
}
} else if (ha === 0) {
var Ga = Math.min(9, ma * 0.14), Ha = Math.min(la * 0.15, 16), Ia = ka * 0.09, Ja = h(ka, la, 2, na), Ka = ka - 2 * Ia, La = la - 2 * Ha, Ma = h(Ka, La, 1.2, na), Na = 5, Oa = La / (Na + 1);
if (ga === 2) { k(ja.corpo, [[Ja, 1, 0], [Ja, 0, ma - 1]]); l(ja.difusor, 0, 0, Ka, La, ma - 2, ma - 0.4, 0, 0); for (oa = 1; oa <= Na; oa += 2) l(ja.aleta, 0, -La / 2 + oa * Oa, Ka, Oa * 0.5, ma - 1, ma, 0, 0); }
else {
k(ja.corpo, [[Ja, 4, 0], [Ja, 4, ma - Ga], [Ja, 0, ma - Ga], [Ja, 0, ma - Ga + 1.6], [Ja, Math.min(Ha, Ia) * 0.55, ma - 0.8, 0.05], [Ja, Math.min(Ha, Ia) * 0.62, ma], [Ma, 0, ma], [Ma, 0, ma - Ga * 0.9, -0.25]], { tri: 6 }); k(ja.difusor, [[Ma, 0.2, ma - Ga - 1], [Ma, 0.2, ma - Ga * 0.85]]);
for (oa = 1; oa <= Na; oa++) g().barra(ja.aleta, f().chapa.virado([[ma - Ga * 0.8, -La / 2 + oa * Oa - Oa * 0.05], [ma - 1.2, -La / 2 + oa * Oa - Oa * 0.3], [ma - 0.2, -La / 2 + oa * Oa - Oa * 0.24], [ma - 0.2, -La / 2 + oa * Oa + Oa * 0.12], [ma - Ga * 0.8, -La / 2 + oa * Oa + Oa * 0.2]]), -Ka / 2 - 0.4, Ka / 2 + 0.4, 0);
if (ga === 0) [-1, 1].forEach(function ($a) { var ab = $a * (ka / 2 - Ia * 0.52), bb = ma - 1; f().torno(ja.metal, [[bb - 1, 2.8], [bb + 0.6, 2.8], [bb + 1, 1.8]], 12, { eixo: [0, 0, 1], c: [ab, 0, 0] }); w(ja.escuro, ab, 0, 1.6, bb + 1.05); });
}
} else {
var Pa = ga === 0 ? 10 : ga === 1 ? 4 : 1, Qa = 9.5, Ra = function ($a) { var ab = [], bb = ka / 2 - $a, cb = la / 2 - $a, db; for (db = 0; db <= Pa; db++) { var eb = -1 + 2 * db / Pa; ab.push([bb * (1 - 0.055 * eb * eb), cb * eb]); } for (db = 0; db <= Pa; db++) { var fb = 1 - 2 * db / Pa; ab.push([-bb * (1 - 0.055 * fb * fb), cb * fb]); } return ab; }, Sa = ka * (ha === 1 ? 0.49 : 0.4), Ta = la * (ha === 1 ? 0.36 : 0.465), Ua = ha === 1 ? -la * 0.085 : 0, Va = h(Sa, Ta, 1.8, ga === 2 ? 0 : na);
if (ga === 2) { k(ja.corpo, [[Ra, 0, 0], [Ra, 0, 3], [Ra, 4, Qa]]); l(ja.difusor, 0, Ua, Sa, Ta, Qa - 1, Qa + 0.2, 0, 0); }
else {
k(ja.corpo, [[Ra, 0.6, 0], [Ra, 0, 0.8], [Ra, 0.2, 3.2], [Ra, 2.6, 6.2, 0.04], [Ra, 8, 8.2], [Ra, 15, Qa], [function () { return Va(0).map(function ($a) { return [$a[0], $a[1] + Ua]; }); }, 0, Qa], [function () { return Va(ha === 1 ? 0.3 : 1.6).map(function ($a) { return [$a[0], $a[1] + Ua]; }); }, 0, ha === 1 ? Qa - 7 : Qa - 2.6, -0.12]], { tri: 6 });
if (ha === 2) k(ja.difusor, [[Va, 1.4, Qa - 2.7], [Va, 1.4, Qa - 2.2]], { y: Ua });
else {
var Wa = ga === 0 ? 14 : 5, Xa = Ta / Wa, Ya = [[Qa - 7.2, Ua - Ta / 2 + 0.2]];
for (oa = 0; oa < Wa; oa++) { var Za = Ua - Ta / 2 + oa * Xa, _a = Qa - 6.6 + 5.8 * (1 - (oa + 0.5) / Wa); Ya.push([_a, Za + (oa ? 0 : 0.2)], [_a - 0.1, Za + Xa - 0.02]);
if (ga === 0) (function ($a, ab, bb) { n(ja.friso, [[-Sa / 2 + 0.4, $a], [Sa / 2 - 0.4, $a], [Sa / 2 - 0.4, ab], [-Sa / 2 + 0.4, ab]], p(bb + 0.03), -0.13); })(Za + Xa * 0.68, Za + Xa - 0.05, _a); }
Ya.push([Qa - 7.2, Ua + Ta / 2 - 0.2]); g().barra(ja.aleta, f().chapa.virado(Ya), -Sa / 2 + 0.35, Sa / 2 - 0.35, 0);
}
l(ja.corpo, 0, 0, Math.min(ka * 0.72, 52), la * 0.62, -(ma - Qa), 0.4, 2, ga === 0 ? 2 : 0);
}
}
if (pa) s(ja, function ($a) { return [$a[0], $a[2] - (ha === 0 ? ma - 3 : 0), -$a[1]]; });
return [ja, ia];
}
var Z = [["corpo", "corpo", "Trilho", "aço pintado branco"], ["ponta", "ponta", "Tampas e alimentação", "Plástico branco"], ["metal", "metal", "Condutores", "cobre"], ["escuro", "vao", "Vão do trilho", "borracha preta", "plana"]];
function _(fa, ga) {
var ha = r(Z), ia = fa.L * 1000, ja = g().barra, ka = f().chapa.virado; u({ comprimento: [ia, 150, 6000] });
if (ga === 2) l(ha.corpo, 0, 0, ia, 30, 0, 25, 0, 0);
else { ja(ha.corpo, ka([[0, -15], [25, -15], [25, -6.5], [21.5, -6.5], [21.5, -11], [4, -11], [4, 11], [21.5, 11], [21.5, 6.5], [25, 6.5], [25, 15], [0, 15]]), -ia / 2 + 0.6, ia / 2 - 0.6, 0); [-1, 1].forEach(function (la) { l(ha.metal, 0, la * 9.9, ia - 8, 1.6, 11, 13, 0, 0); }); n(ha.escuro, [[-ia / 2 + 1, -10.8], [ia / 2 - 1, -10.8], [ia / 2 - 1, 10.8], [-ia / 2 + 1, 10.8]], p(4.08)); }
l(ha.ponta, ia / 2 - 3, 0, 6, 32, 0, 26, ga === 0 ? 1 : 0, ga === 0 ? 2 : 0); l(ha.ponta, -ia / 2 + 31, 0, 62, 32, 0, 26, ga === 0 ? 1 : 0, ga === 0 ? 2 : 0);
return [t(ha), Z];
}
function $(fa, ga) { return fa / 0.059 * (ga ? 0.045 : 0.065); }
var aa = [["corpo", "corpo", "Corpo e braço", "Plástico branco"], ["adaptador", "adaptador", "Adaptador", "Plástico branco"], ["lente", "lente", "Lente e refletor", "alumínio facetado do refletor"], ["led", "led", "LED", "acrílico creme do led"]];
function ba(fa, ga) {
var ha = r(aa), ia = fa.D * 500, ja = fa.L * 1000, ka = (fa.zt || 0) * 1000, la = (fa.g || 0) * d, ma = (fa.a || 0) * d, na = fa.leve > 0, oa = ga === 0 ? (na ? 20 : 36) : ga === 1 ? 16 : 8, pa = ia / 29.5, qa, ra = f();
u({ "diâmetro": [ia, 8, 200], comprimento: [ja, 20, 700], "inclinação": [fa.g || 0, 0, 90] });
var sa = [], ta = ga === 0 ? (na ? 5 : 7) : ga === 1 ? 3 : 2, ua = Math.min(ia, ja * 0.5); for (qa = 0; qa <= ta; qa++) { var va = b / 2 * qa / ta; sa.push([ua * (1 - Math.cos(va)) * 0.9, ia * Math.sin(va)]); }
sa = sa.concat(ga === 2 ? [[ja, ia]] : [[ja - 0.8, ia], [ja, ia - 0.8], [ja, ia * 0.86], [ja - 0.7, ia * 0.84], [ja - 6 * pa, ia * 0.82]]);
ra.torno(ha.corpo, sa, oa, { eixo: [0, 0, 1] }); D(ha, ia * 0.82, ga === 2 ? ja + 0.3 : ja - 5 * pa, ga, 0, 0, na ? 24 : 64);
var wa = fa.lat === 1, xa = wa ? 33 * pa : ka > 0 ? 20 * pa : 30 * pa, ya = ka + xa, za = ka + 1000 * $(fa.D, ka > 0), Aa = Math.cos(la), Ba = Math.sin(la), Ca = Math.cos(ma), Da = Math.sin(ma), Ea = 0, Fa = 0;
if (wa) { Ea = ia; Fa = -ja * 0.3; za = ya + 8 * pa; }
var Ga = function (La) { var Ma = La[1] + Ea, Na = La[2] + Fa, Oa = Ma * Aa + Na * Ba, Pa = -Ma * Ba + Na * Aa; if (wa) { Oa = -Ma * Aa + Na * Ba; Pa = Ma * Ba + Na * Aa; } return [La[0] * Ca + Oa * Da, -La[0] * Da + Oa * Ca, Pa + za]; };
["corpo", "lente", "led"].forEach(function (La) { ha[La].v = ha[La].v.map(function (Ma) { var Na = Ga(wa ? [-Ma[0], Ma[1], Ma[2]] : Ma); return [Na[0], Na[1], Na[2], Ma[3] || 0]; }); });
var Ha = (wa ? 33 : 43) * pa, Ia = ka > 0 ? ka - 0.2 : 0; l(ha.adaptador, 0, 0, Ha, Ha, Ia, ya, ga === 0 ? 3 : 0, ga === 0 ? 2 : 0);
var Ja = ga === 0 ? (na ? 12 : 24) : 8; if (wa) m(ha.adaptador, 0, 0, 7 * pa, ya - 0.3, za + 1.2 * pa, Ja);
else { var Ka = (ka > 0 ? 4 : 6) * pa; ra.torno(ha.adaptador, ga === 2 ? [[ya - 0.3, 10 * pa], [za, 9 * pa]] : [[ya - 0.3, 16.5 * pa], [ya + Ka * 0.45, 16 * pa], [ya + Ka, 13.5 * pa], [ya + Ka, 10.4 * pa], [za - 2 * pa, 9.6 * pa], [za + 3 * pa, 7.6 * pa], [za + 5.5 * pa, 3.6 * pa]], Ja, { eixo: [0, 0, 1] }); }
return [t(ha), aa];
}
function ca() { return 0.35; }
var da = { ele_plafon: B, ele_spot: F, ele_tartaruga: H, ele_bocal: K, ele_calha: M, ele_linear: P, ele_emergencia: R, ele_bloco_emerg: U, ele_refletor: W, ele_balizador: Y, ele_trilho: _, ele_spot_trilho: ba };
var ea = {
VERSAO: 1, GERADORES: da, MOLDURA: x, TOM_A_PARTE: true, pivoSpot: $,
util: { fRet: h, fCirc: i, fOval: j, pele: k, caixinha: l, disco: m, chapado: n, pil: o, emZ: p, cano: q, novas: r, cada: s, noTeto: t, mede: u, marca: v, cruz: w, lente: D, aneis: E },
ORCAMENTO: { ele_plafon: 2200, ele_spot: 3600, ele_tartaruga: 5200, ele_bocal: 3600, ele_calha: 5200, ele_linear: 900, ele_emergencia: 3400, ele_bloco_emerg: 4600, ele_refletor: 3000, ele_balizador: 2600, ele_trilho: 700, ele_spot_trilho: 3200 },
SOMBRA: { ele_plafon: ca, ele_spot: function (fa) { return fa.rec === 1 ? 0.22 : 0.4; }, ele_bocal: ca, ele_linear: ca, ele_calha: function () { return 0.5; }, ele_emergencia: ca, ele_bloco_emerg: function () { return 0.7; }, ele_trilho: function () { return 0.5; }, ele_spot_trilho: function () { return 0.5; }, ele_refletor: function () { return 0.14; }, ele_tartaruga: function (fa) { return fa.mod === 1 ? 0.75 : 0.35; }, ele_balizador: function (fa) { return fa.mod === 0 ? 0.6 : 0.4; } }
};
if (typeof module !== "undefined" && module.exports) module.exports = ea;
a.EleFotoLum = ea;
})(typeof window !== "undefined" ? window : globalThis);
