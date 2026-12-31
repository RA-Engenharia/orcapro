/*RA:9fa80b15e0d3b64af5686f6c0e002bbe:54c396ea6536a408e57995d82a3a05bf*/
(function (a) {
"use strict";
function b(qa, ra) { if (a[qa]) return a[qa]; if (typeof require === "function") { try { return require(ra); } catch (sa) {} } return null; }
function c() { return b("BimInst", "./biminst.js"); }
function d() { return b("HidMistFam", "./hidmistfam.js"); }
function e() { return b("HidTransp", "./biminsttransp.js"); }
function f(qa) { return Array.isArray(qa) ? qa : []; }
function g(qa, ra) { if (qa === null || qa === undefined || qa === "") return ra; var sa = Number(qa); return isFinite(sa) ? sa : ra; }
function h(qa) { return JSON.parse(JSON.stringify(qa)); }
function i(qa) { return Math.round(qa * 10000) / 10000; }
function j(qa, ra) { return qa.toFixed(ra == null ? 2 : ra).replace(".", ","); }
var k = {
perna: 0.07,
entrada: 0.075,
folga: 0.005,
folgaBoa: 0.010,
corpo: 0.006,
mesmaProf: 0.002,
face: 0.004,
raio: 2.5,
margemCurva: 0.02,
desvio: [[0.07, 90], [0.05, 45]],
meioDesvio: 0.045,
descer: [0.75, 1.20],
alvo: 1.00,
alcance: [0.075, 0.09, 0.11, 0.14, 0.18, 0.24, 0.32],
tomada: [0.10, 0.12, 0.15, 0.20, 0.28, 0.40]
};
var l = { joelho: 1, te: 0.6, curva: 1.4, metro: 1.2, torto: 2.0, apertado: 0.8, altura: 2.0 };
var m = "cx:curva_transposicao", n = "hid-chuveiro";
function o(qa, ra) { return { x: ra.x - qa.x, y: ra.y - qa.y, z: ra.z - qa.z }; }
function p(qa, ra) { return qa.x * ra.x + qa.y * ra.y + qa.z * ra.z; }
function q(qa, ra) { var sa = o(qa, ra); return Math.sqrt(p(sa, sa)); }
function r(qa) { var ra = Math.sqrt(p(qa, qa)) || 1; return { x: qa.x / ra, y: qa.y / ra, z: qa.z / ra }; }
function s(qa, ra, sa) { return { x: qa.x + ra.x * sa, y: qa.y + ra.y * sa, z: qa.z + ra.z * sa }; }
function t(qa, ra, sa, ta, ua) {
var va = o(qa, ra), wa = o(sa, ta), xa = o(sa, qa), ya = p(va, va), za = p(wa, wa), Aa = p(wa, xa), Ba, Ca;
if (ya <= 1e-12 && za <= 1e-12) return q(qa, sa);
if (ya <= 1e-12) { Ba = 0; Ca = Math.max(0, Math.min(1, Aa / za)); }
else {
var Da = p(va, xa);
if (za <= 1e-12) { Ca = 0; Ba = Math.max(0, Math.min(1, -Da / ya)); }
else {
var Ea = p(va, wa), Fa = ya * za - Ea * Ea;
Ba = Fa > 1e-12 ? Math.max(0, Math.min(1, (Ea * Aa - Da * za) / Fa)) : 0;
Ca = (Ea * Ba + Aa) / za;
if (Ca < 0) { Ca = 0; Ba = Math.max(0, Math.min(1, -Da / ya)); } else if (Ca > 1) { Ca = 1; Ba = Math.max(0, Math.min(1, (Ea - Da) / ya)); }
}
}
var Ga = s(qa, va, Ba), Ha = s(sa, wa, Ca); if (ua) ua.P = { x: (Ga.x + Ha.x) / 2, y: (Ga.y + Ha.y) / 2, z: (Ga.z + Ha.z) / 2 };
return q(Ga, Ha);
}
function u(qa) { return f(qa && qa.instalacoes && qa.instalacoes.trechos); }
function v(qa) { return f(qa && qa.instalacoes && qa.instalacoes.acessorios); }
function w(qa) { return !!qa && (qa.sistema === "agua_fria" || qa.sistema === "agua_quente"); }
function x(qa) { var ra = e(); return (ra && ra.deDe ? ra.deDe(qa) : g(qa.dn, 0)) / 1000; }
function y(qa, ra) { return f(qa && qa.familias).filter(function (sa) { return String(sa.id) === String(ra); })[0] || null; }
function z(qa, ra) { try { return typeof qa === "function" ? qa(ra.famId, ra.tipoId, ra.inst || {}) : null; } catch (sa) { return null; } }
function A(qa, ra) {
var sa = b("HidSelecao", "./hidselecao.js"), ta = sa && sa.simular ? sa.simular(qa, ra) : qa, ua = f(ta.familias).map(function (xa) { return xa; }), va = false;
(function xa(ya) {
f(ya).forEach(function (za) {
if (!za) return; if (za.op === "lote") { xa(za.ops); return; }
if (za.op === "familia") { ua = ua.filter(function (Aa) { return String(Aa.id) !== String(za.id); }); ua.push({ id: za.id, famId: za.famId, tipoId: za.tipoId || "", x: g(za.x, 0), y: g(za.y, 0), z: g(za.z, 0), rotY: g(za.rotY, 0), inst: h(za.inst || {}), host: null, nivelId: za.nivelId }); va = true; }
else if (za.op === "instancia") { ua = ua.map(function (Aa) { if (String(Aa.id) !== String(za.id)) return Aa; var Ba = h(Aa); if (za.tipoId != null) Ba.tipoId = String(za.tipoId); Object.keys(za.inst || {}).forEach(function (Ca) { Ba.inst[Ca] = za.inst[Ca]; }); return Ba; }); va = true; }
else if (za.op === "apagar" && y({ familias: ua }, za.id)) { ua = ua.filter(function (Aa) { return String(Aa.id) !== String(za.id); }); va = true; }
});
})(ra);
if (!va) return ta;
var wa = {}; Object.keys(ta).forEach(function (xa) { wa[xa] = ta[xa]; }); wa.familias = ua; return wa;
}
function B(qa, ra) {
if (!qa) return null;
if (qa.famId === n) { var sa = (ra && ra.valores) || {}; return sa.Eletrico ? null : "chuveiro"; }
if (d() && d().ehMisturador(qa.famId)) return null;
if (qa.famId === "hid-ducha-higienica") return "ducha_higienica";
if (/bancada|cuba|lavatorio|pia|misturador|tanque/.test(String(qa.famId))) return "metal_proprio";
return "outro";
}
function C(qa) {
var ra = f(qa && qa.conectores); return { af: ra.filter(function (sa) { return sa.sistema === "agua_fria"; })[0] || null, aq: ra.filter(function (sa) { return sa.sistema === "agua_quente"; })[0] || null };
}
function D(qa, ra) { var sa = d(); return f(qa && qa.familias).filter(function (ta) { return sa && sa.ehMisturador(ta.famId) && ta.inst && String(ta.inst.Ponto || "") === String(ra); }); }
function E(qa, ra, sa) { var ta = c(), ua = ta ? ta.TOL_CONECTOR : 0.03; return u(qa).some(function (va) { return va.sistema === sa && (q(va.p1, ra) <= ua || q(va.p2, ra) <= ua); }); }
function F(qa, ra) {
var sa = c(), ta = []; if (!sa) return ta;
var ua = sa.conectoresDoEstado(qa, ra), va = {};
ua.forEach(function (wa) { var xa = va[wa.famInst] = va[wa.famInst] || { af: [], aq: [] }; if (wa.sistema === "agua_fria") xa.af.push(wa); else if (wa.sistema === "agua_quente") xa.aq.push(wa); });
f(qa && qa.familias).forEach(function (wa) {
var xa = va[wa.id]; if (!xa || !xa.af.length || !xa.aq.length) return;
var ya = B(wa, z(ra, wa)); if (!ya || ya === "outro") return;
var za = xa.af.some(function (Ba) { return E(qa, Ba, "agua_fria"); }), Aa = xa.aq.some(function (Ba) { return E(qa, Ba, "agua_quente"); });
ta.push({ famInst: String(wa.id), famId: wa.famId, cenario: ya, comAF: za, comAQ: Aa, montado: ya === "metal_proprio", ponto: { x: xa.aq[0].x, y: xa.aq[0].y, z: xa.aq[0].z } });
});
return ta;
}
function G(qa) {
var ra = g(qa.rotY, 0), sa = Math.cos(ra), ta = Math.sin(ra), ua = { x: sa, y: 0, z: -ta }, va = { x: -ta, y: 0, z: -sa };
return {
U: ua, W: va,
L: function (wa) { var xa = { x: wa.x - qa.x, y: wa.y - qa.y, z: wa.z - qa.z }; return { x: xa.x * ua.x + xa.z * ua.z, y: xa.y, z: xa.x * va.x + xa.z * va.z }; },
M: function (wa) { return { x: i(qa.x + ua.x * wa.x + va.x * wa.z), y: i(qa.y + wa.y), z: i(qa.z + ua.z * wa.x + va.z * wa.z) }; }
};
}
function H(qa, ra, sa) {
var ta = null;
f(qa && qa.caixas).forEach(function (ua) {
if (!ua || ua.tipo !== "parede" || !(ua.comprimento > 0) || !(ua.espessura > 0)) return;
var va = g(ua.rotY, 0), wa = { x: Math.cos(va), y: 0, z: -Math.sin(va) }, xa = { x: Math.sin(va), y: 0, z: Math.cos(va) };
if (Math.abs(wa.x * sa.U.x + wa.z * sa.U.z) < 0.99) return;
var ya = { x: ra.x - ua.cx, y: 0, z: ra.z - ua.cz }, za = p(ya, wa), Aa = Math.abs(p(ya, xa)) - ua.espessura / 2, Ba = Math.abs(za) - ua.comprimento / 2;
if (Ba > 0 || Math.abs(Aa) > 0.05) return;
if (ta && Math.abs(Aa) >= ta.d) return;
var Ca = wa.x * sa.U.x + wa.z * sa.U.z > 0 ? 1 : -1;
ta = { d: Math.abs(Aa), esp: ua.espessura, u0: Ca > 0 ? -ua.comprimento / 2 - za : za - ua.comprimento / 2, u1: Ca > 0 ? ua.comprimento / 2 - za : za + ua.comprimento / 2, id: ua.id };
});
return ta;
}
function I(qa, ra, sa, ta, ua, va) {
va = va || {}; var wa = va.ignorar || {};
var xa = c(), ya = xa.TOL, za = xa.TOL_CONECTOR, Aa = u(qa).filter(function (ab) { return ab.sistema === sa && !wa[ab.id]; }), Ba = v(qa).filter(function (ab) { return ab.sistema === sa; });
var Ca = {}, Da = [], Ea = ra, Fa = null, Ga = 0, Ha = null, Ia = null;
function Ja(ab, bb, cb) { return q(ab, bb) <= cb; }
function Ka(ab, bb) { return Aa.filter(function (cb) { return !Ca[cb.id] && (Ja(cb.p1, ab, bb) || Ja(cb.p2, ab, bb)); }); }
function La(ab) { return Aa.filter(function (bb) { return !Ca[bb.id] && !Ja(bb.p1, ab, ya) && !Ja(bb.p2, ab, ya) && t(ab, ab, bb.p1, bb.p2) <= ya; }); }
function Ma(ab) { return Ba.filter(function (bb) { return Da.indexOf(bb) < 0 && bb.a && bb.b && (Ja(bb.a, ab, ya) || Ja(bb.b, ab, ya)); })[0] || null; }
var Na = Ka(ra, za)[0]; if (!Na) return { ok: false, motivo: "nenhum tubo chega neste ponto" };
var Oa = Na;
while (Oa && Ga++ < 12) {
var Pa = Ja(Oa.p1, Ea, Ga === 1 ? za : ya), Qa = Pa ? Oa.p1 : Oa.p2, Ra = Pa ? Oa.p2 : Oa.p1, Sa = ta.L({ x: Ra.x, y: Ra.y, z: Ra.z }), Ta = ta.L(Qa), Ua = r(o(Ta, Sa));
if (Ga === 1) { Ha = Oa.dn; Ia = Oa.material; }
var Va = Math.abs(Ua.z) > 0.9, Wa = ua && Math.abs(Ua.y) > 0.9 && Ua.y < 0;
if (!Va && !Wa) return { ok: true, tira: Object.keys(Ca), acTira: Da, T: Oa, livre: Qa, fonte: Ra, dn: Fa ? Fa.dn : Oa.dn, dnPonto: Ha, material: Oa.material, serve: false, ts: Aa };
Ca[Oa.id] = 1; Fa = Oa; Ea = Ra; Ha = Math.max(g(Ha, 0), Oa.dn);
var Xa = Ma(Ea), Ya = Ka(Ea, ya), Za = La(Ea);
if (Xa && !Ya.length && !Za.length) {
if (!/pressao/.test(String(Xa.acessorio || Xa.famId))) return { ok: false, motivo: "há um registro (" + Xa.id + ") entre o ponto e o ramal: tire-o ou mude-o de lugar" };
Da.push(Xa); Ea = Ja(Xa.a, Ea, ya) ? Xa.b : Xa.a; Ya = Ka(Ea, ya); Za = La(Ea);
}
var _a = Ya.concat(Za);
if (!_a.length && va.fonte) { var $a = Aa.filter(function (ab) { return String(ab.id) === String(va.fonte); })[0]; if ($a) return { ok: true, tira: Object.keys(Ca), acTira: Da, T: null, no: null, candidatos: [$a], dn: Fa.dn, dnPonto: Ha, material: Fa.material, serve: true, ts: Aa }; }
if (!_a.length) return { ok: false, motivo: "o tubo que alimenta o ponto termina solto" };
if (_a.length === 1 && Ya.length === 1) { Oa = Ya[0]; continue; }
return { ok: true, tira: Object.keys(Ca), acTira: Da, T: null, no: Ea, candidatos: _a, dn: Fa.dn, dnPonto: Ha, material: Fa.material, serve: true, dirNo: { x: Ta.x - Sa.x, y: Ta.y - Sa.y, z: Ta.z - Sa.z }, ts: Aa };
}
return { ok: false, motivo: "não achei o tubo que alimenta o ponto" };
}
function J(qa, ra) {
var sa = [];
function ta(xa, ya) { var za = r(o(xa, ya)); return Math.abs(za.x) > 0.999 ? "u" : (Math.abs(za.y) > 0.999 ? "v" : null); }
if (!qa.serve) { var ua = ra.L(qa.fonte), va = ra.L(qa.livre), wa = ta(ua, va); if (wa) sa.push({ t: qa.T, eixo: wa, S: ua, E: va, livre: true, pontaP1: q(qa.T.p1, qa.livre) <= q(qa.T.p2, qa.livre) }); return sa; }
qa.candidatos.forEach(function (xa) { var ya = ra.L(xa.p1), za = ra.L(xa.p2), Aa = ta(ya, za); if (Aa) sa.push({ t: xa, eixo: Aa, S: ya, E: za, livre: false, no: qa.no ? ra.L(qa.no) : null }); });
return sa;
}
function K(qa, ra, sa) {
var ta = [];
function ua(va, wa) { return Math.abs(va - wa) <= k.mesmaProf; }
qa.forEach(function (va) {
var wa = va.S, xa = va.E, ya;
function za(Ca, Da) {
var Ea = Da === "u" ? wa.x : wa.y, Fa = Da === "u" ? xa.x : xa.y, Ga = Fa >= Ea ? 1 : -1;
if (va.livre) return (Ca - Ea) * Ga >= k.perna;
if (va.no && Math.abs(Ca - (Da === "u" ? va.no.x : va.no.y)) <= 0.001) return true;
return (Ca - Ea) * Ga >= k.perna && (Fa - Ca) * Ga >= k.perna;
}
if (va.eixo === "u") {
if (va.livre && ua(wa.y, ra.y) && ua(wa.z, ra.z) && (wa.x - ra.x) * sa > k.entrada && (xa.x - wa.x) * sa < 0) ta.push({ linha: va, novoE: { x: ra.x, y: wa.y, z: wa.z }, pts: [], joelhos: 0 });
if (Math.abs(wa.y - ra.y) >= k.perna) k.alcance.forEach(function (Ca) {
var Da = ra.x + sa * Ca; if (!za(Da, "u")) return;
var Ea = { x: Da, y: wa.y, z: wa.z }, Fa = { x: Da, y: ra.y, z: ra.z };
ta.push({ linha: va, novoE: va.livre ? Ea : null, te: !va.livre, pts: [Ea, Fa, ra], joelhos: 1 + (va.livre ? 1 : 0) });
});
} else {
if ((wa.x - ra.x) * sa >= k.entrada - 1e-6 && ua(wa.z, ra.z) && za(ra.y, "v")) { var Aa = { x: wa.x, y: ra.y, z: wa.z }; ta.push({ linha: va, novoE: va.livre ? Aa : null, te: !va.livre, pts: [Aa, ra], joelhos: va.livre ? 1 : 0 }); }
var Ba = va.livre ? (wa.y > xa.y ? 1 : -1) : 0;
k.tomada.forEach(function (Ca) {
for (ya = -1; ya <= 1; ya += 2) {
if (Ba && ya !== Ba) continue;
var Da = ra.y + ya * Ca; if (!za(Da, "v")) continue;
k.alcance.forEach(function (Ea) {
var Fa = ra.x + sa * Ea, Ga = { x: wa.x, y: Da, z: wa.z }, Ha = { x: Fa, y: Da, z: ra.z }, Ia = { x: Fa, y: ra.y, z: ra.z };
if (q(Ga, Ha) < k.perna) return;
ta.push({ linha: va, novoE: va.livre ? Ga : null, te: !va.livre, pts: [Ga, Ha, Ia, ra], joelhos: 2 + (va.livre ? 1 : 0) });
});
}
});
}
});
ta.forEach(function (va) { va.comp = 0; va.torto = 0; for (var wa = 1; wa < va.pts.length; wa++) { var xa = va.pts[wa - 1], ya = va.pts[wa], za = Math.abs(xa.z - ya.z), Aa = q(xa, ya); va.comp += Aa; if (za > 0.012 && Aa > 0.2) va.torto++; else if (za > 0.012) va.torto += 0.15; } });
return ta;
}
function L(qa, ra, sa, ta, ua) {
var va = [], wa = qa.linha, xa;
if (wa.livre && qa.novoE) va.push({ id: String(wa.t.id), base: true, sistema: ra, material: wa.t.material, dn: wa.t.dn, p1: wa.S, p2: qa.novoE });
for (xa = 1; xa < qa.pts.length; xa++) va.push({ id: ua + xa, sistema: ra, material: ta, dn: sa, p1: qa.pts[xa - 1], p2: qa.pts[xa] });
return va;
}
function M(qa) { return x(qa) / 2; }
function N(qa, ra) { return q(qa.p1, ra.p1) < 1e-6 || q(qa.p1, ra.p2) < 1e-6 || q(qa.p2, ra.p1) < 1e-6 || q(qa.p2, ra.p2) < 1e-6; }
function O(qa, ra, sa, ta) {
var ua = e(); if (!ua || !w(qa) || !w(ra)) return null;
var va = [[qa, ra], [ra, qa]], wa, xa;
for (wa = 0; wa < 2; wa++) {
var ya = va[wa][0], za = va[wa][1], Aa = ua.regra(ya.dn, ya.material); if (!Aa) continue;
var Ba = ua.cruzamento3(ya, za); if (!Ba) continue;
var Ca = [Ba.n.z >= 0 ? 1 : -1]; Ca.push(-Ca[0]);
for (xa = 0; xa < 2; xa++) {
var Da = ua.par(sa, ya, za, { lado: Ca[xa], margem: k.margemCurva }); if (!Da.ok) continue;
var Ea = Da.P.z + Da.dir.z * Aa.hArco, Fa = M(ya);
if (Math.abs(Da.dir.z) > 0.7 && ((Da.dir.z > 0 && ta != null && Ea + Fa > ta - k.face) || (Da.dir.z < 0 && Ea - Fa < k.face))) continue;
return { t: ya, x: za, P: Da.P, dir: Da.dir, R: Aa, lado: Ca[xa] };
}
}
return null;
}
function P(qa, ra, sa) {
var ta = e(); if (!ta || !w(qa) || !w(ra)) return null; var ua = [[qa, ra], [ra, qa]], va, wa, xa;
for (xa = 0; xa < k.desvio.length; xa++) for (va = 0; va < 2; va++) {
var ya = ua[va][0], za = ua[va][1], Aa = ta.cruzamento3(ya, za); if (!Aa) continue;
var Ba = k.desvio[xa][0], Ca = k.desvio[xa][1], Da = M(ya), Ea = M(za), Fa = Math.max(k.meioDesvio, Da + Ea + k.folgaBoa), Ga = Ca === 45 ? Ba : 0, Ha = r(o(ya.p1, ya.p2));
if (Ba - Da - Ea < k.folga || q(ya.p1, Aa.P) < Fa + Ga + k.perna || q(ya.p2, Aa.P) < Fa + Ga + k.perna) continue;
for (wa = 0; wa < 2; wa++) {
var Ia = (Aa.n.z >= 0 ? 1 : -1) * (wa ? -1 : 1), Ja = { x: Aa.n.x * Ia, y: Aa.n.y * Ia, z: Aa.n.z * Ia }; if (sa && !sa(Aa.P, Ja, Ba, Da)) continue;
return { t: ya, x: za, P: Aa.P, dir: Ja, h: Ba, ang: Ca, folga: Math.min(Ba, Ca === 45 ? (Fa + Ba) * Math.SQRT1_2 : Fa) - Da - Ea,
desvio: [s(Aa.P, Ha, -(Fa + Ga)), s(s(Aa.P, Ha, -Fa), Ja, Ba), s(s(Aa.P, Ha, Fa), Ja, Ba), s(Aa.P, Ha, Fa + Ga)] };
}
}
return null;
}
function Q(qa, ra) { var sa = b("BimInstColocar", "./biminstcolocar.js"), ta = c().opDoTrecho(ra), ua = sa && sa.marcasDe ? sa.marcasDe(qa.ops, ra.id) : {}; Object.keys(ua).forEach(function (va) { if (ta[va] === undefined) ta[va] = ua[va]; }); return ta; }
function R(qa, ra) { var sa = ra, ta = 2; while (qa[sa]) sa = ra + "-" + ta++; qa[sa] = 1; return sa; }
function S(qa) { var ra = {}; u(qa).concat(v(qa), f(qa.instalacoes && qa.instalacoes.pecas), f(qa.familias), f(qa.caixas)).forEach(function (sa) { if (sa && sa.id != null) ra[String(sa.id)] = 1; }); return ra; }
function T(qa, ra) { var sa = { ok: false, ops: [], avisos: [], motivo: qa }; Object.keys(ra || {}).forEach(function (ta) { sa[ta] = ra[ta]; }); return sa; }
function U(qa, ra, sa) {
sa = sa || {}; var ta = c(), ua = d(), va = qa.estado, wa = qa.avaliarFam; if (!ta || !ua || !e()) return T("o motor do misturador não carregou");
var xa = y(va, ra); if (!xa) return T("aparelho " + ra + " não encontrado");
var ya = z(wa, xa), za = B(xa, ya), Aa = C(ya);
if (za !== "chuveiro") return T(za === "metal_proprio" ? "a própria peça já é o misturador (dois pontos com engate)" : "este aparelho não usa misturador de embutir");
if (!Aa.af || !Aa.aq) return T("o ponto não recebe as duas águas");
if (ya.valores && ya.valores.No_teto) return T("chuveiro de teto: escolha a parede do misturador à mão (o braço não está na parede)");
var Ba = G(xa), Ca = H(va, xa, Ba), Da = ta.conectoresDoEstado({ familias: [xa] }, wa);
var Ea = Da.filter(function (rb) { return rb.sistema === "agua_fria"; })[0], Fa = Da.filter(function (rb) { return rb.sistema === "agua_quente"; })[0];
var Ga = sa.fonte || {}, Ha = I(va, Ea, "agua_fria", Ba, true, { ignorar: sa.ignorar, fonte: Ga.af }), Ia = I(va, Fa, "agua_quente", Ba, false, { ignorar: sa.ignorar, fonte: Ga.aq });
if (!Ha.ok) return T("água fria: " + Ha.motivo); if (!Ia.ok) return T("água quente: " + Ia.motivo);
var Ja = J(Ha, Ba), Ka = J(Ia, Ba);
if (!Ja.length) return T("água fria: o tubo que alimenta o chuveiro não corre pela parede dele"); if (!Ka.length) return T("água quente: o tubo que alimenta o chuveiro não corre pela parede dele");
var La = Ha.material === "ppr" && Ia.material === "ppr", Ma = sa.forma || (La ? "ppr" : "dois");
var Na = sa.modelo ? ua.modelo(sa.modelo) : ua.escolher({ cenario: sa.cenario || "chuveiro", dn: Math.max(g(Ha.dn, 0), 0), forma: Ma }); if (!Na) return T("não há misturador no catálogo para este ponto");
var Oa = b("HidFamilias", "./hidfamilias.js").porId(ua.FAM_ID), Pa = z(wa, { famId: ua.FAM_ID, tipoId: Na.id, inst: {} }); if (!Oa || !Pa) return T("a família do misturador não carregou");
var Qa = Pa.valores, Ra = Qa.Face_a_face / 2, Sa = Qa.Raio_corpo, Ta = Qa.Saida_acima, Ua = Qa.DN_saida, Va = Ia.material, Wa = Ha.dn, Xa = Math.max(g(Ia.dnPonto, 0), 0) || Ia.dn;
if (/^cpvc$/.test(String(Va)) && Ua === 20) Ua = 22;
var Ya = {}; Ha.tira.concat(Ia.tira, Object.keys(sa.ignorar || {})).forEach(function (rb) { Ya[rb] = 1; });
Ja.concat(Ka).forEach(function (rb) { if (rb.livre) Ya[rb.t.id] = 1; });
var Za = u(va).filter(function (rb) { return !Ya[rb.id] && rb.dn > 0 && t({ x: xa.x, y: xa.y - k.alvo, z: xa.z }, { x: xa.x, y: xa.y, z: xa.z }, rb.p1, rb.p2) <= k.raio; })
.map(function (rb) { return { id: String(rb.id), sistema: rb.sistema, material: rb.material, dn: rb.dn, p1: Ba.L(rb.p1), p2: Ba.L(rb.p2), r: M(rb) }; });
var _a = f(va.familias).filter(function (rb) { return ua.ehMisturador(rb.famId) && Math.hypot(rb.x - xa.x, rb.z - xa.z) < k.raio; }).map(function (rb) {
var sb = z(wa, rb), tb = G(rb), ub = sb && sb.valores; if (!ub) return null;
return { p1: Ba.L(tb.M({ x: -ub.Face_a_face / 2, y: 0, z: ub.Embutimento })), p2: Ba.L(tb.M({ x: ub.Face_a_face / 2, y: 0, z: ub.Embutimento })), r: ub.Raio_corpo };
}).filter(Boolean);
var $a = [], ab = -k.descer[1], bb = -k.descer[0];
function cb(rb) { if (rb < ab - 1e-6 || rb > bb + 1e-6 || $a.some(function (sb) { return Math.abs(sb - rb) < 0.004; })) return; $a.push(i(rb)); }
Ja.concat(Ka).forEach(function (rb) { if (rb.eixo === "u") { cb(rb.S.y); k.tomada.forEach(function (sb) { cb(rb.S.y + sb); cb(rb.S.y - sb); }); } });
if (g(sa.altura, null) != null) { $a = [i(sa.altura)]; ab = 1; bb = 0; }
Ha.acTira.forEach(function (rb) { cb(Ba.L(rb.centro).y); }); cb(Ba.L(Fa).y); cb(-k.alvo); for (var db = ab; db <= bb; db += 0.05) cb(db);
var eb = []; function fb(rb) { rb = i(Math.max(Qa.Embutimento_minimo, Math.min(Qa.Embutimento_maximo, rb))); if (Ca && rb + Sa > Ca.esp - k.face) return; if (!eb.some(function (sb) { return Math.abs(sb - rb) < 0.0015; })) eb.push(rb); }
Ja.concat(Ka).forEach(function (rb) { fb(rb.S.z); }); fb((Qa.Embutimento_minimo + Qa.Embutimento_maximo) / 2); fb(Qa.Embutimento_minimo);
if (!eb.length) return T("a parede (" + j(Ca.esp * 100, 0) + " cm) não comporta o misturador embutido");
function gb(rb, sb, tb, ub) { return Math.abs(sb.z) <= 0.7 || ((!Ca || rb.z + sb.z * tb + ub <= Ca.esp - k.face) && rb.z + sb.z * tb - ub >= k.face); }
function hb(rb, sb, tb) {
var ub = O(rb, sb, tb, Ca ? Ca.esp : null); if (ub) return { t: ub.t.id, x: ub.x.id, P: ub.P, dir: ub.dir, R: ub.R, custo: l.curva };
ub = P(rb, sb, gb); return ub ? { t: ub.t.id, x: ub.x.id, P: ub.P, dir: ub.dir, desvio: ub.desvio, folga: ub.folga, custo: l.joelho * 4 } : null;
}
function ib(rb, sb, tb) {
var ub = 0, vb = [], wb, xb;
for (wb = 0; wb < rb.length; wb++) {
var yb = rb[wb], zb = M(yb), Ab = [yb.p1, yb.p2], Bb;
for (Bb = 0; Bb < 2; Bb++) {
if (Ab[Bb].z < zb + k.face - 1e-6 && !yb.toco) return null;
if (Ca && !yb.base && (Ab[Bb].z + zb > Ca.esp - k.face || Ab[Bb].x < Ca.u0 + zb + k.face || Ab[Bb].x > Ca.u1 - zb - k.face)) return null;
}
for (xb = 0; xb < Za.length; xb++) {
var Cb = Za[xb]; if (tb && tb[Cb.id] && (tb[Cb.id] === yb.id || yb.sistema === Cb.sistema && jb(yb, Cb))) continue;
if (yb.base && yb.sistema === Cb.sistema && jb(yb, Cb)) continue;
var Db = t(yb.p1, yb.p2, Cb.p1, Cb.p2) - zb - Cb.r; if (Db >= k.folgaBoa) continue;
if (Db >= k.folga) { ub += l.apertado; continue; }
var Eb = hb(yb, Cb, Za.concat(sb)); if (!Eb) return null;
vb.push(Eb); ub += Eb.custo;
}
for (xb = 0; xb < _a.length; xb++) if (t(yb.p1, yb.p2, _a[xb].p1, _a[xb].p2) - zb - _a[xb].r < k.corpo) return null;
}
return { custo: ub, curvas: vb };
}
function jb(rb, sb) { return t(rb.p1, rb.p1, sb.p1, sb.p2) < 0.002 || t(rb.p2, rb.p2, sb.p1, sb.p2) < 0.002 || t(sb.p1, sb.p1, rb.p1, rb.p2) < 0.002 || t(sb.p2, sb.p2, rb.p1, rb.p2) < 0.002; }
function kb(rb, sb, tb) {
var ub = 0, vb = [], wb, xb;
for (wb = 0; wb < rb.length; wb++) for (xb = 0; xb < sb.length; xb++) {
if (rb[wb].sistema === sb[xb].sistema && N(rb[wb], sb[xb])) continue;
var yb = t(rb[wb].p1, rb[wb].p2, sb[xb].p1, sb[xb].p2) - M(rb[wb]) - M(sb[xb]); if (yb >= k.folgaBoa) continue;
if (yb >= k.folga) { ub += l.apertado; continue; }
var zb = hb(rb[wb], sb[xb], Za.concat(tb)); if (!zb) return null;
vb.push(zb); ub += zb.custo;
}
return { custo: ub, curvas: vb };
}
function lb(rb, sb) {
return rb.every(function (tb) {
if (tb.desvio) { var ub = sb.concat(Za).filter(function (Bb) { return Bb.id === tb.t; })[0]; return !!ub && [0, 1, 2].every(function (Bb) { return sb.concat(Za).every(function (Cb) { return Cb.id === tb.t || t(tb.desvio[Bb], tb.desvio[Bb + 1], Cb.p1, Cb.p2) - M(ub) - M(Cb) >= k.folga; }) && _a.every(function (Cb) { return t(tb.desvio[Bb], tb.desvio[Bb + 1], Cb.p1, Cb.p2) - M(ub) - Cb.r >= k.folga; }); }); }
var vb = s(tb.P, tb.dir, tb.R.hArco), wb = sb.concat(Za).filter(function (Bb) { return Bb.id === tb.t; })[0]; if (!wb) return false;
var xb = r(o(wb.p1, wb.p2)), yb = s(vb, xb, -tb.R.raio), zb = s(vb, xb, tb.R.raio), Ab = tb.R.meioDe / 1000;
return sb.concat(Za).every(function (Bb) { return Bb.id === tb.t || Bb.id === tb.x || t(yb, zb, Bb.p1, Bb.p2) - Ab - M(Bb) >= k.folga; }) && _a.every(function (Bb) { return t(yb, zb, Bb.p1, Bb.p2) - Ab - Bb.r >= k.folga; });
});
}
var mb = [];
$a.forEach(function (rb) {
eb.forEach(function (sb) {
var tb = { x: Ra, y: rb, z: sb }, ub = { x: -Ra, y: rb, z: sb }, vb = { p1: { x: -Ra, y: rb, z: sb }, p2: { x: Ra, y: rb, z: sb }, r: Sa };
if (_a.some(function (Bb) { return t(Bb.p1, Bb.p2, vb.p1, vb.p2) - Bb.r - Sa < k.corpo; })) return;
var wb = [{ id: "mi-1", sistema: "agua_quente", material: Va, dn: Ua, p1: { x: 0, y: rb + Ta, z: sb }, p2: { x: 0, y: 0, z: sb } }, { id: "mi-2", toco: true, sistema: "agua_quente", material: Va, dn: Ua, p1: { x: 0, y: 0, z: sb }, p2: { x: 0, y: 0, z: 0 } }];
if (Za.some(function (Bb) { return t(vb.p1, vb.p2, Bb.p1, Bb.p2) - Sa - Bb.r < k.corpo; })) return;
var xb = ib(wb, wb, null);
function yb(Bb, Cb, Db, Eb, Fb, Gb, Hb) {
return K(Bb, Cb, Db).map(function (Ib) {
var Jb = L(Ib, Eb, Fb, Gb, Hb), Kb, Lb = {}, Mb;
for (Kb = 0; Kb < Jb.length; Kb++) { if (Kb === Jb.length - 1) continue; if (t(Jb[Kb].p1, Jb[Kb].p2, vb.p1, vb.p2) - M(Jb[Kb]) - Sa < k.corpo) return null; }
for (Kb = 0; Kb < Jb.length; Kb++) for (Mb = Kb + 2; Mb < Jb.length; Mb++) if (t(Jb[Kb].p1, Jb[Kb].p2, Jb[Mb].p1, Jb[Mb].p2) - M(Jb[Kb]) - M(Jb[Mb]) < k.folga) return null;
if (!Ib.linha.livre) Lb[String(Ib.linha.t.id)] = Hb + "1";
var Nb = ib(Jb, Jb.concat(wb), Lb); if (!Nb) return null;
var Ob = kb(Jb, wb, Jb.concat(wb)); if (!Ob) return null;
return { c: Ib, segs: Jb, curvas: Nb.curvas.concat(Ob.curvas), custo: Nb.custo + Ob.custo + Ib.joelhos * l.joelho + (Ib.te ? l.te : 0) + Ib.comp * l.metro + Ib.torto * l.torto };
}).filter(Boolean).sort(function (Ib, Jb) { return Ib.custo - Jb.custo; }).slice(0, 14);
}
if (!xb) return;
var zb = yb(Ja, tb, 1, "agua_fria", Wa, Ha.material, "af-"), Ab = yb(Ka, ub, -1, "agua_quente", Xa, Ia.material, "aq-");
zb.forEach(function (Bb) { Ab.forEach(function (Cb) {
var Db = kb(Bb.segs, Cb.segs, Bb.segs.concat(Cb.segs, wb)); if (!Db) return;
var Eb = xb.curvas.concat(Bb.curvas, Cb.curvas, Db.curvas), Fb = Bb.custo + Cb.custo + Db.custo + xb.custo + l.altura * Math.max(0, Math.abs(rb + k.alvo) - 0.1);
if (mb.length >= 40 && Fb >= mb[mb.length - 1].custo) return;
if (Eb.length && !lb(Eb, Bb.segs.concat(Cb.segs, wb))) return;
mb.push({ custo: Fb, y: rb, w: sb, f: Bb, q: Cb, sobe: wb, curvas: Eb }); mb.sort(function (Gb, Hb) { return Gb.custo - Hb.custo; }); if (mb.length > 40) mb.length = 40;
}); });
});
});
if (!mb.length) return T("não achei caminho livre para as duas águas chegarem ao misturador nesta parede (" + (Ca ? "parede de " + j(Ca.esp * 100, 0) + " cm" : "parede não modelada") + "): afaste os tubos que passam atrás do chuveiro ou mude a altura do ramal");
var nb = null;
for (var ob = 0; ob < mb.length && ob < (sa.tentativas || 6); ob++) {
var pb = V(qa, xa, Na, mb[ob], { Q: Ba, KF: Ha, KQ: Ia, dnF: Wa, dnQ: Xa, dnMist: Ua, matMist: Va });
if (!pb.ok) { nb = pb.motivo; continue; }
if (sa.validar) { var qb = sa.validar(pb.ops); if (qb !== true) { nb = qb || "a conferência recusou"; continue; } }
pb.candidatas = mb.length; return pb;
}
return T("nenhum dos caminhos testados passou na conferência: " + (nb || "sem motivo"));
}
function V(qa, ra, sa, ta, ua) {
var va = d(), wa = ua.Q, xa = S(qa.estado), ya = [], za = {}, Aa = [], Ba = String(ra.id), Ca = { mist: Ba };
ua.KF.acTira.forEach(function (Sa) { ya.push({ op: "apagar", id: String(Sa.id), mist: Ba }); });
var Da = {}; ua.KF.acTira.forEach(function (Sa) { if (Sa.novoId != null) Da[String(Sa.novoId)] = 1; });
ua.KF.tira.concat(ua.KQ.tira).forEach(function (Sa) { if (!Da[Sa]) ya.push({ op: "apagar", id: String(Sa), mist: Ba }); });
var Ea = R(xa, Ba + "-misturador"), Fa = wa.M({ x: 0, y: ta.y, z: 0 });
var Ga = { op: "familia", id: Ea, famId: va.FAM_ID, tipoId: sa.id, x: Fa.x, y: Fa.y, z: Fa.z, rotY: g(ra.rotY, 0), inst: { Embutimento: ta.w, Ponto: Ba, Uso: "chuveiro" }, mist: Ba };
if (ra.nivelId != null) Ga.nivelId = ra.nivelId;
var Ha = W(qa, ta, ua); if (Ha) Ga.mistAntes = Ha;
ya.push(Ga, { op: "instancia", id: Ba, inst: { Misturador_externo: true }, mist: Ba });
[[ta.f, ua.KF, "af"], [ta.q, ua.KQ, "aq"], [{ segs: ta.sobe }, ua.KQ, "mi"]].forEach(function (Sa) {
var Ta = null;
Sa[0].segs.forEach(function (Ua) {
if (Ua.base) {
var Va = Sa[0].c.linha.t, Wa = Q(qa, Va), Xa = wa.M(Ua.p2), Ya = Sa[0].c.linha.pontaP1 ? "p1" : "p2";
Wa[Ya] = Xa; delete Wa[Ya === "p1" ? "pecaIni" : "pecaFim"]; Wa.mistDe = Ba; ya.push(Wa); za[Ua.id] = String(Va.id); return;
}
Ta = Ta || Sa[1].T || u(qa.estado).filter(function (_a) { return String(_a.id) === String(Sa[1].tira[0]); })[0];
var Za = { op: "trecho", id: R(xa, Ba + "-" + Ua.id), sistema: Ua.sistema, material: Ua.material, dn: Ua.dn, p1: wa.M(Ua.p1), p2: wa.M(Ua.p2) };
["pn", "classe", "serie", "nivelId"].forEach(function (_a) { if (Ta && Ta[_a] != null) Za[_a] = Ta[_a]; });
if (Sa[2] !== "af" && Ta && Ta.isolamento) Za.isolamento = true;
Za.mist = Ca.mist; za[Ua.id] = Za.id; ya.push(Za);
});
});
var Ia = A(qa.estado, ya), Ja = [], Ka = 0;
for (var La = 0; La < ta.curvas.length; La++) {
var Ma = ta.curvas[La], Na = { estado: Ia, avaliarFam: qa.avaliarFam, ops: f(qa.ops).concat(ya) }, Oa = Ma.desvio ? $(Na, za[Ma.t] || Ma.t, wa.M(Ma.P), Ma.desvio.map(wa.M), Ba) : _(Na, za[Ma.t] || Ma.t, za[Ma.x] || Ma.x, wa.M(Ma.P), Z(Ma.dir, wa));
if (!Oa.ok) return { ok: false, motivo: (Ma.desvio ? "o desvio" : "a curva de transposição") + " não entrou: " + Oa.motivo };
Oa.ops.forEach(function (Sa) { if (Sa.op === "trecho" && Oa.novos.indexOf(String(Sa.id)) >= 0) Sa.mist = Ba; });
ya = ya.concat(Oa.ops); Ia = A(Ia, Oa.ops); if (Ma.desvio) { Ka++; Aa.push("o tubo " + (za[Ma.t] || Ma.t) + " cruza outro e não há curva de transposição com medida para ele: desvio de quatro joelhos, a " + j(Ma.folga * 1000, 0) + " mm do outro tubo"); } else Ja.push(Oa.P);
}
if (Ga.mistAntes) Ga.mistDepois = X(Ia, Ga.mistAntes);
var Pa = ba(Ia, Y(ta, za)), Qa = Pa.length ? Pa[0] : null, Ra = Pa.filter(function (Sa) { return Sa.folga < (Sa.sobArco ? 0 : k.folga - 1e-6); })[0];
if (Ra) { Qa = Ra; return { ok: false, motivo: "os tubos " + Qa.a + " e " + Qa.b + " ficariam a " + j(Qa.folga * 1000, 0) + " mm" }; }
return { ok: true, ops: ya, estado: Ia, id: Ea, tipo: sa.id, altura: ta.y, folga: Qa ? Qa.folga : null, curvas: Ja, desvios: Ka, avisos: Aa,
mudados: [Ba].concat(ya.filter(function (Sa) { return Sa.op === "trecho"; }).map(function (Sa) { return String(Sa.id); })), apagados: ya.filter(function (Sa) { return Sa.op === "apagar"; }).map(function (Sa) { return String(Sa.id); }),
texto: "misturador Docol " + sa.codigo + " em " + Ba + ": água quente à esquerda, água fria à direita e um tubo só de água misturada até o chuveiro" + (Ja.length ? ", com " + Ja.length + " curva(s) de transposição" : "") + (Ka ? ", com " + Ka + " desvio(s) de quatro joelhos" : "") };
}
function W(qa, ra, sa) {
var ta = la(qa.ops), ua = [], va = [], wa = {}, xa = false;
sa.KF.acTira.forEach(function (Ca) { var Da = null; ta.forEach(function (Ea) { if (Ea.op === "acessorio" && String(Ea.id) === String(Ca.id)) Da = Ea; }); if (!Da) { xa = true; return; } ua.push(h(Da)); if (Da.novoId != null) wa[String(Da.novoId)] = 1; });
if (xa) return null;
var ya = ua.length ? A(qa.estado, ua.map(function (Ca) { return { op: "apagar", id: String(Ca.id) }; })) : qa.estado, za = {}; u(ya).forEach(function (Ca) { za[String(Ca.id)] = Ca; });
function Aa(Ca, Da) { if (wa[Ca] || !za[Ca]) return; var Ea = Q(qa, za[Ca]); if (Da) Ea._base = 1; va.push(Ea); }
[ra.f, ra.q].forEach(function (Ca) { if (Ca.c.linha.livre) Aa(String(Ca.c.linha.t.id), true); });
sa.KF.tira.concat(sa.KQ.tira).forEach(function (Ca) { Aa(String(Ca), false); });
var Ba = va.filter(function (Ca) { return Ca._base; }).map(function (Ca) { delete Ca._base; return String(Ca.id); });
return { bases: Ba, ops: va.concat(ua) };
}
function X(qa, ra) { var sa = {}; u(qa).forEach(function (ta) { if (ra.bases.indexOf(String(ta.id)) >= 0) sa[String(ta.id)] = [h(ta.p1), h(ta.p2)]; }); return sa; }
function Y(qa, ra) { var sa = {}; Object.keys(ra).forEach(function (ta) { sa[ra[ta]] = 1; }); return function (ta, ua) { return sa[ta.id] || sa[ua.id]; }; }
function Z(qa, ra) { return { x: ra.U.x * qa.x + ra.W.x * qa.z, y: qa.y, z: ra.U.z * qa.x + ra.W.z * qa.z }; }
function _(qa, ra, sa, ta, ua) {
var va = b("BimInstColocar", "./biminstcolocar.js"), wa = e(), xa = u(qa.estado);
function ya(Ga) { return xa.filter(function (Ha) { return String(Ha.id) === String(Ga) && t(ta, ta, Ha.p1, Ha.p2) <= 0.03; })[0] || null; }
var za = ya(ra), Aa = ya(sa), Ba = xa.filter(function (Ga) { return String(Ga.id) === String(ra); })[0], Ca = xa.filter(function (Ga) { return String(Ga.id) === String(sa); })[0];
if (!za && Ba) za = xa.filter(function (Ga) { return Ga.sistema === Ba.sistema && Ga.dn === Ba.dn && t(ta, ta, Ga.p1, Ga.p2) <= 0.003; })[0] || null;
if (!Aa && Ca) Aa = xa.filter(function (Ga) { return Ga.sistema === Ca.sistema && Ga.dn === Ca.dn && (!za || Ga.id !== za.id) && t(ta, ta, Ga.p1, Ga.p2) <= 0.03; })[0] || null;
if (!va || !wa || !za || !Aa) return { ok: false, motivo: "o tubo do cruzamento não está no modelo" };
var Da = wa.cruzamento3(za, Aa); if (!Da) return { ok: false, motivo: "os tubos " + za.id + " e " + Aa.id + " não se cruzam" };
var Ea = ua ? (p(Da.n, ua) >= 0 ? 1 : -1) : 0;
var Fa = va.inserir(qa.estado, qa.avaliarFam, qa.ops, { trecho: za.id }, { famId: m, outro: Aa.id, lado: Ea, margem: k.margemCurva });
if (!Fa.ok) return { ok: false, motivo: Fa.motivo || "a peça não cabe" };
return { ok: true, ops: Fa.op.ops, P: Fa.q, t: String(za.id), x: String(Aa.id), novos: [String(Fa.novoTrecho)] };
}
function $(qa, ra, sa, ta, ua) {
var va = u(qa.estado), wa = va.filter(function (Ea) { return String(Ea.id) === String(ra); })[0], xa = wa && t(sa, sa, wa.p1, wa.p2) <= 0.003 ? wa : null;
if (!xa && wa) xa = va.filter(function (Ea) { return Ea.sistema === wa.sistema && Ea.dn === wa.dn && t(sa, sa, Ea.p1, Ea.p2) <= 0.003; })[0] || null;
if (!xa) return { ok: false, motivo: "o tubo do cruzamento não está no modelo" };
var ya = S(qa.estado), za = Q(qa, xa), Aa = ta.map(function (Ea) { return { x: i(Ea.x), y: i(Ea.y), z: i(Ea.z) }; }), Ba, Ca, Da = f(za.passantes);
if (q(xa.p1, Aa[0]) > q(xa.p1, Aa[3])) Aa.reverse();
Ba = [za.p1].concat(Aa, [za.p2]);
Ca = [0, 1, 2, 3, 4].map(function (Ea) {
var Fa = h(za); Fa.p1 = Ba[Ea]; Fa.p2 = Ba[Ea + 1]; if (Ea) Fa.id = R(ya, (ua || xa.id) + "-dv-" + Ea); delete Fa.passantes;
if (Ea) { delete Fa.pecaIni; delete Fa.partidoIni; } if (Ea < 4) { delete Fa.pecaFim; delete Fa.partidoFim; }
var Ga = za.continua; delete Fa.continua; if (Ea === 0 && (Ga === "p1" || Ga === "ambos")) Fa.continua = "p1"; if (Ea === 4 && (Ga === "p2" || Ga === "ambos")) Fa.continua = "p2";
var Ha = Da.filter(function (Ia) { return t(Ia, Ia, Fa.p1, Fa.p2) <= 0.02; }); if (Ha.length) Fa.passantes = Ha;
return Fa;
});
return { ok: true, ops: Ca, P: sa, t: String(xa.id), novos: Ca.slice(1).map(function (Ea) { return String(Ea.id); }) };
}
function aa(qa) {
return function (ra, sa, ta) { return ra.sistema === sa.sistema && (t(ra.p1, ra.p1, sa.p1, sa.p2) <= ta || t(ra.p2, ra.p2, sa.p1, sa.p2) <= ta || t(sa.p1, sa.p1, ra.p1, ra.p2) <= ta || t(sa.p2, sa.p2, ra.p1, ra.p2) <= ta); };
}
function ba(qa, ra) {
var sa = c(), ta = u(qa).filter(function (Ma) { return w(Ma) && Ma.dn > 0; }), ua = aa(qa), va = sa ? sa.TOL : 0.02, wa = [], xa, ya;
var za = {}; v(qa).forEach(function (Ma) { if (Ma.trecho != null && Ma.novoId != null) { za[Ma.trecho + "|" + Ma.novoId] = 1; za[Ma.novoId + "|" + Ma.trecho] = 1; } });
var Aa = ta.map(function (Ma) { return [Math.min(Ma.p1.x, Ma.p2.x), Math.max(Ma.p1.x, Ma.p2.x), Math.min(Ma.p1.y, Ma.p2.y), Math.max(Ma.p1.y, Ma.p2.y), Math.min(Ma.p1.z, Ma.p2.z), Math.max(Ma.p1.z, Ma.p2.z)]; }), Ba = 0.12;
for (xa = 0; xa < ta.length; xa++) for (ya = xa + 1; ya < ta.length; ya++) {
var Ca = ta[xa], Da = ta[ya], Ea = Aa[xa], Fa = Aa[ya];
if (Ea[0] - Ba > Fa[1] || Fa[0] - Ba > Ea[1] || Ea[2] - Ba > Fa[3] || Fa[2] - Ba > Ea[3] || Ea[4] - Ba > Fa[5] || Fa[4] - Ba > Ea[5]) continue;
if (ra && !ra(Ca, Da)) continue;
if (za[Ca.id + "|" + Da.id] || ua(Ca, Da, va)) continue;
var Ga = t(Ca.p1, Ca.p2, Da.p1, Da.p2), Ha = Ga - M(Ca) - M(Da), Ia = e(), Ja = Ha < k.folga && Ia ? Ia.cruzamento3(Ca, Da) : null;
var Ka = false; if (Ha < k.folga) { var La = ca(qa, Ca, Da); if (La) { Ha = La; Ja = null; Ka = true; } }
wa.push({ sobArco: Ka, a: String(Ca.id), b: String(Da.id), sisA: Ca.sistema, sisB: Da.sistema, folga: Ha, cruza: !!Ja, P: Ja ? Ja.P : null });
}
return wa.sort(function (Ma, Na) { return Ma.folga - Na.folga; });
}
function ca(qa, ra, sa) {
var ta = e(), ua = u(qa), va = null;
[[ra, sa], [sa, ra]].forEach(function (wa) {
var xa = wa[0], ya = wa[1]; if (va != null) return;
[["pecaFim", "p2"], ["pecaIni", "p1"]].forEach(function (za) {
ua.forEach(function (Aa) {
if (va != null || Aa[za[0]] !== "curva_transposicao" || Aa.sistema !== xa.sistema) return; var Ba = Aa[za[1]];
if (q(xa.p1, Ba) > 0.003 && q(xa.p2, Ba) > 0.003) return;
if (t(Ba, Ba, ya.p1, ya.p2) > 0.006) return;
var Ca = ta && ta.regra ? ta.regra(Aa.dn, Aa.material) : null; if (Ca) va = Ca.raio - M(ya);
});
});
});
return va;
}
function da(qa, ra) {
ra = ra || {}; var sa = [], ta = {}; u(qa).forEach(function (ua) { ta[String(ua.id)] = ua; });
ba(qa, ra.escopo ? function (ua, va) { return ra.escopo[ua.id] || ra.escopo[va.id]; } : null).forEach(function (ua) {
if (ua.folga >= -0.0005) return;
var va = ta[ua.a], wa = ta[ua.b], xa = e().cruzamento3(va, wa), ya = {}; if (!xa) t(va.p1, va.p2, wa.p1, wa.p2, ya);
sa.push({ a: ua.a, b: ua.b, sisA: ua.sisA, sisB: ua.sisB, dnA: va.dn, dnB: wa.dn, P: xa ? xa.P : ya.P, folga: ua.folga, sobreposto: !xa });
});
return sa;
}
function ea(qa, ra) {
var sa = e(), ta = u(qa.estado), ua = ta.filter(function (La) { return String(La.id) === ra.a; })[0], va = ta.filter(function (La) { return String(La.id) === ra.b; })[0], wa = null, xa, ya;
if (!ua || !va) return T("os tubos do cruzamento não estão mais no modelo");
if (ra.sobreposto) return T("os tubos " + ra.a + " e " + ra.b + " ocupam o mesmo lugar por " + j(-ra.folga * 1000, 0) + " mm sem se cruzar no meio dos dois: a curva de transposição não resolve, leve um deles para outra profundidade ou altura");
var za = sa.cruzamento3(ua, va), Aa = za ? fa(qa.estado, za.P, za.n) : null;
function Ba(La, Ma, Na, Oa) { if (!Aa) return true; var Pa = p(o(Aa.c, La), Aa.n) + p(Ma, Aa.n) * Na; return Math.abs(Pa) + Oa <= Aa.esp / 2 - k.face; }
function Ca(La, Ma) { var Na = {}; Ma.forEach(function (Oa) { Na[Oa] = 1; }); return !da(A(qa.estado, La), { escopo: Na }).length; }
var Da = ua.sistema === "agua_fria" || va.sistema !== "agua_fria" ? [[ua, va], [va, ua]] : [[va, ua], [ua, va]];
for (xa = 0; xa < 2; xa++) for (ya = 0; ya < 2; ya++) {
var Ea = sa.cruzamento3(Da[xa][0], Da[xa][1]); if (!Ea) continue;
var Fa = ya ? -1 : 1, Ga = { x: Ea.n.x * Fa, y: Ea.n.y * Fa, z: Ea.n.z * Fa }, Ha = sa.regra(Da[xa][0].dn, Da[xa][0].material); if (Ha && !Ba(Ea.P, Ga, Ha.hArco, M(Da[xa][0]))) { wa = wa || "o arco da curva sairia da parede."; continue; }
var Ia = _(qa, Da[xa][0].id, Da[xa][1].id, Ea.P, Ga);
if (Ia.ok && Ca(Ia.ops, [Ia.t, Ia.x].concat(Ia.novos))) return { ok: true, ops: Ia.ops, curvas: [Ia.P], desvios: 0, texto: "curva de transposição no tubo " + Ia.t + " onde ele cruza o " + Ia.x, mudados: [Ia.t].concat(Ia.novos), apagados: [], avisos: [] };
wa = wa || Ia.motivo || "o arco encosta em outro tubo.";
}
var Ja = P(Da[0][0], Da[0][1], Ba), Ka = Ja ? $(qa, Ja.t.id, Ja.P, Ja.desvio, null) : null;
if (Ka && Ka.ok && Ca(Ka.ops, [Ka.t].concat(Ka.novos))) return { ok: true, ops: Ka.ops, curvas: [], desvios: 1, mudados: [Ka.t].concat(Ka.novos), apagados: [], avisos: [wa || ""].filter(Boolean),
texto: "desvio de quatro joelhos no tubo " + Ka.t + " onde ele cruza o " + Ja.x.id + " (não há curva de transposição com medida para este tubo): os dois ficam a " + j(Ja.folga * 1000, 0) + " mm um do outro" };
return T("cruzamento de " + ra.a + " com " + ra.b + ": " + (wa || "não há peça para este diâmetro") + " Os tubos se sobrepõem " + j(-ra.folga * 1000, 0) + " mm: leve um deles para outra profundidade da parede.");
}
function fa(qa, ra, sa) {
var ta = null; f(qa && qa.caixas).forEach(function (ua) {
if (ta || !ua || ua.tipo !== "parede" || !(ua.espessura > 0) || !(ua.comprimento > 0)) return; var va = g(ua.rotY, 0), wa = { x: Math.cos(va), y: 0, z: -Math.sin(va) }, xa = { x: Math.sin(va), y: 0, z: Math.cos(va) };
if (Math.abs(p(xa, sa)) < 0.99) return; var ya = { x: ra.x - ua.cx, y: 0, z: ra.z - ua.cz };
if (Math.abs(p(ya, wa)) <= ua.comprimento / 2 && Math.abs(p(ya, xa)) <= ua.espessura / 2 && (ua.cy == null || !(ua.altura > 0) || Math.abs(ra.y - ua.cy) <= ua.altura / 2)) ta = { c: { x: ua.cx, y: ra.y, z: ua.cz }, n: xa, esp: ua.espessura };
});
return ta;
}
function ga(qa, ra) {
var sa = c(), ta = qa.estado, ua = ra.map(function (ya) {
var za = y(ta, ya), Aa = G(za), Ba = sa.conectoresDoEstado({ familias: [za] }, qa.avaliarFam), Ca = { id: ya, nos: {}, tira: [] };
[["af", "agua_fria", true], ["aq", "agua_quente", false]].forEach(function (Da) {
var Ea = Ba.filter(function (Ga) { return Ga.sistema === Da[1]; })[0], Fa = Ea ? I(ta, Ea, Da[1], Aa, Da[2]) : { ok: false };
if (!Fa.ok) return; Ca.tira = Ca.tira.concat(Fa.tira); Ca[Da[0]] = Fa;
});
return Ca;
});
var va = {}; ua.forEach(function (ya) { ya.tira.forEach(function (za) { va[za] = ya.id; }); });
ua.forEach(function (ya) {
["af", "aq"].forEach(function (za) {
var Aa = ya[za]; if (!Aa || !Aa.serve) return; var Ba = Aa.candidatos.filter(function (Da) { return !va[Da.id]; }), Ca = Aa.candidatos.filter(function (Da) { return va[Da.id] && va[Da.id] !== ya.id; });
if (Ba.length === 1 && Ca.length) ya.nos[za] = { fonte: String(Ba[0].id), com: Ca.map(function (Da) { return va[Da.id]; }) };
});
});
var wa = {}, xa = [];
ua.forEach(function (ya) {
if (wa[ya.id]) return; var za = [ya], Aa; wa[ya.id] = 1;
for (Aa = 0; Aa < za.length; Aa++) ["af", "aq"].forEach(function (Ba) { var Ca = za[Aa].nos[Ba]; if (Ca) Ca.com.forEach(function (Da) { if (!wa[Da]) { wa[Da] = 1; za.push(ua.filter(function (Ea) { return Ea.id === Da; })[0]); } }); });
xa.push(za);
});
return xa;
}
function ha(qa, ra, sa) {
var ta = qa.estado, ua = f(qa.ops).slice(), va = { ok: true, ops: [], montados: [], curvas: 0 }, wa;
for (wa = 0; wa < ra.length; wa++) {
var xa = {}, ya; ra.slice(wa + 1).forEach(function (Fa) { Fa.tira.forEach(function (Ga) { xa[Ga] = 1; }); });
var za = {}; ["af", "aq"].forEach(function (Fa) { if (ra[wa].nos[Fa]) za[Fa] = ra[wa].nos[Fa].fonte; });
var Aa = (sa.preferidos || {})[ra[wa].id] || {}, Ba = { estado: ta, avaliarFam: qa.avaliarFam, ops: ua }, Ca = { forma: sa.forma, modelo: Aa.modelo || sa.modelo, altura: Aa.altura, ignorar: xa, fonte: za, validar: ra.length === 1 ? sa.validar : null };
var Da = U(Ba, ra[wa].id, Ca), Ea = Da.motivo;
if (!Da.ok && (Aa.modelo || Aa.altura != null)) { Ca.modelo = sa.modelo; Ca.altura = null; Da = U(Ba, ra[wa].id, Ca); if (Da.ok) Da.avisos.push("o misturador de " + ra[wa].id + " não coube no modelo ou na altura que você tinha escolhido (" + Ea + "): voltou ao que o traçado escolhe"); }
if (!Da.ok) return { ok: false, famInst: ra[wa].id, motivo: Da.motivo };
va.ops = va.ops.concat(Da.ops); ua = ua.concat(Da.ops); ta = Da.estado; va.curvas += Da.curvas.length;
va.montados.push({ famInst: ra[wa].id, id: Da.id, tipo: Da.tipo, altura: Da.altura, folga: Da.folga, curvas: Da.curvas.length, desvios: Da.desvios, avisos: Da.avisos, texto: Da.texto });
}
if (ra.length > 1) va.ops.forEach(function (Fa) { if (Fa.op === "familia" && Fa.mist != null) Fa.mistGrupo = ra.map(function (Ga) { return Ga.id; }); });
if (ra.length > 1 && sa.validar) { ya = sa.validar(va.ops); if (ya !== true) return { ok: false, famInst: ra[0].id, motivo: ya || "a conferência recusou" }; }
va.estado = ta; return va;
}
function ia(qa, ra) {
ra = ra || {}; var sa = { ops: [], montados: [], recusas: [], avisos: [], curvas: 0, desvios: 0 }, ta = qa.estado, ua = f(qa.ops).slice(), va = ra.escopo ? {} : null;
f(ra.escopo).forEach(function (za) { va[String(za)] = 1; });
var wa = F(ta, qa.avaliarFam).filter(function (za) { return !za.montado && za.cenario === "chuveiro" && za.comAF && za.comAQ; }).map(function (za) { return za.famInst; });
function xa(za) { sa.ops = sa.ops.concat(za.ops); ua = ua.concat(za.ops); ta = za.estado; sa.montados = sa.montados.concat(za.montados); sa.curvas += za.curvas; za.montados.forEach(function (Aa) { sa.desvios += Aa.desvios || 0; f(Aa.avisos).forEach(function (Ba) { sa.avisos.push({ texto: Ba, elementos: [Aa.famInst] }); }); }); }
var ya = {}; Object.keys(ra).forEach(function (za) { ya[za] = ra[za]; }); if (ra.validar) ya.validar = function (za) { return ra.validar(sa.ops.concat(za)); };
ga({ estado: ta, avaliarFam: qa.avaliarFam }, wa).forEach(function (za) {
if (va && !za.some(function (Ba) { return va[Ba.id]; })) return;
var Aa = ha({ estado: ta, avaliarFam: qa.avaliarFam, ops: ua }, za, ya); if (Aa.ok) { xa(Aa); return; }
if (za.length === 1) { sa.recusas.push({ famInst: Aa.famInst, motivo: Aa.motivo }); return; }
za.forEach(function (Ba) { if (va && !va[Ba.id]) return; var Ca = ha({ estado: ta, avaliarFam: qa.avaliarFam, ops: ua }, [{ id: Ba.id, nos: {}, tira: Ba.tira }], ya); if (Ca.ok) xa(Ca); else sa.recusas.push({ famInst: Ba.id, motivo: Ca.motivo }); });
});
sa.ops.forEach(function (za) { if (za.op === "familia" && za.mistAntes) za.mistDepois = X(ta, za.mistAntes); });
sa.estado = ta; return sa;
}
function ja(qa, ra) {
ra = ra || {}; var sa = { ops: [], curvas: 0, desvios: 0, recusas: [], textos: [] }, ta = qa.estado, ua = f(qa.ops).slice(), va = ra.escopo ? {} : null, wa = {}, xa = 0;
f(ra.escopo).forEach(function (Aa) { va[String(Aa)] = 1; });
while (xa++ < 60) {
var ya = da(ta, { escopo: va }).filter(function (Aa) { return !wa[Aa.a + "|" + Aa.b]; })[0]; if (!ya) break;
var za = ea({ estado: ta, avaliarFam: qa.avaliarFam, ops: ua }, ya);
if (!za.ok) { wa[ya.a + "|" + ya.b] = 1; sa.recusas.push({ a: ya.a, b: ya.b, motivo: za.motivo }); continue; }
sa.ops = sa.ops.concat(za.ops); ua = ua.concat(za.ops); ta = A(ta, za.ops); sa.curvas += za.curvas.length; sa.desvios += za.desvios; sa.textos.push(za.texto); if (va) za.mudados.forEach(function (Aa) { va[Aa] = 1; });
}
sa.estado = ta; return sa;
}
function ka(qa, ra) {
var sa = {}, ta = [], ua = null; if (ra) { ua = {}; ra.forEach(function (va) { ua[String(va)] = 1; }); }
f(qa).forEach(function (va) {
if (!va || va.id == null) return; var wa = String(va.id);
if (va.op === "apagar") { delete sa[wa]; return; }
if ((va.op === "trecho" || va.op === "familia") && va.mist != null) { if (!sa[wa]) ta.push(wa); sa[wa] = String(va.mist); }
});
return ta.filter(function (va) { return sa[va] && (!ua || ua[sa[va]]); }).map(function (va) { return { id: va, ponto: sa[va] }; });
}
function la(qa) { var ra = []; f(qa).forEach(function sa(ta) { if (!ta) return; if (ta.op === "lote") f(ta.ops).forEach(sa); else ra.push(ta); }); return ra; }
function ma(qa, ra, sa) {
var ta = la(qa), ua = {}, va = null, wa = {}, xa = [], ya = [], za = [], Aa = {}, Ba = {}, Ca, Da;
ta.forEach(function (Ea) { if (Ea.op === "familia" && Ea.mist != null) ua[String(Ea.mist)] = Ea; });
if (sa) { Da = f(sa).map(String); va = []; for (Ca = 0; Ca < Da.length; Ca++) { if (va.indexOf(Da[Ca]) >= 0) continue; va.push(Da[Ca]); Da = Da.concat(f(ua[Da[Ca]] && ua[Da[Ca]].mistGrupo)); } }
ka(ta, va).forEach(function (Ea) { xa.push({ op: "apagar", id: Ea.id, mist: Ea.ponto }); wa[Ea.ponto] = 1; });
u(ra).forEach(function (Ea) { Ba[String(Ea.id)] = Ea; });
Object.keys(wa).forEach(function (Ea) {
var Fa = y(ra, Ea), Ga = ua[Ea]; if (Fa && Fa.inst && Fa.inst.Misturador_externo) xa.push({ op: "instancia", id: Ea, inst: { Misturador_externo: false }, mist: Ea });
var Ha = !!(Fa && Ga && Ga.mistAntes) && Object.keys(Ga.mistDepois || {}).every(function (Ka) { var La = Ba[Ka], Ma = Ga.mistDepois[Ka]; return La && q(La.p1, Ma[0]) <= 0.002 && q(La.p2, Ma[1]) <= 0.002; });
if (Ha) za = za.concat(h(Ga.mistAntes.ops).map(function (Ka) { Ka.mistDe = Ea; return Ka; })); else ya.push(Ea);
var Ia = Ga && y(ra, Ga.id), Ja = Fa && Ia ? g(Ia.y, 0) - g(Fa.y, 0) : null;
if (Ia && (String(Ia.tipoId) !== String(Ga.tipoId) || Math.abs(g(Ia.y, 0) - g(Ga.y, 0)) > 0.001)) Aa[Ea] = { modelo: String(Ia.tipoId), altura: Math.abs(g(Ia.y, 0) - g(Ga.y, 0)) > 0.001 ? i(Ja) : null };
});
return { ops: xa.concat(za), pontos: Object.keys(wa), semVolta: ya, preferidos: Aa };
}
function na(qa, ra, sa) {
var ta = d(), ua = c(), va = la(qa), wa = [];
va.forEach(function (xa) {
if (xa.op !== "familia" || xa.mist == null || !ta.ehMisturador(xa.famId)) return; var ya = ta.modelo(xa.tipoId), za = y(ra, xa.id); if (!ya || !za || ya.forma > 2) return;
var Aa = ua.conectoresDoEstado({ familias: [za] }, sa), Ba = Aa.filter(function (Ga) { return Ga.sistema === "agua_fria"; })[0], Ca = Ba && u(ra).filter(function (Ga) { return Ga.sistema === "agua_fria" && (q(Ga.p1, Ba) <= 0.002 || q(Ga.p2, Ba) <= 0.002); })[0];
var Da = Ca && g(Ca.dn, 0) > ya.dn ? ta.escolher({ cenario: ya.cenario, dn: Ca.dn, forma: "dois" }) : null; if (!Da || Da.dn <= ya.dn) return;
var Ea = h(za); Ea.tipoId = Da.id; var Fa = ua.conectoresDoEstado({ familias: [Ea] }, sa);
Aa.forEach(function (Ga) { var Ha = Fa.filter(function (Ia) { return Ia.id === Ga.id; })[0]; if (!Ha) return; va.forEach(function (Ia) { if (Ia.op === "trecho") ["p1", "p2"].forEach(function (Ja) { if (Ia[Ja] && q(Ia[Ja], Ga) <= 0.002) Ia[Ja] = { x: i(Ha.x), y: i(Ha.y), z: i(Ha.z) }; }); }); });
wa.push({ famInst: String(xa.mist), de: ya.id, para: Da.id }); xa.tipoId = Da.id;
});
return wa;
}
function oa(qa, ra, sa) { return ma(qa, ra, sa).ops; }
var pa = { VERSAO: 1, GEO: k, precisa: F, montar: U, montarTodos: ia, cruzamentos: da, transpor: ea, folgas: ba, anteriores: ka, desfazer: oa, desfeito: ma, cruzarTodos: ja, acertarTipo: na, servindo: D, simular: A,
_int: { segSeg: t, quadro: G, cauda: I, caminhos: K } };
a.HidMistura = pa;
if (typeof module !== "undefined" && module.exports) module.exports = pa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
