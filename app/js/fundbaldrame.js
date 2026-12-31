/*RA:61593297085f27ce5db593aa01c0116a:26a680a45745276cda070579c3c533e8*/
(function (a) {
"use strict";
function b(s, t) { if (a[s]) return a[s]; if (typeof require === "function") { try { return require(t); } catch (u) { } } return null; }
function c() { return b("NativCalc", "./nativcalc.js"); }
function d() { return b("ConcViga", "./concviga.js"); }
function e() { return b("ConcDetalhe", "./concdetalhe.js"); }
function f() { return b("ConcDadosCalc", "./concdadoscalc.js"); }
function g(s, t) { var u = f(); return u ? u.v(s, t) : t; }
function h(s, t) { if (s == null || s === "") return t; var u = Number(String(s).replace(",", ".")); return isFinite(u) ? u : t; }
function i(s, t) { return (Math.round(s * Math.pow(10, t)) / Math.pow(10, t)).toFixed(t).replace(".", ","); }
function j(s) { return String(s || "").split(/[\s;]+/).filter(Boolean).map(function (t) { return h(t, NaN); }); }
function k(s, t) {
var u = g("alvenariaVedacaoCeramicaFuroHorizontalKNm2", null), v = u ? u.espessurasCm.indexOf(Number(s)) : -1;
if (v < 0) return null;
return u["revest" + (t === 0 || t === 2 ? t : 1) + "cm"][v];
}
function l(s, t) {
var u = s.length, v = [], w;
for (w = 0; w <= u; w++) v.push(0);
if (u < 2) return v;
var x = [], y = [], z = [], A = [];
for (w = 1; w < u; w++) { x.push(s[w - 1]); y.push(2 * (s[w - 1] + s[w])); z.push(s[w]); A.push(-(t[w - 1] * Math.pow(s[w - 1], 3) + t[w] * Math.pow(s[w], 3)) / 4); }
for (w = 1; w < y.length; w++) { var B = x[w] / y[w - 1]; y[w] -= B * z[w - 1]; A[w] -= B * A[w - 1]; }
var C = []; C[y.length - 1] = A[y.length - 1] / y[y.length - 1];
for (w = y.length - 2; w >= 0; w--) C[w] = (A[w] - z[w] * C[w + 1]) / y[w];
for (w = 1; w < u; w++) v[w] = C[w - 1];
return v;
}
function m(s, t, u, v, w) { var x = t * s / 2 + (v - u) / s; return { V: x - t * w, M: u + x * w - t * w * w / 2 }; }
function n(s) {
s = s || {};
var t = c(), u = s.vaos || [], v = h(s.bw, 0), w = h(s.h, 0), x = h(s.apoio, 0), y = h(s.fck, 25), z = h(s.caa, 2);
if (!u.length || u.some(function (ka) { return !(ka > 0.3 && ka <= 15); })) return t.invalido("baldrame", "Informe os vãos entre eixos dos apoios, em metros (ex.: 3,5 4 3,5).");
if (u.length > 8) return t.invalido("baldrame", "No máximo 8 vãos por linha de baldrame.");
if (!(v >= 10 && w >= 20)) return t.invalido("baldrame", "Informe a seção do baldrame (bw ≥ 10 cm e h ≥ 20 cm).");
if (!(x > 0)) return t.invalido("baldrame", "Informe a largura dos apoios (pilar ou sapata na direção da viga).");
var A = s.parede || {}, B = 0, C = null;
if (A.espessura) {
C = k(A.espessura, h(A.revest, 1));
if (C == null) return t.invalido("baldrame", "Espessura de bloco sem peso na NBR 6120 (use 9, 11,5, 14 ou 19 cm).");
if (!(h(A.altura, 0) > 0)) return t.invalido("baldrame", "Informe a altura da parede.");
B = C * h(A.altura, 0);
}
var D = g("pesoConcretoArmado", 25) * v * w / 1e4, E = D + B + h(s.gExtra, 0), F = h(s.q, 0);
var G = g("gammaG_normal_desfavoravel", 1.4), H = g("gammaQ_normal", 1.4), I = g("psi_resid_1", 0.4), J = g("psi_resid_2", 0.3);
var K = d().material(y, g("fykCA50MPa", 500), {}); if (!K || K.ok === false) return t.invalido("baldrame", "fck fora do intervalo do motor (C20 a C50).");
var L = u.length, M, N;
var O = [u.map(function () { return 1; })];
for (M = 0; M < L; M++) O.push(u.map(function (ka, la) { return la === M ? 1 : 0; }));
for (M = 0; M + 1 < L; M++) O.push(u.map(function (ka, la) { return la === M || la === M + 1 ? 1 : 0; }));
O.push(u.map(function (ka, la) { return la % 2 === 0 ? 1 : 0; }), u.map(function (ka, la) { return la % 2; }));
var P = 41, Q = u.map(function (ka) { var la = []; for (N = 0; N < P; N++) la.push({ x: ka * N / (P - 1), Mpos: 0, Mneg: 0, V: 0 }); return la; });
O.forEach(function (ka) {
var la = ka.map(function (na) { return G * E + (na ? H * F : 0); }), ma = l(u, la);
u.forEach(function (na, oa) { Q[oa].forEach(function (pa) { var qa = m(na, la[oa], ma[oa], ma[oa + 1], pa.x); pa.Mpos = Math.max(pa.Mpos, qa.M); pa.Mneg = Math.max(pa.Mneg, -qa.M); pa.V = Math.max(pa.V, Math.abs(qa.V)); }); });
});
var R = u.map(function () { return E + J * F; }), S = l(u, R), T = l(u, u.map(function () { return E + I * F; }));
var U = K.Ecs * 1e4 * (v / 100) * Math.pow(w / 100, 3) / 12, V = G * E + H * F, W = [];
u.forEach(function (ka, la) {
var ma = Q[la], na = 0, oa = 0, pa = 0, qa = 0;
ma.forEach(function (va) { na = Math.max(na, va.Mpos); if (va.x >= ka / 4 - 1e-9 && va.x <= 3 * ka / 4 + 1e-9) oa = Math.max(oa, va.V); pa = Math.max(pa, m(ka, R[la], S[la], S[la + 1], va.x).M); qa = Math.max(qa, m(ka, E + I * F, T[la], T[la + 1], va.x).M); });
var ra = L === 1 ? V * ka * ka / 8 : (la === 0 || la === L - 1 ? 9 * V * ka * ka / 128 : V * ka * ka / 24);
var sa = 5 * R[la] * Math.pow(ka, 4) / (384 * U) + (S[la] + S[la + 1]) * ka * ka / (16 * U);
var ta = ma[0].Mneg, ua = ma[P - 1].Mneg;
W.push({ id: "T" + (la + 1), L: ka, bw: v / 100, h: w / 100, fck: y, caa: z, estriboAco: "CA60", phiEstribo: 5,
Mpos: Math.max(na, ra), MnegEsq: la === 0 ? 0 : ta, MnegDir: la === L - 1 ? 0 : ua, Vesq: ma[0].V, Vdir: ma[P - 1].V, Vmeio: oa,
MqpVao: pa, MfreqVao: qa, aQP: Math.max(0, sa),
apoios: { esq: { tipo: la === 0 ? "extremo" : "intermediario", larg: x / 100 }, dir: { tipo: la === L - 1 ? "extremo" : "intermediario", larg: x / 100 } } });
});
var X = s.ferros && Object.keys(s.ferros).length ? s.ferros : null;
var Y = d().dimensionarViga({ id: "baldrame", marca: "Baldrame", tramos: W }, X ? { fixo: X, fixoEmTodos: true } : {});
var Z = X && Y.tramos.filter(function (ka) { return !ka.ok && /^Ferro informado/.test(String(ka.motivo)); })[0];
if (Z) return t.invalido("baldrame", Z.motivo);
var _ = t.novo("baldrame");
_.norma("ABNT NBR 6118:2023").norma("ABNT NBR 6120:2019");
_.premissa("Modelo", "viga contínua sobre " + (L + 1) + " apoios simples (sapatas ou blocos); solo sob a viga não considerado", "OrçaPRO");
_.premissa("Cargas permanentes g", i(E, 2) + " kN/m (peso próprio " + i(D, 2) + (B ? " + parede " + i(B, 2) : "") + (h(s.gExtra, 0) ? " + " + i(h(s.gExtra, 0), 2) + " informada" : "") + ")", "NBR 6120 Tabelas 1 e 2");
_.premissa("Carga acidental q", i(F, 2) + " kN/m, alternada entre os vãos", "projetista");
_.premissa("Combinações", "ELU 1,4(g + q); ELS g + ψ2·q (ψ2 = " + i(J, 1) + ") e g + ψ1·q (ψ1 = " + i(I, 1) + ")", "NBR 6118 Tabelas 11.1 e 11.2 (residencial)");
_.premissa("Momento positivo mínimo", "engastamento perfeito nos apoios internos", "NBR 6118 14.6.6.1");
var $ = X && X.estribo ? h(X.estribo.phi, 5) : 5;
_.premissa("Concreto e aço", "C" + y + ", CA-50 e estribos " + ($ <= 5 ? "CA-60" : "CA-50") + ", CAA " + z, "projetista");
if (X && L === 1 && (X.negEsq || X.negDir)) _.aviso("Baldrame de um vão só não tem momento sobre os apoios: as barras de cima escolhidas não entram no desenho. Para mudar as de cima, use o porta-estribo.");
if (X) _.premissa("Armadura", "barras e/ou estribos escolhidos pela pessoa, conferidos com os mesmos esforços", "projetista");
_.pendencia("Baldrame em contato com o solo: confirmar a classe de agressividade e o cobrimento com o projeto.");
var aa = Q.map(function (ka) { return { x: ka.map(function (la) { return la.x; }), Mpos: ka.map(function (la) { return la.Mpos; }), Mneg: ka.map(function (la) { return la.Mneg; }), V: ka.map(function (la) { return la.V; }) }; });
Y.tramos.forEach(function (ka, la) {
var ma = L > 1 ? "Vão " + (la + 1) + ": " : "";
if (!ka.ok) { _.ver(ma + "seção", 1, 0, "", { obs: ka.motivo }); return; }
ka.verificacoes.forEach(function (na) { _.ver(ma + na.nome, na.valor, 1, "", { norma: "NBR 6118" }); });
ka.avisos.forEach(function (na) { if (!/NÃO ATENDE:/.test(na)) _.aviso(ma + na); });
ka.pendencias.forEach(function (na) { _.pendencia(ma + na); });
});
var ba = null;
if (Y.ok) {
var ca = function (ka) { return Y.tramos.some(function (la) { return (la.verificacoes || []).some(function (ma) { return ma.nome === ka; }); }); };
ba = e().detalharViga(Y.tramos, aa, { elemento: "Baldrame" });
ba.tramos.concat([ba]).forEach(function (ka) { (ka.avisos || []).forEach(function (la) { _.aviso(la); }); (ka.falhas || []).forEach(function (la) { if (!ca(la.nome)) _.ver(la.nome + ", " + (ka.id || "vão"), la.valor, 1, "", { norma: "NBR 6118" }); }); });
}
var da = { vaos: u, bw: v, h: w, apoio: x, parede: A.espessura ? { e: Number(A.espessura) + 2 * h(A.revest, 1), h: h(A.altura, 0) * 100 } : null };
var ea = ba ? q(da, Y.tramos, ba) : [];
var fa = u.reduce(function (ka, la) { return ka + la; }, 0), ga = null;
if (X && !s._semAuto) { var ha = {}, ia; for (ia in s) if (ia !== "ferros") ha[ia] = s[ia]; var ja = n(ha); ga = ja.ok && ja.quantitativos ? ja.quantitativos.acoKg : null; }
return _.fechar({ ferros: X, assinatura: t.assinatura(s), geo: da, g: E, q: F, pp: D, tramos: Y.tramos, entradaTramos: W, diags: aa, detalhamento: ba,
detalhe: { posicoes: ea, tabela: ba ? ba.tabela : null }, quantitativos: { concretoM3: v * w / 1e4 * fa, formaM2: 2 * w / 100 * fa, acoKg: ba ? ba.tabela.totalKg : null, acoAutoKg: ga, comprimentoM: fa } });
}
function o(s) {
var t = b("ConcEdita", "./concedita.js");
function u(y) { var z = {}, A; for (A in s) z[A] = s[A]; z.ferros = y; z._semAuto = true; return n(z); }
var v = u(null);
if (!v.ok || !v.detalhamento || v.status === "vermelho") return { ok: false, motivo: v.motivo || "O baldrame não atende nem no automático: mude a seção." };
function w(y) { return y.ok && y.status !== "vermelho" && !!y.detalhamento; }
var x = t.buscarViga(function (y) { return w(u(y)); }, function (y) { var z = u(y); return w(z) ? t.medir(y, z.detalhamento) : null; }, (s.vaos || []).length > 1 ? [["negEsq", "negDir"]] : []);
return { ok: true, opcoes: t.escolher(t.medir(null, v.detalhamento), x) };
}
function p(s, t) {
var u = [], v = 0;
t.tramos.forEach(function (x, y) {
var z = s.vaos[y] * 100;
if (x.ok) x.posicoes.forEach(function (A) { if (A.qtd > 0) u.push({ p: A, tramo: y, x0: v, trecho: A.trecho ? [v + A.trecho[0], v + A.trecho[1]] : null }); });
v += z;
});
var w = 0;
t.tramos.forEach(function (x, y) {
if (y > 0) {
w += s.vaos[y - 1] * 100;
var z = "P" + (y + 1), A = t.fundidas.filter(function (E) { return E.apoio === z; });
var B = function (E, F) { return E.posicoes.filter(function (G) { return G.tipo === "negativa-meia-barra" && G.lado === F; }).sort(function (G, H) { return H.extInterna - G.extInterna; }); };
var C = B(t.tramos[y - 1], "dir"), D = B(x, "esq");
A.forEach(function (E, F) {
if (!C[F] || !D[F]) return;
var G = t.posicoes.filter(function (H) { return H.tipo === "negativa-intermediaria" && H.elemento === "viga apoio " + z && H.phi === E.phi && H.comprimentoCm === E.comprimentoCm; })[0];
if (G) u.push({ p: G, qtd: E.qtd, tramo: y, x0: w, trecho: [w - C[F].extInterna, w + D[F].extInterna] });
});
}
});
return u;
}
function q(s, t, u) {
var v = [], w = s.bw, x = s.h, y = p(s, u);
var z = b("NativArmadura", "./nativarmadura.js");
var A = t[0].fixo, B = t[0].entrada.cobrimento, C = A && A.estribo ? A.estribo.phi / 10 : 0.5, D = w - 2 * B - 2 * C, E = {};
y.forEach(function (F) {
var G = F.p, H = F.qtd != null ? F.qtd : G.qtd, I = F.x0;
if (G.tipo === "estribo" && G.zonas) {
var J = z.estriboRet(w, x, B, G.phi, "zy"), K = [];
G.zonas.forEach(function (da) { for (var ea = 0; ea < da.n; ea++) { var fa = I + da.x0 + Math.min(da.len, ea * G.s); K.push(J.pontos.map(function (ga) { return [ga[0] + fa, ga[1] + x / 2, ga[2]]; })); } });
v.push({ id: G.id, nome: G.nome, phi: G.phi, barras: K, tramo: F.tramo, tipo: G.tipo });
} else if (G.tipo === "pele" && F.trecho) {
var L = H / 2, M = [], N;
for (N = 1; N <= L; N++) [-1, 1].forEach(function (da) { var ea = x * N / (L + 1), fa = da * (w / 2 - B - C); M.push([[F.trecho[0], ea, fa], [F.trecho[1], ea, fa]]); });
v.push({ id: G.id, nome: G.nome, phi: G.phi, barras: M, tramo: F.tramo, tipo: G.tipo });
} else if (F.trecho) {
var O = /positiva/.test(G.tipo), P = (O ? "b" : "a") + (G.tipo === "negativa-intermediaria" ? "p" : "") + F.tramo, Q = E[P] || 0, R = Math.max(2, Math.floor(D / (G.phi / 10 + 2.0)) + 1), S = [];
for (var T = 0; T < H; T++) {
var U = Q + T, V = Math.floor(U / R), W = U % R, X = Q + H, Y = Math.min(R, Math.max(2, X - V * R));
var Z = -D / 2 + G.phi / 20 + W * (D - G.phi / 10) / (Y - 1);
var _ = O ? B + C + G.phi / 20 + V * (G.phi / 10 + 2) : x - B - C - G.phi / 20 - V * (G.phi / 10 + 2);
var $ = F.trecho[0], aa = F.trecho[1], ba = [[$, _, Z], [aa, _, Z]], ca = O ? 1 : -1;
(G.ganchos || []).forEach(function (da) { var ea = Math.min(da.pontaCm, x - 2 * B - 2 * C); if (da.lado === "esq") ba.unshift([$, _ + ca * ea, Z]); else if (da.lado === "dir") ba.push([aa, _ + ca * ea, Z]); });
S.push(ba);
}
E[P] = Q + H;
v.push({ id: G.id, nome: G.nome, phi: G.phi, barras: S, tramo: F.tramo, tipo: G.tipo });
}
});
return v;
}
var r = { otimizar: o, calcular: n, lerVaos: j, pesoParede: k, momentosApoios: l, barrasDosVaos: p };
a.FundBaldrame = r;
if (typeof module !== "undefined" && module.exports) module.exports = r;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
