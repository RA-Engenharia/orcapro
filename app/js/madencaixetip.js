/*RA:04b1a5206ca3d5fb14031d08f29b3c6f:3cff9821d7edac9b2f95fe49a733da03*/
(function (a) {
"use strict";
function b(T, U) { return a[T] || (typeof require === "function" ? require("./" + U) : null); }
var c = b("MadEncaixe", "madencaixe.js"), d = c.v;
var e = d.dot, f = d.sub, g = d.add, h = d.mul, i = d.un, j = d.cruz, k = d.rd;
var l = c.FOLGA;
function m(T, U) { return T[U === "DV" ? "DX" : U] || null; }
function n(T) { return [T[0], T[1], T[2]]; }
var o = { P: 100, PO: 100, FR: 95, CM: 92, BS: 90, MS: 90, CB: 90, E: 80, RC: 80, BI: 71, MI: 70, T: 60, PD: 50, MP: 50, DG: 40, MG: 40, LB: 30, DV: 22, DX: 20, DP: 20 };
var p = 0.02;
function q(T, U) {
var V = Math.sqrt(1 + U * U);
return T === "F" ? [0, -U / V, 1 / V] : T === "B" ? [0, U / V, 1 / V] : T === "W" ? [-U / V, 0, 1 / V] : T === "E" ? [U / V, 0, 1 / V] : [0, 0, 1];
}
function r(T, U, V) {
V = V || {}; var W = T.info, X = W.incl, Y = Math.sqrt(1 + X * X), Z = 1 / Y, _ = W.Hp, $ = W.tesouraTipo === "howe";
var aa = U.BS.h, ba = U.T.h, ca = U.E ? U.E.h : 0.30, da = U.FR.h, ea = U.BI.h, fa = U.LB ? U.LB.h : 0.10, ga = U.CM ? U.CM.h : 0.24;
var ha = 0;
var ia = aa / 2 + ba;
var ja = Math.atan(X / Math.SQRT2), ka = Math.cos(ja);
var la = (ca - aa) / 2;
var ma = aa / (2 * Z) - ga / 2, na = aa / Z;
var oa = (da + ea) / 2;
var pa = (ea - fa) / 2;
var qa = [], ra = { evT: ha, evE: la, evCM: ma, dFR: oa, dLB: pa, assentoCM: na, topoN: ia }, sa = T.membros;
function ta(xa) { return [n(xa.eixo0 || xa.p0), n(xa.eixo1 || xa.p1)]; }
function ua(xa, ya, za, Aa, Ba) {
var Ca = m(U, xa.g); if (!Ca) return null;
var Da = { id: xa.id, g: xa.g, p0: ya, p1: za, up: Aa, rank: o[xa.g] || 10, agua: xa.agua, tes: xa.tes, asa: xa.asa, noCalc0: ta(xa)[0], noCalc1: ta(xa)[1], nosCalc: (xa.nos || []).map(n), excent: 0 };
if (Ca.forma === "circular") Da.d = Ca.d; else { Da.b = Ca.b; Da.h = Ca.h; }
Object.keys(Ba || {}).forEach(function (Fa) { Da[Fa] = Ba[Fa]; });
var Ea = c.criarPeca(Da); qa.push(Ea); return Ea;
}
var va = W.xs;
sa.forEach(function (xa) {
var ya = ta(xa), za = ya[0], Aa = ya[1], Ba = s(xa), Ca;
if (!m(U, xa.g)) return;
if (xa.g === "P" || xa.g === "PO") {
var Da = _ - oa - da / 2;
ua(xa, za, [Aa[0], Aa[1], Da], [1, 0, 0], { excent: 0, noCalc1: Aa });
} else if (xa.g === "FR") {
var Ea = n(za), Fa = n(Aa); Ea[2] -= oa; Fa[2] -= oa;
ua(xa, Ea, Fa, [0, 0, 1], { excent: oa, nosCalc: (xa.nos || []).map(function (Oa) { return n(Oa); }), apoio: true });
} else if (xa.g === "T") {
var Ga = q(xa.agua, X);
ua(xa, za, Aa, Ga, { excent: 0, nosCalc: (xa.nos || []).map(n), segmentar: true, noCalcOrig: [za, Aa] });
} else if (xa.g === "E" || xa.g === "RC") {
var Ha = xa.g === "RC" ? (((U.RC && U.RC.h) || ca) - aa) / 2 : la; ua(xa, [za[0], za[1], za[2] + Ha], [Aa[0], Aa[1], Aa[2] + Ha], Ba, { excent: Ha * ka, canto: xa.canto, sx: xa.sx, sz: xa.sz });
} else if (xa.g === "CM") {
ua(xa, [za[0], za[1], za[2] + ma], [Aa[0], Aa[1], Aa[2] + ma], [0, 0, 1], { excent: ma });
} else if (xa.g === "LB") {
ua(xa, [za[0], za[1], za[2] - pa], [Aa[0], Aa[1], Aa[2] - pa], [0, 0, 1], { excent: pa, segmentar: true });
} else if (xa.g === "DP") {
var Ia = n(za), Ja = n(Aa); if (Math.abs(Ia[2] - _) < 1e-6) Ia[2] -= oa; if (Math.abs(Ja[2] - _) < 1e-6) Ja[2] -= oa;
ua(xa, Ia, Ja, Ba, { excent: 0 });
} else if (xa.g === "DV") {
var Ia = n(za), Ja = n(Aa), Ka = (m(U, "DV") || {}).h || 0.12; var La = Math.min((ba / 2 + Ka / 2) / Z, aa / (2 * Z) + Ka / 2 - 0.02);
var Ma = (Math.abs(Ia[2] - _) < 1e-6 ? Ia : Ja)[1], Na = sa.some(function (Oa) { return Oa.g === "T" && Math.abs(Oa.p0[1] - Ma) < 1e-3 && Math.abs(Oa.p1[1] - Ma) < 1e-3; });
[Ia, Ja].forEach(function (Oa) { if (Math.abs(Oa[2] - _) < 1e-6) Oa[2] += Ka / 2; else if (Na) Oa[2] -= La; });
ua(xa, Ia, Ja, Ba, {});
} else ua(xa, za, Aa, Ba, {});
});
ra.semBanzo = [];
qa.forEach(function (xa) { if (xa.g !== "T") return; (xa.nosCalc || []).forEach(function (ya) { var za = qa.some(function (Aa) { if ((Aa.g !== "BS" && Aa.g !== "MS" && Aa.g !== "CB") || !Aa.noCalc1) return false; var Ba = f(Aa.noCalc1, Aa.noCalc0), Ca = e(Ba, Ba) || 1, Da = Math.max(0, Math.min(1, e(f(ya, Aa.noCalc0), Ba) / Ca)); return d.dist(ya, g(Aa.noCalc0, h(Ba, Da))) < 0.002; }); if (!za) ra.semBanzo.push({ peca: xa.id, no: ya }); }); });
t(qa, U, ra);
u(qa, ra);
var wa = { FR: 1, T: 1, E: 1, RC: 1, CM: 1, LB: 1, DP: 1, DX: 1, DV: 1 };
qa.forEach(function (xa) {
if (!wa[xa.g]) return; var ya = [xa.noCalc0, xa.noCalc1].concat(xa.nosCalc || []), za = 0;
ya.forEach(function (Aa) { if (!Aa) return; var Ba = e(f(Aa, xa.p0), xa.ex), Ca = g(xa.p0, h(xa.ex, Ba)); za = Math.max(za, d.dist(Aa, Ca)); });
xa.excent = za;
});
return { pecas: qa, info: ra, cfg: v(W, $, la, ra) };
}
function s(T) { var U = b("MadT3", "madt3.js"); return U.upDe(T); }
function t(T, U, V) {
var W = T.filter(function (Z) { return Z.g === "DX" || Z.g === "DV" || Z.g === "DP"; }), X = {};
function Y(Z, _) {
var $ = f(Z.p1, Z.p0), aa = f(_.p1, _.p0), ba = f(Z.p0, _.p0), ca = e($, $), da = e(aa, aa), ea = e(aa, ba), fa = e($, ba), ga = e($, aa), ha = ca * da - ga * ga;
var ia = ha > 1e-12 ? Math.max(0, Math.min(1, (ga * ea - fa * da) / ha)) : 0.5, ja = Math.max(0, Math.min(1, (ga * ia + ea) / da));
return { s: ia, t: ja, d: d.dist(g(Z.p0, h($, ia)), g(_.p0, h(aa, ja))) };
}
W.forEach(function (Z) {
W.forEach(function (_) {
if (Z === _ || X[Z.id] || X[_.id] || Z.g !== _.g) return; var $ = Y(Z, _);
if ($.d < 0.02 && $.s > 0.2 && $.s < 0.8 && $.t > 0.2 && $.t < 0.8) {
var aa = i(j(f(Z.p1, Z.p0), f(_.p1, _.p0)));
if (aa[2] < 0 || (Math.abs(aa[2]) < 1e-6 && (aa[1] < 0 || (Math.abs(aa[1]) < 1e-6 && aa[0] < 0)))) aa = h(aa, -1);
[Z, _].forEach(function (fa) { fa.up = aa; var ga = c.quadro(fa.p0, fa.p1, aa); fa.ex = ga.ex; fa.ey = ga.ey; fa.ez = ga.ez; c.invalidar(fa); });
var ba = _.h || _.d, ca = Z.g !== "DX", da = h(aa, ca ? ba / 2 : -ba), ea = ca ? h(aa, -ba / 2) : [0, 0, 0];
_.p0 = g(_.p0, da); _.p1 = g(_.p1, da); _.excent = d.len(da); c.invalidar(_);
Z.p0 = g(Z.p0, ea); Z.p1 = g(Z.p1, ea); Z.excent = d.len(ea); c.invalidar(Z);
if (Z.g === "DP" && Math.abs(aa[0]) > Math.abs(aa[1])) { Z.rank += 1; _.rank += 1; }
X[Z.id] = X[_.id] = true; V.xCamadas = (V.xCamadas || 0) + 1;
}
});
});
}
function u(T, U) {
var V = [], W = [];
T.forEach(function (X) {
if (!X.segmentar) return;
var Y = [0], Z = (X.nosCalc || []).map(function (da) { return d.dot(f(da, X.p0), X.ex); }).filter(function (da) { return da > 0.05 && da < X.L - 0.05; }).sort(function (da, ea) { return da - ea; });
Y = Y.concat(Z).concat([X.L]); if (Y.length <= 2) return;
W.push(X);
for (var _ = 0; _ + 1 < Y.length; _++) {
var $ = g(X.p0, h(X.ex, Y[_])), aa = g(X.p0, h(X.ex, Y[_ + 1])), ba = {};
Object.keys(X).forEach(function (da) { ba[da] = X[da]; });
ba.id = X.id + String.fromCharCode(97 + _); ba.p0 = $; ba.p1 = aa; ba.noCalc0 = Y[_] === 0 ? X.noCalc0 : g(X.noCalc0, h(i(f(X.noCalc1, X.noCalc0)), Y[_])); ba.noCalc1 = null; ba.nosCalc = []; ba.segmentar = false;
delete ba.ex; delete ba.ey; delete ba.ez; delete ba.L; delete ba.poli; delete ba.area; delete ba.fins; delete ba.rebaixos; delete ba._S; delete ba._box; delete ba._mesh;
var ca = c.criarPeca(ba); ca.noCalc1 = Y[_ + 1] === X.L ? X.noCalc1 : g(X.noCalc0, h(i(f(X.noCalc1, X.noCalc0)), Y[_ + 1])); V.push(ca);
}
});
W.forEach(function (X) { T.splice(T.indexOf(X), 1); });
V.forEach(function (X) { T.push(X); });
}
function v(T, U, V, W) {
var X = T.tesouraTipo && !T.pir && T.nBI != null ? { x0: -T.eE, x1: T.a + T.eD } : null;
function Y(aa) { return aa.g; }
var Z = T.tesouraTipo === "fink", _ = { DG: 1, MG: 1 }, $ = { BS: 1, BI: 1, PD: 1, MS: 1, MI: 1, MP: 1, MG: 1, DG: 1 };
return {
rank: function (aa) { return aa.rank; },
hospeda: function (aa, ba) {
if (aa.g === "CM" && (ba.g === "BS" || ba.g === "MS")) return true;
if (ba.g === "CM" && (aa.g === "BS" || aa.g === "MS")) return false;
return undefined;
},
folga: function (aa, ba) {
var ca = aa.g, da = ba.g;
if (U && ((_[ca] && $[da]) || (_[da] && $[ca]))) return l;
var ea = { PD: 1, DG: 1 }, fa = { BS: 1, BI: 1, PD: 1, DG: 1 };
if (Z && ((ea[ca] && fa[da]) || (ea[da] && fa[ca]))) return l;
var ga = { E: 1, RC: 1 }, ha = function (ia, ja) { var ka = ia.noCalc1; return !ka || [ja.noCalc0, ja.noCalc1].some(function (la) { return la && d.dist(la, ka) < 0.02; }); };
if (ga[ca] && da === "CM") return (ca === "RC" || ha(aa, ba)) ? l : 0;
if (ga[da] && ca === "CM") return (da === "RC" || ha(ba, aa)) ? l : 0;
if (ga[ca] && (da === "BS" || da === "MS" || da === "CB" || ga[da] || da === "PD")) return l;
if (ga[da] && (ca === "BS" || ca === "MS" || ca === "CB" || ga[ca] || ca === "PD")) return l;
return 0;
},
ignora: function (aa, ba) { return false; },
parcial: function (aa) { return aa.g === "DX" || aa.g === "DV" || aa.g === "DP"; },
apoios: function (aa) { return w(aa, W); },
livre: function (aa, ba) {
if ((aa.g === "P" || aa.g === "PO") && ba === 0) return "base engastada na fundação (placa + chumbadores)";
if ((aa.g === "E" || aa.g === "RC") && ba === 0 && aa.noCalc0 && aa.noCalc0[2] < T.Hp - 1e-6) return "ponta do beiral (balanço livre, corte de prumo)";
if (aa.g === "BS" && ba === 0 && aa.noCalc0 && aa.noCalc0[2] < T.Hp - 1e-6) return "ponta do beiral (balanço livre)";
if (aa.g === "CB" && ba === 0) return "ponta do beiral (balanço livre)";
if (T.tipologia === "T3L" && aa.g === "CM") { var ca = ba === 0 ? aa.noCalc0 : aa.noCalc1; if (ca && Math.abs(ca[1] - T.b / 2) < 1e-3 && Math.abs(ca[0] - T.b / 2) < 1e-3) return "ponta no nó do cume (topo da cumeeira A): sem contato madeira–madeira, apoiada na chapa de nó do vértice (espigões E1 e E6, caibro de meio e cumeeira B) — carga só por chapa e pinos"; }
if (T.tipologia === "T3TU" && aa.g === "CM") { var da = ba === 0 ? aa.noCalc0 : aa.noCalc1, ea = [[T.b / 2, T.b / 2], [T.a - T.b / 2, T.b / 2]]; (T.pernas || []).forEach(function (ga) { if (ga.V) ea.push([ga.V[0], ga.V[1]]); ea.push([ga.xc, ga.zE]); }); if (da && ea.some(function (ga) { return Math.abs(da[0] - ga[0]) < 1e-3 && Math.abs(da[1] - ga[1]) < 1e-3; })) return "ponta no nó do cume (topo da cumeeira da barra ou da perna): sem contato madeira–madeira, apoiada na chapa de nó do vértice (espigões, rincão, caibro de meio e cumeeira vizinha) — carga só por chapa e pinos"; }
if (aa.g === "MS" && ba === 0) return "ponta do beiral (balanço livre)";
if (X && (aa.g === "T" || aa.g === "CM" || aa.g === "FR")) { var fa = ba === 0 ? aa.p0[0] : aa.p1[0]; if (fa <= X.x0 + 1e-3 || fa >= X.x1 - 1e-3) return "beiral de empena (balanço livre, testeira)"; }
return null;
}
};
}
function w(T, U) {
var V = [];
T.forEach(function (X) {
if (X.g !== "T") return;
[0, 1].forEach(function (Y) {
var Z = X.fins[Y].planos.some(function ($) { return $.contra && T.some(function (aa) { return aa.id === $.contra && /^(BS|MS|CM|E|RC|CB)$/.test(aa.g); }); });
var _ = T.some(function ($) { return $ !== X && $.g === "T" && d.dist(Y ? X.p1 : X.p0, $.p0) < 0.005 || $ !== X && $.g === "T" && d.dist(Y ? X.p1 : X.p0, $.p1) < 0.005; });
if (!Z && _) V.push({ a: X, b: null, motivo: "terça " + X.id + ": a ponta " + (Y ? "B" : "A") + " não encosta em banzo, cumeeira nem espigão" });
});
});
function W(X, Y) { var Z = f(Y.noCalc1 || Y.noCalc0, Y.noCalc0), _ = e(Z, Z) || 1, $ = Math.max(0, Math.min(1, e(f(X, Y.noCalc0), Z) / _)); return d.dist(X, g(Y.noCalc0, h(Z, $))) < 0.002; }
T.forEach(function (X) {
if (X.g === "BI" || X.g === "MI") [X.noCalc0, X.noCalc1].forEach(function (Y) { T.forEach(function (Z) { if (Z.g === "FR" && W(Y, Z)) V.push({ a: X, b: Z, motivo: "tesoura sobre o frechal" }); }); });
if (X.g === "P" || X.g === "PO") T.forEach(function (Y) { if (Y.g === "FR" && W(X.noCalc1, Y)) V.push({ a: Y, b: X, motivo: "frechal sobre o pilar" }); });
if (X.g === "LB") [X.noCalc0, X.noCalc1].forEach(function (Y) { if (!Y) return; T.forEach(function (Z) { if (Z.g === "FR" && W(Y, Z)) V.push({ a: X, b: Z, motivo: "linha sobre o frechal" }); }); });
});
return V;
}
function x(T, U) {
T.forEach(function (V) {
var W = (V.g === "E" || V.g === "RC" || V.g === "BS" || V.g === "MS" || V.g === "CB") && true; if (!W) return;
if ((V.g === "BS" || V.g === "E" || V.g === "RC") && V.noCalc0 && V.noCalc0[2] > (U != null ? U : 1e9) - 1e-6) return;
var X = 0, Y = V.ex, Z = i([Y[0], Y[1], 0]); if (d.len([Y[0], Y[1], 0]) < 1e-6) return;
var _ = h(Z, -1), $ = e(_, V.p0);
if (V.g === "BS" && V.agua === "B" && d.dot(V.ex, [0, 1, 0]) > 0) return;
V.fins[0].planos.push({ n: _, d: $, tipo: "prumo", contra: null }); c.invalidar(V);
});
}
function y(T, U, V) {
var W = r(T, U, V), X = W.pecas;
x(X.filter(function (_) { return _.g === "BS" || _.g === "E" || _.g === "RC" || _.g === "MS" || _.g === "CB"; }), T.info.Hp);
X.forEach(function (_) { c.solidoDe(_); });
var Y = c.resolver(X, W.cfg), Z = c.conferir(X, W.cfg, Y);
return { pecas: X, info: W.info, cfg: W.cfg, resolvedor: Y, conferencia: Z };
}
function z(T, U) {
var V = String(U || T);
if (/^(P\d|DS-P|DI-P|PIL|FX)/.test(T) || /^P/.test(V)) return 100;
if (/^(V\d|VG|DS-V|DI-V|VIG)/.test(T)) return 90;
if (/^(ES|RP)/.test(T)) return 70;
if (/^(T\d|BL|TR)/.test(T)) return 60;
if (/-B\d|BAR/.test(T)) return 50;
return 40;
}
function A(T, U) {
var V = [];
(T || []).forEach(function (W) {
if (!W.secao || !W.p0 || !W.p1 || d.dist(W.p0, W.p1) < 1e-4 || /^(LIG|FX)/.test(W.id)) return;
var X = W.qtd || 1, Y = { id: W.id, g: W.marca || W.id.replace(/[0-9_-].*$/, ""), p0: W.p0.slice(), p1: W.p1.slice(), up: W.up, rank: (U || z)(W.id, W.marca), noCalc0: W.p0.slice(), noCalc1: W.p1.slice(), excent: 0 };
if (W.secao.tipo === "circ") Y.d = W.secao.d; else if (W.secao.tipo === "ret") { Y.b = W.secao.b; Y.h = W.secao.h; } else if (W.secao.tipo === "perfil" && W.secao.perfil && W.secao.perfil.length >= 3) { Y.b = W.secao.b; Y.h = W.secao.h; Y.perfil = W.secao.perfil; } else return;
var Z = c.criarPeca(Y);
if (Y.perfil) {
var _ = B(Y.perfil), $ = W.p0[0], aa = _.map(function (ba) { return [ba[1], ba[0]]; });
Z.fixo = c.prismaPoli([$ - W.secao.b / 2, 0, 0], [1, 0, 0], [0, 0, 1], [0, 1, 0], _.map(function (ba) { return [ba[1], ba[0]]; }).map(function (ba) { return [ba[0], ba[1]]; }), 0, W.secao.b);
Z.fixo = c.prismaPoli([$ - W.secao.b / 2, 0, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1], _, 0, W.secao.b);
}
V.push(Z);
});
return V;
}
function B(T) {
var U = T.slice().sort(function (Z, _) { return Z[0] - _[0] || Z[1] - _[1]; }), V = [], W;
function X(Z, _, $) { return (_[0] - Z[0]) * ($[1] - Z[1]) - (_[1] - Z[1]) * ($[0] - Z[0]); }
for (W = 0; W < U.length; W++) { while (V.length >= 2 && X(V[V.length - 2], V[V.length - 1], U[W]) <= 0) V.pop(); V.push(U[W]); }
var Y = V.length + 1; for (W = U.length - 2; W >= 0; W--) { while (V.length >= Y && X(V[V.length - 2], V[V.length - 1], U[W]) <= 0) V.pop(); V.push(U[W]); }
V.pop(); return V;
}
function C(T, U) {
var V = A(T, U && U.rankFn), W = { rank: function (Z) { return Z.rank; }, folga: function () { return 0; }, livre: function (Z, _) { return (U && U.livre) ? U.livre(Z, _) : null; }, apoios: (U && U.apoios) || null };
V.forEach(function (Z) { c.solidoDe(Z); });
var X = c.resolver(V, W), Y = c.conferir(V, W, X);
return { pecas: V, cfg: W, resolvedor: X, conferencia: Y };
}
var D = { PD: "noPendural", MP: "noMP", DG: "noDiagonal", MG: "noMG", E: "espigaoCumeeira", RC: "rincaoApice", CB: "caibroMeio", MI: "pontaMI" };
var E = { T: 1, PD: 1, MP: 1, DG: 1, MG: 1, BS: 1, MS: 1, CB: 1, BI: 1, MI: 1, E: 1, RC: 1, DX: 1, DV: 1, DP: 1 };
function F(T, U) {
var V = D[T.g], W = V && U && U[V], X = W && W.pinos;
if (T.g === "DX" || T.g === "DV" || T.g === "DP") return { n: 2, d: 0.012, nc: 1 };
if (T.g === "T") return { n: 4, d: 0.012, nc: 2 };
if (X && X.n) return { n: Math.min(X.n, 12), d: X.d || 0.012, nc: X.nc || (X.n > 3 ? 2 : 1) };
return { n: 4, d: 0.012, nc: 2 };
}
function G(T, U, V, W) {
var X = F(T, W), Y = X.d, Z = X.nc > 1 && T.h > 0.12 ? 2 : 1, _ = Math.ceil(X.n / Z), $ = Math.max(7 * Y, 0.06), aa = Math.max(5 * Y, 0.05), ba = [], ca, da;
var ea = d.dot(V.n, T.ex), fa = Math.abs(ea) > 1e-6 ? (V.d - d.dot(V.n, T.p0)) / ea : (U === 0 ? 0 : T.L), ga = U === 0 ? 1 : -1;
var ha = U === 0 ? fa : fa;
for (ca = 0; ca < _; ca++) for (da = 0; da < Z; da++) { if (ba.length >= X.n) break; var ia = Z === 1 ? 0 : (da === 0 ? -1 : 1) * Math.min(T.h / 4, 0.045); ba.push({ s: aa + ca * $, y: ia, d: Y }); }
var ja = aa + (_ - 1) * $ + aa, ka = ba.reduce(function (sa, ta) { return Math.max(sa, Math.abs(ta.y)); }, 0), la = Math.min(T.h - 0.04, Math.max(0.08, 2 * ka + 6 * Y)), ma = 0.008;
var na = d.add(T.p0, d.mul(T.ex, ha)), oa = [];
ba.forEach(function (sa) {
var ta = d.add(d.add(na, d.mul(T.ex, ga * sa.s)), d.mul(T.ey, sa.y)); sa.mundo = ta; oa.push(c.cilindro(ta, T.ez, Y, (T.b || T.d || 0.1) + 0.02, 10));
});
var pa = d.add(na, d.mul(T.ex, ga * 0.02)), qa = ga > 0 ? pa : d.sub(pa, d.mul(T.ex, ja));
var ra = c.prismaPoli(qa, T.ex, T.ey, T.ez, [[-la / 2, -ma / 2], [la / 2, -ma / 2], [la / 2, ma / 2], [-la / 2, ma / 2]], 0, ja);
return { n: ba.length, d: Y, nc: Z, pos: ba, plate: ra, pinosSol: oa, Lp: ja, hp: la, tp: ma, sFace: fa, dir: ga };
}
function H(T, U) {
var V = [], W = 0;
T.pecas.forEach(function (Y) {
if (Y.aco) return;
if (E[Y.g]) [0, 1].forEach(function (Z) {
var _ = Y.fins[Z].planos.filter(function (aa) { return aa.contra; })[0]; if (!_) return;
var $ = G(Y, Z, _, U); Y.fixa = (Y.fixa || []).concat([{ ponta: Z, contra: _.contra, n: $.n, d: $.d, pos: $.pos.map(function (aa) { return { s: aa.s, y: aa.y, d: aa.d }; }), chapa: { Lp: $.Lp, hp: $.hp, tp: $.tp } }]);
V.push({ id: "LIG-" + Y.id + (Z ? "b" : "a"), peca: Y.id, ponta: Z, contra: _.contra, F: $ });
});
});
var X = {};
T.pecas.forEach(function (Y) {
if (Y.g !== "T") return;
[[Y.noCalc0, 1], [Y.noCalc1, 0]].forEach(function (Z) { var _ = Z[0]; if (!_) return; var $ = Math.round(_[0] * 1000) + "," + Math.round(_[1] * 1000) + "," + Math.round(_[2] * 1000); (X[$] = X[$] || []).push({ P: Y, Q: _ }); });
});
Object.keys(X).forEach(function (Y) {
var Z = X[Y]; if (Z.length < 2) return; var _ = Z[0].P, $ = Z[0].Q, aa = 0.56, ba = Math.max(0.08, _.h - 0.06), ca = 0.008, da = _.ex, ea = [], fa, ga;
var ha = c.prismaPoli(d.sub($, d.mul(da, aa / 2)), da, _.ey, _.ez, [[-ba / 2, -ca / 2], [ba / 2, -ca / 2], [ba / 2, ca / 2], [-ba / 2, ca / 2]], 0, aa);
[-1, 1].forEach(function (ia) { for (fa = 0; fa < 4; fa++) { var ja = d.add(d.add($, d.mul(da, ia * (0.09 + 0.045 * fa))), d.mul(_.ey, (fa % 2 ? 1 : -1) * 0.03)); ea.push(c.cilindro(ja, _.ez, 0.012, (_.b || 0.1) + 0.02, 10)); } });
V.push({ id: "EMENDA-" + _.id.replace(/[a-z]$/, "") + "-" + (++W), peca: _.id, ponta: null, contra: Z[1].P.id, F: { n: 8, d: 0.012, pos: [], pinosSol: ea, plate: ha, Lp: aa, hp: ba, tp: ca }, emenda: true });
});
return V;
}
function I(T) {
var U = [].concat(T.F.plate ? [T.F.plate] : [], T.F.pinosSol), V = [], W = [], X, Y, Z;
U.forEach(function (ca) { var da = c.malhaDeSolido(ca), ea, fa; X = V.length / 3; for (Y = 0; Y < da.v.length; Y += 3) { ea = [da.v[Y], da.v[Y + 1], da.v[Y + 2]]; fa = [ea[0], ea[2], -ea[1]]; V.push(k(fa[0], 5), k(fa[1], 5), k(fa[2], 5)); } for (Z = 0; Z < da.f.length; Z++) W.push(da.f[Z] + X); });
var _ = U.reduce(function (ca, da) { return ca + c.volume(da); }, 0), $ = U[0], aa = c.vertices($)[0], ba = c.vertices(U[U.length - 1])[0];
return { id: T.id, g: "LIG", marca: "LIG", grupo: "T3 — Ligações (chapa, pinos, parafusos)", descricao: T.emenda ? "Emenda passante da terça no banzo: chapa 8 mm em fenda + 8 pinos Ø12" : T.parafuso ? "Parafusos WT-T 8,2×300 da terça no banzo (2)" : "Chapa interna t = 8 mm e " + T.F.n + " pinos inox Ø" + Math.round(T.F.d * 1000) + " no nó " + T.peca + " × " + T.contra,
material: "Aço inox AISI 316 (A4) — chapa e pinos", especificacao: T.parafuso ? "2 × WT-T 8,2×300" : "chapa 8 mm + " + T.F.n + " pinos Ø" + Math.round(T.F.d * 1000), secao: { tipo: "ret", b: 0.01, h: 0.01 }, p0: aa, p1: ba, up: [0, 0, 1], qtd: 1, comprimento_m: 0, volume_m3: _, unidade: "peça",
materialBim: "aço inox", malha: { v: V, f: W }, receita: J($), fixador: true };
}
function J(T) {
c.prep(T); var U = T.f[0], V; for (V = 1; V < T.f.length; V++) if (T.f[V].a > U.a * 1.0000001 || (Math.abs(T.f[V].a - U.a) < 1e-12 && T.f[V].p.length > U.p.length)) U = T.f[V];
var W = T.f.filter(function (da) { return d.dot(da.n, U.n) < -0.999999; })[0], X = W ? Math.abs(W.d + U.d) : 0.01;
var Y = U.p[0], Z = d.un(d.sub(U.p[1], U.p[0])), _ = d.cruz(U.n, Z), $ = function (da) { return [da[0], da[2], -da[1]]; };
var aa = $(Z), ba = $(_), ca = $(Y);
return { forma: "extrusao", contorno: U.p.map(function (da) { var ea = d.sub(da, Y); return [k(d.dot(ea, Z), 5), k(d.dot(ea, _), 5)]; }), altura: k(X, 5), plano: { o: [k(ca[0], 5), k(ca[1], 5), k(ca[2], 5)], u: aa, v: ba } };
}
var K = "Madeira MLC GL24h (EN 14080)", L = "Aço ASTM A36 galvanizado a fogo (selas)";
var M = { P: "Pilar do perímetro", PO: "Pilar de cabeceira", FR: "Frechal", BS: "Banzo superior da tesoura", BI: "Banzo inferior da tesoura", PD: "Montante da tesoura", DG: "Diagonal da tesoura", MS: "Banzo superior da meia-tesoura", MI: "Banzo inferior da meia-tesoura", MP: "Montante da meia-tesoura", MG: "Diagonal da meia-tesoura", E: "Espigão", RC: "Rincão", CB: "Caibro de meio", T: "Terça", CM: "Cumeeira", LB: "Linha longitudinal do banzo inferior", DX: "Diagonal de contraventamento das águas", DV: "Diagonal de contraventamento vertical", DP: "Diagonal de contraventamento da parede", SELA: "Sela de aço do espigão" };
function N(T) {
if (T._enc) return T._enc;
var U = { membros: T.t3.membros, info: T.t3.info }, V = T.secoes;
T._enc = y(U, V, {}); return T._enc;
}
function O(T, U) {
var V = !!T.aco, W = c.fichaPeca(T), X = W.medidas || {};
var Y = { id: T.id, g: T.g, marca: T.g, grupo: U + " — " + (M[T.g] || T.g), descricao: M[T.g] || T.g, material: V ? L : K,
especificacao: (V ? "bloco de aço sob o espigão, " : "MLC GL24h ") + k(T.b * 100, 1) + "×" + k(T.h * 100, 1) + " cm; corte " + W.pontas[0].corte + " / " + W.pontas[1].corte,
secao: { tipo: "ret", b: T.b, h: T.h }, p0: T.p0, p1: T.p1, up: T.ey, qtd: 1, comprimento_m: X.bruto, volume_m3: c.volumePeca(T), unidade: "peça", tes: T.tes, agua: T.agua, asa: T.asa,
materialBim: V ? "aço" : "madeira", malha: c.malhaPeca(T), receita: c.receitaPeca(T, T.g === "E" || T.g === "DV" || T.g === "DX"), ficha: W, excent_m: T.excent || 0 };
return Y;
}
function P(T, U) {
var V = [], W = (U && U.grupos) || {}, X = U && U.contrav && U.contrav.razao;
T.pecas.forEach(function ($) {
$.rebaixos.forEach(function (aa) {
var ba = c.vertices(aa), ca = 1e9, da = -1e9, ea = 1e9, fa = -1e9;
ba.forEach(function (pa) { var qa = d.sub(pa, $.p0), ra = d.dot(qa, $.ey), sa = d.dot(qa, $.ez); ca = Math.min(ca, ra); da = Math.max(da, ra); ea = Math.min(ea, sa); fa = Math.max(fa, sa); });
var ga = da - ca, ha = fa - ea, ia = $.h, ja = $.b || $.d, ka = ha >= 0.9 * ja, la = ka ? ia - ga : ia * Math.sqrt(Math.max(0.05, 1 - (ga * ha) / (ia * ja)));
var ma = $.g === "DV" ? "DX" : $.g, na = W[ma] && W[ma].eta != null ? W[ma].eta : (/^D[XVP]$/.test($.g) && X != null ? X : 0.5), oa = na * Math.pow(ia / Math.max(la, 1e-3), 2);
V.push({ peca: $.id, hospedeira: null, profundidade_cm: ga * 100, largura_cm: ha * 100, h_cm: ia * 100, perda_pct: (1 - la / ia) * 100, eta_grupo: na, eta_liquida: oa, ok: oa <= 1 + 1e-9 });
});
});
var Y = U && U.ligacoesT3 && U.ligacoesT3.ligacoes, Z = (Y && Y.emendaTerca && Y.emendaTerca.chapa && Y.emendaTerca.chapa.t_mm) || 8, _ = (Z + 2) / 1000;
T.pecas.forEach(function ($) {
if ($.g !== "BS" && $.g !== "MS") return;
var aa = W[$.g] && W[$.g].eta != null ? W[$.g].eta : 0.5, ba = V.filter(function (fa) { return fa.peca === $.id; })[0], ca = ba ? Math.pow(ba.h_cm / (ba.h_cm - ba.profundidade_cm), 2) : 1, da = $.b / ($.b - _), ea = aa * ca * da;
V.push({ peca: $.id, tipo: "fenda da emenda da terça", fenda_mm: _ * 1000, perda_b_pct: (1 - 1 / da) * 100, eta_grupo: aa, eta_liquida: ea, ok: ea <= 1 + 1e-9, profundidade_cm: 0, largura_cm: _ * 100, h_cm: $.h * 100, perda_pct: (1 - 1 / da) * 100 });
});
return V;
}
function Q(T) {
if (!T || !T.t3) return [];
return N(T).pecas.filter(function (U) { return !U.aco; }).map(function (U) { return O(U, "T3"); });
}
function R(T) {
if (!T || !T.t3) return [];
var U = N(T), V = T.ligacoesT3 && T.ligacoesT3.ligacoes, W = U.pecas.map(function (X) { return O(X, "T3"); });
if (!U.fix) U.fix = H(U, V);
U.fix.forEach(function (X) { W.push(I(X)); });
return W;
}
var S = { verificarRebaixos: P, pecasModeloT3: R, fixadoresT3: H, pecaDeFixador: I, resolverFonte: C, pecasDeFonte: A, pecasT3: Q, resolvidoT3: N, NOMES_T3: M, MAT_MLC: K, montarT3: r, resolverT3: y, RANK_T3: o };
if (typeof module !== "undefined" && module.exports) module.exports = S; else a.MadEncaixeTip = S;
})(typeof window !== "undefined" ? window : this);
