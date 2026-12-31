/*RA:a05c50f176c99ca2d6574da69d420707:d34d22bcf1d597562b5260599e677c87*/
(function (a) {
"use strict";
function b(j, k) { if (a[j]) return a[j]; if (typeof require === "function") { try { return require(k); } catch (l) { } } return null; }
function c() { return b("VentDados", "./ventdados.js"); }
function d() { return b("NativCalc", "./nativcalc.js"); }
function e(j) { return b("VentAr", "./ventar.js").num(j); }
function f(j) { return Object.prototype.toString.call(j) === "[object Array]" ? j : []; }
function g(j, k) { return j == null || !isFinite(j) ? "—" : j.toFixed(k == null ? 1 : k).replace(".", ","); }
function h(j) {
j = j || {};
var k = c().PISO, l = c().FONTES, m = b("ClimRede", "./climrede.js"), n = "vent-piso", o = f(j.ambientes);
if (!m || !m.fisica) return d().invalido(n, "O cálculo de atrito não carregou. Recarregue a página.");
if (!o.length) return d().invalido(n, "Acrescente pelo menos um ambiente à lista.");
var p = e(j.passo); if (p == null) p = 20; if (!(p >= 5 && p <= 45)) return d().invalido(n, "O passo entre tubos vai de 5 a 45 cm.");
var q = e(j.sigma); if (q == null) q = k.sigmaMax; if (!(q > 0 && q <= k.sigmaMax)) return d().invalido(n, "A queda de temperatura da água vai até " + k.sigmaMax + " K.");
var r = e(j.dint); if (r == null) r = 12; if (!(r >= 6 && r <= 30)) return d().invalido(n, "Informe o diâmetro interno do tubo (6 a 30 mm).");
var s = e(j.perdas); if (s != null && !(s >= 0 && s <= 100)) return d().invalido(n, "As perdas para baixo vão de 0 a 100 %.");
var t = e(j.compMax); if (t != null && !(t > 0)) return d().invalido(n, "Comprimento máximo do circuito inválido.");
var u = d().novo(n), v = [], w = 0, x = 0, y = 0, z = 0, A = 0, B;
var C = r / 1000, D = Math.PI * C * C / 4;
for (B = 0; B < o.length; B++) {
var E = o[B], F = E.nome || ("Ambiente " + (B + 1)), G = k.zonas[E.zona || "ocupada"], H = e(E.area), I = e(E.carga), J = e(E.dist);
if (!G) return d().invalido(n, F + ": tipo de área desconhecido.");
if (!(H > 0)) return d().invalido(n, F + ": informe a área aquecida (m²).");
if (!(I > 0)) return d().invalido(n, F + ": informe a carga térmica de aquecimento (W).");
if (J == null) J = 0; if (J < 0) return d().invalido(n, F + ": distância ao coletor negativa.");
var K = I / H, L = k.curvaC * Math.pow(G.dT, k.curvaN), M = G.ti + Math.pow(K / k.curvaC, 1 / k.curvaN);
var N = H / (p / 100), O = 1;
if (t != null) {
if (!(t > 2 * J)) return d().invalido(n, F + ": o coletor está longe demais para o comprimento máximo do circuito.");
O = Math.max(1, Math.ceil(N / (t - 2 * J) - 1e-9));
}
var P = N / O + 2 * J, Q = I * (1 + (s || 0) / 100) / O, R = Q / (k.agua.cp * q), S = R / k.agua.rho / D, T = k.agua.rho * S * C / k.agua.mu;
var U = m.fisica.colebrook(T, k.eps / r) * P / C * k.agua.rho * S * S / 2;
u.ver(F + ": calor por m² de piso", K, L, "W/m²", { norma: "EN 1264", fonte: l.en1264, obs: "piso a " + g(M, 1) + " °C com o ambiente a " + G.ti + " °C; o que passar precisa de outro aquecimento" });
v.push({ nome: F, zona: E.zona || "ocupada", zonaNome: G.nome, area: H, carga: I, ti: G.ti, q: K, qLim: L, tPiso: M, circuitos: O, comprimento: P, vazao_lh: R / k.agua.rho * 3600000, v: S, dp_kPa: U / 1000, dist: J });
w += I * (1 + (s || 0) / 100); x += P * O; y += R * O; A += O; z = Math.max(z, U / 1000);
}
if (s == null) u.pendencia("perdas de calor para baixo da laje (dependem do isolamento): a vazão está sem elas");
if (t == null) u.pendencia("comprimento máximo do circuito, do fabricante do tubo (para dividir os circuitos)");
u.premissa("Calor no piso", "q = carga ÷ área; temperatura do piso = ambiente + (q ÷ 8,92)^(1/1,1)", l.en1264);
u.premissa("Limite", "conferido na temperatura MÉDIA do piso; entre tubos afastados há pontos mais quentes, e o limite do sistema (tabela do fabricante) pode ser menor", l.en1264);
u.premissa("Água", "queda de " + g(q, 1) + " K entre ida e volta; passo de " + g(p, 0) + " cm; tubo de " + g(r, 1) + " mm por dentro", l.agua);
u.premissa("Comprimento", "área ÷ passo, mais ida e volta até o coletor; as curvas e o coletor não entram na perda", "");
u.norma("EN 1264");
u.aviso("Temperatura de ida da água: tire da tabela do fabricante do sistema, pelo contrapiso e revestimento. Este cálculo não a determina.");
u.aviso("A bomba precisa vencer a perda do circuito mais difícil (" + g(z, 1) + " kPa) mais o coletor, as válvulas e o aquecedor.");
return u.fechar({ modo: "piso", ambientes: v, passo: p, sigma: q, total_W: w, total_m: x, total_lh: y / k.agua.rho * 3600000, circuitos: A, dp_kPa: z });
}
var i = { calcular: h };
a.VentPiso = i;
if (typeof module !== "undefined" && module.exports) module.exports = i;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
