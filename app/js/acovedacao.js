/*RA:7520e00a795e6307e2df9f3a4a6db5ac:05e78b2f240b771c9c417f921f1cf354*/
(function (a) {
"use strict";
function b(Z, _) { if (a[Z]) return a[Z]; if (typeof require === "function") { try { return require(_); } catch ($) {} } return null; }
function c() { return b("AcoFechamentos", "./acofechamentos.js"); }
function d() { return b("BimMetal", "./metalpeca.js"); }
function e() { return b("BimMetalPlanif", "./metalplanif.js"); }
function f(Z, _) { if (Z == null || Z === "") return _; var $ = Number(String(Z).replace(",", ".")); return isFinite($) ? $ : _; }
function g(Z) { return Array.isArray(Z) ? Z : []; }
function h(Z) { return Math.round(Z * 1e6) / 1e6; }
function i(Z) { return Math.round(Z * 1e4) / 1e4; }
function j(Z, _, $) { return Math.max(_, Math.min($, Z)); }
function k(Z, _) { if (Z == null || !isFinite(Z)) return "—"; _ = _ == null ? 2 : _; return (Math.round(Z * Math.pow(10, _)) / Math.pow(10, _)).toFixed(_).replace(".", ","); }
function l(Z, _) { return [Z[0] + _[0], Z[1] + _[1], Z[2] + _[2]]; }
function m(Z, _) { return [Z[0] - _[0], Z[1] - _[1], Z[2] - _[2]]; }
function n(Z, _) { return [Z[0] * _, Z[1] * _, Z[2] * _]; }
function o(Z, _) { return Z[0] * _[0] + Z[1] * _[1] + Z[2] * _[2]; }
function p(Z, _) { return [Z[1] * _[2] - Z[2] * _[1], Z[2] * _[0] - Z[0] * _[2], Z[0] * _[1] - Z[1] * _[0]]; }
function q(Z) { return Math.sqrt(o(Z, Z)); }
function r(Z) { var _ = q(Z) || 1; return [Z[0] / _, Z[1] / _, Z[2] / _]; }
function s(Z) { var _ = 0; for (var $ = 0; $ < Z.length; $++) { var aa = Z[$], ba = Z[($ + 1) % Z.length]; _ += aa[0] * ba[1] - ba[0] * aa[1]; } return _ / 2; }
var t = 0.01;
var u = 0.00980665;
var v = {
beiral: 0.30,
beiralOitao: 0.20,
alturaAlvenaria: 3.0,
cumeeiraAba: 0.25, rufoAba: 0.15, rufoQueda: 0.10, contraAba: 0.10, contraQueda: 0.08,
cantoAba: 0.10, pingAba: 0.02, pingQueda: 0.05, calhaLargura: 0.30, calhaAltura: 0.15,
chapaAcessorio: 0.0005,
trechoMax: 12
};
var w = ["esquerda", "direita", "frente", "fundo"];
var x = { esquerda: "lateral esquerda", direita: "lateral direita", frente: "oitão da frente", fundo: "oitão do fundo" };
function y(Z) { return String((Z && (Z.grupo || Z.tipo)) || ""); }
function z(Z) {
var _ = c(); if (!_ || !Z) return null;
var $ = _.telha ? _.telha(String(Z)) : null; if (!$) return null;
if (_.TIPOS_TELHA && !_.TIPOS_TELHA[$.grupo]) return null;
var aa = (_.peso && _.peso($.id)) || {}, ba = f(aa.valor, null);
var ca = f($.alturaOnda, null), da = f($.espessura, null), ea = f($.isolante, null), fa = f($.larguraUtil, null);
var ga = (ca != null ? ca / 1000 : 0) + (ea != null ? ea / 1000 : 0);
if (!(ga > 0) && da != null) ga = da / 1000;
var ha = y($);
return { id: $.id, nome: _.nome ? _.nome($) : $.id, grupo: ha, fabricante: $.fabricante || "", modelo: $.modelo || "",
larguraUtil: fa, alturaOnda: ca, espessura: da, isolante: ea, peso: ba, origemPeso: aa.origem || "", textoPeso: aa.texto || "",
fonte: _.fonte ? _.fonte($) : "", inclMin: f($.inclMin, null),
tDesenho: h(Math.max(ga || 0, 0.003)), tDoCatalogo: ga >= 0.003,
textura: ha === "fibrocimento" || /fibrocimento/.test($.id) ? "telha_fibrocimento" : "telha_metalica" };
}
function A(Z) {
var _ = c(); if (!_ || !Z) return null;
var $ = _.parede ? _.parede(String(Z)) : null; if (!$ || (_.TIPOS_TELHA && _.TIPOS_TELHA[$.grupo])) return null;
var aa = f($.espessura, null);
return { id: $.id, nome: _.nome ? _.nome($) : $.id, grupo: y($), espessura: aa != null ? h(aa / 1000) : null, peso: f($.peso, null), fonte: _.fonte ? _.fonte($) : "",
textura: /ceram/.test(String($.grupo)) ? "bloco_ceramico_furado" : (/premoldado|painel/.test(String($.grupo)) ? "concreto_liso_claro" : "bloco_concreto") };
}
function B() { var Z = c(); return Z && Z.PADRAO_TELHA ? Z.PADRAO_TELHA : null; }
function C(Z, _) { var $ = c(), aa = ($ && $.PADRAO_PAREDE) || {}; if (Z === "premoldado") return aa.premoldado || null; return aa[_] || aa["vedacao-concreto"] || null; }
function D(Z) {
var _ = Z.ua, $ = Z.ub, aa = Z.v0, ba = Z.topo, ca = g(Z.quebras);
function da(la, ma) { var na = Math.min(ba(la), ba(ma)); ca.forEach(function (oa) { if (oa > la && oa < ma) na = Math.min(na, ba(oa)); }); return na; }
var ea = [], fa = [];
g(Z.vaos).forEach(function (la) {
var ma = Math.max(_, f(la.s0, 0)), na = Math.min($, f(la.s1, 0)), oa = f(la.b, 0), pa = oa + f(la.h, 0);
if (!(na - ma > t) || !(pa > aa + t)) return;
if (oa <= aa + t) ea.push({ s0: ma, s1: na, t: pa }); else fa.push({ s0: ma, s1: na, b: oa, t: pa });
});
ea.sort(function (la, ma) { return la.s0 - ma.s0; });
var ga = [];
ea.forEach(function (la) { var ma = ga[ga.length - 1]; if (ma && la.s0 <= ma.s1 + t) { ma.s1 = Math.max(ma.s1, la.s1); ma.t = Math.max(ma.t, la.t); } else ga.push({ s0: la.s0, s1: la.s1, t: la.t }); });
var ha = ga.filter(function (la) { return la.t >= da(la.s0, la.s1) - t; }), ia = ga.filter(function (la) { return la.t < da(la.s0, la.s1) - t; });
var ja = [], ka = _;
ha.forEach(function (la) { if (la.s0 - ka > t) ja.push([ka, la.s0]); ka = Math.max(ka, la.s1); });
if ($ - ka > t) ja.push([ka, $]);
return ja.map(function (la) {
var ma = la[0], na = la[1], oa = [], pa = ma;
var qa = ia.filter(function (ua) { return ua.s1 > ma + t && ua.s0 < na - t; }).map(function (ua) { return { s0: Math.max(ma, ua.s0), s1: Math.min(na, ua.s1), t: ua.t }; });
if (qa.length && qa[0].s0 <= ma + t) {
var ra = qa.shift(); oa.push([ma, ra.t]);
if (ra.s1 >= na - t) { oa.push([na, ra.t]); pa = na; } else { oa.push([ra.s1, ra.t]); oa.push([ra.s1, aa]); pa = ra.s1; }
} else oa.push([ma, aa]);
qa.forEach(function (ua) {
oa.push([ua.s0, aa]); oa.push([ua.s0, ua.t]);
if (ua.s1 >= na - t) { oa.push([na, ua.t]); pa = na; } else { oa.push([ua.s1, ua.t]); oa.push([ua.s1, aa]); pa = ua.s1; }
});
if (pa < na - t) oa.push([na, aa]);
oa.push([na, ba(na)]);
ca.filter(function (ua) { return ua > ma + t && ua < na - t; }).sort(function (ua, va) { return va - ua; }).forEach(function (ua) { oa.push([ua, ba(ua)]); });
oa.push([ma, ba(ma)]);
var sa = []; oa.forEach(function (ua) { var va = sa[sa.length - 1]; if (!va || Math.abs(va[0] - ua[0]) > 1e-9 || Math.abs(va[1] - ua[1]) > 1e-9) sa.push([h(ua[0]), h(ua[1])]); });
if (sa.length > 1 && Math.abs(sa[0][0] - sa[sa.length - 1][0]) < 1e-9 && Math.abs(sa[0][1] - sa[sa.length - 1][1]) < 1e-9) sa.pop();
var ta = fa.filter(function (ua) { return ua.s0 >= ma - t && ua.s1 <= na + t; }).map(function (ua) {
var va = Math.max(ma + t, ua.s0), wa = Math.min(na - t, ua.s1), xa = Math.min(ua.t, da(va, wa) - t);
if (!(wa - va > t) || !(xa - ua.b > t)) return null;
return [[h(va), h(ua.b)], [h(va), h(xa)], [h(wa), h(xa)], [h(wa), h(ua.b)]];
}).filter(Boolean);
return { C: sa, F: ta };
}).filter(function (la) { return la.C.length >= 3 && Math.abs(s(la.C)) > 1e-4; });
}
function E(Z) { var _ = Math.abs(s(Z.C)); g(Z.F).forEach(function ($) { _ -= Math.abs(s($)); }); return _; }
function F(Z, _, $, aa) {
var ba = r(m(aa, n($, o(aa, $)))), ca = r(p(ba, $)), da = Z[0];
function ea(fa) { var ga = m(fa, da); return [h(o(ga, ca)), h(o(ga, ba))]; }
return { origem: da.map(h), ex: ca.map(h), ey: ba.map(h), contorno: Z.map(ea), recortes: g(_).map(function (fa) { return fa.map(ea); }) };
}
function G(Z, _) {
var $ = e(), aa = $ && $.secao ? $.secao({ forma: "dobrada", pts: Z, t: _, ri: _ }) : null;
if (aa && aa.ok && aa.centro) return aa.centro;
var ba = Z.map(function (da) { return da[0]; }), ca = Z.map(function (da) { return da[1]; });
return [(Math.min.apply(null, ba) + Math.max.apply(null, ba)) / 2, (Math.min.apply(null, ca) + Math.max.apply(null, ca)) / 2];
}
function H(Z, _, $, aa, ba, ca) {
var da = m(_, Z), ea = q(da); if (!(ea > t)) return [];
var fa = r(da), ga = r(m($, n(fa, o($, fa)))), ha = p(fa, ga), ia = G(aa, ba);
var ja = Math.max(1, Math.ceil(ea / f(ca, v.trechoMax) - 1e-9)), ka = ea / ja, la = [];
for (var ma = 0; ma < ja; ma++) {
var na = l(Z, n(fa, ma * ka)), oa = l(l(na, n(ha, ia[0])), n(ga, ia[1]));
la.push({ dobrada: { origem: oa.map(h), ex: fa.map(h), ey: ga.map(h), pts: aa.map(function (pa) { return [h(pa[0]), h(pa[1])]; }), t: ba, ri: ba, L: h(ka) } });
}
return la;
}
function I(Z, _, $, aa) {
var ba = g(aa).filter(function (ea) { var fa = f(ea.b, 0), ga = fa + f(ea.h, 0); return fa <= $ + t && ga >= $ - t; }).map(function (ea) { return [Math.max(Z, f(ea.s0, 0)), Math.min(_, f(ea.s1, 0))]; }).filter(function (ea) { return ea[1] - ea[0] > t; });
ba.sort(function (ea, fa) { return ea[0] - fa[0]; });
var ca = [], da = Z; ba.forEach(function (ea) { if (ea[0] - da > t) ca.push([da, ea[0]]); da = Math.max(da, ea[1]); }); if (_ - da > t) ca.push([da, _]);
return ca;
}
function J(Z) {
var _ = String((Z && Z.tipo) || "aberto").toLowerCase();
if (/misto/.test(_)) return "misto";
if (/^telha|trapez|sanduiche/.test(_)) return "telha";
if (/pre.?moldado|premoldado/.test(_)) return "premoldado";
if (/alvenaria|bloco/.test(_)) return "alvenaria";
return "aberto";
}
function K(Z, _, $, aa, ba, ca) {
var da = _.C.map(function (na) { return $(na[0], na[1]); }), ea = g(_.F).map(function (na) { return na.map(function (oa) { return $(oa[0], oa[1]); }); });
var fa = F(da, ea, aa, ba); fa.t = h(ca);
var ga = E(_), ha = {};
Object.keys(Z).forEach(function (na) { ha[na] = Z[na]; });
ha.chapa = fa; ha.area = i(ga);
var ia = ha.telha ? ha.telha.peso : (ha.parede ? ha.parede.peso : null);
ha.peso = ia != null ? i(ga * ia) : null; ha.massa = ia != null ? i(ga * ia / u) : null;
var ja = _.C.map(function (na) { return na[0]; }), ka = _.C.map(function (na) { return na[1]; });
var la = Math.max.apply(null, ja) - Math.min.apply(null, ja), ma = Math.max.apply(null, ka) - Math.min.apply(null, ka);
if (ha.telha && ha.telha.larguraUtil > 0) { ha.modulo = ha.telha.larguraUtil; ha.nPecas = Math.ceil(la / ha.telha.larguraUtil - 1e-6); ha.comprimentoPeca = i(ma); }
return ha;
}
function L(Z) { return Z ? { id: Z.id, nome: Z.nome, peso: Z.peso, origemPeso: Z.origemPeso, textoPeso: Z.textoPeso, fonte: Z.fonte, larguraUtil: Z.larguraUtil, alturaOnda: Z.alturaOnda, espessura: Z.espessura, isolante: Z.isolante, tDesenho: Z.tDesenho, tDoCatalogo: Z.tDoCatalogo } : null; }
function M(Z) { return Z ? { id: Z.id, nome: Z.nome, peso: Z.peso, espessura: Z.espessura, fonte: Z.fonte } : null; }
function N(Z) {
Z = Z || {};
var _ = {}; Object.keys(v).forEach(function (Ra) { _[Ra] = Z.partida && Z.partida[Ra] != null ? f(Z.partida[Ra], v[Ra]) : v[Ra]; });
var $ = [], aa = [];
var ba = f(Z.vao, 0), ca = f(Z.comprimento, 0), da = f(Z.peDireito, 0), ea = f(Z.inclinacao, 0), fa = ea / 100, ga = f(Z.base, 0), ha = f(Z.x0, 0), ia = f(Z.z0, 0), ja = f(Z.aguas, 2) === 1 ? 1 : 2;
if (!(ba > 0 && ca > 0 && da > 0) || !(fa >= 0)) return { ok: false, motivo: "Geometria do galpão incompleta (vão, comprimento, pé-direito e inclinação).", pecas: [], quantidades: T([]), avisos: [] };
var ka = Math.atan(fa), la = Math.cos(ka), ma = Math.sin(ka);
var na = Z.apoio || {}, oa = Math.max(0, f(na.telha, 0)), pa = na.lateral || {}, qa = na.oitao || {};
var ra = { esquerda: Math.max(0, f(pa.esquerda, 0)), direita: Math.max(0, f(pa.direita, 0)) }, sa = { frente: Math.max(0, f(qa.frente, 0)), fundo: Math.max(0, f(qa.fundo, 0)) };
var ta = Math.max(0, f(Z.beiral, _.beiral)), ua = Math.max(0, f(Z.beiralOitao, _.beiralOitao));
var va = !Z.cobertura || Z.cobertura.tipo === "sem" || Z.cobertura.telhaId === null;
var wa = va ? null : z(Z.cobertura.telhaId || B());
if (!va && !wa) $.push("Cobertura: a telha " + (Z.cobertura.telhaId || "?") + " não está no catálogo — a cobertura não foi desenhada.");
var xa = {};
w.forEach(function (Ra) {
var Sa = (Z.faces || {})[Ra] || {}, Ta = J(Sa), Ua = { tipo: Ta, vaos: [] };
if (Ta === "telha" || Ta === "misto") { Ua.telha = z(Sa.telhaId || (wa && wa.id) || B()); if (!Ua.telha) { $.push(x[Ra] + ": telha do fechamento fora do catálogo — a face não foi desenhada."); Ua.tipo = "aberto"; } }
if (Ta === "misto" || Ta === "alvenaria" || Ta === "premoldado") {
Ua.parede = A(Sa.paredeId || C(Ta, Sa.bloco));
if (!Ua.parede || !(Ua.parede.espessura > 0)) { $.push(x[Ra] + ": a parede não está no catálogo — a alvenaria não foi desenhada."); Ua.parede = null; if (Ta !== "misto") Ua.tipo = "aberto"; }
}
Ua.h = Ta === "misto" ? j(f(Sa.alturaAlvenaria, _.alturaAlvenaria), 0, da) : 0;
Ua.vaos = g(Sa.aberturas).map(function (Va) { return Va ? { s0: f(Va.s0, 0), s1: f(Va.s1, 0), b: f(Va.base, 0), h: f(Va.altura, 0) } : null; }).filter(function (Va) { return Va && Va.s1 - Va.s0 > t && Va.h > t; });
xa[Ra] = Ua;
});
function ya(Ra) { var Sa = xa[Ra]; if (Sa.tipo === "aberto") return 0; return Math.max(Sa.telha && Sa.tipo !== "alvenaria" && Sa.tipo !== "premoldado" ? Sa.telha.tDesenho : 0, Sa.parede ? Sa.parede.espessura : 0); }
function za(Ra, Sa, Ta) { return [ha + Ra, Sa, ia + Ta]; }
function Aa(Ra) { return ja === 2 ? Math.min(Ra, ba - Ra) : Ra; }
function Ba(Ra) { return da + fa * Aa(Ra) + oa / la; }
var Ca = _.chapaAcessorio;
function Da(Ra, Sa, Ta, Ua, Va, Wa, Xa) {
return { chave: Ra, papel: Sa, nome: Sa + (Ta ? " — " + (x[Ta] || Ta) : ""), categoria: Ua, desenho: Va, ifc: Xa || "IFCCOVERING", ifcTipo: Wa, face: Ta || "cobertura",
material: "rufo", textura: "", acimaSempre: Va === "IFCROOF", partida: true };
}
function Ea(Ra, Sa, Ta, Ua, Va) { H(Sa, Ta, Ua, Va, Ca, _.trechoMax).forEach(function (Wa, Xa) { var Ya = {}; Object.keys(Ra).forEach(function (Za) { Ya[Za] = Ra[Za]; }); Ya.chave = Ra.chave + "-" + Xa; Ya.dobrada = Wa.dobrada; Ya.comprimento = i(Wa.dobrada.L); aa.push(Ya); }); }
var Fa = {};
w.forEach(function (Ra) {
var Sa = xa[Ra]; if (Sa.tipo === "aberto") return;
var Ta = Ra === "esquerda" || Ra === "direita", Ua;
if (Ta) {
var Va = Ra === "esquerda", Wa = Va ? -ra.esquerda : ba + ra.direita, Xa = Ba(Wa);
Ua = { ua: -sa.frente, ub: ca + sa.fundo, topo: function () { return Xa; }, quebras: [], n: [Va ? -1 : 1, 0, 0], P: function (db, eb) { return za(Wa, ga + eb, db); }, xF: Wa };
} else {
var Ya = Ra === "frente", Za = Ya ? -sa.frente : ca + sa.fundo;
Ua = { ua: -(ra.esquerda + ya("esquerda")), ub: ba + ra.direita + ya("direita"), topo: Ba, quebras: ja === 2 ? [ba / 2] : [], n: [0, 0, Ya ? -1 : 1], P: function (db, eb) { return za(db, ga + eb, Za); }, zF: Za };
}
Fa[Ra] = Ua;
var _a = { face: Ra, acimaSempre: false };
if (Sa.parede && (Sa.tipo === "misto" || Sa.tipo === "alvenaria" || Sa.tipo === "premoldado")) {
var $a = Sa.tipo === "misto" ? Sa.h : null;
D({ ua: Ua.ua, ub: Ua.ub, v0: 0, topo: $a != null ? function () { return $a; } : Ua.topo, quebras: $a != null ? [] : Ua.quebras, vaos: Sa.vaos }).forEach(function (db, eb) {
var fb = Sa.tipo === "premoldado", gb = { chave: "alv-" + Ra + "-" + eb, papel: fb ? "Painel pré-moldado" : "Alvenaria", nome: (fb ? "Painel pré-moldado" : "Alvenaria") + " — " + x[Ra], categoria: "paredes", desenho: "IFCWALL", ifc: "IFCWALL", ifcTipo: fb ? "ELEMENTEDWALL" : "SOLIDWALL",
material: fb ? "concreto" : "alvenaria", textura: Sa.parede.textura, parede: M(Sa.parede) };
Object.keys(_a).forEach(function (hb) { gb[hb] = _a[hb]; });
aa.push(K(gb, db, Ua.P, Ua.n, [0, 1, 0], Sa.parede.espessura));
});
}
if (Sa.telha && (Sa.tipo === "telha" || Sa.tipo === "misto")) {
D({ ua: Ua.ua, ub: Ua.ub, v0: Sa.h, topo: Ua.topo, quebras: Ua.quebras, vaos: Sa.vaos }).forEach(function (db, eb) {
var fb = { chave: "fech-" + Ra + "-" + eb, papel: "Telha de fechamento", nome: "Telha de fechamento — " + x[Ra], categoria: "paredes", desenho: "IFCWALL", ifc: "IFCCOVERING", ifcTipo: "CLADDING",
material: "telha", textura: Sa.telha.textura, telha: L(Sa.telha) };
Object.keys(_a).forEach(function (gb) { fb[gb] = _a[gb]; });
aa.push(K(fb, db, Ua.P, Ua.n, [0, 1, 0], Sa.telha.tDesenho));
});
if (Sa.tipo === "misto" && Sa.parede && Sa.h > t) {
var ab = Ua.n, bb = Sa.parede.espessura, cb = Sa.telha.tDesenho;
I(Ua.ua, Ua.ub, Sa.h, Sa.vaos).forEach(function (db, eb) {
var fb = l(Ua.P(db[0], Sa.h), n(ab, bb)), gb = l(Ua.P(db[1], Sa.h), n(ab, bb));
var hb = r(m(gb, fb)), ib = [0, 1, 0], jb = o(p(hb, ib), ab) >= 0 ? 1 : -1;
Ea(Da("ping-" + Ra + "-" + eb, "Rufo de transição (pingadeira)", Ra, "paredes", "IFCWALL", "MOLDING"), fb, gb, ib,
[[-jb * (bb - cb), Ca / 2], [jb * _.pingAba, Ca / 2], [jb * _.pingAba, Ca / 2 - _.pingQueda]]);
});
}
}
});
var Ga = [];
if (wa) {
var Ha = wa.tDesenho, Ia = ra.esquerda + ya("esquerda") + ta, Ja = ra.direita + ya("direita") + ta;
var Ka = -(sa.frente + ya("frente") + ua), La = ca + sa.fundo + ya("fundo") + ua, Ma = La - Ka;
Ga = ja === 2 ? [{ lado: "esquerda", x0: -Ia, x1: ba / 2 }, { lado: "direita", x0: ba + Ja, x1: ba / 2 }] : [{ lado: "unica", x0: -Ia, x1: ba + Ja }];
if (wa.inclMin != null && ea + 1e-9 < wa.inclMin) $.push("Cobertura: a " + wa.nome + " pede inclinação mínima de " + k(wa.inclMin, 1) + " % (o telhado tem " + k(ea, 1) + " %) — " + (wa.fonte || "catálogo") + ".");
Ga.forEach(function (Ra) {
var Sa = Ra.x1 > Ra.x0 ? 1 : -1, Ta = r([Sa * la, ma, 0]), Ua = r([-Sa * ma, la, 0]);
var Va = function ($a, ab) { return za($a, ga + Ba($a), ab); }, Wa = Math.abs(Ra.x1 - Ra.x0) / la;
var Xa = [Va(Ra.x0, Ka), Va(Ra.x0, La), Va(Ra.x1, La), Va(Ra.x1, Ka)], Ya = F(Xa, [], Ua, Ta); Ya.t = h(Ha);
var Za = Ma * Wa, _a = { chave: "cob-" + Ra.lado, papel: "Telha de cobertura", nome: "Telha de cobertura — água " + (Ra.lado === "unica" ? "única" : Ra.lado), categoria: "coberturas", desenho: "IFCROOF", ifc: "IFCCOVERING", ifcTipo: "ROOFING",
face: "cobertura", material: "telha", textura: wa.textura, acimaSempre: true, telha: L(wa), chapa: Ya, area: i(Za),
peso: wa.peso != null ? i(Za * wa.peso) : null, massa: wa.peso != null ? i(Za * wa.peso / u) : null };
if (wa.larguraUtil > 0) { _a.modulo = wa.larguraUtil; _a.nPecas = Math.ceil(Ma / wa.larguraUtil - 1e-6); _a.comprimentoPeca = i(Wa); }
Ra.d = Ta; Ra.n = Ua; Ra.Lv = Wa; Ra.Pb = Va;
aa.push(_a);
});
if (wa.peso == null) $.push("Cobertura: a " + wa.nome + " não tem peso no catálogo — a peça fica sem peso.");
if (!(wa.larguraUtil > 0)) $.push("Cobertura: a " + wa.nome + " não traz a largura útil no catálogo — sem o número de telhas nem as juntas no desenho.");
$.push("Telha inteira do beiral à cumeeira (" + k(Ga[0].Lv, 2) + " m na água): o catálogo não traz o comprimento máximo de peça nem o transpasse longitudinal — confirme com o fabricante (o transpasse lateral já está na largura útil).");
if (ja === 2) {
var Na = ga + Ba(ba / 2) + Ha / la, Oa = _.cumeeiraAba;
Ea(Da("cumeeira", "Cumeeira", null, "coberturas", "IFCROOF", "ROOFING"), za(ba / 2, Na, Ka), za(ba / 2, Na, La), [0, 1, 0],
[[Oa * la, -Oa * ma + Ca / 2], [0, Ca / 2], [-Oa * la, -Oa * ma + Ca / 2]]);
}
["frente", "fundo"].forEach(function (Ra) {
var Sa = Ra === "frente" ? Ka : La, Ta = [0, 0, Ra === "frente" ? 1 : -1];
Ga.forEach(function (Ua) {
var Va = Ua.Pb(Ua.x0, Sa), Wa = Ua.Pb(Ua.x1, Sa), Xa = p(Ua.d, Ua.n), Ya = o(Xa, Ta) >= 0 ? 1 : -1;
Ea(Da("rufo-" + Ra + "-" + Ua.lado, "Rufo de empena", Ra, "coberturas", "IFCROOF", "MOLDING"), Va, Wa, Ua.n,
[[Ya * _.rufoAba, Ha + Ca / 2], [-Ya * Ca / 2, Ha + Ca / 2], [-Ya * Ca / 2, Ha - _.rufoQueda]]);
});
});
if (Z.calha) {
var Pa = ja === 2 ? ["esquerda", "direita"] : ["esquerda"];
Pa.forEach(function (Ra) {
var Sa = Ra === "esquerda" ? -Ia : ba + Ja, Ta = [Ra === "esquerda" ? -1 : 1, 0, 0], Ua = ga + Ba(Sa) - 0.02;
var Va = za(Sa, Ua, Ka), Wa = za(Sa, Ua, La), Xa = r(m(Wa, Va)), Ya = o(p(Xa, [0, 1, 0]), Ta) >= 0 ? 1 : -1, Za = _.calhaLargura / 2;
Ea(Da("calha-" + Ra, "Calha", null, "coberturas", "IFCROOF", "GUTTER", "IFCPIPESEGMENT"), Va, Wa, [0, 1, 0],
[[-Ya * Za, 0], [-Ya * Za, -_.calhaAltura], [Ya * Za, -_.calhaAltura], [Ya * Za, 0]]);
});
$.push("Calha: seção de partida (" + k(_.calhaLargura * 100, 0) + " × " + k(_.calhaAltura * 100, 0) + " cm) só para o desenho — a seção é do projeto de águas pluviais (NBR 10844).");
}
}
if (wa) w.forEach(function (Ra) {
var Sa = xa[Ra], Ta = Fa[Ra]; if (!Ta || Sa.tipo === "aberto") return;
var Ua = ya(Ra), Va = Ta.n, Wa = Ra === "esquerda" || Ra === "direita";
if (Wa) {
var Xa = Ta.topo(), Ya = l(Ta.P(Ta.ua, Xa), n(Va, Ua)), Za = l(Ta.P(Ta.ub, Xa), n(Va, Ua)), _a = r(m(Za, Ya)), $a = o(p(_a, [0, 1, 0]), Va) >= 0 ? 1 : -1;
Ea(Da("contra-" + Ra, "Contra-rufo", Ra, "paredes", "IFCWALL", "MOLDING"), Ya, Za, [0, 1, 0], [[0, -_.contraAba], [0, 0], [$a * _.contraQueda, 0]]);
} else {
var ab = ja === 2 ? [[Ta.ua, ba / 2], [Ta.ub, ba / 2]] : [[Ta.ua, Ta.ub]];
ab.forEach(function (bb, cb) {
var db = l(Ta.P(bb[0], Ta.topo(bb[0])), n(Va, Ua)), eb = l(Ta.P(bb[1], Ta.topo(bb[1])), n(Va, Ua)), fb = r(m(eb, db));
var gb = r(m([0, 1, 0], n(fb, o([0, 1, 0], fb)))), hb = o(p(fb, gb), Va) >= 0 ? 1 : -1;
Ea(Da("contra-" + Ra + "-" + cb, "Contra-rufo", Ra, "paredes", "IFCWALL", "MOLDING"), db, eb, gb, [[0, -_.contraAba], [0, 0], [hb * _.contraQueda, 0]]);
});
}
});
[["esquerda", "frente"], ["esquerda", "fundo"], ["direita", "frente"], ["direita", "fundo"]].forEach(function (Ra) {
var Sa = xa[Ra[0]], Ta = xa[Ra[1]], Ua = Fa[Ra[0]], Va = Fa[Ra[1]];
if (!Ua || !Va || !Sa.telha || !Ta.telha || Sa.tipo === "alvenaria" || Ta.tipo === "alvenaria" || Sa.tipo === "premoldado" || Ta.tipo === "premoldado") return;
var Wa = Va.ua === undefined ? 0 : (Ra[0] === "esquerda" ? Va.ua : Va.ub), Xa = Va.zF + Va.n[2] * ya(Ra[1]);
var Ya = ga + Math.max(Sa.h, Ta.h), Za = ga + Math.min(Ua.topo(), Va.topo(Wa)); if (!(Za - Ya > 0.1)) return;
var _a = Ua.n, $a = Va.n, ab = za(Wa, Ya, Xa), bb = za(Wa, Za, Xa), cb = p([0, 1, 0], $a), db = o(cb, _a) >= 0 ? 1 : -1;
Ea(Da("canto-" + Ra[0] + "-" + Ra[1], "Arremate de canto", Ra[1], "paredes", "IFCWALL", "MOLDING"), ab, bb, $a,
[[-db * _.cantoAba, Ca / 2], [db * Ca / 2, Ca / 2], [db * Ca / 2, Ca / 2 - _.cantoAba]]);
});
var Qa = !aa.length;
return { ok: true, pecas: aa, quantidades: T(aa), avisos: $, vazio: Qa, telhas: { cobertura: L(wa) }, partida: _ };
}
function O(Z, _, $) {
$ = $ || {};
var aa = [], ba = [];
if (!Z || !g(Z.faces).length) return { ok: false, motivo: "A estrutura não tem faces no envoltório.", pecas: [], quantidades: T([]), avisos: [] };
var ca = b("AcoEnvoltorio", "./acoenvoltorio.js"), da = g($.membros), ea = f($.apoio, 0.10), fa = $.afastamento || {};
var ga = {}; da.forEach(function (oa) { ga[oa.id] = oa; });
var ha = (_ && _.faces) || {};
function ia(oa, pa) { return z((pa && pa.telha) || (ca && oa && oa.grupoTelha ? ca.telhaPadrao(oa.grupoTelha) : null) || B()); }
Z.faces.forEach(function (oa, pa) {
if (Z.tipo === "plano" && pa > 0) return;
var qa = ha[oa.id] || {}, ra = ca ? ca.fechamentoDe(qa.tipo) : null, sa = ra ? ra.id : String(qa.tipo || "aberta");
if (!ra || !ra.fechada) return;
var ta = oa.a, ua = oa.b, va = f(oa.L, 0); if (!(va > t)) return;
var wa = [(ua[0] - ta[0]) / va, (ua[1] - ta[1]) / va], xa = [f(oa.normal[0], 0), 0, f(oa.normal[1], 0)], ya = Math.max(0, f(fa[oa.id], 0.10));
var za = f(oa.hBase, 0), Aa = f(oa.hTopo, za + 3);
var Ba = g(oa.membros).map(function (Na) { return ga[Na]; }).filter(function (Na) { return Na && Math.abs(f(Na.X && Na.X[1], 0)) < 0.95; }).map(function (Na) {
function Oa(Pa) { return (Pa[0] - ta[0]) * wa[0] + (Pa[2] - ta[1]) * wa[1]; }
return [Oa(Na.a), Na.a[1], Oa(Na.b), Na.b[1]];
});
var Ca = [0, va]; Ba.forEach(function (Na) { Ca.push(Na[0], Na[2]); });
Ca = Ca.filter(function (Na) { return Na >= -t && Na <= va + t; }).map(function (Na) { return j(Na, 0, va); }).sort(function (Na, Oa) { return Na - Oa; });
function Da(Na) {
var Oa = null;
Ba.forEach(function (Pa) { var Qa = Math.min(Pa[0], Pa[2]), Ra = Math.max(Pa[0], Pa[2]); if (Na < Qa - 1e-6 || Na > Ra + 1e-6) return; var Sa = Ra - Qa > 1e-9 ? (Na - Pa[0]) / (Pa[2] - Pa[0]) : 0, Ta = Pa[1] + (Pa[3] - Pa[1]) * Sa; if (Oa == null || Ta > Oa) Oa = Ta; });
return Oa == null ? Aa : Oa;
}
function Ea(Na) { return Da(Na) - za; }
var Fa = function (Na, Oa) { return [ta[0] + wa[0] * Na + xa[0] * ya, za + Oa, ta[1] + wa[1] * Na + xa[2] * ya]; };
var Ga = sa === "misto", Ha = sa === "alvenaria", Ia = sa === "pre-moldado", Ja = (Ga || Ha) ? j(f(qa.h, oa.altura), 0, Aa - za) : 0;
var Ka = (sa === "telha-trapezoidal" || sa === "telha-sanduiche" || Ga) ? ia(ra, qa) : null;
var La = (Ga || Ha || Ia) ? A(C(Ia ? "premoldado" : "alvenaria", "vedacao-concreto")) : null;
var Ma = oa.nome || ("face " + (pa + 1));
if (La && La.espessura > 0) {
D({ ua: 0, ub: va, v0: 0, topo: (Ga || Ha) ? function () { return Ja; } : Ea, quebras: (Ga || Ha) ? [] : Ca, vaos: [] }).forEach(function (Na, Oa) {
aa.push(K({ chave: "alv-" + oa.id + "-" + Oa, papel: Ia ? "Painel pré-moldado" : "Alvenaria", nome: (Ia ? "Painel pré-moldado" : "Alvenaria") + " — " + Ma, categoria: "paredes", desenho: "IFCWALL", ifc: "IFCWALL", ifcTipo: Ia ? "ELEMENTEDWALL" : "SOLIDWALL",
face: oa.id, material: Ia ? "concreto" : "alvenaria", textura: La.textura, acimaSempre: false, parede: M(La) }, Na, Fa, xa, [0, 1, 0], La.espessura));
});
if (Ha && Ja < Aa - za - t) ba.push(Ma + ": alvenaria até " + k(Ja, 2) + " m e aberta acima (o fechamento escolhido).");
}
if (Ka) {
D({ ua: 0, ub: va, v0: Ja, topo: Ea, quebras: Ca, vaos: [] }).forEach(function (Na, Oa) {
aa.push(K({ chave: "fech-" + oa.id + "-" + Oa, papel: "Telha de fechamento", nome: "Telha de fechamento — " + Ma, categoria: "paredes", desenho: "IFCWALL", ifc: "IFCCOVERING", ifcTipo: "CLADDING",
face: oa.id, material: "telha", textura: Ka.textura, acimaSempre: false, telha: L(Ka) }, Na, Fa, xa, [0, 1, 0], Ka.tDesenho));
});
}
});
var ja = ca ? ca.coberturaDe(_ && _.cobertura && _.cobertura.tipo) : { id: "sem" };
if (ja.id !== "sem" && Z.cobertura && g(Z.contorno).length >= 3) {
var ka = z((_.cobertura && _.cobertura.telha) || (ca ? ca.telhaPadrao(ja.grupoTelha) : null) || B());
if (!ka) ba.push("Cobertura: telha fora do catálogo — não desenhada.");
else {
var la = Z.contorno.map(function (oa) { return [oa[0], oa[1]]; }), ma = Math.max(0, f($.beiral, 0));
if (ma > 0) la = S(la, ma);
var na = [];
if (Z.cobertura.tipo === "plana") na.push({ A: 0, B: 0, C: f(Z.cobertura.cota, 0) });
else na = P(g(Z.cobertura.vigas).map(function (oa) { return da.filter(function (pa) { return String(pa.peca) === String(oa); }); }).reduce(function (oa, pa) { return oa.concat(pa); }, []));
if (!na.length) ba.push("Cobertura: não deu para tirar o plano do telhado das vigas do topo — não desenhada.");
na.forEach(function (oa, pa) {
var qa = la.slice();
na.forEach(function (Ba, Ca) { if (Ca !== pa) qa = R(qa, oa, Ba); });
if (qa.length < 3 || Math.abs(s(qa)) < 0.01) return;
if (s(qa) < 0) qa.reverse();
var ra = r([-oa.A, 1, -oa.B]), sa = ra[1], ta = Math.sqrt(oa.A * oa.A + oa.B * oa.B);
var ua = ta > 1e-6 ? r([oa.A / ta, (oa.A * oa.A + oa.B * oa.B) / ta, oa.B / ta]) : [0, 0, -1];
var va = qa.map(function (Ba) { return [Ba[0], oa.A * Ba[0] + oa.B * Ba[1] + oa.C + ea / sa, Ba[1]]; }), wa = F(va, [], ra, ua); wa.t = h(ka.tDesenho);
var xa = Math.abs(s(wa.contorno)), ya = { chave: "cob-" + pa, papel: "Telha de cobertura", nome: "Telha de cobertura — água " + (pa + 1), categoria: "coberturas", desenho: "IFCROOF", ifc: "IFCCOVERING", ifcTipo: "ROOFING",
face: "cobertura", material: "telha", textura: ka.textura, acimaSempre: true, telha: L(ka), chapa: wa, area: i(xa),
peso: ka.peso != null ? i(xa * ka.peso) : null, massa: ka.peso != null ? i(xa * ka.peso / u) : null };
if (ka.larguraUtil > 0) { var za = wa.contorno.map(function (Ba) { return Ba[0]; }), Aa = wa.contorno.map(function (Ba) { return Ba[1]; }); ya.modulo = ka.larguraUtil; ya.nPecas = Math.ceil((Math.max.apply(null, za) - Math.min.apply(null, za)) / ka.larguraUtil - 1e-6); ya.comprimentoPeca = i(Math.max.apply(null, Aa) - Math.min.apply(null, Aa)); }
aa.push(ya);
});
}
}
return { ok: true, pecas: aa, quantidades: T(aa), avisos: ba, vazio: !aa.length };
}
function P(Z) {
var _ = [];
Z.forEach(function ($) {
var aa = $.a[1] <= $.b[1] ? $.a : $.b, ba = aa === $.a ? $.b : $.a, ca = ba[0] - aa[0], da = ba[2] - aa[2], ea = Math.sqrt(ca * ca + da * da); if (!(ea > 1e-6)) return;
var fa = [ca / ea, da / ea], ga = _.filter(function (ha) { return ha.s[0] * fa[0] + ha.s[1] * fa[1] > Math.cos(20 * Math.PI / 180); })[0];
if (!ga) { ga = { s: fa, pts: [] }; _.push(ga); }
ga.pts.push($.a, $.b);
});
return _.map(function ($) { return Q($.pts, $.s); }).filter(Boolean);
}
function Q(Z, _) {
var $ = Z.length; if ($ < 2) return null;
var aa = 0, ba = 0, ca = 0, da = 0, ea = 0, fa = 0, ga = 0, ha = 0;
Z.forEach(function (ta) { aa += ta[0]; ba += ta[2]; ca += ta[1]; da += ta[0] * ta[0]; ea += ta[2] * ta[2]; fa += ta[0] * ta[2]; ga += ta[0] * ta[1]; ha += ta[2] * ta[1]; });
var ia = [[da, fa, aa], [fa, ea, ba], [aa, ba, $]], ja = [ga, ha, ca];
var ka = function (ta) { return ta[0][0] * (ta[1][1] * ta[2][2] - ta[1][2] * ta[2][1]) - ta[0][1] * (ta[1][0] * ta[2][2] - ta[1][2] * ta[2][0]) + ta[0][2] * (ta[1][0] * ta[2][1] - ta[1][1] * ta[2][0]); };
var la = ka(ia);
if (Math.abs(la) > 1e-9 * Math.max(1, Math.abs(da * ea))) {
var ma = function (ta) { return ia.map(function (ua, va) { var wa = ua.slice(); wa[ta] = ja[va]; return wa; }); };
return { A: ka(ma(0)) / la, B: ka(ma(1)) / la, C: ka(ma(2)) / la };
}
var na = Z.map(function (ta) { return ta[0] * _[0] + ta[2] * _[1]; }), oa = na.reduce(function (ta, ua) { return ta + ua; }, 0) / $, pa = ca / $, qa = 0, ra = 0;
Z.forEach(function (ta, ua) { qa += (na[ua] - oa) * (ta[1] - pa); ra += (na[ua] - oa) * (na[ua] - oa); });
var sa = ra > 1e-12 ? qa / ra : 0;
return { A: sa * _[0], B: sa * _[1], C: pa - sa * oa };
}
function R(Z, _, $) {
function aa(ia, ja) { return (_.A - $.A) * ia + (_.B - $.B) * ja + (_.C - $.C); }
var ba = [];
for (var ca = 0; ca < Z.length; ca++) {
var da = Z[ca], ea = Z[(ca + 1) % Z.length], fa = aa(da[0], da[1]), ga = aa(ea[0], ea[1]);
if (fa <= 1e-9) ba.push(da);
if ((fa < -1e-9 && ga > 1e-9) || (fa > 1e-9 && ga < -1e-9)) { var ha = fa / (fa - ga); ba.push([da[0] + (ea[0] - da[0]) * ha, da[1] + (ea[1] - da[1]) * ha]); }
}
return ba;
}
function S(Z, _) {
if (s(Z) < 0) Z = Z.slice().reverse();
var $ = Z.length, aa = [];
for (var ba = 0; ba < $; ba++) { var ca = Z[ba], da = Z[(ba + 1) % $], ea = da[0] - ca[0], fa = da[1] - ca[1], ga = Math.sqrt(ea * ea + fa * fa) || 1, ha = fa / ga, ia = -ea / ga; aa.push({ p: [ca[0] + ha * _, ca[1] + ia * _], v: [ea, fa] }); }
var ja = [];
for (var ka = 0; ka < $; ka++) {
var la = aa[(ka - 1 + $) % $], ma = aa[ka], na = la.v[0] * ma.v[1] - la.v[1] * ma.v[0];
if (Math.abs(na) < 1e-12) { ja.push(ma.p); continue; }
var oa = ((ma.p[0] - la.p[0]) * ma.v[1] - (ma.p[1] - la.p[1]) * ma.v[0]) / na; ja.push([la.p[0] + la.v[0] * oa, la.p[1] + la.v[1] * oa]);
}
return ja;
}
function T(Z) {
var _ = { porPapel: {}, cobertura: { area: 0, peso: 0, massa: 0, telhas: 0 }, fechamento: { area: 0, peso: 0, massa: 0, telhas: 0, porFace: {} }, paredes: { area: 0, peso: 0, massa: 0 }, lineares: {}, pecas: 0 };
g(Z).forEach(function (aa) {
var ba = aa && aa.vedacao ? aa.vedacao : aa; if (!ba || !ba.papel) return;
_.pecas++;
var ca = _.porPapel[ba.papel] = _.porPapel[ba.papel] || { n: 0, area: 0, peso: 0, massa: 0, comprimento: 0, telhas: 0 };
ca.n++; ca.area += f(ba.area, 0); ca.peso += f(ba.peso, 0); ca.massa += f(ba.massa, 0); ca.comprimento += f(ba.comprimento, 0); ca.telhas += f(ba.nPecas, 0);
if (ba.papel === "Telha de cobertura") { _.cobertura.area += f(ba.area, 0); _.cobertura.peso += f(ba.peso, 0); _.cobertura.massa += f(ba.massa, 0); _.cobertura.telhas += f(ba.nPecas, 0); }
else if (ba.papel === "Telha de fechamento") {
_.fechamento.area += f(ba.area, 0); _.fechamento.peso += f(ba.peso, 0); _.fechamento.massa += f(ba.massa, 0); _.fechamento.telhas += f(ba.nPecas, 0);
var da = _.fechamento.porFace[ba.face] = _.fechamento.porFace[ba.face] || { area: 0, peso: 0 }; da.area += f(ba.area, 0); da.peso += f(ba.peso, 0);
} else if (ba.papel === "Alvenaria" || ba.papel === "Painel pré-moldado") { _.paredes.area += f(ba.area, 0); _.paredes.peso += f(ba.peso, 0); _.paredes.massa += f(ba.massa, 0); }
else if (f(ba.comprimento, 0) > 0) _.lineares[ba.papel] = (_.lineares[ba.papel] || 0) + f(ba.comprimento, 0);
});
function $(aa) { Object.keys(aa).forEach(function (ba) { if (typeof aa[ba] === "number") aa[ba] = i(aa[ba]); else if (aa[ba] && typeof aa[ba] === "object") $(aa[ba]); }); }
$(_);
return _;
}
function U(Z) {
var _ = d(); if (!_) return { erro: "O motor de peças (js/metalpeca.js) não carregou." };
var $;
if (Z.chapa) $ = _.chapa({ origem: Z.chapa.origem, ex: Z.chapa.ex, ey: Z.chapa.ey, t: Z.chapa.t, contorno: Z.chapa.contorno, recortes: Z.chapa.recortes, aco: "-", papel: Z.papel, nome: Z.nome });
else if (Z.dobrada) $ = _.perfil({ origem: Z.dobrada.origem, ex: Z.dobrada.ex, ey: Z.dobrada.ey, perfil: { forma: "dobrada", pts: Z.dobrada.pts.map(function (ba) { return { x: ba[0], y: ba[1] }; }), t: Z.dobrada.t, ri: Z.dobrada.ri, rot: Z.papel }, L: Z.dobrada.L, papel: Z.papel, nome: Z.nome, aco: "Aço galvanizado (partida)" });
else return { erro: "Peça de vedação sem geometria." };
if (!$ || $.erro) return { erro: ($ && $.erro) || "A peça de vedação ficou sem geometria." };
$.tipo = "vedacao"; $.ifc = Z.ifc || "IFCCOVERING";
var aa = {};
["chave", "papel", "nome", "categoria", "desenho", "ifcTipo", "face", "material", "textura", "acimaSempre", "area", "peso", "massa", "comprimento", "modulo", "nPecas", "comprimentoPeca", "telha", "parede", "partida"].forEach(function (ba) { if (Z[ba] != null) aa[ba] = Z[ba]; });
$.vedacao = aa;
if (aa.massa != null) { $.massa = aa.massa; if ($.medidas) $.medidas.massa = aa.massa; }
if (aa.area != null) { $.area = aa.area; if ($.medidas) $.medidas.area = aa.area; }
if (aa.comprimento != null && $.medidas) $.medidas.comprimento = aa.comprimento;
return $;
}
function V(Z) {
var _ = Z && Z.vedacao, $ = Z && Z.metal, aa = d();
if (!_ || !$ || $.kind !== "chapa" || !(f(_.modulo, 0) > 0.05) || !aa || !aa.quadro) return [];
var ba = g($.contorno).map(function (ra) { return Array.isArray(ra) ? ra : [ra.u, ra.v]; }), ca = g($.recortes).map(function (ra) { return g(ra.pts || ra).map(function (sa) { return Array.isArray(sa) ? sa : [sa.u, sa.v]; }); });
if (ba.length < 3) return [];
var da = ba.map(function (ra) { return ra[0]; }), ea = Math.min.apply(null, da), fa = Math.max.apply(null, da), ga = f(_.modulo, 1), ha = aa.quadro(Z), ia = f($.t, 0) + 0.008, ja = [];
var ka = [ba].concat(ca);
for (var la = 1; ea + la * ga < fa - 0.02 && la < 2000; la++) {
var ma = ea + la * ga, na = [];
ka.forEach(function (ra) { for (var sa = 0; sa < ra.length; sa++) { var ta = ra[sa], ua = ra[(sa + 1) % ra.length]; if ((ta[0] - ma) * (ua[0] - ma) < 0) na.push(ta[1] + (ua[1] - ta[1]) * (ma - ta[0]) / (ua[0] - ta[0])); } });
na.sort(function (ra, sa) { return ra - sa; });
for (var oa = 0; oa + 1 < na.length; oa += 2) {
if (na[oa + 1] - na[oa] < 0.02) continue;
var pa = l(l(l(ha.O, n(ha.X, ma)), n(ha.Y, na[oa])), n(ha.Z, ia)), qa = l(l(l(ha.O, n(ha.X, ma)), n(ha.Y, na[oa + 1])), n(ha.Z, ia));
ja.push([pa[0], pa[1], pa[2], qa[0], qa[1], qa[2]]);
}
}
return ja;
}
var W = { porChapa: 4, crista: 0.28, vale: 0.36, emenda: 0.006 };
function X(Z) {
var _ = Z && Z.vedacao, $ = Z && Z.metal, aa = d(), ba = _ && _.telha;
if (!_ || _.material !== "telha" || !ba || !$ || $.kind !== "chapa" || !aa || !aa.quadro) return null;
if (!/trapez/i.test(String(ba.nome || "") + " " + String(ba.id || ""))) return null;
var ca = f(ba.larguraUtil, 0), da = f(ba.alturaOnda, 0) / 1000; if (!(ca > 0.2) || !(da > 0.005)) return null;
var ea = g($.contorno).map(function (Sa) { return Array.isArray(Sa) ? Sa : [Sa.u, Sa.v]; }); if (ea.length < 3) return null;
var fa = aa.quadro(Z), ga = ca / W.porChapa, ha = ea.map(function (Sa) { return Sa[0]; }), ia = Math.min.apply(null, ha), ja = Math.max.apply(null, ha);
var ka = ga * W.vale / 2, la = ga / 2 - ga * W.crista / 2, ma = [[0, 0], [ka, 0], [la, da], [ga - la, da], [ga - ka, 0], [ga, 0]];
function na(Sa) {
var Ta = []; for (var Ua = 0; Ua < ea.length; Ua++) { var Va = ea[Ua], Wa = ea[(Ua + 1) % ea.length]; if ((Va[0] - Sa) * (Wa[0] - Sa) < 0 || Va[0] === Sa && Wa[0] !== Sa) Ta.push(Va[1] + (Wa[1] - Va[1]) * (Sa - Va[0]) / ((Wa[0] - Va[0]) || 1e-12)); }
Ta.sort(function (Xa, Ya) { return Xa - Ya; }); return Ta.length >= 2 ? [Ta[0], Ta[Ta.length - 1]] : null;
}
function oa(Sa, Ta, Ua) { return [fa.O[0] + fa.X[0] * Sa + fa.Y[0] * Ta + fa.Z[0] * Ua, fa.O[1] + fa.X[1] * Sa + fa.Y[1] * Ta + fa.Z[1] * Ua, fa.O[2] + fa.X[2] * Sa + fa.Y[2] * Ta + fa.Z[2] * Ua]; }
var pa = [], qa = null, ra = 0, sa = 0, ta = 0, ua = W.porChapa * 5; String(Z.id || _.chave || "").split("").forEach(function (Sa) { ta = (ta * 31 + Sa.charCodeAt(0)) % 9973; });
for (var va = ia; va < ja - 1e-6; va += ga, sa++) {
if (sa % ua === 0) { qa = { pos: [], cor: [], longe: { pos: [], cor: [] } }; pa.push(qa); }
var wa = Math.floor(sa / W.porChapa), xa = 0.93 + 0.07 * (((wa * 7919 + ta) % 97) / 96), ya = sa % W.porChapa === W.porChapa - 1 ? W.emenda : 0;
for (var za = 0; za + 1 < ma.length; za++) {
var Aa = va + ma[za][0], Ba = va + ma[za + 1][0]; if (Aa >= ja) break; if (Ba > ja) Ba = ja;
var Ca = na(Aa + 1e-7), Da = na(Ba - 1e-7); if (!Ca || !Da || Ca[1] - Ca[0] < 0.005 || Da[1] - Da[0] < 0.005) continue;
var Ea = ma[za][1] + (ma[za][1] > 0 ? ya : 0), Fa = ma[za + 1][1] + (ma[za + 1][1] > 0 ? ya : 0);
var Ga = oa(Aa, Ca[0], Ea), Ha = oa(Ba, Da[0], Fa), Ia = oa(Ba, Da[1], Fa), Ja = oa(Aa, Ca[1], Ea);
[Ga, Ha, Ia, Ga, Ia, Ja].forEach(function (Sa) { qa.pos.push(Sa[0], Sa[1], Sa[2]); qa.cor.push(xa, xa, xa); }); ra += 2;
}
var Ka = Math.min(va + ga, ja), La = na(va + 1e-7), Ma = na(Ka - 1e-7);
if (La && Ma && La[1] - La[0] >= 0.005 && Ma[1] - Ma[0] >= 0.005) { var Na = oa(va, La[0], da / 2), Oa = oa(Ka, Ma[0], da / 2), Pa = oa(Ka, Ma[1], da / 2), Qa = oa(va, La[1], da / 2);
[Na, Oa, Pa, Na, Pa, Qa].forEach(function (Sa) { qa.longe.pos.push(Sa[0], Sa[1], Sa[2]); qa.longe.cor.push(0.95, 0.95, 0.95); }); }
}
pa = pa.filter(function (Sa) { return Sa.pos.length; });
var Ra = [].concat.apply([], pa.map(function (Sa) { return Sa.pos; }));
return { blocos: pa, pos: Ra, tris: ra, passo: ga, partida: { nervurasPorChapa: W.porChapa, crista: W.crista, vale: W.vale, texto: "nervuras: 4 por largura útil e proporção crista/vale de PARTIDA (o catálogo traz só a largura útil e a altura da onda)" } };
}
var Y = { PARTIDA: v, FACES: w, KN_POR_KG: u, galpao: N, estrutura: O, quantidades: T, caixa: U, juntas: V, nervuras: X, NERV: W,
dadosTelha: z, dadosParede: A, telhaPadrao: B, tipoFace: J,
_int: { painelComVaos: D, areaLiq: E, livresNaLinha: I, planoMQ: Q, recortarMeioPlano: R, afastarPoligono: S, area2: s } };
a.AcoVedacao = Y;
if (typeof module !== "undefined" && module.exports) module.exports = Y;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
