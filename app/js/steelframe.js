/*RA:1b710440e68d36a2480e89e9ae574076:f68866a43167464e726cb2dc66c2304c*/
(function (a) {
"use strict";
function b(l, m) { if (a[l]) return a[l]; if (typeof require === "function") { try { return require(m); } catch (n) { } } return null; }
function c() { return b("NativCalc", "./nativcalc.js"); }
function d(l, m) { if (l == null || l === "") return m; var n = Number(String(l).replace(",", ".")); return isFinite(n) ? n : m; }
function e(l, m) { if (l == null || !isFinite(l)) return "-"; m = m == null ? 2 : m; return (Math.round(l * Math.pow(10, m)) / Math.pow(10, m)).toFixed(m).replace(".", ","); }
var f = 200000;
var g = {};
[90, 140, 200].forEach(function (l) { [0.8, 0.95, 1.25].forEach(function (m) { g["Ue " + l + " x 40 x 12 x " + e(m, 2)] = { bw: l, bf: 40, D: 12, t: m }; }); });
function h(l) {
return {
H: d(l.H, 0), L: d(l.L, 0), s: d(l.s, 600), montante: l.montante || "Ue 90 x 40 x 12 x 0,95", aco: l.aco || "NBR 7008-3 ZAR230",
trav: Math.round(d(l.trav, 1)), g: d(l.g, 0), q: d(l.q, 0), psi0: d(l.psi0, 0.5), p: d(l.p, 0),
V: d(l.V, 0), Lp: d(l.Lp, 0), nP: Math.round(d(l.nP, 1)), fitaB: d(l.fitaB, 80), fitaT: d(l.fitaT, 0.95),
nFuros: Math.round(d(l.nFuros, 2)), nFil: Math.round(d(l.nFil, 3)), gParaf: d(l.gParaf, 40), dParaf: d(l.dParaf, 4.8), duplo: l.duplo !== "nao" && l.duplo !== false, flDiv: d(l.flDiv, 350)
};
}
function i(l, m, n) {
if (!(l.H >= 1 && l.H <= 6)) return "Altura da parede entre 1 e 6 m.";
if (!(l.L >= 0.6 && l.L <= 30)) return "Comprimento da parede entre 0,6 e 30 m.";
if (!(l.s >= 200 && l.s <= 600)) return "Espaçamento dos montantes entre 200 e 600 mm.";
if (!m) return "Escolha o montante.";
if (!n) return "Escolha o aço.";
if (!(l.trav >= 0 && l.trav <= 4)) return "Linhas de travamento (bloqueadores): de 0 a 4.";
if (!(l.g >= 0 && l.q >= 0 && l.p >= 0 && l.V >= 0)) return "As cargas não podem ser negativas.";
if (!(l.g + l.q + l.p > 0)) return "Informe a carga vertical ou o vento.";
if (l.V > 0 && !(l.Lp >= 0.6 && l.Lp <= l.L + 1e-9)) return "Informe a largura do painel contraventado (entre 0,6 m e o comprimento da parede).";
if (l.V > 0 && !(l.nP >= 1 && l.nP * l.Lp <= l.L + 1e-9)) return "Os painéis contraventados não cabem no comprimento da parede.";
if (l.V > 0 && !(l.nFuros >= 1 && l.nFil >= 1 && l.dParaf > 0 && l.fitaT > 0 && l.fitaB > l.nFuros * (l.dParaf + 1.5) && (l.nFuros === 1 || (l.gParaf >= 3 * l.dParaf && (l.nFuros - 1) * l.gParaf < l.fitaB)))) return "Confira a fita: a largura tem de comportar os parafusos, com espaçamento transversal de pelo menos 3 diâmetros.";
if (!(l.flDiv > 0)) return "Limite de flecha: informe o divisor (ex.: 350 para H/350).";
return null;
}
function j(l) {
var m = c(), n = h(l || {});
var o = b("AcoSecao", "./acosecao.js"), p = b("AcoDim14762", "./acodim14762.js"), q = b("AcoMateriais", "./acomateriais.js");
if (!o || !p || !q) return m.invalido("parede-steel-frame", "Faltam os motores de perfis formados a frio.");
var r = g[n.montante], s = r ? o.formadoFrio("Ue", { bw: r.bw, bf: r.bf, D: r.D, t: r.t, ri: r.t }) : null, t = q.aco(n.aco);
var u = i(n, s, t); if (u) return m.invalido("parede-steel-frame", u);
var v = m.novo("parede-steel-frame");
var w = n.H * 1000, x = n.s / 1000, y = w / (n.trav + 1);
var z = [{ id: "C1", nome: "1,4·g + 1,5·q + 1,4·0,6·vento", ng: (1.4 * n.g + 1.5 * n.q) * x, w: 1.4 * 0.6 * n.p * x },
{ id: "C2", nome: "1,4·g + 1,4·vento + 1,5·ψ0·q", ng: (1.4 * n.g + 1.5 * n.psi0 * n.q) * x, w: 1.4 * n.p * x }];
var A = n.V > 0 ? 1.4 * (n.V / n.nP) * n.H / n.Lp : 0;
var B = n.duplo ? 2 : 1;
var C = [];
z.forEach(function (ca) { C.push({ peca: "corrente", c: ca, N: ca.ng, w: ca.w }); });
if (A > 0) z.forEach(function (ca) { C.push({ peca: "extremidade", c: ca, N: (ca.ng + A) / B, w: ca.w / B }); });
var D = {}, E = [];
C.forEach(function (ca) {
var da = ca.N, ea = ca.w, fa = ea * n.H * n.H / 8, ga = ea * n.H / 2;
var ha = Math.PI * Math.PI * f * s.Ix / (w * w) / 1000;
var ia = da < ha ? 1 / (1 - da / ha) : Infinity;
ca.MSd = fa; ca.B1 = ia; ca.Mamp = fa * ia; ca.VSd = ga; ca.Nex = ha;
var ja = p.verificar(s, t, { N: -da, Mx: isFinite(ia) ? ca.Mamp : 1e6, Vy: ga }, { Lx: w, Ly: y, Lt: y }, {});
ca.r = ja;
ja.verificacoes.forEach(function (ka) {
var la = ca.peca + "|" + ka.nome;
if (!D[la]) E.push(la);
if (!D[la] || ka.razao > D[la].v.razao) D[la] = { v: ka, k: ca };
});
(ja.avisos || []).forEach(function (ka) { v.aviso(ka); });
});
var F = { corrente: "Montante", extremidade: "Montante de extremidade" + (n.duplo ? " (duplo)" : "") };
E.forEach(function (ca) {
var da = D[ca], ea = da.v;
if (!/Flexo|Compressão|Flexão em x|Força cortante|\+ cortante/.test(ea.nome) && !(ea.razao > 1)) return;
v.ver(F[da.k.peca] + ": " + ea.nome.charAt(0).toLowerCase() + ea.nome.slice(1), ea.solicitante, ea.resistencia, ea.unidade === "—" ? "" : ea.unidade,
{ item: ea.item, obs: da.k.c.id + " · N = " + e(da.k.N, 2) + " kN · M = " + e(da.k.Mamp, 3) + " kN·m" });
});
var G = n.p * x, H = 5 * G * Math.pow(w, 4) / (384 * f * s.Ix);
if (n.p > 0) v.ver("Montante: flecha sob o vento característico", H, w / n.flDiv, "mm", { item: "limite informado H/" + e(n.flDiv, 0), obs: "critério do projeto: conferir o do revestimento", soAviso: true });
var I = null, J = null, K = 0;
if (n.V > 0) {
var L = Math.atan(n.H / n.Lp), M = Math.sqrt(n.H * n.H + n.Lp * n.Lp);
var N = 1.4 * (n.V / n.nP) / Math.cos(L);
var O = n.fitaB * n.fitaT, P = n.dParaf + 1.5, Q = 0.9 * (O - n.nFuros * P * n.fitaT), R = p.GAMA;
var S = p.coefCt({ tipo: "parafusada", elemento: "chapa", d: n.dParaf, g: n.nFuros > 1 ? n.gParaf : n.fitaB, parafusosNaDirecao: n.nFil, mesmaSecao: n.nFil <= 1 }, s, []);
var T = O * t.fy / R.tracEsc / 1000, U = S.Ct * Q * t.fu / R.tracRupLig / 1000;
I = { T: N, th: L * 180 / Math.PI, Ld: M, NtRd: Math.min(T, U), Ny: T, Nu: U, Ag: O, An: Q, Ct: S.Ct, expr: S.expr };
v.ver("Fita em X: tração", N, I.NtRd, "kN", { item: "NBR 14762:2010, 9.6", obs: "escoamento " + e(T, 2) + " kN · ruptura na ligação " + e(U, 2) + " kN (Ct = " + e(S.Ct, 2) + ": " + S.expr + ")" });
J = (n.V / n.nP) * 1000 * M * 1000 / (f * O * Math.pow(Math.cos(L), 2));
v.ver("Painel contraventado: deslocamento no topo (só o alongamento da fita)", J, w / 300, "mm", { item: "limite adotado H/300", obs: "sem folga de parafuso nem deformação dos montantes", soAviso: true });
K = Math.max(0, A - 0.9 * n.g * x / 2);
}
var V = Math.ceil(n.L * 1000 / n.s - 1e-9) + 1, W = n.V > 0 && n.duplo ? 2 * n.nP : 0;
var X = s.A * 7850e-6;
var Y = { bw: r.bw + 2, bf: 38, t: r.t }, Z = (Y.bw + 2 * Y.bf - 4 * Y.t) * Y.t, _ = Z * 7850e-6;
var $ = {
montantes: V + W, montanteM: (V + W) * n.H, montanteKg: (V + W) * n.H * X,
guiaM: 2 * n.L, guiaKg: 2 * n.L * _, travM: n.trav * n.L, travKg: n.trav * n.L * _,
fitaM: I ? 2 * I.Ld * n.nP : 0, fitaKg: I ? 2 * I.Ld * n.nP * I.Ag * 7850e-6 : 0
};
$.totalKg = $.montanteKg + $.guiaKg + $.travKg + $.fitaKg;
v.premissa("Cargas", "g = " + e(n.g, 2) + " kN/m · q = " + e(n.q, 2) + " kN/m no topo · vento " + e(n.p, 2) + " kN/m² · força horizontal " + e(n.V, 2) + " kN", "informadas");
v.premissa("Combinações", "1,4·g + 1,5·q + 1,4·0,6·W e 1,4·g + 1,4·W + 1,5·" + e(n.psi0, 1) + "·q", "NBR 8681 / NBR 14762");
v.premissa("Montante", "biapoiado, Kx = Ky = Kz = 1; travamento a cada " + e(y / 1000, 2) + " m; chapas de fechamento NÃO consideradas", "adotado");
if (I) v.premissa("Ligação da fita", n.nFil + " fileira(s) de " + n.nFuros + " parafuso(s) Ø " + e(n.dParaf, 1) + " mm, espaçamento transversal " + e(n.gParaf, 0) + " mm; An = 0,9·(Ag − furos)", "informado");
v.premissa("Perfil", n.montante + " (NBR 15253), raio interno = t", "conferir a tabela do fabricante");
v.premissa("2ª ordem", "M ampliado por B1 = 1/(1 − N/Ne), Cm = 1", "NBR 8800, 4.9 (a NBR 14762 remete à 8800)");
v.pendencia("Parafusos, ligações e chumbadores não verificados" + (K > 0 ? " (arrancamento de cálculo na extremidade do painel: " + e(K, 1) + " kN)" : "") + ".");
v.pendencia("Furos de instalações na alma dos montantes não considerados: a conta é do perfil sem furo.");
v.pendencia("Arrancamento da cobertura pelo vento (sucção para cima) não calculado: aqui só entram cargas para baixo.");
if (n.V > 0) v.pendencia("Fita em uma face só: a excentricidade no montante da extremidade não foi considerada.");
v.pendencia("Vergas, aberturas e vigas de piso não calculadas nesta parede.");
v.norma("NBR 14762:2010"); v.norma("NBR 15253");
var aa = null, ba = null;
E.forEach(function (ca) { var da = D[ca]; if (da.k.peca === "corrente") aa = aa == null ? da.v.razao : Math.max(aa, da.v.razao); else ba = ba == null ? da.v.razao : Math.max(ba, da.v.razao); });
return v.fechar({
assinatura: m.assinatura(l),
dados: { entrada: n, sec: s, dm: r, aco: t, guia: Y, casos: C.map(function (ca) { return { peca: ca.peca, c: ca.c.id, N: ca.N, w: ca.w, MSd: ca.MSd, B1: ca.B1, Mamp: ca.Mamp, VSd: ca.VSd, razao: ca.r.razao }; }),
piorCorrente: aa, piorExtremidade: ba, delta: H, fita: I, deslPainel: J, arrancamento: K, quantidades: $, binario: A }
});
}
var k = { calcular: j, MONTANTES: g };
a.SteelFrame = k;
if (typeof module !== "undefined" && module.exports) module.exports = k;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
