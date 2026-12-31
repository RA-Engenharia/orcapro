/*RA:afc64d0ccc6d6d10f1eade8e144195f2:0e148216aefee1595550d795f811198f*/
(function (a) {
"use strict";
function b(Ob, Pb) { if (a[Ob]) return a[Ob]; if (typeof require === "function") { try { return require(Pb); } catch (Qb) {} } return null; }
function c() { return b("AcoLigCalc", "./acoligcalc.js"); }
function d() { return b("AcoLigTipos", "./acoligtipos.js"); }
function e() { return b("BimMetalNorma", "./metalnorma.js"); }
function f() { return b("AcoMateriais", "./acomateriais.js"); }
function g(Ob, Pb) { if (Ob == null || Ob === "") return Pb; var Qb = Number(Ob); return isFinite(Qb) ? Qb : Pb; }
function h(Ob) { return Ob * Ob; }
function i(Ob) { return Array.isArray(Ob) ? Ob : []; }
function j(Ob, Pb) { if (Ob == null || !isFinite(Ob)) return "—"; Pb = Pb == null ? 2 : Pb; return (Math.round(Ob * Math.pow(10, Pb)) / Math.pow(10, Pb)).toFixed(Pb).replace(".", ","); }
function k(Ob) { return Math.ceil(Ob / 5 - 1e-9) * 5; }
function l(Ob) { return Math.ceil(Ob / 10 - 1e-9) * 10; }
function m() { var Ob = f(); return Ob ? Ob.GAMA : { a1: 1.10, a2: 1.35, w1: 1.25, w2: 1.35, c: 1.4 }; }
var n = 200000;
var o = "NBR 8800:2008", p = "NBR 8800:2024", q = "NBR 16239:2013 (confirmada em 2022; formulação do EN 1993-1-8:2005, cap. 7 — conferir o item e se a NBR 8800:2024 prevalece para tubos)", r = "prática corrente de ligação (não é item de norma)";
var s = [6.3, 8, 9.5, 12.5, 16, 19, 22.4, 25, 31.5, 37.5, 44.5, 50];
function t() { var Ob = f(), Pb = Ob && Ob.diametros ? Ob.diametros("parafuso") : []; return B(Pb.filter(function (Qb) { return Qb.d >= 16 - 1e-9 && Qb.d <= 24 + 1e-9; })); }
var u = [{ cat: "L76X76X6.4", a: 76.2, t: 6.35, xc: 21.2 }, { cat: "L89X89X7.9", a: 88.9, t: 7.94, xc: 25 }, { cat: "L102X102X9.5", a: 101.6, t: 9.53, xc: 28.4 }, { cat: "L102X102X12.7", a: 101.6, t: 12.7, xc: 29.7 }];
var v = [{ cat: "L102X102X12.7", a: 101.6, t: 12.7 }, { cat: "L127X127X12.7", a: 127, t: 12.7 }, { cat: "L152X152X15.9", a: 152.4, t: 15.9 }, { cat: "L152X152X19", a: 152.4, t: 19.05 }];
var w = 12.7;
var x = 3, y = 0, z = null, A = false;
function B(Ob) { if (!z) return Ob; var Pb = Ob.filter(function (Qb) { return z.indexOf(Qb.id) >= 0; }); if (!Pb.length) { A = true; return Ob; } return Pb; }
function C(Ob) { return Array.isArray(Ob && Ob.diametros) ? Ob.diametros.join(", ") : ""; }
function D(Ob, Pb) { var Qb = e(); if (Qb && Qb.bordaMin) { var Rb = Qb.bordaMin(Ob, Pb || "laminada"); if (Rb && Rb.e) return Rb.e + y; } return Math.ceil((Pb === "serra" ? 1.75 : 1.25) * Ob) + y; }
function E(Ob) { var Pb = c(); return Pb && Pb.furoPadrao ? Pb.furoPadrao(Ob) : Ob + 1.5; }
function F(Ob, Pb) { return c().parafusoCisal(Ob, Pb, true); }
function G() { var Ob = c(); try { return Ob && Ob.edicao ? "NBR 8800:" + Ob.edicao() : p; } catch (Pb) { return p; } }
function H() { return /2008/.test(G()) ? "0,40" : "0,45"; }
function I() { return /2008/.test(G()) ? "fck·√(A2/A1)/(γc·γn)" : "0,85·fck/γc·√(A2/A1)"; }
function J(Ob, Pb) { return c().parafusoTracao(Ob, Pb); }
function K(Ob, Pb, Qb, Rb) { return c().pressaoContato(Ob, Pb, Qb, Rb); }
function L(Ob, Pb, Qb) { return c().soldaFilete(Ob, 1, Pb, Qb); }
function M(Ob) { return c().pernaMinima(Ob); }
function N(Ob) { return Ob <= 1.5 ? Math.pow(0.658, Ob * Ob) : 0.877 / (Ob * Ob); }
function O(Ob, Pb, Qb, Rb) { return { rotulo: Ob, formula: Pb || "", valor: Qb, extra: Rb || "" }; }
function P(Ob, Pb, Qb, Rb, Sb, Tb) { return { nome: Ob, item: Pb, passos: Qb, resistencia: Rb, solicitante: Sb, unidade: Tb == null ? "kN" : Tb, razao: Rb > 0 ? Sb / Rb : (Sb > 0 ? Infinity : 0) }; }
function Q(Ob, Pb, Qb, Rb) {
var Sb = D(Qb, Rb || "laminada"), Tb = P("Distância à borda — " + Ob, o + ", 6.3.11 e Tabela 14 (borda " + (Rb || "laminada") + ")",
[O("Disponível", "", j(Pb, 1) + " mm"), O("Mínima", "Tabela 14, db = " + j(Qb, 0) + " mm", j(Sb, 0) + " mm")], Pb, Sb, "mm");
Tb.razao = Pb > 0 ? Sb / Pb : Infinity; return Tb;
}
function R(Ob) { return Ob.face === "mesa" && Ob.apoio && g(Ob.apoio.bf, 0) > 0; }
function S(Ob, Pb, Qb) {
var Rb = Ob.apoio || {}; if (Ob.face !== "alma" || !(g(Rb.tf, 0) > 0 && g(Rb.d, 0) > 0)) return null;
var Sb = Rb.d - 2 * Rb.tf - 2 * g(Rb.r, 0), Tb = P(Pb + " cabe entre as mesas do pilar (≤ d − 2·tf − 2·r)", "geometria (ligação na alma do pilar)", [O("Precisa", "", j(Qb, 0) + " mm"), O("Livre entre as raízes das mesas", "d − 2·tf − 2·r", j(Sb, 0) + " mm")], Sb, Qb, "mm");
Tb.razao = Sb > 0 ? Qb / Sb : Infinity; return Tb;
}
function T(Ob) { var Pb = 0, Qb = null; Ob.forEach(function (Rb) { if (Rb.razao > Pb) { Pb = Rb.razao; Qb = Rb.nome; } }); return { razao: Pb, governante: Qb, ok: Pb <= 1.0 + 1e-9 }; }
function U(Ob) {
Ob = Ob || {};
var Pb = i(Ob.esforcos), Qb = 0, Rb = 0, Sb = 0, Tb = 0, Ub = "", Vb = "";
Pb.forEach(function (Xb) {
var Yb = Math.abs(g(Xb.V, 0)), Zb = Math.abs(g(Xb.M, 0)), _b = g(Xb.N, 0);
if (Yb > Qb) { Qb = Yb; Ub = Xb.comb || ""; } if (Zb > Rb) { Rb = Zb; Vb = Xb.comb || ""; }
if (_b > Sb) Sb = _b; if (-_b > Tb) Tb = -_b;
});
var Wb = Ob.apoio || Ob.pilar || {};
return {
viga: Ob.viga || {}, apoio: Wb, face: Ob.face === "alma" ? "alma" : (Ob.face === "nenhuma" ? "nenhuma" : "mesa"),
fyV: g(Ob.acoViga && Ob.acoViga.fy, 345), fuV: g(Ob.acoViga && Ob.acoViga.fu, 450),
fyA: g(Ob.acoApoio && Ob.acoApoio.fy, g(Ob.acoPilar && Ob.acoPilar.fy, 345)), fuA: g(Ob.acoApoio && Ob.acoApoio.fu, g(Ob.acoPilar && Ob.acoPilar.fu, 450)),
bordaChapa: /^(serra|tesoura)$/.test(String(Ob.corte || "")) ? "serra" : "laminada", fy: g(Ob.aco && Ob.aco.fy, 250), fu: g(Ob.aco && Ob.aco.fu, 400), acoId: (Ob.aco && Ob.aco.id) || "ASTM A36",
fub: g(Ob.parafuso && Ob.parafuso.fub, 825), classe: (Ob.parafuso && Ob.parafuso.id) || "ASTM A325", fw: g(Ob.eletrodo && Ob.eletrodo.fw, 485),
V: Qb, M: Rb, Nt: Sb, Nc: Tb, combV: Ub, combM: Vb, esf: Pb, estimativa: !!Ob.estimativa,
tApoio: Ob.face === "alma" ? g(Wb.tw, 8) : g(Wb.tf, 10),
NcPilar: Ob.pilarN == null || Ob.pilarN === "" ? null : Math.abs(g(Ob.pilarN, 0)), MPilar: Ob.pilarM == null ? null : Math.abs(g(Ob.pilarM, 0)),
forcar: Ob.forcar || {}
};
}
function V(Ob, Pb) { var Qb = Pb.forcar && Pb.forcar.pf; if (!Qb) return Ob; var Rb = g(String(Qb).replace(/[^0-9.]/g, ""), 0), Sb = Ob.filter(function (Tb) { return Tb.id === Qb || Tb.d === Rb; }); return Sb.length ? Sb : [{ id: "M" + Rb, d: Rb }]; }
function W(Ob) { return Ob.forcar && g(Ob.forcar.t, 0) > 0 ? g(Ob.forcar.t, 0) : null; }
function X(Ob, Pb, Qb) { var Rb = { fy: Ob.fyA, fyChapa: Ob.fy, acoChapa: Ob.acoId, fw: Ob.fw, bfViga: g(Pb && Pb.bf, 0), tfViga: g(Pb && Pb.tf, 8), semEnrij: !!(Ob.forcar && Ob.forcar.semEnrij) }; Object.keys(Qb || {}).forEach(function (Sb) { Rb[Sb] = Qb[Sb]; }); return Rb; }
function Y(Ob) { return { fyChapa: Ob.fy, fw: Ob.fw, N: Ob.NcPilar, acoChapa: Ob.acoId }; }
function Z(Ob) { return Ob ? "combinação " + Ob : ""; }
function _(Ob, Pb, Qb, Rb) {
var Sb = [], Tb = 0; for (var Ub = 0; Ub < Ob; Ub++) { var Vb = (Ub - (Ob - 1) / 2) * Pb; Sb.push(Vb); Tb += Vb * Vb; }
var Wb = (Ob - 1) / 2 * Pb, Xb = Qb / Ob, Yb = Tb > 0 ? Qb * Rb * Wb / Tb : 0;
return { F: Math.sqrt(Xb * Xb + Yb * Yb), Fv: Xb, Fh: Yb, Iy: Tb };
}
function $(Ob, Pb, Qb, Rb, Sb, Tb, Ub) {
var Vb = E(Pb), Wb = 0;
for (var Xb = 0; Xb < Ob; Xb++) Wb += K(Pb, Qb, Rb, Xb === 0 ? (Ub ? Infinity : Sb - Vb / 2) : Tb - Vb);
return { total: Wb, ponta: K(Pb, Qb, Rb, Ub ? Infinity : Sb - Vb / 2), meio: K(Pb, Qb, Rb, Tb - Vb), dh: Vb };
}
function aa(Ob, Pb, Qb, Rb, Sb, Tb, Ub) {
if (Ub > 0) { var Vb = L(Ub, Sb, Rb) * 1000; return { cjp: false, a: Ub, cap: Vb, texto: "filete " + Ub + " mm" }; }
var Wb = Math.min(Pb, Qb), Xb = Math.max(M(Math.max(Pb, Qb)), 5), Yb = Math.max(Xb, Math.floor(Wb > 6.35 ? Wb - 1.5 : Wb)), Zb = L(Xb, Sb, Rb) * 1000;
while (Zb < Ob && Xb < Yb) { Xb++; Zb = L(Xb, Sb, Rb) * 1000; }
if (Zb >= Ob || !(Tb > 0)) return { cjp: false, a: Xb, cap: Zb, texto: "filete " + Xb + " mm" };
return { cjp: true, a: null, cap: Tb, texto: "penetração total" };
}
function ba(Ob, Pb, Qb) {
var Rb = m(), Sb = g(Qb.fy, 345), Tb = Math.min(g(Qb.fyChapa, Sb), Sb), Ub = g(Qb.fw, 485), Vb = g(Ob.tf, 10) + g(Ob.r, 0), Wb = g(Qb.ln, g(Qb.tfViga, 10) + 10), Xb = !!Qb.perto, Yb = [];
var Zb = (Xb ? 0.5 : 1) * 6.25 * Ob.tf * Ob.tf * Sb / Rb.a1 / 1000;
var _b = 1.10 * ((Xb ? 2.5 : 5) * Vb + Wb) * Sb * Ob.tw / Rb.a1 / 1000;
var $b = (Xb ? 0.33 : 0.66) * Ob.tw * Ob.tw * (1 + 3 * (Wb / Ob.d) * Math.pow(Ob.tw / Ob.tf, 1.5)) * Math.sqrt(n * Sb * Ob.tf / Ob.tw) / Rb.a1 / 1000;
var ac = Math.min(Zb, _b, $b), bc = ac, cc = null;
var dc = [O("Flexão local da mesa (" + o + ", 5.7.2)", (Xb ? "0,5·" : "") + "6,25·tf²·fy/γa1", j(Zb, 1) + " kN", Xb ? "força a menos de 10·tf do topo: 50 %" : ""),
O("Escoamento local da alma (5.7.3)", "1,10·(" + (Xb ? "2,5" : "5") + "k + ln)·fy·tw/γa1", j(_b, 1) + " kN", "k = tf + r = " + j(Vb, 1) + " mm; ln = " + j(Wb, 0) + " mm"),
O("Enrugamento da alma (5.7.4)", (Xb ? "0,33" : "0,66") + "·tw²·[1 + 3(ln/d)(tw/tf)^1,5]·√(E·fy·tf/tw)/γa1", j($b, 1) + " kN"),
O("Força da mesa da viga", "Ff", j(Pb, 1) + " kN")];
var ec = [];
if ((Pb > ac || Qb.forcarEnrij) && !Qb.semEnrij) {
var fc = Math.floor((Ob.bf - Ob.tw) / 2 - 5), gc = 0.56 * Math.sqrt(n / Tb), hc = null;
for (var ic = 0; ic < s.length; ic++) {
var jc = s[ic]; if (jc < Math.max(g(Qb.tfViga, 8) / 2, 6.3) || fc / jc > gc) continue;
var kc = _b + 2 * (fc - 15) * jc * Tb / Rb.a1 / 1000;
if (kc >= Pb) { hc = jc; bc = kc; break; }
}
if (hc == null) { hc = s[s.length - 1]; bc = _b + 2 * (fc - 15) * hc * Tb / Rb.a1 / 1000; }
cc = { b: fc, t: hc, n: 2, aco: Qb.acoChapa || "ASTM A36", texto: "par de enrijecedores de continuidade " + fc + " × " + j(hc, 1) + " mm no pilar, na altura de cada mesa da viga" };
dc.push(O("Com " + cc.texto, "escoamento da alma + 2·(b − 15)·t·fy,chapa/γa1 (chanfro de 15 mm)", j(bc, 1) + " kN", "fy da chapa = " + j(Tb, 0) + " MPa; b/t = " + j(fc / hc, 1) + " ≤ 0,56·√(E/fy) = " + j(gc, 1) + " (5.7.9); t ≥ tf da viga/2"));
var lc = g(Qb.bfViga, 0), mc = g(Qb.tfViga, 0), nc = lc / 3 - Ob.tw / 2;
var oc = P("Enrijecedores: largura mínima (b + tw/2 ≥ bf da viga/3)", o + ", 5.7.9 (a mesma regra da AISC 360-16, J10.8 a)", [O("b + tw/2", j(fc, 0) + " + " + j(Ob.tw, 1) + "/2", j(fc + Ob.tw / 2, 1) + " mm"), O("bf da viga/3", j(lc, 0) + "/3", j(lc / 3, 1) + " mm")], fc + Ob.tw / 2, lc / 3, "mm");
oc.razao = lc > 0 ? (lc / 3) / (fc + Ob.tw / 2) : 0; ec.push(oc);
var pc = P("Enrijecedores: espessura (t ≥ tf da viga/2) e esbeltez (b/t ≤ 0,56·√(E/fy))", o + ", 5.7.9 (AISC 360-16, J10.8 b)", [O("t", "", j(hc, 1) + " mm", "tf/2 = " + j(mc / 2, 1) + " mm"), O("b/t", "≤ " + j(gc, 1), j(fc / hc, 1))], hc, mc / 2, "mm");
pc.razao = Math.max(mc > 0 ? (mc / 2) / hc : 0, (fc / hc) / gc); ec.push(pc);
var qc = Math.max(Pb - ac, 0), rc = 15, sc = Math.max(fc - rc, 10), tc = Math.max(Ob.d - 2 * Ob.tf - 2 * rc, 10);
var uc = qc / 2 * 1000 / (2 * sc), vc = qc / 2 * 1000 / (2 * tc);
var wc = aa(uc, hc, Ob.tf, Math.min(Tb, Sb), Ub, hc * Tb / Rb.a1 / 2), xc = aa(vc, hc, Ob.tw, Math.min(Tb, Sb), Ub, 0.60 * Math.min(hc * Tb, Ob.tw * Sb) / Rb.a1 / 2);
ec.push(P("Solda dos enrijecedores na mesa do pilar (" + wc.texto + ", 2 lados × " + j(sc, 0) + " mm em cada)", o + ", 6.2.5 e 5.7.9 — a solda leva a parte da força que o enrijecedor recebe (AISC 360-16, J10.8)",
[O("Força no par", "Fs = Ff − R(sem enrijecedor)", j(qc, 1) + " kN", "R sem enrijecedor = " + j(ac, 1) + " kN"), O("Por mm de cordão", "Fs/2/(2·(b − chanfro))", j(uc, 0) + " N/mm"), O("Resistência por mm", wc.cjp ? "penetração total: metal-base (t·fy/γa1, por lado)" : "mín(0,60·0,707·a·fw/γw2; 0,60·a·fy/γa1)", j(wc.cap, 0) + " N/mm")], wc.cap, uc, "N/mm"));
ec.push(P("Solda dos enrijecedores na alma do pilar (" + xc.texto + ", 2 lados × " + j(tc, 0) + " mm em cada)", o + ", 6.2.5 e 5.7.9 — leva a força do enrijecedor para a alma (AISC 360-16, J10.8)",
[O("Por mm de cordão", "Fs/2/(2·(d − 2·tf − 2·chanfro))", j(vc, 0) + " N/mm"), O("Resistência por mm", xc.cjp ? "penetração total: metal-base ao cisalhamento" : "mín(0,60·0,707·a·fw/γw2; 0,60·a·fy/γa1)", j(xc.cap, 0) + " N/mm")], xc.cap, vc, "N/mm"));
cc.solda = { mesa: wc.texto, alma: xc.texto };
cc.texto += " (solda na mesa: " + wc.texto + "; na alma: " + xc.texto + ")";
}
Yb.push(P("Mesa e alma do pilar sob a força da mesa da viga" + (cc ? " — com enrijecedores" : ""), o + ", 5.7 (forças localizadas)", dc, bc, Pb));
Yb = Yb.concat(ec);
return { vs: Yb, enrij: cc, R: bc, R0: ac };
}
function ca(Ob, Pb, Qb, Rb) {
Rb = Rb || {};
var Sb = m(), Tb = g(Rb.fyChapa, Qb), Ub = g(Rb.fw, 485), Vb = g(Ob.A, 2 * Ob.bf * Ob.tf + (Ob.d - 2 * Ob.tf) * Ob.tw), Wb = Vb * Qb / 1000, Xb = Rb.N == null ? null : Math.max(0, g(Rb.N, 0));
var Yb = Xb != null && Xb > 0.4 * Wb ? Math.max(0, 1.4 - Xb / Wb) : 1;
var Zb = 0.60 * Qb * Ob.d * Ob.tw * Yb / Sb.a1 / 1000, _b = null, $b = [O("Força no painel", "Ff = M/(d − tf) da viga", j(Pb, 1) + " kN"),
O("Força axial do pilar", Xb == null ? "não informada (sem cálculo da estrutura)" : "Pr/Py = " + j(Xb, 1) + "/" + j(Wb, 0), Xb == null ? "redução da AISC 360-16, J10.6 a) NÃO aplicada" : (Yb < 1 ? "Pr > 0,4·Py: × (1,4 − Pr/Py) = " + j(Yb, 3) : "Pr ≤ 0,4·Py: sem redução")),
O("Resistente da alma", "0,60·d·tw·fy/γa1" + (Yb < 1 ? "·(1,4 − Pr/Py)" : ""), j(Zb, 1) + " kN")];
var ac = [];
if (Pb > Zb) {
for (var bc = 0; bc < s.length; bc++) { var cc = s[bc], dc = 0.60 * Ob.d * (Ob.tw * Qb + cc * Tb) * Yb / Sb.a1 / 1000; if (dc >= Pb || bc === s.length - 1) { _b = { t: cc, aco: Rb.acoChapa || "ASTM A36", texto: "chapa de reforço da alma do pilar t = " + j(cc, 1) + " mm (soldada nas mesas, na altura do nó)" }; Zb = dc; break; } }
$b.push(O("Com " + _b.texto, "0,60·d·(tw·fy + tr·fy,chapa)/γa1" + (Yb < 1 ? "·(1,4 − Pr/Py)" : ""), j(Zb, 1) + " kN", "fy da chapa = " + j(Tb, 0) + " MPa; alternativa: enrijecedor diagonal no painel"));
var ec = 0.60 * Tb * _b.t / Sb.a1, fc = aa(ec, _b.t, Ob.tf, Math.min(Tb, Qb), Ub, ec);
_b.solda = fc.texto; _b.texto = _b.texto.replace("soldada nas mesas", "soldada nas mesas com " + fc.texto);
ac.push(P("Solda da chapa de reforço nas mesas do pilar (" + fc.texto + " nas duas bordas)", "AISC 360-16, J10.9 b) — a solda desenvolve a chapa ao cisalhamento: q = 0,60·fy·tr/γa1 por mm; " + o + ", 6.2.5",
[O("Por mm de borda", "0,60·fy·tr/γa1", j(ec, 0) + " N/mm"), O("Resistência por mm", fc.cjp ? "penetração total: metal-base" : "mín(0,60·0,707·a·fw/γw2; 0,60·a·fy/γa1)", j(fc.cap, 0) + " N/mm")], fc.cap, ec, "N/mm"));
}
var gc = P("Painel da alma do pilar ao cisalhamento" + (_b ? " — com chapa de reforço" : ""), o + ", 5.7 — Vpl = 0,60·d·tw·fy/γa1; força axial pela AISC 360-16, J10.6 a)", $b, Zb, Pb);
return { v: gc, vs: [gc].concat(ac), reforco: _b, nv: Xb == null ? ["Painel da alma do pilar sem a força axial do pilar (sem cálculo): a redução da AISC 360-16, J10.6 a) para Pr > 0,4·Py não foi aplicada."] : [] };
}
function da(Ob, Pb) {
var Qb = t();
Pb = Pb || {};
var Rb = U(Ob), Sb = m(), Tb = Rb.viga, Ub = Rb.V, Vb = Pb.simples ? 1 : 2, Wb = null, Xb = null;
var Yb = Tb.d - (Pb.recorte ? g(Pb.recorte.topo, 0) : g(Tb.tf, 0) + g(Tb.r, 0)) - g(Tb.tf, 0) - g(Tb.r, 0) - 20;
for (var Zb = 0; Zb < u.length && !Wb; Zb++) {
for (var _b = 0; _b < Qb.length && !Wb; _b++) {
for (var $b = 2; $b <= 9 && !Wb; $b++) {
var ac = bc(u[Zb], Qb[_b], $b); if (!ac) continue;
Xb = ac; if (ac.ok) Wb = ac;
}
}
}
if (!Wb) {
if (!Xb) return { ok: false, razao: Infinity, governante: "altura da alma", tipo: Pb.simples ? "cantoneiraSimples" : "cantoneiraDupla", verificacoes: [], naoVerificado: [], notas: [], reforcos: [], resumo: "A alma da viga é baixa demais para cantoneira na alma (" + j(Yb, 0) + " mm úteis).", sugestao: "Chapa de topo curta ou cantoneira de assento." };
Xb.sugestao = Pb.simples ? "Cantoneira dupla (dois planos de corte) ou chapa simples mais espessa." : "Chapa de topo ou assento enrijecido (reação alta para a alma da viga).";
return Xb;
}
return Wb;
function bc(cc, dc, ec) {
var fc = dc.d, gc = k(x * fc), hc = k(D(fc, "serra")), ic = (ec - 1) * gc + 2 * hc;
if (ic > Yb + 1e-6) return null;
var jc = E(fc), kc = jc + 2, lc = k(Math.max(0.55 * cc.a, w + D(fc, "serra"))), mc = cc.a - lc, nc = lc, oc = cc.a - nc;
var pc = F(fc, Rb.fub), qc = [], rc = [];
var sc = g(Tb.tw, 6), tc = Ub / ec;
if (!Pb.soldadaNaViga) {
var uc = Pb.simples ? _(ec, gc, Ub, lc + sc / 2) : null;
var vc = Pb.simples ? uc.F : tc, wc = Pb.simples ? pc : 2 * pc;
qc.push(P("Parafusos na alma da viga ao cisalhamento (" + ec + " × " + dc.id + ", " + (Pb.simples ? "1 plano, com excentricidade" : "2 planos") + ")", G() + ", 6.3.3.2 (Fv,Rd = " + H() + "·Ab·fub/γa2)" + (Pb.simples ? "; excentricidade pelo método elástico (" + r + ")" : ""),
[O("Fv,Rd por plano", H() + "·Ab·fub/γa2", j(pc, 1) + " kN"), O("Força por parafuso", Pb.simples ? "√((V/n)² + (V·e·ymáx/Σy²)²), e = g + tw/2 = " + j(lc + sc / 2, 0) + " mm" : "V/n", j(vc, 1) + " kN", Z(Rb.combV))], wc, vc));
var xc = $(ec, fc, sc, Rb.fuV, Pb.recorte ? g(Pb.recorte.ev, hc) : hc, gc, !Pb.recorte);
qc.push(P("Pressão de contato na alma da viga (tw = " + j(sc, 2) + " mm)", o + ", 6.3.3.3",
[O("Soma das resistências dos furos", "Σ mín(1,2·lf·t·fu; 2,4·db·t·fu)/γa2", j(xc.total, 1) + " kN", Pb.recorte ? "furo de cima a " + j(g(Pb.recorte.ev, hc), 0) + " mm do recorte" : "alma contínua acima do 1º furo")], xc.total, Pb.simples ? uc.F * ec : Ub));
} else {
var yc = cc.a - w, zc = ic, Ac = yc * yc / (2 * yc + zc), Bc = (8 * yc * yc * yc + 6 * yc * zc * zc + zc * zc * zc) / 12 - Math.pow(yc, 4) / (2 * yc + zc), Cc = cc.a - Ac, Dc = Ub / Vb * Cc;
var Ec = Ub / Vb / (zc + 2 * yc) + Dc * (yc - Ac) / Bc, Fc = Dc * (zc / 2) / Bc, Gc = Math.sqrt(Ec * Ec + Fc * Fc) * 1000;
var Hc = Math.max(M(Math.max(cc.t, sc)), 5), Ic = Math.max(Hc, Math.floor(Math.min(cc.t, sc) > 6.35 ? Math.min(cc.t, sc) - 1.5 : Math.min(cc.t, sc))), Jc = L(Hc, Rb.fw, Math.min(Rb.fy, Rb.fyV)) * 1000;
while (Jc < Gc && Hc < Ic) { Hc++; Jc = L(Hc, Rb.fw, Math.min(Rb.fy, Rb.fyV)) * 1000; }
qc.push(P("Solda das cantoneiras na alma da viga (filete " + Hc + " mm em C: " + j(zc, 0) + " + 2 × " + j(yc, 0) + " mm)", o + ", 6.2.5 e Tabela 10; grupo de solda pelo método elástico (" + r + ")",
[O("Excentricidade", "e = aba − x̄", j(Cc, 1) + " mm", "x̄ = b²/(2b + L) = " + j(Ac, 1) + " mm"), O("Momento polar do cordão", "J = (8b³ + 6bL² + L³)/12 − b⁴/(2b + L)", j(Bc / 1000, 0) + "·10³ mm³"),
O("Força no ponto mais solicitado", "√[(V/(L + 2b) + T·(b − x̄)/J)² + (T·(L/2)/J)²]", j(Gc, 0) + " N/mm", Z(Rb.combV)), O("Resistência por mm", "mín(0,60·0,707·a·fw/γw2; 0,60·a·fy/γa1)", j(Jc, 0) + " N/mm")], Jc, Gc, "N/mm"));
var Kc = 0.6 * Rb.fyV * sc * zc / Sb.a1 / 1000;
qc.push(P("Alma da viga ao cisalhamento junto à solda", o + ", 6.5.5 (0,60·fy·Agv/γa1)", [O("Resistente", "0,60·fy·tw·L/γa1", j(Kc, 1) + " kN")], Kc, Ub));
}
var Lc = Vb * ec, Mc = Ub / Lc;
if (R(Rb)) qc.push(Q("furos das cantoneiras na mesa do apoio", Pb.simples ? Rb.apoio.bf / 2 - (sc / 2 + nc) : (Rb.apoio.bf - (sc + 2 * nc)) / 2, fc, "laminada"));
qc.push(P("Parafusos no apoio ao cisalhamento (" + Lc + " × " + dc.id + ", 1 plano)", G() + ", 6.3.3.2", [O("Fv,Rd", H() + "·Ab·fub/γa2", j(pc, 1) + " kN"), O("Força por parafuso", "V/" + Lc, j(Mc, 1) + " kN")], pc, Mc));
var Nc = $(ec, fc, Rb.tApoio, Rb.fuA, hc, gc, true);
qc.push(P("Pressão de contato no apoio (" + (Rb.face === "alma" ? "alma" : "mesa") + " t = " + j(Rb.tApoio, 2) + " mm)", o + ", 6.3.3.3", [O("Por parafuso", "2,4·db·t·fu/γa2 (sem borda na direção da força)", j(Nc.ponta, 1) + " kN")], Nc.ponta, Mc));
var Oc = $(ec, fc, cc.t, Rb.fu, hc, gc, false);
qc.push(P("Pressão de contato nas cantoneiras (t = " + j(cc.t, 2) + " mm)", o + ", 6.3.3.3",
[O("Furo da ponta (borda de baixo)", "1,2·lf·t·fu/γa2, lf = ev − dh/2 = " + j(hc - Oc.dh / 2, 1) + " mm", j(Oc.ponta, 1) + " kN"), O("Furos do meio", "lf = s − dh = " + j(gc - Oc.dh, 1) + " mm", j(Oc.meio, 1) + " kN"), O("Soma × " + Vb + " cantoneira(s)", "", j(Vb * Oc.total, 1) + " kN")], Vb * Oc.total, Ub));
var Pc = Vb * ic * cc.t, Qc = Vb * (ic - ec * kc) * cc.t, Rc = 0.60 * Rb.fy * Pc / Sb.a1 / 1000, Sc = 0.60 * Rb.fu * Qc / Sb.a2 / 1000;
qc.push(P("Cantoneira(s) ao cisalhamento (área bruta e líquida)", o + ", 6.5.5",
[O("Escoamento da área bruta", "0,60·fy·Ag/γa1, Ag = " + Vb + "·La·t = " + j(Pc, 0) + " mm²", j(Rc, 1) + " kN"), O("Ruptura da área líquida", "0,60·fu·An/γa2, An = " + Vb + "·(La − n·(dh + 2))·t = " + j(Qc, 0) + " mm²", j(Sc, 1) + " kN")], Math.min(Rc, Sc), Ub));
[["aba no apoio", oc], ["aba na alma", mc]].forEach(function (ad) {
if (Pb.soldadaNaViga && ad[0] === "aba na alma") return;
var bd = c().rasgamento({ t: cc.t, fy: Rb.fy, fu: Rb.fu, lv: ic - hc, furosV: ec - 0.5, lt: ad[1], furosT: 0.5, dh: kc, Cts: 1 });
qc.push(P("Colapso por rasgamento das cantoneiras (" + ad[0] + ")", o + ", 6.5.6",
[O("Áreas por cantoneira", "Agv = (La − ev)·t; Anv = Agv − (n − 0,5)·dh·t; Ant = (eh − dh/2)·t", "Agv " + j(bd.Agv, 0) + "; Anv " + j(bd.Anv, 0) + "; Ant " + j(bd.Ant, 0) + " mm²", "eh = " + j(ad[1], 1) + " mm; dh = furo + 2 = " + j(kc, 1) + " mm"),
O("Fr,Rd × " + Vb, "(0,60·fu·Anv + Cts·fu·Ant)/γa2 ≤ (0,60·fy·Agv + Cts·fu·Ant)/γa2", j(Vb * bd.Rd, 1) + " kN")], Vb * bd.Rd, Ub));
});
if (Pb.simples) {
var Tc = Ub * nc / 1000, Uc = ic * cc.t * cc.t / 4 * Rb.fy / Sb.a1 / 1e6;
qc.push(P("Aba da cantoneira no apoio à flexão (excentricidade)", "momento plástico La·t²·fy/4/γa1 (" + r + ")", [O("Momento", "V·g", j(Tc, 2) + " kN·m", "g = " + j(nc, 0) + " mm"), O("Resistente", "La·t²·fy/(4·γa1)", j(Uc, 2) + " kN·m")], Uc, Tc, "kN·m"));
}
var Vc = Tb.d - (Pb.recorte ? g(Pb.recorte.topo, 0) : 0), Wc = Math.min(0.60 * Rb.fyV * Vc * sc / Sb.a1, 0.60 * Rb.fuV * (Vc - (Pb.soldadaNaViga ? 0 : ec * kc)) * sc / Sb.a2) / 1000;
qc.push(P("Alma da viga ao cisalhamento na ligação" + (Pb.recorte ? " (seção recortada)" : ""), o + ", 6.5.5 (bruta e líquida)", [O("Resistente", "mín(0,60·fy·h·tw/γa1; 0,60·fu·(h − n·dh)·tw/γa2)", j(Wc, 1) + " kN", "h = " + j(Vc, 0) + " mm")], Wc, Ub));
var Xc = S(Rb, Pb.simples ? "A cantoneira" : "O par de cantoneiras (2·aba + tw da viga)", 2 * cc.a + sc); if (Xc) qc.push(Xc);
var Yc = D(fc, "laminada"), Zc = D(fc, "serra");
var _c = P("Distâncias à borda (furos da cantoneira)", o + ", 6.3.11 e Tabela 14", [O("Ponta serrada (vertical)", "ev ≥ " + j(Zc, 0) + " mm", j(hc, 0) + " mm"), O("Borda da aba (laminada)", "eh ≥ " + j(Yc, 0) + " mm", j(Math.min(mc, oc), 1) + " mm")], Math.min(hc / Zc, Math.min(mc, oc) / Yc), 1, "");
qc.push(_c);
var $c = T(qc);
return {
ok: $c.ok, razao: $c.razao, governante: $c.governante, tipo: Pb.simples ? "cantoneiraSimples" : "cantoneiraDupla",
dimensoes: { cat: cc.cat, n: ec, comprimento: ic, parafuso: dc.id, classe: Rb.classe, passo: gc, borda: hc, gage: lc, solda: Pb.soldadaNaViga ? "filete em C na alma" : null },
desenho: { cat: cc.cat, parafuso: dc.id, linhas: ec, comprimento: ic / 1000, gage: lc / 1000, simples: !!Pb.simples },
resumo: (Pb.simples ? "Cantoneira simples " : "Cantoneiras duplas ") + cc.cat.replace(/X/g, " × ").replace(/^L/, "L ").replace(/(\d)\.(\d)/g, "$1,$2") + " × " + j(ic, 0) + " mm, " + ec + " linha(s) de " + dc.id + " " + Rb.classe + (Pb.soldadaNaViga ? " no apoio; soldadas na alma da viga" : " na alma e no apoio"),
verificacoes: qc, reforcos: [], notas: ["Folga de montagem de " + j(w, 1) + " mm entre a ponta da viga e o apoio; furo-padrão (db + 1,5 mm)."], naoVerificado: rc
};
}
}
function ea(Ob) { return da(Ob, { simples: true }); }
function fa(Ob, Pb) {
var Qb = t();
Pb = Pb || {};
var Rb = U(Ob), Sb = m(), Tb = Rb.viga, Ub = Rb.V, Vb = g(Ob.a, 75), Wb = null, Xb = null, Yb = null;
if (!Pb.axial && Ob && Ob.comAxial && Math.max(Rb.Nt, Rb.Nc) > 0) { var Zb = {}; Object.keys(Pb).forEach(function (jc) { Zb[jc] = Pb[jc]; }); Zb.axial = { Nt: Rb.Nt, Nc: Rb.Nc }; Pb = Zb; }
var _b = Tb.d - (Pb.recorte ? g(Pb.recorte.topo, 0) : g(Tb.tf, 0) + g(Tb.r, 0)) - g(Tb.tf, 0) - g(Tb.r, 0) - 15;
var $b = V(Qb, Rb), ac = W(Rb) ? [W(Rb)] : s.slice(0, 6), bc = Rb.forcar && g(Rb.forcar.linhas, 0) > 0 ? g(Rb.forcar.linhas, 0) : 0;
for (var cc = 0; cc < $b.length && !Wb; cc++) for (var dc = 0; dc < ac.length && !Wb; dc++) for (var ec = 2; ec <= 9 && !Wb; ec++) {
var fc = $b[cc], gc = ac[dc];
if (bc && ec !== bc) continue;
var hc = ic(fc, gc, ec); if (!hc) continue;
if (Pb.extra) Pb.extra(hc);
if (gc > fc.d / 2 + 1.6) { if (hc.ok && !Yb) Yb = hc; continue; }
Xb = hc; if (hc.ok) Wb = hc;
}
if (!Wb && Yb) { Wb = Yb; Wb.bloqueante = ["chapa acima da regra de ductilidade (t > db/2 + 1,6 mm): a rotação da ligação flexível não está garantida"]; Wb.notas.push("A chapa passa da regra de ductilidade (t ≤ db/2 + 1,6 mm): a rotação da ligação pode exigir a viga como rotulada com outra solução — conferir."); Wb.naoVerificado.push("Ductilidade da chapa simples: t > db/2 + 1,6 mm (" + r + ")."); }
if (!Wb) { if (!Xb) return { ok: false, razao: Infinity, governante: "altura da alma", tipo: "chapaSimples", verificacoes: [], naoVerificado: [], notas: [], reforcos: [], resumo: "Alma baixa demais para chapa simples.", sugestao: "Chapa de topo curta ou assento." }; Xb.sugestao = "Cantoneira dupla (dois planos de corte) ou chapa de topo."; return Xb; }
return Wb;
function ic(jc, kc, lc) {
var mc = jc.d, nc = k(x * mc), oc = k(D(mc, Rb.bordaChapa)), pc = (lc - 1) * nc + 2 * oc; if (pc > _b + 1e-6) return null;
var qc = E(mc), rc = qc + 2, sc = Math.max(k(D(mc, Rb.bordaChapa)), 35), tc = Vb + sc, uc = F(mc, Rb.fub), vc = g(Tb.tw, 6), wc = [], xc = Pb.dupla ? 2 : 1;
var yc = _(lc, nc, Ub, Vb);
var zc = Pb.axial ? g(Pb.axial.Nt, 0) : 0, Ac = Pb.axial ? g(Pb.axial.Nc, 0) : 0, Bc = Math.max(zc, Ac);
if (Bc > 0) yc = { F: Math.sqrt(h(yc.Fv) + h(yc.Fh + Bc / lc)), Fv: yc.Fv, Fh: yc.Fh + Bc / lc, Iy: yc.Iy };
wc.push(P("Parafusos ao cisalhamento (" + lc + " × " + jc.id + ", " + (xc === 2 ? "2 planos, " : "") + "com excentricidade" + (Bc > 0 ? " e força axial" : "") + ")", G() + ", 6.3.3.2; método elástico do grupo (" + r + ")",
[O("Excentricidade", "e = distância da solda à linha de parafusos", j(Vb, 0) + " mm")].concat(Bc > 0 ? [O("Força axial da viga", "|N| (a maior entre tração e compressão)", j(Bc, 1) + " kN")] : []).concat([O("Força no parafuso extremo", Bc > 0 ? "√((V/n)² + (V·e·ymáx/Σy² + N/n)²)" : "√((V/n)² + (V·e·ymáx/Σy²)²)", j(yc.F, 1) + " kN", Z(Rb.combV)), O("Fv,Rd" + (xc === 2 ? " × 2 planos" : ""), H() + "·Ab·fub/γa2", j(xc * uc, 1) + " kN")]), xc * uc, yc.F));
var Cc = $(lc, mc, kc, Rb.fu, oc, nc, false), Dc = $(lc, mc, vc, Rb.fuV, Pb.recorte ? g(Pb.recorte.ev, oc) : oc, nc, !Pb.recorte);
var Ec = Math.min(xc * Cc.ponta, xc * Cc.meio, Dc.ponta, Dc.meio);
wc.push(P("Pressão de contato (chapa t = " + j(kc, 1) + " mm e alma tw = " + j(vc, 2) + " mm)", o + ", 6.3.3.3",
[O("Chapa: furo da borda", "1,2·lf·t·fu/γa2, lf = ev − dh/2", j(Cc.ponta, 1) + " kN"), O("Alma da viga", Pb.recorte ? "furo de cima junto ao recorte" : "2,4·db·t·fu/γa2", j(Math.min(Dc.ponta, Dc.meio), 1) + " kN"), O("Força no parafuso extremo", "", j(yc.F, 1) + " kN")], Ec, yc.F));
var Fc = pc * kc, Gc = (pc - lc * rc) * kc, Hc = xc * 0.6 * Rb.fy * Fc / Sb.a1 / 1000, Ic = xc * 0.6 * Rb.fu * Gc / Sb.a2 / 1000;
wc.push(P("Chapa" + (xc === 2 ? "s (2)" : "") + " ao cisalhamento (área bruta e líquida)", o + ", 6.5.5", [O("Escoamento", "0,60·fy·Lp·t/γa1", j(Hc, 1) + " kN"), O("Ruptura", "0,60·fu·(Lp − n·dh)·t/γa2", j(Ic, 1) + " kN")], Math.min(Hc, Ic), Ub));
var Jc = c().rasgamento({ t: kc, fy: Rb.fy, fu: Rb.fu, lv: pc - oc, furosV: lc - 0.5, lt: sc, furosT: 0.5, dh: rc, Cts: 1 });
wc.push(P("Colapso por rasgamento da chapa" + (xc === 2 ? " (× 2 chapas)" : ""), o + ", 6.5.6", [O("Áreas", "Agv = (Lp − ev)·t; Ant = (eh − dh/2)·t", "Agv " + j(Jc.Agv, 0) + "; Anv " + j(Jc.Anv, 0) + "; Ant " + j(Jc.Ant, 0) + " mm²"), O("Fr,Rd", "(0,60·fu·Anv + fu·Ant)/γa2 ≤ (0,60·fy·Agv + fu·Ant)/γa2", j(xc * Jc.Rd, 1) + " kN")], xc * Jc.Rd, Ub));
var Kc = Ub * Vb / 1000, Lc = xc * kc * pc * pc / 4 * Rb.fy / Sb.a1 / 1e6;
wc.push(P("Chapa à flexão na linha de parafusos", "Z·fy/γa1 com Z = t·Lp²/4 (" + r + "; " + o + ", 6.5)", [O("Momento", "V·e", j(Kc, 2) + " kN·m"), O("Resistente", "t·Lp²·fy/(4·γa1)", j(Lc, 2) + " kN·m")], Lc, Kc, "kN·m"));
if (Bc > 0) {
var Mc = Math.max(Vb - w, 1), Nc = xc * Math.min(Rb.fy * Fc / Sb.a1, Rb.fu * Gc / Sb.a2) / 1000;
var Oc = 2.0 * Vb / (kc / Math.sqrt(12)) / Math.PI * Math.sqrt(Rb.fy / n), Pc = xc * N(Oc) * Fc * Rb.fy / Sb.a1 / 1000, Qc = Math.max(zc / Nc, Ac / Pc) + Kc / Lc;
wc.push(P("Chapa" + (xc === 2 ? "s (2)" : "") + " à força axial + flexão na linha de parafusos", o + ", 5.2 (tração: Ag·fy/γa1 e An·fu/γa2), 5.3 (compressão: χ·Ag·fy/γa1 com a chapa engastada e livre de comprimento e — K = 2,0, a favor) e 5.5.1.2 (interação; a forma linear N/NRd + M/MRd ≤ 1 fica a favor)",
[O("Tração", "Nt / mín(Ag·fy/γa1; An·fu/γa2)", j(zc, 1) + " / " + j(Nc, 1) + " kN"), O("Compressão", "Nc / (χ·Ag·fy/γa1), λ0 = " + j(Oc, 3), j(Ac, 1) + " / " + j(Pc, 1) + " kN"), O("Flexão", "M/MRd", j(Kc, 2) + " / " + j(Lc, 2) + " kN·m"), O("Interação", "N/NRd + M/MRd", j(Qc, 3))], 1, Qc, ""));
var Rc = Math.min(xc * K(mc, kc, Rb.fu, Math.min(oc, sc) - qc / 2), xc * K(mc, kc, Rb.fu, nc - qc), K(mc, vc, Rb.fuV, Mc - qc / 2), K(mc, vc, Rb.fuV, nc - qc));
wc.push(P("Pressão de contato com a força axial (cada parafuso, a borda mais próxima em qualquer direção — a favor)", o + ", 6.3.3.3", [O("Borda da chapa", "mín(ev; eh) − dh/2", j(Math.min(oc, sc) - qc / 2, 1) + " mm"), O("Borda da alma da viga (até a ponta da viga)", "e − folga − dh/2", j(Mc - qc / 2, 1) + " mm"), O("Resistente por parafuso", "mín(1,2·lf·t·fu; 2,4·db·t·fu)/γa2", j(Rc, 1) + " kN"), O("Força no parafuso extremo", "", j(yc.F, 1) + " kN")], Rc, yc.F));
if (zc > 0) {
var Sc = c().rasgamento({ t: kc, fy: Rb.fy, fu: Rb.fu, lv: 2 * sc, furosV: 1, lt: (lc - 1) * nc, furosT: lc - 1, dh: rc, Cts: 1 }), Tc = c().rasgamento({ t: vc, fy: Rb.fyV, fu: Rb.fuV, lv: 2 * Mc, furosV: 1, lt: (lc - 1) * nc, furosT: lc - 1, dh: rc, Cts: 1 });
wc.push(P("Colapso por rasgamento na direção da tração da viga (chapa e alma)", o + ", 6.5.6 (2 planos de cisalhamento até a borda, plano tracionado entre os furos extremos)", [O("Chapa", "lv = 2·eh; lt = (n − 1)·s", j(xc * Sc.Rd, 1) + " kN"), O("Alma da viga", "lv = 2·(e − folga); lt = (n − 1)·s", j(Tc.Rd, 1) + " kN")], Math.min(xc * Sc.Rd, Tc.Rd), zc));
var Uc = Math.min(Rb.fyV * pc * vc / Sb.a1, Rb.fuV * (pc - lc * rc) * vc / Sb.a2) / 1000;
wc.push(P("Alma da viga à tração na ligação (só a faixa da altura da chapa — a favor)", o + ", 5.2 (Ag·fy/γa1 e An·fu/γa2 da faixa ligada)", [O("Resistente", "mín(Lp·tw·fy/γa1; (Lp − n·dh)·tw·fu/γa2)", j(Uc, 1) + " kN")], Uc, zc));
}
}
var Vc = Pb.apoioT != null ? Pb.apoioT : Rb.tApoio, Wc = Math.max(M(Math.max(kc, Vc)), 5), Xc = Math.max(Wc, Math.floor(kc > 6.35 ? kc - 1.5 : kc));
if (Pb.passante) {
var Yc = Pb.passante.Dw, Zc = Ub * (Vb + Yc) / Yc, _c = Ub * Vb / Yc, $c = Zc * 1000 / (2 * pc), ad = _c * 1000 / (2 * pc);
if (Rb.forcar.a > 0) Wc = g(Rb.forcar.a, Wc);
var bd = L(Wc, Rb.fw, Math.min(Rb.fy, Rb.fyA)) * 1000;
while (!(Rb.forcar.a > 0) && bd < $c && Wc < Xc) { Wc++; bd = L(Wc, Rb.fw, Math.min(Rb.fy, Rb.fyA)) * 1000; }
wc.push(P("Solda da chapa na parede da frente do tubo (filete " + Wc + " mm dos dois lados, " + j(pc, 0) + " mm)", o + ", 6.2.5 e Tabela 10; R = V·(a + Dw)/Dw ao longo da solda (chapa apoiada nas duas paredes — equilíbrio)",
[O("Distância entre as paredes", "Dw (eixo a eixo das paredes)", j(Yc, 0) + " mm"), O("Reação na parede da frente", "V·(a + Dw)/Dw", j(Zc, 1) + " kN", Z(Rb.combV)), O("Força por mm", "R/(2·L)", j($c, 0) + " N/mm"), O("Resistência por mm", "mín(0,60·0,707·a·fw/γw2; 0,60·a·fy/γa1)", j(bd, 0) + " N/mm")], bd, $c, "N/mm"));
wc.push(P("Solda da chapa na parede do fundo do tubo (filete " + Wc + " mm dos dois lados)", o + ", 6.2.5; R = V·a/Dw", [O("Reação na parede do fundo", "V·a/Dw", j(_c, 1) + " kN"), O("Força por mm", "R/(2·L)", j(ad, 0) + " N/mm")], bd, ad, "N/mm"));
var cd = 0.6 * Rb.fy * pc * kc / Sb.a1 / 1000;
wc.push(P("Chapa ao cisalhamento dentro do tubo (entre as paredes)", o + ", 6.5.5 (0,60·fy·Lp·t/γa1)", [O("Cortante entre as paredes", "V·a/Dw", j(_c, 1) + " kN"), O("Resistente", "0,60·fy·Lp·t/γa1", j(cd, 1) + " kN")], cd, _c));
} else {
if (Rb.forcar.a > 0) Wc = g(Rb.forcar.a, Wc);
var dd = Ub / xc / (2 * pc), ed = 6 * Ub / xc * Vb / (2 * pc * pc) + Bc / xc / (2 * pc), fd = Math.sqrt(dd * dd + ed * ed) * 1000, gd = L(Wc, Rb.fw, Math.min(Rb.fy, Rb.fyA)) * 1000;
while (!(Rb.forcar.a > 0) && gd < fd && Wc < Xc) { Wc++; gd = L(Wc, Rb.fw, Math.min(Rb.fy, Rb.fyA)) * 1000; }
wc.push(P("Solda da chapa no apoio (filete " + Wc + " mm dos dois lados, " + j(pc, 0) + " mm)", o + ", 6.2.5 e Tabela 10; cordão com V e M = V·e (método elástico)",
[O("Força por mm", Bc > 0 ? "√[(V/2L)² + (6·V·e/(2L²) + N/(2L))²], N = " + j(Bc, 1) + " kN" : "√[(V/2L)² + (6·V·e/(2L²))²]", j(fd, 0) + " N/mm"), O("Resistência por mm", "mín(0,60·0,707·a·fw/γw2; 0,60·a·fy/γa1)", j(gd, 0) + " N/mm")], gd, fd, "N/mm"));
}
if (Rb.face === "alma" && !Pb.semEncaixe && g(Rb.apoio.tf, 0) > 0 && g(Rb.apoio.d, 0) > 0) {
var hd = Rb.apoio.d - 2 * Rb.apoio.tf - 10, id = P("A viga cabe entre as mesas do pilar (bf ≤ d − 2·tf − 10 mm)", "geometria (viga na alma do pilar)", [O("Mesa da viga", "bf", j(Tb.bf, 0) + " mm"), O("Livre entre as mesas − 10 mm", "d − 2·tf − 10", j(hd, 0) + " mm")], hd, g(Tb.bf, 0), "mm");
id.razao = hd > 0 ? g(Tb.bf, 0) / hd : Infinity; wc.push(id);
}
var jd = Tb.d - (Pb.recorte ? g(Pb.recorte.topo, 0) : 0), kd = Math.min(0.60 * Rb.fyV * jd * vc / Sb.a1, 0.60 * Rb.fuV * (jd - lc * rc) * vc / Sb.a2) / 1000;
wc.push(P("Alma da viga ao cisalhamento na ligação", o + ", 6.5.5", [O("Resistente", "mín(bruta; líquida)", j(kd, 1) + " kN")], kd, Ub));
var ld = T(wc);
return { ok: ld.ok, razao: ld.razao, governante: ld.governante, tipo: xc === 2 ? "chapaDupla" : "chapaSimples",
dimensoes: { chapas: xc, t: kc, largura: tc, altura: pc, n: lc, parafuso: jc.id, classe: Rb.classe, a: Vb, borda: oc, solda: Wc },
desenho: { t: kc / 1000, parafuso: jc.id, linhas: lc, a: Vb / 1000, altura: pc / 1000, largura: tc / 1000, passo: nc / 1000, dupla: xc === 2 },
resumo: (xc === 2 ? "Tala dupla: 2 chapas " : "Chapa simples ") + j(tc, 0) + " × " + j(pc, 0) + " × " + j(kc, 1) + " mm soldada no apoio (filete " + Wc + " mm), " + lc + " parafusos " + jc.id + " " + Rb.classe + " na alma da viga",
verificacoes: wc, reforcos: [], notas: ["Furo-padrão na chapa e na alma; folga de " + j(w, 1) + " mm até o apoio."], naoVerificado: [] };
}
}
function ga(Ob) {
var Pb = t();
var Qb = U(Ob), Rb = m(), Sb = Qb.viga, Tb = Qb.V, Ub = null, Vb = null;
var Wb = Sb.d - 2 * (g(Sb.tf, 0) + g(Sb.r, 0)) - 10;
for (var Xb = 0; Xb < Pb.length && !Ub; Xb++) for (var Yb = 0; Yb < 4 && !Ub; Yb++) for (var Zb = 2; Zb <= 8 && !Ub; Zb++) {
var _b = $b(Pb[Xb], s[Yb], Zb); if (!_b) continue; Vb = _b; if (_b.ok) Ub = _b;
}
if (!Ub) { if (!Vb) return { ok: false, razao: Infinity, governante: "altura da alma", tipo: "chapaTopoCurta", verificacoes: [], naoVerificado: [], notas: [], reforcos: [], resumo: "Alma baixa demais para chapa de topo curta." }; Vb.sugestao = "Cantoneira dupla ou chapa de topo de altura total."; return Vb; }
return Ub;
function $b(ac, bc, cc) {
var dc = ac.d, ec = k(x * dc), fc = k(D(dc, Qb.bordaChapa)), gc = (cc - 1) * ec + 2 * fc; if (gc > Wb + 1e-6) return null;
var hc = E(dc), ic = hc + 2, jc = g(Sb.tw, 6), kc = k(D(dc, Qb.bordaChapa)), lc = k(Math.max(90, 3 * dc, jc + 2 * 8 + 2 * hc)), mc = lc + 2 * kc, nc = [], oc = F(dc, Qb.fub), pc = 2 * cc;
nc.push(P("Parafusos ao cisalhamento (" + pc + " × " + ac.id + ")", G() + ", 6.3.3.2", [O("Fv,Rd", H() + "·Ab·fub/γa2", j(oc, 1) + " kN"), O("Por parafuso", "V/" + pc, j(Tb / pc, 1) + " kN", Z(Qb.combV))], oc, Tb / pc));
var qc = $(cc, dc, bc, Qb.fu, fc, ec, false), rc = $(cc, dc, Qb.tApoio, Qb.fuA, fc, ec, true);
if (R(Qb)) nc.push(Q("furos na mesa do apoio", (Qb.apoio.bf - lc) / 2, dc, "laminada"));
nc.push(P("Pressão de contato (chapa t = " + j(bc, 1) + " mm; apoio t = " + j(Qb.tApoio, 1) + " mm)", o + ", 6.3.3.3", [O("Chapa: soma das 2 colunas", "Σ 1,2·lf·t·fu/γa2 ≤ 2,4·db·t·fu/γa2", j(2 * qc.total, 1) + " kN"), O("Apoio por parafuso", "2,4·db·t·fu/γa2", j(rc.ponta, 1) + " kN")], Math.min(2 * qc.total, pc * rc.ponta), Tb));
var sc = 2 * gc * bc, tc = 2 * (gc - cc * ic) * bc, uc = 0.6 * Qb.fy * sc / Rb.a1 / 1000, vc = 0.6 * Qb.fu * tc / Rb.a2 / 1000;
nc.push(P("Chapa ao cisalhamento (2 planos junto à alma)", o + ", 6.5.5", [O("Escoamento", "0,60·fy·2·Lp·t/γa1", j(uc, 1) + " kN"), O("Ruptura", "0,60·fu·2·(Lp − n·dh)·t/γa2", j(vc, 1) + " kN")], Math.min(uc, vc), Tb));
var wc = c().rasgamento({ t: bc, fy: Qb.fy, fu: Qb.fu, lv: gc - fc, furosV: cc - 0.5, lt: kc, furosT: 0.5, dh: ic, Cts: 1 });
nc.push(P("Colapso por rasgamento da chapa (2 blocos)", o + ", 6.5.6", [O("Fr,Rd de um bloco", "(0,60·fu·Anv + fu·Ant)/γa2 ≤ (0,60·fy·Agv + fu·Ant)/γa2", j(wc.Rd, 1) + " kN"), O("Dois blocos", "", j(2 * wc.Rd, 1) + " kN")], 2 * wc.Rd, Tb));
var xc = Math.max(M(Math.max(bc, jc)), 5), yc = gc - 2 * xc, zc = 2 * c().soldaFilete(xc, yc, Qb.fw, Math.min(Qb.fy, Qb.fyV));
nc.push(P("Solda da alma da viga na chapa (filete " + xc + " mm dos dois lados, " + j(yc, 0) + " mm)", o + ", 6.2.5", [O("Resistente", "2·mín(0,60·0,707·a·L·fw/γw2; 0,60·a·L·fy/γa1)", j(zc, 1) + " kN")], zc, Tb));
var Ac = S(Qb, "A chapa de topo curta (largura)", mc); if (Ac) nc.push(Ac);
var Bc = 0.6 * Qb.fyV * jc * gc / Rb.a1 / 1000;
nc.push(P("Alma da viga ao cisalhamento na altura da chapa", o + ", 6.5.5", [O("Resistente", "0,60·fy·tw·Lp/γa1", j(Bc, 1) + " kN")], Bc, Tb));
var Cc = T(nc);
return { ok: Cc.ok, razao: Cc.razao, governante: Cc.governante, tipo: "chapaTopoCurta",
dimensoes: { t: bc, largura: mc, altura: gc, n: pc, linhas: cc, gage: lc, parafuso: ac.id, classe: Qb.classe, solda: xc },
desenho: { t: bc / 1000, parafuso: ac.id, linhas: cc, gage: lc / 1000, largura: mc / 1000, altura: gc / 1000, ext: 0, papel: "Chapa de topo curta" },
resumo: "Chapa de topo curta " + j(mc, 0) + " × " + j(gc, 0) + " × " + j(bc, 1) + " mm soldada na alma (filete " + xc + " mm), " + pc + " parafusos " + ac.id + " " + Qb.classe + " (gabarito " + lc + " mm)",
verificacoes: nc, reforcos: [], notas: ["Flexível: chapa fina (t ≤ 10 mm) e gabarito largo (≥ 90 mm) — " + r + "."], naoVerificado: bc > 10 ? ["Rotação: chapa com t > 10 mm pode não se comportar como rótula (" + r + ")."] : [] };
}
}
function ha(Ob, Pb) {
var Qb = t();
Pb = Pb || {}; var Rb = [];
var Sb = U(Ob), Tb = m(), Ub = Sb.viga, Vb = Sb.V, Wb = g(Ub.tw, 6), Xb = g(Ub.tf, 10), Yb = Xb + g(Ub.r, 0), Zb = [], _b = [];
var $b = Vb * 1000 * Tb.a1 / (1.10 * Sb.fyV * Wb) - 2.5 * Yb;
var ac = 0.33 * Wb * Wb * Math.sqrt(n * Sb.fyV * Xb / Wb) / Tb.a1 / 1000, bc = Vb > ac ? (Vb / ac - 1) * Ub.d / 3 * Math.pow(Xb / Wb, 1.5) : 0;
var cc = Math.max($b, bc, Yb, 25), dc = 1.10 * (2.5 * Yb + cc) * Sb.fyV * Wb / Tb.a1 / 1000, ec = ac * (1 + 3 * (cc / Ub.d) * Math.pow(Wb / Xb, 1.5));
Zb.push(P("Alma da viga: escoamento local na ponta (ln = " + j(cc, 0) + " mm)", o + ", 5.7.3 (força a menos de d da ponta)", [O("Comprimento de apoio necessário", "ln = R·γa1/(1,10·fy·tw) − 2,5k", j(Math.max($b, 0), 0) + " mm", "k = " + j(Yb, 1) + " mm"), O("Resistente", "1,10·(2,5k + ln)·fy·tw/γa1", j(dc, 1) + " kN")], dc, Vb));
Zb.push(P("Alma da viga: enrugamento na ponta", o + ", 5.7.4 (ln/d ≤ 0,2: " + j(cc / Ub.d, 2) + ")", [O("Resistente", "0,33·tw²·[1 + 3(ln/d)(tw/tf)^1,5]·√(E·fy·tf/tw)/γa1", j(ec, 1) + " kN")], ec, Vb));
var fc = 0.60 * Sb.fyV * Ub.d * Wb / Tb.a1 / 1000;
Zb.push(P("Alma da viga ao cisalhamento no apoio", o + ", 5.4.3 (0,60·fy·d·tw/γa1, alma compacta)", [O("Resistente", "0,60·fy·d·tw/γa1", j(fc, 1) + " kN")], fc, Vb));
if (cc / Ub.d > 0.2) _b.push("Enrugamento com ln/d > 0,2: a NBR 8800 (5.7.4) usa outra expressão — conferir.");
var gc = Pb.La || l(Math.max(g(Ub.bf, 100) + 20, 150)), hc = null, ic = null, jc = null, kc = Pb.catFixo ? [Pb.catFixo] : v;
if (!Pb.enrijecido) {
for (var lc = 0; lc < kc.length && !hc; lc++) {
var mc = kc[lc], nc = Math.max(0, w + cc / 2 - (mc.t + 10)), oc = Vb * nc / 1000, pc = gc * mc.t * mc.t / 4 * Sb.fy / Tb.a1 / 1e6;
if (mc.a < cc + w && lc < kc.length - 1) continue;
var qc = P("Aba de assento à flexão (" + mc.cat + " × " + gc + " mm)", "seção crítica a t + 10 mm do canto; La·t²·fy/4/γa1 (" + r + ")", [O("Braço", "e = folga + ln/2 − (t + 10)", j(nc, 1) + " mm"), O("Momento", "R·e", j(oc, 2) + " kN·m"), O("Resistente", "La·t²·fy/(4·γa1)", j(pc, 2) + " kN·m")], pc, oc, "kN·m");
if (qc.razao <= 1 || lc === kc.length - 1) { hc = mc; Zb.push(qc);
var rc = P("Comprimento de apoio na aba de assento (folga + ln ≤ aba)", o + ", 5.7.3 e 5.7.4 — o ln usado nas verificações da alma tem de caber na aba", [O("Necessário", "folga + ln", j(cc + w, 0) + " mm"), O("Aba horizontal", mc.cat, j(mc.a, 0) + " mm")], mc.a, cc + w, "mm"); Zb.push(rc); }
}
var sc = Qb[1], tc = 2, uc = Pb.pf ? [Pb.pf] : Qb;
for (var vc = 0; vc < uc.length; vc++) { sc = uc[vc]; tc = Vb / F(sc.d, Sb.fub) <= 2 ? 2 : 4; if (Vb / tc <= F(sc.d, Sb.fub)) break; }
var wc = F(sc.d, Sb.fub), xc = Math.min(K(sc.d, hc.t, Sb.fu, Infinity), K(sc.d, Sb.tApoio, Sb.fuA, Infinity));
var yc = Pb.gx || k(Math.max(3 * sc.d, 0.55 * g(Ub.bf, 100)));
var zc = S(Sb, "A cantoneira de assento (comprimento)", gc); if (zc) Zb.push(zc);
if (R(Sb)) Zb.push(Q("furos do assento na mesa do apoio", (Sb.apoio.bf - yc) / 2, sc.d, "laminada"));
Zb.push(Q("furos na ponta da cantoneira de assento", (gc - yc) / 2, sc.d, "serra"));
Zb.push(P("Parafusos do assento no apoio (" + tc + " × " + sc.id + ")", G() + ", 6.3.3.2", [O("Fv,Rd", H() + "·Ab·fub/γa2", j(wc, 1) + " kN"), O("Por parafuso", "R/" + tc, j(Vb / tc, 1) + " kN", Z(Sb.combV))], wc, Vb / tc));
Zb.push(P("Pressão de contato (assento e apoio)", o + ", 6.3.3.3", [O("Por parafuso", "2,4·db·t·fu/γa2 (furo longe da borda na direção da força)", j(xc, 1) + " kN")], xc, Vb / tc));
ic = { cat: hc.cat, comprimento: gc, parafuso: sc.id, n: tc, ln: Math.round(cc), topo: "L89X89X6.4 (estabilidade)" };
jc = { cat: hc.cat, comprimento: gc / 1000, parafuso: sc.id, parafusos: tc };
} else {
var Ac = l(cc + w + 10), Bc = 0.56 * Math.sqrt(n / Sb.fy), Cc = null, Dc = S(Sb, "A chapa de assento (comprimento)", gc); if (Dc) Zb.push(Dc);
for (var Ec = 0; Ec < s.length; Ec++) { if (Ac / s[Ec] <= Bc && s[Ec] >= Wb) { var Fc = Sb.fy * (Ac - 15) * s[Ec] / Tb.a1 / 1000; if (Fc >= Vb) { Cc = s[Ec]; break; } } }
if (Cc == null) Cc = s[s.length - 1];
var Gc = Sb.fy * (Ac - 15) * Cc / Tb.a1 / 1000;
Zb.push(P("Enrijecedor do assento à compressão (" + Ac + " × " + j(Cc, 1) + " mm)", o + ", 5.7.9 (b/t ≤ 0,56·√(E/fy)) e escoamento no contato", [O("b/t", "≤ " + j(Bc, 1), j(Ac / Cc, 1)), O("Resistente", "fy·(W − 15)·t/γa1", j(Gc, 1) + " kN")], Gc, Vb));
var Hc = l(Math.max(2 * Ac, 150)), Ic = w + Ac - cc / 2, Jc = Math.max(M(Math.max(Cc, Sb.tApoio)), 5), Kc = Math.max(Jc, Math.floor(Cc - 1.5));
var Lc = Vb / (2 * Hc), Mc = 6 * Vb * Ic / (2 * Hc * Hc), Nc = Math.sqrt(Lc * Lc + Mc * Mc) * 1000, Oc = L(Jc, Sb.fw, Math.min(Sb.fy, Sb.fyA)) * 1000;
while (Oc < Nc && Jc < Kc) { Jc++; Oc = L(Jc, Sb.fw, Math.min(Sb.fy, Sb.fyA)) * 1000; }
Zb.push(P("Solda do enrijecedor no apoio (filete " + Jc + " mm, 2 × " + Hc + " mm)", o + ", 6.2.5; cordão com R e M = R·e (método elástico)", [O("Excentricidade", "e = folga + W − ln/2", j(Ic, 0) + " mm"), O("Força por mm", "√[(R/2L)² + (6·R·e/(2L²))²]", j(Nc, 0) + " N/mm"), O("Resistência por mm", "", j(Oc, 0) + " N/mm")], Oc, Nc, "N/mm"));
if (Sb.face === "alma") { _b.push("Assento enrijecido na ALMA do pilar: flexão local da alma do pilar (fora do plano) não verificada."); Rb.push("assento enrijecido na alma do pilar: flexão da alma fora do plano não verificada"); }
ic = { enrijecedor: { b: Ac, t: Cc, h: Hc }, chapaAssento: { b: Ac, L: gc }, solda: Jc, ln: Math.round(cc) };
jc = { enrijecido: true, largura: Ac / 1000, comprimento: gc / 1000, t: Math.max(Cc, 12.5) / 1000, ts: Cc / 1000, hs: Hc / 1000 };
}
var Pc = T(Zb);
return { bloqueante: Rb, ok: Pc.ok, razao: Pc.razao, governante: Pc.governante, tipo: Pb.enrijecido ? "assentoEnrijecido" : "cantoneiraAssento", dimensoes: ic, desenho: jc,
resumo: Pb.enrijecido ? "Assento enrijecido: chapa " + ic.chapaAssento.b + " × " + ic.chapaAssento.L + " mm e enrijecedor " + ic.enrijecedor.b + " × " + j(ic.enrijecedor.t, 1) + " × " + ic.enrijecedor.h + " mm soldado no apoio (filete " + ic.solda + " mm); cantoneira de topo L 89 de estabilidade" : "Cantoneira de assento " + ic.cat + " × " + ic.comprimento + " mm, " + ic.n + " parafusos " + ic.parafuso + " no apoio; cantoneira de topo L 89 de estabilidade",
verificacoes: Zb, reforcos: [], notas: ["A cantoneira de topo só dá estabilidade lateral (não leva carga) — construtiva."], naoVerificado: _b };
}
function ia(Ob) {
var Pb = U(Ob);
return { tipo: "joelho", viga: Pb.viga, pilar: Pb.apoio, aco: { id: Pb.acoId, fy: Pb.fy, fu: Pb.fu }, acoViga: { fy: Pb.fyV }, acoPilar: { fy: Pb.fyA, fu: Pb.fuA },
parafuso: { id: Pb.classe, fub: Pb.fub }, eletrodo: { fw: Pb.fw }, esforcos: Pb.esf.map(function (Qb) { return { comb: Qb.comb, M: g(Qb.M, 0), V: g(Qb.V, 0), N: g(Qb.N, 0) }; }) };
}
function ja(Ob) {
if (Ob.face === "nenhuma") return null;
var Pb = Ob.apoio || {};
if ($a(Pb)) return "ligação de momento em pilar TUBULAR (" + (Pb.nome || "tubo") + "): a parede do tubo sob as forças das mesas da viga não está verificada — use o anel (colar) dimensionado à parte ou um pilar de perfil I";
if (!(g(Pb.bf, 0) > 0 && g(Pb.tf, 0) > 0 && g(Pb.d, 0) > 0 && g(Pb.tw, 0) > 0)) return "o apoio não tem perfil I informado (bf, tf, d, tw): a mesa e a alma do pilar sob as forças das mesas da viga não estão verificadas";
return null;
}
function ka(Ob, Pb) {
Ob.reforcos = Ob.reforcos || []; Ob.notas = Ob.notas || []; Ob.naoVerificado = Ob.naoVerificado || [];
Ob.bloqueante = Ob.bloqueante || [];
var Qb = ja(Pb); if (Qb && Ob.bloqueante.indexOf(Qb) < 0) Ob.bloqueante.push(Qb);
if (Pb.face === "alma") Ob.bloqueante.push("ligação de momento na alma do pilar (flexão da alma fora do plano) não verificada");
if (Pb.face === "alma") Ob.naoVerificado.push("Ligação de momento na ALMA do pilar: a alma flete fora do plano e as verificações da mesa (5.7) não se aplicam — não verificado; prefira ligar na mesa (girar o pilar) ou use chapa de topo com enrijecedores entre as mesas do pilar.");
return Ob;
}
function la(Ob, Pb) {
Pb = Pb || {};
var Qb = U(Ob), Rb = c().chapaExtremidade(ia(Ob)); Rb = ka(Rb, Qb);
Rb.tipo = "chapaExtendida";
var Sb = Rb.dimensoes || {};
if (Sb.enrijecedores) Rb.reforcos.push("Enrijecedores de continuidade: " + Sb.enrijecedores.texto);
if (Sb.diagonal) Rb.reforcos.push("Painel: " + Sb.diagonal.texto + " (ou chapa de reforço da alma)");
if (Pb.comEnrijecedor && !Sb.enrijecedores) {
var Tb = ba(Qb.apoio, Qb.M * 1000 / (Qb.viga.d - Qb.viga.tf), X(Qb, Qb.viga, { perto: true, forcarEnrij: true }));
Sb.enrijecedores = Tb.enrij; Rb.reforcos.push("Enrijecedores de continuidade (pedidos): " + Tb.enrij.texto);
}
Rb.desenho = Rb.desenho || {}; Rb.desenho.enrijecedores = Sb.enrijecedores ? { t: Sb.enrijecedores.t / 1000 } : null;
var Ub = Ua(Rb), Vb = Qb.apoio;
if (Ub && Vb && Vb.d && Vb.bf && Qb.face === "mesa" && Sb.gage) {
var Wb = Math.max(35, g(Sb.d, 20) + 8), Xb = g(Sb.ext, 0) - g(Sb.borda, 0), Yb = Qb.viga;
Rb.verificacoes = Rb.verificacoes.concat(Ta(Vb, [Yb.d / 2 - Yb.tf - Wb, Yb.d / 2 + Xb], Sb.gage, Ub.ftr, Ub.Ft, Qb.fyA, !!Ob.topoPilar, g(Sb.borda, 26), "2 linhas junto da mesa tracionada", { d: g(Sb.d, 20), tChapa: g(Sb.t, 16), eChapa: (g(Sb.largura, 0) - g(Sb.gage, 0)) / 2, cortes: Sb.enrijecedores ? [Yb.d / 2 - Yb.tf / 2] : [] }));
var Zb = T(Rb.verificacoes); Rb.ok = Zb.ok; Rb.razao = Zb.razao; Rb.governante = Zb.governante;
}
return Rb;
}
function ma(Ob) {
var Pb = ia(Ob); Pb.tipo = "cumeeira"; delete Pb.pilar;
var Qb = c().chapaExtremidade(Pb); Qb.tipo = "chapaCumeeira"; Qb.reforcos = []; Qb.notas = Qb.notas || []; Qb.naoVerificado = [];
return Qb;
}
function na(Ob) {
var Pb = U(Ob), Qb = ia(Ob); Qb.tipo = "cumeeira"; Qb.viga = Pb.apoio && Pb.apoio.d ? Pb.apoio : Pb.viga; delete Qb.pilar;
var Rb = c().chapaExtremidade(Qb); Rb.tipo = "emendaPilarChapa"; Rb.reforcos = []; Rb.notas = ["As faces das chapas em contato pleno levam a compressão; os parafusos levam a tração do momento."]; Rb.naoVerificado = [];
Rb.resumo = String(Rb.resumo || "").replace(/^Cumeeira/, "Emenda de pilar");
return Rb;
}
function oa(Ob, Pb) {
var Qb = t();
Pb = Pb || {};
var Rb = U(Ob), Sb = m(), Tb = Rb.viga, Ub = null, Vb = null;
for (var Wb = 0; Wb < Qb.length && !Ub; Wb++) for (var Xb = 2; Xb < s.length && !Ub; Xb++) { var Yb = Zb(Qb[Wb], s[Xb]); Vb = Yb; if (Yb.ok) Ub = Yb; }
if (!Ub) { Vb.sugestao = "Chapa de extremidade ESTENDIDA (braço maior) ou mísula."; return ka(Vb, Rb); }
return ka(Ub, Rb);
function Zb(_b, $b) {
var ac = _b.d, bc = Math.max(35, ac + 8), cc = k(x * ac), dc = Tb.d - 1.5 * Tb.tf - bc, ec = dc - cc, fc = 4, gc = 8, hc = [];
var ic = Rb.M * 1000 / (2 * (dc + ec)) + Rb.Nt / fc, jc = Rb.V / gc, kc = J(ac, Rb.fub), lc = F(ac, Rb.fub), mc = h(ic / kc) + h(jc / lc);
var nc = k(Math.max(3 * ac, Tb.tw + 20 + 2 * ac)), oc = Math.max(Tb.bf, nc + 2 * k(D(ac, "laminada")));
hc.push(P("Parafusos à tração (2 linhas de 2 junto à mesa tracionada, " + _b.id + " " + Rb.classe + ")", o + ", 6.3.3.1; distribuição plástica M = 2·Ft·(h1 + h2)",
[O("Braços", "h1 = d − 1,5·tf − pfi; h2 = h1 − s", j(dc, 0) + " e " + j(ec, 0) + " mm"), O("Ft,Sd por parafuso", "M/(2·(h1 + h2)) + N/4", j(ic, 1) + " kN", Z(Rb.combM)), O("Ft,Rd", "0,75·Ab·fub/γa2", j(kc, 1) + " kN")], kc, ic));
hc.push(P("Parafusos ao cisalhamento (" + gc + ")", G() + ", 6.3.3.2", [O("Fv,Sd", "V/" + gc, j(jc, 1) + " kN")], lc, jc));
hc.push(P("Tração + cisalhamento", o + ", 6.3.3.4", [O("(Ft/FtRd)² + (Fv/FvRd)²", "", j(mc, 3))], 1, mc, ""));
var pc = bc - ac / 2, qc = ic * 1000 * pc / (oc / 2), rc = $b * $b * Rb.fy / 4 / Sb.a1;
if (R(Rb)) hc.push(Q("furos na mesa do pilar", (Rb.apoio.bf - nc) / 2, ac, "laminada"));
hc.push(Q("furos da chapa", (oc - nc) / 2, ac, Rb.bordaChapa));
hc.push(P("Chapa à flexão (t = " + j($b, 1) + " mm)", "T-stub sem efeito alavanca (a favor do parafuso); a " + p + " mudou o método (conferir)", [O("Braço", "b' = pfi − db/2", j(pc, 0) + " mm"), O("Momento por mm", "Ft·b'/(bp/2)", j(qc / 1000, 2) + " kN·m/m"), O("Resistente", "t²·fy/(4·γa1)", j(rc / 1000, 2) + " kN·m/m")], rc / 1000, qc / 1000, "kN·m/m"));
var sc = Rb.M * 1000 / (Tb.d - Tb.tf) + Rb.Nt / 2, tc = Tb.bf * Tb.tf * Math.min(Rb.fy, Rb.fyV) / Sb.a1 / 1000;
hc.push(P("Solda da mesa tracionada (penetração total)", o + ", 6.2.5 e Tabela 8", [O("Força", "M/(d − tf) + N/2", j(sc, 1) + " kN"), O("Resistente", "bf·tf·fy/γa1", j(tc, 1) + " kN")], tc, sc));
var uc = { reforcos: [] };
if (Rb.apoio && Rb.apoio.d && Rb.face === "mesa") {
var vc = ba(Rb.apoio, sc, X(Rb, Tb, { perto: !!Ob.topoPilar, ln: Tb.tf + 2 * 8 + 2 * $b, forcarEnrij: !!Pb.comEnrijecedor }));
hc = hc.concat(vc.vs); if (vc.enrij) uc.reforcos.push("Enrijecedores de continuidade: " + vc.enrij.texto); uc.enrij = vc.enrij;
var wc = ca(Rb.apoio, Rb.M * 1000 / (Tb.d - Tb.tf), Rb.fyA, Y(Rb)); hc = hc.concat(wc.vs); uc.nv = wc.nv; if (wc.reforco) uc.reforcos.push(wc.reforco.texto); uc.painel = wc.reforco;
hc = hc.concat(Ta(Rb.apoio, [Tb.d / 2 - Tb.tf - bc - cc, Tb.d / 2 - Tb.tf - bc], nc, kc, ic, Rb.fyA, !!Ob.topoPilar, 26, "2 linhas junto da mesa tracionada", { d: ac, tChapa: $b, eChapa: (oc - nc) / 2 }));
}
var xc = T(hc);
return { ok: xc.ok, razao: xc.razao, governante: xc.governante, tipo: "chapaAjustada",
dimensoes: { t: $b, largura: oc, altura: Tb.d, parafuso: _b.id, d: ac, n: gc, gage: nc, enrijecedores: uc.enrij || null, reforcoAlma: uc.painel || null },
desenho: { t: $b / 1000, parafuso: _b.id, ext: 0, gage: nc / 1000, largura: oc / 1000, linhas: 4, enrijecedores: uc.enrij ? { t: uc.enrij.t / 1000 } : null },
resumo: "Chapa ajustada " + j(oc, 0) + " × " + j(Tb.d, 0) + " × " + j($b, 1) + " mm, " + gc + " parafusos " + _b.id + " " + Rb.classe + "; mesas em penetração total" + (uc.reforcos.length ? "; " + uc.reforcos.join("; ") : ""),
verificacoes: hc, reforcos: uc.reforcos, notas: ["Semirrígida: a rigidez da ligação ajustada deve ser avaliada no modelo (NBR 8800, 6.1 — classificação das ligações)."], naoVerificado: ["Rigidez rotacional da ligação ajustada (classificação rígida/semirrígida): não calculada."].concat(uc.nv || []) };
}
}
function pa(Ob, Pb) {
var Qb = t();
Pb = Pb || {};
var Rb = U(Ob), Sb = m(), Tb = Rb.viga, Ub = Pb.meio === "soldada", Vb = null, Wb = null;
for (var Xb = 0; Xb < s.length && !Vb; Xb++) {
if (s[Xb] < Tb.tf - 1e-9) continue;
for (var Yb = 0; Yb < Qb.length && !Vb; Yb++) { var Zb = _b(s[Xb], Qb[Yb]); Wb = Zb; if (Zb.ok) Vb = Zb; if (Ub) break; }
}
if (!Vb) { Wb.sugestao = "Chapa de extremidade estendida com enrijecedores ou viga soldada direto."; return ka(Wb, Rb); }
return ka(Vb, Rb);
function _b($b, ac) {
var bc = ac.d, cc = E(bc), dc = cc + 2, ec = k(x * bc), fc = k(D(bc, "laminada")), gc = [];
var hc = Ub ? Tb.bf - 20 : Tb.bf, ic = Rb.M * 1000 / (Tb.d + $b) + Rb.Nt / 2;
var jc = hc * $b * Rb.fy / Sb.a1 / 1000, kc = (hc - (Ub ? 0 : 2 * dc)) * $b * Rb.fu / Sb.a2 / 1000;
gc.push(P("Tala tracionada (" + j(hc, 0) + " × " + j($b, 1) + " mm)", o + ", 5.2 e 6.5.3", [O("Força na tala", "M/(d + tp) + N/2", j(ic, 1) + " kN", Z(Rb.combM)), O("Escoamento da área bruta", "b·t·fy/γa1", j(jc, 1) + " kN"), O(Ub ? "Ruptura (sem furos)" : "Ruptura da área líquida (2 furos)", Ub ? "b·t·fu/γa2" : "(b − 2·dh)·t·fu/γa2", j(kc, 1) + " kN")], Math.min(jc, kc), ic));
var lc = w + fc + 10, mc = $b / Math.sqrt(12), nc = 0.65 * lc / mc / Math.PI * Math.sqrt(Rb.fy / n), oc = N(nc) * hc * $b * Rb.fy / Sb.a1 / 1000;
gc.push(P("Tala comprimida (flambagem entre a face do pilar e o 1º parafuso)", p + ", 5.3 (χ) — K = 0,65 (" + r + ")", [O("Comprimento livre", "folga + ev + 10", j(lc, 0) + " mm"), O("λ0", "0,65·L/r/π·√(fy/E)", j(nc, 3)), O("Nc,Rd", "χ·b·t·fy/γa1", j(oc, 1) + " kN")], oc, ic));
var pc = 0, qc = {};
if (!Ub) {
var rc = F(bc, Rb.fub); pc = Math.max(4, 2 * Math.ceil(ic / rc / 2));
var sc = pc / 2, tc = $(sc, bc, $b, Rb.fu, fc, ec, false), uc = $(sc, bc, Tb.tf, Rb.fuV, fc, ec, false);
gc.push(P("Parafusos da tala na mesa da viga (" + pc + " × " + ac.id + ", 1 plano)", G() + ", 6.3.3.2", [O("Fv,Rd", H() + "·Ab·fub/γa2", j(rc, 1) + " kN"), O("Por parafuso", "Ff/" + pc, j(ic / pc, 1) + " kN")], rc, ic / pc));
gc.push(P("Pressão de contato (tala e mesa da viga)", o + ", 6.3.3.3", [O("Tala: 2 colunas", "Σ 1,2·lf·t·fu/γa2", j(2 * tc.total, 1) + " kN"), O("Mesa da viga: 2 colunas", "", j(2 * uc.total, 1) + " kN")], Math.min(2 * tc.total, 2 * uc.total), ic));
var vc = k(Math.max(3 * bc, Tb.tw + 2 * g(Tb.r, 0) + 2 * bc)), wc = c().rasgamento({ t: Tb.tf, fy: Rb.fyV, fu: Rb.fuV, lv: 2 * ((sc - 1) * ec + fc), furosV: 2 * (sc - 0.5), lt: Tb.bf - vc, furosT: 1, dh: dc, Cts: 1 });
gc.push(P("Colapso por rasgamento da mesa da viga (blocos de fora)", o + ", 6.5.6", [O("Fr,Rd", "(0,60·fu·Anv + fu·Ant)/γa2 ≤ (0,60·fy·Agv + fu·Ant)/γa2", j(wc.Rd, 1) + " kN", "gabarito " + vc + " mm")], wc.Rd, ic));
gc.push(Q("furos na mesa da viga", (Tb.bf - vc) / 2, bc, "laminada"));
gc.push(Q("furos da tala", (hc - vc) / 2, bc, Rb.bordaChapa));
var xc = (Tb.bf - 2 * dc) * Tb.tf, yc = Math.min(Tb.bf * Tb.tf * Rb.fyV / Sb.a1, xc * Rb.fuV / Sb.a2) / 1000;
gc.push(P("Mesa da viga na seção dos furos (tração da tala na mesa)", o + ", 5.2 e 6.5.3 (área bruta e líquida)", [O("An", "(bf − 2·dh)·tf", j(xc, 0) + " mm²"), O("Resistente", "mín(bf·tf·fy/γa1; An·fu/γa2)", j(yc, 1) + " kN")], yc, ic));
qc = { parafuso: ac.id, n: pc, linhas: sc, gage: vc, comprimento: w + (sc - 1) * ec + 2 * fc + 10 };
} else {
var zc = Math.max(M(Math.max($b, Tb.tf)), 6), Ac = L(zc, Rb.fw, Math.min(Rb.fy, Rb.fyV)), Bc = l(Math.max((ic / Ac - hc) / 2, 50));
var Cc = Ac * (2 * Bc + hc);
gc.push(P("Solda da tala na mesa da viga (filete " + zc + " mm: 2 × " + Bc + " + " + j(hc, 0) + " mm)", o + ", 6.2.5", [O("Resistente", "(2·Lw + b)·mín(0,60·0,707·a·fw/γw2; 0,60·a·fy/γa1)", j(Cc, 1) + " kN")], Cc, ic));
qc = { solda: zc, Lw: Bc, comprimento: w + Bc + 10 };
}
var Dc = hc * $b * Math.min(Rb.fy, Rb.fyA) / Sb.a1 / 1000;
gc.push(P("Solda da tala na mesa do pilar (penetração total)", o + ", 6.2.5 e Tabela 8", [O("Resistente", "b·t·fy/γa1 (metal-base)", j(Dc, 1) + " kN")], Dc, ic));
var Ec = fa({ viga: Tb, apoio: Rb.apoio, face: Rb.face, aco: { fy: Rb.fy, fu: Rb.fu }, acoViga: { fy: Rb.fyV, fu: Rb.fuV }, acoApoio: { fy: Rb.fyA, fu: Rb.fuA }, parafuso: { id: Rb.classe, fub: Rb.fub }, eletrodo: { fw: Rb.fw }, esforcos: [{ comb: Rb.combV, V: Rb.V }] });
Ec.verificacoes.forEach(function (Pc) { Pc.nome = "Alma (chapa simples): " + Pc.nome; gc.push(Pc); });
var Fc = [], Gc = null, Hc = null, Ic = [];
if (Rb.apoio && Rb.apoio.d && Rb.face === "mesa") {
var Jc = ba(Rb.apoio, ic, X(Rb, { bf: hc, tf: $b }, { perto: !!Ob.topoPilar, ln: $b + 10 })); gc = gc.concat(Jc.vs); Gc = Jc.enrij; if (Gc) Fc.push("Enrijecedores de continuidade: " + Gc.texto);
var Kc = ca(Rb.apoio, Rb.M * 1000 / (Tb.d + $b), Rb.fyA, Y(Rb)); gc = gc.concat(Kc.vs); Ic = Kc.nv; Hc = Kc.reforco; if (Hc) Fc.push(Hc.texto);
}
var Lc = T(gc);
qc.t = $b; qc.largura = hc; qc.chapaAlma = Ec.dimensoes; qc.enrijecedores = Gc; qc.reforcoAlma = Hc;
var Mc = Ec.desenho || {}, Nc = g(Ec.dimensoes && Ec.dimensoes.n, 0);
var Oc = { t: $b / 1000, largura: hc / 1000, parafuso: Ub ? (Mc.parafuso || "M20") : ac.id, linhas: Ub ? 0 : sc, gage: Ub ? null : vc / 1000, passo: ec / 1000, soldada: Ub, comprimento: qc.comprimento / 1000,
alma: { t: Mc.t, parafuso: Mc.parafuso, linhas: Mc.linhas, a: Mc.a, altura: Mc.altura, largura: Mc.largura }, nTotal: (Ub ? 0 : 2 * pc) + Nc };
return { ok: Lc.ok, razao: Lc.razao, governante: Lc.governante, tipo: "talasMesa", dimensoes: qc, desenho: Oc,
resumo: "Talas de mesa " + j(hc, 0) + " × " + j(qc.comprimento, 0) + " × " + j($b, 1) + " mm " + (Ub ? "soldadas na viga (filete " + qc.solda + " mm)" : "com " + qc.n + " parafusos " + qc.parafuso + " por mesa") + ", penetração total no pilar; alma: " + Ec.resumo + (Fc.length ? "; " + Fc.join("; ") : ""),
verificacoes: gc, reforcos: Fc, notas: [], naoVerificado: Ic };
}
}
function qa(Ob) {
var Pb = U(Ob), Qb = m(), Rb = Pb.viga, Sb = [], Tb = [];
var Ub = Pb.M * 1000 / (Rb.d - Rb.tf) + Pb.Nt / 2, Vb = Rb.bf * Rb.tf * Math.min(Pb.fyV, Pb.fyA) / Qb.a1 / 1000;
Sb.push(P("Mesas da viga em penetração total", o + ", 6.2.5 e Tabela 8 (resistência do metal-base)", [O("Força na mesa", "M/(d − tf) + N/2", j(Ub, 1) + " kN", Z(Pb.combM)), O("Resistente", "bf·tf·fy/γa1", j(Vb, 1) + " kN")], Vb, Ub));
var Wb = Rb.d - 2 * Rb.tf - 2 * g(Rb.r, 0), Xb = Math.max(M(Math.max(Rb.tw, Pb.tApoio)), 5), Yb = 2 * c().soldaFilete(Xb, Wb, Pb.fw, Math.min(Pb.fyV, Pb.fyA));
Sb.push(P("Alma da viga (filete " + Xb + " mm dos dois lados, " + j(Wb, 0) + " mm)", o + ", 6.2.5", [O("Resistente", "2·mín(0,60·0,707·a·L·fw/γw2; 0,60·a·L·fy/γa1)", j(Yb, 1) + " kN")], Yb, Pb.V));
var Zb = null, _b = null, $b = [];
if (Pb.apoio && Pb.apoio.d && Pb.face === "mesa") {
var ac = ba(Pb.apoio, Ub, X(Pb, Rb, { perto: !!Ob.topoPilar, ln: Rb.tf + 2 * 8 })); Sb = Sb.concat(ac.vs); Zb = ac.enrij; if (Zb) Tb.push("Enrijecedores de continuidade: " + Zb.texto);
var bc = ca(Pb.apoio, Pb.M * 1000 / (Rb.d - Rb.tf), Pb.fyA, Y(Pb)); Sb = Sb.concat(bc.vs); $b = bc.nv; _b = bc.reforco; if (_b) Tb.push(bc.reforco.texto);
}
var cc = T(Sb);
return ka({ ok: cc.ok, razao: cc.razao, governante: cc.governante, tipo: "soldadaDireta", dimensoes: { soldaMesas: "penetração total", soldaAlma: Xb, enrijecedores: Zb, reforcoAlma: _b }, desenho: { soldada: true, nTotal: 0 },
resumo: "Viga soldada no pilar: mesas em penetração total, alma com filete " + Xb + " mm" + (Tb.length ? "; " + Tb.join("; ") : ""), verificacoes: Sb, reforcos: Tb,
notas: ["Penetração total: inspeção por ultrassom; cantoneira de montagem provisória."], naoVerificado: $b }, Pb);
}
function ra(Ob) {
var Pb = U(Ob), Qb = ca(Pb.apoio, Pb.M * 1000 / (Pb.viga.d - Pb.viga.tf), Pb.fyA, Y(Pb)), Rb = Qb.vs.slice(), Sb = T(Rb);
return { ok: Sb.ok, razao: Sb.razao, governante: Sb.governante, tipo: "painelAlma", dimensoes: { reforcoAlma: Qb.reforco }, desenho: Qb.reforco ? { t: Qb.reforco.t / 1000 } : null, resumo: Qb.reforco ? Qb.reforco.texto : "O painel da alma do pilar resiste sem reforço.", verificacoes: Rb, reforcos: Qb.reforco ? [Qb.reforco.texto] : [], notas: [], naoVerificado: Qb.nv };
}
function sa(Ob) {
var Pb = U(Ob), Qb = Pb.M * 1000 / (Pb.viga.d - Pb.viga.tf) + Pb.Nt / 2, Rb = ba(Pb.apoio, Qb, X(Pb, Pb.viga, { perto: !!Ob.topoPilar, forcarEnrij: true })), Sb = T(Rb.vs);
return { ok: Sb.ok, razao: Sb.razao, governante: Sb.governante, tipo: "enrijecedorContinuidade", dimensoes: { enrijecedores: Rb.enrij }, desenho: { t: Rb.enrij.t / 1000 }, resumo: Rb.enrij.texto, verificacoes: Rb.vs, reforcos: [Rb.enrij.texto], notas: [], naoVerificado: [] };
}
function ta(Ob) {
var Pb = U(Ob), Qb = m(), Rb = Pb.viga, Sb = null;
for (var Tb = 0.5; Tb <= 1.0001; Tb += 0.25) {
var Ub = l(Tb * Rb.d), Vb = ia(Ob); Vb.viga = { d: Rb.d + Ub, bf: Rb.bf, tw: Rb.tw, tf: Rb.tf, r: Rb.r };
var Wb = c().chapaExtremidade(Vb), Xb = Pb.M * 1000 / (Rb.d + Ub - Rb.tf), Yb = Math.atan(Ub / (2 * Ub)), Zb = Rb.bf * Rb.tf * Pb.fyV / Qb.a1 / 1000 * Math.cos(Yb);
Wb.verificacoes.push(P("Mesa inclinada da mísula à compressão", "bf·tf·fy·cos α/γa1 (modelo simplificado — conferir)", [O("Força", "M/(d + hm − tf)", j(Xb, 1) + " kN"), O("Resistente", "bf·tf·fy·cos α/γa1, α = " + j(Yb * 180 / Math.PI, 0) + "°", j(Zb, 1) + " kN")], Zb, Xb));
var _b = T(Wb.verificacoes); Wb.ok = _b.ok; Wb.razao = _b.razao; Wb.governante = _b.governante;
Wb.tipo = "misula"; Wb.dimensoes.misula = { hm: Ub, Lm: 2 * Ub };
Wb.desenho = { t: Wb.dimensoes.t / 1000, parafuso: Wb.dimensoes.parafuso, ext: Wb.dimensoes.ext / 1000, gage: Wb.dimensoes.gage / 1000, largura: Wb.dimensoes.largura / 1000, hm: Ub / 1000, Lm: 2 * Ub / 1000, tMesa: Rb.tf / 1000, nTotal: Wb.dimensoes.n }; Wb.resumo = "Mísula " + Ub + " × " + (2 * Ub) + " mm (mesa do perfil da viga) + " + Wb.resumo;
Wb.notas = (Wb.notas || []).concat(["Modelo simplificado: a ligação é dimensionada como a de uma viga de altura d + hm — conferir no projeto."]);
Wb.naoVerificado = ["Alma da mísula à flambagem local e o trecho de transição (não verificados)."]; Wb.reforcos = Wb.reforcos || [];
Sb = ka(Wb, Pb); if (Wb.ok) return Sb;
}
Sb.sugestao = "Viga mais alta ou ligação soldada com enrijecedores."; return Sb;
}
function ua(Ob, Pb) {
Pb = Pb || {};
var Qb = U(Ob), Rb = m(), Sb = Qb.viga, Tb = Qb.apoio, Ub = Qb.V;
var Vb = k(g(Ob.dc, g(Tb.tf, 10) + g(Tb.r, 0) + 10)), Wb = k(g(Ob.c, (g(Tb.bf, 150) - g(Tb.tw, 6)) / 2 + 15));
var Xb = Sb.d - Vb, Yb = g(Sb.tw, 6), Zb = g(Sb.tf, 10), _b = g(Sb.bf, 100);
var $b = _b * Zb, ac = (Xb - Zb) * Yb, bc = ($b * Zb / 2 + ac * (Zb + (Xb - Zb) / 2)) / ($b + ac);
var cc = _b * Math.pow(Zb, 3) / 12 + $b * h(bc - Zb / 2) + Yb * Math.pow(Xb - Zb, 3) / 12 + ac * h(Zb + (Xb - Zb) / 2 - bc), dc = cc / (Xb - bc);
var ec = Wb + w, fc = Ub * ec / 1000, gc = dc * Qb.fyV / Rb.a1 / 1e6, hc = [], ic = [], jc = [];
hc.push(P("Seção recortada à flexão no fim do recorte", "escoamento: W·fy/γa1 da seção T que sobra (AISC Steel Construction Manual, Parte 9 — Mn = Fy·Snet; " + r + ")", [O("Recorte", "altura dc × comprimento c", Vb + " × " + Wb + " mm"), O("Módulo resistente", "W = I/(ho − ȳ)", j(dc / 1000, 1) + "·10³ mm³", "ho = " + j(Xb, 0) + " mm; ȳ = " + j(bc, 1) + " mm"),
O("Momento", "V·(c + folga)", j(fc, 2) + " kN·m", Z(Qb.combV)), O("Resistente", "W·fy/γa1", j(gc, 2) + " kN·m")], gc, fc, "kN·m"));
var kc = Wb / Sb.d <= 1 ? 2 * Wb / Sb.d : 1 + Wb / Sb.d, lc = Wb / Xb <= 1 ? 2.2 * Math.pow(Xb / Wb, 1.65) : 2.2 * Xb / Wb, mc = Math.min(Qb.fyV, 0.904 * n * h(Yb / Xb) * kc * lc);
var nc = Qb.fyV / 6.894757, oc = Xb * Math.sqrt(nc) / (10 * Yb * Math.sqrt(475 + 280 * h(Xb / Wb))), pc = oc <= 0.7 ? 1 : oc <= 1.41 ? 1.34 - 0.486 * oc : 1.30 / (oc * oc), qc = Qb.fyV * pc;
var rc = Math.min(mc, qc), sc = dc * rc / Rb.a1 / 1e6;
hc.push(P("Flambagem local da alma recortada", "AISC Steel Construction Manual, Parte 9 (viga recortada em cima; 14ª ed. f·k e 15ª ed. Fy·Q — a menor); Mn = Fcr·Snet, γa1 no lugar do φ = 0,90",
[O("14ª ed.: f; k", "f = " + (Wb / Sb.d <= 1 ? "2c/d" : "1 + c/d") + "; k = " + (Wb / Xb <= 1 ? "2,2·(ho/c)^1,65" : "2,2·ho/c"), j(kc, 3) + "; " + j(lc, 3)), O("Fcr (14ª)", "0,904·E·(tw/ho)²·f·k ≤ fy", j(mc, 1) + " MPa"),
O("15ª ed.: λ; Q", "ho·√Fy/(10·tw·√(475 + 280·(ho/c)²)) (Fy em ksi)", j(oc, 3) + "; " + j(pc, 3)), O("Fcr (15ª)", "Fy·Q", j(qc, 1) + " MPa"),
O("Momento", "V·(c + folga)", j(fc, 2) + " kN·m"), O("Resistente", "Fcr·W/γa1, Fcr = " + j(rc, 1) + " MPa", j(sc, 2) + " kN·m")], sc, fc, "kN·m"));
if (Wb > 2 * Sb.d || Vb > Sb.d / 2) { jc.push("recorte fora da validade das fórmulas da viga recortada (c ≤ 2·d e dc ≤ d/2: c = " + Wb + " mm, dc = " + Vb + " mm, d = " + j(Sb.d, 0) + " mm) — flambagem do trecho recortado não verificada"); ic.push("Recorte fora de c ≤ 2·d e dc ≤ d/2 (AISC Manual, Parte 9): flambagem lateral/local do trecho recortado NÃO verificada — recorte menor ou enrijecer a alma."); }
var tc = Pb.conector === "chapaSimples" ? fa(Ob, { recorte: { topo: Vb, ev: k(D(20, "laminada")) + 5 }, apoioT: g(Tb.tw, 8) }) : da(Ob, { recorte: { topo: Vb, ev: 35 } });
var uc = tc.dimensoes || {}, vc = g(String(uc.parafuso || "M20").replace(/\D/g, ""), 20), wc = g(uc.n || uc.linhas, 2), xc = k(x * vc), yc = E(vc) + 2;
var zc = 35, Ac = uc.a != null ? g(uc.a, 75) - w : g(uc.gage, 50) - w, Bc = c().rasgamento({ t: Yb, fy: Qb.fyV, fu: Qb.fuV, lv: zc + (wc - 1) * xc, furosV: wc - 0.5, lt: Ac, furosT: 0.5, dh: yc, Cts: 1 });
hc.push(P("Colapso por rasgamento da alma recortada", o + ", 6.5.6", [O("Áreas", "Agv = (ev + (n − 1)·s)·tw; Ant = (eh − dh/2)·tw", "Agv " + j(Bc.Agv, 0) + "; Anv " + j(Bc.Anv, 0) + "; Ant " + j(Bc.Ant, 0) + " mm²", "ev = " + zc + " mm do recorte; eh = " + j(Ac, 0) + " mm da ponta"), O("Fr,Rd", "(0,60·fu·Anv + fu·Ant)/γa2 ≤ (0,60·fy·Agv + fu·Ant)/γa2", j(Bc.Rd, 1) + " kN")], Bc.Rd, Ub));
tc.verificacoes.forEach(function (Dc) { hc.push(Dc); });
var Cc = T(hc);
return { bloqueante: jc.concat(i(tc.bloqueante)), ok: Cc.ok, razao: Cc.razao, governante: Cc.governante, tipo: "vigaRecortada", dimensoes: { recorte: { dc: Vb, c: Wb }, conector: uc }, desenho: tc.desenho,
resumo: "Recorte da mesa " + Vb + " × " + Wb + " mm; " + tc.resumo, verificacoes: hc, reforcos: [], notas: ["O recorte vai no desenho de fabricação (o 3D não recorta a mesa)."].concat(tc.notas || []), naoVerificado: ic.concat(tc.naoVerificado || []), sugestao: Cc.ok ? null : tc.sugestao || "Recorte menor (viga secundária mais baixa) ou enrijecer a alma recortada." };
}
function va(Ob, Pb, Qb, Rb, Sb) {
var Tb = t();
var Ub = m(), Vb = null, Wb = null;
for (var Xb = 0; Xb < s.length && !Vb; Xb++) {
var Yb = s[Xb]; if (Yb < Pb.tf * 0.75) continue;
for (var Zb = 0; Zb < Tb.length && !Vb; Zb++) {
var _b = Tb[Zb], $b = _b.d, ac = E($b) + 2, bc = k(x * $b), cc = k(D($b, "laminada")), dc = [], ec = Pb.bf;
var fc = ec * Yb * Ob.fy / Ub.a1 / 1000, gc = (ec - (Rb ? 0 : 2 * ac)) * Yb * Ob.fu / Ub.a2 / 1000;
dc.push(P(Sb + ": tala da mesa à tração (" + j(ec, 0) + " × " + j(Yb, 1) + " mm)", o + ", 5.2 e 6.5.3", [O("Força", "Ff", j(Qb, 1) + " kN"), O("Escoamento / ruptura", "b·t·fy/γa1; (b − 2dh)·t·fu/γa2", j(Math.min(fc, gc), 1) + " kN")], Math.min(fc, gc), Qb));
var hc = 0, ic = {};
if (!Rb) {
var jc = F($b, Ob.fub); hc = Math.max(4, 2 * Math.ceil(Qb / jc / 2)); var kc = hc / 2;
var lc = $(kc, $b, Math.min(Yb, Pb.tf), Math.min(Ob.fu, Ob.fuV), cc, bc, false);
dc.push(P(Sb + ": parafusos de cada lado (" + hc + " × " + _b.id + ", 1 plano)", G() + ", 6.3.3.2", [O("Por parafuso", "Ff/" + hc, j(Qb / hc, 1) + " kN"), O("Fv,Rd", "", j(jc, 1) + " kN")], jc, Qb / hc));
dc.push(P(Sb + ": pressão de contato (mesa/tala)", o + ", 6.3.3.3", [O("2 colunas", "Σ 1,2·lf·t·fu/γa2 (a chapa mais fina)", j(2 * lc.total, 1) + " kN")], 2 * lc.total, Qb));
var mc = k(Math.max(3 * $b, Pb.tw + 2 * g(Pb.r, 0) + 2 * $b)), nc = c().rasgamento({ t: Pb.tf, fy: Ob.fyV, fu: Ob.fuV, lv: 2 * ((kc - 1) * bc + cc), furosV: 2 * (kc - 0.5), lt: Pb.bf - mc, furosT: 1, dh: ac, Cts: 1 });
dc.push(P(Sb + ": rasgamento da mesa", o + ", 6.5.6", [O("Fr,Rd", "", j(nc.Rd, 1) + " kN")], nc.Rd, Qb));
dc.push(Q(Sb + ": furos na mesa", (Pb.bf - mc) / 2, $b, "laminada"));
var oc = (Pb.bf - 2 * ac) * Pb.tf, pc = Math.min(Pb.bf * Pb.tf * Ob.fyV / Ub.a1, oc * Ob.fuV / Ub.a2) / 1000;
dc.push(P(Sb + ": mesa na seção dos furos", o + ", 5.2 (área bruta e líquida)", [O("An", "(bf − 2·dh)·tf", j(oc, 0) + " mm²"), O("Resistente", "mín(bf·tf·fy/γa1; An·fu/γa2)", j(pc, 1) + " kN")], pc, Qb));
ic = { parafuso: _b.id, nPorLado: hc, comprimento: 2 * ((kc - 1) * bc + 2 * cc) + 10 };
} else {
var qc = Math.max(M(Math.max(Yb, Pb.tf)), 6), rc = L(qc, Ob.fw, Math.min(Ob.fy, Ob.fyV)), sc = l(Math.max((Qb / rc - ec) / 2, 50));
dc.push(P(Sb + ": solda da tala de cada lado (filete " + qc + " mm, 2 × " + sc + " + " + j(ec, 0) + ")", o + ", 6.2.5", [O("Resistente", "(2·Lw + b)·resistência por mm", j(rc * (2 * sc + ec), 1) + " kN")], rc * (2 * sc + ec), Qb));
ic = { solda: qc, comprimento: 2 * (sc + 10) };
}
var tc = T(dc), uc = { ok: tc.ok, razao: tc.razao, vs: dc, t: Yb, pf: _b, extra: ic };
Wb = uc; if (tc.ok) Vb = uc;
if (Rb) break;
}
}
return Vb || Wb;
}
function wa(Ob, Pb) {
Pb = Pb || {};
var Qb = U(Ob), Rb = m(), Sb = Qb.viga, Tb = Pb.meio === "soldada", Ub = Qb.M * 1000 / Sb.d + Qb.Nt / 2;
var Vb = va(Qb, Sb, Ub, Tb, "Mesa"), Wb = Vb.vs.slice();
var Xb = Sb.d - 2 * (Sb.tf + g(Sb.r, 0)) - 10, Yb = Vb.pf, Zb = Yb.d, _b = k(x * Zb), $b = k(D(Zb, "laminada")), ac = Math.max(2, Math.min(9, Math.floor((Xb - 2 * $b) / _b) + 1));
var bc = 5 + $b, cc = _(ac, _b, Qb.V, bc), dc = F(Zb, Qb.fub), ec = 8, fc = 2 * 0.6 * Qb.fy * ((ac - 1) * _b + 2 * $b) * ec / Rb.a1 / 1000;
if (!Tb) Wb.push(P("Alma: parafusos de cada lado (" + ac + " × " + Yb.id + ", 2 planos, com excentricidade)", G() + ", 6.3.3.2; método elástico (" + r + ")", [O("Força no parafuso extremo", "√((V/n)² + (V·e·ymáx/Σy²)²), e = " + bc + " mm", j(cc.F, 1) + " kN", Z(Qb.combV)), O("Resistente (2 planos)", "2·Fv,Rd", j(2 * dc, 1) + " kN")], 2 * dc, cc.F));
if (!Tb) { var gc = Math.min(K(Zb, g(Sb.tw, 6), Qb.fuV, Infinity), K(Zb, 2 * ec, Qb.fu, Infinity));
Wb.push(P("Alma: pressão de contato (alma tw = " + j(Sb.tw, 2) + " mm e 2 talas de " + j(ec, 1) + " mm)", o + ", 6.3.3.3", [O("Por parafuso", "mín(2,4·db·tw·fu; 2,4·db·2t·fu)/γa2", j(gc, 1) + " kN"), O("Parafuso extremo", "", j(cc.F, 1) + " kN")], gc, cc.F)); }
Wb.push(P("Alma: talas ao cisalhamento (2 × " + j(ec, 1) + " mm)", o + ", 6.5.5", [O("Escoamento", "2·0,60·fy·h·t/γa1", j(fc, 1) + " kN")], fc, Qb.V));
var hc = T(Wb);
return { ok: hc.ok, razao: hc.razao, governante: hc.governante, tipo: "emendaVigaTalas",
dimensoes: { tMesa: Vb.t, tAlma: ec, mesa: Vb.extra, alma: { parafuso: Yb.id, n: ac } },
desenho: Tb ? null : { tMesa: Vb.t / 1000, tAlma: ec / 1000, parafuso: Vb.pf.id, colunas: Vb.extra.nPorLado / 2, colunasAlma: 1, linhasAlma: ac, nTotal: 4 * Vb.extra.nPorLado + 2 * ac },
resumo: "Emenda: talas de mesa " + j(Sb.bf, 0) + " × " + j(Vb.extra.comprimento, 0) + " × " + j(Vb.t, 1) + " mm " + (Tb ? "soldadas (filete " + Vb.extra.solda + " mm)" : "(" + Vb.extra.nPorLado + " " + Vb.extra.parafuso + " de cada lado)") + "; talas de alma 2 × " + j(ec, 1) + " mm" + (Tb ? "" : " com " + ac + " " + Yb.id + " de cada lado"),
verificacoes: Wb, reforcos: [], notas: ["As mesas levam todo o momento (binário M/d) e a alma a cortante — a favor."], naoVerificado: [], sugestao: hc.ok ? null : "Emenda por chapas de topo ou mudar a posição da emenda para onde o momento é menor." };
}
function xa(Ob) {
var Pb = U(Ob), Qb = Pb.apoio && Pb.apoio.d ? Pb.apoio : Pb.viga, Rb = g(Qb.A, 2 * Qb.bf * Qb.tf + (Qb.d - 2 * Qb.tf) * Qb.tw), Sb = Qb.bf * Qb.tf / Rb;
var Tb = Pb.M * 1000 / (Qb.d - Qb.tf) + Pb.Nt / 2, Ub = 0.5 * Pb.Nc * Sb, Vb = Math.max(Tb, Ub);
var Wb = {}; Object.keys(Pb).forEach(function (_b) { Wb[_b] = Pb[_b]; }); Wb.fyV = Pb.fyA; Wb.fuV = Pb.fuA;
var Xb = va(Wb, Qb, Vb, false, "Mesa do pilar"), Yb = Xb.vs.slice();
Yb.unshift(P("Força de dimensionamento das talas", "máx(M/(d − tf) + N/2; 50 % da compressão na proporção da mesa — premissa: AISC 360-16, J1.4(b); conferir na NBR 8800)", [O("Pelo momento", "M/(d − tf) + Nt/2", j(Tb, 1) + " kN", Z(Pb.combM)), O("Mínimo da premissa", "0,5·Nc·(bf·tf/A)", j(Ub, 1) + " kN"), O("Adotada", "", j(Vb, 1) + " kN")], Vb, Vb));
Yb[0].razao = 0;
var Zb = T(Yb);
return { ok: Zb.ok, razao: Zb.razao, governante: Zb.governante, tipo: "emendaPilarTalas", dimensoes: { tMesa: Xb.t, mesa: Xb.extra, Ff: Vb },
desenho: { tMesa: Xb.t / 1000, tAlma: 0.008, parafuso: Xb.pf.id, colunas: Xb.extra.nPorLado / 2 },
resumo: "Emenda de pilar: talas de mesa " + j(Qb.bf, 0) + " × " + j(Xb.extra.comprimento, 0) + " × " + j(Xb.t, 1) + " mm com " + Xb.extra.nPorLado + " " + Xb.extra.parafuso + " de cada lado; faces em contato pleno; talas de alma construtivas 8 mm",
verificacoes: Yb, reforcos: [], notas: ["Faces de contato serradas/usinadas em esquadro (compressão por contato)."], naoVerificado: ["A cortante do pilar na emenda é levada pelas talas da alma (construtivas) — conferir quando a cortante for alta."] };
}
function ya(Ob) {
var Pb = U(Ob), Qb = m(), Rb = Pb.apoio && Pb.apoio.d ? Pb.apoio : Pb.viga, Sb = g(Rb.A, 2 * Rb.bf * Rb.tf + (Rb.d - 2 * Rb.tf) * Rb.tw), Tb = g(Rb.Ix, 0) || (Rb.bf * Math.pow(Rb.d, 3) - (Rb.bf - Rb.tw) * Math.pow(Rb.d - 2 * Rb.tf, 3)) / 12, Ub = Tb / (Rb.d / 2);
var Vb = Math.max(Pb.Nt, Pb.Nc) * 1000 / Sb + Pb.M * 1e6 / Ub, Wb = Pb.fyA / Qb.a1, Xb = [P("Solda de penetração total na seção inteira", o + ", 6.2.5 e Tabela 8 (metal-base)", [O("Tensão normal máxima", "N/A + M/W", j(Vb, 1) + " MPa"), O("Resistente", "fy/γa1", j(Wb, 1) + " MPa")], Wb, Vb, "MPa")], Yb = T(Xb);
return { ok: Yb.ok, razao: Yb.razao, governante: Yb.governante, tipo: "emendaPilarSoldada", dimensoes: { solda: "penetração total" }, desenho: null, resumo: "Emenda de pilar soldada em penetração total (mesas e alma), com cantoneiras de montagem provisórias", verificacoes: Xb, reforcos: [], notas: ["Solda de campo qualificada; ultrassom nas mesas."], naoVerificado: [] };
}
function za(Ob, Pb) {
var Qb = U(Ob);
return { tipo: Pb, dMinChumb: Ob.dMinChumb, pilar: Qb.apoio && Qb.apoio.d ? Qb.apoio : Qb.viga, aco: { fy: Qb.fy, fu: Qb.fu }, chumbador: Ob.chumbador || { id: "ASTM F1554 Gr.36", fy: 250, fu: 400 }, concreto: Ob.concreto || { fck: 25, referencia: true },
acoPilar: { fy: Qb.fyA }, eletrodo: { fw: Qb.fw },
esforcos: Qb.esf.map(function (Rb) { return { comb: Rb.comb, N: g(Rb.N, 0), Vx: g(Rb.V, g(Rb.Vx, 0)), Vz: g(Rb.Vz, 0), M: g(Rb.M, 0) }; }) };
}
function Aa(Ob, Pb) {
Pb = Pb || {};
var Qb = c().placaBase(za(Ob, Pb.tipo === "engastada" ? "engastada" : "rotulada"));
Qb.tipologia = Pb.tipo === "engastada" ? "base-engastada" : "base-rotulada"; Qb.reforcos = []; Qb.naoVerificado = ["Cone de concreto, bloco/pedestal e armadura de fretagem: projeto de fundação (reações neste memorial)."];
return Qb;
}
function Ba(Ob) {
var Pb = m(), Qb = za(Ob, "engastada"), Rb = c().placaBase(Qb), Sb = Qb.pilar, Tb = Rb.dimensoes, Ub = g(Qb.aco.fy, 250);
var Vb = Rb.verificacoes[0], Wb = Rb.verificacoes[1], Xb = Rb.verificacoes[2];
var Yb = Math.min(Vb.solicitante, Vb.resistencia), Zb = (Tb.L - 0.95 * Sb.d) / 2;
var _b = Yb * Zb * Zb / 2, $b = Yb * Sb.bf * Sb.bf / 8, ac = Math.min(_b, $b), bc = Xb.solicitante, cc = bc * 1000 * Math.max(10, Tb.chumbadores.borda) / Math.max(1, Sb.bf) / 2;
var dc = Math.max(ac, cc), ec = null;
for (var fc = 3; fc < s.length; fc++) { if (s[fc] * s[fc] * Ub / 4 / Pb.a1 >= dc) { ec = s[fc]; break; } }
if (ec == null) ec = s[s.length - 1];
var gc = ec * ec * Ub / 4 / Pb.a1, hc = [Vb, P("Placa à flexão com nervuras (t = " + j(ec, 1) + " mm)", "faixa entre nervuras σ·bf²/8 ou balanço σ·m²/2 (a menor); chumbador T·e/(bf/2) — modelo simplificado (conferir)",
[O("Balanço sem nervura", "σ·m²/2", j(_b / 1000, 2) + " kN·m/m"), O("Faixa entre nervuras", "σ·bf²/8", j($b / 1000, 2) + " kN·m/m"), O("Arrancamento", "T·e/(bf/2)", j(cc / 1000, 2) + " kN·m/m"), O("Resistente", "t²·fy/(4·γa1)", j(gc / 1000, 2) + " kN·m/m")], gc / 1000, dc / 1000, "kN·m/m")];
hc = hc.concat(Rb.verificacoes.slice(2));
var ic = l(Math.max(1.5 * Zb, 150)), jc = Math.max(Yb * (Sb.bf / 2) * Zb / 1000, bc), kc = Zb / 2, lc = 0.56 * Math.sqrt(n / Ub), mc = null;
for (var nc = 0; nc < s.length; nc++) { var oc = s[nc]; if (Zb / oc > lc) continue; var pc = 6 * jc * 1000 * kc / (oc * ic * ic); if (pc <= Ub / Pb.a1) { mc = oc; break; } }
if (mc == null) mc = s[s.length - 1];
var qc = 6 * jc * 1000 * kc / (mc * ic * ic);
hc.push(P("Nervura à flexão (" + j(Zb, 0) + " × " + ic + " × " + j(mc, 1) + " mm, 4 nervuras)", o + ", 5.7.9 (b/t ≤ 0,56·√(E/fy)) e flexão elástica 6·F·e/(t·h²)", [O("Força por nervura", "máx(σ·bf/2·m; T do chumbador)", j(jc, 1) + " kN"), O("Tensão", "6·F·(m/2)/(t·h²)", j(qc, 1) + " MPa"), O("b/t", "≤ " + j(lc, 1), j(Zb / mc, 1))], Ub / Pb.a1, qc, "MPa"));
var rc = Math.max(M(Math.max(mc, Sb.tf)), 5), sc = L(rc, 485, Math.min(Ub, 250)) * 1000, tc = Math.sqrt(h(jc / (2 * ic)) + h(6 * jc * kc / (2 * ic * ic))) * 1000;
hc.push(P("Solda da nervura no pilar (filete " + rc + " mm, 2 × " + ic + " mm)", o + ", 6.2.5", [O("Força por mm", "√[(F/2h)² + (6·F·e/(2h²))²]", j(tc, 0) + " N/mm"), O("Resistência por mm", "", j(sc, 0) + " N/mm")], sc, tc, "N/mm"));
var uc = T(hc);
return { bloqueante: ["placa de base com nervuras: a pressão do bloco comprimido (σc,Rd no bloco Y do Guia 1), o arrancamento por linha de ruptura e a força em cada nervura não estão verificados pelo modelo simplificado — use a placa engastada sem nervuras ou verifique à parte"],
ok: uc.ok, razao: uc.razao, governante: uc.governante, tipo: "placaBaseEnrijecida", tipologia: "base-engastada-enrij",
dimensoes: { B: Tb.B, L: Tb.L, t: ec, tSemNervura: Tb.t, chumbadores: Tb.chumbadores, nervuras: { n: 4, b: Math.round(Zb), h: ic, t: mc, solda: rc } },
desenho: { B: Tb.B / 1000, N: Tb.L / 1000, t: ec / 1000, nChumb: Tb.chumbadores.n, porLado: Tb.chumbadores.porLado, parafuso: Tb.chumbadores.id, classe: "F1554-36", ancoragem: Tb.chumbadores.ancoragem / 1000, graute: 0.025, furo: "alargado" },
resumo: "Placa " + Tb.B + " × " + Tb.L + " × " + j(ec, 1) + " mm com 4 nervuras " + Math.round(Zb) + " × " + ic + " × " + j(mc, 1) + " mm (sem nervuras seriam " + j(Tb.t, 1) + " mm); " + Tb.chumbadores.n + " chumbadores " + Tb.chumbadores.id,
verificacoes: hc, reforcos: ["4 nervuras soldadas no pilar e na placa"], notas: Rb.notas || [], naoVerificado: ["Placa com nervuras por modelo simplificado (faixa entre nervuras) — conferir; cone de concreto e bloco: projeto de fundação."] };
}
function Ca(Ob) {
var Pb = U(Ob), Qb = m(), Rb = g(Ob.concreto && Ob.concreto.fck, 25), Sb = Pb.V, Tb = 25, Ub = null;
var Vb = c().concreto(Rb, g(Ob.concreto && Ob.concreto.A2_A1, 1));
for (var Wb = 100; Wb <= 400 && !Ub; Wb += 50) for (var Xb = 100; Xb <= 250 && !Ub; Xb += 25) for (var Yb = 3; Yb < 9 && !Ub; Yb++) {
var Zb = s[Yb], _b = Sb * 1000 / (Wb * (Xb - Tb)), $b = Sb * (Tb + (Xb - Tb) / 2) / 1000, ac = Wb * Zb * Zb / 4 * Pb.fy / Qb.a1 / 1e6;
var bc = Math.max(M(Zb), 6), cc = Math.sqrt(h(Sb / (2 * Wb)) + h($b * 1000 / (Wb * (Zb + bc)))) * 1000, dc = L(bc, Pb.fw, Pb.fy) * 1000;
if (_b <= Vb && $b <= ac && cc <= dc) Ub = { bl: Wb, hl: Xb, tl: Zb, sig: _b, M: $b, MRd: ac, aW: bc, f: cc, cap: dc };
}
if (!Ub) Ub = { bl: 400, hl: 250, tl: s[8], sig: Sb * 1000 / (400 * 225), M: Sb * (Tb + 112.5) / 1000, MRd: 400 * Math.pow(s[8], 2) / 4 * Pb.fy / Qb.a1 / 1e6, aW: 10, f: 0, cap: 1 };
var ec = [P("Contato da barra no concreto (" + Ub.bl + " × " + (Ub.hl - Tb) + " mm embutidos)", G() + ", 6.6 (σc,Rd) — aplicado à face da barra (a favor)", [O("σ", "V/(b·(h − graute))", j(Ub.sig, 2) + " MPa", Z(Pb.combV)), O("σc,Rd", I(), j(Vb, 2) + " MPa")], Vb, Ub.sig, "MPa"),
P("Barra à flexão (t = " + j(Ub.tl, 1) + " mm)", "b·t²·fy/4/γa1 (" + r + ")", [O("Momento", "V·(graute + h_emb/2)", j(Ub.M, 2) + " kN·m"), O("Resistente", "", j(Ub.MRd, 2) + " kN·m")], Ub.MRd, Ub.M, "kN·m"),
P("Solda da barra na placa (filete " + Ub.aW + " mm, 2 lados)", o + ", 6.2.5", [O("Força por mm", "√[(V/2b)² + (M/(b·(t + a)))²]", j(Ub.f, 0) + " N/mm"), O("Resistência por mm", "", j(Ub.cap, 0) + " N/mm")], Ub.cap, Ub.f, "N/mm")];
var fc = T(ec);
return { ok: fc.ok, razao: fc.razao, governante: fc.governante, tipo: "barraCisalhamento", dimensoes: { b: Ub.bl, h: Ub.hl, t: Ub.tl, solda: Ub.aW }, desenho: null,
resumo: "Barra de cisalhamento " + Ub.bl + " × " + Ub.hl + " × " + j(Ub.tl, 1) + " mm soldada sob a placa (filete " + Ub.aW + " mm), em nicho grauteado", verificacoes: ec, reforcos: [], notas: ["Os chumbadores ficam só à tração; o nicho é grauteado depois do prumo."], naoVerificado: ["Arrancamento do concreto à frente da barra (breakout): projeto de fundação."] };
}
function Da(Ob) {
var Pb = Aa(Ob, { tipo: Ob.tipoBase === "engastada" ? "engastada" : "rotulada" });
Pb.tipo = "chumbadorQuimico"; Pb.tipologia = "base-chumbador-quimico";
Pb.naoVerificado = ["Aderência do adesivo e cone de concreto do chumbador químico: dados do fabricante (avaliação técnica do produto) — NÃO verificados.", "Bloco existente: conferir fck, cobrimento e distância às bordas no local."];
Pb.naoVerificadoCritico = ["Chumbador químico: aderência do adesivo, cone de concreto, embutimento (hef) e distância mínima à borda dependem dos dados do fabricante (avaliação técnica do produto) — NÃO VERIFICADOS"];
Pb.resumo = String(Pb.resumo || "").replace(/chumbadores ([^ ]+) com gancho, ancoragem mínima [^;]+/, "barras roscadas $1 com chumbador químico (embutimento do fabricante)");
return Pb;
}
function Ea(Ob, Pb) {
var Qb = t();
Pb = Pb || {};
var Rb = U(Ob), Sb = m(), Tb = Ob.diagonal || { forma: "L", b: 76.2, t: 6.35, xc: 21.2, A: 929 }, Ub = Math.max(g(Ob.Nt, 0), g(Ob.N, 0) > 0 ? g(Ob.N, 0) : 0, Rb.Nt), Vb = Math.max(g(Ob.Nc, 0), g(Ob.N, 0) < 0 ? -g(Ob.N, 0) : 0, Rb.Nc);
var Wb = Math.max(Ub, Vb), Xb = g(Ob.L1, 150), Yb = g(Tb.fy, 250), Zb = g(Tb.fu, 400), _b = null, $b = null;
for (var ac = 1; ac < 7 && !_b; ac++) for (var bc = 0; bc < 3 && !_b; bc++) for (var cc = 2; cc <= 8 && !_b; cc++) { var dc = ec(s[ac], Qb[bc], cc); $b = dc; if (dc.ok) _b = dc; }
if (!_b) { $b.sugestao = "Diagonal maior (duas linhas de parafusos) ou gusset mais espesso/soldado."; return $b; }
return _b;
function ec(fc, gc, hc) {
var ic = gc.d, jc = E(ic), kc = jc + 2, lc = k(x * ic), mc = k(D(ic, "laminada")), nc = [], oc = F(ic, Rb.fub), pc = (hc - 1) * lc;
nc.push(P("Parafusos da diagonal (" + hc + " × " + gc.id + ", 1 plano)", G() + ", 6.3.3.2", [O("Por parafuso", "N/" + hc, j(Wb / hc, 1) + " kN", "N = " + j(Wb, 1) + " kN"), O("Fv,Rd", "", j(oc, 1) + " kN")], oc, Wb / hc));
var qc = $(hc, ic, fc, Rb.fu, mc, lc, false), rc = $(hc, ic, g(Tb.t, 6), Zb, mc, lc, false);
nc.push(P("Pressão de contato (gusset t = " + j(fc, 1) + " mm; diagonal t = " + j(Tb.t, 2) + " mm)", o + ", 6.3.3.3", [O("Gusset", "Σ 1,2·lf·t·fu/γa2", j(qc.total, 1) + " kN"), O("Diagonal", "", j(rc.total, 1) + " kN")], Math.min(qc.total, rc.total), Wb));
var sc = 2 * pc * Math.tan(Math.PI / 6), tc = sc * fc * Rb.fy / Sb.a1 / 1000, uc = (sc - kc) * fc * Rb.fu / Sb.a2 / 1000;
nc.push(P("Gusset à tração na largura de Whitmore", o + ", 5.2 e 6.5.3; Whitmore a 30° (" + r + ")", [O("Largura", "Lw = 2·Lg·tan 30°", j(sc, 0) + " mm", "Lg = " + pc + " mm"), O("Resistente", "mín(Lw·t·fy/γa1; (Lw − dh)·t·fu/γa2)", j(Math.min(tc, uc), 1) + " kN")], Math.min(tc, uc), Ub));
if (Vb > 0) {
var vc = fc / Math.sqrt(12), wc = 0.65 * Xb / vc / Math.PI * Math.sqrt(Rb.fy / n), xc = N(wc) * sc * fc * Rb.fy / Sb.a1 / 1000;
nc.push(P("Gusset à compressão (flambagem)", p + ", 5.3 (χ); K = 0,65 e L = " + Xb + " mm (" + r + ")", [O("λ0", "0,65·L/(t/√12)/π·√(fy/E)", j(wc, 3)), O("Nc,Rd", "χ·Lw·t·fy/γa1", j(xc, 1) + " kN")], xc, Vb));
}
if (Tb.forma === "L") {
var yc = Math.max(k(0.55 * g(Tb.b, 76)), mc), zc = c().rasgamento({ t: Tb.t, fy: Yb, fu: Zb, lv: mc + pc, furosV: hc - 0.5, lt: g(Tb.b, 76) - yc, furosT: 0.5, dh: kc, Cts: 1 });
nc.push(P("Colapso por rasgamento da cantoneira da diagonal", o + ", 6.5.6", [O("Fr,Rd", "", j(zc.Rd, 1) + " kN")], zc.Rd, Ub));
var Ac = Math.max(0.6, Math.min(0.9, 1 - g(Tb.xc, 21) / Math.max(1, pc))), Bc = g(Tb.A, 929) - kc * Tb.t, Cc = Math.min(g(Tb.A, 929) * Yb / Sb.a1, Ac * Bc * Zb / Sb.a2) / 1000;
nc.push(P("Diagonal à tração na ligação (Ct = " + j(Ac, 2) + ")", o + ", 5.2.5 (Ct = 1 − ec/lc, entre 0,60 e 0,90)", [O("Ae", "Ct·(Ag − dh·t)", j(Ac * Bc, 0) + " mm²"), O("Nt,Rd", "mín(Ag·fy/γa1; Ae·fu/γa2)", j(Cc, 1) + " kN")], Cc, Ub));
}
var Dc = c().rasgamento({ t: fc, fy: Rb.fy, fu: Rb.fu, lv: 2 * (mc + pc), furosV: 2 * (hc - 0.5), lt: 0, furosT: 0, dh: kc, Cts: 1 });
nc.push(P("Rasgamento do gusset ao longo da linha", o + ", 6.5.6 (dois planos de cisalhamento)", [O("Fr,Rd", "", j(Dc.Rd, 1) + " kN")], Dc.Rd, Wb));
var Ec = l(Math.max(sc, 150)), Fc = Math.max(M(fc), 5), Gc = L(Fc, Rb.fw, Math.min(Rb.fy, Rb.fyA)) * 1000, Hc = Wb * 1000 / (2 * Ec), Ic = Math.max(Fc, Math.floor(fc - 1.5));
while (Gc < Hc && Fc < Ic) { Fc++; Gc = L(Fc, Rb.fw, Math.min(Rb.fy, Rb.fyA)) * 1000; }
nc.push(P("Solda do gusset no apoio (filete " + Fc + " mm, 2 × " + Ec + " mm)", o + ", 6.2.5 — força inteira na solda, sem a excentricidade da interface", [O("Força por mm", "N/(2·L)", j(Hc, 0) + " N/mm"), O("Resistência por mm", "", j(Gc, 0) + " N/mm")], Gc, Hc, "N/mm"));
var Jc = T(nc);
return { ok: Jc.ok, razao: Jc.razao, governante: Jc.governante, tipo: Pb.trelica ? "noTrelica" : "gussetContravento",
dimensoes: { t: fc, parafuso: gc.id, n: hc, whitmore: Math.round(sc), solda: Fc, Ls: Ec },
desenho: { t: fc / 1000, parafuso: gc.id, parafusos: hc },
resumo: (Pb.trelica ? "Nó de treliça: gusset " : "Gusset ") + j(fc, 1) + " mm, " + hc + " parafusos " + gc.id + " " + Rb.classe + " na barra" + (Pb.trelica ? " mais carregada" : "") + "; solda no apoio filete " + Fc + " mm (2 × " + Ec + " mm)",
verificacoes: nc, reforcos: [], notas: [], naoVerificado: ["Distribuição das forças da interface entre viga e pilar (método da força uniforme): não feita — a solda leva a força inteira, sem a excentricidade; conferir no projeto."] };
}
}
function Fa(Ob, Pb) {
Pb = Pb || {};
var Qb = m(), Rb = Ob.banzo || {}, Sb = i(Ob.diagonais), Tb = [], Ub = [], Vb = Pb.tipo === "K" ? "K" : "T";
var Wb = g(Rb.fy0, 350), Xb = g(Rb.t0, 6), Yb = Rb.forma === "RHS", Zb = Yb ? g(Rb.b0, 150) : g(Rb.d0, 168.3), _b = Math.max(0, g(Ob.sigma0, 0)), $b = _b / Wb;
var ac = [];
var bc = Zb / (2 * Xb), cc = Sb[0] || { d1: 60, t1: 4, theta: 45, N: 0 }, dc = g(cc.theta, 90) * Math.PI / 180, ec = Math.sin(dc);
var fc = Yb ? g(cc.b1, 80) : g(cc.d1, 60), gc = fc / Zb, hc = Math.abs(g(cc.N, 0)), ic = 0, jc = [], kc = "";
var lc = gc >= (Yb ? 0.25 : 0.2) && gc <= 1 && Zb / Xb <= (Yb ? 35 : 50) && g(cc.theta, 90) >= 30;
Sb.forEach(function (Hc) { if (Math.abs(g(Hc.N, 0)) > Math.abs(g(cc.N, 0))) cc = Hc; });
dc = g(cc.theta, 90) * Math.PI / 180; ec = Math.sin(dc); fc = Yb ? g(cc.b1, 80) : g(cc.d1, 60); gc = fc / Zb; hc = Math.abs(g(cc.N, 0));
Sb.forEach(function (Hc) { var Ic = (Yb ? g(Hc.b1, 80) : g(Hc.d1, 60)) / Zb; if (Ic < (Yb ? 0.25 : 0.2) || Ic > 1 || g(Hc.theta, 90) < 30) lc = false; });
var mc = [];
if (g(Rb.t0, 6) < 2.5) mc.push("banzo t0 = " + j(g(Rb.t0, 6), 2) + " mm < 2,5 mm");
Sb.forEach(function (Hc, Ic) { var Jc = g(Hc.t1, 4), Kc = Yb ? Math.max(g(Hc.b1, 80), g(Hc.h1, g(Hc.b1, 80))) : g(Hc.d1, 60), Lc = Yb ? 35 : 50;
if (Jc < 2.5) mc.push("barra " + (Ic + 1) + ": t = " + j(Jc, 2) + " mm < 2,5 mm"); if (Kc / Jc > Lc) mc.push("barra " + (Ic + 1) + ": " + (Yb ? "b/t" : "d/t") + " = " + j(Kc / Jc, 1) + " > " + Lc); });
if (mc.length) { lc = false; ac.push("parede de tubo fora da validade do nó soldado: " + mc.join("; ")); }
if (Yb && Vb === "K") { var nc = Math.max(0.35, 0.1 + 0.01 * Zb / Xb); if (gc < nc) ac.push("nó K retangular com β = " + j(gc, 2) + " < " + j(nc, 2) + " (EN 1993-1-8, Tabela 7.8)");
var oc = g(Ob.g, NaN), pc = g(cc.t1, 4) + g((Sb[1] || cc).t1, 4);
var qc = g(Ob.ov, 0) > 0;
if (qc) { var rc = g(Ob.ov, 0); if (rc < 25 - 1e-9 || rc > 100 + 1e-9) ac.push("nó K retangular sobreposto com λov = " + j(rc, 0) + " % fora de 25…100 % (EN 1993-1-8, Tabela 7.8): sem fórmula — afaste as barras (g ≥ t1 + t2) ou aumente a sobreposição"); }
else if (!(oc > 0)) ac.push("nó K retangular sem o afastamento g entre as diagonais (Tabela 7.8)");
else if (oc < pc - 1e-9) ac.push("nó K retangular com g = " + j(oc, 1) + " mm < t1 + t2 = " + j(pc, 2) + " mm (Tabela 7.8): nó com sobreposição — não verificado");
else if (oc / Zb < 0.5 * (1 - gc) - 1e-9 || oc / Zb > 1.5 * (1 - gc) + 1e-9) Ub.push("afastamento g/b0 = " + j(oc / Zb, 2) + " fora de 0,5(1−β)…1,5(1−β) (Tabela 7.8, nota): fora dele a EN pede verificar também como dois nós T — conferido a seguir pela plastificação T de cada diagonal"); }
if (Yb && Vb === "T" && gc > 0.85) ac.push("nó T retangular com β > 0,85: alma do banzo e largura efetiva não verificadas");
if (!Yb) {
var sc = $b > 0 ? 1 - 0.3 * $b * (1 + $b) : 1;
if (Vb === "T") {
ic = Math.pow(bc, 0.2) * sc * Wb * Xb * Xb / ec * (2.8 + 14.2 * gc * gc) / Qb.a1 / 1000; kc = "Nó T/Y (tubo circular): plastificação do banzo";
jc = [O("β = d1/d0; γ = d0/(2t0)", "", j(gc, 3) + "; " + j(bc, 1)), O("kp", "1 − 0,3·np·(1 + np) (banzo comprimido)", j(sc, 3)), O("N1,Rd", "γ^0,2·kp·fy0·t0²/sen θ1·(2,8 + 14,2β²)/γa1", j(ic, 1) + " kN")];
} else {
var tc = Math.max(g(Ob.g, 2 * Xb), 0), uc = Math.pow(bc, 0.2) * (1 + 0.024 * Math.pow(bc, 1.2) / (1 + Math.exp(0.5 * tc / Xb - 1.33)));
ic = uc * sc * Wb * Xb * Xb / ec * (1.8 + 10.2 * fc / Zb) / Qb.a1 / 1000; kc = "Nó K com afastamento (tubo circular): plastificação do banzo";
jc = [O("kg", "γ^0,2·[1 + 0,024·γ^1,2/(1 + e^(0,5g/t0 − 1,33))]", j(uc, 3), "g = " + j(tc, 0) + " mm"), O("N1,Rd", "kg·kp·fy0·t0²/sen θ1·(1,8 + 10,2·d1/d0)/γa1", j(ic, 1) + " kN")];
if (tc < g(cc.t1, 4) + g((Sb[1] || cc).t1, 4)) Ub.push("Afastamento g menor que t1 + t2: fora da validade do nó K com afastamento.");
}
Tb.push(P(kc, q, jc, ic, hc));
if (fc <= Zb - 2 * Xb) {
var vc = Wb / Math.sqrt(3) * Xb * Math.PI * fc * (1 + ec) / (2 * ec * ec) / Qb.a1 / 1000;
Tb.push(P("Punção da parede do banzo", q, [O("N1,Rd", "fy0/√3·t0·π·d1·(1 + sen θ1)/(2·sen² θ1)/γa1", j(vc, 1) + " kN")], vc, hc));
}
} else {
var wc = $b > 0 ? Math.min(1, 1.3 - 0.4 * $b / gc) : 1, xc = g(cc.h1, fc) / Zb;
if (Vb === "T") {
if (gc > 0.85) Ub.push("β > 0,85: governam a alma do banzo e a largura efetiva da diagonal — não verificados aqui.");
ic = wc * Wb * Xb * Xb / ((1 - Math.min(gc, 0.85)) * ec) * (2 * xc / ec + 4 * Math.sqrt(1 - Math.min(gc, 0.85))) / Qb.a1 / 1000; kc = "Nó T/Y (tubo retangular): plastificação da face do banzo";
jc = [O("β; η", "b1/b0; h1/b0", j(gc, 3) + "; " + j(xc, 3)), O("kn", "1,3 − 0,4·n/β ≤ 1 (banzo comprimido)", j(wc, 3)), O("N1,Rd", "kn·fy0·t0²/((1 − β)·sen θ1)·(2η/sen θ1 + 4√(1 − β))/γa1", j(ic, 1) + " kN")];
} else {
var yc = Sb[1] || cc, zc = g(cc.b1, fc) + g(yc.b1, fc) + g(cc.h1, fc) + g(yc.h1, fc);
ic = 8.9 * wc * Wb * Xb * Xb * Math.sqrt(bc) / ec * (zc / (4 * Zb)) / Qb.a1 / 1000; kc = "Nó K com afastamento (tubo retangular): plastificação da face do banzo";
jc = [O("N1,Rd", "8,9·kn·fy0·t0²·√γ/sen θ1·(b1 + b2 + h1 + h2)/(4·b0)/γa1", j(ic, 1) + " kN")];
}
if (!(Vb === "K" && g(Ob.ov, 0) > 0)) Tb.push(P(kc, q, jc, ic, hc));
if (Vb === "K" && g(Ob.ov, 0) > 0) {
var Ac = g(Ob.ov, 0);
Sb.slice(0, 2).forEach(function (Hc, Ic) {
var Jc = Sb[1 - Ic] || Hc, Kc = g(Hc.b1, 80), Lc = g(Hc.h1, Kc), Mc = g(Hc.t1, 4), Nc = g(Hc.fy1, Wb), Oc = Math.abs(g(Hc.N, 0));
var Pc = g(Jc.b1, 80), Qc = g(Jc.t1, 4), Rc = g(Jc.fy1, Wb);
var Sc = Math.min(Kc, 10 / (Zb / Xb) * Wb * Xb / (Nc * Mc) * Kc), Tc = Math.min(Kc, 10 / (Pc / Qc) * Rc * Qc / (Nc * Mc) * Kc);
var Uc = Ac < 50 ? Sc + Tc + 2 * Lc * Ac / 50 - 4 * Mc : Ac < 80 ? Sc + Tc + 2 * Lc - 4 * Mc : Kc + Tc + 2 * Lc - 4 * Mc;
var Vc = Nc * Mc * Uc / Qb.a1 / 1000;
Tb.push(P("Nó K sobreposto (λov = " + j(Ac, 0) + " %): ruptura da barra " + (Ic + 1), q + " (EN 1993-1-8, Tabela 7.12)",
[O("beff; be,ov", "10/(b0/t0)·fy0t0/(fyi·ti)·bi ≤ bi; 10/(bj/tj)·fyj·tj/(fyi·ti)·bi ≤ bi", j(Sc, 1) + "; " + j(Tc, 1) + " mm"),
O("largura", Ac < 50 ? "beff + be,ov + 2hi·λov/50 − 4ti" : Ac < 80 ? "beff + be,ov + 2hi − 4ti" : "bi + be,ov + 2hi − 4ti", j(Uc, 1) + " mm"),
O("Ni,Rd", "fyi·ti·largura/γa1", j(Vc, 1) + " kN")], Vc, Oc));
if (Kc / Pc < 0.75 - 1e-9 && Ic === 0) Ub.push("sobreposição com bi/bj < 0,75 (Tabela 7.8): fora da validade — conferir");
});
Ub.push("Nó sobreposto: a solda oculta da barra sobreposta e o cisalhamento do banzo com λov > 80 % não verificados aqui.");
}
if (Vb === "K" && !(g(Ob.ov, 0) > 0)) {
var Bc = g(Rb.h0, Zb), Cc = Math.max(g(Ob.g, 0), 0), Dc = 1 / Math.sqrt(1 + 4 * Cc * Cc / (3 * Xb * Xb)), Ec = (2 * Bc + Dc * Zb) * Xb;
var Fc = Wb * Ec / (Math.sqrt(3) * ec) / Qb.a1 / 1000;
Tb.push(P("Nó K: cisalhamento do banzo no afastamento", q + " (EN 1993-1-8, Tabela 7.12)", [O("α", "1/√(1 + 4g²/(3t0²))", j(Dc, 3), "g = " + j(Cc, 1) + " mm"), O("Av", "(2h0 + α·b0)·t0", j(Ec, 0) + " mm²"), O("N1,Rd", "fy0·Av/(√3·sen θ1)/γa1", j(Fc, 1) + " kN")], Fc, hc));
Sb.forEach(function (Hc, Ic) {
var Jc = g(Hc.b1, 80), Kc = g(Hc.h1, Jc), Lc = g(Hc.t1, 4), Mc = g(Hc.fy1, Wb), Nc = Math.sin(g(Hc.theta, 90) * Math.PI / 180), Oc = Math.abs(g(Hc.N, 0));
var Pc = Math.min(Jc, 10 / (Zb / Xb) * Wb * Xb / (Mc * Lc) * Jc), Qc = Mc * Lc * (2 * Kc - 4 * Lc + Jc + Pc) / Qb.a1 / 1000;
Tb.push(P("Nó K: ruptura da barra " + (Ic + 1) + " (largura efetiva)", q + " (EN 1993-1-8, Tabela 7.12)", [O("beff", "10/(b0/t0)·fy0·t0/(fy1·t1)·b1 ≤ b1", j(Pc, 1) + " mm"), O("Ni,Rd", "fy1·t1·(2h1 − 4t1 + b1 + beff)/γa1", j(Qc, 1) + " kN")], Qc, Oc));
if (Jc / Zb <= 1 - 1 / bc + 1e-9) {
var Rc = Math.min(Jc, 10 / (Zb / Xb) * Jc), Sc = Wb * Xb / (Math.sqrt(3) * Nc) * (2 * Kc / Nc + Jc + Rc) / Qb.a1 / 1000;
Tb.push(P("Nó K: punção da face do banzo (barra " + (Ic + 1) + ")", q + " (EN 1993-1-8, Tabela 7.12)", [O("be,p", "10/(b0/t0)·b1 ≤ b1", j(Rc, 1) + " mm"), O("Ni,Rd", "fy0·t0/(√3·sen θi)·(2hi/sen θi + bi + be,p)/γa1", j(Sc, 1) + " kN")], Sc, Oc));
}
if (!(Cc / Zb < 0.5 * (1 - gc) - 1e-9 || Cc / Zb > 1.5 * (1 - gc) + 1e-9)) return;
var Tc = Kc / Zb, Uc = Math.min(Jc / Zb, 0.85), Vc = wc * Wb * Xb * Xb / ((1 - Uc) * Nc) * (2 * Tc / Nc + 4 * Math.sqrt(1 - Uc)) / Qb.a1 / 1000;
Tb.push(P("Nó: plastificação da face do banzo como nó T (barra " + (Ic + 1) + ")", q + " (EN 1993-1-8, Tabela 7.10)", [O("N1,Rd", "kn·fy0·t0²/((1 − β)·sen θ)·(2η/sen θ + 4√(1 − β))/γa1", j(Vc, 1) + " kN")], Vc, Oc));
});
Ub.push("Banzo no afastamento sob N + V (EN 1993-1-8, Tabela 7.12, N0,gap,Rd): não verificado aqui — o banzo foi verificado como barra no cálculo.");
}
}
if (!lc) { ac.push("nó tubular fora dos limites de validade da NBR 16239"); Ub.push("Fora dos limites de validade (β, d0/t0 ou θ) da NBR 16239:2013 — nó NÃO verificado pela fórmula."); Tb.push(P("Limites de validade do nó", q, [O("β; d0/t0; θ", "", j(gc, 2) + "; " + j(Zb / Xb, 1) + "; " + j(g(cc.theta, 90), 0) + "°")], 0, 1, "")); }
Ub.push("Solda do nó: dimensionar para a resistência da barra (EN 1993-1-8, 7.3) — não verificada aqui.");
var Gc = T(Tb);
return { bloqueante: ac, ok: Gc.ok, razao: Gc.razao, governante: Gc.governante, tipo: "noTubular", dimensoes: { tipo: Vb, beta: gc, gama: bc }, desenho: null,
resumo: "Nó " + Vb + " soldado em tubo " + (Yb ? "retangular" : "circular") + " (β = " + j(gc, 2) + ")", verificacoes: Tb, reforcos: Gc.ok ? [] : ["Chapa de reforço na face do banzo ou banzo de parede mais grossa"], notas: ["γa1 = 1,10 no lugar do γM5 do EN 1993-1-8 (a favor)."], naoVerificado: Ub };
}
var Ga = ["W200X26.6", "W200X35.9", "W250X32.7", "W250X44.8", "W310X38.7", "W310X52", "W360X44", "W360X64", "W410X60", "W460X74", "W530X85"];
function Ha(Ob) {
var Pb = U(Ob), Qb = m(), Rb = Math.max(g(Ob.P, 0), Pb.V), Sb = Math.abs(g(Ob.H, 0)), Tb = g(Ob.e, 300), Ub = b("PerfisAco", "./perfisaco.js"), Vb = null;
for (var Wb = 0; Wb < Ga.length; Wb++) {
var Xb = Ub && Ub.obter ? Ub.obter(Ga[Wb]) : null; if (!Xb) continue;
var Yb = Zb(Xb); Vb = Yb; if (Yb.ok) return Yb;
}
if (Vb) Vb.sugestao = "Consolo de perfil soldado mais alto, par de enrijecedores de apoio no consolo sob a viga (não dimensionados aqui) ou pilar com mesa mais grossa.";
return Vb || { ok: false, razao: Infinity, governante: "catálogo", tipo: "consolo", verificacoes: [], naoVerificado: [], notas: [], reforcos: [], resumo: "Catálogo de perfis não carregou." };
function Zb(_b) {
var $b = [], ac = Rb * Tb / 1000, bc = _b.bf / (2 * _b.tf), cc = (_b.d - 2 * _b.tf) / _b.tw, dc = 0.38 * Math.sqrt(n / 345), ec = 3.76 * Math.sqrt(n / 345), fc = bc <= dc && cc <= ec;
var gc = (fc ? g(_b.Zx, 0) : g(_b.Wx, 0)) * 345 / Qb.a1 / 1e6, hc = 0.6 * 345 * _b.d * _b.tw / Qb.a1 / 1000;
$b.push(P("Consolo " + _b.nome + " à flexão", o + ", 5.4.2 / Anexo G — " + (fc ? "seção compacta: Z·fy/γa1" : "seção não compacta: W·fy/γa1 (a favor)"), [O("Momento", "P·e", j(ac, 2) + " kN·m", "e = " + Tb + " mm"), O("b/2t; h/tw", "≤ 0,38√(E/fy); ≤ 3,76√(E/fy)", j(bc, 1) + "; " + j(cc, 1)), O("MRd", "", j(gc, 2) + " kN·m")], gc, ac, "kN·m"));
$b.push(P("Consolo ao cisalhamento", o + ", 5.4.3 (0,60·fy·d·tw/γa1, alma compacta)", [O("VRd", "", j(hc, 1) + " kN")], hc, Rb));
var ic = g(Ob.lnApoio, 100), jc = _b.tf + g(_b.r, 0), kc = 1.10 * (2.5 * jc + ic) * 345 * _b.tw / Qb.a1 / 1000, lc = 0.33 * _b.tw * _b.tw * (1 + 3 * (ic / _b.d) * Math.pow(_b.tw / _b.tf, 1.5)) * Math.sqrt(n * 345 * _b.tf / _b.tw) / Qb.a1 / 1000;
$b.push(P("Alma do consolo sob a viga apoiada (perto da ponta)", o + ", 5.7.3 e 5.7.4 (força a menos de d da ponta)", [O("Escoamento local", "1,10·(2,5k + ln)·fy·tw/γa1", j(kc, 1) + " kN", "ln = " + j(ic, 0) + " mm (mesa da viga apoiada)"), O("Enrugamento", "0,33·tw²·[1 + 3(ln/d)(tw/tf)^1,5]·√(E·fy·tf/tw)/γa1", j(lc, 1) + " kN")], Math.min(kc, lc), Rb));
var mc = ac * 1000 / (_b.d - _b.tf) + Sb / 2, nc = _b.bf * _b.tf * Math.min(345, Pb.fyA) / Qb.a1 / 1000;
$b.push(P("Mesas do consolo em penetração total no pilar", o + ", 6.2.5 e Tabela 8", [O("Força na mesa", "M/(d − tf) + H/2", j(mc, 1) + " kN"), O("Resistente", "bf·tf·fy/γa1", j(nc, 1) + " kN")], nc, mc));
var oc = _b.d - 2 * _b.tf, pc = Math.max(M(Math.max(_b.tw, Pb.tApoio)), 5), qc = 2 * c().soldaFilete(pc, oc, Pb.fw, Math.min(345, Pb.fyA));
$b.push(P("Alma do consolo no pilar (filete " + pc + " mm, 2 lados)", o + ", 6.2.5", [O("Resistente", "", j(qc, 1) + " kN")], qc, Rb));
var rc = [], sc = null;
if (Pb.apoio && Pb.apoio.d && Pb.face === "mesa") { var tc = ba(Pb.apoio, mc, X(Pb, { bf: _b.bf, tf: _b.tf }, { ln: _b.tf + 16 })); $b = $b.concat(tc.vs); sc = tc.enrij; if (sc) rc.push("Enrijecedores no pilar: " + sc.texto); }
var uc = T($b);
return { ok: uc.ok, razao: uc.razao, governante: uc.governante, tipo: "consolo", dimensoes: { perfil: _b.nome, e: Tb, solda: pc, enrijecedores: sc }, desenho: { perfil: _b.nome, nTotal: 0 },
resumo: "Consolo " + _b.nome + " soldado na mesa do pilar (mesas em penetração total, alma com filete " + pc + " mm)" + (rc.length ? "; " + rc.join("; ") : ""), verificacoes: $b, reforcos: rc,
notas: ["Aço do consolo ASTM A572 Gr.50."], naoVerificado: ["FADIGA da ponte rolante (NBR 8800, Anexo K): NÃO verificada — obrigatória no projeto.", "Impacto vertical e forças horizontais da ponte: valores do fabricante da ponte."] };
}
}
function Ia(Ob) {
var Pb = U(Ob), Qb = c().contravento({ d: g(Ob.d, 16), N: Math.max(Pb.Nt, Math.abs(g(Ob.N, 0))), barra: Ob.barra || { fy: 250, fu: 400 }, chapa: { fy: Pb.fy }, eletrodo: { fw: Pb.fw }, alfa: g(Ob.alfa, 0), apoio: Ob.apoio || null });
Qb.reforcos = []; Qb.naoVerificado = ["Barra frouxa à compressão (sai do modelo) — conferir o pré-tensionamento na montagem."].concat(i(Qb.avisosGeometria)); Qb.notas = Qb.notas || []; return Qb;
}
function Ja(Ob) { var Pb = c().clipTerca(Ob); Pb.reforcos = []; Pb.naoVerificado = []; Pb.notas = Pb.notas || []; return Pb; }
function Ka(Ob, Pb) {
var Qb = t();
Pb = Pb || {};
var Rb = U(Ob), Sb = m(), Tb = Ob.barra || Ob.diagonal || { forma: "L", b: 76.2, t: 6.35, A: 929, xc: 21.2 }, Ub = Math.max(Math.abs(g(Ob.N, 0)), g(Ob.Nt, 0), Rb.Nt);
var Vb = g(Tb.fy, 250), Wb = g(Tb.fu, 400), Xb = g(Tb.t, 6.35), Yb = g(Tb.b, 76), Zb = g(Tb.A, Yb * Xb), _b = Tb.forma === "chapa", $b = null, ac = null;
for (var bc = 0; bc < 3 && !$b; bc++) for (var cc = 0; cc < 8 && !$b; cc++) for (var dc = 2; dc <= 8 && !$b; dc++) {
var ec = s[cc]; if (ec < Xb * (_b ? 0.5 : 1) - 1e-9) continue;
var fc = gc(Qb[bc], ec, dc); ac = fc; if (fc.ok) $b = fc;
}
if (!$b) { ac.sugestao = "Duas linhas de parafusos, barra maior ou emenda soldada."; return ac; }
return $b;
function gc(hc, ic, jc) {
var kc = hc.d, lc = E(kc), mc = lc + 2, nc = k(x * kc), oc = k(D(kc, "laminada")), pc = [], qc = _b ? 2 : 1, rc = F(kc, Rb.fub), sc = (jc - 1) * nc;
pc.push(P("Parafusos de cada lado da emenda (" + jc + " × " + hc.id + ", " + qc + " plano" + (qc > 1 ? "s" : "") + ")", G() + ", 6.3.3.2", [O("Por parafuso", "N/" + jc, j(Ub / jc, 1) + " kN", "N = " + j(Ub, 1) + " kN"), O("Resistente", qc + "·Fv,Rd", j(qc * rc, 1) + " kN")], qc * rc, Ub / jc));
var tc = $(jc, kc, Xb, Wb, oc, nc, false), uc = $(jc, kc, qc * ic, Rb.fu, oc, nc, false);
pc.push(P("Pressão de contato (barra t = " + j(Xb, 2) + " mm; tala" + (qc > 1 ? "s 2 × " : " ") + j(ic, 1) + " mm)", o + ", 6.3.3.3", [O("Barra", "Σ 1,2·lf·t·fu/γa2 ≤ 2,4·db·t·fu/γa2", j(tc.total, 1) + " kN"), O("Tala(s)", "", j(uc.total, 1) + " kN")], Math.min(tc.total, uc.total), Ub));
var vc = Tb.forma === "chapa" ? 1 : Math.max(0.6, Math.min(0.9, 1 - g(Tb.xc, 20) / Math.max(1, sc))), wc = Zb - mc * Xb, xc = Math.min(Zb * Vb / Sb.a1, vc * wc * Wb / Sb.a2) / 1000;
pc.push(P("Barra tracionada na emenda (Ct = " + j(vc, 2) + ")", o + ", 5.2 e 5.2.5 (Ct = 1 − ec/lc entre 0,60 e 0,90; chapa: Ct = 1)", [O("Ae", "Ct·(Ag − dh·t)", j(vc * wc, 0) + " mm²"), O("Nt,Rd", "mín(Ag·fy/γa1; Ae·fu/γa2)", j(xc, 1) + " kN")], xc, Ub));
var yc = Yb, zc = qc * yc * ic * Rb.fy / Sb.a1 / 1000, Ac = qc * (yc - mc) * ic * Rb.fu / Sb.a2 / 1000;
pc.push(P("Tala" + (qc > 1 ? "s" : "") + " à tração (" + j(yc, 0) + " × " + j(ic, 1) + " mm)", o + ", 5.2 e 6.5.3", [O("Resistente", qc + "·mín(b·t·fy/γa1; (b − dh)·t·fu/γa2)", j(Math.min(zc, Ac), 1) + " kN")], Math.min(zc, Ac), Ub));
var Bc = Math.max(k(0.55 * Yb), oc), Cc = c().rasgamento({ t: Xb, fy: Vb, fu: Wb, lv: oc + sc, furosV: jc - 0.5, lt: Math.max(Yb - Bc, oc), furosT: 0.5, dh: mc, Cts: 1 });
pc.push(P("Colapso por rasgamento da barra", o + ", 6.5.6", [O("Fr,Rd", "(0,60·fu·Anv + fu·Ant)/γa2 ≤ (0,60·fy·Agv + fu·Ant)/γa2", j(Cc.Rd, 1) + " kN")], Cc.Rd, Ub));
var Dc = 2 * (sc + 2 * oc) + 10, Ec = T(pc);
return { ok: Ec.ok, razao: Ec.razao, governante: Ec.governante, tipo: Pb.cruz ? "contraventoCruz" : "emendaTracao",
dimensoes: { tala: { n: qc, b: yc, t: ic, L: Dc }, parafuso: hc.id, nPorLado: jc, Ct: vc }, desenho: null,
resumo: (Pb.cruz ? "Cruzamento em X: a diagonal interrompida emendada por " : "Emenda por ") + (qc > 1 ? "2 talas " : "tala ") + j(yc, 0) + " × " + j(Dc, 0) + " × " + j(ic, 1) + " mm, " + jc + " parafusos " + hc.id + " " + Rb.classe + " de cada lado" + (Pb.cruz ? "; a outra diagonal passa contínua com 1 parafuso no cruzamento (travamento)" : ""),
verificacoes: pc, reforcos: [], notas: Pb.cruz ? ["O parafuso do cruzamento só trava as diagonais (reduz o comprimento de flambagem fora do plano): construtivo."] : [], naoVerificado: [] };
}
}
function La(Ob) {
var Pb = U(Ob), Qb = m(), Rb = Ob.tubo || Ob.diagonal || { D: 101.6, t: 5.7, A: 1720 }, Sb = g(Rb.D, g(Rb.d, 101.6)), Tb = g(Rb.t, 5.7), Ub = g(Rb.A, Math.PI * (Sb - Tb) * Tb);
var Vb = g(Rb.fy, 290), Wb = g(Rb.fu, 415), Xb = Math.max(g(Ob.Nt, 0), g(Ob.N, 0) > 0 ? g(Ob.N, 0) : 0, Pb.Nt), Yb = Math.max(g(Ob.Nc, 0), g(Ob.N, 0) < 0 ? -g(Ob.N, 0) : 0, Pb.Nc), Zb = Math.max(Xb, Yb), _b = g(Ob.L1, 150), $b = null, ac = null;
for (var bc = 2; bc < 8 && !$b; bc++) { var cc = dc(s[bc]); ac = cc; if (cc.ok) $b = cc; }
if (!$b) ac.sugestao = "Tubo de parede mais grossa, gusset mais espesso ou chapa de reforço no fim do tubo.";
return $b || ac;
function dc(ec) {
var fc = [], gc = Math.max(M(Math.max(ec, Tb)), 5), hc = Math.max(gc, Math.floor(Tb)), ic = L(gc, Pb.fw, Math.min(Pb.fy, Vb));
var jc = Math.max(Sb, l(Zb / (4 * ic)));
while (4 * jc * ic < Zb && gc < hc) { gc++; ic = L(gc, Pb.fw, Math.min(Pb.fy, Vb)); }
jc = Math.max(Sb, l(Zb / (4 * ic)));
fc.push(P("Solda do tubo na chapa de língua (4 filetes " + gc + " mm × " + jc + " mm)", o + ", 6.2.5", [O("Resistente", "4·Lw·mín(0,60·0,707·a·fw/γw2; 0,60·a·fy/γa1)", j(4 * jc * ic, 1) + " kN")], 4 * jc * ic, Zb));
var kc = 4 * jc * 0.6 * Wb * Tb / Qb.a2 / 1000;
fc.push(P("Parede do tubo ao cisalhamento junto às soldas", o + ", 6.5.5 (ruptura: 0,60·fu·Anv/γa2)", [O("Resistente", "4·Lw·t·0,60·fu/γa2", j(kc, 1) + " kN")], kc, Zb));
var lc = jc >= 1.3 * Sb ? 1 : 1 - (Sb / Math.PI) / jc, mc = Ub - 2 * Tb * (ec + 2), nc = Math.min(Ub * Vb / Qb.a1, lc * mc * Wb / Qb.a2) / 1000;
fc.push(P("Tubo tracionado na fenda (Ct = " + j(lc, 2) + ")", o + ", 5.2.5 (tubo circular com chapa de ligação concêntrica: lc ≥ 1,3·D → Ct = 1; D ≤ lc < 1,3·D → Ct = 1 − ec/lc, ec = D/π — conferir o item)", [O("An", "Ag − 2·t·(tg + 2)", j(mc, 0) + " mm²"), O("Nt,Rd", "mín(Ag·fy/γa1; Ct·An·fu/γa2)", j(nc, 1) + " kN")], nc, Xb));
var oc = 2 * jc * Math.tan(Math.PI / 6) + ec, pc = Math.min(oc * ec * Pb.fy / Qb.a1, oc * ec * Pb.fu / Qb.a2) / 1000;
fc.push(P("Chapa de língua / gusset na largura de Whitmore", o + ", 5.2 e 6.5.3; Whitmore a 30° (" + r + ")", [O("Largura", "2·Lw·tan 30° + tg", j(oc, 0) + " mm"), O("Resistente", "", j(pc, 1) + " kN")], pc, Xb));
if (Yb > 0) { var qc = ec / Math.sqrt(12), rc = 0.65 * _b / qc / Math.PI * Math.sqrt(Pb.fy / n), sc = N(rc) * oc * ec * Pb.fy / Qb.a1 / 1000; fc.push(P("Gusset à compressão (flambagem)", p + ", 5.3 (χ); K = 0,65 (" + r + ")", [O("Nc,Rd", "χ·Lw·t·fy/γa1", j(sc, 1) + " kN")], sc, Yb)); }
var tc = T(fc);
return { ok: tc.ok, razao: tc.razao, governante: tc.governante, tipo: "gussetTubo", dimensoes: { t: ec, Lw: jc, solda: gc, Ct: lc }, desenho: null,
resumo: "Tubo Ø " + j(Sb, 1) + " fendido sobre chapa de língua " + j(ec, 1) + " mm, 4 filetes " + gc + " mm × " + jc + " mm; tampa na ponta do tubo (estanqueidade)", verificacoes: fc, reforcos: [], notas: ["A fenda do tubo passa 5 mm além da chapa e é fechada (tampa soldada) para não acumular água."], naoVerificado: ["Solda da chapa de língua no apoio: como no gusset de contraventamento (verifique a tipologia de gusset no nó)."] };
}
}
function Ma() { var Ob = f(), Pb = Ob && Ob.diametros ? Ob.diametros("parafuso") : []; return B(Pb.filter(function (Qb) { return Qb.d >= 16 - 1e-9 && Qb.d <= 30 + 1e-9; })); }
var Na = "EN 1993-1-8:2005, 6.2.4 e Tabela 6.2 (T-stub: modos 1, 2 e 3 e o caso sem alavanca 1-2 — vale o MENOR, a favor; γa1 no lugar do γM0)";
var Oa = "chapa sem efeito alavanca: AISC Steel Construction Manual, Parte 9 (t ≥ √(4·T·b'/(φ·p·Fu))) — aqui com fy e γa1 (a favor)";
function Pa(Ob, Pb, Qb, Rb, Sb, Tb, Ub, Vb) {
var Wb = m(), Xb = 0.25 * Ob * Qb * Qb * Rb / Wb.a1 / 1000, Yb = 0.25 * Pb * Qb * Qb * Rb / Wb.a1 / 1000;
Tb = Math.max(0, Math.min(Tb, 1.25 * Sb)); Sb = Math.max(Sb, 1);
var Zb = 4 * Xb / Sb, _b = (2 * Yb + Tb * Ub) / (Sb + Tb), $b = Ub, ac = 2 * Xb / Sb, bc = null, cc = null, dc;
if (Vb && Vb.Lb > 0 && Vb.As > 0) { bc = 8.8 * Math.pow(Sb, 3) * Vb.As * Math.max(1, Vb.nb || 1) / (Math.max(Ob, 1) * Math.pow(Qb, 3)); cc = Vb.Lb <= bc; }
dc = cc === true ? Math.min(Zb, _b, $b) : cc === false ? Math.min(ac, $b) : Math.min(Zb, _b, $b, ac);
var ec = dc === $b ? "modo 3: parafusos" : dc === ac && cc !== true ? "sem alavanca (1-2): escoamento da chapa" : dc === _b ? "modo 2: parafusos + chapa (com alavanca)" : "modo 1: chapa";
return { F: dc, modo: ec, F1: Zb, F2: _b, F3: $b, F12: ac, M1: Xb, M2: Yb, m: Sb, n: Tb, Lb: Vb ? Vb.Lb : null, Lbx: bc, alav: cc };
}
function Qa(Ob, Pb, Qb, Rb, Sb) {
var Tb = [O(Sb + ": comprimentos efetivos", "leff,1; leff,2", j(Pb, 0) + "; " + j(Qb, 0) + " mm", "t = " + j(Rb, 1) + " mm; m = " + j(Ob.m, 1) + " mm; n = " + j(Ob.n, 1) + " mm"),
O("Modo 1 (chapa)", "4·Mpl,1/m", j(Ob.F1, 1) + " kN"), O("Modo 2 (parafusos + chapa)", "(2·Mpl,2 + n·ΣFt,Rd)/(m + n)", j(Ob.F2, 1) + " kN"),
O("Modo 3 (parafusos)", "ΣFt,Rd", j(Ob.F3, 1) + " kN"), O("Sem alavanca (1-2)", "2·Mpl,1/m", j(Ob.F12, 1) + " kN")];
if (Ob.Lbx != null) Tb.push(O("Alavanca", "Lb* = 8,8·m³·As·nb/(Σleff,1·t³)", "Lb = " + j(Ob.Lb, 0) + " mm " + (Ob.alav ? "≤" : ">") + " Lb* = " + j(Ob.Lbx, 0) + " mm", Ob.alav ? "a alavanca se desenvolve: modos 1, 2 e 3" : "sem alavanca: modo 1-2 e modo 3"));
else Tb.push(O("Alavanca", "comprimento do parafuso não informado", "o menor dos quatro modos (a favor)"));
Tb.push(O("Governa", Ob.modo, j(Ob.F, 1) + " kN"));
return Tb;
}
function Ra(Ob, Pb, Qb) {
var Rb = e(), Sb = Rb && Rb.parafuso ? Rb.parafuso(Ob) : null; if (!Sb) return null;
var Tb = Sb.arr ? g(Sb.arr.h, 3) : 3, Ub = Pb + 2 * Tb + (g(Sb.k, 0.6 * Ob) + g(Sb.m, 0.8 * Ob)) / 2, Vb = Math.PI / 4 * h(Ob - 0.9382 * g(Sb.passo, 0.12 * Ob));
return { Lb: Ub, As: Vb, nb: Qb || 1 };
}
function Sa(Ob, Pb, Qb, Rb) {
var Sb = 0.56 * Math.sqrt(n / Rb), Tb = Math.max(Pb * Qb / Rb, Ob / Sb, 6.3), Ub = s.filter(function (Xb) { return Xb >= Tb - 1e-9; })[0] || s[s.length - 1], Vb = k(Ob / Math.tan(Math.PI / 6));
var Wb = P("Nervura da extensão (" + j(Ob, 0) + " × " + Vb + " × " + j(Ub, 1) + " mm, no plano da alma)", "AISC 358-16, 6.10 (ts ≥ tw·fyb/fys; hst/ts ≤ 0,56·√(E/fys); Lst ≥ hst/tan 30°) — AISC Design Guide 4 (2ª ed.); solda de penetração total na chapa e na mesa",
[O("Espessura mínima", "máx(tw·fyb/fys; hst/(0,56·√(E/fys)))", j(Tb, 1) + " mm", "tw = " + j(Pb, 2) + " mm; fyb = " + j(Qb, 0) + "; fys = " + j(Rb, 0) + " MPa"), O("Adotada", "comercial", j(Ub, 1) + " mm"), O("Comprimento", "hst/tan 30°", Vb + " mm")], Ub, Tb, "mm");
Wb.razao = Tb / Ub;
return { v: Wb, t: Ub, h: Ob, L: Vb };
}
function Ta(Ob, Pb, Qb, Rb, Sb, Tb, Ub, Vb, Wb, Xb) {
Xb = Xb || {};
var Yb = Math.max((Qb - Ob.tw) / 2 - 0.8 * g(Ob.r, 0), 1), Zb = (Ob.bf - Qb) / 2, _b = Math.min(Zb, Xb.eChapa > 0 ? Xb.eChapa : Zb, 1.25 * Yb), $b = [], ac = Math.PI, bc = g(Xb.d, 20);
Pb = Pb.slice().sort(function (gc, hc) { return gc - hc; });
var cc = Pb[Pb.length - 1];
var dc = [[]], ec = i(Xb.cortes).slice().sort(function (gc, hc) { return gc - hc; });
Pb.forEach(function (gc, hc) { if (hc > 0 && ec.some(function (ic) { return ic > Pb[hc - 1] && ic < gc; })) dc.push([]); dc[dc.length - 1].push(gc); });
var fc = null;
Pb.forEach(function (gc) {
var hc = Ub && gc === cc, ic = hc ? Math.min(2 * ac * Yb, ac * Yb + 2 * Vb) : 2 * ac * Yb, jc = hc ? Math.min(4 * Yb + 1.25 * Zb, 2 * Yb + 0.625 * Zb + Vb) : 4 * Yb + 1.25 * Zb;
var kc = Pa(Math.min(ic, jc), jc, Ob.tf, Tb, Yb, _b, 2 * Rb, Ra(bc, Ob.tf + g(Xb.tChapa, 0), 1)), lc = 2 * Sb / kc.F;
if (!fc || lc > fc.rz) fc = { rz: lc, ts: kc, cp: ic, nc: jc, ponta: hc };
});
$b.push(P("Mesa do pilar à flexão sob cada linha de parafusos (" + (Wb || "linha tracionada") + ")", "EN 1993-1-8:2005, Tabela 6.4 (mesa do pilar sem enrijecedor, linha isolada" + (fc.ponta ? "; linha da ponta do pilar com e1 = " + j(Vb, 0) + " mm" : "") + "); " + Na,
[O("m; e", "m = (g − tw)/2 − 0,8·r; e = (bf − g)/2", j(Yb, 1) + "; " + j(Zb, 1) + " mm")].concat(Qa(fc.ts, Math.min(fc.cp, fc.nc), fc.nc, Ob.tf, "Linha")).concat([O("Força na linha", "2·Ft", j(2 * Sb, 1) + " kN")]), fc.ts.F, 2 * Sb));
dc.forEach(function (gc) {
var hc = gc.length; if (hc < 2) return;
var ic = 0, jc = 0;
gc.forEach(function (lc, mc) {
var nc, oc;
if (mc === 0 || mc === hc - 1) { var pc = mc === 0 ? gc[1] - gc[0] : gc[hc - 1] - gc[hc - 2], qc = Ub && lc === cc; nc = qc ? Math.min(ac * Yb + pc, 2 * Vb + pc) : ac * Yb + pc; oc = qc ? Math.min(2 * Yb + 0.625 * Zb + 0.5 * pc, Vb + 0.5 * pc) : 2 * Yb + 0.625 * Zb + 0.5 * pc; }
else { var rc = (gc[mc + 1] - gc[mc - 1]) / 2; nc = 2 * rc; oc = rc; }
ic += nc; jc += oc;
});
var kc = Pa(Math.min(ic, jc), jc, Ob.tf, Tb, Yb, _b, 2 * hc * Rb, Ra(bc, Ob.tf + g(Xb.tChapa, 0), hc));
$b.push(P("Mesa do pilar à flexão sob " + hc + " linhas em grupo" + (dc.length > 1 ? " (de um lado do enrijecedor)" : ""), "EN 1993-1-8:2005, Tabela 6.4 (linhas como parte de um grupo: Σleff)" + (dc.length > 1 ? " e Tabela 6.5 (o grupo não atravessa o enrijecedor)" : "") + "; " + Na,
Qa(kc, Math.min(ic, jc), jc, Ob.tf, "Grupo").concat([O("Força no grupo", 2 * hc + "·Ft", j(2 * hc * Sb, 1) + " kN")]), kc.F, 2 * hc * Sb));
});
return $b;
}
function Ua(Ob) { var Pb = i(Ob && Ob.verificacoes).filter(function (Qb) { return /^Parafusos à tração/.test(Qb.nome); })[0]; return Pb ? { Ft: g(Pb.solicitante, 0), ftr: g(Pb.resistencia, 0) } : null; }
function Va(Ob, Pb) {
Pb = Pb || {};
var Qb = U(Ob), Rb = m(), Sb = Qb.viga, Tb = Qb.apoio && Qb.apoio.d && Qb.apoio.bf ? Qb.apoio : null, Ub = !!Ob.topoPilar, Vb = null, Wb = null;
var Xb = { id: Qb.acoId, fy: Qb.fy, fu: Qb.fu }, Yb = [Xb]; if (Xb.fy < 345) Yb.push({ id: "ASTM A572 Gr.50", fy: 345, fu: 450 });
if (!(g(Sb.d, 0) > 0 && g(Sb.bf, 0) > 0 && g(Sb.tf, 0) > 0)) return { ok: false, razao: Infinity, governante: "viga sem perfil I", tipo: "chapaExt8", verificacoes: [], naoVerificado: [], notas: [], reforcos: [], resumo: "A chapa de extremidade de 8 parafusos por mesa pede viga de perfil I." };
for (var Zb = 0; Zb < Yb.length && !Vb; Zb++) {
var _b = [];
var $b = V(Ma(), Qb), ac = W(Qb) ? [W(Qb)] : s.slice(3);
for (var bc = 0; bc < $b.length; bc++) for (var cc = 0; cc < ac.length; cc++) { var dc = ec($b[bc], ac[cc], Yb[Zb]); if (!dc) break; Wb = dc; if (dc.ok) { _b.push(dc); break; } }
Vb = _b.filter(function (fc) { return fc.dimensoes.t <= Math.max(1.25 * fc.dimensoes.d, 16); })[0] || _b.slice().sort(function (fc, gc) { return fc.dimensoes.t - gc.dimensoes.t; })[0] || null;
if (Vb && Zb > 0) Vb.notas.push("Chapa em " + Yb[Zb].id + ": em " + Xb.id + " nenhum arranjo passa.");
}
if (!Vb) {
if (!Wb) return { ok: false, razao: Infinity, governante: "altura da viga", tipo: "chapaExt8", verificacoes: [], naoVerificado: [], notas: [], reforcos: [], resumo: "A viga (d = " + j(Sb.d, 0) + " mm) é baixa para 2 linhas de parafusos dentro de cada mesa.", sugestao: "Chapa estendida de 4 parafusos por mesa (4E) ou mísula." };
Wb.sugestao = "Mísula, viga mais alta ou ligação soldada com enrijecedores."; return ka(Wb, Qb);
}
return ka(Vb, Qb);
function ec(fc, gc, hc) {
var ic = fc.d, jc = E(ic), kc = jc + 2, lc = hc.fy, mc = hc.fu, nc = [], oc = [];
var pc = Math.max(k(D(ic, Qb.bordaChapa)), 26), qc = k(x * ic), rc = Math.max(k(1.5 * ic), pc), sc = Math.max(35, ic + 8), tc = rc + qc + pc;
var uc = Sb.d - 2 * Sb.tf - 2 * (sc + qc); if (uc < qc - 1e-6) return null;
var vc = Tb ? D(ic, "laminada") : 0, wc = Math.max(k(3 * ic), k(Sb.tw + 20 + 2 * ic), Tb ? k(Tb.tw + 2 * g(Tb.r, 0) + 2.2 * ic) : 0), xc = Tb ? Math.floor((Tb.bf - 2 * vc) / 5) * 5 : Infinity;
var yc = Math.min(Math.max(wc, k(0.6 * Sb.bf)), Math.max(wc, xc)), zc = Math.max(Sb.bf, yc + 2 * k(D(ic, Qb.bordaChapa)));
var Ac = Sb.d - Sb.tf / 2 + rc + qc, Bc = Sb.d - Sb.tf / 2 + rc, Cc = Sb.d - 1.5 * Sb.tf - sc, Dc = Cc - qc, Ec = Ac + Bc + Cc + Dc;
var Fc = J(ic, Qb.fub), Gc = F(ic, Qb.fub), Hc = 0, Ic = 0, Jc = 0, Kc = 0, Lc = 0, Mc = 0, Nc = {};
Qb.esf.forEach(function (ld) {
var md = Math.abs(g(ld.M, 0)), nd = Math.abs(g(ld.V, 0)), od = g(ld.N, 0), pd = md * 1000 / (2 * Ec) + Math.max(0, od) / 16, qd = nd / 8, rd = h(pd / Fc) + h(nd / 8 / Gc);
if (pd > Hc) { Hc = pd; Nc.T = ld.comb; } if (qd > Ic) { Ic = qd; Nc.V = ld.comb; } if (rd > Jc) { Jc = rd; Nc.i = ld.comb; }
Kc = Math.max(Kc, md * 1000 / (Sb.d - Sb.tf) + Math.max(0, od) / 2); Lc = Math.max(Lc, nd); Mc = Math.max(Mc, md);
});
nc.push(P("Parafusos à tração (8 junto da mesa tracionada: 4 linhas de 2, " + fc.id + " " + Qb.classe + ")", o + ", 6.3.3.1; distribuição plástica M = 2·Ft·(h1 + h2 + h3 + h4) — AISC Design Guide 4 (2ª ed.) e AISC 358-16, 6.8 (chapa espessa, sem alavanca)",
[O("Braços (do centro da mesa comprimida)", "h1 = d − tf/2 + pfo + pb; h2 = d − tf/2 + pfo; h3 = d − 1,5·tf − pfi; h4 = h3 − pb", j(Ac, 0) + "; " + j(Bc, 0) + "; " + j(Cc, 0) + "; " + j(Dc, 0) + " mm", "pfo = " + rc + "; pfi = " + sc + "; pb = " + qc + " mm"),
O("Ft,Sd por parafuso", "M/(2·Σh) + N/16", j(Hc, 1) + " kN", Z(Nc.T)), O("Ft,Rd", "0,75·Ab·fub/γa2", j(Fc, 1) + " kN")], Fc, Hc));
nc.push(P("Parafusos ao cisalhamento (os 8 da mesa comprimida)", G() + ", 6.3.3.2 (Fv,Rd = " + H() + "·Ab·fub/γa2) — a cortante só nos parafusos do lado comprimido (AISC Design Guide 4; a favor)", [O("Fv,Sd", "V/8", j(Ic, 1) + " kN", Z(Nc.V)), O("Fv,Rd", "", j(Gc, 1) + " kN")], Gc, Ic));
nc.push(P("Tração + cisalhamento nos parafusos tracionados", o + ", 6.3.3.4 (com Fv = V/8 em cada parafuso tracionado: a cortante que o lado comprimido levaria — a favor, e vale para o momento nos dois sentidos)", [O("(Ft/FtRd)² + (Fv/FvRd)²", "Fv = V/8", j(Jc, 3), Z(Nc.i))], 1, Jc, ""));
var Oc = K(ic, gc, mc, pc - jc / 2), Pc = K(ic, gc, mc, qc - jc), Qc = Tb ? K(ic, Tb.tf, Qb.fuA, Infinity) : Oc, Rc = Math.min(Oc, Pc, Qc);
nc.push(P("Pressão de contato (chapa t = " + j(gc, 1) + " mm" + (Tb ? "; mesa do pilar tf = " + j(Tb.tf, 1) + " mm" : "") + ")", o + ", 6.3.3.3",
[O("Chapa: furo da ponta", "1,2·lf·t·fu/γa2 ≤ 2,4·db·t·fu/γa2, lf = eP − dh/2", j(Oc, 1) + " kN"), O("Chapa: entre furos", "lf = pb − dh", j(Pc, 1) + " kN"), O("Mesa do pilar", "2,4·db·tf·fu/γa2", j(Qc, 1) + " kN"), O("Fv,Sd", "V/8", j(Ic, 1) + " kN")], Rc, Ic));
var Sc = c().rasgamento({ t: gc, fy: lc, fu: mc, lv: 2 * (pc + qc), furosV: 3, lt: Math.min(yc, zc - yc), furosT: 1, dh: kc, Cts: 1 });
nc.push(P("Colapso por rasgamento da extensão comprimida (4 parafusos)", o + ", 6.5.6", [O("Áreas", "Agv = 2·(eP + pb)·t; Ant = (mín(g; bp − g) − dh)·t", "Agv " + j(Sc.Agv, 0) + "; Anv " + j(Sc.Anv, 0) + "; Ant " + j(Sc.Ant, 0) + " mm²"), O("Fr,Rd", "(0,60·fu·Anv + fu·Ant)/γa2 ≤ (0,60·fy·Agv + fu·Ant)/γa2", j(Sc.Rd, 1) + " kN"), O("Força nos 4", "4·V/8", j(4 * Ic, 1) + " kN")], Sc.Rd, 4 * Ic));
if (Tb) nc.push(Q("furos na mesa do pilar", (Tb.bf - yc) / 2, ic, "laminada"));
nc.push(Q("furos da chapa (lateral)", (zc - yc) / 2, ic, Qb.bordaChapa));
nc.push(Q("furos da chapa (ponta da extensão)", pc, ic, Qb.bordaChapa));
var Tc = (zc - Sb.tw) / 2, Uc = gc * gc * lc / 4 / Rb.a1, Vc = rc - ic / 2, Wc = rc + qc - ic / 2, Xc = sc - ic / 2, Yc = sc + qc - ic / 2;
var Zc = Hc * 1000 * (Vc + Wc) / Tc, _c = Hc * 1000 * (Xc + Yc) / Tc;
nc.push(P("Chapa à flexão na extensão (as 2 linhas de fora da mesa)", Oa + "; a raiz da mesa leva o momento das duas linhas; a nervura não é contada (a favor); a " + p + " mudou o método da chapa (conferir)",
[O("Braços", "b' = pfo − db/2; pfo + pb − db/2", j(Vc, 0) + "; " + j(Wc, 0) + " mm"), O("Largura por parafuso", "p = (bp − tw)/2", j(Tc, 0) + " mm"), O("Momento por mm na raiz", "Ft·(b'1 + b'2)/p", j(Zc / 1000, 2) + " kN·m/m"), O("Resistente por mm", "t²·fy/(4·γa1)", j(Uc / 1000, 2) + " kN·m/m")], Uc / 1000, Zc / 1000, "kN·m/m"));
nc.push(P("Chapa à flexão dentro da mesa (as 2 linhas de dentro)", Oa + "; sem contar o apoio da alma (a favor)",
[O("Braços", "b' = pfi − db/2; pfi + pb − db/2", j(Xc, 0) + "; " + j(Yc, 0) + " mm"), O("Momento por mm na raiz", "Ft·(b'1 + b'2)/p", j(_c / 1000, 2) + " kN·m/m"), O("Resistente por mm", "t²·fy/(4·γa1)", j(Uc / 1000, 2) + " kN·m/m")], Uc / 1000, _c / 1000, "kN·m/m"));
var $c = Sa(tc, Sb.tw, Qb.fyV, lc); nc.push($c.v);
var ad = Sb.bf * Sb.tf * Math.min(lc, Qb.fyV) / Rb.a1 / 1000;
nc.push(P("Solda das mesas na chapa (penetração total)", o + ", 6.2.5 e Tabela 8 (metal-base)", [O("Força na mesa", "M/(d − tf) + N/2", j(Kc, 1) + " kN"), O("Resistente", "bf·tf·fy/γa1", j(ad, 1) + " kN")], ad, Kc));
var bd = Math.max(M(Math.max(gc, Sb.tw)), 5), cd = c().soldaFilete(bd, 2 * (Sb.d - 2 * Sb.tf), Qb.fw, Math.min(lc, Qb.fyV));
nc.push(P("Solda da alma da viga na chapa (filete " + bd + " mm nos dois lados)", o + ", 6.2.5", [O("Resistente", "2·mín(0,60·0,707·a·L·fw/γw2; 0,60·a·L·fy/γa1)", j(cd, 1) + " kN")], cd, Lc));
var dd = [], ed = null, fd = null;
if (Tb && Qb.face === "mesa") {
var gd = Math.max(M(Math.max(gc, Sb.tf)), 6), hd = ba(Tb, Kc, X(Qb, Sb, { perto: Ub, ln: Sb.tf + 2 * gd + 2 * gc }));
nc = nc.concat(hd.vs); ed = hd.enrij; if (ed) dd.push("Enrijecedores de continuidade: " + ed.texto);
nc = nc.concat(Ta(Tb, [Sb.d / 2 - Sb.tf - sc - qc, Sb.d / 2 - Sb.tf - sc, Sb.d / 2 + rc, Sb.d / 2 + rc + qc], yc, Fc, Hc, Qb.fyA, Ub, pc, "4 linhas junto da mesa tracionada", { d: ic, tChapa: gc, eChapa: (zc - yc) / 2, cortes: ed ? [Sb.d / 2 - Sb.tf / 2] : [] }));
var id = ca(Tb, Mc * 1000 / (Sb.d - Sb.tf), Qb.fyA, Y(Qb)); nc = nc.concat(id.vs); oc = oc.concat(id.nv); fd = id.reforco; if (fd) dd.push(fd.texto);
}
var jd = T(nc), kd = [Sb.d / 2 + rc + qc, Sb.d / 2 + rc, Sb.d / 2 - Sb.tf - sc, Sb.d / 2 - Sb.tf - sc - qc];
kd = kd.concat(kd.map(function (ld) { return -ld; }));
return { ok: jd.ok, razao: jd.razao, governante: jd.governante, tipo: "chapaExt8",
dimensoes: { t: gc, largura: zc, altura: Sb.d + 2 * tc, aco: hc.id, parafuso: fc.id, d: ic, classe: Qb.classe, n: 16, nTracao: 8, gage: yc, ext: tc, borda: pc, pfo: rc, pfi: sc, pb: qc,
nervura: { h: $c.h, L: $c.L, t: $c.t }, soldaMesa: "penetração total", soldaAlma: bd, enrijecedores: ed, reforcoAlma: fd },
desenho: { t: gc / 1000, parafuso: fc.id, classe: /8\.8/.test(Qb.classe) ? "8.8" : "A325", ext: tc / 1000, gage: yc / 1000, largura: zc / 1000, zs: kd.map(function (ld) { return ld / 1000; }), nervura: { h: $c.h / 1000, L: $c.L / 1000, t: $c.t / 1000, ambas: true }, nTotal: 16, enrijecedores: ed ? { t: ed.t / 1000 } : null },
resumo: "Chapa estendida 8 parafusos por mesa " + j(zc, 0) + " × " + j(Sb.d + 2 * tc, 0) + " × " + j(gc, 1) + " mm (" + hc.id + "), 16 parafusos " + fc.id + " " + Qb.classe + " (4 linhas de 2 junto de cada mesa, gage " + yc + " mm); nervuras " + j($c.h, 0) + " × " + $c.L + " × " + j($c.t, 1) + " mm; mesas em penetração total" + (dd.length ? "; " + dd.join("; ") : ""),
verificacoes: nc, reforcos: dd, notas: ["8ES: as nervuras da extensão vão no plano da alma, soldadas na mesa e na chapa (penetração total). Momento nos dois sentidos (a chapa é simétrica)."],
naoVerificado: oc.concat(["Rigidez da ligação: tratada como rígida (classificação não calculada)."]) };
}
}
function Wa(Ob) {
var Pb = U(Ob), Qb = la(Ob), Rb = Qb.dimensoes || {};
var Sb = Sa(g(Rb.ext, 0), g(Pb.viga.tw, 6), Pb.fyV, Math.max(g(Pb.fy, 250), Rb.aco === "ASTM A572 Gr.50" ? 345 : 0));
Qb.verificacoes = i(Qb.verificacoes).concat([Sb.v]); var Tb = T(Qb.verificacoes); Qb.ok = Tb.ok; Qb.razao = Tb.razao; Qb.governante = Tb.governante;
Qb.tipo = "chapaExt4ES"; Rb.nervura = { h: Sb.h, L: Sb.L, t: Sb.t };
Qb.desenho = Qb.desenho || {}; Qb.desenho.nervura = { h: Sb.h / 1000, L: Sb.L / 1000, t: Sb.t / 1000, ambas: true };
Qb.resumo = String(Qb.resumo || "").replace(/^Joelho/, "Chapa estendida 4 parafusos por mesa com nervura") + "; nervuras " + j(Sb.h, 0) + " × " + Sb.L + " × " + j(Sb.t, 1) + " mm";
Qb.notas = i(Qb.notas).concat(["4ES: a nervura reduz a deformação da extensão; o cálculo da chapa NÃO a conta (a favor)."]);
return Qb;
}
var Xa = ["L127X127X12.7", "L152X152X12.7", "L152X152X15.9", "L152X152X19", "L203X203X19", "L203X203X25.4"];
function Ya(Ob) { var Pb = b("PerfisAco", "./perfisaco.js"), Qb = Pb && Pb.paraPerfil ? Pb.paraPerfil(Ob) : null; return Qb && Qb.forma === "L" ? { cat: Ob, a: Qb.a * 1000, b: Qb.b * 1000, t: Qb.t * 1000, r: g(Qb.r, 0) * 1000 } : null; }
function Za(Ob) {
var Pb = U(Ob), Qb = m(), Rb = Pb.viga, Sb = Pb.apoio && Pb.apoio.d && Pb.apoio.bf ? Pb.apoio : null, Tb = !!Ob.topoPilar, Ub = null, Vb = null;
if (!(g(Rb.d, 0) > 0 && g(Rb.bf, 0) > 0)) return { ok: false, razao: Infinity, governante: "viga sem perfil I", tipo: "cantTopoAssento", verificacoes: [], naoVerificado: [], notas: [], reforcos: [], resumo: "Cantoneiras de topo e assento: viga de perfil I." };
var Wb = Pb.forcar.cat ? [Pb.forcar.cat] : Xa, Xb = V(t(), Pb), Yb = Pb.forcar.linhas > 0 ? [g(Pb.forcar.linhas, 1)] : [1, 2, 3];
for (var Zb = 0; Zb < Wb.length && !Ub; Zb++) {
var _b = Ya(Wb[Zb]); if (!_b) continue;
for (var $b = 0; $b < Xb.length && !Ub; $b++) for (var ac = 0; ac < Yb.length && !Ub; ac++) for (var bc = 0; bc < 2 && !Ub; bc++) { var cc = Yb[ac], dc = gc(_b, Xb[$b], cc, bc); if (!dc) continue; Vb = dc; if (dc.ok) Ub = dc; }
}
var ec = Ub || Vb;
if (!ec) return { ok: false, razao: Infinity, governante: "geometria", tipo: "cantTopoAssento", verificacoes: [], naoVerificado: [], notas: [], reforcos: [], resumo: "Nenhuma cantoneira do catálogo cabe na viga e no pilar.", sugestao: "Chapa de extremidade estendida." };
if (!Ub) ec.sugestao = "Cantoneira mais grossa, mais parafusos ou chapa de extremidade estendida.";
if (Pb.face === "alma") ec.bloqueante = i(ec.bloqueante).concat(["cantoneiras de topo e assento (semirrígida) na ALMA do pilar: a alma flete fora do plano — não verificado"]);
var fc = ja(Pb); if (fc) ec.bloqueante = i(ec.bloqueante).concat([fc]);
return ec;
function gc(hc, ic, jc, kc) {
var lc = ic.d, mc = E(lc), nc = mc + 2, oc = k(x * lc), pc = D(lc, "laminada"), qc = D(lc, "serra"), rc = hc.t, sc = hc.r, tc = [], uc = [];
var vc = k(rc + sc + 0.93 * lc), wc = k(Math.max(w + qc, rc + sc + 0.93 * lc)), xc = hc.b - vc, yc = hc.a - wc - (jc - 1) * oc;
if (xc < pc - 1e-6 || yc < pc - 1e-6) return null;
var zc = Math.max(3 * lc, g(Rb.tw, 6) + 2 * g(Rb.r, 0) + 1.85 * lc), Ac = k(zc), Bc = k(Math.max(3 * lc, Sb ? Sb.tw + 2 * g(Sb.r, 0) + 1.85 * lc : 0));
if ((Rb.bf - Ac) / 2 < pc && (Rb.bf - Math.ceil(zc)) / 2 >= pc) Ac = Math.ceil(zc);
var Cc = l(Math.max(Rb.bf + 20, Math.max(Ac, Bc) + 2 * qc)), Dc = Sb ? Math.floor(Sb.bf / 10) * 10 : Cc;
if (kc === 1 && !(Dc > Cc)) return null;
var Ec = kc === 1 ? Dc : Cc;
var Fc = J(lc, Pb.fub), Gc = F(lc, Pb.fub), Hc = Rb.d + vc + rc / 2, Ic = 0, Jc = 0, Kc = 0, Lc = 0, Mc = {};
Pb.esf.forEach(function (nd) { var od = Math.abs(g(nd.M, 0)), pd = g(nd.N, 0), qd = od * 1000 / Hc + Math.max(0, pd) / 2, rd = od * 1000 / Hc + Math.max(0, -pd) / 2; if (qd > Ic) { Ic = qd; Mc.T = nd.comb; } if (rd > Jc) Jc = rd; Kc = Math.max(Kc, Math.abs(g(nd.V, 0))); Lc = Math.max(Lc, od); });
var Nc = Pa(0.5 * Ec, 0.5 * Ec, rc, Pb.fy, vc - rc / 2, xc, 2 * Fc, Ra(lc, rc + (Sb ? Sb.tf : rc), 1));
tc.push(P("Cantoneira de topo " + hc.cat + " × " + Ec + " mm: aba vertical à flexão + parafusos tracionados (2 × " + ic.id + ")", Na + "; cantoneira de mesa: leff = 0,5·ba (EN 1993-1-8, 6.2.6.6); m = gv − ta/2 (a favor); braço z da 6.2.7 / Figura 6.15",
[O("Braço do binário", "z = d + gv + ta/2 (centro da compressão na meia espessura da aba de assento)", j(Hc, 0) + " mm", "gv = " + vc + " mm"), O("Tração na de topo", "T = M/z + N/2", j(Ic, 1) + " kN", Z(Mc.T)), O("Compressão na de assento", "C = M/z + Nc/2", j(Jc, 1) + " kN")].concat(Qa(Nc, 0.5 * Ec, 0.5 * Ec, rc, "Aba vertical")), Nc.F, Ic));
if (Sb && Pb.face === "mesa") {
var Oc = (Bc - Sb.tw) / 2 - 0.8 * g(Sb.r, 0), Pc = (Sb.bf - Bc) / 2, Qc = pc, Rc = Tb ? Math.min(2 * Math.PI * Oc, Math.PI * Oc + 2 * Qc) : 2 * Math.PI * Oc, Sc = Tb ? Math.min(4 * Oc + 1.25 * Pc, 2 * Oc + 0.625 * Pc + Qc) : 4 * Oc + 1.25 * Pc;
var Tc = Pa(Math.min(Rc, Sc), Sc, Sb.tf, Pb.fyA, Oc, Math.min(Pc, (Ec - Bc) / 2), 2 * Fc, Ra(lc, Sb.tf + rc, 1));
tc.push(P("Mesa do pilar à flexão sob os parafusos da de topo", "EN 1993-1-8:2005, Tabela 6.4 (mesa do pilar sem enrijecedor, linha isolada" + (Tb ? ", linha de ponta com e1 = " + j(Qc, 0) + " mm até o topo — a favor" : "") + "); " + Na, Qa(Tc, Math.min(Rc, Sc), Sc, Sb.tf, "Mesa do pilar"), Tc.F, Ic));
tc.push(Q("furos na mesa do pilar", Pc, lc, "laminada"));
}
tc.push(P("Parafusos na mesa da viga (de topo: " + 2 * jc + " × " + ic.id + ", 1 plano)", G() + ", 6.3.3.2", [O("Por parafuso", "T/" + 2 * jc, j(Ic / (2 * jc), 1) + " kN"), O("Fv,Rd", H() + "·Ab·fub/γa2", j(Gc, 1) + " kN")], Gc, Ic / (2 * jc)));
var Uc = $(jc, lc, rc, Pb.fu, yc, oc, false), Vc = $(jc, lc, Rb.tf, Pb.fuV, wc - w, oc, false);
tc.push(P("Pressão de contato (aba da de topo t = " + j(rc, 1) + " mm e mesa da viga tf = " + j(Rb.tf, 1) + " mm)", o + ", 6.3.3.3", [O("Aba: 2 colunas (borda da ponta da aba)", "Σ 1,2·lf·t·fu/γa2 ≤ 2,4·db·t·fu/γa2", j(2 * Uc.total, 1) + " kN"), O("Mesa da viga: 2 colunas (borda da ponta da viga)", "", j(2 * Vc.total, 1) + " kN")], Math.min(2 * Uc.total, 2 * Vc.total), Ic));
var Wc = c().rasgamento({ t: Rb.tf, fy: Pb.fyV, fu: Pb.fuV, lv: 2 * ((jc - 1) * oc + wc - w), furosV: 2 * (jc - 0.5), lt: Rb.bf - Ac, furosT: 1, dh: nc, Cts: 1 });
tc.push(P("Colapso por rasgamento da mesa da viga", o + ", 6.5.6", [O("Fr,Rd", "(0,60·fu·Anv + fu·Ant)/γa2 ≤ (0,60·fy·Agv + fu·Ant)/γa2", j(Wc.Rd, 1) + " kN")], Wc.Rd, Ic));
var Xc = Math.min(c().rasgamento({ t: rc, fy: Pb.fy, fu: Pb.fu, lv: 2 * ((jc - 1) * oc + yc), furosV: 2 * (jc - 0.5), lt: Ec - Ac, furosT: 1, dh: nc, Cts: 1 }).Rd, c().rasgamento({ t: rc, fy: Pb.fy, fu: Pb.fu, lv: 2 * ((jc - 1) * oc + yc), furosV: 2 * (jc - 0.5), lt: Ac, furosT: 1, dh: nc, Cts: 1 }).Rd);
tc.push(P("Colapso por rasgamento da aba horizontal da de topo", o + ", 6.5.6 (blocos de fora ou entre as colunas — o menor)", [O("Fr,Rd", "", j(Xc, 1) + " kN")], Xc, Ic));
var Yc = Math.min(Ec * rc * Pb.fy / Qb.a1, (Ec - 2 * nc) * rc * Pb.fu / Qb.a2) / 1000, Zc = Math.min(Rb.bf * Rb.tf * Pb.fyV / Qb.a1, (Rb.bf - 2 * nc) * Rb.tf * Pb.fuV / Qb.a2) / 1000;
tc.push(P("Aba horizontal da de topo à tração", o + ", 5.2 e 6.5.3 (área bruta e líquida)", [O("Resistente", "mín(ba·t·fy/γa1; (ba − 2·dh)·t·fu/γa2)", j(Yc, 1) + " kN")], Yc, Ic));
tc.push(P("Mesa da viga na seção dos furos (tração da de topo)", o + ", 5.2 e 6.5.3", [O("Resistente", "mín(bf·tf·fy/γa1; (bf − 2·dh)·tf·fu/γa2)", j(Zc, 1) + " kN")], Zc, Ic));
tc.push(Q("aba vertical da de topo (borda de cima)", xc, lc, "laminada"));
tc.push(Q("ponta da aba horizontal", yc, lc, "laminada"));
tc.push(Q("pontas da cantoneira (serradas)", (Ec - Math.max(Ac, Bc)) / 2, lc, "serra"));
tc.push(Q("ponta da viga (serrada)", wc - w, lc, "serra"));
tc.push(Q("furos na mesa da viga", (Rb.bf - Ac) / 2, lc, "laminada"));
var _c = $(jc, lc, rc, Pb.fu, wc - rc - sc, oc, false), $c = $(jc, lc, Rb.tf, Pb.fuV, 0, oc, true);
tc.push(P("Parafusos na mesa de baixo (assento: " + 2 * jc + " × " + ic.id + ") sob a compressão", G() + ", 6.3.3.2 e " + o + ", 6.3.3.3", [O("Por parafuso", "C/" + 2 * jc, j(Jc / (2 * jc), 1) + " kN"), O("Fv,Rd", "", j(Gc, 1) + " kN"), O("Pressão de contato: aba / mesa", "a borda é a aba vertical (a favor)", j(2 * _c.total, 1) + " / " + j(2 * $c.total, 1) + " kN")], Math.min(Gc, 2 * _c.total / (2 * jc), 2 * $c.total / (2 * jc)), Jc / (2 * jc)));
var ad = Rb.bf * Rb.tf * Pb.fyV / Qb.a1 / 1000;
tc.push(P("Mesa comprimida da viga", "EN 1993-1-8:2005, 6.2.6.7 (mesa da viga à compressão) — bf·tf·fy/γa1", [O("Resistente", "bf·tf·fy/γa1", j(ad, 1) + " kN")], ad, Jc));
var bd = ha(Ob, { catFixo: { cat: hc.cat, a: hc.a, t: hc.t }, La: Ec, pf: ic, gx: Bc });
i(bd.verificacoes).forEach(function (nd) { nd.nome = "Assento (cortante): " + nd.nome; tc.push(nd); });
var cd = g(bd.dimensoes && bd.dimensoes.n, 2);
var dd = Kc / cd, ed = Math.sqrt(Math.max(0, 1 - h(dd / Gc))), fd = Pa(0.5 * Ec, 0.5 * Ec, rc, Pb.fy, vc - rc / 2, xc, 2 * Fc * ed, Ra(lc, rc + (Sb ? Sb.tf : rc), 1));
tc.push(P("Momento invertido: a de assento tracionada com a cortante (aba vertical + parafusos no pilar)", Na + "; Ft,Rd reduzido pela interação tração + cisalhamento (" + o + ", 6.3.3.4)",
[O("Cortante por parafuso do assento", "V/" + cd, j(dd, 1) + " kN", "Fv,Rd = " + j(Gc, 1) + " kN"), O("Ft,Rd reduzido", "Ft,Rd·√(1 − (Fv/Fv,Rd)²)", j(Fc * ed, 1) + " kN")].concat(Qa(fd, 0.5 * Ec, 0.5 * Ec, rc, "Aba vertical do assento")), fd.F, Ic));
if (Sb && Pb.face === "mesa") {
var gd = Pa(Math.min(Rc, Sc), Sc, Sb.tf, Pb.fyA, Oc, Math.min(Pc, (Ec - Bc) / 2), 2 * Fc * ed, Ra(lc, Sb.tf + rc, 1));
tc.push(P("Momento invertido: a mesa do pilar sob os parafusos do assento (com a cortante)", "EN 1993-1-8:2005, Tabela 6.4; Ft,Rd reduzido pela interação (" + o + ", 6.3.3.4)", Qa(gd, Math.min(Rc, Sc), Sc, Sb.tf, "Mesa do pilar"), gd.F, Ic));
}
uc = uc.concat(i(bd.naoVerificado));
var hd = [], id = null, jd = null;
if (Sb && Pb.face === "mesa") {
var kd = ba(Sb, Math.max(Ic, Jc), X(Pb, { bf: Ec, tf: rc }, { perto: Tb, ln: rc }));
tc = tc.concat(kd.vs); id = kd.enrij; if (id) hd.push("Enrijecedores de continuidade: " + id.texto);
var ld = ca(Sb, Math.max(Ic, Jc), Pb.fyA, Y(Pb)); tc = tc.concat(ld.vs); uc = uc.concat(ld.nv); jd = ld.reforco; if (jd) hd.push(jd.texto);
}
var md = T(tc);
return { ok: md.ok, razao: md.razao, governante: md.governante, tipo: "cantTopoAssento",
dimensoes: { cat: hc.cat, comprimento: Ec, parafuso: ic.id, classe: Pb.classe, linhasViga: jc, gv: vc, gh: wc, gx: Ac, gxPilar: Bc, z: Hc, ext: Math.ceil(hc.b), nAssentoPilar: cd, nTotal: cd + 2 + 4 * jc, enrijecedores: id, reforcoAlma: jd },
desenho: { cat: hc.cat, catTopo: hc.cat, comprimento: Ec / 1000, parafuso: ic.id, parafusos: cd, linhasViga: jc, gx: Ac / 1000, gxPilar: Bc / 1000, gh: wc / 1000, gv: vc / 1000, passoViga: oc / 1000, nTotal: cd + 2 + 4 * jc, enrijecedores: id ? { t: id.t / 1000 } : null },
resumo: "Cantoneiras de topo e assento " + hc.cat + " × " + Ec + " mm (semirrígida): " + 2 * jc + " parafusos " + ic.id + " " + Pb.classe + " em cada mesa da viga e 2 no pilar em cada cantoneira (braço z = " + j(Hc, 0) + " mm)" + (hd.length ? "; " + hd.join("; ") : ""),
verificacoes: tc, reforcos: hd,
notas: ["Semirrígida: a cantoneira de topo transmite o momento M = T·z; a de assento leva a cortante e a compressão.", "A cantoneira de topo sobe " + Math.ceil(hc.b) + " mm acima da viga: no topo do pilar, o pilar tem de continuar acima da viga."],
naoVerificado: uc.concat(["Rigidez rotacional da ligação semirrígida: NÃO calculada — o cálculo da estrutura trata o nó como RÍGIDO (o momento aqui é o desse cálculo); a viga deve ser conferida também como biapoiada (a envoltória rígido/rotulado não é feita)."]) };
}
}
function _a(Ob) {
Ob = Ob || {};
var Pb = String(Ob.forma || ""), Qb = /ret/.test(Pb) || (g(Ob.b, 0) > 0 && !/circ/.test(Pb));
var Rb = g(Ob.d, g(Ob.D, 0)), Sb = g(Ob.b, Rb), Tb = g(Ob.h, g(Ob.d, Sb));
return { rhs: Qb, D: Qb ? null : Rb, b0: Qb ? Sb : Rb, h0: Qb ? Tb : Rb, t0: g(Ob.t, g(Ob.tdes, 0)), A: g(Ob.A, 0), W: g(Ob.Wx, 0) };
}
function $a(Ob) { var Pb = String((Ob && Ob.forma) || ""); return /tubo|circ/.test(Pb) || (!(g(Ob && Ob.bf, 0) > 0) && g(Ob && Ob.t, 0) > 0 && g(Ob && Ob.d, 0) > 0); }
function ab(Ob, Pb, Qb, Rb) {
var Sb = null;
if (!$a(Ob)) Sb = "o apoio não é tubo (" + ((Ob && (Ob.nome || Ob.forma)) || "sem perfil") + "): a " + Qb + " é para pilar tubular — no pilar de perfil I use a chapa simples comum";
else if (Pb.rhs ? !(Pb.b0 > 0 && Pb.h0 > 0) : !(Pb.D > 0)) Sb = "as dimensões do tubo (" + (Pb.rhs ? "b e h" : "diâmetro") + ") não foram informadas";
else if (!(Pb.t0 > 0)) Sb = "a espessura da parede do tubo (t) não foi informada";
if (!Sb) return null;
return { ok: false, razao: Infinity, governante: "INCOMPLETO: " + Sb, tipo: Rb, verificacoes: [], naoVerificado: [], notas: [], reforcos: [], bloqueante: ["INCOMPLETO: " + Sb], resumo: "INCOMPLETO — " + Sb + "." };
}
function bb(Ob) {
var Pb = [];
if (!Ob.rhs) { var Qb = Ob.D / Ob.t0; if (Qb > 50 || Qb < 10) Pb.push("tubo circular com d0/t0 = " + j(Qb, 1) + " fora da faixa 10 ≤ d0/t0 ≤ 50 da EN 1993-1-8:2005, Tabela 7.1 — a parede não está verificada"); }
else { var Rb = Ob.b0 / Ob.t0, Sb = Ob.h0 / Ob.t0; if (Rb > 35 || Sb > 35) Pb.push("tubo retangular com b0/t0 = " + j(Rb, 1) + " e h0/t0 = " + j(Sb, 1) + " (limite 35 da EN 1993-1-8:2005, Tabela 7.8): parede esbelta, fora da faixa de validade — não verificada"); }
return Pb;
}
function cb(Ob, Pb) { return Ob.M > 1 && !Ob.estimativa ? ["momento na ponta da viga (M = " + j(Ob.M, 1) + " kN·m do cálculo): a " + Pb + " é ligação FLEXÍVEL — o momento não tem caminho verificado (recalcule com a viga rotulada ou use ligação de momento)"] : []; }
function db(Ob, Pb) {
if (Ob.NcPilar != null && Pb.A > 0) { var Qb = Ob.NcPilar * 1000 / Pb.A + (Ob.MPilar != null && Pb.W > 0 ? Ob.MPilar * 1e6 / Pb.W : 0); return { np: Qb / Ob.fyA, txt: "do cálculo: σ0 = N/A" + (Ob.MPilar != null && Pb.W > 0 ? " + M/W" : " (sem o momento do pilar)") + " = " + j(Qb, 1) + " MPa" }; }
return { np: 0.6, txt: "sem a força do pilar (sem cálculo): np = 0,6 adotado (a favor)", adotado: true };
}
function eb(Ob) {
var Pb = U(Ob), Qb = m(), Rb = Pb.apoio || {}, Sb = _a(Rb), Tb = Sb.t0, Ub = Pb.fyA, Vb = Pb.fuA, Wb = [], Xb = [], Yb = db(Pb, Sb), Zb = Math.max(Pb.Nt, Pb.Nc);
var _b = ab(Rb, Sb, "chapa simples no tubo", "chapaSimplesTubo"); if (_b) return _b;
var $b = Yb.np > 0 ? Math.max(0, 1 - 0.3 * Yb.np * (1 + Yb.np)) : 1;
if (Sb.rhs) Wb.push("chapa simples em pilar tubular RETANGULAR: a plastificação da parede sob o momento da chapa (M = V·a) não está verificada — use a chapa passante");
Wb = Wb.concat(bb(Sb), cb(Pb, "chapa simples no tubo"));
function ac(dc) {
var ec = dc.dimensoes || {}, fc = g(ec.altura, 0), gc = g(ec.a, 75), hc = Pb.V, ic = hc * gc, jc = [];
if (!Sb.rhs) {
var kc = fc / Sb.D, lc = 5 * $b * Ub * Tb * Tb * (1 + 0.25 * kc) / Qb.a1 / 1000, mc = fc * lc / 1000, nc = Zb / lc + (ic / 1000) / mc;
jc.push(P("Parede do tubo: plastificação pela chapa (força axial N e momento no plano M = V·a)", "EN 1993-1-8:2005, Tabela 7.2 (chapa longitudinal: N1,Rd = 5·kp·fy0·t0²·(1 + 0,25·η)/γ; Mip,1,Rd = h1·N1,Rd) e 7.4.2 (2) (interação N/N1,Rd + (M/Mip,Rd)² ≤ 1 — aqui na forma linear, a favor) — a mesma forma da AISC 360-16, Tabela K1.1; " + q + "; γa1 no lugar do γM5 (a favor)",
[O("η = h1/d0", j(fc, 0) + "/" + j(Sb.D, 1), j(kc, 3)), O("np e kp", "kp = 1 − 0,3·np·(1 + np)", j(Yb.np, 3) + "; " + j($b, 3), Yb.txt), O("N1,Rd", "5·kp·fy0·t0²·(1 + 0,25·η)/γa1", j(lc, 1) + " kN", "t0 = " + j(Tb, 2) + " mm"),
O("Mip,1,Rd", "h1·N1,Rd", j(mc, 2) + " kN·m"), O("Força axial da viga", "|N| (tração ou compressão)", j(Zb, 1) + " kN"), O("Momento", "V·a", j(ic / 1000, 2) + " kN·m", Z(Pb.combV)), O("Interação", "N/N1,Rd + M/Mip,1,Rd ≤ 1 ⇔ M + N·h1 ≤ Mip,1,Rd (Mip,1,Rd/N1,Rd = h1)", j(nc, 3)), O("Momento equivalente", "M + N·h1", j(ic / 1000 + Zb * fc / 1000, 2) + " kN·m")], mc, ic / 1000 + Zb * fc / 1000, "kN·m"));
}
var oc = Zb * 1000 / fc, pc = 6 * ic * 1000 / (fc * fc), qc = oc + pc, rc = 2 * Tb * Ub / Math.sqrt(3) / Qb.a1;
jc.push(P("Parede do tubo: punção pela chapa", "EN 1993-1-8:2005, Tabela " + (Sb.rhs ? "7.13" : "7.2") + " (σmáx·t1 = (N/A + M/Wel)·t1 = N/h1 + 6·M/h1² ≤ 2·t0·(fy0/√3)/γ; γa1 no lugar do γM5)", [O("N/h1", j(Zb, 1) + " kN / " + j(fc, 0) + " mm", j(oc, 0) + " N/mm"), O("6·M/h1²", "", j(pc, 0) + " N/mm"), O("σmáx·t1", "N/h1 + 6·M/h1²", j(qc, 0) + " N/mm"), O("Resistente", "2·t0·fy0/(√3·γa1)", j(rc, 0) + " N/mm")], rc, qc, "N/mm"));
var sc = Math.min(2 * fc * Tb * 0.6 * Ub / Qb.a1, 2 * fc * Tb * 0.6 * Vb / Qb.a2) / 1000;
jc.push(P("Parede do tubo ao cisalhamento junto à solda (2 planos de " + j(fc, 0) + " mm)", o + ", 6.5.5 (0,60·fy·Agv/γa1 e 0,60·fu·Anv/γa2)", [O("Resistente", "mín(2·h1·t0·0,60·fy/γa1; 2·h1·t0·0,60·fu/γa2)", j(sc, 1) + " kN")], sc, hc));
dc.verificacoes = dc.verificacoes.concat(jc); var tc = T(dc.verificacoes); dc.ok = tc.ok; dc.razao = tc.razao; dc.governante = tc.governante;
}
var bc = fa(Ob, { apoioT: Tb, extra: ac, semEncaixe: true, axial: { Nt: Pb.Nt, Nc: Pb.Nc } }), cc = g(bc.dimensoes && bc.dimensoes.altura, 0);
if (!Sb.rhs && cc / Sb.D > 4) Wb.push("chapa com η = h1/d0 = " + j(cc / Sb.D, 2) + " > 4: fora da validade da EN 1993-1-8, Tabela 7.2");
if (Yb.adotado) Xb.push("Tensão no pilar tubular não informada (sem cálculo): np = 0,6 adotado no kp (a favor).");
bc.tipo = "chapaSimplesTubo"; bc.bloqueante = i(bc.bloqueante).concat(Wb); bc.naoVerificado = i(bc.naoVerificado).concat(Xb);
bc.resumo = String(bc.resumo || "").replace("soldada no apoio", "soldada no tubo " + (Sb.rhs ? "retangular" : "Ø " + j(Sb.D, 1) + " × " + j(Tb, 2) + " mm"));
bc.notas = i(bc.notas).concat(["Solda da chapa no tubo em todo o comprimento, dos dois lados (filete)."]);
return bc;
}
function fb(Ob) {
var Pb = U(Ob), Qb = m(), Rb = Pb.apoio || {}, Sb = _a(Rb), Tb = Sb.t0, Ub = Pb.fyA, Vb = Pb.fuA, Wb = (Sb.rhs ? Math.min(Sb.b0, Sb.h0) : Sb.D) - Tb;
var Xb = ab(Rb, Sb, "chapa passante", "chapaPassante"); if (Xb) return Xb;
var Yb = bb(Sb).concat(cb(Pb, "chapa passante")), Zb = Math.max(Pb.Nt, Pb.Nc);
if (Zb > 1) Yb.push("força axial na viga (|N| = " + j(Zb, 1) + " kN do cálculo): a parede do tubo sob a força axial levada pela chapa passante não está verificada no motor — use a chapa simples no tubo circular (verifica N) ou recalcule");
function _b(bc) {
var cc = bc.dimensoes || {}, dc = g(cc.altura, 0), ec = g(cc.a, 75), fc = Pb.V, gc = fc * (ec + Wb) / Wb;
var hc = Math.min(2 * dc * Tb * 0.6 * Ub / Qb.a1, 2 * dc * Tb * 0.6 * Vb / Qb.a2) / 1000;
bc.verificacoes.push(P("Parede da frente do tubo ao cisalhamento junto à solda (2 planos de " + j(dc, 0) + " mm)", o + ", 6.5.5 — a reação da chapa passante R = V·(a + Dw)/Dw", [O("Reação", "V·(a + Dw)/Dw", j(gc, 1) + " kN"), O("Resistente", "mín(2·h1·t0·0,60·fy/γa1; 2·h1·t0·0,60·fu/γa2)", j(hc, 1) + " kN")], hc, gc));
var ic = T(bc.verificacoes); bc.ok = ic.ok; bc.razao = ic.razao; bc.governante = ic.governante;
}
var $b = fa(Ob, { apoioT: Tb, extra: _b, passante: { Dw: Wb }, semEncaixe: true });
$b.bloqueante = i($b.bloqueante).concat(Yb);
$b.tipo = "chapaPassante";
var ac = $b.dimensoes || {}; ac.passante = { Dw: Wb, comprimento: g(ac.largura, 0) + Wb + Tb };
$b.desenho = $b.desenho || {}; $b.desenho.passante = true;
$b.resumo = String($b.resumo || "").replace(/^Chapa simples/, "Chapa passante").replace("soldada no apoio", "atravessando o tubo, soldada nas duas paredes");
$b.notas = i($b.notas).concat(["Rasgo nas duas paredes do tubo na largura da chapa + 2 mm; solda dos dois lados da chapa em cada parede.", "O rasgo é preenchido pela chapa soldada: a seção do pilar continua."]);
return $b;
}
function gb(Ob) {
var Pb = U(Ob), Qb = m(), Rb = Pb.viga, Sb = Pb.apoio || {}, Tb = Pb.Nc, Ub = Pb.Nt, Vb = Pb.V, Wb = $a(Sb), Xb = null, Yb = null;
if (!(g(Rb.d, 0) > 0 && g(Rb.bf, 0) > 0 && g(Rb.tw, 0) > 0)) return { ok: false, razao: Infinity, governante: "viga sem perfil I", tipo: "vigaContinuaCabeca", verificacoes: [], naoVerificado: [], notas: [], reforcos: [], resumo: "Viga contínua sobre o pilar: viga de perfil I." };
var Zb = [];
if (!Wb && !(g(Sb.d, 0) > 0 && g(Sb.bf, 0) > 0 && g(Sb.tf, 0) > 0 && g(Sb.tw, 0) > 0)) return { ok: false, razao: Infinity, governante: "INCOMPLETO: o pilar não tem perfil informado", tipo: "vigaContinuaCabeca", verificacoes: [], naoVerificado: [], notas: [], reforcos: [], bloqueante: ["INCOMPLETO: o pilar sob a viga não tem perfil informado (d, bf, tf, tw)"], resumo: "INCOMPLETO — o pilar sob a viga não tem perfil informado." };
if (Wb) Zb.push("pilar TUBULAR sob a viga contínua: a parede do tubo longe da alma da viga entrega a força pela flexão da chapa de cabeça e da mesa da viga — não verificada; use pilar de perfil I com a altura ao longo da viga");
else if (Ob.capDir === "bf") Zb.push("pilar girado sob a viga (a alma do pilar atravessada): as mesas do pilar ficam a " + j((Sb.d - Sb.tf) / 2, 0) + " mm da alma da viga e entregam a força pela flexão da chapa de cabeça e da mesa da viga — não verificada; gire o pilar (a altura do pilar ao longo da viga)");
var _b, $b, ac = Wb ? _a(Sb) : null;
if (Wb) { _b = ac.rhs ? ac.h0 : ac.D; $b = ac.rhs ? ac.b0 : ac.D; } else { var bc = Ob.capDir !== "bf"; _b = bc ? Sb.d : Sb.bf; $b = bc ? Sb.bf : Sb.d; }
var cc = Wb ? (ac.rhs ? 2 * (ac.b0 + ac.h0) : Math.PI * ac.D) : 2 * Sb.bf + 2 * (Sb.bf - Sb.tw - 2 * g(Sb.r, 0)) + 2 * (Sb.d - 2 * Sb.tf - 2 * g(Sb.r, 0));
var dc = Wb ? g(ac.t0, 6) : Sb.tf, ec = (_b - dc) / 2;
var fc = Wb ? 0 : g(Sb.A, 2 * Sb.bf * Sb.tf + (Sb.d - 2 * Sb.tf) * Sb.tw), gc = Wb ? 1 : Math.max(0, (fc - 2 * Sb.bf * Sb.tf) / fc), hc = Wb ? _b : Sb.d - 2 * Sb.tf;
var ic = V(t(), Pb), jc = W(Pb) ? [W(Pb)] : s.slice(3);
for (var kc = 0; kc < ic.length && !Xb; kc++) for (var lc = 0; lc < jc.length && !Xb; lc++) { var mc = oc(ic[kc], jc[lc]); if (!mc) continue; Yb = mc; if (mc.ok) Xb = mc; }
if (!Xb && Yb) Yb.sugestao = "Pilar mais estreito que a mesa da viga, viga de alma mais grossa ou enrijecedores mais grossos.";
var nc = Xb || Yb || { ok: false, razao: Infinity, governante: "geometria", tipo: "vigaContinuaCabeca", verificacoes: [], naoVerificado: [], notas: [], reforcos: [], resumo: "A mesa da viga não comporta 2 parafusos." };
if (Zb.length) nc.bloqueante = i(nc.bloqueante).concat(Zb);
return nc;
function oc(pc, qc) {
var rc = pc.d, sc = E(rc), tc = sc + 2, uc = k(D(rc, Pb.bordaChapa)), vc = D(rc, "laminada"), wc = [], xc = [];
var yc = Rb.tf + g(Rb.r, 0), zc = hc, Ac = 1.10 * (5 * yc + zc) * Pb.fyV * Rb.tw / Qb.a1 / 1000, Bc = 0.66 * Rb.tw * Rb.tw * (1 + 3 * (zc / Rb.d) * Math.pow(Rb.tw / Rb.tf, 1.5)) * Math.sqrt(n * Pb.fyV * Rb.tf / Rb.tw) / Qb.a1 / 1000, Cc = Math.min(Ac, Bc), Dc = Tb * gc, Ec = Tb / 2;
var Fc = Math.min(Pb.fy, Pb.fyV), Gc = Math.floor((Rb.bf - Rb.tw) / 2 - 5), Hc = 0.56 * Math.sqrt(n / Pb.fy), Ic = Rb.d - 2 * Rb.tf, Jc = Math.max(15, g(Rb.r, 0) + 5), Kc = null, Lc = 0, Mc = 0, Nc = 0, Oc = Math.min(25 * Rb.tw, 2 * ec);
for (var Pc = 0; Pc < s.length; Pc++) {
var Qc = s[Pc]; if (Pb.forcar.ts > 0 && Qc !== g(Pb.forcar.ts, 0)) continue; if (!(Pb.forcar.ts > 0) && (Gc / Qc > Hc || Qc < Math.max(6.3, dc / 2))) continue;
Nc = 2 * Gc * Qc + Oc * Rb.tw; var Rc = Qc * Math.pow(2 * Gc + Rb.tw, 3) / 12, Sc = Math.sqrt(Rc / Nc); Mc = 0.75 * Ic / Sc / Math.PI * Math.sqrt(Fc / n); Lc = N(Mc) * Nc * Fc / Qb.a1 / 1000;
Kc = Qc; if (Lc >= Ec && 1.8 * Pb.fy * 2 * (Gc - Jc) * Qc / Qb.a2 / 1000 >= Ec) break;
}
if (Kc == null) return null;
var Tc = 2 * (Gc - Jc) * Kc, Uc = 1.8 * Pb.fy * Tc / Qb.a2 / 1000;
wc.push(P("Alma da viga sob a alma do pilar (a parcela da alma R·Aw/A)", o + ", 5.7.3 e 5.7.4 (força longe da ponta; ln = d − 2·tf do pilar)",
[O("Força do pilar", "R (compressão no topo do pilar)", j(Tb, 1) + " kN"), O("Parcela da alma do pilar", "R·(A − 2·bf·tf)/A", j(Dc, 1) + " kN", "Aw/A = " + j(gc, 3)), O("Escoamento local", "1,10·(5k + ln)·fy·tw/γa1, ln = " + j(zc, 0) + " mm", j(Ac, 1) + " kN"), O("Enrugamento", "0,66·tw²·[1 + 3(ln/d)(tw/tf)^1,5]·√(E·fy·tf/tw)/γa1", j(Bc, 1) + " kN")], Cc, Dc));
wc.push(P("Enrijecedores de apoio sobre as mesas do pilar (2 pares, cada um com R/2)", "AISC 360-16, J10.8 (enrijecedor + faixa de alma como barra comprimida, KL = 0,75·h; χ pela " + p + ", 5.3); R/2 ≥ a parcela de cada mesa R·bf·tf/A (a favor)",
[O("Força por par", "R/2", j(Ec, 1) + " kN"), O("Posição", "±(d − tf)/2 do eixo do pilar (sobre as mesas)", "±" + j(ec, 0) + " mm"), O("Enrijecedores " + Gc + " × " + j(Kc, 1) + " mm (par) + faixa de alma", "Aef = 2·b·t + mín(25·tw; 2·xe)·tw", j(Nc, 0) + " mm²", "λ0 = " + j(Mc, 3)), O("Nc,Rd", "χ·Aef·fy/γa1", j(Lc, 1) + " kN")], Lc, Ec));
wc.push(P("Enrijecedores de apoio: contato na mesa (pontas faceadas, cada par)", "AISC 360-16, J7 (1,8·fy·Apb; γa2 = 1,35 no lugar do φ = 0,75 — a favor)", [O("Apb", "2·(b − chanfro)·t", j(Tc, 0) + " mm²", "chanfro " + Jc + " mm"), O("Resistente", "1,8·fy·Apb/γa2", j(Uc, 1) + " kN"), O("Força por par", "R/2", j(Ec, 1) + " kN")], Uc, Ec));
var Vc = P("Enrijecedores de apoio: esbeltez e espessura", o + ", 5.7.9 (b/t ≤ 0,56·√(E/fy); t ≥ metade da espessura que entrega a força)", [O("b/t", "≤ " + j(Hc, 1), j(Gc / Kc, 1))], Hc, Gc / Kc, "");
wc.push(Vc);
var Wc = Ec * 1000 / (4 * Math.max(Ic - 2 * Jc, 10)), Xc = aa(Wc, Kc, Rb.tw, Math.min(Pb.fy, Pb.fyV), Pb.fw, 0.6 * Math.min(Kc * Pb.fy, Rb.tw * Pb.fyV) / Qb.a1 / 2, Pb.forcar.a);
wc.push(P("Solda dos enrijecedores na alma da viga (" + Xc.texto + ", 4 cordões × " + j(Ic - 2 * Jc, 0) + " mm por par)", o + ", 6.2.5 (AISC 360-16, J10.8: a solda leva a força do enrijecedor para a alma — a força inteira do par, a favor)", [O("Por mm", "(R/2)/(4·(h − 2·chanfro))", j(Wc, 0) + " N/mm"), O("Resistência por mm", "", j(Xc.cap, 0) + " N/mm")], Xc.cap, Wc, "N/mm"));
var Yc = 1.155 * (1.5 * rc + 5) / 2, Zc = Xc.a > 0 ? Xc.a : Kc, _c = Math.max(k(Math.max(1.5 * rc, 0.93 * rc + 15)), k(ec + Kc / 2 + Zc + Yc + 3 - _b / 2)), $c = _b / 2 + _c, ad = 2 * ($c + uc);
var bd = Math.max(k(3 * rc), k(Rb.tw + 2 * g(Rb.r, 0) + 2.2 * rc)), cd = Math.floor((Rb.bf - 2 * vc) / 5) * 5, dd = Math.max(bd, Math.min(k(0.6 * Rb.bf), cd)), ed = Math.max($b, dd + 2 * uc);
var fd = P("A mesa da viga cobre a largura do pilar (bf + 2·tp ≥ largura do pilar)", "dispersão a 45° na espessura da chapa (sp = 2·tp — a mesma da EN 1993-1-8, 6.2.6.2); fora disso a chapa de cabeça trabalharia à flexão (não verificada)",
[O("Largura do pilar sob a viga", "", j($b, 0) + " mm"), O("bf + 2·tp", j(Rb.bf, 0) + " + 2·" + j(qc, 1), j(Rb.bf + 2 * qc, 0) + " mm")], Rb.bf + 2 * qc, $b, "mm");
fd.razao = $b / (Rb.bf + 2 * qc); wc.unshift(fd);
var gd = J(rc, Pb.fub), hd = F(rc, Pb.fub), id = Ub / 4, jd = Vb / 4, kd = h(id / gd) + h(jd / hd);
wc.push(P("Parafusos da chapa de cabeça na mesa da viga (4 × " + pc.id + " " + Pb.classe + ")", o + ", 6.3.3.1, 6.3.3.2 (" + p + ") e 6.3.3.4", [O("Tração (sucção)", "T/4", j(id, 1) + " kN", "Ft,Rd = " + j(gd, 1) + " kN"), O("Cisalhamento (força horizontal)", "H/4", j(jd, 1) + " kN", "Fv,Rd = " + j(hd, 1) + " kN"), O("Interação", "(Ft/FtRd)² + (Fv/FvRd)²", j(kd, 3))], 1, Math.max(kd, id / gd, jd / hd), ""));
var ld = Math.min(uc, (ed - dd) / 2) - sc / 2, md = (Rb.bf - dd) / 2 - sc / 2, nd = Math.min(K(rc, qc, Pb.fu, ld), K(rc, Rb.tf, Pb.fuV, md));
wc.push(P("Pressão de contato (chapa de cabeça e mesa da viga)", o + ", 6.3.3.3 (a borda mais próxima, qualquer que seja a direção de H — a favor)", [O("Por parafuso", "mín(1,2·lf·t·fu; 2,4·db·t·fu)/γa2", j(nd, 1) + " kN")], nd, jd));
if (Ub > 0) {
var od = _c - 0.8 * Math.sqrt(2) * 6, pd = dd, qd = (ed - dd) / 2, rd = uc;
var sd = Math.min(2 * Math.PI * od, Math.PI * od + pd, Math.PI * od + 2 * qd), td = Math.min(4 * od + 1.25 * rd, qd + 2 * od + 0.625 * rd, 0.5 * ed, 0.5 * pd + 2 * od + 0.625 * rd);
var ud = Pa(Math.min(sd, td), td, qc, Pb.fy, od, rd, 2 * gd, Ra(rc, qc + Rb.tf, 1));
wc.push(P("Chapa de cabeça à flexão sob a sucção (cada par de parafusos)", Na + "; linha fora do pilar como a extensão da chapa de extremidade (EN 1993-1-8, Tabela 6.6)", Qa(ud, Math.min(sd, td), td, qc, "Chapa de cabeça"), ud.F, Ub / 2));
var vd = (dd - Rb.tw) / 2 - 0.8 * g(Rb.r, 0), wd = (Rb.bf - dd) / 2, xd = Pa(Math.min(2 * Math.PI * vd, 4 * vd + 1.25 * wd), 4 * vd + 1.25 * wd, Rb.tf, Pb.fyV, vd, wd, 2 * gd, Ra(rc, qc + Rb.tf, 1));
wc.push(P("Mesa da viga à flexão sob a sucção (cada par de parafusos)", "EN 1993-1-8:2005, Tabela 6.4 (mesa sem enrijecedor, linha isolada); " + Na, Qa(xd, Math.min(2 * Math.PI * vd, 4 * vd + 1.25 * wd), 4 * vd + 1.25 * wd, Rb.tf, "Mesa da viga"), xd.F, Ub / 2));
}
var yd = Math.sqrt(h(Ub / cc) + h(Vb / cc)) * 1000, zd = aa(yd, qc, Wb ? ac.t0 : Math.min(Sb.tf, Sb.tw), Math.min(Pb.fy, Pb.fyA), Pb.fw, 0, Pb.forcar.a);
wc.push(P("Solda da chapa de cabeça no pilar (" + zd.texto + " em todo o contorno, " + j(cc, 0) + " mm)", o + ", 6.2.5 — a compressão passa por CONTATO (ponta faceada, AISC 360-16, J1.4 a); a solda leva a sucção e a força horizontal", [O("Por mm", "√((T/L)² + (H/L)²)", j(yd, 0) + " N/mm"), O("Resistência por mm", "", j(zd.cap, 0) + " N/mm")], zd.cap, yd, "N/mm"));
wc.push(Q("furos na mesa da viga", (Rb.bf - dd) / 2, rc, "laminada"));
wc.push(Q("furos da chapa de cabeça (laterais)", (ed - dd) / 2, rc, Pb.bordaChapa));
wc.push(Q("furos da chapa de cabeça (pontas)", uc, rc, Pb.bordaChapa));
var Ad = T(wc), Bd = [];
if (Pb.M > 1) Bd.push("momento no topo do pilar (M = " + j(Pb.M, 1) + " kN·m do cálculo): a chapa de cabeça é rotulada — momento não verificado (recalcule com o topo do pilar rotulado ou use outra ligação)");
return { bloqueante: Bd, ok: Ad.ok, razao: Ad.razao, governante: Ad.governante, tipo: "vigaContinuaCabeca",
dimensoes: { t: qc, B: ed, L: ad, parafuso: pc.id, classe: Pb.classe, n: 4, gx: dd, xb: $c, Lc: _b, Bc: $b, enrijecedores: { b: Gc, t: Kc, n: 4, pares: 2, x: ec, solda: Xc.texto }, soldaPilar: zd.texto, contato: true },
desenho: { t: qc / 1000, B: ed / 1000, L: ad / 1000, parafuso: pc.id, gx: dd / 1000, xb: $c / 1000, enrij: { t: Kc / 1000, xs: [-ec / 1000, ec / 1000] }, nTotal: 4 },
resumo: "Chapa de cabeça " + j(ad, 0) + " × " + j(ed, 0) + " × " + j(qc, 1) + " mm no topo do pilar (" + zd.texto + "), 4 parafusos " + pc.id + " " + Pb.classe + " na mesa de baixo da viga; 2 pares de enrijecedores de apoio " + Gc + " × " + j(Kc, 1) + " mm na viga sobre as mesas do pilar (±" + j(ec, 0) + " mm do eixo; " + Xc.texto + ")",
verificacoes: wc, reforcos: [], notas: ["OBRIGATÓRIO NA FABRICAÇÃO: ponta do pilar faceada (contato pleno com a chapa de cabeça) — AISC 360-16, J1.4 a).", "Os enrijecedores de apoio também dão o vínculo de garfo da viga contínua no apoio (hipótese do cálculo da viga)."],
naoVerificado: ["A viga contínua (momento negativo e cortante sobre o apoio) é verificada como BARRA no cálculo da estrutura, não aqui."] };
}
}
function hb(Ob) {
var Pb = U(Ob), Qb = m(), Rb = Pb.viga, Sb = Pb.apoio || {}, Tb = [], Ub = [];
if (Pb.face !== "alma") Tb.push("o recorte das mesas da viga é para a viga que entra entre as mesas (ALMA do pilar)");
var Vb = g(Sb.d, 0) - 2 * g(Sb.tf, 0) - 2 * g(Sb.r, 0), Wb = Math.min(g(Rb.bf, 0), Math.floor((Vb - 10) / 5) * 5), Xb = k(Math.max(20, (g(Sb.bf, 0) - g(Sb.tw, 0)) / 2 - w + 10));
if (Wb < g(Rb.tw, 6) + 2 * g(Rb.r, 0) + 20) Tb.push("o recorte deixaria a mesa da viga com " + j(Wb, 0) + " mm (menos que tw + 2·r + 20): é recorte quase total das mesas — não verificado");
function Yb($b) {
var ac = Pb.V, bc = (Wb * Math.pow(Rb.d, 3) - (Wb - Rb.tw) * Math.pow(Rb.d - 2 * Rb.tf, 3)) / 12, cc = 2 * bc / Rb.d, dc = ac * (Xb + w) / 1000, ec = cc * Pb.fyV / Qb.a1 / 1e6;
$b.verificacoes.push(P("Viga com as mesas recortadas (b' = " + j(Wb, 0) + " mm ao longo de " + Xb + " mm) à flexão no fim do recorte", "escoamento da seção reduzida W·fy/γa1 (AISC Steel Construction Manual, Parte 9 — a mesma da viga recortada; " + r + ")",
[O("Seção reduzida", "I = [b'·d³ − (b' − tw)·(d − 2·tf)³]/12; W = 2·I/d", j(cc / 1000, 1) + "·10³ mm³"), O("Momento", "V·(c + folga)", j(dc, 2) + " kN·m", Z(Pb.combV)), O("Resistente", "W·fy/γa1", j(ec, 2) + " kN·m")], ec, dc, "kN·m"));
var fc = T($b.verificacoes); $b.ok = fc.ok; $b.razao = fc.razao; $b.governante = fc.governante;
}
var Zb = fa(Ob, { extra: Yb, semEncaixe: true });
Zb.tipo = "chapaSimplesMesasRec"; Zb.bloqueante = i(Zb.bloqueante).concat(Tb); Zb.naoVerificado = i(Zb.naoVerificado).concat(Ub);
var _b = Zb.dimensoes || {}; _b.recorteMesas = { b: Wb, c: Xb };
Zb.resumo = "Mesas da viga recortadas na largura " + j(Wb, 0) + " mm ao longo de " + Xb + " mm; " + String(Zb.resumo || "");
Zb.notas = i(Zb.notas).concat(["O recorte das mesas vai no desenho de fabricação (o 3D não recorta a mesa)."]);
return Zb;
}
var ib = {
"chapa-ext-estendida-4w": "a distribuição da tração entre os 4 parafusos de cada linha depende da rigidez da mesa da viga e da chapa — sem fórmula amarrada a norma no motor; dimensionar à parte",
"anel-tubo": "anel (colar) externo em pilar tubular para ligação de momento: as fórmulas da largura e da espessura do anel (CIDECT, Design Guide 9; AISC Design Guide 24) não estão no motor — dimensionar à parte"
};
function jb(Ob) {
var Pb = ib[Ob] || "sem verificação no motor";
return { ok: false, naoDimensionada: true, razao: NaN, governante: "não dimensionada: " + Pb, tipo: "naoDimensionada", verificacoes: [], reforcos: [], notas: [], naoVerificado: [], bloqueante: ["NÃO DIMENSIONADA: " + Pb], resumo: "Não dimensionada — " + Pb + ".", desenho: null };
}
function kb(Ob) { return fa(Ob, { dupla: true }); }
var lb = {
cantoneiraDupla: da, cantoneiraSimples: ea, chapaSimples: fa, chapaTopoCurta: ga, cantoneiraAssento: ha,
chapaExtendida: la, chapaAjustada: oa, talasMesa: pa, soldadaDireta: qa, misula: ta, painelAlma: ra, enrijecedorContinuidade: sa,
vigaRecortada: ua, emendaVigaTalas: wa, chapaCumeeira: ma, emendaPilarTalas: xa, emendaPilarChapa: na, emendaPilarSoldada: ya,
placaBase: Aa, placaBaseEnrijecida: Ba, barraCisalhamento: Ca, chumbadorQuimico: Da,
gussetContravento: Ea, noTubular: Fa, consolo: Ha, barraRedonda: Ia, clipTerca: Ja,
emendaTracao: Ka, gussetTubo: La, chapaDupla: kb,
chapaExt8: Va, chapaExt4ES: Wa, cantTopoAssento: Za, chapaSimplesTubo: eb, chapaPassante: fb, vigaContinuaCabeca: gb, chapaSimplesMesasRec: hb
};
var mb = { chapaSimples: "chapa", chapaDupla: "chapa", chapaSimplesMesasRec: "chapa",
chapaExtendida: "momento", chapaAjustada: "momento", talasMesa: "momento", soldadaDireta: "momento", misula: "momento", chapaExt8: "momento", chapaExt4ES: "momento", emendaVigaTalas: "momento", chapaCumeeira: "momento",
cantoneiraDupla: "nada", cantoneiraSimples: "nada", chapaTopoCurta: "nada", cantoneiraAssento: "nada", vigaRecortada: "nada" };
function nb(Ob) {
var Pb = g(Ob.viga && Ob.viga.d, 0), Qb = false, Rb = {};
var Sb = i(Ob.esforcos).map(function (Tb) {
var Ub = g(Tb.N, 0); if (!(Ub < 0) || !(Pb > 0)) return Tb;
Qb = true; var Vb = {}; Object.keys(Tb).forEach(function (Wb) { Vb[Wb] = Tb[Wb]; }); Vb.M = Math.abs(g(Tb.M, 0)) - Ub * Pb / 2000; return Vb;
});
if (!Qb) return Ob;
Object.keys(Ob).forEach(function (Tb) { Rb[Tb] = Ob[Tb]; }); Rb.esforcos = Sb; return Rb;
}
function ob(Ob, Pb, Qb) {
var Rb = U(Qb), Sb = !!Qb.comAxial, Tb = Math.max(Rb.Nt, Rb.Nc); if (!Pb || !(Tb > 0)) return;
if (Sb && Pb === "momento" && Rb.Nc > 0) Ob.notas.push("Compressão da viga (" + j(Rb.Nc, 1) + " kN): somada à força da mesa como momento equivalente M' = M + Nc·d/2 (a favor da segurança).");
var Ub = Pb === "nada" ? Tb : (Sb ? 0 : (Pb === "chapa" ? Tb : Rb.Nc));
Ob.axialIgnorada = Ub;
if (Ub > Math.max(1, 0.05 * Rb.V)) Ob.naoVerificado.push("Força axial da viga, N = " + j(Ub, 1) + " kN" + (Pb === "momento" ? " de compressão" : "") + ": não considerada nesta tipologia. Confira à parte" + (Pb === "nada" ? " ou use uma ligação que a considere (chapa simples ou de momento, na ligação sem modelo)." : " (a ligação sem modelo, no módulo Ligações metálicas, faz a conta com ela)."));
}
function pb(Ob, Pb) {
var Qb = d(), Rb = Qb && Qb.obter(Ob); if (!Rb) return { ok: false, motivo: "Tipologia desconhecida: " + Ob + "." };
if (!Rb.calc && (Rb.naoDimensionada || ib[Ob])) { var Sb = jb(Ob); Sb.tipologia = Ob; Sb.nome = Rb.nome; Sb.familia = Rb.familia; Sb.edicao = Qb.EDICAO.aviso; Sb.naoVerificado = ["NÃO DIMENSIONADA (a opção fica bloqueada, sem Aplicar): " + (Rb.naoDimensionada || ib[Ob]) + "."]; return Sb; }
var Tb = lb[Rb.calc]; if (!Tb) return { ok: false, motivo: "A tipologia " + Rb.nome + " não tem verificação (" + Rb.calc + ")." };
var Ub, Vb = Pb && Pb.config && typeof Pb.config === "object" ? Pb.config : null, Wb = [w, x, y, z, A], Xb = false;
if (Vb) {
w = Math.min(30, Math.max(10, g(Vb.folgaMontagem, w))); x = Math.max(2.7, g(Vb.espacamentoFator, 3)); y = Math.max(0, g(Vb.bordaAcrescimo, 0));
z = Array.isArray(Vb.diametros) && Vb.diametros.length ? Vb.diametros.map(String) : null; A = false;
}
var Yb = Vb && c() && c()._config ? c()._config(Vb) : null;
try { Ub = Tb(Pb && Pb.comAxial && mb[Rb.calc] === "momento" ? nb(Pb) : (Pb || {}), Rb.calcPar || {}); Xb = A; }
catch (cc) { return { ok: false, motivo: "Erro na verificação de " + Rb.nome + ": " + (cc && cc.message ? cc.message : cc), tipologia: Ob }; }
finally { w = Wb[0]; x = Wb[1]; y = Wb[2]; z = Wb[3]; A = Wb[4]; if (Yb) c()._config(Yb); }
if (!Ub) return { ok: false, motivo: "Sem resultado.", tipologia: Ob };
if (Vb) {
Ub.bloqueante = i(Ub.bloqueante); Ub.notas = i(Ub.notas);
var Zb = !!(Ub.dimensoes && (Ub.dimensoes.parafuso || Ub.dimensoes.chumbadores));
var _b = Ub.dimensoes && /^M\d/.test(String(Ub.dimensoes.parafuso || "")) ? String(Ub.dimensoes.parafuso) : null;
if (!Xb && _b && Array.isArray(Vb.diametros) && Vb.diametros.length && Vb.diametros.indexOf(_b) < 0) Ub.bloqueante.push("o arranjo saiu com parafuso " + _b + ", que não está na configuração da obra (" + Vb.diametros.join(", ") + ") — esta tipologia não obedece à lista de diâmetros; ajuste a configuração ou fixe o parafuso");
if (Xb) Ub.bloqueante.push("nenhum dos diâmetros de parafuso da configuração da obra (" + Vb.diametros.join(", ") + ") está na faixa que esta tipologia experimenta — o arranjo saiu com os da faixa; ajuste a configuração");
if (Vb.atrito && Zb) Ub.bloqueante.push("ligação por ATRITO na configuração da obra: o deslizamento (NBR 8800, 6.3.4.3) não é verificado pelo motor (a protensão mínima da Tabela 15 não está conferida) — dimensionada só por contato");
Ub.notas.push("Configuração da obra: passo " + j(Math.max(2.7, g(Vb.espacamentoFator, 3)), 2) + " db ao longo da linha (NBR 8800, 6.3.9), borda mínima da Tabela 14" + (g(Vb.bordaAcrescimo, 0) > 0 ? " + " + j(g(Vb.bordaAcrescimo, 0), 0) + " mm" : "") + ", folga de montagem " + j(Math.min(30, Math.max(10, g(Vb.folgaMontagem, 12.7))), 1) + " mm" + (C(Vb) ? ", parafusos " + C(Vb) : "") + ".");
Ub.config = Vb;
}
if (!/^(cant-dupla-paraf|cant-dupla-sold-paraf|cant-simples|cant-assento|cant-topo-assento-sr|viga-viga-recorte-cant|clip-terca|soldada-direta|tubo-t-y|tubo-k|contravento-barra-redonda|tirante|enrijecedor-continuidade|reforco-alma-pilar|emenda-pilar-soldada)$/.test(Ob)) {
var $b = g(String((Ub.dimensoes && (Ub.dimensoes.parafuso || (Ub.dimensoes.chumbadores && Ub.dimensoes.chumbadores.id))) || "").replace(/[^0-9.]/g, ""), 0);
if (Ub.dimensoes && Ub.dimensoes.chumbadores && Ub.dimensoes.chumbadores.d) $b = Ub.dimensoes.chumbadores.d;
var ac = $b > 0 ? D($b, "serra") : null, bc = Pb && /^(serra|tesoura)$/.test(String(Pb.corte || ""));
Ub.notaCorte = bc ? "Bordas das chapas e talas dimensionadas para corte com SERRA/TESOURA (borda mínima da Tabela 14 da NBR 8800 para borda cortada com serra" + (ac ? ": " + j(ac, 0) + " mm" : "") + ")."
: "OBRIGATÓRIO NA FABRICAÇÃO: bordas das chapas e talas cortadas a maçarico, plasma ou laser (NBR 8800, Tabela 14 — borda laminada ou cortada a maçarico); com serra ou tesoura a borda mínima sobe para " + (ac ? j(ac, 0) + " mm (db = " + j($b, 0) + " mm)" : "o valor de borda cortada com serra da Tabela 14") + ".";
Ub.notas = i(Ub.notas); Ub.notas.unshift(Ub.notaCorte);
}
Ub.tipologia = Ob; Ub.nome = Rb.nome; Ub.familia = Rb.familia; Ub.edicao = Qb.EDICAO.aviso;
Ub.reforcos = i(Ub.reforcos); Ub.notas = i(Ub.notas); Ub.naoVerificado = i(Ub.naoVerificado);
if (i(Ub.pendenciasPlaca).length) {
Ub.naoVerificadoCritico = i(Ub.naoVerificadoCritico).concat(Ub.pendenciasPlaca);
Ub.okVerificacoes = Ub.ok; Ub.ok = false; Ub.aConfirmar = "fck do concreto da fundação (ancoragem do chumbador por aderência)";
Ub.governante = "A CONFIRMAR: ancoragem do chumbador sem o fck da fundação";
}
Ub.bloqueante = i(Ub.bloqueante);
Ub.bloqueante.slice().reverse().forEach(function (cc) { Ub.naoVerificado.unshift("NÃO VERIFICADO (a opção fica bloqueada, sem Aplicar): " + cc + "."); });
if (Ub.bloqueante.length) { Ub.okVerificacoes = Ub.ok; Ub.ok = false; Ub.governante = "não verificado: " + Ub.bloqueante[0]; Ub.razao = Math.max(g(Ub.razao, 0), 1.0001); }
if (Pb && Pb.estimativa) { Ub.estimativa = true; Ub.notas.unshift("ESTIMATIVA: esforços estimados (sem cálculo da estrutura) — refazer com os esforços do cálculo."); }
Ib(Ub, Pb || {});
ob(Ub, mb[Rb.calc], Pb || {});
return Ub;
}
var qb = "EN 1993-1-8:2005";
var rb = 4.45;
var sb = "rigidez calculada, não considerada na análise";
function tb(Ob) {
var Pb = g(Ob.d, 0), Qb = g(Ob.bf, 0), Rb = g(Ob.tw, 0), Sb = g(Ob.tf, 0), Tb = g(Ob.r, 0), Ub = Pb - 2 * Sb, Vb = (1 - Math.PI / 4) * Tb * Tb, Wb = Pb / 2 - Sb - 0.2234 * Tb;
var Xb = 2 * Qb * Sb + Ub * Rb + 4 * Vb, Yb = Qb * Math.pow(Pb, 3) / 12 - (Qb - Rb) * Math.pow(Ub, 3) / 12 + 4 * Vb * Wb * Wb, Zb = Qb * Sb * (Pb - Sb) + Rb * Ub * Ub / 4 + 4 * Vb * Wb;
return { A: Xb, I: Yb, Z: Zb, Avc: Math.max(Xb - 2 * Qb * Sb + (Rb + 2 * Tb) * Sb, Ub * Rb), dwc: Pb - 2 * (Sb + Tb) };
}
function ub(Ob, Pb, Qb, Rb) {
var Sb = h(Ob * Pb / Qb), Tb = 1 / Math.sqrt(1 + 1.3 * Sb), Ub = 1 / Math.sqrt(1 + 5.2 * Sb), Vb = Math.max(0, Math.min(2, g(Rb, 2)));
return Vb <= 0.5 ? 1 : Vb < 1 ? Tb + 2 * (1 - Vb) * (1 - Tb) : Vb === 1 ? Tb : Vb < 2 ? Tb + (Vb - 1) * (Ub - Tb) : Ub;
}
function vb(Ob) { return isFinite(Ob) && Ob > 0 ? 1 / Ob : (Ob === Infinity ? 0 : Infinity); }
function wb(Ob) { return Ob === Infinity ? "∞" : j(Ob, 2) + " mm"; }
function xb(Ob, Pb, Qb, Rb, Sb, Tb, Ub) {
var Vb = null;
if (Sb.NcPilar != null) Vb = Sb.NcPilar * 1000 / Pb.A + (Sb.MPilar != null ? Sb.MPilar * 1e6 / (Pb.I / (Ob.d / 2)) : 0);
var Wb = Vb == null ? 0.7 : (Vb <= 0.7 * Rb ? 1 : Math.max(0, 1.7 - Vb / Rb)), Xb = 0.932 * Math.sqrt(Qb * Pb.dwc * Rb / (n * h(Ob.tw))), Yb = Xb <= 0.72 ? 1 : (Xb - 0.2) / h(Xb);
var Zb = ub(Qb, Ob.tw, Pb.Avc, Ub);
return { F: Zb * Wb * Math.min(1, Yb) * Qb * Ob.tw * Rb / Tb.a1 / 1000, kwc: Wb, rho: Math.min(1, Yb), lp: Xb, w: Zb, sig: Vb,
passo: O("Alma do pilar à compressão (6.2.6.2, eq. 6.9)", "ω·kwc·ρ·beff,c,wc·twc·fy/γa1", "beff = " + j(Qb, 1) + " mm; ω = " + j(Zb, 3) + " (Tabela 6.3, β = " + j(g(Ub, 2), 1) + ")" + "; kwc = " + j(Wb, 2) + (Vb == null ? " (sem os esforços do pilar: limite inferior σcom,Ed = fy)" : " (σcom,Ed = " + j(Vb, 0) + " MPa)") + "; λp = " + j(Xb, 3) + "; ρ = " + j(Math.min(1, Yb), 3)) };
}
function yb(Ob, Pb, Qb, Rb, Sb) {
var Tb = Math.PI, Ub = Qb ? Math.min(2 * Tb * Ob, Tb * Ob + 2 * Rb) : 2 * Tb * Ob, Vb = Qb ? Math.min(4 * Ob + 1.25 * Pb, 2 * Ob + 0.625 * Pb + Rb) : 4 * Ob + 1.25 * Pb, Wb = { cp: Ub, nc: Vb, l1: Math.min(Ub, Vb), l2: Vb };
if (Sb > 0) { Wb.gcp = Qb ? Math.min(Tb * Ob + Sb, 2 * Rb + Sb) : Tb * Ob + Sb; Wb.gnc = Qb ? Math.min(2 * Ob + 0.625 * Pb + 0.5 * Sb, Rb + 0.5 * Sb) : 2 * Ob + 0.625 * Pb + 0.5 * Sb; Wb.g = Math.min(Wb.gcp, Wb.gnc); }
return Wb;
}
function zb(Ob) { var Pb = Ob && Ob.nVigasNo != null ? g(Ob.nVigasNo, 0) : null; return Pb === 1 ? { b: 1, txt: "β = 1 (viga de um lado só, Tabela 5.4)" } : { b: 2, txt: "β = 2 (" + (Pb == null ? "número de vigas no nó não informado" : Pb + " vigas no nó") + ": o maior da Tabela 5.4, limite inferior)" }; }
function Ab(Ob) { return { calculada: false, valida: false, motivos: [Ob], classe: null, classeResist: null, aviso: sb, naAnalise: false, passos: [] }; }
function Bb(Ob, Pb, Qb) {
var Rb = Ob.viga, Sb = Ob.apoio, Tb = Pb.dimensoes || {}, Ub = m(), Vb = [], Wb = [], Xb = Math.PI;
var Yb = g(Tb.d, 0), Zb = g(Tb.t, 0), _b = g(Tb.largura, 0), $b = g(Tb.gage, 0), ac = g(Tb.borda, 0), bc = g(Tb.ext, 0) - ac, cc = Math.max(35, Yb + 8);
if (!(Yb > 0 && Zb > 0 && _b > 0 && $b > 0 && bc > 0)) return Ab("geometria da chapa incompleta no resultado");
var dc = /filete\s*([\d.,]+)/.exec(String(Tb.soldaMesa || "")), ec = dc ? g(dc[1].replace(",", "."), 0) : 0, fc = g(Tb.soldaAlma, 0);
var gc = tb(Sb), hc = tb(Rb), ic = g(Sb.tw, 0), jc = g(Sb.tf, 0), kc = g(Sb.r, 0), lc = !!Tb.enrijecedores;
var mc = Ob.fyA, nc = Ob.fyV, oc = Tb.aco === "ASTM A572 Gr.50" ? 345 : Ob.fy, pc = !!Qb.topoPilar, qc = zb(Qb);
var rc = bc - 0.8 * ec, sc = ac, tc = (_b - $b) / 2, uc = ($b - Rb.tw) / 2 - 0.8 * fc, vc = ($b - ic) / 2 - 0.8 * kc, wc = (Sb.bf - $b) / 2, xc = Math.min(wc, tc, 1.25 * vc);
var yc = [];
if (!(rc > 0)) yc.push("mx = " + j(rc, 1) + " mm ≤ 0 (linha da extensão sobre a solda da mesa)");
if (!(uc > 0)) yc.push("m = " + j(uc, 1) + " mm ≤ 0 na chapa (parafuso sobre a solda da alma)");
if (!(vc > 0)) yc.push("m = " + j(vc, 1) + " mm ≤ 0 na mesa do pilar (parafuso sobre a raiz da alma)");
if (!(wc > 0 && tc > 0 && sc > 0)) yc.push("distância à borda e ≤ 0");
if (yc.length) return Ab("geometria fora do modelo do T-stub (EN 1993-1-8:2005, Figuras 6.8 e 6.10): " + yc.join("; "));
var zc = Rb.d - Rb.tf / 2 + bc, Ac = Rb.d - 1.5 * Rb.tf - cc, Bc = bc + Rb.tf + cc;
var Cc = J(Yb, Ob.fub), Dc = Ra(Yb, jc + Zb, 1), Ec = Ra(Yb, jc + Zb, 2);
if (!Dc) return Ab("parafuso M" + j(Yb, 0) + " sem dimensões no catálogo (comprimento de alongamento Lb)");
var Fc = Math.min(2 * Xb * rc, Xb * rc + $b, Xb * rc + 2 * tc), Gc = Math.min(4 * rc + 1.25 * sc, tc + 2 * rc + 0.625 * sc, 0.5 * _b, 0.5 * $b + 2 * rc + 0.625 * sc);
var Hc = 2 * Xb * uc, Ic = rb * uc, Jc = Math.min(Fc, Gc), Kc = Math.min(Hc, Ic);
var Lc = yb(vc, wc, pc, ac, lc ? 0 : Bc), Mc = yb(vc, wc, false, 0, lc ? 0 : Bc);
var Nc = lc ? Lc.l1 : Math.min(Lc.l1, Lc.g), Oc = lc ? Mc.l1 : Math.min(Mc.l1, Mc.g);
Vb.push(O("Geometria (Figuras 6.8 e 6.10)", "mx = pfo − 0,8·af·√2; m = (g − tw)/2 − 0,8·aw·√2; m(pilar) = (g − twc)/2 − 0,8·rc", "mx = " + j(rc, 1) + "; m = " + j(uc, 1) + "; m(pilar) = " + j(vc, 1) + " mm", "ex = " + j(sc, 0) + "; e = " + j(tc, 1) + "; e(pilar) = " + j(wc, 1) + "; h1 = " + j(zc, 1) + "; h2 = " + j(Ac, 1) + " mm"));
Vb.push(O("Chapa: leff (Tabela 6.6)", "linha 1 (extensão): mín(circ.; não circ.); linha 2: mín(2π·m; α·m)", j(Jc, 1) + "; " + j(Kc, 1) + " mm", "α = " + j(rb, 2) + " — o menor α da Figura 6.11 (leitura do gráfico não automatizada: limite inferior da resistência e da rigidez)"));
Vb.push(O("Mesa do pilar: leff (Tabela 6.4" + (lc ? "; enrijecida: valores sem enrijecedor, limite inferior" : "") + ")", "o menor isolado ou como parte do grupo", j(Nc, 1) + "; " + j(Oc, 1) + " mm"));
var Pc = 1.6 * Dc.As / Dc.Lb, Qc = [{ h: zc, lcf: Nc, lep: Jc, m: rc }, { h: Ac, lcf: Oc, lep: Kc, m: uc }], Rc = 0, Sc = 0;
Qc.forEach(function (Ld) {
Ld.k3 = 0.7 * Ld.lcf * ic / gc.dwc; Ld.k4 = 0.9 * Ld.lcf * Math.pow(jc, 3) / Math.pow(vc, 3); Ld.k5 = 0.9 * Ld.lep * Math.pow(Zb, 3) / Math.pow(Ld.m, 3); Ld.k10 = Pc;
Ld.keff = 1 / (1 / Ld.k3 + 1 / Ld.k4 + 1 / Ld.k5 + 1 / Ld.k10); Rc += Ld.keff * Ld.h; Sc += Ld.keff * Ld.h * Ld.h;
Vb.push(O("Linha a " + j(Ld.h, 0) + " mm: k3; k4; k5; k10 (Tabela 6.11)", "0,7·beff,t,wc·twc/dc; 0,9·leff·tfc³/m³; 0,9·leff·tp³/m³; 1,6·As/Lb", j(Ld.k3, 2) + "; " + j(Ld.k4, 2) + "; " + j(Ld.k5, 2) + "; " + j(Ld.k10, 2) + " mm", "keff,r = 1/Σ(1/ki,r) = " + j(Ld.keff, 2) + " mm (6.3.3.1, eq. 6.30)"));
});
var Tc = Sc / Rc, Uc = Rc / Tc;
var Vc = 0.38 * gc.Avc / (qc.b * Tc), Wc = Rb.tf + 2 * ec + 5 * (jc + kc) + Math.min(2 * Zb, Math.max(Zb, bc + ac)), Xc = lc ? Infinity : 0.7 * Wc * ic / gc.dwc;
var Yc = n * Tc * Tc / (vb(Vc) + vb(Xc) + vb(Uc)) / 1e6;
Vb.push(O("zeq; keq (6.3.3.1, eq. 6.31 e 6.29)", "Σkeff·h²/Σkeff·h; Σkeff·h/zeq", j(Tc, 1) + " mm; " + j(Uc, 2) + " mm"));
Vb.push(O("k1 (painel, " + qc.txt + "); k2 (alma comprimida) — Tabela 6.11", "0,38·Avc/(β·z); 0,7·beff,c,wc·twc/dc", wb(Vc) + "; " + wb(Xc), "Avc = " + j(gc.Avc, 0) + " mm²; dc = " + j(gc.dwc, 1) + " mm; beff,c,wc = tfb + 2√2·ap + 5·(tfc + s) + sp = " + j(Wc, 1) + " mm" + (ec ? "" : " (mesa em penetração total: ap = 0, limite inferior)") + (lc ? "; enrijecida: k2 = ∞" : "") + (Tb.diagonal ? "; reforço do painel NÃO contado em k1 (limite inferior)" : "")));
Vb.push(O("Sj,ini (6.3.1, eq. 6.27, μ = 1)", "E·zeq²/(1/k1 + 1/k2 + 1/keq)", j(Yc, 0) + " kN·m/rad"));
var Zc = 2 * Cc, _c = Pa(Jc, Gc, Zb, oc, rc, Math.min(sc, 1.25 * rc), Zc, Dc), $c = Pa(Lc.l1, Lc.l2, jc, mc, vc, xc, Zc, Dc);
var ad = Pa(Kc, Ic, Zb, oc, uc, Math.min(tc, 1.25 * uc), Zc, Dc), bd = Pa(Mc.l1, Mc.l2, jc, mc, vc, xc, Zc, Dc);
function cd(Ld) { return ub(Ld, ic, gc.Avc, qc.b) * Ld * ic * mc / Ub.a1 / 1000; }
var dd = cd(Lc.l1), ed = cd(Mc.l1), fd = Kc * Rb.tw * nc / Ub.a1 / 1000;
var gd = [["chapa à flexão (" + _c.modo + ")", _c.F], ["mesa do pilar à flexão (" + $c.modo + ")", $c.F], ["alma do pilar à tração", dd]];
var hd = [["chapa à flexão (" + ad.modo + ")", ad.F], ["mesa do pilar à flexão (" + bd.modo + ")", bd.F], ["alma do pilar à tração", ed], ["alma da viga à tração (6.2.6.8)", fd]];
function id(Ld) { return Ld.reduce(function (Md, Nd) { return Nd[1] < Md[1] ? Nd : Md; }); }
var jd = id(gd), kd = jd[1], ld = jd[0];
if (!lc) {
var md = Lc.gcp + Mc.gcp, nd = Lc.gnc + Mc.gnc, od = Pa(Math.min(md, nd), nd, jc, mc, vc, xc, 2 * Zc, Ec), pd = cd(Math.min(md, nd));
hd.push(["grupo 1+2 na mesa do pilar − F1 (" + od.modo + ")", od.F - kd], ["grupo 1+2 na alma do pilar − F1", pd - kd]);
}
var qd = id(hd), rd = Math.max(0, qd[1]), sd = qd[0];
if (kd > 1.9 * Cc && rd > kd * Ac / zc) { rd = kd * Ac / zc; sd = "distribuição linear (6.2.7.2(9): F1 > 1,9·Ft,Rd)"; }
var td = xb(Sb, gc, Wc, mc, Ob, Ub, qc.b), ud = 0.9 * mc * gc.Avc / (Math.sqrt(3) * Ub.a1) / 1000 / qc.b, vd = hc.Z * nc / Ub.a1 / 1e6, wd = vd * 1000 / (Rb.d - Rb.tf);
var xd = Math.sqrt(235 / mc), yd = gc.dwc / ic;
if (yd > 69 * xd) Wb.push("painel da alma do pilar fora da validade da 6.2.6.1(1): dc/tw = " + j(yd, 1) + " > 69·ε = " + j(69 * xd, 1));
var zd = Math.min(td.F, wd, ud), Ad = zd === ud ? "painel da alma ao cisalhamento Vwp,Rd/β (6.2.6.1, eq. 6.7)" : zd === wd ? "mesa e alma da viga à compressão (6.2.6.7)" : "alma do pilar à compressão (6.2.6.2" + (lc ? "; enrijecida: limite inferior sem o enrijecedor" : "") + ")";
if (kd > zd) { kd = zd; ld = Ad; } if (kd + rd > zd) { rd = Math.max(0, zd - kd); sd = Ad; }
var Bd = (zc * kd + Ac * rd) / 1000;
Vb.push(O("Linha 1: Ft1,Rd (T-stub 6.2.4: modos 1, 2 e 3)", "mín(chapa; mesa do pilar; alma do pilar)", j(kd, 1) + " kN", "governa: " + ld + "; chapa: modo 1 " + j(_c.F1, 1) + " / modo 2 " + j(_c.F2, 1) + " / modo 3 " + j(_c.F3, 1) + " kN"));
Vb.push(O("Linha 2: Ft2,Rd", "mín(isolada; grupo − F1; limites da 6.2.7.2(7) e (9))", j(rd, 1) + " kN", "governa: " + sd + "; chapa: modo 1 " + j(ad.F1, 1) + " / modo 2 " + j(ad.F2, 1) + " / modo 3 " + j(ad.F3, 1) + " kN"));
Vb.push(td.passo, O("Limites (6.2.7.2(7))", "Vwp,Rd/β = 0,9·fy·Avc/(√3·γa1·β); Fc,fb,Rd = Mc,Rd/(h − tfb)", j(ud, 1) + "; " + j(wd, 1) + " kN"));
Vb.push(O("Mj,Rd (6.2.7.2, eq. 6.25)", "h1·Ft1,Rd + h2·Ft2,Rd", j(Bd, 2) + " kN·m"));
var Cd = { r1: _c.F1 / _c.F3, r2: ad.F1 / ad.F3 };
var Dd = []; [[_c, "linha 1 na chapa"], [$c, "linha 1 na mesa do pilar"], [ad, "linha 2 na chapa"], [bd, "linha 2 na mesa do pilar"]].forEach(function (Ld) { if (Ld[0].alav === false) Dd.push(Ld[1]); });
if (Dd.length) Vb.push(O("Rigidez sem alavanca", "Lb > Lb* em: " + Dd.join("; "), "coeficientes com alavanca — conferir", "k4/k5 com 0,9 e k10 com 1,6 (Tabela 6.11, com alavanca): a ligação não é classificada rígida por esta rigidez"));
Vb.push(O("Relação entre os modos 1 e 3 da chapa (6.2.4)", "F,1,Rd/F,3,Rd por linha", j(Cd.r1, 3) + "; " + j(Cd.r2, 3), "> 1: o parafuso (modo 3, frágil) governa antes da chapa"));
var Ed = [ld, sd], Fd = 0.36 * Yb * Math.sqrt(Ob.fub / oc), Gd = 0.36 * Yb * Math.sqrt(Ob.fub / mc), Hd;
var Id = function (Ld) { return /^(chapa à flexão|mesa do pilar à flexão|grupo 1\+2 na mesa)/.test(Ld) && !/modo 3/.test(Ld); };
var Jd = Ed.every(Id), Kd = Ed.every(function (Ld) { return /painel da alma/.test(Ld); });
if (Kd && yd <= 69 * xd) Hd = { suficiente: true, item: "6.4.2(1)", texto: "Mj,Rd governado pelo painel da alma ao cisalhamento com dc/tw ≤ 69ε: capacidade de rotação suficiente para análise plástica" };
else if (Jd && (Zb <= Fd || jc <= Gd)) Hd = { suficiente: true, item: "6.4.2(2)", texto: "Mj,Rd governado pela flexão da chapa/mesa do pilar e t ≤ 0,36·d·√(fub/fy) (" + (Zb <= Fd ? "chapa: " + j(Zb, 1) + " ≤ " + j(Fd, 1) : "mesa do pilar: " + j(jc, 1) + " ≤ " + j(Gd, 1)) + " mm, eq. 6.32): suficiente para análise plástica" };
else Hd = { suficiente: false, item: "6.4.2", texto: "capacidade de rotação NÃO garantida para análise plástica (" + (Jd ? "t > 0,36·d·√(fub/fy) na chapa (" + j(Zb, 1) + " > " + j(Fd, 1) + " mm) e na mesa do pilar" : "Mj,Rd governado por " + Ed.filter(function (Ld) { return !Id(Ld); })[0]) + ") — usar análise elástica" };
Hd.phiCd = null;
Vb.push(O("Capacidade de rotação (" + Hd.item + ")", Hd.suficiente ? "suficiente" : "não garantida", Hd.texto, "a norma não dá φCd numérico para a chapa de extremidade"));
return { calculada: true, metodo: "componentes", tipo: "4E", rotacao: Hd, Sjini: Yc, Mj: Bd, z: Tc, k: { k1: Vc, k2: Xc, keq: Uc, linhas: Qc }, F: [kd, rd], h: [zc, Ac], rel: Cd, motivos: Wb, passos: Vb, eta: 2, psi: 2.7, beta: qc.b, semAlav: Dd };
}
function Cb(Ob, Pb, Qb) {
var Rb = Ob.viga, Sb = Ob.apoio, Tb = Pb.dimensoes || {}, Ub = m(), Vb = [], Wb = [];
var Xb = tb(Sb), Yb = tb(Rb), Zb = g(Sb.tw, 0), _b = g(Sb.tf, 0), $b = g(Sb.r, 0), ac = !!Tb.enrijecedores, bc = Ob.fyA, cc = Ob.fyV, dc = Rb.d - Rb.tf, ec = zb(Qb);
var fc = Rb.tf + 5 * (_b + $b);
var gc = 0.38 * Xb.Avc / (ec.b * dc), hc = ac ? Infinity : 0.7 * fc * Zb / Xb.dwc, ic = ac ? Infinity : 0.7 * fc * Zb / Xb.dwc;
var jc = n * dc * dc / (vb(gc) + vb(hc) + vb(ic)) / 1e6;
Vb.push(O("Braço (Figura 6.15)", "z = h − tfb", j(dc, 1) + " mm"));
Vb.push(O("k1; k2; k3 (Tabela 6.11, " + ec.txt + ")", "0,38·Avc/(β·z); 0,7·beff,c,wc·twc/dc; 0,7·beff,t,wc·twc/dc", wb(gc) + "; " + wb(hc) + "; " + wb(ic), "Avc = " + j(Xb.Avc, 0) + " mm²; dc = " + j(Xb.dwc, 1) + " mm; beff = tfb + 2√2·ab + 5·(tfc + s) = " + j(fc, 1) + " mm (penetração total: ab = 0, limite inferior)" + (ac ? "; enrijecida: k2 = k3 = ∞" : "") + (Tb.reforcoAlma ? "; reforço do painel NÃO contado em k1 (limite inferior)" : "")));
Vb.push(O("Sj,ini (6.3.1, eq. 6.27, μ = 1)", "E·z²/(1/k1 + 1/k2 + 1/k3)", j(jc, 0) + " kN·m/rad"));
var kc = xb(Sb, Xb, fc, bc, Ob, Ub, ec.b), lc = ub(fc, Zb, Xb.Avc, ec.b) * fc * Zb * bc / Ub.a1 / 1000;
var mc = Math.min(1, (_b / Rb.tf) * (bc / cc)), nc = Zb + 2 * $b + 7 * mc * _b, oc = nc * Rb.tf * cc / Ub.a1 / 1000;
if (!ac && nc < (cc / Ob.fuV) * Rb.bf) Wb.push("mesa do pilar sem enrijecedor com beff,b,fc = " + j(nc, 0) + " mm < (fy,b/fu,b)·bb = " + j(cc / Ob.fuV * Rb.bf, 0) + " mm — a ligação pede enrijecedor (4.10(3))");
var pc = 0.9 * bc * Xb.Avc / (Math.sqrt(3) * Ub.a1) / 1000 / ec.b, qc = Yb.Z * cc / Ub.a1 / 1e6, rc = qc * 1000 / dc, sc = Math.sqrt(235 / bc);
if (Xb.dwc / Zb > 69 * sc) Wb.push("painel da alma do pilar fora da validade da 6.2.6.1(1): dc/tw = " + j(Xb.dwc / Zb, 1) + " > 69·ε");
var tc = [["alma do pilar à compressão (6.2.6.2" + (ac ? "; enrijecida: limite inferior sem o enrijecedor" : "") + ")", kc.F], ["alma do pilar à tração (6.2.6.3)", lc], ["mesa do pilar à flexão (6.2.6.4.3 e 4.10, eq. 4.6a)", oc], ["mesa e alma da viga à compressão (6.2.6.7)", rc], ["painel da alma ao cisalhamento Vwp,Rd/β (6.2.6.1)", pc]];
var uc = tc.reduce(function (xc, yc) { return yc[1] < xc[1] ? yc : xc; }), vc = dc * uc[1] / 1000;
Vb.push(kc.passo, O("Alma do pilar à tração; mesa do pilar (4.10)", "ω·beff,t,wc·twc·fy/γa1; (twc + 2s + 7k·tfc)·tfb·fy,b/γa1", j(lc, 1) + "; " + j(oc, 1) + " kN", "k = " + j(mc, 3)));
Vb.push(O("Limites", "Vwp,Rd; Fc,fb,Rd = Mc,Rd/(h − tfb)", j(pc, 1) + "; " + j(rc, 1) + " kN"));
Vb.push(O("Mj,Rd (6.2.7.2)", "z·mín(F)", j(vc, 2) + " kN·m", "governa: " + uc[0]));
var wc;
if (/painel da alma/.test(uc[0]) && Xb.dwc / Zb <= 69 * sc) wc = { suficiente: true, item: "6.4.2(1)", phiCd: null, texto: "Mj,Rd governado pelo painel da alma ao cisalhamento com dc/tw ≤ 69ε: suficiente para análise plástica" };
else if (!ac) wc = { suficiente: true, item: "6.4.3(2)", phiCd: 0.015, texto: "ligação soldada sem enrijecedor: φCd ≥ 0,015 rad" };
else wc = { suficiente: null, item: "6.4.3", phiCd: null, texto: "enrijecedores nas duas mesas: fora dos casos da 6.4.3 — capacidade de rotação NÃO verificada" };
Vb.push(O("Capacidade de rotação (" + wc.item + ")", wc.phiCd ? "φCd" : "", wc.phiCd ? j(wc.phiCd * 1000, 0) + " mrad" : (wc.suficiente ? "suficiente" : "não verificada"), wc.texto));
return { calculada: true, metodo: "componentes", tipo: "soldada", rotacao: wc, Sjini: jc, Mj: vc, z: dc, k: { k1: gc, k2: hc, k3: ic }, F: [uc[1]], h: [dc], motivos: Wb, passos: Vb, eta: 2, psi: 2.7, beta: ec.b };
}
function Db(Ob, Pb, Qb, Rb, Sb, Tb) {
Tb = Tb || {}; var Ub = m(), Vb = tb(Pb), Wb = tb(Qb), Xb = g(Tb.Lviga, 0), Yb = { motivos: [] };
if (!(Ob && Ob.calculada && isFinite(Ob.Sjini) && Ob.Sjini >= 0)) { Yb.classe = null; Yb.motivos.push("rigidez não calculada"); return Yb; }
if (!(Xb > 0)) { Yb.classe = null; Yb.motivos.push("vão da viga não informado (Lb): a classificação pela rigidez (5.2.2.5) não foi feita"); }
else {
var Zb = n * Vb.I / Xb / 1e6, _b = Tb.contraventado === true, $b = _b ? 8 : 25, ac = Tb.KbKc != null ? g(Tb.KbKc, null) : null, bc = "informado";
var cc = g(Tb.Lpilar, 0) > 0 ? (Vb.I / Xb) / (Wb.I / g(Tb.Lpilar, 0)) : null;
Yb.EIL = Zb; Yb.kb = $b; Yb.limRig = $b * Zb; Yb.limFlex = 0.5 * Zb; Yb.KbKc = ac; Yb.KbKcNo = cc;
if (Ob.Sjini <= Yb.limFlex) Yb.classe = "flexivel";
else if (Ob.Sjini >= Yb.limRig) {
if (_b) Yb.classe = "rigida";
else if (ac != null && ac >= 0.1) { Yb.classe = "rigida"; Yb.motivos.push("Kb/Kc = " + j(ac, 3) + " ≥ 0,1 (" + bc + ")"); }
else { Yb.classe = "semirrigida"; Yb.motivos.push(ac == null ? "pórtico sem contraventamento e Kb/Kc do andar não conferido" + (cc != null ? " (deste nó: " + j(cc, 3) + ")" : "") + ": na dúvida, SEMIRRÍGIDA (5.2.2.5(1))" : "Kb/Kc = " + j(ac, 3) + " < 0,1: SEMIRRÍGIDA (5.2.2.5(1))"); }
} else Yb.classe = "semirrigida";
if (!_b && Tb.contraventado !== false) Yb.motivos.push("tipo de pórtico não informado: kb = 25 (sem contraventamento — o mais exigente)");
}
var dc = Vb.Z * Rb / Ub.a1 / 1e6, ec = Wb.Z * Sb / Ub.a1 / 1e6, fc = Tb.topoPilar ? Math.min(dc, ec) : Math.min(dc, 2 * ec);
Yb.Mfull = fc; Yb.classeResist = !isFinite(Ob.Mj) || !isFinite(fc) ? null : Ob.Mj >= fc ? "total" : (Ob.Mj <= 0.25 * fc ? "rotulada" : "parcial");
if (Yb.classeResist === "rotulada") Yb.motivos.push("rotulada pela resistência só com capacidade de rotação suficiente (5.2.3.2) — não verificada");
return Yb;
}
var Eb = { rigida: "RÍGIDA", semirrigida: "SEMIRRÍGIDA", flexivel: "FLEXÍVEL (nominalmente rotulada)" };
var Fb = { total: "resistência total", parcial: "resistência parcial", rotulada: "nominalmente rotulada pela resistência" };
function Gb(Ob) {
if (!(Ob && Ob.calculada && isFinite(Ob.Sjini) && Ob.Sjini > 0 && isFinite(Ob.Mj) && Ob.Mj > 0)) return null;
var Pb = [[0, 0]], Qb = g(Ob.psi, 2.7), Rb = 2 / 3 * Ob.Mj;
Pb.push([Rb / Ob.Sjini * 1000, Rb]);
for (var Sb = 1; Sb <= 12; Sb++) { var Tb = Rb + (Ob.Mj - Rb) * Sb / 12, Ub = Math.pow(1.5 * Tb / Ob.Mj, Qb); Pb.push([Tb * Ub / Ob.Sjini * 1000, Tb]); }
var Vb = Pb[Pb.length - 1][0], Wb = Ob.rotacao && Ob.rotacao.phiCd ? Ob.rotacao.phiCd * 1000 : null;
if (Wb && Wb > Vb) Pb.push([Wb, Ob.Mj]);
return { pontos: Pb, phiXd: Vb, phiCd: Wb, M23: Rb, ideal: [[0, 0], [Ob.Mj * g(Ob.eta, 2) / Ob.Sjini * 1000, Ob.Mj]] };
}
function Hb(Ob) {
var Pb = Gb(Ob); if (!Pb) return "";
var Qb = 420, Rb = 230, Sb = 52, Tb = 34, Ub = 12, Vb = 14, Wb = 0, Xb = Ob.Mj * 1.1;
Pb.pontos.concat(Pb.ideal).forEach(function (bc) { Wb = Math.max(Wb, bc[0]); }); var Yb = Wb; Wb *= 1.08;
function Zb(bc) { return (Sb + bc / Wb * (Qb - Sb - Vb)).toFixed(1); }
function _b(bc) { return (Rb - Tb - bc / Xb * (Rb - Tb - Ub)).toFixed(1); }
function $b(bc) { return bc.map(function (cc) { return Zb(cc[0]) + "," + _b(cc[1]); }).join(" "); }
var ac = (Rb - Tb + Ub) / 2;
return '<svg xmlns="http://www.w3.org/2000/svg" width="' + Qb + '" height="' + Rb + '" viewBox="0 0 ' + Qb + " " + Rb + '" role="img" aria-label="Curva momento-rotação da ligação" style="font:10px sans-serif">' +
'<line x1="' + Sb + '" y1="' + (Rb - Tb) + '" x2="' + (Qb - Vb) + '" y2="' + (Rb - Tb) + '" stroke="#333"/>' +
'<line x1="' + Sb + '" y1="' + Ub + '" x2="' + Sb + '" y2="' + (Rb - Tb) + '" stroke="#333"/>' +
'<line x1="' + Sb + '" y1="' + _b(Ob.Mj) + '" x2="' + (Qb - Vb) + '" y2="' + _b(Ob.Mj) + '" stroke="#999" stroke-dasharray="3 3"/>' +
'<text x="' + (Sb - 4) + '" y="' + _b(Ob.Mj) + '" text-anchor="end" dy="3">' + j(Ob.Mj, 1) + "</text>" +
'<text x="' + (Sb - 4) + '" y="' + _b(Pb.M23) + '" text-anchor="end" dy="3">' + j(Pb.M23, 1) + "</text>" +
'<polyline fill="none" stroke="#999" stroke-dasharray="5 3" points="' + $b(Pb.ideal) + '"/>' +
'<polyline fill="none" stroke="#1d4ed8" stroke-width="2" points="' + $b(Pb.pontos) + '"/>' +
'<text x="' + Zb(Yb) + '" y="' + (Rb - Tb + 12) + '" text-anchor="end">' + j(Yb, 1) + "</text>" +
'<text x="' + ((Qb + Sb) / 2) + '" y="' + (Rb - 6) + '" text-anchor="middle">rotação φ (mrad)</text>' +
'<text x="12" y="' + ac + '" transform="rotate(-90 12 ' + ac + ')" text-anchor="middle">M (kN·m)</text></svg>' +
'<p class="nota">Curva de cálculo (6.3.1, Figura 6.1; ψ = ' + j(g(Ob.psi, 2.7), 1) + "): Sj,ini até 2/3·Mj,Rd, depois Sj,ini/μ até Mj,Rd (φXd = " + j(Pb.phiXd, 2) + " mrad)" + (Pb.phiCd ? "; patamar até φCd = " + j(Pb.phiCd, 0) + " mrad (" + Ob.rotacao.item + ")" : "; φCd não dado pela norma para esta ligação") + ". Tracejada: reta da análise Sj,ini/η (5.1.2(4)).</p>";
}
function Ib(Ob, Pb) {
var Qb = U(Pb), Rb;
if (Ob.tipo !== "chapaExtendida" && Ob.tipo !== "soldadaDireta" && Ob.tipo !== "chapaExt4ES") {
if (Ob.familia === "rigida" && Ob.verificacoes && !i(Ob.naoVerificado).some(function (Wb) { return /Rigidez da ligação/.test(Wb); })) Ob.naoVerificado.push("Rigidez da ligação: não calculada para esta tipologia (o método dos componentes está só na 4E e na soldada) — o cálculo da estrutura a trata como rígida.");
if (Ob.familia === "rigida") Ob.rigidez = Ab("tipologia fora do método implementado (só 4E e soldada)");
return Ob;
}
if (Qb.face !== "mesa" || !(g(Qb.apoio.bf, 0) > 0 && g(Qb.apoio.tf, 0) > 0 && g(Qb.apoio.tw, 0) > 0 && g(Qb.apoio.d, 0) > 0) || $a(Qb.apoio) || !(g(Qb.viga.d, 0) > 0 && g(Qb.viga.bf, 0) > 0)) Rb = Ab("viga na mesa de pilar de perfil I é o caso do método (Tabela 6.10)");
else Rb = Ob.tipo === "soldadaDireta" ? Cb(Qb, Ob, Pb) : Bb(Qb, Ob, Pb);
if (Ob.tipo === "chapaExt4ES" && Rb.calculada) { Rb.tipo = "4ES"; Rb.passos.unshift(O("4ES: nervura da extensão NÃO contada", qb + ", Tabela 6.6 (sem caso de extensão com nervura)", "calculada como a 4E", "limite inferior de Sj,ini e de Mj,Rd")); }
if (Rb.calculada) {
var Sb = Math.max(Qb.Nt, Qb.Nc), Tb = tb(Qb.viga).A * Qb.fyV / m().a1 / 1000;
if (!isFinite(Rb.Sjini) || !isFinite(Rb.Mj) || !(Rb.Sjini > 0)) Rb.motivos.push("Sj,ini ou Mj,Rd sem valor finito");
if (Sb > 0.05 * Tb) Rb.motivos.push("esforço normal na viga " + j(Sb, 1) + " kN > 5 % de Npl,Rd = " + j(0.05 * Tb, 1) + " kN: fora da validade (6.2.7.1(2))");
if (i(Ob.bloqueante).length || i(Ob.naoVerificado).length) Rb.motivos.push("a ligação tem verificação faltando (" + (i(Ob.bloqueante)[0] || i(Ob.naoVerificado)[0]) + ")");
if (Ob.ok !== true) Rb.motivos.push("a ligação não passa nas verificações");
if (isFinite(Rb.Mj) && Qb.M > Rb.Mj + 1e-9) {
Rb.motivos.push("Mj,Ed = " + j(Qb.M, 1) + " kN·m > Mj,Rd = " + j(Rb.Mj, 1) + " kN·m (método dos componentes): a rigidez só vale até Mj,Rd (5.1.2(4) e Figura 6.1)");
Ob.naoVerificado.push("Momento resistente pelo método dos componentes (" + qb + ", 6.2.7.2): Mj,Rd = " + j(Rb.Mj, 1) + " kN·m < Mj,Ed = " + j(Qb.M, 1) + " kN·m — a ligação não passa por este modelo; a rigidez não vale e não entra na análise.");
}
Rb.valida = !Rb.motivos.length;
var Ub = Db(Rb, Qb.viga, Qb.apoio, Qb.fyV, Qb.fyA, { Lviga: Pb.Lviga, Lpilar: Pb.Lpilar, contraventado: Pb.contraventado, KbKc: Pb.KbKc, topoPilar: !!Pb.topoPilar });
if (Rb.valida && Ub.classe === "rigida" && i(Rb.semAlav).length) { Ub.classe = "semirrigida"; Ub.motivos.push("rigidez com coeficiente com alavanca em linha sem alavanca (" + Rb.semAlav.join("; ") + ") — conferir: na dúvida, SEMIRRÍGIDA"); }
else if (i(Rb.semAlav).length) Ub.motivos.push("rigidez de " + Rb.semAlav.join("; ") + " com coeficiente com alavanca (Lb > Lb*) — conferir");
Rb.classif = Ub; Rb.classe = Rb.valida ? Ub.classe : null; Rb.classeResist = Rb.valida ? Ub.classeResist : null;
Rb.Sj_eta = Rb.Sjini / Rb.eta;
Rb.aviso = sb; Rb.naAnalise = false;
var Vb = "Rigidez da ligação (" + qb + ", método dos componentes): Sj,ini = " + j(Rb.Sjini, 0) + " kN·m/rad; Mj,Rd = " + j(Rb.Mj, 1) + " kN·m";
if (!Rb.valida) Vb += " — NÃO VALE (sem classificação): " + Rb.motivos.join("; ");
else Vb += " — " + (Rb.classe ? Eb[Rb.classe] : "rigidez NÃO classificada (" + Ub.motivos[0] + ")") + (Ub.limRig ? " (rígida ≥ " + j(Ub.limRig, 0) + "; flexível ≤ " + j(Ub.limFlex, 0) + " kN·m/rad, 5.2.2.5)" : "") + "; " + (Fb[Rb.classeResist] || "resistência não classificada") + " (Mfull,Rd = " + j(Ub.Mfull, 1) + " kN·m, 5.2.3)" + (Ub.motivos.length ? "; " + Ub.motivos.join("; ") : "");
Ob.notas.push(Vb + ". " + sb.charAt(0).toUpperCase() + sb.slice(1) + " (o cálculo da estrutura trata o nó como rígido, a não ser com \"Rigidez das ligações: Considerar (mola Sj)\" na estrutura desenhada — aí a ponta da viga entra como mola Sj,ini/η, 5.1.2(4)).");
if (Rb.valida && Rb.classe !== "rigida") Ob.naoVerificado.push("A ligação é " + (Rb.classe ? Eb[Rb.classe] : "NÃO CLASSIFICADA pela rigidez") + " e o cálculo da estrutura a trata como RÍGIDA: deslocamentos e momentos do pórtico não conferem com a ligação real (" + sb + "; na estrutura desenhada, ligue \"Rigidez das ligações: Considerar (mola Sj)\").");
} else {
Rb.aviso = sb;
Ob.notas.push("Rigidez da ligação não calculada: " + Rb.motivos[0] + ".");
}
Ob.rigidez = Rb;
return Ob;
}
function Jb(Ob) { return String(Ob == null ? "" : Ob).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
var Kb = /(^|[^A-Za-z_\u00C0-\u024F])([tbh])([fw])(s|i|1|2)?(?![A-Za-z0-9_\u00C0-\u024F])/g;
function Lb(Ob) { return String(Ob == null ? "" : Ob).replace(Kb, function (Pb, Qb, Rb, Sb, Tb) { return Qb + Rb + "<sub>" + Sb + (Tb || "") + "</sub>"; }); }
function Mb(Ob, Pb) {
if (!Ob || !Ob.verificacoes) return "";
var Qb = "<h3>" + Jb(Pb || Ob.nome || Ob.tipo) + "</h3><p><b>" + Jb(Ob.resumo || "") + "</b> — " + (Ob.aConfirmar ? "<b>A CONFIRMAR NO CÁLCULO</b> — pré-dimensionada pelo peso próprio, não aprovada" : (Ob.ok ? "PASSA" : "NÃO PASSA")) + " (aproveitamento " + j(Ob.razao * 100, 0) + " %; governa: " + Lb(Jb(Ob.governante || "—")) + ")" + (Ob.estimativa ? " <b>[ESTIMATIVA]</b>" : "") + "</p>";
Ob.verificacoes.forEach(function (Rb) {
Qb += "<h4>" + Lb(Jb(Rb.nome)) + " — " + Lb(Jb(Rb.item)) + "</h4><ul>" + i(Rb.passos).map(function (Sb) { return "<li>" + Lb(Jb(Sb.rotulo)) + (Sb.formula ? ' <span class="eq">' + Lb(Jb(Sb.formula)) + "</span>" : "") + (Sb.valor != null && Sb.valor !== "" ? " = <b>" + Lb(Jb(Sb.valor)) + "</b>" : "") + (Sb.extra ? ' <span class="nota">' + Lb(Jb(Sb.extra)) + "</span>" : "") + "</li>"; }).join("") +
"<li>Solicitante " + j(Rb.solicitante, 2) + " " + Jb(Rb.unidade) + " / resistente " + j(Rb.resistencia, 2) + " " + Jb(Rb.unidade) + " → razão <b>" + j(Rb.razao, 3) + "</b> " + (Rb.razao <= 1 + 1e-9 ? "(ok)" : "(NÃO PASSA)") + "</li></ul>";
});
if (Ob.rigidez && i(Ob.rigidez.passos).length) Qb += "<h4>Rigidez rotacional inicial e momento resistente — " + qb + " (6.2.7, 6.3, 5.2.2 e 5.2.3)" + (Ob.rigidez.valida ? "" : " — NÃO VALE") + "</h4><ul>" + Ob.rigidez.passos.map(function (Rb) { return "<li>" + Lb(Jb(Rb.rotulo)) + (Rb.formula ? ' <span class="eq">' + Lb(Jb(Rb.formula)) + "</span>" : "") + (Rb.valor != null && Rb.valor !== "" ? " = <b>" + Lb(Jb(Rb.valor)) + "</b>" : "") + (Rb.extra ? ' <span class="nota">' + Lb(Jb(Rb.extra)) + "</span>" : "") + "</li>"; }).join("") + "<li><b>" + Jb(Ob.rigidez.aviso) + "</b></li></ul>" + Hb(Ob.rigidez);
if (Ob.reforcos.length) Qb += "<p><b>Reforços:</b> " + Ob.reforcos.map(Jb).join("; ") + ".</p>";
if (Ob.naoVerificado.length) Qb += "<p><b>Não verificado:</b></p><ul>" + Ob.naoVerificado.map(function (Rb) { return "<li>" + Jb(Rb) + "</li>"; }).join("") + "</ul>";
if (Ob.notas.length) Qb += "<ul>" + Ob.notas.map(function (Rb) { return "<li>" + Jb(Rb) + "</li>"; }).join("") + "</ul>";
return Qb;
}
var Nb = { verificar: pb, FUNCOES: lb, memorialHtml: Mb, pilarLocal: ba, painel: ca, linhaExcentrica: _, tstub: Pa, nervura: Sa, NAO_DIM: ib, ehTubo: $a,
cantoneiraDupla: da, cantoneiraSimples: ea, chapaSimples: fa, chapaTopoCurta: ga, cantoneiraAssento: ha, chapaExtendida: la, chapaAjustada: oa,
talasMesa: pa, soldadaDireta: qa, misula: ta, vigaRecortada: ua, emendaVigaTalas: wa, emendaPilarTalas: xa,
placaBase: Aa, placaBaseEnrijecida: Ba, barraCisalhamento: Ca, gussetContravento: Ea, noTubular: Fa, consolo: Ha };
Nb.rigidez4E = Bb; Nb.rigidezSoldada = Cb; Nb.classificarLigacao = Db; Nb.anexarRigidez = Ib; Nb.secaoI = tb; Nb.omega = ub; Nb.curvaMomentoRotacao = Gb; Nb.curvaSvg = Hb; Nb.AVISO_ANALISE = sb;
a.AcoLigCalc2 = Nb;
if (typeof module !== "undefined" && module.exports) module.exports = Nb;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
