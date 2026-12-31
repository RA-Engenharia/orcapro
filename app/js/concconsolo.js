/*RA:4a5b1127edc8092f33cbc7a54f9f7217:b214ab0422ceb002dcc648e1955dfb12*/
(function (a) {
"use strict";
function b(o, p) { if (a[o]) return a[o]; if (typeof require === "function") { try { return require(p); } catch (q) { } } return null; }
function c() { return b("NativCalc", "./nativcalc.js"); }
function d(o, p) { if (o == null || o === "") return p; var q = Number(String(o).replace(",", ".")); return isFinite(q) ? q : p; }
function e(o, p) { return (Math.round(o * Math.pow(10, p)) / Math.pow(10, p)).toFixed(p).replace(".", ","); }
function f(o) { return Math.ceil(o / 5 - 1e-9) * 5; }
var g = Math.PI;
function h(o) { return g * o * o / 400; }
var i = { monolitico: 1.4, rugosa: 1.0, lisa: 0.6 };
function j(o) {
var p = o.av2 != null ? o.av2 : 1 - o.fck / 250, q = 0.85 * p * o.fcd, r = o.fyd;
var s = (0.1 + o.a / o.d) * o.Vd / r, t = s + o.Hd / r;
var u = o.Vd / (o.b * q), v = o.a + (o.Vd > 0 ? o.Hd / o.Vd : 0) * (o.h - o.d) + u / 2, w = o.d * o.d - 2 * v * u;
if (w < 0) return { ok: false, As9062: t, As9062v: s, k: u, al: v, fcd1: q };
var x = o.d - Math.sqrt(w), y = o.Vd * x / u, z = (y + o.Hd) / r;
return { ok: true, As6118: z, As9062: t, As9062v: s, As: Math.max(z, t), k: u, al: v, y: x, C: y, fcd1: q };
}
function k(o, p, q) { return o / 10 / 4 * p / (2.25 * 0.7 * q); }
function l(o, p, q) {
var r = p / 4, s = [8, 10, 12.5], t, u = null;
for (t = 0; t < s.length; t++) {
var v = s[t], w = Math.max(2, Math.ceil(o / (2 * h(v)) - 1e-9)), x = q + v / 20, y = Math.max(v / 10 + 2, Math.min(5, (r - q - v / 10) / (w - 1)));
u = { As: o, n: w, phi: v, zona: r, x1: x, passo: y, xg: x + y * (w - 1) / 2, fim: x + y * (w - 1) + v / 20 };
if (u.fim <= r + 1e-9) return u;
}
return u;
}
function m(o) {
o = o || {};
var p = c(), q = b("ConcViga", "./concviga.js");
var r = o.tipo === "gerber" ? "gerber" : "consolo", s = r === "gerber";
var t = d(o.V, 0), u = d(o.a, 0), v = d(o.b, 0), w = d(o.h, 0), x = d(o.cob, 3), y = d(o.fck, 30), z = d(o.phi, 12.5), A = d(o.gn, 1);
var B = d(o.lp, 0), C = d(o.bp, 0) || v, D = d(o.hv, 0), E = d(o.hp, 30), F = d(o.he, 0);
var G = i[o["interface"]] || i.monolitico;
if (!(t > 0)) return p.invalido("consolo", "Informe a reação vertical característica no apoio.");
if (!(v > 0 && w > 0)) return p.invalido("consolo", s ? "Informe a largura da viga e a altura do dente." : "Informe a largura e a altura do consolo na face.");
if (!(u > 0)) return p.invalido("consolo", "Informe a distância da face até o centro do apoio.");
if (!(B > 0)) return p.invalido("consolo", "Informe o comprimento da placa (aparelho) de apoio.");
if (!(y >= 20 && y <= 50)) return p.invalido("consolo", "fck fora do intervalo do motor (C20 a C50).");
if (s && !(D > w)) return p.invalido("consolo", "Informe a altura da viga (maior que a do dente).");
if (!(A >= 1)) return p.invalido("consolo", "O coeficiente γn não pode ser menor que 1.");
var H = q.material(y); if (!H.ok) return p.invalido("consolo", H.motivo);
var I = w - x - 0.63 - z / 20; if (!(I >= 5)) return p.invalido("consolo", "Altura pequena demais para o cobrimento.");
var J = Math.min(H.fyd, 43.5), K = 1.4 * A * t, L = s ? l(K / J, D, x) : null;
var M = s ? u + L.xg : u, N = f(u + B / 2 + 5);
var O = s ? w : (F || f(w / 2));
var P = o.H == null || o.H === "" ? null : Math.max(0, d(o.H, 0)), Q = P == null; if (Q) P = 0.16 * t;
var R = 1.4 * A * P, S = M / I;
if (S > 1) return p.invalido("consolo", "a/d = " + e(S, 2) + " maior que 1: isso é uma viga em balanço, não um consolo curto. Aumente a altura ou calcule como viga.");
var T = S <= 0.5 + 1e-9, U = 1 - y / 250;
var V = p.novo("consolo");
V.norma("ABNT NBR 9062:2017 (consolos)").norma("ABNT NBR 6118 (22, bielas e tirantes)");
V.premissa("Peça", s ? "dente Gerber (dente no topo da extremidade da viga)" : "consolo engastado no pilar, moldado junto", "projetista");
V.premissa("Materiais", "C" + y + ", CA-50; γf 1,4, γc 1,4, γs 1,15, γn " + e(A, 2), "NBR 6118");
V.premissa("Força horizontal", e(P, 1) + " kN" + (Q ? " (0,16·V, usado para aparelho elastomérico)" : ""), Q ? "a conferir na NBR 9062 para o seu apoio" : "projetista");
var W, X, Y, Z = null, _ = null, $ = null, aa = 0.72 * U * H.fcd;
if (T) {
var ba = j({ Vd: K, Hd: R, a: M, d: I, h: w, b: v, fck: y, fcd: H.fcd, fyd: J });
Y = Math.max(0.8 * K / (G * J), ba.As9062v); X = Math.max(Y + R / J, ba.ok ? ba.As6118 : 0);
if (!ba.ok) V.ver("Biela comprimida (equilíbrio)", 1, 0, "", { obs: "o concreto da biela não fecha o equilíbrio: aumente a altura, a largura ou o fck" });
V.premissa("Modelo", "consolo muito curto (a/d ≤ 0,5): atrito-cisalhamento, μ = " + e(G, 1), "NBR 9062:2006 — a conferir");
V.ver("Tensão de cisalhamento", K / (v * I) * 10, Math.min(0.175 * H.fcd * 10, 6), "MPa", { norma: "NBR 9062", fonte: "τ = Vd/(b·d) ≤ 0,175·fcd ≤ 6 MPa — a conferir" });
W = X;
} else {
Z = j({ Vd: K, Hd: R, a: M, d: I, h: w, b: v, fck: y, fcd: H.fcd, fyd: J });
V.premissa("Modelo", "consolo curto (0,5 < a/d ≤ 1): biela e tirante, o maior entre NBR 6118 e NBR 9062", "NBR 6118 22; NBR 9062:2017");
if (!Z.ok) { V.ver("Biela comprimida (equilíbrio)", 1, 0, "", { obs: "o concreto da biela não fecha o equilíbrio: aumente a altura, a largura ou o fck" }); X = Z.As9062; Y = Z.As9062v; }
else {
X = Z.As; Y = Z.As9062v;
$ = Math.atan2(K, Z.C); var ca = 2 * (w - I), da = B * Math.sin($) + ca * Math.cos($), ea = Math.sqrt(K * K + Z.C * Z.C);
_ = ea / (v * da) * 10;
V.ver("Biela inclinada no nó do apoio", _, aa * 10, "MPa", { norma: "NBR 6118", item: "22.3", fonte: "σ = Fc/(b·(lp·senθ + u·cosθ)) ≤ 0,72·αv2·fcd" });
}
W = X;
}
V.ver("Pressão sob a placa de apoio", K / (B * C) * 10, aa * 10, "MPa", { norma: "NBR 6118", item: "22.3", fonte: "σ = Vd/(lp·bp) ≤ 0,72·αv2·fcd" });
V.ver("Placa dentro da largura", C, v, "cm", {});
var fa = 50, ga = y / 10, ha = W * fa / (v * I * ga), ia = 0.04 * v * I * ga / fa;
if (ha < 0.04) { V.premissa("Armadura mínima do tirante", "ω = 0,04 → " + e(ia, 2) + " cm²", "NBR 9062 — a conferir"); W = ia; }
V.ver("Taxa mecânica do tirante (ω)", W * fa / (v * I * ga), 0.15, "", { norma: "NBR 9062", fonte: "0,04 ≤ ω ≤ 0,15 — a conferir", soAviso: true });
var ja = Math.max(1, Math.ceil(W / (2 * h(z)) - 1e-9)), ka = 2 * ja, la = Math.max(2, z / 10), ma = ka * z / 10 + (ka - 1) * la + 2 * x + 2 * 0.63;
V.ver("Tirante cabe na largura (" + ka + " pernas)", ma, v, "cm", { obs: ma > v ? "aumente a largura ou a bitola" : "" });
var na = T ? Math.max(0.5 * W, 0.0015 * v * 2 * I / 3) : Math.max(0.4 * W, 0.4 * Y * 2 / 3, 0.0015 * v * 2 * I / 3);
var oa = 6.3, pa = Math.max(2, Math.ceil(na / (2 * h(oa)) - 1e-9));
if (2 * I / 3 / pa < 7.5) { oa = 8; pa = Math.max(2, Math.ceil(na / (2 * h(oa)) - 1e-9)); }
var qa = Math.max(0.0014 * v * N, 0.2 * W), ra = Math.max(2, Math.ceil(qa / (2 * h(6.3)) - 1e-9));
if (s) {
V.premissa("Braço do dente", "até o centro da suspensão: " + e(u, 1) + " + " + e(L.xg, 1) + " = " + e(M, 1) + " cm", "OrçaPRO");
V.ver("Suspensão cabe junto à face (h/4)", L.fim, L.zona, "cm", { obs: "a faixa h/4 é a conferir", soAviso: true });
V.ver("Dente com pelo menos meia altura da viga", D / 2, w, "cm", { soAviso: true, obs: "regra de boa prática — a conferir" });
V.pendencia("Ancorar a armadura longitudinal de baixo da viga atrás da suspensão (não calculada aqui).");
V.pendencia("Suspensão com toda a reação (As = Vd/fyd) e posição h/4: a conferir no texto da norma.");
} else V.ver("Altura na ponta ≥ h/2", w / 2, O, "cm", { soAviso: true, obs: "NBR 9062 — a conferir" });
V.ver("Placa dentro do " + (s ? "dente" : "consolo"), u + B / 2, N - x, "cm", {});
var sa = k(z, J, H.fctd);
if (A <= 1) V.pendencia("γn = 1,0: em peça pré-moldada a NBR 9062 pode exigir mais; confirmar e informar.");
V.pendencia("Ancorar o tirante na ponta com laço ou barra transversal soldada (conferir o raio do laço).");
V.pendencia("Texto das normas não lido: fórmulas conferidas por publicações abertas; os itens marcados estão a conferir.");
if (!s) V.pendencia("Verificar o pilar para a reação excêntrica (momento Vd·(a + hp/2) no pilar).");
var ta = { a: u, aCalc: M, d: I, h: w, he: O, hv: s ? D : w, hp: s ? 0 : E, b: v, lc: N, lp: B, bp: C, cob: x, yBase: s ? D - w : 0 };
var ua = b("NativArmadura", "./nativarmadura.js");
var va = ta.yBase, wa = va + w;
var xa = s ? va + x + 0.63 + z / 20 : wa - x - 0.63 - z / 20;
var ya = s ? -Math.max(sa + L.xg, D / 2) : -Math.max(5, E - x), za = s ? 0 : Math.max(10 * z / 10, sa - (E - x));
var Aa = v - 2 * x - 2 * 0.63 - z / 10, Ba = [], Ca;
for (Ca = 0; Ca < ka; Ca++) Ba.push(ka === 1 ? 0 : -Aa / 2 + Aa * Ca / (ka - 1));
function Da(bb, cb) {
var db = [[N - x - 1, xa, bb], [N - x - 1, xa, cb], [ya, xa, cb]];
db.unshift([ya, xa, bb]);
if (za > 0) { db.unshift([ya, xa - za, bb]); db.push([ya, xa - za, cb]); }
return db;
}
var Ea = Da(Ba[0], Ba[1]), Fa = [], Ga = Math.round(2 * (N - x - 1 - ya) + Math.abs(Ba[1] - Ba[0]) + 2 * za);
for (Ca = 0; Ca < ja; Ca++) Fa.push([0, 0, Ba[2 * Ca] - Ba[0]]);
var Ha = [ua.posicao({ id: "N1", elemento: s ? "dente" : "consolo", nome: "Tirante (laços horizontais)", phi: z, pontos: Ea, copias: Fa, comprimentoCm: Ga })];
var Ia = (2 * I / 3) / pa, Ja = s ? 1 : -1, Ka = [], La = v / 2 - x - 0.3;
for (Ca = 1; Ca <= pa; Ca++) {
var Ma = xa + Ja * Ca * Ia, Na = N - x;
if (!s && w - O > 0) Na = Math.min(Na, Math.max(u / 2, (Ma - x) * N / (w - O)));
Ka.push({ y: Ma, xf: Na });
}
var Oa = Ka.reduce(function (bb, cb) { return bb + cb.xf; }, 0) / Ka.length;
var Pa = [[s ? ya : -(E - x), Ka[0].y, -La], [Ka[0].xf, Ka[0].y, -La], [Ka[0].xf, Ka[0].y, La], [s ? ya : -(E - x), Ka[0].y, La]];
var Qa = Ka.map(function (bb) { return [0, bb.y - Ka[0].y, 0]; });
Ha.push(ua.posicao({ id: "N2", elemento: s ? "dente" : "consolo", nome: "Costura (U horizontais)", phi: oa, pontos: Pa, copias: Qa, comprimentoCm: Math.round(2 * (Oa - Pa[0][0]) + 2 * La + 10) }));
function Ra(bb, cb, db, eb) { return [[bb, cb, -eb], [bb, db, -eb], [bb, db, eb], [bb, cb, eb], [bb, cb, -eb]]; }
var Sa = [], Ta = [], Ua = v / 2 - x - 0.3;
for (Ca = 0; Ca < ra; Ca++) {
var Va = x + (N - 2 * x) * (ra === 1 ? 0.5 : Ca / (ra - 1)), Wa = s ? va + x : (w - O) * Va / N + x;
Sa.push(Va); Ta.push([Wa, wa - x]);
}
var Xa = Ta.reduce(function (bb, cb) { return bb + cb[1] - cb[0]; }, 0) / ra;
Ha.push(ua.posicao({ id: "N3", elemento: s ? "dente" : "consolo", nome: "Estribos verticais", phi: 6.3, pontos: Ra(Sa[0], Ta[0][0], Ta[0][1], Ua), copias: Sa.map(function (bb, cb) { return [bb - Sa[0], 0, 0]; }), comprimentoCm: Math.round(2 * Xa + 4 * Ua + 10) }));
var Ya = Sa.map(function (bb, cb) { return Ra(bb, Ta[cb][0], Ta[cb][1], Ua); });
if (L) {
var Za = [], _a = v / 2 - x;
for (Ca = 0; Ca < L.n; Ca++) Za.push(-L.x1 - Ca * L.passo);
Ha.push(ua.posicao({ id: "N4", elemento: "viga", nome: "Suspensão (estribos fechados junto à face)", phi: L.phi, pontos: Ra(Za[0], x, D - x, _a), copias: Za.map(function (bb) { return [bb - Za[0], 0, 0]; }), comprimentoCm: Math.round(2 * (D - 2 * x) + 4 * _a + 15) }));
}
var $a = b("ConcDetalhe", "./concdetalhe.js").tabelaAco(Ha);
var ab = (s ? v * w * N : v * N * (w + O) / 2) / 1e6;
return V.fechar({ assinatura: p.assinatura(o), tipo: r, Vk: t, Hk: P, Hpad: Q, Vd: K, Hd: R, ad: S, muitoCurto: T, geo: ta,
tirante: { As: W, n: ka, phi: z, As6118: Z && Z.ok ? Z.As6118 : null, As9062: Z ? Z.As9062 : null, k: Z && Z.k, y: Z && Z.y, teta: $ == null ? null : $ * 180 / g, sigma: _, lb: sa },
costura: { As: na, n: pa, phi: oa, faixa: 2 * I / 3, passo: Ia }, estribos: { As: qa, n: ra, phi: 6.3, linhas: Ya }, suspensao: L, costuraLinhas: Ka,
detalhe: { posicoes: Ha, tabela: $a }, quantitativos: { concretoM3: ab, acoKg: $a.totalKg } });
}
var n = { calcular: m, tirante: j, ancoragem: k };
a.ConcConsolo = n;
if (typeof module !== "undefined" && module.exports) module.exports = n;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
