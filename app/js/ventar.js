/*RA:d080e6b594fdfaa26711cc976502b82e:13b8abb8b896760f099303ff4ef472a4*/
(function (a) {
"use strict";
function b(n, o) { if (a[n]) return a[n]; if (typeof require === "function") { try { return require(o); } catch (p) { } } return null; }
function c() { return b("VentDados", "./ventdados.js"); }
function d() { return b("NativCalc", "./nativcalc.js"); }
function e(n) { return Object.prototype.toString.call(n) === "[object Array]" ? n : []; }
function f(n) {
if (typeof n === "number") return isFinite(n) ? n : null;
var o = String(n == null ? "" : n).trim(); if (!o) return null;
if (o.indexOf(",") >= 0) o = o.replace(/\./g, "").replace(",", ".");
var p = Number(o); return isFinite(p) ? p : null;
}
function g(n, o) { return n == null || !isFinite(n) ? "—" : n.toFixed(o == null ? 1 : o).replace(".", ","); }
var h = 3.6;
function i(n, o) {
var p = n.fechar(o), q = d();
if (p.status === "cinza" && p.pendencias.length && p.total_m3h > 0) { p.status = "laranja"; p.cor = q.COR.laranja; p.situacao = "Calculado, com pendência"; }
return p;
}
function j(n) {
n = n || {};
var o = c(), p = n.metodo || "ashrae", q = "vent-renovacao";
if (p === "residencial") return k(n, o, q);
var r = e(n.itens);
if (!r.length) return d().invalido(q, "Acrescente pelo menos um ambiente à lista.");
var s = o.EZ[n.ez || "frio_teto"];
if (!s) return d().invalido(q, "Forma de distribuição do ar desconhecida.");
var t = d().novo(q), u = n.atenderCO2 !== false, v = [], w = 0, x = 0, y = 0, z;
for (z = 0; z < r.length; z++) {
var A = r[z], B = A.nome || ("Ambiente " + (z + 1)), C = o.USOS[A.uso], D = f(A.area), E = f(A.altura), F = f(A.pessoas), G = false;
if (!C) return d().invalido(q, B + ": escolha o uso do ambiente.");
if (!(D > 0)) return d().invalido(q, B + ": informe a área (m²).");
if (F != null && F < 0) return d().invalido(q, B + ": número de pessoas negativo.");
if (F == null) {
if (!C.dens) return d().invalido(q, B + ": informe o número de pessoas (a tabela não traz densidade para " + C.nome.toLowerCase() + ").");
F = Math.ceil(D * C.dens / 100 - 1e-9); G = true;
}
var H, I;
if (p === "re9") { H = F * o.RE9_M3H / h; I = g(F, 0) + " pessoa(s) × " + o.RE9_M3H + " m³/h"; }
else { H = C.rp * F + C.ra * D; I = "Vbz = " + g(C.rp, 1) + " × " + g(F, 0) + " + " + g(C.ra, 1) + " × " + g(D, 1) + " = " + g(H, 1) + " L/s"; }
var J = p === "re9" ? 1 : s.v, K = o.CO2.g * (C.met || o.CO2.met) / o.CO2.met, L = H / J, M = false;
if (u && F > 0) {
var N = F * K * 1e6 / o.CO2.deltaMax / J;
if (N > L + 1e-9) { L = N; M = true; }
}
var O = L * h, P = F > 0 && L > 0 ? F * K / (L * J) * 1e6 : 0;
var Q = { nome: B, uso: A.uso, usoNome: C.nome, exercicio: !!C.met, area: D, altura: E, pessoas: F, estimada: G, vbz: H, voz: L, m3h: O,
porPessoa: F > 0 ? O / F : null, trocas: E > 0 ? O / (D * E) : null, dco2: P, porCO2: M, passos: I };
v.push(Q); w += O; x += F; y += D;
if (F > 0) t.ver(B + ": CO2 acima do externo (ocupação contínua)", P, o.CO2.deltaMax, "ppm",
{ soAviso: true, norma: "ABNT NBR 17037:2023", fonte: o.FONTES.nbr17037, obs: g(O, 0) + " m³/h" + (M ? ", aumentada para atender o CO2" : "") + (G ? "; " + F + (F === 1 ? " pessoa estimada" : " pessoas estimadas") + " pela densidade" : "") });
}
var R = f(n.equipamento);
if (R != null) t.ver("Capacidade do equipamento de ar externo", w, R, "m³/h", { fonte: "vazão informada pelo usuário" });
if (p === "re9") { t.premissa("Critério", "27 m³/h de ar externo por pessoa", o.FONTES.re9); t.aviso("A RE 9/2003 foi revogada pela RDC 886/2024: o valor vale como critério de projeto, não como exigência em vigor."); }
else { t.premissa("Critério", "Vbz = Rp·P + Ra·A, por zona", o.FONTES.ashrae621); t.premissa("Eficiência da distribuição (Ez)", g(s.v, 1) + " — " + s.nome, o.FONTES.ashrae621); t.norma("ASHRAE 62.1-2022"); }
t.premissa("Conferência do CO2", "regime permanente com " + g(o.CO2.g * 1000, 1) + " mL/s por pessoa em atividade leve" + (v.some(function (S) { return S.exercicio; }) ? " e " + g(o.CO2.g * 5 / o.CO2.met * 1000, 0) + " mL/s em exercício (5 met)" : "") + "; limite de " + o.CO2.deltaMax + " ppm acima do externo" + (u ? " (a vazão é aumentada até atender)" : " (só confere)"), o.FONTES.co2);
t.premissa("Sistema", "ar externo dedicado: total = soma das zonas. Recirculação central multizona não calculada", "");
t.norma("ABNT NBR 17037:2023");
if (v.some(function (S) { return S.estimada; })) t.aviso("Há ambiente com número de pessoas estimado pela densidade da tabela: confirme a lotação real.");
return i(t, { modo: "renovacao", metodo: p, zonas: v, total_m3h: w, pessoas: x, area: y, ez: s.v });
}
function k(n, o, p) {
var q = f(n.areaRes), r = f(n.quartos);
if (!(q > 0)) return d().invalido(p, "Informe a área útil da residência (m²).");
if (r == null || r < 0 || r !== Math.floor(r)) return d().invalido(p, "Informe o número de quartos (inteiro).");
var s = d().novo(p), t = o.RES.porArea * q + o.RES.porPessoa * (r + 1), u = t * h, v = f(n.equipamento);
if (v != null) s.ver("Capacidade do equipamento de ar externo", u, v, "m³/h", { fonte: "vazão informada pelo usuário" });
else s.pendencia("vazão do equipamento de ar externo (para conferir o atendimento)");
s.premissa("Critério", "Qtot = 0,15 × " + g(q, 1) + " + 3,5 × (" + r + " + 1) = " + g(t, 1) + " L/s (sem crédito de infiltração)", o.FONTES.ashrae622);
s.norma("ASHRAE 62.2");
return i(s, { modo: "renovacao", metodo: "residencial", zonas: [], total_m3h: u, total_ls: t, area: q, quartos: r });
}
function l(n) {
n = n || {};
var o = c(), p = "vent-exaustao", q = e(n.itens);
if (!q.length) return d().invalido(p, "Acrescente pelo menos um ambiente à lista.");
var r = d().novo(p), s = [], t = 0, u;
for (u = 0; u < q.length; u++) {
var v = q[u], w = v.nome || ("Ambiente " + (u + 1)), x = o.EXAUSTAO[v.tipo], y = v.regime === "inter" ? "inter" : "cont";
if (!x) return d().invalido(p, w + ": escolha o tipo de ambiente.");
var z = f(v.area), A = f(v.altura), B = f(v.qtd), C = f(v.trocas), D = x[y], E, F;
if (x.por === "un") {
if (B == null) B = 1;
if (!(B > 0) || B !== Math.floor(B)) return d().invalido(p, w + ": a quantidade de " + x.unidade + " tem de ser um número inteiro maior que zero.");
E = B * D; F = B + " × " + g(D, 1) + " L/s por " + x.unidade + (x.cont !== x.inter ? (y === "inter" ? " (" + x.rotInter + ")" : " (contínuo)") : "");
} else {
if (!(z > 0)) return d().invalido(p, w + ": informe a área (m²).");
E = z * D; F = g(z, 1) + " m² × " + g(D, 1) + " L/s·m²";
}
var G = v.tipo === "garagem" && !!v.aberta;
if (G) { E = 0; F = "dispensada: dois ou mais lados com pelo menos 50 % abertos para fora"; }
var H = E * h, I = false;
if (!G && C != null && C > 0) {
if (!(z > 0 && A > 0)) return d().invalido(p, w + ": para usar trocas por hora informe área e altura.");
var J = C * z * A;
if (J > H) { H = J; I = true; F += "; vale " + g(C, 1) + " trocas/h × " + g(z * A, 1) + " m³"; }
}
s.push({ nome: w, tipo: v.tipo, tipoNome: x.nome, qtd: x.por === "un" ? B : null, area: z, altura: A, regime: y, m3h: H, trocas: z > 0 && A > 0 ? H / (z * A) : null, porTrocas: I, dispensada: G, passos: F });
t += H;
}
var K = f(n.equipamento);
if (K != null) r.ver("Capacidade do exaustor", t, K, "m³/h", { fonte: "vazão informada pelo usuário" });
else if (t > 0) r.pendencia("vazão do exaustor escolhido (para conferir o atendimento)");
r.premissa("Critério", "vazão mínima por peça ou por área; trocas por hora só quando informadas, valendo a maior", o.FONTES.ashrae621ex);
r.premissa("Ar de reposição", g(t, 0) + " m³/h entrando por venezianas, frestas de porta ou insuflamento, com o ambiente exaurido em leve depressão", "");
r.norma("ASHRAE 62.1-2022");
r.aviso("Confira o Código de Obras do município: algumas cidades exigem trocas por hora próprias para banheiro sem janela e garagem. Informe-as na coluna de trocas.");
if (s.some(function (L) { return L.tipo === "garagem" && !L.dispensada; })) r.aviso("Garagem: controle por sensor de CO reduz o consumo, mas não muda a vazão de projeto calculada aqui.");
return i(r, { modo: "exaustao", linhas: s, total_m3h: t });
}
var m = { renovacao: j, exaustao: l, num: f };
a.VentAr = m;
if (typeof module !== "undefined" && module.exports) module.exports = m;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
