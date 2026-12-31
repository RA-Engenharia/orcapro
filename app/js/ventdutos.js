/*RA:b81dd14e775eb1d26dcbe8de6871874b:2cd783864408807b82540e94e7b284a4*/
(function (a) {
"use strict";
function b(l, m) { if (a[l]) return a[l]; if (typeof require === "function") { try { return require(m); } catch (n) { } } return null; }
function c() { return b("VentDados", "./ventdados.js"); }
function d() { return b("NativCalc", "./nativcalc.js"); }
function e(l) { return b("VentAr", "./ventar.js").num(l); }
function f(l) { return Object.prototype.toString.call(l) === "[object Array]" ? l : []; }
function g(l, m) { return l == null || !isFinite(l) ? "—" : l.toFixed(m == null ? 1 : m).replace(".", ","); }
function h(l) { if (l <= 100) return 100; if (l <= 125) return 125; return Math.ceil(l / 50 - 1e-9) * 50; }
function i(l) {
var m = [], n = {}, o;
for (o = 0; o < l.length; o++) {
var p = l[o], q = String(p.nome == null ? "" : p.nome).trim() || ("T" + (o + 1));
if (n["$" + q]) return { erro: "Há dois trechos com o nome \"" + q + "\"." };
var r = { nome: q, pai: String(p.pai == null ? "" : p.pai).trim(), filhos: [], x: p };
n["$" + q] = r; m.push(r);
}
var s = [];
for (o = 0; o < m.length; o++) {
if (!m[o].pai) { s.push(m[o]); continue; }
var t = n["$" + m[o].pai];
if (!t) return { erro: "O trecho \"" + m[o].nome + "\" sai de \"" + m[o].pai + "\", que não está na lista." };
m[o].p = t; t.filhos.push(m[o]);
}
var u = s.slice(), v = [];
while (u.length) { var w = u.shift(); v.push(w); u = u.concat(w.filhos); }
if (v.length !== m.length) return { erro: "Há trechos que se alimentam em círculo e não chegam ao ventilador. Confira o campo \"Sai de\"." };
return { ordem: v, raizes: s, lista: m };
}
function j(l) {
l = l || {};
var m = c().DUTO, n = c().FONTES, o = b("ClimRede", "./climrede.js"), p = "vent-dutos";
if (!o || !o.fisica) return d().invalido(p, "O cálculo de atrito não carregou. Recarregue a página.");
var q = o.fisica, r = f(l.trechos);
if (!r.length) return d().invalido(p, "Acrescente pelo menos um trecho à rede.");
var s = l.uso || "publico", t = m.vmax[s];
if (!t) return d().invalido(p, "Tipo de prédio desconhecido.");
var u = e(l.R); if (u == null) u = m.perdaUnit; if (!(u > 0)) return d().invalido(p, "A perda por metro tem de ser maior que zero.");
var v = m.rugosidade[l.material || "galvanizado"]; if (v == null) return d().invalido(p, "Material do duto desconhecido.");
var w = l.curva || "raio", x = m.K.curva90[w]; if (x == null) return d().invalido(p, "Tipo de curva desconhecido.");
var y = w === "viva" ? m.K.curva45.viva : m.K.curva45.raio;
var z = l.forma === "retangular", A = e(l.altura);
if (z && !(A >= 50)) return d().invalido(p, "Informe a altura do duto retangular (mm).");
var B = i(r); if (B.erro) return d().invalido(p, B.erro);
var C, D, E;
for (C = B.ordem.length - 1; C >= 0; C--) {
D = B.ordem[C];
var F = e(D.x.q); if (F == null) F = 0;
var G = e(D.x.L);
if (F < 0) return d().invalido(p, D.nome + ": vazão negativa.");
if (G == null || G < 0) return d().invalido(p, D.nome + ": informe o comprimento (m).");
D.boca = F; D.L = G; D.Q = F; for (E = 0; E < D.filhos.length; E++) D.Q += D.filhos[E].Q;
if (!(D.Q > 0)) return d().invalido(p, D.nome + ": não passa ar por este trecho. Informe a vazão da boca no fim dele, ou ligue outro trecho nele.");
}
var H = d().novo(p), I = q.RHO_PADRAO, J = [], K = [];
for (C = 0; C < B.ordem.length; C++) {
D = B.ordem[C];
var L = D.Q / 3600, M = !!D.p && !D.filhos.length, N = M ? t.ramal : t.principal;
var O = q.diametroIgualPerda(L, u, v / 1000, I), P = Math.sqrt(4 * L / (Math.PI * N)), Q = Math.max(O, P), R, S = null, T, U;
if (z) {
var V = Q * 1000; S = 100;
while (S < 5000 && (q.huebscher(S, A) < V - 1e-6 || L / (S * A / 1e6) > N + 1e-9)) S += 50;
R = q.huebscher(S, A) / 1000; T = S * A / 1e6; U = S + " × " + A;
} else { var W = h(Q * 1000); R = W / 1000; T = Math.PI * R * R / 4; U = "Ø " + W; }
var X = L / T, Y = q.perdaUnit(L, R, v / 1000, I), Z = I * X * X / 2;
var _ = e(D.x.c90) || 0, $ = e(D.x.c45) || 0, aa = e(D.x.k) || 0;
if (_ < 0 || $ < 0 || aa < 0) return d().invalido(p, D.nome + ": curvas e coeficientes não podem ser negativos.");
var ba = _ * x + $ * y + aa + (D.x.derivacao ? m.K.derivacao : 0);
var ca = e(D.x.dp);
if (ca != null && ca < 0) return d().invalido(p, D.nome + ": perda da boca negativa.");
if (D.boca > 0 && ca == null) K.push(D.nome);
D.dp = Y * D.L + ba * Z + (ca || 0);
var da = D.boca > 0 ? ca || 0 : 0;
D.duto = D.dp - da + (D.p ? D.p.duto : 0);
D.acum = D.duto + da;
if (z && Math.max(S / A, A / S) > 4) H.aviso(D.nome + ": retangular " + U + " tem proporção acima de 4:1; aumente a altura.");
H.ver(D.nome + ": velocidade no duto", X, N, "m/s", { soAviso: true, norma: "NBR 16401-1 (via fonte secundária)", fonte: n.duto, obs: (M ? "ramal" : "principal") + ", " + m.usos[s].toLowerCase() });
J.push({ nome: D.nome, pai: D.pai, Q: D.Q, boca: D.boca, L: D.L, medida: U, De_mm: R * 1000, w: S, h: z ? A : null, v: X, r: Y, K: ba, dpBoca: ca, dp: D.dp, acum: D.acum, principal: !M });
}
var ea = null;
for (C = 0; C < B.ordem.length; C++) { D = B.ordem[C]; if (D.boca > 0 && (!ea || D.acum > ea.acum)) ea = D; }
var fa = [], ga = ea; while (ga) { fa.unshift(ga.nome); ga = ga.p; }
var ha = B.ordem.filter(function (ta) { return ta.boca > 0; }).map(function (ta) { return { nome: ta.nome, q: ta.boca, acum: ta.acum, sobra: ea.acum - ta.acum }; });
var ia = e(l.dpEquip); if (ia != null && ia < 0) return d().invalido(p, "Perda dos equipamentos negativa.");
var ja = ea.acum, ka = ja + (ia || 0), la = 0;
for (C = 0; C < B.raizes.length; C++) la += B.raizes[C].Q;
if (B.raizes.length > 1) H.aviso("Há " + B.raizes.length + " trechos saindo direto do ventilador: a ligação entre eles (caixa plenum) não está na conta.");
if (K.length) H.pendencia("perda das grelhas ou difusores do catálogo (" + K.join(", ") + "): a pressão está sem elas");
if (ia == null) H.pendencia("perda de filtro, serpentina e acessórios no ventilador (informe 0 se não houver)");
var ma = e(l.rendimento), na = la / 3600 * ka, oa = null, pa = null;
if (ma != null) {
if (!(ma > 0 && ma <= 100)) return d().invalido(p, "O rendimento do ventilador vai de 1 a 100 %.");
oa = na / (ma / 100);
var qa = oa * m.margemMotor / 735.5;
for (C = 0; C < m.motoresCv.length; C++) if (m.motoresCv[C] >= qa - 1e-9) { pa = m.motoresCv[C]; break; }
if (pa == null) H.aviso("A potência passa da maior da série (30 cv): divida a rede ou confira os dados.");
H.premissa("Motor", "potência no eixo × " + g(m.margemMotor, 1) + " de margem, arredondada para a série em cv", "");
} else H.pendencia("rendimento do ventilador (do catálogo), para a potência do motor");
var ra = e(l.fanQ), sa = e(l.fanP);
if (ra != null) H.ver("Vazão do ventilador escolhido", la, ra, "m³/h", { fonte: "catálogo informado pelo usuário" });
if (sa != null) H.ver("Pressão do ventilador nessa vazão", ka, sa, "Pa", { fonte: "catálogo informado pelo usuário" });
if (ra == null || sa == null) H.pendencia("vazão e pressão do ventilador escolhido (para conferir o atendimento)");
H.premissa("Dimensionamento", "igual perda de " + g(u, 2) + " Pa/m, limitada pela velocidade máxima; rugosidade " + g(v, 2) + " mm", n.duto);
H.premissa("Perdas localizadas", "curva 90° K = " + g(x, 2) + ", 45° K = " + g(y, 2) + ", derivação K = " + g(m.K.derivacao, 2) + "; reduções e transições entram em \"outros K\"", n.dutoK);
H.premissa("Ar", "padrão: 1,204 kg/m³ (20 °C, nível do mar)", n.atrito);
H.norma("ASHRAE Fundamentals, cap. 21");
if (ha.some(function (ta) { return ta.sobra > 0.5; })) H.aviso("As bocas fora do caminho mais difícil sobram pressão: preveja registro de regulagem (veja a sobra de cada uma).");
return H.fechar({ modo: "dutos", forma: z ? "retangular" : "redondo", trechos: J, bocas: ha, caminho: fa, dpRede: ja, dpTotal: ka, dpEquip: ia,
total_m3h: la, potAr_W: na, potEixo_W: oa, motorCv: pa });
}
var k = { calcular: j, comercial: h };
a.VentDutos = k;
if (typeof module !== "undefined" && module.exports) module.exports = k;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
