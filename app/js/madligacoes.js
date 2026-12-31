/*RA:aac5e69cc4e1aa8e6353caa9d76adb52:ed6cc2544ae82e348611679a0c37347f*/
(function (a) {
"use strict";
function b(Y) { for (var Z = 1; Z < arguments.length; Z++) for (var _ in arguments[Z]) if (Object.prototype.hasOwnProperty.call(arguments[Z], _)) Y[_] = arguments[Z][_]; return Y; }
function c(Y, Z) { return (Z == null ? Y.toFixed(2) : Y.toFixed(Z)).replace(".", ","); }
function d(Y, Z) { var _ = Math.pow(10, Z); return Math.round(Y * _) / _; }
var e = {
"WT-T-8,2": {
d_mm: 8.2, fonte: "SFS WT-T, ETA-12/0063 (catálogo transcrito na R01) — conferir a ETA para outra obra",
RaxK_cruzado150: 14.2,
lefRef: 150,
RaxK_190: 12.37,
FtK_aco: 17.1
}
};
var f = { kmod: 0.72, gLig: 1.4, rhok: 385, fu: 500, fy: 250, gamaA1: 1.1, gamaRax: 1.4, gamaFtAco: 1.25, d: 0.016, dBase: null, kmod1: null, kmod2: null, pinoTipo: "ajustado", k90Tipo: "conifera" };
function g(Y) {
var Z = {}; Object.keys(f).forEach(function (_) { Z[_] = Y && Y[_] != null ? Y[_] : f[_]; });
if (Z.kmod1 != null && Z.kmod2 != null) { Z.kmod1Ef = Math.min(Z.kmod1, 1); Z.kmod = Z.kmod1Ef * Z.kmod2; }
return Z;
}
var h = {
gLig: { item: "7.1.2", pagina: "49 (PDF 61)", texto: "R_d = k_mod1·k_mod2·R_k/γ_lig, γ_lig = 1,4; conector de aço: k_mod1 ≤ 1" },
tab14: { item: "7.1.10, Tabela 14", pagina: "53 (PDF 65)", texto: "espaçamentos de pinos metálicos (parafusos passantes, rosca soberba, ajustados / pinos lisos)" },
embutimento: { item: "6.2.5", pagina: "18 (PDF 30)", texto: "f_e0,k = 0,082·(1 − 0,01d)·ρk; f_eα,k = f_e0,k/(k90·sen²α + cos²α); k90 = 1,35 (conífera) / 1,30 (LVL) / 0,90 (folhosa) + 0,015d" },
myRk: { item: "7.1.4", pagina: "50 (PDF 62)", texto: "M_y,Rk = 0,3·f_u,k·d^2,6" },
tab18: { item: "7.2, Tabela 18", pagina: "58–59 (PDF 70–71)", texto: "madeira–madeira, uma seção de corte, 6 modos" },
tab19: { item: "7.2, Tabela 19", pagina: "59–60 (PDF 71–72)", texto: "madeira–madeira, duas seções de corte, 4 modos" },
aco73: { item: "7.3", pagina: "61–63 (PDF 73–75)", texto: "madeira–aço: chapa fina t ≤ 0,5d, grossa t ≥ d, interpolação entre as duas" },
diametro72: { item: "7.2 (a)–(f)", pagina: "56–57 (PDF 68–69)", texto: "d do parafuso ≤ metade da menor espessura de madeira; ponta do parafuso de rosca ≥ 6d" },
kser: { item: "7.1.12, Tabela 17", pagina: "55–56 (PDF 67–68)", texto: "K_ser = ρ_med^1,5·d/23 (N/mm por seção de corte); madeira–aço o dobro; K_u = (2/3)·K_ser" },
tab6: { item: "6.2.4, Tabela 6; 6.3.3", pagina: "17 e 20 (PDF 29 e 32)", texto: "α_n pela extensão carregada; f_c90,d ≤ 0,25·f_c0,d·α_n" },
pino9: { item: "7.1.9", pagina: "51 (PDF 63)", texto: "rosca soberba d ≥ 9,5 mm e f_y,k ≥ 250 MPa; parafuso passante d ≥ 9,5 mm" },
f90: { item: "7.1.1", pagina: "48 (PDF 60)", texto: "F_90,Rk = 14·b·√(h_e/(1 − h_e/h))" },
exemplarLicenciado: false
};
function i(Y, Z) { return 0.082 * (1 - 0.01 * Y * 1000) * Z; }
function j(Y, Z) { var _ = Z === "folhosa" ? 0.90 : Z === "lvl" ? 1.30 : 1.35; return _ + 0.015 * Y * 1000; }
function k(Y, Z, _, $) { var aa = j(Y, $); return i(Y, _) / (aa * Math.pow(Math.sin(Z), 2) + Math.pow(Math.cos(Z), 2)); }
function l(Y, Z) { return 0.3 * Z * Math.pow(Y * 1000, 2.6); }
function m(Y, Z, _, $, aa, ba) {
var ca = k(Y, _, $, ba), da = Y * 1000, ea = Z * 1000, fa = l(Y, aa);
var ga = [ca * ea * da, ca * ea * da * (Math.sqrt(2 + 4 * fa / (ca * da * ea * ea)) - 1), 2.3 * Math.sqrt(fa * ca * da)];
return 2 * Math.min(ga[0], ga[1], ga[2]) / 1000;
}
function n(Y, Z) { if (Z == null || Z <= 0.5 * Y + 1e-12) return "fina"; if (Z >= Y - 1e-12) return "grossa"; return "intermediaria"; }
function o(Y, Z, _, $) { var aa = n(Y, Z); if (aa === "fina") return _; if (aa === "grossa") return $; return _ + ($ - _) * (Z - 0.5 * Y) / (0.5 * Y); }
function p(Y, Z, _, $, aa, ba, ca) {
var da = k(Y, _, $, ca), ea = Y * 1000, fa = Z * 1000, ga = l(Y, aa), ha = 0.5 * da * fa * ea;
var ia = Math.min(ha, 1.15 * Math.sqrt(2 * ga * da * ea)), ja = Math.min(ha, 2.3 * Math.sqrt(ga * da * ea));
return 2 * o(Y, ba, ia, ja) / 1000;
}
function q(Y, Z, _, $, aa, ba, ca, da, ea) {
var fa = k(Y, $, ba, ea), ga = k(Y, aa == null ? Math.PI / 2 : aa, ba, ea), ha = Y * 1000, ia = Z * 1000, ja = _ * 1000, ka = l(Y, ca);
if (da) return 2 * Math.min(fa * ia * ha, 1.15 * Math.sqrt(2 * ka * ga * ha)) / 1000;
var la = ga / fa;
var ma = fa * ia * ha, na = 0.5 * ga * ja * ha, oa = 1.05 * fa * ia * ha / (2 + la) * (Math.sqrt(2 * la * (1 + la) + 4 * la * (2 + la) * ka / (fa * ha * ia * ia)) - la);
var pa = 1.15 * Math.sqrt(2 * la / (1 + la)) * Math.sqrt(2 * ka * fa * ha);
return 2 * Math.min(ma, na, oa, pa) / 1000;
}
function r(Y, Z, _, $, aa, ba, ca, da) {
var ea = k(Y, $, ba, da), fa = k(Y, aa == null ? Math.PI / 2 : aa, ba, da), ga = Y * 1000, ha = Z * 1000, ia = _ * 1000, ja = l(Y, ca), ka = fa / ea, la = ia / ha;
var ma = [
["Ia", ea * ha * ga],
["Ib", ea * ia * ga * ka],
["Ic", ea * ha * ga / (1 + ka) * (Math.sqrt(ka + 2 * ka * ka * (1 + la + la * la) + ka * ka * ka * la * la) - ka * (1 + la))],
["IIa", 1.05 * ea * ha * ga / (2 + ka) * (Math.sqrt(2 * ka * (1 + ka) + 4 * ka * (2 + ka) * ja / (ea * ga * ha * ha)) - ka)],
["IIb", 1.05 * ea * ia * ga / (1 + 2 * ka) * (Math.sqrt(2 * ka * ka * (1 + ka) + 4 * ka * (1 + 2 * ka) * ja / (ea * ga * ia * ia)) - ka)],
["III", 1.15 * Math.sqrt(2 * ka / (1 + ka)) * Math.sqrt(2 * ja * ea * ga)]];
var na = ma[0]; ma.forEach(function (oa) { if (oa[1] < na[1]) na = oa; });
return { Rk: na[1] / 1000, modo: na[0], modos: ma.map(function (oa) { return [oa[0], oa[1] / 1000]; }) };
}
function s(Y, Z, _, $, aa, ba, ca) {
var da = k(Y, _, $, ca), ea = Y * 1000, fa = Z * 1000, ga = l(Y, aa);
var ha = Math.min(0.4 * da * fa * ea, 1.15 * Math.sqrt(2 * ga * da * ea));
var ia = Math.min(da * fa * ea, da * fa * ea * (Math.sqrt(2 + 4 * ga / (da * ea * fa * fa)) - 1), 2.3 * Math.sqrt(ga * da * ea));
return o(Y, ba, ha, ia) / 1000;
}
function t(Y, Z, _, $, aa, ba) { return s(Y, Z, _, $, aa, null, ba); }
function u(Y, Z, _) { var $ = 1.2 * Z; return Math.pow($, 1.5) * (Y * 1000) / 23 * (_ ? 2 : 1); }
function v(Y, Z, _, $) { return 2 / 3 * u(Y, Z, _) * ($ || 1); }
function w(Y) {
var Z = Y.As || 245e-6, _ = Y.E || 2e8, $ = Y.lef || 0.22, aa = _ * Z / $, ba = Y.lp - 0.10;
return { n: Y.n, k_kN_m: aa, z_m: ba, lef_m: $, As_m2: Z, E_kN_m2: _, Ktheta: Y.n * aa * ba * ba };
}
function x(Y) { var Z = 0; Y.forEach(function (_) { if (_ && isFinite(_) && _ > 0) Z += 1 / _; }); return Z > 0 ? 1 / Z : null; }
function y(Y, Z, _, $) { var aa = 0, ba, ca, da, ea; for (ba = 0; ba < Y; ba++) for (ca = 0; ca < Z; ca++) { da = Y === 1 ? 0 : -_ + 2 * _ * ba / (Y - 1); ea = (ca - (Z - 1) / 2) * $; aa += da * da + ea * ea; } return aa; }
function z(Y, Z, _) {
var $ = Math.abs(Z) % Math.PI; if ($ > Math.PI / 2) $ = Math.PI - $;
var aa = Math.sin($), ba = Math.cos($), ca = _ === "liso", da = Math.PI - $, ea = Math.max(7 * Y, 0.08), fa;
if (da < 150 * Math.PI / 180 - 1e-12) fa = (1 + 6 * Math.sin(da)) * Y; else fa = 4 * Y;
return {
a1: (ca ? 3 + 3 * ba : 4 + 3 * ba) * Y, a2: (ca ? 3 : 4) * Y, a3t: ea, a3c: fa,
a4t: Math.max((2 + 2 * aa) * Y, 3 * Y), a4c: 3 * Y, tipo: ca ? "liso" : "ajustado",
fonte: "NBR 7190-1:2022, 7.1.10, Tabela 14, p. 53 (impressa; PDF 65) — cópia de consulta, exemplarLicenciado:false; coluna " + (ca ? "pinos lisos" : "parafusos passantes, rosca soberba e ajustados") +
": a1 = (" + (ca ? "3" : "4") + " + 3|cosα|)·d; a2 = " + (ca ? "3" : "4") + "d; a3,t = máx(7d; 80 mm); a3,c = (1 + 6·senβ)·d (β < 150°) ou 4d; a4,t = máx((2 + 2·senα)·d; 3d); a4,c = 3d"
};
}
function A(Y, Z, _, $, aa, ba, ca) {
var da = [], ea, fa;
for (ea = 0; ea < Y; ea++) for (fa = 0; fa < Z; fa++) da.push({ x: Y === 1 ? 0 : -_ + 2 * _ * ea / (Y - 1), z: (fa - (Z - 1) / 2) * $ });
var ga = da.reduce(function (ka, la) { return ka + la.x * la.x + la.z * la.z; }, 0), ha = da.length, ia = { F: 0, alfa: 0 }, ja = [];
da.forEach(function (ka) {
var la = ba / ha + (ga ? aa * ka.x / ga : 0), ma = ca / ha - (ga ? aa * ka.z / ga : 0);
var na = Math.sqrt(ma * ma + la * la), oa = Math.atan2(Math.abs(ma), Math.abs(la));
ja.push({ x: ka.x, z: ka.z, F: na, alfa: oa });
if (na > ia.F) ia = { F: na, alfa: oa };
});
return { F: ia.F, alfa: ia.alfa, n: ha, pinos: ja };
}
function B(Y, Z, _) { return Math.min(1, Math.pow(Y, -0.1) * Math.pow(Z / (13 * _), 0.25)); }
function C(Y, Z, _) {
var $ = Y.pinos.filter(function (ba) { return ba.F > 1e-9; }).map(function (ba) { return { x: ba.x, z: ba.z, F: ba.F, alfa_graus: ba.alfa * 180 / Math.PI, a1: z(Z, ba.alfa, _).a1 }; });
if (!$.length) $ = [{ x: 0, z: 0, F: Y.F, alfa_graus: Y.alfa * 180 / Math.PI, a1: z(Z, Y.alfa, _).a1 }];
var aa = $.reduce(function (ba, ca) { return Math.max(ba, ca.a1); }, 0);
return { max: aa, pinos: $ };
}
function D(Y, Z, _) { return C(Y, Z, _).max; }
function E(Y) {
var Z = g(Y), _ = Y.d, $ = Y.a1 || 5 * _, aa = Y.nrMax || 20, ba, ca, da, ea, fa, ga, ha, ia;
if (Y.nc < 1) return { nome: Y.nome, ok: false, eta: Infinity, d: _, nc: Y.nc, passos: [Y.nome + ": ligação com menos de 2 pinos é proibida (NBR 7190-1:2022, 7.1.1, p. 48)."] };
if (Y.tMadeira != null && _ > Y.tMadeira / 2 + 1e-9) {
var ja = _ / (Y.tMadeira / 2);
return { nome: Y.nome, ok: false, eta: ja, d: _, nc: Y.nc, nr: 0, n: 0, comprimento: 0, diametro: { d_mm: _ * 1000, t_mm: Y.tMadeira * 1000, eta: ja },
passos: [Y.nome + ": RECUSADA — d = " + c(_ * 1000, 0) + " mm > t/2 = " + c(Y.tMadeira * 500, 1) + " mm (menor espessura de madeira " + c(Y.tMadeira * 1000, 0) + " mm; NBR 7190-1:2022, 7.2 (a), p. 56): usar pino menor ou peça mais espessa."] };
}
for (ba = Math.max(2, Y.nrMin || 2); ba <= aa; ba++) {
ga = $; ca = A(Y.nc, ba, Y.a, ga, Y.Mfun ? Y.Mfun(ba, ga) : Y.M, Y.N, Y.H);
for (ha = 0; ha < 6; ha++) {
ia = D(ca, _, Z.pinoTipo);
if (ga >= ia - 1e-9) break;
ga = ia; ca = A(Y.nc, ba, Y.a, ga, Y.Mfun ? Y.Mfun(ba, ga) : Y.M, Y.N, Y.H);
}
da = B(ba, ga, _); ea = da + (1 - da) * ca.alfa / (Math.PI / 2);
fa = Y.cap(ca.alfa) * Z.kmod / Z.gLig * ea;
if (ca.F <= fa) {
var ka = z(_, ca.alfa, Z.pinoTipo), la = Math.max(ka.a3t, ka.a3c), ma = ca.F / fa, na = C(ca, _, Z.pinoTipo);
ca.pinos.forEach(function (oa) { if (oa.F > 1e-9) la = Math.max(la, z(_, oa.alfa, Z.pinoTipo).a3c); });
return { nome: Y.nome, ok: true, d: _, nc: Y.nc, nr: ba, n: ca.n, a1: ga, a3: la, comprimento: (ba - 1) * ga + 2 * la, Fmax: ca.F, Rd: fa, eta: ma, alfa: ca.alfa, nef: ea, a1min: Math.max(ka.a1, na.max), a1PorPino: na, espacamentos: ka, centroGrupo: { nc: Y.nc, a: Y.a },
passos: [Y.nome + ": " + Y.nc + " colunas × " + ba + " linhas = " + ca.n + " pinos Ø" + c(_ * 1000, 0) + " (a1 = " + c(ga * 1000, 0) + " mm ≥ máx. dos pinos de (4 + 3|cosα|)d = " + c(na.max * 1000, 0) + " mm [pino mais carregado: " + c(ka.a1 * 1000, 0) + " mm; cada pino pelo seu ângulo], a3 = " + c(la * 1000, 0) + " mm; Tab. 14, p. 53 impr.).",
"Pino mais carregado: F = " + c(ca.F) + " kN a " + c(ca.alfa * 180 / Math.PI, 0) + "° da fibra (momento polar + N + H).",
"Rd = Rk·kmod/γ·n_ef = " + c(Y.cap(ca.alfa)) + " × " + c(Z.kmod, 2) + " / " + c(Z.gLig, 1) + " × " + c(ea, 3) + " = " + c(fa) + " kN → η = " + c(ma, 3) + "."] };
}
}
return { nome: Y.nome, ok: false, eta: Infinity, d: _, nc: Y.nc, nrMax: aa, passos: [Y.nome + ": SEM SOLUÇÃO até " + aa + " linhas."] };
}
function F(Y) {
var Z = g(Y), _ = Y.t * Y.hp * Y.hp / 4 * Z.fy * 1e3 / Z.gamaA1, $ = Y.M / _;
return { Mpl_Rd: _, eta: $, ok: $ <= 1 + 1e-9, t_mm: Math.round(Y.t * 1000), largura_mm: Math.round(Y.hp * 1000),
passos: ["Chapa " + c(Y.t * 1000, 0) + " mm × " + c(Y.hp * 1000, 0) + " mm: Mpl,Rd = t·h²/4·fy/γa1 = " + c(_) + " kN·m ≥ M = " + c(Y.M) + " kN·m → η = " + c($, 3) + " (NBR 8800 / EN 1993)."] };
}
function G(Y, Z, _) { return 0.9 * Y * Z / (_ || 1.25) / 1000; }
function H(Y, Z, _) { return 0.4 * Z * Y / (_ || 1.35) / 1000; }
var I = "Aço da placa de base com qualidade Z (EN 10164) — placa de 25 mm ou mais com solda de penetração total: a solda traciona a placa na espessura (arrancamento lamelar); a classe Z (EN 10164) fica a definir com o responsável técnico.";
function J(Y) {
var Z = g(Y), _ = Y.FtRd, $ = Y.FvRd || H(700, 314.16), aa = Y.lp, ba = aa - 0.10, ca = Y.M / ba + Y.Ntracao / 2, da = Math.max(ca, 0), ea = Y.H || 0, fa = Y.chumbExtra || 0;
var ga, ha = Math.max(2, Math.ceil(da / _)), ia, ja, ka, la = 0;
for (ga = ha; ga <= 12; ga++) { ia = 2 * ga + fa; ja = da / ga; ka = ea / ia; la = ja / _ + ka / $; ha = ga; if (la <= 1) break; }
ia = 2 * ha + fa; ja = da / ha; ka = ea / ia;
var ma = Y.tChapa || 0.016, na = ba / 2 - ma / 2, oa = Math.min(2 * na, aa / ha), pa = aa / 2 - ma / 2;
var qa = Y.Ncompressao || 0, ra = Y.Ntracao || 0, sa = Y.M || 0, ta = Y.blocoMm != null ? Y.blocoMm / 1000 : 0.05, ua = qa > 0 ? sa / qa : Infinity;
var va = qa > 0 && ua <= aa / 6 + 1e-12, wa = 0, xa, ya, za, Aa = 0;
function Ba(eb) { return { sig: eb / (ta * aa), Mc: eb / aa * (pa - ta / 2) }; }
if (va) { wa = qa / (aa * aa); xa = wa + 6 * sa / (aa * aa * aa); ya = wa * pa * pa / 2 + (xa - wa) * pa * pa / 3; za = "elastico"; }
else { Aa = sa / ba + qa / 2; var Ca = Ba(Aa); xa = Ca.sig; ya = Ca.Mc; za = "bloco"; }
if (ra > 0 || (va && ra > 0)) { var Da = Math.max(sa / ba - ra / 2, 0), Ea = Ba(Da); if (Ea.Mc > ya) { ya = Ea.Mc; za = za + "+bloco-tracao"; } if (Ea.sig > xa) { xa = Ea.sig; Aa = Math.max(Aa, Da); } }
var Fa = [25, 32, 38, 50].filter(function (eb) { return eb >= (Y.espessura_mm || 25); }), Ga = null, Ha;
for (Ha = 0; Ha < Fa.length; Ha++) {
var Ia = Fa[Ha] / 1000, Ja = oa * Ia * Ia / 4 * Z.fy * 1e3 / Z.gamaA1, Ka = Ia * Ia / 4 * Z.fy * 1e3 / Z.gamaA1;
Ga = { espessura_mm: Fa[Ha], M_tracao: ja * na, MRd_tracao: Ja, eta_tracao: ja * na / Ja, M_compressao_por_m: ya, MRd_compressao_por_m: Ka, eta_compressao: ya / Ka, modo_compressao: za, C_bloco_kN: Aa, bloco_mm: ta * 1000, m_mm: na * 1000, bef_mm: oa * 1000, sigma_c_kPa: xa };
Ga.eta = Math.max(Ga.eta_tracao, Ga.eta_compressao); Ga.ok = Ga.eta <= 1 + 1e-9;
if (Ga.ok) break;
}
var La = Y.hpChapa || (aa - 0.10), Ma = Y.nChapas || 2, Na = Y.MchapaSolda != null ? Y.MchapaSolda : Y.M, Oa = Y.fw || 415, Pa = Y.gamaW || 1.35, Qa = 0.6 * Oa / Pa * 1e3, Ra = null, Sa = Math.max(Y.Ntracao || 0, Y.Ncompressao || 0), Ta = [6, 8, 10, 12].filter(function (eb) { return eb >= (Y.mwMin_mm || 6); });
for (Ha = 0; Ha < Ta.length; Ha++) {
var Ua = 0.707 * Ta[Ha] / 1000, Va = 2 * Ua * La, Wa = 2 * Ua * La * La / 6, Xa = Na / Wa, Ya = Sa / (Ma * Va), Za = ea / (Ma * Va), _a = Math.sqrt(Math.pow(Xa + Ya, 2) + Za * Za);
Ra = { mw_mm: Ta[Ha], fw: Oa, gamaW: Pa, fd_kPa: Qa, tensao_kPa: _a, eta: _a / Qa, ok: _a / Qa <= 1 + 1e-9, hp_mm: La * 1000, nChapas: Ma };
if (Ra.ok) break;
}
if (!Ra.ok) {
var $a = Z.fy * 1e3 / Z.gamaA1, ab = ma * La * La / 4 * $a, bb = Na / ab + Sa / (Ma * ma * La * $a) + ea / (Ma * 0.6 * ma * La * $a);
Ra = { tipo: "penetracao-total", mw_mm: null, fw: Oa, eta: bb, ok: bb <= 1 + 1e-9, hp_mm: La * 1000, nChapas: Ma, nota: "filete de 12 mm reprovou (η = " + c(Ra.eta, 2) + "); exige solda de PENETRAÇÃO TOTAL com controle e soldador qualificado (NBR 8800 6.2.5: resistência do metal-base)" };
}
var cb = Math.max(la, Ga.eta, Ra.eta), db = la <= 1 + 1e-9 && Ga.ok && Ra.ok;
return { dimensoes_mm: [Math.round(aa * 1000), Math.round(aa * 1000)], espessura_mm: Ga.espessura_mm, Tlado_d: ca, porLado: ha, Ft_Rd: _, Fv_Rd: $, total: ia, flexao: Ga, solda: Ra,
chumbadoresVerif: { tracao_por_chumbador: ja, cortante_por_chumbador: ka, eta_tracao: ja / _, eta_cortante: ka / $, eta: la, ok: la <= 1 + 1e-9 },
eta: cb, ok: db, pressao_max_kPa: xa,
notaAcoZ: (Ga.espessura_mm >= 25 && Ra.tipo === "penetracao-total") ? I : null,
verificacoes: [{ nome: "chumbadores", eta: la, ok: la <= 1 + 1e-9 }, { nome: "placa-flexao", eta: Ga.eta, ok: Ga.ok }, { nome: "placa-solda", eta: Ra.eta, ok: Ra.ok }],
fonte: "NBR 8800:2008 (5.4 flexão, 6.2.5 solda de filete, 6.3.3 parafusos/chumbadores) e EN 1993-1-8 — fonte secundária, conferir no PDF; lever arm, largura efetiva e distribuição de tensões são ADOÇÕES conservadoras declaradas acima",
passos: ["Placa " + c(aa * 1000, 0) + " mm; braço z = lp − 100 mm = " + c(ba * 1000, 0) + " mm; tração por lado = M/z + N/2 = " + c(ca) + " kN; " + ha + " chumbadores por lado (" + ia + " no total): tração " + c(ja) + " kN/Ft,Rd " + c(_) + " kN + cortante " + c(ka) + " kN/Fv,Rd " + c($) + " kN → η = " + c(la, 3) + " (interação linear).",
"Flexão da placa " + Ga.espessura_mm + " mm: tração M = " + c(Ga.M_tracao) + " kN·m (m = " + c(na * 1000, 0) + " mm, b_ef = " + c(oa * 1000, 0) + " mm) ≤ " + c(Ga.MRd_tracao) + " → η = " + c(Ga.eta_tracao, 3) + "; compressão (" + (za.indexOf("bloco") >= 0 ? "bloco de " + c(ta * 1000, 0) + " mm, C = " + c(Aa) + " kN" : "tensão elástica") + ", pico " + c(xa, 0) + " kPa) η = " + c(Ga.eta_compressao, 3) + ".",
Ra.tipo === "penetracao-total" ? "Solda chapa–placa: filete reprovou → PENETRAÇÃO TOTAL, η = " + c(Ra.eta, 3) + " (resistência do metal-base da chapa)." : "Solda chapa–placa: filete " + Ra.mw_mm + " mm (garganta " + c(0.707 * Ra.mw_mm, 1) + " mm), tensão " + c(Ra.tensao_kPa / 1000, 1) + " MPa ≤ 0,6·fw/γw = " + c(Qa / 1000, 1) + " MPa → η = " + c(Ra.eta, 3) + "."] };
}
function K(Y) {
var Z = g(Y), _ = Math.min(Y.lefA == null ? Y.lefRef : Y.lefA, Y.lefB == null ? Y.lefRef : Y.lefB), $ = Y.Rk_ref * _ / Y.lefRef;
return { lef: _, Rk: $, Rd: $ * Z.kmod / (Y.gama || Z.gamaRax) };
}
function L(Y) {
var Z = (Y.anguloGraus == null ? 45 : Y.anguloGraus) * Math.PI / 180, _ = Y.F / (Y.n * Math.cos(Z)), $ = _ / Y.Rax_d;
return { axial: _, eta: $, ok: $ <= 1 + 1e-9, passos: ["Axial por parafuso = F/(n·cosθ) = " + c(Y.F) + "/(" + Y.n + "·" + c(Math.cos(Z), 3) + ") = " + c(_) + " kN ≤ Rax,d = " + c(Y.Rax_d) + " kN → η = " + c($, 3) + "."] };
}
function M(Y) {
var Z = Y.he_h, _ = (1 - 3 * Z * Z + 2 * Math.pow(Z, 3)) * Y.F, $ = Math.ceil(_ / Y.Rax_d), aa = Math.max(Y.minimo || 2, $);
return { parafusos: aa, he_h: Z, Ft90_d: _, Rax_d: Y.Rax_d, eta: _ / (aa * Y.Rax_d), ok: aa * Y.Rax_d >= _ - 1e-9,
passos: ["Ft,90 = (1 − 3α² + 2α³)·F com α = he/h = " + c(Z, 2) + ": " + c(_) + " kN; Rax,d = " + c(Y.Rax_d) + " kN → " + $ + " parafusos" + (aa > $ ? " (mínimo adotado " + aa + ")" : "") + "."] };
}
function N(Y, Z, _) { var $ = Math.min(Z, 0.95 * _); return 14 * Y * 1000 * Math.sqrt($ * 1000 / (1 - $ / _)) / 1000; }
function O(Y) {
var Z = g(Y.cfg), _ = Y.d || Z.d, $ = Y.nMax || 14, aa = Math.abs(Y.Vy || 0), ba = Math.abs(Y.Vz || 0), ca = Math.abs(Y.N || 0), da, ea = null;
var fa = Math.atan2(ba, aa), ga = Y.tChapa != null ? Y.tChapa : 0.008, ha = Math.max(5 * _, z(_, fa, Z.pinoTipo).a1);
var ia = s(_, Y.Vb, fa, Z.rhok, Z.fu, ga, Z.k90Tipo);
if (_ > Y.Vb / 2 + 1e-9) return { n: 0, eta: _ / (Y.Vb / 2), eta_corte: Infinity, eta_axial: 0, eta_F90: 0, ok: false, avisos: [], diametro: { d_mm: _ * 1000, t_mm: Y.Vb * 1000 },
passos: ["Verga → V: RECUSADA — d = " + c(_ * 1000, 0) + " mm > t/2 = " + c(Y.Vb * 500, 1) + " mm da V (NBR 7190-1:2022, 7.2 (a), p. 56)."] };
var ja = (Y.arruela && Y.arruela.lado) || 3 * _, ka = (Y.arruela && Y.arruela.fator != null) ? Y.arruela.fator : 3, la = _ * 1000;
var ma = Math.pow(ja * 1000, 2) - Math.PI * Math.pow(la + 1, 2) / 4, na = Math.PI * la * la / 4 * 0.78;
var oa = Math.min(0.9 * Z.fu * na / 1000, ka * (Y.fc90k || 2.5) * ma / 1000), pa = Math.min(0.9 * Z.fu * na / 1000 / Z.gamaFtAco, oa * Z.kmod / Z.gLig);
var qa = Y.zPino, ra = Math.min(qa, Y.hV - qa), sa = N(Y.Vb, ra, Y.hV), ta = sa * Z.kmod / Z.gLig, ua = ba / ta, va = "direto", wa = null, xa = [];
if (ua > 1 && Y.zMax != null && Y.zMax > qa) {
for (var ya = qa; ya <= Math.min(Y.zMax, Y.hV / 2) + 1e-9; ya += 0.01) {
ra = Math.min(ya, Y.hV - ya); sa = N(Y.Vb, ra, Y.hV); ta = sa * Z.kmod / Z.gLig; ua = ba / ta; qa = ya;
if (ua <= 1) { va = "afastamento"; xa.push("N2: fendilhamento da V (EN 8.1.4) reprovou com a fila a " + c(Y.zPino * 1000, 0) + " mm da face de baixo; fila subida para " + c(ya * 1000, 0) + " mm (he = " + c(ra * 1000, 0) + " mm) — a chapa em T precisa de aba mais alta."); break; }
}
}
if (ua > 1 && va === "direto") {
var za = Math.min(0.95, ra / Y.hV), Aa = (1 - 3 * za * za + 2 * Math.pow(za, 3)) * ba;
if (Y.RaxReforco > 0 && Math.ceil(Aa / Y.RaxReforco) <= 12) {
var Ba = Math.max(2, Math.ceil(Aa / Y.RaxReforco)); va = "reforco"; wa = { parafusos: Ba, Ft90_d: Aa, he_h: za, Rax_d: Y.RaxReforco, eta: Aa / (Ba * Y.RaxReforco) };
xa.push("N2: fendilhamento da V (EN 8.1.4) reprova (η = " + c(ua, 2) + ") e não melhora com mais parafusos — adotado REFORÇO: " + Ba + " parafusos de rosca total ⊥ à fibra da V, Ft,90 = " + c(Aa) + " kN (he/h = " + c(za, 2) + ").");
ua = wa.eta;
} else {
va = "recusa";
xa.push("N2: fendilhamento da V (EN 8.1.4) reprova (η = " + c(ua, 2) + ") e não melhora com mais parafusos: SOLUÇÃO RECUSADA — subir a fila de parafusos (informar zMax), pôr reforço de rosca total ⊥ à fibra da V (informar RaxReforco) ou aumentar a largura da verga/da V.");
}
}
for (da = 2; da <= $; da++) {
var Ca = Math.sqrt(aa * aa + ba * ba) / da, Da = B(da, ha, _), Ea = Da + (1 - Da) * fa / (Math.PI / 2), Fa = ia * Z.kmod / Z.gLig * Ea;
var Ga = Ca / Fa, Ha = ca / da / pa, Ia = Ga + Ha;
ea = { n: da, a1: ha, a2: z(_, fa, Z.pinoTipo).a2, a1min: z(_, fa, Z.pinoTipo).a1, tChapa_mm: ga * 1000, classeChapa: n(_, ga), eta: Math.max(Ia, ua), eta_corte: Ga, eta_axial: Ha, eta_F90: ua, Rk: ia, Rd: Fa, FaxD: pa, F90d: ta, he: ra, zPino: qa, alfa: fa, nef: Ea, modoF90: va, reforcoF90: wa, avisos: xa, ok: Ia <= 1 && ua <= 1 };
if (Ia <= 1) break;
}
ea.ok = ea.eta_corte + ea.eta_axial <= 1 && ua <= 1;
ea.passos = ["Verga → V: chapa em T inox numa face da V; " + ea.n + " parafusos passantes Ø" + c(_ * 1000, 0) + " em corte SIMPLES (NBR 7190-1:2022, 7.3 (a)(b), p. 63 impr.; chapa " + n(_, ga) + "): Rk = mín(0,4·fh·t·d ; 1,15·√(2·My·fh·d)) = " + c(ia) + " kN a " + c(fa * 180 / Math.PI, 0) + "° da fibra da V (Vy ∥ " + c(aa) + " kN, Vz ⊥ " + c(ba) + " kN).",
"Corte: F = " + c(Math.sqrt(aa * aa + ba * ba) / ea.n) + " kN/parafuso ≤ Rd = Rk·kmod/γ·n_ef = " + c(ea.Rd) + " kN → η = " + c(ea.eta_corte, 3) + ". Tração axial (N = " + c(ca) + " kN) com arruela " + c(ja * 1000, 0) + " mm: Fax,Rd = " + c(pa) + " kN → η = " + c(ea.eta_axial, 3) + " (interação linear: " + c(ea.eta_corte + ea.eta_axial, 3) + ").",
"Fendilhamento (EN 8.1.4): F90,Rk = 14·b·√(he/(1 − he/h)) com he = " + c(ra * 1000, 0) + " mm, h = " + c(Y.hV * 1000, 0) + " mm → F90,Rd = " + c(ta) + " kN; Vz = " + c(ba) + " kN → η = " + c(ua, 3) + (va === "reforco" ? " (com reforço de rosca total)" : va === "afastamento" ? " (fila subida)" : va === "recusa" ? " — RECUSADO" : "") + "."].concat(xa);
return ea;
}
function P(Y) {
var Z = [[1, 2.0], [2, 1.7], [3, 1.55], [4, 1.4], [5, 1.3], [7.5, 1.15], [10, 1.1], [15, 1.0]], _;
if (Y >= 15) return 1; if (Y <= 1) return 2;
for (_ = 1; _ < Z.length; _++) if (Y <= Z[_][0]) return Z[_ - 1][1] + (Z[_][1] - Z[_ - 1][1]) * (Y - Z[_ - 1][0]) / (Z[_][0] - Z[_ - 1][0]);
return 1;
}
function Q(Y, Z, _, $, aa, ba, ca) {
var da = 2 * v($, aa.rhok, true), ea = {}, fa = null, ga;
if (!ba) {
if (Y.base && Y.base.ok && Y.base.nr) { var ha = y(Y.base.nc, Y.base.nr, Y.base.centroGrupo.a, Y.base.a1); ea.cruz = da * ha; fa = ea.cruz; ga = "cruz: Kθ = Ku·Σr² de UMA chapa (n = " + Y.base.n + " pinos, Σr² = " + c(ha, 3) + " m²), igual nas duas direções"; Y.base.somaR2 = ha; }
} else {
var ia = Y.base && Y.base.casos && Y.base.casos[0], ja = Y.base && Y.base.casos && Y.base.casos[1], ka = _ + Z.b;
if (ia && ia.ok && ja && ja.ok) {
var la = y(ja.nc, ja.nr, ja.centroGrupo.a, ja.a1); ea.plano = 2 * da * la; ea.binario = ia.n * da * ka * ka / 2; fa = Math.min(ea.plano, ea.binario);
ga = "garfo: mín(plano da peça = 2·Ku·Σr² = " + c(ea.plano, 0) + "; binário entre as peças = n·Ku·braço²/2 = " + c(ea.binario, 0) + ") kN·m/rad";
}
}
ca = ca || {};
var ma = fa, na = ca.Kch ? ca.Kch.Ktheta : null, oa = ca.Kfund || null;
if (ma != null) fa = x([ma, na, oa]);
return { Ktheta: fa, KthetaPinos: ma, KthetaChumbadores: na, KthetaFundacao: oa, semFundacao: !oa, chumbadores: ca.Kch || null, Kser_pino_kN_m: 2 * u($, aa.rhok, true), Ku_pino_kN_m: da, direcoes: ea, nota: (ga || "base sem solução: Kθ indisponível") + (ma != null && na ? "; em série com os chumbadores (Kθ,chumb = n·E·As/L_ef·z² = " + c(na, 0) + ") → Kθ = " + c(fa, 0) : ""), fonte: h.kser,
declarado: "M2: Kθ = pinos (escorregamento, K_ser da 7190-1, 7.1.12) EM SÉRIE com os chumbadores (deformação axial, L_ef adotado " + c((na ? ca.Kch.lef_m : 0.22) * 1000, 0) + " mm)" + (oa ? " e com a fundação informada (" + c(oa, 0) + " kN·m/rad)" : "; NÃO inclui a flexão da placa nem a fundação (rígidas) — Kθ SEM A FUNDAÇÃO, por cima da real: informar `KthetaFundacao` (kN·m/rad)") + "." };
}
function R(Y) {
var Z = g(Y.cfg), _ = Z.d, $ = Y.secoes.P, aa = Y.secoes.V.b, ba = e[Y.parafuso || "WT-T-8,2"], ca = Y.dims || {}, da = [];
var ea = Y.hVmin ? Math.min(ba.lefRef, Y.hVmin * 1000 / 2) : ba.lefRef;
var fa = Math.cos(Math.PI / 4), ga = Y.hT ? Math.min(ba.lefRef, Y.hT * 1000 * fa) : ba.lefRef, ha = Y.hVmin ? Math.min(ba.lefRef, Y.hVmin * 1000 * fa) : ba.lefRef;
var ia = K({ Rk_ref: ba.RaxK_cruzado150, lefRef: ba.lefRef, lefA: ga, lefB: ha, kmod: Z.kmod }).Rd;
var ja = K({ Rk_ref: ba.RaxK_cruzado150, lefRef: ba.lefRef, lefA: ea, lefB: ea, kmod: Z.kmod }).Rd;
var ka = Math.min(ba.RaxK_190 * Z.kmod / Z.gamaRax, ba.FtK_aco / 1.1);
var la = G(700, 245, 1.25);
var ma = Z.k90Tipo, na = function (dc, ec, fc) { return function (gc) { return ec ? p(_, dc, gc, Z.rhok, Z.fu, fc, ma) : m(_, dc, gc, Z.rhok, Z.fu, ma); }; };
var oa = z(_, Math.PI / 2, Z.pinoTipo).a2;
if (Y.cfg && Y.cfg.mmSimplificado) da.push("R05: cfg.mmSimplificado LIGADO — madeira–madeira pela forma simplificada da R02, que NÃO existe na NBR 7190-1:2022 e dá até 5 % a mais que a Tabela 19 a 90°; usar só para reproduzir a R02.");
var pa = Object.keys(Y.reacoes).map(function (dc) { return Y.reacoes[dc]; }), qa = Y.lig;
var ra = Math.max.apply(null, pa.map(function (dc) { return dc.Mmax; })), sa = Math.max.apply(null, pa.map(function (dc) { return -dc.Nmin; }));
var ta = Math.max.apply(null, pa.map(function (dc) { return dc.Nmax; })), ua = Math.max.apply(null, pa.map(function (dc) { return dc.Hmax; }));
var va = qa.pilarTopo.Tmax, wa = qa.pilarTopo.Hmax;
var xa = Object.keys(Y.reacoesReais || Y.reacoes).map(function (dc) { return (Y.reacoesReais || Y.reacoes)[dc]; }), ya = Y.ligReal || qa;
var za = Math.max.apply(null, xa.map(function (dc) { return dc.Mmax; })), Aa = Math.max.apply(null, xa.map(function (dc) { return -dc.Nmin; }));
var Ba = Math.max.apply(null, xa.map(function (dc) { return dc.Nmax; })), Ca = Math.max.apply(null, xa.map(function (dc) { return dc.Hmax; })), Da = ya.pilarTopo.Tmax, Ea = ya.pilarTopo.Hmax;
var Fa = { esforcos: { base: { M: za, Ntracao: Aa, Ncompressao: Ba, H: Ca }, baseEq: { M: ra, Ntracao: sa, Ncompressao: ta, H: ua }, topo: { Ntracao: Da, H: Ea }, topoEq: { Ntracao: va, H: wa },
nota: "N3: base/topo = esforço REAL de cálculo (vai ao aço e à fundação); baseEq/topoEq e tercaV…verga = equivalentes F·kmodRef/kmod (só para madeira e pinos)", tercaV: qa.tercaV, escora: qa.escora, bloqueador: qa.bloqueador, verga: qa.verga, fita: Y.fitaNmax },
cfg: { kmod: Z.kmod, rhok: Z.rhok, gLig: Z.gLig }, avisos: da };
var Ga = 0.016, Ha = 0.018, Ia = $.forma === "duplo", Ja, Ka = 0.05;
var La = Ia ? 2 * $.b + aa + 0.12 : ($.forma === "quadrado" ? $.b : $.d) + 0.12;
var Ma = J({ lp: La, M: za, Ntracao: Aa, Ncompressao: Ba, H: Ca, FtRd: la, FvRd: H(700, 314.16), chumbExtra: Ia ? 2 : 0, espessura_mm: 25, tChapa: Ia ? 0.012 : Ga, hpChapa: La - 0.10, nChapas: Ia ? 4 : 2, MchapaSolda: za, fy: Z.fy, gamaA1: Z.gamaA1 });
var Na = { Kch: w({ n: Ma.porLado, lp: La, lef: Y.chumbLef }), Kfund: Y.KthetaFundacao || null };
if (!Ia) {
var Oa = $.forma === "quadrado" ? $.b : $.d * 0.85, Pa = (Oa - Ha) / 2;
var Qa = Z.dBase || _, Ra = Oa / 2 - 4 * _;
Ja = Oa / 2 - 4 * Qa;
var Sa = 4 * Qa, Ta = Ja - Ha / 2, Ua = Ja <= 0 ? Infinity : Math.max(Sa / Ta, (z(Qa, Math.PI / 2, Z.pinoTipo).a2) / (2 * Ja));
if (Ja <= 0 || Ta <= 0) Ua = Infinity;
if (Ja > 0) {
var Va = 2, Wa = 2 * v(Qa, Z.rhok, true), Xa = false;
for (;;) {
Fa.base = E({ nome: "base: chapa em cruz 16 mm + pinos Ø" + Math.round(Qa * 1000) + " inox (por chapa)", cap: (Qa === _ ? na(Pa) : function (dc) { return m(Qa, Pa, dc, Z.rhok, Z.fu, ma); }), nc: 2, a: Ja, d: Qa, M: ra, N: sa / 2, H: ua, nrMax: 24, kmod: Z.kmod, gLig: Z.gLig, pinoTipo: Z.pinoTipo, tMadeira: Pa, nrMin: Va });
if (!Fa.base.ok || !Y.KthetaMin || x([Wa * y(Fa.base.nc, Fa.base.nr, Ja, Fa.base.a1), Na.Kch.Ktheta, Na.Kfund]) >= Y.KthetaMin - 1e-9 || Fa.base.nr >= 24) break;
Va = Fa.base.nr + 1; Xa = true;
}
var Ya = Fa.base.ok && Fa.base.nr ? x([Wa * y(Fa.base.nc, Fa.base.nr, Ja, Fa.base.a1), Na.Kch.Ktheta, Na.Kfund]) : null;
if (Fa.base.ok && Y.KthetaMin && Ya != null && Ya < Y.KthetaMin - 1e-9) { Fa.base.rigidezMinimaNaoAtingida = true; Fa.base.passos.push("N6/B2: Kθ = " + c(Ya, 0) + " kN·m/rad NÃO atinge o mínimo " + c(Y.KthetaMin, 0) + " kN·m/rad (β ≤ 3) nem com " + Fa.base.nr + " linhas — limitado pelos chumbadores/fundação em série; reforçar a ancoragem ou aumentar o pilar."); da.push("N6/B2: a rigidez mínima da base (" + c(Y.KthetaMin, 0) + " kN·m/rad, β ≤ 3) NÃO foi atingida (Kθ = " + c(Ya, 0) + "): o pilar fica com β > 3 (aviso M7)."); }
else if (Xa && Fa.base.ok) { Fa.base.porRigidez = true; Fa.base.passos.push("N6: grupo aumentado para " + Fa.base.nr + " linhas por RIGIDEZ: Kθ (pinos em série com os chumbadores) ≥ " + c(Y.KthetaMin, 0) + " kN·m/rad (pilar com β ≤ 3; abaixo disso a base é mole, aviso M7)."); }
} else {
Fa.base = { nome: "base: chapa em cruz — RECUSADA (lado do pilar pequeno demais)", ok: false, eta: Infinity, n: 0, nr: 0, comprimento: 0, passos: [] };
}
Fa.base.cruz = { a: Ja, distFenda: Ta, a4t_min: Sa, a2_min: z(Qa, Math.PI / 2, Z.pinoTipo).a2, eta: Ua, ok: Ua <= 1 + 1e-9,
passos: ["Base em cruz (pinos Ø" + Math.round(Qa * 1000) + "): pino a " + c(Ta * 1000, 0) + " mm da fenda da outra chapa (a − 9 mm), mínimo a4,t = 4d = " + c(Sa * 1000, 0) + " mm; entre colunas 2a = " + c(2 * Ja * 1000, 0) + " mm ≥ a2 = " + c(z(Qa, Math.PI / 2, Z.pinoTipo).a2 * 1000, 0) + " mm (Tab. 14, coluna " + (Z.pinoTipo === "liso" ? "pinos lisos: 3d" : "parafusos/ajustados: 4d") + ") → η = " + (isFinite(Ua) ? c(Ua, 3) : "∞") + (Ua > 1 ? " — RECUSADA: usar base em garfo ou pilar de lado maior (a ≥ " + c((Sa + Ha / 2) * 1000, 0) + " mm)." : ".")] };
var Za = 2 * (Ja + 1.2 * 0.017);
Fa.base.chapa = F({ t: Ga, hp: Za, M: za, fy: Z.fy, gamaA1: Z.gamaA1 });
Fa.base.descricao = "Base engastada: placa de base 25 mm chumbada (fundação de outra empresa) + 2 chapas verticais de 16 mm soldadas em cruz, embutidas no pilar em fendas de 18 mm; pinos inox Ø" + Math.round(Qa * 1000) + " ocultos (linhas das duas chapas alternadas meio passo), tampões de madeira.";
Fa.topo = E({ nome: "topo: chapa em T 16 mm + pinos Ø16 no pilar", cap: na(Pa), nc: 2, a: Ra, d: _, M: 0, N: va, H: wa, nrMax: 14, kmod: Z.kmod, gLig: Z.gLig, pinoTipo: Z.pinoTipo, tMadeira: Pa });
Fa.topoV = E({ nome: "topo, lado da V: alma da chapa em T na V + pinos Ø16 ⊥ fibra", cap: function () { return m(_, (aa - Ha) / 2, Math.PI / 2, Z.rhok, Z.fu, ma); },
nc: 2, a: Ka, d: _, M: 0, N: 0, H: Math.sqrt(va * va + wa * wa), nrMax: 12, kmod: Z.kmod, gLig: Z.gLig, pinoTipo: Z.pinoTipo, tMadeira: (aa - Ha) / 2 });
Fa.topo.descricao = "Chapa em T de 16 mm com FORQUILHA (2 abas laterais abraçando a face de baixo da V — trava a torção da V): alma no pilar (pinos Ø16) e alma na V (pinos Ø16) + parafusos SFS WT-T 8,2×300 de reforço à tração normal.";
} else {
var _a = aa + $.b, $a = sa / 2 + ra / _a; Ja = $.h / 2 - 4 * _;
var ab = 2 * v(_, Z.rhok, true), bb = 2, cb = 2, db, eb, fb = null, gb = false, hb = false;
for (;;) {
db = E({ nome: "base: garfo, binário entre as peças (por peça)", cap: na($.b, true, 0.012), nc: 2, a: Ja, d: _, M: 0, N: $a, H: ua / 2, nrMax: 24, kmod: Z.kmod, gLig: Z.gLig, pinoTipo: Z.pinoTipo, tMadeira: $.b, nrMin: bb });
eb = E({ nome: "base: garfo, momento no plano da peça (por peça)", cap: na($.b, true, 0.012), nc: 2, a: Ja, d: _, M: ra / 2, N: sa / 2, H: ua / 2, nrMax: 24, kmod: Z.kmod, gLig: Z.gLig, pinoTipo: Z.pinoTipo, tMadeira: $.b, nrMin: cb });
if (!db.ok || !eb.ok) break;
var ib = 2 * ab * y(eb.nc, eb.nr, eb.centroGrupo.a, eb.a1), jb = db.n * ab * _a * _a / 2;
fb = x([Math.min(ib, jb), Na.Kch.Ktheta, Na.Kfund]);
if (!Y.KthetaMin || fb >= Y.KthetaMin - 1e-9) break;
var kb = ib <= jb ? eb : db;
if (kb.nr >= 24 || (kb.nr) * kb.a1 + 2 * kb.a3 > 1.0) { gb = true; break; }
if (ib <= jb) cb = eb.nr + 1; else bb = db.nr + 1;
hb = true;
}
Fa.base = b({}, db.ok && eb.ok && db.nr >= eb.nr ? db : eb, { casos: [db, eb] });
if (db.ok && eb.ok && Y.KthetaMin && fb != null) {
if (fb < Y.KthetaMin - 1e-9) { Fa.base.rigidezMinimaNaoAtingida = true; da.push("N6/B3: o garfo NÃO atinge a rigidez mínima da base (Kθ = " + c(fb, 0) + " < " + c(Y.KthetaMin, 0) + " kN·m/rad, β ≤ 3 no eixo forte)" + (gb ? " nem com " + Math.max(db.nr, eb.nr) + " linhas" : "") + " — limitado pela geometria do garfo, pelos chumbadores ou pela fundação: o pilar fica com β > 3 (aviso M7)."); Fa.base.passos.push("N6/B3: Kθ = " + c(fb, 0) + " kN·m/rad NÃO atinge o mínimo " + c(Y.KthetaMin, 0) + " (β ≤ 3)."); }
else if (hb) { Fa.base.porRigidez = true; Fa.base.passos.push("N6/B3: garfo aumentado por RIGIDEZ para " + Math.max(db.nr, eb.nr) + " linhas: Kθ = " + c(fb, 0) + " ≥ " + c(Y.KthetaMin, 0) + " kN·m/rad (β ≤ 3)."); }
}
var lb = 2 * 0.012 * Math.pow($.h - 0.02, 2) / 4 * Z.fy * 1e3 / Z.gamaA1 / 2;
Fa.base.chapa = { t_mm: 12, obs: "2 chapas externas por peça (garfo), dupla — momento no plano da peça dividido pelas 2 chapas", Mpl_Rd: lb, eta: (za / 2) / lb, ok: (za / 2) / lb <= 1,
passos: ["Garfo: 2 chapas 12 mm por peça; Mpl,Rd = " + c(lb) + " kN·m; M por peça = " + c(za / 2) + " kN·m → η = " + c((za / 2) / lb, 3) + "."] };
Fa.base.descricao = "Base em garfo: para cada peça do pilar duplo, 2 chapas externas de 12 mm de aço galvanizado a fogo soldadas à placa de base; parafusos passantes Ø16 inox AJUSTADOS (furo = Ø16, sem folga) aparentes.";
Fa.topo = E({ nome: "topo: V entre as peças, parafusos passantes Ø16 (madeira-madeira)", cap: function (dc) { return q(_, $.b, aa, dc, Math.PI / 2, Z.rhok, Z.fu, !!(Y.cfg && Y.cfg.mmSimplificado), ma); }, nc: 2, a: Ja, d: _, M: 0, N: va, H: wa, nrMax: 14, kmod: Z.kmod, gLig: Z.gLig, pinoTipo: Z.pinoTipo, tMadeira: Math.min($.b, aa) });
Fa.topo.descricao = "A V passa entre as duas peças do pilar (garfo natural, trava a torção); parafusos passantes Ø16 inox ajustados + parafusos SFS WT-T 8,2×300 de reforço à tração normal na V.";
}
var mb = 0.65, nb = "pino mais alto do detalhe a 0,65·h da face de baixo";
if (Y.hV) {
var ob = Ia ? Y.hV / 2 + ((Fa.topo.nr || 2) - 1) * (Fa.topo.a1 || 5 * _) / 2 : Y.hV / 2 + Ka;
mb = Math.min(0.95, ob / Y.hV);
nb = "pino mais alto do detalhe a he = " + c(ob * 1000, 0) + " mm (he/h = " + c(mb, 3) + ", V com h = " + c(Y.hV * 1000, 0) + " mm sobre o pilar)";
} else da.push("A4: altura da V sobre o pilar (hV) não informada — he/h = 0,65 da R02.");
Fa.reforcoV = M({ F: va, he_h: mb, Rax_d: ja, minimo: 6 });
Fa.reforcoV.especificacao = "SFS WT-T-8,2 × 300 verticais, metade de cada lado da ligação; " + nb;
var pb = Ia ? 2 * $.b + aa + 0.12 : ($.forma === "quadrado" ? $.b : $.d) + 0.12;
var qb = Ia ? { t: 0.012, hp: $.h - 0.02, n: 4, Mw: za / 2 } : { t: Ga, hp: Math.max(0.05, Fa.base.chapa ? Fa.base.chapa.largura_mm / 1000 : pb - 0.10), n: 2, Mw: za };
var rb = J({ lp: pb, M: za, Ntracao: Aa, Ncompressao: Ba, H: Ca, FtRd: la, FvRd: H(700, 314.16), chumbExtra: Ia ? 2 : 0, espessura_mm: 25, tChapa: qb.t, hpChapa: qb.hp, nChapas: qb.n, MchapaSolda: qb.Mw, fy: Z.fy, gamaA1: Z.gamaA1 });
Fa.placaBase = { dimensoes_mm: rb.dimensoes_mm, espessura_mm: rb.espessura_mm, chumbadores: { tipo: "barra roscada inox A4-70 M20 com ancoragem química (sistema e embutimento pela fundação)", porLado: rb.porLado, total: rb.total, Tlado_d: rb.Tlado_d, Ft_Rd: la, Fv_Rd: rb.Fv_Rd, verificacao: rb.chumbadoresVerif },
flexao: rb.flexao, solda: rb.solda, eta: rb.eta, ok: rb.ok, fonte: rb.fonte, pressao_max_kPa: rb.pressao_max_kPa, notaAcoZ: rb.notaAcoZ,
reacoesParaFundacao: { M_d: za, Ntracao_d: Aa, Ncompressao_d: Ba, H_d: Ca, pressao_max_kPa: rb.pressao_max_kPa, nota: "valores de CÁLCULO da combinação (γ já incluído), sem o artifício do kmod — N3" }, passos: rb.passos };
var sb = Y.fckFundacao || 25, tb = 0.85 * sb / 1.4 * 1000;
Fa.placaBase.pressaoPico = { sigma_kPa: rb.pressao_max_kPa, fck_MPa: sb, fckInformado: !!Y.fckFundacao, fcd_kPa: tb, eta: rb.pressao_max_kPa / tb, ok: rb.pressao_max_kPa <= tb, nota: "f_cd = 0,85·fck/1,4" + (Y.fckFundacao ? "" : "; fck = 25 MPa (C25) é PADRÃO declarado — informar `fckFundacao` do projeto da fundação") };
if (rb.pressao_max_kPa > tb) da.push("B7: a pressão de pico sob a placa (" + c(rb.pressao_max_kPa / 1000, 1) + " MPa) passa de f_cd = 0,85·fck/1,4 = " + c(tb / 1000, 1) + " MPa do concreto/graute (fck " + sb + " MPa" + (Y.fckFundacao ? "" : ", C25 padrão declarado") + "): aumentar a placa ou o fck, ou confirmar com a fundação.");
if (!Ia && Y.fc90k && qa.pilarTopo.Cmax != null) {
var ub = $.forma === "quadrado" ? $.b : $.d * 0.85, vb = qa.pilarTopo.Cmax / (aa * ub) / 1000, wb = Y.alphaN ? P(ub * 100) : 1, xb = Y.fc90k * Z.kmod / 1.4 * wb;
if (Y.alphaN && Y.fc0k) xb = Math.min(xb, 0.25 * Y.fc0k * Z.kmod / 1.4 * wb);
Fa.apoioV = { sigma_c90: vb, fc90d: xb, alphaN: wb, eta: vb / xb, ok: vb / xb <= 1, passos: ["Apoio da V no pilar (⊥ às fibras): σc,90 = " + c(qa.pilarTopo.Cmax) + " kN / (" + c(aa * 100, 0) + " × " + c(ub * 100, 0) + " cm) = " + c(vb, 3) + " MPa ≤ fc,90,d = " + c(xb, 3) + " MPa (kc,90 = 1" + (Y.alphaN ? "; α_n = " + c(wb, 2) + " pela extensão de " + c(ub * 100, 0) + " cm, Tab. 6 — opção ligada" : "; α_n = 1, a favor da segurança") + ") → η = " + c(vb / xb, 3) + "."] };
}
var yb, zb = qa.tercaV.Tmax, Ab = qa.tercaV.Hmax, Bb, Cb, Db;
for (yb = 4; yb <= 24; yb += 2) {
Bb = L({ F: zb, n: yb, anguloGraus: 45, Rax_d: ia }); Cb = L({ F: Ab, n: yb, anguloGraus: 45, Rax_d: ia }); Db = L({ F: zb + Ab, n: yb, anguloGraus: 45, Rax_d: ia });
if (Db.ok) break;
}
Fa.tercaV = { parafuso: "SFS WT-T-8,2 × 300 (ETA-12/0063)", porApoio: yb, Rax_d: ia, lef_mm: Math.min(ga, ha), eta_arrancamento: Bb.eta, eta_lateral: Cb.eta, eta_combinado: Db.eta, eta: Db.eta, ok: Db.ok,
passos: Bb.passos.concat(Cb.passos).concat(["Combinado (T + H na mesma verificação): axial = (T + H)/(n·cosθ) = " + c(Db.axial) + " kN → η = " + c(Db.eta, 3) + " com " + yb + " parafusos por apoio (lef = " + c(Math.min(ga, ha), 0) + " mm de cada lado)."]) };
var Eb = ca.escora ? Math.min(ca.escora.modelo.b, ca.escora.fonte.b) : 0.08, Fb = ca.escora ? Math.round(ca.escora.fonte.b * 100) + "×" + Math.round(ca.escora.fonte.h * 100) : "8×14";
var Gb = Math.ceil(qa.bloqueador.Nmax / ka), Hb = p(_, Eb, 0, Z.rhok, Z.fu, 0.004, ma) * Z.kmod / Z.gLig;
var Ib = Math.max(2, Math.ceil(qa.escora.Nmax / Hb));
Fa.escora = { especificacao: "MLC " + Fb + "; 2 chapas inox 4 mm laterais + " + Ib + " parafusos passantes Ø16 por ponta (detalhe na emissão)", N_d: qa.escora.Nmax, Rd_parafuso: Hb, parafusosPorPonta: Ib, eta: qa.escora.Nmax / (Ib * Hb), ok: true,
passos: ["Escora N = " + c(qa.escora.Nmax) + " kN; Rd por parafuso Ø16 (aço-madeira-aço, t = " + c(Eb * 100, 0) + " cm — a menor entre a seção calculada e a especificada) = " + c(Hb) + " kN → " + Ib + " por ponta."] };
Fa.bloqueador = { especificacao: "MLC 6×(h terça − 8 cm); " + Math.max(2, Gb) + " parafusos SFS WT-T 8,2 × 190 por ponta (atravessando a terça)", N_d: qa.bloqueador.Nmax, parafusosPorPonta: Math.max(2, Gb), Rax_d: ka,
eta: qa.bloqueador.Nmax / (Math.max(2, Gb) * ka), ok: true, passos: ["Bloqueador N = " + c(qa.bloqueador.Nmax) + " kN; Rax,d (WT-T 8,2×190) = " + c(ka) + " kN → " + Math.max(2, Gb) + " por ponta."] };
var Jb = qa.verga, Kb = Jb.Vy == null && Jb.Vz == null, Lb = Kb ? 0 : (Jb.Vy || 0), Mb = Kb ? Jb.Vmax : (Jb.Vz || 0),
Nb = Jb.Nmax || 0, Ob = 0.012, Pb = Y.secoes.VG;
var Qb = Math.sqrt(Lb * Lb + Mb * Mb);
var Rb = E({ nome: "verga: chapa em T na fenda da verga, pinos Ø12", cap: function (dc) { return m(Ob, (Pb.b - 0.010) / 2, dc, Z.rhok, Z.fu, ma); }, nc: 2, a: Pb.h / 2 - 4 * Ob, d: Ob, M: 0, N: Nb, H: Qb, nrMax: 14, kmod: Z.kmod, gLig: Z.gLig, pinoTipo: Z.pinoTipo, tMadeira: (Pb.b - 0.010) / 2,
Mfun: function (dc, ec) { return Qb * (Math.max(7 * Ob, 0.08) + (dc - 1) * ec / 2 + 0.004); } });
var Sb = Y.hV || 0.30, Tb = O({ Vy: Lb, Vz: Mb, N: Nb, Vb: aa, hV: Sb, zPino: Math.min(Pb.b / 2, Sb / 2), d: _, fc90k: Y.fc90k, cfg: Y.cfg, arruela: Y.arruela, RaxReforco: ja, zMax: Y.vergaZMax });
(Tb.avisos || []).forEach(function (dc) { da.push(dc); });
var Ub = ca.travessa ? Math.round(ca.travessa.b * 100) + "×" + Math.round(ca.travessa.h * 100) : "8×20", Vb = ca.pendural ? Math.round(ca.pendural.b * 100) + "×" + Math.round(ca.pendural.h * 100) : "6×12";
Fa.verga = { especificacao: "ligação na face lateral da V: chapa em T inox 8 mm numa face (alma na fenda da verga com " + Rb.n + " pinos Ø12; aba na V com " + Tb.n + " parafusos passantes Ø16 em corte simples, arruela 3d" + (Tb.reforcoF90 ? "; + " + Tb.reforcoF90.parafusos + " parafusos de rosca total ⊥ à fibra da V contra o fendilhamento" : "") + "); travessa MLC " + Ub + " entre as terças vizinhas + pendural MLC " + Vb + " ao meio da verga",
F_d: Math.sqrt(Lb * Lb + Mb * Mb + Nb * Nb), pinos: Rb, parafusosNaV: Tb.n, parafusosReforcoVerga: Tb.reforcoF90 ? Tb.reforcoF90.parafusos : 0, naV: Tb, pendural_N_d: qa.pendural, eta: Math.max(Rb.eta, Tb.eta), ok: Rb.ok && Tb.ok, passos: Rb.passos.concat(Tb.passos) };
if (Rb.ok) { var Wb = Math.max(7 * Ob, 0.08) + (Rb.nr - 1) * Rb.a1 / 2 + 0.004; Fa.verga.excentricidade = { e_m: Wb, M_kNm: Qb * Wb, nota: "A8: momento da excentricidade da chapa em T — a força da V (H) atua na face da V, a e do centro do grupo de pinos Ø12 da verga; entra no momento polar do grupo. A excentricidade do lado da V (aba) não é verificada." }; Fa.verga.passos = Fa.verga.passos.concat(["A8: excentricidade e = " + c(Wb * 1000, 0) + " mm → M = H·e = " + c(Qb * Wb) + " kN·m no grupo de pinos da verga."]); }
var Xb = Y.fitaNmax, Yb = Y.fitaNeq != null ? Y.fitaNeq : Xb, Zb = 60 * 2 * 0.75, _b = Y.fitaRk != null ? Y.fitaRk : 1.75, $b = _b * Z.kmod / Z.gLig, ac = Xb / (Zb * 235 / 1.1 / 1000);
Fa.fita = { especificacao: "fita metálica perfurada 60 × 2,0 mm galvanizada a fogo (ou inox), em X, com tensor", N_d: Xb, eta: ac, ok: ac <= 1, parafusosPorPonta: Math.max(8, Math.ceil(Yb / $b)), Rk_parafuso: _b, pendencia: null, fonteRk: Y.fitaRk == null ? "adotado pelo RT (24/10/2026), docs/madeira/CONFIRMACAO-RT.md" : "informado pelo usuário (fitaRk)",
passos: ["Fita 60×2,0 (área líquida 75 %): N = " + c(Xb) + " kN ≤ " + c(Zb * 235 / 1.1 / 1000) + " kN → η = " + c(ac, 3) + "."] };
if (!Y.cfg || Y.cfg.kmod == null) da.push("C2: kmod da ligação não informado — usado o padrão 0,72 (curta × umidade 3). Passe cfg.kmod e cfg.rhok da classe (maddimensionar2.pacoteLigacoes faz isso).");
var bc = Math.min(ga, ha, ea), cc = 6 * ba.d_mm;
Fa.rosca = { parafuso: Y.parafuso || "WT-T-8,2", d_mm: ba.d_mm, fonte: ba.fonte, gama: Z.gamaRax, lef_min_mm: bc, ponta_min_mm: cc, eta: cc / bc, ok: bc >= cc - 1e-9,
abaixoDe9_5: ba.d_mm < 9.5, norma: h.pino9, aviso: ba.d_mm < 9.5 ? "7.1.9 (NBR 7190-1:2022, p. 51 impr.): rosca soberba pede d ≥ 9,5 mm; o " + (Y.parafuso || "WT-T-8,2") + " tem " + c(ba.d_mm, 1) + " mm e a transcrição da norma não esclarece se o autoatarraxante de rosca total entra nesse mínimo. Resistência pela ETA do fabricante (fonte EN/ETA), com γ_lig = 1,4 (7.1.2); o RT deve confirmar o enquadramento (comprovação experimental, 7.1.2 e 9.2.1)." : null };
if (Fa.rosca.aviso) da.push(Fa.rosca.aviso);
if (!Fa.rosca.ok) da.push("7.2 (f): ponta do parafuso de rosca com " + c(bc, 0) + " mm < 6d = " + c(cc, 0) + " mm.");
Fa.rigidezBase = Q(Fa, $, aa, Ia ? _ : (Z.dBase || _), Z, Ia, Na);
if (Fa.rigidezBase.semFundacao && Fa.rigidezBase.Ktheta != null) da.push("M2: Kθ da base " + c(Fa.rigidezBase.Ktheta, 0) + " kN·m/rad = pinos em série com os chumbadores; SEM a fundação e sem a flexão da placa (tomadas como rígidas) — por cima da real. Informar `KthetaFundacao`.");
Fa.notas = []; if (Fa.placaBase && Fa.placaBase.notaAcoZ) Fa.notas.push(Fa.placaBase.notaAcoZ);
Fa.espacamentos = { fonte: z(_, 0, Z.pinoTipo).fonte, coluna: Z.pinoTipo === "liso" ? "pinos lisos" : "parafusos passantes, rosca soberba e ajustados", a1_base_mm: Fa.base && Fa.base.a1 ? Math.round(Fa.base.a1 * 1000) : null, a1_topo_mm: Fa.topo && Fa.topo.a1 ? Math.round(Fa.topo.a1 * 1000) : null };
Fa.normaFonte = { exemplarLicenciado: false, itens: h };
Fa.verificacoes = [["base", Fa.base], ["base-cruz", Fa.base.cruz], ["base-chapa", Fa.base.chapa], ["topo", Fa.topo], ["topoV", Fa.topoV], ["reforcoV", Fa.reforcoV], ["apoioV", Fa.apoioV], ["tercaV", Fa.tercaV], ["verga", Fa.verga], ["verga-V", Tb], ["fita", Fa.fita], ["rosca-ponta", Fa.rosca]]
.concat(rb.verificacoes.map(function (dc) { return ["placa-" + dc.nome.replace(/^placa-/, ""), dc]; }))
.filter(function (dc) { return dc[1]; }).map(function (dc) { return { nome: dc[0], eta: dc[1].eta, ok: dc[1].ok !== false && dc[1].eta <= 1 + 1e-9 }; });
Fa.eta = Math.max.apply(null, Fa.verificacoes.map(function (dc) { return dc.eta; }));
Fa.ok = Fa.verificacoes.every(function (dc) { return dc.ok; });
Fa.passos = []; ["base", "topo", "topoV", "reforcoV", "apoioV", "tercaV", "verga", "fita"].forEach(function (dc) { if (Fa[dc] && Fa[dc].passos) Fa.passos = Fa.passos.concat(Fa[dc].passos); });
if (Fa.base.cruz) Fa.passos = Fa.base.cruz.passos.concat(Fa.passos);
return Fa;
}
var S = 0.60;
function T(Y, Z, _, $, aa, ba, ca, da) {
da = da || {}; var ea = Y.k90Tipo, fa = da.ds || [0.016, 0.012, 0.010], ga = null, ha = null, ia, ja, ka, la, ma, na, oa, pa, qa;
for (na = 0; na < fa.length; na++) for (ja = 2; ja >= 1; ja--) {
ka = fa[na]; ma = (aa - ca) / 2; la = ja === 1 ? 0 : ba / 2 - 4 * ka;
if (ja === 2 && la <= 0) continue;
if (ja === 2 && 2 * la < z(ka, Math.PI / 2, Y.pinoTipo).a2 - 1e-9) continue;
oa = Math.max(da.nMin || 0, da.nKuMin > 0 ? Math.ceil(da.nKuMin / v(ka, Y.rhok, true, 2) - 1e-9) : 0);
pa = oa > 0 ? Math.max(2, Math.ceil(oa / ja)) : 2; qa = Math.max(da.nrMax || 16, pa);
ia = E({ nome: Z + " (pinos Ø" + Math.round(ka * 1000) + ", " + ja + " coluna" + (ja > 1 ? "s" : "") + ")", cap: (function (ra, sa) { return function (ta) { return m(ra, sa, ta, Y.rhok, Y.fu, ea); }; })(ka, ma), nc: ja, a: la, d: ka, M: 0, N: _, H: $ || 0, nrMax: qa, nrMin: pa, kmod: Y.kmod, gLig: Y.gLig, pinoTipo: Y.pinoTipo, tMadeira: ma });
if (ia.ok) {
ia.chapa = ca; ia.nRigidez = oa > 0 ? oa : null;
if (da.Lmax > 0) {
ia.Lmax = da.Lmax; ia.cabe = ia.comprimento <= da.Lmax + 1e-9;
if (!ia.cabe) { if (!ha || ia.comprimento < ha.comprimento) ha = ia; continue; }
}
return ia;
}
if (!ga || (ia.d || 0) > (ga.d || 0)) ga = ia;
}
if (ha) {
ha.ok = false; ha.eta = ha.comprimento / ha.Lmax;
ha.passos = (ha.passos || []).concat([Z + ": o grupo de " + ha.n + " pinos Ø" + Math.round(ha.d * 1000) + " exige " + c(ha.comprimento, 2) + " m de comprimento na ponta, mais que os " + c(ha.Lmax, 2) + " m disponíveis (40 % do comprimento da peça e no máximo " + c(S, 2) + " m por ponta; adoção) → NÃO CABE: aumentar a seção da peça (2 colunas de pinos), usar pino de Ø maior ou chapa dupla, ou revisar o contraventamento."]);
return ha;
}
return ga || { nome: Z, ok: false, eta: Infinity, passos: [Z + ": peça estreita demais para a chapa de " + Math.round(ca * 1000) + " mm com pinos (b = " + c(aa * 100, 0) + " cm)."] };
}
function U(Y, Z, _, $) { var aa = Z * _ * Y.fy * 1e3 / Y.gamaA1, ba = $ / aa; return { Rd: aa, eta: ba, ok: ba <= 1 + 1e-9, t_mm: Math.round(Z * 1000), largura_mm: Math.round(_ * 1000), passos: ["Chapa " + c(Z * 1000, 0) + " × " + c(_ * 1000, 0) + " mm: N,Rd = t·h·fy/γa1 = " + c(aa) + " kN ≥ N = " + c($) + " kN → η = " + c(ba, 3) + "."] }; }
function V(Y) {
var Z = g(Y.cfg), _ = Y.secoes, $ = Y.esf || {}, aa = { tipologia: "T2", sistema: Y.sistema, ligacoes: {}, apoios90: {}, avisos: [], cfg: { kmod: Z.kmod, rhok: Z.rhok, gLig: Z.gLig } }, ba = 0.008, ca = Y.incl || 0.3;
var da = e["WT-T-8,2"], ea = K({ Rk_ref: da.RaxK_cruzado150, lefRef: da.lefRef, lefA: da.lefRef * 0.8, lefB: da.lefRef * 0.8, kmod: Z.kmod }).Rd;
function fa($a, ab) { return $a && $a[ab + "Eq"] != null ? $a[ab + "Eq"] : ($a && $a[ab]) || 0; }
function ga($a) { var ab = Y.contrav && Y.contrav.slip && Y.contrav.slip[$a], bb = _[$a]; if (!bb) return null; var cb = { nMin: bb.nMin || 0 }; if (ab) { if (ab.nKu > 0) cb.nKuMin = ab.nKu; if (ab.Lmax > 0) cb.Lmax = ab.Lmax; } return (cb.nMin || cb.nKuMin || cb.Lmax) ? cb : null; }
function ha($a, ab, bb, cb, db, eb, fb, gb) {
var hb = T(Z, $a, bb, db, eb.b, eb.h, ba, gb), ib = U(Z, ba, Math.max(0.03, eb.h - 0.05), Math.sqrt(ab * ab + cb * cb));
var jb = { pinos: hb, chapa: ib, F_d: ab, F_eq: bb, ok: hb.ok && ib.ok, eta: Math.max(hb.eta, ib.eta), passos: hb.passos.concat(ib.passos) }; if (fb) Object.keys(fb).forEach(function (kb) { jb[kb] = fb[kb]; }); return jb;
}
var ia = Y.mat || null;
function ja($a, ab, bb, cb) {
var db = cb.h / 2, eb = db / cb.h, fb = N(cb.b, db, cb.h), gb = fb * Z.kmod / Z.gLig, hb = bb / gb, ib = null, jb = hb, kb = (1 - 3 * eb * eb + 2 * Math.pow(eb, 3)) * bb;
if (hb > 1) { var lb = Math.max(2, Math.ceil(kb / ea)); lb += lb % 2; ib = { parafusos: lb, Rax_d: ea, Ft90_d: kb, ok: lb <= 12, eta: kb / (lb * ea) }; jb = ib.ok ? ib.eta : hb; }
$a.f90 = { F_perp_d: bb, F90Rk: fb, F90Rd: gb, he_mm: db * 1000, eta_direto: hb, reforco: ib, eta: jb, ok: hb <= 1 || (ib && ib.ok) };
$a.passos = ($a.passos || []).concat([ab + ": força ⊥ à fibra do banzo F⊥,d = " + c(bb) + " kN; fendilhamento F90,Rd = 14·b·√(he/(1 − he/h))·kmod/γ = " + c(fb) + " × " + c(Z.kmod / Z.gLig, 3) + " = " + c(gb) + " kN (he = " + c(db * 100, 0) + " cm) → η = " + c(hb, 3) + (ib ? "; REFORÇO por " + ib.parafusos + " parafusos de rosca total ⊥ (Ft,90 = " + c(kb) + " kN ≤ " + ib.parafusos + " × " + c(ea) + " kN, η = " + c(ib.eta, 3) + "; comprimento efetivo a confirmar pelo RT)" : "") + " (NBR 7190-1:2022, 7.1.1)."]);
$a.eta = Math.max($a.eta, jb); $a.ok = $a.ok && $a.f90.ok; return $a;
}
function ka($a, ab, bb, cb, db) {
if (!ia || !(ab > 0)) return null;
var eb = P(cb), fb = Z.kmod / Z.gLig, gb = Math.min(ia.fc90k * (ia.kmod90 != null ? ia.kmod90 : Z.kmod) / Z.gLig * eb, 0.25 * ia.fc0k * (ia.kmod90 != null ? ia.kmod90 : Z.kmod) / Z.gLig * eb), hb = ab / bb / 1000, ib = hb / gb;
return { descricao: db, R_d: ab, area_cm2: bb * 1e4, sigma_c90_MPa: hb, fc90d_MPa: gb, alphaN: eb, eta: ib, ok: ib <= 1 + 1e-9, passos: [$a + ": σc,90 = " + c(ab) + " kN / " + c(bb * 1e4, 0) + " cm² = " + c(hb, 3) + " MPa ≤ fc90,d·αn = " + c(gb, 3) + " MPa (αn = " + c(eb, 2) + " para a = " + c(cb, 1) + " cm; limite 0,25·fc0,d·αn; kmod de longa duração) → η = " + c(ib, 3) + " (NBR 7190-1:2022, 6.3.3 e Tabela 6)."] };
}
if (Y.sistema === "tesoura") {
var la = Math.max($.BS.Nt, $.BS.Nc), ma = Math.max(fa($.BS, "Nt"), fa($.BS, "Nc"));
aa.ligacoes.noBanzoSuperior = ha("nó do banzo superior (chapa interna 8 mm)", la, ma, 0, 0, _.BS, { descricao: "Banzo superior × (pendural, diagonal e banzo inferior): chapa de aço t = 8 mm em fenda, pinos inox; o banzo recebe a maior força axial de compressão/tração." });
aa.ligacoes.noBanzoInferior = ha("nó do banzo inferior (tirante da tesoura)", $.BI.Nt, fa($.BI, "Nt"), 0, 0, _.BI, { descricao: "Banzo inferior: emenda e ligação ao apoio por chapa interna 8 mm + pinos inox; tração." });
var na = Math.max(fa($.PD, "Nt"), fa($.PD, "Nc")), oa = 1 / Math.sqrt(1 + ca * ca);
var pa = Y.f90Perp;
ja(aa.ligacoes.noBanzoSuperior, "nó do banzo superior" + (pa ? " (resultante das almas)" : ""), pa ? pa.BS : na * oa, _.BS); ja(aa.ligacoes.noBanzoInferior, "nó do banzo inferior" + (pa ? " (resultante das almas)" : ""), pa ? pa.BI : na, _.BI);
var qa = Y.fink || null, ra = function () { return null; };
aa.ligacoes.noPendural = ha(qa ? "nó do tirante (Fink)" : "nó do pendural", Math.max($.PD.Nt, $.PD.Nc), Math.max(fa($.PD, "Nt"), fa($.PD, "Nc")), 0, 0, _.PD, { descricao: qa ? "Tirante da Fink (tracionado sob gravidade): chapa interna 8 mm + pinos nas duas pontas; no banzo, um grupo de pinos por ponta (componente axial + transversal)." : "Pendural/montante: chapa interna 8 mm + pinos nas duas pontas." }, ra("PD"));
aa.ligacoes.noDiagonal = ha(qa ? "nó da escora (Fink)" : "nó da diagonal", Math.max($.DG.Nt, $.DG.Nc), Math.max(fa($.DG, "Nt"), fa($.DG, "Nc")), 0, 0, _.DG, { descricao: qa ? "Escora da Fink (comprimida sob gravidade): chapa interna 8 mm + pinos nas duas pontas; no banzo, um grupo de pinos por ponta (compressão inclinada às fibras)." : "Diagonal: chapa interna 8 mm + pinos nas duas pontas." }, ra("DG"));
if (qa) {
[["noPendural", "PD", "tirante"], ["noDiagonal", "DG", "escora"]].forEach(function ($a) {
var ab = aa.ligacoes[$a[0]], bb = Math.max(fa($[$a[1]], "Nt"), fa($[$a[1]], "Nc")), cb = Math.max($[$a[1]].Nt, $[$a[1]].Nc), db = {};
[["BS", qa[$a[1]].BS], ["BI", qa[$a[1]].BI]].forEach(function (hb) {
var ib = hb[1], jb = _[hb[0]], kb = T(Z, $a[2] + " Fink sobre o " + (hb[0] === "BS" ? "banzo superior" : "banzo inferior") + " (β = " + c(ib * 180 / Math.PI, 1) + "° da fibra do banzo)", bb * Math.cos(ib), bb * Math.sin(ib), jb.b, jb.h, ba);
db[hb[0]] = { beta_graus: ib * 180 / Math.PI, F_d: cb, F_eq: bb, componente_axial_eq: bb * Math.cos(ib), componente_transversal_eq: bb * Math.sin(ib), pinos: kb, eta: kb.eta, ok: kb.ok };
ab.passos = ab.passos.concat(kb.passos); ab.eta = Math.max(ab.eta, kb.eta); ab.ok = ab.ok && kb.ok;
});
var eb = [], fb = qa.pecaBarra || {}, gb = qa.esfBar || {};
Object.keys(fb).forEach(function (hb) {
if (fb[hb].g !== $a[1] || !gb[hb]) return; var ib = Math.max(gb[hb].NtEq, gb[hb].NcEq, 0.05), jb = Math.max(0.01, fb[hb].Lpeca / 2), kb = T(Z, "alma " + hb, ib, 0.001, _[$a[1]].b, _[$a[1]].h, ba, { Lmax: jb }), lb = !!kb && kb.ok !== false && kb.cabe !== false, mb = kb && isFinite(kb.eta) ? kb.eta : Infinity;
eb.push({ id: hb, F_eq: ib, Lpeca_mm: fb[hb].Lpeca * 1000, Lmax_mm: jb * 1000, n: kb && kb.n, comprimento_mm: kb && kb.comprimento ? kb.comprimento * 1000 : null, ok: lb, eta: mb });
ab.eta = Math.max(ab.eta, mb); ab.ok = ab.ok && lb;
if (!lb) ab.passos = ab.passos.concat([(kb && kb.passos ? kb.passos[kb.passos.length - 1] : "") + " (alma " + hb + ": peça aparada de " + c(fb[hb].Lpeca * 1000, 0) + " mm)"]);
});
ab.cabeNaPeca = eb; if (eb.length) ab.passos = ab.passos.concat(["Encaixe na peça aparada (por barra, com a força de cada alma): " + eb.map(function (hb) { return hb.id + " " + (hb.n || "-") + " pinos, " + c(hb.comprimento_mm || 0, 0) + " mm ≤ " + c(hb.Lmax_mm, 0) + " mm"; }).join("; ") + "."]);
ab.banzo = db; ab.passos = ab.passos.concat(["Folga construtiva: ponta biselada a ≥ 10 mm das faces do banzo e das outras almas do nó; a carga NÃO passa por contato, só por chapa + pinos (grupo na alma: " + ab.pinos.n + " pinos; no banzo superior: " + db.BS.pinos.n + "; no banzo inferior: " + db.BI.pinos.n + ")."]);
});
aa.ligacoes.noBanzoInferior.descricao = "Banzo inferior: emenda e ligação ao apoio por chapa interna 8 mm + pinos inox; tração. Nós do BI da Fink com 3+ barras: ver noBanzoInferior3.";
if (qa.almasRes) {
var sa = {}, ta = [], ua = 0, va = true;
[["BS", "banzo superior"], ["BI", "banzo inferior"]].forEach(function ($a) {
var ab = qa.almasRes.real ? qa.almasRes.real[$a[0]] : qa.almasRes[$a[0]], bb = U(Z, ba, Math.max(0.03, _[$a[0]].h - 0.05), ab);
sa[$a[0]] = { F_res_d: ab, F_res_eq: qa.almasRes[$a[0]], chapa: bb, eta: bb.eta, ok: bb.ok }; ua = Math.max(ua, bb.eta); va = va && bb.ok;
ta.push("Nó de 3+ barras no " + $a[1] + " (banzo + escora + tirante): resultante das forças das almas no nó F = " + c(ab) + " kN (soma vetorial, pior combinação)."); ta = ta.concat(bb.passos);
});
(function () {
var $a = aa.ligacoes.noDiagonal.banzo.BI, ab = aa.ligacoes.noPendural.banzo.BI, bb = _.BI, cb = qa.tipoBI || { xE: -0.05, xT: 0.05 }, db = $a.pinos, eb = ab.pinos, fb, gb = db, hb = eb, ib = 0, jb, kb, lb, mb, nb, ob, pb;
function qb(Wb, Xb, Yb) { var Zb = [], _b = [], $b; for ($b = 0; $b < Wb.nr; $b++) Zb.push(-Yb / 2 - $b * Wb.a1); for ($b = 0; $b < Xb.nr; $b++) _b.push(Yb / 2 + $b * Xb.a1); return [Zb, _b]; }
function rb(Wb) { return Wb.reduce(function (Xb, Yb) { return Xb + Yb; }, 0) / Wb.length; }
for (fb = 0; fb < 3; fb++) {
jb = z(Math.max(gb.d, hb.d), 0, Z.pinoTipo).a1; var sb = qb(gb, hb, jb); kb = sb[0]; lb = sb[1]; mb = rb(kb); nb = rb(lb);
ob = $a.F_eq * Math.sin($a.beta_graus * Math.PI / 180) * Math.abs(mb) + ab.F_eq * Math.sin(ab.beta_graus * Math.PI / 180) * Math.abs(nb);
var tb = ob / Math.max(0.05, nb - mb);
if (fb > 0 && Math.abs(tb - ib) < 1e-6) break; ib = tb;
var ub = T(Z, "escora Fink no BI (com excentricidade)", $a.F_eq * Math.cos($a.beta_graus * Math.PI / 180), $a.F_eq * Math.sin($a.beta_graus * Math.PI / 180) + ib / 2, bb.b, bb.h, ba), vb = T(Z, "tirante Fink no BI (com excentricidade)", ab.F_eq * Math.cos(ab.beta_graus * Math.PI / 180), ab.F_eq * Math.sin(ab.beta_graus * Math.PI / 180) + ib / 2, bb.b, bb.h, ba);
if (ub.ok && vb.ok) { gb = ub; hb = vb; } else { gb = ub.ok ? ub : gb; hb = vb.ok ? vb : hb; break; }
}
jb = z(Math.max(gb.d, hb.d), 0, Z.pinoTipo).a1; var wb = qb(gb, hb, jb); kb = wb[0]; lb = wb[1]; mb = rb(kb); nb = rb(lb);
ob = $a.F_eq * Math.sin($a.beta_graus * Math.PI / 180) * Math.abs(mb) + ab.F_eq * Math.sin(ab.beta_graus * Math.PI / 180) * Math.abs(nb);
$a.pinos = gb; $a.eta = gb.eta; $a.ok = gb.ok; ab.pinos = hb; ab.eta = hb.eta; ab.ok = hb.ok;
aa.ligacoes.noDiagonal.banzo.BI = $a; aa.ligacoes.noPendural.banzo.BI = ab;
[["noDiagonal", $a], ["noPendural", ab]].forEach(function (Wb) { var Xb = aa.ligacoes[Wb[0]]; Xb.eta = Math.max(Xb.eta, Wb[1].eta); Xb.ok = Xb.ok && Wb[1].ok; });
var xb = Math.min.apply(null, lb) - Math.max.apply(null, kb);
var yb = z(Math.max(gb.d, hb.d), 0, Z.pinoTipo).a1, zb = Math.min.apply(null, lb.map(function (Wb) { return Math.abs(Wb - cb.xE); })), Ab = Math.min.apply(null, kb.map(function (Wb) { return Math.abs(Wb - cb.xT); }));
var Bb = (lb[lb.length - 1] - kb[kb.length - 1]) + gb.a3 + hb.a3, Cb = Math.max(0.03, bb.h - 0.05), Db = Math.max(gb.nc, hb.nc), Eb = Math.max(gb.d, hb.d) + 0.001, Fb = ba, Gb = gb.n + hb.n, Hb = sa.BI.F_res_d, Ib = Hb / Math.max(sa.BI.F_res_eq, 1e-9), Jb = ob * Ib;
var Kb = Fb * Cb * Z.fy * 1e3 / Z.gamaA1, Lb = Fb * Math.max(0.001, Cb - Db * Eb), Mb = Lb * Z.fu * 1e3 / 1.35, Nb = 2.4 * Z.fu * 1e3 * Math.max(gb.d, hb.d) * Fb / 1.35, Ob = Fb * Cb * Cb / 6, Pb = Ob * Z.fy * 1e3 / Z.gamaA1;
var Qb = Hb / Kb + Jb / Pb, Rb = Hb / Mb + Jb / (Ob * Z.fu * 1e3 / 1.35), Sb = (Hb / Gb) / Nb, Tb = Math.max(Qb, Rb, Sb), Ub = xb >= yb - 1e-9, Vb = zb >= yb - 1e-9 && Ab >= yb - 1e-9;
sa.BI.chapaUnica = true; sa.BI.nChapasPorNo = 1; sa.BI.grupos = [{ alma: "escora", x_mm: kb.map(function (Wb) { return Math.round(Wb * 1000); }), n: gb.n, d: gb.d, centro_mm: Math.round(mb * 1000) }, { alma: "tirante", x_mm: lb.map(function (Wb) { return Math.round(Wb * 1000); }), n: hb.n, d: hb.d, centro_mm: Math.round(nb * 1000) }];
sa.BI.espacamento = { entre_grupos_mm: Math.round((lb[0] - kb[0]) * 1000), minimo_a1_mm: yb * 1000, menor_entre_pinos_mm: xb * 1000, ate_ponta_outra_alma_mm: Math.min(zb, Ab) * 1000, ok: Ub && Vb };
sa.BI.excentricidade = { M_eq_kNm: ob, M_d_kNm: Jb, binario_kN: ib };
sa.BI.chapa = { comprimento_mm: Bb * 1000, largura_mm: Cb * 1000, t_mm: Fb * 1000, Rd_bruta: Kb, Rd_liquida: Mb, Rd_esmagamento_por_pino: Nb, Mrd: Pb, eta_bruta: Qb, eta_liquida: Rb, eta_esmagamento: Sb, eta: Tb, ok: Tb <= 1 + 1e-9 };
sa.BI.eta = Math.max(Tb, Ub && Vb ? 0 : 1.01); sa.BI.ok = sa.BI.chapa.ok && Ub && Vb;
ua = Math.max(ua, sa.BI.eta); va = va && sa.BI.ok;
ta.push("UMA chapa interna por nó do BI (" + c(Bb * 1000, 0) + " × " + c(Cb * 1000, 0) + " × " + c(Fb * 1000, 0) + " mm) cobre os grupos da escora (" + gb.n + " pinos Ø" + Math.round(gb.d * 1000) + ") e do tirante (" + hb.n + " pinos Ø" + Math.round(hb.d * 1000) + ") em sequência ao longo da fibra: menor distância entre pinos " + c(xb * 1000, 0) + " mm ≥ a1 mín. " + c(yb * 1000, 0) + " mm (7190-1:2022, Tab. 14); até a ponta da outra alma " + c(Math.min(zb, Ab) * 1000, 0) + " mm.");
ta.push("Excentricidade dos grupos (centros a " + c(mb * 1000, 0) + " e " + c(nb * 1000, 0) + " mm do nó): M = Σ F·senβ·|xc| = " + c(ob, 3) + " kN·m → binário " + c(ib, 2) + " kN somado à transversal de cada grupo (grupos redimensionados).");
ta.push("Chapa do nó: bruta η = " + c(Qb, 3) + " (N/Rd + M/Mrd, fy), líquida η = " + c(Rb, 3) + " (furos Ø" + Math.round(Eb * 1000) + " mm × " + Db + " coluna(s), fu/1,35), esmagamento nos furos η = " + c(Sb, 3) + " (2,4·fu·d·t/1,35 por pino, " + Gb + " pinos).");
})();
aa.ligacoes.noBanzoInferior3 = { descricao: "Nó do banzo com 3+ barras (BI + escora + tirante; e BS + 2 almas): a chapa interna recebe a RESULTANTE vetorial das almas (verificada à tração do aço) e cada alma tem o seu grupo de pinos no banzo (noPendural.banzo e noDiagonal.banzo); o F90 do banzo é verificado pela resultante perpendicular (noBanzoSuperior/noBanzoInferior).", nos: sa, eta: ua, ok: va, passos: ta };
}
}
if (Y.howe && Y.howe.betaBS != null && $.DG) {
var wa = Math.max(fa($.DG, "Nt"), fa($.DG, "Nc")), xa = Math.max($.DG.Nt, $.DG.Nc), ya = aa.ligacoes.noDiagonal, za = {};
[["BS", Y.howe.betaBS], ["BI", Y.howe.betaBI]].forEach(function ($a) {
var ab = $a[1], bb = _[$a[0]], cb = T(Z, "diagonal Howe sobre o " + ($a[0] === "BS" ? "banzo superior" : "banzo inferior") + " (β = " + c(ab * 180 / Math.PI, 1) + "° da fibra do banzo)", wa * Math.cos(ab), wa * Math.sin(ab), bb.b, bb.h, ba);
za[$a[0]] = { beta_graus: ab * 180 / Math.PI, F_d: xa, F_eq: wa, componente_axial_eq: wa * Math.cos(ab), componente_transversal_eq: wa * Math.sin(ab), pinos: cb, eta: cb.eta, ok: cb.ok };
ya.passos = ya.passos.concat(cb.passos); ya.eta = Math.max(ya.eta, cb.eta); ya.ok = ya.ok && cb.ok;
});
ya.banzo = za; ya.descricao = "Diagonal da tesoura Howe (COMPRIMIDA): chapa interna 8 mm + pinos nas duas pontas; no banzo, grupo de pinos para a componente axial + transversal da compressão inclinada às fibras. Ponta da diagonal em BISEL com FOLGA CONSTRUTIVA mínima de 10 mm até as faces do banzo e do montante: a diagonal não encosta em nada e TODA a compressão passa SÓ pela chapa interna e pelos pinos (sem contato madeira-madeira; decisão do RT, HOWE-REFERENCIA §4)."; ya.passos = ya.passos.concat(["Folga construtiva: ponta biselada a ≥ 10 mm das faces do banzo e do montante; a carga NÃO passa por contato, só por chapa + pinos (grupo na diagonal: " + ya.pinos.n + " pinos; no banzo superior: " + za.BS.pinos.n + "; no banzo inferior: " + za.BI.pinos.n + ")."]);
}
var Aa = (Y.pesoPilar && Y.pesoPilar.P) || 0, Ba = Math.max(0, -(Y.reacoes.P.Nmin) + Aa), Ca = Math.max(0, -fa(Y.reacoes.P, "Nmin") + Aa), Da = Y.reacoes.P.Hmax, Ea = fa(Y.reacoes.P, "Hmax"), Fa = _.P;
aa.ligacoes.tesouraPilar = ha("tesoura × pilar (garfo no topo)", Math.max(Ba, 0.001), Math.max(Ca, 0.001), Da, Ea, { b: Fa.b, h: Fa.h }, { apoioCompressao_kN: Y.reacoes.P.Nmax, descricao: "Apoio da tesoura no topo do pilar com chapa em T/garfo (2 abas) e pinos inox: resiste ao arrancamento do vento (N < 0) e à reação horizontal; a compressão apoia por contato." });
aa.ligacoes.tercaTesoura = W(Z, "terça × banzo da tesoura", $.T, ca, ea, 4);
if (Y.contrav && Y.contrav.F1d) { var Ga = Y.contrav.F1d.BS, Ha = aa.ligacoes.tercaTesoura, Ia = Ha.porApoio, Ja; for (; Ia <= 24; Ia += 2) { Ja = L({ F: (Ha.F_d + Ha.H_d) * 1 + Ga, n: Ia, anguloGraus: 45, Rax_d: ea }); if (Ja.ok) break; }
Ha.F1d_contraventamento = Ga; if (Ia > Ha.porApoio) { Ha.porApoio = Ia; Ha.eta = Ja.eta; Ha.ok = Ja.ok; } Ha.passos = Ha.passos.concat(["Contraventamento (6.6.2): força transversal F1d = Nd/150 = " + c(Ga, 3) + " kN somada à reação do apoio (força em X da terça articulada ao banzo); " + Ia + " parafusos por apoio."]); }
var Ka = ia ? [ka("TS-5a banzo inferior sobre o frechal", Y.reacoes.P.Nmax, _.BI.b * _.FR.b, _.BI.b * 100, "Compressão ⊥ às fibras do frechal sob o banzo inferior da tesoura (apoio da tesoura)"),
ka("TS-5b frechal sobre o pilar", Y.reacoes.P.Nmax, _.FR.b * _.P.b, _.P.b * 100, "Compressão ⊥ às fibras do frechal sobre o topo do pilar")] : [];
if (Ka[0]) aa.apoios90.apoioTesouraFrechal = Ka[0]; if (Ka[1]) aa.apoios90.apoioFrechalPilar = Ka[1];
} else {
var La = Y.reacoes.PC, Ma = (Y.pesoPilar && Y.pesoPilar.PC) || 0, Na = Math.max(0.001, -La.Nmin + Ma), Oa = Math.max(0.001, -fa(La, "Nmin") + Ma);
aa.ligacoes.cumeeiraPilar = ha("cumeeira × pilar (chapa em T + garfo)", Na, Oa, La.Hmax, fa(La, "Hmax"), { b: _.PC.b, h: _.PC.h }, { apoioCompressao_kN: La.Nmax, descricao: "A cumeeira apoia no topo do pilar; chapa em T com abas (garfo) e pinos inox no pilar e na cumeeira: resiste à sucção do vento e à reação horizontal; compressão por contato (verificada ⊥ à fibra)." });
var Pa = ka("CP-1 viga de cumeeira sobre o pilar", La.Nmax, _.CM.b * _.PC.b, _.PC.b * 100, "Compressão ⊥ às fibras da viga de cumeeira sobre o topo do pilar (a chapa em T e o garfo não aliviam o contato)"); if (Pa) aa.apoios90.apoioCumeeiraPilar = Pa;
aa.ligacoes.caibroCumeeira = W(Z, "caibro × cumeeira", $.CB, ca, ea, 2, "Caibros apoiados na cumeeira, fixados por parafusos de rosca total inclinados a 45° (par cruzado) contra a sucção; o apoio é por contato.");
var Qa = Y.assento || { Nmax: 0, Nmin: 0, Hmax: 0 }, Ra = Math.max(0.001, -Qa.Nmin), Sa = 2, Ta;
for (; Sa <= 12; Sa += 2) { Ta = L({ F: Ra, n: Sa, anguloGraus: 0, Rax_d: ea }); if (Ta.ok) break; }
var Ua = 0.20, Va = _.FR.b, Wa = Qa.Nmax / (Ua * Va) / 1000;
aa.ligacoes.caibroFrechal = { descricao: "Assento DESLIZANTE do caibro no frechal: chapa de apoio 8 mm × 200 mm com FOLGA na direção transversal à parede (abre no plano do caibro, sem empuxo), RESTRINGE o vertical e o longitudinal; a cinta de tração (vento) é parafusada só no caibro e passa pela folga.",
cinta: { parafusos: Sa, Rax_d: ea, F_d: Ra, eta: Ta.eta, ok: Ta.ok }, apoio: { sigma_c90_MPa: Wa, comprimento_mm: Ua * 1000 }, longitudinal_kN: Qa.Hmax, ok: Ta.ok, eta: Ta.eta, passos: Ta.passos.concat(["Apoio: σc,90 = " + c(Qa.Nmax) + " kN / (" + c(Ua * 100, 0) + " × " + c(Va * 100, 0) + " cm) = " + c(Wa, 3) + " MPa; folga transversal ≥ 20 mm."]) };
aa.ligacoes.frechalPilar = ha("frechal × pilar (garfo no topo)", Math.max(0.001, -Y.reacoes.P.Nmin + ((Y.pesoPilar && Y.pesoPilar.P) || 0)), Math.max(0.001, -fa(Y.reacoes.P, "Nmin") + ((Y.pesoPilar && Y.pesoPilar.P) || 0)), Y.reacoes.P.Hmax, fa(Y.reacoes.P, "Hmax"), { b: _.P.b, h: _.P.h }, { apoioCompressao_kN: Y.reacoes.P.Nmax, descricao: "Frechal apoiado no topo do pilar com garfo (impede o rolamento) e pinos inox; sucção e reação horizontal." });
}
if (_.DX && $.DX && Math.max($.DX.Nt, $.DX.Nc) > 0) aa.ligacoes.contravDiagonal = ha("ponta da diagonal de madeira do contraventamento", Math.max($.DX.Nt, $.DX.Nc), Math.max(fa($.DX, "Nt"), fa($.DX, "Nc")), 0, 0, _.DX, { descricao: "Diagonal de madeira em X (águas e planos verticais): chapa interna de aço t = 8 mm em fenda + pinos inox nas duas pontas, presa ao banzo/terça por chapa e pinos (NBR 7190-1:2022, cap. 7); a diagonal trabalha à tração e à compressão (L0 = comprimento total, sem crédito do cruzamento)." }, ga("DX"));
if (_.DP && $.DP && Math.max($.DP.Nt, $.DP.Nc) > 0) aa.ligacoes.contravParede = ha("ponta da diagonal de madeira do painel da parede", Math.max($.DP.Nt, $.DP.Nc), Math.max(fa($.DP, "Nt"), fa($.DP, "Nc")), 0, 0, _.DP, { descricao: "Diagonal de madeira em X no painel da parede (pilar → frechal): chapa interna de aço t = 8 mm em fenda + pinos inox nas duas pontas, presa ao pilar e ao frechal (NBR 7190-1:2022, cap. 7); trabalha só à tração no modelo (sem crédito de compressão nem do cruzamento)." }, ga("DP"));
if (_.LB && $.LB && Math.max($.LB.Nt, $.LB.Nc) > 0) aa.ligacoes.contravLB = ha("ligação da linha de travamento LB ao banzo inferior", Math.max($.LB.Nt, $.LB.Nc), Math.max(fa($.LB, "Nt"), fa($.LB, "Nc")), 0, 0, _.LB, { descricao: "Linha de travamento LB (peça de madeira entre os banzos inferiores das tesouras): chapa interna de aço t = 8 mm em fenda + pinos inox nas duas pontas, presa ao banzo inferior da tesoura (NBR 7190-1:2022, 6.6.4 e cap. 7); a força é o ELU do vento do oitão somado à F1d = Nd/150 do banzo." });
[["contravDiagonal", _.DX], ["contravParede", _.DP]].forEach(function ($a) { var ab = aa.ligacoes[$a[0]]; if (!ab || !ab.pinos || !ab.pinos.nRigidez) return; var bb = T(Z, "x", ab.F_eq, 0, $a[1].b, $a[1].h, ba); if (bb.ok && ab.pinos.n > bb.n) { ab.pinos.nPorRigidez = true; ab.passos = (ab.passos || []).concat(["n de pinos por ponta elevado de " + bb.n + " (força) a " + ab.pinos.n + " pela RIGIDEZ do contraventamento (K_br,1 com o deslizamento Ku dos pinos, 2 planos de corte da chapa interna, NBR 7190-1:2022 6.6.2 e 7.1.12); o arranjo acima (colunas × linhas, a1, a3) é o redesenhado com esse n e cabe na peça."]); } });
if (Y.sistema !== "tesoura" && aa.ligacoes.caibroFrechal && aa.ligacoes.caibroFrechal.apoio && ia) { var Xa = ka("CP-3 caibro sobre o frechal (assento)", (Y.assento || {}).Nmax, 0.20 * _.FR.b, 20, "Compressão ⊥ às fibras do frechal sob a chapa de apoio do caibro (200 mm)"); if (Xa) { aa.apoios90.apoioCaibroFrechal = Xa; aa.ligacoes.caibroFrechal.apoio.eta = Xa.eta; } }
if (Y.fita && Y.fita.N != null && Y.fita.N > 0) { var Ya = (Y.fita.b != null ? Y.fita.b : 0.06) * 1000 * (Y.fita.e != null ? Y.fita.e : 0.002) * 1000 * 0.75, Za = 1.75 * Z.kmod / Z.gLig, _a = Y.fita.N / (Ya * 235 / 1.1 / 1000); aa.ligacoes.fita = { N_d: Y.fita.N, eta: _a, ok: _a <= 1, parafusosPorPonta: Math.max(8, Math.ceil((Y.fita.Neq != null ? Y.fita.Neq : Y.fita.N) / Za)), descricao: "Fita metálica perfurada 60 × 2,0 mm em X (águas e paredes) com tensor.", passos: ["Fita 60×2,0 (área líquida 75 %): N = " + c(Y.fita.N) + " kN ≤ " + c(Ya * 235 / 1.1 / 1000) + " kN → η = " + c(_a, 3) + "."] }; }
aa.verificacoes = Object.keys(aa.ligacoes).map(function ($a) { return { nome: $a, eta: aa.ligacoes[$a].eta, ok: aa.ligacoes[$a].ok !== false && aa.ligacoes[$a].eta <= 1 + 1e-9 }; }).concat(Object.keys(aa.apoios90).map(function ($a) { return { nome: $a, eta: aa.apoios90[$a].eta, ok: aa.apoios90[$a].ok !== false && aa.apoios90[$a].eta <= 1 + 1e-9 }; }));
aa.eta = Math.max.apply(null, aa.verificacoes.map(function ($a) { return $a.eta; })); aa.ok = aa.verificacoes.every(function ($a) { return $a.ok; });
aa.passos = []; Object.keys(aa.ligacoes).forEach(function ($a) { if (aa.ligacoes[$a].passos) aa.passos = aa.passos.concat(aa.ligacoes[$a].passos); }); Object.keys(aa.apoios90).forEach(function ($a) { aa.passos = aa.passos.concat(aa.apoios90[$a].passos); });
aa.normaFonte = { exemplarLicenciado: false, itens: h };
return aa;
}
function W(Y, Z, _, $, aa, ba, ca) {
var da = _.V, ea = _.VEq != null ? _.VEq : _.V, fa = ea * $, ga, ha;
for (ga = ba; ga <= 24; ga += 2) { ha = L({ F: ea + fa, n: ga, anguloGraus: 45, Rax_d: aa }); if (ha.ok) break; }
return { descricao: ca || "Terça apoiada no banzo superior da tesoura por cantoneira e parafusos de rosca total inclinados a 45° (par cruzado).", parafuso: "SFS WT-T-8,2 × 300 (ETA-12/0063)", porApoio: ga, Rax_d: aa, F_d: da, H_d: fa, eta: ha.eta, ok: ha.ok, passos: ["Reação do apoio = " + c(da) + " kN; componente ao longo da água H = V·tgθ = " + c(fa) + " kN (T + H na mesma verificação)."].concat(ha.passos) };
}
var X = {
cfg: g, PARAFUSOS: e, PADRAO: f, fh0: i, fhAlfa: k, MyRk: l,
chapaInterna: m, chapasExternas: p, madeiraMadeira: q, bordas: z,
grupoPinos: A, nefFator: B, dimGrupo: E, chapaMpl: F, chumbadorFtRd: G, chumbadorFvRd: H, placaBase: J,
roscaRaxd: K, roscaInclinada: L, reforcoTracaoNormal: M, pacoteT1: R, pacoteT2: V, pinosAxiais: T, PINOS_LMAX_PONTA: S,
chapaFinaCorteSimples: t, chapaCorteSimples: s, madeiraMadeiraSimples: r, classeChapa: n, k90De: j,
kserPino: u, kuPino: v, somaR2: y, kthetaChumbadores: w, emSerie: x, alfaN: P, rigidezBase: Q, fendilhamentoF90Rk: N, vergaNaV: O, NORMA: h, NOTA_ACO_Z: I
};
if (typeof module !== "undefined" && module.exports) module.exports = X;
else a.MadLig = X;
})(typeof window !== "undefined" ? window : this);
