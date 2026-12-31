/*RA:310ef0adcc18b5c67555f0fb0fcff43f:423d479a955adb089545f54964cffdd8*/
(function (a) {
"use strict";
function b(Mb, Nb) { if (a[Mb]) return a[Mb]; if (typeof require === "function") { try { return require(Nb); } catch (Ob) {} } return null; }
function c() { return b("Prancha", "./prancha.js"); }
function d() { return b("AcoPranchas", "./acopranchas.js"); }
function e() { return b("ElePranchas", "./elepranchas.js"); }
function f() { return b("EleTabelas", "./eletabelas.js"); }
function g(Mb) { return Array.isArray(Mb) ? Mb : []; }
function h(Mb) { return Mb == null ? "" : String(Mb); }
function i(Mb) { return typeof Mb === "number" && isFinite(Mb); }
function j(Mb) { return i(Mb) ? String(Math.round(Mb * 1000) / 1000) : "NaN"; }
function k(Mb) { return h(Mb).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function l(Mb, Nb) { if (!i(Mb)) return "-"; Nb = Nb == null ? 2 : Nb; var Ob = Math.pow(10, Nb); return (Math.round(Mb * Ob) / Ob).toFixed(Nb).replace(".", ","); }
function m(Mb) { return ("0" + Mb).slice(-2); }
function n() { var Mb = new Date(); return m(Mb.getDate()) + "/" + m(Mb.getMonth() + 1) + "/" + Mb.getFullYear(); }
var o = "Arial, Helvetica, sans-serif";
function p(Mb) { var Nb = Mb.texto; Mb.texto = function (Ob, Pb, Qb, Rb, Sb) { var Tb = {}, Ub; for (Ub in Sb || {}) Tb[Ub] = Sb[Ub]; if (Tb.peso == null) Tb.peso = 0; return Nb.call(this, Ob, Pb, Qb, Rb, Tb); }; return Mb; }
var q = "#c00000";
var r = { tom: "#1479b8", int: "#14903e", intClaro: "#7fd36b", lumA: "#1d9db3", lumB: "#e0901f", quadro: "#222222", texto: "#111111",
arq: "#a7a7a7", teto: "#4a4a4a", direta: "#e8735a", alta: "#1f3fe0", media: "#2a9d3c", baixa: "#d9529b", piso: "#c98a2e", calha: "#8a7f1f",
fio: "#1a1a1a", barra: "#1f2328", qgbt: "#b8bec6", rede: "#1e63c4", pe: "#1f8a3b" };
var s = {
"REF-ARQ": [0.18, r.arq], "REF-ARQ-MOV": [0.12, r.arq], "REF-ARQ-PAR": [0.35, "#4d4d4d"], "REF-ARQ-VAO": [0.13, r.arq], "REF-EL-TETO": [0.3, r.teto], "REF-EL-DIRETA": [0.3, r.direta], "REF-EL-ALTA": [0.3, r.alta],
"REF-EL-MEDIA": [0.3, r.media], "REF-EL-BAIXA": [0.3, r.baixa], "REF-EL-PISO": [0.3, r.piso, "2 1.2"], "REF-CALHA": [0.3, r.calha], "REF-CORDOALHA": [0.3, r.pe, "1.2 0.8"],
"REF-TOM": [0.25, r.tom], "REF-INT": [0.25, r.int], "REF-LUM": [0.25, r.lumA], "REF-LUM2": [0.25, r.lumB], "REF-QD": [0.3, r.quadro], "REF-FIO": [0.2, r.fio],
"REF-TAB": [0.2, "#000"], "REF-TAB-F": [0.35, "#000"], "REF-UNI": [0.25, "#1f2328"], "REF-BARRA": [0.9, r.barra], "REF-BARRA-N": [0.35, "#1e63c4"], "REF-BARRA-PE": [0.35, "#1f8a3b"], "REF-QGBT": [0.25, r.qgbt, "3 1.5"], "REF-REDE": [0.35, r.rede],
"REF-FIO-F": [0.25, "#c62828"], "REF-FIO-N": [0.25, "#1e63c4"], "REF-FIO-PE": [0.25, "#1f8a3b"],
"REF-PE": [0.25, r.pe], "REF-DET": [0.25, "#000"], "REF-DET-F": [0.13, "#555"], "REF-COTA": [0.13, "#1f3fe0"], "REF-HACH": [0.1, "#888"], "REF-DET-MAG": [0.25, "#1e63c4"], "REF-DET-CIANO": [0.25, "#6b7280"]
};
(function () { g(e() && e().PENAS).forEach(function (Mb) { if (Mb.ref && s[Mb.ref]) { s[Mb.ref][0] = Mb.mm; s[Mb.ref][1] = Mb.cor; if (Mb.dash) s[Mb.ref][2] = Mb.dash; } }); })();
function t() {
var Mb = e().estilo();
Object.keys(s).forEach(function (Nb) { Mb.camadas[Nb] = { mm: s[Nb][0], cor: s[Nb][1], dash: s[Nb][2] || null }; });
return Mb;
}
function u(Mb) { return ' data-cam="' + Mb + '"'; }
function v(Mb, Nb, Ob, Pb, Qb, Rb) { Mb.linha(Nb, Ob, Pb, Qb, Rb, u(Rb)); }
function w(Mb, Nb, Ob, Pb, Qb, Rb) { Mb.ret(Nb, Ob, Pb, Qb, Rb, u(Rb)); }
function x(Mb, Nb, Ob, Pb, Qb) { Mb.circ(Nb, Ob, Pb, Qb, u(Qb)); }
function y(Mb, Nb, Ob, Pb) { Mb.poli(Nb, Ob, !!Pb, u(Ob)); }
function z(Mb, Nb, Ob, Pb) { Mb.cheio(Nb, Ob, u(Pb || "REF-TAB")); }
var A = 2.0;
function B(Mb, Nb, Ob, Pb, Qb, Rb) { Rb = Rb || {}; if (!Rb.miudo && Qb < A) Qb = A; Rb.attr = (Rb.attr || "") + ' data-cam="' + (Rb.cor === q ? "ELE-PEND" : "ELE-TEXTO") + '"'; return Mb.texto(Nb, Ob, Pb, Qb, Rb); }
function C(Mb, Nb, Ob, Pb, Qb, Rb) { var Sb = []; for (var Tb = 0; Tb < 20; Tb++) Sb.push([Nb + Pb * Math.cos(Tb * Math.PI / 10), Ob + Pb * Math.sin(Tb * Math.PI / 10)]); z(Mb, Sb, Qb, Rb); }
function D(Mb, Nb, Ob) { var Pb = Math.cos(Ob || 0), Qb = Math.sin(Ob || 0); return function (Rb, Sb) { return [Mb + Rb * Pb - Sb * Qb, Nb + Rb * Qb + Sb * Pb]; }; }
function E(Mb, Nb, Ob) { var Pb = [[0, -0.75], [1.2, -0.75], [1.2, 0.75], [0, 0.75]].map(function (Rb) { return Nb(Rb[0], Rb[1]); }); y(Mb, Pb, Ob, true); var Qb = Nb(0.6, 0); x(Mb, Qb[0], Qb[1], 0.3, Ob); }
function F(Mb, Nb, Ob, Pb, Qb, Rb) {
var Sb = D(Nb, Ob, Pb); E(Mb, Sb, "REF-TOM");
var Tb = Rb ? [-1.45, 1.45] : [0];
Tb.forEach(function (Ub) {
var Vb = Sb(1.2, 0), Wb = Sb(1.9, Ub); v(Mb, Vb[0], Vb[1], Wb[0], Wb[1], "REF-TOM");
var Xb = [[1.9, Ub - 1.35], [4.6, Ub], [1.9, Ub + 1.35]].map(function (Yb) { return Sb(Yb[0], Yb[1]); });
if (Qb === "alta") z(Mb, Xb, r.tom, "REF-TOM");
else if (Qb === "media") z(Mb, [[1.9, Ub], [4.6, Ub], [1.9, Ub + 1.35]].map(function (Yb) { return Sb(Yb[0], Yb[1]); }), r.tom, "REF-TOM");
y(Mb, Xb, "REF-TOM", true);
});
return { r: 4.8, cen: Sb(2.6, 0) };
}
function G(Mb, Nb, Ob, Pb) {
var Qb = D(Nb, Ob, Pb); E(Mb, Qb, "REF-TOM");
var Rb = Qb(1.2, 0), Sb = Qb(1.8, 0); v(Mb, Rb[0], Rb[1], Sb[0], Sb[1], "REF-TOM");
var Tb = [[1.8, -1.9], [5.2, 0], [1.8, 1.9]].map(function (Wb) { return Qb(Wb[0], Wb[1]); }); z(Mb, Tb, r.tom, "REF-TOM"); y(Mb, Tb, "REF-TOM", true);
var Ub = Qb(1.8, -2.4), Vb = Qb(1.8, 2.4); v(Mb, Ub[0], Ub[1], Vb[0], Vb[1], "REF-TOM");
return { r: 5.4, cen: Qb(3, 0) };
}
function H(Mb, Nb, Ob, Pb, Qb, Rb, Sb) {
var Tb = D(Nb, Ob, Pb), Ub = Math.max(1, Math.min(3, Qb || 1)); E(Mb, Tb, "REF-INT");
var Vb = Ub === 1 ? [0] : (Ub === 2 ? [-1.25, 1.25] : [-2.3, 0, 2.3]);
var Wb = Tb(1.2, 0), Xb = Tb(2.0, 0); v(Mb, Wb[0], Wb[1], Xb[0], Xb[1], "REF-INT");
if (Ub > 1) { var Yb = Tb(2.0, Vb[0]), Zb = Tb(2.0, Vb[Vb.length - 1]); v(Mb, Yb[0], Yb[1], Zb[0], Zb[1], "REF-INT"); }
Vb.forEach(function (bc, cc) {
var dc = Tb(2.0, bc), ec = Tb(3.1, bc); v(Mb, dc[0], dc[1], ec[0] - (ec[0] - dc[0]) * 0.0, ec[1], "REF-INT");
var fc = Rb && (Rb === true || Rb[cc]);
C(Mb, ec[0], ec[1], 1.05, fc ? r.int : r.intClaro, "REF-INT"); x(Mb, ec[0], ec[1], 1.05, "REF-INT");
});
if (Sb) { var _b = [[2.0, 3.3], [4.4, 4.5], [2.0, 5.7]].map(function (bc) { return Tb(bc[0], bc[1]); }); z(Mb, _b, r.tom, "REF-TOM"); y(Mb, _b, "REF-TOM", true); var $b = Tb(2.0, Vb[Vb.length - 1]), ac = Tb(2.0, 4.5); v(Mb, $b[0], $b[1], ac[0], ac[1], "REF-INT"); }
return { r: 4.4, cen: Tb(3.1, 0) };
}
function I(Mb, Nb, Ob) { x(Mb, Nb, Ob, 3.0, "REF-LUM"); x(Mb, Nb, Ob, 2.5, "REF-LUM"); x(Mb, Nb, Ob, 0.95, "REF-LUM2"); x(Mb, Nb, Ob, 0.5, "REF-LUM2"); return { r: 3.1, cen: [Nb, Ob] }; }
function J(Mb, Nb, Ob, Pb) {
var Qb = D(Nb, Ob, Pb); E(Mb, Qb, "REF-LUM"); var Rb = [];
for (var Sb = 0; Sb <= 12; Sb++) { var Tb = -Math.PI / 2 + Sb * Math.PI / 12; Rb.push(Qb(1.8 + 2.2 * Math.cos(Tb), 2.2 * Math.sin(Tb))); }
y(Mb, Rb, "REF-LUM", true); var Ub = Qb(2.4, 0); x(Mb, Ub[0], Ub[1], 0.6, "REF-LUM2"); return { r: 4.2, cen: Qb(2.6, 0) };
}
function K(Mb, Nb, Ob, Pb, Qb) {
var Rb = D(Nb, Ob, Pb), Sb = 2.4, Tb = (Qb || 8) / 2, Ub = [[0, -Tb], [Sb, -Tb], [Sb, Tb], [0, Tb]].map(function (Vb) { return Rb(Vb[0], Vb[1]); });
z(Mb, [[0, -Tb], [Sb, Tb], [0, Tb]].map(function (Vb) { return Rb(Vb[0], Vb[1]); }), r.quadro, "REF-QD"); y(Mb, Ub, "REF-QD", true); return { r: Tb + 1, cen: Rb(Sb / 2, 0) };
}
function L(Mb, Nb, Ob) { w(Mb, Nb - 2.2, Ob - 2.2, 4.4, 4.4, "REF-QD"); v(Mb, Nb - 0.9, Ob, Nb + 0.9, Ob, "REF-QD"); return { r: 3.2, cen: [Nb, Ob] }; }
function M(Mb, Nb, Ob) { x(Mb, Nb, Ob, 2.6, "REF-TOM"); B(Mb, Nb, Ob - 0.4, "M", 1.6, { al: "C", cor: r.tom }); B(Mb, Nb, Ob + 1.7, "1F", 1.1, { al: "C", cor: r.tom }); return { r: 3, cen: [Nb, Ob] }; }
function N(Mb, Nb, Ob, Pb) { var Qb = D(Nb, Ob, Pb); E(Mb, Qb, "REF-TOM"); var Rb = Qb(3.2, 0); x(Mb, Rb[0], Rb[1], 1.6, "REF-TOM"); var Sb = Qb(1.2, 0), Tb = Qb(1.6, 0); v(Mb, Sb[0], Sb[1], Tb[0], Tb[1], "REF-TOM"); var Ub = Qb(4.8, -1), Vb = Qb(4.8, 1); v(Mb, Ub[0], Ub[1], Vb[0], Vb[1], "REF-TOM"); return { r: 5, cen: Rb }; }
function O(Mb, Nb, Ob) {
x(Mb, Nb, Ob, 2.6, "REF-DET"); for (var Pb = 0; Pb < 6; Pb++) { var Qb = Pb * Math.PI / 6; v(Mb, Nb - 2.6 * Math.cos(Qb), Ob - 2.6 * Math.sin(Qb), Nb + 2.6 * Math.cos(Qb), Ob + 2.6 * Math.sin(Qb), "REF-DET"); }
v(Mb, Nb + 2.6, Ob, Nb + 5, Ob, "REF-PE"); v(Mb, Nb + 5, Ob - 1.4, Nb + 5, Ob + 1.4, "REF-PE"); v(Mb, Nb + 5.8, Ob - 0.9, Nb + 5.8, Ob + 0.9, "REF-PE"); v(Mb, Nb + 6.6, Ob - 0.4, Nb + 6.6, Ob + 0.4, "REF-PE"); return { r: 3, cen: [Nb, Ob] };
}
function P(Mb, Nb, Ob, Pb, Qb, Rb, Sb, Tb) {
Sb = Sb || 1.6; Tb = Tb || "REF-FIO"; var Ub = Qb, Vb = -Pb; if (Vb > 0 || (Math.abs(Vb) < 1e-9 && Ub < 0)) { Ub = -Ub; Vb = -Vb; }
if (Rb === "R" || Rb === "T") v(Mb, Nb, Ob, Nb + Ub * Sb, Ob + Vb * Sb, Tb);
if (Rb === "R") return;
if (Rb !== "T") v(Mb, Nb - Ub * Sb * 0.75, Ob - Vb * Sb * 0.75, Nb + Ub * Sb, Ob + Vb * Sb, Tb);
if (Rb === "T") v(Mb, Nb + Ub * Sb - Pb * 0.6, Ob + Vb * Sb - Qb * 0.6, Nb + Ub * Sb + Pb * 0.6, Ob + Vb * Sb + Qb * 0.6, Tb);
if (Rb === "N") v(Mb, Nb + Ub * Sb, Ob + Vb * Sb, Nb + Ub * Sb - Vb * 1.0, Ob + Vb * Sb + Ub * 1.0, Tb);
}
function Q(Mb) { this.c = Mb || 6; this.m = {}; }
Q.prototype.chaves = function (Mb) { var Nb = [], Ob = this.c; for (var Pb = Math.floor(Mb[0] / Ob); Pb <= Math.floor(Mb[2] / Ob); Pb++) for (var Qb = Math.floor(Mb[1] / Ob); Qb <= Math.floor(Mb[3] / Ob); Qb++) Nb.push(Pb + "," + Qb); return Nb; };
Q.prototype.seg = function (Mb, Nb) { var Ob = [Math.min(Mb[0], Nb[0]), Math.min(Mb[1], Nb[1]), Math.max(Mb[0], Nb[0]), Math.max(Mb[1], Nb[1])], Pb = this.m, Qb = { s: [Mb, Nb] }; this.chaves(Ob).forEach(function (Rb) { (Pb[Rb] = Pb[Rb] || []).push(Qb); }); };
Q.prototype.caixa = function (Mb, Nb) { var Ob = this.m, Pb = { b: Mb, p: Nb || 1 }; this.chaves(Mb).forEach(function (Qb) { (Ob[Qb] = Ob[Qb] || []).push(Pb); }); };
function R(Mb, Nb) {
var Ob = Mb[0][0], Pb = Mb[0][1], Qb = Mb[1][0], Rb = Mb[1][1];
if (Math.max(Ob, Qb) < Nb[0] || Math.min(Ob, Qb) > Nb[2] || Math.max(Pb, Rb) < Nb[1] || Math.min(Pb, Rb) > Nb[3]) return false;
if ((Ob >= Nb[0] && Ob <= Nb[2] && Pb >= Nb[1] && Pb <= Nb[3]) || (Qb >= Nb[0] && Qb <= Nb[2] && Rb >= Nb[1] && Rb <= Nb[3])) return true;
var Sb = 0, Tb = 1, Ub = Qb - Ob, Vb = Rb - Pb, Wb = [-Ub, Ub, -Vb, Vb], Xb = [Ob - Nb[0], Nb[2] - Ob, Pb - Nb[1], Nb[3] - Pb];
for (var Yb = 0; Yb < 4; Yb++) { if (Wb[Yb] === 0) { if (Xb[Yb] < 0) return false; } else { var Zb = Xb[Yb] / Wb[Yb]; if (Wb[Yb] < 0) { if (Zb > Tb) return false; if (Zb > Sb) Sb = Zb; } else { if (Zb < Sb) return false; if (Zb < Tb) Tb = Zb; } } }
return true;
}
Q.prototype.custo = function (Mb) {
var Nb = {}, Ob = 0, Pb = this;
var Qb = this.chaves(Mb);
for (var Rb = 0; Rb < Qb.length; Rb++) {
var Sb = Pb.m[Qb[Rb]]; if (!Sb) continue;
for (var Tb = 0; Tb < Sb.length; Tb++) {
var Ub = Sb[Tb]; if (Ub.v === Nb) continue; Ub.v = Nb;
if (Ub.b) { if (Ub.b[0] < Mb[2] && Ub.b[2] > Mb[0] && Ub.b[1] < Mb[3] && Ub.b[3] > Mb[1]) Ob += 1000 * Ub.p; }
else if (R(Ub.s, Mb)) Ob += 3;
}
}
return Ob;
};
function S(Mb) { return h(Mb).replace(/[^ABCRST]/g, ""); }
function T(Mb) { return h(Mb).replace(/\s*\([^)]*(ponto dedicado|decisão RA)[^)]*\)/gi, ""); }
function U(Mb, Nb) {
Nb = Nb || {};
if (!Mb || !Mb.ok) return { ok: false, motivo: "sem análise de circuitos" };
var Ob = f(), Pb = {}; g(Mb.pontos).forEach(function (ic) { Pb[ic.id] = ic; });
var Qb = {}; try { var Rb = e(); Qb = Rb && Rb._cargaFases ? Rb._cargaFases(Mb) : {}; } catch (ic) { Qb = {}; }
var Sb = {}; try { Sb = e() && e().vaInteiro ? e().vaInteiro(Mb) : {}; } catch (ic) { Sb = {}; }
var Tb = Mb.alimentador && i(Mb.alimentador.dv) ? Mb.alimentador.dv : null;
var Ub = {}; g(Mb.drs).forEach(function (ic) { g(ic.circuitos).forEach(function (jc) { Ub[jc] = ic.id; }); });
var Vb = g(Mb.circuitos).map(function (ic) {
var jc = ic.dim || {}, kc = {}, lc = {}, mc = 0;
g(ic.pontos).forEach(function (wc) {
var xc = Pb[wc]; if (!xc) return; var yc = i(xc.w) ? Math.round(xc.w) : (i(xc.va) ? Math.round(xc.va) : 0);
if (xc.kind === "luz") { var zc = Sb[xc.id] != null ? Sb[xc.id] : yc; kc[zc] = (kc[zc] || 0) + 1; } else if (xc.kind === "tug" || xc.kind === "tue") lc[yc] = (lc[yc] || 0) + 1;
mc += i(xc.w) ? xc.w : 0;
});
var nc = i(jc.va) ? jc.va : null, oc = nc && mc ? Math.min(1, mc / nc) : null, pc = S(ic.fases), qc = ic.tensao || jc.V;
var rc = {}, sc = {};
if (nc != null && pc) { var tc = pc.length, uc = (mc || nc) / tc; pc.split("").forEach(function (wc) { rc[wc] = uc; sc[wc] = i(jc.ib) ? jc.ib : nc / (qc || 127); }); }
var vc = []; if (!jc.ok) vc.push("dimensionamento não fechado" + (g(jc.motivos).length ? ": " + jc.motivos.join("; ") : ""));
return { id: h(ic.id).replace(/^C/, ""), desc: T(ic.nome), esquema: (pc.length > 1 ? pc.length + "F" : "F+N") + "+T", tensao: qc, luz: kc, tom: lc, va: nc, w: mc || null,
fases: pc, potFase: rc, iFase: sc, fp: oc, secao: jc.secao, pe: jc.pe, disj: jc.In, polos: ic.polos || pc.length || 1, curva: "C", icc: null, dv: i(jc.dv) ? jc.dv + (Tb || 0) : null,
dvParcial: i(jc.dv) ? jc.dv : null, dr: Ub[ic.id] || null, cabo: "Unipolar - PVC (70°C)", tipo: ic.tipo, pend: vc };
});
var Wb = Mb.demanda || {}, Xb = Wb.entrada || {}, Yb = (Mb.fases && Mb.fases.fases) || ["A", "B", "C"];
var Zb = { nome: "QGBT", ambiente: Mb.quadro && Mb.quadro.ambNome || "", fases: Yb, circuitos: Vb,
geral: { In: Mb.geral && Mb.geral.In, polos: Mb.geral && Mb.geral.polos || Yb.length, icc: null },
dps: Mb.dps && Mb.dps.exigido ? { qtd: Mb.dps.quantidade, uc: Mb.dps.uc_V, in: Mb.dps.in_kA, iimp: Mb.dps.iimp_kA, classe: Mb.dps.classe } : null,
drs: g(Mb.drs).map(function (ic) { return { id: ic.id, In: ic.In, mA: ic.sensibilidade_mA || 30, polos: ic.polos, circuitos: g(ic.circuitos).map(function (jc) { return h(jc).replace(/^C/, ""); }) }; }),
medicao: { disjuntor: Xb.disjuntor_A, condutor: Xb.condutor_mm2, fios: Xb.fios, eletroduto: Xb.eletrodutoPVC_mm, pe: Xb.pe_mm2, aterramento: Xb.aterramento_mm2, hastes: Xb.hastes, faixa: Xb.faixa, fonte: Xb.tabela ? "CEMIG ND-5.1, " + Xb.tabela : "" },
modulos: i(Mb.modulos) ? Mb.modulos : null, reserva: i(Mb.reserva) ? Mb.reserva : null, espacos: Mb.quadroModelo && i(Mb.quadroModelo.espacos) ? Mb.quadroModelo.espacos : null,
alimentador: Mb.alimentador ? { secao: Mb.alimentador.secao, pe: Mb.alimentador.pe, comprimento: Mb.alimentador.comprimento, provisorio: !!Mb.alimentador.provisorio, dv: Mb.alimentador.dv } : null,
demandaVA: i(Wb.demanda_kVA) ? Wb.demanda_kVA * 1000 : null };
var _b = { ok: true, origem: "OrçaPRO", quadros: [Zb], pavimentos: [], pendencias: g(Mb.pendencias).map(function (ic) { return ic.texto; }), norma: Ob ? Ob.NORMA : null, _A: Mb, _estado: Nb.estado || null, legendaCompleta: !!Nb.legendaCompleta };
var $b = Mb.leitura || {}, ac = g($b.pavimentos).length ? g($b.pavimentos) : [{ nome: "Térreo", cota: 0 }];
var bc = null; try { bc = e() && e()._letrasComando ? e()._letrasComando(Mb, Nb.estado) : null; } catch (ic) { bc = null; }
var cc = bc ? bc.mapa : {}, dc = {}; Vb.forEach(function (ic, jc) { g(Mb.circuitos[jc].pontos).forEach(function (kc) { dc[kc] = ic.id; }); });
var ec = {}; g(Mb.circuitos).forEach(function (ic) { ec[ic.id] = ic; });
var fc = b("EleCircuitos", "./elecircuitos.js"), gc = fc && fc.pavimentosComEletrica ? fc.pavimentosComEletrica(Mb) : null;
if (!gc || !gc.length) gc = ac.map(function (ic, jc) { return { k: jc, nome: ic.nome, cota: ic.cota }; }).slice(0, gc && !gc.length ? 1 : ac.length);
var hc = !!(Mb.pavTrecho && Object.keys(Mb.pavTrecho).length);
gc.forEach(function (ic) {
var jc = ic.k, kc = ac[jc] || { nome: ic.nome, cota: ic.cota };
var lc = Object.keys($b.porParede || {}).map(function (xc) { return $b.porParede[xc]; }).filter(function (xc) { return (xc.pav || 0) === jc && g(xc.pts).length >= 3; });
var mc = g($b.ambientes).filter(function (xc) { return (xc.pav || 0) === jc; });
var nc = g($b.paredesPlanta).filter(function (xc) { return (xc.pav || 0) === jc && g(xc.pts).length >= 3; });
var oc = { nome: h(kc.nome) || ("Pavimento " + (jc + 1)), k: jc, arq: { polis: (nc.length ? nc : lc).map(function (xc) { return { pts: xc.pts, cheio: true }; }), linhas: [], vaos: [] }, condutos: [], pontos: [],
ambientes: mc.map(function (xc) { return { nome: xc.nome, cx: xc.cx, cz: xc.cz, area: xc.area }; }) };
g($b.vaos).forEach(function (xc) {
if ((xc.pav || 0) !== jc) return; var yc = ($b.porParede || {})[xc.parede]; if (!yc) return;
var zc = Number(yc.rotY) || 0, Ac = [Math.cos(zc), -Math.sin(zc)], Bc = [Math.sin(zc), Math.cos(zc)], Cc = [yc.cx + Ac[0] * xc.t, yc.cz + Ac[1] * xc.t];
oc.arq.vaos.push({ m: Cc, u: Ac, nn: Bc, larg: xc.largura, esp: yc.espessura || 0.15, tipo: xc.tipo, abreFora: xc.abreFora, maoDireita: xc.maoDireita, correr: xc.correr || /correr/i.test(h(xc.famId)) });
});
var pc = []; lc.forEach(function (xc) { var yc = xc.pts; for (var zc = 0; zc < yc.length; zc++) pc.push([yc[zc], yc[(zc + 1) % yc.length]]); });
function qc(xc, yc, zc, Ac) {
var Bc = null, Cc = 1e9;
pc.forEach(function (Gc) { var Hc = Gc[0], Ic = Gc[1], Jc = Ic[0] - Hc[0], Kc = Ic[1] - Hc[1], Lc = Jc * Jc + Kc * Kc || 1e-9, Mc = Math.max(0, Math.min(1, ((xc - Hc[0]) * Jc + (yc - Hc[1]) * Kc) / Lc)), Nc = Hc[0] + Mc * Jc, Oc = Hc[1] + Mc * Kc, Pc = Math.hypot(xc - Nc, yc - Oc); if (Pc < Cc) { Cc = Pc; Bc = { p: [Nc, Oc], u: [Jc, Kc] }; } });
if (!Bc || Cc > 0.35) return null;
var Dc = Math.hypot(Bc.u[0], Bc.u[1]) || 1, Ec = -Bc.u[1] / Dc, Fc = Bc.u[0] / Dc;
if (i(zc) && ((zc - Bc.p[0]) * Ec + (Ac - Bc.p[1]) * Fc) < 0) { Ec = -Ec; Fc = -Fc; }
return { p: Bc.p, d: [Ec, Fc] };
}
var rc = kc.cota || 0, sc = (ac[jc + 1] || {}).cota;
g(Mb.pontos).forEach(function (xc) {
if ((xc.pav || 0) !== jc || !xc.caixaP) return;
var yc = mc.filter(function (Hc) { return Hc.id === xc.amb; })[0] || {}, zc = xc.caixaP[0], Ac = xc.caixaP[2], Bc = i(xc.h) ? xc.h : xc.caixaP[1];
var Cc = ec[dc[xc.id] ? "C" + dc[xc.id] : ""] || null, Dc = dc[xc.id] || "";
var Ec = { x: zc, z: Ac, alt: Bc, circ: Dc, cmd: cc[xc.id] || "", w: i(xc.w) ? Math.round(xc.w) : null, va: i(xc.va) ? (Sb[xc.id] != null ? Sb[xc.id] : Math.round(xc.va)) : null };
if (xc.kind === "luz") { Ec.tipo = Bc < 2.3 && Bc > 1.2 ? "arandela" : "luz"; Ec.w = xc.potLamp || Ec.w; }
else if (xc.kind === "interruptor") { var Fc = h(xc.tipoId); Ec.tipo = "int"; Ec.teclas = Number(Fc.replace(/\D/g, "")) || 1; Ec.paralelo = /^p/.test(Fc) || !!xc.paralelo; }
else if (xc.kind === "tue") { Ec.tipo = Bc >= 1.8 ? "forca" : "tomada"; Ec.classe = _(Bc); Ec.tue = true; }
else { Ec.tipo = "tomada"; Ec.classe = _(Bc); }
if (Ec.tipo !== "luz") { var Gc = qc(zc, Ac, yc.cx, yc.cz); if (Gc) { Ec.x = Gc.p[0]; Ec.z = Gc.p[1]; Ec.dir = Gc.d; } }
void Cc; oc.pontos.push(Ec);
});
if (Mb.quadro && Mb.quadro.f && jc === 0) { var tc = Mb.quadro.f, uc = qc(tc.x, tc.z, null, null), vc = Number(tc.rotY) || 0; oc.pontos.push({ tipo: "quadro", x: uc ? uc.p[0] : tc.x, z: uc ? uc.p[1] : tc.z, dir: [Math.sin(vc), Math.cos(vc)], nome: "QGBT", alt: 1.5 }); }
var wc = (Mb.grafo && Mb.grafo.trechos) || {};
Object.keys(wc).forEach(function (xc) {
var yc = wc[xc]; if (!yc || !yc.p1 || !yc.p2) return;
if (hc) { if (Mb.pavTrecho[xc] !== jc) return; } else { var zc = (Number(yc.p1.y) + Number(yc.p2.y)) / 2; if (zc < rc - 0.6 || (sc != null && zc >= sc - 0.4)) return; }
var Ac = g(Mb.porTrecho && Mb.porTrecho[xc]).map(function (Cc) { var Dc = ec[Cc], Ec = Dc && Dc.cond && Dc.cond[xc] || {}; return { c: h(Cc).replace(/^C/, ""), F: Ec.F || 0, N: Ec.N || 0, T: Ec.PE || 0, R: Ec.R || 0 }; });
var Bc = Mb.eletrodutos && Mb.eletrodutos[xc];
oc.condutos.push({ pts: [[yc.p1.x, yc.p1.y - rc, yc.p1.z], [yc.p2.x, yc.p2.y - rc, yc.p2.z]], tipo: $(yc.p1.y - rc, yc.p2.y - rc, yc.aplicacao === "piso"), dn: (Bc && Bc.dn) || yc.dn || 25, material: "pvc", fio: Ac });
});
_b.pavimentos.push(oc);
});
V(_b);
return _b;
}
function V(Mb) {
var Nb = {}, Ob = {};
g(Mb.pavimentos).forEach(function (Tb) { g(Tb.condutos).forEach(function (Ub) {
if (Ub.tipo === "calha" || !i(Ub.dn)) return; var Vb = 0, Wb = g(Ub.pts);
for (var Xb = 1; Xb < Wb.length; Xb++) Vb += Math.sqrt(Math.pow(Wb[Xb][0] - Wb[Xb - 1][0], 2) + Math.pow(Wb[Xb][1] - Wb[Xb - 1][1], 2) + Math.pow(Wb[Xb][2] - Wb[Xb - 1][2], 2));
var Yb = (Ub.material === "aco" ? "aco" : "pvc") + "|" + Ub.dn; Nb[Yb] = (Nb[Yb] || 0) + Vb; }); });
g(Mb.quadros).forEach(function (Tb) { g(Tb.circuitos).forEach(function (Ub) { if (i(Ub.secao)) Ob[Ub.secao] = (Ob[Ub.secao] || 0) + 1; }); });
function Pb(Tb, Ub) { var Vb = Ub, Wb = -1; Object.keys(Tb).forEach(function (Xb) { if (Tb[Xb] > Wb) { Wb = Tb[Xb]; Vb = Xb; } }); return Vb; }
var Qb = String(Pb(Nb, "pvc|25")).split("|"), Rb = e(), Sb = [];
g(Mb.quadros).forEach(function (Tb) { g(Tb.circuitos).forEach(function (Ub) { if (i(Ub.secao)) Sb.push(Ub.secao); }); });
Mb.matPadrao = Qb[0]; Mb.dnPadrao = Number(Qb[1]); Mb.secaoPadrao = Rb && Rb._secaoMaisUsada ? Rb._secaoMaisUsada(Sb) : Number(Pb(Ob, 2.5));
return Mb;
}
function W(Mb, Nb) { return !!(Mb && Mb.dn) && (Mb.dn !== (Nb.dnPadrao || 25) || (Mb.material === "aco" ? "aco" : "pvc") !== (Nb.matPadrao || "pvc")); }
function X(Mb) { return Mb === "aco" ? "aço" : "PVC"; }
function Y(Mb) { var Nb = fb(Mb.dn, Mb.material === "aco" ? "aco" : "pvc"); return "Ø" + Mb.dn + (Nb ? " (" + Nb + ")" : "") + " " + X(Mb.material); }
function Z(Mb) { var Nb = Mb.matPadrao || "pvc", Ob = Mb.dnPadrao || 25, Pb = fb(Ob, Nb); return "Ø" + Ob + " mm" + (Pb ? " (" + Pb + ")" : "") + " " + X(Nb); }
function _(Mb) { return !i(Mb) ? "baixa" : (Mb < 0.7 ? "baixa" : (Mb < 1.6 ? "media" : "alta")); }
function $(Mb, Nb, Ob, Pb) {
var Qb = Pb || 2.5;
if (Ob || (Mb < 0.12 && Nb < 0.12)) return "piso";
if (Mb >= Qb && Nb >= Qb) return "teto";
if (Math.abs(Mb - Nb) > 0.05) return "direta";
var Rb = (Mb + Nb) / 2; return Rb < 0.7 ? "baixa" : (Rb < 1.6 ? "media" : "alta");
}
function aa(Mb, Nb, Ob) {
Ob = Ob || {};
if (!Mb) return { ok: false, motivo: "sem projeto do QiBuilder" };
var Pb = { R: "A", S: "B", T: "C" }, Qb = {}, Rb = {}, Sb = 0;
function Tb(tc) { if (!tc) return ""; if (!Rb[tc]) { var uc = "abcdefghijklmnopqrstuvwxyz", vc = Sb++; Rb[tc] = vc < 26 ? uc.charAt(vc) : uc.charAt(Math.floor(vc / 26) - 1) + uc.charAt(vc % 26); } return Rb[tc]; }
var Ub = {}; g(Mb.pontos).forEach(function (tc) { Ub[tc.id] = tc; });
var Vb = g(Nb).map(function (tc) {
var uc = g(Mb.quadros).filter(function (yc) { return yc.nome === tc.quadro; })[0] || {}, vc = uc.alimentador || {};
var wc = i(vc.quedaParcialPct) ? vc.quedaParcialPct : null;
var xc = tc.linhas.map(function (yc) {
var zc = {}, Ac = {}, Bc = g(Mb.circuitos).filter(function (Ic) { return Ic.numero === yc.numero && Ic.quadro === tc.quadro; })[0] || {};
var Cc = /ilumina/i.test(h(Bc.utilizacao) + " " + h(yc.descricao));
Object.keys(yc.porPotencia || {}).forEach(function (Ic) { (Cc ? zc : Ac)[Ic] = (Cc ? zc : Ac)[Ic] || 0; (Cc ? zc : Ac)[Ic] += yc.porPotencia[Ic]; });
var Dc = h(yc.fases).replace(/[^RST]/g, ""), Ec = yc.tensaoV, Fc = {}, Gc = {};
Dc.split("").forEach(function (Ic) { if (!Ic) return; Fc[Ic] = i(yc[Ic]) ? yc[Ic] : null; Gc[Ic] = i(yc.ib) ? yc.ib : null; });
var Hc = g(yc.problemas).filter(function (Ic) { return Ic.nivel === "erro" || Ic.nivel === "pendente"; }).map(function (Ic) { return Ic.texto || Ic.msg || ""; });
return { id: String(yc.numero), desc: yc.quadro ? "Alimentação do " + yc.quadro : h(yc.descricao) || h(Bc.utilizacao), esquema: h(yc.esquema), tensao: Ec, luz: zc, tom: Ac, va: yc.va, w: yc.w, fases: Dc, potFase: Fc, iFase: Gc,
fp: yc.va ? Math.round(yc.w / yc.va * 100) / 100 : null, secao: yc.secao, disj: yc.disjuntor, polos: Dc.length || 1, curva: yc.curva || "", icc: yc.icc, dv: i(yc.dvParcial) ? yc.dvParcial + (wc || 0) : null, dvParcial: yc.dvParcial,
dr: null, cabo: "Unipolar - PVC (70°C)", reserva: !!yc.reserva, quadroFilho: yc.quadro || null, pend: Hc };
});
Qb[tc.quadro] = 1;
return { nome: tc.quadro, ambiente: "", fases: ["R", "S", "T"], circuitos: xc, alimentadoPor: tc.alimentadoPor || "",
geral: { In: vc.disjuntor && vc.disjuntor.In, polos: vc.nFases || 3, icc: vc.disjuntor && vc.disjuntor.icc_kA, curva: vc.disjuntor && vc.disjuntor.curva },
dps: null, drs: [], medicao: null, alimentador: vc.secaoMm2 ? { secao: vc.secaoMm2, esquema: vc.esquema, dv: wc } : null,
demandaVA: tc.demanda && i(tc.demanda.demandaKVA) ? tc.demanda.demandaKVA * 1000 : null, potInstVA: tc.total && tc.total.va,
pendQiB: "DR e DPS não lidos do arquivo do QiBuilder: conferir no quadro" };
});
var Wb = g(Mb.pavimentos), Xb = {};
g(Mb.condutos).forEach(function (tc) { var uc = tc.pontos[0], vc = tc.pontos[tc.pontos.length - 1]; if (tc.de) Xb[tc.de] = uc; if (tc.para) Xb[tc.para] = vc; });
var Yb = {};
g(Mb.condutos).forEach(function (tc, uc) {
if (!tc.de || !tc.para) return; var vc = 0; for (var wc = 0; wc + 1 < tc.pontos.length; wc++) vc += Math.hypot(tc.pontos[wc].x - tc.pontos[wc + 1].x, tc.pontos[wc].y - tc.pontos[wc + 1].y, tc.pontos[wc].z - tc.pontos[wc + 1].z);
(Yb[tc.de] = Yb[tc.de] || []).push({ to: tc.para, e: uc, L: vc }); (Yb[tc.para] = Yb[tc.para] || []).push({ to: tc.de, e: uc, L: vc });
});
var Zb = 0.15, _b = 0.05, $b = {}, ac = { tolerancia: 0, calha: 0 };
g(Mb.condutos).forEach(function (tc) { if (tc.de) $b[tc.de] = tc.pontos[0]; if (tc.para) $b[tc.para] = tc.pontos[tc.pontos.length - 1]; });
g(Mb.pontos).forEach(function (tc) { if (tc.cx != null && !$b[tc.cx] && i(tc.x) && i(tc.y) && i(tc.z)) $b[tc.cx] = { x: tc.x, y: tc.y, z: tc.z }; });
function bc(tc, uc, vc, wc, xc) { (Yb[tc] = Yb[tc] || []).push({ to: uc, e: vc, L: wc }); (Yb[uc] = Yb[uc] || []).push({ to: tc, e: vc, L: wc }); ac[xc]++; }
var cc = Object.keys($b);
for (var dc = 0; dc < cc.length; dc++) for (var ec = dc + 1; ec < cc.length; ec++) {
var fc = $b[cc[dc]], gc = $b[cc[ec]], hc = Math.sqrt(Math.pow(fc.x - gc.x, 2) + Math.pow(fc.y - gc.y, 2) + Math.pow(fc.z - gc.z, 2));
if (hc > 1e-9 && hc <= Zb && !(Yb[cc[dc]] || []).some(function (tc) { return String(tc.to) === String(cc[ec]); })) { bc(cc[dc], cc[ec], -1, hc, "tolerancia"); }
}
g(Mb.condutos).forEach(function (tc, uc) {
if (tc.tipo !== "eletrocalha" || !tc.de || !tc.para) return;
var vc = tc.pontos, wc = [0]; for (var xc = 0; xc + 1 < vc.length; xc++) wc.push(wc[xc] + Math.sqrt(Math.pow(vc[xc + 1].x - vc[xc].x, 2) + Math.pow(vc[xc + 1].y - vc[xc].y, 2) + Math.pow(vc[xc + 1].z - vc[xc].z, 2)));
var yc = wc[wc.length - 1], zc = (i(tc.larg) ? tc.larg / 2000 : 0.05) + _b; if (!(yc > 0)) return;
cc.forEach(function (Ac) {
if (String(Ac) === String(tc.de) || String(Ac) === String(tc.para)) return; var Bc = $b[Ac], Cc = null;
for (var Dc = 0; Dc + 1 < vc.length; Dc++) {
var Ec = vc[Dc].x, Fc = vc[Dc].y, Gc = vc[Dc].z, Hc = vc[Dc + 1].x - Ec, Ic = vc[Dc + 1].y - Fc, Jc = vc[Dc + 1].z - Gc, Kc = Hc * Hc + Ic * Ic + Jc * Jc; if (!(Kc > 0)) continue;
var Lc = Math.max(0, Math.min(1, ((Bc.x - Ec) * Hc + (Bc.y - Fc) * Ic + (Bc.z - Gc) * Jc) / Kc)), Mc = Math.sqrt(Math.pow(Bc.x - Ec - Lc * Hc, 2) + Math.pow(Bc.y - Fc - Lc * Ic, 2) + Math.pow(Bc.z - Gc - Lc * Jc, 2));
if (!Cc || Mc < Cc.d) Cc = { d: Mc, s: wc[Dc] + Lc * Math.sqrt(Kc) };
}
if (Cc && Cc.d <= zc && Cc.s > 1e-6 && Cc.s < yc - 1e-6) { bc(Ac, tc.de, uc, Cc.s, "calha"); Yb[tc.para].push({ to: Ac, e: uc, L: yc - Cc.s }); (Yb[Ac]).push({ to: tc.para, e: uc, L: yc - Cc.s }); }
});
});
function ic(tc, uc) {
if (tc == null || uc == null || tc === uc) return [];
var vc = {}, wc = {}, xc = {}, yc = [[0, tc]]; vc[tc] = 0;
while (yc.length) {
yc.sort(function (Dc, Ec) { return Dc[0] - Ec[0]; }); var zc = yc.shift(), Ac = zc[1]; if (xc[Ac]) continue; xc[Ac] = 1; if (String(Ac) === String(uc)) break;
g(Yb[Ac]).forEach(function (Dc) { var Ec = zc[0] + Dc.L; if (vc[Dc.to] == null || Ec < vc[Dc.to]) { vc[Dc.to] = Ec; wc[Dc.to] = { u: Ac, e: Dc.e }; yc.push([Ec, Dc.to]); } });
if (yc.length > 4000) break;
}
if (!wc[uc]) return null; var Bc = [], Cc = uc; while (String(Cc) !== String(tc)) { Bc.push(wc[Cc].e); Cc = wc[Cc].u; } return Bc;
}
var jc = {}, kc = 0, lc = 0, mc = [];
function nc(tc, uc, vc, wc, xc, yc) {
var zc = jc[tc] = jc[tc] || {}, Ac = uc + "|" + vc, Bc = zc[Ac] = zc[Ac] || { c: vc, q: uc, F: 0, N: 0, T: 0, R: 0 };
if (wc !== "R") { Bc[wc] = Math.max(Bc[wc], xc); return Bc; }
Bc.cmds = Bc.cmds || {}; Bc.cmds[yc || "?"] = 1; var Cc = Object.keys(Bc.cmds); Bc.R = Cc.length; Bc.cmd = Cc.filter(function (Dc) { return Dc !== "?"; }).join(","); return Bc;
}
function oc(tc) { var uc = /^(\d)F/.exec(h(tc)); var vc = uc ? +uc[1] : 1; return { F: vc, N: /N/.test(h(tc).replace(/^\dF/, "")) || /^F\+N/.test(tc) ? 1 : 0, T: /T/.test(tc) ? 1 : 0 }; }
g(Mb.circuitos).forEach(function (tc) {
if (tc.alimentador) return; var uc = g(Mb.quadros).filter(function (xc) { return xc.nome === tc.quadro; })[0]; if (!uc || !uc.cxQid) return;
var vc = oc(tc.esquema), wc = {};
g(tc.pontos).forEach(function (xc) {
var yc = Ub[xc]; if (!yc || wc[yc.cx]) return; wc[yc.cx] = 1;
var zc = ic(uc.cxQid, yc.cx); if (zc == null) { kc++; if (!Yb[yc.cx]) lc++; mc.push({ q: h(tc.quadro), c: String(tc.numero), pid: xc, cx: yc.cx }); return; }
zc.forEach(function (Ac) { if (Ac < 0) return; nc(Ac, h(tc.quadro), String(tc.numero), "F", vc.F); nc(Ac, h(tc.quadro), String(tc.numero), "N", vc.N); nc(Ac, h(tc.quadro), String(tc.numero), "T", vc.T); });
});
});
var pc = {}; g(Mb.pontos).forEach(function (tc) { if (tc.kind === "comando" && tc.comando) (pc[tc.comando] = pc[tc.comando] || []).push(tc); });
g(Mb.pontos).forEach(function (tc) {
if (tc.kind !== "luz" || !tc.comando || !pc[tc.comando]) return;
var uc = pc[tc.comando][0], vc = ic(uc.cx, tc.cx); if (!vc) return;
vc.forEach(function (wc) { if (wc >= 0) nc(wc, h(tc.quadro), String(tc.circuito || "?"), "R", 1, Tb(tc.comando)); });
});
var qc = {}; Wb.forEach(function (tc, uc) { qc[tc.id] = 0; void uc; });
var rc = { ok: true, origem: "QiBuilder", quadros: Vb, pavimentos: [], pendencias: [], dnPadrao: 25, secaoPadrao: 2.5, avisos: kc ? [kc + " ponto(s) sem caminho de conduto até o quadro, a fiação deles não aparece na planta: " + lc + " com a caixa sem nenhum eletroduto no arquivo e " + (kc - lc) + " em trechos de eletroduto que não chegam ao quadro (lacuna de mais de " + l(Zb * 100, 0) + " cm no desenho)" + (ac.tolerancia || ac.calha ? "; ligações feitas pelo OrçaPRO: " + ac.tolerancia + " por tolerância de caixa (até " + l(Zb * 100, 0) + " cm) e " + ac.calha + " de ponta sobre eletrocalha" : "")] : [] };
rc.rotas = { semRota: kc, semConduto: lc, ligTolerancia: ac.tolerancia, ligCalha: ac.calha, semRotaPontos: mc };
var sc = Ob.arq || {};
Wb.forEach(function (tc) {
var uc = { nome: tc.nome, arq: { linhas: g((sc.porPavimento || {})[tc.nome]), polis: [], vaos: [] }, condutos: [], pontos: [], ambientes: [] };
g(Mb.condutos).forEach(function (xc, yc) {
if (xc.pav !== tc.id) return;
var zc = xc.pontos.map(function (Gc) { return [Gc.x, Gc.z, -Gc.y]; }), Ac = xc.pontos[0], Bc = xc.pontos[xc.pontos.length - 1];
var Cc = Object.keys(jc[yc] || {}).map(function (Gc) { return jc[yc][Gc]; }).sort(function (Gc, Hc) { return (+Gc.c || 0) - (+Hc.c || 0); });
var Dc = xc.tipo === "eletrocalha" ? "calha" : (xc.posicaoVertical === 5 ? "piso" : $(Math.min(Ac.z, Bc.z) === Math.max(Ac.z, Bc.z) ? Ac.z : Math.min(Ac.z, Bc.z), Math.max(Ac.z, Bc.z), false, 2.5));
if (xc.tipo !== "eletrocalha" && xc.pontos.length > 2) {
var Ec = null; for (var Fc = 0; Fc + 1 < xc.pontos.length; Fc++) if (Math.abs(xc.pontos[Fc].z - xc.pontos[Fc + 1].z) < 0.02) Ec = xc.pontos[Fc].z;
if (Ec != null) Dc = Ec >= 2.5 ? "teto" : (Ec < 0.12 ? "piso" : $(Ec, Ec));
}
uc.condutos.push({ pts: zc, tipo: Dc, dn: xc.dn || 25, larg: xc.larg, material: /a[cç]o|galv|met/i.test(xc.material) ? "aco" : "pvc", nome: xc.nome, ident: xc.ident, fio: Cc });
});
var vc = {};
g(Mb.pontos).forEach(function (xc) {
if (xc.pav !== tc.id) return; var yc = xc.z, zc = i(xc.rot) && xc.rot !== 0 ? [Math.sin(xc.rot), Math.cos(xc.rot)] : null;
var Ac = { x: xc.x, z: -xc.y, alt: yc, circ: xc.circuito != null ? String(xc.circuito) : "", cmd: Tb(xc.comando), w: xc.w || null, dir: zc };
if (xc.kind === "luz") { if (vc[xc.cx + "L"]) return; vc[xc.cx + "L"] = 1; Ac.tipo = yc < 2.4 && yc > 1.2 ? "arandela" : "luz"; Ac.w = da(Mb, xc.cx, "luz"); }
else if (xc.kind === "tomada") { var Bc = ca(Mb, xc.cx, "tomada"); if (vc[xc.cx + "T"]) return; vc[xc.cx + "T"] = 1; Ac.tipo = xc.w >= 1500 && yc >= 1.8 ? "forca" : "tomada"; Ac.classe = _(yc); Ac.dupla = Bc > 1; Ac.w = da(Mb, xc.cx, "tomada"); }
else if (xc.kind === "comando") { if (vc[xc.cx + "I"]) return; vc[xc.cx + "I"] = 1; Ac.tipo = "int"; Ac.teclas = ca(Mb, xc.cx, "comando"); Ac.paralelo = /paralel|three/i.test(xc.subtipo + " " + xc.pecaNome); var Cc = ea(Mb, xc.cx); Ac.cmd = Cc.map(Tb).join(""); }
else return;
uc.pontos.push(Ac);
});
g(Mb.quadros).forEach(function (xc) { if (xc.pavimento === tc.id && xc.posicao) uc.pontos.push({ tipo: "quadro", x: xc.posicao.x, z: -xc.posicao.y, alt: xc.posicao.z, nome: xc.nome, dir: null }); });
g(Mb.caixas).forEach(function (xc) { if (xc.pav === tc.id && xc.tipo === "caixa" && xc.peca && xc.z < 0.2) uc.pontos.push({ tipo: "cp", x: xc.x, z: -xc.y, alt: xc.z }); });
var wc = ba(uc); uc.arqAlinhamento = wc;
if (wc != null && wc > 0.25) rc.avisos.push("Arquitetura de " + tc.nome + " fora do lugar: tomadas e interruptores ficam, na mediana, a " + l(wc, 2) + " m da parede mais próxima — conferir a escala do croqui no QiBuilder");
if (uc.pontos.length || uc.condutos.length) rc.pavimentos.push(uc);
});
V(rc); return rc;
}
function ba(Mb) {
var Nb = g(Mb.arq.linhas).filter(function (Qb) { return /Parede/i.test(h(Qb[4])); }), Ob = g(Mb.pontos).filter(function (Qb) { return Qb.tipo === "tomada" || Qb.tipo === "int"; });
if (!Nb.length || !Ob.length) return null;
var Pb = Ob.map(function (Qb) {
var Rb = 1e9; Nb.forEach(function (Sb) { var Tb = Sb[2] - Sb[0], Ub = Sb[3] - Sb[1], Vb = Tb * Tb + Ub * Ub, Wb = Vb ? ((Qb.x - Sb[0]) * Tb + (Qb.z - Sb[1]) * Ub) / Vb : 0; Wb = Math.max(0, Math.min(1, Wb)); var Xb = Math.sqrt(Math.pow(Qb.x - Sb[0] - Wb * Tb, 2) + Math.pow(Qb.z - Sb[1] - Wb * Ub, 2)); if (Xb < Rb) Rb = Xb; });
return Rb;
}).sort(function (Qb, Rb) { return Qb - Rb; });
return Pb[Pb.length >> 1];
}
function ca(Mb, Nb, Ob) { return g(Mb.pontos).filter(function (Pb) { return Pb.cx === Nb && Pb.kind === Ob; }).length; }
function da(Mb, Nb, Ob) { var Pb = 0; g(Mb.pontos).forEach(function (Qb) { if (Qb.cx === Nb && Qb.kind === Ob) Pb += Qb.w || 0; }); return Math.round(Pb); }
function ea(Mb, Nb) { var Ob = []; g(Mb.pontos).forEach(function (Pb) { if (Pb.cx === Nb && Pb.kind === "comando" && Pb.comando && Ob.indexOf(Pb.comando) < 0) Ob.push(Pb.comando); }); return Ob; }
function fa(Mb, Nb, Ob) {
Mb = h(Mb); var Pb = d().largTexto, Qb = Math.max(Ob, A);
while (Qb > Math.max(A, Ob * 0.75) && Pb(Mb, Qb) > Nb - 1.0) Qb -= Ob * 0.05;
if (Pb(Mb, Qb) <= Nb - 1.0) return { s: Mb, h: Qb };
while (Mb.length > 2 && Pb(Mb + "…", Qb) > Nb - 1.0) Mb = Mb.slice(0, -1);
return { s: Mb.replace(/[\s,;-]+$/, "") + "…", h: Qb };
}
var ga = "#eef1f4", ha = "#e4e9ee";
function ia() { return b("EleTabela", "./eletabela.js"); }
function ja(Mb, Nb, Ob) { var Pb = /^(.*?)\s*(\([^()]*\))$/.exec(h(Mb)); return { w: Ob, t: Pb && Pb[1] ? Pb[1] : h(Mb), un: Pb && Pb[1] ? Pb[2] : "", al: Nb || "E" }; }
function ka(Mb, Nb, Ob, Pb, Qb, Rb, Sb, Tb, Ub) {
Ub = Ub || {};
var Vb = Rb[0].map(function (Wb, Xb) { return ja(Wb.t, Ub.al && Ub.al[Xb], Qb[Xb]); });
return ia().desenhar(Mb, Nb, Ob, Pb, { titulo: Ub.titulo, w: Qb.reduce(function (Wb, Xb) { return Wb + Xb; }, 0), h: Tb && Tb > A ? Tb : 2.2, cols: Vb, linhas: Sb });
}
var la = { luz: "Pontos de luz", arandela: "Arandelas", tom: "Tomadas", tomada: "Tomadas", int: "Interruptores / comandos", cp: "Caixas de passagem", quadro: "Quadros" };
function ma(Mb) {
var Nb = {}, Ob = {}, Pb = {};
g(Mb.pavimentos).forEach(function (Ub) {
g(Ub.condutos).forEach(function (Vb) {
var Wb = 0, Xb = g(Vb.pts); for (var Yb = 1; Yb < Xb.length; Yb++) Wb += Math.sqrt(Math.pow(Xb[Yb][0] - Xb[Yb - 1][0], 2) + Math.pow(Xb[Yb][1] - Xb[Yb - 1][1], 2) + Math.pow(Xb[Yb][2] - Xb[Yb - 1][2], 2));
if (Vb.tipo === "calha") { var Zb = "Eletrocalha" + (i(Vb.larg) ? " " + Math.round(Vb.larg) + " mm" : ""); Ob[Zb] = (Ob[Zb] || 0) + Wb; return; }
if (!i(Vb.dn)) return; var _b = "Eletroduto " + Y(Vb); Nb[_b] = (Nb[_b] || 0) + Wb;
});
g(Ub.pontos).forEach(function (Vb) { var Wb = la[Vb.tipo] || h(Vb.tipo); if (Wb) Pb[Wb] = (Pb[Wb] || 0) + 1; });
});
function Qb(Ub, Vb, Wb) { return Object.keys(Ub).sort().map(function (Xb) { return { c: [Xb, l(Ub[Xb], Wb) + " " + Vb] }; }); }
var Rb = Qb(Nb, "m", 1).concat(Qb(Ob, "m", 1)).concat(Qb(Pb, "un", 0)), Sb = [];
g(Mb.quadros).forEach(function (Ub) { g(Ub.circuitos).forEach(function (Vb) { Sb.push({ c: [Ub.nome, Vb.id, i(Vb.secao) ? l(Vb.secao, Vb.secao % 1 ? 1 : 0) : "-", h(Vb.esquema) || "-", i(Vb.disj) ? Vb.disj + " A" : "-"] }); }); });
var Tb = g(Mb.quadros).map(function (Ub) { return { c: [Ub.nome, h(Ub.alimentadoPor) || "entrada", String(g(Ub.circuitos).length), i(Ub.potInstVA) ? l(Ub.potInstVA / 1000, 2) : "-", i(Ub.demandaVA) ? l(Ub.demandaVA / 1000, 2) : "não lida",
Ub.geral && i(Ub.geral.In) ? Ub.geral.In + " A" : "-", Ub.alimentador && i(Ub.alimentador.secao) ? l(Ub.alimentador.secao, 0) + " mm²" : "-"] }; });
return { quant: Rb, cond: Sb, quadros: Tb };
}
function na(Mb) {
var Nb = {}, Ob; for (Ob in Mb) if (typeof Mb[Ob] === "function") Nb[Ob] = Mb[Ob].bind(Mb);
Nb.texto = function (Pb, Qb, Rb, Sb, Tb) { return Mb.texto(Pb, Qb, Rb, Math.max(Sb, A), Tb); };
return Nb;
}
function oa(Mb, Nb, Ob, Pb) {
var Qb = na(Mb);
function Rb(Ub) { return Nb + (Ub - Nb) * Pb; }
function Sb(Ub) { return Ob + (Ub - Ob) * Pb; }
function Tb(Ub) { return Ub.map(function (Vb) { return [Rb(Vb[0]), Sb(Vb[1])]; }); }
Qb.linha = function (Ub, Vb, Wb, Xb, Yb, Zb) { return Mb.linha(Rb(Ub), Sb(Vb), Rb(Wb), Sb(Xb), Yb, Zb); };
Qb.ret = function (Ub, Vb, Wb, Xb, Yb, Zb) { return Mb.ret(Rb(Ub), Sb(Vb), Wb * Pb, Xb * Pb, Yb, Zb); };
Qb.fundo = function (Ub, Vb, Wb, Xb, Yb) { return Mb.fundo(Rb(Ub), Sb(Vb), Wb * Pb, Xb * Pb, Yb); };
Qb.circ = function (Ub, Vb, Wb, Xb, Yb) { return Mb.circ(Rb(Ub), Sb(Vb), Wb * Pb, Xb, Yb); };
Qb.ponto = function (Ub, Vb, Wb, Xb) { return Mb.ponto(Rb(Ub), Sb(Vb), Wb * Pb, Xb); };
Qb.poli = function (Ub, Vb, Wb, Xb) { return Mb.poli(Tb(Ub), Vb, Wb, Xb); };
Qb.cheio = function (Ub, Vb, Wb) { return Mb.cheio(Tb(Ub), Vb, Wb); };
Qb.traco = function (Ub, Vb) { return Mb.traco(Tb(Ub), Vb); };
Qb.texto = function (Ub, Vb, Wb, Xb, Yb) { return Mb.texto(Rb(Ub), Sb(Vb), Wb, Math.max(Xb, A) * Pb, Yb) / Pb; };
return Qb;
}
var pa = { F: ["Fase", 0, "#ff6666"], N: ["Neutro", 1, "#b8d4ff"], T: ["Terra (PE)", 2, "#00cc44"], R: ["Retorno", 3, "#9a9a9a"] };
var qa = { N: "#1e63c4", F: "#c62828", T: "#1f8a3b", R: "#1f2328" };
function ra(Mb) {
return Mb.esq.concat(Mb.dir).map(function (Nb) {
var Ob = /^([^:—]+?)\s*(?::|—)\s*([\s\S]*)$/.exec(Nb), Pb = Ob ? Ob[1] : "", Qb = Ob ? Ob[2] : Nb, Rb = Pb.indexOf("("), Sb = Rb >= 0 ? Pb.slice(0, Rb) : Pb, Tb = Rb >= 0 ? Pb.slice(Rb) : "";
if (!/^(DR|DPS)/.test(Sb)) Sb = Sb.charAt(0) + Sb.slice(1).toLowerCase();
if (/^DR/.test(Sb)) Qb = Qb.replace(/ · /g, "\n");
Qb = Qb.replace(/ · /g, ", ").replace(/\s*→\s*/g, "; ").replace(/\bC(\d+)\b/g, "$1");
return { c: [Sb + Tb, Qb] };
});
}
function sa(Mb, Nb, Ob) {
var Pb = [], Qb = e() && e()._blocos, Rb = Mb._A;
function Sb(ic) { return ic.reduce(function (jc, kc) { return jc + kc; }, 0); }
function Tb(ic, jc, kc, lc, mc) {
return { nome: ic, w: Sb(jc), des: function (nc, oc, pc) { return ka(nc, Ob, oc, pc, jc, [kc], lc, 0, { al: mc, titulo: ic }); } };
}
function Ub(ic, jc, kc, lc, mc) {
var nc = 28, oc = Math.ceil(lc.length / nc);
for (var pc = 0; pc < lc.length; pc += nc) { var qc = Tb(ic + (oc > 1 ? " (" + (pc / nc + 1) + "/" + oc + ")" : ""), jc, kc, lc.slice(pc, pc + nc), mc); qc.quant = true; Pb.push(qc); }
}
var Vb = ma(Mb);
if (Rb && Qb) {
var Wb = Qb.qtoDe(Nb || {});
Pb.push({ quant: true, nome: "Lista de Materiais - Peças", w: 170, des: function (ic, jc, kc, lc) { return Qb.pecas(ic, Ob, jc, kc, 170, Rb, Wb, lc); } });
if (Qb.luminarias) Pb.push({ quant: true, nome: "Quadro de Luminárias", w: 170, des: function (ic, jc, kc, lc) { return Qb.luminarias(ic, Ob, jc, kc, 170, Rb, lc); } });
Pb.push({ quant: true, nome: "Lista de Materiais - Eletrodutos", w: 170, des: function (ic, jc, kc, lc) { return Qb.eletrodutos(ic, Ob, jc, kc, 170, Wb, lc); } });
Pb.push({ quant: true, nome: "Quantitativo de cabos", w: 170, des: function (ic, jc, kc, lc) { return Qb.cabos(ic, Ob, jc, kc, 170, Rb, lc); } });
var Xb = b("EleRegras", "./eleregras.js"), Yb = Xb && Xb.criterios ? Xb.criterios() : {}, Zb = g((Rb.leitura || {}).pavimentos), _b = {}, $b = [], ac = {};
g((Rb.leitura || {}).ambientes).forEach(function (ic) {
var jc = h(ic.nome).toUpperCase() + "|" + (i(ic.area) ? ic.area.toFixed(1) : "") + "|" + (ic.pav || 0); if (_b[jc]) return; _b[jc] = 1;
var kc = ic.cls && ic.cls.grupo || "demais", lc = h((Zb[ic.pav || 0] || {}).nome) || "Pavimento";
if (!ac[lc]) $b.push(ac[lc] = { nome: lc, l: [] });
ac[lc].l.push({ c: [h(ic.nome), i(ic.area) ? l(ic.area, 2) : "-", i(ic.perimetro) ? l(ic.perimetro, 2) : "-",
Xb && i(ic.area) && i(ic.perimetro) ? String(Xb.nTug(kc, ic.area, ic.perimetro, Yb)) : "-", Xb && i(ic.area) ? l(Xb.vaIluminacao(ic.area, Yb), 0) : "-"] });
});
if ($b.length) {
var bc = [];
$b.forEach(function (ic) { if ($b.length > 1) bc.push({ sub: ic.nome }); bc = bc.concat(ic.l); });
Ub("Quadro de Ambientes (NBR 5410 9.5.2)", [52, 18, 20, 18, 20], [{ i: 0, t: "Ambiente" }, { i: 1, t: "Área (m²)" }, { i: 2, t: "Perímetro (m)" }, { i: 3, t: "TUGs mín." }, { i: 4, t: "Ilum. mín. (VA)" }], bc, ["E", "V", "V", "D", "D"]);
}
var cc = ra(Qb.resumoTextos(Rb));
Pb.push({ nome: "Demanda e Padrão de Entrada", w: 170, des: function (ic, jc, kc) { return ia().desenhar(ic, Ob, jc, kc, { titulo: "Demanda e Padrão de Entrada", w: 170, cols: [{ w: 0.27, t: "Dado", al: "E" }, { w: 0.73, t: "Valor", al: "E" }], linhas: cc }); } });
} else {
Ub("QUADRO-RESUMO DE QUANTITATIVOS", [74, 24], [{ i: 0, t: "Item" }, { i: 1, t: "Quant." }], Vb.quant, ["E", "D"]);
if (Vb.quadros.length) Pb.push(Tb("RESUMO DOS QUADROS", [14, 26, 16, 24, 24, 16, 20], [{ i: 0, t: "Quadro" }, { i: 1, t: "Alimentado por" }, { i: 2, t: "Circuitos" }, { i: 3, t: "Instalada (kVA)" }, { i: 4, t: "Demanda (kVA)" }, { i: 5, t: "Geral" }, { i: 6, t: "Alimentador" }], Vb.quadros, ["C", "C", "C", "C", "C", "C", "C"]));
Ub("CONDUTORES POR CIRCUITO", [14, 12, 22, 22, 16], [{ i: 0, t: "Quadro" }, { i: 1, t: "Circ." }, { i: 2, t: "Seção (mm²)" }, { i: 3, t: "Condutores" }, { i: 4, t: "Disjuntor" }], Vb.cond, ["C", "C", "C", "C", "C"]);
var dc = ta(Mb); if (dc.length) Pb.push(Tb("QUANTITATIVO DE CABOS EM METROS (medido nos condutos)", [34, 22, 22], [{ i: 0, t: "Função" }, { i: 1, t: "Seção (mm²)" }, { i: 2, t: "Metros" }], dc, ["E", "C", "D"]));
g(Mb.quadros).slice(1).forEach(function (ic) {
Pb.push({ nome: "Detalhe - montagem do " + ic.nome, w: 126, des: function (jc, kc, lc) { return lc + Pa(jc, Ob, kc, lc, ic).h; } });
});
}
var ec = [].concat(g(Mb.pendencias));
g(Mb.quadros).forEach(function (ic) { g(ic.circuitos).forEach(function (jc) { g(jc.pend).forEach(function (kc) { if (kc) ec.push(ic.nome + " circ. " + jc.id + ": " + kc); }); }); if (ic.pendQiB) ec.push(ic.nome + ": " + ic.pendQiB); });
var fc = {}; ec = ec.filter(function (ic) { if (fc[ic]) return false; fc[ic] = 1; return true; });
function gc(ic, jc) { return { nome: ic, w: 170, des: function (kc, lc, mc) { return ia().desenhar(kc, Ob, lc, mc, { titulo: ic, w: 170, cols: [{ w: 1, al: "E" }], linhas: jc.map(function (nc) { return { c: [nc], pend: [true] }; }) }); } }; }
if (ec.length) for (var hc = 0; hc < ec.length; hc += 25) Pb.push(gc("Pendências" + (ec.length > 25 ? " (" + (hc / 25 + 1) + ")" : ""), ec.slice(hc, hc + 25)));
return Pb;
}
function ta(Mb) {
var Nb = {}, Ob = {}; g(Mb.quadros).forEach(function (Qb) { g(Qb.circuitos).forEach(function (Rb) { Nb[Qb.nome + "|" + Rb.id] = Rb.secao; Ob[Qb.nome + "|" + Rb.id] = Rb.pe; }); });
var Pb = {};
g(Mb.pavimentos).forEach(function (Qb) { g(Qb.condutos).forEach(function (Rb) {
var Sb = 0, Tb = g(Rb.pts); for (var Ub = 1; Ub < Tb.length; Ub++) Sb += Math.sqrt(Math.pow(Tb[Ub][0] - Tb[Ub - 1][0], 2) + Math.pow(Tb[Ub][1] - Tb[Ub - 1][1], 2) + Math.pow(Tb[Ub][2] - Tb[Ub - 1][2], 2));
g(Rb.fio).forEach(function (Vb) {
var Wb = (Vb.q || "") + "|" + Vb.c; ["F", "N", "T", "R"].forEach(function (Xb) {
if (!(Vb[Xb] > 0)) return; var Yb = Xb === "T" ? Ob[Wb] : Nb[Wb], Zb = Xb + "|" + (i(Yb) ? Yb : "?"), _b = Pb[Zb] || (Pb[Zb] = { fn: Xb, s: Yb, m: 0 }); _b.m += Sb * Vb[Xb];
});
});
}); });
return Object.keys(Pb).map(function (Qb) { return Pb[Qb]; }).sort(function (Qb, Rb) { return pa[Qb.fn][1] - pa[Rb.fn][1] || (Qb.s || 0) - (Rb.s || 0); })
.map(function (Qb) { return { c: [pa[Qb.fn][0], i(Qb.s) ? l(Qb.s, Qb.s % 1 ? 1 : 0) : "não lida", l(Qb.m, 1)], pend: i(Qb.s) ? null : [false, true, false] }; });
}
function ua(Mb, Nb, Ob, Pb, Qb) {
var Rb = ma(Ob), Sb = A * 1.75, Tb = Pb.x, Ub = Pb.y + 4, Vb = Math.floor((Pb.y + Pb.h - Ub - Sb) / Sb), Wb = 0;
if (Vb < 4) return 0;
function Xb(Yb, Zb, _b, $b, ac) {
var bc = Zb.reduce(function (fc, gc) { return fc + gc; }, 0), cc = Math.ceil($b.length / Vb), dc = cc * bc + (cc - 1) * 4;
if (!$b.length) return true;
if (Tb + dc > Pb.x + Pb.w) { Qb.push("Quadro-resumo \"" + Yb + "\" não coube no pé da planta (ver o memorial)."); return false; }
B(Mb, Tb, Ub - 1.5, Yb, 2.5, { peso: 0.2 });
for (var ec = 0; ec < cc; ec++) ka(Mb, Nb, Tb + ec * (bc + 4), Ub, Zb, [_b], $b.slice(ec * Vb, (ec + 1) * Vb), A, { al: ac });
Tb += dc + 10; Wb++; return true;
}
Xb("QUADRO-RESUMO DE QUANTITATIVOS", [74, 24], [{ i: 0, t: "Item" }, { i: 1, t: "Quant." }], Rb.quant, ["E", "D"]);
Xb("RESUMO DOS QUADROS", [14, 26, 16, 24, 24, 16, 20], [{ i: 0, t: "Quadro" }, { i: 1, t: "Alimentado por" }, { i: 2, t: "Circuitos" }, { i: 3, t: "Instalada (kVA)" }, { i: 4, t: "Demanda (kVA)" }, { i: 5, t: "Geral" }, { i: 6, t: "Alimentador" }], Rb.quadros, ["C", "C", "C", "C", "C", "C", "C"]);
Xb("CONDUTORES POR CIRCUITO", [14, 12, 22, 22, 16], [{ i: 0, t: "Quadro" }, { i: 1, t: "Circ." }, { i: 2, t: "Seção (mm²)" }, { i: 3, t: "Condutores" }, { i: 4, t: "Disjuntor" }], Rb.cond, ["C", "C", "C", "C", "C"]);
return Wb;
}
function va(Mb) {
var Nb = {}, Ob = {};
Mb.circuitos.forEach(function (Wb) { Object.keys(Wb.luz || {}).forEach(function (Xb) { Nb[Xb] = 1; }); Object.keys(Wb.tom || {}).forEach(function (Xb) { Ob[Xb] = 1; }); });
function Pb(Wb) { return Object.keys(Wb).map(Number).sort(function (Xb, Yb) { return Xb - Yb; }); }
var Qb = Pb(Nb), Rb = Pb(Ob), Sb = 18;
function Tb(Wb, Xb, Yb) {
if (Wb.length <= Yb) return { cols: Wb, outras: false };
var Zb = {}; Mb.circuitos.forEach(function ($b) { Object.keys($b[Xb] || {}).forEach(function (ac) { Zb[ac] = (Zb[ac] || 0) + $b[Xb][ac]; }); });
var _b = Wb.slice().sort(function ($b, ac) { return (Zb[ac] || 0) - (Zb[$b] || 0); }).slice(0, Yb - 1).sort(function ($b, ac) { return $b - ac; });
return { cols: _b, outras: true };
}
var Ub = Tb(Qb, "luz", Math.max(3, Math.min(Qb.length, Math.floor(Sb / 2)))), Vb = Tb(Rb, "tom", Math.max(3, Sb - Ub.cols.length - (Ub.outras ? 1 : 0)));
return { luz: Ub, tom: Vb };
}
var wa = { A: "#c62828", B: "#c62828", C: "#c62828" };
function xa(Mb, Nb, Ob, Pb, Qb) {
var Rb = va(Qb), Sb = Qb.fases.slice(0, Math.max(2, Qb.fases.length));
var Tb = Rb.luz.cols.length + (Rb.luz.outras ? 1 : 0), Ub = Rb.tom.cols.length + (Rb.tom.outras ? 1 : 0);
var Vb = [{ w: 13, t: "Circuito", al: "C" }, { w: 78, t: "Descrição", al: "E" }, { w: 13, t: "Esquema", al: "E" }, { w: 12, t: "Tensão", un: "(V)", al: "C" }], Wb = [];
function Xb(kc, lc) {
var mc = Nb.largTexto(lc, 2.2) * 1.12 + 3, nc = 0, oc;
for (oc = kc; oc < Vb.length; oc++) nc += Vb[oc].w;
if (nc < mc) for (oc = kc; oc < Vb.length; oc++) Vb[oc].w += (mc - nc) / (Vb.length - kc);
Wb.push({ de: kc, ate: Vb.length - 1, t: lc });
}
function Yb(kc, lc, mc) {
var nc = Vb.length;
kc.cols.forEach(function (oc) { Vb.push({ w: 7.5, t: String(oc), al: "D" }); });
if (kc.outras) Vb.push({ w: 7.5, t: "outr.", al: "D" });
if (!lc) Vb.push({ w: 22, t: "-", al: "D" });
Xb(nc, mc);
}
Yb(Rb.luz, Tb, "Iluminação (VA)"); Yb(Rb.tom, Ub, "Tomadas (W)");
var Zb = Vb.length;
Vb.push({ w: 13, t: "Total", un: "(VA)", al: "D" }, { w: 13, t: "Total", un: "(W)", al: "D" }, { w: 12, t: "Fases", al: "C" });
Wb.push({ de: Zb, ate: Zb + 1, t: "Potência" });
var _b = Vb.length; Sb.forEach(function (kc) { Vb.push({ w: 11.5, t: kc, al: "D", marca: wa[kc] }); }); Xb(_b, "Por fase (W)");
var $b = Vb.length; Sb.forEach(function (kc) { Vb.push({ w: 9.5, t: kc, al: "V", marca: wa[kc] }); }); Xb($b, "Corrente (A)");
Vb.push({ w: 9, t: "FP", al: "V" }, { w: 11, t: "Seção", un: "(mm²)", al: "V" }, { w: 9, t: "Disj.", un: "(A)", al: "D" }, { w: 11, t: "Queda total", un: "(%)", al: "V" });
var ac = { luz: {}, tom: {}, va: 0, w: 0, pf: {} }, bc = [];
Qb.circuitos.forEach(function (kc) {
var lc = [kc.id, kc.desc, kc.esquema, kc.tensao ? kc.tensao + "" : "-"], mc = [false, false, false, !kc.tensao];
function nc(oc, pc, qc) {
var rc = 0; Object.keys(pc || {}).forEach(function (sc) { if (oc.cols.indexOf(+sc) < 0) rc += pc[sc]; ac[qc][sc] = (ac[qc][sc] || 0) + pc[sc]; });
oc.cols.forEach(function (sc) { lc.push(pc && pc[sc] ? String(pc[sc]) : ""); mc.push(false); }); if (oc.outras) { lc.push(rc ? String(rc) : ""); mc.push(false); }
if (!oc.cols.length && !oc.outras) { lc.push(""); mc.push(false); }
}
nc(Rb.luz, kc.luz, "luz"); nc(Rb.tom, kc.tom, "tom");
lc.push(i(kc.va) ? l(kc.va, 0) : "-", i(kc.w) ? l(kc.w, 0) : "-", kc.fases ? kc.fases.split("").join("+") : "-"); mc.push(!i(kc.va), !i(kc.w), !kc.fases);
Sb.forEach(function (oc) { var pc = kc.potFase && kc.potFase[oc]; lc.push(i(pc) ? l(pc, 0) : ""); mc.push(false); if (i(pc)) ac.pf[oc] = (ac.pf[oc] || 0) + pc; });
Sb.forEach(function (oc) { var pc = kc.iFase && kc.iFase[oc]; lc.push(i(pc) ? l(pc, 1) : ""); mc.push(false); });
lc.push(i(kc.fp) ? l(kc.fp, 2) : "-", i(kc.secao) ? l(kc.secao, kc.secao % 1 ? 1 : 0) : "-", i(kc.disj) ? String(kc.disj) : "-", i(kc.dv) ? l(kc.dv, 2) : "-");
mc.push(false, !i(kc.secao), !i(kc.disj), !i(kc.dv));
if (g(kc.pend).length) mc[1] = true;
if (i(kc.va)) ac.va += kc.va; if (i(kc.w)) ac.w += kc.w;
bc.push({ c: lc, pend: mc });
});
var cc = ["Total", "", "", ""];
Rb.luz.cols.forEach(function (kc) { cc.push(ac.luz[kc] ? String(ac.luz[kc]) : ""); }); if (Rb.luz.outras) cc.push(""); if (!Tb) cc.push("");
Rb.tom.cols.forEach(function (kc) { cc.push(ac.tom[kc] ? String(ac.tom[kc]) : ""); }); if (Rb.tom.outras) cc.push(""); if (!Ub) cc.push("");
cc.push(l(ac.va, 0), l(ac.w, 0), Sb.join("+")); Sb.forEach(function (kc) { cc.push(i(ac.pf[kc]) ? l(ac.pf[kc], 0) : ""); }); Sb.forEach(function () { cc.push(""); }); cc.push("", "", "", "");
bc.push({ c: cc, total: true });
var dc = ia(), ec = dc.larguras(Nb, { cols: Vb, linhas: bc }, 2.2), fc = ec.reduce(function (kc, lc) { return kc + lc; }, 0);
var gc = dc.desenhar(Mb, Nb, Ob, Pb, { titulo: "Quadro de Cargas (" + Qb.nome + ")", cols: Vb, grupos: Wb, linhas: bc });
var hc = Sb.map(function (kc) { return ac.pf[kc] || 0; }).filter(function (kc) { return kc > 0; });
if (hc.length > 1) { var ic = Math.max.apply(null, hc), jc = Math.min.apply(null, hc); B(Mb, Ob, gc + 3.6, "Desequilíbrio entre fases: " + l((ic - jc) / ic * 100, 1) + " % (maior × menor carga por fase)." + (i(Qb.demandaVA) ? " Demanda: " + l(Qb.demandaVA, 0) + " VA." : ""), 2.2); gc += 4.8; }
return { w: fc, y: gc };
}
var ya = { tinta: "#1f2328", cinza: "#6b7280" };
function za(Mb, Nb, Ob, Pb) { var Qb = []; for (var Rb = 0; Rb <= 10; Rb++) { var Sb = Math.PI * Rb / 10; Qb.push([Nb + Pb / 2 - Pb / 2 * Math.cos(Sb), Ob - 1.6 * Math.sin(Sb)]); } y(Mb, Qb, "REF-UNI"); x(Mb, Nb, Ob, 0.35, "REF-UNI"); x(Mb, Nb + Pb, Ob, 0.35, "REF-UNI"); }
function Aa(Mb, Nb, Ob) { v(Mb, Nb, Ob, Nb, Ob + 2, "REF-PE"); v(Mb, Nb - 2.2, Ob + 2, Nb + 2.2, Ob + 2, "REF-PE"); v(Mb, Nb - 1.4, Ob + 2.8, Nb + 1.4, Ob + 2.8, "REF-PE"); v(Mb, Nb - 0.6, Ob + 3.6, Nb + 0.6, Ob + 3.6, "REF-PE"); }
function Ba(Mb, Nb, Ob, Pb) { x(Mb, Nb, Ob, 2.2, "REF-UNI"); B(Mb, Nb, Ob, m(Pb), 1.8, { al: "C", meio: true }); }
var Ca = { F: "REF-FIO-F", N: "REF-FIO-N", T: "REF-FIO-PE" };
function Da(Mb, Nb, Ob, Pb, Qb) { Pb.forEach(function (Rb, Sb) { P(Mb, Nb + Sb * 1.3, Ob, 1, 0, Rb, Qb, Ca[Rb]); }); return Pb.length * 1.3; }
function Ea(Mb) { return i(Mb) ? l(Mb, Mb % 1 ? 1 : 0) : "?"; }
function Fa(Mb, Nb, Ob) {
var Pb = h(Nb.desc), Qb = /^(.*\S)\s+[\u2014\u2013-]\s+(\S.*)$/.exec(Pb), Rb = Qb ? Qb[1] : Pb, Sb = Qb ? Qb[2] : "", Tb = [];
Mb.quebrar(Rb, 2.2, Ob / 1.08).forEach(function (Ub) { Tb.push({ s: Ub, peso: 0.7 }); });
if (Sb) Mb.quebrar(Sb, A, Ob).forEach(function (Ub) { Tb.push({ s: Ub, cor: ya.cinza }); });
return Tb;
}
function Ga(Mb, Nb, Ob, Pb) {
var Qb = Math.max(134, Math.min(Ob * 0.38, 156)), Rb = Qb + 28, Sb = Ob - (Rb + 72), Tb = 0, Ub = [];
Ja(Nb).forEach(function (Yb) {
var Zb = Ub[Ub.length - 1];
if (!Zb || Zb.dr !== (Yb.dr || "")) { if (Zb) Tb += 3; Ub.push(Zb = { dr: Yb.dr || "", l: [] }); }
var _b = Fa(Mb, Yb, Math.max(30, Sb)), $b = Math.max(Pb, _b.length * 2.8 + 2.4);
Zb.l.push({ c: Yb, ls: _b, y: Tb + $b / 2 }); Tb += $b;
});
var Vb = Tb, Wb = 18, Xb = Wb + Math.max(14, Math.min(Vb * 0.4, 62));
return { xB: Qb, xD: Rb, H: Vb, y0: Wb, yAl: Xb, grupos: Ub, h: Math.max(Wb + Vb + 4, Xb + 46) };
}
function Ha(Mb, Nb, Ob, Pb, Qb, Rb, Sb, Tb, Ub) {
var Vb = Ub || 9, Wb = Ga(Nb, Rb, Qb, Vb);
if (Sb && Tb) return { w: Qb, h: Wb.h };
if (Sb) return { w: Qb, h: Wb.h + 60 };
var Xb = Ob + Wb.xB, Yb = Ob + Wb.xD, Zb = Pb + Wb.yAl, _b = Pb + Wb.y0, $b = Rb.geral || {};
var ac = Xb - 30, bc = Xb - 14, cc = Ob + 5;
B(Mb, Ob, Pb + 3.2, "Diagrama Unifilar (" + Rb.nome + ")", 3.0, { peso: 0.7, cor: ya.tinta });
v(Mb, Ob, Pb + 4.6, Ob + Qb, Pb + 4.6, "ELE-TAB-FORTE");
var dc = Pb + 10.4;
function ec(Cc, Dc, Ec, Fc) {
B(Mb, Cc, dc, Dc, 2.2, { al: Fc, peso: 0.7, cor: ya.tinta });
if (Ec) B(Mb, Cc, dc + 3.0, Ec, A, { al: Fc, cor: ya.cinza });
}
ec(Yb + 3, "Disjuntor", "polos, A", "C"); ec(Yb + 13, "Condutores", "seção, mm²", "E"); ec(Yb + 46, "Fases", "", "C"); ec(Yb + 67, "Carga", "W", "D"); ec(Yb + 72, "Circuito", "", "E");
v(Mb, Yb - 8, Pb + 15.6, Ob + Qb, Pb + 15.6, "ELE-TAB-FIO");
Mb.ret(ac - 5, Pb + 7, Yb + 10 - (ac - 5), Wb.h - 7, "REF-QGBT", u("REF-QGBT"));
B(Mb, ac - 3, Pb + 11, "Quadro " + Rb.nome, 2.4, { peso: 0.7, cor: ya.tinta });
var fc = Rb.medicao || {}, gc = Rb.alimentador || {};
if (Rb.medicao || !Rb.alimentadoPor) {
x(Mb, cc, Zb, 2.4, "REF-REDE"); x(Mb, cc, Zb, 1.0, "REF-REDE"); v(Mb, cc, Zb - 2.4, cc, Zb - 16, "REF-REDE"); v(Mb, cc, Zb + 2.4, cc, Zb + 16, "REF-REDE");
B(Mb, cc - 2.6, Zb - 6, "Rede BT", 2.2, { rot: -90, al: "C", cor: ya.tinta }); Ba(Mb, cc + 4.6, Zb + 6, 1);
var hc = Ob + 38, ic = 32;
v(Mb, cc + 2.4, Zb, hc + 3, Zb, "REF-UNI");
var jc = Math.max(1, Math.min(3, (fc.fios || 4) - 1)), kc = []; for (var lc = 0; lc < jc; lc++) kc.push("F"); kc.push("N");
Da(Mb, cc + 13, Zb, kc, 1.5);
var mc = (cc + 2.4 + hc) / 2 + 2;
B(Mb, mc, Zb - 6.4, (fc.fios || 4) + " × " + (fc.condutor || "?") + " mm²", 2.2, { al: "C", cor: fc.condutor ? undefined : q });
B(Mb, mc, Zb - 3.4, "PVC 0,6/1 kV", A, { al: "C", cor: ya.cinza });
B(Mb, mc, Zb + 4.6, "Eletroduto", A, { al: "C", cor: ya.cinza });
B(Mb, mc, Zb + 7.4, "PVC Ø" + (fc.eletroduto || "?") + " mm", A, { al: "C", cor: fc.eletroduto ? ya.cinza : q });
Mb.ret(hc, Zb - 9, ic, 16, "ELE-QD", u("ELE-QD"));
za(Mb, hc + 3, Zb, 6); B(Mb, hc + 6, Zb - 3.4, (fc.disjuntor || "?") + " A", 2.2, { al: "C", cor: fc.disjuntor ? undefined : q });
v(Mb, hc + 9, Zb, hc + 16, Zb, "REF-UNI"); w(Mb, hc + 16, Zb - 3, 11, 6, "REF-UNI"); B(Mb, hc + 21.5, Zb, "kW.h", A, { al: "C", meio: true });
B(Mb, hc + 2, Zb + 4.8, "Medição", 2.4, { peso: 0.7 }); v(Mb, hc + 27, Zb, ac, Zb, "REF-UNI");
Aa(Mb, hc + 20, Zb + 7); Ba(Mb, hc + 14, Zb + 14, 2); Ba(Mb, hc + 26, Zb + 14, 3);
} else {
v(Mb, Ob + 4, Zb, ac, Zb, "REF-UNI"); B(Mb, Ob + 4, Zb - 2.4, "do " + Rb.alimentadoPor, 2.2);
}
if (Rb.alimentador) {
var nc = ((Rb.medicao || !Rb.alimentadoPor ? Ob + 70 : Ob + 4) + ac) / 2, oc = []; for (var pc = 0; pc < ($b.polos || 3); pc++) oc.push("F"); oc.push("N"); oc.push("T");
B(Mb, nc, Zb - 6.4, "Alimentador", A, { al: "C", cor: ya.cinza });
Da(Mb, nc - oc.length * 0.65, Zb, oc, 1.5);
B(Mb, nc, Zb + 4.6, Ea(gc.secao) + " mm²", 2.2, { al: "C", cor: i(gc.secao) ? undefined : q });
if (i(gc.pe)) B(Mb, nc, Zb + 7.6, "PE " + Ea(gc.pe) + " mm²", A, { al: "C", cor: ya.cinza });
}
za(Mb, ac, Zb, 7); B(Mb, ac + 3.5, Zb - 3.4, ($b.polos ? $b.polos + "P " : "") + ($b.In || "?") + " A", 2.2, { al: "C", peso: 0.7, cor: $b.In ? ya.tinta : q });
B(Mb, ac + 3.5, Zb + 4.6, "Geral", A, { al: "C", cor: ya.cinza });
if (i($b.icc)) B(Mb, ac + 3.5, Zb + 7.4, $b.icc + " kA", A, { al: "C", cor: ya.cinza });
v(Mb, ac + 7, Zb, Xb, Zb, "REF-UNI"); Mb.ponto(bc, Zb, 0.7, ya.tinta);
var qc = []; Wb.grupos.forEach(function (Cc) { Cc.l.forEach(function (Dc) { qc.push(_b + Dc.y); }); });
var rc = Math.min(qc[0], Zb), sc = Math.max(qc[qc.length - 1], Zb);
v(Mb, Xb, rc, Xb, sc, "REF-BARRA");
var tc = Zb + 30, uc = ac - 24, vc = ac - 4, wc = bc - 8, xc = bc + 8;
v(Mb, ac - 2, Zb, ac - 2, tc - 8, "REF-BARRA-N"); v(Mb, ac - 2, tc - 8, vc - 6, tc - 8, "REF-BARRA-N"); v(Mb, vc - 6, tc - 8, vc - 6, tc, "REF-BARRA-N");
Mb.ponto(ac - 2, Zb, 0.6, "#1e63c4");
w(Mb, uc, tc, vc - uc, 1.6, "REF-BARRA-N"); Mb.fundo(uc, tc, vc - uc, 1.6, "#1e63c4");
B(Mb, (uc + vc) / 2, tc + 5.2, "Barra N", A, { al: "C", cor: ya.cinza });
w(Mb, wc, tc, xc - wc, 1.6, "REF-BARRA-PE"); Mb.fundo(wc, tc, xc - wc, 1.6, "#1f8a3b");
Aa(Mb, bc + 5, tc + 1.6);
B(Mb, bc - 1, tc + 5.2, "Barra PE", A, { al: "D", cor: ya.cinza });
if (Rb.dps) {
v(Mb, bc, Zb, bc, Zb + 8, "REF-UNI"); w(Mb, bc - 3.5, Zb + 8, 7, 7, "REF-UNI"); B(Mb, bc, Zb + 11.5, "DPS", A, { al: "C", meio: true });
v(Mb, bc, Zb + 15, bc, tc, "REF-PE"); Ba(Mb, bc - 7, Zb + 11.5, 5);
} else B(Mb, bc, Zb + 10, "DPS: conferir", A, { al: "C", cor: q });
var yc = i(Rb.potInstVA) ? Rb.potInstVA : La(Rb.circuitos, "va"), zc = Zb + 24;
B(Mb, Ob + 2, zc, "Potência instalada", A, { cor: ya.cinza }); B(Mb, Ob + 2, zc + 3.6, i(yc) ? l(yc, 0) + " VA" : "não verificada", 2.6, { peso: 0.7, cor: i(yc) ? ya.tinta : q });
B(Mb, Ob + 2, zc + 9, "Potência demandada", A, { cor: ya.cinza }); B(Mb, Ob + 2, zc + 12.6, i(Rb.demandaVA) ? l(Rb.demandaVA, 0) + " VA" : "não verificada", 2.6, { peso: 0.7, cor: i(Rb.demandaVA) ? ya.tinta : q });
var Ac = g(Rb.drs);
Wb.grupos.forEach(function (Cc) {
var Dc = Xb;
if (Cc.dr) {
var Ec = Ac.filter(function (Jc) { return Jc.id === Cc.dr; })[0] || {}, Fc = _b + Cc.l[0].y, Gc = _b + Cc.l[Cc.l.length - 1].y, Hc = (Fc + Gc) / 2, Ic = Xb + 22;
v(Mb, Xb, Hc, Xb + 4, Hc, "REF-UNI"); Mb.ponto(Xb, Hc, 0.8, ya.tinta);
w(Mb, Xb + 4, Hc - 3.2, 13, 6.4, "REF-UNI"); B(Mb, Xb + 10.5, Hc, "DR" + (Ac.length > 1 && Ec.id ? Ac.indexOf(Ec) + 1 : ""), 2.2, { al: "C", meio: true, peso: 0.7 });
v(Mb, Xb + 17, Hc, Ic, Hc, "REF-UNI");
B(Mb, Xb + 10.5, Hc + 6, (Ec.In || "?") + " A, " + (Ec.mA || 30) + " mA", A, { al: "C", cor: Ec.In ? ya.cinza : q });
if (Gc > Fc) v(Mb, Ic, Fc, Ic, Gc, "REF-BARRA");
Dc = Ic;
}
Cc.l.forEach(function (Jc) {
var Kc = Jc.c, Lc = _b + Jc.y, Mc = Kc.polos || (/^(\d)F/.exec(h(Kc.esquema)) || [0, 1])[1];
Mb.ponto(Dc, Lc, 0.6, ya.tinta); v(Mb, Dc, Lc, Yb, Lc, "REF-UNI");
za(Mb, Yb, Lc, 6); B(Mb, Yb + 3, Lc - 2.4, Mc + "P " + (Kc.disj || "?") + " A", 2.2, { al: "C", cor: Kc.disj ? undefined : q }); if (i(Kc.icc)) B(Mb, Yb + 3, Lc + 3.0, Kc.icc + " kA", A, { al: "C", cor: ya.cinza });
v(Mb, Yb + 6, Lc, Yb + 36, Lc, "REF-UNI");
var Nc = Kc.esquema ? Ka(Kc.esquema) : ["F", "N", "T"];
Da(Mb, Yb + 13, Lc, Nc, 1.4);
B(Mb, Yb + 13 + Nc.length * 1.3 + 1.6, Lc - 1.2, Nc.length + " × " + Ea(Kc.secao) + " mm²", 2.2, { cor: i(Kc.secao) ? undefined : q });
if (Kc.cabo && Kc.cabo !== "Unipolar - PVC (70°C)") B(Mb, Yb + 13 + Nc.length * 1.3 + 1.6, Lc + 2.8, Kc.cabo, A, { cor: ya.cinza });
B(Mb, Yb + 46, Lc + 0.8, Kc.fases ? Kc.fases.split("").join("+") : "?", 2.2, { al: "C", cor: Kc.fases ? undefined : q });
B(Mb, Yb + 67, Lc + 0.8, i(Kc.w) ? l(Kc.w, 0) : (i(Kc.va) ? l(Kc.va, 0) : "?"), 2.2, { al: "D" });
var Oc = Yb + 72, Pc = Jc.ls.length;
B(Mb, Oc, Lc + 0.8 - (Pc - 1) * 1.4, Kc.id, 2.2, { peso: 0.7 });
Jc.ls.forEach(function (Qc, Rc) { B(Mb, Oc + 5, Lc + 0.8 - (Pc - 1) * 1.4 + Rc * 2.8, Qc.s, Qc.peso ? 2.2 : A, { peso: Qc.peso, cor: Qc.cor || ya.tinta }); });
});
});
if (Tb) return { w: Qb, h: Wb.h };
var Bc = Pb + Wb.h + 6;
return { w: Qb, h: Bc + Ia(Mb, Nb, Ob + 2, Bc, Qb * 0.48, Rb) - Pb };
}
function Ia(Mb, Nb, Ob, Pb, Qb, Rb, Sb) {
var Tb = Pb, Ub = Rb.geral || {}, Vb = Rb.medicao || {};
var Wb = [[1, "REDE DE BAIXA TENSÃO DA CONCESSIONÁRIA"], [2, "CONDUTOR DE ATERRAMENTO " + (Vb.aterramento ? Vb.aterramento + " mm²" : "(conferir na norma da concessionária)")],
[3, "HASTE DE ATERRAMENTO" + (Vb.hastes ? " (" + Vb.hastes + " un.)" : "") + " - " + (Vb.fonte || "padrão da concessionária")], [4, "DISJUNTOR GERAL " + (Ub.In || "?") + " A " + (Ub.polos === 3 ? "TRIPOLAR" : (Ub.polos === 2 ? "BIPOLAR" : ""))],
[5, Rb.dps ? "DPS CLASSE " + (Rb.dps.classe || "II") + ", Uc " + (Rb.dps.uc || "?") + " V, " + (Rb.dps.classe === "I" ? "Iimp " + String(Rb.dps.iimp).replace(".", ",") : "In " + (Rb.dps.in || "?")) + " kA" + (Rb.dps.qtd ? " (" + Rb.dps.qtd + " un.)" : "") : "DPS - conferir"],
[6, "DR 30 mA (NBR 5410 5.1.3.2.2) - corrente nominal no diagrama"]];
var Xb = [["disj", "DISJUNTOR TERMOMAGNÉTICO (polos e corrente acima)"], ["dr", "INTERRUPTOR DIFERENCIAL RESIDUAL (DR) 30 mA"], ["barra", "BARRAMENTO DE FASES"],
["barraN", "BARRA DE NEUTRO"], ["barraPE", "BARRA DE TERRA (PE)"], ["cond", "CONDUTORES: FASE, NEUTRO E TERRA (PE)"], ["terra", "ATERRAMENTO"]];
if (Sb) { Tb += 4 + Xb.length * 5 + 1.5; Wb.forEach(function (Yb) { Tb += 5.4 + (Nb.quebrar(Yb[1], A, Qb).length - 1) * 2.4; }); return Tb - Pb; }
B(Mb, Ob, Tb, "DIAGRAMA UNIFILAR - SEM ESCALA", 2.0); Tb += 4;
Xb.forEach(function (Yb) {
if (Yb[0] === "disj") { za(Mb, Ob + 2, Tb, 6); v(Mb, Ob - 2, Tb, Ob + 2, Tb, "REF-UNI"); v(Mb, Ob + 8, Tb, Ob + 12, Tb, "REF-UNI"); }
else if (Yb[0] === "dr") { w(Mb, Ob + 2, Tb - 2, 6, 4, "REF-UNI"); B(Mb, Ob + 5, Tb, "DR", A, { al: "C", meio: true }); }
else if (Yb[0] === "barra") v(Mb, Ob, Tb, Ob + 10, Tb, "REF-BARRA");
else if (Yb[0] === "barraN") Mb.fundo(Ob, Tb - 0.8, 10, 1.6, "#1e63c4");
else if (Yb[0] === "barraPE") Mb.fundo(Ob, Tb - 0.8, 10, 1.6, "#1f8a3b");
else if (Yb[0] === "cond") { v(Mb, Ob - 1, Tb, Ob + 11, Tb, "REF-UNI"); Da(Mb, Ob + 3, Tb, ["F", "N", "T"], 1.4); }
else Aa(Mb, Ob + 5, Tb - 2);
B(Mb, Ob + 16, Tb + 0.6, Yb[1], 1.7); Tb += 5;
});
Tb += 1.5;
Wb.forEach(function (Yb) { Ba(Mb, Ob + 4, Tb, Yb[0]); var Zb = Nb.quebrar(Yb[1], A, Qb); Zb.forEach(function (_b, $b) { B(Mb, Ob + 9, Tb + 0.6 + $b * 2.4, _b, 1.7, { cor: /conferir|\?/.test(_b) ? q : undefined }); }); Tb += 5.4 + (Zb.length - 1) * 2.4; });
return Tb - Pb;
}
function Ja(Mb) { var Nb = Mb.circuitos.filter(function (Pb) { return !Pb.dr; }), Ob = []; g(Mb.drs).forEach(function (Pb) { Mb.circuitos.forEach(function (Qb) { if (Qb.dr === Pb.id) Ob.push(Qb); }); }); Mb.circuitos.forEach(function (Pb) { if (Pb.dr && Ob.indexOf(Pb) < 0) Ob.push(Pb); }); return Nb.concat(Ob); }
function Ka(Mb) { var Nb = /^(\d)F/.exec(Mb), Ob = [], Pb = Nb ? +Nb[1] : 1, Qb; for (Qb = 0; Qb < Pb; Qb++) Ob.push("F"); if (/N/.test(Mb)) Ob.push("N"); if (/T/.test(Mb)) Ob.push("T"); return Ob; }
function La(Mb, Nb) { var Ob = 0, Pb = false; g(Mb).forEach(function (Qb) { if (i(Qb[Nb])) { Ob += Qb[Nb]; Pb = true; } }); return Pb ? Ob : null; }
function Ma(Mb) { var Nb = Mb && Mb._A && Mb._A.cabo1kv; return !!(Nb && Object.keys(Nb).length); }
function Na(Mb) {
return ["NA MEDIÇÃO E NO QUADRO É OBRIGATÓRIA A IDENTIFICAÇÃO DOS CONDUTORES POR CORES (NBR 5410 6.1.5.3): FASE VERMELHO (A, B E C IDENTIFICADAS POR ANILHA); NEUTRO AZUL-CLARO; TERRA (PE) VERDE; RETORNO PRETO (PADRÃO RA).",
"OS CONDUTORES DAS DERIVAÇÕES DEVEM SER IDENTIFICADOS NAS CAIXAS DE PASSAGEM, A MONTANTE E A JUSANTE DO DISJUNTOR GERAL.",
"CONDUTORES DE COBRE, ISOLAÇÃO PVC 70 °C, 450/750 V NOS CIRCUITOS TERMINAIS; 0,6/1 kV NO RAMAL ENTERRADO" + (Ma(Mb) ? " E NOS TRECHOS DE ELETRODUTO MARCADOS COM ESSE CABO" : "") + ".",
"CIRCUITOS COM DR 30 mA ONDE A NBR 5410 5.1.3.2.2 EXIGE (BANHEIRO, ÁREAS MOLHADAS, COZINHA, ÁREA DE SERVIÇO, EXTERNAS E TOMADAS EM ÁREA EXTERNA).",
"O CONDUTOR DE PROTEÇÃO (PE) ACOMPANHA TODOS OS CIRCUITOS E É ISOLADO NA COR VERDE-AMARELO OU VERDE.",
"ELETRODUTOS E CONDUTORES NÃO COTADOS: ELETRODUTO " + Z(Mb) + " E CONDUTOR " + l(Mb.secaoPadrao || 2.5, 1) + " mm².",
"PADRÃO DE ENTRADA, ATERRAMENTO E MEDIÇÃO CONFORME A NORMA DA CONCESSIONÁRIA LOCAL."];
}
function Oa(Mb, Nb, Ob, Pb, Qb, Rb, Sb, Tb, Ub) {
Tb = Tb || 1.8; var Vb = Pb + 3;
if (!Ub) B(Mb, Ob, Vb, Rb, 2.4, { peso: 0.2 }); Vb += 4;
Sb.forEach(function (Wb, Xb) { var Yb = (Xb + 1) + " - ", Zb = Nb.largTexto(Yb, Tb); Nb.quebrar(Wb, Tb, Qb - Zb).forEach(function (_b, $b) { if (!Ub) { if (!$b) B(Mb, Ob, Vb, Yb, Tb); B(Mb, Ob + Zb, Vb, _b, Tb, { cor: /conferir|não verificado/i.test(_b) ? q : undefined }); } Vb += Tb * 1.45; }); Vb += 0.8; });
return Vb - Pb;
}
function Pa(Mb, Nb, Ob, Pb, Qb, Rb) {
var Sb = Qb._arranjo ? Qb._arranjo.mods : Ra(Qb);
var Tb = 92, Ub = Qb._arranjo ? Math.min(6.7, 81 / Qb._arranjo.capFil) : 4.8, Vb = 0, Wb = 1;
function Xb(hc, ic) { return Qb._arranjo ? hc.novaFila : 6 + ic + hc.w * Ub > Tb - 5; }
Sb.forEach(function (hc) { if (Xb(hc, Vb)) { Wb++; Vb = 0; } Vb += hc.w * Ub; });
var Yb = 22 + Wb * 18;
if (Rb) return { w: Tb + 38, h: Yb + 18 };
var Zb = Ob + 34, _b = Pb + 6;
w(Mb, Zb, _b, Tb, Yb, "REF-DET"); Mb.ret(Zb + 2, _b + 2, Tb - 4, Yb - 4, "ELE-QD", u("ELE-QD"));
B(Mb, Zb + Tb / 2, _b + 7, "BARRAMENTO DE NEUTRO", 1.5, { al: "C" }); for (var $b = 0; $b < 12; $b++) x(Mb, Zb + 14 + $b * 3.6, _b + 10, 0.6, "REF-DET-F"); w(Mb, Zb + 11, _b + 8.6, 46, 2.8, "REF-DET-CIANO");
var ac = Zb + 6, bc = _b + 15, cc = Ub;
Sb.forEach(function (hc) {
if (Xb(hc, ac - Zb - 6)) { ac = Zb + 6; bc += 18; }
if (hc.reserva) { Mb.ret(ac, bc, hc.w * cc, 12, "REF-DET-F", u("REF-DET-F") + ' stroke-dasharray="1 0.8"'); if (!hc.livre) B(Mb, ac + hc.w * cc / 2 + 0.7, bc + 11.4, "RES", A, { rot: -90 }); ac += hc.w * cc; return; }
w(Mb, ac, bc, hc.w * cc, 12, hc.cor); w(Mb, ac + 0.5, bc + 4, hc.w * cc - 1, 3.6, "REF-DET-F");
var ic = Nb.largTexto(String(hc.t), A) > hc.w * cc - 0.4;
if (ic) B(Mb, ac + hc.w * cc / 2 + 0.7, bc + 11.4, hc.t, A, { rot: -90 }); else B(Mb, ac + hc.w * cc / 2, bc + 10.8, hc.t, A, { al: "C" }); ac += hc.w * cc;
});
B(Mb, Zb + Tb / 2, _b + Yb - 6.8, "BARRAMENTO DE PROTEÇÃO (PE)", 1.5, { al: "C" }); w(Mb, Zb + 11, _b + Yb - 5.4, 46, 2.8, "REF-DET-MAG");
var dc = [["DISJUNTOR GERAL " + ((Qb.geral && Qb.geral.In) || "?") + " A", _b + 18], ["DPS - PROTEÇÃO CONTRA SURTOS", _b + 22], ["TRILHO DIN 35 mm", _b + 28], ["TAMPA INTERNA (ESPELHO) ISOLANTE: NENHUM CONTATO COM BARRAMENTO OU CONEXÃO SOB TENSÃO", _b + Yb - 14]];
var ec = -1e9;
dc.forEach(function (hc) { var ic = Math.max(hc[1], ec + 1.2), jc = Nb.quebrar(hc[0].replace(/ (A|mm)\b/g, "\u0001$1"), A, 30).map(function (kc) { return kc.replace(/\u0001/g, " "); }); v(Mb, Zb, ic, Zb - 4, ic, "REF-DET-F"); jc.forEach(function (kc, lc) { B(Mb, Zb - 4.5, ic + lc * 2.6 + 0.7, kc, A, { al: "D" }); }); ec = ic + (jc.length - 1) * 2.6 + 1.6; });
B(Mb, Zb, _b + Yb + 5, "DETALHE - MONTAGEM DO " + Qb.nome, 2.8, { peso: 0.2 }); v(Mb, Zb, _b + Yb + 6, Zb + Tb, _b + Yb + 6, "REF-DET");
var fc = Sa(Qb, Ra(Qb));
var gc = Qb._arranjo && Sb[0] && Sb[0].tipo === "geral" && Qb.geral && Sb[0].w > (Qb.geral.polos || 1) ? " · o geral ocupa " + Sb[0].w + " espaços" : "";
B(Mb, Zb, _b + Yb + 9.5, "SEM ESCALA · " + fc.texto + gc, A, { attr: ' data-modulos="' + fc.total + '"' });
return { w: Tb + 38, h: Yb + 18 };
}
function Qa(Mb, Nb, Ob) {
var Pb = b("ElePainel", "./elepainel.js"), Qb, Rb, Sb = 0, Tb = i(Nb.reserva) ? Nb.reserva : 0; if (!Pb || !Mb || !Mb._A) return null;
try { Qb = Pb.deAnalise(Mb._A, { estado: Mb._estado, avaliarFam: Ob }); if (!Qb.ok) return null; Rb = Pb.layout(Qb.dados); } catch (Ub) { return null; }
return { capFil: Rb.capFil, mods: Rb.itens.map(function (Ub) {
var Vb = Ub.tipo === "disj" ? Qb.dados.circ[Ub.i] : null, Wb = Ub.tipo === "geral" ? { t: "DG", cor: "REF-DET" } : Ub.tipo === "dps" ? { t: "DPS", cor: "REF-DET-MAG" } : Ub.tipo === "dr" ? { t: "DR" + (Qb.dados.drs.length > 1 ? Ub.j + 1 : ""), cor: "REF-DET-MAG" } : Vb ? { t: Vb.id, cor: "REF-DET", circ: Vb.id } : { t: "RES", reserva: true, livre: Tb-- <= 0 };
Wb.w = Ub.mod; Wb.tipo = Vb ? "disjuntor" : Ub.tipo; Wb.novaFila = Ub.fileira !== Sb; Sb = Ub.fileira; return Wb;
}) };
}
function Ra(Mb) {
var Nb = [], Ob = {};
Nb.push({ t: "DG", w: Mb.geral && Mb.geral.polos ? Mb.geral.polos : 3, cor: "REF-DET", tipo: "geral" });
if (Mb.dps) for (var Pb = 0; Pb < (Mb.dps.qtd || 4); Pb++) Nb.push({ t: "DPS", w: 1, cor: "REF-DET-MAG", tipo: "dps" });
g(Mb.drs).forEach(function (Rb) { Ob[Rb.id] = Rb; });
g(Mb.circuitos).forEach(function (Rb) { if (!Rb.dr || !Ob[Rb.dr]) Nb.push({ t: Rb.id, w: Rb.polos || 1, cor: "REF-DET", tipo: "disjuntor", circ: Rb.id }); });
g(Mb.drs).forEach(function (Rb) {
Nb.push({ t: "DR", w: 2, cor: "REF-DET-MAG", tipo: "dr", dr: Rb.id });
g(Mb.circuitos).forEach(function (Sb) { if (Sb.dr === Rb.id) Nb.push({ t: Sb.id, w: Sb.polos || 1, cor: "REF-DET", tipo: "disjuntor", circ: Sb.id }); });
});
for (var Qb = 0; Qb < (i(Mb.reserva) ? Mb.reserva : 0); Qb++) Nb.push({ t: "RES", w: 1, reserva: true, tipo: "reserva" });
return Nb;
}
function Sa(Mb, Nb) {
var Ob = 0, Pb = 0; Nb.forEach(function (Sb) { if (Sb.reserva) Pb += Sb.w; else Ob += Sb.w; });
var Qb = Ob + Pb, Rb = Qb + " módulos DIN (" + Ob + " ocupados + " + Pb + " de reserva)" + (i(Mb.espacos) ? " · quadro de " + Mb.espacos + " espaços" : "");
if (i(Mb.modulos) && Mb.modulos !== Qb) Rb += " · CONFERIR: a análise conta " + Mb.modulos;
return { total: Qb, ocupados: Ob, reserva: Pb, texto: Rb };
}
function Ta(Mb, Nb, Ob, Pb) {
if (!Nb || !Nb._A || !Mb.deAnalise) return null;
var Qb, Rb; try { Qb = Mb.deAnalise(Nb._A, { estado: Nb._estado, avaliarFam: Ob.avaliarFam, rev: Ob.rev, data: Ob.data }); if (!Qb.ok) { Pb.push("Painel do quadro: " + Qb.motivo); return null; } Rb = Mb.prepararQR(Qb.dados, {}); } catch (Vb) { Pb.push("Painel do quadro: " + (Vb && Vb.message ? Vb.message : Vb)); return null; }
g(Rb.avisos).forEach(function (Vb) { Pb.push(Vb); });
var Sb = g(Rb.partes); if (!Sb.length) return null;
var Tb = Sb.length === 1 ? [[Sb[0].diagrama, "Diagrama do painel"], [Sb[0].etiquetas, "Etiquetas dos disjuntores"]] : Sb.slice(0, 2).map(function (Vb, Wb) { return [Vb.diagrama, "Painel, parte " + (Wb + 1) + " de " + Sb.length]; });
var Ub = 120;
return { nome: "QR Codes do painel do quadro", w: Ub, des: function (Vb, Wb, Xb) {
Vb.texto(Wb, Xb + 3.2, "QR Codes do painel " + Qb.dados.q, 3.0, { peso: 0.7, attr: ' data-cam="ELE-TEXTO"' }); Vb.linha(Wb, Xb + 4.8, Wb + Ub, Xb + 4.8, "REF-DET", ' data-cam="ELE-TAB-FORTE"');
var Yb = 56, Zb = Xb + 8;
Tb.forEach(function (_b, $b) {
var ac = _b[0], bc = Yb / (ac.n + 8), cc = Wb + ($b ? Ub - Yb : 0); Vb.fundo(cc, Zb, Yb, Yb, "#ffffff");
for (var dc = 0; dc < ac.n; dc++) { var ec = 0; while (ec < ac.n) { if (!ac.escuro(dc, ec)) { ec++; continue; } var fc = ec; while (fc + 1 < ac.n && ac.escuro(dc, fc + 1)) fc++;
var gc = cc + (4 + ec) * bc, hc = Zb + (4 + dc) * bc, ic = (fc - ec + 1) * bc; Vb.cheio([[gc, hc], [gc + ic, hc], [gc + ic, hc + bc], [gc, hc + bc]], "#000000", ' data-qr="1"'); ec = fc + 1; } }
Vb.texto(cc + Yb / 2, Zb + Yb + 3.5, _b[1], 2.4, { al: "C", peso: 0.7, attr: ' data-cam="ELE-TEXTO"' });
});
Vb.texto(Wb, Zb + Yb + 9, "Aponte a câmera do celular para o QR, abra o painel e toque em Imprimir.", 2.2, { attr: ' data-cam="ELE-TEXTO"' });
return Zb + Yb + 10 - Xb;
} };
}
function Ua(Mb) {
var Nb = {}; g(Mb && Mb.quadros).forEach(function (Qb) { g(Qb.circuitos).forEach(function (Rb) { var Sb = Number(Rb.tensao); if (/^F\+N/.test(h(Rb.esquema)) && Sb > 0) Nb[Sb] = (Nb[Sb] || 0) + 1; }); });
var Ob = null, Pb = 0; Object.keys(Nb).forEach(function (Qb) { if (Nb[Qb] > Pb) { Pb = Nb[Qb]; Ob = Number(Qb); } }); return Ob;
}
function Va(Mb) {
var Nb = Mb && Mb._A, Ob = Mb && Mb._estado, Pb = {}, Qb = {}, Rb = [];
var Sb = {}; g(Mb && Mb.quadros).forEach(function (Wb) { g(Wb.circuitos).forEach(function (Xb) { Sb[Xb.id] = Xb.tensao; }); });
g(Nb && Nb.circuitos).forEach(function (Wb) { g(Wb.pontos).forEach(function (Xb) { var Yb = h(Wb.id).replace(/^C/, ""); Pb[Xb] = Number(Sb.hasOwnProperty(Yb) ? Sb[Yb] : Wb.tensao) || 0; }); });
var Tb = Ob && Ob.familias; if (Tb && !Array.isArray(Tb)) Tb = Object.keys(Tb).map(function (Wb) { return Tb[Wb]; });
g(Tb).forEach(function (Wb) {
if (!Wb || Wb.famId !== "ra-tomada") return;
var Xb = /^t(\d+)(?:x(\d+))?$/.exec(h(Wb.tipoId) || "t10") || [], Yb = +(Wb.inst && Wb.inst.Corrente_A || Xb[1] || 10), Zb = +(Wb.inst && Wb.inst.Modulos || Xb[2] || 1), _b = Zb + "|" + Yb;
var $b = Qb[_b]; if (!$b) { $b = Qb[_b] = { n: Zb, I: Yb, V: [], q: 0 }; Rb.push($b); }
$b.q++; var ac = Pb[Wb.id]; if (ac > 0 && $b.V.indexOf(ac) < 0) $b.V.push(ac);
});
Rb.forEach(function (Wb) { Wb.V.sort(function (Xb, Yb) { return Xb - Yb; }); });
Rb.sort(function (Wb, Xb) { return Xb.q - Wb.q; });
if (!Rb.length && !Nb) {
var Ub = g(Mb && Mb.quadros).some(function (Wb) { return g(Wb.circuitos).some(function (Xb) { return Xb.tom && Object.keys(Xb.tom).length; }); }), Vb = Ua(Mb);
if (Ub) Rb.push({ n: 1, I: 10, V: Vb ? [Vb] : [], q: null });
}
return Rb;
}
function Wa(Mb, Nb, Ob, Pb, Qb) {
var Rb = 0.105, Sb = 0.07, Tb = 184, Ub = 88; if (Qb) return { w: Tb, h: Ub + 10 };
var Vb = 90, Wb = 300, Xb = 400, Yb = 100, Zb = 50, _b = Wb + 2 * Vb, $b = 170, ac = 15, bc = 230, cc = 190, dc = 2.0;
var ec = Ob + 44, fc = Pb + 14, gc = function (Yc) { return ec + Yc * Rb; }, hc = function (Yc) { return fc + Yc * Rb; };
var ic = "#000", jc = r.alta;
function kc(Yc, Zc, _c, $c) { var ad = 1.8, bd = 0.5, cd = Yc + _c * ad, dd = Zc + $c * ad; z(Mb, [[Yc, Zc], [cd - $c * bd, dd + _c * bd], [cd + $c * bd, dd - _c * bd]], ic, "REF-DET"); }
function lc(Yc, Zc, _c, $c) { v(Mb, Yc, Zc, _c, $c, "REF-DET-F"); var ad = Math.sqrt((_c - Yc) * (_c - Yc) + ($c - Zc) * ($c - Zc)) || 1; kc(_c, $c, (Yc - _c) / ad, (Zc - $c) / ad); }
function mc(Yc, Zc, _c, $c, ad, bd, cd) {
for (var dd = Yc - $c; dd < _c - Zc; dd += ad) {
var ed = Math.max(Yc, Zc + dd), fd = Math.min(_c, $c + dd); if (fd - ed < 0.3) continue;
var gd = [[ed, fd]];
(cd || []).forEach(function (hd) {
var id = Math.max(hd[0], hd[1] + dd), jd = Math.min(hd[2], hd[3] + dd), kd = [];
gd.forEach(function (ld) { if (jd <= ld[0] || id >= ld[1]) { kd.push(ld); return; } if (id > ld[0]) kd.push([ld[0], id]); if (jd < ld[1]) kd.push([jd, ld[1]]); });
gd = kd;
});
gd.forEach(function (hd) { if (hd[1] - hd[0] > 0.3) v(Mb, hd[0], hd[0] - dd, hd[1], hd[1] - dd, bd); });
}
}
var nc = 7; function oc() { nc = (nc * 1103515245 + 12345) % 2147483648; return nc / 2147483648; }
function pc(Yc, Zc, _c) { var $c = [], ad = oc() * 6.28; for (var bd = 0; bd < 6; bd++) { var cd = ad + bd * Math.PI / 3, dd = _c * (0.7 + 0.5 * oc()); $c.push([Yc + dd * Math.cos(cd), Zc + dd * Math.sin(cd) * 0.8]); } y(Mb, $c, "REF-DET-F", true); }
function qc(Yc, Zc, _c, $c, ad) {
v(Mb, Yc, _c, Zc, _c, "REF-COTA"); [Yc, Zc].forEach(function (bd) { v(Mb, bd, $c + 0.8, bd, _c + 1.2, "REF-COTA"); v(Mb, bd - 0.7, _c + 0.7, bd + 0.7, _c - 0.7, "REF-COTA"); });
B(Mb, (Yc + Zc) / 2, _c - 0.9, ad, dc, { al: "C", cor: jc });
}
function rc(Yc, Zc, _c, $c, ad) {
v(Mb, Yc, Zc, Yc, _c, "REF-COTA"); [Zc, _c].forEach(function (bd) { v(Mb, $c + (Yc > $c ? 0.8 : -0.8), bd, Yc + (Yc > $c ? 1.2 : -1.2), bd, "REF-COTA"); v(Mb, Yc - 0.7, bd + 0.7, Yc + 0.7, bd - 0.7, "REF-COTA"); });
B(Mb, Yc - 0.9, (Zc + _c) / 2, ad, dc, { al: "C", rot: -90, cor: jc });
}
function sc(Yc, Zc, _c) { var $c = B(Mb, Yc, Zc, _c, 2.6, { al: "C", peso: 0.2 }); v(Mb, Yc - $c / 2, Zc + 1.3, Yc + $c / 2, Zc + 1.3, "REF-DET"); }
var tc = hc(Xb), uc = tc + 19, vc = [-1e5, hc($b - ac), 1e5, hc($b + ac)];
v(Mb, gc(-bc), hc(-Zb), gc(Vb - 40), hc(-Zb), "REF-DET"); v(Mb, gc(Vb + Wb + 40), hc(-Zb), gc(_b + bc), hc(-Zb), "REF-DET");
for (var wc = -bc + 12; wc < _b + bc - 12; wc += 40) { if (wc > -20 && wc < _b + 20) continue; v(Mb, gc(wc), hc(-Zb), gc(wc - 28), hc(-Zb + 34), "REF-HACH"); }
[[0, Vb], [Vb + Wb, _b]].forEach(function (Yc) {
var Zc = gc(Yc[0]), _c = gc(Yc[1]), $c = hc(0), ad = hc(Xb), bd = hc($b - ac), cd = hc($b + ac);
v(Mb, Zc, $c, _c, $c, "REF-DET"); v(Mb, Zc, ad, _c, ad, "REF-DET");
[Zc, _c].forEach(function (dd) { v(Mb, dd, $c, dd, bd, "REF-DET"); v(Mb, dd, cd, dd, ad, "REF-DET"); });
mc(Zc, $c, _c, ad, 2.2, "REF-HACH", [[Zc, bd, _c, cd]]);
});
w(Mb, gc(Vb - 40), hc(-Zb), (Wb + 80) * Rb, Zb * Rb, "REF-DET");
y(Mb, [[gc(_b / 2 - 50), hc(-Zb + 10)], [gc(_b / 2 - 50), hc(-14)], [gc(_b / 2 + 50), hc(-14)], [gc(_b / 2 + 50), hc(-Zb + 10)]], "REF-DET-F");
w(Mb, gc(Vb), hc(Xb - Yb), Wb * Rb, Yb * Rb, "REF-DET-F");
for (var xc = 0; xc < 5; xc++) for (var yc = 0; yc < 15; yc++) pc(gc(Vb + 10 + yc * 20 + oc() * 8), hc(Xb - Yb + 12 + xc * 19 + oc() * 5), (4.5 + oc() * 4) * Rb);
function zc(Yc, Zc, _c) {
v(Mb, gc(Yc), hc($b - ac), gc(Zc), hc($b - ac), "REF-EL-PISO"); v(Mb, gc(Yc), hc($b + ac), gc(Zc), hc($b + ac), "REF-EL-PISO");
y(Mb, [[gc(_c), hc($b - ac - 8)], [gc(_c) + 0.9, hc($b - 6)], [gc(_c) - 0.9, hc($b + 6)], [gc(_c), hc($b + ac + 8)]], "REF-DET-F");
}
zc(-cc, Vb + 30, -cc); zc(Vb + Wb - 30, _b + cc, _b + cc);
var Ac = []; for (var Bc = 0; Bc <= 44; Bc++) { var Cc = -cc + 20 + (_b + 2 * cc - 40) * Bc / 44, Dc = (Cc - Vb) / Wb, Ec = (Dc > 0 && Dc < 1) ? 55 * Math.pow(Math.sin(Math.PI * Dc), 2) : 0; Ac.push([gc(Cc), hc($b + Ec)]); }
y(Mb, Ac, "REF-FIO");
var Fc = B(Mb, Ob + 0.5, hc(-Zb) - 3.6, "TAMPA DE CONCRETO 50 mm COM ALÇA", dc);
lc(Ob + 0.5 + Fc + 0.8, hc(-Zb) - 4.4, gc(Vb + 25), hc(-Zb) + 0.2);
["CONCRETAR 50 cm NA ENTRADA", "E NA SAÍDA DOS ELETRODUTOS", "(EVITA FURTO DOS CABOS)"].forEach(function (Yc, Zc) { B(Mb, Ob + 0.5, hc($b + ac) + 10.5 + Zc * 2.8, Yc, dc); });
lc(Ob + 27, hc($b + ac) + 8.6, Ob + 27, hc($b + ac) + 0.2);
var Gc = hc($b + ac) + 10.5 + 2.8 * 3 + 0.4, Hc = B(Mb, Ob + 0.5, Gc, "ALVENARIA DE BLOCO", dc);
lc(Ob + 0.5 + Hc + 0.8, Gc - 0.8, gc(0) - 0.1, Gc - 0.8);
[60, 150, 240].forEach(function (Yc) { var Zc = gc(Vb + Yc); v(Mb, Zc, tc + 0.8, Zc, tc + 5.2, "REF-DET-F"); kc(Zc, tc + 6.2, 0, -1); });
B(Mb, gc(_b / 2), tc + 10.4, "BRITA Nº 1 - 100 mm", dc, { al: "C" }); B(Mb, gc(_b / 2), tc + 13.2, "FUNDO SEM LAJE (DRENO)", dc, { al: "C" });
qc(gc(0), gc(Vb), uc, tc, String(Vb)); qc(gc(Vb), gc(Vb + Wb), uc, tc, String(Wb)); qc(gc(Vb + Wb), gc(_b), uc, tc, String(Vb));
rc(gc(_b + 240), hc(0), hc(Xb - Yb), gc(_b), String(Xb - Yb)); rc(gc(_b + 240), hc(Xb - Yb), hc(Xb), gc(_b), String(Yb));
rc(gc(_b + 330), hc(-Zb), hc(Xb), gc(_b), String(Xb + Zb));
sc(gc(_b / 2), uc + 7.6, "CORTE");
var Ic = _b * Sb, Jc = Vb * Sb, Kc = Wb * Sb, Lc = uc - 7 - Ic, Mc = gc(_b + 330) + 16, Nc = Lc + Ic / 2, Oc = ac * Sb, Pc = 70 * Sb;
function Qc(Yc) { return Mc + Yc * Sb; } function Rc(Yc) { return Lc + Yc * Sb; }
v(Mb, Mc, Lc, Mc + Ic, Lc, "REF-DET"); v(Mb, Mc, Lc + Ic, Mc + Ic, Lc + Ic, "REF-DET");
[Mc, Mc + Ic, Mc + Jc, Mc + Jc + Kc].forEach(function (Yc) { v(Mb, Yc, Lc + (Yc === Mc || Yc === Mc + Ic ? 0 : Jc), Yc, Nc - Oc, "REF-DET"); v(Mb, Yc, Nc + Oc, Yc, Lc + Ic - (Yc === Mc || Yc === Mc + Ic ? 0 : Jc), "REF-DET"); });
v(Mb, Mc + Jc, Lc + Jc, Mc + Jc + Kc, Lc + Jc, "REF-DET"); v(Mb, Mc + Jc, Lc + Jc + Kc, Mc + Jc + Kc, Lc + Jc + Kc, "REF-DET");
[[Mc, Lc, Mc + Ic, Lc + Jc], [Mc, Lc + Ic - Jc, Mc + Ic, Lc + Ic], [Mc, Lc + Jc, Mc + Jc, Lc + Ic - Jc], [Mc + Jc + Kc, Lc + Jc, Mc + Ic, Lc + Ic - Jc]].forEach(function (Yc) { mc(Yc[0], Yc[1], Yc[2], Yc[3], 1.8, "REF-HACH", [[-1e5, Nc - Oc, 1e5, Nc + Oc]]); });
for (var Sc = 0; Sc < 26; Sc++) pc(Mc + Jc + 1.6 + oc() * (Kc - 3.2), Lc + Jc + 1.6 + oc() * (Kc - 3.2), (4.5 + oc() * 4) * Sb);
[[Mc - Pc, Mc + Jc + 30 * Sb], [Mc + Jc + Kc - 30 * Sb, Mc + Ic + Pc]].forEach(function (Yc) { v(Mb, Yc[0], Nc - Oc, Yc[1], Nc - Oc, "REF-EL-PISO"); v(Mb, Yc[0], Nc + Oc, Yc[1], Nc + Oc, "REF-EL-PISO"); });
var Tc = []; for (var Uc = 0; Uc <= 36; Uc++) { var Vc = -70 + (_b + 140) * Uc / 36, Wc = (Vc - Vb) / Wb, Xc = (Wc > 0 && Wc < 1) ? 75 * Math.pow(Math.sin(Math.PI * Wc), 2) : 0; Tc.push([Qc(Vc), Nc + Xc * Sb]); }
y(Mb, Tc, "REF-FIO");
qc(Qc(0), Qc(Vb), Lc + Ic + 9, Lc + Ic, String(Vb)); qc(Qc(Vb), Qc(Vb + Wb), Lc + Ic + 9, Lc + Ic, String(Wb)); qc(Qc(Vb + Wb), Qc(_b), Lc + Ic + 9, Lc + Ic, String(Vb));
rc(Mc - 11, Lc, Lc + Ic, Mc, String(_b));
sc(Mc + Ic / 2, uc + 7.6, "PLANTA");
B(Mb, Ob, Pb + Ub + 2, "DETALHE - CAIXA DE PASSAGEM EM ALVENARIA 30x30x40 cm", 2.8, { peso: 0.2 }); v(Mb, Ob, Pb + Ub + 3, Ob + Tb * 0.55, Pb + Ub + 3, "REF-DET");
B(Mb, Ob, Pb + Ub + 6.5, "SEM ESCALA · cotas em mm · medidas do padrão RA (sem norma ABNT para a caixa em alvenaria; a da concessionária, quando houver, prevalece)", 1.5);
return { w: Tb, h: Ub + 10 };
}
var Xa = [
["el-teto", "ELETRODUTO DE PVC INSTALADO SOBRE O FORRO OU NA LAJE"], ["quadro", "QUADRO DE DISTRIBUIÇÃO - INST. A 1,50 m DO PISO - CONFORME DETALHE"],
["el-direta", "ELETRODUTO DE PVC NA PAREDE - DIRETA (SOBE/DESCE)"], ["el-media", "ELETRODUTO DE PVC NA PAREDE - MÉDIA"],
["el-alta", "ELETRODUTO DE PVC NA PAREDE - ALTA"], ["el-baixa", "ELETRODUTO DE PVC NA PAREDE - BAIXA"],
["el-piso", "ELETRODUTO DE PVC RÍGIDO NO PISO"], ["calha", "ELETROCALHA (LARGURA x ALTURA NA PLANTA)"],
["tom-baixa", "TOMADA BAIXA EM CX. 4x2 A 0,30 m DO PISO"], ["tom-media", "TOMADA MÉDIA EM CX. 4x2 A 1,10 m DO PISO"],
["tom-alta", "TOMADA ALTA EM CX. 4x2 A 1,90 m DO PISO"], ["tom-dupla", "TOMADA DUPLA BAIXA EM CX. 4x4 A 0,30 m DO PISO"],
["forca", "PONTO EM CX. 4x2 A 2,10 m PARA CHUVEIRO OU AR-COND. (COM CONECTOR)"], ["int-1", "INTERRUPTOR SIMPLES 1 TECLA EM CX. 4x2 A 1,10 m DO PISO"],
["int-p", "INTERRUPTOR PARALELO 1 TECLA EM CX. 4x2 A 1,10 m DO PISO"], ["int-2", "INTERRUPTOR SIMPLES 2 TECLAS EM CX. 4x2 A 1,10 m DO PISO"],
["int-3", "INTERRUPTOR 3 TECLAS EM CX. 4x2 A 1,10 m DO PISO"], ["int-tom", "INTERRUPTOR SIMPLES + TOMADA EM CX. 4x2 A 1,10 m DO PISO"],
["luz", "PONTO DE LUZ NO TETO - CAIXA OCTOGONAL 3\" x 3\""], ["arandela", "PONTO DE LUZ NA PAREDE (ARANDELA) EM CX. 4x2 A 2,20 m"],
["fiacao", "CONDUTORES: FASE VERMELHO, NEUTRO AZUL-CLARO, TERRA VERDE E RETORNO PRETO"], ["cp", "CAIXA DE PASSAGEM EM ALVENARIA 30x30x40 cm"],
["motor", "PONTO PARA MOTOR MONOFÁSICO EM CX. 4x2"], ["campainha", "PONTO PARA CAMPAINHA EM CX. 4x2 A 2,20 m"],
["inspecao", "CAIXA DE INSPEÇÃO DE ATERRAMENTO"], ["cordoalha", "CORDOALHA DE COBRE NU - 16 mm²"]];
function Ya(Mb, Nb, Ob, Pb) {
var Qb = { "el-teto": "REF-EL-TETO", "el-direta": "REF-EL-DIRETA", "el-media": "REF-EL-MEDIA", "el-alta": "REF-EL-ALTA", "el-baixa": "REF-EL-BAIXA", "el-piso": "REF-EL-PISO", "cordoalha": "REF-CORDOALHA" }[Nb];
if (Qb) { v(Mb, Ob - 9, Pb, Ob + 9, Pb, Qb); return; }
if (Nb === "calha") { v(Mb, Ob - 9, Pb - 1.1, Ob + 9, Pb - 1.1, "REF-CALHA"); v(Mb, Ob - 9, Pb + 1.1, Ob + 9, Pb + 1.1, "REF-CALHA"); return; }
if (Nb === "quadro") return K(Mb, Ob, Pb - 1.2, Math.PI / 2, 9);
if (/^tom-/.test(Nb)) return F(Mb, Ob - 3, Pb, 0, Nb === "tom-dupla" ? "baixa" : Nb.slice(4), Nb === "tom-dupla");
if (Nb === "forca") return G(Mb, Ob - 3, Pb, 0);
if (Nb === "int-1") return H(Mb, Ob - 3, Pb, 0, 1, false);
if (Nb === "int-p") return H(Mb, Ob - 3, Pb, 0, 1, true);
if (Nb === "int-2") return H(Mb, Ob - 3, Pb, 0, 2, false);
if (Nb === "int-3") return H(Mb, Ob - 3, Pb, 0, 3, false);
if (Nb === "int-tom") return H(Mb, Ob - 3, Pb - 1.5, 0, 1, false, true);
if (Nb === "luz") return I(Mb, Ob, Pb);
if (Nb === "arandela") return J(Mb, Ob - 3, Pb, 0);
if (Nb === "fiacao") {
v(Mb, Ob - 9, Pb, Ob + 9, Pb, "REF-EL-TETO");
[["F", -4.5], ["N", -1.5], ["T", 1.5], ["R", 4.5]].forEach(function (Rb) { var Sb = Ob + Rb[1]; P(Mb, Sb, Pb, 1, 0, Rb[0]); z(Mb, [[Sb - 0.7, Pb + 2.0], [Sb + 0.7, Pb + 2.0], [Sb + 0.7, Pb + 3.4], [Sb - 0.7, Pb + 3.4]], qa[Rb[0]]); });
return;
}
if (Nb === "cp") return L(Mb, Ob, Pb);
if (Nb === "motor") return M(Mb, Ob, Pb);
if (Nb === "campainha") return N(Mb, Ob - 3, Pb, 0);
if (Nb === "inspecao") return O(Mb, Ob - 3, Pb);
}
function Za(Mb, Nb, Ob, Pb, Qb) {
var Rb = A, Sb = Qb / 2, Tb = 22, Ub = Pb;
z(Mb, [[Ob, Ub], [Ob + Qb, Ub], [Ob + Qb, Ub + 6], [Ob, Ub + 6]], "#bdbdbd"); w(Mb, Ob, Ub, Qb, 6, "REF-TAB-F"); B(Mb, Ob + 2, Ub + 4.4, "LEGENDA DE INSTALAÇÕES ELÉTRICAS", 2.6, { peso: 0.2 }); Ub += 6;
[0, 1].forEach(function (Yb) { w(Mb, Ob + Yb * Sb, Ub, Tb, 4, "REF-TAB"); w(Mb, Ob + Yb * Sb + Tb, Ub, Sb - Tb, 4, "REF-TAB"); B(Mb, Ob + Yb * Sb + Tb / 2, Ub + 2.9, "SÍMBOLO", 1.6, { al: "C" }); B(Mb, Ob + Yb * Sb + Tb + 1.2, Ub + 2.9, "DESCRIÇÃO", 1.6); });
Ub += 4;
var Vb = Math.ceil(Xa.length / 2), Wb = [Ub, Ub];
Xa.forEach(function (Yb, Zb) {
var _b = Zb < Vb ? 0 : 1, $b = Ob + _b * Sb, ac = Nb.quebrar(Yb[1], Rb, Sb - Tb - 2.4), bc = Math.max(8.2, ac.length * Rb * 1.45 + 2.6), cc = Wb[_b];
w(Mb, $b, cc, Tb, bc, "REF-TAB"); w(Mb, $b + Tb, cc, Sb - Tb, bc, "REF-TAB");
Ya(Mb, Yb[0], $b + Tb / 2, cc + bc / 2);
ac.forEach(function (dc, ec) { B(Mb, $b + Tb + 1.2, cc + bc / 2 + (ec - (ac.length - 1) / 2) * Rb * 1.45, dc, Rb, { meio: true }); });
Wb[_b] += bc;
});
var Xb = Math.max(Wb[0], Wb[1]); w(Mb, Ob, Pb, Qb, Xb - Pb, "REF-TAB-F");
return Xb;
}
function _a(Mb) {
return ["TUBULAÇÃO COTADA EM mm (DIÂMETRO NOMINAL); ENTRE PARÊNTESES, A BITOLA EM POLEGADAS.",
"A TUBULAÇÃO EMBUTIDA NO PISO SERÁ INSTALADA A UMA PROFUNDIDADE MÍNIMA DE 0,50 m NAS ÁREAS EXTERNAS (CRITÉRIO RA; CONFERIR A NORMA DA CONCESSIONÁRIA NO RAMAL).",
"TODOS OS CIRCUITOS TÊM CONDUTOR DE PROTEÇÃO (PE) LIGADO AO ATERRAMENTO DO QUADRO; A RESISTÊNCIA DE ATERRAMENTO DEVE SER MEDIDA E REGISTRADA (CRITÉRIO RA: ATÉ 10 OHMS).",
"ELETRODUTOS NÃO COTADOS: " + Z(Mb) + ". FIOS NÃO COTADOS: " + l(Mb.secaoPadrao || 2.5, 1) + " mm², ISOLAÇÃO PVC 450/750 V ANTICHAMA" + (Ma(Mb) ? " (NOS TRECHOS MARCADOS COMO 0,6/1 kV, CABO 0,6/1 kV)" : "") + ".",
"CABOS DIRETAMENTE NO SOLO OU EM ELETRODUTO ENTERRADO: ISOLAÇÃO 0,6/1 kV (NBR 5410 6.2.11.6). ELETRODUTO ENTERRADO DE PVC RÍGIDO OU PEAD.",
"ALTURAS DOS PONTOS MEDIDAS DO PISO ACABADO AO CENTRO DA CAIXA."];
}
function $a(Mb, Nb, Ob, Pb, Qb, Rb, Sb) {
var Tb = [];
g(Rb.pavimentos).forEach(function (Yb) { g(Yb.condutos).forEach(function (Zb) { if (Zb.tipo !== "calha" && g(Zb.fio).length > 1) Tb.push(Zb); }); });
Tb.sort(function (Yb, Zb) { return Zb.fio.length - Yb.fio.length; }); Tb = Tb.slice(0, 6);
var Ub = Math.ceil(Tb.length / 3) || 1, Vb = 17, Wb = 6 + Ub * Vb;
if (Sb) return Wb;
z(Mb, [[Ob, Pb], [Ob + Qb, Pb], [Ob + Qb, Pb + 6], [Ob, Pb + 6]], "#bdbdbd"); w(Mb, Ob, Pb, Qb, 6, "REF-TAB-F"); B(Mb, Ob + 2, Pb + 4.4, "LEGENDA DA FIAÇÃO", 2.6, { peso: 0.2 });
var Xb = Qb / 3;
if (!Tb.length) B(Mb, Ob + 3, Pb + 12, "Sem trecho com mais de um circuito.", 1.7);
Tb.forEach(function (Yb, Zb) {
var _b = Zb % 3, $b = Math.floor(Zb / 3), ac = Ob + _b * Xb, bc = Pb + 6 + $b * Vb;
w(Mb, ac, bc, Xb, Vb, "REF-TAB"); Ba(Mb, ac + 4, bc + Vb / 2 + 2, Zb + 1);
var cc = bc + Vb / 2 + 1, dc = ac + 9; v(Mb, dc, cc, ac + Xb - 2, cc, "REF-EL-TETO");
ab(Mb, Nb, dc + 1, cc, 1, 0, Yb.fio, Xb - 14 - (W(Yb, Rb) ? 9 : 0), 1.2);
if (W(Yb, Rb)) B(Mb, ac + Xb - 2, cc - 1, "Ø" + Yb.dn + (Yb.material === "aco" ? " aço" : ""), 1.3, { al: "D" });
});
w(Mb, Ob, Pb, Qb, Wb, "REF-TAB-F");
return Wb;
}
function ab(Mb, Nb, Ob, Pb, Qb, Rb, Sb, Tb, Ub) {
Ub = Ub || 1.3; var Vb = 0, Wb = 0.75, Xb = 1.3, Yb = Rb, Zb = -Qb; if (Zb > 0 || (Math.abs(Zb) < 1e-9 && Yb < 0)) { Yb = -Yb; Zb = -Zb; }
var _b = [];
for (var $b = 0; $b < Sb.length; $b++) {
var ac = Sb[$b], bc = []; var cc;
for (cc = 0; cc < (ac.N || 0); cc++) bc.push("N"); for (cc = 0; cc < (ac.F || 0); cc++) bc.push("F"); for (cc = 0; cc < (ac.T || 0); cc++) bc.push("T"); for (cc = 0; cc < (ac.R || 0); cc++) bc.push("R");
var dc = Math.max(A, Ub * 0.95), ec = Math.abs(Qb) * Math.max(Nb.largTexto(ac.c, dc), ac.cmd ? Nb.largTexto(ac.cmd, dc) : 0) + Math.abs(Rb) * dc, fc = (bc.length - 1) * Wb;
if ($b > 0 && ec > fc) Vb += (ec - fc) / 2;
if (Vb + fc > Tb) { break; }
bc.forEach(function (jc, kc) { P(Mb, Ob + Qb * (Vb + kc * Wb), Pb + Rb * (Vb + kc * Wb), Qb, Rb, jc, Ub); });
var gc = Ob + Qb * (Vb + fc / 2), hc = Pb + Rb * (Vb + fc / 2), ic = dc;
B(Mb, gc + Yb * (Ub + ic * 0.9), hc + Zb * (Ub + ic * 0.9), ac.c, ic, { al: "C", meio: true });
if (ac.cmd) B(Mb, gc - Yb * (Ub + ic * 0.7), hc - Zb * (Ub + ic * 0.7), ac.cmd, ic, { al: "C", meio: true });
_b.push([gc, hc]);
Vb += fc + Xb + Math.max(0, (ec - fc) / 2);
}
return { usado: Vb, grupos: _b.length, total: Sb.length };
}
function bb(Mb) {
var Nb = [], Ob = [];
g(Mb.arq.polis).forEach(function (Pb) { g(Pb.pts).forEach(function (Qb) { Nb.push(Qb[0]); Ob.push(Qb[1]); }); });
g(Mb.arq.linhas).forEach(function (Pb) { Nb.push(Pb[0], Pb[2]); Ob.push(Pb[1], Pb[3]); });
g(Mb.pontos).forEach(function (Pb) { Nb.push(Pb.x); Ob.push(Pb.z); });
g(Mb.condutos).forEach(function (Pb) { g(Pb.pts).forEach(function (Qb) { Nb.push(Qb[0]); Ob.push(Qb[2]); }); });
if (!Nb.length) return null;
return { x0: Math.min.apply(null, Nb), x1: Math.max.apply(null, Nb), z0: Math.min.apply(null, Ob), z1: Math.max.apply(null, Ob) };
}
var cb = [25, 50, 75, 100, 125, 150, 200, 250];
function db(Mb, Nb, Ob, Pb) {
Pb = Pb || {};
var Qb = Pb.e || bb(Mb); if (!Qb) return null;
var Rb = Qb.x1 - Qb.x0, Sb = Qb.z1 - Qb.z0, Tb = null;
cb.forEach(function (Vb) { if (Tb) return; var Wb = 1000 / Vb; (Pb.semRot ? [false] : [false, true]).forEach(function (Xb) { if (Tb && !(Tb.rot && !Xb)) return; var Yb = (Xb ? Sb : Rb) * Wb, Zb = (Xb ? Rb : Sb) * Wb; if (Yb <= Nb && Zb <= Ob && (!Tb || Tb.esc === Vb)) Tb = Tb && !Tb.rot ? Tb : { esc: Vb, rot: Xb, w: Yb, h: Zb }; }); });
if (Tb && Tb.rot) { var Ub = 1000 / Tb.esc; if (Rb * Ub <= Nb && Sb * Ub <= Ob) Tb = { esc: Tb.esc, rot: false, w: Rb * Ub, h: Sb * Ub }; }
return Tb;
}
var eb = { teto: "REF-EL-TETO", direta: "REF-EL-DIRETA", alta: "REF-EL-ALTA", media: "REF-EL-MEDIA", baixa: "REF-EL-BAIXA", piso: "REF-EL-PISO", calha: "REF-CALHA" };
function fb(Mb, Nb) { var Ob = { 20: "1/2\"", 25: "3/4\"", 32: "1\"", 40: "1.1/4\"", 50: "1.1/2\"", 60: "2\"", 75: "2.1/2\"", 85: "3\"", 110: "4\"" }, Pb = { 15: "1/2\"", 20: "3/4\"", 25: "1\"", 32: "1.1/4\"", 40: "1.1/2\"", 50: "2\"", 65: "2.1/2\"", 80: "3\"", 100: "4\"" }; return (Nb === "aco" ? Pb : Ob)[Mb] || ""; }
function gb(Mb, Nb, Ob, Pb, Qb, Rb, Sb) {
var Tb = new Mb.Desenho(Nb, []), Ub = [], Vb = "arquitetura", Wb = Mb.Desenho.prototype, Xb = [], Yb = null, Zb = {};
function _b(fc) { if (Yb != null) fc.peca = Yb; Ub.push(fc); return fc; }
function $b(fc) { return Math.round(fc * 1e6) / 1e6; }
function ac(fc) { return [$b(Rb + (fc[0] - Pb) / Ob), $b(Sb + (fc[1] - Qb) / Ob)]; }
function bc(fc, gc) { var hc = /data-cam="([^"]+)"/.exec(fc || ""); return hc ? hc[1] : h(gc); }
function cc(fc) { var gc = Nb.camadas[fc] || Nb.camadas["MET-FINA"] || {}; return { cor: gc.cor || "#000", peso: i(gc.mm) ? gc.mm : 0.18, traco: gc.dash ? h(gc.dash).split(/[\s,]+/).map(Number).filter(i) : null }; }
function dc(fc) {
if (fc.length <= 2) return false;
var gc = fc[0], hc = fc[fc.length - 1], ic = Math.hypot(hc[0] - gc[0], hc[1] - gc[1]) || 1e-9;
return fc.some(function (jc) { return Math.abs((jc[0] - gc[0]) * (hc[1] - gc[1]) - (jc[1] - gc[1]) * (hc[0] - gc[0])) / ic > 1e-4; });
}
function ec(fc, gc, hc, ic) {
var jc = cc(gc), kc = fc.map(ac), lc = bc(hc, gc), mc = Ub[Ub.length - 1];
if (!ic && kc.length === 2 && mc && (mc.tipo === "linha" || mc.tipo === "arco") && !mc.fechado && mc.camada === Vb && mc.peca === (Yb == null ? undefined : Yb) && mc.cam === lc && mc.cor === jc.cor && mc.peso === jc.peso && !mc.traco && !jc.traco) {
var nc = mc.pts[mc.pts.length - 1];
if (Math.abs(nc[0] - kc[0][0]) < 1e-6 && Math.abs(nc[1] - kc[0][1]) < 1e-6) { mc.pts.push(kc[1]); mc.tipo = dc(mc.pts) && /ELETRODUTO/.test(lc) ? "arco" : "linha"; return; }
}
var oc = { tipo: !ic && dc(kc) && /ELETRODUTO/.test(lc) ? "arco" : "linha", camada: Vb, cam: lc, pts: kc, cor: jc.cor, peso: jc.peso, traco: jc.traco };
if (ic) oc.fechado = true;
_b(oc);
}
Tb.linha = function (fc, gc, hc, ic, jc, kc) { Wb.linha.apply(this, arguments); ec([[fc, gc], [hc, ic]], jc, kc, false); };
Tb.poli = function (fc, gc, hc, ic) { Wb.poli.apply(this, arguments); ec(fc, gc, ic, !!hc); };
Tb.ret = function (fc, gc, hc, ic, jc, kc) { Wb.ret.apply(this, arguments); ec([[fc, gc], [fc + hc, gc], [fc + hc, gc + ic], [fc, gc + ic]], jc, kc, true); };
Tb.circ = function (fc, gc, hc, ic, jc) { Wb.circ.apply(this, arguments); var kc = cc(ic); _b({ tipo: "circulo", camada: Vb, cam: bc(jc, ic), c: ac([fc, gc]), r: $b(hc / Ob), cor: kc.cor, peso: kc.peso, traco: kc.traco }); };
Tb.cheio = function (fc, gc, hc) { Wb.cheio.apply(this, arguments); _b({ tipo: "poligono", camada: Vb, cam: bc(hc, ""), pts: fc.map(ac), cor: gc || "#000" }); };
Tb.fundo = function (fc, gc, hc, ic, jc) { Wb.fundo.apply(this, arguments); _b({ tipo: "poligono", camada: Vb, cam: "", pts: [[fc, gc], [fc + hc, gc], [fc + hc, gc + ic], [fc, gc + ic]].map(ac), cor: jc || "#fff" }); };
Tb.ponto = function (fc, gc, hc, ic) { Wb.ponto.apply(this, arguments); _b({ tipo: "circulo", camada: Vb, cam: "", c: ac([fc, gc]), r: $b(hc / Ob), cor: ic || "#000", cheio: true }); };
Tb.texto = function (fc, gc, hc, ic, jc) {
var kc = Wb.texto.apply(this, arguments); jc = jc || {};
if (kc) {
var lc = ac([fc, jc.meio ? gc + 0.37 * ic : gc]), mc = { tipo: "texto", camada: Vb, cam: bc(jc.attr, "ELE-TEXTO"), x: lc[0], z: lc[1], texto: h(hc), altura: $b(ic / Ob), rot: jc.rot || 0, al: jc.al || "E", cor: jc.cor || "#000" }, nc = this.tb && this.tb[this.tb.length - 1];
if (jc.peso > 0) mc.peso = jc.peso;
_b(mc);
if (nc) { Xb.push({ it: mc, a: ac([nc[0], nc[1]]), b: ac([nc[2], nc[3]]) }); if (Yb != null) { var oc = ac([nc[0], nc[1]]), pc = ac([nc[2], nc[3]]); mc.caixa = [oc[0], oc[1], pc[0], pc[1]]; } }
}
return kc;
};
return { D: Tb, itens: Ub, textos: Xb, secao: function (fc) { Vb = fc; }, donos: Zb,
peca: function (fc, gc) { Yb = fc == null ? null : String(fc); if (Yb != null) { Zb[Yb] = Yb; (gc || []).forEach(function (hc) { Zb[String(hc)] = Yb; }); } } };
}
function hb(Mb) {
var Nb = (Mb.grafo && Mb.grafo.trechos) || {}, Ob = {}, Pb = null;
Object.keys(Nb).forEach(function (Qb) { var Rb = Nb[Qb]; if (!Rb || !Rb.p1 || !Rb.p2) return; var Sb = Mb.eletrodutos && Mb.eletrodutos[Qb], Tb = (Sb && Sb.dn) || Rb.dn || 25, Ub = Math.hypot(Rb.p2.x - Rb.p1.x, Rb.p2.y - Rb.p1.y, Rb.p2.z - Rb.p1.z); Ob[Tb] = (Ob[Tb] || 0) + Ub; });
Object.keys(Ob).forEach(function (Qb) { if (Pb == null || Ob[Qb] > Ob[Pb]) Pb = Qb; });
return Pb == null ? 25 : Number(Pb);
}
function ib(Mb, Nb) {
var Ob = Mb.rotas || {}, Pb = (Mb.grafo && Mb.grafo.trechos) || {};
function Qb(Sb) { var Tb = Mb.eletrodutos && Mb.eletrodutos[Sb], Ub = Pb[Sb]; return Number((Tb && Tb.dn) || (Ub && Ub.dn) || 0) || 0; }
function Rb(Sb) { var Tb = Pb[Sb]; return Tb && Tb.p1 && Tb.p2 ? Math.hypot(Tb.p2.x - Tb.p1.x, Tb.p2.y - Tb.p1.y) : 0; }
return function (Sb, Tb) {
var Ub = Sb === "QD" ? [] : (Ob[Sb] && Ob[Sb].trechos), Vb = Tb === "QD" ? [] : (Ob[Tb] && Ob[Tb].trechos);
if (!Ub || !Vb) return null;
var Wb = {}, Xb = {}, Yb = {}, Zb = 0, _b = -1; Ub.forEach(function (ac) { Wb[ac] = 1; }); Vb.forEach(function (ac) { Xb[ac] = 1; });
function $b(ac) { var bc = Qb(ac); if (bc) Yb[bc] = (Yb[bc] || 0) + Rb(ac); }
Ub.forEach(function (ac) { if (!Xb[ac]) $b(ac); }); Vb.forEach(function (ac) { if (!Wb[ac]) $b(ac); });
Object.keys(Yb).forEach(function (ac) { var bc = Yb[ac]; if (bc > _b + 1e-9 || (Math.abs(bc - _b) <= 1e-9 && +ac > Zb)) { _b = bc; Zb = +ac; } });
return Zb && Zb !== Nb ? "Ø" + Zb : null;
};
}
function jb(Mb) { return { x: Number(Mb.x) || 0, y: Number(Mb.y) || 0, z: Number(Mb.z) || 0, rotY: Number(Mb.rotY) || 0, famId: h(Mb.famId || Mb.peca), tipoId: h(Mb.tipoId), inst: JSON.stringify(Mb.inst || {}) }; }
function kb(Mb, Nb) {
Nb = Nb || {};
var Ob = Nb.etapas;
if (!Ob) return lb(Mb, Nb, null);
var Pb;
try { Pb = lb(Mb, Nb, Ob); } catch (Qb) { Pb = { ok: false, motivo: "a planta elétrica não fechou: " + (Qb && Qb.message ? Qb.message : Qb), itens: [] }; }
if (Pb !== undefined) Ob.fim(Pb);
}
function lb(Mb, Nb, Ob) {
var Pb = e(), Qb = d();
if (!Mb || !Mb.ok) return { ok: false, motivo: "sem análise de circuitos", itens: [] };
if (!Pb || !Pb._plantaRef || !Pb._caixaPlanta || !Qb) return { ok: false, motivo: "motor da planta elétrica não carregado (js/elepranchas.js)", itens: [] };
var Rb = i(Nb.pav) ? Nb.pav : 0, Sb = i(Nb.escala) && Nb.escala > 0 ? Nb.escala : 50, Tb = 1000 / Sb, Ub = i(Nb.margem) ? Nb.margem : 12;
var Vb = Pb._caixaPlanta(Mb, { k: Rb }, true); if (!Vb) return { ok: false, motivo: "o pavimento não tem paredes nem ambientes", itens: [] };
var Wb = Ub + 2, Xb = Ub + 2, Yb = (Vb.x1 - Vb.x0) * Tb, Zb = (Vb.z1 - Vb.z0) * Tb;
var _b = gb(Qb, t(), Tb, Wb, Xb, Vb.x0, Vb.z0), $b = i(Nb.dnPadrao) ? Nb.dnPadrao : hb(Mb), ac, bc = null;
if (Ob) {
var cc = Ob.ms > 0 ? +Ob.ms : 60, dc = function () { return typeof performance !== "undefined" && performance.now ? performance.now() : Date.now(); };
var ec = function (gc) { Ob.fim({ ok: false, motivo: "a planta elétrica não fechou: " + (gc && gc.message ? gc.message : gc), itens: [] }); };
bc = {
com: function (gc) { return gc(); },
laco: function (gc, hc, ic) {
var jc = 0;
function kc() {
if (!Ob.vivo()) return;
var lc = dc();
try { bc.com(function () { while (jc < gc.length) { hc(gc[jc], jc, gc); jc++; if (jc < gc.length && dc() - lc >= cc) break; } }); } catch (mc) { ec(mc); return; }
if (jc < gc.length) { Ob.ceder(kc); return; }
try { bc.com(ic); } catch (mc) { ec(mc); }
}
Ob.ceder(kc);
},
fim: function (gc) { var hc; try { hc = fc(gc); } catch (ic) { hc = { ok: false, motivo: "a planta elétrica não fechou: " + (ic && ic.message ? ic.message : ic), itens: [] }; } Ob.fim(hc); }
};
}
try {
ac = Pb._plantaRef(_b.D, Mb, { k: Rb }, { k: Tb, x0: Vb.x0, z0: Vb.z0, ox: Wb, oy: Xb, areaD: [Wb - Ub, Xb - Ub, Wb + Yb + Ub, Xb + Zb + Ub], estado: Nb.estado,
paredesArq: true, rapido: !!Nb.rapido, tmin: i(Nb.tmin) ? Nb.tmin : A, dnDe: Nb.semDn ? null : ib(Mb, $b), dnPadrao: $b, secaoPadrao: Nb.secaoPadrao, marca: _b.secao, peca: _b.peca, etapas: bc, blocoCurto: !!Nb.blocoCurto, moveis: Nb.moveis || null });
} catch (gc) { return { ok: false, motivo: "a planta elétrica não fechou: " + (gc && gc.message ? gc.message : gc), itens: [] }; }
if (Ob) return undefined;
return fc(ac);
function fc(gc) {
var hc = Nb.camadas || {}, ic = _b.itens.filter(function (qc) { return hc[qc.camada] !== false; }), jc = {}, kc = [1e18, 1e18, -1e18, -1e18];
function lc(qc) { if (qc[0] < kc[0]) kc[0] = qc[0]; if (qc[1] < kc[1]) kc[1] = qc[1]; if (qc[0] > kc[2]) kc[2] = qc[0]; if (qc[1] > kc[3]) kc[3] = qc[1]; }
ic.forEach(function (qc) { jc[qc.camada] = (jc[qc.camada] || 0) + 1; if (qc.pts) qc.pts.forEach(lc); else if (qc.c) lc(qc.c); else lc([qc.x, qc.z]); });
_b.textos.forEach(function (qc) { if (hc[qc.it.camada] === false) return; lc(qc.a); lc(qc.b); });
var mc = [];
if (gc.diag && gc.diag.semMarca) mc.push(gc.diag.semMarca + " ligação(ões) da planta " + (Rb + 1) + " sem lugar para a chamada da fiação (ver o quadro de cargas)");
if (gc.diag && gc.diag.esquematica) mc.push("Planta " + (Rb + 1) + ": ligações esquemáticas — o modelo ainda não tem eletroduto para a maioria dos pontos (rode Circuitos e quadro)");
if (gc.diag && g(gc.diag.semEletroduto).length) mc.push(gc.diag.semEletroduto.length + " ponto(s) da planta " + (Rb + 1) + " sem eletroduto no modelo: sem linha na planta (rode Circuitos e quadro)");
var nc = gc.diag && gc.diag.semIdent ? gc.diag.semIdent.filter(function (qc) { return qc.motivo === "curto"; }).length : 0;
if (nc) mc.push(nc + " ligação(ões) da planta " + (Rb + 1) + " curta(s) demais (menos de 12 mm no papel) para a chamada do circuito: o circuito está nas ligações vizinhas e no quadro de cargas");
if (gc.diag && gc.diag.dnSemLugar) mc.push(gc.diag.dnSemLugar + " diâmetro(s) de eletroduto fora da nota (Ø" + $b + ") sem lugar livre para a cota na planta " + (Rb + 1) + " (ver a lista de eletrodutos)");
if (gc.diag && gc.diag.lumSemLugar) mc.push(gc.diag.lumSemLugar + " etiqueta(s) de potência/fluxo da luminária da planta " + (Rb + 1) + " sem lugar livre (os dados estão no Quadro de Luminárias)");
if (gc.diag && gc.diag.altSemLugar) mc.push(gc.diag.altSemLugar + " cota(s) de altura (h=) da planta " + (Rb + 1) + " sem lugar livre (a altura de cada ponto está na lista de materiais)");
if (gc.omitidos) mc.push(gc.omitidos + " rótulo(s) da planta " + (Rb + 1) + " sem lugar livre");
var oc = {}, pc = {};
((Nb.estado && Nb.estado.familias) || []).concat((Nb.estado && Nb.estado.instalacoes && Nb.estado.instalacoes.pecas) || []).forEach(function (qc) { if (qc && qc.id != null) pc[String(qc.id)] = qc; });
Object.keys(_b.donos).forEach(function (qc) { var rc = pc[qc]; if (rc) oc[qc] = jb(rc); });
return { ok: true, versao: 1, unidade: "m", escala: Sb, pav: Rb, dnPadrao: $b, itens: ic, pecas: _b.donos, poses: oc, base: { x0: Vb.x0, z0: Vb.z0, x1: Vb.x1, z1: Vb.z1 },
caixa: ic.length ? { x0: kc[0], z0: kc[1], x1: kc[2], z1: kc[3] } : null, contagem: jc, ligacoes: gc.nLig, uso: gc.legUso, avisos: mc, diag: Nb.diag ? gc.diag : undefined };
}
}
function mb(Mb, Nb) {
for (var Ob = 0; Ob < Nb.length; Ob++) {
var Pb = Nb[Ob], Qb = 0, Rb = 1, Sb = Pb[2] - Pb[0], Tb = Pb[3] - Pb[1], Ub = [-Sb, Sb, -Tb, Tb], Vb = [Pb[0] - Mb[0], Mb[2] - Pb[0], Pb[1] - Mb[1], Mb[3] - Pb[1]], Wb = false;
for (var Xb = 0; Xb < 4 && !Wb; Xb++) { if (Ub[Xb] === 0) { if (Vb[Xb] < 0) Wb = true; continue; } var Yb = Vb[Xb] / Ub[Xb]; if (Ub[Xb] < 0) { if (Yb > Qb) Qb = Yb; } else if (Yb < Rb) Rb = Yb; }
if (!Wb && Qb <= Rb) return true;
}
return false;
}
function nb(Mb, Nb, Ob, Pb, Qb, Rb, Sb, Tb) {
var Ub = d().largTexto(Pb, Qb), Vb = Rb === "C" ? Nb - Ub / 2 : (Rb === "D" ? Nb - Ub : Nb), Wb = [[Vb - 0.2, Ob - 0.78 * Qb], [Vb + Ub + 0.2, Ob - 0.78 * Qb], [Vb + Ub + 0.2, Ob + 0.22 * Qb], [Vb - 0.2, Ob + 0.22 * Qb]];
if (Sb) { var Xb = Sb * Math.PI / 180, Yb = Math.cos(Xb), Zb = Math.sin(Xb); Wb = Wb.map(function (ac) { return [Nb + (ac[0] - Nb) * Yb - (ac[1] - Ob) * Zb, Ob + (ac[0] - Nb) * Zb + (ac[1] - Ob) * Yb]; }); }
var _b = Wb.map(function (ac) { return ac[0]; }), $b = Wb.map(function (ac) { return ac[1]; });
if (mb([Math.min.apply(null, _b), Math.min.apply(null, $b), Math.max.apply(null, _b), Math.max.apply(null, $b)], Tb)) Mb.cheio(Wb, "#ffffff", u("ELE-MASCARA"));
}
function ob(Mb, Nb, Ob, Pb, Qb) {
Nb.forEach(function (Rb) {
var Sb = Rb.cam || "ELE-TEXTO";
if (Rb.tipo === "linha" || Rb.tipo === "arco") {
var Tb = Rb.pts.map(function (Wb) { return Ob(Wb[0], Wb[1]); });
if (Tb.length === 2 && !Rb.fechado) Mb.linha(Tb[0][0], Tb[0][1], Tb[1][0], Tb[1][1], Sb, u(Sb)); else Mb.poli(Tb, Sb, !!Rb.fechado, u(Sb));
} else if (Rb.tipo === "circulo") { var Ub = Ob(Rb.c[0], Rb.c[1]); if (Rb.cheio) Mb.ponto(Ub[0], Ub[1], Rb.r * Pb, Rb.cor); else Mb.circ(Ub[0], Ub[1], Rb.r * Pb, Sb, u(Sb)); }
else if (Rb.tipo === "poligono") Mb.cheio(Rb.pts.map(function (Wb) { return Ob(Wb[0], Wb[1]); }), Rb.cor, Rb.cam ? u(Rb.cam) : "");
else if (Rb.tipo === "texto") { var Vb = Ob(Rb.x, Rb.z); if (Qb && Qb.length) nb(Mb, Vb[0], Vb[1], Rb.texto, Math.max(Rb.altura * Pb, A), Rb.al, Rb.rot || 0, Qb); Mb.texto(Vb[0], Vb[1], Rb.texto, Rb.altura * Pb, { al: Rb.al, rot: Rb.rot || 0, cor: Rb.cor && Rb.cor !== "#000" ? Rb.cor : undefined, peso: Rb.peso, attr: u(Sb) }); }
});
}
var pb = "#c4c4c4";
var qb = { CONTEXTO: [s["REF-ARQ"][1], s["REF-ARQ"][0]], MOVEL: [s["REF-ARQ-MOV"][1], s["REF-ARQ-MOV"][0]], LOUCA: [s["REF-ARQ-MOV"][1], s["REF-ARQ-MOV"][0]], VAO: [s["REF-ARQ"][1], 0.2], BATENTE: [s["REF-ARQ"][1], 0.22], ARCO: ["#7b818a", 0.15] };
var rb = /^(ra-tomada|ra-interruptor|ra-luminaria|ra-quadro|ele-)/;
function sb(Mb, Nb) {
var Ob = b("HidPranchas", "./hidpranchas.js"), Pb = Ob && Ob._int, Qb = Mb._A, Rb = Mb._estado;
if (!Pb || !Pb.listasArq || !Pb.fundoArquitetura || !Rb || !Qb) return null;
var Sb = g(Qb.leitura && Qb.leitura.pavimentos); if (!Sb.length) Sb = [{ nome: "Térreo", cota: 0 }];
var Tb = Sb[Nb]; if (!Tb) return null;
var Ub = Mb._cArq || (Mb._cArq = { modelo: { estado: Rb, avaliarFam: Mb._aval }, pavs: Sb, avisos: [] }), Vb;
try { Vb = Pb.listasArq(Ub, Tb); } catch (ic) { return null; } if (!Vb) return null;
var Wb = {}, Xb; for (Xb in Vb) Wb[Xb] = Vb[Xb];
Wb.ambientes = []; Wb.moveis = g(Vb.moveis).filter(function (ic) { return !rb.test(h(ic.famId)); });
var Yb = i(Tb.cota) ? Tb.cota : 0, Zb = Sb[Nb + 1] && i(Sb[Nb + 1].cota) ? Sb[Nb + 1].cota : Infinity, _b = [];
try { if (Pb.linhasLoucas && Pb.APARELHO_RE && Mb._aval) _b = Pb.linhasLoucas(Rb, Mb._aval, [0, 1, 0], function (ic) { return Pb.APARELHO_RE.test(h(ic.famId)) && !/^hid-(caixa-dagua|reservatorio)/.test(h(ic.famId)) && ic.y > Yb - 0.6 && ic.y < Zb - 0.4; }); } catch (ic) { _b = []; }
var $b = [];
g(Wb.paredes).concat(g(Wb.pilares), Wb.moveis).forEach(function (ic) { g(ic.pts).forEach(function (jc) { $b.push(jc); }); });
_b.forEach(function (ic) { $b.push([ic[0][0], ic[0][2]], [ic[1][0], ic[1][2]]); });
var ac = {}, bc = [];
try {
if (Pb.linhasLoucas && Mb._aval) {
var cc = {}; Wb.moveis.forEach(function (ic) { if (!ic.simbolo) cc[ic.id] = 1; });
g(Rb.familias).forEach(function (ic) { if (!cc[String(ic.id)]) return; var jc = Pb.linhasLoucas(Rb, Mb._aval, [0, 1, 0], function (kc) { return kc === ic; }); if (jc.length) { ac[String(ic.id)] = 1; bc = bc.concat(jc); } });
}
} catch (ic) { ac = {}; bc = []; }
var dc = Wb.moveis.length; Wb.moveis = Wb.moveis.filter(function (ic) { return !ac[ic.id]; });
$b = $b.filter(function (ic) { return i(ic[0]) && i(ic[1]); }); if (!$b.length) return null;
var ec = $b.map(function (ic) { return ic[0]; }), fc = $b.map(function (ic) { return ic[1]; });
var gc = {};
function hc(ic) { return gc[ic] || (gc[ic] = { moveis: tb(bc, ic), loucas: tb(_b, ic) }); }
return { caixa: { x0: Math.min.apply(null, ec), z0: Math.min.apply(null, fc), x1: Math.max.apply(null, ec), z1: Math.max.apply(null, fc) }, moveis: dc, loucas: _b.length,
linhas: function (ic) { var jc = hc(ic); return jc.moveis.concat(jc.loucas); },
desenhar: function (ic, jc, kc, lc) {
var mc; try { mc = Pb.fundoArquitetura(Ub, Wb, lc, jc, kc, [], null, null); } catch (oc) { return false; }
ic.add(ub(mc.svg));
function nc(oc, pc, qc) { oc.forEach(function (rc) { ic.add('<line x1="' + j(jc + rc[0] * lc) + '" y1="' + j(kc + rc[1] * lc) + '" x2="' + j(jc + rc[2] * lc) + '" y2="' + j(kc + rc[3] * lc) + '" stroke="' + pc[0] + '" stroke-width="' + pc[1] + '" data-cam="ELE-ARQ-' + qc + '"/>'); }); }
nc(hc(lc).moveis, qb.MOVEL, "MOVEL"); nc(hc(lc).loucas, qb.LOUCA, "LOUCA");
return true;
} };
}
function tb(Mb, Nb) {
var Ob = 2.0 / Nb, Pb = 0.8 / Nb, Qb = 0.25 / Nb;
var Rb = g(Mb).map(function (Xb) { return { a: [Xb[0][0], Xb[0][2]], b: [Xb[1][0], Xb[1][2]] }; }).filter(function (Xb) { Xb.l = Math.hypot(Xb.b[0] - Xb.a[0], Xb.b[1] - Xb.a[1]); return Xb.l > Qb; });
var Sb = Rb.map(function (Xb, Yb) { return Yb; }), Tb = {};
function Ub(Xb) { while (Sb[Xb] !== Xb) { Sb[Xb] = Sb[Sb[Xb]]; Xb = Sb[Xb]; } return Xb; }
Rb.forEach(function (Xb, Yb) { [Xb.a, Xb.b].forEach(function (Zb) { var _b = Math.round(Zb[0] / Qb) + "," + Math.round(Zb[1] / Qb); if (Tb[_b] != null) Sb[Ub(Yb)] = Ub(Tb[_b]); else Tb[_b] = Yb; }); });
var Vb = {}; Rb.forEach(function (Xb, Yb) { var Zb = Ub(Yb), _b = Vb[Zb] || (Vb[Zb] = [1e18, 1e18, -1e18, -1e18]); [Xb.a, Xb.b].forEach(function ($b) { _b[0] = Math.min(_b[0], $b[0]); _b[1] = Math.min(_b[1], $b[1]); _b[2] = Math.max(_b[2], $b[0]); _b[3] = Math.max(_b[3], $b[1]); }); });
Rb = Rb.filter(function (Xb, Yb) { var Zb = Vb[Ub(Yb)]; return Math.hypot(Zb[2] - Zb[0], Zb[3] - Zb[1]) >= Ob; });
Rb.sort(function (Xb, Yb) { return Yb.l - Xb.l; });
var Wb = [];
Rb.forEach(function (Xb) {
for (var Yb = 0; Yb < Wb.length; Yb++) {
var Zb = Wb[Yb], _b = (Zb.b[0] - Zb.a[0]) / Zb.l, $b = (Zb.b[1] - Zb.a[1]) / Zb.l;
if (Math.abs(_b * (Xb.b[1] - Xb.a[1]) - $b * (Xb.b[0] - Xb.a[0])) / Xb.l > 0.06) continue;
if (Math.abs(_b * (Xb.a[1] - Zb.a[1]) - $b * (Xb.a[0] - Zb.a[0])) > Pb || Math.abs(_b * (Xb.b[1] - Zb.a[1]) - $b * (Xb.b[0] - Zb.a[0])) > Pb) continue;
var ac = (Xb.a[0] - Zb.a[0]) * _b + (Xb.a[1] - Zb.a[1]) * $b, bc = (Xb.b[0] - Zb.a[0]) * _b + (Xb.b[1] - Zb.a[1]) * $b;
if (Math.min(Zb.l, Math.max(ac, bc)) - Math.max(0, Math.min(ac, bc)) >= 0.6 * Xb.l) return;
}
Wb.push(Xb);
});
return Wb.map(function (Xb) { return [Xb.a[0], Xb.a[1], Xb.b[0], Xb.b[1]]; });
}
function ub(Mb) {
var Nb = [], Ob = -1, Pb = Mb.match(/<[^>]+>[^<]*/g) || [];
var Qb = Pb.map(function (Rb, Sb) {
var Tb = /data-cam="HID-ARQ-([A-Z-]+)"/.exec(Rb); if (!Tb) return Rb;
var Ub = Tb[1].replace(/-(EXISTENTE|NOVO)$/, ""), Vb = qb[Ub];
Rb = Rb.replace(/data-cam="HID-ARQ-/, 'data-cam="ELE-ARQ-');
if (!Vb) return Rb;
if (Ub === "CONTEXTO" && /^<polygon/.test(Rb)) {
Ob = Sb; Nb.push(Rb.replace(/ fill="[^"]*"/, ' fill="' + pb + '"').replace(/ stroke="[^"]*"/, ' stroke="none"').replace(/ stroke-width="[^"]*"/, ""));
return Rb.replace(/ fill="[^"]*"/, ' fill="none"').replace(/ stroke="[^"]*"/, ' stroke="' + Vb[0] + '"').replace(/ stroke-width="[^"]*"/, ' stroke-width="' + Vb[1] * 2 + '"');
}
return Rb.replace(/ stroke="(?!none)[^"]*"/, ' stroke="' + Vb[0] + '"').replace(/ stroke-width="[^"]*"/, ' stroke-width="' + Vb[1] + '"');
});
if (Ob >= 0) Qb.splice(Ob + 1, 0, Nb.join(""));
return Qb.join("");
}
var vb = 1.2, wb = 1.5;
function xb(Mb, Nb, Ob) {
var Pb = (Mb && Mb.leitura) || {}, Qb = null, Rb = {}, Sb = (g(Pb.pavimentos)[Nb] || {}).cota || 0;
function Tb(Ub, Vb) { Ub = Number(Ub); Vb = Number(Vb); if (!i(Ub) || !i(Vb)) return; if (!Qb) { Qb = { x0: Ub, x1: Ub, z0: Vb, z1: Vb }; return; } Qb.x0 = Math.min(Qb.x0, Ub); Qb.x1 = Math.max(Qb.x1, Ub); Qb.z0 = Math.min(Qb.z0, Vb); Qb.z1 = Math.max(Qb.z1, Vb); }
g(Pb.ambientes).forEach(function (Ub) { if ((Ub.pav || 0) === Nb) g(Ub.pts).forEach(function (Vb) { Tb(Vb[0], Vb[1]); }); });
if (!Qb || !Ob) return null;
g(Mb.circuitos).forEach(function (Ub) { g(Ub.pontos).forEach(function (Vb) { Rb[Vb] = 1; }); });
g(Mb.pontos).forEach(function (Ub) { if ((Ub.pav || 0) === Nb && Ub.caixaP && Rb[Ub.id]) Tb(Ub.caixaP[0], Ub.caixaP[2]); });
if (Mb.quadro && Mb.quadro.p && (Mb.quadro.y == null || Math.abs(Mb.quadro.y - Sb) < 1.5)) Tb(Mb.quadro.p[0], Mb.quadro.p[2]);
Qb = { x0: Math.max(Ob.x0, Qb.x0 - vb), x1: Math.min(Ob.x1, Qb.x1 + vb), z0: Math.max(Ob.z0, Qb.z0 - vb), z1: Math.min(Ob.z1, Qb.z1 + vb) };
return Math.max(Qb.x0 - Ob.x0, Ob.x1 - Qb.x1, Qb.z0 - Ob.z0, Ob.z1 - Qb.z1) >= wb ? Qb : null;
}
function yb(Mb, Nb) {
function Ob(Pb, Qb, Rb) { if (!i(Pb) || !i(Qb)) return; Mb.x0 = Math.min(Mb.x0, Pb - Rb); Mb.x1 = Math.max(Mb.x1, Pb + Rb); Mb.z0 = Math.min(Mb.z0, Qb - Rb); Mb.z1 = Math.max(Mb.z1, Qb + Rb); }
Nb.forEach(function (Pb) {
if (Pb.camada === "arquitetura") return;
if (Pb.tipo === "texto") Ob(Pb.x, Pb.z, Pb.altura * 0.6 * h(Pb.texto).length); else if (Pb.c) Ob(Pb.c[0], Pb.c[1], Pb.r || 0); else g(Pb.pts).forEach(function (Qb) { Ob(Qb[0], Qb[1], 0); });
});
}
function zb(Mb, Nb, Ob) {
var Pb = 0, Qb = 1, Rb = Nb[0] - Mb[0], Sb = Nb[1] - Mb[1], Tb = [-Rb, Rb, -Sb, Sb], Ub = [Mb[0] - Ob[0], Ob[2] - Mb[0], Mb[1] - Ob[1], Ob[3] - Mb[1]];
for (var Vb = 0; Vb < 4; Vb++) {
if (Math.abs(Tb[Vb]) < 1e-12) { if (Ub[Vb] < 0) return null; continue; }
var Wb = Ub[Vb] / Tb[Vb]; if (Tb[Vb] < 0) { if (Wb > Qb) return null; if (Wb > Pb) Pb = Wb; } else { if (Wb < Pb) return null; if (Wb < Qb) Qb = Wb; }
}
return [[Mb[0] + Pb * Rb, Mb[1] + Pb * Sb], [Mb[0] + Qb * Rb, Mb[1] + Qb * Sb]];
}
function Ab(Mb, Nb) {
[[0, Nb[0], 1], [0, Nb[2], -1], [1, Nb[1], 1], [1, Nb[3], -1]].forEach(function (Ob) {
var Pb = Mb; Mb = [];
Pb.forEach(function (Qb, Rb) {
var Sb = Pb[(Rb + Pb.length - 1) % Pb.length], Tb = (Qb[Ob[0]] - Ob[1]) * Ob[2], Ub = (Sb[Ob[0]] - Ob[1]) * Ob[2];
if ((Tb >= 0) !== (Ub >= 0)) { var Vb = Ub / (Ub - Tb); Mb.push([Sb[0] + Vb * (Qb[0] - Sb[0]), Sb[1] + Vb * (Qb[1] - Sb[1])]); }
if (Tb >= 0) Mb.push(Qb);
});
});
return Mb.length >= 3 ? Mb : null;
}
function Bb(Mb, Nb) {
function Ob(Rb, Sb) { var Tb = new RegExp("\\s" + Sb + '="([^"]*)"').exec(Rb); return Tb ? Tb[1] : null; }
function Pb(Rb, Sb, Tb) { return Rb.replace(new RegExp("\\s" + Sb + '="[^"]*"'), " " + Sb + '="' + Tb + '"'); }
function Qb(Rb) { return Rb[0] >= Nb[0] && Rb[0] <= Nb[2] && Rb[1] >= Nb[1] && Rb[1] <= Nb[3]; }
return (h(Mb).match(/<text\b[^>]*>[\s\S]*?<\/text>|<[^>]+>[^<]*/g) || []).map(function (Rb) {
if (/^<line\s/.test(Rb)) {
var Sb = [Number(Ob(Rb, "x1")), Number(Ob(Rb, "y1"))], Tb = [Number(Ob(Rb, "x2")), Number(Ob(Rb, "y2"))]; if (Qb(Sb) && Qb(Tb)) return Rb;
var Ub = zb(Sb, Tb, Nb); return Ub ? Pb(Pb(Pb(Pb(Rb, "x1", j(Ub[0][0])), "y1", j(Ub[0][1])), "x2", j(Ub[1][0])), "y2", j(Ub[1][1])) : "";
}
if (/^<poly(gon|line)\s/.test(Rb)) {
var Vb = h(Ob(Rb, "points")).trim().split(/\s+/).map(function (bc) { return bc.split(",").map(Number); }); if (Vb.every(Qb)) return Rb;
if (/^<polygon/.test(Rb)) { var Wb = Ab(Vb, Nb); return Wb ? Pb(Rb, "points", Wb.map(function (bc) { return j(bc[0]) + "," + j(bc[1]); }).join(" ")) : ""; }
var Xb = []; for (var Yb = 0; Yb + 1 < Vb.length; Yb++) { var Zb = zb(Vb[Yb], Vb[Yb + 1], Nb); if (Zb) Xb.push(Zb); }
return Xb.map(function (bc) { return Pb(Rb, "points", j(bc[0][0]) + "," + j(bc[0][1]) + " " + j(bc[1][0]) + "," + j(bc[1][1])); }).join("");
}
var _b = Ob(Rb, "cx") || Ob(Rb, "x"), $b = Ob(Rb, "cy") || Ob(Rb, "y"), ac = _b == null && /\sd="\s*M\s*(-?[\d.]+)[ ,]+(-?[\d.]+)/.exec(Rb); if (ac) { _b = ac[1]; $b = ac[2]; }
return _b == null || Qb([Number(_b), Number($b)]) ? Rb : "";
}).join("");
}
function Cb(Mb, Nb, Ob, Pb, Qb, Rb) {
var Sb = Qb.esc, Tb = 1000 / Sb, Ub = i(Qb.mg) ? Qb.mg : 10, Vb, Wb, Xb = null, Yb, Zb, _b = false, $b = false, ac = 2, bc = Qb.titulo ? 8 + 14 : 0;
var cc = sb(Rb, Ob.k);
for (;;) {
Tb = 1000 / Sb;
Vb = kb(Rb._A, { pav: Ob.k, escala: Sb, estado: Rb._estado, margem: Math.max(4, Ub - 2), dnPadrao: Rb.dnPadrao, secaoPadrao: Rb.secaoPadrao, blocoCurto: true, moveis: cc ? cc.linhas(Tb) : null });
if (!Vb.ok || !Vb.itens.length) return null;
var dc = Vb.base, ec = Vb.caixa || dc;
Wb = { x0: Math.min(dc.x0, ec.x0), z0: Math.min(dc.z0, ec.z0), x1: Math.max(dc.x1, ec.x1), z1: Math.max(dc.z1, ec.z1) };
if (cc) Wb = { x0: Math.min(Wb.x0, cc.caixa.x0), z0: Math.min(Wb.z0, cc.caixa.z0), x1: Math.max(Wb.x1, cc.caixa.x1), z1: Math.max(Wb.z1, cc.caixa.z1) };
Xb = cc ? xb(Rb._A, Ob.k, Wb) : null;
if (Xb) { yb(Xb, Vb.itens); Wb = { x0: Math.max(Wb.x0, Xb.x0), z0: Math.max(Wb.z0, Xb.z0), x1: Math.min(Wb.x1, Xb.x1), z1: Math.min(Wb.z1, Xb.z1) }; }
Yb = (Wb.x1 - Wb.x0) * Tb; Zb = (Wb.z1 - Wb.z0) * Tb;
if (Qb.ampliar && !$b) {
$b = true;
var fc = (Qb.ate20 ? [20].concat(cb) : cb).filter(function (wc) { return (Wb.x1 - Wb.x0) * 1000 / wc + 2 * ac <= Pb.w && (Wb.z1 - Wb.z0) * 1000 / wc + ac + bc <= Pb.h; })[0];
if (fc && fc < Sb) { Sb = fc; if (Qb.escTxt) Qb.escTxt = "1 : " + Sb; continue; }
}
var gc = cb.filter(function (wc) { return wc > Sb; })[0];
if ((Yb + 2 * ac <= Pb.w + 1e-6 && Zb + ac + bc <= Pb.h + 1e-6) || !gc) break;
Sb = gc; _b = true;
}
if (_b && Qb.escTxt) Qb.escTxt = "1 : " + Sb;
if (Qb.justo) {
var hc = Qb.titulo ? Math.max(Nb.largTexto(Qb.titulo, 4.2) + 8 + Gb(Tb), 60) : 0;
Pb = { x: Pb.x, y: Pb.y, w: Math.min(Pb.w, Math.max(Yb + 2 * Ub, hc + 4)), h: Math.min(Pb.h, Zb + Ub + bc + 6) };
}
var ic = Pb.x + (Pb.w - Yb) / 2, jc = Pb.y + (Qb.centro ? Math.max(ac, (Pb.h - Zb - bc) / 2) : Math.min(Ub, Math.max(ac, Pb.h - Zb - bc)));
var kc = Xb ? [ic, jc, ic + Yb, jc + Zb] : null, lc = !!cc && cc.desenhar(kc ? { add: function (wc) { Mb.add(Bb(wc, kc)); } } : Mb, ic - Wb.x0 * Tb, jc - Wb.z0 * Tb, Tb);
var mc = lc ? cc.linhas(Tb).map(function (wc) { return [ic + (wc[0] - Wb.x0) * Tb, jc + (wc[1] - Wb.z0) * Tb, ic + (wc[2] - Wb.x0) * Tb, jc + (wc[3] - Wb.z0) * Tb]; }) : null;
ob(Mb, lc ? Vb.itens.filter(function (wc) { return wc.camada !== "arquitetura" || (wc.cam === "ELE-AREXT" && !(Xb && g(wc.pts).some(function (xc) { return xc[0] < Wb.x0 || xc[0] > Wb.x1 || xc[1] < Wb.z0 || xc[1] > Wb.z1; }))); }) : Vb.itens, function (wc, xc) { return [ic + (wc - Wb.x0) * Tb, jc + (xc - Wb.z0) * Tb]; }, Tb, mc);
var nc = null;
if (Qb.titulo) {
var oc = Math.min(jc + Zb + Math.max(4, Ub - 2) + 6, Pb.y + Pb.h - 7), pc = ic, qc = Math.max(Nb.largTexto(Qb.titulo, 4.2), Qb.escTxt ? Nb.largTexto(Qb.escTxt, 2.4) + 1 : 0);
if (pc + qc > Pb.x + Pb.w) pc = Math.max(Pb.x, Pb.x + Pb.w - qc);
pc = Math.max(Pb.x, Math.min(pc, Pb.x + Pb.w - qc - 8 - Gb(Tb)));
Ib(Mb, pc, oc, Qb.titulo, Qb.escTxt); nc = { x: pc, y: oc, w: qc };
var rc = pc + qc + 8, sc = Gb(Tb), tc = oc;
if (rc + sc > Pb.x + Pb.w) rc = Pb.x + Pb.w - sc;
if (rc < pc + qc + 2 && oc + 5.4 + 9 + 5.4 <= Pb.y + Pb.h) { rc = pc; tc = oc + 5.4 + 9; }
if (rc >= Pb.x) { nc.norteEscala = Hb(Mb, rc, tc, Tb, Eb(Rb._estado)); nc.norteEscala.xNE = rc; if (tc === oc && rc < pc + qc + 2) { Vb.avisos = (Vb.avisos || []).concat(["Norte e escala gráfica da planta " + h(Ob.nome) + " encostam no título (faixa estreita)."]); } }
else Vb.avisos = (Vb.avisos || []).concat(["Norte e escala gráfica da planta " + h(Ob.nome) + " sem lugar na faixa."]);
}
var uc = Vb.itens.filter(function (wc) { return wc.tipo === "texto"; }).length, vc = Vb.caixa ? [ic + (Vb.caixa.x0 - Wb.x0) * Tb, jc + (Vb.caixa.z0 - Wb.z0) * Tb, ic + (Vb.caixa.x1 - Wb.x0) * Tb, jc + (Vb.caixa.z1 - Wb.z0) * Tb] : null;
return { esc: Sb, rot: false, w: Yb, h: Zb, x: ic, y: jc, titulo: nc, avisos: Vb.avisos, caixaPapel: vc, regiao: [Pb.x, Pb.y, Pb.x + Pb.w, Pb.y + Pb.h], reescalada: _b, simbolos: Vb.contagem.simbolos || 0, rotulos: uc, semFio: 0, agrupadas: 0, semDn: 0, semNome: 0, primitivas: Vb.contagem, fundo: lc ? { moveis: cc.moveis, loucas: cc.loucas } : null };
}
function Db(Mb, Nb, Ob, Pb, Qb, Rb) {
Qb = Qb || {};
if (Rb && Rb._A && !Rb._semPrimitivas && i(Ob.k) && !Qb.rot && !Qb.semPrimitivas) { var Sb = Cb(Mb, Nb, Ob, Pb, Qb, Rb); if (Sb) return Sb; }
var Tb = bb(Ob); if (!Tb) return { esc: null };
var Ub = Qb.esc, Vb = !!Qb.rot, Wb = 1000 / Ub, Xb = Tb.x1 - Tb.x0, Yb = Tb.z1 - Tb.z0, Zb = (Vb ? Yb : Xb) * Wb, _b = (Vb ? Xb : Yb) * Wb;
var $b = Pb.x + (Pb.w - Zb) / 2, ac = Pb.y + (i(Qb.mg) ? Math.min(Qb.mg, Math.max(0, Pb.h - _b)) : Math.min(4, Math.max(0, Pb.h - _b)));
function bc(wc, xc) { return Vb ? [$b + (xc - Tb.z0) * Wb, ac + (Tb.x1 - wc) * Wb] : [$b + (wc - Tb.x0) * Wb, ac + (xc - Tb.z0) * Wb]; }
function cc(wc, xc) { return Vb ? [xc, -wc] : [wc, xc]; }
var dc = new Q(6), ec = [];
function fc(wc, xc, yc) { v(Mb, wc[0], wc[1], xc[0], xc[1], yc); dc.seg(wc, xc); }
g(Ob.arq.polis).forEach(function (wc) { var xc = wc.pts.map(function (zc) { return bc(zc[0], zc[1]); }); if (wc.cheio) z(Mb, xc, "#dcdcdc", "REF-ARQ"); y(Mb, xc, "REF-ARQ", true); for (var yc = 0; yc < xc.length; yc++) dc.seg(xc[yc], xc[(yc + 1) % xc.length]); });
g(Ob.arq.linhas).forEach(function (wc) { var xc = bc(wc[0], wc[1]), yc = bc(wc[2], wc[3]); v(Mb, xc[0], xc[1], yc[0], yc[1], /Parede|Pilar/i.test(h(wc[4])) ? "REF-ARQ-PAR" : "REF-ARQ"); dc.seg(xc, yc); });
g(Ob.arq.vaos).forEach(function (wc) {
var xc = wc.larg / 2, yc = wc.esp / 2 + 0.005, zc = wc.m, Ac = wc.u, Bc = wc.nn;
var Cc = [[-xc, -yc], [xc, -yc], [xc, yc], [-xc, yc]].map(function (Oc) { return bc(zc[0] + Ac[0] * Oc[0] + Bc[0] * Oc[1], zc[1] + Ac[1] * Oc[0] + Bc[1] * Oc[1]); });
z(Mb, Cc, "#ffffff", "REF-ARQ-VAO"); v(Mb, Cc[0][0], Cc[0][1], Cc[3][0], Cc[3][1], "REF-ARQ"); v(Mb, Cc[1][0], Cc[1][1], Cc[2][0], Cc[2][1], "REF-ARQ");
if (wc.tipo === "janela") { var Dc = bc(zc[0] - Ac[0] * xc, zc[1] - Ac[1] * xc), Ec = bc(zc[0] + Ac[0] * xc, zc[1] + Ac[1] * xc); v(Mb, Dc[0], Dc[1], Ec[0], Ec[1], "REF-ARQ"); }
else if (!wc.correr && wc.tipo !== "vao") {
var Fc = wc.abreFora ? 1 : -1, Gc = wc.maoDireita ? 1 : -1, Hc = bc(zc[0] + Ac[0] * Gc * xc, zc[1] + Ac[1] * Gc * xc), Ic = bc(zc[0] + Ac[0] * Gc * xc + Bc[0] * Fc * wc.larg, zc[1] + Ac[1] * Gc * xc + Bc[1] * Fc * wc.larg), Jc = [];
v(Mb, Hc[0], Hc[1], Ic[0], Ic[1], "REF-ARQ-VAO");
for (var Kc = 0; Kc <= 12; Kc++) { var Lc = Kc / 12 * Math.PI / 2, Mc = Gc * (xc - wc.larg * Math.sin(Lc)), Nc = Fc * wc.larg * Math.cos(Lc); Jc.push(bc(zc[0] + Ac[0] * Mc + Bc[0] * Nc, zc[1] + Ac[1] * Mc + Bc[1] * Nc)); }
y(Mb, Jc, "REF-ARQ-VAO");
}
});
var gc = null;
if (Qb.titulo) {
var hc = $b, ic = Math.min(ac + _b + 8, Pb.y + Pb.h - 7), jc = Math.max(Nb.largTexto(Qb.titulo, 4.2), Qb.escTxt ? Nb.largTexto(Qb.escTxt, 2.4) + 1 : 0);
if (hc + jc > Pb.x + Pb.w) hc = Math.max(Pb.x, Pb.x + Pb.w - jc);
Ib(Mb, hc, ic, Qb.titulo, Qb.escTxt);
dc.caixa([hc - 1, ic - 4.2, hc + jc + 1, ic + (Qb.escTxt ? 6.5 : 1.8)], 1);
gc = { x: hc, y: ic, w: jc };
}
var kc = [];
g(Ob.ambientes).forEach(function (wc) { if (!i(wc.cx)) return; var xc = bc(wc.cx, wc.cz), yc = h(wc.nome); var zc = Nb.largTexto(yc, 3.0); kc.push({ p: xc, s: yc, w: zc }); });
var lc = [];
g(Ob.condutos).forEach(function (wc) {
var xc = wc.pts.map(function (Mc) { return bc(Mc[0], Mc[2]); }), yc = eb[wc.tipo] || "REF-EL-TETO";
var zc = [xc[0]]; xc.forEach(function (Mc) { var Nc = zc[zc.length - 1]; if (Math.hypot(Mc[0] - Nc[0], Mc[1] - Nc[1]) > 0.05) zc.push(Mc); });
if (zc.length < 2) return;
if (wc.tipo === "calha") {
var Ac = Math.max(1.2, (wc.larg || 100) / 1000 * Wb);
for (var Bc = 0; Bc + 1 < zc.length; Bc++) { var Cc = zc[Bc], Dc = zc[Bc + 1], Ec = Math.hypot(Dc[0] - Cc[0], Dc[1] - Cc[1]) || 1, Fc = -(Dc[1] - Cc[1]) / Ec * Ac / 2, Gc = (Dc[0] - Cc[0]) / Ec * Ac / 2; fc([Cc[0] + Fc, Cc[1] + Gc], [Dc[0] + Fc, Dc[1] + Gc], "REF-CALHA"); fc([Cc[0] - Fc, Cc[1] - Gc], [Dc[0] - Fc, Dc[1] - Gc], "REF-CALHA"); }
return;
}
for (var Hc = 0; Hc + 1 < zc.length; Hc++) fc(zc[Hc], zc[Hc + 1], yc);
var Ic = -1, Jc = 0; for (var Kc = 0; Kc + 1 < zc.length; Kc++) { var Lc = Math.hypot(zc[Kc + 1][0] - zc[Kc][0], zc[Kc + 1][1] - zc[Kc][1]); if (Lc > Jc) { Jc = Lc; Ic = Kc; } }
if (Ic >= 0) lc.push({ a: zc[Ic], b: zc[Ic + 1], L: Jc, c: wc });
});
var mc = [], nc = [];
g(Ob.pontos).forEach(function (wc) {
var xc = bc(wc.x, wc.z), yc = 0;
if (wc.dir) { var zc = cc(wc.dir[0], wc.dir[1]); yc = Math.atan2(zc[1], zc[0]); }
var Ac = null;
if (wc.tipo === "luz") Ac = I(Mb, xc[0], xc[1]);
else if (wc.tipo === "arandela") Ac = J(Mb, xc[0], xc[1], yc);
else if (wc.tipo === "tomada") Ac = F(Mb, xc[0], xc[1], yc, wc.classe, wc.dupla);
else if (wc.tipo === "forca") Ac = G(Mb, xc[0], xc[1], yc);
else if (wc.tipo === "int") Ac = H(Mb, xc[0], xc[1], yc, wc.teclas, wc.paralelo);
else if (wc.tipo === "quadro") { Ac = K(Mb, xc[0], xc[1], wc.dir ? yc : 0, 8); }
else if (wc.tipo === "cp") Ac = L(Mb, xc[0], xc[1]);
if (!Ac) return;
dc.caixa([Ac.cen[0] - Ac.r * 0.75, Ac.cen[1] - Ac.r * 0.75, Ac.cen[0] + Ac.r * 0.75, Ac.cen[1] + Ac.r * 0.75], 0.5);
mc.push({ p: wc, r: Ac, q: xc, ang: yc });
var Bc = [];
if (wc.tipo === "luz" || wc.tipo === "arandela") Bc = [wc.circ || "?", wc.cmd || "", i(wc.w) ? wc.w + "W" : ""];
else if (wc.tipo === "int") Bc = [wc.circ ? wc.circ : "", wc.cmd || ""];
else if (wc.tipo === "forca") Bc = [wc.circ || "?", i(wc.w) ? wc.w + "W" : ""];
else if (wc.tipo === "tomada") Bc = [wc.circ || "?"].concat(wc.tue && i(wc.w) ? [wc.w + "W"] : []);
else if (wc.tipo === "quadro") Bc = [wc.nome || "QGBT"];
Bc = Bc.filter(function (Cc) { return Cc !== ""; });
if (Bc.length) nc.push({ s: Bc, cen: Ac.cen, rr: Ac.r, pend: wc.tipo !== "quadro" && !wc.circ });
});
function oc(wc, xc, yc, zc) {
var Ac = Nb.largTexto(xc, yc), Bc = null, Cc = 1e18;
for (var Dc = 4; Dc <= 40 && !(Bc && Cc < 1000); Dc += 2) for (var Ec = 0; Ec < 16; Ec++) {
var Fc = Ec * Math.PI / 8, Gc = wc[0] + Math.cos(Fc) * Dc, Hc = wc[1] + Math.sin(Fc) * Dc, Ic = [Gc - 0.3, Hc - yc * 0.95, Gc + Ac + 0.3, Hc + 0.6], Jc = dc.custo(Ic) + Dc * 0.5;
if (Jc < 1000 && !zc) for (var Kc = 1.5; Kc < Dc - 0.5 && Jc < 1000; Kc += 0.8) { var Lc = wc[0] + Math.cos(Fc) * Kc, Mc = wc[1] + Math.sin(Fc) * Kc; if (dc.custo([Lc - 0.15, Mc - 0.15, Lc + 0.15, Mc + 0.15]) >= 1000) Jc += 1000; }
if (Ic[0] < Pb.x || Ic[2] > Pb.x + Pb.w || Ic[1] < Pb.y || Ic[3] > Pb.y + Pb.h) Jc += 1e6;
if (Jc < Cc) { Cc = Jc; Bc = { x: Gc, y: Hc, bx: Ic }; }
}
if (!Bc || Cc >= 1000) return zc ? false : oc(wc, xc, yc, true);
v(Mb, wc[0], wc[1], Bc.x, Bc.y + 0.3, "REF-TAB"); B(Mb, Bc.x, Bc.y, xc, yc); dc.caixa(Bc.bx, 1); dc.seg(wc, [Bc.x, Bc.y + 0.3]);
return true;
}
var pc = 0;
kc.forEach(function (wc) {
var xc = null, yc = 1e18, zc = 3.0;
for (var Ac = 0; Ac <= 24 && !(xc && yc < 1000); Ac += 1.5) for (var Bc = 0; Bc < (Ac ? 12 : 1); Bc++) {
var Cc = Bc * Math.PI / 6, Dc = wc.p[0] + Math.cos(Cc) * Ac, Ec = wc.p[1] + Math.sin(Cc) * Ac, Fc = [Dc - wc.w / 2, Ec - zc * 0.85, Dc + wc.w / 2, Ec + zc * 0.3], Gc = dc.custo(Fc) + Ac * 0.4;
if (Gc < yc) { yc = Gc; xc = [Dc, Ec, Fc]; }
}
if (!xc || yc >= 1000) { pc++; return; }
B(Mb, xc[0], xc[1], wc.s, zc, { al: "C", cor: "#8c8c8c" }); dc.caixa(xc[2], 1);
});
if (pc) ec.push(pc + " nome(s) de ambiente sem lugar livre na planta " + Ob.nome);
var qc = 0, rc = 0, sc = 0, tc = [];
var uc = {}; lc = lc.filter(function (wc) {
var xc = function (Cc) { return Math.round(Cc * 2) / 2; }, yc = [xc(wc.a[0]), xc(wc.a[1]), xc(wc.b[0]), xc(wc.b[1])].join(","), zc = [xc(wc.b[0]), xc(wc.b[1]), xc(wc.a[0]), xc(wc.a[1])].join(","), Ac = uc[yc] || uc[zc];
if (!Ac) { uc[yc] = wc; return true; }
var Bc = {}; g(Ac.c.fio).forEach(function (Cc) { Bc[Cc.q + "|" + Cc.c] = 1; }); Ac.c = { dn: Math.max(Ac.c.dn || 0, wc.c.dn || 0) || Ac.c.dn, material: Ac.c.material, fio: g(Ac.c.fio).concat(g(wc.c.fio).filter(function (Cc) { return !Bc[Cc.q + "|" + Cc.c]; })) };
return false;
});
lc.sort(function (wc, xc) { return g(xc.c.fio).length - g(wc.c.fio).length; });
lc.forEach(function (wc) {
var xc = g(wc.c.fio); var yc = W(wc.c, Rb) ? Y(wc.c) : "";
if (!xc.length && !yc) return;
var zc = (wc.b[0] - wc.a[0]) / wc.L, Ac = (wc.b[1] - wc.a[1]) / wc.L;
if (zc < -1e-6 || (Math.abs(zc) < 1e-6 && Ac < 0)) { zc = -zc; Ac = -Ac; var Bc = wc.a; wc.a = wc.b; wc.b = Bc; }
var Cc = 0; xc.forEach(function (Rc, Sc) { var Tc = (Rc.N || 0) + (Rc.F || 0) + (Rc.T || 0) + (Rc.R || 0), Uc = Math.max(0, Tc - 1) * 0.75, Vc = Math.max(A, 1.25 * 0.95), Wc = Math.abs(zc) * Math.max(Nb.largTexto(Rc.c, Vc), Rc.cmd ? Nb.largTexto(Rc.cmd, Vc) : 0) + Math.abs(Ac) * Vc; if (Sc > 0 && Wc > Uc) Cc += (Wc - Uc) / 2; Cc += Uc + 1.3 + Math.max(0, (Wc - Uc) / 2); });
var Dc = yc ? Nb.largTexto(yc, A) + 1.5 : 0;
function Ec(Rc) { var Sc = [wc.a[0] + zc * wc.L / 2, wc.a[1] + Ac * wc.L / 2], Tc = Rc.map(function (Uc) { return Uc.c; }).filter(function (Uc, Vc, Wc) { return Uc && Wc.indexOf(Uc) === Vc; }).join(","); if (!Tc || !oc(Sc, Tc, A)) qc++; else rc++; }
if (wc.L < 6) { if (xc.length) Ec(xc); return; }
var Fc = Math.min(wc.L - 5, Cc + Dc), Gc = Ac, Hc = -zc; if (Hc > 0 || (Math.abs(Hc) < 1e-9 && Gc < 0)) { Gc = -Gc; Hc = -Hc; }
function Ic(Rc, Sc) {
var Tc = [], Uc = [], Vc = 4.6; [[Rc, Vc], [Rc, -Vc], [Rc + Sc, Vc], [Rc + Sc, -Vc]].forEach(function (Wc) { Tc.push(wc.a[0] + zc * Wc[0] + Gc * Wc[1]); Uc.push(wc.a[1] + Ac * Wc[0] + Hc * Wc[1]); });
return [Math.min.apply(null, Tc), Math.min.apply(null, Uc), Math.max.apply(null, Tc), Math.max.apply(null, Uc)];
}
var Jc = Math.max(2.5, (wc.L - Fc) / 2), Kc = 1e18;
for (var Lc = 2.5; Lc <= Math.max(2.5, wc.L - Fc - 2.5) + 1e-6; Lc += 0.5) { var Mc = dc.custo(Ic(Lc - 1.5, Fc + 3)) + Math.abs(Lc - (wc.L - Fc) / 2) * 0.05; if (Mc < Kc) { Kc = Mc; Jc = Lc; } }
var Nc = xc; if (Kc >= 1000 && xc.length) { Ec(xc); xc = []; }
var Oc = wc.a[0] + zc * Jc, Pc = wc.a[1] + Ac * Jc;
var Qc = ab(Mb, Nb, Oc, Pc, zc, Ac, xc, wc.L - 5, 1.25);
dc.caixa(Ic(Jc - 1.5, Qc.usado + 3), 1);
if (Qc.grupos < xc.length) Ec(xc.slice(Qc.grupos)); void Nc;
if (yc) tc.push(function () {
var Rc = Math.atan2(Ac, zc) * 180 / Math.PI, Sc = Dc - 1.5, Tc = [];
var Uc = [Qc.usado + 1.5, Qc.usado + 4, 0.5 - Sc - 1.5]; for (var Vc = 0.5; Vc + Sc < wc.L - 0.5; Vc += 1.0) Uc.push(Vc - Jc);
Uc.forEach(function (Wc) { [-1, 1].forEach(function (Xc) {
var Yc = Jc + Wc; if (Yc < 0.5 || Yc + Sc > wc.L - 0.5) return;
var Zc = [wc.a[0] + zc * Yc + Gc * Xc * 1.8, wc.a[1] + Ac * Yc + Hc * Xc * 1.8], _c = [Zc[0] + zc * Sc, Zc[1] + Ac * Sc];
var $c = [Math.min(Zc[0], _c[0]) - Math.abs(Gc) * 1.2 - 0.2, Math.min(Zc[1], _c[1]) - Math.abs(Hc) * 1.2 - 0.2, Math.max(Zc[0], _c[0]) + Math.abs(Gc) * 1.2 + 0.2, Math.max(Zc[1], _c[1]) + Math.abs(Hc) * 1.2 + 0.2];
Tc.push({ c: Zc, bx: $c, cs: dc.custo($c) + Math.abs(Wc) * 0.02 });
}); });
Tc.sort(function (Wc, Xc) { return Wc.cs - Xc.cs; });
if (Tc.length && Tc[0].cs < 1000) { B(Mb, Tc[0].c[0], Tc[0].c[1], yc, A, { rot: Rc, meio: true }); dc.caixa(Tc[0].bx, 1); return; }
if (!oc([wc.a[0] + zc * wc.L / 2, wc.a[1] + Ac * wc.L / 2], yc, A)) sc++;
});
});
tc.forEach(function (wc) { wc(); });
var vc = 0;
nc.forEach(function (wc) {
var xc = A, yc = Math.max.apply(null, wc.s.map(function (Jc) { return Nb.largTexto(Jc, xc); })), zc = wc.s.length * xc * 1.2, Ac = null, Bc = 1e18;
for (var Cc = wc.rr + 1.0; Cc <= wc.rr + 16; Cc += 1.2) {
for (var Dc = 0; Dc < 16; Dc++) {
var Ec = Dc * Math.PI / 8, Fc = wc.cen[0] + Math.cos(Ec) * (Cc + yc / 2 * Math.abs(Math.cos(Ec))), Gc = wc.cen[1] + Math.sin(Ec) * (Cc + zc / 2 * Math.abs(Math.sin(Ec)));
var Hc = [Fc - yc / 2, Gc - zc / 2, Fc + yc / 2, Gc + zc / 2], Ic = dc.custo(Hc) + Cc * 0.6;
if (Hc[0] < Pb.x || Hc[2] > Pb.x + Pb.w || Hc[1] < Pb.y || Hc[3] > Pb.y + Pb.h) Ic += 1e6;
if (Ic < Bc) { Bc = Ic; Ac = Hc; }
}
if (Bc < 1000 && Ac) break;
}
if (!Ac || Bc >= 1000) { if (!oc(wc.cen, wc.s.join(" "), A)) vc++; return; }
wc.s.forEach(function (Jc, Kc) { B(Mb, (Ac[0] + Ac[2]) / 2, Ac[1] + xc * 0.95 + Kc * xc * 1.2, Jc, xc, { al: "C", cor: wc.pend && Kc === 0 ? q : undefined }); });
dc.caixa(Ac, 1);
});
if (vc) ec.push(vc + " rótulo(s) sem lugar livre na planta " + Ob.nome);
if (qc) ec.push(qc + " trecho(s) sem lugar livre ou curto(s) demais para todas as marcas de fiação na planta " + Ob.nome + " (ver o quadro de cargas)");
if (rc) ec.push(rc + " eletroduto(s) com os circuitos numa chamada agrupada (trecho curto ou sem lugar para as marcas) na planta " + Ob.nome);
if (sc) ec.push(sc + " diâmetro(s) de eletroduto sem lugar livre na planta " + Ob.nome + " (estão na lista de materiais)");
return { esc: Ub, rot: Vb, w: Zb, h: _b, x: $b, y: ac, titulo: gc, avisos: ec, simbolos: mc.length, rotulos: nc.length - vc, semFio: qc, agrupadas: rc, semDn: sc, semNome: pc, fios: lc.length };
}
function Eb(Mb) {
var Nb = Mb && Mb.terreno && Mb.terreno.implantacao;
return Nb && Nb.anguloNorte !== "" && Nb.anguloNorte != null && isFinite(+Nb.anguloNorte) ? +Nb.anguloNorte : null;
}
function Fb(Mb) { return [1, 2, 5, 10, 20, 50].filter(function (Nb) { return Nb * Mb <= 46; }).pop() || 1; }
function Gb(Mb) { return 2 * 4.4 + 9 + Fb(Mb) * Mb + 5; }
function Hb(Mb, Nb, Ob, Pb, Qb) {
var Rb = 4.4, Sb = Nb + Rb + 0.5, Tb = Ob - 1.2, Ub = 0.38 * Rb, Vb = Qb == null, Wb = (Vb ? 0 : Qb) * Math.PI / 180, Xb = -Math.sin(Wb), Yb = -Math.cos(Wb), Zb = -Yb, _b = Xb;
x(Mb, Sb, Tb, Rb, "REF-DET"); z(Mb, [[Sb + Xb * Rb * 1.35, Tb + Yb * Rb * 1.35], [Sb + Zb * Ub, Tb + _b * Ub], [Sb - Zb * Ub, Tb - _b * Ub]], "#000", "REF-DET");
v(Mb, Sb - Xb * Rb, Tb - Yb * Rb, Sb + Xb * Rb * 0.2, Tb + Yb * Rb * 0.2, "REF-DET");
if (Math.abs(Xb) < 0.09 && Yb < 0) B(Mb, Sb + Rb + 1.6, Tb + 1.0, "N", 3.0, { peso: 0.2 });
else B(Mb, Sb + Xb * (Rb * 1.35 + 1.0) + (Xb >= 0 ? 0.6 : -0.6) - 0.9, Tb + Yb * (Rb * 1.35 + 1.0) + (Yb < -0.5 ? -0.3 : 2.2), "N", 3.0, { peso: 0.2 });
var $b = Fb(Pb), ac = $b <= 1 ? 2 : ($b <= 5 ? $b : 5), bc = $b / ac, cc = Nb + 2 * Rb + 9, dc = Ob - 0.2, ec = 1.6;
for (var fc = 0; fc < ac; fc++) {
var gc = cc + fc * bc * Pb; w(Mb, gc, dc, bc * Pb, ec, "REF-DET"); if (fc % 2 === 0) z(Mb, [[gc, dc], [gc + bc * Pb, dc], [gc + bc * Pb, dc + ec], [gc, dc + ec]], "#000", "REF-DET");
if (bc * Pb >= 7 || fc % 2 === 0) B(Mb, gc, dc - 0.9, String(Math.round(fc * bc * 100) / 100).replace(".", ","), 2.0, { al: "C" });
}
var hc = $b * Pb; B(Mb, cc + hc, dc - 0.9, String($b).replace(".", ",") + " m", 2.0, { al: "C" });
if (Vb) B(Mb, cc, Ob + 4.6, "norte de projeto", 2.0);
return { w: (cc - Nb) + hc + 4, metros: $b, segmentos: ac, k: Pb, x: Nb, y: Ob, angulo: Vb ? null : Qb, norteDeProjeto: Vb };
}
function Ib(Mb, Nb, Ob, Pb, Qb) { B(Mb, Nb, Ob, Pb, 4.2, { peso: 0.25 }); var Rb = d().largTexto(Pb, 4.2); v(Mb, Nb, Ob + 1.4, Nb + Rb, Ob + 1.4, "REF-TAB-F"); if (Qb) B(Mb, Nb + 1, Ob + 5.4, Qb, 2.4); }
function Jb(Mb, Nb, Ob) {
var Pb = 2, Qb = Math.max(1, Math.ceil(Nb.w / Pb)), Rb = Math.max(1, Math.ceil(Nb.h / Pb)), Sb = new Uint8Array(Qb * Rb);
this.c = Pb; this.nx = Qb; this.ny = Rb; this.ar = Nb; this.occ = Sb;
var Tb = this;
g(Mb && Mb.tb).forEach(function (Ub) { Tb.marca(Ub[0], Ub[1], Ub[2], Ub[3]); });
g(Mb && Mb.sg).forEach(function (Ub) { var Vb = Math.sqrt(Math.pow(Ub[2] - Ub[0], 2) + Math.pow(Ub[3] - Ub[1], 2)), Wb = Math.max(1, Math.ceil(Vb / Pb)); for (var Xb = 0; Xb <= Wb; Xb++) { var Yb = Ub[0] + (Ub[2] - Ub[0]) * Xb / Wb, Zb = Ub[1] + (Ub[3] - Ub[1]) * Xb / Wb; Tb.marca(Yb, Zb, Yb, Zb); } });
g(Ob).forEach(function (Ub) { Tb.marca(Ub[0], Ub[1], Ub[2], Ub[3]); });
this.sat();
}
Jb.prototype.marca = function (Mb, Nb, Ob, Pb) {
var Qb = this.ar, Rb = this.c, Sb = Math.max(0, Math.floor((Mb - Qb.x) / Rb)), Tb = Math.min(this.nx - 1, Math.floor((Ob - Qb.x) / Rb)), Ub = Math.max(0, Math.floor((Nb - Qb.y) / Rb)), Vb = Math.min(this.ny - 1, Math.floor((Pb - Qb.y) / Rb));
for (var Wb = Ub; Wb <= Vb; Wb++) for (var Xb = Sb; Xb <= Tb; Xb++) this.occ[Wb * this.nx + Xb] = 1;
};
Jb.prototype.sat = function () {
var Mb = this.nx, Nb = this.ny, Ob = new Int32Array((Mb + 1) * (Nb + 1)), Pb = this.occ;
for (var Qb = 0; Qb < Nb; Qb++) { var Rb = 0; for (var Sb = 0; Sb < Mb; Sb++) { Rb += Pb[Qb * Mb + Sb]; Ob[(Qb + 1) * (Mb + 1) + Sb + 1] = Ob[Qb * (Mb + 1) + Sb + 1] + Rb; } }
this.S = Ob;
};
Jb.prototype.acha = function (Mb, Nb, Ob) {
var Pb = this.c, Qb = this.nx, Rb = this.ny, Sb = this.S, Tb = Math.ceil((Mb + 2 * Ob) / Pb), Ub = Math.ceil((Nb + 2 * Ob) / Pb);
if (Tb > Qb || Ub > Rb) return null;
for (var Vb = 0; Vb + Ub <= Rb; Vb++) for (var Wb = 0; Wb + Tb <= Qb; Wb++) {
var Xb = Sb[(Vb + Ub) * (Qb + 1) + Wb + Tb] - Sb[Vb * (Qb + 1) + Wb + Tb] - Sb[(Vb + Ub) * (Qb + 1) + Wb] + Sb[Vb * (Qb + 1) + Wb];
if (!Xb) return { x: this.ar.x + Wb * Pb + Ob, y: this.ar.y + Vb * Pb + Ob };
}
return null;
};
function Kb(Mb, Nb) {
Nb = Nb || {};
var Ob = c(), Pb = d(), Qb = [].concat(g(Mb && Mb.avisos));
g(Mb && Mb._A && Mb._A.pendencias).forEach(function (Yc) { if (Yc.chave === "padrao-menor" && Qb.indexOf(Yc.texto) < 0) Qb.push(Yc.texto); });
if (Mb) { Mb._aval = Nb.avaliarFam || (a.BIM && a.BIM.familiaAvaliar ? function (Yc, Zc, _c) { return a.BIM.familiaAvaliar(Yc, Zc, _c); } : null); Mb._cArq = null; }
if (!Ob || !Pb || !e()) return { ok: false, folhas: [], avisos: ["Motores de prancha não carregados."] };
if (!Mb || !Mb.ok || !g(Mb.quadros).length) return { ok: false, folhas: [], avisos: ["Sem quadro/circuitos para a prancha."] };
var Rb = t(), Sb = Ob.FORMATOS && Ob.FORMATOS[Nb.formato] ? Nb.formato : "A1", Tb = Ob.geometria(Sb, "paisagem", "RA");
var Ub = Tb.area, Vb = Tb.coluna, Wb = Tb.carimbo, Xb = h(Nb.codigo).trim() || "ELE", Yb = (h(Nb.revisao).trim() || "R00").toUpperCase(), Zb = h(Nb.data).trim() || n();
var _b = [];
var $b = Wb.y <= Vb.y + 1 && Wb.h >= Vb.h - 1;
function ac(Yc, Zc) { var _c = p(new Pb.Desenho(Rb, [])), $c = { id: Yc, titulo: Zc, D: _c, escala: "INDICADA", conteudo: [], reserv: [] }; _b.push($c); return $c; }
var bc = !!(Mb._A && !Mb._semPrimitivas && e() && e()._plantaRef && e()._caixaPlanta && e()._legendaPlanta), cc = 0, dc = 0;
function ec(Yc) {
if (bc && i(Yc.k)) { var Zc = e()._caixaLayout ? e()._caixaLayout(Mb._A, { k: Yc.k }) : e()._caixaPlanta(Mb._A, { k: Yc.k }, true); if (Zc) return (sb(Mb, Yc.k) && xb(Mb._A, Yc.k, Zc)) || { x0: Zc.x0, x1: Zc.x1, z0: Zc.z0, z1: Zc.z1 }; }
return bb(Yc);
}
function fc(Yc, Zc) { return Yc > 0 ? (Zc > 0 ? "ambas" : true) : false; }
function gc() { return fc(cc, dc); }
function hc(Yc) { return Yc && (Yc.nPrim || Yc.nAnt) ? fc(Yc.nPrim || 0, Yc.nAnt || 0) : gc(); }
function ic() {
if (Mb._usoLeg !== undefined) return Mb._usoLeg;
var Yc = null;
if (bc) g(Mb.pavimentos).forEach(function (Zc) {
if (!i(Zc.k)) return;
var _c = null; try { _c = kb(Mb._A, { pav: Zc.k, escala: 50, estado: Mb._estado, rapido: true, semDn: true, dnPadrao: Mb.dnPadrao, secaoPadrao: Mb.secaoPadrao }); } catch ($c) { _c = null; }
if (_c && _c.ok && _c.uso) { Yc = Yc || {}; Object.keys(_c.uso).forEach(function ($c) { Yc[$c] = 1; }); }
});
Mb._usoLeg = Yc; return Yc;
}
function jc(Yc, Zc, _c, $c, ad, bd) {
var cd = bd === undefined ? gc() : bd;
_c = (cd ? e()._legendaPlanta(Yc, Zc, _c, $c, Mb._A, A, ic(), !!(Mb.legendaCompleta || (Nb && Nb.legendaCompleta)), true) : Za(Yc, Pb, Zc, _c, $c)) + 2;
_c = mc(Yc, Zc, _c, $c, "NOTAS DIVERSAS");
var dd = _c; _a(Mb).forEach(function (gd) { Pb.quebrar(gd, 2.5, $c - 7).forEach(function (hd, id) { if (!id) B(Yc, Zc + 1.5, _c + 2.5, "*", 2.5); B(Yc, Zc + 5, _c + 2.5, hd, 2.5); _c += 3.7; }); _c += 1.0; });
_c += 2;
var ed = cd !== true, fd = ed ? $a(Yc, Pb, Zc, _c, $c, Mb, true) : 0;
if (!ed) { if (ad != null && _c > ad) Qb.push("Legenda da planta e notas: não coube na coluna (passou " + Math.round(_c - ad) + " mm do carimbo)."); }
else if (ad == null || _c + fd < ad) { $a(Yc, Pb, Zc, _c, $c, Mb); _c += fd; } else Qb.push("Legenda da fiação não coube na coluna.");
return _c;
}
function kc(Yc) {
var Zc = Vb.x + 2, _c = Vb.y + 2, $c = Vb.w - 4, ad = Wb.y - 2;
if (Yc.tipo === "planta") { lc(Yc.D, Zc, jc(Yc.D, Zc, _c, $c, ad, hc(Yc)) + 4, $c, ad); return; }
if (Yc.tipo === "quadro") {
[xc(function (bd, cd, dd) { Ia(bd, Pb, cd, dd, Math.min(150, $c - 2), Mb.quadros[0]); }), xc(function (bd, cd, dd) { Oa(bd, Pb, cd, dd, $c - 2, "NOTAS:", Na(Mb), A); })].forEach(function (bd) {
if (!bd) return; if (_c + bd.h > ad) { Qb.push("Notas do quadro: não couberam na coluna."); return; }
yc(Yc.D, bd, Zc + 1, _c); _c += bd.h + 6;
});
return;
}
nc(Yc.D, Zc, _c, $c);
}
function lc(Yc, Zc, _c, $c, ad) {
var bd = [15, $c - 15 - 24 - 22 - 20, 24, 22, 20], cd = ["Circ.", "Descrição", "VA", "Seção (mm²)", "Disj. (A)"], dd = ["C", "E", "D", "D", "D"], ed = 5.2, fd = 2.5;
g(Mb.quadros).forEach(function (gd) {
var hd = g(gd.circuitos); if (!hd.length) return;
var id = hd.map(function (md) { return [h(md.id), h(md.desc), i(md.va) ? l(md.va, 0) : "-", i(md.secao) ? l(md.secao, md.secao % 1 ? 1 : 0) : "-", i(md.disj) ? String(md.disj) : "-"]; });
var jd = id.map(function (md) { return Pb.quebrar(md[1], fd, bd[1] - 3); });
var kd = 7 + ed + jd.reduce(function (md, nd) { return md + ed + (nd.length - 1) * 3.3; }, 0);
if (ad != null && _c + kd > ad) return;
_c = mc(Yc, Zc, _c, $c, "CIRCUITOS DO " + h(gd.nome).toUpperCase()) - 1;
function ld(md, nd, od, pd) {
var qd = Zc; md.forEach(function (rd, sd) { var td = dd[sd] === "E" ? qd + 1.5 : dd[sd] === "D" ? qd + bd[sd] - 1.5 : qd + bd[sd] / 2; (sd === 1 && nd ? nd : [rd]).forEach(function (ud, vd) { B(Yc, td, _c + 3.6 + vd * 3.3, ud, fd, { al: dd[sd], peso: pd }); }); qd += bd[sd]; });
_c += od; v(Yc, Zc, _c, Zc + $c, _c, pd ? "ELE-TAB-FORTE" : "ELE-TAB");
}
ld(cd, null, ed, 0.6);
id.forEach(function (md, nd) { ld(md, jd[nd], ed + (jd[nd].length - 1) * 3.3); });
_c += 6;
});
}
function mc(Yc, Zc, _c, $c, ad) { B(Yc, Zc, _c + 3.4, ad, 3.0, { peso: 0.7 }); v(Yc, Zc, _c + 5, Zc + $c, _c + 5, "ELE-TAB-FORTE"); return _c + 7; }
function nc(Yc, Zc, _c, $c) {
_c = mc(Yc, Zc, _c, $c, "NOTAS DIVERSAS");
var ad = _c; _a(Mb).forEach(function (bd) { Pb.quebrar(bd, A, $c - 6).forEach(function (cd, dd) { if (!dd) B(Yc, Zc + 1.5, _c + 2.0, "*", A); B(Yc, Zc + 4.5, _c + 2.0, cd, A); _c += 2.9; }); _c += 0.7; });
}
var oc = Mb.quadros, pc = oc[0], qc = 3;
var rc = false;
function sc() { var Yc = typeof a !== "undefined" && a.ElePranchasDet; if (!Yc && typeof require === "function") { try { Yc = require("./elepranchasdet.js"); } catch (Zc) { Yc = null; } } return Yc || null; }
function tc() {
if (rc) return; rc = true;
var Yc = sc();
if (!Yc) return;
try { wc.extras = Yc.folhas(Mb, { nova: ac, ar: Ub, col: Vb, car: Wb, avisos: Qb, opcoes: Nb, escPlanta: wc.escalaPlanta }); }
catch (Zc) { Qb.push("Detalhes, perfil e vala não gerados: " + (Zc && Zc.message ? Zc.message : Zc)); }
}
var uc = 10, vc = 14;
var wc = { areaUtil: Ub.w * Ub.h, escalaPlanta: null, areaPlanta: 0, fracPlanta: 0, faixa: null, foraFolha1: [], reservaPainel: null };
function xc(Yc) {
var Zc = p(new Pb.Desenho(Rb, [])), _c = [1e9, 1e9, -1e9, -1e9];
try { Yc(Zc, 0, 0); } catch (ad) { return null; }
function $c(ad, bd, cd, dd) { if (ad < _c[0]) _c[0] = ad; if (bd < _c[1]) _c[1] = bd; if (cd > _c[2]) _c[2] = cd; if (dd > _c[3]) _c[3] = dd; }
Zc.tb.forEach(function (ad) { $c(ad[0], ad[1], ad[2], ad[3]); });
Zc.sg.forEach(function (ad) { $c(Math.min(ad[0], ad[2]), Math.min(ad[1], ad[3]), Math.max(ad[0], ad[2]), Math.max(ad[1], ad[3])); });
return _c[0] > _c[2] ? null : { x0: _c[0], y0: _c[1], w: _c[2] - _c[0], h: _c[3] - _c[1], des: Yc };
}
function yc(Yc, Zc, _c, $c) { Zc.des(Yc, _c - Zc.x0, $c - Zc.y0); }
var zc = Ua(Mb);
function Ac(Yc, Zc, _c, $c, ad, bd) {
var cd = "1 : " + $c.esc + ($c.rot ? " (planta girada 90°: o norte do modelo aponta para a esquerda)" : "");
var dd = Db(Yc.D, Pb, Zc, _c, { esc: $c.esc, rot: $c.rot, mg: uc, titulo: "Planta Baixa - Pontos Elétricos - " + h(Zc.nome), escTxt: cd, justo: !!ad, centro: !!bd, ampliar: !!$c.ampliar, ate20: !!$c.ate20 }, Mb);
if (ad && dd.regiao) _c = { x: dd.regiao[0], y: dd.regiao[1], w: dd.regiao[2] - dd.regiao[0], h: dd.regiao[3] - dd.regiao[1] };
Qb = Qb.concat(g(dd.avisos));
if (dd.primitivas) { cc++; Yc.nPrim = (Yc.nPrim || 0) + 1; } else if (dd.esc && dd.fios > 0) { dc++; Yc.nAnt = (Yc.nAnt || 0) + 1; }
if (dd.reescalada) Qb.push("Planta " + h(Zc.nome) + ": não coube na faixa a 1:" + $c.esc + " e saiu a 1:" + dd.esc + ".");
Yc.reserv.push([_c.x, _c.y, _c.x + _c.w, _c.y + _c.h]);
var ed = "1:" + (dd.esc || $c.esc);
Yc.escala = Yc.nPlantas && Yc.escala !== ed ? "INDICADA" : ed; Yc.nPlantas = (Yc.nPlantas || 0) + 1;
return dd;
}
var Bc = null, Cc = g(Mb.pavimentos).length === 1;
function Dc(Yc, Zc) { var _c = ec(Yc); if (!_c) return null; var $c = 1000 / Zc, ad = Pb.largTexto("Planta Baixa - Pontos Elétricos - " + h(Yc.nome), 4.2) + 8 + Gb($c) + 4; return { w: Math.max((_c.x1 - _c.x0) * $c + 2 * uc + 12, 110, ad), h: (_c.z1 - _c.z0) * $c + uc + 8 + vc + 14 }; }
function Ec(Yc, Zc, _c) {
var $c = Dc(Zc, _c); if (!$c) return null;
var ad = new Jb(Yc.D, Ub, Yc.reserv), bd = ad.acha($c.w, $c.h, qc); return bd ? { x: bd.x, y: bd.y, w: Math.min($c.w, Ub.x + Ub.w - bd.x), h: Math.min($c.h, Ub.y + Ub.h - bd.y) } : null;
}
g(Mb.pavimentos).forEach(function (Yc, Zc) {
var _c = { x: Ub.x, y: Ub.y, w: Ub.w, h: Ub.h }, $c = db(Yc, _c.w - 2 * uc, _c.h - uc - 8 - vc, { e: ec(Yc), semRot: bc });
if (bc && $c && Bc) {
var ad = Math.max($c.esc, Bc.es), bd = Ec(Bc.f, Yc, ad);
if (bd) { Ac(Bc.f, Yc, bd, { esc: ad, rot: false }, true); Bc.nomes.push(h(Yc.nome).toUpperCase()); Bc.f.titulo = "PLANTA BAIXA - PONTOS ELÉTRICOS - " + Bc.nomes.slice(0, -1).join(", ") + " E " + Bc.nomes[Bc.nomes.length - 1]; return; }
}
var cd = ac(Zc === 0 ? "projeto-eletrico" : "planta-" + (Zc + 1), "PLANTA BAIXA - PONTOS ELÉTRICOS - " + h(Yc.nome).toUpperCase());
cd.tipo = "planta"; cd.soPlanta = true;
if (bc) $c = $c ? { esc: $c.esc, rot: $c.rot, ampliar: true, ate20: Cc } : { esc: 250, rot: false, ampliar: true };
if (!$c) { Qb.push("Planta " + Yc.nome + ": não cabe nem a 1:250."); return; }
var dd = Ac(cd, Yc, _c, $c, bc && (!Cc || $b), bc && Cc && !$b);
if (bc) Bc = { f: cd, es: dd.esc || $c.esc, nomes: [h(Yc.nome).toUpperCase()] };
if (Zc === 0) {
wc.escalaPlanta = dd.esc || $c.esc; wc.faixa = { x: _c.x, y: _c.y, w: _c.w, h: _c.h }; wc.areaPlanta = _c.w * _c.h; wc.fracPlanta = wc.areaPlanta / wc.areaUtil;
wc.desenho = i(dd.w) ? { w: dd.w, h: dd.h } : null; wc.caixaPapel = dd.caixaPapel || null; wc.girada = !!dd.rot; wc.primitivas = !!dd.primitivas; wc.fundo = dd.fundo || null;
}
});
var Fc = null;
var Gc = [];
(function () {
var Yc = ac("quadro-cargas", "QUADRO DE CARGAS E DIAGRAMA UNIFILAR"); Yc.tipo = "quadro";
var Zc = 120, _c = 90, $c = { x: Ub.x + Ub.w - Zc, y: Ub.y + Ub.h - _c, w: Zc, h: _c }, ad = null;
var bd = Math.min(Ub.w - 20, 400);
var cd = xc(function (vd, wd, xd) { xa(vd, Pb, wd, xd, pc); });
var dd = [[bd, 8.6], [340, 8.6], [300, 8.6], [bd, 7.8], [340, 7.8], [300, 7.8]].filter(function (vd, wd, xd) { return vd[0] <= bd && !xd.slice(0, wd).some(function (yd) { return yd[0] === vd[0] && yd[1] === vd[1]; }); })
.map(function (vd) { return xc(function (wd, xd, yd) { Ha(wd, Pb, xd, yd, vd[0], pc, false, true, vd[1]); }); }).filter(Boolean);
var ed = Mb._A ? sc() : null, fd = [];
if (ed && ed.quadroMontado) [430, 390, 350, 310].forEach(function (vd) {
var wd = { PQ: Mb, Q: pc, avaliarFam: Mb._aval, maxH: vd, maxW: 250, conta: Sa(pc, Ra(pc)) }, xd = ed.quadroMontado(null, 0, 0, { PQ: Mb, Q: pc, avaliarFam: Mb._aval, maxH: vd, maxW: 250, conta: wd.conta, medir: true });
if (xd && !fd.some(function (yd) { return yd.k === xd.k; })) fd.push({ x0: 0, y0: 0, w: xd.w, h: xd.h, k: xd.k, doCatalogo: xd.doCatalogo, fixo: true, des: function (yd, zd, Ad) { ed.quadroMontado(yd, zd, Ad, wd); } });
});
var gd = fd[0];
wc.quadroReal = !!gd;
if (gd && gd.doCatalogo) Qb.push("Montagem do " + pc.nome + ": a família do quadro do modelo não desenha as peças; a folha usa o quadro de " + gd.doCatalogo + " espaços do catálogo. Confira com o quadro que vai ser comprado.");
if (!gd) { pc._arranjo = Qa(Mb, pc, Nb.avaliarFam); gd = xc(function (vd, wd, xd) { Pa(vd, Pb, wd, xd, pc); }); fd = gd ? [gd] : []; }
if (wc.quadroReal) {
var hd = b("ElePainel", "./elepainel.js"); Fc = hd ? Ta(hd, Mb, { avaliarFam: Nb.avaliarFam, rev: Yb, data: Zb }, Qb) : null;
if (Fc) ad = { x0: 0, y0: 0, w: Fc.w, h: 76, fixo: true, des: function (vd, wd, xd) { Fc.des(vd, wd, xd); } };
}
if (ad) $c = null;
var id = ["Quadro de cargas " + pc.nome, "Diagrama unifilar " + pc.nome, "Montagem do quadro " + pc.nome];
function jd(vd, wd) { return vd.fixo ? 1 : wd; }
var kd = Ub.w * Ub.h - ($c ? $c.w * $c.h : 0);
function ld(vd, wd) {
var xd = 0; if (wd.some(function (Dd) { if (!Dd) return true; var Ed = jd(Dd, vd); xd += Dd.w * Ed * Dd.h * Ed; return Dd.w * Ed > Ub.w || Dd.h * Ed > Ub.h; }) || xd > kd) return null;
var yd = new Jb(null, Ub, $c ? [[$c.x - qc, $c.y - qc, $c.x + $c.w, $c.y + $c.h]] : []), zd = [];
for (var Ad = 0; Ad < wd.length; Ad++) { var Bd = wd[Ad], Cd = Bd && yd.acha(Bd.w * jd(Bd, vd), Bd.h * jd(Bd, vd), qc); if (!Cd) return null; zd.push(Cd); yd.marca(Cd.x - qc, Cd.y - qc, Cd.x + Bd.w * jd(Bd, vd) + qc, Cd.y + Bd.h * jd(Bd, vd) + qc); yd.sat(); }
return zd;
}
var md = null;
var nd = fd.map(function (vd) { return [vd, cd, "u"]; }), od = fd.map(function (vd) { return [vd, cd]; }).concat([[cd, "u"], [cd]]);
function pd(vd, wd) {
return (vd.indexOf("u") < 0 ? [null] : dd).some(function (xd) {
var yd = vd.map(function (Ad) { return Ad === "u" ? xd : Ad; }), zd; if (ad && yd.indexOf(cd) >= 0) yd.push(ad); zd = ld(wd, yd); if (!zd) return false;
md = { k: wd, itens: yd, pos: zd }; return true;
});
}
var qd = [1.5, 1.4, 1.3, 1.25, 1.2, 1.15, 1.1], rd = [1.05, 1];
var sd = [qd, rd].some(function (vd) { return vd.some(function (wd) { return nd.some(function (xd) { return pd(xd, wd); }); }); });
if (!sd) od.some(function (vd) { return qd.concat(rd).some(function (wd) { return pd(vd, wd); }); });
var td = md ? md.itens : [];
if (md) md.itens.forEach(function (vd, wd) { var xd = md.pos[wd], yd = jd(vd, md.k); vd.des(yd > 1 ? oa(Yc.D, xd.x, xd.y, yd) : Yc.D, xd.x - vd.x0, xd.y - vd.y0); Yc.reserv.push([xd.x, xd.y, xd.x + vd.w * yd, xd.y + vd.h * yd]); });
wc.ampliacaoQuadros = md ? md.k : null;
var ud = ad && md ? md.itens.indexOf(ad) : -1;
if (ud >= 0) { wc.painelNaFolha = Yc.id; wc.reservaPainel = { folha: Yc.id, x: md.pos[ud].x, y: md.pos[ud].y, w: ad.w, h: ad.h }; }
else if ($c) { wc.reservaPainel = { folha: Yc.id, x: $c.x, y: $c.y, w: $c.w, h: $c.h }; Yc.reserv.push([$c.x - qc, $c.y - qc, $c.x + $c.w, $c.y + $c.h]); }
[[cd, id[0]], [dd[0], id[1]], [gd, id[2]]].forEach(function (vd, wd) {
if (!vd[0] || td.indexOf(vd[0]) >= 0 || (wd === 1 && td.some(function (xd) { return dd.indexOf(xd) >= 0; })) || (wd === 2 && td.some(function (xd) { return fd.indexOf(xd) >= 0; }))) return;
wc.foraFolha1.push(vd[1]); Gc.push({ nome: vd[1], w: vd[0].w, fixo: !!vd[0].fixo, folha: "QUADROS DE CARGAS E DIAGRAMAS", des: function (xd, yd, zd) { yc(xd, vd[0], yd, zd); return vd[0].h; } });
});
})();
oc.slice(1).forEach(function (Yc) {
[xc(function (Zc, _c, $c) { xa(Zc, Pb, _c, $c, Yc); }), xc(function (Zc, _c, $c) { Ha(Zc, Pb, _c, $c, Math.min(Ub.w - 20, 400), Yc); })].forEach(function (Zc, _c) {
if (!Zc) return; Gc.push({ nome: (_c ? "Diagrama unifilar " : "Quadro de cargas ") + Yc.nome, w: Zc.w, folha: "QUADROS DE CARGAS E DIAGRAMAS", des: function ($c, ad, bd) { yc($c, Zc, ad, bd); return Zc.h; } });
});
});
var Hc = null, Ic = sc(), Jc = Va(Mb);
if (!Mb._A) Hc = function (Yc, Zc, _c) { Wa(Yc, Pb, Zc, _c); };
else if (Mb._estado) {
var Kc = Ic && Ic.caixaDoModelo ? Ic.caixaDoModelo(Mb._estado, Mb._A, Mb._aval) : null;
if (Kc) {
Hc = function (Yc, Zc, _c) { Ic.detalheCaixa(Yc, Zc, _c, 344, 190, [Kc], Mb._aval); };
if (Kc.caixas[0] && !Kc.caixas[0].familia) Qb.push("Caixa de passagem: no modelo ela é a peça \"" + Kc.caixas[0].nomePeca + "\"; o detalhe usa a caixa de passagem elétrica do catálogo na mesma medida. Troque a peça no modelo pela caixa elétrica.");
}
}
var Lc = Jc.length && Ic && Ic.polarizacao ? function (Yc, Zc, _c) { Ic.polarizacao(Yc, Zc, _c, { tipos: Jc }); } : null;
[["Detalhe - caixa de passagem", Hc], ["Detalhe - polarização das tomadas", Lc]].forEach(function (Yc) {
var Zc = Yc[1] && xc(Yc[1]); if (Zc) Gc.push({ nome: Yc[0], w: Zc.w, quant: true, fixo: true, des: function (_c, $c, ad) { yc(_c, Zc, $c, ad); return Zc.h; } });
});
var Mc = Gc.concat(sa(Mb, Nb, Pb));
var Nc = b("ElePainel", "./elepainel.js"), Oc = wc.quadroReal ? (wc.painelNaFolha ? null : Fc) : Nc && Nc.blocoDaPrancha(Mb, { avaliarFam: Nb.avaliarFam, revisao: Yb, data: Zb }, Qb), Pc = !wc.quadroReal && wc.reservaPainel, Qc = Pc && _b.filter(function (Yc) { return Yc.id === Pc.folha; })[0];
if (Oc && Qc) { Oc.des(na(Qc.D), Pc.x, Pc.y); wc.painelNaFolha = Qc.id; } else if (Oc) Mc.unshift(Oc);
if ($b) Mc.unshift({ nome: "Legenda de instalações, notas e fiação", w: 180, naPlanta: true, des: function (Yc, Zc, _c) { return jc(Yc, Zc, _c, 180, null) - _c; } });
(function Yc() {
var Zc = 3, _c = [];
function $c(md) { if (!md.mapa) md.mapa = new Jb(md.D, Ub, md.reserv); return md.mapa; }
function ad(md, nd, od, pd, qd) {
var rd = []; nd.des(qd > 1 ? oa(md.D, pd.x, pd.y, qd) : na(md.D), pd.x, pd.y, rd);
$c(md).marca(pd.x - Zc, pd.y - Zc, pd.x + nd.w * qd + Zc, pd.y + od * qd + Zc); md.mapa.sat();
rd.forEach(function (sd) { if (Qb.indexOf(sd) < 0) Qb.push(sd); });
}
Mc.forEach(function (md) {
var nd; try { nd = md.des(na(p(new Pb.Desenho(Rb, []))), 0, 0, []); } catch (rd) { Qb.push("Tabela \"" + md.nome + "\" não gerada: " + (rd && rd.message ? rd.message : rd)); return; }
if (!(nd > 0) || nd > Ub.h - 6) { Qb.push("Tabela \"" + md.nome + "\" maior que a folha: não entrou."); return; }
var od = null, pd = null;
for (var qd = 0; qd < _b.length && !od; qd++) { if (_b[qd].fechada || (_b[qd].soPlanta && !md.naPlanta) || (md.quant && _b[qd].tipo === "quadro")) continue; od = $c(_b[qd]).acha(md.w, nd, Zc); if (od) pd = _b[qd]; }
if (od) ad(pd, md, nd, od, 1); else _c.push({ b: md, h: nd });
});
function bd(md, nd) {
function od(Bd) { return Bd.b.fixo ? 1 : nd; }
var pd = 16, qd = 10, rd = Ub.h - 2 * Zc, sd = md.filter(function (Bd) { return Bd.b.fixo; }), td = md.filter(function (Bd) { return !Bd.b.fixo; });
var ud = [], vd = Ub.x + Zc, wd = Ub.x + Ub.w - Zc, xd = [], yd = [];
function zd(Bd, Cd) { xd.push({ it: Cd, k: od(Cd), x: Bd.x, y: Ub.y + Zc + Bd.alt }); Bd.alt += Cd.h * od(Cd) + qd * nd; }
sd.forEach(function (Bd) {
var Cd = Bd.b.w, Dd = Bd.h, Ed = ud.filter(function (Fd) { return Cd <= Fd.w + 0.5 && Fd.alt + Dd <= rd; })[0];
if (!Ed && vd + Cd <= wd + 0.5 && Dd <= rd) { ud.push(Ed = { x: vd, w: Cd, alt: 0 }); vd += Cd + pd; }
if (Ed) zd(Ed, Bd); else yd.push(Bd);
});
var Ad = td.length ? Math.max.apply(null, td.map(function (Bd) { return Bd.b.w * nd; })) : 0;
while (Ad && vd + Ad <= wd + 0.5) { ud.push({ x: vd, w: Ad, alt: 0 }); vd += Ad + pd; }
if (!ud.length) return null;
td.forEach(function (Bd) {
var Cd = Bd.h * nd, Dd = null; ud.forEach(function (Ed) { if (Bd.b.w * nd <= Ed.w + 0.5 && Ed.alt + Cd <= rd && (!Dd || Ed.alt < Dd.alt)) Dd = Ed; });
if (Dd) zd(Dd, Bd); else yd.push(Bd);
});
return { pos: xd, fica: yd, cols: ud };
}
while (_c.length) {
var cd = 0, dd = [1.5, 1.4, 1.3, 1.25, 1.2, 1.15, 1.1, 1.05, 1];
var ed = null;
for (var fd = 0; fd < dd.length && !ed; fd++) { var gd = bd(_c, dd[fd]); if (gd && !gd.fica.length) { ed = gd; cd = dd[fd]; } }
if (!ed) ed = bd(_c, 1);
var hd = _c.filter(function (md) { return md.b.folha; }).length;
var id = !hd ? (_c.some(function (md) { return md.b.fixo; }) ? "DETALHES, QUANTITATIVOS E TABELAS" : "QUANTITATIVOS E TABELAS") : (hd === _c.length ? _c[0].b.folha : "QUADROS DE CARGAS, DIAGRAMAS E TABELAS");
var jd = ac((hd ? "diagramas-" : "tabelas-") + (_b.length + 1), id), kd = _c.length;
(wc.ampliacaoTabelas = wc.ampliacaoTabelas || []).push(cd || 1);
var ld = ed ? ed.fica : _c.slice();
if (ed) { ed.pos.forEach(function (md) { ad(jd, md.it.b, md.it.h, md, md.it.b.fixo ? 1 : cd || 1); }); jd.colunas = ed; jd.kTab = cd || 1; }
else { ld = []; _c.forEach(function (md) { var nd = $c(jd).acha(md.b.w, md.h, Zc); if (nd) ad(jd, md.b, md.h, nd, 1); else ld.push(md); }); }
if (ld.length === kd) { ld.forEach(function (md) { Qb.push("Tabela \"" + md.b.nome + "\" maior que a folha: não entrou."); }); break; }
_c = ld;
}
tc();
(function () {
var md = e() && e()._blocos, nd = _b.map(function (ud, vd) { return [m(vd + 1) + "/" + m(_b.length), Xb + "-" + m(vd + 1), ud.titulo, ud.escala]; });
if (!md || !md.folhas) return;
var od = { nome: "Lista de folhas", w: 170, des: function (ud, vd, wd) { return md.folhas(ud, Pb, vd, wd, 170, nd); } }, pd, qd = null, rd = null;
try { pd = od.des(na(p(new Pb.Desenho(Rb, []))), 0, 0, []); } catch (ud) { Qb.push("Lista de folhas não gerada: " + (ud && ud.message ? ud.message : ud)); return; }
var sd = 1;
_b.some(function (ud) {
var vd = ud.colunas; if (!vd) return false;
var wd = null; vd.cols.forEach(function (xd) { if (od.w * ud.kTab <= xd.w + 0.5 && xd.alt + pd * ud.kTab <= Ub.h - 2 * Zc && (!wd || xd.alt < wd.alt)) wd = xd; });
if (!wd) return false;
qd = { x: wd.x, y: Ub.y + Zc + wd.alt }; rd = ud; sd = ud.kTab; return true;
});
for (var td = 0; td < _b.length && !qd; td++) { if (_b[td].fechada || _b[td].soPlanta || _b[td].tipo === "quadro" && _b.some(function (ud) { return !ud.fechada && !ud.soPlanta && ud.tipo !== "quadro"; })) continue; qd = $c(_b[td]).acha(od.w, pd, Zc); if (qd) rd = _b[td]; }
if (qd) { ad(rd, od, pd, qd, sd); wc.listaFolhas = { folha: _b.indexOf(rd) + 1, n: nd.length }; } else Qb.push("Lista de folhas: sem lugar livre nas folhas (a numeração está no carimbo de cada folha).");
})();
})();
if (!$b) _b.forEach(function (Yc) { if (!Yc.semColuna) kc(Yc); });
var Rc = Nb.empresa, Sc = Rc && typeof Rc === "object" ? Rc : null, Tc = Yb.replace(/^R/i, "") || "00";
var Uc = Ob.normalizar({ id: "eleprancharef", nome: "Projeto elétrico", formato: Sb, orientacao: "paisagem", origem: "ele",
carimbo: { modelo: "RA", empresa: Sc ? "" : h(Rc), responsavel: h(Nb.responsavel), registro: h(Nb.registro), titulo: h(Nb.tituloProfissional),
obra: h(Nb.obra), proprietario: h(Nb.proprietario), contratante: h(Nb.contratante), local: h(Nb.local), codigo: Xb, data: Zb,
revisoes: [[Tc, h(Nb.descricaoRevisao) || "EMISSÃO INICIAL - PROJETO EXECUTIVO", Zb]] },
folhas: _b.map(function (Yc, Zc) { return { id: Yc.id, n: Zc + 1, conteudo: Yc.titulo, escala: Yc.escala, numero: Xb + " " + Yb }; }) });
var Vc = { folhas: [], sobreposicoes: 0 }, Wc = _b.length;
var Xc = _b.map(function (Yc, Zc) {
var _c = Yc.D, $c = Uc.folhas[Zc], ad = Tb.papel.w, bd = Tb.papel.h, cd = Tb.moldura, dd = new Pb.Desenho(Rb, null);
w(dd, cd.x, cd.y, cd.w, cd.h, "ELE-MOLDURA"); v(dd, Vb.x, Vb.y, Vb.x, Wb.y, "ELE-MOLDURA");
Pb.carimbo(dd, Uc, $c, Tb, Sc, Nb.logo || null, m(Zc + 1) + "/" + m(Wc));
var ed = Xb + "-" + m(Zc + 1);
var fd = '<svg xmlns="http://www.w3.org/2000/svg" width="' + j(ad) + 'mm" height="' + j(bd) + 'mm" viewBox="0 0 ' + j(ad) + " " + j(bd) + '" font-family="' + o + '" data-folha="' + k(Yc.id) + '" data-numero="' + k(ed) + '" data-modelo="referencia">' +
"<title>" + k(ed + " - " + Yc.titulo + " - " + Yb) + "</title>" + '<rect x="0" y="0" width="' + j(ad) + '" height="' + j(bd) + '" fill="#fff"/>' +
'<g data-corpo="1">' + _c.svg() + '</g><g data-folha-moldura="1">' + dd.svg() + "</g></svg>";
var gd = _c.caixas || [], hd = Pb.sobreposicoes(gd);
Vc.folhas.push({ numero: ed, textos: gd.length, sobreposicoes: hd.length, pares: hd }); Vc.sobreposicoes += hd.length;
if (hd.length) Qb.push("Folha " + ed + ": " + hd.length + " par(es) de textos sobrepostos (ex.: " + hd.slice(0, 3).map(function (id) { return id[0] + " x " + id[1]; }).join("; ") + ").");
if (/NaN|undefined/.test(fd)) Qb.push("Folha " + ed + ": há valor inválido (NaN/undefined) no desenho.");
return { id: Yc.id, rotulo: m(Zc + 1), numero: ed, titulo: Yc.titulo, formato: Sb, escala: Yc.escala, svg: fd, caixasTexto: gd };
});
return { ok: true, folhas: Xc, avisos: Qb, verificacao: Vc, modelo: "referencia", medidas: wc };
}
var Lb = { VERSAO: 1, gerar: Kb, deAnalise: U, plantaPrimitivas: kb, _desenhaPrimitivas: ob, _modulosQuadro: Ra, _detalheCaixa: Wa, _norteEscala: Hb, _contorno: tb, _anguloNorteDe: Eb, _estilo: t, _contaModulos: Sa, _dnLigacao: ib, deQiBuilder: aa, tipoConduto: $, classe: _, potCols: va, ITENS_LEG: Xa, CAM: s, COR: r, _escolheEscala: db, _Grade: Q, _alinhamentoArq: ba, _cabe: fa, _padroes: V, _fogePadrao: W, _cotaDn: Y, _tensaoFase: Ua, _linhasResumo: ma };
Lb._janela = { janelaCasa: xb, svgNaJanela: Bb };
a.ElePranchaRef = Lb;
if (typeof module !== "undefined" && module.exports) module.exports = Lb;
})(typeof window !== "undefined" ? window : this);
