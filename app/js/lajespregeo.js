/*RA:e7ea4fb54023cdcce502dfd55c1b403f:73040a0b21775dd9ab85dd724d5a1933*/
(function (a) {
"use strict";
function b(k, l) { if (a[k]) return a[k]; if (typeof require === "function") { try { return require(l); } catch (m) {} } return null; }
var c = b("LajesPre", "./lajespre.js");
var d = b("LajesPreDados", "./lajespredados.js");
var e = 1e-9;
function f(k, l) { if (k == null || k === "") return l; var m = Number(k); return isFinite(m) ? m : l; }
function g(k) { return Math.round(k * 1e6) / 1e6; }
function h(k) { return k === "eps" ? "EPS" : "Cerâmica"; }
function i(k) {
k = k || {};
var l = { ok: false, pecas: [], resumo: {}, avisos: [], assumidos: [] };
if (!c || !d) { l.motivo = "catálogo não carregado (js/lajespre.js, js/lajespredados.js)"; return l; }
var m = k.serie || c.serie(k.serieId);
if (!m) { l.motivo = "série \"" + k.serieId + "\" não existe"; return l; }
if (m.tabela && m.tabela.tipo === "vao-maximo-por-painel") { l.motivo = "laje alveolar: a geometria por painel ainda não foi feita (só catálogo e tabela)"; return l; }
var n = f(k.comprimentoM, NaN), o = f(k.larguraM, NaN);
if (!(n > 0) || !(o > 0)) { l.motivo = "informe comprimentoM e larguraM (> 0)"; return l; }
var p = k.direcao === "z" ? "z" : "x";
var q = k.origem || {}, r = f(q.x, 0), s = f(q.y, 0), t = f(q.z, 0);
var u = c.geometria(m); l.assumidos = u.assumidos.slice();
if (!(u.i > 0) || !(u.hEnch > 0) || !(u.hCapa > 0)) { l.motivo = "série sem intereixo/enchimento/capa"; return l; }
var v = Math.max(1, Math.ceil(o / u.i - 1e-9)), w = o / v, x = u.wEnch - (u.i - w), y = u.nervura;
var z = u.hBase, A = u.hEnch, B = u.hCapa, C = u.bv;
if (x <= 0.01) { l.motivo = "a largura da laje (" + o + " m) deixa o enchimento sem largura (intereixo efetivo " + g(w) + " m)"; return l; }
if (v > 1 && w < u.i - 0.01) l.avisos.push("largura " + o + " m não é múltipla do intereixo " + u.i + " m: intereixo efetivo " + g(w) + " m (enchimento " + Math.round((u.i - w) * 1000) / 10 + " cm mais estreito)");
var D = u.wEnch > u.i - C + e;
var E = w - C;
var F = h(m.enchimento);
function G(W, X, Y, Z, _, $, aa, ba, ca, da) {
var ea = Z - Y, fa = $ - _, ga = ba - aa;
if (ea <= e || fa <= e || ga <= e) return;
var ha = (Y + Z) / 2, ia = (_ + $) / 2, ja = { id: W, papel: X, forma: "caixa", y: g(s + aa), dy: g(ga), material: ca, celula: da };
if (p === "x") { ja.x = g(r + ha); ja.z = g(t + ia); ja.dx = g(ea); ja.dz = g(fa); }
else { ja.x = g(r + ia); ja.z = g(t + ha); ja.dx = g(fa); ja.dz = g(ea); }
ja.volumeM3 = g(ea * fa * ga);
l.pecas.push(ja);
}
var H, I, J, K, L;
for (H = 0; H < v; H++) {
L = w * (H + 0.5);
G("vigota-" + (H + 1), "vigota", 0, n, L - C / 2, L + C / 2, 0, z, "Concreto", H + 1);
G("nervura-" + (H + 1), "nervura", 0, n, L - y / 2, L + y / 2, z, A, "Concreto", H + 1);
if (y > C + e) {
G("nervura-pe-e-" + (H + 1), "nervura", 0, n, L - y / 2, L - C / 2, 0, z, "Concreto", H + 1);
G("nervura-pe-d-" + (H + 1), "nervura", 0, n, L + C / 2, L + y / 2, 0, z, "Concreto", H + 1);
}
}
for (H = 0; H <= v; H++) {
var M = w * H;
J = Math.max(0, M - x / 2); K = Math.min(o, M + x / 2);
var N = H;
if (D) {
G("enchimento-corpo-" + (H + 1), "enchimento", 0, n, J, K, z, A, F, N);
G("enchimento-pe-" + (H + 1), "enchimento", 0, n, Math.max(0, M - E / 2), Math.min(o, M + E / 2), 0, z, F, N);
} else G("enchimento-" + (H + 1), "enchimento", 0, n, J, K, 0, A, F, N);
}
G("capa", "capa", 0, n, 0, o, A, A + B, "Concreto", 0);
var O = m.trelica && d.trelicas[m.trelica];
if (k.detalharTrelica && O) {
var P = f(k.cobrimentoBanzoM, 0.015), Q = f(k.espacamentoBanzosInferioresM, 0.08);
l.assumidos.push("treliça: cobrimento inferior do banzo " + P * 100 + " cm e distância entre os banzos inferiores " + Q * 100 + " cm (as fontes não informam: modelagem da RA)");
var R = O.hMm / 1000, S = O.banzoSup / 1000, T = O.banzoInf / 1000;
for (H = 0; H < v; H++) {
L = w * (H + 0.5);
G("trelica-sup-" + (H + 1), "trelica", 0, n, L - S / 2, L + S / 2, P + R - S, P + R, "Aço", H + 1);
G("trelica-infe-" + (H + 1), "trelica", 0, n, L - Q / 2 - T / 2, L - Q / 2 + T / 2, P, P + T, "Aço", H + 1);
G("trelica-infd-" + (H + 1), "trelica", 0, n, L + Q / 2 - T / 2, L + Q / 2 + T / 2, P, P + T, "Aço", H + 1);
}
if (P + R > A + B - 0.02 + e) l.avisos.push("o banzo superior da treliça (" + g(P + R) + " m) fica a menos de 2 cm do topo da laje (" + g(A + B) + " m)");
if (P + R < A - e) l.avisos.push("o banzo superior da treliça (" + g(P + R) + " m) não chega à capa (começa em " + g(A) + " m): a vigota não fica solidarizada");
}
var U = { vigota: 0, nervura: 0, enchimento: 0, capa: 0, trelica: 0 };
l.pecas.forEach(function (W) { U[W.papel] += W.volumeM3; });
Object.keys(U).forEach(function (W) { U[W] = g(U[W]); });
l.resumo = { serieId: m.id, designacao: m.designacao, fonte: c.fonteTxt(m), direcao: p, comprimentoM: n, larguraM: o, areaM2: g(n * o), nVigotas: v, intereixoEfetivoM: g(w), larguraEnchimentoEfetivaM: g(x),
hTotalM: g(A + B), degrau: D, volumesM3: U, concretoNoLocalM3: g(U.nervura + U.capa), concretoPrefabricadoM3: U.vigota,
concretoNoLocalLM2: g((U.nervura + U.capa) / (n * o) * 1000), pecasEnchimento: (u.comprEnch ? j(n, o, w, x, u.comprEnch, v) : null), vigotasMetros: g(v * n) };
var V = c.avisosNorma({ vaoM: n, areaM2: n * o });
V.forEach(function (W) { l.avisos.push(W.texto); });
c.verificarNorma(m).forEach(function (W) { l.avisos.push(W); });
l.ok = true;
return l;
}
function j(k, l, m, n, o, p) { return g(p * (k / o)); }
a.LajesPreGeo = { gerar: i, versao: 1 };
if (typeof module !== "undefined" && module.exports) module.exports = a.LajesPreGeo;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
