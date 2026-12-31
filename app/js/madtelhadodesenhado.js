/*RA:a22da0c8db8e9f15e55adf4bfe36c191:129d01bb472ea0256c9db53ac8e06887*/
(function (a) {
"use strict";
function b(qa, ra) {
if (a[qa]) return a[qa];
if (typeof require === "function") { try { return require(ra); } catch (sa) { } }
return null;
}
function c() { return b("MadEncaixe", "./madencaixe.js"); }
function d() { return b("MadEncaixeTip", "./madencaixetip.js"); }
function e() { return b("MadTipologias", "./madtipologias.js"); }
function f() { return b("MadT3", "./madt3.js"); }
function g() { return b("MadT3L", "./madt3l.js"); }
function h() { return b("MadCobertura", "./madcobertura.js"); }
function i() { return b("BimTelhado", "./bimtelhado.js"); }
function j(qa, ra) { if (qa == null || qa === "") return ra; var sa = Number(qa); return isFinite(sa) ? sa : ra; }
function k(qa) { return typeof qa === "number" && isFinite(qa); }
function l(qa) { return Array.isArray(qa) ? qa : []; }
function m(qa) { return Math.round(qa * 1000) / 1000; }
function n(qa) { return Math.round(qa * 10000) / 10000; }
function o(qa, ra) { ra = ra == null ? 2 : ra; var sa = Number(qa); return isFinite(sa) ? sa.toFixed(ra).replace(".", ",") : "—"; }
function p(qa) { return qa == null ? qa : JSON.parse(JSON.stringify(qa)); }
var q = 1;
var r = { BS: "perna", MS: "perna", BI: "linha", MI: "linha", PD: "pendural", MP: "pendural", DG: "escora", MG: "escora", T: "terca", E: "espigao", RC: "espigao", FR: "frechal", CM: "cumeeira", CB: "caibro-agua", CUBO: "cubo", CHAPA: "chapa-radial",
P: "pilar", PO: "pilar", PC: "pilar", LB: "contravento", DX: "contravento", DV: "contravento", DP: "contravento" };
var s = { BS: 1, MS: 1, T: 1 };
var t = 0.005;
var u = "FINK-REFERENCIA.md §2 e §6 (adoção do RT no módulo: painel do banzo superior ≤ 2,5 m; Fink simples = 1 W, a mais econômica medida: −17,2 % sobre a Pratt no caso de referência); USP/NUTAU (fonte secundária): tesoura W para vãos de até 12 m";
var v = "Pratt: padrão do módulo e a mais barata acima do limite da Fink simples (a Howe sai ~1 % mais cara que a Pratt na mesma geometria — HOWE-REFERENCIA/FINK-REFERENCIA §6; a Fink dupla não fechou o caso 12 × 12 m em 16 iterações)";
function w(qa) {
var ra = e(), sa = ra && ra.T2 && ra.T2.FINK_PAINEL_MAX ? ra.T2.FINK_PAINEL_MAX : 2.5, ta = j(qa, 30) / 100;
return 4 * sa / Math.sqrt(1 + ta * ta);
}
function x(qa, ra, sa, ta) {
sa = sa || {};
var ua = { tipo: qa.tipo, apoio: ra && ra.tipo || null, via: "laco", variante: null, auto: true, criterio: "", fonte: "" };
if (qa.tipo === "T1") {
ua.criterio = "1 água (vão " + o(qa.b) + " m): sem tesoura — terças contínuas sobre as paredes/pontaletes (laço de cálculo; o T1 do módulo é o quiosque de pilares, não a cobertura de 1 água de parede)";
ua.fonte = "COBERTURA-BIM-REFERENCIA.md (decisão do sistema por apoio)"; return ua;
}
if (!ra || !(ra.tipo === "paredes" || (ra.tipo === "pilares" && (qa.tipo === "T4" || (qa.tipo === "T2" && sa._quiosque)))) || sa.sistema === "laco") {
ua.criterio = (qa.tipo === "T2" ? "2 águas" : "4 águas") + " com apoio " + (ra && ra.tipo || "—") + ": " + (ra && ra.tipo === "laje" ? "terças sobre pontaletes na laje" : "vigas sobre pilares + terças") + " (a tesoura só vence o vão apoiada nas paredes)";
ua.fonte = "COBERTURA-BIM-REFERENCIA.md (apoio detectado no modelo)"; return ua;
}
ua.via = "motor";
var va = sa.tesoura === "pratt" || sa.tesoura === "howe" || sa.tesoura === "fink";
if (qa.tipo === "T3L") {
var wa = va && sa.tesoura !== "fink" ? sa.tesoura : "pratt";
ua.variante = wa; ua.auto = !(va && sa.tesoura !== "fink");
ua.criterio = "4 águas em planta em L (asa A " + o(qa.a) + " × " + o(qa.b) + " m, asa B " + o(qa.bb) + " × " + o(qa.c) + " m): T3L, com RINCÃO no canto côncavo e calha — " + (ua.auto ? "tesoura Pratt (a Fink só existe para 2 águas)" : "tesoura " + wa + " escolhida pelo usuário") + (Math.abs(qa.b - qa.bb) < 1e-6 ? "; asas de larguras iguais" : "; cumeeira B mais baixa que a A (asas de larguras diferentes)");
if (va && sa.tesoura === "fink") ua.aviso = "Tesoura Fink só existe para 2 águas; na planta em L usei Pratt.";
ua.fonte = "T3L-REFERENCIA.md"; return ua;
}
if (qa.tipo === "T3TU") {
var xa = va && sa.tesoura !== "fink" ? sa.tesoura : "pratt";
ua.variante = xa; ua.auto = !(va && sa.tesoura !== "fink");
ua.criterio = (qa.anel ? "4 águas em ANEL (pátio retangular " + o(qa.a) + " × " + o(qa.c) + " m, faixas " + o(qa.b) + " e " + o(qa.wV) + " m): T3TU, com um RINCÃO em cada canto do pátio e calha interna — " : "4 águas em planta em " + qa.planta + " (barra " + o(qa.a) + " × " + o(qa.b) + " m, " + l(qa.legs).length + " perna(s)): T3TU, com um RINCÃO em cada canto côncavo e calha — ") + (ua.auto ? "tesoura Pratt (a Fink só existe para 2 águas)" : "tesoura " + xa + " escolhida pelo usuário");
if (va && sa.tesoura === "fink") ua.aviso = "Tesoura Fink só existe para 2 águas; na planta em " + qa.planta + " usei Pratt.";
ua.fonte = "T3TU-REFERENCIA.md"; return ua;
}
if (qa.tipo === "T3") {
var ya = va && sa.tesoura !== "fink" ? sa.tesoura : "pratt";
ua.variante = ya; ua.auto = !(va && sa.tesoura !== "fink");
ua.criterio = "4 águas retangular (" + o(qa.a) + " × " + o(qa.b) + " m): T3 — " + (ua.auto ? "tesoura Pratt (a Fink só existe para 2 águas)" : "tesoura " + ya + " escolhida pelo usuário");
if (va && sa.tesoura === "fink") ua.aviso = "Tesoura Fink só existe para 2 águas; nas 4 águas usei Pratt.";
ua.fonte = "T3-REFERENCIA.md"; return ua;
}
if (qa.tipo === "T4") {
var za = ra.tipo === "pilares", Aa = sa.fechamento === "aberto" || sa.fechamento === "fechado" ? sa.fechamento : (za ? "aberto" : "fechado");
ua.variante = null; ua.fechamento = Aa; ua.auto = sa.fechamento !== "aberto" && sa.fechamento !== "fechado";
ua.criterio = (qa.n === 6 ? "Sextavado" : "Oitavado") + " regular (raio " + o(qa.R) + " m): T4 — " + (ua.auto ? (za ? "cobertura ABERTA (pilares do modelo nos vértices)" : "edificação FECHADA (paredes embaixo; o aberto só por escolha)") : "vento " + Aa + " escolhido pelo usuário") + "; ápice em cubo de aço";
ua.fonte = "T4-REFERENCIA.md (o fechamento não tem padrão no módulo: adotado FECHADO sobre paredes)"; return ua;
}
var Ba = w(qa.incl), Ca = e(), Da = ta && ta.espTerca ? ta.espTerca : 1.4, Ea = Ca && Ca.T2 && Ca.T2.finkPaineis ? Ca.T2.finkPaineis(qa.b, qa.incl / 100, Da).nF : (qa.b <= Ba ? 2 : 3);
if (va) {
ua.variante = sa.tesoura; ua.auto = false;
ua.criterio = "2 águas, vão " + o(qa.b) + " m: tesoura " + sa.tesoura + " escolhida pelo usuário (a automática seria " + (Ea === 2 ? "Fink simples" : "Pratt") + ")";
ua.fonte = "escolha do usuário";
if (ra.tipo === "pilares") { ua.quiosque = true; ua.criterio += " — QUIOSQUE aberto: tesoura apoiada no frechal (viga) sobre os pilares do modelo"; }
return ua;
}
if (ra.tipo === "pilares") ua.quiosque = true;
if (Ea === 2) {
ua.variante = "fink"; ua.criterio = "2 águas, vão " + o(qa.b) + " m (inclinação " + o(qa.incl, 1) + " %): nF = " + Ea + " painel(is) de alma por água (banzo superior ≤ 2,5 m) ⇒ tesoura FINK simples (W); vale até " + o(Ba) + " m de vão"; ua.fonte = u;
} else {
ua.variante = "pratt"; ua.criterio = "2 águas, vão " + o(qa.b) + " m (inclinação " + o(qa.incl, 1) + " %): nF = " + Ea + " (> 2: a Fink simples só vai até " + o(Ba) + " m) ⇒ tesoura PRATT"; ua.fonte = v;
}
if (ua.quiosque) ua.criterio += " — QUIOSQUE aberto: tesoura apoiada no frechal (viga) sobre os pilares do modelo";
return ua;
}
function y(qa) {
if (typeof qa === "number") return Math.round(qa * 1e6) / 1e6;
if (Array.isArray(qa)) return qa.map(y);
if (qa && typeof qa === "object") { var ra = {}; Object.keys(qa).forEach(function (sa) { ra[sa] = y(qa[sa]); }); return ra; }
return qa;
}
function z(qa, ra) {
if (!qa || !qa.lido || !ra || !ra.secoes || !qa.sol || !qa.sol.proj || !qa.sol.proj.params) return null;
var sa = qa.lido.tipo; if (sa !== "T2" && sa !== "T3" && sa !== "T3L" && sa !== "T3TU" && sa !== "T4") return null;
var ta = qa.estadoMad && qa.estadoMad[sa === "T2" ? "t2" : (sa === "T4" ? "t4" : "t3")];
return { v: q, tip: sa, variante: qa.tesoura || null, origem: "calculado", apoio: qa.apoio ? qa.apoio.tipo : null, sTes: qa.sTes, params: y(p(qa.sol.proj.params)), sec: y(p(ra.secoes)), entrada: ta ? y(p(ta)) : null };
}
function A(qa) {
return !!qa && typeof qa === "object" && qa.v === q && (qa.tip === "T2" || qa.tip === "T3" || qa.tip === "T3L" || qa.tip === "T3TU" || qa.tip === "T4") && !!qa.params && typeof qa.params === "object" && !!qa.sec && typeof qa.sec === "object" && (qa.tip === "T4" ? k(Number(qa.params.R)) : (k(Number(qa.params.a)) && k(Number(qa.params.b)) && (qa.tip !== "T3L" || (k(Number(qa.params.c)) && k(Number(qa.params.bb)))) && (qa.tip !== "T3TU" || (Array.isArray(qa.params.legs) && qa.params.legs.length >= 1 && qa.params.legs.every(function (ra) { return k(Number(ra.x0)) && k(Number(ra.w)) && k(Number(ra.c)); })))));
}
var B = [], C = [];
function D(qa) { try { return JSON.stringify([qa.tip, qa.params, qa.sec]); } catch (ra) { return null; } }
function E(qa) {
var ra;
if (qa.tip === "T4") ra = X(qa);
else {
var sa = d(), ta = e(), ua = f(); if (!sa || !ta || !ua) throw new Error("os motores de madeira (madencaixetip/madtipologias/madt3) não carregaram");
var va = g(), wa = b("MadT3TUMembros", "./madt3tumembros.js"); if (qa.tip === "T3L" && !va) throw new Error("o motor da planta em L (madt3l) não carregou"); if (qa.tip === "T3TU" && !wa) throw new Error("o motor da planta em T/U (madt3tumembros) não carregou");
var xa = qa.tip === "T2" ? ta.T2.geometria(p(qa.params)) : (qa.tip === "T3L" ? va.geometria(p(qa.params)) : (qa.tip === "T3TU" ? wa.geometriaMembros(p(qa.params)) : ua.geometria(p(qa.params))));
ra = sa.resolverT3(xa, p(qa.sec)); delete ra.cfg;
}
return ra;
}
function F(qa, ra) { if (!qa) return; for (var sa = B.length - 1; sa >= 0; sa--) if (B[sa].k === qa) B.splice(sa, 1); B.unshift({ k: qa, r: ra }); if (B.length > 4) B.length = 4; }
function G(qa) { var ra = D(qa); if (ra) for (var sa = 0; sa < B.length; sa++) if (B[sa].k === ra) return true; return false; }
function H(qa) {
var ra = D(qa);
if (ra) for (var sa = 0; sa < B.length; sa++) if (B[sa].k === ra) return B[sa].r;
var ta = E(qa); F(ra, ta); return ta;
}
function I(qa) { return JSON.stringify(qa, function (ra, sa) { return typeof sa === "number" && !isFinite(sa) ? { "$nf": String(sa) } : sa; }); }
function J(qa) {
var ra = JSON.parse(qa, function (sa, ta) { return ta && typeof ta === "object" && !Array.isArray(ta) && typeof ta["$nf"] === "string" && Object.keys(ta).length === 1 ? Number(ta["$nf"]) : ta; });
if (ra && ra.pecas && ra.espigaoDesceM != null) ra.pecas._espigaoDesceM = ra.espigaoDesceM;
return ra;
}
function K(qa, ra) { var sa = D(qa); if (!sa) return false; F(sa, J(ra)); return true; }
function L() { return B.map(function (qa) { return { k: qa.k, r: qa.r }; }); }
var M = {}, N = {}, O = {}, P = {};
function Q() { return typeof a.Worker === "function" && typeof a.document !== "undefined" && !a.__madSemWorker; }
function R(qa) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(qa); } catch (ra) { } }
function S() { try { var qa = /[?&]v=([^&]+)/.exec(String(a.location && a.location.search || "")); return qa ? "?v=" + qa[1] : ""; } catch (ra) { return ""; } }
function T(qa, ra) { var sa = O[qa] || []; delete O[qa]; sa.forEach(function (ta) { try { ta(ra); } catch (ua) { } }); }
function U() { return Object.keys(P).length; }
function V() { var qa = Object.keys(P), ra = 0; qa.forEach(function (sa) { var ta = P[sa]; if (ta) { ta(); ra++; } }); return ra; }
function W(qa, ra, sa) {
sa = sa || {};
var ta = D(qa);
if (!ta || !A(qa)) { if (ra) ra({ ok: false, motivo: "sem geometria do motor" }); return false; }
if (G(qa)) { if (ra) ra({ ok: true, cache: true }); return false; }
if (ra) (O[ta] = O[ta] || []).push(ra);
if (M[ta]) return true;
var ua = sa.criarWorker || (Q() && !N[ta] ? function () { return new a.Worker("js/madengworker.js" + S()); } : null), va = null, wa = null;
function xa() { if (wa) { try { clearTimeout(wa); } catch (za) { } wa = null; } try { if (va && va.terminate) va.terminate(); } catch (za) { } va = null; }
function ya(za) {
xa(); delete M[ta]; delete P[ta]; N[ta] = true;
var Aa = true, Ba = null; try { H(qa); } catch (Ca) { Aa = false; Ba = Ca && Ca.message ? Ca.message : String(Ca); }
if (!sa.silencioso) R(Aa ? "Madeira do motor: geometria pronta." : "Madeira do motor: " + Ba);
T(ta, { ok: Aa, sincrono: true, motivo: Aa ? za : Ba });
}
if (!ua) { ya(null); return false; }
M[ta] = true; P[ta] = function () { delete O[ta]; ya("forçado: alguém precisa da geometria agora"); };
if (!sa.silencioso) R("Madeira do motor: calculando…");
try { va = ua(); } catch (za) { va = null; }
if (!va) { ya("o navegador recusou o processo paralelo"); return false; }
va.onmessage = function (za) {
var Aa = za && za.data || {};
if (Aa.tipo === "fim-geometria") {
var Ba = false, Ca = null; xa();
try { Ba = K(qa, Aa.texto); } catch (Da) { Ba = false; Ca = Da && Da.message ? Da.message : String(Da); }
if (!Ba) { ya(Ca || "resultado do Worker ilegível"); return; }
delete M[ta]; delete P[ta]; N[ta] = true; if (!sa.silencioso) R("Madeira do motor: geometria pronta.");
T(ta, { ok: true, worker: true, ms: Aa.ms });
} else if (Aa.tipo === "erro") ya(Aa.mensagem || "o Worker falhou");
};
va.onerror = function (za) { if (za && za.preventDefault) za.preventDefault(); ya("o processo paralelo falhou"); };
if (typeof setTimeout === "function") wa = setTimeout(function () { if (M[ta]) ya("o processo paralelo não respondeu em " + Math.round((sa.tempoMs || 60000) / 1000) + " s"); }, sa.tempoMs || 60000);
try { va.postMessage({ tipo: "geometria", id: ta.length, motor: { v: qa.v, tip: qa.tip, variante: qa.variante, params: qa.params, sec: qa.sec } }); } catch (za) { ya("não consegui enviar ao processo paralelo"); return false; }
return !!M[ta];
}
function X(qa) {
var ra = c(), sa = b("MadT4", "./madt4.js"), ta = b("MadT4Lig", "./madt4lig.js"); if (!ra || !sa || !ta) throw new Error("os motores do T4 (madt4/madt4lig) não carregaram");
var ua = sa.geometria(p(qa.params)), va = p(qa.sec), wa = ta.aparar(ua, va), xa = [], ya, za;
l(wa.membros).forEach(function (Ua) {
var Va = va[Ua.g]; if (!Va || !(j(Va.b, 0) > 0) || !(j(Va.h, 0) > 0) || !r[Ua.g]) return;
var Wa = Ua.g === "FR" || Ua.g === "T", Xa = Wa && Ua.eixo0 ? Ua.eixo0 : Ua.p0, Ya = Wa && Ua.eixo1 ? Ua.eixo1 : Ua.p1;
var Za = ra.criarPeca({ id: String(Ua.id), g: Ua.g, p0: Xa.slice(), p1: Ya.slice(), up: sa.upDe(Ua), b: Va.b, h: Va.h, rank: 50, excent: 0 }); ra.solidoDe(Za); xa.push(Za);
});
(function () {
var Ua = qa.params, Va = ua.info, Wa = Ua.n, Xa = Ua.peDireito + Ua.baseZ, Ya = Ua.apotema || Va.ap || (Ua.R * Math.cos(Math.PI / Wa)), Za = Va.cx, _a = Va.cz, $a = Math.PI / Wa;
function ab(fb, gb) { var hb = Infinity, ib; for (ib = 0; ib < Wa; ib++) { var jb = -Math.PI / 2 - $a + 2 * $a * ib + $a, kb = Ya - ((fb - Za) * Math.cos(jb) + (gb - _a) * Math.sin(jb)); if (kb < hb) hb = kb; } return Xa + Ua.incl * hb; }
function bb(fb) { var gb = -Infinity; xa.forEach(function (hb) { if (hb.g !== fb) return; ra.vertices(ra.solidoDe(hb)).forEach(function (ib) { var jb = ib[2] - ab(ib[0], ib[1]); if (jb > gb) gb = jb; }); }); return gb; }
var cb = bb("T"), db = bb("E"), eb = db - cb;
if (isFinite(eb) && eb > 0.002) xa.forEach(function (fb) { if (fb.g === "E") { fb.p0 = [fb.p0[0], fb.p0[1], fb.p0[2] - eb]; fb.p1 = [fb.p1[0], fb.p1[1], fb.p1[2] - eb]; ra.invalidar(fb); ra.solidoDe(fb); } });
xa._espigaoDesceM = isFinite(eb) && eb > 0.002 ? eb : 0;
})();
var Aa = xa.filter(function (Ua) { return Ua.g === "DX" || Ua.g === "DP"; }), Ba = {};
function Ca(Ua, Va, Wa) { Ua.p0 = [Ua.p0[0] + Va[0] * Wa, Ua.p0[1] + Va[1] * Wa, Ua.p0[2] + Va[2] * Wa]; Ua.p1 = [Ua.p1[0] + Va[0] * Wa, Ua.p1[1] + Va[1] * Wa, Ua.p1[2] + Va[2] * Wa]; ra.invalidar(Ua); ra.solidoDe(Ua); }
for (ya = 0; ya < Aa.length; ya++) for (za = ya + 1; za < Aa.length; za++) {
var Da = Aa[ya], Ea = Aa[za]; if (Da.g !== Ea.g || Ba[Ea.id] || Ba[Da.id] || !(ra.volInterPecas(Da, Ea) > 1e-8)) continue;
var Fa = (Da.h + Ea.h) / 2 + 0.0005, Ga = [], Ha = false, Ia, Ja = Fa, Ka; [1, 1.25, 1.6, 2.2].forEach(function (Ua) { [Ea, Da].forEach(function (Va) { Ga.push([Va.ey, 1, Ua, Va], [Va.ey, -1, Ua, Va], [Da.ey, 1, Ua, Va], [Da.ey, -1, Ua, Va]); }); });
Ga.sort(function (Ua, Va) { return Ua[2] - Va[2] || (Va[0][2] * Va[1]) - (Ua[0][2] * Ua[1]); });
for (Ia = 0; Ia < Ga.length && !Ha; Ia++) {
Ja = Fa * Ga[Ia][2]; Ca(Ga[Ia][3], Ga[Ia][0], Ga[Ia][1] * Ja);
if (ra.volInterPecas(Da, Ea) <= 1e-8) { Ha = true; Ba[Ga[Ia][3].id] = 1; } else Ca(Ga[Ia][3], Ga[Ia][0], -Ga[Ia][1] * Ja);
}
}
var La = { P: 100, PC: 100, FR: 90, E: 80, CB: 70, T: 60, DX: 40, DP: 40 }, Ma = null;
xa.forEach(function (Ua) { Ua.rank = (La[Ua.g] || 40) + ((Ua.g === "DX" || Ua.g === "DP") ? (parseInt(String(Ua.id).replace(/\D/g, ""), 10) % 2 ? 1 : 0) : 0); });
try { Ma = ra.resolver(xa, { rank: function (Ua) { return Ua.rank; }, folga: function () { return 0; }, livre: function () { return null; }, apoios: null }); } catch (Ua) { Ma = null; }
var Na = sa.CUBO, Oa = ua.info, Pa = [Oa.cx, Oa.cz, Oa.Hap], Qa = [];
var Ra = ra.criarPeca({ id: "CUBO", g: "CUBO", p0: [Pa[0], Pa[1], Pa[2] - Na.desce], p1: [Pa[0], Pa[1], Pa[2] + Na.sobe], up: [1, 0, 0], d: Na.d, rank: 120, excent: 0 }); Ra.aco4 = true; ra.solidoDe(Ra); Qa.push(Ra);
xa.filter(function (Ua) { return Ua.g === "E"; }).forEach(function (Ua) {
var Va = ra.v.un(ra.v.sub(Ua.p0, Ua.p1)), Wa = Na.d / 2, Xa = Math.sqrt(Math.pow(Ua.p1[0] - Pa[0], 2) + Math.pow(Ua.p1[1] - Pa[1], 2) + Math.pow(Ua.p1[2] - Pa[2], 2)), Ya = Xa + 0.25;
var Za = Math.sqrt(Va[0] * Va[0] + Va[1] * Va[1]) || 1, _a = ra.v.add(Pa, ra.v.mul(Va, Wa / Za)), $a = ra.v.add(Pa, ra.v.mul(Va, Wa / Za + Ya));
var ab = Ua.ey, bb = ra.criarPeca({ id: "CH-" + Ua.id, g: "CHAPA", p0: _a, p1: $a, up: ab, b: 0.008, h: 0.10, rank: 110, excent: 0 }); bb.aco4 = true; bb.slotEm = Ua.id; ra.solidoDe(bb); Qa.push(bb);
});
Qa.forEach(function (Ua) { xa.push(Ua); });
var Sa = [];
for (ya = 0; ya < xa.length; ya++) for (za = ya + 1; za < xa.length; za++) { if ((xa[ya].slotEm === xa[za].id) || (xa[za].slotEm === xa[ya].id) || (xa[ya].g === "CHAPA" && xa[za].g === "CHAPA") || (xa[ya].aco4 && xa[za].aco4)) continue; var Ta = ra.volInterPecas(xa[ya], xa[za]); if (Ta > 1e-8) Sa.push({ regra: "interpenetracao", a: xa[ya].id, b: xa[za].id, volume_mm3: Ta * 1e9 }); }
return { pecas: xa, espigaoDesceM: xa._espigaoDesceM || 0, conferencia: { ok: Sa.length === 0, achados: Sa, interpenetracoes: Sa, porRegra: Sa.length ? { interpenetracao: Sa.length } : {} }, resolvedor: { naoResolvidos: Ma ? l(Ma.naoResolvidos) : [] }, aparo: wa.resumo || null };
}
function Y(qa) {
var ra = [], sa = [];
l(qa).forEach(function (ta) {
if (!ta) return;
if (ta.tipo === "parede") { var ua = j(ta.rotY, 0); ra.push({ id: String(ta.id), cx: j(ta.cx, 0), cz: j(ta.cz, 0), ux: Math.cos(ua), uz: -Math.sin(ua), hx: j(ta.comprimento, 0) / 2, hz: j(ta.espessura, 0.15) / 2, base: j(ta.cy, 0) - j(ta.altura, 0) / 2, topo: j(ta.cy, 0) + j(ta.altura, 0) / 2 }); }
else if (ta.tipo === "laje" || ta.tipo === "forro") {
var va = null;
if (l(ta.contorno).length >= 3) va = ta.contorno.map(function (Da) { return [j(Da.x, 0), j(Da.z, 0)]; });
else { var wa = j(ta.cx, 0), xa = j(ta.cz, 0), ya = j(ta.comprimento, 0) / 2, za = j(ta.largura != null ? ta.largura : ta.profundidade, j(ta.espessura, 0)) / 2, Aa = j(ta.rotY, 0), Ba = Math.cos(Aa), Ca = -Math.sin(Aa); va = [[-ya, -za], [ya, -za], [ya, za], [-ya, za]].map(function (Da) { return [wa + Da[0] * Ba - Da[1] * Ca, xa + Da[0] * Ca + Da[1] * Ba]; }); }
sa.push({ id: String(ta.id), tipo: ta.tipo, poli: va, base: j(ta.cy, 0) - j(ta.altura, 0) / 2, topo: j(ta.cy, 0) + j(ta.altura, 0) / 2 });
}
});
return { paredes: ra, lajes: sa };
}
function Z(qa, ra, sa, ta) { var ua = ra - qa.cx, va = sa - qa.cz, wa = ua * qa.ux + va * qa.uz, xa = -ua * qa.uz + va * qa.ux; return Math.abs(wa) <= qa.hx + ta && Math.abs(xa) <= qa.hz + ta; }
function _(qa, ra, sa, ta) {
var ua = ra - qa.cx, va = sa - qa.cz, wa = ua * qa.ux + va * qa.uz, xa = -ua * qa.uz + va * qa.ux;
if (!(Math.abs(wa) <= qa.hx + 0.005 && Math.abs(xa) <= qa.hz + 0.02)) return false;
var ya = ta && ta[qa.id]; if (ya) for (var za = 0; za < ya.length; za++) { var Aa = ya[za]; if (j(Aa.y0, 0) <= 0.05 && wa >= Aa.x0 - 1e-6 && wa <= Aa.x1 + 1e-6) return false; }
return true;
}
function $(qa, ra) { var sa = false, ta, ua; for (ta = 0, ua = ra.length - 1; ta < ra.length; ua = ta++) if (((ra[ta][1] > qa[1]) !== (ra[ua][1] > qa[1])) && (qa[0] < (ra[ua][0] - ra[ta][0]) * (qa[1] - ra[ta][1]) / (ra[ua][1] - ra[ta][1]) + ra[ta][0])) sa = !sa; return sa; }
function aa(qa) {
if (qa.tipo === "T4") {
var ra = qa.contorno, sa = ra[1][0] - ra[0][0], ta = ra[1][1] - ra[0][1], ua = Math.sqrt(sa * sa + ta * ta) || 1, va = [sa / ua, ta / ua], wa = [-va[1], va[0]];
if ((qa.centro[0] - ra[0][0]) * wa[0] + (qa.centro[1] - ra[0][1]) * wa[1] < 0) wa = [-wa[0], -wa[1]];
return { O: [qa.centro[0] - qa.R * va[0] - qa.R * wa[0], qa.centro[1] - qa.R * va[1] - qa.R * wa[1]], u: va, v: wa, det: -(va[0] * wa[1] - va[1] * wa[0]) };
}
if (qa.tipo === "T3TU") { var xa = qa.quadroTU; return { O: xa.O, u: xa.u, v: xa.v, det: -(xa.u[0] * xa.v[1] - xa.u[1] * xa.v[0]) }; }
if (qa.tipo === "T3L") { var ya = qa.quadroL; return { O: ya.O, u: ya.u, v: ya.v, det: -(ya.u[0] * ya.v[1] - ya.u[1] * ya.v[0]) }; }
var za = qa.contorno, Aa = qa.kA, Ba = (Aa + 1) % 4, Ca = (Aa + 2) % 4, Da = qa.eixoD || [0, 0, 0, 0];
function Ea(Ha, Ia) { var Ja = Ia[0] - Ha[0], Ka = Ia[1] - Ha[1], La = Math.sqrt(Ja * Ja + Ka * Ka) || 1; return [Ja / La, Ka / La]; }
var Fa = Ea(za[Ba], za[Aa]), Ga = Ea(za[Ba], za[Ca]);
return { O: [za[Ba][0] + Fa[0] * Da[Ba] + Ga[0] * Da[Aa], za[Ba][1] + Fa[1] * Da[Ba] + Ga[1] * Da[Aa]], u: Fa, v: Ga, det: -(Fa[0] * Ga[1] - Fa[1] * Ga[0]) };
}
function ba(qa) {
var ra = 0, sa; for (sa = 0; sa + 8 < qa.length; sa += 9) {
var ta = qa[sa], ua = qa[sa + 1], va = qa[sa + 2], wa = qa[sa + 3], xa = qa[sa + 4], ya = qa[sa + 5], za = qa[sa + 6], Aa = qa[sa + 7], Ba = qa[sa + 8];
ra += (ta * (xa * Ba - ya * Aa) - ua * (wa * Ba - ya * za) + va * (wa * Aa - xa * za)) / 6;
}
return ra;
}
function ca(qa, ra, sa) {
sa = sa || {};
if (!A(ra)) return { ok: false, motivo: "o cálculo não traz a geometria do motor (versão do cálculo antiga): recalcule a madeira" };
var ta = h(), ua = c(), va = i(); if (!ta || !ta.lerTelhadoObj || !ua || !va) return { ok: false, motivo: "os módulos da madeira calculada não carregaram" };
var wa = ta.lerTelhadoObj(qa, qa && qa.id, sa.caixas); if (!wa.ok) return { ok: false, motivo: wa.motivo };
var xa = ta.axisLido(wa);
if (xa.erroEixo) return { ok: false, motivo: xa.erroEixo };
if (xa.tipo !== ra.tip) return { ok: false, motivo: "o telhado agora é " + xa.tipo + " e o cálculo é da " + ra.tip + " (mudou o nº de águas)" };
var ya = ra.params, za = xa.beiral, Aa = [];
function Ba(bb, cb, db, eb) { if (!(Math.abs(j(cb, 0) - j(db, 0)) <= eb)) Aa.push(bb + " " + o(cb) + " → " + o(db)); }
if (ra.tip === "T4") { Ba("raio", ya.R, xa.R, 0.011); Ba("lados", ya.n, xa.n, 0.1); Ba("beiral", ya.beiral, za, 0.006); Ba("inclinação", j(ya.incl, 0) * 100, xa.incl, 0.05); }
else { Ba("comprimento", ya.a, xa.a, 0.011); Ba("vão", ya.b, xa.b, 0.011); Ba("inclinação", j(ya.incl, 0) * 100, xa.incl, 0.05); if (ra.tip === "T3L") { Ba("largura da asa B", ya.bb, xa.bb, 0.011); Ba("comprimento da asa B", ya.c, xa.c, 0.011); } if (ra.tip === "T3TU") { var Ca = l(ya.legs), Da = l(xa.legs); if (Ca.length !== Da.length) Aa.push("pernas " + Ca.length + " → " + Da.length); else Ca.forEach(function (bb, cb) { Ba("perna " + (cb + 1) + ": posição", bb.x0, Da[cb].x0, 0.011); Ba("perna " + (cb + 1) + ": largura", bb.w, Da[cb].w, 0.011); Ba("perna " + (cb + 1) + ": comprimento", bb.c, Da[cb].c, 0.011); }); } }
if (ra.tip === "T4") { }
else if (ra.tip === "T3" || ra.tip === "T3L" || ra.tip === "T3TU") Ba("beiral", ya.beiral, za, 0.006);
else { Ba("beiral frente", ya.beiral && ya.beiral.frente, za.eave[0], 0.006); Ba("beiral fundo", ya.beiral && ya.beiral.fundo, za.eave[1], 0.006); Ba("beiral esquerdo", ya.beiral && ya.beiral.esq, za.gable[0], 0.006); Ba("beiral direito", ya.beiral && ya.beiral.dir, za.gable[1], 0.006); }
Ba("pé-direito", ya.peDireito, Math.max(xa.peDireito, 1.2), 0.011);
if (Aa.length) return { ok: false, motivo: "o telhado mudou depois do cálculo (" + Aa.join("; ") + "): recalcule a madeira", desatualizado: true };
var Ea = aa(xa), Fa = Y(sa.caixas), Ga = Fa.paredes.filter(function (bb) { return bb.topo >= xa.cotaApoio - 0.6 && bb.base < xa.cotaApoio; });
var Ha = D(ra), Ia = Ha ? Ha + "|" + JSON.stringify([ra.apoio || null, Ea.O, Ea.u, Ea.v, m(xa.cotaApoio), Ga.map(function (bb) { return [bb.cx, bb.cz, bb.ux, bb.uz, bb.hx, bb.hz, bb.base, bb.topo]; }), sa.vaos || null,
Fa.paredes.map(function (bb) { return [bb.id, bb.cx, bb.cz, bb.ux, bb.uz, bb.hx, bb.hz, bb.base, bb.topo]; }), Fa.lajes.map(function (bb) { return [bb.id, bb.tipo, bb.base, bb.topo, bb.poli]; }),
l(sa.caixas).filter(function (bb) { return bb && bb.tipo === "pilar"; }).map(function (bb) { return [bb.id, bb.cx, bb.cy, bb.cz, bb.comprimento, bb.espessura, bb.altura, bb.material || bb.mat || null]; }), sa.H0 == null ? null : m(j(sa.H0, 0))]) : null;
if (Ia) for (var Ja = 0; Ja < C.length; Ja++) if (C[Ja].k === Ia) return C[Ja].r;
var Ka; try { Ka = H(ra); } catch (bb) { return { ok: false, motivo: "o motor de encaixes falhou: " + (bb && bb.message ? bb.message : bb) }; }
var La = Infinity; Ka.pecas.forEach(function (bb) { if (bb.g !== "FR" || bb.aco) return; l(ua.vertices(ua.solidoDe(bb))).forEach(function (cb) { if (cb[2] < La) La = cb[2]; }); });
var Ma = [], Na = 0, Oa = xa.cotaApoio;
if (isFinite(La)) Na = Oa - La; else Ma.push("a estrutura do motor não tem frechal: ficou na cota do cálculo (sem subir até o topo da parede)");
function Pa(bb) { return [Ea.O[0] + bb[0] * Ea.u[0] + bb[1] * Ea.v[0], bb[2] + Na, Ea.O[1] + bb[0] * Ea.u[1] + bb[1] * Ea.v[1]]; }
function Qa(bb) { return [bb[0] * Ea.u[0] + bb[1] * Ea.v[0], bb[2], bb[0] * Ea.u[1] + bb[1] * Ea.v[1]]; }
var Ra = 0, Sa = 0, Ta = [], Ua = [], Va = -Infinity, Wa = -Infinity, Xa = 0, Ya = 0;
var Za = d(), _a = Za && Za.NOMES_T3 ? Za.NOMES_T3 : {};
Ka.pecas.forEach(function (bb) {
if (bb.aco && !bb.aco4) return;
var cb = r[bb.g]; if (!cb) return;
var db = ua.extensaoAxial(bb); if (!db) return;
var eb = [(bb.p0[0] + bb.p1[0]) / 2, (bb.p0[1] + bb.p1[1]) / 2, 0], fb = Pa([eb[0], eb[1], 0]);
var gb = Ga.some(function (Hb) { return Z(Hb, fb[0], fb[2], 0.25); });
if (ra.tip === "T2" && ra.apoio === "pilares" && cb === "pilar") { Ra++; Ua.push({ id: bb.id, g: bb.g, motivo: "usa o pilar do modelo nessa linha (T2 quiosque sobre pilares: o frechal e as tesouras assentam nele)" + (ra.sec && ra.sec.P ? "; pilar calculado " + o(j(ra.sec.P.b != null ? ra.sec.P.b : ra.sec.P.d, 0) * 100, 0) + "×" + o(j(ra.sec.P.h != null ? ra.sec.P.h : ra.sec.P.d, 0) * 100, 0) + " cm: o do modelo tem de ser igual ou maior" : "") }); return; }
if (ra.tip === "T4" && ra.apoio === "pilares" && cb === "pilar") { Ra++; Ua.push({ id: bb.id, g: bb.g, motivo: "usa o pilar do modelo nesse vértice (T4 aberto sobre pilares)" + (ra.sec && ra.sec.P ? "; pilar calculado " + o(j(ra.sec.P.b != null ? ra.sec.P.b : ra.sec.P.d, 0) * 100, 0) + "×" + o(j(ra.sec.P.h != null ? ra.sec.P.h : ra.sec.P.d, 0) * 100, 0) + " cm: o do modelo tem de ser igual ou maior" : "") }); return; }
if (cb === "pilar" && Ga.some(function (Hb) { return _(Hb, fb[0], fb[2], sa.vaos); })) { Ra++; Ua.push({ id: bb.id, g: bb.g, motivo: "pilar sobre parede do modelo: o frechal assenta na parede" }); return; }
if (gb && bb.g === "DP") { Sa++; Ua.push({ id: bb.id, g: bb.g, motivo: "contraventamento de madeira DENTRO da parede de alvenaria do modelo (a parede contraventa)" }); return; }
var hb = ua.malhaPeca(bb), ib = hb.v, jb = hb.f, kb = [], lb;
for (lb = 0; lb < ib.length; lb += 3) kb.push(Pa([ib[lb], -ib[lb + 2], ib[lb + 1]]));
var mb = [];
for (lb = 0; lb + 2 < jb.length; lb += 3) {
var nb = kb[jb[lb]], ob = kb[jb[lb + 1]], pb = kb[jb[lb + 2]];
mb.push(n(nb[0]), n(nb[1]), n(nb[2]), n(ob[0]), n(ob[1]), n(ob[2]), n(pb[0]), n(pb[1]), n(pb[2]));
}
if (ba(mb) > 0) for (lb = 0; lb + 8 < mb.length; lb += 9) { var qb = mb[lb + 3], rb = mb[lb + 4], sb = mb[lb + 5]; mb[lb + 3] = mb[lb + 6]; mb[lb + 4] = mb[lb + 7]; mb[lb + 5] = mb[lb + 8]; mb[lb + 6] = qb; mb[lb + 7] = rb; mb[lb + 8] = sb; }
Xa += mb.length / 9;
var tb = Qa([bb.ex[0] * db[0], bb.ex[1] * db[0], bb.ex[2] * db[0]]), ub = Qa([bb.ex[0] * db[1], bb.ex[1] * db[1], bb.ex[2] * db[1]]);
var vb = Pa(bb.p0), wb = Qa([bb.ey[0], bb.ey[1], bb.ey[2]]), xb = bb.h != null ? bb.h : bb.d, yb = bb.b != null ? bb.b : bb.d;
var zb = [vb[0] + tb[0], vb[1] + tb[1], vb[2] + tb[2]], Ab = [vb[0] + ub[0], vb[1] + ub[1], vb[2] + ub[2]];
var Bb = [zb[0] - wb[0] * xb / 2, zb[1] - wb[1] * xb / 2, zb[2] - wb[2] * xb / 2], Cb = [Ab[0] - wb[0] * xb / 2, Ab[1] - wb[1] * xb / 2, Ab[2] - wb[2] * xb / 2];
var Db = ua.volumePeca(bb); Ya += Db;
var Eb = { p: cb, a: [n(Bb[0]), n(Bb[1]), n(Bb[2])], b: [n(Cb[0]), n(Cb[1]), n(Cb[2])], up: [n(wb[0]), n(wb[1]), n(wb[2])], w: yb, h: xb, forma: "ret", mat: bb.aco4 ? "aco" : "madeira", calc: true,
motor: true, idMotor: String(bb.id), grupoMotor: bb.g, rotuloMotor: _a[bb.g] || bb.g, vol: da(Db), malha: mb };
if (bb.aco4) { Eb.kg = n(bb.g === "CUBO" ? ((b("MadT4", "./madt4.js") || {}).CUBO || { kgm: 16.8 }).kgm * (db[1] - db[0]) : Db * 7850); Eb.perfil = undefined; delete Eb.perfil; }
Eb.L = n(Math.sqrt(Math.pow(Cb[0] - Bb[0], 2) + Math.pow(Cb[1] - Bb[1], 2) + Math.pow(Cb[2] - Bb[2], 2)));
Ta.push(Eb);
if (s[bb.g] || bb.g === "E" || bb.g === "RC") {
for (lb = 0; lb < kb.length; lb++) {
var Fb = va.alturaEm(qa, kb[lb][0], kb[lb][2]); if (Fb == null) continue;
var Gb = kb[lb][1] - Fb;
if (s[bb.g]) { if (Gb > Va) Va = Gb; } else if (Gb > Wa) Wa = Gb;
}
}
});
if (!Ta.length) return { ok: false, motivo: "o motor não devolveu peças" };
if (!isFinite(Va)) Va = 0;
if (isFinite(Wa) && Wa > Va + 0.01) Ma.push("o espigão passa " + o((Wa - Va) * 100, 1) + " cm do plano das terças (aresta a desbastar no canteiro): os caibros cruzam esse trecho");
if (Ra) Ma.push((ra.tip === "T4" || ra.tip === "T2") && ra.apoio === "pilares" ? Ra + " pilar(es) do motor NÃO viram peça: o frechal assenta nos pilares do modelo, " + (ra.tip === "T4" ? "nos vértices" : "nas linhas das tesouras") : Ra + " pilar(es) do motor ficam SOBRE parede do modelo: o frechal assenta na parede e não se cria pilar");
if (Sa) Ma.push(Sa + " diagonal(is) de contraventamento da parede (DP) NÃO viram peça: ficariam dentro da parede de alvenaria — a verificação da estabilidade das paredes fica com o RT (PRELIMINAR)");
Ma.unshift("Cota: a estrutura do motor SOBE " + o(Na * 100, 1) + " cm sobre a cota de apoio (o frechal assenta no topo da parede) e a telha fica " + o(Va * 100, 1) + " cm acima do plano do telhado desenhado — uma superfície só (a telha do pacote É a telha do telhado; nada é desenhado duas vezes).");
var $a = fa(Ta, Fa, { H0: Oa });
var ab = { ok: true, pecas: Ta, D: n(Va), s: n(Na), dzE: isFinite(Wa) ? n(Wa) : null, avisos: Ma, descartadas: Ua, sobParede: Ra, dpParede: Sa, nTri: Xa, volume: n(Ya),
encontros: $a, quadro: { O: Ea.O, u: Ea.u, v: Ea.v }, conferenciaMotor: ea(Ka, Ua) };
if (!$a.ok) Ma.push($a.interpenetracoes.length + " peça(s) entram na parede/laje do modelo (primeira: " + $a.interpenetracoes[0].peca + " × " + $a.interpenetracoes[0].elemento + ", " + o($a.interpenetracoes[0].prof_mm, 0) + " mm)");
if (Ia) { C.unshift({ k: Ia, r: ab }); if (C.length > 4) C.length = 4; }
return ab;
}
function da(qa) { return Math.round(qa * 1e6) / 1e6; }
function ea(qa, ra) {
var sa = {}; l(ra).forEach(function (wa) { sa[wa.id] = 1; });
var ta = l(qa.conferencia && qa.conferencia.achados), ua = ta.filter(function (wa) { return !(sa[wa.a] || sa[wa.b]); }), va = {};
ua.forEach(function (wa) { va[wa.regra] = (va[wa.regra] || 0) + 1; });
return { ok: ua.length === 0, pecas: qa.pecas.length, achados: ua.slice(0, 12), porRegra: va, ignoradosPorParede: ta.length - ua.length, interpenetracoes: l(qa.conferencia && qa.conferencia.interpenetracoes).length };
}
function fa(qa, ra, sa) {
var ta = ra.paredes, ua = ra.lajes, va = [], wa = {};
l(qa).forEach(function (xa) {
var ya = xa.malha; if (!ya) return;
var za, Aa;
for (za = 0; za < ya.length; za += 3) {
var Ba = ya[za], Ca = ya[za + 1], Da = ya[za + 2];
for (Aa = 0; Aa < ta.length; Aa++) {
var Ea = ta[Aa]; if (!(Ca > Ea.base + t && Ca < Ea.topo - t)) continue;
var Fa = Ba - Ea.cx, Ga = Da - Ea.cz, Ha = Fa * Ea.ux + Ga * Ea.uz, Ia = -Fa * Ea.uz + Ga * Ea.ux, Ja = Math.min(Ea.hx - Math.abs(Ha), Ea.hz - Math.abs(Ia), Ca - Ea.base, Ea.topo - Ca);
if (Ja > t) { var Ka = (xa.idMotor || xa.p) + "|" + Ea.id; if (!wa[Ka]) { wa[Ka] = 1; va.push({ peca: xa.idMotor || xa.p, elemento: "parede " + Ea.id, prof_mm: Ja * 1000 }); } else { for (var La = 0; La < va.length; La++) if (va[La].peca === (xa.idMotor || xa.p) && va[La].elemento === "parede " + Ea.id && Ja * 1000 > va[La].prof_mm) va[La].prof_mm = Ja * 1000; } }
}
for (Aa = 0; Aa < ua.length; Aa++) {
var Ma = ua[Aa]; if (!(Ca > Ma.base + t && Ca < Ma.topo - t) || !$([Ba, Da], Ma.poli)) continue;
var Na = Math.min(Ca - Ma.base, Ma.topo - Ca); if (Na > t) { var Oa = (xa.idMotor || xa.p) + "|" + Ma.id; if (!wa[Oa]) { wa[Oa] = 1; va.push({ peca: xa.idMotor || xa.p, elemento: Ma.tipo + " " + Ma.id, prof_mm: Na * 1000 }); } }
}
}
});
void sa;
return { ok: va.length === 0, interpenetracoes: va, paredes: ta.length, lajes: ua.length };
}
var ga = { perna: ["BS", "MS"], linha: ["BI", "MI"], pendural: ["PD", "MP"], escora: ["DG", "MG"], terca: ["T"], espigao: ["E"] };
function ha(qa, ra, sa) {
sa = sa || {};
var ta = h(); if (!ta) return null;
var ua = l(qa && qa.telhados).filter(function (Qa) { return Qa && String(Qa.id) === String(ra); })[0]; if (!ua) return null;
var va = ua.calcMadeira; if (!va || typeof va !== "object") return null;
if (va.motor && A(va.motor)) return null;
if (!/tesoura/i.test(String(va.sistema || "")) || (va.tipo !== "T2" && va.tipo !== "T3")) return null;
var wa = ta.lerTelhadoObj(ua, ra, qa.caixas); if (!wa.ok || wa.tipo !== va.tipo) return { marcar: true, motivo: wa.ok ? "mudou o nº de águas" : wa.motivo, aviso: "Telhado " + ra + ": não deu para migrar a madeira para o motor (" + (wa.motivo || "mudou o nº de águas") + "). Os dados ficaram como estão — use Recalcular." };
var xa = ta.detectarApoio(qa, wa, va.cfg || {});
if (xa.tipo !== "paredes") return { marcar: true, motivo: "apoio mudou", aviso: "Telhado " + ra + ": o apoio deixou de ser parede; use Recalcular." };
var ya = /(Pratt|Howe|Fink)/i.exec(String(va.sistema || "")), za = ya ? ya[1].toLowerCase() : "pratt";
if (wa.tipo === "T3" && za === "fink") za = "pratt";
var Aa = ta.preparar(qa, ra, ja(va.cfg || {}, { tesoura: za }), { obra: sa.obra || {} }), Ba = Aa && Aa.ok ? Aa : (Aa && Aa.prep ? Aa.prep : null);
var Ca = k(Number(va.espApoio)) ? Number(va.espApoio) : 3.2, Da = null, Ea = null, Fa = b("MadEngEntrada", "./madengentrada.js");
if (Ba && Ba.estadoMad && Fa && Fa.toProj) {
try { Ba.sTes = Ca; var Ga = ta.montarEstadoMadeira(p(Ba.estadoMad), Ba), Ha = Fa.toProj(Ga, "A"); Da = Ha.proj.params; Ea = Ha.partida; } catch (Qa) { Da = null; }
}
if (!Da) return { marcar: true, motivo: "sem entrada do motor", aviso: "Telhado " + ra + ": não consegui montar a entrada do motor a partir do cálculo anterior; os dados ficaram como estão — use Recalcular." };
var Ia = {}, Ja = [];
Object.keys(ga).forEach(function (Qa) { var Ra = va.secoes && va.secoes[Qa]; ga[Qa].forEach(function (Sa) { if (Ra && k(Ra.b) && k(Ra.h)) Ia[Sa] = { b: Ra.b, h: Ra.h }; }); });
Object.keys(va.secoesMotor || {}).forEach(function (Qa) { var Ra = va.secoesMotor[Qa]; if (Ra && k(Ra.b) && k(Ra.h)) Ia[Qa] = (Qa === "P" || Qa === "PO") ? { forma: "quadrado", b: Ra.b, h: Ra.h } : { b: Ra.b, h: Ra.h }; });
Object.keys(Ea || {}).forEach(function (Qa) { if (!Ia[Qa] && Ea[Qa]) { Ia[Qa] = p(Ea[Qa]); Ja.push(Qa); } });
if (!Ia.BS || !Ia.BI) return { marcar: true, motivo: "sem seções", aviso: "Telhado " + ra + ": o cálculo anterior não traz as seções do banzo; use Recalcular." };
var Ka = { v: q, tip: wa.tipo, variante: za, origem: "migrado", sTes: Ca, params: y(p(Da)), sec: y(Ia) };
var La = JSON.parse(JSON.stringify(va)); delete La.anterior;
La.motor = Ka; La.versao = 2; La.migradoDe = va.versao || 1; delete La.pecasMotor;
La.cfg = ja(va.cfg || {}, { tesoura: za });
La.preliminar = true;
La.motivos = l(va.motivos).concat(["MIGRADO da versão anterior: a geometria agora é a do motor, mas as seções de " + Ja.join(", ") + " são as de PARTIDA do motor (o cálculo antigo não as calculava) e o esforço não foi refeito — use Recalcular para fechar o cálculo"]).slice(0, 12);
var Ma = ta.tipologiaDe(wa, xa, ja(va.cfg || {}, { tesoura: null }));
La.chave = ta.chaveDe(wa, La.cfg, xa);
var Na = Ma && ta.tipologiaDe(wa, xa, ja(va.cfg || {}, { tesoura: "auto" }));
if (Na && Na.variante && Na.variante !== za) La.sugestao = "A regra automática de hoje escolheria a tesoura " + Na.variante.toUpperCase() + " para este vão (" + Na.criterio + "). A tesoura " + za + " do cálculo antigo foi MANTIDA; para trocar: Ajustar › Tesoura: automática pelo vão e Recalcular.";
La.tipologia = { tipo: wa.tipo, variante: za, auto: false, criterio: "migrado: tesoura " + za + " mantida do cálculo anterior (escolha mantida, não automática)", fonte: "cálculo anterior" };
var Oa = ia(ua, qa, La);
var Pa = { op: "telhado", id: String(ra), calcMadeira: La }; if (!ua.calcMadeiraV1) Pa.calcMadeiraV1 = p(va);
return { op: Pa, aviso: "Telhado " + ra + ": a madeira passou para a geometria do motor (cópia do cálculo anterior guardada; seções de partida em " + Ja.join(", ") + " — Recalcular fecha)." +
(Oa.length ? " Edições/remoções de peça da versão anterior que DEIXARAM DE VALER (continuam gravadas, nenhuma foi apagada): " + Oa.join("; ") + "." : ""), falta: Ja, perdidas: Oa };
}
function ia(qa, ra, sa) {
var ta = qa && qa.sobrepor && typeof qa.sobrepor === "object" ? qa.sobrepor : null; if (!ta) return [];
var ua = Object.keys(ta); if (!ua.length) return [];
var va = b("BimTelhadoEstrut", "./bimtelhadoestrut.js"), wa = null, xa = true;
try {
var ya = {}; Object.keys(qa).forEach(function (Ca) { if (Ca !== "pacote") ya[Ca] = qa[Ca]; }); ya.calcMadeira = sa;
var za = va && va.modelar ? va.modelar(ya, ra, {}) : null;
if (za && za.ok) { var Aa = {}; l(za.sobreporOrfas).forEach(function (Ca) { Aa[Ca] = 1; }); wa = ua.filter(function (Ca) { return Aa[Ca]; }); }
} catch (Ca) { wa = null; }
if (wa == null) { wa = ua; xa = false; }
var Ba = {}; l(qa.pacote && qa.pacote.pecas).forEach(function (Ca) { if (Ca && Ca.id != null) Ba[String(Ca.id)] = Ca; });
return wa.map(function (Ca) {
var Da = ta[Ca] || {}, Ea = Ba[Ca], Fa = (Ea && va && va.rotuloPeca ? va.rotuloPeca(Ea) + " " : "") + Ca, Ga = [];
if (Da.removida) Ga.push("REMOÇÃO — a peça volta ao desenho do motor");
else { if (Da.secao) Ga.push("seção " + Da.secao); if (Da.perfil) Ga.push("perfil " + Da.perfil); if (Da.desloc) Ga.push("deslocamento"); if (Da.ext) Ga.push("alongamento"); }
return Fa + " (" + (Ga.join(", ") || "edição") + (xa ? "" : "; não consegui conferir se ainda vale") + ")";
});
}
function ja(qa, ra) { var sa = {}; Object.keys(qa || {}).forEach(function (ta) { sa[ta] = qa[ta]; }); Object.keys(ra || {}).forEach(function (ta) { sa[ta] = ra[ta]; }); return sa; }
function ka(qa, ra) {
var sa = [], ta = [];
l(qa && qa.telhados).forEach(function (ua) {
if (!ua || !ua.calcMadeira) return;
var va = ha(qa, ua.id, ra); if (!va) return;
if (va.op) sa.push(va.op); if (va.aviso) ta.push(va.aviso);
});
return { ops: sa, avisos: ta };
}
function la(qa, ra) {
var sa = b("MadEngEntrada", "./madengentrada.js"), ta = qa && qa.motor; if (!sa || !A(ta) || !ta.entrada) return null;
var ua = sa.estadoPadrao(); ua.tip = (ta.tip === "T3L" || ta.tip === "T3TU") ? "T3" : ta.tip; ua.obra = ma(ua.obra, p(ra || {})); ua[ta.tip === "T2" ? "t2" : (ta.tip === "T4" ? "t4" : "t3")] = p(ta.entrada);
return ua;
}
function ma(qa, ra) { var sa = {}; Object.keys(qa || {}).forEach(function (ta) { sa[ta] = qa[ta]; }); Object.keys(ra || {}).forEach(function (ta) { sa[ta] = ra[ta]; }); return sa; }
function na(qa, ra) {
var sa = la(qa, ra); if (!sa) return { motivo: "o cálculo não traz a entrada do módulo (recalcule a madeira)" };
var ta = b("MadEngEntrada", "./madengentrada.js"), ua = b("MadEngWorker", "./madengworker.js"), va = ta.validar(sa);
if (!va.ok) return { motivo: va.falta.map(function (wa) { return wa.texto; }).join(" "), pendente: true };
return { sol: ua.solicitacao(sa, "A"), estado: sa };
}
function oa(qa, ra) {
ra = ra || {}; var sa = ra.obra || {}, ta = qa && qa.tipologia, ua = { tipologia: ta };
var va = ta === "T4" ? b("MadT4Saidas", "./madt4saidas.js") : (ta === "T3TU" ? b("MadT3TUSaidas", "./madt3tusaidas.js") : (ta === "T3L" ? b("MadT3LSaidas", "./madt3lsaidas.js") : (ta === "T3" ? b("MadT3Saidas", "./madt3saidas.js") : b("MadEngT2Doc", "./madengt2doc.js"))));
var wa = ta === "T4" ? b("MadEngT4", "./madt4pranchas.js") : (ta === "T3TU" ? b("MadEngT3TU", "./madt3tupranchas.js") : (ta === "T3L" ? b("MadEngT3L", "./madt3lpranchas.js") : (ta === "T3" ? b("MadEngT3", "./madt3pranchas.js") : b("MadEngT2", "./madengt2pranchas.js"))));
if (!va) return { ok: false, motivo: "o gerador de saídas da " + ta + " não carregou" };
ua.memorial = va.memorial(qa, { obra: { nome: sa.nome, cidade: sa.cidade }, documento: { numero: (ra.codigo || "COB") + "-MEM", revisao: "R00", data: ra.data || "2026-01-01" }, responsavel: {}, nomeOpcao: qa.nomeOpcao });
ua.manual = va.manual(qa, { obra: { nome: sa.nome }, documento: { revisao: "R00" }, preliminar: !!ra.preliminar });
ua.pranchas = wa ? wa.gerar(qa, { obra: sa.nome || "", local: sa.cidade || "", codigo: ra.codigo || "COB", revisao: "R00", empresa: "RA Engenharia", nomeOpcao: qa.nomeOpcao, preliminar: !!ra.preliminar }) : null;
ua.orcamento = qa.orcamento ? { custo_direto: qa.orcamento.custo_direto, preco: qa.orcamento.preco, itens: l(qa.orcamento.itens).length, ligacoes: l(qa.orcamento.itens).filter(function (xa) { return /chapa|pino|ligaç/i.test(String(xa.descricao || xa.item || "")); }).length } : null;
ua.ok = !!(ua.memorial && ua.memorial.ok);
return ua;
}
var pa = { VERSAO: q, PAPEL: r, escolher: x, limiteFinkSimples: w, payload: z, payloadValido: A, geometriaMundo: ca,
conferirEncontros: fa, caixasDe: Y, quadro: aa, migrar: ha, migrarTudo: ka, volumeAssinado: ba, resolverMotor: H, calcularMotor: E, semearMotor: K, paraTexto: I, deTexto: J, emCache: G, aquecer: W, pendentes: U, completarAgora: V, assincrono: Q, cacheMotor: L, estadoDoModulo: la, solicitar: na, saidas: oa };
a.MadTelhadoDes = pa;
if (typeof module !== "undefined" && module.exports) module.exports = pa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
