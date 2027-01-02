/*RA:39f855e8c880c71d9db3860f9af7ac79:583657d59320ffb64dc192f5f99caaed*/
(function (a) {
"use strict";
var b = 0.002, c = 1, d = 0.001;
var e = { altura: "Nivel_altura", litros: "Nivel_litros", pct: "Nivel_pct" };
var f = { piscina: "Água da piscina", reservatorio: "Água do reservatório" };
function g(Z, _) { var $ = typeof Z === "number" ? Z : (Z == null || Z === "" ? NaN : parseFloat(String(Z).replace(",", "."))); return isFinite($) ? $ : _; }
function h(Z) { return Array.isArray(Z) ? Z : []; }
function i(Z, _) { var $ = Math.pow(10, _); return Math.round(Z * $) / $; }
function j(Z) { var _ = 0, $, aa = Z.length; for ($ = 0; $ < aa; $++) { var ba = Z[$], ca = Z[($ + 1) % aa]; _ += ba[0] * ca[1] - ca[0] * ba[1]; } return Math.abs(_ / 2); }
function k(Z, _, $) { return Z.map(function (aa, ba) { return [aa[0] + (_[ba][0] - aa[0]) * $, aa[1] + (_[ba][1] - aa[1]) * $]; }); }
function l(Z, _, $, aa) { $ = $ || 0; aa = aa || 0; return [[$ - Z / 2, aa - _ / 2], [$ + Z / 2, aa - _ / 2], [$ + Z / 2, aa + _ / 2], [$ - Z / 2, aa + _ / 2]]; }
function m(Z, _) { var $ = [], aa; _ = _ || 48; for (aa = 0; aa < _; aa++) $.push([Z * Math.cos(2 * Math.PI * aa / _), Z * Math.sin(2 * Math.PI * aa / _)]); return $; }
function n(Z) { return (2 * Math.PI / Z) / Math.sin(2 * Math.PI / Z); }
function o(Z, _) {
var $ = Z.secoes, aa = 0, ba;
for (ba = 0; ba + 1 < $.length; ba++) {
var ca = $[ba], da = $[ba + 1], ea = da.y - ca.y; if (!(ea > 1e-9) || _ <= ca.y) continue;
var fa = Math.min(1, (_ - ca.y) / ea);
aa += ea * fa / 6 * (j(ca.pts) + 4 * j(k(ca.pts, da.pts, fa / 2)) + j(k(ca.pts, da.pts, fa)));
}
aa *= Z.fator || 1;
h(Z.descontos).forEach(function (ga) { aa -= ga.area * Math.max(0, Math.min(_, ga.y1) - ga.y0); });
return Math.max(0, aa);
}
function p(Z, _) {
var $ = Z.secoes, aa;
for (aa = 0; aa + 1 < $.length; aa++) if ($[aa + 1].y - $[aa].y > 1e-9 && _ >= $[aa].y && _ <= $[aa + 1].y) return k($[aa].pts, $[aa + 1].pts, (_ - $[aa].y) / ($[aa + 1].y - $[aa].y));
return $[$.length - 1].pts;
}
function q(Z, _) {
var $ = Z.secoes, aa = [], ba = [], ca = [], da, ea, fa = $[0].pts.length;
for (da = 0; da < $.length && $[da].y < _ - 1e-6; da++) aa.push({ y: $[da].y, pts: $[da].pts });
aa.push({ y: _, pts: p(Z, _) });
aa.forEach(function (na) { na.pts.forEach(function (oa) { ba.push(oa[0], na.y, oa[1]); }); });
var ga = 0, ha = $[$.length - 1].pts; for (ea = 0; ea < fa; ea++) { var ia = ha[(ea + 1) % fa]; ga += ha[ea][0] * ia[1] - ia[0] * ha[ea][1]; }
function ja(na, oa, pa) { if (ga > 0) ca.push(na, oa, pa); else ca.push(na, pa, oa); }
for (da = 0; da + 1 < aa.length; da++) for (ea = 0; ea < fa; ea++) { var ka = da * fa + ea, la = da * fa + (ea + 1) % fa; ja(ka, ka + fa, la); ja(la, ka + fa, la + fa); }
function ma(na, oa) {
var pa = 0, qa = 0, ra = ba.length / 3, sa; for (sa = 0; sa < fa; sa++) { pa += ba[(na + sa) * 3]; qa += ba[(na + sa) * 3 + 2]; }
ba.push(pa / fa, ba[na * 3 + 1], qa / fa);
for (sa = 0; sa < fa; sa++) { var ta = na + sa, ua = na + (sa + 1) % fa; if (oa) ja(ra, ua, ta); else ja(ra, ta, ua); }
}
ma(0, false); ma((aa.length - 1) * fa, true);
return r({ v: ba, f: ca }, _);
}
function r(Z, _) {
var $ = Z.v.length / 3, aa = [], ba, ca;
for (ba = 0; ba < $; ba++) aa.push([]);
for (ba = 0; ba < Z.f.length; ba += 3) {
var da = Z.f[ba] * 3, ea = Z.f[ba + 1] * 3, fa = Z.f[ba + 2] * 3, ga = Z.v;
var ha = ga[ea] - ga[da], ia = ga[ea + 1] - ga[da + 1], ja = ga[ea + 2] - ga[da + 2], ka = ga[fa] - ga[da], la = ga[fa + 1] - ga[da + 1], ma = ga[fa + 2] - ga[da + 2];
var na = ia * ma - ja * la, oa = ja * ka - ha * ma, pa = ha * la - ia * ka, qa = Math.sqrt(na * na + oa * oa + pa * pa); if (qa < 1e-12) continue;
if (oa / qa > 0.999 && Math.abs(ga[da + 1] - _) < 1e-7) continue;
for (ca = 0; ca < 3; ca++) {
var ra = aa[Z.f[ba + ca]], sa = [na / qa, oa / qa, pa / qa], ta = ra.some(function (va) { return va[0] * sa[0] + va[1] * sa[1] + va[2] * sa[2] > 0.95; });
if (!ta) ra.push(sa);
}
}
var ua = Z.v.slice();
for (ba = 0; ba < $; ba++) aa[ba].forEach(function (va) {
ua[ba * 3] += va[0] * b; ua[ba * 3 + 2] += va[2] * b;
if (Math.abs(Z.v[ba * 3 + 1] - _) > 1e-7) ua[ba * 3 + 1] += va[1] * b;
});
return { v: ua.map(function (va) { return i(va, 6); }), f: Z.f };
}
function s(Z, _) {
var $ = _ || {}, aa = [], ba = Z.fundo, ca = Z.limite, da = Z.volumeAte || function (oa) { return o(Z, oa); };
var ea = da(ca) * 1000; if (!(ca - ba > d) || !(ea > 0)) return { ok: false, motivo: "a peça não tem volume interno" };
var fa = Z.capacidadeL > 0 ? Z.capacidadeL / ea : 1, ga = ea * fa, ha, ia = "normal";
function ja(oa) {
var pa = ba, qa = ca, ra, sa; if (oa >= ga) return ca; if (oa <= 0) return ba;
for (ra = 0; ra < 50; ra++) { sa = (pa + qa) / 2; if (da(sa) * 1000 * fa < oa) pa = sa; else qa = sa; }
return (pa + qa) / 2;
}
var ka = g($.altura, null), la = g($.litros, null), ma = g($.pct, null);
if (ka != null) { ia = "altura"; ha = ba + ka; if (ka > ca - ba + 1e-6) aa.push("Água: " + t(ka, 2) + " m passa do limite da peça (" + t(ca - ba, 2) + " m); parei no limite."); }
else if (la != null) { ia = "litros"; ha = ja(la); if (la > ga + 0.5) aa.push("Água: " + t(la, 0) + " L não cabem; a peça leva " + t(ga, 0) + " L até o limite."); }
else if (ma != null) { ia = "pct"; ha = ja(ga * ma / 100); if (ma > 100) aa.push("Água: o máximo é 100 %."); }
else ha = Z.normal != null ? Z.normal : ca;
if ((ka != null && ka < 0) || (la != null && la < 0) || (ma != null && ma < 0)) aa.push("Água: valor negativo; a peça ficou vazia.");
ha = Math.max(ba, Math.min(ca, ha));
var na = da(ha) * 1000 * fa;
return { ok: true, modo: ia, nivel: i(ha, 5), altura: i(ha - ba, 4), litros: i(na, 1), pct: i(100 * na / ga, 1), capacidade: i(ga, 1), pesoKg: i(na * c, 1), vazia: ha - ba < d, avisos: aa, fichaPorForma: fa };
}
function t(Z, _) { return Number(Z).toFixed(_).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, "."); }
function u(Z) {
var _ = {}, $ = [], aa = [], ba = [], ca; function da(ia) { return Math.round(ia * 1e5); }
for (ca = 0; ca + 2 < Z.v.length; ca += 3) { var ea = da(Z.v[ca]) + "," + da(Z.v[ca + 1]) + "," + da(Z.v[ca + 2]); if (_[ea] == null) { _[ea] = $.length; $.push([Z.v[ca], Z.v[ca + 1], Z.v[ca + 2]]); } aa.push(_[ea]); }
for (ca = 0; ca + 2 < Z.f.length; ca += 3) { var fa = aa[Z.f[ca]], ga = aa[Z.f[ca + 1]], ha = aa[Z.f[ca + 2]]; if (fa !== ga && ga !== ha && fa !== ha) ba.push([fa, ga, ha]); }
return { v: $, f: ba };
}
function v(Z, _) {
var $ = [], aa = {}, ba = {}, ca = [], da = [];
function ea(ja) { while (da[ja] !== ja) { da[ja] = da[da[ja]]; ja = da[ja]; } return ja; }
function fa(ja) { $.push(ja); da.push($.length - 1); return $.length - 1; }
function ga(ja) { if (aa[ja] == null) aa[ja] = fa(Z.v[ja]); return aa[ja]; }
function ha(ja, ka) {
var la = ja < ka ? ja + "_" + ka : ka + "_" + ja; if (ba[la] != null) return ba[la];
var ma = Z.v[ja], na = Z.v[ka], oa = (_ - ma[1]) / (na[1] - ma[1]);
return (ba[la] = fa([ma[0] + (na[0] - ma[0]) * oa, _, ma[2] + (na[2] - ma[2]) * oa]));
}
Z.f.forEach(function (ja) {
var ka = [], la; for (la = 0; la < 3; la++) { var ma = ja[la], na = ja[(la + 1) % 3], oa = Z.v[ma][1] < _, pa = Z.v[na][1] < _; if (oa) ka.push(ga(ma)); if (oa !== pa) ka.push(ha(ma, na)); }
for (la = 1; la + 1 < ka.length; la++) { ca.push([ka[0], ka[la], ka[la + 1]]); da[ea(ka[la])] = ea(ka[0]); da[ea(ka[la + 1])] = ea(ka[0]); }
});
var ia = {}; ca.forEach(function (ja) { var ka = ea(ja[0]); (ia[ka] = ia[ka] || { f: [], vol: 0, y0: Infinity }).f.push(ja); });
return Object.keys(ia).map(function (ja) {
var ka = ia[ja], la = {}, ma = {}; ka.f.forEach(function (ta) {
var ua = $[ta[0]], va = $[ta[1]], wa = $[ta[2]], xa;
var ya = ua[0], za = ua[1] - _, Aa = ua[2], Ba = va[0], Ca = va[1] - _, Da = va[2], Ea = wa[0], Fa = wa[1] - _, Ga = wa[2];
ka.vol += (ya * (Ca * Ga - Da * Fa) - za * (Ba * Ga - Da * Ea) + Aa * (Ba * Fa - Ca * Ea)) / 6;
ka.y0 = Math.min(ka.y0, ua[1], va[1], wa[1]);
for (xa = 0; xa < 3; xa++) la[ta[xa] + ">" + ta[(xa + 1) % 3]] = 1;
});
Object.keys(la).forEach(function (ta) { var ua = ta.split(">"); if (!la[ua[1] + ">" + ua[0]] && $[ua[0]][1] >= _ - 1e-9 && $[ua[1]][1] >= _ - 1e-9) ma[ua[0]] = +ua[1]; });
ka.lacos = []; var na = Object.keys(ma);
while (na.length) { var oa = +na[0], pa = [], qa = oa, ra = 0; while (ma[qa] != null && ra++ < 1e5) { pa.push(qa); var sa = ma[qa]; delete ma[qa]; qa = sa; if (qa === oa) break; } if (pa.length > 2) ka.lacos.push(pa); na = Object.keys(ma); }
ka.v = $; return ka;
});
}
function w(Z, _, $, aa) { var ba = false, ca, da; for (ca = 0, da = Z.length - 1; ca < Z.length; da = ca++) { var ea = _[Z[ca]], fa = _[Z[da]]; if ((ea[2] > aa) !== (fa[2] > aa) && $ < (fa[0] - ea[0]) * (aa - ea[2]) / (fa[2] - ea[2]) + ea[0]) ba = !ba; } return ba; }
function x(Z, _) {
var $ = v(Z, _), aa = $.filter(function (ea) { return ea.vol < -1e-9 && ea.lacos.length; });
var ba = $.filter(function (ea) { return ea.vol > 1e-9 && ea.lacos.length && aa.some(function (fa) { var ga = ea.v[ea.lacos[0][0]]; return fa.lacos.some(function (ha) { return w(ha, ea.v, ga[0], ga[2]); }); }); });
var ca = 0, da = Infinity; aa.forEach(function (ea) { ca -= ea.vol; da = Math.min(da, ea.y0); }); ba.forEach(function (ea) { ca -= ea.vol; });
return { pecas: aa.concat(ba), volume: ca, y0: da, n: aa.length };
}
function y(Z) {
var _ = u(Z), $ = {}, aa, ba, ca = null, da = null;
_.v.forEach(function (ga) { $[i(ga[1], 4)] = 1; });
aa = Object.keys($).map(Number).sort(function (ga, ha) { return ga - ha; });
if (aa.length > 400) { var ea = []; for (ba = 0; ba < 400; ba++) ea.push(aa[Math.round(ba * (aa.length - 1) / 399)]); aa = ea; }
for (ba = aa.length - 2; ba >= 0; ba--) { var fa = x(_, (aa[ba] + aa[ba + 1]) / 2); if (fa.n) { ca = aa[ba + 1]; da = fa.y0; break; } }
if (ca == null) return null;
return { S: _, fundo: da, borda: ca };
}
function z(Z, _, $) {
var aa = y(Z); if (!aa) return { ok: false, motivo: "este volume não tem parte oca aberta por cima: não há onde pôr água" };
var ba = $ || {}, ca = aa.borda, da = ca - aa.fundo, ea = Math.min(g(ba.folgaBorda, 0.1), da * 0.25);
var fa = s({ fundo: aa.fundo, limite: ca, normal: ca - ea, volumeAte: function (ka) { return x(aa.S, Math.min(ka, ca - 1e-6)).volume; } }, _);
if (!fa.ok || fa.vazia) return fa;
var ga = Math.min(fa.nivel, ca - 1e-6), ha = x(aa.S, ga), ia = [], ja = [];
ha.pecas.forEach(function (ka) { var la = {}; ka.f.forEach(function (ma) { [ma[0], ma[2], ma[1]].forEach(function (na) { if (la[na] == null) { la[na] = ia.length / 3; ia.push(ka.v[na][0], ka.v[na][1], ka.v[na][2]); } ja.push(la[na]); }); }); });
D(ha, ga, ia, ja);
fa.malha = r(B({ v: ia, f: ja }), ga);
return fa;
}
function A(Z, _) {
var $ = C(Z), aa = s({ fundo: $.fundo, limite: $.topo, normal: $.topo, volumeAte: $.volumeAte }, _);
if (aa.ok && !aa.vazia) aa.malha = aa.nivel >= $.topo - 1e-5 ? null : $.malha(aa.nivel);
return aa;
}
function B(Z) { var _ = u(Z), $ = [], aa = []; _.v.forEach(function (ba) { $.push(ba[0], ba[1], ba[2]); }); _.f.forEach(function (ba) { aa.push(ba[0], ba[1], ba[2]); }); return { v: $, f: aa }; }
function C(Z) {
var _ = u(Z), $ = Infinity, aa = -Infinity; _.v.forEach(function (ca) { $ = Math.min($, ca[1]); aa = Math.max(aa, ca[1]); });
function ba(ca) { return v(_, Math.min(ca, aa - 1e-6)); }
return { fundo: $, topo: aa, volumeAte: function (ca) { return ba(ca).reduce(function (da, ea) { return da + ea.vol; }, 0); },
malha: function (ca) { ca = Math.min(ca, aa - 1e-6); var da = ba(ca), ea = [], fa = []; da.forEach(function (ga) { var ha = {}; ga.f.forEach(function (ia) { ia.forEach(function (ja) { if (ha[ja] == null) { ha[ja] = ea.length / 3; ea.push(ga.v[ja][0], ga.v[ja][1], ga.v[ja][2]); } fa.push(ha[ja]); }); }); });
D({ pecas: da }, ca, ea, fa); return B({ v: ea, f: fa }); } };
}
function D(Z, _, $, aa) {
var ba = [], ca = [];
Z.pecas.forEach(function (ea) { ea.lacos.forEach(function (fa) {
var ga = fa.map(function (ia) { return [ea.v[ia][0], ea.v[ia][2]]; }), ha = Z.pecas.some(function (ia) { return ia.lacos.some(function (ja) { return ja !== fa && w(ja, ea.v, ga[0][0], ga[0][1]); }); });
(ha ? ca : ba).push(ga);
}); });
function da(ea) { var fa = 0, ga; for (ga = 0; ga < ea.length; ga++) { var ha = ea[(ga + 1) % ea.length]; fa += ea[ga][0] * ha[1] - ha[0] * ea[ga][1]; } return fa; }
ba.forEach(function (ea) {
if (da(ea) < 0) ea.reverse();
ca.filter(function (ma) { return G(ea, ma[0]); }).sort(function (ma, na) { return F(na) - F(ma); }).forEach(function (ma) {
if (da(ma) > 0) ma.reverse();
var na = 0, oa, pa, qa = -1, ra = Infinity; for (oa = 0; oa < ma.length; oa++) if (ma[oa][0] > ma[na][0]) na = oa;
for (pa = 0; pa < ea.length; pa++) { var sa = Math.pow(ea[pa][0] - ma[na][0], 2) + Math.pow(ea[pa][1] - ma[na][1], 2); if (sa < ra && H(ea, ma, ma[na], ea[pa])) { ra = sa; qa = pa; } }
if (qa < 0) return;
ea = ea.slice(0, qa + 1).concat(ma.slice(na), ma.slice(0, na + 1), ea.slice(qa));
});
var fa = E(ea), ga, ha = $.length / 3; ea.forEach(function (ma) { $.push(ma[0], _, ma[1]); });
for (ga = 0; ga + 2 < fa.length; ga += 3) {
var ia = ea[fa[ga]], ja = ea[fa[ga + 1]], ka = ea[fa[ga + 2]], la = (ja[0] - ia[0]) * (ka[1] - ia[1]) - (ka[0] - ia[0]) * (ja[1] - ia[1]);
if (la > 0) aa.push(ha + fa[ga], ha + fa[ga + 2], ha + fa[ga + 1]); else aa.push(ha + fa[ga], ha + fa[ga + 1], ha + fa[ga + 2]);
}
});
}
function E(Z) {
var _ = Z.map(function (la, ma) { return ma; }), $ = [], aa, ba = 0;
function ca(la, ma, na) { return (ma[0] - la[0]) * (na[1] - la[1]) - (ma[1] - la[1]) * (na[0] - la[0]); }
function da(la, ma) { return Math.abs(la[0] - ma[0]) < 1e-9 && Math.abs(la[1] - ma[1]) < 1e-9; }
while (_.length > 3 && ba++ < 20000) {
var ea = false;
for (aa = 0; aa < _.length; aa++) {
var fa = _.length, ga = Z[_[(aa + fa - 1) % fa]], ha = Z[_[aa]], ia = Z[_[(aa + 1) % fa]]; if (ca(ga, ha, ia) <= 1e-12) continue;
var ja = _.some(function (la) { var ma = Z[la]; return !da(ma, ga) && !da(ma, ha) && !da(ma, ia) && ca(ga, ha, ma) >= -1e-12 && ca(ha, ia, ma) >= -1e-12 && ca(ia, ga, ma) >= -1e-12; });
if (ja) continue;
$.push(_[(aa + fa - 1) % fa], _[aa], _[(aa + 1) % fa]); _.splice(aa, 1); ea = true; break;
}
if (!ea) { for (aa = 0; aa < _.length; aa++) { var ka = _.length; if (Math.abs(ca(Z[_[(aa + ka - 1) % ka]], Z[_[aa]], Z[_[(aa + 1) % ka]])) <= 1e-12) { _.splice(aa, 1); ea = true; break; } } if (!ea) break; }
}
if (_.length === 3) $.push(_[0], _[1], _[2]);
return $;
}
function F(Z) { return Z.reduce(function (_, $) { return Math.max(_, $[0]); }, -Infinity); }
function G(Z, _) { var $ = false, aa, ba; for (aa = 0, ba = Z.length - 1; aa < Z.length; ba = aa++) if ((Z[aa][1] > _[1]) !== (Z[ba][1] > _[1]) && _[0] < (Z[ba][0] - Z[aa][0]) * (_[1] - Z[aa][1]) / (Z[ba][1] - Z[aa][1]) + Z[aa][0]) $ = !$; return $; }
function H(Z, _, $, aa) {
function ba(da, ea, fa) { return (ea[0] - da[0]) * (fa[1] - da[1]) - (ea[1] - da[1]) * (fa[0] - da[0]); }
function ca(da) { for (var ea = 0; ea < da.length; ea++) { var fa = da[ea], ga = da[(ea + 1) % da.length]; if (fa === $ || ga === $ || fa === aa || ga === aa) continue; if (ba($, aa, fa) * ba($, aa, ga) < 0 && ba(fa, ga, $) * ba(fa, ga, aa) < 0) return true; } return false; }
return !ca(Z) && !ca(_);
}
function I(Z) {
var _ = "Água", $ = Z === "reservatorio", aa = [];
function ba(ca, da, ea, fa) { aa.push({ nome: ca, tipoDado: da, escopo: "instancia", valor: ea, grupo: _, descricao: fa }); }
if ($) ba("Mostrar_agua", "simnao", false, "Abre a tampa e mostra a água no nível escolhido. Só desenho: quantitativo, ligações e cálculo não mudam");
ba(e.altura, "comprimento", 0, "Lâmina de água, do fundo até a superfície. Digite aqui, em litros ou em %: vale o último, e os outros dois acompanham");
ba(e.litros, "numero", 0, "Litros de água na peça. 1 litro = 1 kg");
ba(e.pct, "numero", 0, "Quanto da capacidade está cheio. 100 % = " + ($ ? "o extravasor" : "a borda"));
aa.push({ nome: "Agua_capacidade_L", tipoDado: "numero", escopo: "instancia", valor: 0, formula: "0", grupo: _, descricao: "Litros com a peça cheia até " + ($ ? "o extravasor" : "a borda") + " (calculado)" });
return aa;
}
function J(Z, _) {
var $ = ["altura", "litros", "pct"].map(function (ba) { return e[ba]; }), aa = $.filter(function (ba) { return _ && Object.prototype.hasOwnProperty.call(_, ba); });
if (aa.length) { $.forEach(function (ba) { if (ba !== aa[aa.length - 1]) delete Z[ba]; }); if (Z[aa[aa.length - 1]] === null || Z[aa[aa.length - 1]] === "") delete Z[aa[aa.length - 1]]; }
return Z;
}
function K(Z) {
var _ = {}; ["altura", "litros", "pct"].forEach(function ($) { var aa = Z ? g(Z[e[$]], null) : null; if (aa != null) _[$] = aa; });
return _;
}
function L(Z) {
var _ = h(Z && Z.padrao && Z.padrao.simulacao && Z.padrao.simulacao.volumes), $ = _.filter(function (ca) { return ca && ca.solido && ca.cotas && !ca.nivelFixo; })[0];
if (!$ || !h(Z.parametros).some(function (ca) { return ca && ca.nome === e.pct; })) return null;
var aa = function (ca) { return h(Z.parametros).some(function (da) { return da && da.nome === ca; }); }, ba = $.litros && $.litros.valor;
return { tipo: aa("Mostrar_agua") ? "reservatorio" : "piscina", interior: { solido: $.solido }, fundo: $.cotas.fundo, borda: $.cotas.borda, extravasor: $.cotas.extravasor, normal: $.cotas.normal, capacidade: ba, tampa: $.tampa };
}
function M(Z, _, $, aa) {
var ba = [], ca = [], da = 64, ea, fa = [[Z, 0], [Z, aa], [_, aa], [_, $]], ga; fa.forEach(function (ja) { m(ja[0], da).forEach(function (ka) { ba.push(ka[0], ja[1], ka[1]); }); });
ba.push(0, 0, 0, 0, $, 0);
for (ga = 0; ga < 3; ga++) for (ea = 0; ea < da; ea++) { var ha = ga * da + ea, ia = ga * da + (ea + 1) % da; ca.push(ha, ha + da, ia, ia, ha + da, ia + da); }
for (ea = 0; ea < da; ea++) { ca.push(4 * da, ea, (ea + 1) % da); ca.push(4 * da + 1, 3 * da + (ea + 1) % da, 3 * da + ea); }
return { v: ba, f: ca };
}
function N(Z, _, $, aa) {
var ba = (Z && Z.agua) || L(Z); if (!ba || !_ || !_.valores) return _;
var ca = ba.tipo === "reservatorio", da = _.valores, ea = { descontos: [] }, fa, ga, ha = ba.interior, ia = _.$interior;
delete _.$interior;
fa = ba.fundo != null ? $(ba.fundo, 0) : 0; ga = $(ba.extravasor != null ? ba.extravasor : ba.borda, 0);
if (ha === "gerado") {
if (!ia) return _;
if (ia.secoes) { ea.secoes = ia.secoes; fa = ia.secoes[0].y; }
else { ea.secoes = ia.perfil.map(function (za) { return { y: za[1], pts: m(za[0], 64) }; }); ea.fator = n(64); fa = ia.perfil[0][1]; }
if (ia.fator) ea.fator = ia.fator;
if (ia.limite != null && !(ba.borda || ba.extravasor)) ga = ia.limite;
if (ia.normal != null) ea.normal = ia.normal;
if (ia.descontos) ea.descontos = ia.descontos;
} else if (ha.solido) {
var ja = _.solidos.filter(function (za) { return String(za.id) === ha.solido && za.forma === "malha"; })[0]; if (!ja) return _;
var ka = ja.v.map(function (za, Aa) { return za + (Aa % 3 === 0 ? ja.x || 0 : Aa % 3 === 1 ? ja.y || 0 : ja.z || 0); }), la = C({ v: ka, f: ja.f });
ea.volumeAte = la.volumeAte; ea.malha = la.malha; ea.topo = la.topo; fa = Math.max(fa, la.fundo);
} else if (ha.raio != null) { var ma = $(ha.raio, 0); ea.secoes = [{ y: fa, pts: m(ma, 64) }, { y: ga, pts: m(ma, 64) }]; ea.fator = n(64); }
else { var na = l($(ha.caixa.dx, 0), $(ha.caixa.dz, 0), $(ha.caixa.x, 0), $(ha.caixa.z, 0)); ea.secoes = [{ y: fa, pts: na }, { y: ga, pts: na }]; }
ea.fundo = fa; ea.limite = Math.min(ga, ea.secoes ? ea.secoes[ea.secoes.length - 1].y : ea.topo);
if (ba.normal != null) ea.normal = $(ba.normal, ea.limite);
if (ea.normal != null) ea.normal = Math.max(ea.fundo, Math.min(ea.limite, ea.normal));
h(ba.descontos).forEach(function (za) { _.solidos.forEach(function (Aa) { if (Aa.forma === "caixa" && String(Aa.id).replace(/\d+$/, "") === za) ea.descontos.push({ area: Aa.dx * Aa.dz, y0: Aa.y, y1: Aa.y + Aa.dy }); }); });
var oa = ba.capacidade != null ? $(ba.capacidade, 0) : 0;
if (oa > 0) ea.capacidadeL = ba.capacidadeNoNormal && ea.normal != null ? oa * (ea.volumeAte ? ea.volumeAte(ea.limite) / Math.max(1e-9, ea.volumeAte(ea.normal)) : o(ea, ea.limite) / Math.max(1e-9, o(ea, ea.normal))) : oa;
var pa = K(aa), qa = s(ea, pa); if (!qa.ok) return _;
da[e.altura] = qa.altura; da[e.litros] = qa.litros; da[e.pct] = qa.pct; da.Agua_capacidade_L = qa.capacidade;
_.agua = { nivel: qa.nivel, altura: qa.altura, litros: qa.litros, pct: qa.pct, capacidade: qa.capacidade, pesoKg: qa.pesoKg, modo: qa.modo, tipo: ba.tipo };
if (oa > 0 && !ba.capacidadeNoNormal && Math.abs(qa.fichaPorForma - 1) > 0.25 && (!ca || da.Mostrar_agua || qa.modo !== "normal"))
qa.avisos.push("Água: a ficha diz " + t(qa.capacidade, 0) + " L e o desenho comporta " + t(qa.capacidade / qa.fichaPorForma, 0) + " L. Confira as medidas desta peça: os litros seguem a ficha, a altura da lâmina segue o desenho.");
if (qa.avisos.length) _.avisos = h(_.avisos).concat(qa.avisos);
if (ba.servico && qa.modo !== "normal") h(_.servicos).forEach(function (za) { if (za.id === ba.servico) za.quantidade = i(qa.litros / 1000, 4); });
var ra = ca ? !!da.Mostrar_agua : da.Com_agua !== false;
_.solidos = _.solidos.filter(function (za) { return h(ba.substitui).indexOf(String(za.id)) < 0 && !(ha && ha.solido === String(za.id)) && za.material !== f.piscina && !(ra && ca && h(ba.tampa).indexOf(String(za.id)) >= 0); });
if (ra && ca && ha.raio != null) {
var sa = $("Diametro_externo/2", 0), ta = $(ha.raio, 0), ua = Math.min(ga + 0.15, _.caixa ? _.caixa.y1 : ga + 0.15), va = M(sa, ta, fa, ua);
var wa = _.valores.Material || "";
_.solidos.unshift({ id: "corpo", nome: "Corpo (aberto)", forma: "malha", origemForma: "agua", suave: false, x: 0, y: 0, z: 0, rot: 0, v: va.v, f: va.f, material: wa, cor: "", volume: null });
}
if (ra && !qa.vazia) {
var xa = ea.malha ? ea.malha(qa.nivel) : q(ea, qa.nivel), ya = f[ba.tipo] || "Água";
_.solidos.push({ id: "agua", nome: ya, forma: "malha", origemForma: "agua", agua: true, suave: false, x: 0, y: 0, z: 0, rot: 0, v: xa.v, f: xa.f, material: ya, cor: "#2f8fc9", transparencia: 0.45, volume: null, interno: true });
}
return _;
}
var O = [[1.9, 0.05, 12], [1.43, 0.05, 83], [1.02, 0.055, -37], [0.81, 0.055, 141], [0.63, 0.05, 58], [0.47, 0.045, -101], [0.37, 0.035, 22], [0.29, 0.03, 112]];
function P() { return O.map(function (Z, _) { var $ = 2 * Math.PI / Z[0], aa = Z[2] * Math.PI / 180; return { k: $, s: Z[1], dx: Math.sin(aa), dz: Math.cos(aa), w: Math.sqrt(9.81 * $) * 0.5, fase: _ * 1.7 }; }); }
var Q = P();
function R(Z, _, $) {
var aa = 0, ba = 0, ca; for (ca = 0; ca < Q.length; ca++) { var da = Q[ca], ea = da.s * Math.cos(da.k * (da.dx * Z + da.dz * _) - da.w * ($ || 0) + da.fase); aa += ea * da.dx; ba += ea * da.dz; }
return [aa, ba];
}
var S = 1.8, T = 0.25, U = 0.2;
function V(Z, _, $, aa) {
var ba = T * S * Math.max(0, Math.min($, 1.6)), ca = Z, da = _, ea, fa, ga, ha = 0, ia = 0, ja = 0;
for (ea = 0; ea < 3; ea++) { ga = R(ca, da, aa); ca = Z + ba * ga[0]; da = _ + ba * ga[1]; }
for (fa = 0; fa < Q.length; fa++) { var ka = Q[fa], la = -ka.s * ka.k * Math.sin(ka.k * (ka.dx * ca + ka.dz * da) - ka.w * (aa || 0) + ka.fase); ha += la * ka.dx * ka.dx; ia += la * ka.dz * ka.dz; ja += la * ka.dx * ka.dz; }
var ma = (1 - ba * ha) * (1 - ba * ia) - ba * ba * ja * ja; return 1 / Math.sqrt(ma * ma + U * U);
}
function W(Z) {
function _(aa) { var ba = aa.toFixed(6); return ba; }
function $(aa) { return Q.map(function (ba) { var ca = _(ba.k) + "*(" + _(ba.dx) + "*p.x+" + _(ba.dz) + "*p.y)+" + _(ba.fase);
return aa ? "h=" + _(-ba.s * ba.k) + "*sin(" + ca + ");a+=h*" + _(ba.dx * ba.dx) + ";b+=h*" + _(ba.dz * ba.dz) + ";e+=h*" + _(ba.dx * ba.dz) + ";" : "g+=vec2(" + _(ba.s * ba.dx) + "," + _(ba.s * ba.dz) + ")*cos(" + ca + ");"; }).join(""); }
return "float " + Z + "(vec2 q,float prof){float c=" + _(T * S) + "*clamp(prof,0.0,1.6);vec2 p=q,g;for(int n=0;n<3;n++){g=vec2(0.0);" + $(false) + "p=q+c*g;}" +
"float a=0.0,b=0.0,e=0.0,h;" + $(true) + "float d=(1.0-c*a)*(1.0-c*b)-c*c*e*e;return 1.0/sqrt(d*d+" + _(U * U) + ");}";
}
function X(Z, _, $, aa) {
var ba = [], ca = [], da = [], ea = aa ? aa.length : Z.length / 3, fa, ga = 0, ha = [];
function ia(Ha) { var Ia = aa ? aa[Ha] : Ha; return [Z[3 * Ia], Z[3 * Ia + 1], Z[3 * Ia + 2], $ ? $[2 * Ia] : 0, $ ? $[2 * Ia + 1] : 0, _[3 * Ia], _[3 * Ia + 1], _[3 * Ia + 2]]; }
function ja(Ha, Ia) { ba.push(Ha[0], Ha[1], Ha[2]); da.push(Ha[3], Ha[4]); if (!Ia) { ca.push(Ha[5], Ha[6], Ha[7]); return; } var Ja = R(Ha[0], Ha[2], 0), Ka = 1 / Math.sqrt(1 + Ja[0] * Ja[0] + Ja[1] * Ja[1]); ca.push(-Ja[0] * Ka, Ka, -Ja[1] * Ka); }
for (fa = 0; fa + 2 < ea; fa += 3) {
var ka = ia(fa), la = ia(fa + 1), ma = ia(fa + 2);
if (ka[6] > 0.9 && la[6] > 0.9 && ma[6] > 0.9) { ha.push([ka, la, ma]); ga += Math.abs((la[0] - ka[0]) * (ma[2] - ka[2]) - (ma[0] - ka[0]) * (la[2] - ka[2])) / 2; }
else { ja(ka); ja(la); ja(ma); }
}
var na = Math.max(0.05, Math.sqrt(ga / 15000)), oa = ha;
function pa(Ha, Ia) { return Ha.map(function (Ja, Ka) { return (Ja + Ia[Ka]) / 2; }); }
function qa(Ha, Ia) { return Math.pow(Ha[0] - Ia[0], 2) + Math.pow(Ha[2] - Ia[2], 2) > na * na; }
while (oa.length) {
var ra = oa.pop(), sa = ra[0], ta = ra[1], ua = ra[2], va = qa(sa, ta), wa = qa(ta, ua), xa = qa(ua, sa), ya = (va ? 1 : 0) + (wa ? 1 : 0) + (xa ? 1 : 0);
if (!ya) { ja(sa, true); ja(ta, true); ja(ua, true); continue; }
if (ya === 1) { while (!qa(sa, ta)) { var za = sa; sa = ta; ta = ua; ua = za; } var Aa = pa(sa, ta); oa.push([sa, Aa, ua], [Aa, ta, ua]); }
else if (ya === 2) { while (qa(ua, sa)) { var Ba = sa; sa = ta; ta = ua; ua = Ba; } var Ca = pa(sa, ta), Da = pa(ta, ua); oa.push([sa, Ca, ua], [Ca, Da, ua], [Ca, ta, Da]); }
else { var Ea = pa(sa, ta), Fa = pa(ta, ua), Ga = pa(ua, sa); oa.push([sa, Ea, Ga], [Ea, ta, Fa], [Ga, Fa, ua], [Ea, Fa, Ga]); }
}
return { pos: new Float32Array(ba), nor: new Float32Array(ca), uv: new Float32Array(da) };
}
var Y = { FOLGA: b, CAMPOS: e, MATERIAL: f, ONDULACAO: O, ondas: P, inclinacao: R, causticas: V, glslCausticas: W, ondularTopo: X,
CAUSTICA: { ganho: S, desvio: T, nitidez: U }, retangulo: l, circulo: m, volumeAte: o, malhaDe: q,
resolver: s, cavidade: y, encher: z, cortarCorpo: A, corpoDeSolido: C, parametros: I, gravar: J, pedidoDe: K, completar: N,
ehAgua: function (Z) { return /^[áa]gua(\s+d[aoe]\s|$)/i.test(String(Z || "").trim()); } };
a.BimAgua = Y;
if (typeof module !== "undefined" && module.exports) module.exports = Y;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
