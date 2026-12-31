/*RA:b814a3182de54a1e3137f402b6f1d8cf:baa8033fcac86a16a8c656e60c78e481*/
(function (a) {
"use strict";
function b(T, U) {
if (a[T]) return a[T];
if (typeof require === "function") { try { return require(U); } catch (V) {} }
return null;
}
function c(T, U) { if (T == null || T === "") return U; var V = Number(T); return isFinite(V) ? V : U; }
function d(T) { return typeof T === "number" && isFinite(T); }
function e(T) { return Array.isArray(T) ? T : []; }
function f(T) { return T == null ? "" : String(T); }
function g(T) { return Math.round(T * 10000) / 10000; }
function h(T) { return Math.round(T * 1e6) / 1e6; }
function i(T) { return T == null ? T : JSON.parse(JSON.stringify(T)); }
function j(T, U) { return !!T && Object.prototype.hasOwnProperty.call(T, U); }
var k = [
{ id: "gesso-12_5", rotulo: "Forro de gesso 12,5 mm",
camadas: [{ rotulo: "Placa de gesso acartonado", material: "Gesso acartonado", e: 0.0125 }] },
{ id: "pvc-8", rotulo: "Forro de PVC 8 mm",
camadas: [{ rotulo: "Régua de PVC", material: "PVC", e: 0.008 }] },
{ id: "drywall-12_5-madeira", rotulo: "Forro de drywall 12,5 mm sobre estrutura de madeira, pintado",
estrutura: "madeira", acabamento: "pintura látex acrílica sobre fundo selador",
camadas: [{ rotulo: "Chapa de gesso acartonado ST 12,5 mm", material: "Gesso acartonado", e: 0.0125 }] }
];
var l = 2.6;
var m = { desloc: 200, inclinacao: 60, camada: 0.5, espessura: 0.6, camadas: 12 };
var n = 0.001;
function o(T) {
if (!T || typeof T !== "object") return null;
var U = e(T.camadas).filter(function (X) { return X && d(Number(X.e)) && Number(X.e) > 0 && Number(X.e) <= m.camada; }).slice(0, m.camadas)
.map(function (X) { return { rotulo: f(X.rotulo).slice(0, 80) || "Camada", material: f(X.material).slice(0, 80), e: h(Number(X.e)) }; });
if (!U.length) return null;
var V = U.reduce(function (X, Y) { return X + Y.e; }, 0);
if (!(V > 0 && V <= m.espessura)) return null;
var W = { id: f(T.id).slice(0, 60) || "custom", rotulo: f(T.rotulo).slice(0, 80) || "Forro", camadas: U, espessura: h(V) };
if (T.estrutura) W.estrutura = f(T.estrutura).slice(0, 40);
if (T.acabamento) W.acabamento = f(T.acabamento).slice(0, 80);
return W;
}
function p(T) {
for (var U = 0; U < k.length; U++) if (k[U].id === String(T)) return o(k[U]);
return null;
}
function q(T) { return Array.isArray(T) ? [Number(T[0]), Number(T[1])] : (T ? [Number(T.x), Number(T.z)] : [NaN, NaN]); }
function r(T) { return { x: h(T[0]), z: h(T[1]) }; }
function s(T) { var U = 0; for (var V = 0, W = T.length; V < W; V++) { var X = T[V], Y = T[(V + 1) % W]; U += X[0] * Y[1] - Y[0] * X[1]; } return U / 2; }
function t(T) { var U = 0; for (var V = 0, W = T.length; V < W; V++) { var X = T[V], Y = T[(V + 1) % W]; U += Math.sqrt((Y[0] - X[0]) * (Y[0] - X[0]) + (Y[1] - X[1]) * (Y[1] - X[1])); } return U; }
function u(T, U, V) {
var W = V[0] - U[0], X = V[1] - U[1], Y = W * W + X * X, Z = Y > 0 ? ((T[0] - U[0]) * W + (T[1] - U[1]) * X) / Y : 0;
Z = Math.max(0, Math.min(1, Z));
var _ = U[0] + Z * W - T[0], $ = U[1] + Z * X - T[1];
return Math.sqrt(_ * _ + $ * $);
}
function v(T, U) {
var V = T[0], W = T[1], X = false;
for (var Y = 0, Z = U.length - 1; Y < U.length; Z = Y++) {
var _ = U[Y], $ = U[Z];
if (u(T, _, $) < 1e-7) return true;
if (((_[1] > W) !== ($[1] > W)) && (V < ($[0] - _[0]) * (W - _[1]) / ($[1] - _[1]) + _[0])) X = !X;
}
return X;
}
function w(T) {
var U = T.slice(), V = true;
while (V && U.length > 3) {
V = false;
for (var W = 0; W < U.length; W++) {
var X = U[(W + U.length - 1) % U.length], Y = U[W], Z = U[(W + 1) % U.length];
if (u(Y, X, Z) < 2e-5) { U.splice(W, 1); V = true; break; }
}
}
return U;
}
function x(T) {
var U = Math.cos(c(T.rotY, 0)), V = Math.sin(c(T.rotY, 0)), W = c(T.comprimento, 0) / 2, X = c(T.espessura, 0) / 2, Y = c(T.cx, 0), Z = c(T.cz, 0);
function _(fa, ga) { return [Y + fa * U + ga * V, Z - fa * V + ga * U]; }
var $ = T.uniao || {}, aa = $.ini && d($.ini.c0) ? $.ini : { c0: -W, c1: 0 }, ba = $.fim && d($.fim.c0) ? $.fim : { c0: W, c1: 0 };
function ca(fa, ga) { return fa.c0 + c(fa.c1, 0) * ga; }
var da = [ca(aa, -X), ca(ba, -X), ca(ba, X), ca(aa, X)];
if (da[1] < da[0]) da[1] = da[0];
if (da[2] < da[3]) da[2] = da[3];
if ($.ini && d($.ini.c0) && ca(aa, 0) >= -W - 1e-4) { da[0] -= n; da[3] -= n; }
if ($.fim && d($.fim.c0) && ca(ba, 0) <= W + 1e-4) { da[1] += n; da[2] += n; }
var ea = [_(da[0], -X), _(da[1], -X), _(da[2], X), _(da[3], X)];
if (s(ea) < 0) ea.reverse();
return ea;
}
function y(T, U) {
for (var V = 0; V < U.length; V++) {
var W = U[V], X = U[(V + 1) % U.length];
if ((X[0] - W[0]) * (T[1] - W[1]) - (X[1] - W[1]) * (T[0] - W[0]) <= 1e-10) return false;
}
return true;
}
function z(T) {
var U = e(T).filter(function (ga) { return ga && c(ga.comprimento, 0) > 0.01 && c(ga.espessura, 0) > 0; });
var V = b("BimCurva", "./bimcurva.js"), W = V ? U.filter(function (ga) { return V.ehCurva(ga); }) : [], X = {}, Y = [];
if (W.length) {
U = U.filter(function (ga) { return W.indexOf(ga) < 0; });
V.contornosAmbiente(W).forEach(function (ga) { ga.pecas.forEach(function (ha) {
Y.push(ha.pts);
ha.arestas.forEach(function (ia) { if (ia.arco) X[V.chaveCorda(ia.a, ia.b)] = { c: ia.arco.c, r: ia.arco.r }; });
}); });
}
U = U.map(x);
if (!U.length && !Y.length) return { ok: false, motivo: "Não há paredes na altura do forro para fechar a região." };
function Z(ga) {
for (var ha = 0; ha < U.length; ha++) if (y(ga, U[ha])) return true;
for (var ia = 0; ia < Y.length; ia++) if (v(ga, Y[ia]) && !Y[ia].some(function (ja, ka) { return u(ga, ja, Y[ia][(ka + 1) % Y[ia].length]) < 1e-9; })) return true;
return false;
}
var _ = [];
U.forEach(function (ga) { for (var ha = 0; ha < 4; ha++) _.push([ga[ha], ga[(ha + 1) % 4]]); });
Y.forEach(function (ga) { for (var ha = 0; ha < ga.length; ha++) _.push([ga[ha], ga[(ha + 1) % ga.length]]); });
var $ = [], aa = {};
_.forEach(function (ga, ha) {
var ia = ga[0], ja = ga[1], ka = [ja[0] - ia[0], ja[1] - ia[1]], la = Math.sqrt(ka[0] * ka[0] + ka[1] * ka[1]);
if (!(la > 1e-9)) return;
var ma = [0, 1];
_.forEach(function (wa, xa) {
if (xa === ha) return;
var ya = wa[0], za = wa[1], Aa = [za[0] - ya[0], za[1] - ya[1]], Ba = ka[0] * Aa[1] - ka[1] * Aa[0];
if (Math.abs(Ba) < 1e-12 * la * Math.max(1e-9, Math.sqrt(Aa[0] * Aa[0] + Aa[1] * Aa[1]))) {
var Ca = Math.abs(ka[0] * (ya[1] - ia[1]) - ka[1] * (ya[0] - ia[0])) / la;
if (Ca < 1e-9) [ya, za].forEach(function (Fa) { var Ga = ((Fa[0] - ia[0]) * ka[0] + (Fa[1] - ia[1]) * ka[1]) / (la * la); if (Ga > 1e-9 && Ga < 1 - 1e-9) ma.push(Ga); });
return;
}
var Da = ((ya[0] - ia[0]) * Aa[1] - (ya[1] - ia[1]) * Aa[0]) / Ba, Ea = ((ya[0] - ia[0]) * ka[1] - (ya[1] - ia[1]) * ka[0]) / Ba;
if (Da > -1e-9 && Da < 1 + 1e-9 && Ea > -1e-9 && Ea < 1 + 1e-9) ma.push(Math.max(0, Math.min(1, Da)));
});
ma.sort(function (wa, xa) { return wa - xa; });
var na = [-ka[1] / la, ka[0] / la], oa = 1e-5;
for (var pa = 0; pa + 1 < ma.length; pa++) {
if ((ma[pa + 1] - ma[pa]) * la < 1e-7) continue;
var qa = [ia[0] + ka[0] * ma[pa], ia[1] + ka[1] * ma[pa]], ra = [ia[0] + ka[0] * ma[pa + 1], ia[1] + ka[1] * ma[pa + 1]];
var sa = [(qa[0] + ra[0]) / 2, (qa[1] + ra[1]) / 2];
if (Z([sa[0] + na[0] * oa, sa[1] + na[1] * oa]) === Z([sa[0] - na[0] * oa, sa[1] - na[1] * oa])) continue;
var ta = Math.round(qa[0] * 1e6) + "," + Math.round(qa[1] * 1e6), ua = Math.round(ra[0] * 1e6) + "," + Math.round(ra[1] * 1e6);
var va = ta < ua ? ta + "|" + ua : ua + "|" + ta;
if (aa[va]) continue;
aa[va] = 1; $.push([qa, ra]);
}
});
if (!$.length) return { ok: false, motivo: "O ponto não está numa região fechada por paredes.", naUniao: Z };
var ba = [], ca = [];
function da(ga) {
for (var ha = 0; ha < ba.length; ha++) if (Math.abs(ba[ha][0] - ga[0]) < 1e-6 && Math.abs(ba[ha][1] - ga[1]) < 1e-6) return ha;
ba.push([ga[0], ga[1]]); ca.push([]); return ba.length - 1;
}
var ea = [];
$.forEach(function (ga) {
var ha = da(ga[0]), ia = da(ga[1]); if (ha === ia) return;
var ja = { de: ha, para: ia }, ka = { de: ia, para: ha };
ja.par = ka; ka.par = ja;
[ja, ka].forEach(function (la) { la.ang = Math.atan2(ba[la.para][1] - ba[la.de][1], ba[la.para][0] - ba[la.de][0]); ea.push(la); ca[la.de].push(la); });
});
ca.forEach(function (ga) { ga.sort(function (ha, ia) { return ha.ang - ia.ang; }); });
var fa = [];
ea.forEach(function (ga) {
if (ga.usada) return;
var ha = [], ia = ga, ja = 0;
while (ia && !ia.usada && ja++ < 100000) {
ia.usada = true; ha.push(ba[ia.de]);
var ka = ca[ia.para], la = ka.indexOf(ia.par);
ia = ka[(la - 1 + ka.length) % ka.length];
}
if (ha.length >= 3) fa.push({ pts: ha, area: s(ha) });
});
return { ok: true, lacos: fa, naUniao: Z, arcos: X, temCurva: W.length > 0 };
}
function A(T, U) {
var V = q(U);
if (!d(V[0]) || !d(V[1])) return { ok: false, motivo: "Ponto inválido." };
var W = z(T);
if (W.naUniao && W.naUniao(V)) return { ok: false, motivo: "O ponto caiu em cima de uma parede: clique dentro da sala." };
if (!W.ok) return W;
var X = W.lacos, Y = W.arcos, Z = { length: W.temCurva ? 1 : 0 };
var _ = X.filter(function (fa) { return fa.area > 1e-9; });
var $ = _.filter(function (fa) { return v(V, fa.pts); }).sort(function (fa, ga) { return fa.area - ga.area; });
if (!$.length) return { ok: false, motivo: "O ponto não está numa região fechada por paredes (feche a sala ou desenhe o contorno)." };
var aa = $[0], ba = [];
X.forEach(function (fa) {
if (!(fa.area < -1e-9)) return;
var ga = -fa.area;
var ha = _.filter(function (ia) { return ia.area > ga + 1e-9 && fa.pts.every(function (ja) { return v(ja, ia.pts); }); }).sort(function (ia, ja) { return ia.area - ja.area; })[0];
if (ha === aa) ba.push(w(fa.pts));
});
var ca = w(aa.pts);
var da = ba.reduce(function (fa, ga) { return fa + Math.abs(s(ga)); }, 0);
var ea = { ok: true, contorno: ca, furos: ba, area: Math.abs(s(ca)) - da };
if (Z.length) ea.arcos = Y;
return ea;
}
function B(T, U) {
return e(T).filter(function (V) {
if (!V || V.tipo !== "parede" || V.delimitaAmbiente === false) return false;
var W = c(V.cy, 0) - c(V.altura, 0) / 2, X = c(V.cy, 0) + c(V.altura, 0) / 2;
return W <= U + 1e-6 && X >= U - 1e-6;
});
}
function C(T) {
var U = {};
e(T).forEach(function (V) { if (V && V.id != null && V.elevacao != null && V.elevacao !== "" && d(Number(V.elevacao))) U[String(V.id)] = Number(V.elevacao); });
return U;
}
function D(T) { return o(T.tipoForro) || p(T.tipoId) || o(k[0]); }
function E(T, U, V) {
var W = c(T.inclinacao, 0);
if (!(W > 0)) return c(T.cota, 0);
var X = c(T.dirInclinacao, 0) * Math.PI / 180, Y = Math.cos(X), Z = Math.sin(X);
return c(T.cota, 0) + (U * Y + V * Z - c(T.projMin, 0)) * Math.tan(W * Math.PI / 180);
}
function F(T, U, V) {
var W = e(V.caixas).filter(function (Y) { if (!Y || Y.tipo !== "escada" || !Y.escada || !Y.escada.vao || Y.escada.vaoAviso) return false; var Z = Y.escada.par, _ = c(Z.base, 0) + c(Z.desnivel, 0); return U.cota < _ + 0.01 && U.cota > _ - 1.0; });
if (!W.length) return null; var X = i(T); X.furos = e(X.furos).concat(W.map(function (Y) { return { pts: i(Y.escada.vao) }; })); return X;
}
function G(T, U, V) {
var W = b("BimArq", "./bimarq.js"), X = i(T), Y = [];
X.tipo = "forro"; X.ifc = "IFCCOVERING";
var Z = C(V), _;
if (X.nivelId != null && j(Z, String(X.nivelId))) _ = Z[String(X.nivelId)];
else {
_ = c(X.base, 0);
if (X.nivelId != null && e(V).length) Y.push("O nível do forro não existe mais na obra: ficou na cota em que nasceu.");
}
var $ = d(Number(X.deslocNivel)) && X.deslocNivel !== null ? Number(X.deslocNivel) : l;
var aa = D(T);
X.tipoForro = aa; X.tipoId = aa.id; X.espessura = aa.espessura;
X.deslocNivelEf = h($); X.elevNivel = h(_); X.cota = h(_ + $);
X.inclinacao = d(Number(T.inclinacao)) && T.inclinacao !== null ? Math.max(0, Math.min(m.inclinacao, Number(T.inclinacao))) : 0;
X.dirInclinacao = d(Number(T.dirInclinacao)) && T.dirInclinacao !== null ? Number(T.dirInclinacao) : 0;
X.modo = T.ponto && !e(T.contorno).length ? "automatico" : "contorno";
var ba = null, ca = [];
if (!W) Y.push("O motor do modelador (js/bimarq.js) não carregou.");
else if (X.modo === "contorno") {
var da = W.validarPoligono(T.contorno);
if (da.ok) ba = da.pts; else Y.push(da.motivo);
} else {
var ea = A(B(U && U.caixas, X.cota), T.ponto);
if (ea.ok) { ba = ea.contorno; ca = ea.furos.slice(); } else Y.push(ea.motivo);
}
var fa = b("BimCurva", "./bimcurva.js"), ga = null;
if (fa && X.modo === "contorno" && fa.temArco(T.contorno) && W) {
var ha = fa.contornoValido(T.contorno, W);
if (ha.ok) { ba = ha.pts; ga = ha.chaves; Y = Y.filter(function (Ba) { return Ba !== (da && da.motivo); }); }
}
if (X.modo !== "contorno" && ea && ea.ok && ea.arcos) ga = ea.arcos;
if (ba && W) {
e(T.furos).forEach(function (Ba, Ca) {
var Da = W.validarFuro(ba, Ba && Ba.pts, ca.map(function (Ea) { return { pts: Ea.map(r) }; }));
if (Da.ok) ca.push(Da.pts); else Y.push("furo " + (Ca + 1) + " ignorado: " + Da.motivo);
});
}
X.ok = !!ba;
if (!ba) {
X.contorno = e(T.contorno); X.furos = []; X.area = 0; X.areaBruta = 0; X.areaFuros = 0; X.perimetro = 0; X.volume = 0;
X.avisos = Y; return X;
}
var ia = X.inclinacao * Math.PI / 180, ja = ia > 0 ? 1 / Math.cos(ia) : 1, ka = Math.tan(ia);
var la = X.dirInclinacao * Math.PI / 180, ma = Math.cos(la), na = Math.sin(la);
function oa(Ba) { return Ba[0] * ma + Ba[1] * na; }
X.projMin = h(ia > 0 ? Math.min.apply(null, ba.map(oa)) : 0);
function pa(Ba) {
var Ca = 0;
for (var Da = 0; Da < Ba.length; Da++) {
var Ea = Ba[Da], Fa = Ba[(Da + 1) % Ba.length], Ga = (oa(Fa) - oa(Ea)) * ka;
Ca += Math.sqrt((Fa[0] - Ea[0]) * (Fa[0] - Ea[0]) + (Fa[1] - Ea[1]) * (Fa[1] - Ea[1]) + Ga * Ga);
}
return Ca;
}
var qa = Math.abs(s(ba)), ra = ca.reduce(function (Ba, Ca) { return Ba + Math.abs(s(Ca)); }, 0);
var sa = pa(ba) + ca.reduce(function (Ba, Ca) { return Ba + pa(Ca); }, 0);
if (ga && fa) {
var ta = fa.corrigirArcos(ba, ga, true), ua = ca.map(function (Ba) { return fa.corrigirArcos(Ba, ga, false); });
qa = qa + ta.regiao; ra = ca.reduce(function (Ba, Ca, Da) { return Ba + Math.abs(s(Ca)) - ua[Da].regiao; }, 0);
if (!(ia > 0)) sa += ta.perimetro + ua.reduce(function (Ba, Ca) { return Ba + Ca.perimetro; }, 0);
}
X.contorno = ba.map(r); X.furos = ca.map(function (Ba) { return { pts: Ba.map(r) }; });
if (X.modo === "contorno" && !ga && e(T.contorno).length === X.contorno.length) e(T.contorno).forEach(function (Ba, Ca) { if (Ba && Ba.pr != null && Ba.pr !== "") { X.contorno[Ca].pr = Ba.pr; if (Ba.pf) X.contorno[Ca].pf = Ba.pf; if (Ba.po != null) X.contorno[Ca].po = Ba.po; } });
X.areaBruta = g(qa * ja); X.areaFuros = g(ra * ja); X.area = g((qa - ra) * ja);
X.perimetro = g(sa); X.volume = h((qa - ra) * ja * aa.espessura);
var va = ba.map(function (Ba) { return Ba[0]; }), wa = ba.map(function (Ba) { return Ba[1]; });
var xa = Math.min.apply(null, va), ya = Math.max.apply(null, va), za = Math.min.apply(null, wa), Aa = Math.max.apply(null, wa);
X.cx = h((xa + ya) / 2); X.cz = h((za + Aa) / 2); X.comprimento = h(ya - xa); X.largura = h(Aa - za);
X.cy = h(X.cota + aa.espessura / 2); X.altura = aa.espessura;
if (Y.length) X.avisos = Y; else delete X.avisos;
return X;
}
function H(T) {
var U = 0, V = 0, W = 0;
for (var X = 0, Y = T.length; X < Y; X++) {
var Z = T[X], _ = T[(X + 1) % Y], $ = Z[0] * _[1] - _[0] * Z[1];
U += $; V += (Z[0] + _[0]) * $; W += (Z[1] + _[1]) * $;
}
return Math.abs(U) > 1e-12 ? [V / (3 * U), W / (3 * U)] : null;
}
function I(T, U) {
function V(fa) { return fa && v(fa, T) && !U.some(function (ga) { return ga.length >= 3 && v(fa, ga); }); }
var W = H(T);
if (V(W)) return W;
var X = T.map(function (fa) { return fa[1]; }), Y = Math.min.apply(null, X), Z = Math.max.apply(null, X);
var _ = [W ? W[1] : (Y + Z) / 2, 0.5, 0.25, 0.75, 0.125, 0.375, 0.625, 0.875].map(function (fa, ga) { return ga === 0 ? fa : Y + (Z - Y) * fa; });
for (var $ = 0; $ < _.length; $++) {
var aa = _[$], ba = [];
[T].concat(U).forEach(function (fa) {
for (var ga = 0, ha = fa.length; ga < ha; ga++) {
var ia = fa[ga], ja = fa[(ga + 1) % ha];
if ((ia[1] > aa) !== (ja[1] > aa)) ba.push(ia[0] + (aa - ia[1]) * (ja[0] - ia[0]) / (ja[1] - ia[1]));
}
});
ba.sort(function (fa, ga) { return fa - ga; });
var ca = null;
for (var da = 0; da + 1 < ba.length; da += 2) if (!ca || ba[da + 1] - ba[da] > ca[1] - ca[0]) ca = [ba[da], ba[da + 1]];
if (ca && ca[1] - ca[0] > 1e-6) { var ea = [(ca[0] + ca[1]) / 2, aa]; if (V(ea)) return ea; }
}
return null;
}
function J(T) {
if (!T || T.ok === false) return null;
if (T.modo === "automatico" && T.ponto && d(Number(T.ponto.x)) && d(Number(T.ponto.z))) return [Number(T.ponto.x), Number(T.ponto.z)];
var U = e(T.contorno).map(q);
if (U.length < 3 || U.some(function (V) { return !d(V[0]) || !d(V[1]); })) return null;
return I(U, e(T.furos).map(function (V) { return e(V && V.pts).map(q); }));
}
function K(T) { return T == null || T === "" ? null : String(T); }
function L(T, U) {
var V = K(T.nivelId), W = K(U.nivelId), X = U.calc || {};
if (V != null && W != null) return V === W;
return d(X.base) && d(X.topo) && d(T.cota) && T.cota >= X.base - 1e-6 && T.cota <= X.topo + 1e-6;
}
function M(T, U) {
var V = J(T); if (!V) return null;
for (var W = 0; W < U.length; W++) {
var X = U[W], Y = X && X.calc;
if (!Y || Y.estado !== "delimitado" || e(Y.contorno).length < 3 || !L(T, X)) continue;
var Z = e(Y.contorno).map(q);
if (!v(V, Z)) continue;
if (e(Y.furos).some(function (_) { var $ = e(_).map(q); return $.length >= 3 && v(V, $) && !e($).some(function (aa, ba) { return u(V, aa, $[(ba + 1) % $.length]) < 1e-7; }); })) continue;
return X;
}
return null;
}
function N(T) {
if (!T || !e(T.forros).length) return T;
var U = e(T.ambientes);
T.forros.forEach(function (V) {
if (!V) return;
delete V.ambienteId;
var W = U.length ? M(V, U) : null;
if (W) V.ambienteId = String(W.id);
});
return T;
}
function O(T) {
var U = b("BimEdit", "./bimedit.js");
return !!(U && U.opForroValida && U.opForroValida(T));
}
var P = ["nivelId", "base", "contorno", "ponto", "furos", "tipoId", "tipoForro", "deslocNivel", "inclinacao", "dirInclinacao", "delimitaAmbiente", "telhado"];
function Q(T, U) {
var V = null; e(U && U.telhados).forEach(function (ga) { if (ga && String(ga.id) === String(T.telhado)) V = ga; });
var W = i(T);
if (!V || !V.ok || !e(V.beirais).length) { W.contorno = []; delete W.ponto; W.furos = []; W._semTelhado = !V ? "O telhado deste forro foi apagado: o forro não tem onde apoiar. Apague-o também ou refaça o conjunto." : "O telhado deste forro não fechou: o forro não tem onde apoiar."; return W; }
var X = null, Y = -1;
e(V.aguasCalc).forEach(function (ga) { var ha = ga.plano || {}; if (Math.sqrt((ha.bx || 0) * (ha.bx || 0) + (ha.bz || 0) * (ha.bz || 0)) > 1e-9 && c(ga.area, 0) > Y) { Y = c(ga.area, 0); X = ga; } });
W.contorno = V.beirais.map(function (ga) { return { x: h(ga.x), z: h(ga.z) }; }); delete W.ponto; W.furos = [];
if (!X) { W.inclinacao = 0; W.dirInclinacao = 0; W.deslocNivel = h(c(V.cotaApoio, 0) - c(V.elevNivel, 0)); if (V.nivelId != null) W.nivelId = V.nivelId; return W; }
var Z = X.plano, _ = Math.sqrt(Z.bx * Z.bx + Z.bz * Z.bz), $ = Math.atan2(Z.bz, Z.bx), aa = Z.bx / _, ba = Z.bz / _, ca = Infinity, da = 0, ea = 0;
W.contorno.forEach(function (ga) { var ha = ga.x * aa + ga.z * ba; if (ha < ca) { ca = ha; da = ga.x; ea = ga.z; } });
var fa = Z.a + Z.bx * da + Z.bz * ea;
W.inclinacao = Math.min(m.inclinacao, h(Math.atan(_) * 180 / Math.PI)); W.dirInclinacao = h($ * 180 / Math.PI);
if (V.nivelId != null) { W.nivelId = V.nivelId; W.deslocNivel = h(fa - c(V.elevNivel, 0)); } else { delete W.nivelId; W.base = c(V.elevNivel, 0); W.deslocNivel = h(fa - c(V.elevNivel, 0)); }
W.deslocNivel = Math.max(-m.desloc, Math.min(m.desloc, W.deslocNivel));
return W;
}
function R(T) {
return e(T).map(function (U) {
var V = q(U), W = { x: h(V[0]), z: h(V[1]) };
if (U && U.m && d(Number(U.m.x)) && d(Number(U.m.z))) W.m = { x: h(Number(U.m.x)), z: h(Number(U.m.z)) };
if (U && U.pr != null && U.pr !== "") { W.pr = U.pr; if (U.pf) W.pf = U.pf; if (d(Number(U.po)) && U.po !== null) W.po = Number(U.po); }
return W;
});
}
var S = {
TIPOS: k, DESLOC_PADRAO: l, LIM: m, CAMPOS: P,
tipo: function (T) { return p(T) || o(k[0]); },
normTipo: o,
regiaoFechada: A,
montarLacos: z, retangulo: x, semColineares: w,
paredesNaCota: B,
calcular: G,
cotaEm: E,
opValida: O,
ligarAmbientes: N,
ambienteDoForro: M,
pontoDoForro: J,
op: function (T, U) {
U = U || {};
var V = { op: "forro", id: T };
if (U.contorno) V.contorno = R(U.contorno);
else if (U.ponto) { var W = q(U.ponto); V.ponto = { x: h(W[0]), z: h(W[1]) }; }
if (e(U.furos).length) V.furos = e(U.furos).map(function (Y) { return { pts: R(Y && Y.pts ? Y.pts : Y) }; });
if (U.nivelId != null) V.nivelId = String(U.nivelId);
if (d(Number(U.base)) && U.base !== null) V.base = h(Number(U.base));
if (U.tipoForro) { var X = o(U.tipoForro); if (X) V.tipoForro = { id: X.id, rotulo: X.rotulo, camadas: X.camadas }; }
if (U.tipoId != null && !V.tipoForro) V.tipoId = String(U.tipoId);
["deslocNivel", "inclinacao", "dirInclinacao"].forEach(function (Y) { if (d(Number(U[Y])) && U[Y] !== null && U[Y] !== "") V[Y] = h(Number(U[Y])); });
if (U.delimitaAmbiente === false) V.delimitaAmbiente = false;
return O(V) ? V : null;
},
opTrocarTipo: function (T, U, V) {
if (p(V)) return { op: "forro", id: U, tipoId: String(V), tipoForro: null };
var W = e(T && T.forros).filter(function (X) { return X && X.tipoForro && X.tipoForro.id === String(V); })[0];
if (W) return { op: "forro", id: U, tipoForro: { id: W.tipoForro.id, rotulo: W.tipoForro.rotulo, camadas: i(W.tipoForro.camadas) } };
return null;
},
aplicarOp: function (T, U) {
if (!T || !U) return false;
var V = U.forros || (U.forros = {}), W = U.ordemFo || (U.ordemFo = []);
if (T.op === "forro") {
if (!O(T)) return false;
var X = V[T.id], Y = !X;
if (Y && !e(T.contorno).length && !T.ponto) return false;
if (Y) { X = V[T.id] = { id: T.id, tipo: "forro" }; W.push(T.id); }
P.forEach(function (ea) {
if (!j(T, ea)) return;
if (T[ea] === null) { delete X[ea]; return; }
if (ea === "delimitaAmbiente") { if (T[ea] === false) X[ea] = false; else delete X[ea]; return; }
X[ea] = i(T[ea]);
});
if (j(T, "contorno") && T.contorno) delete X.ponto;
else if (j(T, "ponto") && T.ponto) delete X.contorno;
if (j(T, "tipoId") && T.tipoId != null && !j(T, "tipoForro")) delete X.tipoForro;
return true;
}
var Z = V[T.id]; if (!Z) return false;
if (T.op === "apagar") { delete V[T.id]; W.splice(W.indexOf(T.id), 1); return true; }
if (T.op === "orcar") {
var _ = b("BimEdit", "./bimedit.js");
Z.servicos = _ && _.limparServicos ? _.limparServicos(T.servicos) : []; return true;
}
if (T.op === "mover") {
var $ = c(T.dx, NaN), aa = c(T.dz, NaN);
if (Z.ponto && !e(Z.contorno).length) {
if (d($) || d(aa)) { Z.ponto = { x: h(Z.ponto.x + (d($) ? $ : 0)), z: h(Z.ponto.z + (d(aa) ? aa : 0)) }; }
else if (d(Number(T.cx)) && d(Number(T.cz))) Z.ponto = { x: h(Number(T.cx)), z: h(Number(T.cz)) };
else return false;
return true;
}
var ba = e(Z.contorno).map(q); if (!ba.length) return false;
if (!(d($) || d(aa))) {
if (!(d(Number(T.cx)) && d(Number(T.cz)))) return false;
var ca = ba.map(function (ea) { return ea[0]; }), da = ba.map(function (ea) { return ea[1]; });
$ = Number(T.cx) - (Math.min.apply(null, ca) + Math.max.apply(null, ca)) / 2;
aa = Number(T.cz) - (Math.min.apply(null, da) + Math.max.apply(null, da)) / 2;
}
$ = d($) ? $ : 0; aa = d(aa) ? aa : 0;
Z.contorno = e(Z.contorno).map(function (ea) { var fa = q(ea), ga = { x: h(fa[0] + $), z: h(fa[1] + aa) }; if (ea && ea.m) ga.m = { x: h(c(ea.m.x, 0) + $), z: h(c(ea.m.z, 0) + aa) }; return ga; });
Z.furos = e(Z.furos).map(function (ea) { return { pts: e(ea && ea.pts).map(function (fa) { var ga = q(fa); return { x: h(ga[0] + $), z: h(ga[1] + aa) }; }) }; });
return true;
}
return false;
},
vincular: function (T, U) {
if (!T || !T.forros || !U) return;
var V = b("BimContorno", "./bimcontorno.js");
if (!V || !V.temVinculo) return;
e(T.ordemFo).forEach(function (W) {
var X = T.forros[W];
if (!X || !e(X.contorno).length || !V.temVinculo(X.contorno)) return;
var Y = V.resolverVinculos(U.caixas, X.contorno, V.ROT_PECA.forro);
if (!Y.usouGravado) X.contorno = Y.contorno;
(T.vincForro || (T.vincForro = {}))[String(W)] = Y;
});
},
fim: function (T, U, V) {
if (!T || !T.forros || !U) return U;
U.forros = e(T.ordemFo).map(function (W) {
var X = T.forros[W];
if (X && X.telhado != null) X = Q(X, U);
var Y = G(X, U, V), Z = Y && F(X, Y, U); if (Z) Y = G(Z, U, V);
var _ = T.vincForro && T.vincForro[String(W)];
if (Y && Y._semTelhado) { Y.ok = false; Y.avisos = [Y._semTelhado]; delete Y._semTelhado; }
if (_ && Y) {
Y.segueParedes = { ligadas: _.ligadas, total: e(Y.contorno).length, mudou: !!_.mudou, usouGravado: !!_.usouGravado };
if (_.avisos.length) Y.avisos = e(Y.avisos).concat(_.avisos);
if (_.problemas.length) Y.problemas = e(Y.problemas).concat(_.problemas);
}
return Y;
});
return U;
},
medidas: function (T) {
if (!T) return {};
return { un: 1, area: g(c(T.area, 0)), areaBruta: g(c(T.areaBruta, 0)), comprimento: g(c(T.perimetro, 0)), volume: g(c(T.volume, 0)) };
}
};
a.BimForro = S;
if (typeof module !== "undefined" && module.exports) module.exports = S;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
