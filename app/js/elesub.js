/*RA:63528a947c9298084eb69f3e2b9687fb:723099e82dd6d3e38cb6654c5038964e*/
(function (a) {
"use strict";
function b(y, z) { if (a[y]) return a[y]; if (typeof require === "function") { try { return require(z); } catch (A) { } } return null; }
function c() { return b("NativCalc", "./nativcalc.js"); }
function d(y, z) { var A = typeof y === "string" ? Number(y.trim().replace(",", ".")) : Number(y); return y != null && y !== "" && isFinite(A) ? A : z; }
function e(y) { return Math.round(y * 100) / 100; }
function f(y) { return (Math.round(y * 100) / 100).toFixed(2).replace(".", ","); }
function g(y) { return String(Math.round(y)); }
var h = Math.sqrt(3);
var i = [15, 30, 45, 75, 112.5, 150, 225, 300, 500, 750, 1000, 1500, 2000, 2500];
var j = {
"15": { 30: [3.5, 560], 45: [3.5, 760], 75: [3.5, 1125], 112.5: [3.5, 1525], 150: [3.5, 1880], 225: [4.5, 2630], 300: [4.5, 3275] },
"24.2": { 30: [4.0, 590], 45: [4.0, 815], 75: [4.0, 1200], 112.5: [4.0, 1595], 150: [4.0, 2010], 225: [5.0, 2770], 300: [5.0, 3440] },
"36.2": { 30: [4.0, 630], 45: [4.0, 875], 75: [4.0, 1285], 112.5: [4.0, 1665], 150: [4.0, 2145] }
};
function k(y) { return y <= 15 ? "15" : (y <= 24.2 ? "24.2" : (y <= 36.2 ? "36.2" : null)); }
function l(y, z) { var A = j[k(z)]; return A && A[y] ? { z: A[y][0], perdas: A[y][1] } : null; }
var m = { NI: { k: 0.14, a: 0.02, nome: "normal inversa" }, MI: { k: 13.5, a: 1, nome: "muito inversa" }, EI: { k: 80, a: 2, nome: "extremamente inversa" }, TL: { k: 120, a: 1, nome: "tempo longo inversa" } };
function n(y, z, A, B) {
var C = m[y] || m.MI, D = z / A;
if (!(D > 1)) return Infinity;
return B * C.k / (Math.pow(D, C.a) - 1);
}
function o(y, z, A, B) { var C = m[y] || m.MI, D = z / A; return D > 1 ? B * (Math.pow(D, C.a) - 1) / C.k : null; }
function p(y, z) {
var A = 100 / z;
return { mult: A, t: y <= 500 ? 1250 / (A * A) : 2 };
}
var q = [10, 15, 20, 25, 30, 40, 50, 60, 75, 100, 125, 150, 200, 250, 300, 400, 500, 600, 800, 1000, 1200];
var r = [40, 50, 63, 70, 80, 100, 125, 160, 200, 225, 250, 315, 400, 500, 630, 800, 1000, 1250, 1600, 2000, 2500, 3200, 4000, 5000, 6300];
var s = 1.05, t = 0.10;
var u = { "Cu": 143, "Al": 94 };
var v = { fp: 0.92, crescimento: 20, carregMax: 100, V1: 13.8, V2: 380, trafoKVA: "auto", z: "", Scc: null, tipo: "abrigada", protecao: "auto",
inrushK: 10, inrushT: 0.1, curva: "MI", curvaN: "MI", ventH: 1.5, cabo: "", caboMat: "Cu", caboIz: null, tCabo: 0.5 };
function w(y) {
var z = c(), A = {};
Object.keys(v).forEach(function (Na) { A[Na] = v[Na]; });
Object.keys(y || {}).forEach(function (Na) { if (y[Na] !== "" && y[Na] != null) A[Na] = y[Na]; });
var B = d(A.dem, null), C = d(A.fp, 0.92), D = d(A.crescimento, 0), E = d(A.V1, null), F = d(A.V2, null), G = d(A.Scc, null);
if (!(B > 0)) return z.invalido("ele-sub", "Informe a demanda prevista (kW).");
if (!(C > 0 && C <= 1)) return z.invalido("ele-sub", "Fator de potência deve estar entre 0 e 1.");
if (!(E > 1 && E <= 36.2)) return z.invalido("ele-sub", "Tensão de média entre 1 e 36,2 kV.");
if (!(F >= 110 && F <= 1000)) return z.invalido("ele-sub", "Tensão do secundário entre 110 e 1000 V (tensão de linha).");
var H = B / C * (1 + D / 100), I = d(A.carregMax, 100) / 100;
if (!(I > 0 && I <= 1.5)) return z.invalido("ele-sub", "Carregamento máximo entre 1 e 150 %.");
var J = A.trafoKVA === "auto" ? null : d(A.trafoKVA, null);
if (J == null) { for (var K = 0; K < i.length; K++) if (i[K] >= H / I - 1e-9) { J = i[K]; break; } }
if (J == null) return z.invalido("ele-sub", "Demanda acima de 2500 kVA: dividir em mais de um transformador.");
var L = z.novo("ele-sub");
var M = l(J, E), N = d(A.z, null), O = d(A.perdas, null), P = "placa (informada)";
if (N == null && M) { N = M.z; P = "Celesc E-313.0019 (valor de referência — conferir a placa)"; }
if (O == null && M) O = M.perdas;
if (!(N > 0 && N < 15)) return z.invalido("ele-sub", "Informe a impedância Z% do transformador de " + J + " kVA (dado de placa).");
var Q = J / (h * E), R = J * 1000 / (h * F), S = H / (h * E);
L.ver("Transformador ≥ demanda prevista", e(H), e(J * I), "kVA", { norma: "critério de projeto", obs: "carregamento máximo de " + g(I * 100) + " % de " + J + " kVA" });
if (J > H * 2.5 && J > 45) L.ver("Transformador sem folga excessiva", J, e(H * 2.5), "kVA", { soAviso: true, obs: "transformador muito grande para a demanda: perdas em vazio maiores" });
if (B <= 75) L.aviso("Demanda de " + f(B) + " kW: em muitas concessionárias até 75 kW o atendimento é em baixa tensão — confirmar a norma local antes de projetar a subestação.");
var T = F, U = N / 100 * T * T / (J * 1000), V = G > 0 ? s * T * T / (G * 1e6) : 0;
var W = s * T / (h * (U + V));
var X = W * F / (E * 1000);
var Y = G > 0 ? G * 1000 / (h * E) : null;
if (!(G > 0)) L.pendencia("Potência de curto-circuito na média tensão não informada (a concessionária fornece): o curto do secundário foi calculado com rede infinita (lado conservador) e o curto da média não foi conferido.");
var Z = p(J, N), _ = Z.mult * Q, $ = d(A.inrushK, 10) * Q, aa = d(A.inrushT, 0.1);
var ba = A.protecao === "auto" ? (J > 300 ? "disjuntor" : "fusivel") : A.protecao;
if (ba === "fusivel") L.ver("Proteção por fusível permitida pela potência", J, 300, "kVA", { norma: "NBR 14039", item: "5.3.1", obs: "chave seccionadora com fusível só até 300 kVA, com disjuntor geral na baixa tensão" });
else L.premissa("Proteção geral", "disjuntor de média com relés secundários 50/51 e 50N/51N", "NBR 14039 5.3.1");
var ca = null, da = null;
if (ba === "disjuntor") {
var ea = d(A.ip51, null) || e(1.25 * Q);
var fa = Math.ceil(1.2 * Math.max(X, $));
var ga = d(A.i50, null) || fa;
var ha = m[A.curva] ? A.curva : "MI";
var ia = o(ha, X, ea, 0.4), ja = o(ha, 0.58 * _, ea, 0.7 * Z.t);
if (ia != null && ja != null) ia = Math.min(ia, ja);
ia = ia != null ? Math.max(0.05, Math.floor(ia * 100) / 100) : 0.1;
var ka = d(A.tms, null) || ia;
var la = m[A.curvaN] ? A.curvaN : "MI";
var ma = d(A.ip51n, null) || e(0.25 * ea), na = d(A.tmsn, null) || 0.1, oa = d(A.i50n, null) || e(4 * ma);
da = { curva: ha, ip51: ea, tms: ka, i50: ga, curvaN: la, ip51n: ma, tmsn: na, i50n: oa, sugerido: { tms: ia, i50: fa } };
var pa = function (Na) { return Na >= ga ? 0.05 : n(ha, Na, ea, ka); };
var qa = function (Na) { return Na >= oa ? 0.05 : n(la, Na, ma, na); };
ca = { t51: pa, t51n: qa };
L.ver("51: partida acima da corrente de demanda", e(1.05 * S), ea, "A", { norma: "critério de proteção", obs: "o relé não pode atuar em carga" });
L.ver("51: atua abaixo do ponto ANSI (falta trifásica)", e(pa(_) + t), e(Z.t), "s", { norma: "IEEE C57.109", obs: g(_) + " A no primário; relé + 0,10 s de abertura do disjuntor" });
L.ver("51: protege o transformador na falta fase-terra do secundário (58 %)", e(pa(0.58 * _) + t), e(Z.t), "s", { norma: "IEEE C57.109", obs: g(0.58 * _) + " A no primário (Δ-estrela); relé + 0,10 s de abertura do disjuntor" });
L.ver("51: não desarma na magnetização", aa, e(pa($)) === Infinity ? 1000 : e(pa($)), "s", { norma: "IEC 60255", obs: g($) + " A por " + f(aa) + " s: o relé tem de demorar mais" });
L.ver("50: acima da magnetização", e($), ga, "A", { norma: "critério de proteção" });
L.ver("50: não atua na falta do secundário", e(X), ga, "A", { norma: "seletividade", obs: "a falta na baixa é do disjuntor geral BT" });
if (Y) L.ver("50: atua no curto da média", ga, e(0.8 * Y), "A", { norma: "critério de proteção", obs: "curto na média " + g(Y) + " A" });
L.ver("51N: partida abaixo da fase", ma, e(0.5 * ea), "A", { norma: "critério de proteção", obs: "usual de 10 a 33 % da partida de fase" });
var ra = d(A.Icc0, null);
if (ra > 0) {
L.ver("50N/51N: partida abaixo do curto fase-terra mínimo", ma, e(0.5 * ra), "A", { norma: "critério de proteção", obs: "metade do curto fase-terra mínimo informado (" + g(ra) + " A)" });
L.ver("50N: atua no curto fase-terra mínimo", oa, e(0.8 * ra), "A", { norma: "critério de proteção", soAviso: true, obs: "se não alcançar, a falta é do 51N em " + (qa(ra) === Infinity ? "tempo indefinido" : f(qa(ra)) + " s") });
} else L.pendencia("Curto fase-terra mínimo na média não informado (a concessionária fornece): a atuação do 50N/51N não foi conferida.");
var sa = d(A.concIp, null), ta = d(A.concTms, null);
if (sa > 0 && ta > 0) {
var ua = m[A.concCurva] ? A.concCurva : "MI";
[X, Y].forEach(function (Na, Oa) {
if (!Na) return;
var Pa = n(ua, Na, sa, ta), Qa = pa(Na);
if (Pa === Infinity) return;
L.ver("Seletividade com a concessionária (" + (Oa ? "curto na média" : "falta no secundário") + ")", e(Qa + 0.3), e(Pa), "s", { norma: "critério: 0,3 s de intervalo de coordenação", obs: "relé a montante " + m[ua].nome + ", " + f(sa) + " A, TMS " + f(ta) });
});
} else L.pendencia("Ajustes do relé da concessionária não informados: seletividade a montante não conferida.");
L.premissa("Ajustes 50/51", "51: " + m[ha].nome + ", partida " + f(ea) + " A, TMS " + f(ka) + "; 50: " + g(ga) + " A" + (d(A.tms, null) ? "" : " (ajuste sugerido)"), "IEC 60255");
L.premissa("Ajustes 50N/51N", "51N: " + m[la].nome + ", partida " + f(ma) + " A, TMS " + f(na) + "; 50N: " + f(oa) + " A (valores de partida — confirmar com a concessionária)", "");
} else {
L.premissa("Proteção geral", "chave seccionadora (ou chave-fusível no poste) com fusíveis de média e disjuntor geral na baixa", "NBR 14039 5.3.1");
L.pendencia("Elo/fusível de média: escolher pela tabela da concessionária ou do fabricante e conferir a curva contra a magnetização (" + g($) + " A, " + f(aa) + " s) e o ponto ANSI (" + g(_) + " A, " + f(Z.t) + " s).");
}
var va = null;
if (ba === "disjuntor") {
var wa = Y || X, xa = Math.max(1.2 * Q, wa / 20);
var ya = d(A.tcPrim, null);
if (!ya) for (var za = 0; za < q.length; za++) if (q[za] >= xa - 1e-9) { ya = q[za]; break; }
va = { prim: ya || null, sec: 5 };
L.ver("TC: corrente primária ≥ 1,2 × nominal", e(1.2 * Q), ya || 0, "A", { norma: "critério de proteção" });
if (Y) L.ver("TC: não satura no curto (fator de sobrecorrente 20)", e(wa), 20 * (ya || 0), "A", { norma: "TC 10P20", obs: "confirmar a classe de exatidão e a carga do secundário" });
else L.pendencia("TC: saturação no curto da média não conferida sem a potência de curto-circuito; o TC escolhido só cobre a falta na baixa.");
}
if (da && va && va.prim) {
var Aa = da.ip51 * 5 / va.prim, Ba = da.ip51n * 5 / va.prim;
if (Aa < 0.5 || Ba < 0.25) L.aviso("Partida no secundário do TC muito baixa (51: " + f(Aa) + " A; 51N: " + f(Ba) + " A): conferir se o relé alcança esse ajuste; se não, TC de relação menor com classe que não sature no curto.");
}
var Ca = d(A.cabo, null), Da = u[A.caboMat] || 143, Ea = d(A.tCabo, 0.5);
var Fa = Y || null, Ga = Fa ? Fa * Math.sqrt(Ea) / Da : null;
if (Ca > 0) {
if (Ga != null) L.ver("Cabo de média: seção para o curto-circuito", e(Ga), Ca, "mm²", { norma: "I·√t / K (K = " + Da + ")", obs: g(Fa) + " A por " + f(Ea) + " s" });
else L.pendencia("Cabo de média: seção pelo curto não conferida sem a potência de curto-circuito.");
var Ha = d(A.caboIz, null);
if (Ha > 0) L.ver("Cabo de média: capacidade de condução", e(Q), Ha, "A", { norma: "catálogo do fabricante (Iz informado)" });
else L.pendencia("Informe a capacidade de condução do cabo de média (catálogo, no método instalado).");
} else L.pendencia("Cabo de média não informado" + (Ga != null ? ": mínimo " + f(Ga) + " mm² pelo curto (" + A.caboMat + " XLPE/EPR)." : "."));
var Ia = null; for (var Ja = 0; Ja < r.length; Ja++) if (r[Ja] >= R - 1e-9) { Ia = r[Ja]; break; }
L.premissa("Disjuntor geral de baixa", (Ia || "?") + " A; capacidade de interrupção ≥ " + f(W / 1000) + " kA; ajuste térmico até " + f(R) + " A para proteger o transformador da sobrecarga", "IEC 60947-2");
L.aviso("Motores ligados no curto alimentam a falta por alguns ciclos (da ordem de 3 a 5 vezes a corrente nominal deles) e não entram no curto da baixa: com muitos motores, somar ao escolher o disjuntor geral BT.");
if (d(A.icnBT, null) > 0) L.ver("Disjuntor geral BT: capacidade de interrupção", e(W / 1000), d(A.icnBT, 0), "kA", { norma: "NBR 5410", item: "5.3.5.5.1" });
else L.pendencia("Informe a capacidade de interrupção do disjuntor geral BT (exigido ≥ " + f(W / 1000) + " kA).");
var Ka = null;
if (A.tipo === "abrigada") {
var La = d(A.ventH, 1.5);
if (O > 0 && La > 0) {
var Ma = 1.8e-4 * O / Math.sqrt(La);
Ka = { entrada: Ma, saida: 1.1 * Ma, H: La, perdas: O };
L.premissa("Ventilação natural da cabine", "entrada " + f(Ma) + " m², saída " + f(1.1 * Ma) + " m² (áreas livres), desnível " + f(La) + " m, perdas " + g(O) + " W", "A = 1,8·10⁻⁴·P/√H");
} else L.pendencia("Perdas do transformador não informadas: ventilação da cabine não calculada.");
}
L.premissa("Demanda", f(B) + " kW / fp " + f(C) + " × (1 + " + g(D) + " %) = " + f(H) + " kVA", "");
L.premissa("Transformador", J + " kVA, " + f(E) + " kV / " + g(F) + " V, Δ-estrela, Z " + f(N) + " %", P);
L.premissa("Correntes nominais", "primário " + f(Q) + " A; secundário " + f(R) + " A", "");
L.premissa("Curto-circuito", "secundário " + f(W / 1000) + " kA (" + g(X) + " A no primário)" + (Y ? "; média " + f(Y / 1000) + " kA" : ""), "rede + impedância do transformador (soma em módulo); fator de tensão 1,05 (IEC 60909-0)");
L.premissa("Ponto ANSI e magnetização", g(_) + " A por " + f(Z.t) + " s; magnetização " + g($) + " A por " + f(aa) + " s", "IEEE C57.109");
L.aviso("Aterramento da subestação: calcular a malha na ferramenta \"Malha de aterramento\".");
return L.fechar({ assinatura: z.assinatura(A), e: A, S: J, Sdem: H, V1: E, V2: F, z: N, I1: Q, I2: R, Icc2: W, Icc2p: X, Icc1: Y, Iansi: _, tAnsi: Z.t, Iinr: $, tInr: aa,
protecao: ba, ajustes: da, tc: va, caboMin: Ga, InBT: Ia, vent: Ka, perdas: O, tipo: A.tipo, cabo: Ca, inrushK: d(A.inrushK, 10) });
}
var x = { calcular: w, tempoRele: n, tmsPara: o, ansi: p, dadosTrafo: l, KVA: i, CURVAS: m, TC: q, PADRAO: v };
a.EleSub = x;
if (typeof module !== "undefined" && module.exports) module.exports = x;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
