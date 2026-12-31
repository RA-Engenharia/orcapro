/*RA:ccf1c71ededcf855d8904b651047cf70:406786437044d28298291eb7ecbfd799*/
(function (a) {
"use strict";
function b(aa, ba) {
if (a[aa]) return a[aa];
if (typeof require === "function") { try { return require(ba); } catch (ca) {} }
return null;
}
function c() { return b("BimMetal", "./metalpeca.js"); }
function d() { return b("MetalCriar", "./metalcriar.js"); }
function e() { return b("PerfisAco", "./perfisaco.js"); }
function f() { return b("AcoLigSugere", "./acoligsugere.js"); }
function g() { return b("BimMetalLig", "./metalligacao.js"); }
function h() { return b("MetalLigSugUI", "./metalligsugui.js"); }
function i(aa, ba) { if (aa == null || aa === "") return ba; var ca = Number(String(aa).replace(",", ".")); return isFinite(ca) ? ca : ba; }
function j(aa) { return typeof aa === "number" && isFinite(aa); }
function k(aa) { return Array.isArray(aa) ? aa : []; }
function l(aa) { return aa == null ? aa : JSON.parse(JSON.stringify(aa)); }
function m(aa) { return Math.round(aa * 1e4) / 1e4; }
function n(aa) { return Math.round(aa * 1e6) / 1e6; }
function o(aa, ba) { return [aa[0] + ba[0], aa[1] + ba[1], aa[2] + ba[2]]; }
function p(aa, ba) { return [aa[0] - ba[0], aa[1] - ba[1], aa[2] - ba[2]]; }
function q(aa, ba) { return [aa[0] * ba, aa[1] * ba, aa[2] * ba]; }
function r(aa, ba) { return aa[0] * ba[0] + aa[1] * ba[1] + aa[2] * ba[2]; }
function s(aa) { return Math.sqrt(r(aa, aa)); }
function t(aa) { var ba = s(aa); return ba > 1e-12 ? q(aa, 1 / ba) : null; }
function u(aa) { return [aa[0], 0, aa[2]]; }
function v(aa, ba) { ba = ba == null ? 2 : ba; return (Math.round(i(aa, 0) * Math.pow(10, ba)) / Math.pow(10, ba)).toFixed(ba).replace(".", ","); }
function w(aa) { return [n(aa[0]), n(aa[1]), n(aa[2])]; }
var x = 0.0127;
var y = 0.010;
var z = 12;
var A = [6, 12];
var B = 0.05;
var C = 0.016;
var D = 0.2;
var E = 0.999;
function F(aa) {
var ba = aa.perfil || {}, ca = aa.s || {}, da = e(), ea = ba.cat && da && da.paraPerfil ? da.paraPerfil(ba.cat) : null;
var fa = ea && ea.forma ? ea : ba;
var ga = i(ca.alt, i(fa.d, 0.2)), ha = i(ca.larg, i(fa.bf, ga));
var ia = String(fa.forma || ""), ja = i(fa.d, ga), ka = i(fa.bf, ha), la = i(fa.tw, 0), ma = i(fa.tf, 0);
return { forma: ia, d: ja, bf: ka, tw: la, tf: ma, alt: ga, larg: ha, h: Math.max(ga, ha), ehI: ia === "I" && la > 0 && ma > 0, nome: ba.cat || ia };
}
function G(aa) {
if (!aa || aa.id == null) return null;
var ba = aa.tipo === "metal" && aa.metal && aa.metal.kind === "perfil" && !aa.metal.lig;
var ca = (aa.tipo === "pilar") && !aa.metal && aa.material === "aco" && aa.perfil;
if (!ba && !ca) return null;
if (ba && /contravent|diagonal|tirante|ter[cç]a/i.test(String(aa.metal.papel || ""))) return null;
var da = c(); if (!da) return null;
var ea = null; try { ea = da.membro(aa); } catch (ja) { ea = null; }
if (!ea || !(ea.L > 0.05) || Math.abs(ea.X[1]) < E) return null;
var fa = o(ea.P0, q(ea.X, ea.L));
var ga = t(u(ea.B)) || [1, 0, 0], ha = t(u(ea.A)) || [0, 0, 1];
var ia = ""; try { ia = ba && da.nome ? da.nome(aa) : "Pilar " + aa.id; } catch (ja) { ia = "Pilar " + aa.id; }
return { id: String(aa.id), c: aa, mb: ea, x: n(ea.P0[0]), z: n(ea.P0[2]), y0: Math.min(ea.P0[1], fa[1]), y1: Math.max(ea.P0[1], fa[1]), B: ga, A: ha, dim: F(ea), nome: ia };
}
function H(aa, ba) {
var ca = null; if (k(ba).length) { ca = {}; ba.forEach(function (ea) { ca[String(ea)] = 1; }); }
var da = [];
k(aa).forEach(function (ea) { if (!ea || (ca && !ca[String(ea.id)])) return; var fa = G(ea); if (fa) da.push(fa); });
return da;
}
function I(aa) { return String(aa.c && aa.c.marca ? aa.c.marca : aa.id); }
function J(aa, ba, ca) {
var da = t(u(ba)) || [1, 0, 0], ea = aa.dim;
var fa = Math.abs(r(da, aa.B)), ga = Math.abs(r(da, aa.A)), ha = fa >= ga, ia = { face: ha ? "mesa" : "alma" };
var ja = Math.max(ha ? fa : ga, 0.2);
ia.obliqua = Math.round(Math.acos(Math.min(1, Math.max(fa, ga))) * 180 / Math.PI * 10) / 10;
if (!ea.ehI) {
if (/circ|ret|tubo|quad|hss/i.test(ea.forma + " " + ea.nome)) ia.face = "tubo";
ia.dist = (ha ? ea.alt : ea.larg) / 2 / ja;
return ia;
}
if (ha) { ia.dist = ea.d / 2 / ja; return ia; }
var ka = i(ca && ca.bf, 0), la = ea.d - 2 * ea.tf;
ia.cabe = ka <= la - 0.010 + 1e-9;
ia.dist = (ia.cabe ? ea.tw / 2 : ea.bf / 2) / ja;
if (!ia.cabe) ia.aviso = "a viga (mesa de " + v(ka * 1000, 0) + " mm) não cabe entre as mesas do pilar " + I(aa) + " (" + v(la * 1000, 0) + " mm livres): ela para na ponta das mesas — recorte as mesas da viga ou gire o pilar";
return ia;
}
function K(aa) { return aa.dim.h / 2 + 0.01; }
function L(aa, ba, ca) {
var da = [ca[0] - ba[0], 0, ca[2] - ba[2]], ea = s(da); if (!(ea > 0.05)) return [];
var fa = q(da, 1 / ea), ga = [];
aa.forEach(function (ia) {
var ja = [ia.x - ba[0], 0, ia.z - ba[2]], ka = r(ja, fa), la = Math.abs(ja[0] * fa[2] - ja[2] * fa[0]), ma = K(ia);
if (la > ma || ka < -ma || ka > ea + ma) return;
ga.push({ P: ia, t: ka, perp: la, interior: ka > ma && ka < ea - ma });
});
ga.sort(function (ia, ja) { return ia.t - ja.t; });
var ha = []; ga.forEach(function (ia) { if (ha.length && Math.abs(ia.t - ha[ha.length - 1].t) < 0.05) return; ha.push(ia); });
return ha;
}
function M(aa) {
var ba = c(), ca = d(), da = [];
k(aa).forEach(function (ea) {
if (!ea || !ba) return;
var fa = (ea.tipo === "metal" && ea.metal && ea.metal.kind === "perfil" && !ea.metal.lig) || (ea.tipo === "viga" && !ea.metal);
if (!fa) return;
var ga = null; try { ga = ba.membro(ea); } catch (ka) { ga = null; }
if (!ga || !(ga.L > 0.05) || Math.abs(ga.X[1]) > 0.2) return;
var ha = Math.abs(i(ga.B && ga.B[1], 1)) * i(ga.s && ga.s.alt, 0.2) / 2;
var ia = [{ a: ga.P0, b: o(ga.P0, q(ga.X, ga.L)) }];
if (ea.tipo === "metal" && ca) { try { var ja = ca.linhaAtual(ea); if (ja && ja.a && ja.b) ia.push({ a: ja.a, b: ja.b }); } catch (ka) {} }
da.push({ id: String(ea.id), linhas: ia, y0: ga.P0[1] - ha, y1: ga.P0[1] + ha });
});
return da;
}
function N(aa, ba, ca, da, ea) {
if (Math.min(aa.y1, ea) - Math.max(aa.y0, da) < 0.05) return false;
return aa.linhas.some(function (fa) {
var ga = [fa.b[0] - fa.a[0], 0, fa.b[2] - fa.a[2]], ha = s(ga); if (!(ha > 0.05)) return false;
var ia = q(ga, 1 / ha);
return [ba, ca].every(function (ja) {
var ka = [ja.x - fa.a[0], 0, ja.z - fa.a[2]], la = r(ka, ia), ma = Math.abs(ka[0] * ia[2] - ka[2] * ia[0]), na = ja.dim.h / 2 + 0.05;
return ma <= na && la >= -na && la <= ha + na;
});
});
}
function O(aa, ba) {
var ca = [], da = { t: 0, r: aa.oS }, ea = y / 2;
function fa(ia, ja, ka, la) { return ka - ia - ja - la; }
for (var ga = 0; ga < 400; ga++) {
if (fa(da.t, da.r, aa.E, aa.oE) <= ba + 1e-6) { ca.push({ de: da, ate: { t: aa.E, r: aa.oE } }); return { ok: true, pecas: ca }; }
var ha = null;
k(aa.cands).forEach(function (ia) {
if (ia.t <= da.t + 0.3 || ia.t >= aa.E - 0.3) return;
if (fa(da.t, da.r, ia.t, ea) <= ba + 1e-6 && (!ha || ia.t > ha.t)) ha = ia;
});
if (!ha) return { ok: false, pecas: ca, falta: fa(da.t, da.r, aa.E, aa.oE), de: da.t };
ca.push({ de: da, ate: { t: ha.t, r: ea, emenda: ha } });
da = { t: ha.t, r: ea, emenda: ha };
}
return { ok: false, pecas: ca };
}
function P(aa) {
var ba = d(), ca = e(); if (!ba || !ca) return null;
var da = ba.perfilCat(aa); if (!da) return null;
var ea = ca.paraPerfil(da), fa = ea ? ba.dimSecao(ea) : null;
return ea && fa ? { cat: da, pf: ea, d: fa.alt, larg: fa.larg } : null;
}
function Q(aa, ba) { return { ok: true, modo: aa, cat: ba ? ba.cat : null, just: aa === "continua" ? "base" : "topo", pecas: [], emendas: [], apoios: [], pendentes: [], avisos: [], existentes: 0, pares: 0, porEixo: { x: 0, y: 0 } }; }
function R(aa, ba) { if (ba && aa.avisos.indexOf(ba) < 0) aa.avisos.push(ba); }
function S(aa, ba, ca, da, ea, fa) {
var ga = da.perfil, ha = ga.d, ia = da.yTop != null && j(da.yTop) ? da.yTop : Math.min(ba.y1, ca.y1), ja = I(ba) + "–" + I(ca);
var ka = [ba.x, ia, ba.z], la = [ca.x, ia, ca.z], ma = s(u(p(la, ka)));
if (!(ma > 0.3)) { aa.pendentes.push({ texto: "Pilares " + ja + " a menos de 30 cm: sem viga.", de: ba.id, ate: ca.id }); return; }
var na = [ba, ca].filter(function (wa) { return ia - ha > wa.y1 - 0.005; }), oa = [ba, ca].filter(function (wa) { return ia - ha < wa.y0 - 1e-6; });
if (na.length) { aa.pendentes.push({ texto: "Vão " + ja + ": com o topo na cota " + v(ia) + " m a viga passa por cima do pilar " + na.map(I).join(", ") + " — use \"Contínua sobre os pilares\" ou baixe a cota.", de: ba.id, ate: ca.id }); return; }
if (oa.length) { aa.pendentes.push({ texto: "Vão " + ja + ": a viga ficaria abaixo da base do pilar " + oa.map(I).join(", ") + ".", de: ba.id, ate: ca.id }); return; }
[ba, ca].forEach(function (wa) { if (ia > wa.y1 + 0.005) R(aa, "O topo da viga passa " + v((ia - wa.y1) * 1000, 0) + " mm do topo do pilar " + I(wa) + " (a ligação na face fica abaixo do topo da viga)."); });
if (k(ea).some(function (wa) { return N(wa, ba, ca, ia - ha, ia); })) { aa.existentes++; return; }
var pa = t(u(p(la, ka))), qa = J(ba, pa, ga.pf), ra = J(ca, q(pa, -1), ga.pf), sa = i(da.folga, x);
[qa, ra].forEach(function (wa) { if (wa.aviso) R(aa, wa.aviso); if (wa.obliqua > 3) R(aa, "Vão " + ja + " chega oblíquo (" + v(wa.obliqua, 1) + "°) na " + wa.face + " do pilar."); });
var ta = { E: ma, oS: qa.dist + sa, oE: ra.dist + sa, cands: [] };
if (da.emenda === "continuidade") ta.cands = [{ t: D * ma, tipo: "continuidade", s: D * ma, apoio: ba.id, vao: ma }, { t: (1 - D) * ma, tipo: "continuidade", s: D * ma, apoio: ca.id, vao: ma }];
var ua = O(ta, da.max);
if (!ua.ok) {
aa.pendentes.push({ texto: "Vão " + ja + " de " + v(ma) + " m: a peça teria " + v(ma - ta.oS - ta.oE) + " m, acima do máximo de " + v(da.max) + " m — " +
(da.emenda === "continuidade" ? "nem com as emendas a 0,2·L do apoio cabe no máximo (aumente o máximo)." : "a emenda no meio do vão exige \"Emenda de continuidade\" (ou aumente o máximo). NÃO lançado."), de: ba.id, ate: ca.id, excede: true });
return;
}
aa.pares++; if (fa) aa.porEixo[fa]++;
var va = aa.pecas.length;
ua.pecas.forEach(function (wa, xa) {
var ya = o(ka, q(pa, wa.de.t)), za = o(ka, q(pa, wa.ate.t));
var Aa = wa.de.emenda ? { tipo: "emenda-continuidade" } : { tipo: "pilar", pilar: ba.id, face: qa.face };
var Ba = wa.ate.emenda ? { tipo: "emenda-continuidade" } : { tipo: "pilar", pilar: ca.id, face: ra.face };
aa.pecas.push({ a: w(ya), b: w(za), recuo: { a: n(wa.de.r), b: n(wa.ate.r) }, Ls: m(wa.ate.t - wa.de.t - wa.de.r - wa.ate.r), L: m(wa.ate.t - wa.de.t), pontas: { a: Aa, b: Ba }, eixo: fa || null, vao: ja });
if (wa.ate.emenda) aa.emendas.push({ tipo: "continuidade", entre: [va + xa, va + xa + 1], P: w(za), s: m(wa.ate.emenda.s), apoio: wa.ate.emenda.apoio, vao: m(ma), texto: "Emenda de continuidade no vão " + ja + " a " + v(wa.ate.emenda.s) + " m (0,2·L) do pilar " + wa.ate.emenda.apoio });
});
}
function T(aa, ba, ca, da) {
da = da || {};
var ea = da.modo || "auto"; if (ea === "nao") return null;
var fa = P(da.cat); if (!fa) return null;
var ga = L(H(aa), ba, ca), ha = ga.filter(function (qa) { return qa.interior; }).length;
if (ga.length < 2 || (ea === "auto" && ha < 1)) return null;
var ia = i(da.max, z); if (!(ia >= 1)) ia = z;
var ja = da.emenda === "continuidade" ? "continuidade" : "pilar", ka = Math.max(i(ba[1], 0), i(ca[1], 0));
var la;
if (ea === "continua") la = U(ga, { perfil: fa, max: ia, emenda: ja, yTop: da.topo === "pilar" ? null : ka });
else {
la = Q("dividir", fa);
var ma = M(aa), na = { perfil: fa, max: ia, emenda: ja, folga: da.folga, yTop: da.topo === "pilar" ? null : ka };
for (var oa = 0; oa + 1 < ga.length; oa++) S(la, ga[oa].P, ga[oa + 1].P, na, ma, null);
}
var pa = Math.max(0, ga[0].t) + Math.max(0, s(u(p(ca, ba))) - ga[ga.length - 1].t);
if (pa > 0.3) R(la, "Os trechos da linha fora dos pilares das pontas (" + v(pa) + " m) não viram viga: a viga fica entre um pilar e outro.");
la.pilaresNaLinha = ga.map(function (qa) { return qa.P.id; });
la.max = ia; la.emenda = ja;
return la;
}
function U(aa, ba) {
var ca = ba.perfil, da = Q("continua", ca), ea = [];
var fa = ba.yTop != null ? ba.yTop - ca.d : Math.max.apply(null, aa.map(function (va) { return va.P.y1; })) + C;
aa.forEach(function (va) {
var wa = va.P.y1, xa = fa - C;
if (wa > xa + 0.005) { R(da, "O pilar " + I(va.P) + " passa " + v((wa - xa) * 1000, 0) + " mm da chapa de cabeça: na contínua a viga apoia no TOPO dos pilares — ele fica de fora (baixe o pilar ou use \"Dividir nos pilares\")."); return; }
if (wa < xa - 0.5) { R(da, "O pilar " + I(va.P) + " fica " + v(xa - wa) + " m abaixo da viga contínua: não é apoio dela."); return; }
if (wa < xa - 0.0005) R(da, "O topo do pilar " + I(va.P) + " fica " + v((xa - wa) * 1000, 0) + " mm abaixo da chapa de cabeça: a ligação sobe o topo até ela.");
ea.push(va);
});
if (ea.length < 2) { da.ok = false; da.pendentes.push({ texto: "Menos de dois pilares apoiam a viga contínua: nada lançado." }); return da; }
var ga = ea[0].P, ha = ea[ea.length - 1].P, ia = [ga.x, fa, ga.z], ja = t(u(p([ha.x, fa, ha.z], ia))) || [1, 0, 0];
var ka = ea.map(function (va) { return r(u(p([va.P.x, fa, va.P.z], ia)), ja); });
var la = ka[ka.length - 1];
var ma = ga.dim.h / 2 + 0.07, na = ha.dim.h / 2 + 0.07, oa = [];
if (ba.emenda === "pilar") for (var pa = 1; pa + 1 < ea.length; pa++) oa.push({ t: ka[pa], tipo: "pilar", pilar: ea[pa].P.id });
else for (var qa = 0; qa + 1 < ea.length; qa++) { var ra = ka[qa + 1] - ka[qa]; oa.push({ t: ka[qa] + D * ra, tipo: "continuidade", s: D * ra, apoio: ea[qa].P.id, vao: ra }, { t: ka[qa + 1] - D * ra, tipo: "continuidade", s: D * ra, apoio: ea[qa + 1].P.id, vao: ra }); }
var sa = O({ E: la, oS: -ma, oE: -na, cands: oa }, ba.max);
if (!sa.ok) {
var ta = 0; for (var ua = 0; ua + 1 < ka.length; ua++) ta = Math.max(ta, ka[ua + 1] - ka[ua]);
da.ok = false;
da.pendentes.push({ excede: true, texto: "Viga contínua de " + v(la + ma + na) + " m não cabe no máximo de " + v(ba.max) + " m " + (ba.emenda === "pilar" ? (ta + 0.2 > ba.max ? "— o vão de " + v(ta) + " m sozinho passa do máximo: a emenda no meio do vão exige \"Emenda de continuidade\" (ou aumente o máximo)." : "com as emendas sobre os pilares.") : "nem com as emendas a 0,2·L do apoio (aumente o máximo).") + " NADA lançado: nenhuma barra acima do máximo." });
return da;
}
sa.pecas.forEach(function (va, wa) {
var xa = o(ia, q(ja, va.de.t)), ya = o(ia, q(ja, va.ate.t)), za = null;
if (va.de.emenda && va.de.emenda.tipo === "pilar") za = { ini: "rotulada", tipologia: "emenda sobre o pilar" };
if (va.ate.emenda && va.ate.emenda.tipo === "pilar") { za = za || { tipologia: "emenda sobre o pilar" }; za.fim = "rotulada"; }
var Aa = function (Ca, Da) { return Ca ? (Ca.tipo === "pilar" ? { tipo: "emenda-pilar", pilar: Ca.pilar } : { tipo: "emenda-continuidade" }) : { tipo: "apoio", pilar: (Da ? ha : ga).id }; };
da.pecas.push({ a: w(xa), b: w(ya), recuo: { a: n(va.de.r), b: n(va.ate.r) }, Ls: m(va.ate.t - va.de.t - va.de.r - va.ate.r), L: m(va.ate.t - va.de.t), pontas: { a: Aa(va.de.emenda, false), b: Aa(va.ate.emenda, true) }, calc: za });
if (va.ate.emenda) {
var Ba = va.ate.emenda;
da.emendas.push(Ba.tipo === "pilar" ? { tipo: "pilar", entre: [wa, wa + 1], pilar: Ba.pilar, P: w(ya), texto: "Emenda sobre o pilar " + Ba.pilar + " a " + v(Ba.t) + " m do início: nesta emenda a viga deixa de ser contínua (as duas vigas biapoiadas no pilar)." }
: { tipo: "continuidade", entre: [wa, wa + 1], P: w(ya), s: m(Ba.s), apoio: Ba.apoio, vao: m(Ba.vao), texto: "Emenda de continuidade a " + v(Ba.s) + " m (0,2·L) do pilar " + Ba.apoio + " — dimensionada com os esforços da análise naquele ponto" });
}
});
ea.forEach(function (va, wa) {
var xa = ka[wa]; if (da.emendas.some(function (Aa) { return Aa.tipo === "pilar" && Aa.pilar === va.P.id; })) return;
for (var ya = 0; ya < sa.pecas.length; ya++) { var za = sa.pecas[ya]; if (xa >= za.de.t - 1e-6 && xa <= za.ate.t + 1e-6) { da.apoios.push({ peca: ya, pilar: va.P.id }); return; } }
});
da.pares = ea.length - 1;
return da;
}
function V(aa, ba) {
var ca = i(ba.tol, B), da = [], ea = {};
var fa = []; if (ba.x !== false) fa.push("x"); if (ba.y !== false) fa.push("y");
aa.forEach(function (ga) {
fa.forEach(function (ha) {
var ia = null, ja = Infinity;
aa.forEach(function (la) {
if (la === ga) return;
var ma = ha === "x" ? la.x - ga.x : la.z - ga.z, na = ha === "x" ? la.z - ga.z : la.x - ga.x;
if (ma <= 0.05 || Math.abs(na) > ca) return;
if (ma < ja) { ja = ma; ia = la; }
});
if (!ia) return;
var ka = ha + "|" + ga.id + "|" + ia.id; if (ea[ka]) return; ea[ka] = 1;
da.push({ P1: ga, P2: ia, eixo: ha });
});
});
return da;
}
function W(aa, ba, ca) {
ca = ca || {};
var da = P(ca.cat), ea = Q("grade", da);
if (!da) { ea.ok = false; ea.pendentes.push({ texto: "Perfil não encontrado no catálogo: " + (ca.cat || "?") + "." }); return ea; }
var fa = H(aa, ba);
if (fa.length < 2) { ea.ok = false; ea.pendentes.push({ texto: "Selecione dois ou mais pilares de aço verticais." }); return ea; }
if (ca.x === false && ca.y === false) { ea.ok = false; ea.pendentes.push({ texto: "Marque ao menos um sentido (X ou Y)." }); return ea; }
var ga = i(ca.max, z); if (!(ga >= 1)) ga = z;
var ha = { perfil: da, max: ga, emenda: ca.emenda === "continuidade" ? "continuidade" : "pilar", folga: ca.folga, yTop: ca.topo === "cota" && j(i(ca.cota, NaN)) ? i(ca.cota, 0) : null };
var ia = M(aa), ja = V(fa, ca);
ja.forEach(function (la) { S(ea, la.P1, la.P2, ha, ia, la.eixo); });
var ka = fa.filter(function (la) { return !ja.some(function (ma) { return ma.P1 === la || ma.P2 === la; }); });
if (ka.length) R(ea, ka.length + " pilar(es) sem vizinho alinhado nos sentidos marcados (tolerância " + v(i(ca.tol, B) * 100, 0) + " cm): " + ka.map(I).join(", ") + ".");
ea.max = ga; ea.emenda = ha.emenda; ea.pilares = fa.length;
return ea;
}
function X(aa, ba, ca) {
var da = { modo: aa.modo, pilares: { a: ba.pontas.a.pilar || null, b: ba.pontas.b.pilar || null }, faces: { a: ba.pontas.a.face || null, b: ba.pontas.b.face || null }, pontas: { a: ba.pontas.a.tipo, b: ba.pontas.b.tipo } };
if (ba.calc) da.calc = l(ba.calc);
return { ferr: "viga", cat: ca.cat || aa.cat, just: aa.just, recuo: ba.recuo, vp: da, nivel: ca.nivel || null, aco: ca.aco || undefined };
}
function Y(aa, ba) {
ba = ba || {};
var ca = d(); if (!ca || !aa) return [];
return aa.pecas.map(function (da) { var ea = ca.barra(da.a, da.b, X(aa, da, ba)); return ea && !ea.erro ? ea : null; }).filter(Boolean);
}
function Z() { try { var aa = a.MetalCalcLivreUI; var ba = aa && aa.fckFundacao ? aa.fckFundacao() : null; var ca = ba == null || ba === "" ? null : Number(String(ba).replace(",", ".")); return ca != null && isFinite(ca) && ca > 0 ? ca : null; } catch (da) { return null; } }
function _(aa, ba, ca) {
ca = ca || {};
var da = d(), ea = f(), fa = g(), ga = h(), ha = c();
var ia = 0, ja = Date.now().toString(36);
var ka = typeof ca.novoId === "function" ? ca.novoId : function () { return "mvp-" + ja + "-" + (ia++); };
var la = { ok: false, ops: [], vigas: [], ligacoes: [], emendas: [], pendentes: k(ba && ba.pendentes).slice(), avisos: k(ba && ba.avisos).slice(), aDimensionar: 0 };
if (!da || !ba || !ba.pecas.length) { la.resumo = "Nenhuma viga a lançar" + (la.pendentes.length ? ": " + la.pendentes[0].texto : "."); return la; }
var ma = {}; k(aa).forEach(function (ya) { if (ya && ya.id != null) ma[String(ya.id)] = ya; });
var na = {};
function oa(ya, za, Aa) { (na[ya] = na[ya] || {})[za] = Aa; }
function pa(ya) {
ya.forEach(function (za) {
if (za.op === "criar" && za.caixa) { var Aa = l(za.caixa); Aa.id = String(za.id); ma[String(za.id)] = Aa; }
else if (za.op === "metalFuros" && ma[String(za.id)]) { var Ba = l(ma[String(za.id)]); Ba.metalFuros = k(Ba.metalFuros).filter(function (Ca) { return Ca.lig !== za.lig; }).concat(k(za.furos).map(function (Ca) { var Da = l(Ca); Da.lig = za.lig; return Da; })); ma[String(za.id)] = Ba; }
});
}
var qa = ba.pecas.map(function (ya, za) {
var Aa = da.barra(ya.a, ya.b, X(ba, ya, ca));
if (!Aa || Aa.erro) { la.pendentes.push({ texto: "Viga " + (za + 1) + ": " + ((Aa && Aa.erro) || "não deu para criar") }); return null; }
var Ba = String(ka()); Aa.id = Ba;
la.ops.push({ op: "criar", id: Ba, caixa: Aa }); la.vigas.push(Ba); ma[Ba] = l(Aa);
return Ba;
});
var ra = "esforços ESTIMADOS (sem o cálculo da estrutura): calcule a estrutura e confira a ligação com os esforços da análise";
var sa = !!(ea && fa && ga && ga.aplicarOpcao);
function ta(ya, za, Aa, Ba, Ca) {
if (!sa) return { ok: false, motivo: "os motores de ligação (js/acoligsugere.js, js/metalligacao.js, js/metalligsugui.js) não carregaram" };
var Da = za.map(function (Qa) { return ma[String(Qa)]; });
if (Da.some(function (Qa) { return !Qa; })) return { ok: false, motivo: "peça fora do modelo" };
var Ea = ya === "viga-pilar" ? "flexivel" : undefined;
var Fa = ea.analisar(Da, { resultado: ca.resultado || null, fundacoes: ca.fundacoes || [], preferir: Ea, fckFundacao: ca.resultado ? null : (ca.fckFundacao != null ? ca.fckFundacao : Z()) });
if (!Fa.ok) return { ok: false, motivo: Fa.motivo };
if (Aa && Aa.indexOf(Fa.relacao) < 0) return { ok: false, motivo: "a sugestão leu o encontro como \"" + Fa.relacao + "\", não " + Aa.join(" / ") };
var Ga = { execucao: "parafusada", preferir: Ea, materiais: ca.materiais || null }, Ha = a.AcoLigConfig, Ia = a.MetalLigSugUI, Ja = ca.configObra !== undefined ? ca.configObra : (Ia && Ia.configuracaoSalva ? Ia.configuracaoSalva() : null);
if (Ha && Ja) { Ga = Ha.opSugerir(Ja, Ga); Ga.execucao = "parafusada"; }
var Ka = ea.sugerir(Fa, Ga);
var La = ea.escolherLote(Ka), Ma = La.opcao;
if (!Ma) return { ok: false, motivo: La.motivo || "a sugestão não tem tipologia aplicável" };
var Na = ga.aplicarOpcao(Ma, Fa, ma, ka);
if (!Na.ok) return { ok: false, motivo: Na.motivo };
var Oa = Fa.estimativa ? ra : null;
Na.lote.ops.forEach(function (Qa) {
var Ra = Qa.caixa && Qa.caixa.ligInfo; if (!Ra) return;
Ra.origem = "vigas-pilares"; if (Ca && Ca.emenda) Ra.emenda = Ca.emenda;
if (Oa) { Ra.aDimensionar = Oa; Ra.passaEstimativa = !!Ra.ok; Ra.ok = false; }
});
pa(Na.lote.ops); la.ops = la.ops.concat(Na.lote.ops);
if (Oa) la.aDimensionar++;
var Pa = { tipo: ya, pecas: za.map(String), relacao: Fa.relacao, face: Fa.face, tipologia: Ma.tipologia, nome: Ma.nome, aDimensionar: Oa, rotulo: Ba };
la.ligacoes.push(Pa);
return { ok: true, item: Pa };
}
function ua(ya, za, Aa, Ba) {
var Ca = za + ": A DIMENSIONAR — " + ya.motivo;
la.ligacoes.push({ rotulo: za, pendente: true, motivo: ya.motivo, aDimensionar: Ca });
la.aDimensionar++;
if (Aa) oa(Aa, Ba, "a dimensionar — " + ya.motivo);
}
ba.pecas.forEach(function (ya, za) {
var Aa = qa[za]; if (!Aa) return;
["a", "b"].forEach(function (Ba) {
var Ca = ya.pontas[Ba]; if (Ca.tipo !== "pilar") return;
var Da = "Viga " + (za + 1) + " × pilar " + Ca.pilar + " (" + Ca.face + ")";
var Ea = ta("viga-pilar", [Aa, Ca.pilar], ["viga-pilar"], Da);
if (!Ea.ok) ua(Ea, Da, Aa, Ba);
});
});
ba.apoios.forEach(function (ya) {
var za = qa[ya.peca]; if (!za) return;
var Aa = "Viga " + (ya.peca + 1) + " sobre o pilar " + ya.pilar;
var Ba = ta("viga-sobre-pilar", [za, ya.pilar], ["viga-sobre-pilar"], Aa);
if (!Ba.ok) ua(Ba, Aa, za, null);
});
ba.emendas.forEach(function (ya) {
var za = qa[ya.entre[0]], Aa = qa[ya.entre[1]]; if (!za || !Aa) return;
var Ba = { tipo: ya.tipo, pecas: [za, Aa], P: ya.P, texto: ya.texto, pilar: ya.pilar || null, s: ya.s || null };
if (ya.tipo === "continuidade") {
var Ca = ta("emenda", [za, Aa], ["emenda-viga"], "Emenda de continuidade", { emenda: "continuidade" });
Ba.ligacao = Ca.ok ? Ca.item : null;
if (!Ca.ok) { ua(Ca, "Emenda de continuidade (vigas " + (ya.entre[0] + 1) + " e " + (ya.entre[1] + 1) + ")", za, "b"); Ba.aDimensionar = "A DIMENSIONAR — " + Ca.motivo; }
else Ba.aDimensionar = Ca.item.aDimensionar;
} else {
var Da = va(za, Aa, ya.pilar);
Ba.ligacao = Da.ok ? Da.item : null;
if (!Da.ok) { ua(Da, "Emenda sobre o pilar " + ya.pilar, za, "b"); Ba.aDimensionar = "A DIMENSIONAR — " + Da.motivo; }
else Ba.aDimensionar = Da.item.aDimensionar;
}
la.emendas.push(Ba);
});
function va(ya, za, Aa) {
if (!fa || !ha) return { ok: false, motivo: "o motor das ligações (js/metalligacao.js) não carregou" };
var Ba = ma[ya], Ca = ma[za], Da = ma[String(Aa)], Ea = Da ? G(Da) : null;
if (!Ba || !Ca || !Ea) return { ok: false, motivo: "peça fora do modelo" };
var Fa = da.linhaAtual(Ba), Ga = da.linhaAtual(Ca);
var Ha = da.barra(Fa.a, Ga.b, { ferr: "viga", cat: (Ba.metal.perfil && Ba.metal.perfil.cat) || ca.cat || ba.cat, just: Fa.just, recuo: { a: Fa.recuo ? Fa.recuo.a : 0, b: Ga.recuo ? Ga.recuo.b : 0 } });
if (!Ha || Ha.erro) return { ok: false, motivo: (Ha && Ha.erro) || "viga virtual" };
Ha.id = "__mvp-virtual";
var Ia = ha.membro(Ha), Ja = Math.abs(r(Ia.X, Ea.B)) >= Math.abs(r(Ia.X, Ea.A)), Ka = Ea.dim;
var La = Ja && Ka.ehI ? [-(Ka.d - Ka.tf) / 2, (Ka.d - Ka.tf) / 2] : [-0.05, 0.05];
var Ma = String(ka());
var Na = fa.aplicar("chapaCabeca", [Ha, Da], { lig: Ma, t: C, enrij: { xs: La, t: 0.0095 } });
if (!Na.ok) return { ok: false, motivo: Na.motivo || "a chapa de cabeça recusou" };
var Oa = r(p(Fa.b, Ia.Pref), Ia.X), Pa = ha.membro(Ba), Qa = ha.membro(Ca), Ra = {};
k(Na.furos[Ha.id]).forEach(function (Wa) {
var Xa = i(Wa.x, 0) < Oa ? { id: ya, m: Pa } : { id: za, m: Qa }, Ya = l(Wa);
Ya.x = n(i(Wa.x, 0) + r(p(Ia.Pref, Xa.m.Pref), Ia.X));
(Ra[Xa.id] = Ra[Xa.id] || []).push(Ya);
});
Object.keys(Na.furos).forEach(function (Wa) { if (Wa !== Ha.id) Ra[Wa] = Na.furos[Wa]; });
Na.furos = Ra;
Na.pecas.forEach(function (Wa) { if (Wa.metal && String(Wa.metal.soldadaEm) === Ha.id) { var Xa = r(p([i(Wa.cx, 0), i(Wa.cy, 0), i(Wa.cz, 0)], Ia.Pref), Ia.X); Wa.metal.soldadaEm = Xa < Oa ? ya : za; } });
var Sa = fa.ops(Na, ka); if (!Sa) return { ok: false, motivo: "nada a desenhar" };
var Ta = "emenda sobre o pilar: nesta emenda a viga deixa de ser contínua (as duas vigas biapoiadas no pilar " + Aa + "); chapa de cabeça, parafusos e enrijecedores de partida — dimensionar com as reações da análise";
var Ua = Sa.ops.filter(function (Wa) { return Wa.op === "criar" && Wa.caixa && Wa.caixa.metal && Wa.caixa.metal.papel === "Chapa de cabeça"; })[0];
if (Ua) Ua.caixa.ligInfo = { v: 1, tipologia: "viga-continua-cabeca", nome: "Emenda sobre o pilar — chapa de cabeça", familia: "flexivel", regra: "R-VSP", pecas: [ya, za, String(Aa)], entrada: null, resumo: Na.resumo || "",
razao: 0, ok: false, estimativa: true, aDimensionar: Ta, emenda: "pilar", origem: "vigas-pilares", em: new Date().toISOString() };
pa(Sa.ops); la.ops = la.ops.concat(Sa.ops); la.aDimensionar++;
var Va = { tipo: "emenda-pilar", pecas: [ya, za, String(Aa)], tipologia: "viga-continua-cabeca", nome: "Emenda sobre o pilar — chapa de cabeça", aDimensionar: Ta, rotulo: "Emenda sobre o pilar " + Aa };
la.ligacoes.push(Va);
return { ok: true, item: Va };
}
Object.keys(na).forEach(function (ya) {
la.ops.forEach(function (za) { if (za.caixa && String(za.id) === ya && za.caixa.metal && za.caixa.metal.cria && za.caixa.metal.cria.vp) za.caixa.metal.cria.vp.pend = l(na[ya]); });
});
la.ok = la.vigas.length > 0;
var wa = la.emendas.length, xa = la.ligacoes.filter(function (ya) { return !ya.pendente; }).length;
la.resumo = la.vigas.length + " viga(s)" + (ba.modo === "continua" ? " contínua(s)" : " entre pilares") + ", " + xa + " ligação(ões) parafusada(s)" + (wa ? ", " + wa + " emenda(s)" : "") +
(la.aDimensionar ? " — " + la.aDimensionar + " A DIMENSIONAR" : "") + (ba.existentes ? "; " + ba.existentes + " vão(s) já tinham viga" : "") + (la.pendentes.length ? "; " + la.pendentes.length + " pendência(s)" : "") + ".";
if (la.emendas.some(function (ya) { return ya.tipo === "pilar"; })) la.avisos.push("Nas emendas sobre o pilar a viga deixa de ser contínua: no cálculo as duas vigas ficam biapoiadas naquele apoio.");
return la;
}
var $ = {
FOLGA: x, GAP_EMENDA: y, MAX_PADRAO: z, MAX_RAPIDOS: A, TOL_ALINH: B, T_CABECA: C, FRAC_EMENDA: D,
pilares: H, pilarDe: G, face: J, naLinha: L, existentes: M, cobre: N, dividirSeg: O, pares: V,
planoLinha: T, planoGrade: W, previa: Y, executar: _, opcoesPeca: X, perfilDe: P
};
a.MetalVigasPilares = $;
if (typeof module !== "undefined" && module.exports) module.exports = $;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
