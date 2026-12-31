/*RA:2926926056a4af8c595e1a6deed748a3:1eba7baade289822ed8bc3c689db3424*/
(function (a) {
"use strict";
function b(x, y) { if (a[x]) return a[x]; if (typeof require === "function") { try { return require(y); } catch (z) {} } return null; }
function c() { return b("AcoMateriais", "./acomateriais.js"); }
function d() { return b("AcoLigTipos", "./acoligtipos.js"); }
function e(x, y) { if (x == null || x === "") return y; var z = Number(String(x).replace(",", ".")); return isFinite(z) ? z : y; }
function f(x) { return Array.isArray(x) ? x : []; }
function g(x) { return x == null ? x : JSON.parse(JSON.stringify(x)); }
function h(x, y) { y = y == null ? 1 : y; return (Math.round(x * Math.pow(10, y)) / Math.pow(10, y)).toFixed(y).replace(".", ","); }
var i = { parafusada: "parafusada (sem solda na obra)", soldada: "soldada (prefere as soldadas)", "por-peca": "por peça (a regra de cada encontro)" };
var j = { "viga-mesa-pilar": "Viga × pilar na MESA", "viga-alma-pilar": "Viga × pilar na ALMA", "viga-viga": "Viga × viga", base: "Base de pilar" };
var k = { A: { mu: 0.35, texto: "classe A (μ = 0,35)" }, B: { mu: 0.50, texto: "classe B (μ = 0,50)" }, C: { mu: 0.35, texto: "classe C (μ = 0,35)" }, galv: { mu: 0.20, texto: "galvanizada a quente (μ = 0,20)" } };
var l = 2.7, m = 3.0, n = 12.7;
var o = {
versao: 1,
meio: "por-peca",
parafuso: { classe: "ASTM A325", diametros: null },
atrito: false, classeAtrito: "A",
eletrodo: "E70XX",
furo: "padrao",
folgaMontagem: n,
espacamentoFator: m,
bordaAcrescimo: 0,
enrijRecorte: true,
tipologia: { "viga-mesa-pilar": "", "viga-alma-pilar": "", "viga-viga": "", base: "" }
};
function p(x) {
x = x && typeof x === "object" ? x : {};
var y = g(o);
if (i[x.meio]) y.meio = x.meio;
var z = x.parafuso || {};
if (z.classe) y.parafuso.classe = String(z.classe).slice(0, 80);
if (Array.isArray(z.diametros)) y.parafuso.diametros = z.diametros.map(String);
else { var A = c(); y.parafuso.diametros = A && A.diametros ? A.diametros("parafuso").map(function (C) { return C.id; }) : ["M12", "M16", "M20", "M22", "M24", "M27", "M30"]; }
y.atrito = !!x.atrito;
if (k[x.classeAtrito]) y.classeAtrito = x.classeAtrito;
if (x.eletrodo) y.eletrodo = String(x.eletrodo);
if (x.furo) y.furo = String(x.furo);
y.folgaMontagem = e(x.folgaMontagem, n);
y.espacamentoFator = e(x.espacamentoFator, m);
y.bordaAcrescimo = e(x.bordaAcrescimo, 0);
if (x.enrijRecorte === false) y.enrijRecorte = false;
var B = x.tipologia || {};
Object.keys(j).forEach(function (C) { if (B[C]) y.tipologia[C] = String(B[C]); });
return y;
}
function q(x) {
var y = p(x), z = [], A = [], B = c(), C = d();
var D = B && B.diametros ? B.diametros("parafuso").map(function (F) { return F.id; }) : [];
if (!y.parafuso.diametros.length) z.push("Escolha pelo menos um diâmetro de parafuso.");
y.parafuso.diametros.forEach(function (F) { if (D.indexOf(F) < 0) z.push("Diâmetro " + F + " não está na lista de parafusos (" + D.join(", ") + ")."); });
if (B && B.parafuso && !B.parafuso(y.parafuso.classe, 20)) z.push("Classe de parafuso desconhecida: " + y.parafuso.classe + ".");
if (B && B.eletrodo && !B.eletrodo(y.eletrodo)) z.push("Eletrodo desconhecido: " + y.eletrodo + " (use " + B.ELETRODOS.map(function (F) { return F.id; }).join(" ou ") + ").");
if (y.furo !== "padrao") z.push("Só o furo-padrão (db + 1,5 mm, NBR 8800 6.3.6 / Tabela 12) é verificado: furo alargado ou alongado não.");
if (!(y.espacamentoFator >= l - 1e-9)) z.push("Espaçamento entre furos de " + h(y.espacamentoFator, 2) + " db: abaixo do mínimo da NBR 8800, 6.3.9 (2,7 db).");
else if (y.espacamentoFator < m - 1e-9) A.push("Espaçamento de " + h(y.espacamentoFator, 2) + " db: atende o mínimo (2,7 db) mas a NBR 8800, 6.3.9, recomenda 3 db.");
if (y.espacamentoFator > 6) z.push("Espaçamento de " + h(y.espacamentoFator, 2) + " db: fora da faixa da configuração (2,7 a 6 db).");
if (!(y.bordaAcrescimo >= 0)) z.push("O acréscimo sobre a borda mínima não pode ser negativo: a Tabela 14 da NBR 8800 é o mínimo.");
if (y.bordaAcrescimo > 50) z.push("Acréscimo de borda acima de 50 mm: confira o valor.");
if (!(y.folgaMontagem >= 10 && y.folgaMontagem <= 30)) z.push("Folga de montagem de " + h(y.folgaMontagem, 1) + " mm fora da faixa aceita (10 a 30 mm; prática corrente 12,7 mm).");
if (B && B.parafuso && B.diametros) {
var E = {}; B.diametros("parafuso").forEach(function (F) { if (y.parafuso.diametros.indexOf(F.id) >= 0) { var G = B.parafuso(y.parafuso.classe, F.d); if (G) E[G.fub] = 1; } });
if (Object.keys(E).length > 1) A.push(y.parafuso.classe + ": os diâmetros escolhidos têm fub diferentes (" + Object.keys(E).join(" e ") + " MPa) — o cálculo usa o MENOR para todos (a favor).");
}
if (y.atrito) A.push("Parafuso por ATRITO: o deslizamento (NBR 8800, 6.3.4.3) NÃO é verificado pelo motor (falta a protensão mínima da Tabela 15 conferida) — as ligações parafusadas saem BLOQUEADAS até a verificação manual.");
Object.keys(j).forEach(function (F) {
var G = y.tipologia[F]; if (!G) return;
var H = C && C.obter(G);
if (!H) { z.push(j[F] + ": tipologia desconhecida (" + G + ")."); return; }
var I = F === "viga-viga" ? "viga-viga" : F;
if (f(H.aplicacoes).indexOf(I) < 0) z.push(j[F] + ": " + H.nome + " não se aplica a esta situação.");
if (y.meio === "parafusada" && H.meio === "soldada" && F !== "base") z.push(j[F] + ": " + H.nome + " tem solda na obra e o meio da obra é \"parafusada\".");
});
return { ok: !z.length, erros: z, avisos: A, config: y };
}
function r(x) {
if (!x) return null;
if (x.relacao === "viga-pilar" && !x.pilarTubo) return x.face === "alma" ? "viga-alma-pilar" : "viga-mesa-pilar";
if (x.relacao === "viga-viga") return "viga-viga";
if (x.relacao === "base") return "base";
return null;
}
function s(x) {
var y = p(x);
return { diametros: y.parafuso.diametros.slice(), espacamentoFator: Math.max(l, y.espacamentoFator), bordaAcrescimo: Math.max(0, y.bordaAcrescimo),
folgaMontagem: y.folgaMontagem, atrito: !!y.atrito, classeAtrito: y.classeAtrito, enrijRecorte: y.enrijRecorte !== false };
}
function t(x) {
var y = c(); if (!y || !y.parafuso) return null;
var z = null; (y.diametros ? y.diametros("parafuso") : []).forEach(function (A) { if (x.parafuso.diametros.indexOf(A.id) < 0) return; var B = y.parafuso(x.parafuso.classe, A.d); if (B && (!z || B.fub < z.fub)) z = B; });
if (!z) z = y.parafuso(x.parafuso.classe, 20); return z ? { id: z.id, fub: z.fub } : null;
}
function u(x, y) {
var z = q(x), A = z.config, B = g(y || {}) || {};
if (!z.ok) { B.configInvalida = z.erros.slice(); return B; }
if (A.meio === "parafusada") B.execucao = "parafusada";
if (A.meio === "soldada") B.meio = "soldada";
B.materiais = B.materiais || {};
var C = t(A); if (C && !B.materiais.parafuso) B.materiais.parafuso = C;
var D = c(), E = D && D.eletrodo ? D.eletrodo(A.eletrodo) : null;
if (E) B.materiais.eletrodo = { id: E.id, fw: E.fw };
B.preferidas = {}; Object.keys(j).forEach(function (F) { if (A.tipologia[F]) B.preferidas[F] = A.tipologia[F]; });
B.config = s(A);
return B;
}
function v(x) {
var y = p(x), z = c(), A = t(y), B = d();
var C = [
{ campo: "Meio padrão", valor: i[y.meio], fonte: "configuração da obra" },
{ campo: "Parafuso", valor: y.parafuso.classe + (A ? " (fub = " + A.fub + " MPa)" : "") + " — " + y.parafuso.diametros.join(", "), fonte: z ? z.FONTE_PARAF : "" },
{ campo: "Ligação por atrito", valor: y.atrito ? "sim — " + k[y.classeAtrito].texto + " (deslizamento NÃO verificado pelo motor)" : "não (por contato)", fonte: "NBR 8800, 6.3.4.3" },
{ campo: "Eletrodo", valor: y.eletrodo, fonte: "AWS A5.1/A5.5 (js/acomateriais.js)" },
{ campo: "Furo", valor: "furo-padrão db + 1,5 mm", fonte: "NBR 8800, 6.3.6 / Tabela 12" },
{ campo: "Espaçamento entre furos", valor: h(y.espacamentoFator, 2) + " db (mínimo 2,7 db)", fonte: "NBR 8800, 6.3.9" },
{ campo: "Distância à borda", valor: "Tabela 14" + (y.bordaAcrescimo > 0 ? " + " + h(y.bordaAcrescimo, 0) + " mm" : ""), fonte: "NBR 8800, 6.3.11 / Tabela 14" },
{ campo: "Folga de montagem", valor: h(y.folgaMontagem, 1) + " mm", fonte: "prática corrente" },
{ campo: "Enrijecedor", valor: (y.enrijRecorte ? "com recorte nos cantos" : "sem recorte") + " — GUARDADO; o desenho e o cálculo do enrijecedor ainda não mudam com esta escolha (pendência)", fonte: "configuração da obra" }
];
Object.keys(j).forEach(function (D) { var E = y.tipologia[D] && B ? B.obter(y.tipologia[D]) : null; C.push({ campo: "Preferida — " + j[D], valor: E ? E.nome : "a regra do encontro", fonte: "configuração da obra" }); });
return C;
}
var w = { PADRAO: o, SITUACOES: j, MEIOS: i, ATRITO: k, ESP_MIN: l,
normalizar: p, validar: q, situacaoDe: r, opSugerir: u, cfgCalculo: s, resumo: v };
a.AcoLigConfig = w;
if (typeof module !== "undefined" && module.exports) module.exports = w;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
