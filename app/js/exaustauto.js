/*RA:f0d215ca5d84037ca2be8d6d3d3db16d:e02b9eb13dabbe14283f3136dc1d3f3a*/
(function (a) {
"use strict";
function b(ba, ca) { if (a[ba]) return a[ba]; if (typeof require === "function") { try { return require(ca); } catch (da) {} } return null; }
function c() { return b("IncAuto", "./incauto.js"); }
function d() { return b("EsqAuto", "./esqauto.js"); }
function e() { return b("FamiliasExaust", "./familiasexaust.js"); }
function f() { return b("FamiliasRA", "./familiasra.js"); }
function g(ba) { return Array.isArray(ba) ? ba : []; }
function h(ba, ca) { var da = Number(ba); return ba != null && ba !== "" && typeof ba !== "boolean" && isFinite(da) ? da : ca; }
function i(ba) { return ba == null ? "" : String(ba); }
function j(ba) { return Math.round(ba * 10000) / 10000; }
function k(ba) { return (Math.round(ba * 100) / 100).toFixed(2).replace(".", ","); }
function l(ba) { return (Math.round(ba * 10) / 10).toFixed(1).replace(".", ","); }
var m = { chuveiro: 0.6, janelaVizinha: 0.6, divisa: 0.25, folgaViga: 0.02, dutoCurto: 3, curva: 1, telhado: 1.5, cd: 0.6, dpEntrada: 5, alturaParede: 2.4 };
var n = { 100: 109, 125: 131, 150: 161 };
var o = /\b(shaft|duto|dutos|poco|prisma|chamine)\b/, p = /^exab-/;
function q(ba) { var ca = b("EsqCodigo", "./esqcodigo.js"), da = ca && ca.resolver(ba.municipio), ea = da && da.peDireito; return ea ? { v: ea.transitoria, f: ea.art && ea.art !== "-" ? da.sigla + ", art. " + ea.art : "mínimo usual, conferir no código do município" } : { v: 2.4, f: "conferir no código do município" }; }
function r(ba, ca) { return [ba[0] - ca[0], ba[1] - ca[1]]; }
function s(ba, ca, da) { return [ba[0] + ca[0] * da, ba[1] + ca[1] * da]; }
function t(ba, ca) { return ba[0] * ca[0] + ba[1] * ca[1]; }
function u(ba, ca) { var da = r(ba, ca); return Math.sqrt(t(da, da)); }
function v(ba, ca, da) { var ea = r(da, ca), fa = t(ea, ea), ga = fa > 0 ? Math.max(0, Math.min(1, t(r(ba, ca), ea) / fa)) : 0; return u(ba, [ca[0] + ea[0] * ga, ca[1] + ea[1] * ga]); }
function w(ba, ca) { var da = Infinity; for (var ea = 0; ea < ca.length; ea++) da = Math.min(da, v(ba, ca[ea], ca[(ea + 1) % ca.length])); return da; }
function x(ba) { return "exab-" + i(ba.id).replace(/[^A-Za-z0-9_-]/g, "") + "-"; }
function y(ba) { return ba && ba.tipo && (ba.tipo.id === "banheiro" || ba.tipo.id === "lavabo"); }
function z(ba, ca) { return ba.parede === ca.paredeId && ba.t >= ca.t0 - 0.02 && ba.t <= ca.t1 + 0.02; }
function A(ba, ca) {
var da = ca.trechos.filter(d().externo), ea = [], fa = [], ga = [];
ba.vaos.forEach(function (ha) {
if (ha.pav !== ca.pav || !(ha.tipo === "janela" || ha.correr)) return; var ia = ca.trechos.filter(function (ja) { return z(ha, ja); })[0]; if (!ia) return;
if (da.indexOf(ia) < 0) { if (ha.tipo === "janela") ga.push(ha.id); return; }
if (ha.abre > 0 || ha.abreIncerto) ea.push(ha.id); else fa.push(ha.id);
});
return { boas: ea, fixas: fa, internas: ga, ext: da };
}
function B(ba) { return c() && d() && ba && ba.estado ? c().leitura(ba.estado, ba.avaliarFam, ba.dados || {}) : null; }
function C(ba, ca, da) { var ea = [h(da.x, 0), h(da.z, 0)], fa = [Math.sin(h(da.rotY, 0)), Math.cos(h(da.rotY, 0))]; return ba.pavDe(h(da.y, 0)) === ca.pav && (d().dentro(s(ea, fa, 0.05), ca.pts) || d().dentro(ea, ca.pts)); }
function D(ba, ca) {
var da = ca || B(ba); if (!da) return [];
var ea = g(ba.estado.familias);
return da.ambientes.filter(y).map(function (fa) {
var ga = A(da, fa), ha = x(fa), ia = ea.filter(function (ka) { return ka && i(ka.id).indexOf(ha) === 0; }).map(function (ka) { return String(ka.id); });
var ja = ea.filter(function (ka) { return ka && /^exa-(parede|teto|linha|luminaria)$/.test(i(ka.famId)) && (i(ka.id).indexOf(ha) === 0 || (!p.test(i(ka.id)) && C(da, fa, ka))); }).map(function (ka) { return String(ka.id); });
return { id: String(fa.id), nome: fa.nome, pav: fa.pav, temJanela: ga.boas.length > 0, janelas: ga.boas, janelaFixa: ga.fixas, janelaInterna: ga.internas, exaustor: ja, nossos: ia, falta: !ga.boas.length && !ja.length, sobra: ga.boas.length > 0 && ia.length > 0,
chave: fa.pts.map(function (ka) { return k(ka[0]) + "," + k(ka[1]); }).join(";") + "|" + ga.boas.concat(ga.fixas).join(",") + "|" + fa.trechos.length };
});
}
function E(ba) {
return g(ba.caixas).filter(function (ca) { return ca && /^(viga|pilar|perfil|sapata-topo)$/.test(i(ca.tipo)) && ca.status !== "demolido"; }).map(function (ca) {
var da = Math.cos(h(ca.rotY, 0)), ea = Math.sin(h(ca.rotY, 0)), fa = h(ca.comprimento, 0.2) / 2, ga = h(ca.espessura, 0.2) / 2, ha = h(ca.altura, 0);
return { id: String(ca.id), tipo: ca.tipo, nome: (ca.tipo === "viga" ? "a viga " : ca.tipo === "pilar" ? "o pilar " : "o perfil ") + i(ca.marca || ca.nome || ca.id), base: h(ca.cy, 0) - ha / 2, topo: h(ca.cy, 0) + ha / 2, pts: [[-fa, -ga], [fa, -ga], [fa, ga], [-fa, ga]].map(function (ia) { return [h(ca.cx, 0) + ia[0] * da + ia[1] * ea, h(ca.cz, 0) - ia[0] * ea + ia[1] * da]; }) };
});
}
function F(ba, ca, da, ea) { var fa = r(ca, ba), ga = r(ea, da), ha = fa[0] * ga[1] - fa[1] * ga[0]; if (Math.abs(ha) < 1e-12) return false; var ia = r(da, ba), ja = (ia[0] * ga[1] - ia[1] * ga[0]) / ha, ka = (ia[0] * fa[1] - ia[1] * fa[0]) / ha; return ja >= 0 && ja <= 1 && ka >= 0 && ka <= 1; }
function G(ba, ca, da, ea) {
if (d().dentro(ba, ea) || d().dentro(ca, ea)) return true;
for (var fa = 0; fa < ea.length; fa++) { var ga = ea[fa], ha = ea[(fa + 1) % ea.length]; if (F(ba, ca, ga, ha) || v(ga, ba, ca) < da || v(ba, ga, ha) < da || v(ca, ga, ha) < da) return true; }
return false;
}
function H(ba, ca, da, ea) { var fa = []; ea.forEach(function (ga) { if (ca + da <= ga.base + 1e-6 || ca - da >= ga.topo - 1e-6) return; for (var ha = 1; ha < ba.length; ha++) if (G(ba[ha - 1], ba[ha], da, ga.pts)) { fa.push(ga); return; } }); return fa; }
function I(ba, ca, da) {
var ea = b("EleTracado", "./eletracado.js"), fa = ea && ea.tetos ? ea.tetos(ba) : null, ga = fa && fa.em ? fa.em(da[0], da[1], ca.base) : null, ha = fa && fa.em ? fa.em(da[0], da[1], ca.base, function (ja) { return ja.tipo !== "forro"; }) : null;
var ia = h(ca.base, 0) + (h(ca.pe, 0) > 1.5 ? ca.pe : 2.8);
return { forro: ga && ga.tipo === "forro" ? ga.y : null, cima: ha ? ha.y : ia, tipo: ha ? ha.tipo : null };
}
function J(ba) { var ca = f() && f().obter(ba, true), da = b("Familia", "./familia.js"); return ca ? g(ca.tipos).map(function (ea) { var fa = da.avaliar(ca, ea.id, {}); return { famId: ba, tipoId: ea.id, nome: ea.nome, v: fa.valores }; }) : []; }
function K(ba, ca, da, ea) {
var fa = J(ba).filter(function (ga) { return ba === "exa-linha" || ba === "exa-luminaria" || !!ga.v.Temporizador === !!ea; }).map(function (ga) { ga.q = h(ga.v[da === 220 ? "Vazao_220" : "Vazao_127"], 0); return ga; });
if (ba === "exa-linha" && da === 220) return null;
return fa.filter(function (ga) { return ga.q >= ca - 1e-6; }).sort(function (ga, ha) { return ga.q - ha.q || h(ga.v.Potencia_W, 0) - h(ha.v.Potencia_W, 0); })[0] || null;
}
function L(ba, ca) {
var da = b("VentAr", "./ventar.js"), ea = da.exaustao({ itens: [{ nome: ba.nome, tipo: "banheiro", qtd: 1, area: ba.area, altura: h(ba.pe, 2.8), regime: ca === "sempre" ? "cont" : "inter" }] }), fa = g(ea && ea.linhas)[0];
return { q: fa ? h(fa.m3h, 0) : 0, fonte: (b("VentDados", "./ventdados.js").FONTES || {}).ashrae621ex || "ASHRAE 62.1-2022" };
}
function M(ba, ca, da) {
var ea = ba.estado, fa = x(da), ga = [], ha = [], ia = [], ja = [];
da.trechos.forEach(function (ka) { ca.vaos.forEach(function (la) { if (la.tipo === "porta" && z(la, ka) && !ga.some(function (ma) { return ma.v.id === la.id; })) ga.push({ v: la, tr: ka, w: ca.porParede[la.parede], p: d().ptParede(ca.porParede[la.parede], la.t, 0) }); }); });
g(ea.familias).forEach(function (ka) {
if (!ka || ka.host || i(ka.id).indexOf(fa) === 0 || !C(ca, da, ka)) return; var la = null; try { la = ba.avaliarFam(ka.famId, ka.tipoId, ka.inst); } catch (oa) { la = null; } var ma = la && la.caixa, na = [h(ka.x, 0), h(ka.z, 0)];
if (/chuveiro|ducha/i.test(i(ka.famId)) && !/higienica/i.test(i(ka.famId))) ha.push(s(na, [Math.sin(h(ka.rotY, 0)), Math.cos(h(ka.rotY, 0))], 0.3));
if (/^(ele-lum|ra-luminaria|ra-ilum)/.test(i(ka.famId))) ja.push({ id: ka.id, p: na, y: h(ka.y, 0) + (ma ? ma.y1 : 2.6) });
if (ma && isFinite(ma.x0)) ia.push({ id: ka.id, p: na, r: Math.max(ma.x1 - ma.x0, ma.z1 - ma.z0) / 2, y0: h(ka.y, 0) + ma.y0, y1: h(ka.y, 0) + ma.y1 });
});
g(ea.instalacoes && ea.instalacoes.pecas).forEach(function (ka) { if (ka && ka.peca === "caixa_octogonal" && i(ka.id).indexOf(fa) !== 0 && ca.pavDe(h(ka.y, 0) - 0.4) === da.pav && d().dentro([ka.x, ka.z], da.pts)) ja.unshift({ id: ka.id, p: [ka.x, ka.z], y: ka.y }); });
return { pre: fa, portas: ga, chuv: ha, pecas: ia, luz: ja, OB: E(ea) };
}
function N(ba, ca) { return ba.portas.length ? Math.min.apply(null, ba.portas.map(function (da) { return u(da.p, ca); })) : 1; }
function O(ba, ca) { return ba.chuv.length ? Math.min.apply(null, ba.chuv.map(function (da) { return u(da, ca); })) : 9; }
function P(ba, ca) { return !ba.divisa || ba.divisa.length < 3 || (d().dentro(ca, ba.divisa) && w(ca, ba.divisa) >= m.divisa); }
function Q(ba, ca, da, ea, fa, ga) {
if (Math.abs(da) > ca.comprimento / 2 - fa - 0.05 || ea + fa > h(ca.base, 0) + h(ca.altura, 2.8) + 0.02) return false;
if (ba.vaos.some(function (ha) { if (ha.parede !== ca.id) return false; var ia = Math.abs(ha.t - da) - ha.largura / 2; return (ia < fa + 0.05 && ea - fa < ha.topo + 0.03 && ea + fa > ha.peitoril - 0.03) || (ha.tipo === "janela" && ia < m.janelaVizinha && ea - fa < ha.topo + m.janelaVizinha && ea + fa > ha.peitoril); })) return false;
return P(ba, d().ptParede(ca, da, -ga * (ca.espessura / 2 + 0.02)));
}
function R(ba, ca, da, ea, fa) {
var ga = null, ha = ea.v.Face, ia = ea.v.Bocal_diametro / 2;
ca.trechos.filter(function (ja) { return d().externo(ja); }).forEach(function (ja) {
var ka = ba.porParede[ja.paredeId]; if (!ka) return;
for (var la = ja.t0 + ha / 2 + 0.1; la <= ja.t1 - ha / 2 - 0.1 + 1e-9; la += 0.05) {
var ma = d().ptParede(ka, la, ja.lado * ka.espessura / 2), na = I(fa, ca, s(ma, r(ma, d().ptParede(ka, la, 0)), 0.5)), oa = na.forro != null ? na.forro : na.cima, pa = Math.min(h(ca.base, 0) + m.alturaParede, oa - ha / 2 - 0.12);
if (pa - ca.base < 2 || !Q(ba, ka, la, pa, ha / 2, ja.lado)) continue;
var qa = d().ptParede(ka, la, -ja.lado * ka.espessura / 2); if (H([ma, qa], pa, ia + m.folgaViga, da.OB).length) continue;
if (O(da, ma) < m.chuveiro || da.pecas.some(function (sa) { return u(sa.p, ma) < sa.r + ha / 2 && sa.y1 > pa - ha / 2 - 0.05 && sa.y0 < pa + ha / 2 + 0.05; })) continue;
var ra = N(da, ma); if (!ga || ra > ga.nota + 0.01) ga = { nota: ra, w: ka, t: j(la), lado: ja.lado, p: ma, q: qa, y: j(pa) };
}
});
return ga;
}
function S(ba, ca, da) {
var ea = [Infinity, Infinity, -Infinity, -Infinity], fa = []; ba.pts.forEach(function (ja) { ea[0] = Math.min(ea[0], ja[0]); ea[1] = Math.min(ea[1], ja[1]); ea[2] = Math.max(ea[2], ja[0]); ea[3] = Math.max(ea[3], ja[1]); });
for (var ga = ea[0]; ga <= ea[2]; ga += 0.1) for (var ha = ea[1]; ha <= ea[3]; ha += 0.1) {
var ia = [j(ga), j(ha)]; if (!d().dentro(ia, ba.pts) || w(ia, ba.pts) < da / 2 + 0.15) continue;
if (O(ca, ia) < m.chuveiro || ca.luz.some(function (ja) { return u(ja.p, ia) < 0.35; })) continue; fa.push({ p: ia, nota: Math.min(N(ca, ia), 1.6) });
}
return fa.sort(function (ja, ka) { return ka.nota - ja.nota || ja.p[0] - ka.p[0] || ja.p[1] - ka.p[1]; });
}
function T(ba, ca, da, ea, fa, ga, ha, ia, ja) {
var ka = [], la = {};
function ma(pa, qa, ra, sa, ta, ua) {
var va = t(r(pa, ea), qa), wa = s(ea, qa, va), xa = Math.abs(va) > 0.03 && u(wa, pa) > 0.03 ? [ea, wa, pa] : [ea, pa], ya = 0; for (var za = 1; za < xa.length; za++) ya += u(xa[za - 1], xa[za]);
var Aa = { tipo: ta, nome: sa, pts: xa, comp: ya, curvas: xa.length - 1, y: fa }; Object.keys(ua).forEach(function (Ba) { Aa[Ba] = ua[Ba]; }); Aa.custo = ya + Aa.curvas * m.curva; ka.push(Aa);
}
if (ia === "auto" || ia === "fachada") ca.ambientes.forEach(function (pa) { if (pa.pav !== da.pav) return; pa.trechos.forEach(function (qa) {
if (!d().externo(qa)) return; var ra = ca.porParede[qa.paredeId], sa = qa.paredeId + ":" + qa.t0 + ":" + qa.lado; if (!ra || la[sa]) return; la[sa] = 1;
var ta = d().eixoN(ra.rotY), ua = d().eixoU(ra.rotY), va = t(r(ea, [ra.cx, ra.cz]), ua), wa = [va]; for (var xa = qa.t0 + 0.1; xa <= qa.t1 - 0.1; xa += 0.2) wa.push(xa);
wa.forEach(function (ya) { if (ya < qa.t0 + ha / 2 + 0.05 || ya > qa.t1 - ha / 2 - 0.05 || !Q(ca, ra, ya, fa, ha / 2 + 0.03, qa.lado)) return; ma(d().ptParede(ra, ya, -qa.lado * ra.espessura / 2), ua, ta, "pela fachada", "fachada", { w: ra, t: ya, lado: qa.lado, fora: [-ta[0] * qa.lado, -ta[1] * qa.lado] }); });
}); });
if (ia === "auto" || ia === "shaft") ca.ambientes.forEach(function (pa) {
if (pa.pav !== da.pav || pa.id === da.id || !o.test(pa.norm)) return; var qa = pa.pts; qa.forEach(function (ra, sa) {
var ta = qa[(sa + 1) % qa.length], ua = u(ra, ta); if (ua < ha + 0.04) return; var va = [(ta[0] - ra[0]) / ua, (ta[1] - ra[1]) / ua], wa = [-va[1], va[0]]; if (!d().dentro(s(s(ra, va, ua / 2), wa, 0.03), qa)) wa = [-wa[0], -wa[1]]; if (t(r(ra, ea), wa) < 0.02) return;
var xa = t(r(ea, ra), va); [Math.max(ha / 2 + 0.02, Math.min(ua - ha / 2 - 0.02, xa)), ua / 2].forEach(function (ya) { ma(s(ra, va, ya), va, wa, "pelo shaft \"" + pa.nome + "\"", "shaft", { fora: wa, shaft: pa.id }); });
});
});
if ((ia === "auto" || ia === "cobertura") && !ca.ambientes.some(function (pa) { return pa.pav > da.pav && d().dentro(ea, pa.pts); })) {
var na = null, oa = b("BimTelhado", "./bimtelhado.js"); g(ba.estado.telhados).forEach(function (pa) { var qa = pa && pa.ok !== false && oa && oa.alturaEm ? oa.alturaEm(pa, ea[0], ea[1]) : null; if (qa != null && qa > fa) na = Math.max(na == null ? -1e9 : na, qa + h(pa.tipoTelhado && pa.tipoTelhado.espessura, 0.1)); });
g(ba.estado.caixas).forEach(function (pa) { if (!pa || pa.tipo !== "laje" || h(pa.cy, 0) < fa) return; var qa = g(pa.contorno).length > 2 ? pa.contorno.map(function (va) { return Array.isArray(va) ? va : [h(va.x, 0), h(va.z, 0)]; }) : null; if (!qa) { var ra = Math.cos(h(pa.rotY, 0)), sa = Math.sin(h(pa.rotY, 0)), ta = h(pa.comprimento, 0) / 2, ua = h(pa.espessura, 0) / 2; qa = [[-ta, -ua], [ta, -ua], [ta, ua], [-ta, ua]].map(function (va) { return [h(pa.cx, 0) + va[0] * ra + va[1] * sa, h(pa.cz, 0) - va[0] * sa + va[1] * ra]; }); } if (d().dentro(ea, qa)) na = Math.max(na == null ? -1e9 : na, h(pa.cy, 0) + h(pa.altura, 0) / 2); });
if (na != null) ka.push({ tipo: "cobertura", nome: "pela cobertura", pts: [ea, ea], comp: na - fa, curvas: 0, y: fa, topo: j(na), custo: na - fa + m.telhado });
}
return ka.sort(function (pa, qa) { return pa.custo - qa.custo; });
}
function U(ba, ca, da, ea, fa) {
var ga = null, ha = fa.hl + 0.03, ia = g(ba.paredes).filter(function (ta) { return h(ta.cy, 0) + h(ta.altura, 0) / 2 > ea - fa.meia && h(ta.cy, 0) - h(ta.altura, 0) / 2 < ea + fa.meia; });
for (var ja = 1; ja < da.length; ja++) {
var ka = da[ja - 1], la = u(ka, da[ja]); if (la < 2 * ha + 0.05) continue; var ma = [(da[ja][0] - ka[0]) / la, (da[ja][1] - ka[1]) / la];
for (var na = ha + 0.05; na <= la - ha + 1e-9; na += 0.05) {
var oa = true, pa = true; for (var qa = -4; qa <= 4 && oa; qa++) for (var ra = -1; ra <= 1 && oa; ra++) { var sa = [ka[0] + ma[0] * (na + ha * qa / 4) - ma[1] * fa.meia * ra, ka[1] + ma[1] * (na + ha * qa / 4) + ma[0] * fa.meia * ra]; oa = !ia.some(function (ta) { var ua = d().eixoU(ta.rotY), va = d().eixoN(ta.rotY), wa = sa[0] - ta.cx, xa = sa[1] - ta.cz; return Math.abs(wa * ua[0] + xa * ua[1]) < ta.comprimento / 2 && Math.abs(wa * va[0] + xa * va[1]) < ta.espessura / 2; }); pa = pa && d().dentro(sa, ca.pts); }
if (oa && (!ga || (pa && !ga.dentro))) ga = { i: ja, c: [ka[0] + ma[0] * na, ka[1] + ma[1] * na], d: ma, dentro: pa }; if (ga && ga.dentro) return ga;
}
}
return ga;
}
function V(ba, ca, da, ea, fa, ga, ha, ia, ja, ka, la) {
var ma = ja / 2 + 0.005, na = null, oa = {}, pa = true, qa = S(da, ea, ga), ra = h(da.base, 0), sa = null, ta = q(ba);
if (!qa.length) return { motivo: "Não achei lugar no teto a " + k(m.chuveiro) + " m do chuveiro e longe das luminárias." };
qa.filter(function (wa, xa) { return xa % Math.max(1, Math.floor(qa.length / 60)) === 0; }).forEach(function (wa) {
var xa = I(fa, da, wa.p), ya = ha + ja + 0.02 + ia, za = xa.forro != null ? xa.forro : Math.floor((xa.cima - ya) * 100 + 1e-6) / 100, Aa = xa.forro == null, Ba = 0;
for (;;) {
if (za - ra < ta.v - 1e-6 || xa.cima - za < ya - 1e-6) { sa = { precisa: ya, cima: xa.cima, forro: xa.forro }; return; }
var Ca = j(za + ha + ja / 2 + 0.01), Da = T(ba, ca, da, wa.p, Ca, ma, ja, ka, ea), Ea = null; if (Da.length) pa = false;
for (var Fa = 0; Fa < Da.length; Fa++) {
var Ga = Da[Fa], Ha = Ga.tipo === "cobertura" ? ea.OB.filter(function (La) { return La.topo > Ca && G(wa.p, wa.p, ma, La.pts); }) : H(Ga.pts, Ca, ma, ea.OB);
if (Ha.length) { Ha.forEach(function (La) { oa[La.id] = La; if (La.tipo === "viga") Ea = Math.min(Ea == null ? 1e9 : Ea, La.base - m.folgaViga - ja - 0.015 - ha); }); continue; }
var Ia = la && Ga.tipo !== "cobertura" ? U(ca, da, Ga.pts, Ca, la) : null; if (la && Ga.tipo !== "cobertura" && !Ia) continue;
var Ja = Ga.custo - wa.nota * 0.8 + Ba * 0.4 + (Ia && !Ia.dentro ? 3 : 0); if (!na || Ja < na.nota - 1e-6) na = { nota: Ja, p: wa.p, yf: j(za), y: Ca, novoForro: Aa, saida: Ga, cima: xa.cima, lugar: Ia }; break;
}
if (!Aa || Ea == null || Ba) return; Ba = 1; var Ka = Math.floor(Ea * 100 + 1e-6) / 100; if (!(Ka < za)) return; za = Ka;
}
});
if (na) return { ok: na };
var ua = Object.keys(oa).map(function (wa) { return oa[wa]; });
if (ua.length) { var va = Math.min.apply(null, ua.filter(function (wa) { return wa.tipo === "viga"; }).map(function (wa) { return wa.base; }).concat([1e9])); return { conflitos: ua, motivo: "O duto bate " + ua.slice(0, 3).map(function (wa) { return wa.nome.replace(/^a /, "na ").replace(/^o /, "no "); }).join(", ") + (va < 1e8 ? ". Para passar por baixo, o forro teria de ficar a " + k(va - m.folgaViga - ja - 0.015 - ha - ra) + " m do piso" + (va - m.folgaViga - ja - 0.015 - ha - ra < ta.v ? ", e o mínimo é " + k(ta.v) + " m (" + ta.f + ")" : "") : "") + "." }; }
if (sa) return { motivo: "Entre o forro e a laje faltam " + Math.max(1, Math.ceil((sa.precisa - (sa.forro != null ? sa.cima - sa.forro : sa.cima - ra - ta.v)) * 100)) + " cm para o aparelho e o duto (precisa de " + k(sa.precisa) + " m)." + (sa.forro != null ? " Baixe o forro." : "") };
return { motivo: pa ? "Não achei fachada, cobertura nem shaft por onde o ar possa sair. Se há um shaft, dê o nome de \"Shaft\" a ele em Ambiente." : "Não achei um caminho livre para o duto." };
}
function W(ba, ca, da, ea, fa) {
var ga = fa / 3600 / (m.cd * Math.sqrt(m.dpEntrada * 2 / 1.2)) * 1e4, ha = { cm2: ga, itens: [], avisos: [] }, ia = ea.portas[0];
if (!ia) { ha.avisos.push("O cômodo não tem porta modelada: preveja " + Math.ceil(ga) + " cm² de passagem de ar."); return ha; }
var ja = h(ia.v.folha, 0) > 0.3 ? ia.v.folha : ia.v.largura, ka = Math.ceil(ga / (ja * 100) * 10) / 10, la = ia.v.id;
if (ba.entrada !== "vao" && !ia.v.correr) {
var ma = J("exa-grelha-porta").filter(function (pa) { return pa.v.Area_livre_cm2 >= ga - 0.5 && pa.v.Largura <= ja - 0.16; }).sort(function (pa, qa) { return pa.v.Area_livre_cm2 - qa.v.Area_livre_cm2; })[0];
if (ma) {
var na = d().ptParede(ia.w, ia.v.t, -ia.tr.lado * (ia.w.espessura / 2 - 0.018)), oa = d().eixoN(ia.w.rotY);
ha.itens.push({ id: ea.pre + "grelha", nome: "Grelha na porta, " + ma.nome, fonte: "área livre da ficha TROX; " + Math.ceil(ga) + " cm² calculados para " + l(m.dpEntrada) + " Pa (critério RA)", op: { op: "familia", id: ea.pre + "grelha", famId: ma.famId, tipoId: ma.tipoId, x: j(na[0]), y: j(da.base), z: j(na[1]), rotY: j(Math.atan2(oa[0] * ia.tr.lado, oa[1] * ia.tr.lado)), inst: { Altura_montagem: 0.2, Espessura_porta: 0.035 } } });
ha.texto = "Grelha de " + Math.round(ma.v.Largura * 1000) + " × " + Math.round(ma.v.Altura * 1000) + " mm na porta (" + ma.v.Area_livre_cm2 + " cm² livres)"; return ha;
}
}
ha.vao = ka; ha.texto = "Vão de " + l(ka) + " cm embaixo da porta " + la; ha.avisos.push("Corte " + l(ka) + " cm embaixo da porta " + la + " para o ar entrar (" + Math.ceil(ga) + " cm²)."); return ha;
}
function X(ba, ca) {
if (!ba) return false; if (ca.op === "familia") return ba.famId === ca.famId && ba.tipoId === ca.tipoId && ["x", "y", "z", "rotY"].every(function (da) { return Math.abs(h(ba[da], 0) - h(ca[da], 0)) < 0.0015; }) && Object.keys(ca.inst || {}).every(function (da) { return (ba.inst || {})[da] === ca.inst[da]; });
if (ca.op === "trecho") return h(ba.dn, 0) === h(ca.dn, 0) && ba.sistema === ca.sistema && ba.material === ca.material && ["p1", "p2"].every(function (da) { return ba[da] && ["x", "y", "z"].every(function (ea) { return Math.abs(h(ba[da][ea], 0) - ca[da][ea]) < 0.0015; }); });
if (ca.op === "peca") return ba.peca === ca.peca && ["x", "y", "z"].every(function (da) { return Math.abs(h(ba[da], 0) - ca[da]) < 0.0015; });
if (ca.op === "forro") return Math.abs(h(ba.deslocNivel, NaN) - ca.deslocNivel) < 0.0015;
return false;
}
function Y(ba) {
ba = ba || {}; var ca = B(ba), da = ca && ca.ambientes.filter(function (kb) { return String(kb.id) === String(ba.ambienteId); })[0], ea = ba.estado;
var fa = { ok: false, motivo: "", itens: [], medidas: [], avisos: [], conflitos: [], ops: [], lote: null };
if (!da) { fa.motivo = "Cômodo não encontrado."; return fa; }
fa.ambiente = { id: String(da.id), nome: da.nome, area: da.area, pts: da.pts };
var ga = x(da), ha = {}; Object.keys(ea).forEach(function (kb) { ha[kb] = ea[kb]; }); ha.forros = g(ea.forros).filter(function (kb) { return !kb || i(kb.id).indexOf(ga) !== 0; });
ha.familias = g(ea.familias).filter(function (kb) { return !kb || i(kb.id).indexOf(ga) !== 0; });
var ia = M(ba, ca, da), ja = A(ca, da), ka = ba.acionamento || "luz", la = Number(ba.tensao) === 220 ? 220 : 127, ma = L(da, ka), na = ba.tipo || "auto", oa = ba.destino || "auto", pa = [], qa = null, ra = null, sa = null, ta;
fa.exigida = ma.q; fa.semJanela = !ja.boas.length;
if (!(ma.q > 0)) { fa.motivo = "Não consegui calcular a vazão deste cômodo."; return fa; }
if (ja.boas.length) fa.avisos.push("Este cômodo tem janela que abre para fora (" + ja.boas.join(", ") + "): o exaustor é opcional.");
else if (ja.fixas.length) fa.avisos.push("A janela " + ja.fixas.join(", ") + " não abre: não conta como ventilação.");
else if (ja.internas.length) fa.avisos.push("A janela " + ja.internas.join(", ") + " dá para outro cômodo: não conta como ventilação para fora.");
var ua = ka === "sempre" ? "sempre ligado" : ka === "tempo" ? "com a luz, desliga depois" : "com a luz do banheiro";
function va(kb) { return { Altura_montagem: j(kb), Tensao_V: String(la), Acionamento: ua, Vazao_exigida: Math.round(ma.q * 10) / 10 }; }
function wa(kb, lb, mb, nb, ob, pb, qb, rb) { pa.push({ id: ga + kb, nome: lb, fonte: qb || i(mb.v && mb.v.Medida_fonte), op: { op: "familia", id: ga + kb, famId: mb.famId, tipoId: mb.tipoId, x: j(nb[0]), y: j(rb == null ? da.base : rb), z: j(nb[1]), rotY: j(ob || 0), inst: pb || {} } }); }
function xa(kb, lb) { return { x: j(kb[0]), y: j(lb), z: j(kb[1]) }; }
function ya(kb) { fa.motivo = "Nenhum modelo lido chega a " + l(ma.q) + " m³/h em " + la + " V" + (kb === "exa-linha" && la === 220 ? " (a ficha do exaustor em linha só traz a vazão em 127 V)" : "") + "."; return fa; }
function za(kb) { return kb === 125 ? "125" : kb === 150 ? "itc-150" : "per-100"; }
function Aa(kb, lb) { return J(kb).filter(function (mb) { return mb.tipoId === lb; })[0]; }
if ((na === "auto" || na === "parede") && (oa === "auto" || oa === "fachada")) {
ra = K("exa-parede", ma.q, la, ka === "tempo"); if (!ra) return ya("exa-parede");
qa = R(ca, da, ia, ra, ha);
if (qa) {
var Ba = d().eixoN(qa.w.rotY), Ca = Math.atan2(Ba[0] * qa.lado, Ba[1] * qa.lado), Da = Aa("exa-veneziana", za(ra.v.Duto_mm));
wa("aparelho", "Exaustor na parede, " + ra.nome, ra, qa.p, Ca, va(qa.y - da.base)); wa("veneziana", "Veneziana autofechante do lado de fora, " + Da.nome, Da, qa.q, Ca + Math.PI, { Altura_montagem: j(qa.y - da.base), Luva: j(Math.max(0.02, qa.w.espessura - ra.v.Bocal_comprimento)) });
fa.caminho = { tipo: "parede", nome: "direto pela parede externa", comp: qa.w.espessura, curvas: 0 }; fa.posicao = { p: qa.p, y: qa.y, parede: qa.w.id };
var Ea = d().eixoU(qa.w.rotY), Fa = s(qa.p, Ea, (ra.v.Face / 2 + 0.12)); if (!d().dentro(s(Fa, r(qa.p, qa.q), 0.5), da.pts)) Fa = s(qa.p, Ea, -(ra.v.Face / 2 + 0.12));
pa.push({ id: ga + "ponto", nome: "Ponto elétrico do exaustor", fonte: "caixa 4×2 ao lado do aparelho", op: { op: "peca", id: ga + "ponto", peca: "caixa_4x2", sistema: "eletrica", x: j(Fa[0]), y: j(qa.y), z: j(Fa[1]), rotY: j(Ca), alturaPiso: j(qa.y - da.base) } }); sa = { p: Fa, y: qa.y };
} else if (na === "parede") { fa.motivo = "Não há parede externa livre neste cômodo para o exaustor (fora do chuveiro, das janelas e das vigas)."; return fa; }
}
if (!qa) {
var Ga = na === "luminaria" ? ["exa-luminaria"] : na === "teto" ? ["exa-teto"] : na === "linha" ? ["exa-linha"] : ["exa-teto", "exa-linha"], Ha = null, Ia = null;
for (ta = 0; ta < Ga.length; ta++) {
var Ja = Ga[ta] === "exa-linha", Ka = K(Ga[ta], ma.q, la, ka === "tempo" && !Ja); if (!Ka) { if (Ga.length === 1) return ya(Ga[ta]); continue; }
var La = (n[Ka.v.Duto_mm] || 109) / 1000, Ma = Ja ? 0.047 : Ka.v.Bocal_comprimento, Na = V(ba, ca, da, ia, ha, Ja ? 0.137 : Ka.v.Face, Ma, Ja ? Math.max(0, Ka.v.Eixo_base - La / 2) : 0, La, oa, Ja ? { hl: Ka.v.Comprimento / 2, meia: 0.11 } : null);
if (Na.ok && (!Ha || !Ha.ok || Ga.length === 1 || Ja)) { Ha = Na; Ia = { T: Ka, D: La, bo: Ma, lin: Ja }; } else if (!Ha) Ha = Na;
if (Na.ok && !Ja && Na.ok.saida.comp <= m.dutoCurto) break;
}
if (!Ha || !Ha.ok) { fa.motivo = (Ha && Ha.motivo) || "Não achei um caminho livre para o duto."; fa.conflitos = g(Ha && Ha.conflitos).map(function (kb) { return { id: kb.id, tipo: kb.tipo, nome: kb.nome, base: kb.base }; }); return fa; }
qa = Ha.ok; ra = Ia.T; var Oa = qa.saida, Pa = n[ra.v.Duto_mm] || 109, Qa = ga + "duto-", Ra = qa.p, Sa = 0, Ta = qa.yf + Ia.bo;
if (qa.novoForro) pa.push({ id: ga + "forro", nome: "Forro de gesso a " + k(qa.yf - da.base) + " m, para esconder o duto", fonte: "critério RA: o banheiro não tem forro", op: { op: "forro", id: ga + "forro", ponto: { x: j(da.cx != null && d().dentro([da.cx, da.cz], da.pts) ? da.cx : qa.p[0]), z: j(da.cz != null && d().dentro([da.cx, da.cz], da.pts) ? da.cz : qa.p[1]) }, base: j(da.base), deslocNivel: j(qa.yf - da.base), tipoId: "gesso-12_5" } });
function tr(kb, lb, mb, nb) { if (u(kb, mb) + Math.abs(lb - nb) < 0.02) return; Sa++; pa.push({ id: Qa + Sa, nome: "Duto flexível de " + Math.round(ra.v.Duto_mm) + " mm", fonte: "composição SINAPI do duto flexível, DN " + Pa, op: { op: "trecho", id: Qa + Sa, sistema: "ar", material: "duto_flex", dn: Pa, p1: xa(kb, lb), p2: xa(mb, nb) } }); }
if (Ia.lin) { wa("boca", "Boca no forro, S&P BOC-100", Aa("exa-boca", "boc-100"), qa.p, 0, { Altura_montagem: j(qa.yf - da.base) }); if (ra.v.Duto_mm !== 100) fa.avisos.push("A boca lida é de 100 mm: use redução para o duto de " + ra.v.Duto_mm + " mm."); }
else wa("aparelho", (ra.famId === "exa-luminaria" ? "Exaustor com luminária no forro, " : "Exaustor no forro, ") + ra.nome, ra, qa.p, 0, va(qa.yf - da.base));
var Ua = Oa.tipo === "cobertura" ? null : Oa.pts, Va = null;
if (Ia.lin && Ua) { var Wa = qa.lugar.d, Xa = qa.lugar.c, Ya = ra.v.Comprimento / 2; if (!qa.lugar.dentro) fa.avisos.push("O exaustor em linha fica fora do banheiro: preveja um alçapão no forro para a manutenção."); Va = { i: qa.lugar.i, a: s(Xa, Wa, -Ya), b: s(Xa, Wa, Ya) }; wa("aparelho", "Exaustor em linha dentro do forro, " + ra.nome, ra, Xa, Math.atan2(-Wa[1], Wa[0]), va(qa.y - da.base)); }
if (Oa.tipo === "cobertura") { tr(qa.p, Ta, qa.p, Oa.topo); if (Ia.lin) { fa.motivo = "O exaustor em linha precisa de um trecho deitado de 0,75 m: escolha a fachada ou o aparelho no forro."; return fa; } wa("terminal", "Terminal com chapéu na cobertura", Aa("exa-chapeu", String(ra.v.Duto_mm)), qa.p, 0, {}, null, Oa.topo); fa.avisos.push("O duto fura a cobertura: vede a gola do terminal (telha ou manta)."); }
else {
tr(qa.p, Ta, qa.p, qa.y); for (ta = 1; ta < Ua.length; ta++) { if (Va && Va.i === ta) { tr(Ua[ta - 1], qa.y, Va.a, qa.y); tr(Va.b, qa.y, Ua[ta], qa.y); } else tr(Ua[ta - 1], qa.y, Ua[ta], qa.y); }
if (Oa.tipo === "fachada") { var Za = Aa("exa-veneziana", za(ra.v.Duto_mm)); wa("veneziana", "Veneziana autofechante na fachada, " + Za.nome, Za, Ua[Ua.length - 1], Math.atan2(Oa.fora[0], Oa.fora[1]), { Altura_montagem: j(qa.y - da.base), Luva: j(Oa.w.espessura) }); }
else { var _a = Aa("exa-veneziana", za(ra.v.Duto_mm)); wa("veneziana", "Veneziana autofechante dentro do shaft, " + _a.nome, _a, Ua[Ua.length - 1], Math.atan2(Oa.fora[0], Oa.fora[1]), { Altura_montagem: j(qa.y - da.base), Luva: 0 }); fa.avisos.push("Confira se o shaft é aberto em cima e se recebe exaustão de outros pavimentos (cada um precisa da veneziana autofechante)."); }
ca.ambientes.forEach(function (kb) { if (kb.pav !== da.pav || kb.id === da.id || kb.id === Oa.shaft) return; var lb = false; for (var mb = 1; mb < Ua.length && !lb; mb++) for (var nb = 0; nb <= 20 && !lb; nb++) lb = d().dentro(s(Ua[mb - 1], r(Ua[mb], Ua[mb - 1]), nb / 20), kb.pts); if (lb) { var ob = I(ha, kb, [kb.cx, kb.cz]); if (ob.forro == null || ob.forro > qa.y - La / 2) fa.avisos.push("O duto passa à vista em \"" + kb.nome + "\": preveja forro ou sanca."); } });
}
fa.caminho = { tipo: Oa.tipo, nome: Oa.nome, comp: Oa.comp + (qa.y - Ta), curvas: Oa.curvas, pts: Oa.pts, y: qa.y, topo: Oa.topo }; fa.posicao = { p: qa.p, y: qa.yf, forroNovo: !!qa.novoForro };
var $a = ra.v.Duto_mm / 1000, ab = b("VentDados", "./ventdados.js"), bb = b("ClimRede", "./climrede.js"), cb = ab && ab.RUGOSIDADE && ab.RUGOSIDADE.flexivel ? ab.RUGOSIDADE.flexivel.v : 3;
if (bb) { var db = ma.q / 3600 / (Math.PI * $a * $a / 4); fa.caminho.perdaPa = bb.fisica.perdaUnit(ma.q / 3600, $a, cb / 1000, 1.2) * fa.caminho.comp + 0.6 * db * db * (0.35 * fa.caminho.curvas + 1); fa.avisos.push("Perda no duto: cerca de " + l(fa.caminho.perdaPa) + " Pa. A vazão da ficha é com a boca livre: confira na curva do fabricante se o " + ra.v.Modelo + " mantém " + l(ma.q) + " m³/h com essa perda."); }
var eb = s(qa.p, [1, 0], 0.18); if (!d().dentro(eb, da.pts)) eb = s(qa.p, [-1, 0], 0.18);
pa.push({ id: ga + "ponto", nome: "Ponto elétrico do exaustor", fonte: "caixa octogonal sobre o forro, ao lado do aparelho", op: { op: "peca", id: ga + "ponto", peca: "caixa_octogonal", sistema: "eletrica", aplicacao: "forro", x: j(eb[0]), y: j(qa.yf + 0.06), z: j(eb[1]), rotY: 0 } }); sa = { p: eb, y: qa.yf + 0.06 };
}
var fb = ia.luz.slice().sort(function (kb, lb) { return u(kb.p, sa.p) - u(lb.p, sa.p); })[0];
if (fb && u(fb.p, sa.p) > 0.05) { var gb = Math.max(fb.y, sa.y); [[fb.p, fb.y, fb.p, gb], [fb.p, gb, sa.p, gb], [sa.p, gb, sa.p, sa.y]].forEach(function (kb, lb) { if (u(kb[0], kb[2]) + Math.abs(kb[1] - kb[3]) < 0.02) return; pa.push({ id: ga + "forca-" + (lb + 1), nome: "Eletroduto do ponto de luz ao exaustor", fonte: "liga " + ua, op: { op: "trecho", id: ga + "forca-" + (lb + 1), sistema: "eletrica", material: "elet_corrugado", dn: 25, p1: xa(kb[0], kb[1]), p2: xa(kb[2], kb[3]) } }); }); }
else if (!fb) fa.avisos.push("O banheiro ainda não tem ponto de luz: lance os Pontos elétricos e rode de novo para levar a força até o exaustor.");
var hb = W(ba, ca, da, ia, ma.q); pa = pa.concat(hb.itens); fa.avisos = fa.avisos.concat(hb.avisos); fa.entrada = { cm2: hb.cm2, texto: hb.texto || "", vaoCm: hb.vao || null };
if (ka === "tempo" && !ra.v.Temporizador) fa.avisos.push("O " + ra.v.Modelo + " não tem temporizador: use um interruptor com atraso.");
if (ra.v.Medida_pendente) fa.avisos.push("O fundo do " + ra.v.Modelo + " não está na ficha lida: conferir antes de comprar.");
fa.equipamento = { famId: ra.famId, tipoId: ra.tipoId, nome: ra.nome, vazao: ra.q, tensao: la, fabricante: ra.v.Fabricante, modelo: ra.v.Modelo, link: ra.v.Link_ficha, potencia: ra.v.Potencia_W, ruido: ra.v.Ruido_dBA };
fa.medidas = [{ texto: "Vazão exigida", valor: l(ma.q) + " m³/h", fonte: i(ma.fonte.nome || ma.fonte.texto || ma.fonte) + (ka === "sempre" ? ", sempre ligado" : ", ligando com a luz") }, { texto: "Vazão do aparelho em " + la + " V", valor: l(ra.q) + " m³/h", fonte: ra.v.Fabricante + " " + ra.v.Modelo },
{ texto: "Caminho do ar", valor: fa.caminho.nome + ", " + k(fa.caminho.comp) + " m", fonte: "modelo" }, { texto: "Entrada de ar", valor: hb.texto || "a prever", fonte: Math.ceil(hb.cm2) + " cm² (critério RA: até " + m.dpEntrada + " Pa)" }, { texto: "Acionamento", valor: ua, fonte: "opção escolhida" }];
fa.desenho = { sala: da.pts, p: qa.p, D: (ra.v.Duto_mm || 100) / 1000, pts: fa.caminho.tipo === "parede" ? [qa.p, qa.q] : fa.caminho.tipo === "cobertura" ? [qa.p] : fa.caminho.pts, tipo: fa.caminho.tipo, linha: ra.famId === "exa-linha", portas: ia.portas.map(function (kb) { var lb = d().eixoU(kb.w.rotY); return [s(kb.p, lb, -kb.v.largura / 2), s(kb.p, lb, kb.v.largura / 2)]; }) };
var ib = {}, jb = {}; g(ea.familias).concat(g(ea.forros), g(ea.instalacoes && ea.instalacoes.trechos), g(ea.instalacoes && ea.instalacoes.pecas)).forEach(function (kb) { if (kb && i(kb.id).indexOf(ga) === 0) ib[kb.id] = kb; }); pa.forEach(function (kb) { jb[kb.id] = 1; });
fa.ops = Object.keys(ib).filter(function (kb) { return !jb[kb]; }).map(function (kb) { return { op: "apagar", id: kb }; }).concat(pa.filter(function (kb) { return !X(ib[kb.id], kb.op); }).map(function (kb) { return kb.op; }));
fa.itens = pa.map(function (kb) { return { id: kb.id, nome: kb.nome, fonte: kb.fonte }; }); fa.ok = true; fa.lote = fa.ops.length ? { op: "lote", id: "exaustor-" + i(da.id), origem: "exaustor-auto", pedido: "Exaustor: " + da.nome, ops: fa.ops } : null;
return fa;
}
function Z(ba) {
var ca = (ba && ba.estado) || {}, da = x({ id: ba.ambienteId }), ea = g(ca.familias).concat(g(ca.forros), g(ca.instalacoes && ca.instalacoes.trechos), g(ca.instalacoes && ca.instalacoes.pecas)).filter(function (fa) { return fa && i(fa.id).indexOf(da) === 0; }).map(function (fa) { return fa.id; });
return ea.length ? { op: "lote", id: "exaustor-tirar-" + i(ba.ambienteId), origem: "exaustor-auto", pedido: "Tirar o exaustor", ops: ea.map(function (fa) { return { op: "apagar", id: fa }; }) } : null;
}
function _(ba, ca) {
var da = ba && ba.desenho; if (!da) return ""; var ea = da.sala.concat(da.pts), fa = [Infinity, Infinity, -Infinity, -Infinity]; ea.forEach(function (ra) { fa[0] = Math.min(fa[0], ra[0]); fa[1] = Math.min(fa[1], ra[1]); fa[2] = Math.max(fa[2], ra[0]); fa[3] = Math.max(fa[3], ra[1]); });
var ga = 0.4, ha = fa[2] - fa[0] + 2 * ga, ia = fa[3] - fa[1] + 2 * ga, ja = Math.min((ca || 260) / ha, (ca || 260) / ia); function ka(ra) { return ((ra[0] - fa[0] + ga) * ja).toFixed(1); } function la(ra) { return ((ra[1] - fa[1] + ga) * ja).toFixed(1); } function ma(ra) { return ra.map(function (sa) { return ka(sa) + "," + la(sa); }).join(" "); }
var na = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + (ha * ja).toFixed(0) + " " + (ia * ja).toFixed(0) + '" width="' + (ha * ja).toFixed(0) + '" height="' + (ia * ja).toFixed(0) + '" role="img" aria-label="Planta do exaustor e do duto"><polygon points="' + ma(da.sala) + '" style="fill:#fff;stroke:#39424e;stroke-width:4"/>';
da.portas.forEach(function (ra) { na += '<polyline points="' + ma(ra) + '" style="fill:none;stroke:#f2a33a;stroke-width:7"/>'; }); var oa = da.pts[da.pts.length - 1], pa = ba.posicao.p;
if (da.portas[0]) { var qa = [(da.portas[0][0][0] + da.portas[0][1][0]) / 2, (da.portas[0][0][1] + da.portas[0][1][1]) / 2]; na += '<polyline points="' + ma([qa, pa]) + '" style="fill:none;stroke:#1f6fd1;stroke-width:1.6;stroke-dasharray:5 4"/>'; }
if (da.pts.length > 1) na += '<polyline points="' + ma(da.pts) + '" style="fill:none;stroke:#7f95a8;stroke-width:' + Math.max(4, da.D * ja).toFixed(1) + ';stroke-linejoin:round"/><circle cx="' + ka(oa) + '" cy="' + la(oa) + '" r="6" style="fill:#d93a2b"/>';
na += '<rect x="' + (ka(pa) - 8) + '" y="' + (la(pa) - 8) + '" width="16" height="16" rx="3" style="fill:#fff;stroke:#1f8a4c;stroke-width:2.5"/><circle cx="' + ka(pa) + '" cy="' + la(pa) + '" r="4" style="fill:' + (da.tipo === "cobertura" ? "#d93a2b" : "#1f8a4c") + '"/>'; return na + "</svg>";
}
function $(ba) {
var ca = b("EsqCodigo", "./esqcodigo.js"), da = ca && ca.resolver(ba.municipio), ea = da && da.sanitario, fa = ca ? ca.usoValido(ba.uso) : "", ga = D(ba).filter(function (ia) { return !ia.temJanela; }); if (!ga.length || !ea || !ea.laudoArtificial || fa !== "residencial_unifamiliar") return [];
var ha = ga.map(function (ia) { return ia.nome; }).join(", ");
return [{ id: "laudo-exaustao", letra: "+", texto: "Laudo técnico e ART da ventilação artificial (" + ha + "): em residência unifamiliar, banheiro sem janela para fora só é aceito assim. " + da.sigla + ", art. " + ea.artAbertura + ", parágrafo único, VIII.", extra: true, comodos: ga.map(function (ia) { return ia.id; }) }];
}
var aa = { varrer: D, resolver: Y, remover: Z, svg: _, documentos: $, CRITERIOS: m, DUTO: n, _int: { obstaculos: E, batidas: H, escolher: K, janelas: A, leitura: B } };
a.ExaustAuto = aa;
if (typeof module !== "undefined" && module.exports) module.exports = aa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
