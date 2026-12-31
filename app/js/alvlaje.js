/*RA:1ab8034f62a9974e8ca2eccebdb34b4e:f16b82552c374c788e6ff2f1b2eab4f2*/
(function (a) {
"use strict";
function b(W, X) { if (a[W]) return a[W]; if (typeof require === "function") { try { return require(X); } catch (Y) {} } return null; }
function c() { return b("ConcLaje", "./conclaje.js"); }
function d() { return b("ConcDetalhe", "./concdetalhe.js"); }
function e() { return b("ConcViga", "./concviga.js"); }
function f(W) { return Array.isArray(W) ? W : []; }
function g(W, X) { if (W == null || W === "") return X; var Y = Number(W); return isFinite(Y) ? Y : X; }
function h(W, X) { return Number(W).toFixed(X == null ? 2 : X).replace(".", ","); }
var i = { residencial: 2.5, escritorio: 3, loja: 3, deposito: 3 };
var j = 1200, k = 0.12, l = 1.30, m = 1.5, n = 0.9, o = 0.1;
var p = ["v0", "u1", "v1", "u0"], q = { u0: "u1", u1: "u0", v0: "v1", v1: "v0" };
function r(W, X, Y) { var Z = false; for (var _ = 0, $ = W.length - 1; _ < W.length; $ = _++) if ((W[_].v > Y) !== (W[$].v > Y) && X < (W[$].u - W[_].u) * (Y - W[_].v) / (W[$].v - W[_].v) + W[_].u) Z = !Z; return Z; }
function s(W) {
var X = 0, Y = 0; W.forEach(function (_, $) { var aa = W[($ + 1) % W.length], ba = aa.x - _.x, ca = aa.z - _.z, da = Math.sqrt(ba * ba + ca * ca); if (da > X + 1e-6) { X = da; Y = Math.atan2(ca, ba); } });
var Z = Y * 180 / Math.PI; while (Z > 45.001) Z -= 90; while (Z <= -45) Z += 90; if (Math.abs(Z) < 0.05) Z = 0; return Z * Math.PI / 180;
}
function t(W, X) { return function (Y) { return { u: Y.x * W + Y.z * X, v: -Y.x * X + Y.z * W }; }; }
function u(W, X) {
var Y = []; W.concat([]).sort(function (Z, _) { return Z - _; }).forEach(function (Z) { if (!Y.length || Z - Y[Y.length - 1] > k) Y.push(Z); });
X.forEach(function (Z) { if (!Y.some(function (_) { return Math.abs(Z - _) <= k; })) Y.push(Z); }); return Y.sort(function (Z, _) { return Z - _; });
}
function v(W, X, Y) {
var Z = s(W.contorno), _ = Math.cos(Z), $ = Math.sin(Z), aa = t(_, $), ba = W.contorno.map(aa), ca = f(W.furos).map(function (pa) { return pa.map(aa); }), da = [], ea = [], fa = [];
X.forEach(function (pa) {
var qa = aa(pa.a), ra = aa(pa.b), sa = Math.abs(ra.u - qa.u), ta = Math.abs(ra.v - qa.v);
if (ta <= 0.05 + 0.03 * sa) da.push({ w: pa, em: (qa.v + ra.v) / 2, a: Math.min(qa.u, ra.u), b: Math.max(qa.u, ra.u), t: pa.t }); else if (sa <= 0.05 + 0.03 * ta) ea.push({ w: pa, em: (qa.u + ra.u) / 2, a: Math.min(qa.v, ra.v), b: Math.max(qa.v, ra.v), t: pa.t }); else fa.push(pa);
});
var ga = [], ha = []; [ba].concat(ca).forEach(function (pa) { pa.forEach(function (qa) { ga.push(qa.u); ha.push(qa.v); }); });
da.forEach(function (pa) { ga.push(pa.a, pa.b); }); ea.forEach(function (pa) { ha.push(pa.a, pa.b); });
var ia = u(ea.map(function (pa) { return pa.em; }), ga), ja = u(da.map(function (pa) { return pa.em; }), ha), ka = { c: _, s: $, giro: Z, f: aa, U: ia, V: ja, C: ba, F: ca, H: da, Vt: ea, tortas: fa, nu: ia.length - 1, nv: ja.length - 1, tem: {} };
var la, ma; for (la = 0; la < ka.nu; la++) for (ma = 0; ma < ka.nv; ma++) { var na = (ia[la] + ia[la + 1]) / 2, oa = (ja[ma] + ja[ma + 1]) / 2; if (r(ba, na, oa) && !ca.some(function (pa) { return r(pa, na, oa); })) ka.tem[la + "," + ma] = 1; }
ka.ap = { u: {}, v: {} };
[["u", ea, ia, ja], ["v", da, ja, ia]].forEach(function (pa) {
if (Y && Y !== pa[0]) return;
pa[2].forEach(function (qa, ra) {
var sa = pa[1].filter(function (Ba) { return Math.abs(Ba.em - qa) <= k; }), ta = [], ua = pa[3].length - 1, va;
for (va = 0; va < ua; va++) { var wa = (pa[3][va] + pa[3][va + 1]) / 2, xa = sa.filter(function (Ba) { return wa > Ba.a && wa < Ba.b; })[0]; ta.push(xa || null); }
for (va = 0; va < ua; va++) {
if (ta[va]) { ka.ap[pa[0]][ra + "," + va] = { w: ta[va].w, t: ta[va].t }; continue; }
var ya = va, za = va; while (ya >= 0 && !ta[ya]) ya--; while (za < ua && !ta[za]) za++;
var Aa = ya >= 0 && za < ua ? pa[3][za] - pa[3][ya + 1] : 99; if (Aa <= l + 1e-6) ka.ap[pa[0]][ra + "," + va] = { vao: Aa, t: ta[ya].t };
}
});
});
return ka;
}
function w(W, X, Y, Z) { return W.ap[X][Y + "," + Z] || null; }
function x(W) {
var X = {}, Y = [];
Object.keys(W.tem).forEach(function (Z) {
if (X[Z]) return; var _ = [Z], $ = []; X[Z] = 1;
while (_.length) {
var aa = _.pop(), ba = aa.split(","), ca = +ba[0], da = +ba[1]; $.push([ca, da]);
[[ca + 1, da, "u", ca + 1, da], [ca - 1, da, "u", ca, da], [ca, da + 1, "v", da + 1, ca], [ca, da - 1, "v", da, ca]].forEach(function (ea) { var fa = ea[0] + "," + ea[1]; if (!W.tem[fa] || X[fa] || w(W, ea[2], ea[3], ea[4])) return; X[fa] = 1; _.push(fa); });
}
Y.push($);
}); return Y;
}
function y(W, X, Y) {
var Z = Y.charAt(0), _ = Y === "u0" ? X.i0 : (Y === "u1" ? X.i1 : (Y === "v0" ? X.j0 : X.j1)), $ = Z === "u" ? X.j0 : X.i0, aa = Z === "u" ? X.j1 : X.i1, ba = Z === "u" ? W.V : W.U, ca = 0, da = 0, ea = 0, fa = 0, ga = [], ha;
for (ha = $; ha < aa; ha++) { var ia = w(W, Z, _, ha), ja = ba[ha + 1] - ba[ha]; ca += ja; ga.push(ia ? 1 : 0); if (ia) { da += ja; ea += ia.t * ja; if (ia.vao) fa = Math.max(fa, ia.vao); } }
return { L: ca, fr: ca > 0 ? da / ca : 0, t: da > 0 ? ea / da : 0, vao: fa, st: ga, k: _, a: $, b: aa, eixo: Z };
}
function z(W, X, Y) {
var Z = null; p.forEach(function (aa) { var ba = y(W, X, aa); if (Z || ba.fr >= n || ba.fr <= o) return; for (var ca = 1; ca < ba.st.length; ca++) if (ba.st[ca] !== ba.st[ca - 1]) { Z = { eixo: ba.eixo, em: ba.a + ca }; break; } });
if (!Z || Y > 12) return [X]; var _ = { i0: X.i0, i1: X.i1, j0: X.j0, j1: X.j1 }, $ = { i0: X.i0, i1: X.i1, j0: X.j0, j1: X.j1 };
if (Z.eixo === "u") { _.j1 = Z.em; $.j0 = Z.em; } else { _.i1 = Z.em; $.i0 = Z.em; } return z(W, _, Y + 1).concat(z(W, $, Y + 1));
}
function A(W, X) {
var Y = {}, Z = []; W.forEach(function (_) { var $ = X ? _[1] : _[0], aa = X ? _[0] : _[1]; (Y[$] = Y[$] || []).push(aa); });
Object.keys(Y).map(Number).sort(function (_, $) { return _ - $; }).forEach(function (_) {
var $ = Y[_].sort(function (fa, ga) { return fa - ga; }), aa = 0; while (aa < $.length) { var ba = aa; while (ba + 1 < $.length && $[ba + 1] === $[ba] + 1) ba++; var ca = $[aa], da = $[ba] + 1, ea = Z.filter(function (fa) { return fa.p === ca && fa.q === da && fa.b === _; })[0]; if (ea) ea.b = _ + 1; else Z.push({ p: ca, q: da, a: _, b: _ + 1 }); aa = ba + 1; }
});
return Z.map(function (_) { return X ? { i0: _.p, i1: _.q, j0: _.a, j1: _.b } : { i0: _.a, i1: _.b, j0: _.p, j1: _.q }; });
}
function B(W, X) {
var Y = {}; p.forEach(function (da) { Y[da] = y(W, X, da); Y[da].tem = Y[da].fr >= n; }); var Z = W.U[X.i1] - W.U[X.i0], _ = W.V[X.j1] - W.V[X.j0], $ = Y.u0.tem && Y.u1.tem, aa = Y.v0.tem && Y.v1.tem, ba = { S: Y, du: Z, dv: _ };
if ($ && aa) { ba.x = Z <= _ ? "u" : "v"; ba.classe = Math.max(Z, _) / Math.min(Z, _) > 2 + 1e-9 ? "uma" : "duas"; return ba; }
if ($ || aa) { ba.x = $ ? "u" : "v"; ba.classe = "uma"; return ba; }
var ca = p.filter(function (da) { return Y[da].tem; }).sort(function (da, ea) { return (da.charAt(0) === "u" ? Z : _) - (ea.charAt(0) === "u" ? Z : _); })[0];
if (ca) { ba.x = ca.charAt(0); ba.apoio = ca; ba.classe = (ba.x === "u" ? Z : _) <= m ? "balanco" : "pendente"; ba.motivo = "só tem parede de um lado e avança " + h(ba.x === "u" ? Z : _) + " m: precisa de viga ou parede do outro lado"; return ba; }
ba.classe = "pendente"; ba.canto = true; ba.motivo = "não encosta em parede estrutural nenhuma"; return ba;
}
function C(W) {
var X = []; x(W).forEach(function (Y) {
var Z = Y.map(function (ba) { return ba[0]; }), _ = Y.map(function (ba) { return ba[1]; }), $ = { i0: Math.min.apply(null, Z), i1: Math.max.apply(null, Z) + 1, j0: Math.min.apply(null, _), j1: Math.max.apply(null, _) + 1 };
var aa = ($.i1 - $.i0) * ($.j1 - $.j0) === Y.length ? [[$]] : [A(Y, true), A(Y, false)];
aa = aa.map(function (ba) { var ca = []; ba.forEach(function (da) { ca = ca.concat(z(W, da, 0)); }); ca = ca.map(function (da) { var ea = B(W, da); ea.r = da; return ea; }); return { l: ca, nota: ca.reduce(function (da, ea) { var fa = ea.du * ea.dv; return da + (ea.classe === "pendente" ? 100 * fa : 0) + (ea.classe === "balanco" ? fa : 0) + 0.2; }, 0) }; });
aa.sort(function (ba, ca) { return ba.nota - ca.nota; }); aa[0].l.forEach(function (ba) { ba.inteiro = aa[0].l.length === 1; X.push(ba); });
}); return X;
}
function D(W, X, Y) { var Z = X === "u" ? W.du : W.dv, _ = W.S[X + "0"], $ = W.S[X + "1"], aa = _.tem ? _.t : 0, ba = $.tem ? $.t : 0; return c().vaoEfetivo(Z - aa / 2 - ba / 2, aa, ba, Y).lef; }
function E(W, X) {
if (!p.every(function (_) { return W.S[_].tem; })) return; var Y = D(W, "u", X), Z = D(W, "v", X);
W.x = Y <= Z ? "u" : "v"; W.classe = Math.max(Y, Z) / Math.min(Y, Z) > 2 + 1e-9 ? "uma" : "duas";
}
function F(W, X, Y, Z) { function _($) { return W.S[$].tem || W.rente[$] ? Z : (W.solto[$] < 0.5 ? -0.001 : -0.08); } return X > W.u0 + _("u0") && X < W.u1 - _("u1") && Y > W.v0 + _("v0") && Y < W.v1 - _("v1"); }
function G(W, X, Y, Z) {
if (!W.length) return 0; var _ = Z && !Y, $ = 0, aa = 0, ba = 0, ca, da, ea = 48; if (_) { W = W.map(function (ha) { return { P: ha.P, s: X - ha.s }; }); Y = true; Z = false; }
var fa = W.map(function (ha) { var ia = Math.max(0, Math.min(X, ha.s)), ja = X - ia, ka = ha.P; if (Y && Z) return { a: ia, P: ka, R: ka * ja * ja * (3 * ia + ja) / (X * X * X), M: ka * ia * ja * ja / (X * X), N: ka * ia * ia * ja / (X * X) }; if (Y) { var la = ka * ia * ja * (ja + X) / (2 * X * X); return { a: ia, P: ka, R: ka - ka * ia * ia * (3 * X - ia) / (2 * X * X * X), M: la, N: 0 }; } return { a: ia, P: ka, R: ka * ja / X, M: 0, N: 0 }; });
fa.forEach(function (ha) { aa += ha.M; ba += ha.N; }); var ga = fa.map(function (ha) { return ha.a; }); for (da = 1; da < ea; da++) ga.push(X * da / ea);
ga.forEach(function (ha) { ca = 0; fa.forEach(function (ia) { ca += ia.R * ha - ia.M - (ha > ia.a ? ia.P * (ha - ia.a) : 0); }); if (ca > $) $ = ca; });
return Math.max($ * (Y && Z ? 24 : Y ? 128 / 9 : 8), Math.max(aa, ba) * (Y && Z ? 12 : 8)) / (X * X);
}
function H(W, X, Y) {
var Z = W.x === "u" ? W.du : W.dv, _ = W.x === "u" ? W.dv : W.du, $ = 0, aa = 0, ba = 0, ca = [], da = [], ea = W.classe === "balanco" && W.apoio.charAt(1) === "1", fa = Math.min(W.classe === "balanco" ? Z : Z / 2, _);
Y.forEach(function (la) {
var ma = X.f(la.a), na = X.f(la.b), oa = Math.abs(na.u - ma.u), pa = Math.abs(na.v - ma.v), qa = Math.sqrt(oa * oa + pa * pa), ra = Math.max(2, Math.ceil(qa / 0.05)), sa = [], ta;
for (ta = 0; ta < ra; ta++) { var ua = (ta + 0.5) / ra, va = ma.u + (na.u - ma.u) * ua, wa = ma.v + (na.v - ma.v) * ua, xa = W.x === "u" ? va - W.u0 : wa - W.v0; if (F(W, va, wa, 0.1)) sa.push({ s: Math.max(0, Math.min(Z, ea ? Z - xa : xa)), w: W.x === "u" ? wa : va }); }
var ya = qa / ra; if (sa.length * ya < 0.1) return; $++; aa += sa.length * ya * la.g; if (la.agua) ba += sa.length * ya * la.g;
if ((W.x === "u" ? oa : pa) >= qa * 0.7) { sa.forEach(function (Ca) { ca.push({ P: la.g * ya / fa, s: Ca.s }); }); return; }
var za = sa.map(function (Ca) { return Ca.w; }), Aa = { P: la.g, s: sa.reduce(function (Ca, Da) { return Ca + Da.s; }, 0) / sa.length, w0: Math.min.apply(null, za), w1: Math.max.apply(null, za) };
var Ba = da.filter(function (Ca) { return Math.abs(Ca.s - Aa.s) < 0.15 && (Aa.w0 >= Ca.w1 - 0.05 || Aa.w1 <= Ca.w0 + 0.05); })[0]; if (Ba) { Ba.P = Math.max(Ba.P, Aa.P); Ba.w0 = Math.min(Ba.w0, Aa.w0); Ba.w1 = Math.max(Ba.w1, Aa.w1); } else da.push(Aa);
});
if (!$) return { g: 0, ponta: 0 };
if (W.classe === "duas") return { g: aa / (Z * _), ponta: 0, n: $, agua: ba };
if (W.classe === "balanco") { var ga = 0, ha = 0; ca.forEach(function (la) { ga += la.P * la.s; ha += la.P; }); return { g: Math.max(2 * ga / (Z * Z), ha / Z), ponta: da.reduce(function (la, ma) { return la + ma.P; }, 0), n: $ }; }
var ia = K(W), ja = D(W, W.x, W.h), ka = (Z - ja) / 2; return { g: G(ca.concat(da).map(function (la) { return { P: la.P, s: la.s - ka }; }), ja, !!W.eng[ia.x1], !!W.eng[ia.x2]), ponta: 0, n: $ };
}
function I(W) {
W.forEach(function (X) {
X.viz = {}; p.forEach(function (Y) {
X.viz[Y] = []; if (!X.S[Y].tem) return; var Z = Y.charAt(0) === "u", _ = X[Y], $ = Z ? X.v0 : X.u0, aa = Z ? X.v1 : X.u1;
W.forEach(function (ba) { if (ba === X || Math.abs(ba[q[Y]] - _) > 1e-6) return; var ca = Math.max($, Z ? ba.v0 : ba.u0), da = Math.min(aa, Z ? ba.v1 : ba.u1); if (da - ca > 0.05) X.viz[Y].push({ q: ba, comp: da - ca, ini: ca - $ }); });
});
});
}
function J(W, X) {
function Y($, aa) { return $.classe === "duas" || ($.classe === "uma" && aa.charAt(0) === $.x); }
W.forEach(function ($) { $.eng = {}; p.forEach(function (aa) { $.eng[aa] = !!(X && $.S[aa].tem && Y($, aa)); }); });
for (var Z = true, _ = 0; Z && _ < 50; _++) {
Z = false; W.forEach(function ($) { p.forEach(function (aa) { if (!$.eng[aa]) return; var ba = $.viz[aa].reduce(function (ca, da) { return ca + (da.q.eng[q[aa]] && Math.abs(da.q.h - $.h) < 0.006 ? da.comp : 0); }, 0); if (c().vinculacaoParcial(ba, $.S[aa].L) !== "engastada") { $.eng[aa] = false; Z = true; } }); });
}
}
function K(W) { return W.x === "u" ? { x1: "u0", x2: "u1", y1: "v0", y2: "v1" } : { x1: "v0", x2: "v1", y1: "u0", y2: "u1" }; }
function L(W, X, Y) {
var Z = W.M, _ = W.S, $ = W.x === "u" ? W.du : W.dv, aa = W.x === "u" ? W.dv : W.du, ba = function (fa) { var ga = Z[fa]; return !_[ga].tem ? "livre" : (W.eng[ga] ? "engastada" : "simples"); };
function ca(fa, ga, ha) { var ia = _[ga].tem ? _[ga].t : 0, ja = _[ha].tem ? _[ha].t : 0; return c().vaoEfetivo(fa - ia / 2 - ja / 2, ia, ja, Y).lef; }
var da = (Y - W.h) * 25, ea = { id: W.id, marca: W.nome, h: Y, fck: X.fck, caa: X.caa, g: W.g + W.ved.g + da, q: W.q, uso: X.uso, usoLaje: W.cobertura ? "cobertura" : "piso", limiteFlecha: W.ved.n ? "alvenaria" : undefined };
if (W.classe === "balanco") { ea.lx = $; ea.ly = Math.max(aa, $); ea.balanco = true; ea.usoLaje = "balanco"; ea.bordas = { x: ["engastada", "livre"], y: ["livre", "livre"] }; ea.PgPonta = W.ved.ponta; ea.PqPonta = W.cobertura ? 0 : X.parapeito; return ea; }
ea.lx = ca($, Z.x1, Z.x2); ea.ly = ca(aa, Z.y1, Z.y2); ea.bordas = { x: [ba("x1"), ba("x2")], y: [ba("y1"), ba("y2")] };
if (W.classe === "uma") { ea.umaDirecao = true; ea.ly = Math.max(ea.ly, ea.lx); }
return ea;
}
function M(W, X) {
if (W.classe !== "uma" || !X.ok) return; var Y = W.M, Z = [], _ = null, $ = e().material(X.entrada.fck, null, {}); X.armaduras.forEach(function (aa) { if (aa.id === "A-x") _ = aa; else Z.push(aa); });
["x1", "x2", "y1", "y2"].forEach(function (aa) {
var ba = Y[aa]; if (!W.S[ba].tem) return; if (W.eng[ba] && _) { var ca = {}; Object.keys(_).forEach(function (ea) { ca[ea] = _[ea]; }); ca.id = "A-" + aa; ca.borda = aa; ca.nome = "Armadura negativa na borda " + aa; Z.push(ca); return; }
var da = O(W, X, aa, $); da.borda = aa; Z.push(da);
}); X.armaduras = Z;
}
function N(W, X) {
var Y = W.M, Z = {}, _ = W.x === "u" ? W.du : W.dv, $ = W.x === "u" ? W.dv : W.du, aa = [];
["x1", "x2", "y1", "y2"].forEach(function (ba) {
var ca = Y[ba], da = W.S[ca], ea = W.eng[ca], fa = W.classe === "balanco" && ca === W.apoio, ga = W.viz[ca].filter(function (ka) { return fa ? ka.q.classe !== "pendente" : (ea && ka.q.eng[q[ca]]); }), ha = p.indexOf(ca) < 2 ? 1 : -1; if (da.tem) aa.push(da.t);
ga = ga.slice().sort(function (ka, la) { return ha * (ka.ini - la.ini); }); var ia = function (ka) { return Math.min(ka.du, ka.dv); };
Z[ba] = { tipo: da.tem && (ea || fa || W.viz[ca].length) ? "interna" : "periferia", bwCm: da.tem ? da.t * 100 : 0, cotaCm: da.L * 100 };
if (ga.length) { Z[ba].vizId = ga[0].q.id; Z[ba].vizLxM = Math.max.apply(null, ga.map(function (ka) { return ia(ka.q); })); Z[ba].vizHCm = ga[0].q.h * 100; }
if (ea) { var ja = 0; Z[ba].restos = []; ga.map(function (ka) { return [ha > 0 ? ka.ini : da.L - ka.ini - ka.comp, ka.comp]; }).sort(function (ka, la) { return ka[0] - la[0]; }).concat([[da.L, 0]]).forEach(function (ka) { if (ka[0] - ja > 0.25) Z[ba].restos.push([ja, ka[0] - ja]); ja = Math.max(ja, ka[0] + ka[1]); }); }
if (ea) Z[ba].trechos = ga.map(function (ka) { return { vizId: ka.q.id, cotaCm: ka.comp * 100, vizLxM: ia(ka.q), vizHCm: ka.q.h * 100, ini: ha > 0 ? ka.ini : da.L - ka.ini - ka.comp }; });
});
return { fck: X.fck, lxCm: _ * 100, lyCm: $ * 100, bwCm: aa.length ? aa.reduce(function (ba, ca) { return ba + ca; }, 0) / aa.length * 100 : 0, bordas: Z };
}
function O(W, X, Y, Z) { var _ = c().armar({ id: "A-" + Y, nome: "Armadura negativa de borda sem continuidade " + Y }, 0, X.entrada.h, X.entrada.dNeg, Z, { fator: 0.67, fatorTexto: "0,67·ρmín (negativa de borda sem continuidade)" }); _.construtiva = true; _.extensao = 0.15 * X.entrada.lx; return _; }
function P(W, X) { if (!X.ok) return; var Y = e().material(X.entrada.fck, null, {}); ["x1", "x2", "y1", "y2"].forEach(function (Z) { f(W.geo.bordas[Z].restos).forEach(function (_) { var $ = O(W, X, Z, Y); $.resto = true; $.iniCm = _[0] * 100; $.cotaCm = _[1] * 100; X.armaduras.push($); }); }); }
function Q(W, X, Y, Z) {
var _ = W.apoio, $ = _.charAt(0) === "u", aa = $ ? W.du : W.dv, ba = W.q, ca = null, da = (W.g + W.ved.g + ba) * aa * aa / 2 + (W.ved.ponta + (W.cobertura ? 0 : W._parapeito)) * aa;
X.forEach(function (ea) {
var fa = ea.q, ga = $ ? fa.du : fa.dv, ha = fa.g * ga / 2 - 1.4 * da / ga, ia = fa.S[_], ja = fa[_], ka = $ ? fa.v0 : fa.u0, la = $ ? fa.v1 : fa.u1;
f(fa.viz[_]).forEach(function (ma) { ha += ma.q.g * ($ ? ma.q.du : ma.q.dv) / 2 * ma.comp / ia.L; });
Y.forEach(function (ma) { var na = Z.f(ma.a), oa = Z.f(ma.b), pa = $ ? na.u : na.v, qa = $ ? oa.u : oa.v, ra = $ ? na.v : na.u, sa = $ ? oa.v : oa.u, ta = Math.min(la, Math.max(ra, sa)) - Math.max(ka, Math.min(ra, sa)); if (Math.abs(pa - ja) < 0.15 && Math.abs(qa - ja) < 0.15 && ta > 0.3) ha += 10 * g(ma.t, 0.14) * g(ma.altura, 0) * ta / ia.L; });
if (ha < -1e-6 && (ca == null || ga < ca)) ca = ga;
}); return ca;
}
function R(W, X) {
var Y = Math.ceil(d().traspasseTracionada(X.phi, e().material(W.r.entrada.fck, null, {}), 100, { aderencia: "boa" }).l0t / 5 - 1e-9) * 5, Z = Math.ceil((X.comprimentoCm - Y) / (j - Y) - 1e-9);
X.pecas = Z; X.l0 = Y; X.nFaixa = X.qtd; X.qtd = X.qtd * Z; X.comprimentoCm = Math.ceil((X.comprimentoCm + (Z - 1) * Y) / Z);
}
function S(W, X, Y) {
X.posicoes.forEach(function (Z) {
if (Z.trechosBorda && Z.trechosBorda.length) { var _ = W.geo.bordas[Z.borda] && f(W.geo.bordas[Z.borda].trechos).filter(function (ba) { return ba.vizId === Z.trechosBorda[0].vizId; })[0]; if (_) Z.iniBordaCm = _.ini * 100; }
if (/^(positiva|distribuicao)$/.test(Z.tipo) && Z.trecho && W.classe !== "balanco") ["1", "2"].forEach(function (ba, ca) { var da = W.M[Z.dir + ba]; if (W.S[da].tem || W.solto[da] < 0.5) return; var ea = Z.dir === "x" ? W.geo.lxCm : W.geo.lyCm, fa = ca ? ea - Y : Y, ga = ca ? Z.trecho[1] - fa : fa - Z.trecho[0]; Z.trecho[ca] = fa; Z.comprimentoCm = Math.round(Z.comprimentoCm - ga); });
if (Z.tipo === "negativa-balanco" && W.limiteCm) { var $ = f(Z.ganchos).reduce(function (ba, ca) { return ba + g(ca.pontaCm, 0); }, 0); if (Z.comprimentoCm - $ > W.limiteCm - 2 * Y) { var aa = g(Z.ganchos[0] && Z.ganchos[0].pontaCm, 0); Z.ganchos = Z.ganchos.concat([{ angulo: 90, pontaCm: aa }]); Z.comprimentoCm = Math.floor(W.limiteCm - 2 * Y + $ + aa); } }
if (Z.tipo === "anticolapso") Z.trecho = [W.geo.lxCm - Y - Z.comprimentoCm, W.geo.lxCm - Y];
if (Z.comprimentoCm > j) R(W, Z);
Z.totalM = Z.qtd * Z.comprimentoCm / 100; Z.kg = Z.totalM * d().massaLinear(Z.phi);
});
}
function T(W, X) {
X = X || {}; var Y = { ok: true, pavs: [], avisos: [] }, Z = { residencial: "resid", escritorio: "comercial", loja: "comercial", deposito: "biblioteca" }[(W || {}).uso] || "resid";
if (!c() || !d() || !e()) return { ok: false, pavs: [], avisos: ["O motor de laje não carregou."] };
var _ = { fck: g(X.fck, 25), caa: g(X.caa, 2), uso: Z, continua: X.continua !== false && !((W.opcoes || {}).lajeContinua === false), parapeito: g(X.parapeito, 2) };
Y.opcoes = _; if (!f(W && W.lajes).length) return { ok: false, pavs: [], avisos: ["Não há laje para detalhar."] };
var $ = W.lajes.filter(function (aa) { return !/^laje suposta/.test(String(aa.id)); }); if (!$.length) return { ok: false, pavs: [], avisos: ["A laje não está modelada: sem o contorno dela não há armação."] };
f(W.pavimentos).forEach(function (aa, ba) {
var ca = $.filter(function (ma) { return ma.pav === ba && f(ma.contorno).length >= 3; }); if (!ca.length) return;
var da = { i: ba, nome: aa.nome || "Pavimento " + (ba + 1), grupos: [], paineis: [] }, ea = [], fa = f(W.paredes).filter(function (ma) { return ma.pav === ba; }), ga = f(W.paredes).filter(function (ma) { return ma.pav === ba + 1; }), ha = 0;
ca.forEach(function (ma) {
var na = ma.tipo === "unidirecional", oa = null, pa = null; if (na) { oa = s(ma.contorno); var qa = ma.dir || { x: 1, z: 0 }; pa = Math.abs(qa.x * Math.cos(oa) + qa.z * Math.sin(oa)) >= Math.abs(-qa.x * Math.sin(oa) + qa.z * Math.cos(oa)) ? "u" : "v"; }
var ra = v(ma, fa, pa), sa = C(ra), ta = g(ma.esp, 0) || g(aa.espLaje, 0.1); ra.tortas.forEach(function (ua) { Y.avisos.push(da.nome + ": a parede " + ua.nome + " está inclinada em relação à laje e não entrou como apoio dela."); });
sa.sort(function (ua, va) { return ua.r.j0 - va.r.j0 || ua.r.i0 - va.r.i0; }).forEach(function (ua) {
ua.nome = "L" + (100 * (ba + 1) + ++ha); ua.id = ua.nome; ua.h = ta; ua.g = g(ma.g, 0); ua.q = g(ma.q, 0); ua.extra = g(ma.extra, Math.max(0, ua.g - ta * 25)); ua.cobertura = !!aa.cobertura; ua.u0 = ra.U[ua.r.i0]; ua.u1 = ra.U[ua.r.i1]; ua.v0 = ra.V[ua.r.j0]; ua.v1 = ra.V[ua.r.j1]; ua.vigota = na; ua.G = ra; E(ua, ta); ua.M = K(ua);
if (ua.classe === "balanco" && ua.apoio.charAt(1) === "1") ua.M = { x1: ua.M.x2, x2: ua.M.x1, y1: ua.M.y1, y2: ua.M.y2 };
ua.solto = {}; p.forEach(function (va) { var wa = ua.S[va], xa = 0; for (var ya = wa.a; ya < wa.b; ya++) { var za = va.charAt(1) === "0" ? wa.k - 1 : wa.k; if (!ra.tem[wa.eixo === "u" ? za + "," + ya : ya + "," + za]) xa++; } ua.solto[va] = xa / Math.max(1, wa.b - wa.a); if (wa.vao) Y.avisos.push(da.nome + ", laje " + ua.nome + ": há um vão de " + h(wa.vao) + " m na linha da parede. A laje foi calculada apoiada ali: passe a cinta ou uma viga por cima do vão."); });
ua.rente = {}; p.forEach(function (va) { var wa = va.charAt(0) === "u", xa = wa ? ua.v0 : ua.u0, ya = wa ? ua.v1 : ua.u1; ua.rente[va] = (wa ? ra.Vt : ra.H).reduce(function (za, Aa) { return za + (Math.abs(Aa.em - ua[va]) <= k ? Math.max(0, Math.min(ya, Aa.b) - Math.max(xa, Aa.a)) : 0); }, 0) >= n * (ya - xa); });
ga.forEach(function (va) { var wa = ra.f(va.a), xa = ra.f(va.b), ya = Math.sqrt((xa.u - wa.u) * (xa.u - wa.u) + (xa.v - wa.v) * (xa.v - wa.v)), za = Math.max(4, Math.ceil(ya / 0.05)), Aa = 0, Ba; for (Ba = 0; Ba < za; Ba++) { var Ca = (Ba + 0.5) / za; if (F(ua, wa.u + (xa.u - wa.u) * Ca, wa.v + (xa.v - wa.v) * Ca, 0.15)) Aa++; } if (Aa * ya / za > 0.3) { ua.classe = "pendente"; ua.motivo = "a parede estrutural " + va.nome + " do andar de cima apoia no meio dela: precisa de viga ou de parede embaixo"; } });
f(W.pontuais).forEach(function (va) { if (va.pav !== ba) return; var wa = ra.f(va); if (wa.u > ua.u0 && wa.u < ua.u1 && wa.v > ua.v0 && wa.v < ua.v1) Y.avisos.push(da.nome + ", laje " + ua.nome + ": " + (va.nome || "carga concentrada") + " de " + h(g(va.g, 0) + g(va.q, 0), 1) + " kN em cima dela não entrou na armação. Conferir à parte."); });
});
I(sa); J(sa, _.continua && !na);
sa.forEach(function (ua) { ua.ved = H(ua, ra, f(W.lineares).filter(function (va) { return va.pav === ba && va.a && va.b; })); ua._parapeito = _.parapeito; }); da.grupos.push({ laje: ma, G: ra, paineis: sa, vigota: na, h: ta }); da.paineis = da.paineis.concat(sa);
});
da.paineis.forEach(function (ma) {
if (ma.classe === "balanco" && !ma.cobertura && ma.q < g(i[W.uso], 2.5)) { ma.q = g(i[W.uso], 2.5); ma.sacada = true; }
if (ma.classe === "balanco") { var na = ma.viz[ma.apoio].filter(function (wa) { return wa.q.classe !== "pendente" && wa.q.classe !== "balanco"; }), oa = ma.x === "u" ? ma.du : ma.dv;
var pa = na.reduce(function (wa, xa) { return wa + xa.comp; }, 0), qa = ma.S[ma.apoio].L; if (pa < qa - 0.15) { ma.classe = "pendente"; ma.motivo = pa > 0.3 ? "balanço de " + h(oa) + " m com laje do outro lado da parede só em " + h(pa) + " m dos " + h(qa) + " m dele: o trecho sem laje atrás precisa de viga" : "balanço de " + h(oa) + " m sem laje do outro lado da parede para segurar"; }
else { var ra = 1e9; na.forEach(function (wa) { var xa = wa.q, ya = ma.x === "u", za = xa.S[ma.apoio], Aa = f(xa.viz[ma.apoio]).reduce(function (Ba, Ca) { return Math.max(Ba, ya ? Ca.q.du : Ca.q.dv); }, 0); if (!za.tem && xa.solto[ma.apoio] < 0.5) Aa = 99; ra = Math.min(ra, oa + (ya ? xa.du : xa.dv) + (Aa || (za.tem ? za.t / 2 : 0))); }); ma.limiteCm = ra * 100; var sa = Q(ma, na, ga, ma.G); if (sa != null) ma.curta = sa; } }
if (ma.vigota) { if (ma.classe !== "pendente") U(ma); return; }
if (ma.classe === "pendente") return;
var ta = c().dimensionarLaje(L(ma, _, ma.h), { agregado: "granito" }); ma.r = ta; M(ma, ta);
if (!ta.ok || !ta.atende) { ma.falha = ta.ok ? ta.governa : (ta.motivo || "não fechou"); for (var ua = Math.ceil(ma.h * 100 + 0.01); ua <= 20; ua++) { var va = c().dimensionarLaje(L(ma, _, ua / 100), { agregado: "granito" }); if (va.ok && va.atende) { ma.hSugerido = ua; break; } } }
if (ma.curta != null) { ma.falha = "a laje de dentro tem só " + h(ma.curta) + " m e não segura o balanço: a parede do outro lado dela levanta"; ma.hSugerido = null; }
ma.geo = N(ma, _); P(ma, ta); ma.atende = !!(ta.ok && ta.atende && !ma.falha);
});
da.paineis.forEach(function (ma) { if (ma.classe !== "balanco" || !ma.r || !ma.r.ok) return; ma.viz[ma.apoio].forEach(function (na) { if (!na.q.r || !na.q.r.ok || na.comp < 0.9 * na.q.S[q[ma.apoio]].L) return; var oa = ["x1", "x2", "y1", "y2"].filter(function (pa) { return na.q.M[pa] === q[ma.apoio]; })[0]; na.q.r.armaduras = na.q.r.armaduras.filter(function (pa) { return !(pa.construtiva && pa.borda === oa); }); }); });
var ia = da.paineis.filter(function (ma) { return ma.r && ma.r.ok && ma.atende; });
if (ia.length) {
var ja = { modelo: { barras: [], nos: [{ y: 0 }], pecas: { vigas: {}, pilares: {} }, lajes: ia.map(function (ma) { return { id: ma.id, marca: ma.nome, tipo: "macica" }; }) } }, ka = d().detalharDeAnalise(ja, null, null, ia.map(function (ma) { return { res: ma.r, g: ma.geo }; }), {});
ka.lajes.forEach(function (ma) { var na = ia.filter(function (oa) { return oa.id === ma.id; })[0]; if (!na) return; S(na, ma, na.r.entrada.cobrimentoPos); na.det = ma; na.lm = { poli: [{ x: na.u0, z: na.v0 }, { x: na.u1, z: na.v0 }, { x: na.u1, z: na.v1 }, { x: na.u0, z: na.v1 }], ed: p.map(function (oa) { return { L: na.S[oa].L, tipo: na.eng[oa] ? "engastada" : "simples" }; }), map: { x1: p.indexOf(na.M.x1), x2: p.indexOf(na.M.x2), y1: p.indexOf(na.M.y1), y2: p.indexOf(na.M.y2) } }; });
var la = 0; da.paineis.forEach(function (ma) { f(ma.det && ma.det.posicoes).forEach(function (na) { na.id = "N" + (++la); na.elemento = ma.nome; }); });
}
da.paineis.forEach(function (ma) { if (ma.classe === "pendente") Y.avisos.push(da.nome + ", laje " + ma.nome + " (" + h(ma.du) + " x " + h(ma.dv) + " m): " + ma.motivo + ". Ficou sem armação."); else if (ma.falha) Y.avisos.push(da.nome + ", laje " + ma.nome + ": não passa com " + h(ma.h * 100, 0) + " cm (" + ma.falha + ")." + (ma.hSugerido ? " Com " + ma.hSugerido + " cm passa." : ma.curta != null ? " Encurte o balanço ou ponha apoio na ponta dele." : " Nem com 20 cm: diminua o vão.")); if (ma.r && f(ma.r.pendencias).some(function (na) { return /^Altern/.test(na); })) ea.push(ma.nome); });
da.paineis.forEach(function (ma) { if (ma.classe !== "pendente" && ma.ved && ma.ved.agua > 0) Y.avisos.push(da.nome + ", laje " + ma.nome + ": tem caixa d'água de " + h(ma.ved.agua, 1) + " kN em cima. O peso entrou espalhado no painel inteiro, e debaixo da caixa o momento é maior que o desta conta. Apoie a caixa em vigas que descarregam nas paredes ou confira a armação ali à parte."); });
if (ea.length) Y.avisos.push(da.nome + ", laje " + ea.join(", ") + ": a sobrecarga passa de 5 kN/m² ou da metade da carga total. A conta usa a laje toda carregada; carregar um vão e outro não (NBR 6118, 14.7.1) fica para conferir à parte.");
Y.pavs.push(da);
});
Y.ok = Y.pavs.length > 0; Y.passa = Y.pavs.every(function (aa) { return aa.paineis.every(function (ba) { return ba.classe !== "pendente" && !ba.falha; }); }); return Y;
}
function U(W) {
var X = b("LajesPre", "./lajespre.js"), Y = W.x === "u" ? W.du : W.dv, Z = W.x === "u" ? W.dv : W.du, _ = []; W.vao = Y; W.larg = Z; if (!X || W.classe === "balanco") { W.classe = "pendente"; W.motivo = W.classe === "balanco" || X ? "balanço em laje de vigota: arme maciço, com negativa" : "o catálogo de vigotas não carregou"; return; }
["trelicada-eps", "trelicada-ceramica"].forEach(function (ca) { _ = _.concat(X.escolher({ tipo: ca, vaoM: Y, sobrecargaKnM2: W.q + W.ved.g, revestimentoKgfM2: W.extra * 101.97, apoio: "simples" }).atendem); });
_.sort(function (ca, da) { return ca.h - da.h; }); var $ = _.filter(function (ca) { return ca.h <= W.h * 100 + 0.01; }), aa = $[$.length - 1] || _[0];
if (!aa) { W.falha = "nenhuma série do catálogo vence " + h(Y) + " m com essa carga"; return; }
var ba = X.serie(aa.serie); W.serie = { nome: aa.designacao, h: aa.h, intereixo: ba.intereixo, enchimento: ba.enchimento, reforco: (aa.resultado.armaduraAdicional || {}).texto || "sem reforço", fonte: aa.resultado.fonte, capa: ba.hCapa }; W.nVig = Math.max(1, Math.round(Z * 100 / ba.intereixo)); W.compVig = Y; W.atende = $.length > 0;
if (!$.length) { W.falha = "altura menor que a do catálogo"; W.hSugerido = aa.h; }
}
var V = { calcular: T, grade: v, paineisDe: C, LADOS: p, OPOSTO: q };
a.AlvLaje = V;
if (typeof module !== "undefined" && module.exports) module.exports = V;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
