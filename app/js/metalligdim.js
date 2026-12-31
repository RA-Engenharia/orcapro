/*RA:22bfa7a9e38f1174caec54ac20cb3829:145664e69793897cd5cc05115375c5a7*/
(function (a) {
"use strict";
function b(fa, ga) { if (a[fa]) return a[fa]; if (typeof require === "function") { try { return require(ga); } catch (ha) {} } return null; }
function c() { return b("BimMetalNorma", "./metalnorma.js"); }
function d() { return b("AcoLigCalc", "./acoligcalc.js"); }
function e() { return b("AcoMateriais", "./acomateriais.js"); }
function f(fa) { return Array.isArray(fa) ? fa : []; }
function g(fa, ga) { if (fa == null || fa === "") return ga; var ha = Number(fa); return isFinite(ha) ? ha : ga; }
function h(fa) { return fa * fa; }
function i(fa, ga) { if (fa == null || !isFinite(fa)) return "—"; ga = ga == null ? 2 : ga; return (Math.round(fa * Math.pow(10, ga)) / Math.pow(10, ga)).toFixed(ga).replace(".", ","); }
function j(fa) { return Math.ceil(fa / 5 - 1e-9) * 5; }
function k(fa) { return Math.ceil(fa / 10 - 1e-9) * 10; }
function l(fa) { return Math.PI * fa * fa / 4; }
function m() { var fa = e(); return fa ? fa.GAMA : { a1: 1.10, a2: 1.35, w1: 1.25, w2: 1.35, c: 1.4, n: 1.4 }; }
function n(fa) { var ga = c() && c().LIGDIM; return ga && ga[fa] ? ga[fa].v : null; }
function o(fa) { var ga = c(); return ga && ga.itemLig ? ga.itemLig(fa) : "ABNT NBR 8800:2008 (conferir no texto)"; }
var p = 485;
var q = 4;
var r = 8;
var s = 6.35;
var t = { fy: 250, fu: 400, id: "ASTM A36" };
var u = [{ id: "8.8", nome: "ISO 4016 classe 8.8", fub: 800 }, { id: "10.9", nome: "ISO 4016 classe 10.9", fub: 1000 }];
var v = ["M12", "M16", "M20", "M24"];
var w = [12.5, 16, 19, 22.4, 25, 31.5, 37.5, 44.5, 50];
var x = [{ id: "5/8\"", d: 15.875 }, { id: "3/4\"", d: 19.05 }, { id: "7/8\"", d: 22.225 }, { id: "1\"", d: 25.4 }, { id: "1.1/8\"", d: 28.575 }, { id: "1.1/4\"", d: 31.75 }];
var y = 25, z = "fck 25 MPa da fundação — decisão do Rogério (21/11/2026, Pedido Gabriel)";
function A(fa, ga, ha, ia) { return { rotulo: fa, formula: ga || "", valor: ha, extra: ia || "" }; }
function B(fa, ga, ha, ia, ja, ka) { return { nome: fa, item: ga, passos: ha || [], resistencia: ia, solicitante: ja, unidade: ka == null ? "kN" : ka, razao: ia > 0 ? ja / ia : (ja > 0 ? Infinity : 0) }; }
function C(fa) { var ga = 0, ha = null; fa.forEach(function (ia) { if (ia.razao > ga) { ga = ia.razao; ha = ia.nome; } }); return { razao: ga, governante: ha, ok: ga <= 1 + 1e-9 }; }
function D(fa, ga, ha) { return ha * n("cisalRosca") * l(fa) * ga / m().a2 / 1000; }
function E(fa, ga) { return n("tracao") * l(fa) * ga / m().a2 / 1000; }
function F(fa, ga, ha, ia) { return Math.min(n("contato1") * ia * ga * ha, n("contato2") * fa * ga * ha) / m().a2 / 1000; }
function G(fa, ga, ha) { return Math.min(3, 0.183 * ga + 1.53) * fa * ga * ha / 1.55 / 1000; }
function H(fa) { return fa <= 6.35 ? 3 : fa <= 12.5 ? 5 : fa <= 19 ? 6 : 8; }
function I(fa, ga, ha) { var ia = m(); return Math.min(0.6 * p * 0.707 * fa / ia.w2, 0.6 * ga * Math.min(fa, ha) / ia.a1) / 1000; }
function J(fa, ga) { var ha = m(), ia = Math.min(2, Math.sqrt(Math.max(1, g(ga, 1)))); return Math.min(fa * ia / (ha.c * ha.n), fa / ha.c); }
function K(fa) { var ga = (fa.analise && fa.analise.combinacoes) || {}; return Object.keys(ga).filter(function (ha) { return !/^caso_/.test(ha) && !/ELS|serv|freq|qp|rara/i.test(ha) && ga[ha] && ga[ha].barras; }); }
function L(fa, ga, ha) {
var ia = fa.analise.combinacoes[ha], ja = f(ga.segs), ka = ia.barras[ja[0]], la = ia.barras[ja[ja.length - 1]];
var ma = ka && !ka.inativa ? f(ka.estacoes)[0] : null, na = la && !la.inativa ? f(la.estacoes)[f(la.estacoes).length - 1] : null;
return { a: ma, b: na };
}
function M(fa, ga) {
var ha = { Nt: 0, Nc: 0, Vy: 0, Vz: 0, V: 0, combN: "", combV: "" };
K(fa).forEach(function (ia) {
var ja = fa.analise.combinacoes[ia];
f(ga.segs).forEach(function (la) { var ma = ja.barras[la]; if (!ma || ma.inativa) return; f(ma.estacoes).forEach(function (na) { var oa = g(na.N, 0); if (oa > ha.Nt) { ha.Nt = oa; ha.combN = ia; } if (-oa > ha.Nc) { ha.Nc = -oa; ha.combN = ia; } }); });
var ka = L(fa, ga, ia);
[ka.a, ka.b].forEach(function (la) { if (!la) return; var ma = Math.abs(g(la.Vy, 0)), na = Math.abs(g(la.Vz, 0)); if (ma > ha.Vy) ha.Vy = ma; if (na > ha.Vz) ha.Vz = na; var oa = Math.sqrt(ma * ma + na * na); if (oa > ha.V) { ha.V = oa; ha.combV = ia; } });
});
ha.N = Math.max(ha.Nt, ha.Nc);
return ha;
}
function N(fa) { return (fa.secao && fa.secao.mm) || {}; }
function O(fa) { return (fa.calc && fa.calc.grupoTip) || ""; }
function P(fa) { return { fy: g(fa.aco && fa.aco.fy, 250), fu: g(fa.aco && fa.aco.fu, 400) }; }
function Q(fa) {
var ga = c(), ha = m(), ia = f(fa.diametros).length ? fa.diametros : v, ja = f(fa.classes).length ? fa.classes : u, ka = g(fa.nMax, q);
var la = Math.abs(g(fa.N, 0)), ma = Math.max(0, g(fa.Nt, 0)), na = null, oa = [];
for (var pa = 0; pa < ia.length; pa++) {
var qa = ga.parafuso(ia[pa]); if (!qa) continue;
var ra = qa.d, sa = ga.furo(ra, "padrao").d, ta = sa + n("furoLiq"), ua = j(ga.bordaMin(ra, "laminada").e), va = j(3 * ra), wa = null;
if (fa.aba) {
var xa = fa.aba.t + qa.arr.d2 / 2 + 1, ya = fa.aba.b - ga.bordaMin(ra, "laminada").e;
if (ya < xa - 1e-9) { oa.push(qa.id + ": não cabe na aba de " + i(fa.aba.b, 1) + " mm"); continue; }
wa = (xa + ya) / 2;
}
for (var za = 0; za < ja.length; za++) {
for (var Aa = 2; Aa <= ka; Aa++) {
var Ba = [], Ca = D(ra, ja[za].fub, fa.planos), Da = (Aa - 1) * va;
Ba.push(B("Parafusos ao cisalhamento (" + Aa + " × " + qa.id + " " + ja[za].id + ", " + fa.planos + " plano" + (fa.planos > 1 ? "s" : "") + " de corte)", o("cisalRosca") + " — rosca no plano",
[A("Fv,Rd por parafuso", fa.planos + "·0,40·Ab·fub/γa2 = " + fa.planos + "·0,40·" + i(l(ra), 1) + "·" + ja[za].fub + "/" + i(ha.a2, 2), i(Ca, 2) + " kN"),
A("Resistente do grupo", Aa + "·Fv,Rd", i(Aa * Ca, 2) + " kN"), A("Solicitante", "maior |N| (envoltória ELU)" + (fa.combN ? " — " + fa.combN : ""), i(la, 2) + " kN")], Aa * Ca, la));
f(fa.partes).forEach(function (Ja) {
var Ka = ua - sa / 2, La = va - sa, Ma = (F(ra, Ja.t, Ja.fu, Ka) + (Aa - 1) * F(ra, Ja.t, Ja.fu, La)) * g(Ja.conta, 1);
if (Ja.fino) {
var Na = G(ra, Ja.t, Ja.fu), Oa = Math.min(Na, 1.2 * Ka * Ja.t * Ja.fu / ha.a2 / 1000), Pa = Math.min(Na, 1.2 * La * Ja.t * Ja.fu / ha.a2 / 1000);
Ma = (Oa + (Aa - 1) * Pa) * g(Ja.conta, 1);
Ba.push(B("Esmagamento / rasgamento na " + Ja.papel + " (t = " + i(Ja.t, 2) + " mm × " + g(Ja.conta, 1) + ")", "ABNT NBR 14762:2010, ligações parafusadas — esmagamento Fc,Rd = αe·d·t·fu/γ (αe = 0,183t + 1,53 ≤ 3,0; γ = 1,55; conferir o item) e " + o("contato1") + " no rasgamento",
[A("Esmagamento por parafuso e parede", "(0,183·" + i(Ja.t, 2) + " + 1,53)·" + ra + "·" + i(Ja.t, 2) + "·" + Ja.fu + "/1,55", i(Na, 2) + " kN"),
A("Rasgamento", "1,2·(e − dh/2)·t·fu/γa2 (ponta) e 1,2·(s − dh)·t·fu/γa2", i(1.2 * Ka * Ja.t * Ja.fu / ha.a2 / 1000, 2) + " / " + i(1.2 * La * Ja.t * Ja.fu / ha.a2 / 1000, 2) + " kN"),
A("Resistente", "Σ mín(esmagamento; rasgamento) × " + g(Ja.conta, 1) + " paredes", i(Ma, 2) + " kN")], Ma, la));
return;
}
Ba.push(B("Pressão de contato / rasgamento em " + Ja.papel + " (t = " + i(Ja.t, 2) + " mm" + (Ja.conta > 1 ? " × " + Ja.conta : "") + ")", o("contato1"),
[A("Furo e distâncias", "dh = db + 1,5; borda e = " + ua + " mm (Tabela 14, 6.3.11); passo s = 3·db = " + va + " mm (6.3.9)", "dh = " + i(sa, 1) + " mm"),
A("Parafuso da ponta", "mín(1,2·(e − dh/2)·t·fu; 2,4·db·t·fu)/γa2", i(F(ra, Ja.t, Ja.fu, Ka), 2) + " kN"),
A("Demais", "mín(1,2·(s − dh)·t·fu; 2,4·db·t·fu)/γa2", i(F(ra, Ja.t, Ja.fu, La), 2) + " kN"), A("Resistente", "soma" + (Ja.conta > 1 ? " × " + Ja.conta : ""), i(Ma, 2) + " kN")], Ma, la));
if (ma > 0) {
var Qa = Ja.ltFn ? Ja.ltFn(ra, wa) : g(Ja.lt, ua), Ra = Ja.t, Sa = g(Ja.conta, 1), Ta = ua + Da;
var Ua = Ta * Ra * Sa, Va = (Ta - (Aa - 0.5) * ta) * Ra * Sa, Wa = Math.max(0, Qa - 0.5 * ta) * Ra * Sa;
var Xa = (0.6 * Ja.fu * Va + Ja.fu * Wa) / ha.a2 / 1000, Ya = (0.6 * Ja.fy * Ua + Ja.fu * Wa) / ha.a2 / 1000;
Ba.push(B("Colapso por rasgamento (bloco) em " + Ja.papel, o("bloco") + ", Cts = 1,0",
[A("Áreas", "Agv = (e + (n−1)·s)·t; Anv = Agv − (n − 0,5)·(dh + 2)·t; Ant = (lt − 0,5·(dh + 2))·t", "Agv " + i(Ua, 0) + "; Anv " + i(Va, 0) + "; Ant " + i(Wa, 0) + " mm²", "lt = " + i(Qa, 1) + " mm"),
A("Fr,Rd", "mín[(0,6·fu·Anv + fu·Ant); (0,6·fy·Agv + fu·Ant)]/γa2", i(Math.min(Xa, Ya), 2) + " kN")], Math.min(Xa, Ya), ma));
}
});
if (fa.perfil && ma > 0) {
var Ea = fa.perfil, Fa = Ea.A - g(Ea.abas, 1) * ta * Ea.t, Ga = Math.max(0.6, Math.min(0.9, 1 - g(Ea.xc, 0) / Math.max(Da, 1))), Ha = Ga * Fa * Ea.fu / ha.a2 / 1000;
Ba.push(B("Ruptura da seção líquida da barra (Ct = " + i(Ga, 2) + ")", o("liquida"),
[A("An", "Ag − " + g(Ea.abas, 1) + "·(dh + 2)·t", i(Fa, 0) + " mm²"), A("Ct", "1 − ec/lc = 1 − " + i(Ea.xc, 1) + "/" + i(Da, 0) + " (0,60 ≤ Ct ≤ 0,90)", i(Ga, 3)),
A("Nt,Rd", "Ct·An·fu/γa2", i(Ha, 2) + " kN"), A("Nt,Sd", "maior tração (envoltória ELU)", i(ma, 2) + " kN")], Ha, ma));
}
var Ia = C(Ba);
na = { ok: Ia.ok, razao: Ia.razao, governante: Ia.governante, n: Aa, id: qa.id, d: ra, classe: ja[za].id, classeNome: ja[za].nome, fub: ja[za].fub, passo: va, borda: ua, gage: wa, verificacoes: Ba };
if (Ia.ok) return na;
}
}
}
if (!na) return { ok: false, razao: Infinity, governante: "nenhum diâmetro do catálogo cabe: " + oa.join("; "), n: 2, verificacoes: [] };
na.sugestao = "Nem " + q + " parafusos " + na.id + " " + na.classe + " passam: perfil/chapa mais espessos ou duas linhas de parafusos (detalhar à mão).";
return na;
}
function R(fa) {
var ga = m(), ha = f(fa.montantes), ia = ha.length, ja = g(fa.fck, y), ka = fa.chumbador || {}, la = g(ka.fy, 250), ma = g(ka.fu, 400), na = c();
var oa = 75, pa = J(ja, 1), qa = null, ra = f(fa.esforcos);
var sa = ha[0] || { bw: 100, bf: 50, t: 3, fy: 250 }, ta = sa.bw + 2 * oa, ua = sa.bf + 2 * oa, va = ta * ua;
var wa = 0, xa = 0, ya = 0, za = "", Aa = "", Ba = "", Ca = 0, Da = "";
ra.forEach(function (jb) { f(jb.N).forEach(function (lb) { if (-lb > wa) { wa = -lb; za = jb.comb; } if (lb > xa) { xa = lb; Aa = jb.comb; } }); var kb = Math.sqrt(h(g(jb.Vx, 0)) + h(g(jb.Vz, 0))); if (kb > ya) { ya = kb; Ba = jb.comb; } });
for (var Ea = 0; Ea < x.length; Ea++) {
var Fa = x[Ea], Ga = Fa.d, Ha = E(Ga, ma), Ia = D(Ga, ma, 1), Ja = na.parafuso(Fa.id), Ka = (Ja ? Ja.arr.d2 / 2 : 1.2 * Ga) + 5;
Ca = 0; Da = "";
ra.forEach(function (jb) { var kb = Math.max(0, Math.max.apply(null, f(jb.N).concat([0]))), lb = Math.sqrt(h(g(jb.Vx, 0)) + h(g(jb.Vz, 0))) / Math.max(1, ia / 2), mb = h(kb / Ha) + h(lb / Ia); if (mb > Ca) { Ca = mb; Da = jb.comb; } });
var La = ya / Math.max(1, ia / 2);
for (var Ma = 0; Ma < w.length; Ma++) {
var Na = w[Ma], Oa = t.fy, Pa = [];
var Qa = (ta - 0.95 * sa.bw) / 2, Ra = (ua - 0.8 * sa.bf) / 2, Sa = Math.max(Qa, Ra), Ta = wa * 1000 / va, Ua = Na * Na * Oa / 4 / ga.a1 / 1000;
var Va = Ta * Sa * Sa / 2 / 1000, Wa = Ka, Xa = 2 * Wa, Ya = xa * 1000 * Wa / Xa / 1000;
Pa.push(B("Pressão no concreto sob o montante (fck " + i(ja, 0) + " MPa)", o("concreto"),
[A("Área de influência do montante", "(bw + 2·75)·(bf + 2·75) = " + i(ta, 0) + " × " + i(ua, 0), i(va, 0) + " mm²", "a placa entre os montantes não conta (a favor)"),
A("σc,Rd", "fck·√(A2/A1)/(γc·γn) ≤ fck/γc, A2/A1 = 1 (sem o bloco de fundação no modelo)", i(pa, 2) + " MPa", z),
A("σc,Sd", "Nc/A1" + (za ? " — " + za : ""), i(Ta, 2) + " MPa", "Nc = " + i(wa, 2) + " kN")], pa, Ta, "MPa"));
Pa.push(B("Placa à flexão (t = " + i(Na, 1) + " mm)", "AISC Design Guide 1 (2ª ed.) — momento plástico t²·fy/4 por unidade de largura; γa1 da " + o("gamas"),
[A("Balanço na compressão", "l = máx[(B − 0,95·bw)/2; (L − 0,8·bf)/2]", i(Sa, 1) + " mm"), A("Compressão", "σ·l²/2", i(Va, 3) + " kN·m/m"),
A("Arrancamento", "T·x/beff, x = " + i(Wa, 1) + " mm (chumbador → face do montante), beff = 2·x (45°)", i(Ya, 3) + " kN·m/m", Aa ? "T = " + i(xa, 2) + " kN — " + Aa : ""),
A("Resistente", "t²·fy/(4·γa1)", i(Ua, 3) + " kN·m/m")], Ua, Math.max(Va, Ya), "kN·m/m"));
Pa.push(B("Chumbador à tração (" + ia + " × " + Fa.id + ", um por montante)", o("tracao"),
[A("Ft,Rd", "0,75·Ab·fu/γa2 = 0,75·" + i(l(Ga), 0) + "·" + ma + "/" + i(ga.a2, 2), i(Ha, 2) + " kN"), A("Ft,Sd", "a maior tração de um montante" + (Aa ? " — " + Aa : ""), i(xa, 2) + " kN")], Ha, xa));
Pa.push(B("Chumbadores ao cisalhamento (atrito não considerado)", o("cisalRosca") + " — furo alargado: a cortante em metade dos chumbadores",
[A("Fv,Rd", "0,40·Ab·fu/γa2", i(Ia, 2) + " kN"), A("Fv,Sd por chumbador", "V/(n/2)" + (Ba ? " — " + Ba : ""), i(La, 2) + " kN", "V = " + i(ya, 2) + " kN")], Ia, La));
Pa.push(B("Tração + cisalhamento no chumbador", o("interacao"), [A("(Ft/Ft,Rd)² + (Fv/Fv,Rd)²", "na mesma combinação" + (Da ? " — " + Da : ""), i(Ca, 3))], 1, Ca, ""));
var Za = g(sa.t, 3), _a = Math.max(3, Math.min(H(Math.min(Za, Na)), Math.floor(Za))), $a = 2 * (sa.bw + sa.bf), ab = I(_a, Math.min(g(sa.fy, 250), Oa), Za) * $a;
Pa.push(B("Solda do montante na placa (filete " + _a + " mm no contorno, " + i($a, 0) + " mm)", o("solda") + "; " + o("soldaMin"),
[A("Resistente", "mín(0,60·0,707·dw·fw/γw2; 0,60·fy·t/γa1)·L", i(ab, 2) + " kN"), A("Solicitante", "a maior tração de um montante (a compressão é por contato)", i(xa, 2) + " kN")], ab, xa));
var bb = C(Pa);
var cb = 0.7 * 0.3 * Math.pow(ja, 2 / 3) / 1.4, db = la / 1.15, eb = Math.max(Ga / 4 * db / cb, 25 * Ga), fb = Math.min(1, xa * 1000 / Math.max(1, l(Ga) * db)), gb = Math.max(0.7 * eb * fb, 0.3 * eb, 10 * Ga, 100), hb = Math.max(300, Math.ceil(gb / 50) * 50);
var ib = B("Ancoragem por aderência do chumbador com gancho", "ABNT NBR 6118:2014, 9.3.2.1 e 9.4.2.4/9.4.2.5 (barra lisa η1 = 1,0, gancho α = 0,7)",
[A("fctd = fbd", "0,7·0,3·fck^(2/3)/1,4 (η1 = η2 = η3 = 1)", i(cb, 3) + " MPa"), A("lb", "φ/4·fyd/fbd ≥ 25φ", i(eb, 0) + " mm"), A("lb,nec", "0,7·lb·Ft,Sd/(Ab·fyd) ≥ máx(0,3·lb; 10φ; 100)", i(gb, 0) + " mm"), A("Adotado", "≥ 300 mm, múltiplo de 50", i(hb, 0) + " mm")], hb, gb, "mm");
Pa.push(ib);
qa = { ok: bb.ok, razao: bb.razao, governante: bb.governante, t: Na, chumbador: Fa.id, d: Ga, nChumb: ia, ancoragem: hb, lb: Math.round(eb), soldaDw: _a, verificacoes: Pa,
forcas: { Nc: wa, Nt: xa, V: ya } };
if (bb.ok) return qa;
}
}
qa.sugestao = "Nem o chumbador " + x[x.length - 1].id + " com a placa de " + w[w.length - 1] + " mm passa: aço F1554 Gr.55, mais chumbadores por montante ou bloco maior (A2/A1).";
return qa;
}
function S(fa) {
var ga = m(), ha = fa.L, ia = g(fa.tApoio, ha.t), ja = Math.max(3, Math.min(H(Math.min(ha.t, ia)), Math.floor(Math.min(ha.t, ia)))), ka = Math.abs(g(fa.N, 0)), la = Math.max(0, g(fa.Nt, 0));
var ma = 2 * Math.min(I(ja, fa.aco.fy, ha.t), I(ja, g(fa.fyApoio, 250), ia)), na = Math.max(40, 4 * ja, k(ka / ma));
function oa(ra) { return Math.max(0.6, Math.min(0.9, 1 - ha.xc / ra)); }
while (la > 0 && oa(na) * ha.A * fa.aco.fu / ga.a2 / 1000 < la && na < 300) na += 10;
var pa = [B("Cordão: 2 filetes de " + ja + " mm × " + na + " mm (calcanhar e ponta da aba)", o("solda") + "; " + o("soldaMin") + "; " + o("soldaComp"),
[A("Por mm (2 filetes)", "2·mín(0,60·0,707·dw·fw/γw2; 0,60·fy·t/γa1) na aba e no apoio", i(ma * 1000, 0) + " N/mm"), A("Lw", "≥ máx(4·dw; 40 mm; N/(resist. por mm)), múltiplo de 10", na + " mm")], ma * na, ka)];
if (la > 0) pa.push(B("Ruptura da seção líquida (Ct = 1 − ec/Lw = " + i(oa(na), 2) + ")", o("liquida"), [A("Nt,Rd", "Ct·Ag·fu/γa2", i(oa(na) * ha.A * fa.aco.fu / ga.a2 / 1000, 2) + " kN")], oa(na) * ha.A * fa.aco.fu / ga.a2 / 1000, la));
var qa = C(pa);
return { ok: qa.ok, razao: qa.razao, governante: qa.governante, dw: ja, Lw: na, verificacoes: pa };
}
function T(fa, ga, ha, ia, ja, ka, la) {
var ma = Math.max(3, Math.min(H(Math.min(ha, ia)), Math.floor(Math.min(ha, ia)))), na = Math.min(ka * I(ma, ja, ia), 2 * 0.6 * t.fy * ha / m().a1 / 1000), oa = la ? ga : Math.max(ga, 40, 4 * ma, k(fa / na));
var pa = B("Perna do filete ≤ espessura da peça (dw = " + ma + " mm; t = " + i(ia, 2) + " mm)", o("soldaMin") + " — filete mínimo 3 mm numa parede mais fina fura a peça: critério do projeto (pedido do Rogério, 21/11/2026); parede fina é da NBR 14762",
[A("Filete mínimo", "Tabela 10 pela parte menos espessa", ma + " mm"), A("Espessura da peça", "parede/alma soldada", i(ia, 2) + " mm")], ia, ma, "mm");
if (ma <= ia + 1e-9) pa.razao = 0;
return { dw: ma, Lw: oa, vPerna: pa, v: B("Solda da chapa de ligação na peça (" + ka + " filetes de " + ma + " mm × " + oa + " mm)", o("solda") + "; " + o("soldaComp"),
[A("Por mm", ka + "·mín(0,60·0,707·dw·fw/γw2; 0,60·fy·t/γa1) ≤ 2·0,60·fy·tch/γa1 (chapa)", i(na * 1000, 0) + " N/mm"), A("Lw", "≥ comprimento da chapa (" + i(ga, 0) + " mm) e R/(por mm)", oa + " mm")], na * oa, fa) };
}
function U(fa) {
var ga = m(), ha = g(fa.U.bw, 100), ia = g(fa.U.t, 3), ja = g(fa.tp, 8), ka = g(fa.fy, 250), la = Math.min(0.99, ja / ha), ma = Math.min(1, Math.max(0, g(fa.Nc, 0) * 1000 / (g(fa.U.A, 1) * ka)));
var na = fa.Nc > 0 ? Math.max(0, 1 - 0.3 * ma * (1 + ma)) : 1, oa = ka * ia * ia / (1 - la) * (2 * fa.Lg / ha + 4 * Math.sqrt(1 - la)) * na / 1000, pa = oa / ga.a1;
return B("Flexão da alma do " + (fa.nome || "U") + " sob a chapa de nó (força ⊥ à alma)", "AISC 360-16, Tabela K1.2 (placa longitudinal — plastificação da face) e K1.3 (Qf), ANALOGIA: a NBR 8800 não trata; Rd = Rn/γa1",
[A("Rn", "fy·t²/(1 − tp/B)·[2·Lg/B + 4·√(1 − tp/B)]·Qf", i(oa, 2) + " kN", "B = " + i(ha, 0) + " mm (alma), t = " + i(ia, 2) + " mm, Lg = " + i(fa.Lg, 0) + " mm, tp = " + i(ja, 1) + " mm"),
A("Qf", fa.Nc > 0 ? "1 − 0,3·U·(1 + U), U = Nc/(A·fy) = " + i(ma, 3) : "U tracionado: 1,0", i(na, 3)), A("Rd", "Rn/γa1", i(pa, 2) + " kN"), A("Solicitante", "Σ|N|·sen θ das barras da chapa", i(fa.F, 2) + " kN")], pa, fa.F);
}
var V = [6.3, 8, 9.5, 12.5, 16, 19, 22.4, 25];
function W(fa) {
var ga = m(), ha = g(fa.U.bw, 100), ia = g(fa.U.t, 3), ja = g(fa.U.bf, 50) - ia, ka = Math.abs(g(fa.F, 0)), la = null;
for (var ma = 0; ma < V.length; ma++) {
var na = V[ma], oa = ka / 2 * ha / 4 / 1000, pa = na * ja * ja / 4 * t.fy / ga.a1 / 1e6, qa = 0.6 * t.fy * ja * na / ga.a1 / 1000;
var ra = ha - 2 * ia, sa = Math.max(3, Math.min(H(Math.min(na, ia)), Math.floor(Math.min(na, ia)))), ta = 2 * I(sa, g(fa.fy, 250), ia) * ra;
var ua = Math.max(3, Math.min(H(Math.min(na, ia)), Math.floor(Math.min(na, ia)))), va = 2 * I(ua, g(fa.fy, 250), ia) * ja;
var wa = [B("Enrijecedor à flexão no plano (" + i(na, 1) + " × " + i(ja, 0) + " mm, vão " + i(ha, 0) + " mm)", "modelo do projetista: viga biapoiada nas abas, F⊥/2 no meio; momento plástico t·h²/4·fy/γa1 (" + o("gamas") + ")",
[A("M", "(F⊥/2)·bw/4", i(oa, 3) + " kN·m"), A("MRd", "t·h²/4·fy/γa1", i(pa, 3) + " kN·m")], pa, oa, "kN·m"),
B("Enrijecedor ao cisalhamento", "ABNT NBR 8800:2008, 5.4.3.1.1 (Vpl = 0,60·Aw·fy; conferir no texto)", [A("VRd", "0,60·fy·h·t/γa1", i(qa, 2) + " kN"), A("VSd", "F⊥/4 (cada apoio)", i(ka / 4, 2) + " kN")], qa, ka / 4),
B("Solda enrijecedor → alma do U (2 × " + sa + " mm × " + i(ra, 0) + " mm)", o("solda"), [A("Resistente", "2·(bw − 2·t)·mín(0,60·0,707·dw·fw/γw2; 0,60·fy·t/γa1), metal-base = alma", i(ta, 2) + " kN")], ta, ka / 2),
B("Solda enrijecedor → aba do U (2 × " + ua + " mm × " + i(ja, 0) + " mm)", o("solda"), [A("Resistente", "2·h·mín(…)", i(va, 2) + " kN")], va, ka / 4)];
var xa = C(wa);
la = { ok: xa.ok, razao: xa.razao, governante: xa.governante, t: na, h: ja, comprimento: ha - 2 * ia, soldaAlma: { dw: sa, Lw: ra }, soldaAbas: { dw: ua, Lw: ja }, verificacoes: wa };
if (xa.ok) return la;
}
return la;
}
function X() { return "2008"; }
function Y(fa, ga) {
ga = ga || {};
var ha = X();
var ia = { ligacoes: [], n: 0, reprovados: 0, pior: null, cobertos: { base: false, rotuladas: false, tubo: false }, naoDim: [], modelo: { porBarra: {}, placas: {} }, pendencias: [], resumo: "",
premissas: "esforços = envoltória das combinações últimas de cada barra; coeficientes da NBR 8800:" + ha + " do js/metalnorma.js LIGDIM (conferir no texto); " + z };
if (!fa || !fa.ok || !fa.modelo || !fa.analise || !fa.analise.combinacoes) { ia.resumo = "sem cálculo"; return ia; }
var ja = d(), ka = ja && ja.opcoes, la = ka ? ka.edicao : null; if (ka) ka.edicao = ha;
try { _(fa, ga, ia, ja); } finally { if (ka) ka.edicao = la; }
ia.ligacoes.forEach(function (na) { ia.n++; if (!na.ok && !na.foraDaContagem) ia.reprovados++; if (!ia.pior || na.razao > ia.pior.razao) ia.pior = na; });
var ma = {}; ia.ligacoes.forEach(function (na) { ma[na.tipo] = (ma[na.tipo] || 0) + 1; });
ia.resumo = ia.n + " ligação(ões) dimensionada(s) pela NBR 8800:" + ha + " (" + Object.keys(ma).map(function (na) { return ma[na] + " " + (Z[na] || na); }).join(", ") + "): " + ia.reprovados + " reprovada(s)" +
(ia.pior ? "; pior razão " + i(ia.pior.razao, 3) + " (" + ia.pior.nome + ": " + ia.pior.governante + ")" : "") + (ia.naoDim.length ? "; NÃO dimensionado: " + ia.naoDim.join("; ") : "");
return ia;
}
var Z = { parafusada: "pontas parafusadas", clip: "clips de terça", barra: "pontas de barra redonda", placaColuna: "placas de coluna treliçada", placaBase: "placas de base", soldaMF: "mãos-francesas soldadas", almaU: "almas de U sob chapa de nó", tuboU: "grupos de pontas de tubo na alma do U (js/metaltubou.js)" };
function _(fa, ga, ha, ia) {
var ja = f(fa.modelo.membros), ka = g(ga.fck, y), la = ga.ligacao === "parafusada" || ga.ligacao === "soldada" ? ga.ligacao : "padrao";
var ma = []; ja.forEach(function (ya) { if (ya.a && ya.b) ma.push(Math.min(ya.a[1], ya.b[1])); }); var na = ma.length ? Math.min.apply(null, ma) : 0;
var oa = {}; ja.forEach(function (ya) { oa[ya.id] = ya; });
function pa(ya) { ha.ligacoes.push(ya); return ya; }
var qa = { escora: 1, escoraColuna: 1, tapamento: 1, pilarInterno: 1, viga: 0 }, ra = {}, sa = {}, ta = [];
ja.forEach(function (ya) {
var za = O(ya), Aa = N(ya), Ba = P(ya), Ca;
if (!za) return;
var Da = ya.a && ya.b ? (Math.abs(Math.min(ya.a[1], ya.b[1]) - na) < 1e-4 && Math.abs(ya.a[0] - ya.b[0]) < 1e-6 && Math.abs(ya.a[2] - ya.b[2]) < 1e-6) : false;
if (Da && (za === "banzoColuna" || za === "pilar" || za === "tapamento" || za === "pilarInterno")) {
var Ea = ya.calc.coluna || ("b:" + (ya.calc.barraId || ya.id));
if (!sa[Ea]) { sa[Ea] = []; ta.push(Ea); } sa[Ea].push(ya);
}
if (Aa.forma === "2L" && /^(diagonal|montante|banzoSup|banzoInf)$/.test(za)) {
if (la !== "parafusada") return;
Ca = M(fa, ya);
var Fa = { b: g(Aa.a, g(Aa.b, 50)), t: g(Aa.t, 3) }, Ga = g(Aa.e, 8);
var Ha = Q({ N: Ca.N, Nt: Ca.Nt, combN: Ca.combN, planos: 2, aba: Fa,
partes: [{ papel: "chapa de nó (" + i(Ga, 1) + " mm)", t: Ga, fy: t.fy, fu: t.fu, conta: 1, ltFn: function (eb) { return c().bordaMin(eb, "serra").e; } },
{ papel: "abas da 2L", t: Fa.t, fy: Ba.fy, fu: Ba.fu, conta: 2, ltFn: function (eb, fb) { return Fa.b - g(fb, Fa.b / 2); } }],
perfil: { A: g(Aa.A, 0), t: Fa.t, xc: g(Aa.xc, 0), abas: 2, fu: Ba.fu } });
xa(Ha, "parafusada", "Nó de treliça — " + ya.nome + " (" + Aa.nome + ")", ya, Ca);
ha.modelo.porBarra[ya.calc.barraId || ya.peca] = { n: Ha.n, id: Ha.id, classe: Ha.classe };
return;
}
if (za === "maoFrancesa") {
Ca = M(fa, ya);
var Ia = ga.ligMaoFrancesa === "soldada" || la === "soldada" || (ya.calc && ya.calc.ligacao === "soldada") ? "soldada" : "parafusada";
var Ja = { b: g(Aa.a, g(Aa.b, 50)), t: g(Aa.t, 3), xc: g(Aa.xc, 0), A: g(Aa.A, 0) };
var Ka = null, La = f(ya.nos);
ja.forEach(function (eb) { if (Ka != null || O(eb) !== "terca") return; var fb = f(eb.nos); if (fb.indexOf(La[0]) >= 0 || fb.indexOf(La[La.length - 1]) >= 0) Ka = g(N(eb).t, null); });
if (Ka == null) Ka = g(ga.tApoioMF, 2.66);
var Ma = Ka < 3 - 1e-9;
if (Ia === "soldada" && !Ma) {
var Na = S({ N: Ca.N, Nt: Ca.Nt, L: Ja, aco: Ba, tApoio: Ka, fyApoio: 250 });
xa(Na, "soldaMF", "Mão-francesa soldada — " + ya.nome, ya, Ca);
Na.resumo = "2 filetes " + Na.dw + " mm × " + Na.Lw + " mm em cada ponta";
return;
}
var Oa = Q({ N: Ca.N, Nt: Ca.Nt, combN: Ca.combN, planos: 1, aba: { b: Ja.b, t: Ja.t },
partes: [{ papel: "chapa da mão-francesa (" + i(s, 2) + " mm)", t: s, fy: t.fy, fu: t.fu, conta: 1, ltFn: function (eb) { return c().bordaMin(eb, "serra").e; } },
{ papel: "aba da cantoneira", t: Ja.t, fy: Ba.fy, fu: Ba.fu, conta: 1, ltFn: function (eb, fb) { return Ja.b - g(fb, Ja.b / 2); } }],
perfil: { A: Ja.A, t: Ja.t, xc: Ja.xc, abas: 1, fu: Ba.fu } });
var Pa = { n: Oa.n, id: Oa.id, classe: Oa.classe };
if (Ma) {
var Qa = T(Ca.N, Ja.b, s, Ka, 250, 2, true).vPerna; Qa.informativa = true; Qa.nome += " — ponta SOLDADA na terça reprova: chapa parafusada na alma da terça";
var Ra = Q({ N: Ca.N, Nt: Ca.Nt, combN: Ca.combN, planos: 1,
partes: [{ papel: "chapa da mão-francesa na terça (" + i(s, 2) + " mm)", t: s, fy: t.fy, fu: t.fu, conta: 1, ltFn: function (eb) { return c().bordaMin(eb, "serra").e; } },
{ papel: "alma da terça", t: Ka, fy: 250, fu: 400, conta: 1, fino: true }] });
Ra.verificacoes.forEach(function (eb) { eb.nome = "Chapa → terça: " + eb.nome; });
Oa.verificacoes = Oa.verificacoes.concat([Qa], Ra.verificacoes);
var Sa = C(Oa.verificacoes.filter(function (eb) { return !eb.informativa; })); Oa.ok = Sa.ok; Oa.razao = Sa.razao; Oa.governante = Sa.governante;
Pa.terca = { n: Ra.n, id: Ra.id, classe: Ra.classe, t: Ka };
Oa.terca = Pa.terca;
xa(Oa, "parafusada", "Mão-francesa parafusada — " + ya.nome, ya, Ca);
Oa.resumo = Oa.n + " parafusos " + Oa.id + " " + Oa.classe + " na cantoneira; chapa " + i(s, 2) + " mm PARAFUSADA na alma da terça (" + Ra.n + " × " + Ra.id + " " + Ra.classe + ", parede " + i(Ka, 2) + " mm < filete mínimo)" + (Ia === "soldada" ? " — a ligação soldada pedida não cabe na terça fina" : "");
} else {
var Ta = T(Ca.N, Ja.b, s, Ka, 250, 2, true); Oa.verificacoes.push(Ta.v, Ta.vPerna);
var Ua = C(Oa.verificacoes); Oa.ok = Ua.ok && Oa.ok !== false; Oa.razao = Ua.razao; Oa.governante = Ua.governante;
xa(Oa, "parafusada", "Mão-francesa parafusada — " + ya.nome, ya, Ca);
}
ha.modelo.porBarra[ya.calc.barraId || ya.peca] = Pa;
return;
}
if (za === "terca" && /frio/.test(Aa.forma || "")) {
Ca = M(fa, ya);
var Va = null;
[{ id: "ASTM A307", fub: 415 }, { id: "ISO 4016 classe 8.8", fub: 800 }].forEach(function (eb) {
if (Va && Va.ok) return;
var fb = ia.clipTerca({ terca: { t: g(Aa.t, 2), fu: Ba.fu }, parafuso: eb, aco: { fy: 250, fu: 400 }, viga: { tf: 6 }, forcaPonta: Math.abs(Ca.N), reacao: { normal: Math.sqrt(h(Ca.Vy) + h(Ca.N)), paralela: Ca.Vz, cima: Ca.Vy } });
if (!Va || fb.ok) Va = fb;
});
Va.verificacoes.unshift(B("Esforços na ponta da terça (envoltória ELU)", "cálculo", [A("R⊥ (alma)", "√(Vy² + N²) — a força de escora da terça passa pelo clip", i(Math.sqrt(h(Ca.Vy) + h(Ca.N)), 2) + " kN", "Vy = " + i(Ca.Vy, 2) + "; N = " + i(Ca.N, 2) + " kN"), A("R∥", "Vz", i(Ca.Vz, 2) + " kN")], 1, 0, ""));
xa(Va, "clip", "Clip de terça — " + ya.nome, ya, Ca);
ha.modelo.porBarra[ya.calc.barraId || ya.peca] = { n: Va.dimensoes.n, id: Va.dimensoes.parafuso, classe: /8\.8/.test(Va.dimensoes.classe) ? "8.8" : "A307", clip: Va.dimensoes.cat };
return;
}
if (Aa.forma === "circ") {
Ca = M(fa, ya);
var Wa = ia.contravento({ d: g(Aa.d, 12.5), N: Ca.Nt, barra: Ba, alfa: 45 });
if (za === "corrente") { Wa.verificacoes = Wa.verificacoes.slice(0, 2); var Xa = C(Wa.verificacoes); Wa.ok = Xa.ok; Wa.razao = Xa.razao; Wa.governante = Xa.governante; }
xa(Wa, "barra", (za === "corrente" ? "Corrente" : "Contravento") + " — " + ya.nome, ya, Ca);
return;
}
if (qa[za]) {
Ca = M(fa, ya);
var Ya = za === "escora" || za === "escoraColuna" ? Math.sqrt(h(Ca.N) + h(Ca.V)) : Math.sqrt(h(Ca.V) + h(Ca.Nt));
var Za = /^tubo/.test(Aa.forma || ""), _a = g(Aa.t, g(Aa.tw, 4));
if (Za && _a < 3 - 1e-9) {
var $a = g(Aa.A, 0) - 2 * (r + 2) * _a;
var ab = Q({ N: Ya, Nt: Ca.Nt, combN: Ca.combN || Ca.combV, planos: 2,
partes: [{ papel: "chapa do apoio no rasgo (" + r + " mm)", t: r, fy: t.fy, fu: t.fu, conta: 1, ltFn: function (eb) { return c().bordaMin(eb, "serra").e; } },
{ papel: "parede do tubo", t: _a, fy: Ba.fy, fu: Ba.fu, conta: 2, fino: true }],
perfil: { A: $a, t: _a, xc: 1e9, abas: 2, fu: Ba.fu } });
xa(ab, "parafusada", "Ponta rotulada PASSANTE (parede " + i(_a, 2) + " mm < filete mínimo) — " + ya.nome + " (" + Aa.nome + ")", ya, Ca);
ab.passante = true;
ab.resumo = ab.n + " parafusos passantes " + ab.id + " " + ab.classe + " (2 planos) pelo tubo e pela chapa " + r + " mm do apoio no rasgo — sem solda na parede de " + i(_a, 2) + " mm";
ha.modelo.porBarra[ya.calc.barraId || ya.peca] = { n: ab.n, id: ab.id, classe: ab.classe, chapaLigacao: r, passante: true };
return;
}
var bb = Q({ N: Ya, Nt: Ca.Nt, combN: Ca.combN || Ca.combV, planos: 1,
partes: [{ papel: "chapa da peça (" + r + " mm)", t: r, fy: t.fy, fu: t.fu, conta: 1, ltFn: function (eb) { return c().bordaMin(eb, "serra").e; } },
{ papel: "chapa do apoio (" + r + " mm)", t: r, fy: t.fy, fu: t.fu, conta: 1, ltFn: function (eb) { return c().bordaMin(eb, "serra").e; } }] });
if (bb.n) { var cb = T(Ya, (bb.n - 1) * g(bb.passo, 40) + 2 * g(bb.borda, 25), r, _a, Ba.fy, Za ? 4 : 2); bb.verificacoes.push(cb.v, cb.vPerna); bb.soldaPeca = { dw: cb.dw, Lw: cb.Lw, filetes: Za ? 4 : 2 }; var db = C(bb.verificacoes); bb.ok = db.ok && bb.ok !== false; bb.razao = db.razao; bb.governante = db.governante; }
xa(bb, "parafusada", "Ponta rotulada por chapa — " + ya.nome + " (" + Aa.nome + ")", ya, Ca);
ha.modelo.porBarra[ya.calc.barraId || ya.peca] = { n: bb.n, id: bb.id, classe: bb.classe, chapaLigacao: r };
return;
}
if (!/^(travejamento|diagonal|montante|banzoSup|banzoInf|banzoColuna|pilar)$/.test(za)) ra[za] = (ra[za] || 0) + 1;
});
var ua = K(fa);
ta.forEach(function (ya) {
var za = sa[ya], Aa = function (Ja, Ka) { var La = L(fa, Ja, Ka), Ma = Ja.a[1], Na = Ja.b[1]; return Ma <= Na ? La.a : La.b; };
var Ba = function (Ja) { var Ka = f(Ja.nos); return Ja.a[1] <= Ja.b[1] ? Ka[0] : Ka[Ka.length - 1]; };
var Ca = ua.map(function (Ja) {
var Ka = [], La = 0, Ma = 0, Na = fa.analise.combinacoes[Ja].reacoes || {};
za.forEach(function (Oa) { var Pa = Na[Ba(Oa)]; if (Pa) { Ka.push(-g(Pa[1], 0)); La += g(Pa[0], 0); Ma += g(Pa[2], 0); return; } var Qa = Aa(Oa, Ja); if (!Qa) return; Ka.push(g(Qa.N, 0)); La += g(Qa.Vy, 0); Ma += g(Qa.Vz, 0); });
return { comb: Ja, N: Ka, Vx: La, Vz: Ma };
});
var Da = N(za[0]), Ea;
if (za.length >= 2) {
Ea = R({ montantes: za.map(function (Ja) { var Ka = N(Ja); return { id: Ja.id, bw: g(Ka.bw, g(Ka.d, 100)), bf: g(Ka.bf, 50), t: g(Ka.t, g(Ka.tw, 3)), fy: P(Ja).fy }; }), esforcos: Ca, fck: ka, chumbador: { fy: 250, fu: 400, id: "ASTM F1554 Gr.36" } });
Ea.resumo = "Placa t = " + i(Ea.t, 1) + " mm sob " + za.length + " montantes, " + Ea.nChumb + " chumbadores " + Ea.chumbador + " F1554 Gr.36 com gancho, ancoragem " + Ea.ancoragem + " mm";
xa(Ea, "placaColuna", "Placa de base da coluna " + ya + " (" + Da.nome + ")", za[0], null);
ha.modelo.placas[ya] = { t: Ea.t / 1000, parafuso: Ea.chumbador, ancoragem: Ea.ancoragem / 1000, nChumb: Ea.nChumb };
} else {
var Fa = za[0], Ga = /^tubo/.test(Da.forma || ""), Ha = Ga ? { d: g(Da.h, 100), bf: g(Da.b, 100), tw: g(Da.t, 4), tf: g(Da.t, 4) } : { d: g(Da.d, g(Da.bw, 100)), bf: g(Da.bf, 50), tw: g(Da.tw, g(Da.t, 3)), tf: g(Da.tf, g(Da.t, 3)) };
var Ia = ia.placaBase({ tipo: "rotulada", pilar: Ha, aco: { fy: 250, fu: 400 }, chumbador: { id: "ASTM F1554 Gr.36", fy: 250, fu: 400 }, concreto: { fck: ka }, acoPilar: P(Fa),
esforcos: Ca.map(function (Ja) { return { comb: Ja.comb, N: Ja.N[0] || 0, Vx: Ja.Vx, Vz: Ja.Vz }; }) });
xa(Ia, "placaBase", "Placa de base — " + Fa.nome + " (" + Da.nome + ")", Fa, null);
ha.modelo.placas[ya] = { t: Ia.dimensoes.t / 1000, parafuso: Ia.dimensoes.chumbadores.id, ancoragem: Ia.dimensoes.chumbadores.ancoragem / 1000, nChumb: Ia.dimensoes.chumbadores.n };
}
});
f(fa.nosChapa && fa.nosChapa.nos).forEach(function (ya) {
if (!ya.chapa || !(ya.chapa.Sy > 0) || !ya.principal) return;
var za = oa[ya.principal], Aa = za && N(za); if (!Aa || !(Aa.bw > 0) || Aa.forma !== "frio") return;
var Ba = M(fa, za), Ca = U({ F: ya.chapa.Sy, Lg: ya.chapa.Lg, tp: ya.chapa.tg, U: { bw: Aa.bw, t: Aa.t, A: Aa.A }, fy: P(za).fy, Nc: Ba.Nc, nome: Aa.nome });
var Da = C([Ca]), Ea = [Ca], Fa = null, Ga = "chapa " + i(ya.chapa.tg, 0) + " × " + ya.chapa.Lg + " mm, F⊥ = " + i(ya.chapa.Sy, 1) + " kN — a alma resiste sozinha";
if (!Da.ok) {
Fa = W({ F: ya.chapa.Sy, tp: ya.chapa.tg, U: { bw: Aa.bw, bf: Aa.bf, t: Aa.t }, fy: P(za).fy });
Ca.informativa = true; Ca.nome += " — NÃO basta (razão " + i(Ca.razao, 2) + "): enrijecedores";
Ea = [Ca].concat(Fa.verificacoes); Da = C(Fa.verificacoes);
Ga = "chapa " + i(ya.chapa.tg, 0) + " × " + ya.chapa.Lg + " mm, F⊥ = " + i(ya.chapa.Sy, 1) + " kN — 2 enrijecedores " + i(Fa.t, 1) + " × " + i(Fa.h, 0) + " × " + i(Fa.comprimento, 0) + " mm (ASTM A36) nas bordas da chapa";
var Ha = fa.modelo.noInfo && fa.modelo.noInfo[ya.no], Ia = !Ha && fa.modelo.modelo && f(fa.modelo.modelo.nos).filter(function (Ja) { return Ja.id === ya.no; })[0];
ha.modelo.enrijecedores = f(ha.modelo.enrijecedores).concat([{ no: ya.no, membro: za.id, peca: za.peca, barraId: za.calc ? za.calc.barraId : null, P: Ha ? Ha.P : (Ia ? [Ia.x, Ia.y, Ia.z] : null),
t: Fa.t / 1000, h: Fa.h / 1000, comprimento: Fa.comprimento / 1000, Lg: ya.chapa.Lg / 1000, soldaAlma: Fa.soldaAlma, soldaAbas: Fa.soldaAbas, U: Aa.nome }]);
}
pa({ tipo: "almaU", nome: "Alma do " + Aa.nome + " no nó " + ya.no, membro: za.id, peca: za.peca, barraId: za.calc ? za.calc.barraId : null, ok: Da.ok, razao: Da.razao, governante: Da.governante, verificacoes: Ea, resumo: Ga, enrijecedores: Fa ? { t: Fa.t, h: Fa.h, comprimento: Fa.comprimento } : null });
if (!Da.ok) ha.pendencias.push("Alma do " + Aa.nome + " no nó " + ya.no + ": nem o enrijecedor de " + V[V.length - 1] + " mm passa (razão " + i(Da.razao, 2) + ") — detalhar à mão.");
});
var va = fa.nosTubo && fa.nosTubo.tuboU;
if (va) {
f(va.ligacoes).forEach(function (ya) { pa(ya); });
if (f(va.enrijecedores).length) ha.modelo.enrijecedores = f(ha.modelo.enrijecedores).concat(va.enrijecedores);
if (f(va.gussets).length) ha.modelo.gussetsTuboU = va.gussets.slice();
f(va.pendencias).forEach(function (ya) { ha.pendencias.push(ya); });
}
Object.keys(ra).forEach(function (ya) { ha.naoDim.push(ra[ya] + " barra(s) do grupo " + ya); });
var wa = ta.length > 0;
ha.cobertos.base = wa;
ha.cobertos.rotuladas = !Object.keys(ra).length;
ha.cobertos.tubo = !ja.some(function (ya) { var za = O(ya), Aa = N(ya); return /^tubo/.test(Aa.forma || "") && /^(diagonal|montante|banzoSup|banzoInf|travejamento)$/.test(za) && !(ya.calc && ya.calc.tuboSoldado); });
ha.pendencias.push("Cone de arrancamento do concreto, bloco/pedestal e armadura de fretagem: projeto de fundação (com as reações deste memorial) — a NBR 8800 e a NBR 6118 9.4 não tratam o cone.");
function xa(ya, za, Aa, Ba, Ca) {
if (za === "clip" || za === "barra" || za === "placaBase") { if (X() === "2008") $(ya); }
ya.tipo = za; ya.nome = Aa; ya.membro = Ba ? Ba.id : null; ya.peca = Ba ? Ba.peca : null; ya.barraId = Ba && Ba.calc ? Ba.calc.barraId : null;
if (Ca) ya.esforcos = { Nt: Ca.Nt, Nc: Ca.Nc, V: Ca.V, comb: Ca.combN || Ca.combV };
if (!ya.resumo) ya.resumo = ya.n ? ya.n + " parafusos " + ya.id + " " + ya.classe + (ya.soldaPeca ? "; chapa " + r + " mm soldada (" + ya.soldaPeca.filetes + " × " + ya.soldaPeca.dw + " mm × " + ya.soldaPeca.Lw + " mm)" : "") : (ya.resumo || "");
pa(ya);
}
}
function $(fa) {
function ga(ia) { return String(ia == null ? "" : ia).replace(/NBR 8800:2024/g, "NBR 8800:2008").replace(/0,45·Ab/g, "0,40·Ab").replace(/0,45·/g, "0,40·")
.replace(/σc,Rd = 0,85·fck\/γc·√\(A2\/A1\) ≤ 1,7·fck\/γc/g, "σc,Rd = fck·√(A2/A1)/(γc·γn) ≤ fck — conferir no texto"); }
f(fa.verificacoes).forEach(function (ia) { ia.nome = ga(ia.nome); ia.item = ga(ia.item); f(ia.passos).forEach(function (ja) { ja.rotulo = ga(ja.rotulo); ja.formula = ga(ja.formula); }); });
var ha = f(fa.verificacoes).filter(function (ia) { return /Pressão no concreto/.test(ia.nome); })[0];
if (ha) f(ha.passos).forEach(function (ia) { if (ia.rotulo === "σc,Rd") ia.formula = "fck·√(A2/A1)/(γc·γn) (2008, 6.6.1 — conferir no texto)"; });
}
var aa = { base: /^placas de base$/, tubo: /^nós SOLDADOS de tubo/, rotuladas: /^ligações rotuladas/ };
function ba(fa, ga) {
var ha = /^(.*? — )(.*)( — e o cálculo da estrutura desenhada NÃO as dimensiona.*)$/.exec(String(fa || ""));
if (!ha) return fa;
var ia = ha[2].split("; ").filter(function (ja) { ja = ja.trim(); if (!ja) return false; for (var ka in aa) if (ga[ka] && aa[ka].test(ja)) return false; return true; });
return ia.length ? ha[1] + ia.join("; ") + ha[3] : null;
}
function ca(fa) { return String(fa == null ? "" : fa).replace(/[&<>"]/g, function (ga) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ga]; }); }
function da(fa, ga) {
ga = ga || {};
if (!fa || !f(fa.ligacoes).length) return "";
var ha = f(fa.ligacoes), ia = ga.ids ? ga.ids.map(String) : null;
if (ia) ha = ha.filter(function (la) { return ia.indexOf(String(la.peca)) >= 0; });
ha = ha.slice().sort(function (la, ma) { return ma.razao - la.razao; });
if (ga.max) ha = ha.slice(0, ga.max);
if (!ha.length) return "";
function ja(la) { return la > 1 + 1e-9 ? "var(--ml-erro, #c62828)" : la > 0.9 ? "var(--ml-aviso, #b26a00)" : "var(--ml-ok, #2e7d32)"; }
var ka = '<div class="lig-dim" data-lig-dim="' + ha.length + '">';
ha.forEach(function (la) {
ka += '<details data-lig-dim-item="' + ca(la.tipo) + '"' + (ga.abrir ? " open" : "") + '><summary><b>' + ca(la.nome) + '</b> — ' + ca(la.resumo || "") + ' · razão <b style="color:' + ja(la.razao) + '">' + i(la.razao, 3) + "</b> (" + ca(la.governante || "") + ")</summary>";
if (la.esforcos) ka += '<p class="ml-nota">Esforços (envoltória ELU): Nt = ' + i(la.esforcos.Nt, 2) + " kN; Nc = " + i(la.esforcos.Nc, 2) + " kN; V = " + i(la.esforcos.V, 2) + " kN" + (la.esforcos.comb ? " (" + ca(la.esforcos.comb) + ")" : "") + "</p>";
if (!ga.resumo) ka += '<table class="ml-t"><thead><tr><th>Verificação</th><th>Item</th><th>Passos</th><th>Solicitante</th><th>Resistente</th><th>Razão</th></tr></thead><tbody>' + f(la.verificacoes).map(function (ma) {
return "<tr><td>" + ca(ma.nome) + "</td><td>" + ca(ma.item) + "</td><td>" + f(ma.passos).map(function (na) { return ca(na.rotulo) + (na.formula ? ": " + ca(na.formula) : "") + " = <b>" + ca(na.valor) + "</b>" + (na.extra ? " <small>(" + ca(na.extra) + ")</small>" : ""); }).join("<br>") +
"</td><td>" + i(ma.solicitante, 2) + " " + ca(ma.unidade || "") + "</td><td>" + i(ma.resistencia, 2) + " " + ca(ma.unidade || "") + '</td><td style="color:' + ja(ma.razao) + '">' + i(ma.razao, 3) + (ma.informativa ? " (substituída)" : "") + "</td></tr>";
}).join("") + "</tbody></table>";
ka += "</details>";
});
return ka + "</div>";
}
var ea = { memoriaHtml: da, soldaChapa: T, enrijecedores: W, verificar: Y, parafusada: Q, placaColuna: R, soldaL: S, almaU: U, tirarDoMotivo: ba, env: M,
FvRd: D, FtRd: E, FcRd: F, sigmaC: J, FCK_PADRAO: y, N_MAX: q, CLASSES: u, CHUMB: x, PLACAS: w };
a.MetalLigDim = ea;
if (typeof module !== "undefined" && module.exports) module.exports = ea;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
