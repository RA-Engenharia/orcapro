/*RA:131f8c6a1401ca60bde2e6a3f06dd9a4:1639555fe85d47d06c60b2d434adc367*/
(function (a) {
"use strict";
function b(ma, na) {
if (a[ma]) return a[ma];
if (typeof require === "function") { try { return require(na); } catch (oa) {} }
return null;
}
function c(ma, na) { if (ma == null || ma === "") return na; var oa = Number(ma); return isFinite(oa) ? oa : na; }
function d(ma) { return typeof ma === "number" && isFinite(ma); }
function e(ma) { return Array.isArray(ma) ? ma : []; }
function f(ma) { return ma == null ? "" : String(ma); }
function g(ma) { return Math.round(ma * 10000) / 10000; }
function h(ma) { return Math.round(ma * 1e6) / 1e6; }
function i(ma) { return ma == null ? ma : JSON.parse(JSON.stringify(ma)); }
function j(ma, na) { na = na == null ? 2 : na; return (Math.round(ma * Math.pow(10, na)) / Math.pow(10, na)).toFixed(na).replace(".", ","); }
function k() { return b("BimTelhado", "./bimtelhado.js"); }
function l() { return b("BimEdit", "./bimedit.js"); }
function m() { return b("BimCobertura", "./bimcobertura.js"); }
function n() { return b("BimTelhadoEstrut", "./bimtelhadoestrut.js"); }
var o = "aco-sanduiche-forro";
var p = "kingspan-isotelha-trapezoidal-pir-ap";
var q = "drywall-12_5-madeira";
var r = { "drywall-12_5-madeira": ["96110", "88484", "104640"], "gesso-12_5": ["96109"], "pvc-8": ["96485"] };
var s = { sanduiche: { mm: 40, comTranspasseMm: 100, fonte: "Kingspan Isoeste, Manual Isotelha Trapezoidal PIR AP (v12, 06.03.25), p. 10-15: aba mínima da terça 40 mm; 100 mm no transpasse" } };
var t = { passo: 0.25, maxAmostras: 1500, altaM: 0.30, tolAjuste: 0.02, fracAjuste: 0.6, vaoAjuste: 0.5, inclMinAjuste: 0.01, peDireitoPadrao: 2.80, balancoCalha: 0.30, inclinacaoForroMax: 173.2051, avancoTelha: 0.05, folgaCalhaTesteiraM: 0.0005, distCalcoApoioM: 0.15, recuoTesteira: 0.0645, secaoAdotada: [200, 100], limitePeca: 6 };
var u = {
altura: "o plano é o mais baixo que nenhuma peça da obra fura (raios verticais sob o tracejado)",
barra: "BR 1/2\" (D 12,70 mm) Gerdau — VALOR DE PARTIDA, a conferir pelo cálculo",
carga: "peso da telha do catálogo; forro e instalações 0,10 kN/m² e sobrecarga 0,25 kN/m² são os valores de partida do motor do galpão (js/acosecundarias.js)"
};
function v(ma) { return Array.isArray(ma) ? [Number(ma[0]), Number(ma[1])] : [Number(ma && ma.x), Number(ma && ma.z)]; }
function w(ma) { var na = 0; for (var oa = 0, pa = ma.length; oa < pa; oa++) { var qa = ma[oa], ra = ma[(oa + 1) % pa]; na += qa[0] * ra[1] - ra[0] * qa[1]; } return na / 2; }
function x(ma, na) { var oa = k(); return oa && oa.dentro ? oa.dentro(ma, na) : false; }
function y(ma, na, oa) { var pa = oa[0] - na[0], qa = oa[1] - na[1], ra = pa * pa + qa * qa, sa = ra > 0 ? Math.max(0, Math.min(1, ((ma[0] - na[0]) * pa + (ma[1] - na[1]) * qa) / ra)) : 0; return Math.sqrt(Math.pow(ma[0] - (na[0] + sa * pa), 2) + Math.pow(ma[1] - (na[1] + sa * qa), 2)); }
function z(ma, na) {
var oa = e(ma).map(v), pa = oa.length;
if (pa < 3 || !(na >= 0 && na < pa)) return null;
var qa = oa[na], ra = oa[(na + 1) % pa], sa = ra[0] - qa[0], ta = ra[1] - qa[1], ua = Math.sqrt(sa * sa + ta * ta);
if (!(ua > 1e-6)) return null;
var va = [sa / ua, ta / ua], wa = [-va[1], va[0]], xa = 0, ya = 0;
oa.forEach(function (Ca) { xa += Ca[0] / pa; ya += Ca[1] / pa; });
if ((xa - qa[0]) * wa[0] + (ya - qa[1]) * wa[1] < 0) wa = [-wa[0], -wa[1]];
var za = 0, Aa = Infinity, Ba = -Infinity;
oa.forEach(function (Ca) { var Da = (Ca[0] - qa[0]) * wa[0] + (Ca[1] - qa[1]) * wa[1], Ea = (Ca[0] - qa[0]) * va[0] + (Ca[1] - qa[1]) * va[1]; if (Da > za) za = Da; if (Ea < Aa) Aa = Ea; if (Ea > Ba) Ba = Ea; });
return { P: oa, k: na, A: qa, B: ra, t: va, n: wa, L: ua, umax: za, tmin: Aa, tmax: Ba,
u: function (Ca) { return (Ca[0] - qa[0]) * wa[0] + (Ca[1] - qa[1]) * wa[1]; }, tt: function (Ca) { return (Ca[0] - qa[0]) * va[0] + (Ca[1] - qa[1]) * va[1]; } };
}
function A(ma, na, oa, pa) {
var qa = e(ma).map(v); if (qa.length < 3) return [];
na = na > 0 ? na : t.passo; oa = oa > 0 ? oa : t.maxAmostras;
var ra = [];
if (pa) {
var sa = n(); e(sa && sa.paredesDe ? sa.paredesDe(pa) : []).forEach(function (Ca) { ra.push([[Ca.cx - Ca.ux * Ca.L / 2, Ca.cz - Ca.uz * Ca.L / 2], [Ca.cx + Ca.ux * Ca.L / 2, Ca.cz + Ca.uz * Ca.L / 2]]); });
e(pa.caixas).forEach(function (Ca) { if (Ca && Ca.tipo === "viga") { var Da = c(Ca.rotY, 0), Ea = Math.cos(Da), Fa = -Math.sin(Da), Ga = c(Ca.comprimento, 0); ra.push([[c(Ca.cx, 0) - Ea * Ga / 2, c(Ca.cz, 0) - Fa * Ga / 2], [c(Ca.cx, 0) + Ea * Ga / 2, c(Ca.cz, 0) + Fa * Ga / 2]]); } });
}
function ta(Ca) {
ra.forEach(function (Da) {
var Ea = Math.sqrt(Math.pow(Da[1][0] - Da[0][0], 2) + Math.pow(Da[1][1] - Da[0][1], 2)), Fa = Math.max(1, Math.ceil(Ea / na));
for (var Ga = 0; Ga <= Fa; Ga++) {
var Ha = [Da[0][0] + (Da[1][0] - Da[0][0]) * Ga / Fa, Da[0][1] + (Da[1][1] - Da[0][1]) * Ga / Fa];
if (!x(Ha, qa)) { var Ia = 0, Ja = 0; qa.forEach(function (Na) { Ia += Na[0] / qa.length; Ja += Na[1] / qa.length; }); var Ka = Ia - Ha[0], La = Ja - Ha[1], Ma = Math.sqrt(Ka * Ka + La * La) || 1; Ha = [Ha[0] + Ka / Ma * 0.03, Ha[1] + La / Ma * 0.03]; if (!x(Ha, qa)) continue; }
Ca.push({ x: h(Ha[0]), z: h(Ha[1]) });
}
});
return Ca;
}
var ua = Infinity, va = -Infinity, wa = Infinity, xa = -Infinity;
qa.forEach(function (Ca) { if (Ca[0] < ua) ua = Ca[0]; if (Ca[0] > va) va = Ca[0]; if (Ca[1] < wa) wa = Ca[1]; if (Ca[1] > xa) xa = Ca[1]; });
for (var ya = 0; ya < 12; ya++) {
var za = [];
for (var Aa = ua + na / 2; Aa < va; Aa += na) for (var Ba = wa + na / 2; Ba < xa; Ba += na) if (x([Aa, Ba], qa)) za.push({ x: h(Aa), z: h(Ba) });
ta(za);
if (za.length <= oa) return za;
na *= Math.sqrt(za.length / oa) * 1.02;
}
return [];
}
function B(ma) {
var na = ma.length; if (na < 3) return null;
var oa = 0, pa = 0, qa = 0, ra = 0;
ma.forEach(function (ua) { oa += ua.u; pa += ua.y; qa += ua.u * ua.u; ra += ua.u * ua.y; });
var sa = na * qa - oa * oa; if (Math.abs(sa) < 1e-9) return { s: 0, c: pa / na };
var ta = (na * ra - oa * pa) / sa; return { s: ta, c: (pa - ta * oa) / na };
}
function C(ma) {
ma = ma || {};
var na = z(ma.contorno, c(ma.arestaQueda, 0)), oa = { ok: false, fontes: {}, altas: [], pecas: 0, amostras: 0, semTopo: false };
if (!na) { oa.motivo = "Contorno ou aresta de queda inválidos."; return oa; }
var pa = ma.nivel || {}, qa = c(pa.elevacao, 0), ra = c(ma.inclinacaoMinPct, null);
var sa = [];
e(ma.amostras).forEach(function (Va) {
if (!Va || !d(Number(Va.x)) || !d(Number(Va.z))) return;
var Wa = [Number(Va.x), Number(Va.z)]; if (!x(Wa, na.P)) return;
var Xa = e(Va.hits)[0]; if (!Xa || !d(Number(Xa.y))) return;
sa.push({ x: Wa[0], z: Wa[1], u: na.u(Wa), y: Number(Xa.y), uid: Xa.uid != null ? String(Xa.uid) : "sem-uid" });
});
oa.amostras = e(ma.amostras).length; oa.pontosComTopo = sa.length;
var ta = {}; sa.forEach(function (Va) { if (Va.y <= qa + 0.30) ta[Va.uid] = (ta[Va.uid] || 0) + 1; });
var ua = {}; Object.keys(ta).forEach(function (Va) { if (ta[Va] >= 0.4 * sa.length) ua[Va] = 1; });
var va = sa.filter(function (Va) { return !(Va.y <= qa + 0.30 && ua[Va.uid]); });
if (va.length !== sa.length) {
if (!va.length) {
var wa = -Infinity, xa = {}; sa.forEach(function (Va) { if (Va.y > wa) wa = Va.y; xa[Va.uid] = 1; });
var ya = e(ma.paredesTopo).some(function (Va) { return d(Number(Va)) && Math.abs(Number(Va) - wa) <= t.altaM; });
if (ya) oa.pisoComoLeitura = { pecas: Object.keys(xa), topo: g(wa) };
else { oa.pisoUnico = { pecas: Object.keys(xa), topo: g(wa) }; oa.pisoIgnorado = sa.length; sa = va; }
} else { oa.pisoIgnorado = sa.length - va.length; sa = va; }
}
var za = null, Aa = null, Ba = null, Ca = sa.slice(), Da = d(c(ma.inclinacaoDigitada, NaN)) && c(ma.inclinacaoDigitada, 0) > 0 ? c(ma.inclinacaoDigitada, 0) : null, Ea = null;
if (Da != null) { za = Da / 100; Aa = "informada pelo usuário (" + j(Da, 1) + " %)"; }
else if (sa.length >= 3) {
var Fa = B(sa), Ga = sa;
if (Fa) { Ga = sa.filter(function (Va) { return Math.abs(Va.y - (Fa.c + Fa.s * Va.u)) <= 0.05; }); if (Ga.length >= 3) Fa = B(Ga) || Fa; }
var Ha = sa.filter(function (Va) { return Math.abs(Va.y - (Fa.c + Fa.s * Va.u)) <= t.tolAjuste; });
var Ia = Ha.map(function (Va) { return Va.u; }), Ja = na.umax, Ka = Ia.length ? (Math.max.apply(null, Ia) - Math.min.apply(null, Ia)) / Math.max(Ja, 1e-9) : 0;
if (Ha.length >= t.fracAjuste * sa.length && Ka >= t.vaoAjuste && Math.abs(Fa.s) >= t.inclMinAjuste) {
if (Fa.s > 0) { za = Fa.s; Aa = "ajuste das peças sob o tracejado (" + Ha.length + " de " + sa.length + " pontos a ±" + j(t.tolAjuste * 100, 0) + " cm, cobrindo " + j(Ka * 100, 0) + " % do vão)"; }
else Ba = { pct: g(Fa.s * 100), texto: "as peças da obra caem para o lado de dentro (" + j(Fa.s * 100, 1) + " %): a queda do telhado está ao contrário" };
}
}
if (za != null && Da == null && d(c(ma.inclinacaoPeca, NaN)) && c(ma.inclinacaoPeca, 0) > 0 && Math.abs(c(ma.inclinacaoPeca, 0) - za * 100) > 0.5) Ea = { pedida: g(c(ma.inclinacaoPeca, 0)), obra: g(za * 100) };
if (za == null && d(c(ma.inclinacaoPeca, NaN)) && c(ma.inclinacaoPeca, 0) > 0) { za = c(ma.inclinacaoPeca, 0) / 100; Aa = "peça escolhida com \"Seguir\" (" + j(c(ma.inclinacaoPeca, 0), 1) + " %)"; }
if (za == null && d(c(ma.medianaTelhados, NaN)) && c(ma.medianaTelhados, 0) > 0) { za = c(ma.medianaTelhados, 0) / 100; Aa = "mediana dos telhados da obra (" + j(c(ma.medianaTelhados, 0), 1) + " %)"; }
if (za == null && ra != null) { za = ra / 100; Aa = "mínima do fabricante (" + j(ra, 1) + " %)"; }
if (za == null) { oa.motivo = "Sem inclinação: nem peça sob o tracejado, nem telha com mínima do fabricante."; return oa; }
var La = null;
if (ra != null && za * 100 < ra - 1e-6) { La = { lida: g(za * 100), minima: ra, fonte: Aa }; za = ra / 100; Aa = "mínima do fabricante (" + j(ra, 1) + " %) — " + (Da != null ? "você informou " : "a obra pedia ") + j(La.lida, 1) + " %, abaixo dela"; }
var Ma = {};
sa.forEach(function (Va) { Va.r = Va.y - za * Va.u; var Wa = Ma[Va.uid] || (Ma[Va.uid] = { uid: Va.uid, rMax: -Infinity, n: 0, pts: [] }); Wa.n++; Wa.pts.push(Va); if (Va.r > Wa.rMax) Wa.rMax = Va.r; });
var Na = Object.keys(Ma).map(function (Va) { return Ma[Va]; }).sort(function (Va, Wa) { return Wa.rMax - Va.rMax; });
oa.pecas = Na.length;
var Oa = 0;
var Pa = 0; Na.forEach(function (Va) { Pa += Va.n; });
(function () { var Va = 0; for (var Wa = 0; Wa + 1 < Na.length; Wa++) { Va += Na[Wa].n; if (Na[Wa].rMax - Na[Wa + 1].rMax > t.altaM && Va <= Pa - Va) { Oa = Wa + 1; break; } } })();
var Qa = Na.slice(0, Oa), Ra = Na.slice(Oa), Sa = null;
Ra.forEach(function (Va) { if (Sa == null || Va.rMax > Sa) Sa = Va.rMax; });
Qa.forEach(function (Va) {
var Wa = 0, Xa = 0; Va.pts.forEach(function (_a) { Wa += _a.x / Va.n; Xa += _a.z / Va.n; });
var Ya = -1, Za = Infinity; na.P.forEach(function (_a, $a) { var ab = y([Wa, Xa], _a, na.P[($a + 1) % na.P.length]); if (ab < Za) { Za = ab; Ya = $a; } });
oa.altas.push({ uid: Va.uid, acimaM: g(Va.rMax - (Sa == null ? Va.rMax : Sa)), pontos: Va.n, aresta: Ya, topoMax: g(Math.max.apply(null, Va.pts.map(function (_a) { return _a.y; }))) });
});
if (Sa == null) {
oa.semTopo = true;
var Ta = c(pa.peDireito, NaN);
Sa = qa + (d(Ta) && Ta > 0 ? Ta : t.peDireitoPadrao);
oa.fontes.altura = (d(Ta) && Ta > 0 ? "pé-direito do nível (" + j(Ta, 2) + " m)" : "pé-direito de " + j(t.peDireitoPadrao, 2) + " m ADOTADO — o nível não informa o dele") + (oa.pisoUnico ? ": a única peça sob o tracejado é " + oa.pisoUnico.pecas.join(", ") + " (topo em " + j(oa.pisoUnico.topo, 2) + " m), tratada como piso do nível" : ": nenhuma peça da obra sob o tracejado");
} else oa.fontes.altura = u.altura + (oa.pisoComoLeitura ? ", laje/peça " + oa.pisoComoLeitura.pecas.join(", ") + " com topo em " + j(oa.pisoComoLeitura.topo, 2) + " m e as paredes terminando nela" : "") + " (" + Ra.length + " peça(s) lida(s)" + (Qa.length ? "; " + Qa.length + " parede(s) alta(s) fora do ajuste: ver a pendência do encontro" : "") + ")";
oa.ok = true; oa.y0 = h(Sa); oa.altura = g(Sa - qa); oa.alturaNecessaria = g(Sa);
var Ua = d(c(pa.peDireito, NaN)) && c(pa.peDireito, 0) > 0 ? c(pa.peDireito, 0) : t.peDireitoPadrao;
if (!oa.semTopo && Math.abs(Sa - qa) > 0.5 && Math.abs((Sa - qa) - Ua) > 0.5) oa.alturaDiverge = { lida: g(Sa - qa), peDireito: Ua, adotado: !(d(c(pa.peDireito, NaN)) && c(pa.peDireito, 0) > 0) };
oa.inclinacao = { pct: h(za * 100), fonte: Aa }; oa.fontes.inclinacao = Aa;
if (La) oa.abaixoDaMinima = La;
if (Ea) oa.seguirIgnorado = Ea;
if (Ba) oa.contrario = Ba;
oa.quadro = { L: g(na.L), umax: g(na.umax) };
return oa;
}
function D(ma, na) {
var oa = e(ma).map(v), pa = oa.length; if (pa < 3) return { k: 0, fonte: "contorno incompleto" };
var qa = [];
e(na).forEach(function (Ha) { var Ia = e(Ha && Ha.hits)[0]; if (Ia && d(Number(Ia.y)) && d(Number(Ha.x)) && d(Number(Ha.z)) && x([Number(Ha.x), Number(Ha.z)], oa)) qa.push({ x: Number(Ha.x), z: Number(Ha.z), y: Number(Ia.y) }); });
if (qa.length >= 6) {
var ra = 0, sa = 0, ta = 0; qa.forEach(function (Ha) { ra += Ha.x / qa.length; sa += Ha.z / qa.length; ta += Ha.y / qa.length; });
var ua = 0, va = 0, wa = 0, xa = 0, ya = 0;
qa.forEach(function (Ha) { var Ia = Ha.x - ra, Ja = Ha.z - sa, Ka = Ha.y - ta; ua += Ia * Ia; va += Ia * Ja; wa += Ja * Ja; xa += Ia * Ka; ya += Ja * Ka; });
var za = ua * wa - va * va;
if (Math.abs(za) > 1e-9) {
var Aa = (xa * wa - ya * va) / za, Ba = (ya * ua - xa * va) / za, Ca = Math.sqrt(Aa * Aa + Ba * Ba);
if (Ca >= t.inclMinAjuste) {
var Da = -1, Ea = -Infinity;
oa.forEach(function (Ha, Ia) { var Ja = z(oa.map(function (La) { return { x: La[0], z: La[1] }; }), Ia); if (!Ja) return; var Ka = (Ja.n[0] * Aa + Ja.n[1] * Ba) / Ca; if (Ka > Ea + 1e-9) { Ea = Ka; Da = Ia; } });
if (Da >= 0 && Ea > 0.5) return { k: Da, fonte: "sentido da obra: as peças sob o tracejado sobem " + j(Ca * 100, 1) + " % para o lado oposto a esta aresta" };
}
}
}
var Fa = 0, Ga = -1; oa.forEach(function (Ha, Ia) { var Ja = oa[(Ia + 1) % pa], Ka = Math.sqrt(Math.pow(Ja[0] - Ha[0], 2) + Math.pow(Ja[1] - Ha[1], 2)); if (Ka > Ga + 1e-9) { Ga = Ka; Fa = Ia; } });
return { k: Fa, fonte: "a aresta mais comprida (a obra não indica o sentido)" };
}
function E(ma, na) {
var oa = z(na.contorno, c(na.arestaQueda, 0)), pa = [], qa = n();
if (!oa) return pa;
var ra = c(na.inclinacaoPct, 0) / 100, sa = c(na.y0, 0);
function ta(za) { return sa + ra * oa.u(za); }
function ua(za, Aa) {
var Ba = Math.sqrt(Math.pow(Aa[0] - za[0], 2) + Math.pow(Aa[1] - za[1], 2)), Ca = Math.max(2, Math.ceil(Ba / 0.05)), Da = null, Ea = null;
for (var Fa = 0; Fa <= Ca; Fa++) { var Ga = [za[0] + (Aa[0] - za[0]) * Fa / Ca, za[1] + (Aa[1] - za[1]) * Fa / Ca]; if (x(Ga, oa.P) || oa.P.some(function (Ha, Ia) { return y(Ga, Ha, oa.P[(Ia + 1) % oa.P.length]) < 0.2; })) { if (Da == null) Da = Ga; Ea = Ga; } }
return Da && Ea ? [Da, Ea] : null;
}
function va(za, Aa) { return Math.abs(za * oa.t[1] - Aa * oa.t[0]) >= 0.34; }
var wa = {}; e(na.altas).forEach(function (za) { wa[String(za.uid)] = 1; });
e(qa && qa.paredesDe ? qa.paredesDe(ma) : []).forEach(function (za) {
if (!va(za.ux, za.uz)) return;
if (za.base >= sa + ra * oa.umax) return;
if (!(za.topo > sa - 0.6 && za.base < sa)) return;
var Aa = [za.cx - za.ux * za.L / 2, za.cz - za.uz * za.L / 2], Ba = [za.cx + za.ux * za.L / 2, za.cz + za.uz * za.L / 2], Ca = ua(Aa, Ba);
if (!Ca || Math.sqrt(Math.pow(Ca[1][0] - Ca[0][0], 2) + Math.pow(Ca[1][1] - Ca[0][1], 2)) < 0.5) return;
var Da = [(Ca[0][0] + Ca[1][0]) / 2, (Ca[0][1] + Ca[1][1]) / 2], Ea = ta(Da);
if (za.topo > Ea + t.altaM) return;
pa.push({ ax: h(Ca[0][0]), az: h(Ca[0][1]), bx: h(Ca[1][0]), bz: h(Ca[1][1]), y: g(Ea), fonte: "parede", id: String(za.id) });
});
e(ma && ma.caixas).forEach(function (za) {
if (!za || za.tipo !== "viga") return;
var Aa = c(za.rotY, 0), Ba = Math.cos(Aa), Ca = -Math.sin(Aa), Da = c(za.comprimento, 0), Ea = c(za.cx, 0), Fa = c(za.cz, 0), Ga = c(za.cy, 0) + c(za.altura, 0) / 2;
if (!va(Ba, Ca)) return;
var Ha = [Ea - Ba * Da / 2, Fa - Ca * Da / 2], Ia = [Ea + Ba * Da / 2, Fa + Ca * Da / 2], Ja = ua(Ha, Ia); if (!Ja) return;
var Ka = [(Ja[0][0] + Ja[1][0]) / 2, (Ja[0][1] + Ja[1][1]) / 2];
if (Math.abs(Ga - ta(Ka)) > 0.03) return;
pa.push({ ax: h(Ja[0][0]), az: h(Ja[0][1]), bx: h(Ja[1][0]), bz: h(Ja[1][1]), y: g(Ga), fonte: "viga", id: String(za.id) });
});
var xa = {};
e(na.amostras).forEach(function (za) {
var Aa = e(za && za.hits)[0]; if (!Aa || !d(Number(Aa.y)) || Aa.uid == null || wa[String(Aa.uid)]) return;
var Ba = [Number(za.x), Number(za.z)]; if (!x(Ba, oa.P) || Math.abs(Number(Aa.y) - ta(Ba)) > 0.03) return;
(xa[Aa.uid] = xa[Aa.uid] || []).push(Ba);
});
Object.keys(xa).forEach(function (za) {
var Aa = xa[za]; if (Aa.length < 4) return;
var Ba = 0, Ca = 0; Aa.forEach(function (Oa) { Ba += Oa[0] / Aa.length; Ca += Oa[1] / Aa.length; });
var Da = 0, Ea = 0, Fa = 0; Aa.forEach(function (Oa) { Da += Math.pow(Oa[0] - Ba, 2); Ea += (Oa[0] - Ba) * (Oa[1] - Ca); Fa += Math.pow(Oa[1] - Ca, 2); });
var Ga = 0.5 * Math.atan2(2 * Ea, Da - Fa), Ha = Math.cos(Ga), Ia = Math.sin(Ga);
if (!va(Ha, Ia)) return;
var Ja = Infinity, Ka = -Infinity; Aa.forEach(function (Oa) { var Pa = (Oa[0] - Ba) * Ha + (Oa[1] - Ca) * Ia; if (Pa < Ja) Ja = Pa; if (Pa > Ka) Ka = Pa; });
if (Ka - Ja < 1) return;
var La = [Ba + Ha * Ja, Ca + Ia * Ja], Ma = [Ba + Ha * Ka, Ca + Ia * Ka], Na = [(La[0] + Ma[0]) / 2, (La[1] + Ma[1]) / 2];
pa.push({ ax: h(La[0]), az: h(La[1]), bx: h(Ma[0]), bz: h(Ma[1]), y: g(ta(Na)), fonte: "raio", id: String(za) });
});
var ya = [];
pa.sort(function (za, Aa) { return oa.tt([(za.ax + za.bx) / 2, (za.az + za.bz) / 2]) - oa.tt([(Aa.ax + Aa.bx) / 2, (Aa.az + Aa.bz) / 2]); });
pa.forEach(function (za) {
var Aa = oa.tt([(za.ax + za.bx) / 2, (za.az + za.bz) / 2]), Ba = ya.filter(function (Ca) { return Math.abs(oa.tt([(Ca.ax + Ca.bx) / 2, (Ca.az + Ca.bz) / 2]) - Aa) < 0.15; })[0];
if (!Ba) ya.push(za);
});
return ya.slice(0, 64);
}
function F(ma, na) {
var oa = b("AcoDimensionar", "./acodimensionar.js"), pa = b("AcoSecundarias", "./acosecundarias.js");
if (!oa || !oa.ventoDoPar || !pa) return { ok: false, motivo: "O motor de vento (js/acodimensionar.js, js/acovento.js) não carregou." };
var qa = { geometria: { aguas: 1, inclinacaoPct: ma.inclinacaoPct, vao: ma.b, comprimento: ma.a, peDireito: ma.h },
vento: { v0: na, categoria: "II", grupoS3: 20233 },
fechamentos: { frente: { tipo: "alvenaria" }, fundo: { tipo: "alvenaria" }, esquerda: { tipo: "alvenaria" }, direita: { tipo: "alvenaria" } } };
var ra; try { ra = oa.ventoDoPar(qa); } catch (wa) { return { ok: false, motivo: "O cálculo do vento falhou: " + wa.message }; }
if (!ra || !ra.ok) return { ok: false, motivo: ra && ra.motivo ? ra.motivo : "O cálculo do vento falhou." };
var sa = ra.adaptado, ta = 0, ua = 0;
e(sa.casos).forEach(function (wa) {
var xa = sa.qLocal > 0 && wa.q > 0 ? Math.max(1, sa.qLocal / wa.q) : 1;
for (var ya = 0; ya < 12; ya++) for (var za = 0; za < 12; za++) {
var Aa = c(sa.pressao(wa.id, "cobertura", (ya + 0.5) / 12 * ma.b, (za + 0.5) / 12 * ma.a), 0) * xa;
if (Aa > ta) ta = Aa; if (Aa < ua) ua = Aa;
}
});
var va = pa.localFaixa ? pa.localFaixa(sa, "cobertura", 0, ma.b, 0, ma.a, ua) : null;
if (va && va.w < ua) ua = va.w;
return { ok: true, wPre: g(ta), wSuc: g(ua), v0: na, avisos: e(ra.avisos), qLocal: sa.qLocal };
}
function G(ma) {
ma = ma || {};
var na = b("AcoSecundarias", "./acosecundarias.js"), oa = b("AcoMateriais", "./acomateriais.js"), pa = k();
if (!na || !oa) return { ok: false, motivo: "O motor das terças (js/acosecundarias.js) não carregou.", avisos: [] };
var qa = pa ? pa.telha(ma.tipoId) : null, ra = [], sa = [];
var ta = oa.aco(oa.PADRAO.frio) || { id: "NBR 6650 CF-26", fy: 260, fu: 410 };
var ua = qa && d(qa.pesoKgM2) ? qa.pesoKgM2 * 9.80665 / 1000 : 0;
if (!ua) ra.push("Peso da telha sem fonte no catálogo: a carga permanente da telha NÃO entrou na verificação.");
var va = s.sanduiche.mm, wa = c(ma.rampa, 0), xa = qa && d(qa.comprimentoMaxM) ? qa.comprimentoMaxM : 12;
var ya = wa > xa + 1e-9;
if (ya) va = s.sanduiche.comTranspasseMm;
var za = 0, Aa = 0, Ba = null, Ca = null, Da = c(ma.v0, NaN);
if (d(Da) && Da > 0 && ma.geometria) {
Ba = F({ a: ma.geometria.a, b: ma.geometria.b, h: ma.geometria.h, inclinacaoPct: ma.inclinacaoPct }, Da);
if (Ba.ok) { za = Ba.wPre; Aa = Ba.wSuc; } else { ra.push(Ba.motivo); Ca = f(Ba.motivo); Ba = null; }
}
var Ea = { tipo: "terca", L: ma.vao, s: ma.espacamento, gSup: ua, gPlano: 0.10, q: 0.25, P: 1.0, wPre: za, wSuc: Aa, th: Math.atan(c(ma.inclinacaoPct, 0) / 100), nLinhaTirante: Math.max(1, Math.round(c(ma.nTercas, 1))), abaMin: va };
var Fa; try { Fa = na.dimensionarBarra(Ea, ta); } catch (Ga) { return { ok: false, motivo: "A verificação da terça falhou: " + Ga.message, avisos: ra }; }
if (!Fa || !Fa.ok) return { ok: false, motivo: Fa && Fa.motivo ? Fa.motivo : "Nenhum Ue do catálogo passa.", sugestao: Fa && Fa.sugestao, avisos: ra, entrada: Ea, vento: Ba, ventoMotivo: Ca, abaMinMm: va, transpasse: ya };
return { ok: true, perfil: Fa.perfil, correntes: Fa.linhas, entreCorrentes: Fa.entreLinhas, razao: Fa.razao, governante: Fa.governante, combinacao: Fa.combinacaoGovernante, massa: Fa.massa, linhaTirante: Fa.linhaTirante || null,
vento: Ba, ventoMotivo: Ca, comVento: !!Ba, entrada: Ea, abaMinMm: va, transpasse: ya, aco: Fa.aco, avisos: ra.concat(e(Fa.avisos)), alternativas: e(Fa.alternativas) };
}
function H(ma) {
var na = JSON.stringify(ma, function (qa, ra) { return typeof ra === "number" ? Math.round(ra * 10000) / 10000 : ra; }), oa = 2166136261;
for (var pa = 0; pa < na.length; pa++) { oa ^= na.charCodeAt(pa); oa = (oa * 16777619) >>> 0; }
return ("00000000" + oa.toString(16)).slice(-8);
}
function I(ma) {
var na = ma && ma.conjunto || {};
return { contorno: e(ma && ma.contorno).map(function (oa) { return [g(oa.x), g(oa.z), oa.d === false ? 0 : 1]; }), incl: c(ma && ma.inclinacao, 0), beiral: c(ma && ma.beiral, 0), tipoId: ma && ma.tipoId, perfil: na.perfilTerca, apoios: e(ma && ma.pacote && ma.pacote.conjunto && ma.pacote.conjunto.apoiosVivos ? ma.pacote.conjunto.apoiosVivos : na.apoios).map(function (oa) { return [g(oa.ax), g(oa.az), g(oa.bx), g(oa.bz)]; }), cota: g(c(ma && ma.cotaApoio, 0)) };
}
function J(ma) {
var na = ma && ma.conjunto; if (!na || !na.calc) return { vale: false, motivo: "O telhado não tem a verificação das terças." };
if (na.calc.hash && na.calc.hash !== H(I(ma))) return { vale: false, motivo: "A geometria mudou depois da verificação das terças: refazer a verificação." };
return { vale: true, motivo: null };
}
function K(ma, na, oa, pa, qa, ra) { var sa = { tipo: ma, gravidade: na, titulo: oa, texto: pa, solucoes: qa || [] }; if (ra) Object.keys(ra).forEach(function (ta) { sa[ta] = ra[ta]; }); return sa; }
function L(ma, na, oa) {
var pa = z(ma, na), qa = []; if (!pa) return qa;
[pa.tmin, pa.tmax].forEach(function (ra) { var sa = [pa.A[0] + pa.t[0] * ra, pa.A[1] + pa.t[1] * ra], ta = [sa[0] + pa.n[0] * pa.umax, sa[1] + pa.n[1] * pa.umax]; qa.push({ ax: h(sa[0]), az: h(sa[1]), bx: h(ta[0]), bz: h(ta[1]), y: g(oa), fonte: "borda" }); });
return qa;
}
function M(ma) {
var na = c(ma && ma.tercasSemApoio, 0); if (!(na > 0)) return null;
return { n: na, balancoM: g(c(ma.balancoPiorM, 0)), limiteM: g(c(ma.balancoLimiteM, 0)) };
}
function N(ma) { return ma.n + " terça(s) com menos de 2 apoios ou com ponta em balanço (pior " + j(ma.balancoM) + " m, o beiral é " + j(Math.max(0, ma.limiteM - 0.10)) + " m): o motor NBR 14762 só verifica terça entre dois apoios e este modelo não é assim"; }
function O(ma, na, oa, pa) {
var qa = !!(ma && ma.ok) && !pa;
if (pa) return { ok: false, correntes: 0, razao: null, vaoM: g(na), espacamentoM: g(oa), comVento: false, wPre: null, wSuc: null, abaMinMm: null, governante: null, motivo: N(pa), sugestao: "Lance a parede ou a viga sob a ponta da terça (ou confira as terças à mão).", ventoMotivo: null, semApoio: pa };
return { ok: qa, correntes: qa ? c(ma.correntes, 0) : 0, razao: qa ? g(ma.razao) : null, vaoM: g(na), espacamentoM: g(oa), comVento: !!(qa && ma.comVento), wPre: ma && ma.vento ? ma.vento.wPre : null, wSuc: ma && ma.vento ? ma.vento.wSuc : null,
abaMinMm: ma && ma.abaMinMm || null, governante: qa ? f(ma.governante) : null, motivo: qa ? null : f(ma && ma.motivo), sugestao: qa ? null : f(ma && ma.sugestao), ventoMotivo: ma && ma.ventoMotivo ? f(ma.ventoMotivo) : null };
}
function P(ma, na) {
var oa = ma && ma.calc, pa = [], qa = ma && d(c(ma.v0, NaN)) && c(ma.v0, 0) > 0 ? c(ma.v0, 0) : null;
var ra = { id: "refazer-verificacao", texto: "Refazer a verificação das terças", muda: "o motor NBR 14762 refaz o perfil com o vão e o espaçamento reais de agora" };
na = na || {};
if (!oa) { pa.push(K("telhado-param-sem-verificacao", "alta", "Terças sem verificação", "O conjunto não tem a verificação das terças (motor NBR 14762): o perfil está NÃO verificado.", [ra])); return pa; }
if (!oa.ok && oa.semApoio) { }
else if (!oa.ok) pa.push(K("telhado-param-terca-nenhuma", "alta", "Nenhum Ue do catálogo passa para a terça",
f(oa.motivo || "Nenhum Ue do catálogo passa.") + (oa.sugestao ? " " + oa.sugestao : "") + " Mantive o perfil de partida " + f(ma.perfilTerca) + ", NÃO verificado.",
[{ id: "lancar-apoio", texto: "Lançar uma peça de apoio no meio do vão e refazer", muda: "o vão da terça cai" }, { id: "outro-perfil", texto: "Escolher outro perfil nas Propriedades", muda: "o perfil é seu e fica a conferir" }, ra]));
else if (!qa) pa.push(K("telhado-param-sem-v0", "alta", "Vento NÃO verificado", "Só gravidade, vento NÃO verificado: a conferir pelo cálculo. Informe a velocidade básica V0 (NBR 6123) do local para verificar a sucção nas terças.",
[{ id: "informar-v0", texto: "Informar V0", muda: "as terças são verificadas também com o vento (pressão e sucção)" }], { campo: "v0" }));
else if (!oa.comVento) pa.push(K("telhado-param-vento-nao-verificado", "alta", "Vento NÃO verificado (V0 informado)", "V0 = " + j(qa, 0) + " m/s informado, mas o vento NÃO foi verificado (o motor de vento recusou esta geometria): " + f(oa.ventoMotivo || "motivo não informado") + ". As terças foram verificadas só para gravidade: a conferir pelo cálculo.",
[{ id: "informar-v0", texto: "Informar outro V0 ou ajustar a geometria", muda: "o motor tenta de novo" }], { campo: "v0" }));
if (c(na.tercasSemApoio, 0) > 0) { var sa = M(na); pa.push(K("telhado-param-terca-sem-apoio", "alta", "Terça sem apoio: NÃO verificada", N(sa) + ". Mantive o perfil " + f(ma.perfilTerca) + ", NÃO verificado.", [{ id: "lancar-apoio", texto: "Lançar a parede ou a viga sob a ponta e refazer", muda: "a terça passa a ter 2 apoios" }, ra])); }
if (oa.ok && d(c(na.piorVaoTerca, NaN)) && c(na.piorVaoTerca, 0) > c(oa.vaoM, 0) + 0.02) pa.push(K("telhado-param-vao-real", "alta", "Vão real da terça maior que o verificado",
"O modelo tem terça com " + j(na.piorVaoTerca) + " m entre apoios e a verificação usou " + j(oa.vaoM) + " m. O perfil NÃO vale para esse vão.", [ra]));
if (oa.ok && d(c(na.espacamentoMaxM, NaN)) && c(na.espacamentoMaxM, 0) > c(oa.espacamentoM, 0) + 0.005) pa.push(K("telhado-param-espacamento-real", "alta", "Espaçamento real das terças maior que o verificado",
"O modelo tem terças a " + j(na.espacamentoMaxM) + " m uma da outra e a verificação usou " + j(oa.espacamentoM) + " m. O perfil NÃO vale para essa faixa de telha.", [ra]));
return pa;
}
function Q(ma) {
return K("telhado-param-forro-estrutura", "aviso", "Estrutura do forro a definir", "O forro está hospedado no plano e as terças estão a " + j(c(ma, 0)) + " m uma da outra; o sistema NÃO tem vão máximo da chapa de forro com fonte, então não decidi se as terças servem de apoio. A composição 96110 inclui a estrutura de fixação, mas a pilha não reserva altura para ela. Defina a estrutura do forro (vão da chapa do fabricante) e a altura dela na pilha.", []);
}
function R(ma, na) {
var oa = b("BimForro", "./bimforro.js"), pa = e(ma && ma.forros).filter(function (ta) { return ta && String(ta.telhado) === String(na.id); })[0];
if (!oa || !pa || !na.conjunto) return null;
var qa = oa.tipo(pa.tipoId), ra = i(na.conjunto); ra.eForro = h(c(qa && qa.espessura, ra.eForro));
var sa = [{ op: "telhado", id: String(na.id), conjunto: ra }, { op: "orcar", id: String(pa.id), servicos: ba({ tipoForro: pa.tipoId }).forro }];
return sa;
}
function S(ma, na) {
var oa = [], pa = String(na && na.id);
var qa = e(ma && ma.forros).filter(function (ua) { return ua && ua.ok !== false && String(ua.telhado) === pa; })[0]; if (!qa || !e(qa.contorno).length) return oa;
var ra = e(qa.contorno).map(function (ua) { return [ua.x, ua.z]; }), sa = c(qa.dirInclinacao, 0) * Math.PI / 180, ta = Math.tan(c(qa.inclinacao, 0) * Math.PI / 180);
e(ma && ma.bordas).forEach(function (ua) {
if (!ua || String(ua.telhado) !== pa || ua.tipoBorda !== "calha" || !ua.ok || !ua.perfil) return;
e(ua.perfil.subs).forEach(function (va) {
if (!va || !va.ia || !va.oa) return;
var wa = va.oa.x - va.ia.x, xa = va.oa.z - va.ia.z, ya = Math.sqrt(wa * wa + xa * xa) || 1, za = [(va.ia.x + va.ib.x) / 2 + wa / ya * 0.02, (va.ia.z + va.ib.z) / 2 + xa / ya * 0.02];
if (!x(za, ra)) return;
var Aa = c(qa.cota, 0) + ((za[0] * Math.cos(sa) + za[1] * Math.sin(sa)) - c(qa.projMin, 0)) * ta + c(qa.espessura, 0) * Math.sqrt(1 + ta * ta), Ba = Math.min(c(va.ya, Infinity), c(va.yb, Infinity));
if (Ba < Aa - 0.001) oa.push({ calha: ua.id, entraM: t.avancoTelha, fundo: g(Ba), topoForro: g(Aa) });
});
});
return oa;
}
function T(ma, na) {
var oa = [], pa = String(na && na.id);
var qa = {}; e(ma && ma.bordas).forEach(function (Da) { if (Da && String(Da.telhado) === pa && Da.tipoBorda === "testeira" && Da.ok !== false) e(Da.arestas).forEach(function (Ea) { qa[Number(Ea)] = 1; }); });
var ra = []; for (var sa = 0; sa < e(na && na.contorno).length; sa++) if (!qa[sa]) ra.push(sa + 1);
var ta = S(ma, na);
if (ta.length) oa.push(K("telhado-param-forro-na-calha", "alta", "O forro entra no canal da calha", "O forro vai até a linha do beiral e a face interna da calha fica " + j(ta[0].entraM * 100, 0) + " cm para dentro dela: com a calha funda (fundo em " + j(ta[0].fundo, 3) + " m, abaixo do topo do forro em " + j(ta[0].topoForro, 3) + " m) o forro avança ~" + j(ta[0].entraM * 100, 0) + " cm dentro do canal. O recuo do forro nessa aresta ainda é manual: use uma calha mais rasa ou corte o forro à mão.", []));
var ua = function (Da, Ea) { return e(ma && ma[Da]).some(function (Fa) { return Fa && String(Fa.telhado) === pa && (!Ea || Fa.tipoBorda === Ea); }); };
[["forro", ua("forros"), "O forro do conjunto foi apagado: as terças e o X ficam aparentes por baixo. Lance o forro de novo ou apague o conjunto inteiro."],
["calha", ua("bordas", "calha"), "A calha do conjunto foi apagada: a água do beiral cai sem calha."],
["rufo", ua("bordas", "rufo") || e(na && na.contorno).length < 2, "O rufo do conjunto foi apagado: a borda da telha nas arestas livres ficou sem capa."],
["testeira", ra.length === 0, ra.length === e(na && na.contorno).length ? "A testeira do conjunto foi apagada: o pacote (forro, terça, telha) fica aberto na borda." : "A testeira da(s) aresta(s) " + ra.join(", ") + " foi apagada: o pacote (forro, terça, telha) fica aberto nela."]].forEach(function (Da) {
if (!Da[1]) oa.push(K("telhado-param-membro-apagado-" + Da[0], "alta", "Peça do conjunto apagada: " + Da[0], Da[2], []));
});
var va = b("BimForro", "./bimforro.js"), wa = e(ma && ma.forros).filter(function (Da) { return Da && String(Da.telhado) === pa; })[0];
if (wa && va && na.conjunto) {
var xa = va.tipo(wa.tipoId), ya = c(xa && xa.espessura, 0) - c(na.conjunto.eForro, 0);
var za = (r[wa.tipoId] || []).join(","), Aa = e(wa.servicos).map(function (Da) { return Da.codigo; }).join(",");
if (Math.abs(ya) > 0.0005 || (za && Aa && za !== Aa)) oa.push(K("telhado-param-forro-trocado", "alta", "Forro trocado depois do conjunto", "O forro agora é " + f(xa && xa.rotulo) + " (" + j(c(xa && xa.espessura, 0) * 1000, 1) + " mm) e o conjunto foi montado com " + j(c(na.conjunto.eForro, 0) * 1000, 1) + " mm: a folga forro × terça abre " + j(ya * 1000, 1) + " mm e o orçamento do forro segue com os serviços do tipo antigo.", [{ id: "ajustar-forro", texto: "Ajustar o conjunto ao forro atual", muda: "a espessura do forro e os serviços do orçamento passam a ser os do tipo atual" }]));
}
var Ba = k(), Ca = Ba && na.tipoId ? Ba.telha(na.tipoId) : null;
if (!Ca || Ca.familia !== "sanduiche" || !d(Ca.vaoMaxEntreApoios) || !d(Ca.pesoKgM2)) oa.push(K("telhado-param-telha-trocada", "alta", "Telha trocada: o conjunto não a verifica", "A telha " + f(Ca && Ca.produto ? Ca.produto : na.tipoId) + " não é sanduíche do catálogo com vão máximo e peso com fonte: o serviço 94216 (telha termoacústica), a verificação das terças e o espaçamento NÃO valem para ela. Volte a uma telha sanduíche com dados ou monte o telhado sem o conjunto.", []));
e(na.avisos).filter(function (Da) { return !/refazer a verificação/.test(Da); }).forEach(function (Da) { oa.push(K("telhado-param-aviso-telhado", "aviso", "Aviso do telhado", f(Da), [])); });
if (wa) oa.push(Q(c(na.conjunto && na.conjunto.calc && na.conjunto.calc.espacamentoM, 0)));
return oa;
}
function U(ma, na) {
if (!na) return false;
try { if (ma && typeof ma.obter === "function") return !!ma.obter(String(na)); } catch (pa) { return false; }
if (/^PROP-MET-/i.test(String(na))) { var oa = a.MetalOrc; return !!(oa && oa.Propria && oa.Propria.obter && oa.Propria.obter(String(na))); }
return null;
}
function V(ma, na) { return e(ma && ma.servicos).filter(function (oa) { return oa && oa.medida === na; })[0] || null; }
function W(ma, na, oa, pa) {
if (!(pa.qtd > 0)) return;
var qa = V(na, pa.medida);
if (!qa) { ma.push({ tipo: pa.tipo, peca: pa.peca, qtd: g(pa.qtd), un: pa.un, motivo: pa.semServico }); return; }
var ra = U(oa, qa.codigo);
if (ra === false) ma.push({ tipo: pa.tipo, peca: pa.peca, qtd: g(pa.qtd), un: pa.un, motivo: "a base do orçamento não tem a composição " + qa.codigo + " (o serviço está lançado e fica pendente até ela existir)" });
}
function X() { try { var ma = a.OrcModeloUI; return ma && typeof ma.base === "function" ? ma.base() : null; } catch (na) { return null; } }
function Y(ma, na, oa) {
if (oa === undefined) oa = X();
var pa = [], qa = ma && ma.pacote && ma.pacote.ok ? ma.pacote : null; if (!qa) return pa;
var ra = qa.medidas || {};
W(pa, ma, oa, { tipo: "telhado-param-contravento-sem-composicao", peca: "X e correntes (barra)", qtd: c(ra.contraventoKg, 0), un: "kg", medida: "contraventoKg", semServico: "não há serviço lançado: o 104314 é a trama de TERÇAS e não cobre barra de travamento" });
W(pa, ma, oa, { tipo: "telhado-param-calco-sem-composicao", peca: "Calços (chapa)", qtd: c(ra.calcoKg, 0), un: "kg", medida: "calcoKg", semServico: "não há serviço lançado: o 104314 é a trama de TERÇAS e não cobre chapa de calço" });
var sa = ma && ma.rufoEnc;
if (sa) {
W(pa, ma, oa, { tipo: "telhado-param-contrarrufo-sem-composicao", peca: "Contrarrufo de encontro", qtd: c(sa.contraM, 0), un: "m", medida: "contrarrufoM", semServico: sa.codigoContra ? "não há serviço lançado para o contrarrufo" : "o quantitativo da cobertura não tem composição para o corte do contrarrufo" });
if (c(sa.rufoM, 0) > 0) pa.push({ tipo: "telhado-param-rufo-encontro-sem-composicao", peca: "Rufo de encontro", qtd: g(c(sa.rufoM, 0)), un: "m", motivo: "o orçamento do conjunto não lança o rufo de encontro (cada corte tem a sua composição no quantitativo da cobertura, que não vai para este orçamento); a chapa e a fixação dele também ficam de fora" });
}
var ta = 0, ua = 0;
e(na && na.bordas).forEach(function (va) { if (va && String(va.telhado) === String(ma.id) && va.tipoBorda === "testeira" && va.ok) { ta += c(va.comprimento, 0); ua = Math.max(ua, c(va.alturaEf, 0)); } });
e(na && na.bordas).forEach(function (va) {
if (!va || String(va.telhado) !== String(ma.id) || va.tipoBorda !== "calha" || !va.ok) return;
var wa = _(0, c(va.larguraEf, 0.2), c(va.alturaEf, 0.1) + c(va.perfil && va.perfil.desnivel, 0));
if (wa > 1.0 + 1e-9) pa.push({ tipo: "telhado-param-calha-sem-composicao", peca: "Calha", qtd: g(c(va.comprimento, 0)), un: "m", motivo: "desenvolvimento de " + Math.round(wa * 100) + " cm: a composição 94229 vai só até 100 cm e não há outra na base" });
});
if (ta > 0) pa.push({ tipo: "telhado-param-testeira-sem-composicao", peca: "Testeira", qtd: g(ta), un: "m", motivo: "sem composição na base: o 100327 é rufo de corte de 33 cm e a testeira tem " + j(ua * 100, 1) + " cm de altura mais as dobras, desenvolvimento não conferido" });
return pa;
}
function Z(ma) {
var na = {}; e(ma && ma.telhados).forEach(function (pa) { na[String(pa.id)] = 1; });
for (var oa = 1; oa < 500; oa++) if (!na["tp" + oa]) return "tp" + oa;
return "tp" + new Date().getTime();
}
function _(ma, na, oa) { var pa = m(); return pa && pa.desenvolvimentoCalha ? pa.desenvolvimentoCalha(na, oa) : na + 2 * oa; }
function $(ma) { return ma <= 0.33 + 1e-9 ? "94227" : (ma <= 0.50 + 1e-9 ? "94228" : (ma <= 1.0 + 1e-9 ? "94229" : null)); }
function aa(ma, na) {
na = na || {};
var oa = k(), pa = l(), qa = m(), ra = n(), sa = b("BimForro", "./bimforro.js");
if (!oa || !pa || !qa || !ra || !sa) return { ok: false, motivo: "Os motores do telhado não carregaram.", corrigir: "Recarregue a página." };
var ta = na.tipoId || p, ua = oa.telha(ta);
if (!ua || ua.familia !== "sanduiche") return { ok: false, motivo: "O Telhado paramétrico usa telha sanduíche do catálogo (a lista traz só essas).", corrigir: "Escolha uma telha sanduíche na lista." };
if (!d(ua.vaoMaxEntreApoios) || !d(ua.pesoKgM2)) return { ok: false, motivo: "A telha " + f(ua.produto) + " não tem vão máximo e peso com fonte no catálogo: o conjunto não pode verificar a terça.", corrigir: "Escolha a telha " + p + " (vão, peso e balanço com fonte)." };
var va = c(na.arestaQueda, NaN), wa = z(na.contorno, va);
if (!wa) return { ok: false, motivo: "Falta o contorno fechado e a aresta onde cai a água (a da calha).", corrigir: "Desenhe o contorno e clique na aresta da queda." };
var xa = wa.P; if (Math.abs(w(xa)) < 1) return { ok: false, motivo: "O contorno tem menos de 1 m².", corrigir: "Desenhe um contorno maior." };
var ya = r[na.forroTipoId] ? na.forroTipoId : q, za = sa.tipo(ya), Aa = c(za && za.espessura, 0.0125);
var Ba = na.nivel || {}, Ca = c(Ba.elevacao, 0), Da = [];
var Ea = d(ua.inclinacaoMinPct) ? ua.inclinacaoMinPct : null;
var Fa = ha(ma, na.amostras);
var Ga = d(c(na.beiral, NaN)) ? c(na.beiral, 0) : 0.30;
var Ha = ja(ma, na.contorno, Ga), Ia = e(na.substituir).map(String), Ja = Ha.filter(function (jc) { return Ia.indexOf(jc) < 0; });
if (Ja.length) return { ok: false, substituir: Ja, motivo: "O tracejado cai sobre o conjunto " + Ja.join(", ") + " que já existe.", corrigir: "Aceite substituir o conjunto existente, ou desenhe em outro lugar." };
var Ka = C({ contorno: xa, arestaQueda: va, amostras: Fa, nivel: Ba, inclinacaoMinPct: Ea, inclinacaoPeca: na.inclinacaoPeca, inclinacaoDigitada: na.inclinacao, medianaTelhados: na.medianaTelhados,
paredesTopo: e(ma && ma.caixas).filter(function (jc) { return jc && jc.tipo === "parede"; }).map(function (jc) { return c(jc.base, 0) + c(jc.altura, 0); }) });
if (!Ka.ok) return { ok: false, motivo: Ka.motivo || "Não consegui ler a obra.", corrigir: "Informe a inclinação nas Propriedades." };
var La = Ka.inclinacao.pct, Ma = La / 100, Na = Math.sqrt(1 + Ma * Ma);
var Oa = oa.LIM && oa.LIM.inclinacao ? oa.LIM.inclinacao : [1, 300];
if (La < Oa[0] - 1e-9 || La > Oa[1] + 1e-9) return { ok: false, motivo: "A inclinação de " + j(La, 1) + " % está fora do que o telhado aceita (" + j(Oa[0], 0) + " a " + j(Oa[1], 0) + " %).", corrigir: "Informe uma inclinação dentro desse limite." };
if (La > t.inclinacaoForroMax) return { ok: false, motivo: "A inclinação de " + j(La, 1) + " % passa do que o forro do conjunto acompanha (60°, " + j(t.inclinacaoForroMax, 0) + " %): a folga forro × terça ficaria aberta.", corrigir: "Use até " + j(t.inclinacaoForroMax, 0) + " %." };
if (Ka.abaixoDaMinima && !(d(c(na.inclinacao, NaN)) && c(na.inclinacao, 0) > 0)) {
Da.push(K("telhado-param-abaixo-da-minima", "aviso", "Inclinação da obra abaixo da mínima da telha",
"A obra pede " + j(Ka.abaixoDaMinima.lida, 1) + " %, e a telha " + f(ua.produto) + " exige no mínimo " + j(Ea, 1) + " % (" + f(ua.inclinacaoFonte) + "). Usei a mínima do fabricante.",
[{ id: "usar-minima", texto: "Manter a mínima do fabricante (" + j(Ea, 1) + " %)", muda: "o telhado sobe mais que a obra: a altura necessária no alto aumenta" }, { id: "outra-telha", texto: "Trocar de telha", muda: "outra telha com mínima menor, se o catálogo tiver" }]));
} else if (Ka.abaixoDaMinima) {
Da.push(K("telhado-param-abaixo-da-minima", "alta", "Inclinação informada abaixo da mínima da telha", "Você informou " + j(c(na.inclinacao, 0), 1) + " %, e a telha exige no mínimo " + j(Ea, 1) + " % (" + f(ua.inclinacaoFonte) + ").",
[{ id: "usar-minima", texto: "Usar " + j(Ea, 1) + " %", muda: "inclinação sobe para a mínima do fabricante" }, { id: "outra-telha", texto: "Trocar de telha", muda: "outra telha com mínima menor, se o catálogo tiver" }]));
}
if (Ka.seguirIgnorado) Da.push(K("telhado-param-seguir-ignorado", "aviso", "\"Seguir\" não foi aplicado", "Você escolheu seguir " + j(Ka.seguirIgnorado.pedida, 1) + " %, mas as peças da obra sob o tracejado dão " + j(Ka.seguirIgnorado.obra, 1) + " % e a leitura da obra vem primeiro (ordem: ajuste das peças, \"Seguir\", mediana, mínima). Digite a inclinação nas Propriedades para valer a sua.", []));
if (Ka.alturaDiverge) Da.push(K("telhado-param-altura-diverge", "alta", "Altura lida da obra longe do pé-direito", "A altura lida (" + j(Ka.alturaDiverge.lida, 2) + " m acima do nível) difere do pé-direito " + (Ka.alturaDiverge.adotado ? "ADOTADO" : "do nível") + " de " + j(Ka.alturaDiverge.peDireito, 2) + " m em mais de 0,50 m: varanda, platibanda nas 4 faces, peça isolada muito alta ou parede alta em trechos podem ter enganado a leitura. Confira a altura do plano antes de seguir.", []));
if (Ka.pisoUnico) Da.push(K("telhado-param-piso-unico", "alta", "Só uma peça sob o tracejado: piso ou laje de cobertura?", "A única peça sob o tracejado é " + Ka.pisoUnico.pecas.join(", ") + ", com o topo em " + j(Ka.pisoUnico.topo, 2) + " m. Tratei como piso do nível e usei o pé-direito (plano em " + j(Ka.y0, 2) + " m). Se ela for a laje de cobertura, o plano deve ficar em " + j(Ka.pisoUnico.topo, 2) + " m: lance as paredes até ela ou ajuste o nível.", []));
if (Ka.contrario) Da.push(K("telhado-param-queda-contraria", "alta", "A obra cai ao contrário do telhado", f(Ka.contrario.texto) + ".",
[{ id: "inverter-queda", texto: "Inverter queda", muda: "a aresta da queda (calha) passa para o lado oposto" }]));
var Pa = Ka.y0, Qa = h(Pa - Ca);
var Ra = d(c(na.beiral, NaN)) ? c(na.beiral, 0) : 0.30, Sa = ua.balanco && ua.balanco.comCalha ? ua.balanco.comCalha.max : null;
if (Sa != null && Ra > Sa + 1e-6) Da.push(K("telhado-param-balanco", "aviso", "Beiral maior que o balanço da telha", "O beiral de " + j(Ra) + " m passa do balanço máximo com calha (" + j(Sa) + " m, " + f(ua.balancoFonte) + ").",
[{ id: "beiral-max", texto: "Beiral de " + j(Sa) + " m", muda: "o beiral cai para o balanço do fabricante" }]));
var Ta = E(ma, { contorno: xa, arestaQueda: va, inclinacaoPct: La, y0: Pa, amostras: Fa, altas: Ka.altas });
var Ua = "peças da obra sob o tracejado";
if (!Ta.length) {
L(xa, va, Pa).forEach(function (jc) { Ta.push(jc); });
Ua = "borda a borda (nenhuma peça da obra sob o tracejado)";
Da.push(K("telhado-param-sem-apoio", "aviso", "Sem peça da obra embaixo: a terça vai de borda a borda",
"Não achei parede, viga nem peça sob o tracejado. A terça foi tratada como apoiada nas duas pontas do contorno (vão de " + j(wa.tmax - wa.tmin) + " m). A ferramenta não cria viga: confirme o apoio nas pontas ou lance uma peça (a linha de apoio entra pela leitura da obra).",
[{ id: "confirmar-bordas", texto: "Confirmar o apoio nas pontas", muda: "nada: a verificação já considera as pontas" }, { id: "lancar-peca", texto: "Lançar uma peça da obra embaixo e refazer", muda: "a terça ganha uma linha de apoio" }]));
}
var Va = Ta.map(function (jc) { return wa.tt([(jc.ax + jc.bx) / 2, (jc.az + jc.bz) / 2]); }).sort(function (jc, kc) { return jc - kc; });
var Wa = 0;
var Xa = [wa.tmin].concat(Va.filter(function (jc) { return jc > wa.tmin + 0.35 && jc < wa.tmax - 0.35; })).concat([wa.tmax]);
for (var Ya = 1; Ya < Xa.length; Ya++) Wa = Math.max(Wa, Xa[Ya] - Xa[Ya - 1]);
var Za = wa.umax * Na, _a = ua.vaoMaxEntreApoios, $a = Math.max(1, Math.ceil(Za / _a - 1e-9)), ab = Za / $a;
var bb = d(c(na.cotaBase, NaN)) ? c(na.cotaBase, 0) : Ca, cb = Math.max(0.5, Pa - bb);
var db = d(c(na.v0, NaN)) && c(na.v0, 0) > 0 ? c(na.v0, 0) : null;
var eb = G({ vao: Wa, espacamento: ab, inclinacaoPct: La, tipoId: ta, v0: db, rampa: Za, nTercas: $a + 1, geometria: { a: wa.L, b: wa.umax, h: cb } });
var fb = ra.PERFIS_TEL.terca, gb = !!eb.ok;
if (gb) fb = eb.perfil;
if (gb && eb.abaMinMm) Da.push(K("telhado-param-aba", "info", "Aba mínima da terça", s.sanduiche.fonte + (eb.transpasse ? ". A água passa de " + j(ua.comprimentoMaxM, 0) + " m: há transpasse e a aba mínima é de " + s.sanduiche.comTranspasseMm + " mm." : "."), []));
if (gb && eb.linhaTirante && eb.linhaTirante.d > 12.7 + 1e-9) Da.push(K("telhado-param-corrente", "aviso", "Corrente pede barra maior que a de partida", "O motor pede corrente de Ø " + j(eb.linhaTirante.d, 1) + " mm; o conjunto usa BR 1/2\" (Ø 12,70 mm) de partida. Conferir pelo cálculo.", []));
if (Ka.semTopo) Da.push(K("telhado-param-sem-leitura", "aviso", "Altura sem peça da obra para ler", f(Ka.fontes.altura) + ". Conferir a altura do apoio.", []));
var hb = Ka.altas.map(function (jc) { return "aresta " + (jc.aresta + 1) + " (" + j(jc.acimaM * 100, 0) + " cm acima do plano)"; }).join(", ");
var ib = na.id || Z(ma), jb = ib + "-forro", kb = ib + "-calha", lb = ib + "-rufo", mb = ib + "-testeira";
var nb = { eForro: h(Aa), perfilTerca: fb, apoios: Ta.map(function (jc) { var kc = { ax: jc.ax, az: jc.az, bx: jc.bx, bz: jc.bz, y: jc.y }; if (jc.fonte) kc.fonte = jc.fonte; if (jc.id != null) kc.id = String(jc.id); return kc; }), arestaQueda: va, forroId: jb, cotaBase: g(bb), y0Lido: h(Pa),
fontes: { altura: Ka.fontes.altura, inclinacao: Ka.fontes.inclinacao, apoios: Ua, barra: u.barra, cargas: u.carga },
calc: O(eb, Wa, ab) };
if (db) nb.v0 = db;
var ob = { contorno: xa.map(function (jc, kc) { var lc = { x: jc[0], z: jc[1] }, mc = na.contorno[kc] || {}; if (mc.pr != null && mc.pr !== "") { lc.pr = mc.pr; if (mc.pf) lc.pf = mc.pf; if (d(Number(mc.po))) lc.po = Number(mc.po); } if (kc !== va) lc.d = false; return lc; }), inclinacao: La, beiral: Ra, nivelId: Ba.id, base: Ba.id == null ? Ca : undefined, deslocBase: Qa, tipoId: ta, modelo: o };
if (Ba.id == null) delete ob.nivelId;
var pb = oa.op(ib, ob);
if (!pb) return { ok: false, motivo: "O telhado não passou na validação (contorno com cruzamento ou valores fora do limite).", corrigir: "Refaça o contorno sem cruzar linhas." };
pb.conjunto = i(nb);
pb.anexarParedes = true;
nb.calc.hash = "";
var qb = [], rb = [];
Ha.forEach(function (jc) { var kc = da(ma, jc); if (kc) kc.ops.forEach(function (lc) { qb.push(lc); }); rb.push(jc); });
qb.push(pb);
var sb = { op: "forro", id: jb, telhado: ib, tipoId: ya, contorno: xa.map(function (jc) { return { x: h(jc[0]), z: h(jc[1]) }; }) };
if (Ba.id != null) sb.nivelId = String(Ba.id); else sb.base = Ca;
sb.deslocNivel = h(Pa - Ca);
if (!pa.opForroValida(sb)) return { ok: false, motivo: "O forro do conjunto não passou na validação.", corrigir: "Refaça o contorno." };
qb.push(sb);
var tb = false, ub = t.secaoAdotada[0] / 1000, vb = t.secaoAdotada[1] / 1000, wb = "200 × 100 mm ADOTADO", xb = true, yb = qa.cidadeDaObra ? qa.cidadeDaObra(na.obra, na.cliente) : { cidade: null };
var zb = oa.opBorda(kb, { telhado: ib, tipoBorda: "calha", arestas: [va], largura: ub, altura: vb, cotaAuto: true });
zb.saidas = [0.5]; zb.semDescida = true;
var Ab = null, Bb = [];
for (var Cb = 0; Cb < xa.length; Cb++) if (Cb !== va) Bb.push(Cb);
if (Bb.length) { Ab = oa.opBorda(lb, { telhado: ib, tipoBorda: "rufo", arestas: Bb }); if (Ab) Ab.alturaAuto = true; }
var Db = null;
var Eb = Ka.altas.length ? { op: "rufo", id: ib + "-rufoenc", telhado: ib } : null;
var Fb = e(na.ops).length ? i(na.ops) : e(ma && ma.caixas).filter(function (jc) { return jc && jc.tipo === "parede"; }).map(function (jc) { return { op: "criar", id: jc.id, caixa: i(jc) }; });
var Gb = qa.opCondutor("trial-cd", { calha: kb, pos: 0.5 });
function Hb(jc) { try { return pa.aplicar(pa.sanear(Fb.concat(qb, jc || []))); } catch (kc) { return null; } }
var Ib = Hb(Gb ? [zb, Gb].concat(Ab ? [Ab] : []) : [zb]);
var Jb = Ib && e(Ib.telhados).filter(function (jc) { return String(jc.id) === ib; })[0];
for (var Kb = 0; Kb < 4 && Jb && Jb.pacote && Jb.pacote.ok; Kb++) {
var Lb = Jb.pacote.conjunto || {}, Mb = c(Lb.piorVaoTerca, 0), Nb = c(Lb.espacamentoMaxM, 0);
if (Mb <= Wa + 0.02 && Nb <= ab + 0.002) break;
Wa = Math.max(Wa, Mb); ab = Math.max(ab, Nb);
eb = G({ vao: Wa, espacamento: ab, inclinacaoPct: La, tipoId: ta, v0: db, rampa: Za, nTercas: $a + 1, geometria: { a: wa.L, b: wa.umax, h: cb } });
gb = !!eb.ok; fb = gb ? eb.perfil : ra.PERFIS_TEL.terca;
nb.perfilTerca = fb; nb.calc = O(eb, Wa, ab); pb.conjunto = i(nb);
Ib = Hb(Gb ? [zb, Gb].concat(Ab ? [Ab] : []) : [zb]);
Jb = Ib && e(Ib.telhados).filter(function (jc) { return String(jc.id) === ib; })[0];
}
var Ob = M(Jb && Jb.pacote && Jb.pacote.ok ? Jb.pacote.conjunto : null);
if (Ob) {
eb = i(eb); eb.ok = false; eb.comVento = false; eb.motivo = N(Ob);
gb = false; fb = ra.PERFIS_TEL.terca; nb.perfilTerca = fb; nb.calc = O(eb, Wa, ab, Ob); pb.conjunto = i(nb);
Ib = Hb(Gb ? [zb, Gb].concat(Ab ? [Ab] : []) : [zb]);
Jb = Ib && e(Ib.telhados).filter(function (jc) { return String(jc.id) === ib; })[0];
}
if (Ib && qa.secaoMinimaCalha) {
try {
var Pb = qa.secaoMinimaCalha(Ib, kb, { cidade: yb.naTabela ? yb.cidade : (yb.cidade || undefined), obra: na.obra, cliente: na.cliente, calhaBeiral: true });
if (Pb && Pb.ok && Pb.baseMm) { ub = Pb.baseMm / 1000; vb = Pb.alturaMm / 1000; xb = false; wb = Pb.baseMm + " × " + Pb.alturaMm + " mm (NBR 10844: " + j(Pb.capacidade_l_min, 0) + " L/min ≥ " + j(Pb.vazaoProjeto_l_min, 0) + " L/min)"; }
else if (Pb && Pb.nenhuma) { tb = true; Da.push(K("telhado-param-calha-nenhuma", "alta", "Nenhuma seção de calha passa", "Nenhuma seção candidata (até 500 × 200 mm) comporta a vazão da calha pela NBR 10844. Mantive " + wb + ", que NÃO comporta. Neste conjunto a descida é do projeto hidrossanitário: aumente o número de descidas lá ou divida a calha.", [])); }
} catch (jc) { }
}
if (xb && !tb) Da.push(K("telhado-param-calha-adotada", "aviso", "Seção da calha adotada: " + t.secaoAdotada[0] + " × " + t.secaoAdotada[1] + " mm",
"A vazão da calha não foi calculada" + (yb.cidade && !yb.naTabela ? " (a cidade \"" + yb.cidade + "\" está fora da Tabela 5 da NBR 10844)" : (yb.cidade ? "" : " (a obra não informa a cidade)")) + ": adotei " + wb + ". Informe a cidade ou a intensidade de chuva com fonte para a NBR 10844 calcular a seção.",
[{ id: "informar-cidade", texto: "Informar a cidade da obra", muda: "a seção sai da NBR 10844" }]));
zb.largura = h(ub); zb.altura = h(vb);
qb.push(zb); if (Ab) qb.push(Ab);
var Qb = Hb(Ab ? [zb, Ab] : [zb]);
var Rb = Qb && e(Qb.telhados).filter(function (jc) { return String(jc.id) === ib; })[0];
var Sb = Rb && Rb.pacote && Rb.pacote.ok ? g(c(Rb.pacote.camadas && Rb.pacote.camadas.telha, 0) + c(Rb.pacote.telhaEsp, 0)) : g(Aa * Na + 0.15 + 0.04);
Db = oa.opBorda(mb, { telhado: ib, tipoBorda: "testeira", arestas: [va], altura: Math.min(2, Math.max(0.01, Sb)) });
if (Db) { Db.alturaAuto = true; Db.recuo = t.recuoTesteira; qb.push(Db); }
var Tb = null;
if (Bb.length) { Tb = oa.opBorda(ib + "-testeira2", { telhado: ib, tipoBorda: "testeira", arestas: Bb, altura: Math.min(2, Math.max(0.01, Sb)) }); if (Tb) { Tb.alturaAuto = true; qb.push(Tb); } }
if (Rb) { var Ub = H(I(Rb)); pb.conjunto.calc.hash = Ub; nb.calc.hash = Ub; }
else { Da.push(K("telhado-param-sem-replay", "aviso", "Não pude conferir o conjunto antes de lançar", "O replay de conferência falhou: o conjunto vai ser lançado e conferido no modelo.", [])); }
if (Rb && Rb.ok === false) return { ok: false, motivo: f(e(Rb.avisos)[0] || "As águas deste contorno não fecham (aresta reentrante, contorno em L ou U).") + " Nada foi lançado.", corrigir: "Desenhe um contorno convexo ou escolha outra aresta de queda." };
if (Rb && Rb.pacote && !Rb.pacote.ok) return { ok: false, motivo: f(e(Rb.pacote.avisos)[0] || "O gerador do conjunto recusou este contorno."), corrigir: "Ajuste o contorno ou a inclinação." };
var Vb = Rb && Rb.pacote && Rb.pacote.conjunto ? Rb.pacote.conjunto : {}, Wb = P(pb.conjunto, Vb), Xb = {};
Wb.forEach(function (jc) { Da.push(jc); Xb[jc.texto] = 1; });
var Yb = (Rb && Rb.pacote ? e(Rb.pacote.avisos) : []).filter(function (jc) { return !Xb[jc]; });
Yb.forEach(function (jc) { Da.push(K("telhado-param-pacote", /NÃO|SEM|sem apoio/.test(jc) ? "alta" : "aviso", "Aviso do gerador", jc, [])); });
if (Rb && Rb.pacote && Rb.pacote.conjunto && Rb.pacote.conjunto.calcos) Da.push(K("telhado-param-calcos", "info", "Calços metálicos a conferir", Rb.pacote.conjunto.calcos + " calço(s) atravessam o forro nos cruzamentos terça × linha de apoio: a conferir pelo cálculo.", []));
var Zb = Rb && Rb.pacote ? e(Rb.pacote.paredes).length : 0;
Da.push(Q(ab));
e(Rb && Rb.avisos).filter(function (jc) { return !/refazer a verificação/.test(jc); }).forEach(function (jc) { Da.push(K("telhado-param-aviso-telhado", "aviso", "Aviso do telhado", f(jc), [])); });
var _b = Eb && qa.encontrosDoTelhado && Rb ? qa.encontrosDoTelhado(Qb, Rb, {}) : [];
if (Eb && _b.length) { qb.push(Eb); Da.push(K("telhado-param-parede-alta", "aviso", "Parede alta junto ao telhado", "Parede(s) mais alta(s) que o plano: " + hb + ". Lancei o RUFO de encontro e o contrarrufo (" + _b.length + " trecho(s)); o contorno do telhado NÃO é recortado pela parede (V1): confira o encontro.", [])); }
else if (Ka.altas.length) Da.push(K("telhado-param-parede-alta", "alta", "Parede alta junto ao telhado: sem rufo de encontro", "Peça(s) mais alta(s) que o plano: " + hb + ". NÃO há rufo de encontro nem contrarrufo lançados e o telhado NÃO é recortado pela peça: ele passa por ela. Resolva o encontro à mão (rufo e contrarrufo, ou recorte do contorno).", [], { aresta: Ka.altas[0].aresta }));
var $b = Rb ? Hb([]) : null, ac = $b && e($b.telhados).filter(function (jc) { return String(jc.id) === ib; })[0];
var bc = $b && Eb && _b.length ? e($b.rufosEncontro).filter(function (jc) { return jc && String(jc.id) === String(Eb.id); })[0] : null;
var cc = bc && bc.ok && bc.sinapiContra ? bc.sinapiContra.codigo : null;
Da.push(K("telhado-param-rufo-fornecedor", "info", "Rufo: conferir com o fornecedor", "O rufo usa a composição 100327 (corte de 33 cm); o desenvolvimento real da peça dobrada é aproximado: conferir com o fornecedor.", []));
var dc = ba({ tipoForro: ya, larguraCalha: ub, alturaCalha: vb, desnivelCalha: Rb ? c(e(Qb.bordas).filter(function (jc) { return jc.id === kb; })[0] && e(Qb.bordas).filter(function (jc) { return jc.id === kb; })[0].perfil && e(Qb.bordas).filter(function (jc) { return jc.id === kb; })[0].perfil.desnivel, 0) : 0 });
if (cc) dc.telhado.push({ codigo: String(cc), medida: "contrarrufoM", fator: 1, rotulo: "Contrarrufo de encontro" });
qb.push({ op: "orcar", id: ib, servicos: dc.telhado });
qb.push({ op: "orcar", id: jb, servicos: dc.forro });
qb.push({ op: "orcar", id: kb, servicos: dc.calha });
if (Ab) qb.push({ op: "orcar", id: lb, servicos: dc.rufo });
var ec = { op: "lote", id: "telhado-param-" + ib, origem: "telhado-param", ops: qb };
var fc = Rb ? (function () { try { return pa.aplicar(pa.sanear(Fb.concat([ec]))); } catch (jc) { return null; } })() : null, gc = fc && e(fc.telhados).filter(function (jc) { return String(jc.id) === ib; })[0];
var hc = gc ? Y(gc, fc, na.base) : [];
hc.forEach(function (jc) { Da.push(K(jc.tipo || "telhado-param-fora-do-total", "aviso", jc.peca + ": FORA do total do orçamento", jc.peca + " — " + j(jc.qtd, 2) + " " + jc.un + ": " + jc.motivo + ". O total do orçamento NÃO inclui esta peça; ela aparece na lista com a quantidade (nada de valor inventado). Recomendado: composição própria de mercado, feita pelo orçamentista.", [])); });
var ic = [];
ic.push("Telhado paramétrico " + ib + ": " + j(wa.L) + " × " + j(wa.umax) + " m (projeção), uma água a " + j(La, 1) + " %, telha " + f(ua.produto) + ".");
ic.push("Altura: " + j(Ka.alturaNecessaria, 2) + " m no pé da água (" + f(Ka.fontes.altura) + "). Inclinação: " + f(Ka.fontes.inclinacao) + ".");
if (gb && eb.comVento) ic.push("Terças: perfil " + fb + " escolhido pelo motor NBR 14762, biapoiadas, vão " + j(Wa) + " m, espaçamento " + j(ab) + " m; vento com V0 = " + j(db, 0) + " m/s a z = " + j(cb) + " m do chão (cota " + j(bb) + "). Travamento em X, ligações, calços e peças da obra: a conferir pelo cálculo.");
else if (gb) ic.push("Terças: perfil " + fb + " escolhido pelo motor NBR 14762, biapoiadas, vão " + j(Wa) + " m, espaçamento " + j(ab) + " m. Só gravidade, vento NÃO verificado" + (db ? " (" + f(eb.ventoMotivo) + ")" : "") + ": a conferir pelo cálculo.");
else if (Ob) ic.push("Terças: perfil de partida " + fb + ", NÃO verificado: " + N(Ob) + ".");
else ic.push("Terças: perfil de partida " + fb + ", NÃO verificado (nenhum Ue passa no vão de " + j(Wa) + " m).");
ic.push("Calha " + wb + " na aresta " + (va + 1) + " (sem tubo de queda: a descida é do projeto hidrossanitário); rufo nas " + Bb.length + " arestas livres; testeira de " + j(Sb * 100, 1) + " cm; forro: " + f(za && za.rotulo) + ".");
if (hc.length) ic.push("O total do orçamento NÃO inclui: " + hc.map(function (jc) { return jc.peca + " (" + j(jc.qtd, 2) + " " + jc.un + ")"; }).join("; ") + " — o motivo de cada uma está nas pendências.");
if (rb.length) ic.push("Substituiu o conjunto " + rb.join(", ") + " (apagado no mesmo passo: um Ctrl+Z restaura).");
if (Zb) ic.push(Zb + " parede(s) subiram até o telhado.");
return { ok: true, lote: ec, id: ib, ids: { telhado: ib, forro: jb, calha: kb, rufo: Ab ? lb : null, testeira: Db ? mb : null }, resumo: { titulo: "Telhado paramétrico lançado", linhas: ic, texto: ic.join("\n"), paredesQueSubiram: Zb, secaoCalha: wb },
pendencias: Da, foraDoTotal: hc, leitura: { y0: Ka.y0, altura: Ka.altura, alturaNecessaria: Ka.alturaNecessaria, fonteAltura: Ka.fontes.altura, inclinacaoPct: La, fonteInclinacao: Ka.fontes.inclinacao, semTopo: Ka.semTopo, altas: Ka.altas, pecas: Ka.pecas, amostras: Ka.amostras, apoios: Ta.length, fonteApoios: Ua },
conjunto: nb, calc: eb, estado: Rb ? { pacote: Rb.pacote ? { ok: Rb.pacote.ok, medidas: Rb.pacote.medidas, conjunto: Rb.pacote.conjunto } : null } : null };
}
function ba(ma) {
ma = ma || {};
var na = (r[ma.tipoForro] || r[q]).map(function (qa) { return { codigo: qa, medida: "area", fator: 1, rotulo: qa === "88484" ? "Fundo selador no forro" : (qa === "104640" ? "Pintura do forro" : "Forro") }; });
var oa = _(0, c(ma.larguraCalha, 0.2), c(ma.alturaCalha, 0.1) + c(ma.desnivelCalha, 0)), pa = $(oa);
return {
telhado: [{ codigo: "94216", medida: "area", fator: 1, rotulo: "Telhamento termoacústico" }, { codigo: "104314", medida: "acoKg", fator: 1, rotulo: "Trama de aço das terças" }, { codigo: "PROP-MET-9001", medida: "contraventoKg", fator: 1, rotulo: "X e correntes (barra de aço)" }, { codigo: "PROP-MET-9003", medida: "calcoKg", fator: 1, rotulo: "Calços (chapa de aço)" }],
forro: na,
calha: pa ? [{ codigo: pa, medida: "comprimento", fator: 1, rotulo: "Calha (desenvolvimento " + Math.round(oa * 100) + " cm)" }] : [],
rufo: [{ codigo: "100327", medida: "comprimento", fator: 1, rotulo: "Rufo (corte 33 cm — conferir com o fornecedor)" }]
};
}
function ca(ma, na, oa) {
oa = oa || {};
var pa = k(), qa = e(ma && ma.telhados).filter(function (Ka) { return Ka && String(Ka.id) === String(na); })[0];
if (!qa || !qa.conjunto) return { ok: false, motivo: "Este telhado não é do conjunto." };
var ra = pa ? pa.telha(qa.tipoId) : null; if (!ra) return { ok: false, motivo: "A telha do telhado não está no catálogo." };
var sa = c(qa.conjunto.arestaQueda, 0), ta = z(e(qa.contorno).map(function (Ka) { return { x: Ka.x, z: Ka.z }; }), sa);
if (!ta) return { ok: false, motivo: "O contorno do telhado é inválido." };
var ua = c(qa.inclinacao, 0), va = Math.sqrt(1 + Math.pow(ua / 100, 2));
var wa = qa.pacote && qa.pacote.ok && qa.pacote.conjunto ? qa.pacote.conjunto : null;
var xa = e(wa && wa.apoiosVivos ? wa.apoiosVivos : qa.conjunto.apoios).map(function (Ka) { return ta.tt([(Ka.ax + Ka.bx) / 2, (Ka.az + Ka.bz) / 2]); }).sort(function (Ka, La) { return Ka - La; });
var ya = [ta.tmin].concat(xa.filter(function (Ka) { return Ka > ta.tmin + 0.35 && Ka < ta.tmax - 0.35; })).concat([ta.tmax]), za = 0;
for (var Aa = 1; Aa < ya.length; Aa++) za = Math.max(za, ya[Aa] - ya[Aa - 1]);
var Ba = ta.umax * va, Ca = Math.max(1, Math.ceil(Ba / ra.vaoMaxEntreApoios - 1e-9)), Da = Ba / Ca;
if (wa) { za = Math.max(za, c(wa.piorVaoTerca, 0)); Da = Math.max(Da, c(wa.espacamentoMaxM, 0)); }
var Ea = qa.conjunto.cotaBase != null ? c(qa.conjunto.cotaBase, 0) : c(qa.elevNivel, 0);
var Fa = oa.v0 === undefined ? (qa.conjunto.v0 || null) : (d(c(oa.v0, NaN)) && c(oa.v0, 0) > 0 ? c(oa.v0, 0) : null);
var Ga = G({ vao: za, espacamento: Da, inclinacaoPct: ua, tipoId: qa.tipoId, v0: Fa, rampa: Ba, nTercas: Ca + 1, geometria: { a: ta.L, b: ta.umax, h: Math.max(0.5, c(qa.cotaApoio, 0) - Ea) } });
var Ha = i(qa.conjunto);
if (Ga.ok) Ha.perfilTerca = Ga.perfil; else Ha.perfilTerca = n().PERFIS_TEL.terca;
if (Fa) Ha.v0 = Fa; else delete Ha.v0;
var Ia = M(wa);
if (Ia) { Ha.perfilTerca = n().PERFIS_TEL.terca; }
Ha.calc = O(Ga, za, Da, Ia);
var Ja = i(qa); Ja.conjunto = Ha; Ha.calc.hash = H(I(Ja));
return { ok: !!Ga.ok && !Ia, motivo: Ia ? N(Ia) : (Ga.ok ? null : Ga.motivo), calc: Ga, op: { op: "telhado", id: String(na), conjunto: Ha },
texto: Ia ? "Terças NÃO verificadas: " + N(Ia) + "." : Ga.ok ? "Terças: perfil " + Ga.perfil + " escolhido pelo motor NBR 14762, biapoiadas, vão " + j(za) + " m, espaçamento " + j(Da) + " m. " + (Ga.comVento ? "Travamento em X, ligações, calços e peças da obra: a conferir pelo cálculo." : "Só gravidade, vento NÃO verificado" + (Fa ? " (" + f(Ga.ventoMotivo) + ")" : "") + ": a conferir pelo cálculo.") : "Nenhum Ue do catálogo passa no vão de " + j(za) + " m." };
}
function da(ma, na) {
var oa = e(ma && ma.telhados).filter(function (sa) { return sa && String(sa.id) === String(na); })[0];
if (!oa || !oa.conjunto) return null;
var pa = [], qa = [];
e(ma.bordas).forEach(function (sa) { if (sa && String(sa.telhado) === String(na)) qa.push(sa.id); });
e(ma.calhasEmbutidas).forEach(function (sa) { if (sa && String(sa.telhado) === String(na)) qa.push(sa.id); });
e(ma.rufosEncontro).forEach(function (sa) { if (sa && String(sa.telhado) === String(na)) qa.push(sa.id); });
e(ma.platibandas).forEach(function (sa) { if (sa && String(sa.telhado) === String(na)) qa.push(sa.id); });
var ra = {}; e(ma.forros).forEach(function (sa) { if (sa && String(sa.telhado) === String(na)) ra[String(sa.id)] = 1; });
e(ma.sancas).forEach(function (sa) { if (sa && ra[String(sa.forro)]) qa.push(sa.id); });
e(ma.caixas).forEach(function (sa) { if (sa && sa.cob && ra[String(sa.cob.forro)]) qa.push(sa.id); });
e(ma.forros).forEach(function (sa) { if (sa && String(sa.telhado) === String(na)) qa.push(sa.id); });
e(ma.condutores).forEach(function (sa) { if (sa && qa.indexOf(sa.calha) >= 0) qa.push(sa.id); });
qa.forEach(function (sa) { pa.push({ op: "apagar", id: sa }); });
pa.push({ op: "apagar", id: na });
return { op: "lote", id: "apagar-telhado-param-" + na + "-" + new Date().getTime(), origem: "telhado-param", ops: pa };
}
function ea(ma) { return !!(ma && ma.conjunto); }
var fa = ["IFCGEOGRAPHICELEMENT", "IFCSITE", "IFCSPACE"];
function ga(ma) {
var na = {}, oa = {};
e(ma && ma.telhados).forEach(function (pa) { if (pa && pa.conjunto) { na[String(pa.id)] = 1; oa["edit:" + pa.id] = 1; oa[String(pa.id)] = 1; } });
e(ma && ma.forros).forEach(function (pa) { if (pa && pa.telhado != null && na[String(pa.telhado)]) { oa["edit:" + pa.id] = 1; oa[String(pa.id)] = 1; } });
e(ma && ma.bordas).forEach(function (pa) { if (pa && na[String(pa.telhado)]) { oa["edit:" + pa.id] = 1; oa[String(pa.id)] = 1; } });
e(ma && ma.calhasEmbutidas).forEach(function (pa) { if (pa && na[String(pa.telhado)]) { oa["edit:" + pa.id] = 1; oa[String(pa.id)] = 1; } });
e(ma && ma.rufosEncontro).forEach(function (pa) { if (pa && na[String(pa.telhado)]) { oa["edit:" + pa.id] = 1; oa[String(pa.id)] = 1; } });
return oa;
}
function ha(ma, na) {
var oa = ga(ma);
if (!Object.keys(oa).length) return e(na);
return e(na).map(function (pa) {
if (!pa) return pa;
return { x: pa.x, z: pa.z, hits: e(pa.hits).filter(function (qa) { return !(qa && qa.uid != null && oa[String(qa.uid)]); }) };
});
}
function ia(ma, na) { if (x(ma, na)) return 0; var oa = Infinity; for (var pa = 0; pa < na.length; pa++) oa = Math.min(oa, y(ma, na[pa], na[(pa + 1) % na.length])); return oa; }
function ja(ma, na, oa) {
var pa = e(na).map(v), qa = [], ra = d(c(oa, NaN)) && oa > 0 ? oa : 0;
if (pa.length < 3) return qa;
var sa = Infinity, ta = -Infinity, ua = Infinity, va = -Infinity;
pa.forEach(function (xa) { sa = Math.min(sa, xa[0]); ta = Math.max(ta, xa[0]); ua = Math.min(ua, xa[1]); va = Math.max(va, xa[1]); });
sa -= ra; ta += ra; ua -= ra; va += ra;
var wa = Math.max(0.1, Math.min(ta - sa, va - ua) / 40);
e(ma && ma.telhados).forEach(function (xa) {
if (!xa || !xa.conjunto || e(xa.contorno).length < 3) return;
var ya = xa.contorno.map(v), za = c(xa.beiral, 0), Aa = false;
for (var Ba = sa + wa / 2; Ba < ta && !Aa; Ba += wa) for (var Ca = ua + wa / 2; Ca < va; Ca += wa) { var Da = [Ba, Ca]; if (ia(Da, pa) <= ra - 0.01 + (x(Da, pa) ? 1 : 0) && ia(Da, ya) <= za - 0.01 + (x(Da, ya) ? 1 : 0)) { Aa = true; break; } }
if (Aa) qa.push(String(xa.id));
});
return qa;
}
function ka(ma, na) {
var oa = [], pa = {}, qa = k(), ra = m();
var sa = e(ma && ma.telhados).filter(function (Za) { return Za && Za.conjunto && (na == null || String(Za.id) === String(na)); })[0];
if (!sa || !sa.pacote || !sa.pacote.ok) return { ok: false, falhas: [{ tipo: "sem-conjunto", texto: "Sem telhado do conjunto no estado." }], medidas: pa };
var ta = sa.pacote, ua = e(sa.aguasCalc).filter(function (Za) { return Za.plano && Math.abs(Za.plano.bx || 0) + Math.abs(Za.plano.bz || 0) > 1e-9; })[0], va = ua.plano, wa = Math.sqrt(va.bx * va.bx + va.bz * va.bz), xa = Math.sqrt(1 + wa * wa);
var ya = function (Za, _a) { return va.a + va.bx * Za + va.bz * _a; };
var za = c(sa.conjunto.eForro, 0), Aa = e(ta.pecas).filter(function (Za) { return Za.p === "terca"; });
var Ba = za * xa; pa.fundoTerca = h(Ba);
Aa.forEach(function (Za) {
var _a = (Za.a[0] + Za.b[0]) / 2, $a = (Za.a[2] + Za.b[2]) / 2, ab = Za.a[1] - ya(Za.a[0], Za.a[2]);
if (Math.abs(ab - Ba) > 0.001) oa.push({ tipo: "terca-forro", texto: "Terça " + Za.id + " a " + j(ab * 1000, 2) + " mm do plano (esperado " + j(Ba * 1000, 2) + " mm).", valor: ab - Ba });
void _a; void $a;
});
var Ca = (za + (Aa[0] ? Aa[0].h : 0)) * xa;
if (Math.abs(c(ta.camadas && ta.camadas.telha, 0) - Ca) > 0.001) oa.push({ tipo: "telha-terca", texto: "Fundo da telha a " + j(c(ta.camadas.telha, 0) * 1000, 2) + " mm do plano (esperado " + j(Ca * 1000, 2) + " mm).", valor: c(ta.camadas.telha, 0) - Ca });
var Da = e(ma.forros).filter(function (Za) { return Za && String(Za.telhado) === String(sa.id); })[0];
if (!Da || !Da.ok) oa.push({ tipo: "forro-ausente", texto: "O forro hospedado não existe ou não calculou." });
else {
var Ea = Da.cota + c(Da.espessura, 0) * Math.sqrt(1 + Math.pow(Math.tan(c(Da.inclinacao, 0) * Math.PI / 180), 2));
Aa.forEach(function (Za, _a) {
var $a = Za.a[0], ab = Za.a[2], bb = Da.cota + (($a * Math.cos(Da.dirInclinacao * Math.PI / 180) + ab * Math.sin(Da.dirInclinacao * Math.PI / 180)) - c(Da.projMin, 0)) * Math.tan(c(Da.inclinacao, 0) * Math.PI / 180);
var cb = bb + c(Da.espessura, 0) * Math.sqrt(1 + Math.pow(Math.tan(c(Da.inclinacao, 0) * Math.PI / 180), 2));
if (_a === 0) pa.folgaForroTerca = h(Za.a[1] - cb);
if (Math.abs(Za.a[1] - cb) > 0.001) oa.push({ tipo: "forro-terca", texto: "Folga forro × terça de " + j((Za.a[1] - cb) * 1000, 2) + " mm (terça " + Za.id + ").", valor: Za.a[1] - cb });
});
void Ea;
var Fa = e(Da.contorno).map(function (Za) { return [Za.x, Za.z]; }), Ga = Math.abs(w(Fa));
if (Ga < c(sa.areaProjecao, 0) - 1e-4) oa.push({ tipo: "forro-projecao", texto: "O forro (" + j(Ga) + " m²) não cobre a projeção do telhado (" + j(c(sa.areaProjecao, 0)) + " m²)." });
pa.areaForro = g(Ga);
}
var Ha = 0;
e(ta.pecas).forEach(function (Za) {
if (Za.p !== "contravento" && Za.p !== "corrente") return;
[Za.a, Za.b].forEach(function (_a) {
var $a = Aa.some(function (ab) {
var bb = [ab.b[0] - ab.a[0], ab.b[1] - ab.a[1], ab.b[2] - ab.a[2]], cb = Math.sqrt(bb[0] * bb[0] + bb[1] * bb[1] + bb[2] * bb[2]), db = [bb[0] / cb, bb[1] / cb, bb[2] / cb], eb = [_a[0] - ab.a[0], _a[1] - ab.a[1], _a[2] - ab.a[2]];
var fb = eb[0] * db[0] + eb[1] * db[1] + eb[2] * db[2]; if (fb < -0.02 || fb > cb + 0.02) return false;
var gb = ab.up, hb = [db[1] * gb[2] - db[2] * gb[1], db[2] * gb[0] - db[0] * gb[2], db[0] * gb[1] - db[1] * gb[0]], ib = Math.sqrt(hb[0] * hb[0] + hb[1] * hb[1] + hb[2] * hb[2]); hb = [hb[0] / ib, hb[1] / ib, hb[2] / ib];
var jb = eb[0] * gb[0] + eb[1] * gb[1] + eb[2] * gb[2], kb = eb[0] * hb[0] + eb[1] * hb[1] + eb[2] * hb[2];
return jb >= -0.002 && jb <= ab.h + 0.002 && Math.abs(kb) <= ab.w / 2 + 0.002;
});
Ha++; if (!$a) oa.push({ tipo: "x-terca", texto: "Ponta de " + Za.p + " fora da seção de uma terça.", valor: null });
});
});
pa.pontasVerificadas = Ha;
e(ma.bordas).forEach(function (Za) {
if (String(Za.telhado) !== String(sa.id)) return;
if (Za.tipoBorda === "calha") {
var _a = Za.perfil; pa.calhaBocais = _a ? e(_a.bocais).length : 0;
if (!_a || !e(_a.bocais).length) oa.push({ tipo: "calha-sem-bocal", texto: "A calha " + Za.id + " não tem bocal: sem caimento." });
else {
pa.calhaDesnivel = _a.desnivel;
var $a = Math.max.apply(null, _a.subs.map(function (eb) { return eb.yRim; })), ab = Math.min.apply(null, e(Za.segs).map(function (eb) { return Math.min(ya(eb.a.x, eb.a.z), ya(eb.b.x, eb.b.z)) + c(ta.camadas.telha, 0); }));
pa.folgaCalhaTelha = h(ab - $a);
if (Math.abs((ab - $a) - (ra ? ra.FOLGA_VERTICAL : 0.02)) > 0.001) oa.push({ tipo: "calha-telha", texto: "A borda da calha está a " + j((ab - $a) * 1000, 1) + " mm da telha (esperado " + j((ra ? ra.FOLGA_VERTICAL : 0.02) * 1000, 1) + " mm).", valor: ab - $a });
if (!(_a.desnivel > 0)) oa.push({ tipo: "calha-caimento", texto: "A calha " + Za.id + " não tem caimento (desnível zero)." });
}
}
if (Za.tipoBorda === "testeira") {
var bb = g(c(ta.camadas.telha, 0) + (c(Za.recuo, 0) > 0 ? 0 : c(ta.telhaEsp, 0)));
pa.testeira = Za.alturaEf;
var cb = 0, db = 0;
e(Za.segs).forEach(function (eb) { [eb.a, eb.b].forEach(function (fb) { var gb = ya(fb.x, fb.z); cb = Math.max(cb, Math.abs(fb.y - (gb + bb))); db = Math.max(db, Math.abs((fb.y - c(Za.alturaEf, 0)) - gb)); }); });
pa.testeiraDesvioTopo = h(cb); pa.testeiraDesvioPe = h(db);
if (cb > 0.0006 || db > 0.0006) oa.push({ tipo: "testeira-posicao", texto: "A testeira está fora do pacote: o topo desvia " + j(cb * 1000, 1) + " mm da face de cima da telha e o pé " + j(db * 1000, 1) + " mm do plano do forro.", valor: Math.max(cb, db) });
if (Math.abs(c(Za.alturaEf, 0) - bb) > 0.0006) oa.push({ tipo: "testeira-rufo", texto: "A testeira (" + j(c(Za.alturaEf, 0) * 100, 2) + " cm) não fecha o pacote (" + j(bb * 100, 2) + " cm): há vão aberto.", valor: c(Za.alturaEf, 0) - bb });
}
});
var Ia = e(ma.bordas).filter(function (Za) { return Za && String(Za.telhado) === String(sa.id); }), Ja = Ia.filter(function (Za) { return Za.tipoBorda === "calha"; }), Ka = Ia.filter(function (Za) { return Za.tipoBorda === "rufo"; }), La = Ia.filter(function (Za) { return Za.tipoBorda === "testeira"; });
var Ma = e(sa.contorno).length;
if (!Ja.length) oa.push({ tipo: "calha-ausente", texto: "O conjunto não tem calha." });
if (Ma > 1 && !Ka.length) oa.push({ tipo: "rufo-ausente", texto: "O conjunto não tem rufo nas arestas livres." });
if (!La.length) oa.push({ tipo: "testeira-ausente", texto: "O conjunto não tem testeira." });
var Na = {}; La.forEach(function (Za) { e(Za.arestas).forEach(function (_a) { Na[_a] = 1; }); });
for (var Oa = 0; Oa < Ma; Oa++) if (La.length && !Na[Oa]) oa.push({ tipo: "aresta-aberta", texto: "A aresta " + (Oa + 1) + " ficou sem testeira: o pacote está aberto nela." });
function Pa(Za, _a) {
var $a = e(sa.arestasCalc).filter(function (hb) { return hb.orig === Za; })[0]; if (!$a || !$a.beiral || !$a.parede) return null;
var ab = $a.beiral.a.x, bb = $a.beiral.a.z, cb = $a.beiral.b.x - ab, db = $a.beiral.b.z - bb, eb = Math.sqrt(cb * cb + db * db) || 1, fb = -db / eb, gb = cb / eb;
if (($a.parede.a.x - ab) * fb + ($a.parede.a.z - bb) * gb < 0) { fb = -fb; gb = -gb; }
return (_a.x - ab) * fb + (_a.z - bb) * gb;
}
Ja.forEach(function (Za) {
var _a = Za.perfil, $a = e(Za.arestas)[0]; if (!_a || !e(_a.subs).length) return;
var ab = _a.subs[0], bb = ab.ia ? Pa($a, ab.ia) : null, cb = ab.oa ? Pa($a, ab.oa) : null;
if (c(Za.larguraEf, 0) < 0.10 - 1e-9 || c(Za.alturaEf, 0) < 0.05 - 1e-9) oa.push({ tipo: "calha-fina", texto: "A calha tem " + j(c(Za.larguraEf, 0) * 1000, 0) + " × " + j(c(Za.alturaEf, 0) * 1000, 0) + " mm: abaixo do mínimo para escoar.", valor: c(Za.larguraEf, 0) });
if (bb != null && Math.abs(bb - t.avancoTelha) > 0.003) oa.push({ tipo: "calha-posicao", texto: "A telha avança " + j(bb * 100, 1) + " cm dentro da calha (esperado " + j(t.avancoTelha * 100, 0) + " cm): a calha está deslocada do beiral.", valor: bb });
if (bb != null && cb != null && Math.abs((bb - cb) - c(Za.larguraEf, 0)) > 0.003) oa.push({ tipo: "calha-largura", texto: "A largura desenhada da calha não é a da seção.", valor: bb - cb });
La.forEach(function (db) {
if (e(db.arestas).indexOf($a) < 0 || !e(db.segs).length || bb == null) return;
var eb = Pa($a, db.segs[0].a);
if (eb != null && (eb - c(db.larguraEf, 0.025) / 2) < bb - t.folgaCalhaTesteiraM) oa.push({ tipo: "testeira-calha", texto: "A testeira atravessa a calha: a face de fora dela passa " + j((bb - (eb - c(db.larguraEf, 0.025) / 2)) * 1000, 1) + " mm da face interna da calha.", valor: bb - (eb - c(db.larguraEf, 0.025) / 2) });
});
});
Ka.forEach(function (Za) {
var _a = Infinity, $a = -Infinity, ab = c(ta.telhaEsp, 0);
e(Za.segs).forEach(function (bb) { [bb.a, bb.b].forEach(function (cb) { var db = ya(cb.x, cb.z); _a = Math.min(_a, cb.y - (db + c(ta.camadas.telha, 0) + ab)); $a = Math.max($a, (cb.y - c(Za.alturaEf, 0)) - (db + c(ta.camadas.telha, 0))); }); });
pa.rufoTopoSobreTelha = h(_a); pa.rufoPeSobreFundoTelha = h($a);
if (_a < 0.005) oa.push({ tipo: "rufo-telha", texto: "O rufo " + Za.id + " NÃO cobre a borda de cima da telha: o topo dele está " + j(_a * 1000, 1) + " mm da face da telha (precisa passar dela).", valor: _a });
if ($a > -0.015) oa.push({ tipo: "rufo-telha", texto: "O rufo " + Za.id + " não desce abaixo do fundo da telha.", valor: $a });
});
var Qa = e(ta.conjunto && ta.conjunto.apoiosVivos);
e(ta.pecas).forEach(function (Za) {
if (Za.p !== "calco" || !Qa.length) return;
var _a = Infinity; Qa.forEach(function ($a) { _a = Math.min(_a, y([Za.a[0], Za.a[2]], [$a.ax, $a.az], [$a.bx, $a.bz])); });
if (_a > t.distCalcoApoioM) oa.push({ tipo: "calco-solto", texto: "O calço " + Za.id + " fica a " + j(_a * 100, 0) + " cm da linha de apoio mais próxima: está solto.", valor: _a });
});
if (Aa.length) {
var Ra = Aa[0].b[0] - Aa[0].a[0], Sa = Aa[0].b[2] - Aa[0].a[2], Ta = Math.sqrt(Ra * Ra + Sa * Sa) || 1; Ra /= Ta; Sa /= Ta;
var Ua = Infinity, Va = -Infinity; Aa.forEach(function (Za) { [Za.a, Za.b].forEach(function (_a) { var $a = _a[0] * Ra + _a[2] * Sa; Ua = Math.min(Ua, $a); Va = Math.max(Va, $a); }); });
var Wa = {}; e(ta.pecas).forEach(function (Za) { if (Za.p === "contravento") { var _a = ((Za.a[0] + Za.b[0]) / 2) * Ra + ((Za.a[2] + Za.b[2]) / 2) * Sa, $a = Wa[Za.fileira] = Wa[Za.fileira] || { lo: 0, hi: 0 }; if (_a < (Ua + Va) / 2) $a.lo++; else $a.hi++; } });
Object.keys(Wa).forEach(function (Za) { if (Wa[Za].lo < 2 || Wa[Za].hi < 2) oa.push({ tipo: "x-painel", texto: "A faixa " + Za + " tem X só numa ponta (" + Wa[Za].lo + " barras de um lado e " + Wa[Za].hi + " do outro): precisa dos dois painéis extremos.", valor: null }); });
}
if (d(c(sa.conjunto.y0Lido, NaN)) && Math.abs(c(sa.cotaApoio, 0) - c(sa.conjunto.y0Lido, 0)) > 0.002) oa.push({ tipo: "plano-leitura", texto: "O plano do telhado está em " + j(c(sa.cotaApoio, 0), 3) + " m e a leitura da obra deu " + j(c(sa.conjunto.y0Lido, 0), 3) + " m.", valor: c(sa.cotaApoio, 0) - c(sa.conjunto.y0Lido, 0) });
var Xa = sa.conjunto.calc, Ya = c(sa.conjunto.v0, 0);
if (Xa && Ya > 0 && Xa.ok) {
if (Xa.comVento && !(c(Xa.wSuc, 0) < 0)) oa.push({ tipo: "vento-zerado", texto: "V0 informado e o vento verificado, mas a sucção gravada é " + Xa.wSuc + " kN/m².", valor: Xa.wSuc });
if (!Xa.comVento && !Xa.ventoMotivo) oa.push({ tipo: "vento-sem-motivo", texto: "V0 informado, o vento não entrou e não há motivo gravado.", valor: null });
}
void qa;
return { ok: oa.length === 0, falhas: oa, medidas: pa };
}
var la = {
MODELO: o, TELHA_PADRAO: p, FORRO_PADRAO: q, FORROS: r, ABA_MIN: s, LIM: t, FONTES: u,
quadro: z, amostrasDe: A, sugerirQueda: D, lerObra: C, apoiosDe: E, dimensionarTercas: G, ventoEnvoltoria: F,
montarLote: aa, servicosDe: ba, pendenciasVerificacao: P, pendenciasMembros: T, opsAjustarForro: R, foraDoTotalDe: Y, apoiosBordaBorda: L, registroCalc: O, opsApagar: da, uidsDoConjunto: ga, TIPOS_SEM_TOPO: fa, semConjunto: ha, conjuntosSobre: ja, refazerVerificacao: ca, eConjunto: ea, conferirEncontros: ka,
hashDe: H, entradaDoHash: I, verificacaoAtual: J, proximoId: Z
};
a.BimTelhadoParam = la;
if (typeof module !== "undefined" && module.exports) module.exports = la;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
