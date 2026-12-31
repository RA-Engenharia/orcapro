/*RA:17e51d48e1a659d9e44cca5366064755:a23863d3eda956be848e72593d74d56a*/
(function (a) {
"use strict";
function b(j, k) { if (a[j]) return a[j]; if (typeof require === "function") { try { return require(k); } catch (l) { } } return null; }
function c() { return b("NativCalc", "./nativcalc.js"); }
function d(j, k) { var l = b("ConcDadosCalc", "./concdadoscalc.js"); return l ? l.v(j, k) : k; }
function e(j, k) { return (Math.round(j * Math.pow(10, k)) / Math.pow(10, k)).toFixed(k).replace(".", ","); }
function f(j) {
var k = [], l = "";
String(j || "").split(/[;\n]+/).forEach(function (m, n) {
var o = m.trim().split(/\s+/); if (!m.trim()) return;
var p = o.map(function (q) { return Number(q.replace(",", ".")); });
if (o.length !== 4 || p.some(function (q) { return !isFinite(q); }) || !(p[0] > 0) || p[2] < 0) { l = l || "Nível " + (n + 1) + ": são quatro números (cota, força horizontal, carga vertical, deslocamento)."; return; }
k.push({ z: p[0], F: p[1], P: p[2], u: p[3] });
});
k.sort(function (m, n) { return m.z - n.z; });
return { niveis: k, erro: l };
}
function g(j, k) { var l = j > 0 ? k / j : NaN; return !(j > 0) ? NaN : (l < 1 ? 1 / (1 - l) : Infinity); }
function h(j) {
var k = c(); j = j || {};
var l = j.modo === "calculo" ? "calculo" : "tabela", m = d("gammaZNosFixosMax", 1.1), n = d("gammaZTetoProcessoAproximado", 1.3), o = d("gammaZFatorEsforcosHorizontais", 0.95), p = d("gammaZMinAndares", 4);
var q = [], r = [], s;
if (l === "calculo") {
q = (j.combinacoes || []).map(function (B) { return { nome: B.nome, M1: B.M1, dM: B.dM, gammaZ: g(B.M1, B.dM) }; }).filter(function (B) { return !isNaN(B.gammaZ); });
s = j.andares || 0;
if (!q.length) return k.invalido("gamaz", "O cálculo da estrutura não tem γz: rode o cálculo com vento informado.");
} else {
var t = f(j.niveis);
if (t.erro) return k.invalido("gamaz", t.erro);
r = t.niveis; s = r.length;
if (!r.length) return k.invalido("gamaz", "Informe uma linha por pavimento: cota, força horizontal, carga vertical e deslocamento.");
var u = 0, v = 0;
r.forEach(function (B) { u += B.F * B.z; v += B.P * B.u / 1000; });
if (u < 0) { u = -u; v = -v; }
if (!(u > 0)) return k.invalido("gamaz", "Sem força horizontal não há γz.");
if (v < 0) return k.invalido("gamaz", "Os deslocamentos têm o sentido contrário ao das forças: confira os sinais.");
q = [{ nome: "Valores informados", M1: u, dM: v, gammaZ: g(u, v) }];
}
var w = q.reduce(function (B, C) { return !B || C.gammaZ > B.gammaZ ? C : B; }, null), x = w.gammaZ;
var y = k.novo("gamaz");
y.norma("ABNT NBR 6118 (15.5.3 e 15.7.2)");
y.premissa("Origem dos valores", l === "calculo" ? "cálculo da estrutura do app (rigidez reduzida do 15.7.3)" : "informados pelo projetista", l === "calculo" ? "modelo" : "projetista");
if (l === "tabela") y.premissa("Deslocamentos", "de 1ª ordem, com as cargas de cálculo e a rigidez reduzida: pilares 0,8, vigas 0,4 ou 0,5 e lajes 0,3 × Ecs·Ic (NBR 6118 15.7.3)", "conferir na análise de origem");
y.ver("Processo aproximado vale (γz ≤ " + e(n, 1) + ")", x, n, "", { norma: "NBR 6118", item: "15.7.2", obs: x === Infinity ? "ΔM ≥ M1: a estrutura é instável com estes deslocamentos; precisa de mais rigidez" : x > n ? "acima disso é preciso análise de 2ª ordem (P-Δ) ou uma estrutura mais rígida" : "" });
y.ver("Nós fixos (γz ≤ " + e(m, 1) + "): efeitos globais de 2ª ordem dispensados", x, m, "", { soAviso: true, norma: "NBR 6118", item: "15.5.3" });
if (s && s < p) y.pendencia("γz vale para estrutura reticulada de pelo menos " + p + " andares; esta tem " + s + ": o número é só informativo.");
if (!s) y.pendencia("Número de andares não conhecido: o γz vale para pelo menos " + p + ".");
var z = x <= m + 1e-9 ? "fixos" : x <= n + 1e-9 ? "moveis" : "fora", A = z === "moveis" ? o * x : 1;
y.pendencia("Desaprumo, vento e os efeitos locais nos pilares continuam sendo verificados no dimensionamento.");
return y.fechar({ assinatura: k.assinatura(j), modo: l, combinacoes: q, pior: w, gammaZ: x, classe: z, multiplicador: A, niveis: r, andares: s, limites: { fix: m, teto: n }, cotas: j.cotas || [] });
}
var i = { calcular: h, lerNiveis: f, gz: g };
a.ConcGamaZ = i;
if (typeof module !== "undefined" && module.exports) module.exports = i;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
