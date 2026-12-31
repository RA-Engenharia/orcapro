/*RA:12e81f31c0156736c6772df37457f2a4:bd74d37fc4abb9888d429d91acc0e8db*/
(function (a) {
"use strict";
function b(l, m) { if (a[l]) return a[l]; if (typeof require === "function") { try { return require(m); } catch (n) { } } return null; }
function c() { return b("VentDados", "./ventdados.js"); }
function d() { return b("NativCalc", "./nativcalc.js"); }
function e(l) { return b("VentAr", "./ventar.js").num(l); }
function f(l, m) { return l == null || !isFinite(l) ? "—" : l.toFixed(m == null ? 1 : m).replace(".", ","); }
var g = { parede: "parede", ilha: "ilha", forno: "forno", prateleira: "prateleira" };
function h(l, m) { return !l.usa ? (m === "L" || m === "b" || m === "h") : !!l.usa[m]; }
function i(l, m, n, o) { var p = l.COIFA2[m]; return p && p[n] != null ? p[n] * (p.lados || 1) * o : null; }
function j(l) {
l = l || {};
var m = c(), n = m.COZINHA, o = "vent-coifa", p = l.metodo === "II" ? "II" : "I";
var q = e(l.L), r = e(l.b), s = e(l.h), t = e(l.bocas), u, v, w, x, y = null, z = null;
if (!(q > 0)) return d().invalido(o, "Informe o comprimento da coifa (m).");
if (t == null) t = 1;
if (p === "I") {
v = l.coifa || "parede"; y = m.COIFA1[v];
if (!y) return d().invalido(o, "Tipo de coifa desconhecido.");
if (h(y, "b") && !(r > 0)) return d().invalido(o, "Informe a largura da coifa (m).");
if (h(y, "h") && !(s > 0)) return d().invalido(o, v === "lavaloucas" ? "Informe a altura da boca da lava-louça (m)." : "Informe a altura da borda da coifa até a superfície de cocção (m).");
if (y.usa && y.usa.bocas && !(t > 0 && t === Math.floor(t))) return d().invalido(o, "A quantidade de bocas tem de ser um número inteiro maior que zero.");
u = y.q(q, r, s, t) * 3600; w = y.nome;
x = y.txt + " = " + f(u / 3600, 3) + " m³/s";
} else {
v = l.tipo || "parede"; z = m.COIFA2[v];
if (!z) return d().invalido(o, "Tipo de coifa desconhecido.");
var A = l.severidade || "moderado";
if (!m.SEVERIDADE[A]) return d().invalido(o, "Severidade da cocção desconhecida.");
if (z[A] == null) return d().invalido(o, "A tabela não admite coifa \"" + z.nome.toLowerCase() + "\" para cocção " + (A === "solido" ? "com combustível sólido" : "severa") + ". Escolha outro tipo de coifa.");
u = i(m, v, A, q); w = z.nome;
x = z[A] + " m³/h por metro" + (z.lados ? " de cada lado × " + z.lados + " lados" : "") + " × " + f(q, 2) + " m";
}
var B = d().novo(o), C = p === "I" ? "ABNT NBR 14518:2000" : "Projeto NBR 14518 (2019)", D = p === "I" ? m.FONTES.nbr14518 : m.FONTES.nbr14518p;
B.norma(C);
B.premissa("Vazão de exaustão", x, D);
var E = null;
if (p === "I" && g[v] && l.severidade) { var F = i(m, v, l.severidade, q); if (F != null) E = { metodo: "II", m3h: F }; }
if (p === "II" && g[v] && r > 0 && (s > 0 || !h(m.COIFA1[v], "h"))) E = { metodo: "I", m3h: m.COIFA1[v].q(q, r, s, 1) * 3600 };
if (E) B.premissa("Para comparar, pelo método " + E.metodo, f(E.m3h, 0) + " m³/h (não usado)", E.metodo === "I" ? m.FONTES.nbr14518 : m.FONTES.nbr14518p);
var G = v === "lavaloucas" || v === "prateleira";
var H = v === "forno", I = H ? n.fornoHMax : n.hMax, J = H ? n.fornoBeiral : n.beiralMin, K = H ? m.FONTES.nbr14518f : m.FONTES.nbr14518;
if (p === "I" && !h(y, "h")) s = null;
if (s > 0 && !G) B.ver("Altura da coifa até " + (H ? "o forno" : "a superfície de cocção"), s, I, "m", { soAviso: true, norma: H ? "ABNT NBR 14518:2000" : "Projeto NBR 14518 (2019)", fonte: H ? K : m.FONTES.nbr14518p });
if (H && p === "I") B.aviso("Coifa de forno: a borda fica a no máximo 15 cm acima do forno (NBR 14518:2000).");
var L = e(l.La), M = e(l.ba), N = null;
if (!G && L > 0 && q > 0) {
var O = v === "ilha" || v === "ilha_dupla";
N = {};
if (v !== "tres") {
N.lado = v === "canto" ? q - L : (q - L) / 2;
B.ver("Beiral nas laterais (mínimo)", n.beiralMin, Math.max(0, N.lado), "m", { norma: "ABNT NBR 14518", fonte: m.FONTES.nbr14518 });
}
if (M > 0 && r > 0) {
var P = O ? (r - M) / 2 : r - M;
B.ver("Beiral na frente (mínimo)", J, Math.max(0, P), "m", { norma: "ABNT NBR 14518", fonte: K });
N.frente = P;
}
} else if (!G) B.pendencia("medidas do bloco de equipamentos (para conferir o beiral da coifa)");
var Q = u / 3600, R = l.duto === "retangular" ? "retangular" : "redondo", S = e(l.d), T = e(l.dl), U = e(l.da), V = null, W = null;
var X = Math.ceil(Math.sqrt(4 * Q / (Math.PI * n.vSugerida)) * 1000 / 50) * 50;
if (R === "redondo" && S > 0) V = Math.PI * S * S / 4e6;
if (R === "retangular" && T > 0 && U > 0) V = T * U / 1e6;
if (V) {
W = Q / V;
B.ver("Velocidade no duto (máxima)", W, n.vMax, "m/s", { soAviso: true, norma: "Projeto NBR 14518 (2019)", fonte: m.FONTES.nbr14518p, obs: "a edição de 2000 pedia pelo menos 7,5 m/s" });
B.ver("Velocidade no duto (mínima)", n.vMin, W, "m/s", { soAviso: true, norma: "Projeto NBR 14518 (2019)", fonte: m.FONTES.nbr14518p });
} else B.pendencia("medida do duto (sugestão: redondo de " + X + " mm, a " + f(Q / (Math.PI * X * X / 4e6), 1) + " m/s)");
var Y = e(l.equipamento);
if (Y != null) B.ver("Capacidade do exaustor", u, Y, "m³/h", { fonte: "vazão informada pelo usuário" });
else B.pendencia("vazão do exaustor escolhido, na pressão do sistema (para conferir o atendimento)");
if (z && z.lados) B.premissa("Ilha dupla", "a vazão da tabela é por lado: conta os dois", m.FONTES.imc507);
B.aviso("Some todas as coifas: a NBR 14518:2000 pede pelo menos 60 renovações por hora do volume da área de cocção.");
B.premissa("Ar de reposição", "de " + f(u * n.repMin, 0) + " a " + f(u * n.repMax, 0) + " m³/h (80 a 90 % do exaurido), com a cozinha em depressão de pelo menos " + n.depressaoPa + " Pa", m.FONTES.nbr14518p);
B.premissa("Duto", "aço carbono de 1,37 mm ou mais, ou inox de 1,09 mm ou mais, estanque e com portas de inspeção", m.FONTES.nbr14518p);
B.aviso("Cozinha profissional tem exigências próprias de filtro de gordura, extinção de incêndio, descarga e tratamento do ar: confira a NBR 14518 em vigor, o Corpo de Bombeiros e a prefeitura.");
if (v === "carvao" || l.severidade === "solido" && p === "II") B.aviso("Combustível sólido pede duto e exaustor separados das demais coifas.");
return B.fechar({ modo: "coifa", metodo: p, coifa: v, nomeCoifa: w, severidade: p === "II" ? (l.severidade || "moderado") : null,
L: q, b: r > 0 ? r : null, h: s > 0 ? s : null, La: L > 0 ? L : null, ba: M > 0 ? M : null, bocas: t, total_m3h: u, m3s: Q, reposicao: [u * n.repMin, u * n.repMax],
duto: { forma: R, d: R === "redondo" && S > 0 ? S : null, dl: R === "retangular" && V ? T : null, da: R === "retangular" && V ? U : null, v: W, dSugerido: X }, outra: E, beiral: N, passos: x });
}
var k = { calcular: j };
a.VentCoifa = k;
if (typeof module !== "undefined" && module.exports) module.exports = k;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
