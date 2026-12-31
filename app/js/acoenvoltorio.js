/*RA:c1b7a8d18eade4baf4452e170751221e:89842cb049ebcdd55fc67d9eb57d05e1*/
(function (a) {
"use strict";
function b(Z, _) { if (a[Z]) return a[Z]; if (typeof require === "function") { try { return require(_); } catch ($) {} } return null; }
function c() { return b("AcoFechamentos", "./acofechamentos.js"); }
function d(Z, _) { if (Z == null || Z === "") return _; var $ = Number(Z); return isFinite($) ? $ : _; }
function e(Z) { return Array.isArray(Z) ? Z : []; }
function f(Z, _) { if (Z == null || !isFinite(Z)) return "—"; _ = _ == null ? 2 : _; var $ = (Math.round(Z * Math.pow(10, _)) / Math.pow(10, _)).toFixed(_); if (/^-0(\.0*)?$/.test($)) $ = $.slice(1); return $.replace("-", "−").replace(".", ","); }
function g(Z) { return Math.round(Z * 1e6) / 1e6; }
function h(Z, _) { return Math.sqrt(Z * Z + _ * _); }
var i = 0.05;
var j = 0.30;
function k(Z) { var _ = ""; Z = Math.max(0, Z); do { _ = String.fromCharCode(65 + (Z % 26)) + _; Z = Math.floor(Z / 26) - 1; } while (Z >= 0); return _; }
function l(Z, _) {
var $ = Z.slice().sort(function (ba, ca) { return ba - ca; }), aa = [];
$.forEach(function (ba) { var ca = aa[aa.length - 1]; if (ca && ba - ca.max <= _) { ca.max = ba; ca.soma += ba; ca.n++; } else aa.push({ min: ba, max: ba, soma: ba, n: 1 }); });
return aa.map(function (ba) { return g(ba.soma / ba.n); });
}
function m(Z) {
return e(Z.membros).filter(function (_) { return _.papelLivre === "pilar"; }).map(function (_) {
var $ = _.a[1] <= _.b[1] ? _.a : _.b, aa = $ === _.a ? _.b : _.a;
return { membro: _.id, peca: _.peca, nome: _.nome, x: $[0], z: $[2], base: $[1], topo: aa[1], perfil: _.secao && _.secao.nome };
});
}
function n(Z, _) {
var $ = m(Z), aa = [];
if (!$.length) return aa;
var ba = l($.map(function (la) { return la.x; }), i), ca = l($.map(function (la) { return la.z; }), i);
var da = Math.min.apply(null, $.map(function (la) { return la.x; })), ea = Math.max.apply(null, $.map(function (la) { return la.x; }));
var fa = Math.min.apply(null, $.map(function (la) { return la.z; })), ga = Math.max.apply(null, $.map(function (la) { return la.z; }));
var ha = 1.0;
var ia = e(_).filter(function (la) { return la && !(la.arco && la.arco.m); }).map(function (la) {
var ma = d(la.x1, 0) - d(la.x0, 0), na = d(la.z1, 0) - d(la.z0, 0), oa = h(ma, na); if (!(oa > 0.05)) return null;
if (Math.abs(ma) / oa < 0.01) return { nome: String(la.nome || ""), dir: "x", c: (d(la.x0, 0) + d(la.x1, 0)) / 2 };
if (Math.abs(na) / oa < 0.01) return { nome: String(la.nome || ""), dir: "z", c: (d(la.z0, 0) + d(la.z1, 0)) / 2 };
return null;
}).filter(Boolean);
function ja(la, ma, na) { var oa = ia.filter(function (pa) { return pa.dir === la && Math.abs(pa.c - ma) <= 0.10 && pa.nome; })[0]; return oa ? { nome: oa.nome, auto: false } : { nome: la === "x" ? String(na + 1) : k(na), auto: true }; }
ba.forEach(function (la, ma) { var na = ja("x", la, ma); aa.push({ nome: na.nome, auto: na.auto, dir: "x", c: la, x0: la, z0: g(fa - ha), x1: la, z1: g(ga + ha) }); });
ca.forEach(function (la, ma) { var na = ja("z", la, ma); aa.push({ nome: na.nome, auto: na.auto, dir: "z", c: la, x0: g(da - ha), z0: la, x1: g(ea + ha), z1: la }); });
var ka = {}; aa.forEach(function (la) { var ma = la.nome; while (ka[ma]) ma += "'"; la.nome = ma; ka[ma] = true; });
return aa;
}
function o(Z, _, $) {
var aa = Z.filter(function (ca) { return ca.dir === "x" && Math.abs(ca.c - _) <= i; })[0], ba = Z.filter(function (ca) { return ca.dir === "z" && Math.abs(ca.c - $) <= i; })[0];
return (ba ? ba.nome : "?") + "-" + (aa ? aa.nome : "?");
}
function p(Z) {
var _ = [], $ = {}, aa = {};
e(Z.modelo && Z.modelo.nos).forEach(function (ia) { aa[ia.id] = ia; });
function ba(ia, ja) { for (var ka = 0; ka < _.length; ka++) if (Math.abs(_[ka][0] - ia) <= i && Math.abs(_[ka][1] - ja) <= i) return ka; _.push([ia, ja]); return _.length - 1; }
function ca(ia, ja) { if (ia === ja) return; var ka = ia < ja ? ia + "|" + ja : ja + "|" + ia; $[ka] = [Math.min(ia, ja), Math.max(ia, ja)]; }
e(Z.modelo && Z.modelo.barras).forEach(function (ia) { var ja = aa[ia.i], ka = aa[ia.j]; if (!ja || !ka) return; ca(ba(ja.x, ja.z), ba(ka.x, ka.z)); });
m(Z).forEach(function (ia) { ba(ia.x, ia.z); });
var da = Object.keys($).map(function (ia) { return $[ia]; });
for (var ea = 0; ea < 3; ea++) {
var fa = [], ga = false;
da.forEach(function (ia) {
var ja = _[ia[0]], ka = _[ia[1]], la = [ka[0] - ja[0], ka[1] - ja[1]], ma = h(la[0], la[1]); if (!(ma > 1e-9)) return;
var na = [];
_.forEach(function (qa, ra) { if (ra === ia[0] || ra === ia[1]) return; var sa = ((qa[0] - ja[0]) * la[0] + (qa[1] - ja[1]) * la[1]) / (ma * ma); if (sa <= 1e-6 || sa >= 1 - 1e-6) return; var ta = [ja[0] + la[0] * sa - qa[0], ja[1] + la[1] * sa - qa[1]]; if (h(ta[0], ta[1]) <= i) na.push({ t: sa, k: ra }); });
da.forEach(function (qa) {
if (qa === ia || qa[0] === ia[0] || qa[0] === ia[1] || qa[1] === ia[0] || qa[1] === ia[1]) return;
var ra = _[qa[0]], sa = _[qa[1]], ta = [sa[0] - ra[0], sa[1] - ra[1]], ua = la[0] * ta[1] - la[1] * ta[0]; if (Math.abs(ua) < 1e-12) return;
var va = ((ra[0] - ja[0]) * ta[1] - (ra[1] - ja[1]) * ta[0]) / ua, wa = ((ra[0] - ja[0]) * la[1] - (ra[1] - ja[1]) * la[0]) / ua;
if (va > 1e-6 && va < 1 - 1e-6 && wa > 1e-6 && wa < 1 - 1e-6) na.push({ t: va, k: ba(ja[0] + la[0] * va, ja[1] + la[1] * va) });
});
if (!na.length) { fa.push(ia); return; }
ga = true;
na.sort(function (qa, ra) { return qa.t - ra.t; });
var oa = [ia[0]].concat(na.map(function (qa) { return qa.k; })).concat([ia[1]]);
for (var pa = 0; pa + 1 < oa.length; pa++) if (oa[pa] !== oa[pa + 1]) fa.push([Math.min(oa[pa], oa[pa + 1]), Math.max(oa[pa], oa[pa + 1])]);
});
var ha = {}; da = []; fa.forEach(function (ia) { var ja = ia[0] + "|" + ia[1]; if (!ha[ja]) { ha[ja] = true; da.push(ia); } });
if (!ga) break;
}
return { V: _, E: da };
}
function q(Z) {
var _ = Z.V, $ = _.map(function () { return []; });
Z.E.forEach(function (ka) { $[ka[0]].push(ka[1]); $[ka[1]].push(ka[0]); });
var aa = _.map(function (ka, la) { return $[la].length > 0; });
var ba = -1; _.forEach(function (ka, la) { if (!aa[la]) return; if (ba < 0 || ka[0] < _[ba][0] - 1e-9 || (Math.abs(ka[0] - _[ba][0]) <= 1e-9 && ka[1] < _[ba][1])) ba = la; });
if (ba < 0) return [];
function ca(ka, la) { return Math.atan2(_[la][1] - _[ka][1], _[la][0] - _[ka][0]); }
function da(ka, la) {
var ma = null, na = Infinity;
$[ka].forEach(function (oa) { var pa = ca(ka, oa), qa = pa - la; while (qa <= 1e-9) qa += 2 * Math.PI; if (qa < na) { na = qa; ma = oa; } });
return ma;
}
var ea = [ba], fa = ba, ga = -Math.PI / 2, ha = null, ia = 0;
while (ia++ < 4 * Z.E.length + 8) {
var ja = da(fa, ga); if (ja == null) break;
if (ha == null) ha = ja; else if (fa === ba && ja === ha) break;
ga = ca(ja, fa); fa = ja; ea.push(fa);
}
if (ea.length > 1 && ea[ea.length - 1] === ba) ea.pop();
return ea.map(function (ka) { return _[ka].slice(); });
}
function r(Z, _) {
var $ = [], aa = [];
_.forEach(function (ma) { if (!$.some(function (na) { return Math.abs(na[0] - ma.x) <= i && Math.abs(na[1] - ma.z) <= i; })) $.push([ma.x, ma.z]); });
for (var ba = 0; ba < $.length; ba++) for (var ca = ba + 1; ca < $.length; ca++) {
var da = $[ba], ea = $[ca], fa = [ea[0] - da[0], ea[1] - da[1]], ga = h(fa[0], fa[1]); if (!(ga > i)) continue;
var ha = [fa[0] / ga, fa[1] / ga];
function tN(ma) { return (ma[0] - da[0]) * ha[0] + (ma[1] - da[1]) * ha[1]; }
function dN(ma) { var na = tN(ma); return h(da[0] + ha[0] * na - ma[0], da[1] + ha[1] * na - ma[1]); }
if ($.some(function (ma, na) { if (na === ba || na === ca) return false; var oa = tN(ma); return oa > i && oa < ga - i && dN(ma) <= i; })) continue;
var ia = [];
Z.E.forEach(function (ma) { var na = Z.V[ma[0]], oa = Z.V[ma[1]]; if (dN(na) > i || dN(oa) > i) return; var pa = tN(na), qa = tN(oa); ia.push([Math.min(pa, qa), Math.max(pa, qa)]); });
ia.sort(function (ma, na) { return ma[0] - na[0]; });
var ja = 0, ka = true;
for (var la = 0; la < ia.length && ja < ga - i; la++) { if (ia[la][0] > ja + i) { ka = false; break; } ja = Math.max(ja, ia[la][1]); }
if (ka && ja >= ga - i) aa.push([ba, ca]);
}
return { V: $, E: aa };
}
function s(Z) {
var _ = Z.V.map(function (ba, ca) { return ca; });
function $(ba) { while (_[ba] !== ba) { _[ba] = _[_[ba]]; ba = _[ba]; } return ba; }
Z.E.forEach(function (ba) { var ca = $(ba[0]), da = $(ba[1]); if (ca !== da) _[Math.max(ca, da)] = Math.min(ca, da); });
var aa = {}; Z.V.forEach(function (ba, ca) { aa[$(ca)] = true; }); return Object.keys(aa).length;
}
function t(Z) { var _ = 0; for (var $ = 0; $ < Z.length; $++) { var aa = Z[$], ba = Z[($ + 1) % Z.length]; _ += aa[0] * ba[1] - ba[0] * aa[1]; } return _ / 2; }
function u(Z) {
var _ = Z.slice(), $ = true;
while ($ && _.length > 2) {
$ = false;
for (var aa = 0; aa < _.length; aa++) {
var ba = _[(aa - 1 + _.length) % _.length], ca = _[aa], da = _[(aa + 1) % _.length];
var ea = [ca[0] - ba[0], ca[1] - ba[1]], fa = [da[0] - ca[0], da[1] - ca[1]], ga = h(ea[0], ea[1]), ha = h(fa[0], fa[1]);
if (ga < i || ha < 1e-9) { _.splice(aa, 1); $ = true; break; }
var ia = (ea[0] * fa[1] - ea[1] * fa[0]) / (ga * ha), ja = (ea[0] * fa[0] + ea[1] * fa[1]) / (ga * ha);
if (Math.abs(ia) < 0.01 && ja > 0) { _.splice(aa, 1); $ = true; break; }
}
}
return _;
}
function v(Z, _, $) { var aa = false; for (var ba = 0, ca = Z.length - 1; ba < Z.length; ca = ba++) { var da = Z[ba], ea = Z[ca]; if (((da[1] > $) !== (ea[1] > $)) && (_ < (ea[0] - da[0]) * ($ - da[1]) / (ea[1] - da[1]) + da[0])) aa = !aa; } return aa; }
function w(Z, _, $) { var aa = Infinity; for (var ba = 0; ba < Z.length; ba++) { var ca = Z[ba], da = Z[(ba + 1) % Z.length], ea = da[0] - ca[0], fa = da[1] - ca[1], ga = ea * ea + fa * fa, ha = ga > 0 ? Math.max(0, Math.min(1, ((_ - ca[0]) * ea + ($ - ca[1]) * fa) / ga)) : 0; aa = Math.min(aa, h(_ - ca[0] - ha * ea, $ - ca[1] - ha * fa)); } return aa; }
var x = ["leste", "sudeste", "sul", "sudoeste", "oeste", "noroeste", "norte", "nordeste"];
function y(Z, _) { var $ = Math.atan2(_, Z), aa = Math.round($ / (Math.PI / 4)); return x[((aa % 8) + 8) % 8]; }
var z = { norte: "frente", sul: "fundo", oeste: "esquerda", leste: "direita" };
function A(Z, _) {
_ = _ || {};
var $ = { ok: true, tipo: "vazio", contorno: [], area: 0, faces: [], cobertura: null, niveis: [], eixos: [], contagem: {}, resumo: [], avisos: [] };
if (!Z || !Z.modelo) { $.ok = false; $.motivo = "Sem modelo lido."; return $; }
var aa = e(Z.membros), ba = m(Z);
var ca = { pilares: ba.length, vigas: 0, tercas: 0, diagonais: 0, diagVert: 0, diagHoriz: 0, diagInclinadas: 0, bases: e(Z.bases).length, basesEngastadas: e(Z.bases).filter(function (Ya) { return Ya.tipo === "engastada"; }).length,
nos: e(Z.modelo.nos).length, barras: e(Z.modelo.barras).length, apoios: e(Z.modelo.apoios).length };
aa.forEach(function (Ya) {
if (Ya.papelLivre === "viga") ca.vigas++; else if (Ya.papelLivre === "terca") ca.tercas++;
else if (Ya.papelLivre === "diagonal") { ca.diagonais++; var Za = Math.abs(Ya.X[1]); if (Za < 0.2) ca.diagHoriz++; else { var _a = h(Ya.X[0], Ya.X[2]); if (_a > 1e-6) ca.diagVert++; else ca.diagInclinadas++; } }
});
$.contagem = ca;
var da = aa.filter(function (Ya) { return (Ya.papelLivre === "viga" || Ya.papelLivre === "terca") && Math.abs(Ya.X[1]) < 0.2; });
var ea = [];
da.forEach(function (Ya) { var Za = (Ya.a[1] + Ya.b[1]) / 2, _a = ea.filter(function ($a) { return Math.abs($a.cota - Za) <= 0.6; })[0]; if (!_a) { _a = { cota: Za, vigas: [] }; ea.push(_a); } _a.vigas.push(Ya.peca); _a.cota = Math.max(_a.cota, Za); });
ea.sort(function (Ya, Za) { return Ya.cota - Za.cota; });
$.niveis = ea.map(function (Ya, Za) {
var _a = ba.filter(function (ab) { return Math.abs(ab.topo - Ya.cota) <= 0.6 && ab.topo >= Ya.cota - 1e-6; }).map(function (ab) { return ab.topo; });
var $a = _a.length ? Math.max.apply(null, _a) : Ya.cota;
return { id: "nivel" + (Za + 1), cota: g($a), cotaLinha: g(Ya.cota), nome: "Nível " + f($a, 2) + " m", vigas: Ya.vigas };
});
var fa = {}; e(Z.pecas).forEach(function (Ya) { if (Ya) fa[String(Ya.id)] = String(Ya.papelBim || ""); });
var ga = aa.filter(function (Ya) { return (Ya.papelLivre === "viga" || Ya.papelLivre === "terca") && Math.abs(Ya.X[1]) >= 0.2 && !/longarin|escad|degrau|rampa/i.test(fa[String(Ya.peca)] || ""); });
$.eixos = n(Z, _.eixos);
var ha = p(Z), ia = q(ha), ja = ia.length >= 3 ? t(ia) : 0;
if (ja < 0) { ia.reverse(); ja = -ja; }
ia = u(ia);
ja = ia.length >= 3 ? Math.abs(t(ia)) : 0;
$.blocos = s(ha);
$.balanco = null;
if (ba.length >= 3) {
var ka = r(ha, ba), la = ka.E.length ? q(ka) : [], ma = la.length >= 3 ? t(la) : 0;
if (ma < 0) { la.reverse(); ma = -ma; }
la = u(la); ma = la.length >= 3 ? Math.abs(t(la)) : 0;
if (ma > 0.05 && s(ka) === 1) {
var na = 0, oa = 0;
ha.V.forEach(function (Ya) { if (v(la, Ya[0], Ya[1])) return; var Za = w(la, Ya[0], Ya[1]); if (Za > j) { oa++; na = Math.max(na, Za); } });
if (oa) $.balanco = { max: g(na), pontos: oa };
ia = la; ja = ma; $.contornoPilares = true;
}
}
$.contorno = ia.map(function (Ya) { return [g(Ya[0]), g(Ya[1])]; }); $.area = g(ja);
var pa = ha.V.map(function (Ya) { return Ya[0]; }), qa = ha.V.map(function (Ya) { return Ya[1]; });
$.caixa = pa.length ? { x0: Math.min.apply(null, pa), x1: Math.max.apply(null, pa), z0: Math.min.apply(null, qa), z1: Math.max.apply(null, qa) } : null;
var ra = aa.length ? Math.max.apply(null, aa.map(function (Ya) { return Math.max(Ya.a[1], Ya.b[1]); })) : 0;
var sa = aa.length ? Math.min.apply(null, aa.map(function (Ya) { return Math.min(Ya.a[1], Ya.b[1]); })) : 0;
$.yBase = g(sa); $.yTopo = g(ra);
if (!aa.length) { $.tipo = "vazio"; }
else if (ha.V.length <= 1) $.tipo = "pontual";
else if (ja < 0.05 || ia.length < 3) {
$.tipo = "plano";
var ta = ha.V, ua = 0, va = 0, wa = 0;
for (var xa = 0; xa < ta.length; xa++) for (var ya = xa + 1; ya < ta.length; ya++) { var za = h(ta[ya][0] - ta[xa][0], ta[ya][1] - ta[xa][1]); if (za > wa) { wa = za; ua = xa; va = ya; } }
var Aa = ta[ua], Ba = ta[va], Ca = wa > 0 ? [(Ba[0] - Aa[0]) / wa, (Ba[1] - Aa[1]) / wa] : [1, 0];
[[Ca[1], -Ca[0]], [-Ca[1], Ca[0]]].forEach(function (Ya, Za) { $.faces.push(Ka(Za === 0 ? Aa : Ba, Za === 0 ? Ba : Aa, Ya, "f" + (Za + 1))); });
} else {
var Da = ia.length;
for (var Ea = 0; Ea < Da; Ea++) { var Fa = ia[Ea], Ga = ia[(Ea + 1) % Da], Ha = [Ga[0] - Fa[0], Ga[1] - Fa[1]], Ia = h(Ha[0], Ha[1]); $.faces.push(Ka(Fa, Ga, [Ha[1] / Ia, -Ha[0] / Ia], "f" + (Ea + 1))); }
var Ja = Da === 4 && $.faces.every(function (Ya, Za) { var _a = $.faces[(Za + 1) % 4]; return Math.abs(Ya.normal[0] * _a.normal[0] + Ya.normal[1] * _a.normal[1]) < 0.02; });
$.tipo = Ja ? "retangular" : "poligonal";
$.alinhado = $.faces.every(function (Ya) { return Math.abs(Ya.normal[0]) > 0.9998 || Math.abs(Ya.normal[1]) > 0.9998; });
if (Ja && $.alinhado) $.faces.forEach(function (Ya) { Ya.legado = z[Ya.orientacao] || null; });
}
function Ka(Ya, Za, _a, $a) {
var ab = [Za[0] - Ya[0], Za[1] - Ya[1]], bb = h(ab[0], ab[1]), cb = bb > 0 ? [ab[0] / bb, ab[1] / bb] : [1, 0];
function db(lb, mb) { var nb = (lb - Ya[0]) * cb[0] + (mb - Ya[1]) * cb[1], ob = [Ya[0] + cb[0] * nb - lb, Ya[1] + cb[1] * nb - mb]; return h(ob[0], ob[1]) <= j && nb >= -j && nb <= bb + j; }
var eb = ba.filter(function (lb) { return db(lb.x, lb.z); });
var fb = aa.filter(function (lb) { return db(lb.a[0], lb.a[2]) && db(lb.b[0], lb.b[2]); });
var gb = fb.length ? Math.max.apply(null, fb.map(function (lb) { return Math.max(lb.a[1], lb.b[1]); })) : ra;
var hb = fb.length ? Math.min.apply(null, fb.map(function (lb) { return Math.min(lb.a[1], lb.b[1]); })) : sa;
var ib = y(_a[0], _a[1]);
var jb = $.eixos.filter(function (lb) { var mb = lb.dir === "x" ? Math.abs(cb[0]) < 0.02 : Math.abs(cb[1]) < 0.02; return mb && (lb.dir === "x" ? Math.abs(Ya[0] - lb.c) <= 0.10 && Math.abs(Za[0] - lb.c) <= 0.10 : Math.abs(Ya[1] - lb.c) <= 0.10 && Math.abs(Za[1] - lb.c) <= 0.10); })[0] || null;
var kb = jb ? "Face eixo " + jb.nome + " (" + ib + ")" : "Face " + ib + " (" + f(Ya[0], 2) + "; " + f(Ya[1], 2) + " → " + f(Za[0], 2) + "; " + f(Za[1], 2) + ")";
return { id: $a, nome: kb, eixo: jb ? jb.nome : null, orientacao: ib, a: [g(Ya[0]), g(Ya[1])], b: [g(Za[0]), g(Za[1])], L: g(bb), normal: [g(_a[0]), g(_a[1])],
hBase: g(hb), hTopo: g(gb), altura: g(gb - hb), pilares: eb.map(function (lb) { return lb.peca; }), marcas: eb.map(function (lb) { return o($.eixos, lb.x, lb.z); }),
membros: fb.map(function (lb) { return lb.id; }), diagonais: fb.filter(function (lb) { return lb.papelLivre === "diagonal"; }).length, legado: null };
}
var La = {}; $.faces.forEach(function (Ya) { La[Ya.nome] = (La[Ya.nome] || 0) + 1; });
var Ma = {}; $.faces.forEach(function (Ya) { if (La[Ya.nome] > 1) { Ma[Ya.nome] = (Ma[Ya.nome] || 0) + 1; Ya.nome += " — trecho " + Ma[Ya.nome]; } });
var Na = $.niveis.length ? $.niveis[$.niveis.length - 1] : null;
var Oa = aa.filter(function (Ya) { return (Ya.papelLivre === "viga" || Ya.papelLivre === "terca") && Math.abs(Ya.X[1]) >= 0.02 && !/longarin|escad|degrau|rampa/i.test(fa[String(Ya.peca)] || ""); });
var Pa = Oa.filter(function (Ya) { return Math.max(Ya.a[1], Ya.b[1]) >= ra - 0.6; });
var Qa = Pa.reduce(function (Ya, Za) { var _a = (Za.secao && Za.secao.mm) || {}; return Math.max(Ya, d(_a.d, d(_a.h, 0)) / 2000 / Math.max(0.2, Math.sqrt(1 - Za.X[1] * Za.X[1]))); }, 0);
if (Pa.length && (!Na || Math.max.apply(null, Pa.map(function (Ya) { return Math.max(Ya.a[1], Ya.b[1]); })) >= Na.cota - 0.05 - Qa)) {
var Ra = Math.max.apply(null, Pa.map(function (Ya) { return Math.asin(Math.min(1, Math.abs(Ya.X[1]))) * 180 / Math.PI; }));
var Sa = Pa.map(function (Ya) { var Za = Ya.a[1] <= Ya.b[1] ? Ya.a : Ya.b, _a = Za === Ya.a ? Ya.b : Ya.a, $a = _a[0] - Za[0], ab = _a[2] - Za[2], bb = h($a, ab) || 1; return [$a / bb, ab / bb]; });
var Ta = Sa.some(function (Ya) { return Sa.some(function (Za) { return Ya[0] * Za[0] + Ya[1] * Za[1] < -0.5; }); });
var Ua = Sa.reduce(function (Ya, Za) { return [Ya[0] + Za[0], Ya[1] + Za[1]]; }, [0, 0]);
var Va = Math.abs(Ua[0]) >= Math.abs(Ua[1]) ? (Ua[0] >= 0 ? "x+" : "x-") : (Ua[1] >= 0 ? "z+" : "z-");
$.cobertura = { tipo: "inclinada", duasAguas: Ta, sobe: Ta ? null : Va, cota: g(ra), inclinacaoGraus: g(Ra), inclinacaoPct: g(Math.tan(Ra * Math.PI / 180) * 100), vigas: Pa.map(function (Ya) { return Ya.peca; }) };
$.cobertura.forma = D(Pa, ia, $.caixa);
} else if (Na) $.cobertura = { tipo: "plana", cota: Na.cota, inclinacaoGraus: 0, inclinacaoPct: 0, vigas: Na.vigas, nivel: Na.id };
var Wa = $.resumo;
Wa.push(ca.pilares + " pilar(es), " + ca.vigas + " viga(s)" + (ca.tercas ? ", " + ca.tercas + " terça(s)" : "") + (ca.diagonais ? ", " + ca.diagonais + " contraventamento(s) (" + ca.diagVert + " em plano vertical, " + ca.diagHoriz + " em plano horizontal)" : ", sem contraventamento") + ".");
if ($.niveis.length) Wa.push($.niveis.length + " nível(is): " + $.niveis.map(function (Ya) { return f(Ya.cota, 2) + " m"; }).join("; ") + (ga.length ? " + " + ga.length + " viga(s) inclinada(s)" : "") + ".");
Wa.push(ca.bases + " base(s) de pilar" + (ca.bases ? " (" + (ca.basesEngastadas ? ca.basesEngastadas + " engastada(s), " : "") + (ca.bases - ca.basesEngastadas) + " rotulada(s))" : "") + ".");
var Xa = $.eixos.filter(function (Ya) { return Ya.auto; }).length;
if ($.eixos.length) Wa.push("Eixos: " + $.eixos.filter(function (Ya) { return Ya.dir === "x"; }).map(function (Ya) { return Ya.nome; }).join(", ") + " (x) × " + $.eixos.filter(function (Ya) { return Ya.dir === "z"; }).map(function (Ya) { return Ya.nome; }).join(", ") + " (z)" + (Xa ? " — " + (Xa === $.eixos.length ? "automáticos pelas linhas de pilares" : Xa + " automático(s)") : " — os da Grade de eixos") + ".");
if ($.tipo === "retangular" || $.tipo === "poligonal") Wa.push("Planta " + ($.tipo === "retangular" ? "retangular" : "poligonal (" + $.faces.length + " lados)") + ", " + f($.area, 2) + " m², altura " + f(ra - sa, 2) + " m: " + $.faces.length + " faces no contorno.");
else if ($.tipo === "plano") Wa.push("Estrutura num plano vertical só (pórtico/treliça plana, " + f($.faces[0].L, 2) + " m): as faces são os dois lados do plano.");
if ($.cobertura) Wa.push("Topo: " + ($.cobertura.tipo === "plana" ? "nível " + f($.cobertura.cota, 2) + " m (" + $.cobertura.vigas.length + " vigas)" : ($.cobertura.duasAguas ? "telhado de DUAS ÁGUAS, " : "uma água, ") + "vigas inclinadas a " + f($.cobertura.inclinacaoGraus, 1) + "° (" + f($.cobertura.inclinacaoPct, 1) + " %)") + " — pode receber cobertura.");
if ($.blocos > 1) Wa.push($.blocos + " estruturas SEPARADAS na planta (blocos sem barra entre eles).");
if ($.balanco) Wa.push("Balanço (beiral/marquise) até " + f($.balanco.max, 2) + " m além da linha dos pilares: as faces são as da linha dos pilares.");
return $;
}
var B = 0.05;
function C(Z, _) {
var $ = Z.length, aa = 0, ba = 0, ca = 0, da = 0;
Z.forEach(function (ia) { var ja = _(ia[0]); aa += ja; ba += ia[1]; ca += ja * ja; da += ja * ia[1]; });
var ea = $ * ca - aa * aa, fa = Math.abs(ea) > 1e-12 ? ($ * da - aa * ba) / ea : 0, ga = (ba - fa * aa) / $, ha = 0;
Z.forEach(function (ia) { ha = Math.max(ha, Math.abs(ga + fa * _(ia[0]) - ia[1])); });
return { c0: ga, c1: fa, res: ha };
}
function D(Z, _, $) {
var aa = e(_).length >= 3 ? _ : ($ ? [[$.x0, $.z0], [$.x1, $.z0], [$.x1, $.z1], [$.x0, $.z1]] : []);
if (!Z.length || aa.length < 3) return { tipo: "irregular", motivo: "a cobertura inclinada não tem contorno em planta para a NBR 6123" };
var ba = Math.min.apply(null, aa.map(function (qa) { return qa[0]; })), ca = Math.max.apply(null, aa.map(function (qa) { return qa[0]; })), da = (ba + ca) / 2;
var ea = Z.filter(function (qa) { var ra = h(qa.X[0], qa.X[2]); return ra > 1e-6 && Math.abs(qa.X[2]) / ra > 0.02; });
if (ea.length) return { tipo: "z", motivo: "cobertura com água caindo ao longo de z (ou viga inclinada do topo fora da direção x em planta): o motor de vento aplica as Tabelas 5 e 6 com a água caindo ao longo de x — não verificado" };
var fa = []; Z.forEach(function (qa) { [0, 0.25, 0.5, 0.75, 1].forEach(function (ra) { fa.push([qa.a[0] + (qa.b[0] - qa.a[0]) * ra, qa.a[1] + (qa.b[1] - qa.a[1]) * ra]); }); });
var ga = C(fa, function (qa) { return qa - ba; });
if (ga.res <= B && Math.abs(ga.c1) > 0.005) return { tipo: "uma-agua", i: g(Math.abs(ga.c1)), sobe: ga.c1 > 0 ? "x+" : "x-", x0: g(ba), x1: g(ca) };
var ha = fa.filter(function (qa) { return qa[0] < da - i; }).length, ia = fa.filter(function (qa) { return qa[0] > da + i; }).length;
var ja = C(fa, function (qa) { return Math.min(qa - ba, ca - qa); });
if (ha && ia && ja.res <= B && ja.c1 > 0.005) return { tipo: "duas-aguas", i: g(ja.c1), yE: g(ja.c0), xc: g(da), x0: g(ba), x1: g(ca),
inclinacaoGraus: g(Math.atan(ja.c1) * 180 / Math.PI) };
var ka = fa.reduce(function (qa, ra) { return ra[1] > qa[1] ? ra : qa; }, fa[0]), la = ka[0];
var ma = fa.filter(function (qa) { return qa[0] <= la + i; }), na = fa.filter(function (qa) { return qa[0] >= la - i; });
if (ma.length >= 2 && na.length >= 2) {
var oa = C(ma, function (qa) { return qa; }), pa = C(na, function (qa) { return qa; });
if (oa.res <= B && pa.res <= B && oa.c1 > 0.005 && pa.c1 < -0.005)
return { tipo: "assimetrica", motivo: "cobertura em DUAS ÁGUAS ASSIMÉTRICAS (cumeeira em x = " + f(la, 2) + " m, fora do meio do vão " + f(da, 2) + " m, ou inclinações diferentes): a Tabela 5 da NBR 6123 é de duas águas simétricas — o vento desta cobertura não foi verificado" };
}
return { tipo: "multipla", motivo: "cobertura que não é um plano só nem duas águas simétricas com a cumeeira no meio do vão — telhado MÚLTIPLO (shed/dente de serra, multivão geminado) ou irregular: os coeficientes de telhados múltiplos (NBR 6123, Tabelas 7 e 8) não estão no motor de vento — não verificado" };
}
var E = [
{ id: "aberta", nome: "Aberta", fechada: false },
{ id: "telha-trapezoidal", nome: "Telha trapezoidal", fechada: true, vedacao: "telha", grupoTelha: "trapezoidal" },
{ id: "telha-sanduiche", nome: "Telha sanduíche", fechada: true, vedacao: "telha", grupoTelha: "sanduiche" },
{ id: "alvenaria", nome: "Alvenaria até h (aberta acima)", fechada: true, vedacao: "alvenaria", comH: true },
{ id: "misto", nome: "Misto: alvenaria até h + telha acima", fechada: true, vedacao: "misto", comH: true, grupoTelha: "trapezoidal" },
{ id: "pre-moldado", nome: "Painel pré-moldado", fechada: true, vedacao: "pré-moldado" }
];
var F = [
{ id: "sem", nome: "Sem cobertura" },
{ id: "telha-trapezoidal", nome: "Telha trapezoidal", grupoTelha: "trapezoidal" },
{ id: "telha-sanduiche", nome: "Telha sanduíche", grupoTelha: "sanduiche" }
];
function G(Z) { for (var _ = 0; _ < E.length; _++) if (E[_].id === Z) return E[_]; return E[0]; }
function H(Z) { for (var _ = 0; _ < F.length; _++) if (F[_].id === Z) return F[_]; return F[0]; }
function I(Z) {
var _ = c(); if (!_) return null;
if (Z === "trapezoidal" && _.PADRAO_TELHA && _.telha(_.PADRAO_TELHA)) return _.PADRAO_TELHA;
var $ = _.telhas(Z); return $.length ? $[0].id : null;
}
function J(Z) {
var _ = c(); if (!_ || !Z) return null;
var $ = _.telha(Z); if (!$) return null;
var aa = _.peso(Z) || {}, ba = _.nome($) || [ $.fabricante, $.modelo, $.espessura ? String($.espessura).replace(".", ",") + " mm" : ""].filter(Boolean).join(" ") || Z;
return { id: Z, nome: ba, peso: d(aa.valor, null), origem: aa.origem || "", texto: aa.texto || "", inclMin: d($.inclMin, null), inclObs: $.inclObs || "" };
}
function K(Z) {
var _ = { situacao: "livre", faces: {}, cobertura: { tipo: "sem" } };
e(Z && Z.faces).forEach(function ($) { _.faces[$.id] = { tipo: "aberta" }; });
return _;
}
function L(Z, _) {
var $ = { situacao: (_ && _.situacao) || "livre", faces: {}, cobertura: (_ && _.cobertura) || { tipo: "sem" }, semEscolha: [] };
e(Z.faces).forEach(function (aa) {
var ba = (_ && _.porChave) || {}, ca = ba[N(aa)] || ba[M(aa)] || (_ && _.faces && _.faces[aa.id]);
if (!ca) { if (_ && _.todasAbertas) ca = { tipo: "aberta" }; else { $.semEscolha.push(aa.id); ca = { tipo: "sem-escolha", semEscolha: true }; } }
$.faces[aa.id] = ca;
});
return $;
}
function M(Z) { return [Z.a[0], Z.a[1], Z.b[0], Z.b[1]].map(function (_) { return Math.round(_ * 20) / 20; }).join(","); }
function N(Z) { return Z.eixo ? "eixo:" + Z.eixo + ":" + Z.orientacao : M(Z); }
function O(Z, _, $) {
$ = $ || {};
if (!_ || _.situacao === "interna") return { ok: true, semVento: true, motivo: "estrutura dentro de outra edificação (declarado pelo engenheiro): sem vento" };
if (Z.tipo === "vazio" || Z.tipo === "pontual") return { ok: false, naoVerificado: "a estrutura não tem contorno em planta para a NBR 6123 (um pilar só ou nenhum)" };
if (e(_.semEscolha).length) return { ok: false, naoVerificado: e(_.semEscolha).length + " face(s) sem fechamento escolhido (" + Z.faces.filter(function (oa) { return _.semEscolha.indexOf(oa.id) >= 0; }).map(function (oa) { return oa.nome; }).join("; ") + "): escolha o fechamento no envoltório" };
if (d(Z.blocos, 1) > 1) return { ok: false, naoVerificado: Z.blocos + " estruturas separadas na planta: o vento de cada uma (e a proteção de uma pela outra) não foi verificado — calcule cada estrutura separadamente (\"Calcular só as peças selecionadas\")" };
if (Z.balanco) return { ok: false, naoVerificado: "beiral/marquise em balanço até " + f(Z.balanco.max, 2) + " m além da linha dos pilares: o motor de vento do OrçaPRO não calcula a pressão nas duas faces do balanço (NBR 6123) — não verificado. As faces do envoltório ficam na linha dos pilares" };
var aa = Z.faces.filter(function (oa) { return !G((_.faces[oa.id] || {}).tipo).fechada; }).length;
var ba = H(_.cobertura && _.cobertura.tipo);
var ca = Z.cobertura, da = ba.id !== "sem" || $.coberturaArea, ea = null, fa = "uma-agua", ga = null;
if (da && ca && ca.tipo === "inclinada") {
ga = ca.forma || {};
if (ca.duasAguas || ga.tipo === "duas-aguas") {
if (ga.tipo !== "duas-aguas") return { ok: false, naoVerificado: ga.motivo || ("cobertura em DUAS ÁGUAS (" + f(ca.inclinacaoGraus, 1) + "°) fora da forma da Tabela 5 da NBR 6123 — não verificado") };
fa = "duas-aguas";
} else if (ga.tipo === "uma-agua" || !ga.tipo) {
if (ca.sobe === "x+") ea = "direita"; else if (ca.sobe === "x-") ea = "esquerda";
else return { ok: false, naoVerificado: "cobertura de uma água com a água caindo ao longo de z: o motor de vento aplica a Tabela 6 com a água caindo ao longo de x — não verificado" };
} else if (ga.tipo === "z") return { ok: false, naoVerificado: "cobertura de uma água com a água caindo ao longo de z: o motor de vento aplica a Tabela 6 com a água caindo ao longo de x — não verificado" };
else return { ok: false, naoVerificado: ga.motivo };
}
if (Z.tipo === "plano") return { ok: false, naoVerificado: "pórtico/treliça num plano só, ao ar livre: o vento age nas próprias barras (NBR 6123, coeficientes de força de barras e reticulados) — o motor de vento do OrçaPRO não tem essas tabelas. Declare \"dentro de outra edificação\" se for o caso, ou calcule o vento nas barras à parte e lance como carga" };
if (Z.tipo !== "retangular" || !Z.alinhado) return { ok: false, naoVerificado: "planta " + (Z.tipo === "retangular" ? "retangular girada em relação aos eixos x e z do modelo" : "não retangular (" + Z.faces.length + " lados)") + ": as tabelas de coeficientes de pressão do motor (NBR 6123, Tabelas 4, 5 e 6) são de planta retangular com as faces nos eixos — o vento desta forma não foi verificado" };
if (aa === Z.faces.length && ba.id === "sem" && !$.coberturaArea) return { ok: false, naoVerificado: "todas as faces abertas e sem cobertura: o vento age nas próprias barras (NBR 6123, coeficientes de força) — o motor de vento do OrçaPRO não tem essas tabelas" };
var ha = {}, ia = [];
Z.faces.forEach(function (oa) {
var pa = _.faces[oa.id] || {}, qa = G(pa.tipo), ra = oa.legado;
if (!ra) return;
if (!qa.fechada) { ha[ra] = { fechada: false }; return; }
if (!oa.pilares.length) ia.push(oa.nome);
var sa = { fechada: true, vedacao: qa.vedacao, aberturas: [] };
var ta = Math.max(0.01, d(oa.altura, 0)), ua = qa.comH ? Math.max(0, Math.min(ta, d(pa.h, ta))) : ta;
if (qa.id === "alvenaria" && ua < ta - 0.01) sa.aberturas.push({ area: g(oa.L * (ta - ua)), dominante: true, s0: 0, s1: g(oa.L), descricao: "faixa aberta acima da alvenaria (" + f(ta - ua, 2) + " m) — abertura dominante" });
ha[ra] = sa;
});
if (ia.length) return { ok: false, naoVerificado: "face(s) fechada(s) sem pilar na linha — o vento dela não tem caminho no modelo: " + ia.join("; ") + " (desenhe os pilares da face; o fechamento é o da obra)" };
var ja = null;
if (fa === "duas-aguas") {
var ka = e(Z.contorno).map(function (oa) { return oa[0]; }), la = e(Z.contorno).map(function (oa) { return oa[1]; });
var ma = Math.max.apply(null, ka) - Math.min.apply(null, ka), na = Math.max.apply(null, la) - Math.min.apply(null, la);
ja = g(d(ga.yE, Z.yTopo) - d(Z.yBase, 0));
if (na < ma - 1e-6) return { ok: false, naoVerificado: "cobertura em duas águas com o comprimento (" + f(na, 2) + " m, ao longo da cumeeira) menor que o vão (" + f(ma, 2) + " m): a Tabela 5 da NBR 6123 pede a cumeeira ao longo do lado maior (a ≥ b) — não verificado; aumente o número de pórticos" };
if (!(ja / ma <= 6)) return { ok: false, naoVerificado: "duas águas com h/b = " + f(ja / ma, 2) + " > 6: fora da Tabela 5 da NBR 6123 — não verificado" };
if (!(d(ga.inclinacaoGraus, 0) <= 60)) return { ok: false, naoVerificado: "duas águas com θ = " + f(ga.inclinacaoGraus, 1) + "° > 60°: fora da Tabela 5 da NBR 6123 — não verificado" };
}
return { ok: true, faces: ha, coberturaIsolada: aa === 4, inclinacaoGraus: fa === "duas-aguas" ? d(ga.inclinacaoGraus, 0) : (Z.cobertura ? d(Z.cobertura.inclinacaoGraus, 0) : 0), ladoAlto: ea,
cobertura: fa, hBeiral: ja, forma: ga };
}
function P(Z, _) {
var $ = e(_);
if (!Z || !Z.ok) return { id: "nao-calculou", texto: "Não calculou", naoVerificados: $ };
if (!Z.aprovado) return { id: "reprovado", texto: "Reprovado", naoVerificados: $ };
if ($.length) return { id: "incompleto", texto: "Incompleto", naoVerificados: $, motivo: $.map(function (aa) { return aa.tema + ": " + aa.motivo; }).join(" · ") };
return { id: "aprovado", texto: "Aprovado", naoVerificados: $ };
}
function Q(Z, _, $) {
$ = $ || {};
var aa = [], ba = m(Z);
e(_.faces).forEach(function (da, ea) {
if (da.diagonais > 0 || da.pilares.length < 2) return;
if (_.tipo === "plano" && ea > 0) return;
var fa = ba.filter(function (ma) { return da.pilares.indexOf(ma.peca) >= 0; }), ga = [da.b[0] - da.a[0], da.b[1] - da.a[1]], ha = h(ga[0], ga[1]); if (!(ha > 0)) return;
ga = [ga[0] / ha, ga[1] / ha];
fa.sort(function (ma, na) { return ((ma.x - da.a[0]) * ga[0] + (ma.z - da.a[1]) * ga[1]) - ((na.x - da.a[0]) * ga[0] + (na.z - da.a[1]) * ga[1]); });
var ia = fa[0], ja = fa[1], ka = Math.max(ia.base, ja.base), la = Math.min(ia.topo, ja.topo);
if (!(la - ka > 0.3)) return;
aa.push({ plano: da.nome, a: [ia.x, ka, ia.z], b: [ja.x, la, ja.z] }, { plano: da.nome, a: [ja.x, ka, ja.z], b: [ia.x, la, ia.z] });
});
if (_.tipo === "plano" && !aa.length) return aa;
var ca = e(Z.membros).some(function (da) { return da.papelLivre === "diagonal" && Math.abs(da.X[1]) < 0.2; });
if (!ca && $.niveis !== false) e(_.niveis).forEach(function (da) {
var ea = _.eixos, fa = ea.filter(function (ka) { return ka.dir === "x"; }).map(function (ka) { return ka.c; }), ga = ea.filter(function (ka) { return ka.dir === "z"; }).map(function (ka) { return ka.c; });
if (fa.length < 2 || ga.length < 2) return;
function ha(ka, la) { return ba.some(function (ma) { return Math.abs(ma.x - ka) <= i && Math.abs(ma.z - la) <= i && ma.topo >= da.cota - 0.6; }); }
for (var ia = 0; ia + 1 < fa.length; ia++) for (var ja = 0; ja + 1 < ga.length; ja++) {
if (ha(fa[ia], ga[ja]) && ha(fa[ia + 1], ga[ja]) && ha(fa[ia], ga[ja + 1]) && ha(fa[ia + 1], ga[ja + 1])) {
aa.push({ plano: da.nome, a: [fa[ia], da.cota, ga[ja]], b: [fa[ia + 1], da.cota, ga[ja + 1]] }, { plano: da.nome, a: [fa[ia + 1], da.cota, ga[ja]], b: [fa[ia], da.cota, ga[ja + 1]] });
return;
}
}
});
return aa;
}
function R(Z, _) { return Math.sqrt(Math.pow(Z[0] - _[0], 2) + Math.pow(Z[1] - _[1], 2) + Math.pow(Z[2] - _[2], 2)); }
function S(Z, _, $) {
var aa = _ ? e(_.contorno) : [], ba = {}, ca = [], da = e($).map(String);
function ea(fa) { return aa.some(function (ga) { return Math.abs(ga[0] - fa[0]) <= 0.05 && Math.abs(ga[1] - fa[2]) <= 0.05; }); }
e(Z && Z.membros).forEach(function (fa) {
if (da.length && da.indexOf(String(fa.peca)) < 0) return;
[["ini", fa.nos[0]], ["fim", fa.nos[fa.nos.length - 1]]].forEach(function (ga) {
var ha = Z.noInfo[ga[1]]; if (!ha || ba[ga[1]] || e(ha.passa).length || !ea(ha.P)) return;
ba[ga[1]] = true; ca.push({ chave: fa.peca + ":" + ga[0], no: ga[1], P: ha.P, mid: fa.id });
});
});
return ca;
}
function T(Z, _, $) {
$ = $ || {};
var aa = d($.maxDist, 1.0), ba = [], ca = [], da = e(Z.membros);
function ea(fa, ga) { var ha = [ga.b[0] - ga.a[0], ga.b[1] - ga.a[1], ga.b[2] - ga.a[2]], ia = ha[0] * ha[0] + ha[1] * ha[1] + ha[2] * ha[2], ja = ia > 0 ? ((fa[0] - ga.a[0]) * ha[0] + (fa[1] - ga.a[1]) * ha[1] + (fa[2] - ga.a[2]) * ha[2]) / ia : 0; ja = Math.max(0, Math.min(1, ja)); var ka = [ga.a[0] + ha[0] * ja, ga.a[1] + ha[1] * ja, ga.a[2] + ha[2] * ja]; return { Q: ka, d: Math.sqrt(Math.pow(fa[0] - ka[0], 2) + Math.pow(fa[1] - ka[1], 2) + Math.pow(fa[2] - ka[2], 2)) }; }
e(_).forEach(function (fa) {
var ga = da.filter(function (qa) { return qa.peca === fa; })[0]; if (!ga) return;
var ha = da.filter(function (qa) { return qa !== ga && e(_).indexOf(qa.peca) < 0; });
if (!ha.length) ha = da.filter(function (qa) { return qa !== ga; });
var ia = {}, ja = Z.noInfo || {};
function ka(qa) { var ra = ja[qa]; return !!ra && e(ra.ends).length + e(ra.passa).length > 1; }
var la = ka(ga.nos[0]), ma = ka(ga.nos[ga.nos.length - 1]);
[["ini", ga.a], ["fim", ga.b]].forEach(function (qa) { if ((qa[0] === "ini" && la) || (qa[0] === "fim" && ma)) return; ha.forEach(function (ra) { var sa = ea(qa[1], ra); if (sa.d > 1e-4 && sa.d <= aa && (!ia[qa[0]] || sa.d < ia[qa[0]].d)) ia[qa[0]] = { Q: sa.Q, d: sa.d, alvo: ra.id }; }); });
if (!ia.ini && !ia.fim) { ca.push(fa); return; }
var na = ia.ini ? ia.ini.Q : ga.a.slice(), oa = ia.fim ? ia.fim.Q : ga.b.slice();
if (R(na, oa) < 0.05) { na = ga.a.slice(); oa = ga.b.slice(); var pa = ia.ini && (!ia.fim || ia.ini.d <= ia.fim.d) ? "ini" : "fim"; if (pa === "ini") na = ia.ini.Q; else oa = ia.fim.Q; ia = pa === "ini" ? { ini: ia.ini } : { fim: ia.fim }; }
ba.push({ peca: fa, a: na.map(g), b: oa.map(g), de: ia.ini && ia.fim ? "ambas" : (ia.ini ? "ini" : "fim"), d: g(Math.max(ia.ini ? ia.ini.d : 0, ia.fim ? ia.fim.d : 0)), alvo: (ia.ini || ia.fim).alvo });
});
return { linhas: ba, semAlvo: ca };
}
function U() { return b("AcoModeloLivre", "./acomodelolivre.js"); }
function V(Z) { return Z == null ? Z : JSON.parse(JSON.stringify(Z)); }
function W(Z) {
var _ = U(); if (!_ || !Z || !Z.envoltorio) return null;
var $ = _.ler(Z.caixas, { ids: Z.ids, acoEstrutura: Z.acoEstrutura }); if (!$.pecas.length || $.semPerfil.length || $.semAco.length) return null;
var aa = Z.apoios || {}, ba = Z.ligacoes || {}, ca;
try { ca = _.montar($, { bases: aa.bases, basePadrao: aa.basePadrao, apoios: aa.extras, ligacoes: ba.pontas, vigaPilar: ba.vigaPilar, vigaPilarX: ba.vigaPilarX, vigaPilarY: ba.vigaPilarY, padraoNovo: !!(aa.padraoNovo || ba.padraoNovo), vigaViga: ba.vigaViga, rigidezLigacoes: ba.rigidez === "sim", pontos: [] }); } catch (ya) { return null; }
var da = A(ca, { eixos: Z.envoltorio.eixos }), ea = L(da, Z.envoltorio);
var fa = {}; Object.keys(Z).forEach(function (ya) { fa[ya] = Z[ya]; });
var ga = fa.cargas = V(Z.cargas || {}); ga.areas = e(ga.areas); ga.pontuais = e(ga.pontuais);
var ha = [], ia = [], ja = [], ka = ga.vento || {};
var la = H(ea.cobertura && ea.cobertura.tipo), ma = null;
if (la.id !== "sem") {
if (!da.cobertura) ha.push({ tema: "Cobertura", motivo: "a cobertura de telha foi escolhida mas a estrutura não tem nível de topo com vigas para recebê-la" });
else if (!ga.areas.some(function (ya) { return ya.cobertura; })) {
var na = null, oa = null;
if (da.cobertura.tipo === "plana") na = _.areasPorNivel(ca).filter(function (ya) { return Math.abs(ya.cota - da.cobertura.cota) <= 0.6; })[0] || null;
else if (da.cobertura.forma && da.cobertura.forma.tipo === "duas-aguas") {
var pa = da.cobertura.forma, qa = Math.atan(d(pa.i, 0)), ra = {}; e(ca.membros).forEach(function (ya) { ra[ya.peca] = (ya.a[0] + ya.b[0]) / 2; });
oa = [["esquerda", [-Math.sin(qa), Math.cos(qa), 0], function (ya) { return ya < pa.xc; }], ["direita", [Math.sin(qa), Math.cos(qa), 0], function (ya) { return ya > pa.xc; }]].map(function (ya) {
var za = _.areaDasVigas(ca, da.cobertura.vigas.filter(function (Aa) { return ra[Aa] != null && ya[2](ra[Aa]); }), "Cobertura — água " + ya[0]);
if (za) { za.normal = ya[1].map(g); za.agua = ya[0]; }
return za;
});
if (oa[0] && oa[1]) na = oa[0]; else oa = null;
}
else na = _.areaDasVigas(ca, da.cobertura.vigas, "Cobertura");
ma = J((ea.cobertura && ea.cobertura.telha) || I(la.grupoTelha));
if (!na) ha.push({ tema: "Cobertura", motivo: "não deu para formar a área da cobertura com as vigas do topo" });
else (oa || [na]).forEach(function (ya, za) {
ya.id = "cob-envoltorio" + (za ? "-" + (za + 1) : ""); ya.nome = "Cobertura" + (ya.agua ? " — água " + ya.agua : "") + " (" + (ma ? ma.nome : la.nome) + ")"; ya.cobertura = true; ya.uso = "cobertura";
var Aa = d(ea.cobertura && ea.cobertura.inclinacaoPct, null), Ba = d(da.cobertura.inclinacaoPct, 0), Ca;
if (Aa != null && Aa > 0) { ya.inclinacaoPct = Aa; Ca = "informada pelo engenheiro"; }
else if (Ba >= 1) { ya.inclinacaoPct = Ba; Ca = "a das vigas do topo"; }
else if (ma && ma.inclMin > 0) { ya.inclinacaoPct = ma.inclMin; Ca = "o topo desenhado é plano: adotada a inclinação mínima da telha no catálogo do fabricante (" + f(ma.inclMin, 0) + " %) — confira com o projeto da cobertura"; }
else { ya.inclinacaoPct = Ba; Ca = "o topo desenhado é plano e a telha não traz inclinação mínima: informe a inclinação da cobertura"; }
ya.direcao = "auto";
ya.g = ma && ma.peso != null ? ma.peso : 0; ya.gCategoria = "G-industrializado";
ya.gTexto = ma ? ma.nome + " — " + (ma.texto || "catálogo") : "telha sem peso no catálogo";
if ((!ma || ma.peso == null) && !za) ha.push({ tema: "Cobertura", motivo: "a telha escolhida não tem peso no catálogo — o peso da telha NÃO entrou" });
ga.areas.push(ya);
ia.push({ tema: "Cobertura", decisao: "área de cobertura automática no topo" + (ya.agua ? ", água " + ya.agua : "") + " (" + f(_.areaPoligono(ya.poligono), 2) + " m²): " + ya.gTexto + " (g = " + f(ya.g, 4) + " kN/m²) + sobrecarga de cobertura (NBR 6120:2019, 6.4) com inclinação de " + f(ya.inclinacaoPct, 1) + " % (" + Ca + ")", motivo: "o engenheiro escolheu cobertura de telha no envoltório; as vigas do topo recebem a telha por faixas (terças não desenhadas não entram no modelo)" + (ya.agua ? "; duas águas: o vento entra na normal de cada água" : "") });
});
}
}
e($.naoVerificados).forEach(function (ya) { if (!ha.some(function (za) { return za.tema === ya.tema && za.motivo === ya.motivo; })) ha.push({ tema: ya.tema, motivo: ya.motivo }); });
if (e($.tipologias).length) ia.push({ tema: "Tipologia", decisao: "pórtico paramétrico: " + $.tipologias.join("; "), motivo: "estrutura gerada pela biblioteca de pórticos industriais (Metálica › Pórticos): as ligações e as bases declaradas pela tipologia valem quando a tela não escolhe outra e não há ligação desenhada" });
var sa = {}; Object.keys(ka).forEach(function (ya) { sa[ya] = ka[ya]; }); sa.coberturaArea = ga.areas.some(function (ya) { return ya.cobertura; });
if (ea.situacao !== "interna" && ea.semEscolha.length) {
var ta = da.faces.filter(function (ya) { return ea.semEscolha.indexOf(ya.id) >= 0; }).map(function (ya) { return ya.nome; });
ja.push({ tipo: "envoltorio", texto: "Envoltório: escolha o fechamento de " + ta.length + " face(s) — " + ta.join("; ") + " (a face é nova ou o modelo mudou desde a escolha). O vento depende disso: nada vira \"aberta\" sozinho.", faces: ea.semEscolha.slice(),
solucoes: [{ id: "faces-abertas", texto: "Essas faces são ABERTAS" }, { id: "rever-envoltorio", texto: "Rever o envoltório" }, { id: "interna", texto: "Dentro de outra edificação (sem vento)" }] });
}
var ua = O(da, ea, sa);
if (ua.semVento) { ga.vento = null; ia.push({ tema: "Vento", decisao: "não considerado: estrutura dentro de outra edificação", motivo: "declarado pelo engenheiro no envoltório (NBR 6123 não se aplica a estrutura protegida do vento)" }); }
else if (!ua.ok) { ga.vento = null; ha.push({ tema: "Vento (NBR 6123)", motivo: ua.naoVerificado }); }
else if (ua.cobertura === "duas-aguas" && ga.areas.some(function (ya) { return ya && ya.cobertura && !Array.isArray(ya.normal); })) {
ga.vento = null;
ha.push({ tema: "Vento (NBR 6123)", motivo: "cobertura em DUAS ÁGUAS com área de cobertura sem a normal da água (marcada à mão): a pressão de cada água entraria vertical, sem a componente horizontal — não verificado; use a cobertura de telha do envoltório (uma área por água)" });
}
else if (d(ka.v0, null) == null && (d(ka.lat, null) == null || d(ka.lon, null) == null)) {
ga.vento = null;
ja.push({ tipo: "vento-local", texto: "Vento (NBR 6123): falta o LOCAL da obra para tirar o V0 do mapa de isopletas — escreva o endereço, cole o link do mapa ou as coordenadas (ou informe o V0); se a estrutura fica dentro de outra edificação, declare isso no envoltório.", solucoes: [{ id: "vento-local", texto: "Ir ao local do vento" }, { id: "interna", texto: "Dentro de outra edificação (sem vento)" }] });
}
else {
var va = {}; Object.keys(ka).forEach(function (ya) { va[ya] = ka[ya]; });
va.faces = ua.faces; va.inclinacaoGraus = ua.inclinacaoGraus; if (ua.ladoAlto) va.ladoAlto = ua.ladoAlto;
if (ua.cobertura === "duas-aguas") { va.cobertura = "duas-aguas"; if (ua.hBeiral != null && ua.hBeiral > 0) va.h = ua.hBeiral; va.yBase = da.yBase; }
if (da.contorno && da.contorno.length >= 3) { var wa = da.contorno.map(function (ya) { return ya[0]; }), xa = da.contorno.map(function (ya) { return ya[1]; }); va.caixa = { x0: Math.min.apply(null, wa), x1: Math.max.apply(null, wa), z0: Math.min.apply(null, xa), z1: Math.max.apply(null, xa) }; }
ga.vento = va;
ia.push({ tema: "Envoltório", decisao: da.faces.map(function (ya) { var za = G((ea.faces[ya.id] || {}).tipo); return ya.nome + ": " + za.nome.toLowerCase() + (za.comH ? " (h = " + f(d((ea.faces[ya.id] || {}).h, ya.altura), 2) + " m)" : ""); }).join("; ") + "; cobertura: " + la.nome.toLowerCase(),
motivo: "faces do contorno lidas da geometria (planta " + da.tipo + "); o fechamento de cada face foi escolhido pelo engenheiro e decide os coeficientes de pressão (NBR 6123, Tabela 4) e o cpi (6.2 e Anexo D)" });
}
return { entrada: fa, env: da, fech: ea, vento: ua, naoVerificados: ha, decisoes: ia, telha: ma, problemas: ja };
}
function X(Z, _) {
if (!Z || !_) return Z;
var $ = _.env, aa = _.fech;
Z.envoltorio = { tipo: $.tipo, contorno: $.contorno, area: $.area, eixos: $.eixos, niveis: $.niveis, cobertura: $.cobertura, contagem: $.contagem, resumo: $.resumo, caixa: $.caixa, yBase: $.yBase, yTopo: $.yTopo,
situacao: aa.situacao, coberturaFechamento: { tipo: H(aa.cobertura && aa.cobertura.tipo).id, nome: H(aa.cobertura && aa.cobertura.tipo).nome, telha: _.telha },
faces: $.faces.map(function (ba) { var ca = aa.faces[ba.id] || {}, da = G(ca.tipo), ea = V(ba); ea.fechamento = { tipo: da.id, nome: da.nome, h: da.comH ? d(ca.h, ba.altura) : null, telha: ca.telha || (da.grupoTelha ? I(da.grupoTelha) : null) }; return ea; }),
vento: _.vento.semVento ? "interna" : (_.vento.ok ? "calculado" : "nao-verificado") };
Z.naoVerificados = e(_.naoVerificados).slice();
if (Z.ok) {
e(_.decisoes).forEach(function (ba) { Z.decisoes.push(ba); });
Z.naoVerificados.forEach(function (ba) { var ca = "NÃO VERIFICADO — " + ba.tema + ": " + ba.motivo; if (e(Z.avisos).indexOf(ca) < 0) Z.avisos.unshift(ca); if (e(Z.naoAbrangidos).indexOf(ca) < 0) Z.naoAbrangidos.unshift(ca); });
}
Z.situacao = P(Z, Z.naoVerificados);
return Z;
}
var Y = { ler: A, eixos: n, marcaPilar: o, prepararEntrada: W, completarResultado: X, FECHAMENTOS: E, COBERTURAS: F, fechamentoDe: G, coberturaDe: H,
fechamentoPadrao: K, casarFechamentos: L, chaveFace: N, telhaPadrao: I, telhaInfo: J,
vento: O, situacao: P, contraventar: Q, ligarSoltas: T, cantosApoio: S, pilaresPlanta: m,
_int: { grafoPlanta: p, contornoExterno: q, simplificar: u, orientacao: y, letra: k } };
a.AcoEnvoltorio = Y;
if (typeof module !== "undefined" && module.exports) module.exports = Y;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
