/*RA:a8fe8c9a3c79857a879e2b3de8089883:c1706e54bc93ef4035b315838ceebb56*/
(function (a) {
"use strict";
function b(l) { return Object.prototype.toString.call(l) === "[object Array]" ? l : []; }
function c(l) { return typeof l === "number" ? String(Math.round(l * 100) / 100).replace(".", ",") : String(l); }
var d = {
medido: "medido — a quantidade está escrita no documento",
implicito: "implícito — consequência de outro serviço",
sugerido: "sugerido — o motor sugere; só vale com o seu OK",
memoria: "memória — decidido igual nas vezes anteriores",
casador: "casado pelo texto — o código foi achado pela descrição",
composta: "composição própria por família — a partir de uma composição SINAPI irmã",
estimado: "estimado — regra por área/geometria do catálogo"
};
function e(l) {
l = l || {};
if (l.origem === "memoria" || (l.casamento && l.casamento.memoria) || l.via === "memoria") return "memoria";
if (l.origem === "composta") return "composta";
if (l.origem === "casador") return "casador";
if (l.origem === "documento") return "medido";
if (l.origem === "ifc" && d[l.qtdOrigem]) return l.qtdOrigem;
if (l.qtdOrigem === "sugerido") return "sugerido";
if (l.qtdOrigem === "implicito") return "implicito";
return "estimado";
}
function f(l, m) {
var n = l && l.formula; if (n === undefined || n === null || n === "") return "";
var o = (l && l.vars) || {}, p = false;
var q = String(n).replace(/[A-Za-z_][A-Za-z0-9_.]*/g, function (r) {
if (Object.prototype.hasOwnProperty.call(o, r)) { p = true; return typeof o[r] === "boolean" ? (o[r] ? "sim" : "não") : c(o[r]); }
return r;
}).replace(/\*/g, " × ").replace(/\//g, " ÷ ").replace(/\s+/g, " ");
return q + (m !== undefined && m !== null ? " = " + c(Number(m)) : "") + (p ? "" : "");
}
function g(l) {
var m = (l && l.mor) || null;
if (!m) return { tem: false };
var n = e(m);
return {
tem: true,
regra: m.regra || "",
formula: m.formula || "",
formulaNumeros: f(m, l.quantidade),
variaveis: m.vars || {},
premissas: b(m.premissas),
origem: { codigo: n, rotulo: d[n] },
elemento: m.elementoOrigem || "",
porque: m.porque || "",
casamento: m.casamento || null,
composicao: m.composicao || null,
confianca: m.confianca || "",
conferido: m.conferido === true,
conferidoEm: m.conferidoEm || "",
conferir: h(l)
};
}
function h(l) {
var m = l && l.mor; if (!m || m.conferido === true) return false;
var n = e(m);
if (n === "sugerido" || n === "memoria" || n === "casador" || n === "composta" || n === "implicito") return true;
return m.confianca !== "alta";
}
function i(l, m) {
var n = 0;
b(l && l.etapas).forEach(function (o) { if (m && o.id !== m) return; b(o.itens).forEach(function (p) { if (h(p)) n++; }); });
return n;
}
function j(l, m, n, o, p) {
var q = 0, r = p || new Date().toISOString();
b(l && l.etapas).forEach(function (s) {
if (m && s.id !== m) return;
b(s.itens).forEach(function (t) {
if (n && t.id !== n) return;
if (!h(t)) return;
t.mor.conferido = true; t.mor.conferidoEm = r; t.mor.conferidoPor = o || "";
q++;
});
});
return q;
}
var k = { ROTULOS: d, origemDe: e, explicar: g, precisaConferir: h, contar: i, conferir: j, formulaComNumeros: f };
if (typeof module !== "undefined" && module.exports) module.exports = k;
a.MorPorque = k;
})(typeof window !== "undefined" ? window : globalThis);
