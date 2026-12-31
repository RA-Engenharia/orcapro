/*RA:4a1c3005afda2992c2b7ceb5fcbf8fda:957e9a7dca037fbbea65a14d4837aad4*/
(function (a) {
"use strict";
function b(t, u) {
if (a[t]) return a[t];
if (typeof require === "function") { try { return require(u); } catch (v) {} }
return null;
}
function c(t, u) { var v = Number(t); return t !== null && t !== "" && isFinite(v) ? v : u; }
function d() { return b("HidHidraulica", "./hidhidraulica.js"); }
function e() { return b("HidNormas", "./hidnormas.js"); }
function f(t) { return t == null ? "—" : String(Math.round(t * 100) / 100).replace(".", ","); }
function g(t) { return t == null ? "—" : String(Math.round(t * 1000) / 1000).replace(".", ","); }
var h = 1000;
var i = 1000;
var j = { luva: 1, reducao: 1, uniao: 1,
adaptador: 1, luva_bucha: 1, adaptador_caixa: 1, bucha: 1, bucha_longa: 1, luva_reducao: 1, luva_correr: 1, cap: 1, plug: 1, transicao: 1, uniao_mista: 1 };
var k = { pvc_soldavel: 1, ppr: 1, cpvc: 1, cobre: 1 };
function l(t, u, v, w) {
var x = d();
v = v || "auto";
w = w || function () {};
var y = !!e().tabela("af.perda.localizada.leq"), z = !!e().tabela("af.perda.localizada.k");
var A = {}, B = {};
var C = {};
function D(O) {
if (v !== "auto") return v;
if (B[O]) return B[O];
B[O] = "darcy"; return "darcy";
}
function E(O, P) {
if (A[O] !== undefined) return A[O];
var Q = null, R = D(O);
if (R === "darcy") {
if (!e().consulta("materiais.rugosidade", { material: O }, "epsilon_mm").ok && k[O] && v === "auto") {
C[O] = true; Q = 0;
w("rugosidade de " + O, "sem rugosidade tabelada: hipótese de tubo hidraulicamente liso (ε → 0), comparada com Fair-Whipple-Hsiao; adotada a MAIOR perda");
} else { var S = t.consulta("materiais.rugosidade", { material: O }, "epsilon_mm", P); Q = S.ok ? c(S.valor, null) / i : null; }
}
else if (R === "hw") { var T = t.consulta("materiais.hazen_williams_c", { material: O }, "c", P); Q = T.ok ? c(T.valor, null) : null; }
else if (R === "fwh") Q = "liso";
else t.pendencia("opcoes.formulaPerda", "fórmula de perda \"" + R + "\" desconhecida (darcy, fwh, hw)", P);
A[O] = Q; return Q;
}
function F(O, P, Q, R, S) {
var T = O / h, U = e().consulta("af.perda.fwh", { tipo: "liso" }, "coef");
if (U.ok) {
if (S) t.consulta("af.perda.fwh", { tipo: "liso" }, "coef", R);
var V = c(U.valor, 0) * Math.pow(O, c(U.linha.exp_q, 0)) * Math.pow(P * i, c(U.linha.exp_d, 0)), W = x.kpaParaM(V, u.rho), X = x.velocidade(T, P);
return { formula: "fwh", J: W, hf: W * Q, v: X, fonte: U.fonte,
passos: ["v = Q/A = " + g(X) + " m/s", "J = " + U.valor + "·Q^" + U.linha.exp_q + "·d^" + U.linha.exp_d + " = " + g(V) + " kPa/m = " + String(Math.round(W * 1e5) / 1e5).replace(".", ",") + " m/m (Fair-Whipple-Hsiao, tubo liso; Q em L/s, d = " + f(P * i) + " mm)", "hf = J·L = " + g(W * Q) + " m"] };
}
return x.fairWhippleHsiao(T, P, Q, "liso");
}
function G(O) { return String(Math.round(O * 1e5) / 1e5).replace(".", ","); }
function H(O, P, Q, R, S) {
var T = E(R, S), U = D(R); if (T == null) return null;
var V = O / h;
if (U === "darcy") {
var W = x.darcy(V, P, Q, T, u.nu);
if (C[R]) {
var X = F(O, P, Q, S, true);
if (X.J > W.J) { X.passos.push("conferência Darcy-Weisbach (tubo liso, ε → 0): J = " + G(W.J) + " m/m — adotada a MAIOR (FWH)"); X.formula = "fwh (maior que Darcy liso)"; return X; }
W.passos.push("conferência Fair-Whipple-Hsiao: J = " + G(X.J) + " m/m — adotada a MAIOR (Darcy liso)");
W.formula = "darcy (liso, maior que FWH)";
return W;
}
if (k[R] && V > 0) W.passos.push("conferência Fair-Whipple-Hsiao (tubo liso): J = " + G(F(O, P, Q, S, false).J) + " m/m");
return W;
}
if (U === "hw") return x.hazenWilliams(V, P, Q, T);
return F(O, P, Q, S, true);
}
function I(O, P, Q, R, S, T, U, V) {
var W = L(O, P, Q, S, T, V);
if (W !== undefined) return W;
if (O === "joelho_bucha") {
w("perda localizada do joelho com bucha de latão", "joelho com bucha de latão = joelho 90° da tabela (mesma passagem)");
var X = I("joelho90", P, Q, R, S, T, U, V); if (X) X.tipo = "joelho_bucha";
return X;
}
if (O === "curva_transposicao" && !(y && e().consulta("af.perda.localizada.leq", { material: P, conexao: O, dn: Q }, "leq_m").ok)
&& !(z && e().consulta("af.perda.localizada.k", { material: P, conexao: O }, "k").ok)) {
var Y = I("joelho45", P, Q, R, S, T, U, V);
if (!Y) return null;
w("perda localizada da curva de transposição", "sem Leq nem K da peça na tabela: adotado o equivalente de 2 curvas de 45° (2 × joelho 45° do mesmo DN) — A CONFERIR com a ficha do fabricante");
var Z = { tipo: O, perda_m: 2 * Y.perda_m, equivalente: "2 × joelho 45°", aConferir: true };
if (Y.leq_m != null) Z.leq_m = 2 * Y.leq_m; if (Y.k != null) Z.k = 2 * Y.k;
return Z;
}
var _ = { material: P, conexao: O, dn: Q };
var $ = b("HidPecas", "./hidpecas.js"), aa = $ && $.coefLocal ? $.coefLocal(O, P, Q, U) : null;
if (aa && aa.ref && (aa.grandeza === "k" ? true : R != null) && e().consulta(aa.ref.chave, aa.ref.filtro, aa.ref.coluna).ok) {
var ba = t.consulta(aa.ref.chave, aa.ref.filtro, aa.ref.coluna, T), ca = c(ba.valor, 0);
if (aa.grandeza === "k") return { tipo: O, k: ca, perda_m: x.perdaK(ca, S), peca: aa.peca, fonteFicha: aa.fonte, singularidade: aa.uso };
return { tipo: O, leq_m: ca, perda_m: x.perdaLeq(R, ca), peca: aa.peca, fonteFicha: aa.fonte, singularidade: aa.uso };
}
var da = M(O, _, R, S, T);
if (da && aa && aa.peca) da.peca = aa.peca;
return da;
}
function J(O) {
if (!z) return [];
return e().linhas("af.perda.localizada.k", { material: O });
}
function K(O) {
var P = e().linhas("materiais.diametro_interno", { material: O }).map(function (S) { return c(S.dn, null); }).filter(function (S) { return S != null; });
if (P.length < 2) { var Q = b("BimInst", "./biminst.js"), R = Q && Q.MATERIAIS ? Q.MATERIAIS[O] : null; P = R && R.dns ? R.dns.slice() : []; }
return P.sort(function (S, T) { return S - T; });
}
function L(O, P, Q, R, S, T) {
var U = J(P); if (!U.length) return undefined;
T = T || {};
var V = U.filter(function (ia) { return ia.conexao === O; });
if (!V.length) {
var W = !!j[O]; if (W) return undefined;
t.consulta("af.perda.localizada.k", { material: P, conexao: O }, "k", S);
return null;
}
var X = V.filter(function (ia) { return ia.dn != null && ia.dn !== ""; });
if (X.length) {
V = X.filter(function (ia) { return c(ia.dn, null) === c(Q, null); });
if (!V.length) {
var Y = X.reduce(function (ia, ja) { return ia == null || c(ja.dn, 0) > c(ia.dn, 0) ? ja : ia; }, null);
if (c(Q, null) != null && c(Q, 0) > c(Y.dn, 0)) {
V = [Y];
w("perda localizada de " + String(O).replace(/_/g, " ") + " DN " + Q + " de " + P, "K do DN " + Y.dn + ", o maior com ensaio do fabricante — o coeficiente cai com o diâmetro (a favor da segurança)");
} else { t.consulta("af.perda.localizada.k", { material: P, conexao: O, dn: Q }, "k", S); return null; }
}
}
if (O === "reducao" && T.jaNoTe) {
w("perda localizada de redução ao lado do tê de redução central", "o R do tê de redução central do fabricante já inclui a redução: não somada de novo");
return { tipo: O, k: 0, perda_m: 0, incluidaNoTe: true };
}
var Z = null, _ = null;
if (V.some(function (ia) { return ia.passos_max != null && ia.passos_max !== ""; }) || V.length > 1) {
var $ = V.filter(function (ia) { return ia.passos_max != null && ia.passos_max !== ""; }).sort(function (ia, ja) { return ia.passos_max - ja.passos_max; }),
aa = V.filter(function (ia) { return ia.passos_max == null || ia.passos_max === ""; });
if ($.length) {
var ba = K(P), ca = ba.indexOf(c(T.dnMont, null)), da = ba.indexOf(c(Q, null)), ea = ca >= 0 && da >= 0 ? Math.abs(ca - da) : null;
if (ea != null) Z = $.filter(function (ia) { return ea <= ia.passos_max; })[0] || aa[0] || null;
else { Z = aa[0] || $[$.length - 1]; w("redução de " + P + ": número de bitolas", "DN de montante ou série de bitolas desconhecidos: adotada a linha de maior R (a favor da segurança)"); }
} else {
_ = T.reducaoCentral ? "reducao_central" : (T.dnMont != null && c(T.dnMont, null) !== c(Q, null) ? "com_reducao" : "padrao");
Z = V.filter(function (ia) { return ia.variante === _; })[0] || V.filter(function (ia) { return ia.variante === "padrao"; })[0] || null;
}
} else Z = V[0];
if (!Z) { t.consulta("af.perda.localizada.k", { material: P, conexao: O, variante: _ || "?" }, "k", S); return null; }
var fa = { material: P, conexao: O, variante: Z.variante }; if (Z.dn != null && Z.dn !== "") fa.dn = Z.dn;
var ga = t.consulta("af.perda.localizada.k", fa, "k", S), ha = c(ga.valor, 0);
if (Z.premissa) w("perda localizada de " + O + (Z.variante !== "padrao" ? " (" + String(Z.variante).replace(/_/g, " ") + ")" : "") + " de " + P, Z.premissa);
return { tipo: O, k: ha, perda_m: x.perdaK(ha, R), variante: Z.variante, fonteK: ga.fonte };
}
function M(O, P, Q, R, S) {
if (y && Q != null && e().consulta("af.perda.localizada.leq", P, "leq_m").ok) {
var T = t.consulta("af.perda.localizada.leq", P, "leq_m", S);
return { tipo: O, leq_m: c(T.valor, 0), perda_m: x.perdaLeq(Q, c(T.valor, 0)) };
}
if (z) {
var U = e().linhas("af.perda.localizada.k").some(function (X) { return X.material != null && X.material !== ""; }),
V = U ? { conexao: O, material: P.material } : { conexao: O };
if (e().consulta("af.perda.localizada.k", V, "k").ok) {
var W = t.consulta("af.perda.localizada.k", V, "k", S);
return { tipo: O, k: c(W.valor, 0), perda_m: x.perdaK(c(W.valor, 0), R) };
}
}
if (j[O]) { w("perda localizada de " + O, "sem valor tabelado: desprezada (decisão do RT)"); return { tipo: O, perda_m: 0, semValorTabelado: true }; }
t.consulta(y || !z ? "af.perda.localizada.leq" : "af.perda.localizada.k", y || !z ? P : { conexao: O }, y || !z ? "leq_m" : "k", S);
return null;
}
function N(O, P, Q) {
var R = t.consulta("materiais.diametro_interno", { material: O, dn: P }, "di_mm", Q);
return R.ok ? c(R.valor, null) / i : null;
}
return { formulaMat: D, distribuida: H, local: I, di: N,
formulasUsadas: function () { return Object.keys(B).map(function (O) { return O + ": " + B[O]; }).join("; "); } };
}
var m = 1e-6;
function n(t, u) {
var v = e().consulta("materiais.tubo_norma", { material: t, dn: u }, "di_mm");
if (!v.ok) return null;
var w = v.linha;
return { dem: c(w.dem, null), tol_dem: c(w.tol_dem, 0), e_min: c(w.e_min, null), tol_e: c(w.tol_e, 0), di_mm: c(w.di_mm, null), fonte: v.fonte };
}
var o = { pvc_soldavel: /sold[aá]vel/i, pvc_esgoto: /s[eé]rie normal/i, pvc_serie_r: /s[eé]rie refor[cç]ada/i };
function p(t, u) {
var v = n(t, u), w = b("HidCatalogo", "./hidcatalogo.js"), x = o[t];
if (!v || !x || !w || typeof w.itens !== "function") return null;
var y = {}, z = { material: t, dn: u, divergencias: [], conferidos: 0, fonte: v.fonte };
w.itens({ tipo: "tubo", dn: u }).forEach(function (A) {
if (!x.test(String(A.linha || "")) || /esgoto/i.test(String(A.linha || "")) !== (t !== "pvc_soldavel")) return;
var B = A.dim || {}, C = c(A.de_mm, c(B.D, null)), D = c(A.espessura_mm, c(B.e, null));
if (C == null && D == null) return;
var E = (A.fabricante || "") + "|" + C + "|" + D; if (y[E]) return; y[E] = 1;
z.conferidos++;
var F = typeof w.fonte === "function" ? w.fonte(A) : null, G = (A.fabricante || "catálogo") + (F && F.pagina ? " p." + F.pagina : ""), H = [];
if (C != null && (C < v.dem - m || C > v.dem + v.tol_dem + m)) H.push("DE " + f(C) + " mm fora de " + f(v.dem) + " a " + f(v.dem + v.tol_dem) + " mm");
if (D != null && (D < v.e_min - m || D > v.e_min + v.tol_e + m)) H.push("e " + f(D) + " mm fora de " + f(v.e_min) + " a " + f(v.e_min + v.tol_e) + " mm");
if (H.length) z.divergencias.push({ fabricante: A.fabricante || null, codigo: A.codigo || null, texto: G + ": " + H.join("; "), fonteCatalogo: F || null });
});
return z.conferidos ? z : null;
}
function q(t, u, v, w) {
if (t !== "pvc_soldavel") return null;
var x = v.consulta("tubo.nbr5648.pressao", { parametro: "pn" }, "valor", w), y = v.consulta("tubo.nbr5648.pressao", { parametro: "temperatura_max" }, "valor", w);
var z = v.linhas("tubo.nbr5648.ft", null, w);
if (!x.ok || !y.ok || !z || !z.length) return { ok: null, status: "pendente", passos: ["pendente: " + (!x.ok ? x.motivo : (!y.ok ? y.motivo : "tubo.nbr5648.ft"))], fonte: null };
var A = c(x.valor, 0), B = c(y.valor, 0), C = z.map(function (F) { return [c(F.temperatura_c, 0), c(F.ft, 0)]; }).sort(function (F, G) { return F[0] - G[0]; });
if (u > B) return { ok: false, status: "reprovado", tMax: B, ps_kpa: null, ft: null, fonte: y.fonte,
passos: ["água a " + f(u) + " °C > " + f(B) + " °C: o PVC soldável (NBR 5648, 4.1) não serve — use CPVC, PPR ou cobre"] };
var D;
if (u <= C[0][0]) D = C[0][1];
else if (u >= C[C.length - 1][0]) D = C[C.length - 1][1];
else for (var E = 1; E < C.length; E++) if (u <= C[E][0]) { D = C[E - 1][1] + (C[E][1] - C[E - 1][1]) * (u - C[E - 1][0]) / (C[E][0] - C[E - 1][0]); break; }
return { ok: true, status: "ok", tMax: B, ft: D, pn_kpa: A, ps_kpa: A * D, fonte: x.fonte,
passos: ["PS = PN × ft(" + f(u) + " °C) = " + f(A) + " × " + g(D) + " = " + f(A * D) + " kPa (NBR 5648, item 1 e 4.2.3, Figura 2 — ft lido em gráfico, ±0,02)"] };
}
function r(t, u) {
var v = e(); if (!v || !v.tabela("af.perda.localizada.k")) return null;
var w = v.linhas("af.perda.localizada.k", { material: t }).filter(function (x) { return x.conexao === u && x.dn != null && x.dn !== ""; }).map(function (x) { return c(x.dn, null); }).filter(function (x) { return x != null; });
return w.length ? Math.min.apply(null, w) : null;
}
var s = { VERSAO: 1, SEM_PERDA_TABELADA: j, dnMinimoComK: r, criar: l, tuboNorma: n, conferirCatalogo: p, pressaoServico: q };
a.HidPerda = s;
if (typeof module !== "undefined" && module.exports) module.exports = s;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
