/*RA:ad516b494baaa086f652c527b5e74437:d439bf59f4d5154a2ed6a79aa3898800*/
(function (a) {
"use strict";
function b(o, p) { if (a[o]) return a[o]; if (typeof require === "function") { try { return require(p); } catch (q) {} } return null; }
var c = b("LajesMista", "./lajesmista.js");
var d = b("LajesMistaDados", "./lajesmistadados.js");
var e = 1e-9;
function f(o, p) { if (o == null || o === "") return p; var q = Number(o); return isFinite(q) ? q : p; }
function g(o) { return Math.round(o * 1e6) / 1e6; }
function h(o) {
var p = 0, q, r = o.length;
for (q = 0; q < r; q++) { var s = o[q], t = o[(q + 1) % r]; p += s[0] * t[1] - t[0] * s[1]; }
return p / 2;
}
function i(o) {
var p = /[ØøO]\s*([\d,.]+)/.exec(String(o || ""));
return p ? Number(p[1].replace(",", ".")) / 1000 : null;
}
function j(o, p) {
var q = [], r, s, t;
var u = Math.ceil(p / o.passo) + 1;
for (r = 0; r <= u; r++) {
s = r * o.passo;
t = [[s, 0], [s + o.vale, 0], [s + o.vale + o.alma, o.altura], [s + o.vale + o.alma + o.mesa, o.altura]];
t.forEach(function (B) { q.push(B); });
}
q.push([u * o.passo + o.passo, 0]);
var v = [];
for (r = 0; r < q.length; r++) {
if (q[r][0] < p - e) { v.push(q[r]); continue; }
var w = q[r - 1], x = q[r], y = (p - w[0]) / (x[0] - w[0]);
var z = w[1] + y * (x[1] - w[1]);
if (!v.length || Math.abs(v[v.length - 1][0] - p) > e || Math.abs(v[v.length - 1][1] - z) > e) v.push([p, z]);
break;
}
var A = [];
v.forEach(function (B) { var C = A[A.length - 1]; if (!C || Math.abs(C[0] - B[0]) > e || Math.abs(C[1] - B[1]) > e) A.push([B[0], B[1]]); });
return A;
}
function k(o, p, q) {
var r = f(p.comprimentoM, NaN), s = f(p.larguraM, NaN), t = f(p.hCm, NaN);
if (!(r > 0) || !(s > 0)) { q.motivo = "informe comprimentoM e larguraM (> 0)"; return q; }
if (!isFinite(t)) { q.motivo = "informe a altura total da laje (hCm)"; return q; }
var u = o.tabela, v = false;
c.alturasCm(o).forEach(function (U) { if (Math.abs(U.hCm - t) < e) v = true; });
if (!v && !(o.usuario)) { q.motivo = "altura " + t + " cm não consta da tabela desta série (" + o.designacao + ")"; return q; }
var w = p.direcao === "z" ? "z" : "x", x = p.origem || {}, y = f(x.x, 0), z = f(x.y, 0), A = f(x.z, 0);
var B = c.perfilSteelDeck(o), C = t / 100;
if (!(C > B.altura + B.t + e)) { q.motivo = "a altura da laje (" + t + " cm) não passa da altura da chapa + espessura (" + g((B.altura + B.t) * 100) + " cm): sem capa de concreto"; return q; }
q.assumidos.push("perfil: almas retas e simétricas (projeção horizontal " + g(B.alma * 1000) + " mm), mossas de aderência e frisos ignorados; começa pelo vale e é cortado em " + s + " m; espessura da chapa (" + g(B.t * 1000) + " mm nominal) deslocada na vertical");
if (/MEDIDA/.test(o.geometria.mesaSuperiorOrigem || "")) q.assumidos.push("mesa superior da nervura " + o.geometria.mesaSuperiorMm + " mm: " + o.geometria.mesaSuperiorOrigem);
var D = f(p.coberturaTelaM, B.cobTela);
if (/NÃO publicada/.test(o.geometria.coberturaTelaOrigem || "") && p.coberturaTelaM == null) q.assumidos.push("cobertura da tela " + (D * 1000) + " mm: " + o.geometria.coberturaTelaOrigem);
var E = j(B, s);
var F = E.map(function (U) { return [U[0], U[1] + B.t]; });
var G = E.concat(F.slice().reverse());
var H = F.concat([[s, C], [0, C]]);
function I(U) { return h(U) < 0 ? U.slice().reverse() : U; }
G = I(G); H = I(H);
function J(U, V, W, X) {
var Y = { id: U, papel: V, forma: "extrusao", plano: "frente", y: g(z), altura: g(r), contorno: W.map(function (Z) { return [g(Z[0]), g(Z[1])]; }), material: X, celula: 0 };
if (w === "z") { Y.x = g(y); Y.z = g(A); Y.rot = 0; } else { Y.x = g(y); Y.z = g(A + s); Y.rot = 90; }
Y.areaSecaoM2 = g(Math.abs(h(W))); Y.volumeM3 = g(Y.areaSecaoM2 * r);
q.pecas.push(Y);
}
J("chapa", "chapa", G, "Aço");
J("concreto", "concreto", H, "Concreto");
var K = null, L = null;
if (u.tipo === "sobrecarga-por-vao-unica") { var M = null; u.linhas.forEach(function (U) { if (Math.abs(U.hMm / 10 - t) < e) M = U; }); if (M) { K = M.tela; L = M; } }
else { l(o.concreto, function (U) { if (U.h === t && U.tela) { K = U.tela; } }); }
var N = K ? i(K.composicao) : null;
if (K && N) {
var O = C - D;
var P = 2 * N;
if (O - P < B.altura + B.t - e) q.avisos.push("a tela (cobertura " + g(D * 1000) + " mm) encosta/entra na chapa: aumente a altura da laje ou reduza a cobertura");
var Q = { id: "tela", papel: "tela", forma: "caixa", y: g(z + O - P), dy: g(P), material: "Aço", celula: 0, denominacao: K.denominacao, composicao: K.composicao };
if (w === "x") { Q.x = g(y + r / 2); Q.z = g(A + s / 2); Q.dx = g(r); Q.dz = g(s); } else { Q.x = g(y + s / 2); Q.z = g(A + r / 2); Q.dx = g(s); Q.dz = g(r); }
Q.volumeM3 = g(Q.dx * Q.dy * Q.dz);
Q.massaAcoKg = K.pesoKgM2 != null ? g(K.pesoKgM2 * r * s) : null;
q.pecas.push(Q);
if (K.pesoKgM2 == null) q.assumidos.push("tela " + K.denominacao + ": a Perfilor não publica o peso (kg/m²); massa de aço da tela não calculada");
} else {
q.avisos.push("tela soldada: esta altura não tem tela especificada na fonte (" + (o.fabricante) + "); peça \"tela\" não gerada");
}
var R = { chapa: 0, concreto: 0, tela: 0 };
q.pecas.forEach(function (U) { R[U.papel] += U.volumeM3; });
var S = r * s, T = (u.tipo === "sobrecarga-por-vao-unica" && L) ? L.consumoConcretoM3M2 : (function () { var U = null; l(o.concreto, function (V) { if (V.h === t) U = V.volumeDm3M2 / 1000; }); return U; })();
q.resumo = { serieId: o.id, designacao: o.designacao, fonte: c.fonteTxt(o), direcao: w, comprimentoM: r, larguraM: s, areaM2: g(S), hTotalM: g(C), passoM: B.passo, nOndas: g(s / B.passo),
volumesM3: { chapa: g(R.chapa), concreto: g(R.concreto), tela: g(R.tela) }, concretoM3M2: g(R.concreto / S), concretoPublicadoM3M2: T,
chapaKgM2Publicado: o.fisicas.pesoKgM2, chapaKgGeometriaKg: g(R.chapa * 7850) };
q.ok = true;
return q;
}
function l(o, p) { (Array.isArray(o) ? o : []).forEach(p); }
function m(o, p, q) {
var r = f(p.comprimentoM, NaN), s = f(p.larguraM, NaN);
if (!(r > 0) || !(s > 0)) { q.motivo = "informe comprimentoM e larguraM (> 0)"; return q; }
var t = p.direcao === "z" ? "z" : "x", u = p.origem || {}, v = f(u.x, 0), w = f(u.y, 0), x = f(u.z, 0);
var y = p.dimensaoPainel || o.dimensoes[0], z = f(p.juntaM, 0.003);
var A = false; o.dimensoes.forEach(function (Y) { if (Y.larguraMm === y.larguraMm && Y.comprimentoMm === y.comprimentoMm) A = true; });
if (!A) { q.motivo = "dimensão " + y.larguraMm + " × " + y.comprimentoMm + " mm não consta do catálogo desta série"; return q; }
var B = y.larguraMm / 1000, C = y.comprimentoMm / 1000, D = o.espessuraMm / 1000;
var E = f(p.fracaoFibrocimento, 0.17), F = o.composicao.fibrocimentoVolPct;
if (!(E > 0 && E < 0.5)) { q.motivo = "fração de fibrocimento fora de 0 a 0,5"; return q; }
var G = E * D / 2, H = D - 2 * G;
q.assumidos.push("espessura de cada placa cimentícia = " + g(G * 1000) + " mm (fração de fibrocimento " + E * 100 + "% da espessura, repartida nas 2 faces): a espessura da placa NÃO é publicada; faixa da Eternit " + F[0] + "% a " + F[1] + "%");
if (E * 100 < F[0] - e || E * 100 > F[1] + e) q.avisos.push("fração de fibrocimento " + E * 100 + "% fora da faixa publicada pela Eternit (" + F[0] + "% a " + F[1] + "%)");
if (!(p.juntaM == null) && z < 0) { q.motivo = "junta negativa"; return q; }
var I = 0, J = 0, K = 0;
function L(Y, Z, _, $, aa, ba, ca, da, ea) {
var fa = _ - Z, ga = aa - $, ha = ca - ba;
if (fa <= e || ga <= e || ha <= e) return;
var ia = (Z + _) / 2, ja = ($ + aa) / 2, ka = { id: Y + "-" + ea, papel: Y, forma: "caixa", y: g(w + ba), dy: g(ha), material: da, celula: ea };
if (t === "x") { ka.x = g(v + ia); ka.z = g(x + ja); ka.dx = g(fa); ka.dz = g(ga); } else { ka.x = g(v + ja); ka.z = g(x + ia); ka.dx = g(ga); ka.dz = g(fa); }
ka.volumeM3 = g(fa * ga * ha);
q.pecas.push(ka);
}
var M = [], N = 0;
while (I < s - e) {
var O = Math.min(s, I + B), P = 0, Q = (J % 2 === 1);
var R = true;
while (P < r - e) {
var S = (Q && R) ? C / 2 : C;
var T = Math.min(r, P + S);
K++;
L("face-inferior", P, T, I, O, 0, G, "Fibrocimento", K);
L("miolo", P, T, I, O, G, G + H, "Madeira", K);
L("face-superior", P, T, I, O, G + H, D, "Fibrocimento", K);
var U = Math.abs((T - P) - C) < 1e-9 && Math.abs((O - I) - B) < 1e-9;
if (U) N++;
M.push({ i: K, faixa: J + 1, comprimentoM: g(T - P), larguraM: g(O - I), inteiro: U });
P = T + z; R = false;
}
I = O + z; J++;
}
var V = { "face-inferior": 0, miolo: 0, "face-superior": 0 };
q.pecas.forEach(function (Y) { V[Y.papel] += Y.volumeM3; });
var W = B * C, X = 0;
M.forEach(function (Y) { X += Y.comprimentoM * Y.larguraM; });
q.paineis = M;
q.resumo = { serieId: o.id, designacao: o.designacao, fonte: c.fonteTxt(o), direcao: t, comprimentoM: r, larguraM: s, areaM2: g(r * s), espessuraMm: o.espessuraMm, faceMm: g(G * 1000), miolo_mm: g(H * 1000),
dimensaoPainelMm: { larguraMm: y.larguraMm, comprimentoMm: y.comprimentoMm }, pecas: M.length, pecasInteiras: N, pecasCortadas: M.length - N, faixas: J,
areaPecasM2: g(X), paineisMinimo: Math.ceil(X / W - 1e-9), paineisSemReaproveitamento: M.length,
volumesM3: { faceInferior: g(V["face-inferior"]), miolo: g(V.miolo), faceSuperior: g(V["face-superior"]) }, juntaM: z,
pesoPublicadoKgM2: y.pesoKgM2 };
q.avisos.push("juntas de " + z * 1000 + " mm entre painéis (Decorlit, manual p. 14); painéis perpendiculares aos apoios, apoios a no máximo " + (o.tabela.opcoes[o.tabela.opcoes.length - 1].espacamentoMm / 1000) + " m");
q.ok = true;
return q;
}
function n(o) {
o = o || {};
var p = { ok: false, pecas: [], resumo: {}, avisos: [], assumidos: [] };
if (!c || !d) { p.motivo = "catálogo não carregado (js/lajesmista.js, js/lajesmistadados.js)"; return p; }
var q = o.serie || c.serie(o.serieId);
if (!q) { p.motivo = "série \"" + o.serieId + "\" não existe"; return p; }
if (q.usuario && q.usuario.geometriaAlterada) p.avisos.push("série do usuário (" + q.usuario.marca + "): a tabela do fabricante não vale para esta geometria");
if (c.ehSteelDeck(q)) return k(q, o, p);
if (c.ehPainel(q)) return m(q, o, p);
p.motivo = "tipo de série desconhecido"; return p;
}
a.LajesMistaGeo = { gerar: n, polilinha: j, area: h, fioDeTela: i, versao: 1 };
if (typeof module !== "undefined" && module.exports) module.exports = a.LajesMistaGeo;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
