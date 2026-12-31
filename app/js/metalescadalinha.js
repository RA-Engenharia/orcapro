/*RA:a283b270203b5d997ac84768ee67cf79:60978f14206a53cca76a18a4ca1a1d2d*/
(function (a) {
"use strict";
function b(Ba, Ca) { if (a[Ba]) return a[Ba]; if (typeof require === "function") { try { return require(Ca); } catch (Da) {} } return null; }
function c() { return b("AcoAcessos", "./acoacessos.js"); }
function d() { return b("AcoLigCalc", "./acoligcalc.js"); }
function e() { return b("AcoLigFundacao", "./acoligfundacao.js"); }
function f() { var Ba = b("BimMetalNorma", "./metalnorma.js"); try { return Ba && Ba.norma8800 ? Ba.norma8800() : "NBR 8800:2008"; } catch (Ca) { return "NBR 8800:2008"; } }
function g() { return /2024/.test(f()) ? "0,45" : "0,40"; }
function h() { return b("AcoDim8800", "./acodim8800.js"); }
function i() { return b("AcoMateriais", "./acomateriais.js"); }
function j() { return b("PerfisAco", "./perfisaco.js"); }
function k() { return b("BimMetal", "./metalpeca.js"); }
function l(Ba, Ca) { if (Ba == null || Ba === "") return Ca; var Da = Number(String(Ba).replace(",", ".")); return isFinite(Da) ? Da : Ca; }
function m(Ba) { return typeof Ba === "number" && isFinite(Ba); }
function n(Ba) { return Array.isArray(Ba) ? Ba : []; }
function o(Ba) { return Ba == null ? Ba : JSON.parse(JSON.stringify(Ba)); }
function p(Ba) { return Math.round(Ba * 1e4) / 1e4; }
function q(Ba, Ca) { if (!m(Ba)) return "—"; Ca = Ca == null ? 2 : Ca; return (Math.round(Ba * Math.pow(10, Ca)) / Math.pow(10, Ca)).toFixed(Ca).replace("-", "−").replace(".", ","); }
function r(Ba) { return q(Ba * 100, 1) + " cm"; }
function s(Ba) { return q(Ba, 2) + " m"; }
var t = Math.PI / 180;
var u = "nr12";
function v(Ba, Ca) { return l(Ca, 0) > 0 ? l(Ca, 0) : (Ba === "nbr9050" ? 3.20 : (Ba === "emergencia" ? 3.70 : 3.00)); }
function w(Ba, Ca, Da) { return l(Da, 0) > 0 ? l(Da, 0) : Math.max(l(Ca, 0.8), Ba === "nbr9050" ? 1.20 : (Ba === "emergencia" ? 1.10 : 0.80)); }
function x(Ba, Ca, Da, Ea) { var Fa = Math.max(1, Math.ceil(Da / Ea - 1e-9)); while (Fa < Ba && Math.ceil(Ba / Fa) * Ca > Ea + 1e-9) Fa++; return Fa; }
function y(Ba, Ca, Da, Ea) {
Ea = Ea || {};
var Fa = c(); if (!Fa || !Fa.REGRA_DEG) return [];
var Ga = Fa.REGRA_DEG[Ca] || Fa.REGRA_DEG.nr12, Ha = v(Ca, Ea.lanceMax), Ia = w(Ca, Da, Ea.patamarComp), Ja = [];
var Ka = Math.max(2, Math.ceil(Ba / Ga.eMax - 1e-9)), La = Math.max(Ka, Math.floor(Ba / Ga.eMin + 1e-9));
for (var Ma = Ka; Ma <= La; Ma++) {
var Na = Ba / Ma; if (Na > Ga.eMax + 1e-9 || Na < Ga.eMin - 1e-9) continue;
var Oa = Ga.pMin, Pa = Ga.pMax;
if (Ga.angMax) Oa = Math.max(Oa, Na / Math.tan(Ga.angMax * t));
if (Ga.anguloMin) Pa = Math.min(Pa, Na / Math.tan(Ga.anguloMin * t));
if (Ga.blondelObrig) { Oa = Math.max(Oa, Ga.fMin - 2 * Na); Pa = Math.min(Pa, Ga.fMax - 2 * Na); }
Oa = Math.ceil(Oa * 200 - 1e-6) / 200; Pa = Math.floor(Pa * 200 + 1e-6) / 200;
if (Oa > Pa + 1e-9) continue;
var Qa = Math.floor(Math.min(Pa, Ga.fMax - 2 * Na) * 200 + 1e-6) / 200; if (Qa < Oa - 1e-9) Qa = Oa;
var Ra = x(Ma, Na, Ba, Ha), Sa = Math.floor(Ma / Ra);
if (Sa < 2) continue;
Ja.push({ n: Ma, e: Na, lo: Oa, hi: Pa, teto: Qa, nL: Ra, Lp: Ia, nBase: Sa, resto: Ma % Ra, R: Ga,
proj: function (Ta) { return (this.n - this.nL) * Ta + (this.nL - 1) * this.Lp; } });
}
return Ja;
}
function z(Ba, Ca) { var Da = Ba.R, Ea = Ca + 2 * Ba.e, Fa = Ea >= Da.fMin - 1e-9 && Ea <= Da.fMax + 1e-9; return (Fa ? 0 : 10) + (Da.ePref && Ba.e > Da.ePref + 1e-9 ? 5 : 0) + Math.abs(Ea - Da.alvo) + Ba.n * 1e-4; }
function A(Ba) {
Ba = Ba || {};
var Ca = l(Ba.H, 0), Da = Ba.norma || u, Ea = l(Ba.largura, 0.8), Fa = Math.max(0, l(Ba.L, 0));
if (!(Ca > 0.1)) return { ok: false, motivo: "Informe a altura a vencer (m) ou desenhe o piso/laje de chegada." };
if (Ca > 12) return { ok: false, motivo: "Altura a vencer acima de 12 m: divida em escadas com plataformas." };
var Ga = y(Ca, Da, Ea, Ba);
if (!Ga.length) { var Ha = c() ? c().degraus(Ca, Da) : null; return { ok: false, motivo: Ha && !Ha.ok ? Ha.motivo : "Não há degrau igual pela norma para " + q(Ca, 2) + " m — ajuste a altura." }; }
var Ia = Infinity, Ja = null, Ka = 0, La = null;
Ga.forEach(function (Za) { var _a = Za.proj(Za.lo), $a = Za.proj(Za.teto); if (_a < Ia - 1e-9 || (Math.abs(_a - Ia) < 1e-9 && z(Za, Za.lo) < z(Ja, Ja.lo))) { Ia = _a; Ja = Za; } if ($a > Ka) { Ka = $a; La = Za; } });
var Ma = null, Na = null, Oa = Fa >= Ia - 0.005;
if (!Oa) { Ma = Ja; Na = Ja.lo; }
else {
var Pa = null;
Ga.forEach(function (Za) {
if (Za.proj(Za.lo) > Fa + 0.005) return;
var _a = Za.n > Za.nL ? Math.floor((Fa - (Za.nL - 1) * Za.Lp) / (Za.n - Za.nL) * 200 + 1e-6) / 200 : Za.teto;
var $a = Math.max(Za.lo, Math.min(Za.teto, _a)), ab = Fa - Za.proj($a), bb = z(Za, $a) + 3 * Math.max(0, ab);
if (!Pa || bb < Pa.pn - 1e-9) Pa = { c: Za, p: $a, pn: bb };
});
Ma = Pa ? Pa.c : Ja; Na = Pa ? Pa.p : Ja.lo;
}
var Qa = Ma.proj(Na), Ra = [];
for (var Sa = 0; Sa < Ma.nL; Sa++) Ra.push(Ma.nBase + (Sa < Ma.resto ? 1 : 0));
var Ta = Na + 2 * Ma.e, Ua = Math.atan(Ma.e / Na) / t, Va = Oa ? 0 : Ia - Fa, Wa = Oa && Fa > Ka + 0.005;
var Xa = Math.max.apply(null, Ra) * Ma.e;
var Ya = Oa
? "Escada " + (Ma.nL > 1 ? "com " + (Ma.nL - 1) + " patamar(es) de descanso" : "reta") + ": " + Ma.n + " espelhos de " + r(Ma.e) + ", piso " + r(Na) + " (2e + p = " + r(Ta) + "), " + q(Ua, 1) + "°; ocupa " + s(Qa) + " da linha" + (Wa ? " — o máximo confortável pela norma é " + s(Ka) + ": o resto da linha fica livre" : (Fa - Qa > 0.01 ? " (sobram " + r(Fa - Qa) + ")" : ""))
: "NÃO CHEGOU a " + s(Ca) + ": faltam " + s(Va) + " de linha (mínimo " + s(Ia) + " pela norma: espelho até " + r(Ma.R.eMax) + ", piso ≥ " + r(Ja.lo) + (Ma.nL > 1 ? ", " + (Ma.nL - 1) + " patamar(es) de " + s(Ma.Lp) : "") + ")";
return { ok: true, alcancou: Oa, H: p(Ca), norma: Da, L: p(Fa), Lmin: p(Ia), Lmax: p(Ka), falta: p(Va), sobra: p(Math.max(0, Fa - Qa)), longa: Wa,
n: Ma.n, e: Ma.e, p: Na, blondel: p(Ta), angulo: p(Ua), nLances: Ma.nL, lances: Ra, Lp: Ma.Lp, projecao: p(Qa), hLanceMax: p(Xa), patamares: Ma.nL - 1,
ref: Ma.R.ref, conferir: !!Ma.R.conferir, cor: Oa ? "ok" : "falta", texto: Ya };
}
function B(Ba) {
var Ca = c(), Da = l(Ba && Ba.desnivel, 3), Ea = (Ba && Ba.norma) || u; if (!Ca) return null;
var Fa = Ca.degraus(Da, Ea, l(Ba.nDegrau, 0) > 0 ? { n: Ba.nDegrau, p: Ba.pDegrau } : {}); if (!Fa.ok) return null;
var Ga = Ba.forma === "patamares" ? x(Fa.n, Fa.e, Da, v(Ea, Ba.lanceMax)) : 1, Ha = w(Ea, l(Ba.largura, 0.8), Ba.patamarComp);
return { proj: (Fa.n - Ga) * Fa.p + (Ga - 1) * Ha, n: Fa.n, e: Fa.e, p: Fa.p, nL: Ga };
}
function C(Ba) {
var Ca = B(Ba); if (!Ca) return null;
var Da = l(Ba.giro, 0) * t, Ea = [Math.cos(Da), -Math.sin(Da)];
return { pe: [l(Ba.x0, 0), l(Ba.y0, 0), l(Ba.z0, 0)], topo: [l(Ba.x0, 0) + Ea[0] * Ca.proj, l(Ba.y0, 0) + l(Ba.desnivel, 0), l(Ba.z0, 0) + Ea[1] * Ca.proj], dir: Ea, proj: Ca.proj };
}
function D(Ba, Ca) { var Da = Math.atan2(-Ca, Ba) / t; return p(((Da % 360) + 360) % 360); }
function E(Ba) {
Ba = Ba || {};
var Ca = Ba.P1, Da = Ba.P2; if (!Ca || !Da) return { ok: false, motivo: "Faltam os dois pontos da linha." };
var Ea = Da[0] - Ca[0], Fa = Da[2] - Ca[2], Ga = Math.sqrt(Ea * Ea + Fa * Fa);
var Ha = l(Ba.yPe, NaN), Ia = l(Ba.yTopo, NaN), Ja = Ia - Ha;
var Ka = A({ H: Ja, norma: Ba.norma, L: Ga, largura: Ba.largura, lanceMax: Ba.lanceMax, patamarComp: Ba.patamarComp });
if (!Ka.ok) return { ok: false, motivo: Ka.motivo, L: Ga };
if (!(Ga > 0.05)) return { ok: true, alcancou: false, ajuste: Ka, L: Ga, texto: Ka.texto };
var La = Ea / Ga, Ma = Fa / Ga, Na = Ba.sentido === "desce", Oa = Na ? [-La, -Ma] : [La, Ma];
var Pa = Na ? [Ca[0] + La * Ka.projecao, Ha, Ca[2] + Ma * Ka.projecao] : [Ca[0], Ha, Ca[2]];
var Qa = [Pa[0] + Oa[0] * Ka.projecao, Ia, Pa[2] + Oa[1] * Ka.projecao];
var Ra = o(Ba.par || {});
Ra.norma = Ka.norma; Ra.forma = "patamares"; Ra.desnivel = Ka.H; if (Ba.largura) Ra.largura = l(Ba.largura, Ra.largura);
Ra.nDegrau = Ka.n; Ra.pDegrau = Ka.p; Ra.x0 = p(Pa[0]); Ra.y0 = p(Pa[1]); Ra.z0 = p(Pa[2]); Ra.giro = D(Oa[0], Oa[1]);
if (Ba.lanceMax) Ra.lanceMax = Ba.lanceMax; if (Ba.patamarComp) Ra.patamarComp = Ba.patamarComp;
return { ok: true, alcancou: Ka.alcancou, ajuste: Ka, L: p(Ga), pe: Pa, topo: Qa, sobe: Oa, giro: Ra.giro, par: Ra, texto: Ka.texto };
}
function F(Ba) { var Ca = 0; for (var Da = 0; Da < Ba.length; Da++) { var Ea = Ba[Da], Fa = Ba[(Da + 1) % Ba.length]; Ca += Ea[0] * Fa[1] - Fa[0] * Ea[1]; } return Ca / 2; }
function G(Ba, Ca, Da) { var Ea = false; for (var Fa = 0, Ga = Ba.length - 1; Fa < Ba.length; Ga = Fa++) { var Ha = Ba[Fa], Ia = Ba[Ga]; if (((Ha[1] > Da) !== (Ia[1] > Da)) && (Ca < (Ia[0] - Ha[0]) * (Da - Ha[1]) / (Ia[1] - Ha[1]) + Ha[0])) Ea = !Ea; } return Ea; }
function H(Ba, Ca, Da) { var Ea = Da[0] - Ca[0], Fa = Da[1] - Ca[1], Ga = Ea * Ea + Fa * Fa, Ha = Ga > 0 ? Math.max(0, Math.min(1, ((Ba[0] - Ca[0]) * Ea + (Ba[1] - Ca[1]) * Fa) / Ga)) : 0; return Math.sqrt(Math.pow(Ba[0] - Ca[0] - Ha * Ea, 2) + Math.pow(Ba[1] - Ca[1] - Ha * Fa, 2)); }
function I(Ba, Ca) { var Da = Infinity; for (var Ea = 0; Ea < Ba.length; Ea++) Da = Math.min(Da, H(Ca, Ba[Ea], Ba[(Ea + 1) % Ba.length])); return Da; }
function J(Ba, Ca, Da, Ea) { return G(Ba, Ca, Da) || I(Ba, [Ca, Da]) <= l(Ea, 0); }
function K(Ba, Ca) {
var Da = l(Ca.x0, 0), Ea = l(Ca.z0, 0), Fa = l(Ca.giro, 0) * t, Ga = Math.cos(Fa), Ha = Math.sin(Fa), Ia = [];
if (Ba === "piso" && String(Ca.contorno || "").trim()) String(Ca.contorno).split(";").forEach(function (La) { var Ma = String(La).trim().split(/\s+/); if (Ma.length >= 2) { var Na = l(Ma[0], NaN), Oa = l(Ma[1], NaN); if (m(Na) && m(Oa)) Ia.push([Na, Oa]); } });
if (Ia.length < 3) { var Ja = l(Ca.Lx, 0), Ka = l(Ca.Lz, 0); if (!(Ja > 0 && Ka > 0)) return null; Ia = [[0, 0], [Ja, 0], [Ja, Ka], [0, Ka]]; }
return Ia.map(function (La) { return [p(Da + La[0] * Ga + La[1] * Ha), p(Ea - La[0] * Ha + La[1] * Ga)]; });
}
function L(Ba) {
var Ca = [], Da = k(), Ea = {}, Fa = b("MetalProntas", "./metalprontas.js"), Ga = {};
if (Fa && Fa.prontas) { try { Fa.prontas(Ba).forEach(function (Ha) { if (Ha.info && Ha.info.par && (Ha.tipo === "piso" || Ha.tipo === "plataforma" || Ha.tipo === "mezanino")) { var Ia = Fa.parParaRefazer ? Fa.parParaRefazer(Ha) : Ha.info.par; var Ja = K(Ha.tipo, Ia); if (Ja) Ga[Ha.id] = { tipo: Ha.tipo, poly: Ja, aberturas: n(Ia.aberturas).length }; } }); } catch (Ha) {} }
n(Ba).forEach(function (Ha) {
if (!Ha) return;
if (Ha.tipo === "laje" && n(Ha.contorno).length >= 3) {
var Ia = l(Ha.altura, 0.12), Ja = l(Ha.cy, 0) + Ia / 2;
Ca.push({ id: String(Ha.id), tipo: "laje", material: "concreto", topo: p(Ja), esp: p(Ia), poly: Ha.contorno.map(function (_a) { return [l(_a.x, 0), l(_a.z, 0)]; }), furos: n(Ha.furos).map(function (_a) { return n(_a && _a.pts).map(function ($a) { return [l($a.x, 0), l($a.z, 0)]; }); }), fck: l(Ha.fck, null), caixa: Ha });
return;
}
if (Ha.tipo !== "metal" || !Ha.metal || !Da) return;
var Ka = Ha.metal;
if (Ka.kind === "chapa") {
var La = []; try { La = Da.solidos(Ha); } catch (_a) { La = []; }
if (!La.length) return;
var Ma = La[0], Na = Ma.W, Oa = [], Pa = [];
if (!Na || Math.abs(Na[1]) < 0.98) return;
Ma.poli.forEach(function (_a) { [Ma.z0, Ma.z1].forEach(function (ab) { var bb = Ma.ponto(_a[0], _a[1], ab); Pa.push(bb[1]); }); var $a = Ma.ponto(_a[0], _a[1], Ma.z0); Oa.push([$a[0], $a[2]]); });
var Qa = Math.abs(F(Oa)); if (Qa < 0.04) return;
if (/Chapa de (apoio|base)|Placa|Rodapé|Degrau/i.test(Ka.papel || "")) return;
var Ra = { id: String(Ha.id), tipo: "piso", material: "aco", topo: p(Math.max.apply(null, Pa)), esp: p(Math.max.apply(null, Pa) - Math.min.apply(null, Pa)), poly: Oa, prontaId: Ha.pronta ? String(Ha.pronta) : null, papel: Ka.papel || "", caixa: Ha };
if (Ra.prontaId && Ga[Ra.prontaId]) { var Sa = Ea[Ra.prontaId]; if (!Sa) { Sa = Ea[Ra.prontaId] = { id: Ra.prontaId, tipo: "piso", material: "aco", topo: Ra.topo, esp: Ra.esp, poly: Ga[Ra.prontaId].poly, prontaId: Ra.prontaId, tipoPronta: Ga[Ra.prontaId].tipo, papel: Ra.papel, caixa: Ha, paineis: 0 }; Ca.push(Sa); } Sa.topo = Math.max(Sa.topo, Ra.topo); Sa.paineis++; return; }
Ca.push(Ra);
return;
}
if (Ka.kind === "perfil") {
var Ta = null; try { Ta = Da.membro(Ha); } catch (_a) { Ta = null; }
if (!Ta || Math.abs(Ta.X[1]) > 0.05 || !(Ta.L > 0.3)) return;
var Ua = [], Va = [];
try { Da.solidos(Ha).forEach(function (_a) { _a.poli.forEach(function ($a) { [_a.z0, _a.z1].forEach(function (ab) { var bb = _a.ponto($a[0], $a[1], ab); Ua.push(bb[1]); Va.push([bb[0], bb[2]]); }); }); }); } catch (_a) {}
if (!Ua.length) return;
var Wa = Ta.P0, Xa = [Wa[0] + Ta.X[0] * Ta.L, Wa[1], Wa[2] + Ta.X[2] * Ta.L], Ya = l(Ta.s && Ta.s.larg, 0.1), Za = [-Ta.X[2] * Ya / 2, Ta.X[0] * Ya / 2];
Ca.push({ id: String(Ha.id), tipo: "viga", material: "aco", topo: p(Math.max.apply(null, Ua)), esp: p(Math.max.apply(null, Ua) - Math.min.apply(null, Ua)), poly: [[Wa[0] + Za[0], Wa[2] + Za[1]], [Xa[0] + Za[0], Xa[2] + Za[1]], [Xa[0] - Za[0], Xa[2] - Za[1]], [Wa[0] - Za[0], Wa[2] - Za[1]]], prontaId: Ha.pronta ? String(Ha.pronta) : null, perfil: Ka.perfil && Ka.perfil.cat, caixa: Ha, seg: [[Wa[0], Wa[2]], [Xa[0], Xa[2]]] });
}
});
return Ca;
}
function M(Ba, Ca, Da, Ea, Fa) {
Fa = Fa || {};
var Ga = l(Fa.tolH, 0.05), Ha = l(Fa.tolV, 0.06), Ia = null;
n(Ba).forEach(function (Ja) {
if (Fa.tipos && Fa.tipos.indexOf(Ja.tipo) < 0) return;
if (!J(Ja.poly, Ca, Da, Ga)) return;
if (Ja.furos && Ja.furos.some(function (La) { return La.length >= 3 && G(La, Ca, Da); })) return;
if (Math.abs(Ja.topo - Ea) > Ha) return;
var Ka = function (La) { return La.tipo === "viga" ? 0 : 1; };
if (!Ia || Ka(Ja) > Ka(Ia) || (Ka(Ja) === Ka(Ia) && Math.abs(Ja.topo - Ea) < Math.abs(Ia.topo - Ea))) Ia = Ja;
});
return Ia;
}
function N(Ba, Ca, Da, Ea, Fa) {
Fa = Fa || {};
var Ga = l(Fa.tolH, 0.50), Ha = l(Fa.tolV, 0.10), Ia = null, Ja = Infinity;
n(Ba).forEach(function (Ka) {
if (Math.abs(Ka.topo - Ea) > Ha) return;
if (Ka.furos && Ka.furos.some(function (Ma) { return Ma.length >= 3 && G(Ma, Ca, Da); })) return;
var La = G(Ka.poly, Ca, Da) ? 0 : I(Ka.poly, [Ca, Da]); if (La > Ga) return;
if (La < Ja - 0.02 || (Math.abs(La - Ja) <= 0.02 && Ka.tipo === "viga" && Ia && Ia.tipo !== "viga")) { Ia = Ka; Ja = La; }
});
return Ia ? { el: Ia, dist: p(Ja) } : null;
}
function O(Ba, Ca, Da) {
var Ea = [];
for (var Fa = 0; Fa < Ba.length; Fa++) {
var Ga = Ba[Fa], Ha = Ba[(Fa + 1) % Ba.length], Ia = Ha[0] - Ga[0], Ja = Ha[1] - Ga[1], Ka = Da[0] * Ja - Da[1] * Ia; if (Math.abs(Ka) < 1e-9) continue;
var La = ((Ga[0] - Ca[0]) * Ja - (Ga[1] - Ca[1]) * Ia) / Ka, Ma = ((Ga[0] - Ca[0]) * Da[1] - (Ga[1] - Ca[1]) * Da[0]) / Ka;
if (Ma >= -1e-6 && Ma <= 1 + 1e-6) Ea.push(La);
}
return Ea.sort(function (Na, Oa) { return Na - Oa; });
}
function P(Ba, Ca, Da, Ea) {
Ea = Ea || {};
var Fa = null, Ga = l(Ea.yMax, Da + 12);
n(Ba).forEach(function (Ha) {
if (Ha.tipo === "viga" && !Ea.vigas) return;
if (!(Ha.topo > Da + 0.3 && Ha.topo <= Ga)) return;
var Ia = n(Ca).some(function (Ja) { return G(Ha.poly, Ja[0], Ja[2]); });
if (Ia && (!Fa || Ha.topo < Fa.topo)) Fa = Ha;
});
return Fa;
}
function Q(Ba, Ca, Da, Ea) {
var Fa = null;
n(Ba).forEach(function (Ga) { if (!(Ga.topo < Ea - 0.3)) return; if (!J(Ga.poly, Ca, Da, 0.02)) return; if (!Fa || Ga.topo > Fa.topo) Fa = Ga; });
return Fa;
}
function R(Ba, Ca, Da) { var Ea = []; for (var Fa = 0; Fa <= Da; Fa++) Ea.push([Ba[0] + (Ca[0] - Ba[0]) * Fa / Da, Ba[1], Ba[2] + (Ca[2] - Ba[2]) * Fa / Da]); return Ea; }
function S(Ba) {
Ba = Ba || {};
var Ca = n(Ba.els), Da = l(Ba.H, 0), Ea = l(Ba.base, 0), Fa = Ba.P1, Ga = Ba.P2 || Ba.P1, Ha = Ba.sentido === "desce";
var Ia = n(Ba.niveis).map(function (Za) { return l(Za, NaN); }).filter(m).sort(function (Za, _a) { return Za - _a; });
var Ja = function (Za) { var _a = null; Ia.forEach(function ($a) { if ($a > Za + 0.3 && _a == null) _a = $a; }); return _a; };
var Ka = function (Za) { var _a = null; Ia.forEach(function ($a) { if ($a < Za - 0.3) _a = $a; }); return _a; };
var La, Ma, Na, Oa = null, Pa = null;
if (Ha) {
var Qa = M(Ca, Fa[0], Fa[2], Ea, { tolH: 0.30, tolV: 0.06 });
if (!Qa || Qa.tipo === "viga") { var Ra = null; Ca.forEach(function (Za) { if (Za.tipo === "viga" || !(Za.topo >= Ea - 0.06 && Za.topo <= Ea + 0.60) || !J(Za.poly, Fa[0], Fa[2], 0.30)) return; if (!Ra || Za.topo < Ra.topo) Ra = Za; }); if (Ra) Qa = Ra; }
if (Qa) { Ma = Qa.topo; Oa = Qa; }
if (Da > 0.1) {
if (Ma == null) { var Sa = P(Ca, [Fa], Ea); if (Sa && Math.abs(Sa.topo - Ea - Da) < 0.06) { Oa = Sa; Ma = Sa.topo; } else Ma = Ea + Da; }
La = Ma - Da; Na = "altura digitada (" + s(Da) + ")";
} else {
if (Ma == null) { var Ta = P(Ca, [Fa], Ea); if (Ta) { Oa = Ta; Ma = Ta.topo; } }
if (Ma == null) { var Ua = Ja(Ea); if (Ua != null) Ma = Ua; }
if (Ma == null) return { ok: false, motivo: "De cima: não achei o piso/laje no 1º clique — informe a altura a vencer ou clique na borda do piso de cima." };
var Va = Q(Ca, Ga[0], Ga[2], Ma);
La = Va ? Va.topo : (Ma - Ea > 0.3 ? Ea : (Ka(Ma) != null ? Ka(Ma) : 0));
if (Va) Pa = Va;
Na = (Oa ? "topo lido do " + (Oa.tipo === "laje" ? "laje " : "piso ") + Oa.id : "topo pelo nível da obra") + (Va ? "; pé no " + Va.tipo + " " + Va.id : "");
}
if (!Pa) Pa = M(Ca, Ga[0], Ga[2], La, { tolH: 0.02, tolV: 0.06 });
} else {
La = Ea; Pa = M(Ca, Fa[0], Fa[2], Ea, { tolH: 0.02, tolV: 0.06 });
if (Pa && Pa.tipo !== "viga") La = Pa.topo;
if (Da > 0.1) { Ma = Ea + Da; Na = "altura digitada (" + s(Da) + ")"; var Wa = P(Ca, R(Fa, Ga, 12), Ea); if (Wa && Math.abs(Wa.topo - Ma) < 0.06) Oa = Wa; }
else {
var Xa = P(Ca, R(Fa, Ga, 12), Ea);
if (Xa) { Oa = Xa; Ma = Xa.topo; Na = "chegada lida do " + (Xa.tipo === "laje" ? "laje " : "piso ") + Xa.id; }
else { var Ya = Ja(Ea); if (Ya != null) { Ma = Ya; Na = "chegada pelo nível da obra (" + s(Ya) + ")"; } }
if (Ma == null) return { ok: false, motivo: "De baixo: puxe a linha até o piso/laje de chegada, ou informe a altura a vencer." };
}
}
return { ok: true, yPe: p(La), yTopo: p(Ma), H: p(Ma - La), chegada: Oa, apoioPe: Pa, fonte: Na };
}
function T(Ba, Ca, Da) { var Ea = Ba.sobe, Fa = Ba.pe; return [Fa[0] + Ea[0] * Ca - Ea[1] * Da, Fa[2] + Ea[1] * Ca + Ea[0] * Da]; }
function U() { var Ba = c(), Ca = Ba && Ba.REQ ? Ba.REQ.filter(function (Da) { return Da.id === "iso-altura-livre-escada"; })[0] : null; return { h: Ca ? l(Ca.min, 2.30) : 2.30, ref: Ca ? Ba.ref(Ca.norma, Ca.item) : "ISO 14122-3 (altura livre)", conferir: !Ca || !!Ca.conferir }; }
function V(Ba, Ca, Da, Ea) {
var Fa = [Ca[0] - Ba[0], Ca[1] - Ba[1]], Ga = [Ea[0] - Da[0], Ea[1] - Da[1]], Ha = Fa[0] * Ga[1] - Fa[1] * Ga[0]; if (Math.abs(Ha) < 1e-12) return null;
var Ia = ((Da[0] - Ba[0]) * Ga[1] - (Da[1] - Ba[1]) * Ga[0]) / Ha, Ja = ((Da[0] - Ba[0]) * Fa[1] - (Da[1] - Ba[1]) * Fa[0]) / Ha;
return Ia > 1e-9 && Ia < 1 - 1e-9 && Ja > -1e-9 && Ja < 1 + 1e-9 ? { t: Ia, u: Ja, p: [Ba[0] + Ia * Fa[0], Ba[1] + Ia * Fa[1]] } : null;
}
function W(Ba, Ca) {
var Da = Ba.length, Ea = [];
for (var Fa = 0; Fa < Da; Fa++) { var Ga = Ba[Fa], Ha = Ba[(Fa + 1) % Da]; for (var Ia = 0; Ia < Ca.length; Ia++) { var Ja = V(Ga, Ha, Ca[Ia], Ca[(Ia + 1) % Ca.length]); if (Ja) Ea.push({ i: Fa, t: Ja.t, j: Ia, u: Ja.u, p: Ja.p }); } }
if (Ea.length !== 2) return null;
Ea.sort(function (Za, _a) { return Za.i - _a.i || Za.t - _a.t; });
var Ka = Ea[0], La = Ea[1], Ma = G(Ca, (Ba[Ka.i][0] + Ka.p[0]) / 2, (Ba[Ka.i][1] + Ka.p[1]) / 2);
var Na = Ma ? La : Ka, Oa = Ma ? Ka : La, Pa = [], Qa;
Pa.push(Oa.p); Qa = (Oa.i + 1) % Da; var Ra = 0;
while (Ra++ < Da + 2) { Pa.push(Ba[Qa]); if (Qa === Na.i) break; Qa = (Qa + 1) % Da; }
Pa.push(Na.p);
var Sa = Ca.length, Ta = function (Za) { var _a = [], $a = Za > 0 ? (Na.j + 1) % Sa : Na.j, ab = 0; while (ab++ < Sa + 1) { if ($a === (Za > 0 ? (Oa.j + 1) % Sa : Oa.j)) break; _a.push(Ca[$a]); $a = ($a + Za + Sa) % Sa; } return _a; };
var Ua = Ta(1), Va = Ta(-1), Wa = Ua.every(function (Za) { return G(Ba, Za[0], Za[1]); }), Xa = Wa && Ua.length ? Ua : Va;
if (Na.j === Oa.j && !Ua.length) Xa = [];
Pa = Pa.concat(Xa);
var Ya = []; Pa.forEach(function (Za) { var _a = Ya[Ya.length - 1]; if (!_a || Math.hypot(Za[0] - _a[0], Za[1] - _a[1]) > 1e-6) Ya.push([p(Za[0]), p(Za[1])]); });
if (Ya.length > 2 && Math.hypot(Ya[0][0] - Ya[Ya.length - 1][0], Ya[0][1] - Ya[Ya.length - 1][1]) < 1e-6) Ya.pop();
return Ya.length >= 4 ? Ya : null;
}
function X(Ba, Ca) {
var Da = Ba.slice();
for (var Ea = 0; Ea < Ca.length && Da.length; Ea++) {
var Fa = Ca[Ea], Ga = Ca[(Ea + 1) % Ca.length], Ha = Da; Da = [];
var Ia = function (Pa) { return (Ga[0] - Fa[0]) * (Pa[1] - Fa[1]) - (Ga[1] - Fa[1]) * (Pa[0] - Fa[0]); };
for (var Ja = 0; Ja < Ha.length; Ja++) {
var Ka = Ha[Ja], La = Ha[(Ja + 1) % Ha.length], Ma = Ia(Ka), Na = Ia(La);
if (Ma >= 0) Da.push(Ka);
if ((Ma >= 0) !== (Na >= 0)) { var Oa = Ma / (Ma - Na); Da.push([Ka[0] + (La[0] - Ka[0]) * Oa, Ka[1] + (La[1] - Ka[1]) * Oa]); }
}
}
return Da;
}
function Y(Ba, Ca, Da, Ea) {
var Fa = Ca - Da - Ea, Ga = 0, Ha = 0, Ia = 0, Ja = Ba.e, Ka = Ba.p, La = n(Ba.lances), Ma = l(Ba.Lp, 0.8);
if (Fa < 0) return 0;
for (var Na = 0; Na < La.length; Na++) {
var Oa = La[Na], Pa = (Oa - 1) * Ka, Qa = Ha + Ja, Ra = Ha + Oa * Ja;
if (Qa > Fa) return Ga;
if (Ra > Fa) return Ga + (Fa - Qa) * Ka / Ja;
Ga += Pa; Ha += Oa * Ja; Ia = Ga;
if (Na < La.length - 1) { if (Ha > Fa) return Ga; Ga += Ma; Ia = Ga; }
}
return Ia;
}
function Z(Ba) {
Ba = Ba || {};
var Ca = Ba.geo, Da = Ba.el; if (!Ca || !Ca.ok || !Ca.pe || !Da) return { ok: true, precisa: false, motivo: "sem piso/laje de chegada" };
var Ea = Ca.ajuste, Fa = l(Ba.largura, 0.8), Ga = l(Ba.bLong, 0.06), Ha = l(Ba.folga, 0.10), Ia = U(), Ja = l(Ba.hLivre, Ia.h);
var Ka = Ea.e / Ea.p, La = l(Da.esp, 0.15), Ma = Ea.projecao;
var Na = Y(Ea, Ea.H, La, Ja), Oa = Math.min(Ma, Ma - Na + Ha), Pa = Ma - Oa, Qa = Fa / 2 + Ga + Ha; void Ka;
var Ra = [T(Ca, Pa, -Qa), T(Ca, Ma, -Qa), T(Ca, Ma, Qa), T(Ca, Pa, Qa)];
if (F(Ra) < 0) Ra.reverse();
var Sa = Da.poly.slice(); if (F(Sa) < 0) Sa.reverse();
var Ta = Math.abs(F(X(Sa, Ra)));
if (Ta < 0.02 * Math.abs(F(Ra)) + 1e-6) return { ok: true, precisa: false, motivo: "a escada chega pela borda do " + (Da.tipo === "laje" ? "laje" : "piso") + " — não precisa de abertura" };
var Ua = Ra.filter(function (_a) { return G(Sa, _a[0], _a[1]) && I(Sa, _a) > 1e-4; }).length;
var Va = { ok: true, precisa: true, el: Da.id, tipo: Da.tipo, poly: Ra.map(function (_a) { return [p(_a[0]), p(_a[1])]; }), comprimento: p(Oa), largura: p(2 * Qa), area: p(Oa * 2 * Qa), hLivre: Ja, hLivreRef: Ia.ref, conferir: Ia.conferir,
texto: "Abertura de " + s(Oa) + " × " + s(2 * Qa) + " no " + (Da.tipo === "laje" ? "laje" : "piso") + " " + Da.id + ": a escada + " + r(Ha) + " de folga de cada lado; comprimento até a altura livre de " + s(Ja) + " passar sob a " + (Da.tipo === "laje" ? "laje" : "chapa") + " pelo perfil real da escada (lances e patamares) (" + Ia.ref + (Ia.conferir ? " — conferir" : "") + ")", uAlturaLivre: p(Na) };
if (Ua === 4) { Va.modo = "furo"; }
else { var Wa = W(Sa, Ra); if (!Wa) return { ok: false, precisa: true, motivo: "A abertura cruza a borda do " + (Da.tipo === "laje" ? "laje" : "piso") + " mais de uma vez: recorte o contorno à mão.", poly: Va.poly }; Va.modo = "recorte"; Va.contornoNovo = Wa; }
var Xa = function (_a, $a) { var ab = T(Ca, _a[0], _a[1]), bb = T(Ca, $a[0], $a[1]); return [ab, bb]; };
var Ya = function (_a) {
var $a = _a[0], ab = _a[1], bb = ab[0] - $a[0], cb = ab[1] - $a[1], db = Math.sqrt(bb * bb + cb * cb); if (db < 1e-6) return [];
var eb = [bb / db, cb / db], fb = [0].concat(O(Sa, $a, eb).filter(function (lb) { return lb > 1e-6 && lb < db - 1e-6; })).concat([db]), gb = [];
for (var hb = 0; hb + 1 < fb.length; hb++) { var ib = (fb[hb] + fb[hb + 1]) / 2, jb = $a[0] + eb[0] * ib, kb = $a[1] + eb[1] * ib; if ((G(Sa, jb, kb) || I(Sa, [jb, kb]) < 0.02) && fb[hb + 1] - fb[hb] > 0.10) gb.push([[$a[0] + eb[0] * fb[hb], $a[1] + eb[1] * fb[hb]], [$a[0] + eb[0] * fb[hb + 1], $a[1] + eb[1] * fb[hb + 1]]]); }
return gb;
};
var Za = []; [Xa([Ma, -Qa], [Pa, -Qa]), Xa([Pa, -Qa], [Pa, Qa]), Xa([Pa, Qa], [Ma, Qa])].forEach(function (_a) { Za = Za.concat(Ya(_a)); });
Va.guarda = Za.map(function (_a) { return [[p(_a[0][0]), p(_a[0][1])], [p(_a[1][0]), p(_a[1][1])]]; });
return Va;
}
var _ = { g: 1.25, q: 1.50 };
function $(Ba) {
Ba = Ba || {};
var Ca = c(), Da = j() && j().completo ? j().completo(Ba.perfil) : null, Ea = Math.atan(l(Ba.e, 0.2) / l(Ba.p, 0.25)), Fa = Math.cos(Ea), Ga = Math.sin(Ea);
var Ha = l(Ba.largura, 0.8), Ia = l(Ba.Lh, 3), Ja = l(Ba.gPiso, 0.6), Ka = l(Ba.q, 2.5), La = Da ? Da.massa * 9.81 / 1000 : 0.2, Ma = 0.25, Na = Da && Da.bf ? Da.bf / 1000 : 0.06;
var Oa = Ja * Ha / 2 + La / Fa + Ma, Pa = Ka * Ha / 2, Qa = _.g * Oa + _.q * Pa, Ra = Qa * Ia, Sa = (Oa + Pa) * Ia, Ta = Oa * Ia * Fa * Fa / 2;
var Ua = Ca && Ca.forcaGuarda ? Ca.forcaGuarda(Ba.usoGuarda || "industrial") : { f: 2.0, altura: 1.1, ref: "NBR 6120:2019, Tabela 12" };
var Va = Ia / Fa, Wa = (Ua.altura || 1.1), Xa = Ha + Na, Ya = _.q * Ua.f * Va / 2, Za = Ya * Wa / Xa;
var _a = Ba.fixPe === "apoiada", $a = Ba.fixTopo === "apoiada";
function ab(bb, cb) {
if (bb) return { V: Ra / 2 + Za, Nt: Math.max(0, Za - Ta), dV: Za, Vg: Ta, H: 0, Vt: 0, hip: "apoio simples (móvel): V = wd·Lh/2 + o binário do guarda-corpo; sem horizontal — a horizontal vai para a outra ponta" };
var db = Ra * (1 - Fa * Fa / 2), eb = cb ? 0 : Ra * Ga * Fa / 2, fb = cb ? 2 * Ya : Ya;
if (cb) eb += 2 * Ya * (Ia / 2) / Xa;
return { V: db + Za, Nt: Math.max(0, Za - Ta), dV: Za, Vg: Ta, H: Math.sqrt(eb * eb + fb * fb), Hl: eb, Vt: fb, hip: cb ? "ponta FIXA com a outra apoiada: V pela envoltória + o binário; a força do guarda-corpo das duas pontas e o giro em planta aqui" : "envoltória das duas hipóteses (pé fixo ou topo fixo, a outra móvel na perpendicular) + o binário do guarda-corpo" };
}
return { ok: true, alfa: Ea / t, wG: Oa, wQ: Pa, wd: Qa, Wd: Ra, Wk: Sa, Lh: Ia, Lg: Va, guarda: Ua, Ht: Ya, dV: Za, Vg: Ta, pe: ab(_a, $a), topo: ab($a, _a), mecanismo: _a && $a,
passos: [
{ rotulo: "Cargas por metro horizontal, por longarina", formula: "g = gpiso·W/2 + pp/cos α + guarda-corpo (0,25 kN/m); q·W/2 (" + (Ca ? Ca.ref("nbr6120", "Tabela 10") : "NBR 6120:2019, Tabela 10") + ")", valor: "g = " + q(Oa, 3) + " kN/m; q = " + q(Pa, 3) + " kN/m; wd = 1,25·g + 1,50·q = " + q(Qa, 3) + " kN/m" },
{ rotulo: "Carga do lance", formula: "Wd = wd·Lh", valor: q(Ra, 2) + " kN (Lh = " + s(Ia) + ", α = " + q(Ea / t, 1) + "°)" },
{ rotulo: "Força do guarda-corpo (" + Ua.ref + ")", formula: "1,5·f·(Lh/cos α)/2 por ponta (transversal, sem ψ0 — a favor); binário a " + q(Wa, 2) + " m: ΔV = H·h/(W + bf)", valor: q(Ya, 2) + " kN; ΔV = ±" + q(Za, 2) + " kN (tração líquida " + q(Math.max(0, Za - Ta), 2) + " kN contra o menor permanente " + q(Ta, 2) + " kN = g·Lh·cos²α/2, γ = 1,0)" }] };
}
var aa = ["HSS50.8X50.8X4.8", "HSS63.5X63.5X4.8", "HSS76.2X76.2X6.4", "HSS101.6X101.6X6.4", "HSS127X127X6.4", "HSS152.4X152.4X6.4"];
function ba(Ba, Ca, Da, Ea) {
var Fa = h(), Ga = j(), Ha = i(), Ia = Ha ? Ha.aco(Da || "ASTM A36") : null; Ia = Ia || { fy: 250, fu: 400 };
if (!Fa || !Ga) return { ok: false, motivo: "js/acodim8800.js não carregou" };
for (var Ja = Math.max(0, Math.round(l(Ea, 0))); Ja < aa.length; Ja++) {
var Ka = Ga.completo(aa[Ja]); if (!Ka || !(Ka.A > 0)) continue;
var La = []; for (var Ma = 0; Ma <= 4; Ma++) La.push({ x: Ca * Ma / 4, N: -Ba, Vy: 0, Mz: 0, comb: "ELU" });
var Na = null; try { Na = Fa.verificarBarra({ secao: Ka, aco: Ia, L: Ca, estacoes: La, flambagem: { Lx: Ca, Ly: Ca, Lz: Ca }, travamentos: { mais: [], menos: [] }, papel: "pilar" }); } catch (Ta) { Na = null; }
if (!Na || !n(Na.verificacoes).length) continue;
var Oa = Na.verificacoes.reduce(function (Ta, Ua) { return Math.max(Ta, ea(Ua)); }, 0);
var Pa = Math.min(l(Ka.Ix, Infinity), l(Ka.Iy, Infinity)), Qa = isFinite(Pa) && Ka.A > 0 ? Math.sqrt(Pa / Ka.A) : null, Ra = Qa ? Ca * 1000 / Qa : null;
if (Ra != null && Ra > 200 + 1e-9) continue;
var Sa = Na.verificacoes.slice(); if (Ra != null) Sa.push({ nome: "Esbeltez KL/r", item: "NBR 8800:2008, 5.3.4.1 (KL/r ≤ 200; na 2024, 5.3.7 — o OrçaPRO adota como exigência)", passos: [{ rotulo: "KL/r", formula: "K = 1; r = √(I/A)", valor: q(Ra, 0) + " ≤ 200" }], resistencia: 200, solicitante: Ra, unidade: "", razao: Ra / 200 });
if (Oa <= 1 + 1e-9) return { ok: true, perfil: aa[Ja], s: Ka, razao: Oa, lambda: Ra, verificacoes: Sa };
}
return { ok: false, motivo: "nenhum pilarete de " + aa[0] + " a " + aa[aa.length - 1] + " passa com N = " + q(Ba, 1) + " kN em " + s(Ca) };
}
function ca(Ba, Ca, Da, Ea, Fa, Ga) { return { nome: Ba, item: Ca, passos: Da, resistencia: Ea, solicitante: Fa, unidade: Ga == null ? "kN" : Ga, razao: Ea > 0 ? Fa / Ea : (Fa > 0 ? Infinity : 0), ok: !(Ea > 0 ? Fa / Ea > 1 + 1e-9 : Fa > 0) }; }
function da(Ba, Ca, Da) { return { rotulo: Ba, formula: Ca || "", valor: Da }; }
function ea(Ba) { var Ca = Ba ? Ba.razao : null; if (typeof Ca === "number" && isFinite(Ca)) return Ca; return Ba && Ba.info ? 0 : 9.99; }
var fa = "falta o fck do concreto da fundação: ancoragem do chumbador por aderência não verificada";
function ga(Ba) {
Ba = Ba || {}; var Ca = l(Ba.fck, 0);
return { fck: Ca > 0 ? Ca : 25, referencia: !(Ca > 0) || !!Ba.referencia || Ba.fckInformado === false };
}
var ha = "falta o fck do piso/fundação: pressão de contato não verificada";
function ia(Ba, Ca, Da, Ea, Fa, Ga) {
if (!Ea.referencia && !n(Da && Da.pendenciasPlaca).length) return false;
var Ha = Da && Da.dimensoes && Da.dimensoes.chumbadores ? Da.dimensoes.chumbadores.ancoragem : null;
Ba.naoVerificados.push("A CONFIRMAR: " + Ca + " — " + (Ga ? ha + " (calculada com fck = " + q(Ea.fck, 0) + " MPa de referência)" : fa + (Ha ? " (os " + q(Ha, 0) + " mm de ancoragem saíram com fck = " + q(Ea.fck, 0) + " MPa de referência)" : "")) + "; informe o fck do concreto " + (Fa || "do piso/laje") + " (CRÍTICO)");
Ba.aConfirmar = Ga ? "fck do concreto do piso/fundação (pressão de contato sob a chapa de apoio)" : "fck do concreto da fundação (ancoragem do chumbador por aderência)";
return true;
}
function ja(Ba, Ca) { var Da = ea(Ba), Ea = o(Ba); Ea.razao = Da; if (!(typeof Ba.razao === "number" && isFinite(Ba.razao)) && !Ba.info) { Ea.naoFinita = true; Ea.nome = Ca + " (razão não finita — fora do concreto/da borda: FALHA)"; } else Ea.nome = Ca; Ea.ok = !!Ba.info || Da <= 1 + 1e-9; return Ea; }
var ka = { soldada: "SOLDADA", parafusada: "PARAFUSADA", ancorada: "ANCORADA", apoiada: "APOIADA", pes: "BASE DO PÉ DE APOIO" };
function la(Ba) {
Ba = Ba || {};
var Ca = function (Da, Ea) { if (!Da) return Ea ? "apoiada" : "ancorada"; return Da.material === "aco" ? "parafusada" : "ancorada"; };
return { pe: Ca(Ba.apoioPe, false), topo: Ca(Ba.chegada, true), motivoPe: Ba.apoioPe ? (Ba.apoioPe.material === "aco" ? "aço embaixo (" + Ba.apoioPe.tipo + " " + Ba.apoioPe.id + ") → parafusada" : "concreto embaixo (" + Ba.apoioPe.tipo + " " + Ba.apoioPe.id + ") → ancorada") : "sem elemento desenhado embaixo: piso de concreto → ancorada",
motivoTopo: Ba.chegada ? (Ba.chegada.material === "aco" ? "aço em cima (" + Ba.chegada.tipo + " " + Ba.chegada.id + ") → parafusada" : "concreto em cima (" + Ba.chegada.tipo + " " + Ba.chegada.id + ") → ancorada") : "nada em cima para fixar → apoiada (pés de apoio no topo)" };
}
function ma(Ba, Ca, Da, Ea, Fa, Ga) {
var Ha = i(), Ia = Ha && Ha.GAMA ? Ha.GAMA.a1 : 1.10, Ja = l(Ca.b, 100), Ka = Ja, La = l(Ca.braco, 0.1), Ma = Da * La, Na = Ea, Oa = 0;
var Pa = function (Sa, Ta) { var Ua = Sa * Ta * Ta / 4 * Fa.fy / Ia / 1e6, Va = 0.6 * Fa.fy * Sa * Ta / Ia / 1000; return Ua >= Ma && Math.sqrt(Math.pow(Ma / Ua, 2) + Math.pow(Da / Va, 2)) <= 1; };
var Qa = [], Ra; for (Ra = Ja; Ra <= Math.max(Ja, l(Ga, Ja)) + 1e-9; Ra += 25) Qa.push(Ra);
if (!Qa.some(function (Sa) { Ka = Sa; Na = Ea; return Pa(Sa, Ea); })) { Ka = Ja; [12.5, 16, 19, 22.4, 25, 31.5].some(function (Sa) { if (Sa < Ea - 1e-9) return false; Na = Sa; return Pa(Ja, Sa); }); }
Oa = Ka * Na * Na / 4 * Fa.fy / Ia / 1e6;
Ca.t = Na; Ca.b = Ka;
return ca(Ba + " — chapa de extensão à flexão (" + q(Ka, 0) + " × " + q(Na, 1) + " mm, balanço " + r(La) + ")", f() + ", 5.4 (seção retangular cheia: Z = b·t²/4)", [da("Momento", "M = V·braço", q(Ma, 3) + " kN·m"), da("Resistência", "Z·fy/γa1", q(Oa, 3) + " kN·m")], Oa, Ma, "kN·m");
}
var na = { L: 150, h: 150, t: 9.5 };
function oa(Ba, Ca, Da, Ea) {
var Fa = 0, Ga = 0, Ha = 0; Ba.forEach(function (Ka) { var La = Math.hypot(Ka[2] - Ka[0], Ka[3] - Ka[1]); Fa += La; Ga += La * (Ka[0] + Ka[2]) / 2; Ha += La * (Ka[1] + Ka[3]) / 2; }); Ga /= Fa; Ha /= Fa;
var Ia = 0; Ba.forEach(function (Ka) { var La = Math.hypot(Ka[2] - Ka[0], Ka[3] - Ka[1]), Ma = (Ka[0] + Ka[2]) / 2 - Ga, Na = (Ka[1] + Ka[3]) / 2 - Ha; Ia += La * La * La / 12 + La * (Ma * Ma + Na * Na); });
var Ja = 0; Ba.forEach(function (Ka) { [[Ka[0], Ka[1]], [Ka[2], Ka[3]]].forEach(function (La) { var Ma = La[0] - Ga, Na = La[1] - Ha, Oa = Ca / Fa - Ea * Na / Ia, Pa = Da / Fa + Ea * Ma / Ia; Ja = Math.max(Ja, Math.sqrt(Oa * Oa + Pa * Pa)); }); });
return { Lt: Fa, f: Ja };
}
function pa(Ba, Ca, Da, Ea, Fa, Ga, Ha, Ia) {
var Ja = d(), Ka = [], La = Math.tan(Fa), Ma = Math.max(Ja.pernaMinima(Math.max(na.t, l(Ea.tw, 5))), 5), Na, Oa, Pa, Qa = Da;
var Ra = Math.min(na.h, Ea.d / Math.cos(Fa) - 10), Sa = Math.min(na.L, na.h / Math.max(La, 0.2)), Ta = [[-Sa, -Sa * La, 0, 0], [-Sa, -Ra, 0, -Ra]];
var Ua = Ca * (na.L / 2) + Qa * 0;
var Va = i(), Wa = Va && Va.GAMA ? Va.GAMA.a1 : 1.10, Xa = Math.max(Ma, Math.floor(na.t - 1.5)), Ya = 0.6 * Ga.fy * l(Ea.tw, 5) / Wa / 1000;
var Za = function (db) { return Math.min(Ja.soldaFilete(db, 1, Ha, Ga.fy), Ya); };
Pa = oa(Ta, Qa, Ca, Ua);
for (Oa = Ma; Oa < Xa; Oa++) { if (Za(Oa) >= Pa.f) break; }
Na = Za(Oa);
Ka.push(ca(Ba + " — solda da chapa de ligação na alma da longarina (filete " + Oa + " mm, " + q(Pa.Lt, 0) + " mm de cordão)", f() + ", 6.2.5 e Tabela 10 — grupo de solda pelo método da linha (cisalhamento direto + momento)", [da("Cordões", "na linha do topo da longarina (" + q(Sa / Math.cos(Fa), 0) + " mm) + na borda de baixo da chapa, sobre a alma (" + q(Sa, 0) + " mm)", q(Pa.Lt, 0) + " mm"), da("Força no ponto mais solicitado", "√((H/L − M·y/J)² + (V/L + M·x/J)²), M = V·" + q(na.L / 2, 0) + " mm", q(Pa.f * 1000, 0) + " N/mm"), da("Resistência por mm", "mín(0,60·0,707·a·fw/γw2; 0,60·a·fy/γa1; alma 0,60·fy·tw/γa1), a ≤ " + Xa + " mm na borda da chapa", q(Na * 1000, 0) + " N/mm")], Na * 1000, Pa.f * 1000, "N/mm"));
var _a = Math.max(20, Math.min(na.L, l(Ia, na.L))), $a = 2 * _a, ab = Ma, bb = Ja.soldaFilete(ab, $a, Ha, Ga.fy), cb = Math.sqrt(Ca * Ca + Qa * Qa);
while (bb < cb && ab < Xa) { ab++; bb = Ja.soldaFilete(ab, $a, Ha, Ga.fy); }
Ka.push(ca(Ba + " — solda da chapa de ligação embaixo da chapa horizontal (filete " + ab + " mm dos dois lados)", f() + ", 6.2.5", [da("Cordão", "2 × " + q(_a, 0) + " mm (o trecho da chapa de ligação embaixo da chapa horizontal)", q($a, 0) + " mm"), da("Resultante", "√(V² + H²)", q(cb, 2) + " kN")], bb, cb));
return { verificacoes: Ka, gusset: { L: na.L, h: na.h, t: na.t, a: Oa, a2: ab, Lsob: _a } };
}
function qa(Ba, Ca, Da, Ea, Fa, Ga) {
var Ha = i(), Ia = Ha && Ha.GAMA ? Ha.GAMA.a1 : 1.10, Ja = Ga.fy, Ka = Ca * Da * Da / 4 * Ja / Ia / 1e6, La = 0.6 * Ja * Ca * Da / Ia / 1000;
var Ma = Math.sqrt(Math.pow(Fa / Ka, 2) + Math.pow(Ea / La, 2));
return ca(Ba + " — junta de topo chapa de extensão × placa (penetração total, " + q(Ca, 0) + " × " + q(Da, 1) + " mm)", f() + ", 6.2.5 e Tabela 8 (penetração total: a resistência do metal-base — seção retangular cheia)", [da("Momento e cortante na junta", "M = V·braço", "M = " + q(Fa, 3) + " kN·m; V = " + q(Ea, 2) + " kN"), da("Resistências", "MRd = b·t²·fy/(4·γa1); VRd = 0,6·fy·b·t/γa1", q(Ka, 3) + " kN·m; " + q(La, 1) + " kN"), da("Interação", "√((M/MRd)² + (V/VRd)²)", q(Ma, 3))], 1, Ma, "");
}
function ra(Ba, Ca, Da, Ea) {
Ba = Ba || {}; var Fa = e(); if (!Fa || !Ca) return {};
var Ga = l(Da && Da[0], 1), Ha = l(Da && Da[1], 0), Ia = Math.sqrt(Ga * Ga + Ha * Ha) || 1; Ga /= Ia; Ha /= Ia;
var Ja = null, Ka = "";
if (n(Ba.poly).length >= 3) {
Ja = Ba.poly.map(function (Ua) { return [l(Ua[0], 0), l(Ua[1], 0)]; }); if (F(Ja) < 0) Ja.reverse();
n(Ba.furos).forEach(function (Ua) {
Ua = n(Ua).map(function (fb) { return [l(fb[0], 0), l(fb[1], 0)]; }); if (Ua.length < 3) return; if (F(Ua) < 0) Ua.reverse();
var Va = null;
for (var Wa = 0; Wa < Ua.length; Wa++) { var Xa = Ua[Wa], Ya = Ua[(Wa + 1) % Ua.length], Za = Ya[0] - Xa[0], _a = Ya[1] - Xa[1], $a = Math.sqrt(Za * Za + _a * _a); if ($a < 1e-6) continue; var ab = ((Ca[0] - Xa[0]) * _a - (Ca[2] - Xa[1]) * Za) / $a; if (ab > 0 && (!Va || ab > Va.d)) Va = { a: Xa, b: Ya, d: ab, n: [_a / $a, -Za / $a], t: [Za / $a, _a / $a] }; }
if (!Va || Va.d > 20) return;
var bb = [Va.a[0] - Va.t[0] * 100, Va.a[1] - Va.t[1] * 100], cb = [Va.a[0] + Va.t[0] * 100, Va.a[1] + Va.t[1] * 100];
var db = [bb, cb, [cb[0] + Va.n[0] * 100, cb[1] + Va.n[1] * 100], [bb[0] + Va.n[0] * 100, bb[1] + Va.n[1] * 100]]; if (F(db) < 0) db.reverse();
var eb = X(Ja, db); if (eb.length >= 3) { Ja = eb; Ka = "o furo da laje a " + q(Va.d, 2) + " m do ponto da placa entra como borda"; }
});
} else if (l(Ba.borda, 0) > 0) {
var La = l(Ba.borda, 0); Ja = [[Ca[0] - La, Ca[2] - La], [Ca[0] + La, Ca[2] - La], [Ca[0] + La, Ca[2] + La], [Ca[0] - La, Ca[2] + La]];
Ka = "borda do concreto a " + q(La, 2) + " m da placa em todas as direções (valor informado, a favor)";
}
if (Ja && Ba.chegada && Ba.chegada.P && Ba.chegada.n) {
var Ma = Ba.chegada.P, Na = Ba.chegada.n, Oa = [-Na[1], Na[0]], Pa = [Ma[0] - Oa[0] * 100, Ma[2] - Oa[1] * 100], Qa = [Ma[0] + Oa[0] * 100, Ma[2] + Oa[1] * 100];
var Ra = [Pa, Qa, [Qa[0] + Na[0] * 100, Qa[1] + Na[1] * 100], [Pa[0] + Na[0] * 100, Pa[1] + Na[1] * 100]]; if (F(Ra) < 0) Ra.reverse();
var Sa = X(Ja, Ra); if (Sa.length >= 3) Ja = Sa; else Ja = null;
}
if (!Ja) return {};
var Ta = Fa.suporteLocal({ poligonoTopo: Ja }, Ca, [Ga, Ha]);
return { mundo: Ja, local: Ta, texto: Ka };
}
function sa(Ba) {
Ba = Ba || {};
var Ca = { verificacoes: [], naoVerificados: [], avisos: [], desenho: null, resumo: "" }, Da = Ba.modo, Ea = Ba.R || { V: 0, H: 0 }, Fa = Ba.rotulo || ((Ba.ponta === "topo" ? "Topo" : "Pé") + " da escada — " + (ka[Da] || Da));
var Ga = d(), Ha = i(), Ia = Ba.longarina || { d: 203, bf: 57, tw: 5.6, tf: 9.9 }, Ja = l(Ba.alfa, 40) * t, Ka = l(Ea.V, 0), La = l(Ea.H, 0);
var Ma = Ha ? Ha.aco("ASTM A36") : null; Ma = Ma || { fy: 250, fu: 400 };
var Na = Ha && Ha.ELETRODOS ? Ha.ELETRODOS.filter(function (Hb) { return Hb.id === "E70XX"; })[0] : null, Oa = Na ? Na.fw : 485;
Ca.verificacoes.push({ nome: Fa + " — esforços por longarina (ELU)", item: "NBR 6120:2019, Tabela 10 (escadas) e Tabela 12 (guarda-corpo); " + f() + ", Tabela 1 (γ — expressão da 2008)", passos: [da("Hipótese", "", Ea.hip || "—"), da("Esforços", "V (vertical, compressão no apoio); H (horizontal: longitudinal + guarda-corpo)", "V = " + q(Ka, 2) + " kN; H = " + q(La, 2) + " kN")], razao: 0, ok: true, info: true });
if (!Ga) { Ca.naoVerificados.push("não verificado: " + Fa + " — js/acoligcalc.js não carregou (CRÍTICO)"); return Ca; }
var Pa = Ba.ponta === "topo" ? Ia.d : Ia.d / Math.max(0.2, Math.sin(Ja)), Qa = Ia.bf;
function Ra(Hb) {
var Ib = 2 * Pa + 2 * Qa, Jb = Math.min(l(Ia.tw, 5), 12.5), Kb = Math.max(Ga.pernaMinima(Math.max(Jb, 9.5)), 4), Lb = 0;
for (; Kb <= 8; Kb++) { Lb = Ga.soldaFilete(Kb, Ib, Oa, Ma.fy); if (Lb >= Hb) break; }
Kb = Math.min(Kb, 8); Lb = Ga.soldaFilete(Kb, Ib, Oa, Ma.fy);
return { a: Kb, Lw: Ib, v: ca(Fa + " — solda da longarina na chapa (filete " + Kb + " mm no contorno)", f() + ", 6.2.5 e Tabela 10 (perna mínima)", [da("Cordão", "contorno da pegada: 2·(d' + bf)", q(Ib, 0) + " mm (d' = " + q(Pa, 0) + " mm)"), da("Resistência", "mín(0,60·0,707·a·L·fw/γw2; 0,60·a·L·fy/γa1)", q(Lb, 1) + " kN"), da("Solicitação", "√(V² + H²)", q(Hb, 2) + " kN")], Lb, Hb) };
}
var Sa = Math.sqrt(Ka * Ka + La * La);
if (Da === "soldada") {
var Ta = Ra(Sa);
Ca.verificacoes.push(Ta.v);
Ca.naoVerificados.push("não verificado: o elemento de aço onde a escada é soldada (alma/mesa da viga ou chapa do piso — forças localizadas)");
Ca.desenho = { modo: Da, chapa: null, solda: Ta.a, Lw: Ta.Lw };
Ca.resumo = "soldada: filete " + Ta.a + " mm no contorno da longarina (E70XX)";
return Ca;
}
if (Da === "parafusada") {
var Ua = Ha && Ha.GAMA ? Ha.GAMA.a2 : 1.35, Va = null, Wa = l(Ba.suporteT, 0) > 0 ? l(Ba.suporteT, 0) : null;
[["M12", 12], ["M16", 16], ["M20", 20]].some(function (Hb) {
return [2, 4].some(function (Ib) {
return [9.5, 12.5, 16].some(function (Jb) {
var Kb = Hb[1], Lb = Ga.parafusoCisal(Kb, 825, true), Mb = Math.max(1.75 * Kb, 30), Nb = Mb - Ga.furoPadrao(Kb) / 2;
var Ob = Ga.pressaoContato(Kb, Jb, Ma.fu, Nb), Pb = Wa ? Ga.pressaoContato(Kb, Wa, Ma.fu, Nb) : Infinity, Qb = La / Ib, Rb = l(Ba.braco, 0), Sb = (Pa + 2 * Mb) / 1000;
var Tb = l(Ea.Nt, 0) + (Ba.ponta !== "topo" && Rb > 0 && Sb > 0 ? 2 * Ka * Rb / Sb : 0), Ub = Tb / Ib, Vb = Ga.parafusoTracao(Kb, 825);
var Wb = [ca(Fa + " — parafusos ao cisalhamento (" + Ib + " × " + Hb[0] + " 8.8)", f() + ", 6.3.3.2 (Fv,Rd = " + g() + "·Ab·fub/γa2, rosca no plano)", [da("Fv,Rd", g() + "·Ab·825/" + q(Ua, 2), q(Lb, 1) + " kN"), da("Fv,Sd por parafuso", "H/n", q(Qb, 2) + " kN")], Lb, Qb),
ca(Fa + " — pressão de contato na chapa (t = " + q(Jb, 1) + " mm)", f() + ", 6.3.3.3 (1,2·lf·t·fu ≤ 2,4·d·t·fu)/γa2", [da("lf", "e1 − furo/2", q(Nb, 1) + " mm"), da("Fc,Rd", "", q(Ob, 1) + " kN")], Ob, Qb)];
if (Wa) Wb.push(ca(Fa + " — pressão de contato no apoio de aço (t = " + q(Wa, 1) + " mm)", f() + ", 6.3.3.3", [da("Fc,Rd", "", q(Pb, 1) + " kN")], Pb, Qb));
if (Tb > 0) Wb.push(ca(Fa + " — parafusos: tração do binário + cisalhamento", "NBR 8800:2008, 6.3.3.1 e 6.3.3.4", [da("Ft,Sd por parafuso", "Nt/n", q(Ub, 2) + " kN (Ft,Rd = " + q(Vb, 1) + " kN)"), da("(Ft,Sd/Ft,Rd)² + (Fv,Sd/Fv,Rd)²", "", q(Math.pow(Ub / Vb, 2) + Math.pow(Qb / Lb, 2), 3))], 1, Math.pow(Ub / Vb, 2) + Math.pow(Qb / Lb, 2), ""));
if (Wb.every(function (Xb) { return Xb.ok; })) { Va = { pf: Hb, nb: Ib, t: Jb, vs: Wb, e1: Mb }; return true; }
return false;
});
});
});
if (!Va) { Ca.verificacoes.push(ca(Fa + " — parafusos", f() + ", 6.3", [da("Nenhum arranjo até 4 × M20 com chapa de 16 mm passa", "", "H = " + q(La, 2) + " kN")], 1, 2, "")); return Ca; }
Ca.verificacoes = Ca.verificacoes.concat(Va.vs);
var Xa = Ra(Sa), Ya = null;
var Za = Math.ceil((Qa + 2 * Math.max(Va.e1, 35) + (Va.nb > 2 ? 0 : 0)) / 10) * 10, _a = Math.ceil((Pa + 2 * 2 * Va.e1) / 10) * 10;
if (Ba.ponta === "topo") { Ya = pa(Fa, Ka, La, Ia, Ja, Ma, Oa, Za / 2); Ca.verificacoes = Ca.verificacoes.concat(Ya.verificacoes); }
else Ca.verificacoes.push(Xa.v);
if (Ba.extensao) Ca.verificacoes.push(ma(Fa, Ba.extensao, Ka, Va.t, Ma));
if (Ba.semViga) Ca.naoVerificados.push("não verificado: " + Fa + " — a chapa aparafusada fica sobre GRADE/chapa de piso sem viga embaixo (o parafuso não pega em grade): ponha a chegada sobre uma viga do piso (CRÍTICO)");
if (!Wa) Ca.naoVerificados.push("não verificado: pressão de contato no apoio de aço (espessura da mesa/chapa embaixo não identificada)");
Ca.naoVerificados.push("não verificado: o elemento de aço onde a chapa aparafusa (flexão local da mesa / da chapa do piso)");
Ca.desenho = { modo: Da, chapa: { B: Za, L: _a, t: Va.t }, parafusos: { n: Va.nb, id: Va.pf[0], d: Va.pf[1], e1: Va.e1, classe: "8.8" }, solda: Xa.a };
if (Ba.ponta === "topo") { Ca.desenho.chapa = { L: Za, B: _a, t: Va.t }; Ca.desenho.parafusos.aoLongoW = true; Ca.desenho.gusset = Ya ? Ya.gusset : null; Ca.naoVerificados.push("não verificado: flexão local da mesa da viga sob a chapa (a excentricidade de " + r(l(Ba.braco, 0)) + " entre a longarina e a linha dos parafusos é resistida pelo contato da chapa)"); }
Ca.resumo = "parafusada: chapa " + q(_a, 0) + " × " + q(Za, 0) + " × " + q(Va.t, 1) + " mm com " + Va.nb + " parafusos " + Va.pf[0] + " 8.8; " + (Ya ? "longarina ligada na chapa pela chapa de ligação " + na.L + " × " + na.h + " × " + q(na.t, 1) + " mm (filetes " + Ya.gusset.a + " e " + Ya.gusset.a2 + " mm)" : "longarina soldada na chapa (filete " + Xa.a + " mm)");
return Ca;
}
if (Da === "ancorada" || Da === "pes") {
var $a = Ka, ab = La, bb = l(Ea.Nt, 0), cb = l(Ba.M, 0), db = { d: Math.round(Pa), bf: Math.round(Qa), tw: l(Ia.tw, 5), tf: l(Ia.tf, 8) };
if (Da === "pes") db = { d: Ba.pes.s.b, bf: Ba.pes.s.b, tw: Ba.pes.s.t, tf: Ba.pes.s.t };
if (Ba.pilar) db = Ba.pilar;
var eb = Ba.concreto || {}, fb = ga(eb), gb = fb.fck;
var hb = [{ comb: "ELU — compressão", N: -$a, Vx: ab, Vz: 0, M: cb }]; if (bb > 0) hb.push({ comb: "ELU — levantamento (binário do guarda-corpo, permanente γ = 1,0)", N: bb, Vx: ab, Vz: 0, M: cb });
var ib = Ga.placaBase({ tipo: cb > 0 ? "engastada" : "rotulada", pilar: db, aco: Ma, chumbador: { id: "ASTM F1554 Gr.36", fy: 250, fu: 400 }, concreto: { fck: gb, referencia: fb.referencia, A2_A1: 1 }, eletrodo: { fw: Oa }, esforcos: hb });
Ca.verificacoes = Ca.verificacoes.concat(n(ib.verificacoes).map(function (Hb) { return ja(Hb, Fa + " — " + Hb.nome); }));
var jb = ia(Ca, Fa, ib, fb, Ba.ponta === "topo" ? "da laje de chegada" : "do piso/laje no pé");
var kb = e(), lb = ra(eb, Ba.P, Ba.eixo, ib.dimensoes);
if (kb && l(eb.esp, 0) > 0) {
var mb = { id: eb.id || "piso", rotulo: eb.rotulo || "Piso de concreto", tipo: eb.tipo || "laje", cotaTopo: l(eb.topo, 0), altura: l(eb.esp, 0), poligonoTopo: lb.mundo || [[-5, -5], [5, -5], [5, 5], [-5, 5]], fck: gb, fckInformado: !fb.referencia, cobrimento: kb.COBRIMENTO };
var nb = null; try { nb = kb.verificar(ib, mb, { suporte: lb.local || [[-5000, -5000], [5000, -5000], [5000, 5000], [-5000, 5000]], esforcos: hb }); } catch (Hb) { nb = null; }
if (nb) {
var ob = n(nb.verificacoes).slice(n(ib.verificacoes).length).filter(function (Hb) { return lb.local || !/dentro do topo|Cobrimento lateral|borda/i.test(Hb.nome); }).map(function (Hb) { return ja(Hb, Fa + " — " + Hb.nome); });
Ca.verificacoes = Ca.verificacoes.concat(ob); Ca.avisos = Ca.avisos.concat(n(nb.avisosFundacao));
if (ob.some(function (Hb) { return !Hb.ok && /cabe|altura/i.test(Hb.nome); })) Ca.avisos.push(Fa + ": o chumbador com gancho não cabe no concreto de " + r(l(eb.esp, 0)) + " — use chumbador químico ou de expansão (dimensionar pelo catálogo do fabricante) ou um bloco/pedestal");
if (!lb.local) Ca.naoVerificados.push("não verificado: " + Fa + " — chumbadores junto da BORDA do concreto (placa dentro do concreto, cobrimento lateral, ruptura da borda): desenhe a laje ou informe a distância até a borda (CRÍTICO)");
else if (lb.texto) Ca.avisos.push(Fa + ": " + lb.texto);
} else Ca.naoVerificados.push("não verificado: ancoragem no concreto do " + (eb.rotulo || "piso") + " (CRÍTICO)");
} else Ca.naoVerificados.push("não verificado: ancoragem dos chumbadores no concreto (cone, gancho, borda) — informe a espessura do piso/laje de concreto no " + (Ba.ponta === "topo" ? "topo" : "pé") + " ou desenhe a laje (CRÍTICO)");
if (Ba.extensao) {
Ca.verificacoes = Ca.verificacoes.filter(function (Hb) { return !/Solda (do pilar|das mesas|da alma)/.test(Hb.nome); });
Ca.verificacoes.push(ma(Fa, Ba.extensao, Ka, ib.dimensoes.t, Ma, ib.dimensoes.B));
Ca.verificacoes.push(qa(Fa, Ba.extensao.b, Math.min(l(Ba.extensao.t, ib.dimensoes.t), ib.dimensoes.t), Ka, Ka * l(Ba.extensao.braco, 0.1), Ma));
if (Ba.patamarTopo) { var pb = Ra(Math.sqrt(Ka * Ka + La * La)); pb.v.nome = Fa + " — solda da viga do patamar na chapa de extensão (filete " + pb.a + " mm no contorno)"; Ca.verificacoes.push(pb.v); }
else { var qb = pa(Fa, Ka, La, Ia, Ja, Ma, Oa); Ca.verificacoes = Ca.verificacoes.concat(qb.verificacoes); Ca.gusset = qb.gusset; }
}
Ca.desenho = { modo: Da, chapa: { B: ib.dimensoes.B, L: ib.dimensoes.L, t: ib.dimensoes.t }, chumbadores: ib.dimensoes.chumbadores, solda: ib.dimensoes.solda, graute: Ba.ponta === "topo" || Ba.patamarTopo ? 0 : 0.025, gusset: Ca.gusset || null };
var rb = String(ib.resumo || "");
if (Ba.extensao) rb = rb.replace(/;\s*solda de filete [^;]*em volta do pilar/, "; chapa de extensão " + q(Ba.extensao.b, 0) + " × " + q(Math.min(l(Ba.extensao.t, ib.dimensoes.t), ib.dimensoes.t), 1) + " mm em junta de topo (penetração total) + chapa de ligação " + na.L + " × " + na.h + " × " + q(na.t, 1) + " mm na alma da longarina" + (Ca.gusset ? " (filetes " + Ca.gusset.a + " e " + Ca.gusset.a2 + " mm)" : "")).replace(/;\s*graute sem retração[^;]*/, "");
else rb = rb.replace(/em volta do pilar/, Da === "pes" ? "em volta do pé de apoio" : "em volta da longarina");
Ca.resumo = (Da === "pes" ? "base do pé de apoio: " : "ancorada: ") + rb;
Ca.placa = jb ? { ok: false, okVerificacoes: ib.ok, aConfirmar: Ca.aConfirmar, razao: ib.razao } : { ok: ib.ok, razao: ib.razao };
if (jb) Ca.resumo += " — A CONFIRMAR: ancoragem do chumbador sem o fck da fundação";
return Ca;
}
if (Da === "apoiada") {
if (Ba.ponta === "topo") {
var sb = Math.max(0.3, l(Ba.hPe, 1)), tb = Ka * 1.0 + 0.3, ub = ba(tb, sb, "ASTM A36");
Ca.verificacoes.push({ nome: Fa + " — pés de apoio", item: "", passos: [da("Esforço no pé de apoio", "N = V da ponta + peso do pé (0,3 kN, a favor)", q(tb, 2) + " kN"), da("Altura", "do piso à ponta da longarina; Kx = Ky = 1 (topo travado pela escada fixa no pé e pelo X entre os pés)", s(sb))], razao: 0, ok: true, info: true });
if (!ub.ok) { Ca.verificacoes.push(ca(Fa + " — pé de apoio à compressão", f() + ", 5.3", [da("Sem pilarete que passe", "", ub.motivo)], 1, 2, "")); return Ca; }
Ca.verificacoes = Ca.verificacoes.concat(ub.verificacoes.map(function (Hb) { return ja(Hb, Fa + " — pé de apoio " + ub.perfil + " — " + Hb.nome); }));
var vb = sa({ ponta: "topo", modo: "pes", pes: ub, R: { V: tb, H: 0, Nt: l(Ea.Nt, 0), hip: "base do pé de apoio: compressão e o levantamento do binário do guarda-corpo" }, concreto: Ba.concreto, P: Ba.Pbase, eixo: Ba.eixo, longarina: Ia, alfa: Ba.alfa });
Ca.verificacoes = Ca.verificacoes.concat(vb.verificacoes.filter(function (Hb) { return !Hb.info; }));
Ca.naoVerificados = Ca.naoVerificados.concat(vb.naoVerificados); Ca.avisos = Ca.avisos.concat(vb.avisos);
if (vb.aConfirmar) { Ca.aConfirmar = vb.aConfirmar; Ca.placa = vb.placa; }
Ca.avisos.push(Fa + ": os pés de apoio só travam com a escada FIXA no pé (soldada, parafusada ou ancorada)" + (sb > 1 ? " e com o X entre eles" : ""));
Ca.desenho = { modo: Da, pes: { perfil: ub.perfil, h: sb, b: ub.s.b, x: sb > 1.0 }, base: vb.desenho, chapaTopo: { B: Math.ceil((ub.s.b + 40) / 10) * 10, t: 9.5 } };
Ca.resumo = "apoiada em 2 pés de apoio " + ub.perfil + " de " + s(sb) + (sb > 1 ? " com X entre eles" : "") + "; " + vb.resumo;
return Ca;
}
var wb = Ba.concreto || {}, xb = ga(wb), yb = xb.fck, zb = Ga.concreto(yb, 1), Ab = Math.ceil((Qa + 100) / 10) * 10, Bb = Math.ceil((Pa + 100) / 10) * 10, Cb = null, Db = Ha && Ha.GAMA ? Ha.GAMA.a1 : 1.10;
var Eb = Ka * 1000 / (Ab * Bb), Fb = Math.max((Bb - 0.95 * Pa) / 2, (Ab - 0.8 * Qa) / 2), Gb = Eb * Fb * Fb / 2;
[9.5, 12.5, 16, 19].some(function (Hb) { if (Hb * Hb * Ma.fy / 4 / Db >= Gb) { Cb = Hb; return true; } return false; }); Cb = Cb || 19;
Ca.verificacoes.push(ca(Fa + " — pressão no piso sob a chapa de apoio", f() + ", 6.6 (" + (/2024/.test(f()) ? "σc,Rd = 0,85·fck/γc" : "σc,Rd = fck/(γc·γn)") + ", A2/A1 = 1)", [da("Chapa", "", q(Bb, 0) + " × " + q(Ab, 0) + " mm"), da("σ", "V/(B·L)", q(Eb, 2) + " MPa ≤ " + q(zb, 2) + " MPa")], zb, Eb, "MPa"));
Ca.verificacoes.push(ca(Fa + " — chapa de apoio à flexão (t = " + q(Cb, 1) + " mm)", "AISC Design Guide 1 (2ª ed.) — t²·fy/4 por mm, γa1", [da("Balanço", "l", q(Fb, 0) + " mm"), da("m", "σ·l²/2", q(Gb / 1000, 3) + " kN·m/m")], Cb * Cb * Ma.fy / 4 / Db / 1000, Gb / 1000, "kN·m/m"));
Ca.verificacoes.push(ca(Fa + " — levantamento (binário do guarda-corpo × permanente)", "NBR 6120:2019, Tabela 12; " + f() + ", Tabela 1 (permanente favorável γ = 1,0)", [da("Tração do binário", "ΔV = H·h/(W + bf)", q(l(Ea.dV, 0), 2) + " kN"), da("Permanente que segura", "Vg = g·Lh/2", q(l(Ea.Vg, 0), 2) + " kN")], l(Ea.Vg, 0), l(Ea.dV, 0), "kN"));
Ca.avisos.push(Fa + ": apoiada sem chumbador — a escada tem de ser FIXA no topo (a força horizontal vai toda para lá); o piso embaixo precisa resistir à pressão de contato");
Ca.desenho = { modo: Da, chapa: { B: Ab, L: Bb, t: Cb } };
Ca.resumo = "apoiada: chapa de apoio " + q(Bb, 0) + " × " + q(Ab, 0) + " × " + q(Cb, 1) + " mm (sem chumbador)";
if (ia(Ca, Fa, null, xb, "do piso sob a chapa de apoio", true)) {
Ca.verificacoes.forEach(function (Hb) { if (/pressão no piso sob a chapa/.test(Hb.nome)) { Hb.nome += " (fck = " + q(yb, 0) + " MPa de REFERÊNCIA — A CONFIRMAR)"; Hb.referencia = true; } });
Ca.placa = { ok: false, okVerificacoes: Ca.verificacoes.every(function (Hb) { return Hb.ok || Hb.info; }), aConfirmar: Ca.aConfirmar };
Ca.resumo += " — A CONFIRMAR: pressão de contato sem o fck do piso";
}
return Ca;
}
Ca.naoVerificados.push("não verificado: " + Fa + " — fixação desconhecida (" + Da + ") (CRÍTICO)");
return Ca;
}
function ta(Ba) {
Ba = Ba || {};
var Ca = { verificacoes: [], naoVerificados: [], avisos: [], desenho: null, resumo: "" }, Da = d(), Ea = c(), Fa = j(), Ga = i();
var Ha = Fa && Fa.completo ? Fa.completo(Ba.perfil) : null;
if (!Da || !Ha) { Ca.naoVerificados.push("não verificado: base do montante — perfil ou js/acoligcalc.js ausente (CRÍTICO)"); return Ca; }
var Ia = Ea && Ea.forcaGuarda ? Ea.forcaGuarda(Ba.uso || "industrial") : { f: 2.0, altura: 1.1, ref: "NBR 6120:2019, Tabela 12" }, Ja = l(Ba.espac, 1), Ka = Ia.altura || 1.1;
var La = 1.5 * Ia.f * Ja, Ma = La * Ka, Na = Ha.D || Ha.b || Ha.d || 60, Oa = Ha.t || Ha.tw || 4;
var Pa = (Ga ? Ga.aco("ASTM A36") : null) || { fy: 250, fu: 400 }, Qa = Ba.concreto || {}, Ra = ga(Qa), Sa = Ra.fck;
var Ta = Da.placaBase({ tipo: "engastada", pilar: { d: Na, bf: Na, tw: Oa, tf: Oa }, aco: Pa, chumbador: { id: "ASTM F1554 Gr.36", fy: 250, fu: 400 }, concreto: { fck: Sa, referencia: Ra.referencia, A2_A1: 1 }, esforcos: [{ comb: "ELU", N: 0, Vx: La, Vz: 0, M: Ma }] });
Ca.verificacoes.push({ nome: "Base do montante — esforços", item: Ia.ref + "; γq = 1,50", passos: [da("Força no topo", "F = 1,5·f·s", q(La, 2) + " kN (f = " + q(Ia.f, 2) + " kN/m, s = " + s(Ja) + ")"), da("Momento na base", "M = F·" + q(Ka, 2) + " m", q(Ma, 3) + " kN·m")], razao: 0, ok: true, info: true });
Ca.verificacoes = Ca.verificacoes.concat(n(Ta.verificacoes).map(function (Ya) { return ja(Ya, "Base do montante — " + Ya.nome); }));
if (l(Qa.esp, 0) > 0 && e()) {
var Ua = e(), Va = { id: "laje", rotulo: "Laje", tipo: "laje", cotaTopo: 0, altura: l(Qa.esp, 0), poligonoTopo: [[-5, -5], [5, -5], [5, 5], [-5, 5]], fck: Sa, fckInformado: !Ra.referencia, cobrimento: Ua.COBRIMENTO };
var Wa = null; try { Wa = Ua.verificar(Ta, Va, { suporte: [[-5000, -5000], [5000, -5000], [5000, 5000], [-5000, 5000]], esforcos: [{ comb: "ELU", N: 0, Vx: La, Vz: 0, M: Ma }] }); } catch (Ya) { Wa = null; }
if (Wa) Ca.verificacoes = Ca.verificacoes.concat(n(Wa.verificacoes).slice(n(Ta.verificacoes).length).filter(function (Ya) { return /cabe|cone|gancho/i.test(Ya.nome); }).map(function (Ya) { return ja(Ya, "Base do montante — " + Ya.nome + " (laje de " + r(l(Qa.esp, 0)) + ", longe da borda)"); }));
}
var Xa = ia(Ca, "Base do montante", Ta, Ra, "da laje onde o montante é chumbado");
Ca.naoVerificados.push("não verificado: chumbadores do montante junto da BORDA da laje (ruptura da borda e cone recortado — a distância à borda não é conhecida; detalhar com a laje) (CRÍTICO)");
Ca.desenho = { modo: "ancorada", chapa: { B: Ta.dimensoes.B, L: Ta.dimensoes.L, t: Ta.dimensoes.t }, chumbadores: Ta.dimensoes.chumbadores, solda: Ta.dimensoes.solda, graute: 0 };
Ca.resumo = "placa " + q(Ta.dimensoes.L, 0) + " × " + q(Ta.dimensoes.B, 0) + " × " + q(Ta.dimensoes.t, 1) + " mm engastada, " + Ta.dimensoes.chumbadores.n + " chumbadores " + Ta.dimensoes.chumbadores.id + (Xa ? " — A CONFIRMAR: ancoragem do chumbador sem o fck da fundação" : "");
Ca.placa = Xa ? { ok: false, okVerificacoes: Ta.ok, aConfirmar: Ca.aConfirmar, razao: Ta.razao } : { ok: Ta.ok, razao: Ta.razao };
return Ca;
}
function ua(Ba) { return Ba / 1000; }
function va(Ba, Ca, Da) {
var Ea = [];
if (Ba.chumbadores) { var Fa = ua(l(Ba.chumbadores.borda, 40)), Ga = Math.max(2, l(Ba.chumbadores.porLado, 2)); [Fa, Ca - Fa].forEach(function (Ja) { for (var Ka = 0; Ka < Ga; Ka++) Ea.push({ u: Ja, v: Fa + Ka * (Da - 2 * Fa) / (Ga - 1), db: Ba.chumbadores.d, tipo: "alargado" }); }); }
else if (Ba.parafusos && Ba.parafusos.aoLongoW) { var Ha = ua(Ba.parafusos.e1); if (Ba.parafusos.n === 2) [Ha, Da - Ha].forEach(function (Ja) { Ea.push({ u: Ca / 2, v: Ja, db: Ba.parafusos.d, tipo: "padrao" }); }); else [Ha, Ca - Ha].forEach(function (Ja) { [Ha, Da - Ha].forEach(function (Ka) { Ea.push({ u: Ja, v: Ka, db: Ba.parafusos.d, tipo: "padrao" }); }); }); }
else if (Ba.parafusos) { var Ia = ua(Ba.parafusos.e1); if (Ba.parafusos.n === 2) [Ia, Ca - Ia].forEach(function (Ja) { Ea.push({ u: Ja, v: Da / 2, db: Ba.parafusos.d, tipo: "padrao" }); }); else [Ia, Ca - Ia].forEach(function (Ja) { [Ia, Da - Ia].forEach(function (Ka) { Ea.push({ u: Ja, v: Ka, db: Ba.parafusos.d, tipo: "padrao" }); }); }); }
return Ea;
}
function wa(Ba, Ca, Da, Ea, Fa, Ga, Ha, Ia, Ja, Ka) {
var La = k(); if (!La || !Ga || !Ga.chapa) return null;
var Ma = ua(Ga.chapa.L), Na = ua(Ga.chapa.B), Oa = ua(Ga.chapa.t), Pa = va(Ga, Ma, Na), Qa = Ba.F; Ba.F = Ca;
var Ra = Ba.chapa({ origem: [Da - Ma / 2, Fa, Ea - Na / 2], ex: [1, 0, 0], ey: [0, 0, 1], t: Oa, ret: { L: Ma, B: Na }, furos: Pa.map(function (Sa) { return { u: Sa.u, v: Sa.v, db: Sa.db, tipo: Sa.tipo }; }), papel: Ka || (Ga.chumbadores ? "Placa de base" : "Chapa de fixação"), aco: "ASTM A36", lig: Ha, nome: Ia }, "fixacao");
Pa.forEach(function (Sa, Ta) {
var Ua = Ca.W([Da - Ma / 2 + Sa.u, Fa, Ea - Na / 2 + Sa.v]), Va;
if (Ga.chumbadores) Va = La.parafuso({ id: Ga.chumbadores.id, aperto: Oa + l(Ga.graute, 0.025), chumbador: { ancoragem: ua(l(Ga.chumbadores.ancoragem, 300)) }, origem: Ua, eixo: [0, -1, 0], lig: Ha, classe: "F1554-36" });
else Va = La.parafuso({ id: Ga.parafusos.id, aperto: Oa + l(Ja, 0.0095), origem: Ua, eixo: [0, -1, 0], lig: Ha, classe: Ga.parafusos.classe || "8.8" });
if (Va && !Va.erro) { Va.metal.papel = Ga.chumbadores ? "Chumbador" : "Parafuso da fixação"; Ba.nova(Va, Ia + " — " + (Ga.chumbadores ? "chumbador " : "parafuso ") + (Ta + 1), "fixacao"); }
});
Ba.F = Qa;
return Ra;
}
var xa = "BR 5/8\" (D 15,88 mm) Gerdau";
function ya(Ba, Ca) {
var Da = Ba[Ca === "topo" ? "concTopo" : "concPe"] || {}, Ea = l(Ba[Ca === "topo" ? "concTopoEsp" : "concPeEsp"], 0), Fa = l(Ba[Ca === "topo" ? "concTopoFck" : "concPeFck"], 0);
var Ga = l(Ba[Ca === "topo" ? "concTopoBorda" : "concPeBorda"], 0);
return { esp: Ea > 0 ? Ea : l(Da.esp, 0), fck: Fa > 0 ? Fa : l(Da.fck, 0), poly: n(Da.poly), furos: n(Da.furos), borda: Ga, id: Da.id || null, rotulo: Da.rotulo || (Ca === "topo" ? "Laje de chegada" : "Piso de concreto"), tipo: Da.tipo || "laje", topo: l(Da.topo, 0) };
}
function za(Ba, Ca, Da) {
var Ea = Da.p, Fa = k(), Ga = { itens: [], avisos: [], resumo: [], criticos: [], naoVerificados: [] }; if (!Fa) return Ga;
var Ha = n(Da.lances); if (!Ha.length) return Ga;
var Ia = Ca.perfilDe(Ea.longarina), Ja = Ia ? { d: Ia.d * 1000, bf: Ia.bf * 1000, tw: l(Ia.tw, 0.005) * 1000, tf: l(Ia.tf, 0.008) * 1000 } : { d: 200, bf: 57, tw: 5.6, tf: 9.9 };
var Ka = Da.al, La = Math.cos(Ka), Ma = Da.e, Na = Da.pp, Oa = Da.dL, Pa = Da.gid;
var Qa = Ea.fixPe || "", Ra = Ea.fixTopo || "";
var Sa = n(Da.patamares).filter(function (Tb) { return Tb.topo; })[0] || null;
if (Sa && Ea.patamarTopoFix) Ra = "soldada";
function Ta(Tb, Ub) { return $({ e: Ma, p: Na, Lh: Math.max(Na, (Ub.nR - 1) * Na), largura: Da.W, gPiso: Da.gPiso, perfil: Ea.longarina, q: Da.qPiso, usoGuarda: Ea.usoGuarda, fixPe: Qa, fixTopo: Ra })[Tb]; }
function Ua(Tb) { return Tb / 1000; }
function Va(Tb, Ub, Vb, Wb, Xb, Yb, Zb, _b) { return wa(Ba, Tb, Ub, Vb, Wb, Xb, Yb, Zb, Da.tSup, _b || (Xb && Xb.chumbadores ? "Placa de fixação da escada (chumbada)" : "Chapa de fixação da escada")); }
function Wa(Tb, Ub, Vb, Wb) { n(Tb).forEach(function (Xb) { if (Xb && Xb.metal) Xb.metal.solda = { tipo: "filete", perna: Ub, lados: "contorno", comprimento: p(Ua(Vb)), campo: true, em: Wb }; }); }
var Xa = Ha[0], Ya = Ha[Ha.length - 1], Za = Da.W / 2 + Da.bL / 2, _a = [1, -1];
var $a = function (Tb) { return Tb > 0 ? "esquerda" : "direita"; };
if (Qa) {
var ab = Ta("pe", Xa), bb = ya(Ea, "pe"), cb = Xa.F.D([1, 0, 0]), db = [];
_a.forEach(function (Tb, Ub) {
var Vb = { tipo: "fixacao", ponta: "pe", lado: $a(Tb), rotulo: "Pé da escada (longarina " + $a(Tb) + ") — " + (ka[Qa] || Qa), modo: Qa, R: ab, longarina: Ja, alfa: Ka / t, concreto: bb, P: Xa.F.W([Xa.uA, 0, Tb * Za]), eixo: [cb[0], cb[2]], suporteT: l(Ea.supPeT, 0) };
var Wb = sa(Vb); Ga.itens.push(Vb); db.push(Wb);
if (Qa === "soldada") Wa([Xa.pecas[Ub]], Wb.desenho ? Wb.desenho.solda : 5, Wb.desenho ? Wb.desenho.Lw : 0, "pé (no aço embaixo)");
else if (Wb.desenho) { Va(Xa.F, Xa.uA, Tb * Za, 0, Wb.desenho, "esc-pe-" + Pa + (Tb > 0 ? "e" : "d"), "Fixação do pé — longarina " + $a(Tb)); if (Qa !== "apoiada" && Wb.desenho.solda) Wa([Xa.pecas[Ub]], Wb.desenho.solda, 0, "pé (na placa)"); }
});
Ga.resumo.push("pé " + db[0].resumo);
}
if (Ra) {
var eb = Ta("topo", Ya), fb = ya(Ea, "topo"), gb = Ya.nR * Ma, hb = Ya.F.D([1, 0, 0]), ib = Ra === "ancorada" ? 0.05 : 0.03, jb = Ya.uTop + ib, kb = Ya.uTop - 0.075, lb = [];
var mb = Math.ceil((Ja.bf + 40) / 10) * 10;
if (Ra === "apoiada") {
var nb = Ya.yC + (Ma + Ma / Na * (Ya.uTop - 0.08) - Oa / (2 * La)), ob = null;
_a.forEach(function (Tb) {
var Ub = Ya.uTop - 0.0254 - 0.03;
var Vb = { tipo: "fixacao", ponta: "topo", lado: $a(Tb), rotulo: "Topo da escada (longarina " + $a(Tb) + ") — APOIADA", modo: "apoiada", R: eb, longarina: Ja, alfa: Ka / t, concreto: ya(Ea, "pe"), P: Ya.F.W([Ub, -Ya.yC, Tb * Za]), Pbase: Ya.F.W([Ub, -Ya.yC, Tb * Za]), eixo: [hb[0], hb[2]], hPe: p(nb) };
var Wb = sa(Vb); Ga.itens.push(Vb); lb.push(Wb); if (!ob) ob = Wb.desenho;
});
Ga.resumo.push("topo " + lb[0].resumo);
if (ob && ob.pes) {
var pb = ob.pes, qb = Ua(pb.b), rb = Ya.uTop - qb / 2 - 0.03, sb = Ma + Ma / Na * rb - Oa / (2 * La), tb = Ba.F; Ba.F = Ya.F;
_a.forEach(function (Tb) {
Ba.barra([rb, -Ya.yC, Tb * Za], [rb, sb, Tb * Za], { ferr: "pilar", cat: pb.perfil, papel: "Pé de apoio da escada", ifc: "IFCCOLUMN", aco: "ASTM A36", nome: "Pé de apoio " + (Tb > 0 ? "esquerdo" : "direito") }, "pesApoio");
Ba.chapa({ origem: [rb - Ua(ob.chapaTopo.B) / 2, sb - Oa / (2 * La), Tb * Za - Ua(ob.chapaTopo.B) / 2], ex: [1, 0, 0], ey: [0, 0, 1], t: 0.0095, ret: { L: Ua(ob.chapaTopo.B), B: Ua(ob.chapaTopo.B) }, papel: "Chapa de topo do pé de apoio", aco: "ASTM A36", lig: "esc-pt-" + Pa + (Tb > 0 ? "e" : "d"), nome: "Chapa de topo do pé de apoio " + (Tb > 0 ? "esquerdo" : "direito") }, "fixacao");
if (ob.base) Va(Ya.F, rb, Tb * Za, -Ya.yC, ob.base, "esc-pb-" + Pa + (Tb > 0 ? "e" : "d"), "Base do pé de apoio " + (Tb > 0 ? "esquerdo" : "direito"), "Placa de base");
});
if (pb.x) [[1, -1], [-1, 1]].forEach(function (Tb, Ub) { Ba.barra([rb, -Ya.yC, Tb[0] * Za], [rb, sb, Tb[1] * Za], { ferr: "diagonal", cat: xa, papel: "Contraventamento dos pés de apoio", ifc: "IFCMEMBER", aco: "ASTM A36", nome: "X dos pés de apoio " + (Ub + 1) }, "pesApoio"); });
Ba.F = tb;
}
} else if (Ra === "soldada") {
_a.forEach(function (Tb, Ub) {
var Vb = { tipo: "fixacao", ponta: "topo", lado: $a(Tb), rotulo: "Topo da escada (longarina " + $a(Tb) + ") — SOLDADA", modo: "soldada", R: eb, longarina: Ja, alfa: Ka / t, P: Ya.F.W([Ya.uTop, gb, Tb * Za]), eixo: [hb[0], hb[2]] };
var Wb = sa(Vb); Ga.itens.push(Vb); lb.push(Wb);
Wa([Ya.pecas[Ub]], Wb.desenho ? Wb.desenho.solda : 5, Wb.desenho ? Wb.desenho.Lw : 0, "topo (no aço em cima)");
});
Ga.resumo.push("topo " + lb[0].resumo);
} else {
_a.forEach(function (Tb) {
var Ub = o(fb); Ub.chegada = { P: Ya.F.W([Ya.uTop, gb, 0]), n: [hb[0], hb[2]] };
var Vb = function (ic) { var jc = Ra === "parafusada" ? Ya.uTop : jb + ic / 2, kc = jc - kb; return { tipo: "fixacao", ponta: "topo", lado: $a(Tb), rotulo: "Topo da escada (longarina " + $a(Tb) + ") — " + (ka[Ra] || Ra), modo: Ra, R: eb, longarina: Ja, alfa: Ka / t, concreto: Ub, P: Ya.F.W([jc, gb, Tb * Za]), eixo: [hb[0], hb[2]], suporteT: l(Ea.supTopoT, 0), M: Ra === "ancorada" ? p(l(eb.V, 0) * kc) : 0, braco: p(kc), pilar: { d: 80, bf: mb, tw: 9.5, tf: 9.5 }, extensao: { b: mb, braco: p(jb - kb) }, semViga: !!Ea.supTopoSemViga }; };
var Wb = Vb(0.38), Xb = sa(Wb), Yb = Xb.desenho && Xb.desenho.chapa ? Ua(Xb.desenho.chapa.L) : 0.38, Zb = Vb(Yb);
if (Ra === "parafusada") Zb.extensao = null;
var _b = sa(Zb);
Ga.itens.push(Zb); lb.push(_b);
if (_b.desenho && _b.desenho.chapa) {
var $b = Ua(_b.desenho.chapa.L), ac = Ua(_b.desenho.chapa.t), bc = Ra === "parafusada" ? Ya.uTop : jb + $b / 2;
Va(Ya.F, bc, Tb * Za, gb + ac, _b.desenho, "esc-tp-" + Pa + (Tb > 0 ? "e" : "d"), "Fixação do topo — longarina " + $a(Tb));
if (_b.desenho.gusset) { var cc = Ba.F, dc = Ua(_b.desenho.gusset.t), ec = Da.W / 2; Ba.F = Ya.F; Ba.chapa({ origem: [Ya.uTop - Ua(_b.desenho.gusset.L), gb - Ua(_b.desenho.gusset.h), Tb > 0 ? ec - dc : -ec], ex: [1, 0, 0], ey: [0, 1, 0], t: Ua(_b.desenho.gusset.t), ret: { L: Ua(_b.desenho.gusset.L), B: Ua(_b.desenho.gusset.h) }, papel: "Chapa de ligação da longarina (topo)", aco: "ASTM A36", lig: "esc-tp-" + Pa + (Tb > 0 ? "e" : "d"), nome: "Chapa de ligação do topo — longarina " + $a(Tb) }, "fixacao"); Ba.F = cc; }
if (Ra === "ancorada") {
var fc = Ua(l(Zb.extensao && Zb.extensao.t, _b.desenho.chapa.t)), gc = Ba.F; Ba.F = Ya.F;
var hc = Ua(l(Zb.extensao && Zb.extensao.b, mb));
Ba.chapa({ origem: [Ya.uTop - 0.15, gb + fc, Tb * Za - hc / 2], ex: [1, 0, 0], ey: [0, 0, 1], t: fc, ret: { L: p(jb - (Ya.uTop - 0.15)), B: hc }, papel: "Chapa de extensão da longarina (topo)", aco: "ASTM A36", lig: "esc-tp-" + Pa + (Tb > 0 ? "e" : "d"), nome: "Chapa de extensão do topo — longarina " + $a(Tb) }, "fixacao");
Ba.F = gc;
}
}
});
Ga.resumo.push("topo " + lb[0].resumo);
}
}
var ub = Ca.perfilDe(Ea.pilarete), vb = Qa === "soldada" || Qa === "parafusada" ? Qa : "pes";
var wb = $({ e: Ma, p: Na, Lh: Math.max(Na, (Xa.nR - 1) * Na), largura: Da.W, gPiso: Da.gPiso, perfil: Ea.longarina, q: Da.qPiso, usoGuarda: Ea.usoGuarda }).pe;
n(Da.patamares).forEach(function (Tb, Ub) {
var Vb = l(Tb.Lp, 0.8), Wb = 1.25 * Da.gPiso + 1.5 * Da.qPiso, Xb = Wb * Vb * Da.W / 4 + l(wb.V, 0), Yb = Tb.cantos.length === 4 && Tb.yB > 0.15;
if (Tb.topo && Tb.cantos.length === 2 && Tb.yB > 0.15) {
Yb = true; Xb = Wb * Vb * Da.W / 4 + l(wb.V, 0);
var Zb = Ba.F, _b = Tb.cantos; Ba.F = Tb.F;
Ba.barra([_b[0][0], 0, _b[0][1]], [_b[1][0], Tb.yB, _b[1][1]], { ferr: "diagonal", cat: xa, papel: "Contraventamento do patamar", ifc: "IFCMEMBER", aco: "ASTM A36", nome: "X do patamar de topo 1" }, "contravento");
Ba.barra([_b[1][0], 0, _b[1][1]], [_b[0][0], Tb.yB, _b[0][1]], { ferr: "diagonal", cat: xa, papel: "Contraventamento do patamar", ifc: "IFCMEMBER", aco: "ASTM A36", nome: "X do patamar de topo 2" }, "contravento");
Ba.F = Zb;
} else if (Yb) {
var $b = Tb.cantos.slice().sort(function (dc, ec) { return dc[0] - ec[0] || dc[1] - ec[1]; }), ac = [$b[0], $b[1], $b[3], $b[2]], bc = Ba.F; Ba.F = Tb.F;
ac.forEach(function (dc, ec) { var fc = ac[(ec + 1) % 4]; Ba.barra([dc[0], 0, dc[1]], [fc[0], Tb.yB, fc[1]], { ferr: "diagonal", cat: xa, papel: "Contraventamento do patamar", ifc: "IFCMEMBER", aco: "ASTM A36", nome: "X do patamar " + (Ub + 1) + "-" + (2 * ec + 1) }, "contravento"); Ba.barra([fc[0], 0, fc[1]], [dc[0], Tb.yB, dc[1]], { ferr: "diagonal", cat: xa, papel: "Contraventamento do patamar", ifc: "IFCMEMBER", aco: "ASTM A36", nome: "X do patamar " + (Ub + 1) + "-" + (2 * ec + 2) }, "contravento"); });
Ba.F = bc;
}
Ga.itens.push({ tipo: "pilarete", perfil: Ea.pilarete, aco: Ea.aco, h: p(Tb.yB), N: p(Xb), nome: "Pilarete do patamar " + (Ub + 1) });
if (!Yb && Tb.yB > 0.15) Ga.criticos.push("não verificado: travamento dos pilaretes do patamar " + (Ub + 1) + " (sem X) — verificados com K = 1 (CRÍTICO)");
var cc = ub ? { b: (ub.b || ub.bf || 0.076) * 1000, t: l(ub.t || ub.tw, 0.006) * 1000 } : { b: 76, t: 6 };
Tb.cantos.forEach(function (dc, ec) {
var fc = { tipo: "fixacao", ponta: "pe", modo: vb, pes: { s: { b: cc.b, t: cc.t } }, R: { V: Xb, H: 0.1 * Xb, hip: "base do pilarete do patamar: compressão + 10 % de horizontal (imperfeição, a favor)" }, longarina: { d: cc.b, bf: cc.b, tw: cc.t, tf: cc.t }, alfa: 90, concreto: ya(Ea, "pe"), P: Tb.F.W([dc[0], 0, dc[1]]), eixo: [1, 0] };
fc.rotulo = "Base do pilarete do patamar " + (Ub + 1) + "-" + (ec + 1) + " — " + (ka[fc.modo] || fc.modo); fc.nome = fc.rotulo;
var gc = sa(fc); Ga.itens.push(fc);
if (gc.desenho && gc.desenho.chapa) Va(Tb.F, dc[0], dc[1], 0, gc.desenho, "esc-pp-" + Pa + "-" + Ub + "-" + ec, "Base do pilarete do patamar " + (Ub + 1) + "-" + (ec + 1), gc.desenho.chumbadores ? "Placa de base" : null);
});
});
if (Sa && (Ea.patamarTopoFix === "parafusada" || Ea.patamarTopoFix === "ancorada")) {
var xb = 1.25 * Da.gPiso + 1.5 * Da.qPiso, yb = l(Sa.Lp, 0.8), zb = Ta("topo", Ya), Ab = Ea.patamarTopoFix, Bb = [];
var Cb = c(), Db = Cb && Cb.forcaGuarda ? Cb.forcaGuarda(Ea.usoGuarda || "industrial") : { f: 2.0, altura: 1.1, ref: "NBR 6120:2019, Tabela 12" };
var Eb = Math.abs(l(zb.H, 0)), Fb = Ea.guarda !== "nenhum" ? 1.5 * l(Db.f, 2.0) * yb / 2 : 0, Gb = l(Db.altura, 1.1), Hb = Fb * Gb / Da.W, Ib = (Da.gPiso * yb * Da.W) / 4;
var Jb = xb * yb * Da.W / 4 + Hb, Kb = Eb + Fb, Lb = Math.max(0, Hb - Ib);
var Mb = Sa.F.D([1, 0, 0]), Nb = ya(Ea, "topo"), Ob = Ca.perfilDe(Ea.patamarPerfil), Pb = Ob ? { d: Ob.d * 1000, bf: (Ob.bf || Ob.b || 0.075) * 1000, tw: l(Ob.tw || Ob.t, 0.006) * 1000, tf: l(Ob.tf || Ob.t, 0.008) * 1000 } : { d: 150, bf: 75, tw: 6, tf: 8 };
var Qb = Math.ceil((Pb.bf + 40) / 10) * 10, Rb = 0.05;
var Sb = function (Tb, Ub) {
var Vb = Ab === "ancorada", Wb = Vb ? Sa.u1 + Rb + Ub / 2 : Sa.u1, Xb = Wb - Sa.u1, Yb = JSON.parse(JSON.stringify(Nb));
if (Vb) Yb.chegada = { P: Sa.F.W([Sa.u1, Sa.yT, 0]), n: [Mb[0], Mb[2]] };
return { tipo: "fixacao", ponta: "pe", patamarTopo: true, lado: $a(Tb), rotulo: "Patamar de topo na chegada (" + $a(Tb) + ") — " + (ka[Ab] || Ab), modo: Ab,
R: { V: p(Jb), H: p(Kb), Nt: p(Lb), hip: "um quarto do patamar (" + q(yb, 2) + " × " + q(Da.W, 2) + " m) por canto — a área de influência de cada um dos 4 cantos; H = a da escada (" + q(Eb, 2) + " kN) + a do guarda-corpo do patamar 1,5·" + q(l(Db.f, 2), 2) + "·" + q(yb, 2) + "/2 = " + q(Fb, 2) + " kN (" + Db.ref + "); o momento dele a " + q(Gb, 2) + " m vira ΔV = ±" + q(Hb, 2) + " kN entre as bordas" },
longarina: Pb, alfa: 90, concreto: Yb, P: Sa.F.W([Wb, Sa.yT, Tb * Da.W / 2]), eixo: [Mb[0], Mb[2]], suporteT: l(Ea.supTopoT, 0), semViga: !!Ea.supTopoSemViga,
M: Vb ? p(Jb * Xb) : 0, braco: p(Xb), pilar: Vb ? { d: 80, bf: Qb, tw: 9.5, tf: 9.5 } : null, extensao: Vb ? { b: Qb, braco: p(Xb) } : null };
};
_a.forEach(function (Tb) {
var Ub = Sb(Tb, 0.30), Vb = sa(Ub), Wb = Vb.desenho && Vb.desenho.chapa ? Ua(Vb.desenho.chapa.L) : 0.30;
var Xb = Sb(Tb, Wb); if (!Xb.pilar) delete Xb.pilar; if (!Xb.extensao) delete Xb.extensao;
var Yb = sa(Xb); Ga.itens.push(Xb); Bb.push(Yb);
if (Yb.desenho && Yb.desenho.chapa) {
var Zb = Ua(Yb.desenho.chapa.L), _b = Ab === "ancorada" ? Sa.u1 + Rb + Zb / 2 : Sa.u1;
Va(Sa.F, _b, Tb * Da.W / 2, Sa.yT, Yb.desenho, "esc-tp-pt" + Pa + (Tb > 0 ? "e" : "d"), "Patamar de topo na chegada — " + $a(Tb));
if (Ab === "ancorada") { var $b = Ua(l(Xb.extensao && Xb.extensao.t, Yb.desenho.chapa.t)), ac = Ua(l(Xb.extensao && Xb.extensao.b, Qb)), bc = Ba.F; Ba.F = Sa.F;
Ba.chapa({ origem: [Sa.u1 - 0.10, Sa.yT + $b, Tb * Da.W / 2 - ac / 2], ex: [1, 0, 0], ey: [0, 0, 1], t: $b, ret: { L: p(_b - (Sa.u1 - 0.10)), B: ac }, papel: "Chapa de extensão do patamar de topo", aco: "ASTM A36", lig: "esc-tp-pt" + Pa + (Tb > 0 ? "e" : "d"), nome: "Chapa de extensão do patamar de topo — " + $a(Tb) }, "fixacao"); Ba.F = bc; }
}
});
Ga.resumo.push("patamar de topo " + q(yb, 2) + " m ligado na chegada: " + (Bb[0] ? Bb[0].resumo : Ab));
}
if ((Da.patamares && Da.patamares.length) || Ra === "apoiada") Ga.naoVerificados.push("não verificado: as barras redondas do X (patamar/pés de apoio) — a tração delas sai na Estrutura desenhada");
return Ga;
}
var Aa = {
NORMA_PADRAO: u, PES: aa, ROT: ka, desenhar: za, concretoDe: ya, chapaFixacao: wa, BR_X: xa,
hMaxDe: v, lpDe: w, candidatos: y, ajustar: A, linha: E, giroDe: D, projecaoDe: B, topoDe: C,
elementos: L, elementoEm: M, maisProxima: N, cruzaBorda: O, elementoAcima: P, elementoAbaixo: Q, alturas: S,
abertura: Z, uAlturaLivre: Y, ligacaoTopo: pa, juntaTopo: qa, recortarContorno: W, baseMontante: ta, clipConvexo: X, plantaPronta: K, hLivreDe: U, reacoes: $, pilarete: ba, fixacao: sa, fixacaoAuto: la,
_int: { dentro: G, areaPol: F, distBorda: I, aMundo: T }
};
a.MetalEscadaLinha = Aa;
if (typeof module !== "undefined" && module.exports) module.exports = Aa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
