/*RA:8061f6eb9863c18ddb4bacf451e43063:b0f4fe4ff2491edf0dc33f886aae71a8*/
(function (a) {
"use strict";
function b(m, n) { m = Number(m); return isFinite(m) ? m : n; }
function c(m) { return Array.isArray(m) ? m : []; }
function d(m) { return Math.round(m * 10000) / 10000; }
function e(m, n) { return (Math.round(m * Math.pow(10, n)) / Math.pow(10, n)).toFixed(n).replace(".", ","); }
function f(m) { return String(m == null ? "" : m).toLowerCase().normalize ? String(m == null ? "" : m).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "") : String(m); }
var g = {
pav_camada: { rotulo: "Camada de pavimento", unidade: "M3", re: /^(EXECU[ÇC][ÃA]O DE (SUB-?BASE|BASE)|BASE|SUB-?BASE|SUBLEITO)\b/ },
revestimento: { rotulo: "Revestimento da pista", unidade: "M2", re: /^(REVESTIMENTO|PAVIMENTA[ÇC][ÃA]O|CONCRETO BETUMINOSO|CONCRETO ASF[ÁA]LTICO|PISO INTERTRAVADO|PAVIMENTO)/ },
meio_fio: { rotulo: "Meio-fio (guia)", unidade: "M", re: /^(MEIO[- ]FIO|GUIA)/ },
sarjeta: { rotulo: "Sarjeta", unidade: "M", re: /^SARJETA/ },
calcada: { rotulo: "Calçada (passeio)", unidade: "M2", re: /^(PASSEIO|CAL[ÇC]ADA|EXECU[ÇC][ÃA]O DE PASSEIO)/ },
piso_tatil: { rotulo: "Piso tátil", unidade: "M2", re: /^PISO T[ÁA]TIL/ },
boca_lobo: { rotulo: "Boca de lobo", unidade: "UN", re: /^BOCA DE LOBO/ },
pv: { rotulo: "Poço de visita", unidade: "UN", re: /^(PO[ÇC]O DE VISITA|POCO DE VISITA)/ },
corte: { rotulo: "Corte do corredor", unidade: "M3", re: /^ESCAVA[ÇC][ÃA]O\b/ },
aterro: { rotulo: "Aterro do corredor", unidade: "M3", re: /^(ATERRO|REATERRO)/ },
pav_cbuq: { rotulo: "CBUQ em toneladas", unidade: "T", re: /^(CONCRETO BETUMINOSO|CONCRETO ASF[ÁA]LTICO|CBUQ|USINAGEM DE CONCRETO)/ },
areaTalude: { rotulo: "Proteção do talude do corredor", unidade: "M2", re: /^(PLANTIO DE GRAMA [^.]*EM PLACAS|REVESTIMENTO VEGETAL)/ }
};
var h = /CBUQ|BETUMIN|CONCRETO ASF|PR[ÉE]-?MISTURADO|PENETRA[ÇC][ÃA]O/i;
function i(m, n) {
n = n || {}; var o = [], p = (m && m.totais) || {};
var q = "escolha a composição entre os candidatos da base SINAPI carregada — sem composição, pendente";
function r(D, E, F, G, H, I, J) { if (!(I > 1e-9)) return; o.push({ codigo: "", medida: D, chave: E, atributos: F || {}, descricao: G, unidade: "", unidadeQto: H, quantidade: d(I), avisos: (J || []).concat([q]), status: "pendente", servico: D }); }
var s = {}, t = {}, u = {};
Object.keys(p.camadas || {}).forEach(function (D) { var E = p.camadas[D]; if (D === "rev") return; var F = E.material || D; (u[F] = u[F] || {})[D.split("~")[0]] = 1; s[F] = (s[F] || 0) + E.volume; if (b(E.espessura, 0) > 1e-9) t[F] = (t[F] || 0) + E.volume / E.espessura; });
Object.keys(p.camadasCalcada || {}).forEach(function (D) { var E = p.camadasCalcada[D]; var F = (E.material || D) + " (calçada)"; s[F] = (s[F] || 0) + E.volume; if (b(E.espessura, 0) > 1e-9) t[F] = (t[F] || 0) + E.volume / E.espessura; });
var v = c(n.sobrelarguraPendente).map(String);
Object.keys(s).sort().forEach(function (D) {
var E = Object.keys(u[D] || {}).filter(function (F) { return v.indexOf(F) >= 0; }).length > 0;
r("pav_camada", "pav_camada:" + f(D), t[D] > 0 ? { material: D, areaM2: d(t[D]) } : { material: D }, "Via: camada de pavimento — " + D + " (volume)", "m3", s[D], E ? ["SOBRELARGURA da camada NÃO informada no pavimento: a quantidade usa 0 de sobrelargura e pode estar SUBESTIMADA (informe a sobrelargura por lado)"] : []);
});
var w = (p.camadas && p.camadas.rev) || null, x = w ? w.material : (n.tipoRevestimento || "revestimento");
var y = n.cbuq, z = [];
if (w && h.test(String(w.material))) {
if (y) { if (y.volSemDens > 1e-9) z = ["quantidade em toneladas PENDENTE: " + e(y.volSemDens, 2) + " m³ de revestimento sem densidade informada (a densidade é do pavimento aplicado à via)"]; }
else if (!(b(n.densidadeCBUQ, 0) > 0)) z = ["quantidade em toneladas PENDENTE: densidade do CBUQ não informada (informe no pavimento)"];
}
r("revestimento", "revestimento:" + f(x), { tipo: x }, "Via: revestimento da pista — " + x + " (área)", "m2", b(p.revestimento, 0), z);
if (y) {
if (w && y.t > 1e-9) { var A = Object.keys(y.densidades).map(Number).sort(); r("pav_cbuq", "pav_cbuq_t:" + f(y.material || w.material), { tipo: y.material || w.material, densidade_t_m3: A.length === 1 ? A[0] : A, volume_m3: d(y.volComDens) }, "Via: " + (y.material || w.material) + " em toneladas (volume × densidade " + A.map(function (D) { return e(D, 2); }).join(" / ") + " t/m³)", "t", y.t, y.volSemDens > 1e-9 ? ["parte do revestimento (" + e(y.volSemDens, 2) + " m³) está em via SEM densidade informada e NÃO entra nesta quantidade"] : []); }
}
else if (w && b(n.densidadeCBUQ, 0) > 0 && h.test(String(w.material))) r("pav_cbuq", "pav_cbuq_t:" + f(w.material), { tipo: w.material, densidade_t_m3: b(n.densidadeCBUQ, 0), volume_m3: d(b(w.volume, 0)) }, "Via: " + w.material + " em toneladas (volume × densidade " + e(b(n.densidadeCBUQ, 0), 3) + " t/m³)", "t", b(w.volume, 0) * b(n.densidadeCBUQ, 0), ["conferir a densidade e a perda de usinagem/aplicação com o projeto da mistura"]);
r("meio_fio", "meio_fio", {}, "Via: meio-fio (comprimento)", "m", b(p.meioFioM, 0), ["inclui os dois lados; os rebaixos e a esquina entram pela família"]);
r("sarjeta", "sarjeta", {}, "Via: sarjeta (comprimento)", "m", b(p.sarjetaM, 0));
r("calcada", "calcada", {}, "Via: calçada (área)", "m2", b(p.calcada, 0));
r("piso_tatil", "piso_tatil", {}, "Via: piso tátil (área)", "m2", b(n.pisoTatilM2, 0), ["faixas de alerta e direcional das rampas (NBR 16537)"]);
var B = {}; c(n.bocasLobo).forEach(function (D) { var E = e(b(D.profundidade_m, 1), 2); B[E] = (B[E] || 0) + b(D.quantidade, 1); });
Object.keys(B).sort().forEach(function (D) { r("boca_lobo", "boca_lobo:" + D.replace(",", "_"), { profundidade_m: Number(D.replace(",", ".")) }, "Via: boca de lobo, profundidade " + D + " m", "un", B[D]); });
var C = {}; c(n.pvs).forEach(function (D) { var E = e(b(D.altura_m, 1.3), 2); C[E] = (C[E] || 0) + b(D.quantidade, 1); });
Object.keys(C).sort().forEach(function (D) { r("pv", "pv:" + D.replace(",", "_"), { altura_m: Number(D.replace(",", ".")) }, "Via: poço de visita, altura " + D + " m", "un", C[D]); });
r("corte", "corredor_corte", {}, "Via: corte do corredor (plataforma e talude)", "m3", b(m && m.volCorte, 0));
r("aterro", "corredor_aterro", {}, "Via: aterro do corredor (plataforma e talude)", "m3", b(m && m.volAterro, 0));
r("areaTalude", "corredor_talude", {}, "Via: proteção do talude do corredor (área)", "m2", b(p.taludeArea, 0));
return o;
}
function j(m, n) {
var o = g[n]; if (!o) return [];
return c(m).filter(function (p) { return p && String(p.unidade || "").toUpperCase().replace("³", "3").replace("²", "2") === o.unidade && o.re.test(String(p.descricao || "").toUpperCase()); })
.map(function (p) { return { codigo: String(p.codigo), descricao: String(p.descricao || ""), unidade: String(p.unidade || ""), grupo: String(p.grupo || "") }; })
.sort(function (p, q) { return Number(p.codigo) - Number(q.codigo); });
}
function k(m, n) { return m.map(function (o) { var p = j(n, o.medida); var q = {}; Object.keys(o).forEach(function (r) { q[r] = o[r]; }); q.candidatos = p; q.status = "pendente"; q.codigo = ""; if (!p.length) q.avisos = q.avisos.concat(["sem candidato na base carregada"]); return q; }); }
var l = { VERSAO: 1, BETUMINOSO: h, REGRAS: g, linhas: i, candidatos: j, comCandidatos: k };
a.InfViaOrc = l;
if (typeof module !== "undefined" && module.exports) module.exports = l;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
