/*RA:cffe961651c41c00e998f333e60e1408:1759b8a9d0b2d3125bca23de2be33b26*/
(function (a) {
"use strict";
function b(Y, Z) {
if (a[Y]) return a[Y];
if (typeof require === "function") { try { return require(Z); } catch (_) {} }
return null;
}
function c(Y) { return Array.isArray(Y) ? Y : []; }
function d(Y, Z) { var _ = Number(Y); return Y !== null && Y !== undefined && Y !== "" && typeof Y !== "boolean" && isFinite(_) ? _ : Z; }
function e() { return b("HidNormas", "./hidnormas.js"); }
function f() { return b("HidHidraulica", "./hidhidraulica.js"); }
var g = 2, h = 3, i = 4, j = 3;
function k(Y, Z) { return Y == null || !isFinite(Y) ? "—" : f().fmt(Y, Z == null ? g : Z); }
function l(Y) { return Y == null || !isFinite(Y) ? "—" : Y.toExponential(j).replace(".", ","); }
var m = {
R: 0.461526, TC: 647.096, PC: 22.064,
T_MIN: 273.15, T_R1_MAX: 623.15, T_B23_MAX: 863.15, T_R2_MAX: 1073.15, P_MAX: 100,
B23: [0.34805185628969e3, -0.11671859879975e1, 0.10192970039326e-2],
R1: { PS: 16.53, TS: 1386, A: 7.1, B: 1.222,
I: [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 3, 3, 3, 4, 4, 4, 5, 8, 8, 21, 23, 29, 30, 31, 32],
J: [-2, -1, 0, 1, 2, 3, 4, 5, -9, -7, -1, 0, 1, 3, -3, 0, 1, 3, 17, -4, 0, 6, -5, -2, 10, -8, -11, -6, -29, -31, -38, -39, -40, -41],
N: [0.14632971213167, -0.84548187169114, -0.37563603672040e1, 0.33855169168385e1, -0.95791963387872, 0.15772038513228,
-0.16616417199501e-1, 0.81214629983568e-3, 0.28319080123804e-3, -0.60706301565874e-3, -0.18990068218419e-1,
-0.32529748770505e-1, -0.21841717175414e-1, -0.52838357969930e-4, -0.47184321073267e-3, -0.30001780793026e-3,
0.47661393906987e-4, -0.44141845330846e-5, -0.72694996297594e-15, -0.31679644845054e-4, -0.28270797985312e-5,
-0.85205128120103e-9, -0.22425281908000e-5, -0.65171222895601e-6, -0.14341729937924e-12, -0.40516996860117e-6,
-0.12734301741641e-8, -0.17424871230634e-9, -0.68762131295531e-18, 0.14478307828521e-19, 0.26335781662795e-22,
-0.11947622640071e-22, 0.18228094581404e-23, -0.93537087292458e-25] },
R2: { PS: 1, TS: 540, B: 0.5,
J0: [0, 1, -5, -4, -3, -2, -1, 2, 3],
N0: [-0.96927686500217e1, 0.10086655968018e2, -0.56087911283020e-2, 0.71452738081455e-1, -0.40710498223928,
0.14240819171444e1, -0.43839511319450e1, -0.28408632460772, 0.21268463753307e-1],
I: [1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 4, 4, 4, 5, 6, 6, 6, 7, 7, 7, 8, 8, 9, 10, 10, 10, 16, 16, 18, 20, 20, 20, 21, 22, 23, 24, 24, 24],
J: [0, 1, 2, 3, 6, 1, 2, 4, 7, 36, 0, 1, 3, 6, 35, 1, 2, 3, 7, 3, 16, 35, 0, 11, 25, 8, 36, 13, 4, 10, 14, 29, 50, 57, 20, 35, 48, 21, 53, 39, 26, 40, 58],
N: [-0.17731742473213e-2, -0.17834862292358e-1, -0.45996013696365e-1, -0.57581259083432e-1, -0.50325278727930e-1,
-0.33032641670203e-4, -0.18948987516315e-3, -0.39392777243355e-2, -0.43797295650573e-1, -0.26674547914087e-4,
0.20481737692309e-7, 0.43870667284435e-6, -0.32277677238570e-4, -0.15033924542148e-2, -0.40668253562649e-1,
-0.78847309559367e-9, 0.12790717852285e-7, 0.48225372718507e-6, 0.22922076337661e-5, -0.16714766451061e-10,
-0.21171472321355e-2, -0.23895741934104e2, -0.59059564324270e-17, -0.12621808899101e-5, -0.38946842435739e-1,
0.11256211360459e-10, -0.82311340897998e1, 0.19809712802088e-7, 0.10406965210174e-18, -0.10234747095929e-12,
-0.10018179379511e-8, -0.80882908646985e-10, 0.10693031879409, -0.33662250574171, 0.89185845355421e-24,
0.30629316876232e-12, -0.42002467698208e-5, -0.59056029685639e-25, 0.37826947613457e-5, -0.12768608934681e-14,
0.73087610595061e-28, 0.55414715350778e-16, -0.94369707241210e-6] },
R4: [0.11670521452767e4, -0.72421316703206e6, -0.17073846940092e2, 0.12020824702470e5, -0.32325550322333e7,
0.14915108613530e2, -0.48232657361591e4, 0.40511340542057e6, -0.23855557567849, 0.65017534844798e3],
QUARTA: 4
};
var n = { TR: 647.096, RHOR: 322, MUR: 1e-6, ESC0: 100,
H0: [1.67752, 2.20462, 0.6366564, -0.241605],
H1: [
[5.20094e-1, 2.22531e-1, -2.81378e-1, 1.61913e-1, -3.25372e-2, 0, 0],
[8.50895e-2, 9.99115e-1, -9.06851e-1, 2.57399e-1, 0, 0, 0],
[-1.08374, 1.88797, -7.72479e-1, 0, 0, 0, 0],
[-2.89555e-1, 1.26613, -4.89837e-1, 0, 6.98452e-2, 0, -4.35673e-3],
[0, 0, -2.57040e-1, 0, 0, 8.72102e-3, 0],
[0, 1.20573e-1, 0, 0, 0, 0, -5.93264e-4]],
CRIT_T: [645.91, 650.77], CRIT_RHO: [245.8, 405.3] };
var o = { RU: 8.31432e3, M: 28.9644, BETA: 1.458e-6, S: 110.4, EXP: 1.5 };
var p = 273.15, q = 1e-6, r = 1e9, s = 1e6, t = 98.0665;
var u = 9.80665, v = 0.1;
var w = 4.1868;
var x = 20, y = 1e-10, z = 200, A = 3;
function B(Y, Z) { var _ = 0; for (var $ = 0; $ < Y; $++) _ += Z($); return _; }
function C(Y) {
var Z = m.R4, _ = Y + Z[8] / (Y - Z[9]);
var $ = _ * _ + Z[0] * _ + Z[1], aa = Z[2] * _ * _ + Z[3] * _ + Z[4], ba = Z[5] * _ * _ + Z[6] * _ + Z[7];
return Math.pow(2 * ba / (-aa + Math.sqrt(aa * aa - m.QUARTA * $ * ba)), m.QUARTA);
}
function D(Y) {
var Z = m.R4, _ = Math.pow(Y, 1 / m.QUARTA);
var $ = _ * _ + Z[2] * _ + Z[5], aa = Z[0] * _ * _ + Z[3] * _ + Z[6], ba = Z[1] * _ * _ + Z[4] * _ + Z[7];
var ca = 2 * ba / (-aa - Math.sqrt(aa * aa - m.QUARTA * $ * ba));
return (Z[9] + ca - Math.sqrt((Z[9] + ca) * (Z[9] + ca) - m.QUARTA * (Z[8] + Z[9] * ca))) / 2;
}
function E(Y) { return m.B23[0] + m.B23[1] * Y + m.B23[2] * Y * Y; }
function F(Y, Z) {
var _ = m.R1, $ = Y / _.PS, aa = _.TS / Z, ba = _.A - $, ca = aa - _.B, da = _.N.length;
var ea = B(da, function (na) { return _.N[na] * Math.pow(ba, _.I[na]) * Math.pow(ca, _.J[na]); });
var fa = B(da, function (na) { return -_.N[na] * _.I[na] * Math.pow(ba, _.I[na] - 1) * Math.pow(ca, _.J[na]); });
var ga = B(da, function (na) { return _.N[na] * _.I[na] * (_.I[na] - 1) * Math.pow(ba, _.I[na] - 2) * Math.pow(ca, _.J[na]); });
var ha = B(da, function (na) { return _.N[na] * Math.pow(ba, _.I[na]) * _.J[na] * Math.pow(ca, _.J[na] - 1); });
var ia = B(da, function (na) { return _.N[na] * Math.pow(ba, _.I[na]) * _.J[na] * (_.J[na] - 1) * Math.pow(ca, _.J[na] - 2); });
var ja = B(da, function (na) { return -_.N[na] * _.I[na] * Math.pow(ba, _.I[na] - 1) * _.J[na] * Math.pow(ca, _.J[na] - 1); });
var ka = m.R * Z, la = $ * fa * ka / (Y * 1000);
var ma = ka * 1000 * fa * fa / ((fa - aa * ja) * (fa - aa * ja) / (aa * aa * ia) - ga);
return { regiao: 1, v: la, rho: 1 / la, h: aa * ha * ka, u: ka * (aa * ha - $ * fa), s: m.R * (aa * ha - ea),
cp: -m.R * aa * aa * ia, w: Math.sqrt(ma) };
}
function G(Y, Z) {
var _ = m.R2, $ = Y / _.PS, aa = _.TS / Z, ba = aa - _.B, ca = _.N.length, da = _.N0.length;
var ea = Math.log($) + B(da, function (ra) { return _.N0[ra] * Math.pow(aa, _.J0[ra]); });
var fa = B(da, function (ra) { return _.N0[ra] * _.J0[ra] * Math.pow(aa, _.J0[ra] - 1); });
var ga = B(da, function (ra) { return _.N0[ra] * _.J0[ra] * (_.J0[ra] - 1) * Math.pow(aa, _.J0[ra] - 2); });
var ha = B(ca, function (ra) { return _.N[ra] * Math.pow($, _.I[ra]) * Math.pow(ba, _.J[ra]); });
var ia = B(ca, function (ra) { return _.N[ra] * _.I[ra] * Math.pow($, _.I[ra] - 1) * Math.pow(ba, _.J[ra]); });
var ja = B(ca, function (ra) { return _.N[ra] * _.I[ra] * (_.I[ra] - 1) * Math.pow($, _.I[ra] - 2) * Math.pow(ba, _.J[ra]); });
var ka = B(ca, function (ra) { return _.N[ra] * Math.pow($, _.I[ra]) * _.J[ra] * Math.pow(ba, _.J[ra] - 1); });
var la = B(ca, function (ra) { return _.N[ra] * Math.pow($, _.I[ra]) * _.J[ra] * (_.J[ra] - 1) * Math.pow(ba, _.J[ra] - 2); });
var ma = B(ca, function (ra) { return _.N[ra] * _.I[ra] * Math.pow($, _.I[ra] - 1) * _.J[ra] * Math.pow(ba, _.J[ra] - 1); });
var na = m.R * Z, oa = $ * (1 / $ + ia) * na / (Y * 1000);
var pa = 1 + 2 * $ * ia + $ * $ * ia * ia;
var qa = (1 - $ * $ * ja) + (1 + $ * ia - aa * $ * ma) * (1 + $ * ia - aa * $ * ma) / (aa * aa * (ga + la));
return { regiao: 2, v: oa, rho: 1 / oa, h: na * aa * (fa + ka), u: na * (aa * (fa + ka) - $ * (1 / $ + ia)),
s: m.R * (aa * (fa + ka) - (ea + ha)), cp: -m.R * aa * aa * (ga + la), w: Math.sqrt(na * 1000 * pa / qa) };
}
function H(Y, Z) {
if (!(Y > 0) || !(Z > 0)) return { regiao: null, motivo: "pressão e temperatura absolutas positivas" };
if (Z < m.T_MIN || Z > m.T_R2_MAX || Y > m.P_MAX) return { regiao: null, motivo: "fora da faixa da IAPWS-IF97 (273,15 a 1073,15 K, até 100 MPa)" };
if (Z <= m.T_R1_MAX) return { regiao: Y >= C(Z) ? 1 : 2 };
if (Z <= m.T_B23_MAX && Y > E(Z)) return { regiao: null, motivo: "região 3 da IF97 (perto do ponto crítico) não implementada" };
return { regiao: 2 };
}
function I(Y, Z) {
var _ = H(Y, Z);
if (!_.regiao) return { ok: false, motivo: _.motivo };
var $ = _.regiao === 1 ? F(Y, Z) : G(Y, Z);
$.ok = true; return $;
}
function J(Y, Z) {
var _ = Y / n.TR, $ = Z / n.RHOR;
var aa = B(n.H0.length, function (ha) { return n.H0[ha] / Math.pow(_, ha); });
var ba = n.ESC0 * Math.sqrt(_) / aa, ca = 0;
for (var da = 0; da < n.H1.length; da++) {
var ea = 0;
for (var fa = 0; fa < n.H1[da].length; fa++) ea += n.H1[da][fa] * Math.pow($ - 1, fa);
ca += Math.pow(1 / _ - 1, da) * ea;
}
var ga = Y > n.CRIT_T[0] && Y < n.CRIT_T[1] && Z > n.CRIT_RHO[0] && Z < n.CRIT_RHO[1];
return { mu: n.MUR * ba * Math.exp($ * ca), critico: ga };
}
function K(Y, Z) {
var _ = Z + p, $ = o.RU / o.M, aa = Y * 1000 / ($ * _), ba = o.BETA * Math.pow(_, o.EXP) / (_ + o.S);
return { R: $, rho: aa, mu: ba, nu: ba / aa, T_K: _ };
}
function L(Y, Z, _, $, aa, ba) {
var ca = f().area(_), da = Z / ca, ea = Y * 1000, fa = da * da * aa * ba, ga = Math.sqrt(fa), ha = ea, ia;
if (!(Z > 0)) return Y;
function ja(la) { return ea * ea - la * la - fa * ($ + 2 * Math.log(ea / la)); }
if (!(ga < ea) || ja(ga) < 0) return null;
for (ia = 0; ia < z; ia++) {
var ka = (ga + ha) / 2;
if (ja(ka) > 0) ga = ka; else ha = ka;
if (ha - ga <= y * ea) break;
}
return (ga + ha) / 2 / 1000;
}
function M(Y, Z) {
if (Z.pMan > Y.lim) { var _ = Z.pAbs * Z.pAbs - Y.b11c * Z.S * Z.L * Math.pow(Z.Q, Y.b11q) / Math.pow(Z.D, Y.b11d); return { formula: "B.1.1", dp: _ > 0 ? Z.pAbs - Math.sqrt(_) : null }; }
if (Z.gas === "gn") return { formula: "B.1.2 a (GN)", dp: Math.pow(Math.pow(Z.Q, Y.gq) / Y.gc, 1 / Y.gr) * Math.pow(Z.S, Y.gs) * Z.L / Math.pow(Z.D, Y.gd) };
return { formula: "B.1.2 b (GLP)", dp: Y.lc * Z.S * Z.L * Math.pow(Z.Q, Y.lq) / Math.pow(Z.D, Y.ld) };
}
function N(Y, Z) {
var _ = c(Z).filter(function ($) { return ($.c_de == null || Y >= $.c_de) && ($.c_ate == null || Y < $.c_ate); })[0];
if (!_) return null;
return _.f_constante != null ? _.f_constante : 100 / (1 + _.k * Math.pow(Y / _.divisor - _.c0, _.expoente));
}
var O = "industrial";
var P = {
vel: "ind.velocidade.recomendada", perda: "ind.perda.admissivel", rug: "ind.material.rugosidade",
E: "ind.material.elasticidade", alfa: "ind.material.dilatacao", S: "ind.material.tensao_admissivel",
fat: "ind.tubo.b31_3_fatores", fixos: "ind.dilatacao.pontos_fixos", ft: "ind.dilatacao.fator_ft", g15: "gas.15526.", gnVisc: "ind.gas.viscosidade_metano", glpVisc: "ind.gas.viscosidade_propano", oleo: "ind.oleo.propriedades",
oleoK: "ind.oleo.compressibilidade", gas: "ind.gas.propriedades", ar: "ind.ar.criterios", res: "ind.ar.reservatorio",
tubo: "ind.tubo."
};
var Q = {
aco_carbono: { tabela: "aco_carbono", nome: "Aço carbono (ASME B36.10M)", barlow: true, espec: "A106 Gr B" },
inox: { tabela: "inox", nome: "Aço inoxidável (ASME B36.19M)", barlow: true, espec: "A312 TP304" },
cobre: { tabela: "cobre", nome: "Cobre (NBR 13206)", barlow: false },
pead: { tabela: "pead_pe100", nome: "PEAD PE 100", barlow: false }
};
var R = { agua: 1, oleo: 1 }, S = { ar: 1, gn: 1, glp: 1, gas_ideal: 1 };
var T = {
"15526": { norma: "15526", prefixo: "gas.15526.", it: { param: "6.3", vel: "6.3", perda: "6.3", pmax: "6.2", formulas: "Anexo B", ensaio: "8.1", valvula: "7.4", seg: "Tabela 2" } },
"15358": { norma: "15358", prefixo: "gas.15358.", it: { param: "6.4", vel: "A.1 c)", perda: "A.1 a), b)", pmax: "6.1", formulas: "Anexo A", ensaio: "8.2", valvula: "7.4", seg: "Tabela 3" } }
};
var U = { comercial: 1, industrial: 1, nao_residencial: 1 };
function V(Y) {
var Z = (Y && Y.fluido) || {}, _ = (Y && Y.gas) || {}, $ = String(Z.tipo || "").toLowerCase();
if ($ !== "gn" && $ !== "glp") return null;
var aa = String(_.uso || "").toLowerCase().replace(/[áàâã]/g, "a").replace(/[éê]/g, "e").replace(/í/g, "i").replace(/[óôõ]/g, "o").replace(/ú/g, "u").replace(/ç/g, "c").replace(/[\s-]+/g, "_"), ba = String(_.norma || "").replace(/\D/g, ""), ca = d(Z.pressao_kPa, null), da = null, ea = null;
if (ba === "15526" || ba === "15358") { ea = T[ba]; da = { origem: "norma", motivo: "norma informada pelo RT (gas.norma = " + ba + ")" }; }
else if (aa === "residencial") { ea = T["15526"]; da = { origem: "uso", motivo: "uso residencial (gas.uso)" }; }
else if (U[aa]) { ea = T["15358"]; da = { origem: "uso", motivo: "uso " + aa.replace(/_/g, " ") + " (gas.uso): rede interna de instalação NÃO residencial" }; }
else {
ea = T["15526"]; da = { origem: "padrao", motivo: "uso " + (aa ? "\"" + aa + "\" não reconhecido" : "não informado") + ": 15526 provisória (padrão do motor), sem a norma confirmada" };
}
var fa = null;
if (!aa) fa = "informe o uso da instalação (residencial, comercial ou industrial): ele define a norma (15526 residencial; 15358 comercial/industrial)";
else if (aa !== "residencial" && !U[aa]) fa = "uso \"" + aa.replace(/_/g, " ") + "\" não reconhecido: informe residencial, comercial ou industrial (instalação mista: decidir por parte da rede)";
var ga = null;
if (ea.norma === "15526" && U[aa]) ga = "gas.norma = 15526 com uso " + aa.replace(/_/g, " ") + ": a NBR 15526 não vale para uso não residencial (escopo da 15358)";
if (ea.norma === "15358" && aa === "residencial") ga = "gas.norma = 15358 com uso residencial: a NBR 15358 não vale para uso residencial (escopo da 15526)";
return { norma: ea.norma, prefixo: ea.prefixo, it: ea.it, origem: da.origem, motivo: da.motivo, conflito: ga, pendencia: fa, uso: aa || null };
}
function W(Y, Z) {
Y = Y || {};
var _ = e(), $ = f();
var aa = V(Y) || { norma: "15526", prefixo: "gas.15526.", it: T["15526"].it, origem: "padrao", motivo: "", conflito: null, pendencia: null, uso: null }, ba = "NBR " + aa.norma, ca = Object.create(P);
ca.g15 = aa.prefixo;
var da = Z || _.contexto();
var ea = [];
function fa(xd, yd, zd) {
var Ad = ea.filter(function (Bd) { return Bd.chave === xd; })[0];
if (!Ad) { Ad = { chave: xd, motivo: yd, usadoEm: [] }; ea.push(Ad); }
if (zd && Ad.usadoEm.indexOf(zd) < 0) Ad.usadoEm.push(zd);
}
var ga = {
fixture: da.fixture,
consulta: function (xd, yd, zd, Ad) { var Bd = da.consulta(xd, yd, zd, Ad); if (!Bd.ok) fa(Bd.ref || xd, Bd.motivo, Ad); return Bd; },
linhas: function (xd, yd, zd) { var Ad = da.linhas(xd, yd, zd); if (!Ad) fa(xd, "tabela " + xd + " indisponível", zd); return Ad; },
pendencia: function (xd, yd, zd) { da.pendencia(xd, yd, zd); fa(xd, yd, zd); }
};
var ha = { versao: 1, sistema: O, status: "pendente", ok: false, fixture: !!da.fixture,
fluido: null, metodo: null, servico: Y.servico || null, material: Y.material || null,
trechos: [], consumidores: [], arComprimido: null, golpe: [], dilatacao: [],
premissas: [], verificacoes: [], avisos: [], problemas: [], pendencias: [], normas: [],
ops: [], opsDesfazer: [], aplicavel: !!(b("BimInst", "./biminst.js") && b("BimInst", "./biminst.js").SISTEMAS && b("BimInst", "./biminst.js").SISTEMAS.industrial), patch: "docs/hidro/PATCH-BIMINST-INDUSTRIAL.md", resumo: null };
function ia(xd, yd, zd) {
var Ad = _.fonte(xd); if (!Ad) return null;
var Bd = { chave: Ad.chave, norma: Ad.norma, edicao: Ad.edicao, doc: Ad.doc, url: Ad.url, pagina: Ad.pagina, tabela: (Ad.tabela || "") + (yd ? " — " + yd : ""), tipo: Ad.tipo };
if (zd && zd.fonte && typeof zd.fonte === "object") Object.keys(zd.fonte).forEach(function (Cd) { if (zd.fonte[Cd] != null && zd.fonte[Cd] !== "") Bd[Cd] = zd.fonte[Cd]; });
return Bd;
}
var ja = {
if97: { doc: "IAPWS R7-97(2012) — IAPWS-IF97", url: "https://iapws.org/technical-guidance/release/IF97-Rev", tipo: "primaria" },
visc: { doc: "IAPWS R12-08 — viscosidade da água (2008)", url: "https://iapws.org/technical-guidance/release/viscosity", tipo: "primaria" },
crc: { doc: "CRC Handbook of Chemistry and Physics, 97ª ed. (via HidHidraulica)", tipo: "primaria" },
ar: { doc: "U.S. Standard Atmosphere 1976 (gás ideal + Sutherland)", tipo: "primaria" },
mec: { doc: "mecânica dos fluidos/resistência dos materiais (fórmula física, referência no código)", tipo: "primaria" }
};
function ka(xd, yd, zd, Ad) { if (!ha.premissas.some(function (Bd) { return Bd.item === xd; })) ha.premissas.push({ item: xd, valor: yd, origem: zd || "padrao_motor", fonte: Ad || null }); }
function la(xd, yd, zd, Ad, Bd, Cd, Dd, Ed, Fd) {
var Gd = null;
if (Cd !== null && zd != null && Ad != null && isFinite(zd) && isFinite(Ad)) Gd = Fd === "min" ? (zd > 0 ? Ad / zd : null) : (Ad > 0 ? zd / Ad : null);
var Hd = { id: "ind-v" + ha.verificacoes.length, sistema: O, alvo: xd, nome: yd, valor: zd, limite: Ad, unidade: Bd || "", eta: Gd,
ok: Cd, status: Cd === null ? "pendente" : (Cd ? "ok" : "reprovado"), passos: Dd || [], fonte: Ed || null };
ha.verificacoes.push(Hd); return Hd;
}
function ma(xd, yd, zd, Ad) {
var Bd = Ad || { texto: "revisar com o RT" };
ha.avisos.push({ id: "ind-" + ha.avisos.length, sistema: O, gravidade: xd, texto: yd, elementos: zd || [], corrigir: Bd });
ha.problemas.push({ texto: yd, elementos: zd || [], acao: Bd });
}
function na(xd, yd, zd) { var Ad = _.consulta(xd, yd, zd); if (Ad.ok) da.consulta(xd, yd, zd); return Ad; }
function oa(xd, yd, zd) { var Ad = ga.linhas(xd, null, zd); if (!Ad) return null; return yd ? Ad.filter(function (Bd) { return Object.keys(yd).every(function (Cd) { return String(Bd[Cd]) === String(yd[Cd]); }); }) : Ad; }
var pa = Y.fluido || {}, qa = String(pa.tipo || "").toLowerCase();
var ra = Y.rede || {}, sa = ra.nos || {};
var ta = qa === "gn" || qa === "glp";
var ua = d(Y.altitude_m, null);
if (ua == null) { ua = 0; ka("altitude do local", "0 m (nível do mar) — não informada", "padrao_motor"); }
function va(xd) { var yd = sa[xd] || {}; return d(yd.cota, d(yd.y, 0)); }
function wa(xd) { return $.pressaoAtmosferica(ua + va(xd)); }
var xa = wa(ra.origem);
var ya = d(pa.temperatura_C, null), za = d(pa.pressao_kPa, null);
var Aa = d(Y.temperaturaAmbiente_C, ya);
var Ba = null;
if (!qa) ga.pendencia("entrada.industrial.fluido.tipo", "fluido não informado (agua, vapor, ar, oleo, gn, glp, gas_ideal)", "fluido");
if (ya == null && (qa !== "vapor" || pa.estado === "superaquecido")) ga.pendencia("entrada.industrial.fluido.temperatura_C", "temperatura de operação não informada", "fluido");
if (za == null) ga.pendencia("entrada.industrial.fluido.pressao_kPa", "pressão (manométrica) na origem não informada", "fluido");
if (R[qa]) Ba = "liquido"; else if (S[qa]) Ba = "gas"; else if (qa === "vapor") Ba = "vapor";
ha.metodo = Ba === "liquido" ? "Darcy-Weisbach + Colebrook-White (líquido incompressível, ρ e μ na temperatura de operação)"
: ta ? (aa.norma === "15358" ? "ABNT NBR 15358:2020 Anexo A (A.1.2 até 7,5 kPa; A.1.1 acima; vertical ΔP = c·H·(S − 1)), conferida por Darcy-Weisbach isotérmico (vale a maior se a norma ficar abaixo da tolerância do RT)" : "ABNT NBR 15526:2012 Anexo B (B.1.2 até 7,5 kPa; B.1.1 acima; vertical ΔP = c·H·(S − 1)), conferida por Darcy-Weisbach isotérmico (vale a maior se a norma ficar abaixo da tolerância do RT)")
: Ba === "gas" ? "escoamento isotérmico compressível de gás ideal (p1² − p2² = G²RT[fL/D + 2·ln(p1/p2)]; Shapiro 1953 / Crane TP-410)"
: Ba === "vapor" ? "Darcy-Weisbach por partes (" + x + " por trecho) com ρ e μ do vapor pela IAPWS-IF97/IAPWS 2008 na pressão local" : null;
var Ca = null, Da = null;
function Ea(xd, yd) {
if (Ba === "liquido" && qa === "agua") {
if (ya == null) return null;
var zd = ya + p, Ad = C(zd) * 1000;
if (xd != null && xd < Ad) { ga.pendencia("fluido.agua.saturacao", "água a " + k(ya) + " °C vaporiza abaixo de " + k(Ad) + " kPa abs (IF97 reg. 4): a pressão do trecho cai abaixo disso — risco de flash/cavitação", yd); }
var Bd = I(Math.max(xd || 0, Ad) / 1000, zd), Cd = $.agua(ya), Dd = !Cd.foraDaTabela;
if (!Bd.ok) { ga.pendencia("fluido.agua", Bd.motivo, yd); return null; }
var Ed = Dd ? Cd.rho : Bd.rho, Fd = Dd ? Cd.mu : J(zd, Bd.rho).mu;
return { rho: Ed, mu: Fd, nu: Fd / Ed, pv_kpa: Ad, w: Bd.w, K: Ed * Bd.w * Bd.w, T_K: zd,
fonte: Dd ? ja.crc : ja.if97, origem: Dd ? "CRC (HidHidraulica.agua)" : "IAPWS-IF97 reg. 1 + IAPWS 2008" };
}
if (Ba === "liquido" && qa === "oleo") {
if (!pa.nome) { ga.pendencia("entrada.industrial.fluido.nome", "óleo sem o nome da linha da tabela " + ca.oleo + " (ficha do fabricante)", yd); return null; }
var Gd = oa(ca.oleo, { fluido: pa.nome }, yd); if (!Gd) return null;
Gd = Gd.filter(function (Ud) { return d(Ud.T_C, null) != null && d(Ud.rho_kg_m3, null) != null && d(Ud.nu_cSt, null) != null; }).sort(function (Ud, Vd) { return Ud.T_C - Vd.T_C; });
var Hd = null, Id = null;
Gd.forEach(function (Ud) { if (Ud.T_C <= ya) Hd = Ud; if (Id == null && Ud.T_C >= ya) Id = Ud; });
if (!Hd || !Id) { ga.pendencia(ca.oleo + "[" + pa.nome + "]", "temperatura " + k(ya) + " °C fora da faixa da ficha de " + pa.nome + " (sem extrapolação)", yd); return null; }
var Jd = Id.T_C === Hd.T_C ? 0 : (ya - Hd.T_C) / (Id.T_C - Hd.T_C);
var Kd = Hd.rho_kg_m3 + (Id.rho_kg_m3 - Hd.rho_kg_m3) * Jd;
var Ld = Math.exp(Math.log(Hd.nu_cSt) + (Math.log(Id.nu_cSt) - Math.log(Hd.nu_cSt)) * Jd) * q;
ka("viscosidade do óleo entre linhas da ficha", "interpolação log-linear em T entre " + Hd.T_C + " e " + Id.T_C + " °C", "padrao_motor");
var Md = Da === null ? (Da = (function () { var Ud = na(ca.oleoK, { fluido: pa.nome }, "K_GPa"); return Ud.ok ? Ud : false; })()) : Da;
return { rho: Kd, mu: Ld * Kd, nu: Ld, pv_kpa: d(Hd.pv_kPa, null), K: Md ? Md.valor * r : null, w: Md ? Math.sqrt(Md.valor * r / Kd) : null,
T_K: ya + p, fonte: ia(ca.oleo, pa.nome, Hd), origem: "ficha do fabricante (" + ca.oleo + ")" };
}
if (Ba === "vapor") {
if (xd == null) return null;
if (pa.estado === "superaquecido" && ya == null) return null;
var Nd = xd / 1000, Od = D(Nd), Pd = pa.estado === "superaquecido" ? ya + p : Od;
if (!(Nd <= m.R1.PS) || Od > m.T_R1_MAX) { ga.pendencia("fluido.vapor.regiao3", "vapor a " + k(xd) + " kPa abs: saturação na região 3 da IF97 (acima de 16,53 MPa), não implementada", yd); return null; }
if (pa.estado === "superaquecido" && !(Pd > Od)) { ga.pendencia("fluido.vapor.superaquecimento", "vapor superaquecido a " + k(ya) + " °C abaixo da saturação (" + k(Od - p) + " °C) em " + k(xd) + " kPa abs", yd); return null; }
var Qd = I(Nd, Pd);
if (!Qd.ok || Qd.regiao !== 2) {
Qd = Pd <= Od + y ? G(Nd, Pd) : null;
if (!Qd) { ga.pendencia("fluido.vapor", "estado fora das regiões 1/2 da IF97 a " + k(xd) + " kPa abs", yd); return null; }
}
var Rd = J(Pd, Qd.rho);
if (Rd.critico) { ga.pendencia("fluido.vapor.viscosidade_critica", "estado no recorte crítico da IAPWS 2008 (§2.7): o fator μ̄2 não é desprezível e não está implementado", yd); return null; }
return { rho: Qd.rho, mu: Rd.mu, nu: Rd.mu / Qd.rho, T_K: Pd, Tsat_C: Od - p, h: Qd.h, w: Qd.w, fonte: ja.if97, origem: "IAPWS-IF97 reg. 2/4 + IAPWS 2008" };
}
if (Ba === "gas") {
if (ya == null || xd == null) return null;
if (qa === "ar") { var Sd = K(xd, ya); return { rho: Sd.rho, mu: Sd.mu, nu: Sd.nu, R: Sd.R, T_K: Sd.T_K, fonte: ja.ar, origem: "ar seco — gás ideal + Sutherland" }; }
if (!Ca) Ca = Fa(yd);
if (!Ca.ok) return null;
var Td = xd * 1000 / (Ca.R * (ya + p));
return { rho: Td, mu: Ca.mu, nu: Ca.mu != null ? Ca.mu / Td : null, S: Ca.S, R: Ca.R, T_K: ya + p, fonte: Ca.fonte, origem: Ca.origem };
}
return null;
}
function Fa(xd) {
var yd = d(pa.massaMolar_kg_kmol, null), zd = d(pa.viscosidade_Pa_s, null), Ad = pa.fonte ? { doc: String(pa.fonte), tipo: "secundaria" } : null, Bd = "entrada (RT)";
if (ta) {
var Cd = (oa(ca.g15 + "parametros", { gas: qa }, xd) || [])[0], Dd = d(pa.densidadeRelativa, null), Ed = d(pa.pci_kcal_m3, null);
if (Dd != null && pa.fonte) ka("densidade relativa do " + qa, Dd + " (distribuidora: " + pa.fonte + ")", "entrada"); else Dd = Cd ? d(Cd.densidade_relativa, null) : null;
if (Ed != null && pa.fonte) ka("PCI do " + qa, Ed + " kcal/m³ (distribuidora: " + pa.fonte + ")", "entrada"); else Ed = Cd ? d(Cd.pci_kcal_m3, null) : null;
if (Dd == null) { ga.pendencia(ca.g15 + "parametros[" + qa + "]", "densidade relativa do gás sem fonte", xd); return { ok: false }; }
yd = Dd * o.M; Ad = ia(ca.g15 + "parametros", aa.it.param, Cd); Bd = ca.g15 + "parametros (M = S·M_ar)";
var Fd = qa === "gn" ? ca.gnVisc : ca.glpVisc;
if (zd == null && ya != null) {
var Gd = (_.linhas(Fd) || []).slice().sort(function (Id, Jd) { return Id.T_C - Jd.T_C; });
for (var Hd = 1; Hd < Gd.length; Hd++) if (Gd[Hd - 1].T_C <= ya && Gd[Hd].T_C >= ya) {
zd = (Gd[Hd - 1].mu_uPa_s + (Gd[Hd].mu_uPa_s - Gd[Hd - 1].mu_uPa_s) * (ya - Gd[Hd - 1].T_C) / (Gd[Hd].T_C - Gd[Hd - 1].T_C)) * q;
da.consulta(Fd, null, "T_C");
ka("viscosidade do " + qa + " (conferência por Darcy)", "a do " + (qa === "gn" ? "metano" : "propano") + " a " + k(ya) + " °C (NIST WebBook): " + l(zd) + " Pa·s", "norma", ia(Fd, "NIST"));
break; }
}
return { ok: true, R: o.RU / yd, M: yd, S: Dd, pci: Ed, mu: zd, fonte: Ad, origem: Bd };
}
if (yd == null) { ga.pendencia(ca.gas + "[" + qa + "].massa_molar", "massa molar/densidade relativa do gás sem fonte", xd); return { ok: false }; }
if (zd == null) { ga.pendencia(ca.gas + "[" + qa + "].viscosidade", "viscosidade dinâmica do gás sem fonte (Reynolds e fator de atrito dependem dela)", xd); return { ok: false }; }
if (!pa.fonte) { ga.pendencia("entrada.industrial.fluido.fonte", "massa molar/viscosidade informadas sem a fonte", xd); return { ok: false }; }
return { ok: true, R: o.RU / yd, M: yd, mu: zd, fonte: Ad, origem: Bd };
}
var Ga = za != null ? za + xa : null;
var Ha = Ba ? Ea(Ga, "fluido na origem") : null;
if (Ba === "vapor" && pa.estado !== "superaquecido") ka("vapor saturado SECO (título 1) em toda a rede", "condensado retirado pelos purgadores; perda de calor não reduz o título na conta", "padrao_motor");
if (Ba === "gas") ka("gás ideal (Z = 1)" + (qa === "gn" ? "" : " e escoamento isotérmico"), "temperatura do gás = " + k(ya) + " °C em toda a rede; desnível pela coluna de gás ρ·g·Δz com a atmosfera na cota de cada nó", "padrao_motor", ja.mec);
if (Ba === "vapor") ka("temperatura do vapor no trecho", pa.estado === "superaquecido" ? "constante = " + k(ya) + " °C (sem perda de calor)" : "a de saturação na pressão local", "padrao_motor", ja.if97);
ha.fluido = { tipo: qa, nome: pa.nome || null, estado: Ba, estadoVapor: Ba === "vapor" ? (pa.estado || "saturado") : null, temperatura_C: Ba === "vapor" && Ha ? Ha.T_K - p : ya,
pressao_kPa: za, pressaoAbs_kPa: Ga, pAtm_kPa: xa,
rho: Ha ? Ha.rho : null, mu: Ha ? Ha.mu : null, nu: Ha ? Ha.nu : null, w: Ha ? Ha.w || null : null,
fonte: Ha ? Ha.fonte : null, origem: Ha ? Ha.origem : null,
passos: Ha ? ["p abs = " + k(za) + " + " + k(xa) + " (atmosfera ISO 2533 a " + k(ua + va(ra.origem)) + " m) = " + k(Ga) + " kPa",
"ρ = " + k(Ha.rho, i) + " kg/m³; μ = " + l(Ha.mu) + " Pa·s (" + Ha.origem + ")"] : [] };
var Ia = c(ra.trechos), Ja = c(ra.consumidores);
var Ka = Q[Y.material];
if (Y.material === "cobre" && (qa === "refrigerante" || /frigor|refriger/i.test(String(Y.servico || "")))) {
ga.pendencia("tubo.7541", "linha frigorígena em cobre segue a NBR 7541 (tubo de refrigeração), não a NBR 13206 — fora da base", "material");
Ka = null;
}
if (!Ka && Y.material !== "cobre") ga.pendencia("entrada.industrial.material", "material da rede não informado ou fora da lista (" + Object.keys(Q).join(", ") + ")", "rede");
if (!ra.origem || !Ia.length) ga.pendencia("entrada.industrial.rede", "rede sem origem ou sem trechos", "rede");
var La = {}, Ma = {};
Ia.forEach(function (xd) { Ma[xd.id] = xd; [xd.de, xd.para].forEach(function (yd) { (La[yd] = La[yd] || []).push(xd); }); });
var Na = {}, Oa = {}, Pa = [], Qa = {}, Ra = ra.origem ? [ra.origem] : [], Sa = false;
Qa[ra.origem] = true;
while (Ra.length) {
var Ta = Ra.shift();
c(La[Ta]).forEach(function (xd) {
if (Na[Ta] === xd) return;
var yd = xd.de === Ta ? xd.para : xd.de;
if (Qa[yd]) { if (Na[yd] !== xd) Sa = true; return; }
Qa[yd] = true; Na[yd] = xd; (Oa[Ta] = Oa[Ta] || []).push(xd); Pa.push({ t: xd, de: Ta, para: yd }); Ra.push(yd);
});
}
if (Sa) ma("erro", "rede em MALHA (anel): o motor dimensiona só rede ramificada", Ia.map(function (xd) { return xd.id; }), { texto: "abrir o anel (um trecho normalmente fechado) e calcular de novo" });
Ia.forEach(function (xd) { if (!Qa[xd.de] || !Qa[xd.para]) ma("erro", "trecho " + xd.id + " não se liga à origem " + ra.origem, [xd.id], { texto: "ligar o trecho à rede ou apagá-lo" }); });
function Ua(xd) { var yd = []; while (Na[xd]) { yd.unshift(Na[xd]); xd = Na[xd].de === xd ? Na[xd].para : Na[xd].de; } return yd; }
var Va = d(Y.fuga_frac, null), Wa = d(Y.reservaFutura_frac, 0), Xa = d(Y.simultaneidade, null);
if (Ba === "gas" && qa === "ar" && Va == null) ga.pendencia("entrada.industrial.fuga_frac", "fuga de ar comprimido não declarada (fração da demanda)", "ar comprimido");
if (Xa != null) ka("fator de simultaneidade (RT)", k(Xa) + " nos trechos com mais de um consumidor a jusante; nunca abaixo do maior consumidor", "entrada");
if (Va) ka("fuga declarada", k(Va * 100) + " % somados em todos os trechos (lado seguro)", "entrada");
if (Wa) ka("reserva para ampliação", k(Wa * 100) + " %", "entrada");
var Ya = (1 + (Va || 0)) * (1 + Wa);
var Za = Aa != null ? K(xa, Aa) : null;
var _a = Ja.map(function (xd) {
var yd = null, zd = [], Ad = "consumidor " + xd.id;
if (xd.vazao_kg_h != null) { yd = d(xd.vazao_kg_h, 0) / 3600; zd.push("ṁ = " + k(xd.vazao_kg_h) + " kg/h"); }
else if (xd.vazao_l_min_livre != null && qa === "ar") {
if (!Za) ga.pendencia("entrada.industrial.temperaturaAmbiente_C", "temperatura do ar livre aspirado não informada", Ad);
else { yd = d(xd.vazao_l_min_livre, 0) / 1000 / (3600 / 60) * Za.rho * d(xd.utilizacao, 1) * d(xd.quantidade, 1);
zd.push("ar livre: " + k(xd.vazao_l_min_livre) + " L/min × " + d(xd.quantidade, 1) + " un × utilização " + k(d(xd.utilizacao, 1)) + " × ρ(" + k(xa) + " kPa; " + k(Aa) + " °C) = " + k(Za.rho, i) + " kg/m³ → ṁ = " + l(yd) + " kg/s"); }
}
else if (xd.vazao_m3_h != null && Ha && Ba === "liquido") { yd = d(xd.vazao_m3_h, 0) / 3600 * Ha.rho; zd.push("ṁ = " + k(xd.vazao_m3_h) + " m³/h × ρ " + k(Ha.rho, i) + " = " + l(yd) + " kg/s"); }
else if (xd.vazao_ls != null && Ha && Ba === "liquido") { yd = d(xd.vazao_ls, 0) / 1000 * Ha.rho; zd.push("ṁ = " + k(xd.vazao_ls) + " L/s × ρ = " + l(yd) + " kg/s"); }
else if (xd.vazao_m3_h != null && Ba === "gas" && xd.referencia && Ha && d(xd.referencia.p_kPa_abs, null) != null && d(xd.referencia.T_C, null) != null) {
var Bd = xd.referencia.p_kPa_abs * 1000 / (Ha.R * (xd.referencia.T_C + p));
yd = d(xd.vazao_m3_h, 0) / 3600 * Bd;
zd.push("ṁ = " + k(xd.vazao_m3_h) + " m³/h (ref. " + xd.referencia.p_kPa_abs + " kPa abs, " + xd.referencia.T_C + " °C) × ρ_ref " + k(Bd, i) + " = " + l(yd) + " kg/s");
}
if (ta && yd == null && Ca && Ca.ok) {
var Cd = d(xd.potencia_kcal_h, null), Dd = "entrada";
if (Cd == null && xd.potencia_kW != null) Cd = d(xd.potencia_kW, 0) * 3600 / w;
if (Cd == null && xd.aparelho && aa.norma === "15526") { var Ed = ga.consulta(ca.g15 + "potencias", { aparelho: xd.aparelho }, "kcal_h", Ad); if (Ed.ok) { Cd = Ed.valor; Dd = "Anexo D (" + xd.aparelho + ")"; } }
var Fd = xd.vazao_m3_h != null ? d(xd.vazao_m3_h, null) : null, Gd = Qb(Ad);
if (Gd && (Cd != null || Fd != null) && (Fd != null || Ca.pci != null)) {
var Hd = Fd != null ? Fd : Cd / Ca.pci, Id = Gd.pref * 1000 / (Ca.R * (Gd.Tref + p));
yd = Hd / 3600 * Id; xd._pot = Cd;
zd.push(Fd != null ? "Q = " + k(Fd, h) + " m³/h (20 °C, 1 atm)" : "Q = C/PCI = " + k(Cd, 0) + " kcal/h (" + Dd + ") / " + Ca.pci + " = " + k(Hd, h) + " m³/h");
}
}
if (yd == null) ga.pendencia("entrada.industrial.consumidor[" + xd.id + "].vazao", "vazão do consumidor " + xd.id + " sem unidade compatível com o fluido (kg/h; L/s ou m³/h p/ líquido; L/min livre p/ ar; m³/h + referência p/ gás)", Ad);
if (!Qa[xd.no]) ma("erro", "consumidor " + xd.id + " no nó " + xd.no + " fora da rede", [xd.id], { texto: "ligar o ponto de consumo a um trecho da rede" });
return { id: xd.id, no: xd.no, m_kg_s: yd, pot_kcal_h: xd._pot != null ? xd._pot : null, alimenta: xd.alimenta || "aparelho", pressaoMin_kPa: d(xd.pressaoMin_kPa, null), fontePressao: xd.fontePressao || null, passos: zd, valvula: xd.valvula || null };
});
var $a = {}; _a.forEach(function (xd) { ($a[xd.no] = $a[xd.no] || []).push(xd); });
function ab(xd) { var yd = ($a[xd] || []).slice(); c(Oa[xd]).forEach(function (zd) { var Ad = zd.de === xd ? zd.para : zd.de; yd = yd.concat(ab(Ad)); }); return yd; }
var bb = Y.servico;
if (!bb && !ta) ga.pendencia("entrada.industrial.servico", "serviço não informado (linha de " + ca.vel + ")", "critérios");
var cb = ta ? ga.consulta(ca.g15 + "limites", { parametro: "velocidade_max_ms" }, "valor", "velocidade máxima (" + ba + " " + aa.it.vel + ")") : bb ? ga.consulta(ca.vel, { servico: bb }, "v_max_ms", "velocidade máxima do serviço " + bb) : { ok: false };
var db = cb.ok ? d(cb.valor, null) : null, eb = cb.ok && !ta ? d(cb.linha.v_min_ms, null) : null, fb = cb.ok ? (ta ? ia(ca.g15 + "limites", aa.it.vel, cb.linha) : ia(ca.vel, bb, cb.linha)) : null;
if (ta) bb = bb || "gas_" + qa + "_" + aa.norma;
var gb = null;
if (Y.perdaAdmissivel && Y.perdaAdmissivel.fonte) gb = { valor: d(Y.perdaAdmissivel.valor, null), unidade: Y.perdaAdmissivel.unidade || "kPa", base: "total", fonte: { doc: String(Y.perdaAdmissivel.fonte), tipo: "secundaria" }, origem: "entrada" };
else if (bb) {
var hb = na(ca.perda, { servico: bb }, "valor");
if (hb.ok) gb = { valor: d(hb.valor, null), unidade: hb.linha.unidade, base: hb.linha.base, comprimento_ref_m: hb.linha.comprimento_ref_m, fonte: ia(ca.perda, bb, hb.linha), origem: "tabela" };
}
var ib = { kPa: 1, bar: 100, Pa: 1 / 1000 };
var jb = {};
if (ta) ["aparelho", "regulador"].forEach(function (xd) { var yd = ga.consulta(ca.g15 + "limites", { parametro: "perda_max_" + xd + "_frac" }, "valor", "perda máxima (" + ba + " " + aa.it.perda + ")"); if (yd.ok) jb[xd] = { frac: d(yd.valor, null), fonte: ia(ca.g15 + "limites", aa.it.perda, yd.linha) }; });
if (ta) gb = { valor: 1, unidade: "fracao15526", fonte: null };
function kb(xd) {
if (ta) { var yd = jb[xd.alimenta === "regulador" ? "regulador" : "aparelho"]; if (!yd) return null; gb.fonte = yd.fonte; return yd.frac * (Ga - xa); }
if (!gb || gb.valor == null) return null;
if (gb.unidade === "fracao") return gb.valor * (Ga - xa);
var zd = ib[gb.unidade]; if (zd == null) return null;
if (gb.base === "por_comprimento") { var Ad = Ua(xd.no).reduce(function (Cd, Dd) { return Cd + d(Dd.comprimento_m, 0); }, 0), Bd = d(gb.comprimento_ref_m, null);
return Bd ? gb.valor * zd * Ad / Bd : null; }
return gb.valor * zd;
}
function lb(xd) { if (ta) { var yd = jb[xd.alimenta === "regulador" ? "regulador" : "aparelho"]; return k(yd.frac * 100) + " % da pressão de operação (trecho que alimenta " + (xd.alimenta === "regulador" ? "regulador" : "aparelho") + ", " + ba + " " + aa.it.perda + ")"; }
return gb.unidade === "fracao" ? gb.valor * 100 + " % da pressão na origem"
: gb.base === "por_comprimento" ? gb.valor + " " + gb.unidade + " por " + gb.comprimento_ref_m + " m × " + k(Ua(xd.no).reduce(function (zd, Ad) { return zd + d(Ad.comprimento_m, 0); }, 0)) + " m de caminho"
: gb.valor + " " + gb.unidade; }
function mb(xd, yd) { return (Ga - xa) - (yd - wa(xd.no)); }
var nb = [];
if (Ka) {
var ob = ga.linhas(ca.tubo + Ka.tabela, null, "tubos de " + Ka.nome) || [];
nb = ob.map(function (xd) {
var yd = d(xd.de_mm, null), zd = d(xd.e_mm, null);
return { dn: String(xd.dn), de_mm: yd, e_mm: zd, di_mm: yd != null && zd != null ? yd - 2 * zd : null, serie: String(xd.serie), linha: xd };
}).filter(function (xd) { return xd.di_mm > 0; });
}
var pb = Ka ? ga.consulta(ca.rug, { material: Y.material }, "epsilon_mm", "rugosidade de " + Y.material) : { ok: false };
var qb = pb.ok ? d(pb.valor, null) / 1000 : null;
var rb = d((Y.projeto || {}).pressao_kPa, za), sb = d((Y.projeto || {}).temperatura_C, Ba === "vapor" && Ha ? Ha.T_K - p : ya);
if ((Y.projeto || {}).pressao_kPa == null && rb != null) ka("pressão de projeto", "= pressão de operação na origem (" + k(rb) + " kPa), sem margem — o RT informa projeto.pressao_kPa", "padrao_motor");
if ((Y.projeto || {}).temperatura_C == null && sb != null) ka("temperatura de projeto", "= de operação (" + k(sb) + " °C)", "padrao_motor");
var tb = d((Y.projeto || {}).sobreespessura_mm, null);
if (tb == null) { tb = 0; ka("sobreespessura de corrosão", "0 mm (não informada pelo RT)", "padrao_motor"); }
var ub = (Y.projeto || {}).especificacao || (Ka && Ka.espec);
var vb = (Y.projeto || {}).costura || "sem_costura";
if (Ka && Ka.barlow && !(Y.projeto || {}).especificacao) ka("especificação do tubo", ub + " (" + vb.replace("_", " ") + ")", "padrao_motor");
function wb(xd, yd) { var zd = ga.consulta(ca.fat, { parametro: xd }, "valor", yd); return zd.ok ? d(zd.valor, null) : null; }
function xb(xd, yd) {
var zd = oa(ca.S, { material: Y.material, especificacao: ub }, yd);
if (!zd || !zd.length) { if (zd) ga.pendencia(ca.S + "[" + Y.material + ", " + ub + "]", "sem linha de tensão admissível para " + ub, yd); return null; }
zd = zd.slice().sort(function (Dd, Ed) { return Dd.T_C - Ed.T_C; });
if (xd > zd[zd.length - 1].T_C) { ga.pendencia(ca.S + "[" + ub + ", " + xd + " °C]", "temperatura acima da tabela de tensão admissível", yd); return null; }
if (xd <= zd[0].T_C) return { S: zd[0].S_MPa, linha: zd[0] };
for (var Ad = 1; Ad < zd.length; Ad++) if (zd[Ad].T_C >= xd) { var Bd = zd[Ad - 1], Cd = zd[Ad]; return { S: Bd.S_MPa + (Cd.S_MPa - Bd.S_MPa) * (xd - Bd.T_C) / (Cd.T_C - Bd.T_C), linha: Cd, interp: [Bd.T_C, Cd.T_C] }; }
return null;
}
var yb = d((Y.projeto || {}).fatorJunta, null), zb = d((Y.projeto || {}).fatorW, null), Ab = (Y.projeto || {}).fonteFatores;
var Bb = {};
function Cb(xd) {
var yd = xd.dn + "|" + xd.serie; if (Bb[yd]) return Bb[yd];
var zd = "classe de pressão " + xd.dn + " " + xd.serie, Ad = { Pmax_kPa: null, passos: [], fonte: null, barlow: null };
if (sb == null) { Ad.passos.push("temperatura de projeto não informada"); return (Bb[yd] = Ad); }
if (Ka.barlow) {
var Bd = xb(sb, zd), Cd = null, Dd = null, Ed = null;
if (Y.material === "aco_carbono") { var Fd = ga.consulta("tubo.5590.parametros", { parametro: "tolerancia_espessura_frac" }, "valor", zd); Cd = Fd.ok ? d(Fd.valor, null) : null; }
else Cd = wb("tolerancia_espessura_frac", zd);
if (Y.material === "aco_carbono" && !Bd && !ha.avisos.some(function (Od) { return Od.id === "ind-5590-ensaio"; })) {
var Gd = "classe de pressão do aço-carbono pendente: a NBR 5590 só dá a pressão de ENSAIO hidrostático (S = 0,60·LE, 5.7.2) e diz (5.7.7) que ela não é referência de projeto nem de pressão de trabalho — a tensão admissível de projeto (ASME B31.3 Tab. A-1) segue sem fonte";
var Hd = { texto: "informar a tensão admissível de projeto com a fonte (ASME B31.3) — não usar a pressão de ensaio da 5590" };
ha.avisos.push({ id: "ind-5590-ensaio", sistema: O, gravidade: "aviso", texto: Gd, elementos: [], corrigir: Hd });
ha.problemas.push({ texto: Gd, elementos: [], acao: Hd });
}
if (vb === "sem_costura") { Dd = wb("E_sem_costura", zd); Ed = 1; }
else {
if (yb != null && Ab) Dd = yb; else Dd = wb("E_erw", zd);
if (zb != null && Ab) Ed = zb;
else { var Id = na(ca.fat, { parametro: "W_ate_510C" }, "valor"); if (Id.ok) Ed = d(Id.valor, null);
else ga.pendencia("entrada.industrial.projeto.fatorW", "tubo com costura: fator W de redução da solda (ASME B31.3 302.3.5) sem fonte — informar fatorW + fonteFatores", zd); }
}
if (Bd && Dd != null && Ed != null && Cd != null) {
var Jd = xd.e_mm * (1 - Cd);
Ad.Pmax_kPa = 2 * Bd.S * Dd * Ed * (Jd - tb) / xd.de_mm * 1000;
Ad.barlow = { S: Bd.S, E: Dd, W: Ed, tmin: Jd };
Ad.passos = ["S(" + k(sb) + " °C) = " + k(Bd.S) + " MPa (" + ub + (Bd.interp ? ", interpolada entre " + Bd.interp.join(" e ") + " °C" : "") + "); E = " + Dd + "; W = " + Ed,
"t mín. = e·(1 − tol) = " + k(xd.e_mm) + "·(1 − " + Cd + ") = " + k(Jd, h) + " mm",
"P máx. adm. = 2·S·E·W·(t mín − c)/D = " + k(Ad.Pmax_kPa) + " kPa (Barlow, D externo)"];
Ad.fonte = ia(ca.S, ub, Bd.linha);
} else Ad.passos.push("tensão admissível, fator de junta/solda ou tolerância de espessura sem fonte: classe de pressão pendente");
} else if (Y.material === "cobre") {
var Kd = d(xd.linha.pressao_max_servico_MPa, null), Ld = ga.consulta("tubo.13206.parametros", { parametro: "temperatura_max_sem_reducao_C" }, "valor", zd);
if (Kd == null) ga.pendencia(ca.tubo + "cobre[" + xd.dn + " " + xd.serie + "].pressao_max_servico", "pressão máxima de serviço do tubo de cobre sem valor (NBR 13206 Tabela A.1)", zd);
else if (!Ld.ok) { }
else if (sb > Ld.valor) ga.pendencia(ca.tubo + "cobre.temperatura", "projeto a " + k(sb) + " °C acima de " + Ld.valor + " °C: a NBR 13206 não traz redução da pressão de serviço por temperatura", zd);
else { Ad.Pmax_kPa = Kd * 1000; Ad.passos = ["pressão máxima de serviço (NBR 13206 Tabela A.1, informativa) = " + Kd + " MPa = " + k(Ad.Pmax_kPa) + " kPa (até " + Ld.valor + " °C, sem redução)"]; Ad.fonte = ia(ca.tubo + "cobre", xd.dn + " " + xd.serie, xd.linha); }
} else if (Y.material === "pead") {
var Md = d(xd.linha.pn_bar, null), Nd = d(xd.linha.T_ref_C, null);
if (Md == null) ga.pendencia(ca.tubo + "pead_pe100[" + xd.dn + " " + xd.serie + "].pn", "PN do tubo sem valor no catálogo", zd);
else if (Nd == null || sb > Nd) ga.pendencia(ca.tubo + "pead_pe100.temperatura_referencia", "PN do PEAD vale na temperatura de referência do catálogo; o fator de redução por temperatura não tem fonte na base", zd);
else { Ad.Pmax_kPa = Md * 100; Ad.passos = ["PN " + Md + " bar = " + k(Ad.Pmax_kPa) + " kPa a " + Nd + " °C (catálogo)"]; Ad.fonte = ia(ca.tubo + "pead_pe100", xd.dn + " " + xd.serie); }
}
return (Bb[yd] = Ad);
}
function Db(xd, yd) {
var zd = Cb(xd), Ad = { ok: null, Pmax_kPa: zd.Pmax_kPa, passos: zd.passos.slice(), fonte: zd.fonte };
if (yd == null) { Ad.passos.push("pressão de projeto não informada"); return Ad; }
if (zd.Pmax_kPa == null) return Ad;
Ad.ok = yd <= zd.Pmax_kPa + y;
if (zd.barlow) Ad.passos.push("t req. = P·D/(2·S·E·W) + c = " + k(yd / 1000, h) + "·" + k(xd.de_mm) + "/(2·" + k(zd.barlow.S) + "·" + zd.barlow.E + "·" + zd.barlow.W + ") + " + k(tb) + " = " + k(yd / 1000 * xd.de_mm / (2 * zd.barlow.S * zd.barlow.E * zd.barlow.W) + tb, h) + " mm");
Ad.passos.push("P no trecho = " + k(yd) + " kPa " + (Ad.ok ? "≤" : ">") + " P máx. " + k(zd.Pmax_kPa) + " kPa");
return Ad;
}
var Eb = Y.serie != null ? String(Y.serie) : null;
var Fb = {};
nb.forEach(function (xd) { (Fb[xd.dn] = Fb[xd.dn] || []).push(xd); });
var Gb = Object.keys(Fb).map(function (xd) {
var yd = Fb[xd].slice().sort(function (zd, Ad) { return zd.e_mm - Ad.e_mm; });
if (Eb) yd = yd.filter(function (zd) { return zd.serie === Eb; });
return yd.length ? { dn: xd, series: yd, di_mm: yd[0].di_mm } : null;
}).filter(Boolean).sort(function (xd, yd) { return xd.di_mm - yd.di_mm; });
if (Ka && nb.length && !Gb.length) ma("erro", "nenhum tubo de " + Ka.nome + (Eb ? " série " + Eb : "") + " no catálogo", [], { texto: "trocar material/série" });
var Hb = {};
function Ib(xd) { for (var yd = 0; yd < Gb.length; yd++) if (Gb[yd].dn === String(xd)) return yd; return -1; }
function Jb(xd) { var yd = xd.idx >= 0 ? Gb[xd.idx] : null; return yd ? yd.series[Math.min(xd.sIdx || 0, yd.series.length - 1)] : null; }
Pa.forEach(function (xd) {
var yd = xd.t, zd = c(Y.travados).indexOf(yd.id) >= 0 || yd.travado, Ad = yd.dn != null ? Ib(yd.dn) : -1, Bd = 0;
if (zd && Ad >= 0 && yd.serie != null) Gb[Ad].series.forEach(function (Cd, Dd) { if (Cd.serie === String(yd.serie)) Bd = Dd; });
Hb[yd.id] = { idx: zd ? Ad : 0, sIdx: Bd, travado: zd, dnModelo: yd.dn != null ? String(yd.dn) : null, serieModelo: yd.serie, materialModelo: yd.material, sistemaModelo: yd.sistema };
if (zd && Ad < 0) ma("erro", "trecho travado " + yd.id + " com DN " + yd.dn + " fora do catálogo de " + (Ka ? Ka.nome : "?"), [yd.id], { texto: "destravar ou escolher um DN da tabela" });
});
var Kb = (Y.gas || {}).tipoInstalacao, Lb = ta && aa.norma === "15526" ? (ga.linhas(ca.g15 + "simultaneidade", null, "Anexo E") || []) : [];
if (ta && aa.norma === "15358") ka("fator de simultaneidade", Xa != null ? "declarado pelo RT: " + k(Xa) + " (a NBR 15358 não tem tabela; 6.3 e 6.4 admitem 'eventual simultaneidade')" : "NÃO aplicado: a NBR 15358 não tabela o fator (6.3, 6.4) — soma das potências nominais, lado seguro; o RT pode declarar ent.simultaneidade com justificativa", "norma");
if (ta && aa.norma === "15526") ka("fator de simultaneidade (Anexo E)", Kb === "predial_coletiva" ? "aplicado pela potência a jusante de cada trecho" : "NÃO aplicado (" + (Kb || "tipo de instalação não informado: lado seguro") + " — o Anexo E não vale para unidade única, comércio nem grande consumo)", "norma", ia(ca.g15 + "simultaneidade", "Anexo E"));
function Mb(xd) { var yd = ab(xd.para).filter(function (Bd) { return Bd.m_kg_s != null; });
if (!ta || Kb !== "predial_coletiva" || !yd.length || yd.some(function (Bd) { return Bd.pot_kcal_h == null; })) return null;
var zd = yd.reduce(function (Bd, Cd) { return Bd + Cd.pot_kcal_h; }, 0), Ad = N(zd, Lb); return Ad == null ? null : { C: zd, F: Ad }; }
function Nb(xd) { var yd = ab(xd.para).filter(function (Cd) { return Cd.m_kg_s != null; }); if (!yd.length) return 0;
var zd = Mb(xd); if (zd) return yd.reduce(function (Cd, Dd) { return Cd + Dd.m_kg_s; }, 0) * zd.F / 100;
var Ad = yd.reduce(function (Cd, Dd) { return Cd + Dd.m_kg_s; }, 0), Bd = Math.max.apply(null, yd.map(function (Cd) { return Cd.m_kg_s; }));
return (yd.length > 1 && Xa != null ? Math.max(Bd, Xa * Ad) : Ad) * Ya; }
function Ob(xd, yd, zd) {
var Ad = xd.t, Bd = Nb(xd), Cd = d(Ad.comprimento_m, null), Dd = yd.di_mm / 1000, Ed = $.area(Dd), Fd = va(xd.para) - va(xd.de);
var Gd = { m: Bd, D: Dd, pIn: zd, pOut: null, v: null, Re: null, f: null, perda_kPa: null, passos: [], pend: false };
if (Cd == null) { ga.pendencia("entrada.industrial.trecho[" + Ad.id + "].comprimento_m", "comprimento do trecho não informado", "trecho " + Ad.id); Gd.pend = true; return Gd; }
if (qb == null || !Ba) { Gd.pend = true; return Gd; }
var Hd = 0, Id = 0;
c(Ad.conexoes).forEach(function (me) { var ne = d(me.n, 1); if (me.k != null) Hd += d(me.k, 0) * ne; if (me.leq_m != null) Id += d(me.leq_m, 0) * ne; });
if (Ba === "liquido") {
var Jd = Ea(zd, "trecho " + Ad.id); if (!Jd) { Gd.pend = true; return Gd; }
var Kd = Bd / Jd.rho, Ld = $.darcy(Kd, Dd, Cd + Id, qb, Jd.nu), Md = $.perdaK(Hd, Ld.v);
Gd.v = Ld.v; Gd.Re = Ld.Re; Gd.f = Ld.f; Gd.vOut = Ld.v;
Gd.perda_kPa = (Ld.hf + Md) * Jd.rho * $.G / 1000;
Gd.pOut = zd - Gd.perda_kPa - Fd * Jd.rho * $.G / 1000;
Gd.passos = Ld.passos.concat(["ΣK = " + k(Hd) + " → hK = " + k(Md, i) + " m", "Δp atrito = ρ·g·(hf + hK) = " + k(Gd.perda_kPa) + " kPa; desnível " + k(Fd) + " m",
"p saída = " + k(zd) + " − " + k(Gd.perda_kPa) + " − ρ·g·Δz = " + k(Gd.pOut) + " kPa abs"]);
return Gd;
}
if (ta) { var Nd = Sb(xd, yd, zd, Gd, Bd, Cd, Id, Hd, Ed, Fd), Od = Mb(xd); if (Od && Nd.passos) Nd.passos.unshift("C = " + k(Od.C, 0) + " kcal/h → F = " + k(Od.F) + " % (Anexo E)"); if (Od) Nd.simultaneidade = Od; return Nd; }
if (Ba === "gas") {
var Pd = Ea(zd, "trecho " + Ad.id); if (!Pd) { Gd.pend = true; return Gd; }
var Qd = Bd / Ed * Dd / Pd.mu, Rd = $.fatorAtrito(Qd, qb / Dd), Sd = Rd.f * (Cd + Id) / Dd + Hd;
var Td = L(zd, Bd, Dd, Sd, Pd.R, Pd.T_K);
Gd.Re = Qd; Gd.f = Rd.f; Gd.v = Bd / (Pd.rho * Ed);
if (Td == null) { Gd.pOut = null; Gd.choque = true; Gd.passos = ["Re = " + Math.round(Qd) + "; f = " + k(Rd.f, i), "a vazão não se sustenta no trecho (pressão zera / escoamento crítico)"]; return Gd; }
Gd.perda_kPa = zd - Td;
var Ud = Ea(Td, "trecho " + Ad.id); Td -= (Pd.rho + (Ud ? Ud.rho : Pd.rho)) / 2 * $.G * Fd / 1000;
Gd.pOut = Td; Gd.vOut = Bd * Pd.R * Pd.T_K / (Td * 1000) / Ed;
Gd.passos = ["G = ṁ/A = " + k(Bd / Ed) + " kg/(m²·s); Re = G·D/μ = " + Math.round(Qd) + "; f (" + (Rd.regime === "laminar" ? "64/Re" : "Colebrook") + ") = " + k(Rd.f, i),
"f·(L + Leq)/D + ΣK = " + k(Sd, h), "p1² − p2² = G²·R·T·[fL/D + 2·ln(p1/p2)] → p2 = " + k(Td) + " kPa abs (Δp = " + k(Gd.perda_kPa) + " kPa)",
"v entrada = " + k(Gd.v, h) + " m/s; v saída = " + k(Gd.vOut, h) + " m/s"];
return Gd;
}
if (Ba === "vapor") {
var Vd = zd, Wd = (Cd + Id) / x, Xd = Hd / x, Yd = 0, Zd = null, _d = null;
for (var $d = 0; $d < x; $d++) {
var ae = Ea(Vd, "trecho " + Ad.id); if (!ae) { Gd.pend = true; return Gd; }
var be = Bd / (ae.rho * Ed), ce = Bd / Ed * Dd / ae.mu, de = $.fatorAtrito(ce, qb / Dd).f;
var ee = (de * Wd / Dd + Xd) * ae.rho * be * be / 2 / 1000;
var fe = Ea(Vd - ee / 2, "trecho " + Ad.id); if (!fe) { Gd.pend = true; return Gd; }
var ge = Bd / (fe.rho * Ed), he = Bd / Ed * Dd / fe.mu, ie = $.fatorAtrito(he, qb / Dd).f;
var je = (ie * Wd / Dd + Xd) * fe.rho * ge * ge / 2 / 1000;
Vd -= je; if (!(Vd > 0)) { Gd.choque = true; Gd.passos = ["a pressão zera no trecho: vazão grande demais para o diâmetro"]; return Gd; }
var ke = Ea(Vd, "trecho " + Ad.id); if (!ke) { Gd.pend = true; return Gd; }
Yd = Math.max(Yd, Bd / (ke.rho * Ed)); if ($d === 0) { Zd = de; _d = ce; Gd.v = be; }
}
Gd.perda_kPa = zd - Vd;
var le = Ea(Vd, "trecho " + Ad.id); if (le) Vd -= le.rho * $.G * Fd / 1000;
Gd.pOut = Vd; Gd.vOut = Yd; Gd.Re = _d; Gd.f = Zd;
Gd.passos = ["Re (entrada) = " + Math.round(_d) + "; f = " + k(Zd, i) + "; " + x + " partes de " + k(Wd, h) + " m",
"Δp = Σ (f·ΔL/D + ΣK/N)·ρ·v²/2 com ρ(p) da IF97 → p saída = " + k(Vd) + " kPa abs (Δp = " + k(Gd.perda_kPa) + " kPa)",
"v entrada = " + k(Gd.v, h) + " m/s; v saída = " + k(Yd, h) + " m/s"];
return Gd;
}
Gd.pend = true; return Gd;
}
var Pb = null;
function Qb(xd) {
if (Pb) return Pb.ok ? Pb : null;
var yd = ga.linhas(ca.g15 + "formulas", null, xd) || [], zd = ga.linhas(ca.g15 + "limites", null, xd) || [];
function Ad(Bd, Cd) { var Dd = Bd.filter(function (Ed) { return Ed.parametro === Cd; })[0]; return Dd ? d(Dd.valor, null) : null; }
Pb = { b11c: Ad(yd, "b11_coef"), b11q: Ad(yd, "b11_exp_q"), b11d: Ad(yd, "b11_exp_d"),
gc: Ad(yd, "b12gn_coef"), gq: Ad(yd, "b12gn_exp_q"), gd: Ad(yd, "b12gn_exp_d"), gs: Ad(yd, "b12gn_exp_s"), gr: Ad(yd, "b12gn_exp_raiz"),
lc: Ad(yd, "b12glp_coef"), lq: Ad(yd, "b12glp_exp_q"), ld: Ad(yd, "b12glp_exp_d"),
vc: Ad(yd, "vertical_coef"), velc: Ad(yd, "vel_coef"), velp0: Ad(yd, "vel_p0_kgf_cm2"),
lim: Ad(zd, "limite_formula_kpa"), Tref: Ad(zd, "q_ref_T_C"), pref: Ad(zd, "q_ref_p_kPa") };
Pb.ok = yd.length && zd.length && Object.keys(Pb).every(function (Bd) { return Pb[Bd] != null; });
if (!Pb.ok && (yd.length || zd.length)) ga.pendencia(ca.g15 + "formulas", "fórmulas/limites do " + aa.it.formulas + " da " + ba + " incompletos na tabela", xd);
Pb.fonte = ia(ca.g15 + "formulas", aa.it.formulas);
return Pb.ok ? Pb : null;
}
var Rb = [];
function Sb(xd, yd, zd, Ad, Bd, Cd, Dd, Ed, Fd, Gd) {
var Hd = xd.t, Id = "trecho " + Hd.id, Jd = Qb(Id), Kd = Ea(zd, Id);
if (!Jd || !Kd || !Ca) { Ad.pend = true; return Ad; }
if (Ed > 0) { ga.pendencia("entrada.industrial.trecho[" + Hd.id + "].conexoes", "rede de gás pela " + ba + ": conexões em COMPRIMENTO EQUIVALENTE (" + (aa.norma === "15358" ? "do fabricante das conexões e válvulas ou literatura técnica, A.1" : "Tabela C.4 ou do fabricante") + "), não em K", Id); Ad.pend = true; return Ad; }
var Ld = Ca.S, Md = Jd.pref * 1000 / (Ca.R * (Jd.Tref + p)), Nd = Bd / Md * 3600, Od = Cd + Dd, Pd = yd.di_mm, Qd = Pd / 1000;
var Rd = zd - wa(xd.de);
var Sd = M(Jd, { gas: qa, pMan: Rd, pAbs: zd, S: Ld, L: Od, Q: Nd, D: Pd });
if (aa.norma === "15358") Sd.formula = Sd.formula.replace(/^B\./, "A.");
if (Sd.dp == null) { Ad.choque = true; Ad.passos = [Sd.formula + ": a pressão zera no trecho"]; return Ad; }
var Td = Sd.dp, Ud = null, Vd = "norma";
if (Kd.mu != null) {
var Wd = Bd / Fd * Qd / Kd.mu, Xd = $.fatorAtrito(Wd, qb / Qd), Yd = L(zd, Bd, Qd, Xd.f * Od / Qd, Kd.R, Kd.T_K);
Ad.Re = Wd; Ad.f = Xd.f;
if (Yd == null) { Ad.choque = true; Ad.passos = ["conferência por Darcy: a vazão bloqueia no trecho"]; return Ad; }
Ud = zd - Yd;
var Zd = na("ind.gas.criterio_conferencia", { parametro: "tolerancia_norma_abaixo_darcy_frac" }, "valor");
if (!Zd.ok) ga.pendencia("ind.gas.criterio_conferencia", "tolerância da conferência por Darcy (decisão do RT) sem tabela", Id);
else if (Sd.dp < Ud * (1 - Zd.valor)) { Td = Ud; Vd = "darcy"; Rb.push(Hd.id); }
} else ka("conferência física da perda do gás", "indisponível: viscosidade do gás sem fonte — vale só a fórmula da norma", "padrao_motor");
Ad.gas = { formula: Sd.formula, norma_kPa: Sd.dp, darcy_kPa: Ud, adotado: Vd, Q_m3h: Nd, S: Ld };
var _d = Jd.vc * Gd * (Ld - 1), $d = Rd - Td - _d;
Ad.perda_kPa = Td;
Ad.pOut = $d + wa(xd.para);
Ad.v = Jd.velc * Nd / ((Rd / t + Jd.velp0) * Pd * Pd);
Ad.vOut = Jd.velc * Nd / (($d / t + Jd.velp0) * Pd * Pd);
Ad.passos = ["Q = " + k(Nd, h) + " m³/h (" + Jd.Tref + " °C; " + Jd.pref + " kPa); S = " + k(Ld, h) + "; LT = L + Leq = " + k(Od) + " m; P = " + k(Rd, h) + " kPa",
Sd.formula + " (" + ba + " " + aa.it.formulas + "): ΔP = " + k(Sd.dp, i) + " kPa",
Ud == null ? "conferência por Darcy indisponível (viscosidade sem fonte)" : "conferência Darcy isotérmico: ΔP = " + k(Ud, i) + " kPa → adotada a " + (Vd === "darcy" ? "de DARCY (a norma ficou abaixo da tolerância do RT)" : "da norma"),
"vertical: ΔP = " + Jd.vc + "·" + k(Gd) + "·(" + k(Ld, h) + " − 1) = " + k(_d, i) + " kPa → P final = " + k($d, h) + " kPa",
"V = " + Jd.velc + "·Q/((P + " + Jd.velp0 + ")·D²) = " + k(Ad.vOut, h) + " m/s (" + (aa.norma === "15358" ? "A.1.3" : "B.1.3") + ")"];
return Ad;
}
function Tb(xd, yd) {
if (rb == null) return null;
var zd = Ba === "liquido" && Ha ? Ha.rho * $.G * (va(ra.origem) - Math.min(va(xd.de), va(xd.para))) / 1000 : 0, Ad = 0;
c(yd).forEach(function (Bd) { if (Bd.dp != null && Bd.cam.indexOf(xd.t) >= 0) Ad = Math.max(Ad, Bd.dp); });
return rb + Math.max(0, zd) + Ad;
}
function Ub(xd) {
var yd = [];
if (Ba !== "liquido") return yd;
_a.forEach(function (zd) {
if (!zd.valvula) return;
var Ad = Ua(zd.no), Bd = "golpe de aríete " + zd.id, Cd = { c: zd, cam: Ad, dp: null, motivo: null };
yd.push(Cd);
var Dd = d(zd.valvula.tempoFechamento_s, null);
if (Dd == null) { Cd.motivo = "sem tempo de fechamento"; if (xd) ga.pendencia("entrada.industrial.consumidor[" + zd.id + "].valvula.tempoFechamento_s", "tempo de fechamento da válvula (ficha do atuador) não informado", Bd); return; }
var Ed = Ad[Ad.length - 1], Fd = Ed && Vb[Ed.id], Gd = Fd && Fd.tb;
if (!Gd || Fd.v == null || !Ha) { Cd.motivo = "trecho final sem cálculo"; return; }
var Hd = xd ? ga.consulta(ca.E, { material: Y.material }, "E_GPa", Bd) : _.consulta(ca.E, { material: Y.material }, "E_GPa");
var Id = Ha.K, Jd = Ad.reduce(function (Qd, Rd) { return Qd + d(Rd.comprimento_m, 0); }, 0);
if (Id == null && xd) ga.pendencia(ca.oleoK + "[" + (pa.nome || qa) + "]", "módulo de compressibilidade do óleo sem fonte (celeridade)", Bd);
if (!Hd.ok || Id == null) { Cd.motivo = "módulo de elasticidade do tubo ou compressibilidade do fluido sem fonte"; return; }
var Kd = Hd.valor * r, Ld = Gd.di_mm / 1000, Md = Gd.e_mm / 1000;
var Nd = Math.sqrt((Id / Ha.rho) / (1 + Id * Ld / (Kd * Md))), Od = 2 * Jd / Nd, Pd = Dd <= Od;
Cd.dp = (Pd ? Ha.rho * Nd * Fd.v : 2 * Ha.rho * Jd * Fd.v / Dd) / 1000;
Cd.tc = Dd; Cd.a = Nd; Cd.L = Jd; Cd.Tcrit = Od; Cd.rapido = Pd; Cd.v = Fd.v; Cd.Kf = Id; Cd.cE = Hd;
});
return yd;
}
var Vb = {};
function Wb() {
Vb = {};
var xd = {}; xd[ra.origem] = Ga;
Pa.forEach(function (yd) {
var zd = Hb[yd.t.id], Ad = Jb(zd), Bd = xd[yd.de];
if (!Ad || Bd == null) { Vb[yd.t.id] = { pend: true, pIn: Bd, pOut: null }; xd[yd.para] = null; return; }
var Cd = Ob(yd, Ad, Bd); Cd.tb = Ad; Vb[yd.t.id] = Cd; xd[yd.para] = Cd.pOut;
});
return xd;
}
var Xb = {};
if (Gb.length && Ba && Ga != null) {
if (db == null) ma("aviso", "sem velocidade recomendada com fonte para o serviço " + (bb || "?") + ": o DN sai só da perda admissível/pressão requerida", [], { texto: "informar o serviço da tabela " + ca.vel });
Pa.forEach(function (xd) {
var yd = Hb[xd.t.id]; if (yd.travado) return;
var zd = Nb(xd), Ad = Ea(Ga, "trecho " + xd.t.id); if (!Ad || db == null) return;
for (var Bd = 0; Bd < Gb.length; Bd++) { if (zd / (Ad.rho * $.area(Gb[Bd].di_mm / 1000)) <= db) { yd.idx = Bd; return; } }
yd.idx = Gb.length - 1; yd.semOpcao = true;
});
var Yb = Gb.length * Math.max(1, Pa.length);
var Zb = function () { for (var xd = 0; xd < Yb; xd++) {
Xb = Wb();
var yd = null;
Pa.some(function (zd) { var Ad = Vb[zd.t.id], Bd = Hb[zd.t.id];
if (!Bd.travado && (Ad.choque || (db != null && Ad.vOut != null && Ad.vOut > db)) && Bd.idx < Gb.length - 1) { yd = zd.t.id; return true; } return false; });
if (!yd) _a.some(function (zd) {
var Ad = Xb[zd.no], Bd = kb(zd), Cd = Ua(zd.no).some(function (Fd) { return Vb[Fd.id] && Vb[Fd.id].choque; });
var Dd = (Ad == null && Cd) || (Ad != null && ((Bd != null && mb(zd, Ad) > Bd) || (zd.pressaoMin_kPa != null && Ad - wa(zd.no) < zd.pressaoMin_kPa)));
if (!Dd || zd.m_kg_s == null) return false;
var Ed = Ua(zd.no).filter(function (Fd) { return !Hb[Fd.id].travado && Hb[Fd.id].idx < Gb.length - 1; });
if (!Ed.length) return false;
Ed.sort(function (Fd, Gd) { var Hd = Vb[Fd.id], Id = Vb[Gd.id]; return (Id.choque ? Infinity : Id.perda_kPa || 0) - (Hd.choque ? Infinity : Hd.perda_kPa || 0); });
yd = Ed[0].id; return true;
});
if (!yd) break;
Hb[yd].idx++; Hb[yd].sIdx = 0;
} };
Zb();
for (var _b = 0; _b < Gb.length + 1; _b++) {
var $b = Ub(false), ac = false;
Pa.forEach(function (xd) {
var yd = Hb[xd.t.id], zd = Gb[yd.idx]; if (!zd || yd.travado || Eb) return;
var Ad = Tb(xd, $b), Bd = 0;
if (Ad == null) return;
for (Bd = 0; Bd < zd.series.length; Bd++) { var Cd = Cb(zd.series[Bd]).Pmax_kPa; if (Cd == null || Ad <= Cd + y) break; }
if (Bd >= zd.series.length) Bd = zd.series.length - 1;
if (Bd !== (yd.sIdx || 0)) { yd.sIdx = Bd; ac = true; }
});
if (!ac) break;
Zb();
}
} else Xb = Wb();
var bc = Ub(true);
Pa.forEach(function (xd) {
var yd = xd.t, zd = Hb[yd.id], Ad = Vb[yd.id] || {}, Bd = Ad.tb || Jb(zd), Cd = Tb(xd, bc), Dd = Bd ? Db(Bd, Cd) : { ok: null, passos: [] };
var Ed = { id: yd.id, de: xd.de, para: xd.para, material: Y.material, dnModelo: zd.dnModelo, dn: Bd ? Bd.dn : null, serie: Bd ? Bd.serie : null,
de_mm: Bd ? Bd.de_mm : null, e_mm: Bd ? Bd.e_mm : null, di_mm: Bd ? Bd.di_mm : null, travado: zd.travado,
comprimento_m: d(yd.comprimento_m, null), vazao_kg_h: Ad.m != null ? Ad.m * 3600 : null, velocidade_ms: Ad.v, velocidadeSaida_ms: Ad.vOut,
Re: Ad.Re, f: Ad.f, perda_kPa: Ad.perda_kPa, gas: Ad.gas || null, simultaneidade: Ad.simultaneidade || null, pressaoMontante_kPa: Ad.pIn != null ? Ad.pIn - wa(xd.de) : null, pressaoJusante_kPa: Ad.pOut != null ? Ad.pOut - wa(xd.para) : null,
classe: { ok: Dd.ok, P_kPa: Cd, Pmax_kPa: Dd.Pmax_kPa, passos: Dd.passos }, status: "ok", passos: Ad.passos || [], pendencias: [] };
if (!Bd) { Ed.status = "pendente"; Ed.pendencias.push("sem tubo comercial"); }
if (Ad.pend) { Ed.status = "pendente"; Ed.pendencias.push("hidráulica pendente (ver pendências)"); }
ha.trechos.push(Ed);
var Fd = "trecho " + yd.id;
if (db != null && (Ad.vOut != null || Ad.v != null)) {
var Gd = Math.max(Ad.v || 0, Ad.vOut || 0), Hd = Gd <= db;
la(yd.id, "velocidade ≤ recomendada (" + bb + ")", Gd, db, "m/s", Hd, ["v = ṁ/(ρ·A) com ρ " + (Ba === "liquido" ? "do líquido" : "na saída do trecho (a maior v)") + " = " + k(Gd, h) + " m/s ≤ " + db + " m/s"], fb);
if (!Hd) ma("erro", "trecho " + yd.id + ": velocidade " + k(Gd) + " m/s acima da recomendada " + db + " m/s" + (zd.travado ? " (trecho travado)" : " mesmo no maior DN do catálogo"), [yd.id],
{ texto: zd.travado ? "destravar o trecho " + yd.id + " para o motor aumentar o DN" : "dividir a vazão em duas linhas ou usar material com DN maior" });
if (eb != null && Gd < eb) ma("info", "trecho " + yd.id + ": velocidade " + k(Gd) + " m/s abaixo da faixa recomendada (" + eb + "–" + db + " m/s)", [yd.id], { texto: "conferir se o DN não ficou superdimensionado (custo) — não reprova" });
} else if (Bd && !Ad.pend) la(yd.id, "velocidade ≤ recomendada", Ad.vOut || Ad.v || null, null, "m/s", null, ["velocidade recomendada do serviço sem fonte (" + ca.vel + ")"], null);
if (Ad.choque) ma("erro", "trecho " + yd.id + ": a vazão não passa (pressão zera no trecho)", [yd.id], { texto: "aumentar o DN ou a pressão na origem" });
if (Bd) {
var Id = ["P no trecho = projeto " + k(rb) + " kPa + coluna estática até a cota mais baixa + maior golpe que passa nele = " + k(Cd) + " kPa"];
if (Dd.ok === null) la(yd.id, "classe de pressão (" + Bd.dn + " " + Bd.serie + ")", Cd, null, "kPa", null, Id.concat(Dd.passos.length ? Dd.passos : ["sem fonte para a classe de pressão"]), null);
else { la(yd.id, "classe de pressão (" + Bd.dn + " " + Bd.serie + ")", Cd, Dd.Pmax_kPa, "kPa", Dd.ok, Id.concat(Dd.passos), Dd.fonte);
if (!Dd.ok) ma("erro", "trecho " + yd.id + ": " + Bd.dn + " série " + Bd.serie + " não aguenta " + k(Cd) + " kPa no trecho (máx. " + k(Dd.Pmax_kPa) + ")", [yd.id], { texto: "material/série mais resistente, DN maior (golpe menor) ou fechamento mais lento" }); }
}
if (!c(yd.conexoes).length) ma("aviso", "trecho " + yd.id + " sem conexões/válvulas informadas: perda localizada fora da conta", [yd.id], { texto: "informar as conexões (K do fabricante ou comprimento equivalente) do trecho " + yd.id });
if (Bd && zd.dnModelo != null && zd.dnModelo !== Bd.dn && !zd.travado) { ha.ops.push({ op: "instAlterar", id: yd.id, dn: Bd.dn, serie: Bd.serie, material: Y.material, sistema: O }); ha.opsDesfazer.unshift({ op: "instAlterar", id: yd.id, dn: zd.dnModelo, serie: zd.serieModelo, material: zd.materialModelo, sistema: zd.sistemaModelo }); }
});
_a.forEach(function (xd) {
var yd = Xb[xd.no], zd = Ua(xd.no), Ad = kb(xd), Bd = "consumidor " + xd.id, Cd = wa(xd.no);
var Dd = { id: xd.id, no: xd.no, vazao_kg_h: xd.m_kg_s != null ? xd.m_kg_s * 3600 : null, pressao_kPa: yd != null ? yd - Cd : null,
perdaTotal_kPa: yd != null && Ga != null ? mb(xd, yd) : null, caminho: zd.map(function (Id) { return Id.id; }), passos: xd.passos.slice() };
ha.consumidores.push(Dd);
if (yd == null) { la(xd.id, "pressão no ponto de consumo", null, xd.pressaoMin_kPa, "kPa", null, ["pressão não calculada (trecho pendente no caminho)"], null); return; }
var Ed = false;
if (Ad != null) { Ed = true;
var Fd = mb(xd, yd), Gd = Fd <= Ad + y;
la(xd.id, "perda total origem → consumidor ≤ admissível", Fd, Ad, "kPa", Gd,
["Δp (manométrica) = " + k(Ga - xa) + " − " + k(yd - Cd) + " = " + k(Fd) + " kPa ≤ " + k(Ad) + " kPa (" + lb(xd) + ")"], gb.fonte);
if (!Gd) ma("erro", "consumidor " + xd.id + ": perda " + k(Fd) + " kPa acima da admissível " + k(Ad) + " kPa", Dd.caminho, { texto: "aumentar o DN dos trechos " + Dd.caminho.join(", ") + " (travados?) ou a pressão na origem" }); }
if (xd.pressaoMin_kPa != null) { Ed = true;
var Hd = yd - Cd >= xd.pressaoMin_kPa - y;
la(xd.id, "pressão no consumidor ≥ requerida pelo equipamento", yd - Cd, xd.pressaoMin_kPa, "kPa", Hd, ["p = " + k(yd - Cd) + " kPa (man.) ≥ " + k(xd.pressaoMin_kPa) + " kPa"],
xd.fontePressao ? { doc: String(xd.fontePressao), tipo: "secundaria" } : null, "min");
if (!xd.fontePressao) ka("pressão requerida no consumidor " + xd.id, k(xd.pressaoMin_kPa) + " kPa (entrada, sem a ficha do equipamento citada)", "entrada");
if (!Hd) ma("erro", "consumidor " + xd.id + ": " + k(yd - Cd) + " kPa < " + k(xd.pressaoMin_kPa) + " kPa requeridos", Dd.caminho, { texto: "aumentar o DN do caminho " + Dd.caminho.join(", ") + " ou a pressão na origem" }); }
if (!Ed) la(xd.id, "perda admissível / pressão requerida no consumidor", mb(xd, yd), null, "kPa", null, ["nem critério de perda admissível com fonte (" + ca.perda + ") nem pressão requerida do equipamento: a rede não está verificada no ponto"], null);
if (!Ed) ga.pendencia(ca.perda + "[" + (bb || "?") + "]", "sem perda admissível com fonte para o serviço e sem pressão requerida no consumidor", Bd);
});
bc.forEach(function (xd) {
var yd = xd.c, zd = { consumidor: yd.id, caminho: xd.cam.map(function (Hd) { return Hd.id; }), passos: [], status: "pendente" };
ha.golpe.push(zd);
if (xd.dp == null) { la(yd.id, "golpe de aríete", null, null, "kPa", null, [xd.motivo], null); return; }
var Ad = xd.dp, Bd = xd.cE, Cd = xd.a, Dd = xd.L;
var Ed = null;
xd.cam.forEach(function (Hd) { if (!Vb[Hd.id] || !Vb[Hd.id].tb) { Ed = { pend: true }; return; } var Id = Cb(Vb[Hd.id].tb), Jd = Math.min(va(Hd.de), va(Hd.para)), Kd = (Ga - xa) + Ha.rho * $.G * (va(ra.origem) - Jd) / 1000;
if (Id.Pmax_kPa == null) { Ed = Ed || { pend: true }; return; }
var Ld = Id.Pmax_kPa - (Kd + Ad); if (!Ed || Ed.pend || Ld < Ed.folga) Ed = { t: Hd.id, folga: Ld, pr: Kd, Pmax: Id.Pmax_kPa }; });
zd.a_ms = Cd; zd.L_m = Dd; zd.Tcrit_s = xd.Tcrit; zd.tc_s = xd.tc; zd.rapido = xd.rapido; zd.sobrepressao_kPa = Ad;
zd.passos = ["K = " + (qa === "agua" ? "ρ·w² (w da IF97 reg. 1 = " + k(Ha.w, g) + " m/s)" : "ficha do óleo") + " = " + k(xd.Kf / r, i) + " GPa; E tubo = " + Bd.valor + " GPa",
"a = √((K/ρ)/(1 + K·D/(E·e))) = " + k(Cd, g) + " m/s (Korteweg)",
"L = " + k(Dd) + " m; 2L/a = " + k(xd.Tcrit, h) + " s; fechamento " + k(xd.tc) + " s → " + (xd.rapido ? "RÁPIDO" : "lento"),
xd.rapido ? "Δp = ρ·a·v = " + k(Ha.rho) + "·" + k(Cd) + "·" + k(xd.v, h) + " = " + k(Ad) + " kPa (Joukowsky)" : "Δp = 2·ρ·L·v/tc = " + k(Ad) + " kPa (Michaud)"];
if (!Ed || Ed.pend) { la(yd.id, "golpe de aríete: p repouso + Δp ≤ P máx. do tubo", Ad, null, "kPa", null, zd.passos.concat(["P máx. admissível de algum trecho pendente (classe de pressão)"]), ia(ca.E, Y.material, Bd.linha)); return; }
var Fd = Ed.folga >= 0; zd.status = Fd ? "ok" : "reprovado";
zd.passos.push("pior trecho " + Ed.t + ": repouso " + k(Ed.pr) + " (origem + coluna estática) + " + k(Ad) + " = " + k(Ed.pr + Ad) + " kPa ≤ " + k(Ed.Pmax) + " kPa");
la(Ed.t, "golpe de aríete (" + yd.id + "): p repouso + Δp ≤ P máx. do tubo", Ed.pr + Ad, Ed.Pmax, "kPa", Fd, zd.passos, ia(ca.E, Y.material, Bd.linha));
if (!Fd) {
var Gd = 2 * Ha.rho * Dd * xd.v / ((Ed.Pmax - Ed.pr) * 1000);
ma("erro", "golpe de aríete no fechamento da válvula de " + yd.id + ": " + k(Ed.pr + Ad) + " kPa > " + k(Ed.Pmax) + " kPa no trecho " + Ed.t, zd.caminho,
{ texto: Ed.Pmax > Ed.pr ? "fechamento mais lento: tc ≥ " + k(Math.max(Gd, xd.Tcrit), g) + " s (Michaud), ou série mais pesada, ou amortecedor/ventosa" : "série mais pesada (a pressão de repouso já passa do tubo)" });
}
});
var cc = Y.dilatacao || {}, dc = d(cc.temperaturaInstalacao_C, null);
if (Pa.length && Ka && sb != null) {
if (dc == null) ga.pendencia("entrada.industrial.dilatacao.temperaturaInstalacao_C", "temperatura de montagem não informada (ΔT da dilatação)", "dilatação");
var ec = (_.tabela(ca.ft) || { linhas: [], colunas: [] }), fc = ec.colunas.indexOf(Y.material) >= 0 ? Y.material : null, gc = { ok: false };
function ft(xd) { var yd = ec.linhas.filter(function (Ad) { return d(Ad[fc], null) != null; }).sort(function (Ad, Bd) { return Ad.T_C - Bd.T_C; });
for (var zd = 1; zd < yd.length; zd++) if (yd[zd - 1].T_C <= xd && yd[zd].T_C >= xd) return yd[zd - 1][fc] + (yd[zd][fc] - yd[zd - 1][fc]) * (xd - yd[zd - 1].T_C) / (yd[zd].T_C - yd[zd - 1].T_C);
return null; }
var hc = null, ic = "";
if (fc && dc != null && ft(dc) != null && ft(sb) != null) { da.consulta(ca.ft, null, "T_C"); hc = ft(sb) - ft(dc); ic = "Ft(" + k(sb) + " °C) − Ft(" + k(dc) + " °C) = " + k(hc, i) + " mm/m (tabela de dilatação acumulada, interpolada)"; }
else { gc = ga.consulta(ca.alfa, { material: Y.material }, "alfa_mm_m_K", "dilatação"); if (gc.ok && dc != null) { hc = d(gc.valor, 0) * (sb - dc); ic = "α·ΔT = " + gc.valor + "·" + k(sb - dc) + " = " + k(hc, i) + " mm/m"; } }
var jc = na(ca.E, { material: Y.material }, "E_GPa");
var kc = null, lc = [];
if (Ka.barlow && dc != null) {
var mc = xb(Math.min(dc, sb), "faixa admissível de deslocamento"), nc = xb(Math.max(dc, sb), "faixa admissível de deslocamento");
var oc = wb("f_ate_7000_ciclos", "lira"), pc = wb("SA_coef_Sc", "lira"), qc = wb("SA_coef_Sh", "lira");
if (mc && nc && oc != null && pc != null && qc != null) { kc = oc * (pc * mc.S + qc * nc.S); lc = ["S_A = f·(" + pc + "·Sc + " + qc + "·Sh) = " + oc + "·(" + pc + "·" + k(mc.S) + " + " + qc + "·" + k(nc.S) + ") = " + k(kc) + " MPa"]; }
} else if (!Ka.barlow && dc != null && dc !== sb) ga.pendencia("ind.lira.faixa_admissivel[" + Y.material + "]", "faixa de tensão admissível de deslocamento para " + Ka.nome + " sem fonte (lira pelo balanço guiado)", "dilatação");
var rc = d(cc.distanciaMaxPontosFixos_m, null), sc = cc.fonteDistancia ? { doc: String(cc.fonteDistancia), tipo: "secundaria" } : null;
var tc = qa === "agua" && dc != null && sb > dc ? "agua_quente" : (qa || "-");
if (rc == null) { var uc = na(ca.fixos, { material: Y.material, aplicacao: tc }, "distancia_max_m"); if (uc.ok) { rc = d(uc.valor, null); sc = ia(ca.fixos, Y.material, uc.linha); } }
if (rc != null && !sc) { rc = null; ga.pendencia("entrada.industrial.dilatacao.fonteDistancia", "distância entre pontos fixos informada sem a fonte", "dilatação"); }
function posNo(xd) { var yd = sa[xd] || {}, zd = d(yd.y, d(yd.cota, null)); return yd.x != null && yd.z != null && zd != null ? { x: d(yd.x, 0), y: zd, z: d(yd.z, 0) } : null; }
function dirT(xd) { var yd = posNo(xd.de), zd = posNo(xd.para); if (!yd || !zd) return null; var Ad = [zd.x - yd.x, zd.y - yd.y, zd.z - yd.z], Bd = Math.sqrt(Ad[0] * Ad[0] + Ad[1] * Ad[1] + Ad[2] * Ad[2]); return Bd > 0 ? [Ad[0] / Bd, Ad[1] / Bd, Ad[2] / Bd] : null; }
var vc = 1 - 1e-6;
var wc = {}; Pa.forEach(function (xd) { wc[xd.t.id] = xd.t.id; });
function acha(xd) { while (wc[xd] !== xd) xd = wc[xd] = wc[wc[xd]]; return xd; }
Object.keys(La).forEach(function (xd) {
var yd = c(La[xd]).filter(function (Dd) { return wc[Dd.id] != null && Dd.pontosFixos_m == null && dirT(Dd); });
for (var zd = 0; zd < yd.length; zd++) for (var Ad = zd + 1; Ad < yd.length; Ad++) {
var Bd = dirT(yd[zd]), Cd = dirT(yd[Ad]);
if (Math.abs(Bd[0] * Cd[0] + Bd[1] * Cd[1] + Bd[2] * Cd[2]) >= vc) wc[acha(yd[zd].id)] = acha(yd[Ad].id);
}
});
var xc = {}, yc = [];
Pa.forEach(function (xd) { var yd = acha(xd.t.id); if (!xc[yd]) { xc[yd] = []; yc.push(yd); } xc[yd].push(xd); });
if (Pa.some(function (xd) { return xd.t.pontosFixos_m == null; })) ka("pontos fixos da dilatação", "sem pontos fixos informados: comprimento de dilatação = reto contínuo entre mudanças de direção (tê não é ponto fixo) — lado seguro", "padrao_motor");
yc.forEach(function (xd) {
var yd = xc[xd], zd = yd.map(function (Nd) { return Nd.t.id; }), Ad = yd[0].t, Bd = Ad.id;
var Cd = yd.map(function (Nd) { return (Vb[Nd.t.id] || {}).tb; });
if (Cd.some(function (Nd) { return !Nd; }) || yd.some(function (Nd) { return d(Nd.t.comprimento_m, null) == null; }) || dc == null || hc == null) return;
var Dd = Ad.pontosFixos_m == null && !dirT(Ad);
var Ed = Ad.pontosFixos_m != null ? d(Ad.pontosFixos_m, 0) : yd.reduce(function (Nd, Od) { return Nd + d(Od.t.comprimento_m, 0); }, 0);
var Fd = Cd.reduce(function (Nd, Od) { return Od.de_mm > Nd.de_mm ? Od : Nd; }, Cd[0]);
var Gd = sb - dc, Hd = hc * Ed;
var Id = { trecho: Bd, trechos: zd, comprimentoReto_m: Ed, dT_K: Gd, dL_mm: Hd, lira: null, status: "ok",
passos: [ic, (zd.length > 1 ? "reto contínuo " + zd.join(" + ") + " = " : Ad.pontosFixos_m != null ? "entre pontos fixos informados: " : "reto ") + k(Ed) + " m",
"ΔL = " + k(hc, i) + " mm/m × " + k(Ed) + " m = " + k(Hd) + " mm"] };
ha.dilatacao.push(Id);
if (Dd) { Id.status = "pendente"; la(Bd, "distância entre pontos fixos ≤ máxima", null, rc, "m", null, Id.passos.concat(["coordenadas dos nós (x, y/cota, z) ausentes: o reto contínuo (mudanças de direção) não pode ser achado"]), null);
ga.pendencia("entrada.industrial.rede.nos[coordenadas]", "nós sem coordenadas: comprimento de dilatação (reto contínuo) indeterminado", "trecho " + Bd); return; }
if (rc == null && Gd === 0) { la(Bd, "distância entre pontos fixos ≤ máxima", Ed, null, "m", true, Id.passos.concat(["temperatura de serviço igual à de montagem (ΔT = 0 K): ΔL = 0 mm, sem esforço de dilatação; a distância entre pontos fixos não limita este reto (R04, fluido à temperatura ambiente)"]), null); }
else if (rc == null) { la(Bd, "distância entre pontos fixos ≤ máxima", Ed, null, "m", null, Id.passos.concat(["distância máxima entre pontos fixos/guias sem fonte (" + ca.fixos + ") nem do RT"]), null); Id.status = "pendente";
ga.pendencia(ca.fixos + "[" + Y.material + "]", "distância máxima entre pontos fixos sem fonte", "trecho " + Bd); }
else { var Jd = Ed <= rc + y; la(Bd, "distância entre pontos fixos ≤ máxima", Ed, rc, "m", Jd, Id.passos, sc); if (!Jd) { Id.status = "reprovado"; ma("erro", "reto " + zd.join(" + ") + ": " + k(Ed) + " m sem ponto fixo/compensador (máx. " + k(rc) + " m)", zd, { texto: "inserir ponto fixo intermediário e lira/junta entre eles" }); } }
if (Math.abs(Hd) > 0) {
if (kc != null && jc.ok) {
var Kd = Math.sqrt(A * jc.valor * r * (Fd.de_mm / 1000) * Math.abs(Hd) / 1000 / (kc * s));
Id.lira = { perna_m: Kd, passos: lc.concat(["perna = √(3·E·D·|ΔL|/S_A) = √(3·" + jc.valor + " GPa·" + k(Fd.de_mm) + " mm·" + k(Math.abs(Hd)) + " mm/" + k(kc) + " MPa) = " + k(Kd) + " m (balanço guiado)"]) };
var Ld = sa[yd[0].de] || {}, Md = sa[yd[0].para] || {};
ma("info", "reto " + zd.join(" + ") + ": " + (Hd > 0 ? "dilata" : "contrai") + " " + k(Math.abs(Hd)) + " mm — lira com pernas de " + k(Kd) + " m (ou junta de expansão do catálogo)", zd,
{ texto: "inserir lira no reto " + zd.join(" + "), ops: Ld.x != null && Md.x != null ? [{ op: "peca", peca: "lira_expansao", sistema: O, trecho: Bd, x: (Ld.x + Md.x) / 2, y: (d(Ld.y, va(yd[0].de)) + d(Md.y, va(yd[0].para))) / 2, z: (Ld.z + Md.z) / 2, perna_m: Kd, dn: Fd.dn }] : null });
} else if (Ka.barlow) la(Bd, "lira (balanço guiado)", Math.abs(Hd), null, "mm", null, Id.passos.concat(["faixa admissível de deslocamento S_A (f, Sc, Sh) ou E do tubo sem fonte"]), null);
}
});
}
if (qa === "ar" && Y.arComprimido) {
var zc = Y.arComprimido, Ac = c(zc.equipamentos), Bc = [], Cc = 0;
Ac.forEach(function (xd) { var yd = d(xd.q_l_min, 0) * d(xd.n, 1) * d(xd.utilizacao, 1); Cc += yd; Bc.push(xd.nome + ": " + k(xd.q_l_min) + " L/min × " + d(xd.n, 1) + " × " + k(d(xd.utilizacao, 1)) + " = " + k(yd) + " L/min"); });
var Dc = d(zc.simultaneidade, Xa != null ? Xa : 1), Ec = Cc * Dc * Ya;
Bc.push("Q = Σ × simultaneidade " + k(Dc) + " × (1 + fuga " + k(Va || 0) + ") × (1 + reserva " + k(Wa) + ") = " + k(Ec) + " L/min de ar livre");
if (zc.simultaneidade == null && Xa == null) ka("simultaneidade do ar comprimido", "1 (todos os equipamentos ao mesmo tempo, lado seguro)", "padrao_motor");
var Fc = ha.arComprimido = { demanda_l_min: Ec, demanda_l_s: Ec / (3600 / 60), passos: Bc, reservatorio: null, fuga: null };
var Gc = na(ca.ar, { parametro: "fuga_aceitavel_frac" }, "valor");
if (Va != null && Gc.ok) { var Hc = Va <= Gc.valor; Fc.fuga = { declarada: Va, aceitavel: Gc.valor }; la("arComprimido", "fuga declarada ≤ aceitável", Va, Gc.valor, "fração", Hc, ["fuga " + k(Va * 100) + " % ≤ " + k(Gc.valor * 100) + " %"], ia(ca.ar, "fuga", Gc.linha));
if (!Hc) ma("aviso", "fuga declarada " + k(Va * 100) + " % acima da aceitável " + k(Gc.valor * 100) + " %", [], { texto: "programa de caça a vazamentos antes de dimensionar o compressor pela fuga" }); }
var Ic = zc.compressor || {};
var Jc = oa(ca.res, null, "reservatório de ar"), Kc = function (xd) { var yd = (Jc || []).filter(function (zd) { return zd.parametro === xd; })[0]; return yd ? d(yd.valor, null) : null; };
var Lc = Kc("coeficiente"), Mc = Kc("fmax_hz");
var Nc = d(Ic.vazao_l_s, null), Oc = d(Ic.pDesliga_kPa, null), Pc = d(Ic.pLiga_kPa, null);
var Qc = (Aa != null ? Aa : ya) + p, Rc = d(Ic.temperaturaReservatorio_C, null);
if (Rc == null) { Rc = Qc - p; ka("temperatura do ar no reservatório", "= ambiente (" + k(Rc) + " °C), não informada", "padrao_motor"); }
if (Nc == null) ga.pendencia("entrada.industrial.arComprimido.compressor.vazao_l_s", "vazão (FAD) do compressor escolhido não informada (catálogo) — o reservatório depende dela, não da demanda (" + k(Fc.demanda_l_s) + " L/s)", "reservatório");
if (Oc == null || Pc == null) ga.pendencia("entrada.industrial.arComprimido.compressor.pLiga/pDesliga", "pressões de liga/desliga (carga/alívio) do compressor não informadas (catálogo)", "reservatório");
if (Lc != null && Mc != null && Oc != null && Pc != null && Nc != null) {
var Sc = Lc * Nc * (xa / 100) * (Rc + p) / (Mc * ((Oc - Pc) / 100) * Qc);
Fc.reservatorio = { volume_L: Sc, passos: ["V = " + Lc + "·qc·p1·T0/(fmax·(pU − pL)·T1) = " + Lc + "·" + k(Nc) + " L/s·" + k(xa / 100, h) + " bar·" + k(Rc + p) + " K/(" + Mc + " Hz·" + k((Oc - Pc) / 100, h) + " bar·" + k(Qc) + " K) = " + k(Sc, 0) + " L"],
fonte: ia(ca.res, "volume do reservatório") };
la("arComprimido", "volume mínimo do reservatório", Sc, null, "L", true, Fc.reservatorio.passos, Fc.reservatorio.fonte);
} else la("arComprimido", "volume mínimo do reservatório", null, null, "L", null, ["fórmula do reservatório (" + ca.res + "), FAD ou pressões do compressor sem valor"], null);
}
if (ta) {
var Tc = Y.gas || {}, Uc = ha.gas = { tipoInstalacao: Tc.tipoInstalacao || null, seguranca: null, estanqueidade: [], passos: [],
norma: aa.norma, normaMotivo: aa.motivo, normaOrigem: aa.origem, normaEdicao: null, ressalvas: [], pendencias: [], laudo: [], procedimento: [], purga: null };
var Vc = _.fonte(ca.g15 + "limites"); Uc.normaEdicao = Vc ? (Vc.norma + ", " + Vc.edicao) : null;
ka("norma do gás combustível", ba + " — " + aa.motivo, "entrada");
if (aa.pendencia) { Uc.pendencias.push(aa.pendencia); ma("aviso", "PENDÊNCIA: " + aa.pendencia, [], { texto: "informar entrada.gas.uso" }); }
if (aa.conflito) ma("erro", aa.conflito, [], { texto: "ajustar gas.uso ou gas.norma: 15526 para uso residencial, 15358 para comercial e industrial" });
if (Vc && Vc.exemplarLicenciado === false) Uc.ressalvas.push(ba + ": valores lidos em exemplar NÃO licenciado à RA (só os valores, com o item); o exemplar próprio precisa ser comprado e conferido item a item");
if (aa.norma === "15526") Uc.ressalvas.push("NBR 15526: edição consultada = versão corrigida 2016; edição vigente 02/2026 não conferida (a RA não tem)");
if (aa.norma === "15358") Uc.ressalvas.push("NBR 15358: 5ª edição de 15.10.2020, versão corrigida 12.08.2021; vigência em 12/2026 não conferida");
var Wc = function (xd) { var yd = ga.consulta(ca.g15 + "limites", { parametro: xd }, "valor", ba); return yd.ok ? { v: d(yd.valor, null), f: ia(ca.g15 + "limites", yd.linha.item, yd.linha) } : null; };
var Xc = Wc("pressao_max_rede_kpa"), Yc = aa.norma === "15526" ? Wc("pressao_max_unidade_kpa") : null;
if (Xc && za != null) { var Zc = za <= Xc.v + y; la(ra.origem, "pressão de operação da rede ≤ máxima (" + ba + " " + aa.it.pmax + ")", za, Xc.v, "kPa", Zc, ["P = " + k(za) + " kPa ≤ " + Xc.v + " kPa"], Xc.f);
if (!Zc) ma("erro", "pressão da rede " + k(za) + " kPa acima de " + Xc.v + " kPa: fora do escopo da " + ba + (aa.norma === "15526" && aa.uso === "residencial" ? " (uso residencial)" : ""), [], { texto: aa.norma === "15526" ? (aa.uso ? "regulador de primeiro estágio antes da rede, para ficar até " + Xc.v + " kPa" : "regulador de primeiro estágio antes da rede, ou informe o uso (gas.uso): comercial/industrial segue a NBR 15358 (até 400 kPa)") : "a NBR 15358 admite pressão de projeto acima de 400 kPa só no trecho a montante do regulador (6.1): regulador de primeiro estágio antes da rede" }); }
if (aa.norma === "15358") {
var _c = Wc(qa === "glp" ? "pressao_max_glp_kpa" : "pressao_max_rede_kpa");
if (qa === "glp" && _c && za != null) { var $c = za <= _c.v + y; la(ra.origem, "PMO da rede de GLP ≤ máxima (NBR 15358 6.1)", za, _c.v, "kPa", $c, ["P = " + k(za) + " kPa ≤ " + _c.v + " kPa (GLP)"], _c.f);
if (!$c) ma("erro", "pressão da rede de GLP " + k(za) + " kPa acima de " + _c.v + " kPa (PMO do GLP, NBR 15358 6.1)", [], { texto: "reduzir a pressão de operação do GLP ou usar a mistura ar-GLP (PMO 250 kPa) com projeto específico" }); }
}
var ad = Pa.filter(function (xd) { return xd.t.dentroUnidade === true || (Tc.dentroUnidade === true && xd.t.dentroUnidade !== false); });
if (Yc) {
if (!ad.length && Tc.dentroUnidade == null && !Pa.some(function (xd) { return xd.t.dentroUnidade != null; }))
la(ra.origem, "pressão dentro da unidade habitacional ≤ máxima (6.2)", null, Yc.v, "kPa", null, ["trechos dentro da unidade não marcados (gas.dentroUnidade ou trecho.dentroUnidade)"], Yc.f);
ad.forEach(function (xd) { var yd = Vb[xd.t.id] || {}; if (yd.pIn == null) return; var zd = yd.pIn - wa(xd.de), Ad = zd <= Yc.v + y;
la(xd.t.id, "pressão dentro da unidade habitacional ≤ máxima (6.2)", zd, Yc.v, "kPa", Ad, ["P = " + k(zd, h) + " kPa ≤ " + Yc.v + " kPa"], Yc.f);
if (!Ad) ma("erro", "trecho " + xd.t.id + " dentro da unidade com " + k(zd) + " kPa (máx. " + Yc.v + ")", [xd.t.id], { texto: "regulador de pressão na entrada da unidade (saída ≤ " + Yc.v + " kPa)" }); });
}
var bd = c(Tc.vizinhas);
if (!bd.length) la(ra.origem, "afastamentos de outras redes (Tabela 1)", null, null, "mm", null, ["sem as outras redes do modelo (gas.vizinhas): afastamentos não verificados"], null);
bd.forEach(function (xd) {
var yd = xd.situacao === "cruzamento" ? "cruzamento_mm" : "paralelo_mm", zd = ga.consulta(ca.g15 + "afastamentos", { elemento: xd.elemento }, yd, "afastamento " + xd.elemento);
if (!zd.ok) { la(xd.trecho, "afastamento de " + xd.elemento + " (" + (xd.situacao || "paralelo") + ")", d(xd.distancia_mm, null), null, "mm", null, [zd.motivo + (zd.linha && zd.linha.nota ? " — " + zd.linha.nota : "")], null); return; }
var Ad = d(xd.distancia_mm, -1) >= zd.valor;
la(xd.trecho, "afastamento de " + xd.elemento + " (" + (xd.situacao || "paralelo") + ") ≥ mínimo (Tabela 1)", d(xd.distancia_mm, null), zd.valor, "mm", Ad, [k(xd.distancia_mm, 0) + " mm ≥ " + zd.valor + " mm"], ia(ca.g15 + "afastamentos", "Tabela 1", zd.linha), "min");
if (!Ad) ma("erro", "trecho " + xd.trecho + " a " + k(xd.distancia_mm, 0) + " mm de " + xd.elemento + " (mín. " + zd.valor + " mm, Tabela 1)", [xd.trecho], { texto: "afastar a tubulação de gás ou, no cruzamento, isolar conforme a nota da Tabela 1" });
});
var cd = function (xd) { var yd = ga.consulta(ca.g15 + "enterrada", { parametro: xd }, "valor", "rede enterrada"); return yd.ok ? d(yd.valor, null) : null; };
Pa.forEach(function (xd) {
var yd = xd.t, zd = ia(ca.g15 + "enterrada", "7.2.4");
if (Y.material === "pead" && !(yd.enterrado === true && yd.foraProjecao === true)) {
var Ad = yd.enterrado === true && yd.foraProjecao == null;
la(yd.id, "PE só enterrado e fora da projeção da edificação (7.2.4)", null, null, "", Ad ? null : false, [Ad ? "informar se o trecho está fora da projeção da edificação (trecho.foraProjecao)" : "trecho de PE aparente ou sob a projeção"], zd);
if (!Ad) ma("erro", "trecho " + yd.id + " em PE fora da condição da 7.2.4 (só enterrado e fora da projeção)", [yd.id], { texto: "trocar por cobre/aço no trecho aparente ou mudar o caminho para fora da projeção" });
}
if (yd.enterrado !== true) return;
var Bd = yd.ajardinado === true && aa.norma === "15358", Cd = [];
if (yd.trafego) Cd.push(cd("profundidade_com_trafego_m"));
if (Bd) Cd.push(cd("profundidade_ajardinada_m"));
if (!Cd.length) Cd.push(cd("profundidade_sem_trafego_m"));
var Dd = Cd.some(function (Hd) { return Hd == null; }) ? null : Math.max.apply(null, Cd), Ed = cd("afastamento_utilidades_m");
if (Dd != null) { var Fd = d(yd.profundidade_m, null); la(yd.id, "profundidade da rede enterrada ≥ mínima (7.2.4)", Fd, Dd, "m", Fd == null ? null : Fd >= Dd - y, [Fd == null ? "profundidade não informada" : k(Fd) + " m ≥ " + Dd + " m (" + (yd.trafego && Bd ? "tráfego + jardim: vale o mais exigente" : (yd.trafego ? "com tráfego" : (Bd ? "jardim/escavação" : "sem tráfego"))) + ")"], zd, "min"); }
if (Ed != null) { var Gd = d(yd.afastamentoUtilidades_m, null); la(yd.id, "afastamento enterrado de outras utilidades ≥ mínimo (7.2.4)", Gd, Ed, "m", Gd == null ? null : Gd >= Ed - y, [Gd == null ? "afastamento não informado" : k(Gd) + " m ≥ " + Ed + " m"], zd, "min"); }
});
var dd = (ga.linhas(ca.g15 + "proibicoes", null, "proibições 7.2.1") || []).map(function (xd) { return xd.local; });
if (!Pa.some(function (xd) { return xd.t.atravessa != null; })) la(ra.origem, "locais proibidos (7.2.1)", null, null, "", null, ["travessias dos trechos não informadas (trecho.atravessa)"], null);
Pa.forEach(function (xd) {
if (xd.t.atravessa == null) return;
var yd = c(xd.t.atravessa).filter(function (zd) { return dd.indexOf(zd) >= 0; });
la(xd.t.id, "trecho fora de local proibido (7.2.1)", yd.length, 0, "", !yd.length, [yd.length ? "atravessa: " + yd.join(", ") : "nenhum local proibido"], ia(ca.g15 + "proibicoes", "7.2.1"));
if (yd.length) ma("erro", "trecho " + xd.t.id + " passa por " + yd.join(", ") + " (proibido, " + ba + " 7.2.1)", [xd.t.id], { texto: "desviar o trecho " + xd.t.id + " para fora de " + yd.join(", ") + " (shaft ventilado ou trecho aparente)" });
});
var ed = aa.norma === "15526" ? ga.consulta(ca.g15 + "valvulas", { parametro: "dispensa_valvula_aparelho_ate_m" }, "valor", "válvulas 7.4") : { ok: false };
Ja.forEach(function (xd) {
if (xd.alimenta === "regulador") return;
var yd = null, zd = [];
if (xd.valvulaBloqueio === true) { yd = true; zd.push("válvula de bloqueio no aparelho"); }
else if (xd.valvulaBloqueio === false && aa.norma === "15358") { yd = false; zd.push("sem válvula de bloqueio no ponto de consumo: a NBR 15358 (7.4) exige uma por ponto, sem dispensa por distância"); }
else if (xd.valvulaBloqueio === false && ed.ok) { var Ad = d(xd.distanciaValvulaUnidade_m, null); yd = Ad != null && Ad <= ed.valor; zd.push(Ad == null ? "sem válvula no aparelho e distância até a válvula da unidade não informada" : "sem válvula no aparelho; " + k(Ad) + " m até a válvula da unidade (dispensa até " + ed.valor + " m)"); if (Ad == null) yd = null; }
else zd.push("válvula de bloqueio do aparelho não informada (consumidor.valvulaBloqueio)");
la(xd.id, "válvula de bloqueio do aparelho (7.4)", null, null, "", yd, zd, ia(ca.g15 + "valvulas", "7.4"));
if (yd === false) ma("erro", aa.norma === "15358" ? "ponto de consumo " + xd.id + " sem válvula de bloqueio (NBR 15358 7.4: uma em cada ponto)" : "aparelho " + xd.id + " sem válvula de bloqueio própria a mais de " + ed.valor + " m da válvula da unidade (7.4)", [xd.id], { texto: "instalar válvula de bloqueio junto ao aparelho " + xd.id });
});
var fd = Tc.regulador;
if (fd) {
var gd = d(fd.pe_kPa, null), hd = d(fd.ps_kPa, null), id = Uc.seguranca = { dispositivos: null, acionamento_kPa: null, passos: [] };
var jd = (ga.linhas(ca.g15 + "seguranca_entrada", null, aa.it.seg) || []).filter(function (xd) { return gd != null && (xd.pe_acima_kpa == null || gd > xd.pe_acima_kpa) && (xd.pe_ate_kpa == null || gd <= xd.pe_ate_kpa); })[0];
var kd = aa.norma !== "15526" ? null : (ga.linhas(ca.g15 + "seguranca_acionamento", null, "Tabela 3") || []).filter(function (xd) { return hd != null && (xd.ps_acima_kpa == null || hd > xd.ps_acima_kpa) && (xd.ps_ate_kpa == null || hd <= xd.ps_ate_kpa); })[0];
if (jd) { id.dispositivos = jd.dispositivos; id.passos.push("PE " + k(gd) + " kPa → " + jd.dispositivos + " dispositivo(s) de segurança (" + aa.it.seg + ")"); }
if (kd) { id.acionamento_kPa = kd.teto_kpa != null ? Math.min(hd * kd.multiplicador, kd.teto_kpa) : hd * kd.multiplicador; id.passos.push("PS " + k(hd) + " kPa × " + kd.multiplicador + (kd.teto_kpa != null ? " (até " + kd.teto_kpa + ")" : "") + " = " + k(id.acionamento_kPa) + " kPa de acionamento (Tabela 3)"); }
if (jd && fd.dispositivos != null) { var ld = d(fd.dispositivos, 0) >= jd.dispositivos; la("regulador", "dispositivos de segurança do regulador ≥ exigidos (" + aa.it.seg + ")", d(fd.dispositivos, 0), jd.dispositivos, "", ld, id.passos, ia(ca.g15 + "seguranca_entrada", aa.it.seg), "min");
if (!ld) ma("erro", "regulador com " + fd.dispositivos + " dispositivo(s) de segurança; a " + aa.it.seg + " exige " + jd.dispositivos, ["regulador"], { texto: "especificar regulador com bloqueio/alívio por sobrepressão conforme a " + aa.it.seg }); }
}
var md = d(Tc.pressaoTrabalhoMax_kPa, null);
if (md == null) {
md = za;
if (aa.norma === "15358" && za != null) {
var nd = ga.consulta(ca.g15 + "limites", { parametro: "pressao_projeto_acrescimo_frac" }, "valor", "6.1 PP + 50 %");
if (nd.ok) { var od = d(nd.valor, null); md = za * (1 + od); ka("pressão de trabalho máxima admitida (base do ensaio)", "NBR 15358 6.1: ajuste do dispositivo de segurança não informado → PO + " + k(od * 100) + " % = " + k(md) + " kPa (informe gas.pressaoTrabalhoMax_kPa)", "padrao_motor"); ma("aviso", "ensaio de estanqueidade calculado sobre " + k(md) + " kPa (PO + 50 %, NBR 15358 6.1): a pressão de trabalho máxima admitida não foi informada", [], { texto: "informar gas.pressaoTrabalhoMax_kPa (ajuste do dispositivo de segurança)" }); }
}
}
(ga.linhas(ca.g15 + "estanqueidade", null, "ensaio " + aa.it.ensaio) || []).forEach(function (xd) {
var yd = xd.etapa === 1 ? Math.max(xd.fator_pressao_trabalho * md, d(xd.pressao_min_kpa, 0)) : za;
Uc.estanqueidade.push({ etapa: xd.etapa, pressao_kPa: yd, tempo_min: xd.tempo_min, estabilizacao_min: xd.estabilizacao_min, base: xd.base,
texto: xd.etapa + "ª etapa: " + k(yd) + " kPa por " + xd.tempo_min + " min (+ " + xd.estabilizacao_min + " min de estabilização) — " + xd.base });
});
Uc.ambientes13103 = [];
c(Tc.ambientes).forEach(function (xd, yd) { var zd = b("HidGas", "./hidgas.js"); if (!zd || !zd.verificarAmbiente) return; var Ad = zd.verificarAmbiente(xd); Uc.ambientes13103.push({ id: xd && xd.id != null ? xd.id : "amb" + (yd + 1), uso: xd && xd.uso, itens: Ad }); Ad.forEach(function (Bd) { if (Bd.situacao === "erro") ma("erro", "NBR 13103:2024 " + Bd.item + " — " + Bd.requisito + ": exigido " + Bd.exigido + ", informado " + Bd.informado, [], { texto: "corrigir o ambiente ou a ventilação" }); }); });
if (aa.norma === "15358") {
c(ga.linhas(ca.g15 + "estanqueidade_procedimento", null, "procedimento do ensaio 8.2")).forEach(function (xd) { Uc.procedimento.push({ ordem: xd.ordem, texto: xd.texto, item: xd.item }); });
c(ga.linhas(ca.g15 + "laudo", null, "laudo do ensaio 8.2")).forEach(function (xd) { Uc.laudo.push({ ordem: xd.ordem, campo: xd.campo, item: xd.item }); });
var pd = ga.consulta(ca.g15 + "limites", { parametro: "purga_inerte_volume_acima_L" }, "valor", "purga 8.3/8.4"), qd = 0, rd = 0;
ha.trechos.forEach(function (xd) { if (xd.di_mm != null && xd.comprimento_m != null) { var yd = Math.PI * Math.pow(xd.di_mm / 1000, 2) / 4 * xd.comprimento_m * 1000; qd += yd; if (yd > rd) rd = yd; } });
if (pd.ok) { var sd = d(pd.valor, null); Uc.purga = { volume_total_L: qd, maior_trecho_L: rd, limite_L: sd, inerte: qd > sd, item: qd > sd ? "8.3" : "8.4" };
}
}
if (Rb.length) ma("aviso", "a fórmula da " + ba + " deu perda menor que a de Darcy além da tolerância do RT nos trechos " + Rb.join(", ") + ": adotada a de Darcy (lado seguro)", Rb, { texto: "conferir o diâmetro interno e as conexões desses trechos; manter a perda de Darcy" });
}
if (!ha.aplicavel && (ha.ops.length || ha.avisos.some(function (xd) { return xd.corrigir && xd.corrigir.ops; })))
ma("info", "ops da rede industrial para o modelo: o biminst desta instalação não tem o sistema \"industrial\"", [], { texto: "aplicar o patch de " + ha.patch + " para as ops entrarem no modelo" });
var td = ha.verificacoes.filter(function (xd) { return xd.fonte && xd.fonte.tipo === "secundaria"; }).length;
if (td) ma("aviso", td + " verificação(ões) da rede industrial com fonte SECUNDÁRIA (catálogo/manual/literatura): conferir na norma (ASME B31.3, NBR 15526…) antes de assinar", [], { texto: "consultar a norma de origem e trocar a fonte" });
ha.pendencias = ea;
ha.normas = da.normas();
var ud = ha.verificacoes.filter(function (xd) { return xd.status === "reprovado"; }).length, vd = ha.verificacoes.filter(function (xd) { return xd.status === "pendente"; }).length;
var wd = ha.avisos.filter(function (xd) { return xd.gravidade === "erro"; }).length;
ha.status = ud || wd ? "reprovado" : (vd || ea.length || !Pa.length ? "pendente" : "ok");
ha.ok = ha.status === "ok" && !ha.fixture;
ha.resumo = { trechos: ha.trechos.length, consumidores: ha.consumidores.length, alterados: ha.ops.filter(function (xd) { return xd.op === "instAlterar"; }).length,
reprovadas: ud, pendentes: vd + ea.length, erros: wd, metodo: ha.metodo };
return ha;
}
var X = { VERSAO: 1, SISTEMA: O, MATERIAIS: Q, calcular: W,
psat: C, tsat: D, pB23: E, regiao1: F, regiao2: G, regiao: H, if97: I,
viscosidadeAgua: J, ar: K, isotermico: L, K0: p,
perda15526: M, simult15526: N, normaGas: V };
a.HidInd = X;
if (typeof module !== "undefined" && module.exports) module.exports = X;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
